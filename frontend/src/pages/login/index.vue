<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { login, phoneCode } from '../../api/auth'
import { setToken } from '../../api/request'

// ── 状态：与原站登录页一致（验证码登录 / 密码登录 双模式） ──
const mode = ref('code')            // code | password
const phone = ref('')
const code = ref('')
const password = ref('')
const agreed = ref(true)            // 原站默认勾选（截图与 DOM 中 radio 为 checked 态）
const showPwd = ref(false)
const sending = ref(false)
const countdown = ref(0)
const submitting = ref(false)
const errMsg = ref('')
const success = ref(false)
const timer = ref(null)

const router = useRouter()

const phoneOk = computed(() => /^1\d{10}$/.test(phone.value))
const canSubmit = computed(() => {
  if (!phoneOk.value || !agreed.value) return false
  if (mode.value === 'code') return code.value.length === 6
  return password.value.length > 0
})
const cdText = computed(() => (countdown.value > 0 ? `${countdown.value} 秒后重发` : '获取验证码'))

function switchMode(m) {
  if (mode.value === m) return
  mode.value = m
  errMsg.value = ''
}

function tapGetCode() {
  if (sending.value || countdown.value > 0) return
  if (!phoneOk.value) { errMsg.value = '请输入正确的 11 位手机号'; return }
  errMsg.value = ''
  sending.value = true
  // 原站：phone-code {phone, value:"password"} —— 密码模式下发登录验证码
  phoneCode({ phone: phone.value, value: 'login' })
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

function tapLogin() {
  if (submitting.value) return
  if (!phoneOk.value) { errMsg.value = '请输入正确的 11 位手机号'; return }
  if (!agreed.value) { errMsg.value = '请先阅读并同意协议条款'; return }
  if (mode.value === 'code' && code.value.length !== 6) { errMsg.value = '请输入 6 位验证码'; return }
  if (mode.value === 'password' && !password.value) { errMsg.value = '请输入登录密码'; return }
  errMsg.value = ''
  submitting.value = true
  const form = { phone: phone.value, password: password.value }
  if (mode.value === 'code') { form.phone_code = code.value; form.type = 'code' }
  login(form)
    .then(res => {
      setToken(res.data.token)
      success.value = true
      setTimeout(() => router.replace('/pages/index/index'), 900)
    })
    .catch(m => { errMsg.value = m })
    .finally(() => { submitting.value = false })
}

function goRegister() {
  router.push('/pages/login/register')
}
function goLegal(kind) {
  // TODO: 法务详情页 /pages/settings/legal-detail 后续页面复刻时接通
  router.push('/pages/index/index')
}
</script>

<template>
  <div class="app-shell auth-mode">
    <div class="status-bar"></div>

    <section class="page auth-page active">
      <div class="auth-topline">
        <button class="auth-back icon-btn round" aria-label="返回" @click="router.back()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <span class="eyebrow">ACCOUNT ACCESS</span>
      </div>

      <!-- 品牌区（原站 auth-brand-mark 为纯 CSS 绘制，1:1 复制） -->
      <div class="auth-brand">
        <div class="auth-brand-mark"></div>
        <div>
          <b>光艺</b>
          <small>LIGHTVERSE</small>
        </div>
      </div>

      <template v-if="!success">
        <div class="auth-heading">
          <h1>欢迎回来</h1>
          <p>登录后查看你的藏品、盲盒、订单与活动记录。</p>
        </div>

        <div class="auth-tabs">
          <button :class="{ active: mode === 'code' }" @click="switchMode('code')">验证码登录</button>
          <button :class="{ active: mode === 'password' }" @click="switchMode('password')">密码登录</button>
        </div>

        <!-- 验证码登录面板 -->
        <div v-show="mode === 'code'" class="auth-form-panel" id="login-code-panel">
          <div class="auth-field">
            <label>手机号</label>
            <div class="auth-input-wrap">
              <span>+86</span>
              <input id="login-code-phone" v-model="phone" type="text" maxlength="11" inputmode="numeric" autocomplete="tel" placeholder="请输入手机号" />
            </div>
          </div>
          <div class="auth-field">
            <label>验证码</label>
            <div class="auth-input-wrap">
              <input id="login-code-value" v-model="code" type="text" maxlength="6" inputmode="numeric" autocomplete="one-time-code" placeholder="6 位验证码" />
              <button id="login-send-code" :disabled="countdown > 0 || sending" @click="tapGetCode">{{ cdText }}</button>
            </div>
          </div>
        </div>

        <!-- 密码登录面板 -->
        <div v-show="mode === 'password'" class="auth-form-panel" id="login-password-panel">
          <div class="auth-field">
            <label>手机号</label>
            <div class="auth-input-wrap">
              <span>+86</span>
              <input id="login-password-phone" v-model="phone" type="text" maxlength="11" inputmode="numeric" autocomplete="tel" placeholder="请输入手机号" />
            </div>
          </div>
          <div class="auth-field">
            <label>登录密码</label>
            <div class="auth-input-wrap">
              <input id="login-password-value" v-model="password" :type="showPwd ? 'text' : 'password'" autocomplete="current-password" placeholder="请输入登录密码" />
              <button class="auth-eye" @click="showPwd = !showPwd">{{ showPwd ? '隐藏' : '显示' }}</button>
            </div>
          </div>
        </div>

        <div class="auth-agreement-line">
          <label class="auth-agreement">
            <input v-model="agreed" type="checkbox" class="auth-check" />
            <span>我已阅读并同意</span>
            <button type="button" @click="goLegal('terms')">《用户服务协议》</button>
            <span>和</span>
            <button type="button" @click="goLegal('privacy')">《隐私政策》</button>
          </label>
          <button v-if="mode === 'password'" type="button" class="auth-forgot">忘记密码</button>
        </div>

        <p v-if="errMsg" class="auth-field-error">{{ errMsg }}</p>

        <button class="auth-primary" id="login-submit" :disabled="submitting" @click="tapLogin">登录</button>
        <p class="auth-switch">还没有账户？ <button type="button" @click="goRegister">注册新账户</button></p>
      </template>

      <!-- 登录成功态（原站 auth-success 结构） -->
      <div v-else class="auth-success" id="login-success">
        <span class="auth-success-mark">
          <svg width="34" height="34" viewBox="0 0 32 32" fill="none"><path d="M1.952 18.08q-.32-.352-.416-.88t.128-.976l.16-.352q.224-.416.64-.528t.8.176l6.496 4.704q.384.288.912.272t.88-.336L29.872 5.88q.352-.288.848-.256t.848.352l-.416-.416q.32.352.32.816t-.32.816l-18.656 18.912q-.32.352-.8.352t-.8-.32l-7.936-8.064z" fill="currentColor"/></svg>
        </span>
        <h2>登录成功</h2>
        <p>正在进入光艺数字平台…</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ── 登录页样式：从原站 index.css 逐条 1:1 复制，禁止改动数值（规则 1/3） ── */
.auth-topline{min-height:42px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between}
.auth-back{width:42px;height:42px;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);cursor:pointer;color:var(--ink)}
.eyebrow{margin:0 0 6px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}

