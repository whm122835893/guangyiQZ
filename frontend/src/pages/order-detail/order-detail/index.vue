<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { http } from '../../../api/request'

const route = useRoute()
const router = useRouter()
const orderId = computed(() => route.query.order || '')
const order = ref({})
const loaded = ref(false)

onMounted(() => {
  http(`order/check?order_id=${orderId.value}`).then(r => {
    order.value = r.data?.order || {}
    loaded.value = true
  }).catch(() => { loaded.value = true })
})
const no = computed(() => order.value.order_no || `NO.${orderId.value}`)
const amount = computed(() => order.value.total != null ? Number(order.value.total).toFixed(2) : '0.00')
const num = computed(() => order.value.num || 1)
const created = computed(() => order.value.created_at || '订单创建')
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page subpage active" id="page-order-detail">
      <header class="detail-head">
        <button class="back-btn" aria-label="返回" @click="router.back()">
          <svg class="icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="detail-head-copy">
          <p class="eyebrow">ORDER / 订单记录</p>
          <h1>订单详情</h1>
        </div>
      </header>

      <!-- 订单状态卡 -->
      <div class="order-status-sheet">
        <div class="order-status-top">
          <div>
            <small>{{ order.type === 'want' ? '求购订单' : '首发订单' }}</small>
            <h2>{{ no }}</h2>
          </div>
          <span class="order-status-chip">{{ order.status === 1 ? '已支付' : '待支付' }}</span>
        </div>
        <div class="order-detail-product">
          <img src="/static/market/6b0599ffd64f2.webp" alt="" />
          <div>
            <span>COLLECTIBLE</span>
            <h3>{{ order.product_id ? '数字藏品' : '数据幻象' }}</h3>
            <p>数量 {{ num }} 份</p>
          </div>
        </div>
      </div>

      <!-- 金额账户 -->
      <div class="detail-ledger">
        <div class="detail-ledger-row">
          <div><small>藏品金额</small></div>
          <b>￥{{ amount }}</b>
        </div>
        <div class="detail-ledger-row">
          <div><small>支付账户</small></div>
          <b>汇付天下</b>
        </div>
      </div>

      <!-- 状态记录 -->
      <section class="section">
        <div class="section-head"><h2 class="section-title">状态记录 <small>STATUS</small></h2></div>
        <div class="order-detail-track">
          <div class="order-detail-step"><b>订单创建</b><span>{{ created }}</span></div>
        </div>
      </section>
    </section>
  </div>
</template>

<style scoped>
.page{padding:0 18px}
.detail-head{display:flex;align-items:center;min-height:62px;margin:0 -18px;padding:2px 18px 0}
.back-btn{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.detail-head-copy{flex:1;text-align:center;margin-left:-44px}
.detail-head-copy .eyebrow{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.detail-head-copy h1{margin:0;font-size:17px;line-height:22px}

.order-status-sheet{margin-bottom:16px;padding:18px;border:1px solid var(--line);border-radius:23px;background:rgba(255,255,255,.88)}
.order-status-top{display:flex;align-items:flex-start;justify-content:space-between}
.order-status-top small{display:block;margin-bottom:7px;color:var(--muted);font-size:8px}
.order-status-top h2{margin:0;font-size:25px;letter-spacing:-.02em}
.order-status-chip{min-height:28px;padding:0 10px;display:inline-flex;align-items:center;border-radius:999px;color:var(--blue);background:rgba(83,104,255,.08);font-size:8px;font-weight:800}
.order-detail-product{margin-top:18px;padding-top:15px;display:grid;grid-template-columns:74px 1fr;gap:13px;border-top:1px solid var(--line)}
.order-detail-product img{width:74px;height:74px;object-fit:cover;border-radius:17px}
.order-detail-product span{color:var(--blue);font-size:8px;font-weight:800;letter-spacing:.1em}
.order-detail-product h3{margin:7px 0 5px;font-size:14px}
.order-detail-product p{margin:0;color:var(--muted);font-size:10px}

.detail-ledger{margin-bottom:17px;padding:0 15px;overflow:hidden;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.84)}
.detail-ledger-row{min-height:66px;padding:12px 0;display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:1px solid var(--line)}
.detail-ledger-row:last-child{border-bottom:0}
.detail-ledger-row small{display:block;color:var(--muted);font-size:10px}
.detail-ledger-row b{font-size:11px}

.section-head{margin-bottom:11px;display:flex;align-items:center;justify-content:space-between}
.section-title{margin:0;font-size:18px}
.section-title small{margin-left:7px;color:var(--muted);font-size:8px;font-weight:700;letter-spacing:.16em;vertical-align:2px}
.order-detail-track{padding:3px 0 0 8px}
.order-detail-step{min-height:59px;padding-left:31px;position:relative;border-left:1px solid rgba(83,104,255,.18)}
.order-detail-step:before{content:"";position:absolute;left:-5px;top:2px;width:9px;height:9px;border:3px solid #eef1ff;border-radius:50%;background:var(--blue)}
.order-detail-step b{display:block;margin-bottom:4px;font-size:11px}
.order-detail-step span{color:var(--muted);font-size:10px}
</style>
