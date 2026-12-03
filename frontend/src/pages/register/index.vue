<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { phoneCode, register } from '../../api/auth'
import { setToken } from '../../api/request'

const router = useRouter()
const phone = ref('')
const code = ref('')
const password = ref('')
const password2 = ref('')
const invite = ref('')
const agreed = ref(false)          // 原站注册页默认未勾选（截图实测灰色圆点）
const showPwd = ref(false)
const showPwd2 = ref(false)
const countdown = ref(0)
const sending = ref(false)
const submitting = ref(false)
const errMsg = ref('')
const success = ref(false)
const timer = ref(null)

const phoneOk = computed(() => /^1\d{10}$/.test(phone.value))
const canSubmit = computed(() => phoneOk.value && code.value.length === 6 &&
  password.value.length >= 8 && password.value === password2.value && agreed.value && !submitting.value)
const cdText = computed(() => (countdown.value > 0 ? `${countdown.value} 秒后重发` : '获取验证码'))

function tapGetCode() {
  if (sending.value || countdown.value > 0) return
  if (!phoneOk.value) { errMsg.value = '请输入正确的 11 位手机号'; return }
  errMsg.value = ''
  sending.value = true
  // 原站：phone-code {phone, value:"reg"} —— 注册验证码
  phoneCode({ phone: phone.value, value: 'reg' })
    .then(() => {
      countdown.value = 60
      timer.value = setInterval(() => {
        countdown.value--
        if (countdown.value < 1) { clearInterval(timer.value); timer.value = null }
      }, 1000)
    })
    .catch(m => { errMsg.value = m })
    .finally(() => { sending.value = false })
}

function tapRegister() {
  if (submitting.value) return
  if (!phoneOk.value) { errMsg.value = '请输入正确的 11 位手机号'; return }
  if (code.value.length !== 6) { errMsg.value = '请输入 6 位验证码'; return }
  if (password.value.length < 8 || password.value.length > 12) { errMsg.value = '密码为 8—12 位'; return }
  if (password.value !== password2.value) { errMsg.value = '两次输入的密码不一致'; return }
  if (!agreed.value) { errMsg.value = '请先阅读并同意协议条款'; return }
  errMsg.value = ''
  submitting.value = true
  register({ phone: phone.value, phone_code: code.value, password: password.value, password2: password2.value, invite_code: invite.value })
    .then(res => {
      setToken(res.data.token)
      success.value = true
      setTimeout(() => router.replace('/pages/index/index'), 900)
    })
    .catch(m => { errMsg.value = m })
    .finally(() => { submitting.value = false })
}

function goLegal(kind) { router.push({ path: '/pages/settings/legal-detail', query: { type: kind } }) }
onUnmounted(() => { if (timer.value) clearInterval(timer.value) })
</script>

<template>
  <div class="app-shell auth-mode">
    <div class="status-bar"></div>
    <section class="page auth-page active" id="page-register">
      <div class="auth-shell">
        <div class="auth-topline">
          <button class="auth-back icon-btn round" aria-label="返回" @click="router.back()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <span class="auth-step"></span>
        </div>

        <template v-if="!success">
          <section class="register-step" data-register-step="1">
            <header class="auth-heading"><h1 id="register-title">创建账户</h1></header>

            <div class="auth-field">
              <label>手机号</label>
              <div class="auth-input-wrap">
                <span>+86</span>
                <input id="register-phone" v-model="phone" type="text" maxlength="11" inputmode="numeric" autocomplete="tel" placeholder="请输入手机号" />
              </div>
            </div>

            <div class="auth-field">
              <label>验证码</label>
              <div class="auth-input-wrap">
                <input id="register-code" v-model="code" type="text" maxlength="6" inputmode="numeric" autocomplete="one-time-code" placeholder="6 位验证码" />
                <button id="register-send-code" :disabled="countdown > 0 || sending" @click="tapGetCode">{{ cdText }}</button>
              </div>
            </div>

            <div class="auth-field">
              <label>登录密码</label>
              <div class="auth-input-wrap">
                <input id="register-password" v-model="password" :type="showPwd ? 'text' : 'password'" autocomplete="new-password" placeholder="请输入 8—12 位密码" />
                <button @click="showPwd = !showPwd">{{ showPwd ? '隐藏' : '显示' }}</button>
              </div>
            </div>

            <div class="auth-field">
              <label>再次输入</label>
              <div class="auth-input-wrap">
                <input id="register-password-confirm" v-model="password2" :type="showPwd2 ? 'text' : 'password'" autocomplete="new-password" placeholder="请再次输入密码" />
                <button @click="showPwd2 = !showPwd2">{{ showPwd2 ? '隐藏' : '显示' }}</button>
              </div>
            </div>

            <div class="auth-field">
              <label>邀请码（选填）</label>
              <div class="auth-input-wrap">
                <input id="register-invite" v-model="invite" type="text" maxlength="16" autocomplete="off" placeholder="例如 LIG3TK" />
              </div>
            </div>

            <label class="auth-agreement">
              <input v-model="agreed" type="checkbox" class="auth-check" />
              <span>我已阅读并同意</span>
              <button type="button" @click="goLegal('terms')">《用户服务协议》</button>
              <span>和</span>
              <button type="button" @click="goLegal('privacy')">《隐私政策》</button>
            </label>

            <p v-if="errMsg" class="auth-field-error" style="position:absolute;left:2px;top:100%">{{ errMsg }}</p>
            <button class="auth-primary" id="register-submit" :disabled="!canSubmit" @click="tapRegister">确认注册</button>
          </section>
        </template>

        <div v-else class="auth-success" id="register-success">
          <span class="auth-success-mark">
            <svg width="34" height="34" viewBox="0 0 32 32" fill="none"><path d="M1.952 18.08q-.32-.352-.416-.88t.128-.976l.16-.352q.224-.416.64-.528t.8.176l6.496 4.704q.384.288.912.272t.88-.336L29.872 5.88q.352-.288.848-.256t.848.352l-.416-.416q.32.352.32.816t-.32.816l-18.656 18.912q-.32.352-.8.352t-.8-.32l-7.936-8.064z" fill="currentColor"/></svg>
          </span>
          <h2>注册成功</h2>
          <p>正在进入光艺数字平台…</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 注册页：从原站 index.css 逐条 1:1 复制；坐标按真机视口实测（规则 1/3） */
