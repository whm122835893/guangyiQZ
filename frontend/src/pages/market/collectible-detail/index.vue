<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { http } from '../../../api/request'

const route = useRoute()
const router = useRouter()
const gid = computed(() => route.query.gid || '661')
const info = ref({})
const list = ref([])
const tab = ref(0)          // 0=寄售 1=求购
const liked = ref(false)
const loading = ref(true)

onMounted(() => {
  http(`market/resales?product_id=${gid.value}&per_page=20&page=1`).then(r => {
    info.value = r.data?.info || {}
    list.value = r.data?.list || []
    loading.value = false
  }).catch(() => { loading.value = false })
  http(`market/likeStatus?product_id=${gid.value}`).then(r => { liked.value = !!r.data?.is_like }).catch(() => {})
})

function toggleLike() { liked.value = !liked.value }
// 源站藏品编号为 5 位补零（#04272 / #00720），2026-11-26 对照修正
const padNo = n => String(n ?? '').padStart(5, '0')
function buy(item) { router.push({ path: '/pages/market/batch-buy', query: { gid: String(gid.value), id: String(item.id), price: item.money_price } }) }
function quickBuy() { router.push({ path: '/pages/order-detail/market-payment', query: { gid: String(gid.value) } }) }
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page subpage active" id="page-collectible-detail">
      <!-- 顶部导航 -->
      <header class="detail-head market-detail-head">
        <button class="back-btn" aria-label="返回" @click="router.back()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="detail-head-copy">
          <p class="eyebrow">TRADE TERMINAL / 交易终端</p>
          <h1 id="collectible-detail-heading">藏品详情</h1>
        </div>
        <button class="head-tool copy-share" aria-label="复制链接" @click="liked = liked">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/></svg>
        </button>
      </header>

      <!-- 藏品信息卡 -->
      <div class="tpopdneg">
        <div class="hero-top">
          <img class="imgv" :src="info.thumb || '/static/market/6b0599ffd64f2.webp'" alt="" />
          <div class="hero-info">
            <span class="yishu">数字艺术</span>
            <div class="viewtitrler">{{ info.title || '黄天化' }}</div>
            <div class="mals">创作者 · 光艺</div>
          </div>
        </div>
        <div class="hero-meta">
          <div><span class="meta-k">发行方</span><span class="meta-v">光艺</span></div>
          <div class="meta-num">限量 {{ info.sell_num || 99252 }} 份</div>
        </div>

        <!-- 寄售/求购切换 -->
        <div class="tabs">
          <div class="tapqiu" :class="{ activd: tab === 0 }" @click="tab = 0">寄售</div>
          <div class="tabs-gap"></div>
          <div class="tapqiu" :class="{ activd: tab === 1 }" @click="tab = 1">求购</div>
        </div>

        <!-- 在售列表 -->
        <div class="market-flow-list" id="market-flow-list">
          <template v-if="tab === 0">
            <div v-for="(item, i) in list" :key="item.id" class="market-flow-row" @click="buy(item)">
              <div class="row-copy">
                <b>{{ item.title }}</b>
                <small>藏品编号 #{{ padNo(item.nftId) }}</small>
              </div>
              <div class="market-flow-price">
                <strong>￥{{ item.money_price }}</strong>
                <span :class="{ lowest: i === 0 }">{{ i === 0 ? '最低价 · 购买' : '购买' }}</span>
              </div>
            </div>
            <div v-if="!loading && list.length === 0" class="market-flow-empty">暂无在售藏品</div>
          </template>
          <div v-else class="market-flow-empty">暂无求购信息</div>
        </div>
      </div>

      <!-- 底部操作栏 -->
      <div class="trade-action-row">
        <button class="collect" :class="{ on: liked }" @click="toggleLike">
          <svg viewBox="0 0 24 24" :fill="liked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          <span>收藏</span>
        </button>
        <button class="wide-action blue" @click="quickBuy">快捷下单</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 藏品详情：从原站实测 DOM + CSS 1:1 移植（规则 1/3） */
