<script setup>
import { useRouter } from 'vue-router'
import { identitySettings as d } from '../../../data/fourthBatch'
const router = useRouter()
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-identity-settings">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>IDENTITY / 身份校验</p><h1>实名认证</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="verify-card">
        <div class="verify-head">
          <span class="v-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7v5c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V7l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg></span>
          <div><p>VERIFIED IDENTITY</p><h2>身份校验已完成</h2><small>当前认证状态可用于购买、转赠与账户授权</small></div>
        </div>
        <div class="info-card">
          <div class="info-row"><span>可信身份标识</span><div><b>{{ d.did }}</b><em>{{ d.didStatus }}</em></div></div>
          <div class="info-row"><span>认证主体</span><div><b>{{ d.subject }}</b><em>{{ d.subStatus }}</em></div></div>
        </div>
      </div>

      <div class="tip"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg><p>{{ d.tip }}</p></div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.verify-card{padding:16px;border:1px solid rgba(83,104,255,.18);border-radius:22px;background:linear-gradient(160deg,#fff,#eef3ff);margin-bottom:14px}
.verify-head{display:flex;gap:12px;align-items:flex-start;margin-bottom:16px}
.v-icon{flex:0 0 44px;width:44px;height:44px;display:grid;place-items:center;border-radius:13px;background:linear-gradient(135deg,#5368ff,#7b5bff)}
.verify-head p{margin:0 0 4px;color:var(--blue);font-size:8px;font-weight:800;letter-spacing:.12em}
.verify-head h2{font-size:15px;margin-bottom:5px}
.verify-head small{color:var(--muted);font-size:10px}
.info-card{border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.8);padding:0 14px}
.info-row{display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--line)}
.info-row:last-child{border-bottom:0}
.info-row>span{color:var(--muted);font-size:10px}
.info-row div{display:flex;align-items:center;gap:10px}
.info-row b{font-size:11px}
.info-row em{color:var(--green);font-size:10px;font-style:normal;font-weight:700}
.tip{display:flex;gap:9px;align-items:flex-start;padding:14px;border:1px solid rgba(83,104,255,.18);border-radius:15px;background:rgba(83,104,255,.05)}
.tip svg{flex:0 0 auto;margin-top:2px}
.tip p{color:var(--ink-soft);font-size:10px;line-height:1.8;margin:0}
</style>