.auth-page{padding-left:24px;padding-right:24px;padding-top:39px}
.auth-shell{position:relative;z-index:1;max-width:382px;margin:0 auto}
.auth-topline{min-height:42px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between}
.auth-back{width:42px;height:42px;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);cursor:pointer;color:var(--ink)}
.auth-back svg{width:18px;height:18px}
.auth-step{color:var(--blue);font-size:8px;font-weight:850;letter-spacing:.12em}
.auth-heading{margin-bottom:20px}
.auth-heading h1{margin:0 0 9px;font-size:28px;line-height:34px;letter-spacing:-.04em}
.auth-heading p{margin:0;color:var(--muted);font-size:10px;line-height:1.65}

.auth-field{margin-bottom:13px}
.auth-field label{display:block;margin:0 0 7px 2px;color:#636c83;font-size:8px;font-weight:800}
.auth-field-error{min-height:15px;margin:5px 2px 0;color:#c85454;font-size:8px}
.auth-input-wrap{min-height:50px;padding:0 15px;display:flex;align-items:center;gap:10px;border:1px solid rgba(75,91,145,.14);border-radius:17px;background:rgba(255,255,255,.94);box-shadow:0 8px 24px rgba(35,48,91,.043)}
.auth-input-wrap:focus-within{border-color:rgba(83,104,255,.46);box-shadow:0 0 0 4px rgba(83,104,255,.067)}
.auth-input-wrap.error{border-color:rgba(223,63,63,.44);background:#fff9f9}
.auth-input-wrap>span{color:var(--ink);font-size:11px;font-weight:800}
.auth-input-wrap input{min-width:0;flex:1;border:0;outline:0;color:var(--ink);background:transparent;font:inherit;font-size:12px}
.auth-input-wrap button{flex:none;padding:0;border:0;color:var(--blue);background:transparent;font-size:9px;font-weight:800;cursor:pointer}
.auth-input-wrap button:disabled{color:var(--muted);cursor:not-allowed}

.auth-agreement{margin:0 1px;display:flex;align-items:center;color:var(--muted);font-size:9px;line-height:1.6;cursor:pointer}
.auth-agreement button{padding:0;border:0;color:var(--blue);background:transparent;font-size:inherit;cursor:pointer}
.auth-agreement .auth-check{appearance:none;-webkit-appearance:none;width:16px;height:16px;flex:none;margin-right:5px;border-radius:50%;border:1px solid rgba(83,104,255,.4);background:#fff;cursor:pointer;position:relative}
.auth-agreement .auth-check:checked{background:var(--blue);border-color:var(--blue)}
.auth-agreement .auth-check:checked:after{content:"";position:absolute;left:4.5px;top:1.5px;width:4px;height:8px;border:solid #fff;border-width:0 1.6px 1.6px 0;transform:rotate(45deg)}

.auth-primary{width:100%;height:54px;min-height:54px;line-height:54px;margin-top:5px;padding:0;border:0;border-radius:17px;color:#fff;background:var(--blue);box-shadow:0 14px 28px rgba(83,104,255,.22);font-size:11px;font-weight:850;cursor:pointer}
.auth-primary:disabled{color:#a7aec0;background:#e9ecf4;box-shadow:none;cursor:not-allowed}

.auth-success{padding-top:34px;text-align:center}
.auth-success-mark{position:relative;width:92px;height:92px;margin:0 auto 25px;display:grid;place-items:center;border:1px solid rgba(83,104,255,.2);border-radius:50%;color:var(--blue);background:rgba(255,255,255,.82);box-shadow:0 22px 52px rgba(41,55,105,.11)}
.auth-success h2{margin-bottom:9px;font-size:24px;line-height:29px}
.auth-success p{margin:0 0 28px;color:var(--muted);font-size:10px;line-height:1.65}
</style>
