<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { http } from '../../../api/request'

const router = useRouter()
function go(p) { router.push(p) }

// 修改交易/登录密码弹窗：对齐源站 forgot-password-modal（setpaws → getpws）
const pwdModal = ref(false)
const pwdType = ref(0) // 0 交易密码 / 1 登录密码
const phone = ref('')
const phoneCode = ref('')
const password = ref('')
const password2 = ref('')
const showPwd = ref(false)
const showPwd2 = ref(false)
const codeSeconds = ref(0)
let codeTimer = null
const toast = ref('')
let toastTimer = null
function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 1800)
}
const pwdTitle = computed(() => (pwdType.value ? '登录' : '交易'))

function openPwd(type) {
  pwdType.value = type
  phone.value = ''
  phoneCode.value = ''
  password.value = ''
  password2.value = ''
  showPwd.value = false
  showPwd2.value = false
  codeSeconds.value = 0
  clearInterval(codeTimer)
  pwdModal.value = true
}
function closePwd() {
  pwdModal.value = false
  clearInterval(codeTimer)
}
function tapGetCode() {
  if (!/^\d{11}$/.test(phone.value)) { showToast('请输入当前账户 11 位手机号'); return }
  http('phone-code', {
    phone: phone.value,
    value: pwdType.value === 1 ? 'password' : 'level2password'
  }, 'post')
    .then(() => {
      showToast('发送成功')
      codeSeconds.value = 60
      clearInterval(codeTimer)
      codeTimer = setInterval(() => {
        codeSeconds.value--
        if (codeSeconds.value < 1) { codeSeconds.value = 0; clearInterval(codeTimer) }
      }, 1000)
    })
    .catch(() => showToast('验证码发送失败'))
}
function confirmReset() {
  if (!/^\d{11}$/.test(phone.value)) { showToast('请输入当前账户 11 位手机号'); return }
  if (!/^\d{6}$/.test(phoneCode.value)) { showToast('请输入 6 位短信验证码'); return }
  if (!password.value || (pwdType.value === 1 && (password.value.length < 8 || !/[a-zA-Z]/.test(password.value)))) {
    showToast(pwdType.value ? '请输入 8—20 位字母和数字组合' : '请输入密码'); return
  }
  if (password2.value !== password.value) { showToast('两次输入的密码不一致'); return }
  http('user/passwordbyphone', {
    phone: phone.value,
    phone_code: phoneCode.value,
    password: password.value,
    type: pwdType.value
  }, 'post')
    .then(() => { closePwd(); showToast('修改成功') })
    .catch(() => showToast('修改失败，请稍后重试'))
}
onUnmounted(() => { clearInterval(codeTimer); clearTimeout(toastTimer) })
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-settings">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>PREFERENCES / 账户偏好</p><h1>设置</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <h2 class="group-title">通用设置 <small>GENERAL</small></h2>
      <div class="menu-card">
        <div class="menu-item" @click="go('/pages/mine/index')"><div><b>头像</b><small>修改头像</small></div><span class="arrow">›</span></div>
        <div class="menu-item" @click="go('/pages/mine/index')"><div><b>名称</b><small>修改名称</small></div><span class="arrow">›</span></div>
        <div class="menu-item" @click="go('/pages/mine/index')"><div><b>个性签名</b><small>修改个性签名</small></div><span class="arrow">›</span></div>
      </div>

      <h2 class="group-title">安全与隐私 <small>SECURITY</small></h2>
      <div class="menu-card">
        <div class="menu-item" @click="openPwd(0)"><div><b>交易密码</b><small>设置交易密码</small></div><span class="arrow">›</span></div>
        <div class="menu-item" @click="openPwd(1)"><div><b>登录密码</b><small>设置登录密码</small></div><span class="arrow">›</span></div>
        <div class="menu-item" @click="go('/pages/settings/identity-settings')"><div><b>实名认证</b><small>已完成认证</small></div><span class="ok">已认证</span></div>
        <div class="menu-item" @click="go('/pages/settings/wallet')"><div><b>第三方账户授权</b><small>已关联 1 个支付账户</small></div><span class="link">查看</span></div>
      </div>

      <button class="logout" @click="go('/pages/login/index')">退出当前账户</button>
    </section>

    <!-- 修改密码弹窗：1:1 对齐源站 forgot-password-modal -->
    <div v-if="pwdModal" class="forgot-password-modal" role="dialog" aria-modal="true">
      <div class="forgot-password-sheet" @click.stop>
        <header class="forgot-password-head">
          <div>
            <span class="micro-label">PASSWORD / {{ pwdTitle }}密码</span>
            <h2>修改 {{ pwdTitle }}密码</h2>
          </div>
          <button class="forgot-password-close" aria-label="关闭找回密码" @click="closePwd">
            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </header>

        <div class="forgot-password-step">
          <div class="auth-field">
            <label>手机号</label>
            <div class="auth-input-wrap"><span>+86</span><input v-model="phone" inputmode="numeric" maxlength="11" placeholder="请输入手机号" /></div>
          </div>
          <div class="auth-field">
            <label>短信验证码</label>
            <div class="auth-input-wrap">
              <input v-model="phoneCode" inputmode="numeric" maxlength="6" placeholder="请输入 6 位验证码" />
              <button v-if="codeSeconds > 0" disabled>{{ codeSeconds }}s</button>
              <button v-else @click="tapGetCode">获取验证码</button>
            </div>
          </div>
          <div class="auth-field">
            <label>新密码</label>
            <div class="auth-input-wrap">
              <input v-model="password" :type="showPwd ? 'text' : 'password'" placeholder="请输入密码" />
              <button @click="showPwd = !showPwd">{{ showPwd ? '隐藏' : '显示' }}</button>
            </div>
          </div>
          <div class="auth-field">
            <label>再次输入</label>
            <div class="auth-input-wrap">
              <input v-model="password2" :type="showPwd2 ? 'text' : 'password'" placeholder="请再次输入新密码" />
              <button @click="showPwd2 = !showPwd2">{{ showPwd2 ? '隐藏' : '显示' }}</button>
            </div>
          </div>
          <p class="forgot-password-rule"><i></i>{{ pwdType ? '登录密码为 8—20 位字母和数字组合，修改后请用新密码登录。' : '交易密码用于寄售、转赠等资产操作，请妥善保管。' }}</p>
          <div class="forgot-password-actions">
            <button @click="closePwd">取消</button>
            <button class="primary" @click="confirmReset">确认重置</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="toast" class="settings-toast">{{ toast }}</div>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:26px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.group-title{font-size:16px;margin:22px 0 12px}
