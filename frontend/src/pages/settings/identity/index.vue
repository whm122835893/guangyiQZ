<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const name = ref('')
const idcard = ref('')
const phone = ref('')
const agreed = ref(false)
const canSubmit = computed(() => name.value && /^\d{17}[\dXx]$/.test(idcard.value) && /^1\d{10}$/.test(phone.value) && agreed.value)
function submit() { /* 提交认证：本项目不接实名网关，保留表单校验 */ }
function goAgreement() { router.push({ path: '/pages/settings/legal-detail', query: { xieyis: 2 } }) }
</script>

<template>
  <div class="app-shell auth-mode">
    <div class="status-bar"></div>
    <section class="page auth-page active" id="page-settings-identity">
      <div class="auth-topline">
        <button class="auth-back icon-btn round" aria-label="返回" @click="router.back()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="auth-center">
          <p class="eyebrow">IDENTITY / 实名认证</p>
          <h1>实名认证</h1>
        </div>
        <span class="auth-spacer"></span>
      </div>

      <div class="id-heading">填写认证信息 <small>FORM</small></div>

      <div class="auth-field">
        <label>真实姓名</label>
        <div class="auth-input-wrap"><input v-model="name" type="text" placeholder="请输入身份证上的真实姓名" /></div>
      </div>
      <div class="auth-field">
        <label>身份证号</label>
        <div class="auth-input-wrap"><input v-model="idcard" type="text" maxlength="18" placeholder="请输入18位身份证号码" /></div>
      </div>
      <div class="auth-field">
        <label>手机号</label>
        <div class="auth-input-wrap"><input v-model="phone" type="text" maxlength="11" inputmode="numeric" placeholder="请输入绑定手机号" /></div>
      </div>

      <label class="auth-agreement">
        <input v-model="agreed" type="checkbox" class="auth-check" />
        <span>我已阅读并同意</span>
        <button type="button" @click="goAgreement">《实名认证服务协议》</button>
      </label>

      <button class="auth-primary" :disabled="!canSubmit" @click="submit">提交认证</button>
    </section>
  </div>
</template>

<style scoped>
.auth-page{padding-left:24px;padding-right:24px;padding-top:11px}
.auth-topline{display:flex;align-items:center;min-height:42px;margin-bottom:14px}
.auth-back{width:42px;height:42px;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.auth-center{flex:1;text-align:center}
.auth-center .eyebrow{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.auth-center h1{margin:0;font-size:17px;line-height:22px}
.auth-spacer{width:42px;flex:none}

.id-heading{margin-bottom:20px;font-size:17px;font-weight:700}
.id-heading small{margin-left:7px;color:var(--muted);font-size:8px;font-weight:700;letter-spacing:.16em}
.auth-field{margin-bottom:16px}
.auth-field label{display:block;margin:0 0 8px 2px;font-size:12px;font-weight:700}
.auth-input-wrap{min-height:50px;padding:0 15px;display:flex;align-items:center;border:1px solid rgba(75,91,145,.14);border-radius:17px;background:rgba(255,255,255,.94);box-shadow:0 8px 24px rgba(35,48,91,.043)}
.auth-input-wrap:focus-within{border-color:rgba(83,104,255,.46)}
.auth-input-wrap input{min-width:0;flex:1;border:0;outline:0;color:var(--ink);background:transparent;font:inherit;font-size:12px}
.auth-input-wrap input::placeholder{color:#a1a7b7}

.auth-agreement{margin:4px 1px 16px;display:flex;align-items:center;color:var(--muted);font-size:10px;cursor:pointer}
.auth-agreement button{padding:0;border:0;color:var(--blue);background:transparent;font-size:inherit;cursor:pointer}
.auth-agreement .auth-check{appearance:none;-webkit-appearance:none;width:16px;height:16px;flex:none;margin-right:7px;border:1px solid rgba(83,104,255,.4);border-radius:4px;background:#fff;cursor:pointer}
.auth-agreement .auth-check:checked{background:var(--blue);border-color:var(--blue)}
.auth-primary{width:100%;height:54px;line-height:54px;border:0;border-radius:17px;color:#fff;background:var(--blue);box-shadow:0 14px 28px rgba(83,104,255,.22);font-size:12px;font-weight:800;cursor:pointer}
.auth-primary:disabled{color:#a7aec0;background:#e9ecf4;box-shadow:none;cursor:not-allowed}
</style>
