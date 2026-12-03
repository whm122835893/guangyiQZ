<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { http } from '../../../api/request'

const route = useRoute()
const router = useRouter()

// 原站默认商品（chunk 内默认值，1:1）
const info = ref({
  image: '/static/market/want-glitch.webp',
  series: '数据幻象 / 求购需求',
  name: '数据幻象 · 身份',
  reference: '当前最高求购价 ¥672',
  examine_max_ratio: 67200,
})
const pid = ref(route.query.id || '')
const isbox = ref(route.query.isbox || '0')
const quantity = ref(2)
const maxPrice = ref(672)

onMounted(() => {
  if (route.query.item) {
    try {
      const item = JSON.parse(route.query.item)
      info.value = { ...info.value, ...item }
      if (item.examine_max_ratio) maxPrice.value = Math.round(item.examine_max_ratio / 100)
    } catch (e) { /* 保留默认 */ }
  }
})

const maxPriceDisplay = computed(() => Number(maxPrice.value || 0).toFixed(2))
const totalDisplay = computed(() => (Number(quantity.value || 0) * Number(maxPrice.value || 0)).toFixed(2))

function updateQuantity(delta) {
  const n = Number(quantity.value) + delta
  if (n >= 1) quantity.value = n
}
function confirmBid() {
  if (Number(quantity.value) < 1) return
  if (Number(maxPrice.value) < 1) return
  http('makeWant', { money_price: Number(maxPrice.value), num: Number(quantity.value), product_id: pid.value, url: location.href }, 'post')
    .then(() => router.push('/pages/market/suu'))
    .catch(() => {})
}
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page subpage active" id="page-bid-create">
      <header class="detail-head">
        <button class="back-btn" aria-label="返回" @click="router.back()">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="detail-head-copy">
          <p class="eyebrow">PURCHASE REQUEST / 发起求购</p>
          <h1>设置求购需求</h1>
        </div>
        <button class="head-tool action" aria-label="帮助">?</button>
      </header>

      <!-- 商品信息卡 -->
      <article class="market-config-product">
        <img id="bid-create-image" :src="info.image" alt="发起求购藏品" />
        <div>
          <small id="bid-create-series">{{ info.series }}</small>
          <b id="bid-create-name">{{ info.name }}</b>
          <span id="bid-create-reference">{{ info.reference }}</span>
        </div>
      </article>

      <!-- 求购设置 -->
      <section class="market-config-panel">
        <div class="market-config-row">
          <div>
            <small>求购数量</small>
            <b>持有人可分批按该价格出售</b>
          </div>
          <div class="market-stepper">
            <button aria-label="减少求购数量" @click="updateQuantity(-1)">−</button>
            <input v-model="quantity" type="text" inputmode="numeric" aria-label="求购数量" />
            <button aria-label="增加求购数量" @click="updateQuantity(1)">+</button>
          </div>
        </div>
        <div class="market-config-row">
          <div>
            <small>最高单价</small>
            <b>成交单价不会超过该价格</b>
          </div>
          <label class="market-price-control">¥<input v-model="maxPrice" type="text" inputmode="decimal" aria-label="求购最高单价" /></label>
        </div>
      </section>

      <!-- 汇总 -->
      <section class="market-config-bill">
        <div><span>求购数量</span><b>{{ quantity }} 份</b></div>
        <div><span>最高单价</span><b>¥{{ maxPriceDisplay }}</b></div>
        <div class="total"><span>最多支付</span><b>¥{{ totalDisplay }}</b></div>
      </section>

      <!-- 规则说明 -->
      <aside class="market-config-rule">支付完成后求购单生效。部分成交会实时扣减需求数量；到期或取消后，未成交金额进入原路退回流程。</aside>

      <button class="market-config-action" @click="confirmBid">确认求购订单</button>
    </section>
  </div>
</template>

<style scoped>
/* 求购页：从原站 index.css 1:1 复制，坐标按真机实测（规则 1/3） */
.page{padding:0 18px}
.detail-head{display:flex;align-items:center;min-height:62px;margin:0 -18px;padding:2px 18px 0;position:relative}
.back-btn{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.detail-head-copy{flex:1;text-align:center;margin-left:-44px;margin-right:-44px}
.detail-head-copy .eyebrow{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.detail-head-copy h1{margin:0;font-size:17px;line-height:22px;letter-spacing:-.02em}
.head-tool{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);font-size:14px;font-weight:700;cursor:pointer}

.market-config-product{margin-top:18px;margin-bottom:16px;padding:12px;display:grid;grid-template-columns:70px 1fr;gap:12px;align-items:center;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.86)}
.market-config-product img{width:70px;height:70px;object-fit:cover;border-radius:16px}
.market-config-product small,.market-config-product b,.market-config-product span{display:block}
.market-config-product small{margin-bottom:5px;color:var(--blue);font-size:10px}
.market-config-product b{margin-bottom:5px;font-size:14px}
.market-config-product span{color:var(--muted);font-size:10px}

.market-config-panel{margin-bottom:15px;padding:5px 15px;border:1px solid var(--line);border-radius:21px;background:rgba(255,255,255,.88)}
.market-config-row{min-height:64px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;border-bottom:1px solid var(--line)}
.market-config-row:last-child{border-bottom:0}
.market-config-row small,.market-config-row b{display:block}
.market-config-row small{margin-bottom:4px;color:var(--muted);font-size:10px}
.market-config-row b{font-size:12px}
.market-stepper{display:grid;grid-template-columns:40px 58px 40px;gap:6px}
.market-stepper button{width:40px;height:40px;line-height:40px;border:1px solid var(--line);border-radius:50%;background:#fff;font-size:18px;cursor:pointer}
.market-stepper input{min-width:0;width:58px;height:40px;border:1px solid var(--line);border-radius:12px;text-align:center;outline:0;background:#fff;font-size:12px}
.market-price-control{display:flex;align-items:center;gap:4px;color:var(--ink);font-size:12px}
.market-price-control input{min-width:0;width:80px;height:40px;padding:0 8px;border:1px solid var(--line);border-radius:12px;text-align:center;outline:0;background:#fff;font-size:12px}

.market-config-bill{margin-bottom:15px;overflow:hidden;border:1px solid rgba(83,104,255,.13);border-radius:20px;background:linear-gradient(135deg,rgba(83,104,255,.06),rgba(255,255,255,.92))}
.market-config-bill>div{min-height:46px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid rgba(83,104,255,.09);font-size:11px}
.market-config-bill>div:last-child{border-bottom:0}
.market-config-bill span{color:var(--muted)}
.market-config-bill b{font-weight:700}
.market-config-bill .total b{color:var(--blue);font-size:16px}

.market-config-rule{margin-bottom:16px;padding:14px 15px;border-left:3px solid var(--blue);border-radius:4px 17px 17px 4px;color:var(--ink-soft);background:rgba(83,104,255,.055);font-size:11px;line-height:1.7}
.market-config-action{width:100%;height:52px;line-height:52px;border:0;border-radius:17px;color:#fff;background:var(--blue);box-shadow:0 12px 28px rgba(83,104,255,.22);font-size:12px;font-weight:800;cursor:pointer}
</style>