.group-title small{margin-left:7px;color:var(--muted);font-size:8px;letter-spacing:.14em}
.menu-card{border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.86);padding:0 15px}
.menu-item{display:flex;justify-content:space-between;align-items:center;min-height:64px;border-bottom:1px solid var(--line);cursor:pointer}
.menu-item:last-child{border-bottom:0}
.menu-item b{display:block;font-size:12px;margin-bottom:5px}
.menu-item small{color:var(--muted);font-size:10px}
.arrow{color:#b8bfd0;font-size:20px}
.ok{color:var(--green);font-size:10px;font-weight:700}
.link{color:var(--muted);font-size:10px}
.logout{width:100%;height:48px;margin-top:20px;border:1px solid rgba(223,63,63,.25);border-radius:14px;background:rgba(255,255,255,.7);color:var(--red);font-size:12px;cursor:pointer}

/* 修改密码弹窗 —— 1:1 移植源站 forgot-password-modal */
.forgot-password-modal{position:fixed;z-index:98;inset:0 auto 0 50%;width:min(100%,430px);padding:118px 18px 18px;display:grid;place-items:start center;background:rgba(18,21,40,.4);-webkit-backdrop-filter:blur(13px);backdrop-filter:blur(13px);transform:translate(-50%)}
.forgot-password-sheet{width:100%;max-height:calc(100dvh - 136px);overflow-y:auto;padding:18px;border:1px solid rgba(255,255,255,.72);border-radius:28px;background:rgba(249,250,255,.984);box-shadow:0 28px 72px rgba(18,21,40,.29);scrollbar-width:none}
.forgot-password-sheet::-webkit-scrollbar{display:none}
.forgot-password-head{margin-bottom:17px;display:flex;align-items:flex-start;justify-content:space-between;gap:18px}
.forgot-password-head .micro-label{display:block;margin-bottom:6px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.forgot-password-head h2{margin:0;font-size:20px;line-height:1.3}
.forgot-password-close{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;color:var(--ink);background:#fff;cursor:pointer}
.forgot-password-rule{margin:2px 0 15px;padding:11px 13px;display:flex;align-items:flex-start;gap:9px;border-radius:15px;color:#687188;background:rgba(235,239,249,.82);font-size:8px;line-height:1.55}
.forgot-password-rule i{width:7px;height:7px;margin-top:3px;flex:0 0 7px;border-radius:50%;background:var(--blue);box-shadow:0 0 0 4px rgba(83,104,255,.09)}
.forgot-password-actions{margin-top:5px;display:grid;grid-template-columns:.82fr 1.18fr;gap:10px}
.forgot-password-actions button{min-height:50px;line-height:50px;border:1px solid var(--line);border-radius:16px;color:var(--ink);background:#fff;font-size:10px;font-weight:780;cursor:pointer}
.forgot-password-actions .primary{color:#fff;border-color:var(--blue);background:var(--blue);box-shadow:0 10px 24px rgba(83,104,255,.2)}
.auth-field{margin-bottom:13px}
.auth-field label{display:block;margin:0 0 7px 2px;color:#636c83;font-size:8px;font-weight:800}
.auth-input-wrap{min-height:50px;padding:0 15px;display:flex;align-items:center;gap:10px;border:1px solid rgba(75,91,145,.14);border-radius:17px;background:rgba(255,255,255,.94);box-shadow:0 8px 24px rgba(35,48,91,.043)}
.auth-input-wrap:focus-within{border-color:rgba(83,104,255,.46);box-shadow:0 0 0 4px rgba(83,104,255,.067)}
.auth-input-wrap span{color:var(--ink);font-size:11px;font-weight:800}
.auth-input-wrap input{min-width:0;flex:1;border:0;outline:0;color:var(--ink);background:transparent;font:inherit;font-size:12px}
.auth-input-wrap button{flex:none;border:0;color:var(--blue);background:transparent;font-size:9px;font-weight:800;cursor:pointer}
.auth-input-wrap button:disabled{color:var(--muted);cursor:default}
@media(max-width:480px){.forgot-password-modal{left:0;transform:none;width:100%}}
.settings-toast{position:fixed;z-index:120;left:50%;bottom:90px;transform:translateX(-50%);padding:11px 20px;border-radius:12px;background:rgba(18,21,40,.88);color:#fff;font-size:12px;white-space:nowrap}
</style>