.page{padding:0 18px 0}
.market-detail-head{display:flex;align-items:center;min-height:62px;margin:0 -18px;padding:5px 18px 0;position:relative}
.back-btn{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.back-btn svg{width:19px;height:19px}
.detail-head-copy{flex:1;text-align:center;margin-left:-44px}
.detail-head-copy .eyebrow{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.detail-head-copy h1{margin:0;font-size:17px;line-height:22px;letter-spacing:-.02em}
.head-tool{width:40px;height:40px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}

.tpopdneg{margin-top:19px}
.hero-top{display:flex;align-items:center;padding-top:14px;padding-left:17px}
.imgv{width:112px;height:112px;flex:none;margin-right:14px;border-radius:19px;object-fit:cover;background:#edf0f6}
.hero-info{min-width:0}
.yishu{display:inline-block;padding:4px 10px;border-radius:6px;color:var(--blue);background:rgba(83,104,255,.09);font-size:9px;font-weight:700}
.viewtitrler{margin:10px 0;font-size:14px;font-weight:700}
.mals{color:var(--muted);font-size:10px}
.hero-meta{display:flex;align-items:center;justify-content:space-between;height:32px;margin:10px 15px 0;padding-top:10px;border-top:1px solid rgba(83,104,255,.09)}
.meta-k{color:#8f96aa;font-size:8px}
.meta-v{margin-left:7px;color:#606981;font-size:8px}
.meta-num{color:#606981;font-size:8px}

.tabs{display:flex;justify-content:space-between;margin-top:15px}
.tapqiu{flex:1;height:40px;line-height:40px;text-align:center;border-radius:16px;color:var(--muted);background:rgba(255,255,255,.9);font-size:11px;font-weight:700;cursor:pointer}
.tapqiu.activd{color:#fff;background:var(--ink)}
.tabs-gap{width:10px;flex:none}

.market-flow-list{margin-top:15px;padding:0 15px 75px;border-radius:18px;background:#feffff}
.market-flow-row{display:flex;align-items:center;justify-content:space-between;min-height:64px;border-bottom:1px solid rgba(83,104,255,.07);cursor:pointer}
.market-flow-row:last-child{border-bottom:0}
.row-copy b{display:block;margin-bottom:4px;font-size:13px;font-weight:600}
.row-copy small{display:block;color:var(--muted);font-size:9px}
.market-flow-price{text-align:right}
.market-flow-price strong{display:block;margin-bottom:5px;font-size:14px}
.market-flow-price span{color:var(--blue);font-size:9px;font-weight:700}
.market-flow-price span.lowest{color:#e8912c}
.market-flow-empty{padding:40px 0;text-align:center;color:var(--muted);font-size:11px}

.trade-action-row{position:fixed;z-index:20;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;min-height:74px;padding:10px 18px;border-top:1px solid var(--line);background:rgba(255,255,255,.96);backdrop-filter:blur(16px)}
.collect{width:56px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:transparent;color:#606981;cursor:pointer}
.collect svg{width:22px;height:22px}
.collect.on{color:#ff5a6a}
.collect span{font-size:9px}
.wide-action{flex:1;height:52px;line-height:52px;border:0;border-radius:17px;font-size:12px;font-weight:800;cursor:pointer}
.wide-action.blue{color:#fff;background:var(--blue);box-shadow:0 10px 22px rgba(83,104,255,.22)}
/* 详情页底部栏固定在视口底部：
   1) pageIn 动画的 transform 会创建包含块使 fixed 失效 → 详情页改用纯 opacity 淡入
   2) 真机窄屏取消 app-shell 滚动容器，让 fixed 相对视口 */
#page-collectible-detail.active{animation:none}
@media (max-width:480px){
  .app-shell.detail-mode{overflow-y:visible!important;overflow-x:hidden!important}
  .trade-action-row{left:0;right:0;position:fixed;bottom:0}
}
</style>
