<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { marketPay as d } from '../../../data/fifthBatch'
const router = useRouter()
const done = ref(false)
function pay(){ done.value = true; setTimeout(()=>{ router.push('/pages/market/suu') }, 1200) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-marketpay">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="pay-hero">
        <p class="pay-eyebrow">{{ d.cardEyebrow }}</p>
        <div class="pay-symbol">{{ d.paySymbol }}</div>
        <p class="pay-tip">{{ d.payTip }}</p>
      </div>

      <div class="order-card">
        <p class="order-name">{{ d.name }} / {{ d.subtitle }}</p>
        <p class="order-sub">流通中 · {{ d.subtitle }} · {{ d.qty }}</p>
      </div>

      <div class="amount-card">
        <div class="amt-row"><span>{{ d.amountLabel }}</span><b>{{ d.amount }}</b></div>
        <div class="amt-row"><span>{{ d.feeLabel }}</span><b>{{ d.fee }}</b></div>
        <div class="amt-row total"><span>{{ d.totalLabel }}</span><b>{{ d.total }}</b></div>
      </div>

      <div class="notice">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="1.8"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>
        <span>{{ d.notice }}</span>
      </div>

      <button class="primary-btn" @click="pay">{{ d.btn }}</button>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.pay-hero{background:linear-gradient(120deg,#1b2140,#3d4b8f 60%,#5668c8);border-radius:20px;padding:22px;color:#fff;margin-bottom:14px;min-height:150px;display:flex;flex-direction:column}
.pay-eyebrow{font-size:9px;letter-spacing:.12em;opacity:.7;margin:0 0 16px;font-weight:700}
.pay-symbol{font-size:34px;line-height:1;margin-bottom:14px;font-weight:300}
.pay-tip{font-size:11px;line-height:1.6;margin:auto 0 0;opacity:.9}
.order-card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px;text-align:center;margin-bottom:14px}
.order-name{color:var(--blue);font-size:12px;font-weight:700;margin:0 0 6px}
.order-sub{color:var(--muted);font-size:10px;margin:0}
.amount-card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:6px 16px;margin-bottom:14px}
.amt-row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line);font-size:11px}
.amt-row:last-child{border-bottom:none}
.amt-row.total b{color:var(--blue);font-size:16px}
.amt-row span{color:var(--muted)}.amt-row b{font-size:13px}
.notice{display:flex;align-items:flex-start;gap:8px;background:rgba(108,120,255,.06);border-radius:12px;padding:12px 14px;margin-bottom:22px}
.notice span{color:var(--muted);font-size:10px;line-height:1.6}
.notice svg{flex-shrink:0;margin-top:1px}
.primary-btn{width:100%;height:50px;border:none;border-radius:16px;background:linear-gradient(100deg,#5b6cff,#7c5bff);color:#fff;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 10px 24px rgba(91,108,255,.28)}
</style>
