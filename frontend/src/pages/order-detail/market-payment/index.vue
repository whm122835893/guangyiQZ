<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { http } from '../../../api/request'

const route = useRoute()
const router = useRouter()
const orderId = computed(() => route.query.order_id || '')
const price = computed(() => Number(route.query.price || 25))
const num = computed(() => Number(route.query.num || 2))
const total = computed(() => (price.value * num.value).toFixed(2))
const paid = ref(false)
const order = ref({})

onMounted(() => {
  if (orderId.value) http(`order/check?order_id=${orderId.value}`).then(r => { order.value = r.data?.order || {} }).catch(() => {})
})
function confirmPay() {
  paid.value = true
}
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar payment-status"></div>
    <section class="page subpage active" id="page-market-payment">
      <template v-if="!paid">
        <header class="detail-head">
          <button class="back-btn" aria-label="返回" @click="router.back()">
            <svg class="icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div class="detail-head-copy">
            <p class="eyebrow">PAYMENT / 订单支付</p>
            <h1>完成支付</h1>
          </div>
        </header>

        <div class="payment-page-stage">
          <small>MARKET PURCHASE / 市场单笔购买</small>
          <b>￥{{ total }}</b>
          <span>订单 NO. {{ order.order_no || orderId }}<br/>订单信息已确认，请完成本次支付。</span>
        </div>

        <div class="payment-order-card">
          <img src="/static/market/6b0599ffd64f2.webp" alt="" />
          <div>
            <small>数据幻象 / 市场交易</small>
            <b>数字藏品</b>
            <span>数量 {{ num }} 份</span>
          </div>
        </div>

        <div class="payment-page-bill">
          <div><span>藏品金额</span><b>￥{{ total }}</b></div>
          <div class="total"><span>实付总额</span><b>￥{{ total }}</b></div>
        </div>

        <div class="payment-page-note">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          <span>支付完成后，系统将生成持有凭证；处理期间该藏品已为你保留。</span>
        </div>

        <button class="market-config-action" @click="confirmPay">确认支付 ￥{{ total }}</button>
      </template>

      <!-- 支付完成态 -->
      <div v-else class="payment-complete">
        <header class="detail-head">
          <button class="back-btn" aria-label="返回" @click="router.back()"><svg class="icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m15 18-6-6 6-6"/></svg></button>
          <div class="detail-head-copy"><p class="eyebrow">PAYMENT / 订单支付</p><h1>支付完成</h1></div>
        </header>
        <div class="payment-complete-mark"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12 5 5L20 7"/></svg></div>
        <h2>支付成功</h2>
        <p>持有凭证已生成，可在我的藏品中查看。</p>
        <div class="payment-complete-meta">
          <div><span>实付总额</span><b>￥{{ total }}</b></div>
          <div><span>支付账户</span><b>汇付天下</b></div>
        </div>
        <div class="payment-complete-actions">
          <button @click="router.push('/pages/mine/index')">返回我的</button>
          <button class="primary" @click="router.push('/pages/mine/collection-library')">查看藏品</button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:0 18px}
.status-bar{height:11px}
.status-bar.payment-status{height:42px}
.detail-head{display:flex;align-items:center;min-height:62px;margin:0 -18px;padding:2px 18px 0}
.back-btn{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.detail-head-copy{flex:1;text-align:center;margin-left:-44px}
.detail-head-copy .eyebrow{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.detail-head-copy h1{margin:0;font-size:17px;line-height:22px}

.payment-page-stage{margin-bottom:17px;padding:20px;overflow:hidden;border-radius:27px;color:#fff;background:radial-gradient(circle at 85% 10%,rgba(82,220,235,.24),transparent 32%),linear-gradient(145deg,#171d37,#4055b6 72%,#5368ff);box-shadow:0 20px 42px rgba(35,47,106,.2)}
.payment-page-stage small{display:block;margin-bottom:11px;color:rgba(255,255,255,.62);font-size:9px;letter-spacing:.12em}
.payment-page-stage b{display:block;margin-bottom:8px;font-size:33px;letter-spacing:-.04em}
.payment-page-stage span{display:block;color:rgba(255,255,255,.7);font-size:11px;line-height:1.6}
.payment-order-card{margin-bottom:15px;padding:14px;display:grid;grid-template-columns:58px 1fr;gap:12px;align-items:center;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.88)}
.payment-order-card img{width:58px;height:58px;object-fit:cover;border-radius:14px}
.payment-order-card small,.payment-order-card b,.payment-order-card span{display:block}
.payment-order-card small{margin-bottom:4px;color:var(--blue);font-size:9px}
.payment-order-card b{margin-bottom:4px;font-size:13px}
.payment-order-card span{color:var(--muted);font-size:10px}
.payment-page-bill{margin-bottom:15px;padding:5px 15px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.88)}
.payment-page-bill div{min-height:48px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);font-size:11px}
.payment-page-bill div:last-child{border-bottom:0}
.payment-page-bill span{color:var(--muted)}
.payment-page-bill .total b{color:var(--blue);font-size:16px}
.payment-page-note{margin-bottom:16px;padding:13px 14px;display:grid;grid-template-columns:24px 1fr;gap:10px;align-items:start;border:1px solid rgba(83,104,255,.12);border-radius:18px;color:var(--ink-soft);background:rgba(83,104,255,.043);font-size:10px;line-height:1.65}
.payment-page-note .icon{width:20px;color:var(--blue)}
.market-config-action{width:100%;height:52px;line-height:52px;border:0;border-radius:17px;color:#fff;background:var(--blue);box-shadow:0 12px 28px rgba(83,104,255,.22);font-size:12px;font-weight:800;cursor:pointer}

.payment-complete{text-align:center;padding-top:34px}
.payment-complete-mark{width:72px;height:72px;margin:9px auto 17px;display:grid;place-items:center;border-radius:24px;color:#fff;background:linear-gradient(135deg,#18a860,#69e49a);box-shadow:0 16px 34px rgba(24,168,96,.22)}
.payment-complete-mark .icon{width:31px;height:31px}
.payment-complete h2{margin-bottom:8px;font-size:25px}
.payment-complete>p{margin:0 0 17px;color:var(--muted);font-size:11px;line-height:1.65}
.payment-complete-meta{margin-bottom:15px;padding:5px 15px;border:1px solid var(--line);border-radius:20px;text-align:left;background:rgba(255,255,255,.88)}
.payment-complete-meta div{min-height:45px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);font-size:11px}
.payment-complete-meta div:last-child{border-bottom:0}
.payment-complete-meta span{color:var(--muted)}
.payment-complete-actions{display:grid;grid-template-columns:.8fr 1.2fr;gap:9px}
.payment-complete-actions button{min-height:50px;line-height:50px;border:1px solid var(--line);border-radius:16px;background:#fff;font-size:11px;font-weight:800;cursor:pointer}
.payment-complete-actions button.primary{color:#fff;border-color:var(--blue);background:var(--blue)}
</style>
