<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page subpage active" id="page-settings-wallet">
      <header class="detail-head">
        <button class="back-btn" aria-label="返回" @click="router.back()">
          <svg class="icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="detail-head-copy">
          <p class="eyebrow">CONNECTED ACCOUNTS</p>
          <h1>账户授权管理</h1>
        </div>
      </header>

      <div class="wallet-summary">
        <div class="wallet-summary-row"><span>已关联第三方账户</span><b>授权正常</b></div>
        <div class="wallet-summary-count">1 个账户</div>
      </div>

      <div class="section-head wallet-head"><h2 class="section-title">关联账户 <small>THIRD-PARTY</small></h2><button class="action">添加</button></div>

      <div class="wallet-account">
        <div class="wallet-logo">汇</div>
        <div class="wallet-account-copy">
          <b>汇付</b>
          <span>用于购买、首发与交易结算</span>
        </div>
        <div class="wallet-account-state">
          <button class="go-open">去开通</button>
          <span>未开通授权</span>
        </div>
      </div>

      <div class="wallet-notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.5-1.5"/></svg>
        <span>平台不保存第三方账户余额。购买与结算状态会在订单及交易记录中展示，实际资金由已关联的第三方账户处理。</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:0 18px}
.detail-head{display:flex;align-items:center;min-height:62px;margin:0 -18px;padding:2px 18px 0;border-bottom:1px solid var(--line)}
.back-btn{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.detail-head-copy{flex:1;text-align:center;margin-left:-44px}
.detail-head-copy .eyebrow{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.detail-head-copy h1{margin:0;font-size:17px;line-height:22px}

.wallet-summary{padding:20px 0;border-bottom:1px solid var(--line)}
.wallet-summary-row{display:flex;align-items:center;justify-content:space-between}
.wallet-summary-row span{color:var(--muted);font-size:10px}
.wallet-summary-row b{color:var(--green-deep);font-size:10px}
.wallet-summary-count{margin-top:9px;font-size:13px;font-weight:700}

.section-head{display:flex;align-items:center;justify-content:space-between;margin:22px 0 13px}
.section-title{margin:0;font-size:18px}
.section-title small{margin-left:7px;color:var(--muted);font-size:8px;font-weight:700;letter-spacing:.16em;vertical-align:2px}
.section-head .action{padding:0;border:0;color:var(--muted);background:transparent;font-size:11px;cursor:pointer}

.wallet-account{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.88)}
.wallet-logo{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:14px;color:#fff;background:var(--blue);font-size:16px;font-weight:800}
.wallet-account-copy{flex:1;min-width:0}
.wallet-account-copy b{display:block;margin-bottom:5px;font-size:13px}
.wallet-account-copy span{color:var(--muted);font-size:10px}
.wallet-account-state{text-align:right}
.wallet-account-state .go-open{padding:0;border:0;color:var(--green-deep);background:transparent;font-size:11px;font-weight:800;cursor:pointer}
.wallet-account-state span{display:block;margin-top:5px;color:var(--muted);font-size:9px}

.wallet-notice{margin-top:16px;padding:14px;display:grid;grid-template-columns:24px 1fr;gap:10px;align-items:start;border:1px solid rgba(83,104,255,.12);border-radius:18px;color:var(--ink-soft);background:rgba(83,104,255,.05);font-size:10px;line-height:1.65}
.wallet-notice svg{width:20px;color:var(--blue)}
</style>