.auth-brand{margin-bottom:25px;display:flex;align-items:center;gap:13px}
.auth-brand-mark{position:relative;width:48px;height:48px;border:1px solid rgba(83,104,255,.24);border-radius:50%;background:#fff;box-shadow:0 10px 28px rgba(54,69,128,.1)}
.auth-brand-mark:before{content:"";position:absolute;top:9px;right:9px;bottom:9px;left:9px;border:1px solid rgba(83,104,255,.35);border-radius:50%;transform:rotate(-18deg) scaleY(.58)}
.auth-brand-mark:after{content:"";position:absolute;width:7px;height:7px;right:8px;top:11px;border-radius:50%;background:var(--blue);box-shadow:0 0 13px var(--blue)}
.auth-brand b{display:block;margin-bottom:3px;font-size:20px;letter-spacing:.08em}
.auth-brand small{display:block;color:var(--muted);font-size:7px;letter-spacing:.22em}

.auth-heading{margin-bottom:20px}
.auth-heading h1{margin:0 0 9px;font-size:28px;line-height:34px;letter-spacing:-.04em}
.auth-heading p{margin:0;color:var(--muted);font-size:10px;line-height:1.65}

.auth-tabs{margin-bottom:18px;display:flex;gap:22px;border-bottom:1px solid rgba(83,104,255,.1)}
.auth-tabs button{position:relative;min-height:40px;line-height:40px;padding:0;border:0;color:#8d95a9;background:transparent;font-size:10px;font-weight:800;cursor:pointer}
.auth-tabs button.active{color:var(--ink)}
.auth-tabs button.active:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:3px;border-radius:999px;background:var(--blue)}

.auth-field{margin-bottom:13px}
.auth-field label{display:block;margin:0 0 7px 2px;color:#636c83;font-size:8px;font-weight:800}
.auth-field-error{min-height:15px;margin:5px 2px 0;color:#c85454;font-size:8px}
.auth-input-wrap{min-height:50px;padding:0 15px;display:flex;align-items:center;gap:10px;border:1px solid rgba(75,91,145,.14);border-radius:17px;background:rgba(255,255,255,.94);box-shadow:0 8px 24px rgba(35,48,91,.043)}
.auth-input-wrap:focus-within{border-color:rgba(83,104,255,.46);box-shadow:0 0 0 4px rgba(83,104,255,.067)}
.auth-input-wrap.error{border-color:rgba(223,63,63,.44);background:#fff9f9}
.auth-input-wrap>span{color:var(--ink);font-size:11px;font-weight:800}
.auth-input-wrap input{min-width:0;flex:1;border:0;outline:0;color:var(--ink);background:transparent;font:inherit;font-size:12px}
.auth-input-wrap button{flex:none;border:0;color:var(--blue);background:transparent;font-size:9px;font-weight:800;cursor:pointer;padding:0}
.auth-input-wrap button:disabled{color:var(--muted);cursor:not-allowed}
.auth-input-wrap button.auth-eye{color:var(--muted)}

.auth-agreement-line{min-height:28px;margin:16px 1px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.auth-agreement{min-width:0;margin:0;display:flex;align-items:center;color:var(--muted);font-size:9px;line-height:1.6;cursor:pointer}
.auth-agreement button{padding:0;border:0;color:var(--blue);background:transparent;font-size:inherit;cursor:pointer}
.auth-agreement .auth-check{appearance:none;-webkit-appearance:none;width:16px;height:16px;flex:none;margin-right:5px;border-radius:50%;border:1px solid rgba(83,104,255,.4);background:#fff;cursor:pointer;position:relative}
.auth-agreement .auth-check:checked{background:var(--blue);border-color:var(--blue)}
.auth-agreement .auth-check:checked:after{content:"";position:absolute;left:4.5px;top:1.5px;width:4px;height:8px;border:solid #fff;border-width:0 1.6px 1.6px 0;transform:rotate(45deg)}
.auth-forgot{padding:0;border:0;color:var(--blue);background:transparent;font-size:9px;font-weight:800;cursor:pointer}

.auth-primary{width:100%;min-height:54px;line-height:54px;border:0;border-radius:17px;color:#fff;background:var(--blue);box-shadow:0 14px 28px rgba(83,104,255,.22);font-size:11px;font-weight:850;cursor:pointer}
.auth-primary:disabled{color:#a7aec0;background:#e9ecf4;box-shadow:none;cursor:not-allowed}

.auth-switch{margin-top:19px;text-align:center;color:var(--muted);font-size:9px}
.auth-switch button{padding:0;border:0;color:var(--blue);background:transparent;font-size:9px;font-weight:800;cursor:pointer}

.auth-success{padding-top:34px;text-align:center}
.auth-success-mark{position:relative;width:92px;height:92px;margin:0 auto 25px;display:grid;place-items:center;border:1px solid rgba(83,104,255,.2);border-radius:50%;color:var(--blue);background:rgba(255,255,255,.82);box-shadow:0 22px 52px rgba(41,55,105,.11)}
.auth-success h2{margin-bottom:9px;font-size:24px;line-height:29px}
.auth-success p{margin:0 0 28px;color:var(--muted);font-size:10px;line-height:1.65}

@media (max-width:430px){
  .page{padding-left:14px;padding-right:14px}
}
</style>
