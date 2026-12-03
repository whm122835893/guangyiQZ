<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { http } from '../../api/request'
import BottomTabbar from '../../components/BottomTabbar.vue'

const router = useRouter()
const categories = ref([])
const goods = ref([])
const activeCat = ref(21) // 原站默认选中「周年庆」
const isBox = ref(0)
const searchQuery = ref('')

onMounted(() => {
  http('market/categories').then(r => { categories.value = r.data || [] }).catch(() => {})
  loadGoods()
})
function loadGoods() {
  const params = new URLSearchParams({ categorie_id: String(activeCat.value), is_box: String(isBox.value), key: searchQuery.value, per_page: '20' })
  http('market/goods?' + params.toString()).then(r => { goods.value = (r.data?.list || []) }).catch(() => {})
}
function selectCat(id) { activeCat.value = id; loadGoods() }
function switchType(box) { isBox.value = box; loadGoods() }
function onSearch(e) { searchQuery.value = e.target.value; loadGoods() }
function price(g) { return g.on_sell > 0 ? g.min_price / 100 : g.examine_max_ratio / 100 }
function fmtPrice(v) { return '￥' + Number(v).toFixed(2) }
function openDetail(g) { router.push({ path: '/pages/market/collectible-detail', query: { isbox: String(isBox.value), gid: String(g.gid || g.id) } }) }
function goFavorites() { router.push('/pages/market/favorites') }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page" id="page-market">
      <header class="page-heading market-heading">
        <div>
          <p class="eyebrow">MARKET / 实时流通</p>
          <h1 id="market-title">藏品市场</h1>
        </div>
        <div class="market-type-switch" role="tablist" aria-label="市场类型">
          <button class="market-type-tab" :class="{ active: isBox === 0 }" @click="switchType(0)">数字藏品</button>
          <button class="market-type-tab" :class="{ active: isBox === 1 }" @click="switchType(1)">盲盒</button>
        </div>
      </header>

      <div class="search-wrap">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input class="search" type="text" maxlength="30" placeholder="搜索藏品名称" @input="onSearch" />
      </div>

      <div class="chip-row" role="tablist" aria-label="藏品分类">
        <button v-for="c in categories" :key="c.id" class="chip" :class="{ active: activeCat === c.id }" @click="selectCat(c.id)">{{ c.title }}</button>
      </div>

      <section>
        <div class="section-head">
          <h2 class="section-title" id="market-section-title">{{ isBox === 1 ? '盲盒' : '数字藏品' }} <small>{{ isBox === 1 ? 'BLIND BOX' : 'DIGITAL' }}</small></h2>
          <button class="section-more action" @click="goFavorites">我的收藏<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
        <div class="collection-grid">
          <article v-for="g in goods" :key="g.uuid" class="collection-card action" @click="openDetail(g)">
            <div class="collection-media">
              <img :src="g.thumb" :alt="g.title" />
              <span class="status-pill" :class="g.on_sell > 0 ? 'live' : 'sold'">{{ g.on_sell > 0 ? '流通中' : '已退市' }}</span>
              <span class="serial">限量 {{ g.sell_num }} 份</span>
            </div>
            <div class="collection-body">
              <h3>{{ g.title }}</h3>
              <div class="price-line">
                <div><small>当前价</small><b>{{ fmtPrice(price(g)) }}</b></div>
                <span class="circulation">流通 {{ g.release_num }} 份</span>
              </div>
            </div>
          </article>
        </div>
      </section>
    </section>
    <BottomTabbar />
  </div>
</template>

<style scoped>
/* 从原站 index.css 1:1 移植，尺寸为浏览器实测像素（规则 1/3） */
.page{position:relative;z-index:1;padding:4px 18px 60px}
.page-heading{display:flex;align-items:center;justify-content:space-between;margin:0 2px 21px}
.market-heading{align-items:center}
.eyebrow{margin:0 0 6px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}
#market-title{margin:0;font-size:30px;line-height:1.15;letter-spacing:-.04em}
.market-type-switch{width:118px;margin:0;padding:3px;display:grid;grid-template-columns:1.35fr .8fr;gap:2px;border:1px solid rgba(112,124,165,.16);border-radius:999px;background:rgba(255,255,255,.58);box-shadow:inset 0 1px rgba(255,255,255,.82),0 5px 16px rgba(45,57,98,.05);backdrop-filter:blur(12px)}
.market-type-tab{min-width:0;min-height:28px;padding-inline:5px;border:0;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:5px;color:var(--muted);background:transparent;font-size:8px;font-weight:800;white-space:nowrap;cursor:pointer}
.market-type-tab.active{color:#435cff;background:rgba(235,239,255,.96);box-shadow:inset 0 0 0 1px rgba(83,104,255,.12),0 4px 10px rgba(83,104,255,.09)}
.market-type-tab.active:before{content:"";width:4px;height:4px;flex:none;border-radius:50%;background:currentColor;box-shadow:0 0 7px rgba(83,104,255,.56)}
.search-wrap{position:relative;margin-bottom:15px}
.search-wrap .icon{position:absolute;left:15px;top:50%;transform:translateY(-50%);width:19px;color:var(--muted)}
.search{width:100%;height:43px;padding:0 48px 0 44px;border:1px solid rgba(39,52,93,.08);outline:0;border-radius:18px;color:var(--ink);background:rgba(255,255,255,.88);box-shadow:var(--soft-shadow);font-family:inherit;font-size:13px}
.search::placeholder{color:#a1a7b7}
.chip-row{display:flex;gap:10px;overflow-x:auto;margin:-8px -18px 1px;padding:8px 18px 20px;scrollbar-width:none}
.chip-row::-webkit-scrollbar{display:none}
.chip{flex:none;min-height:44px;line-height:44px;padding:0 18px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.68);color:var(--ink-soft);font-size:11px;cursor:pointer;font-family:inherit}
.chip.active{color:#fff;border-color:var(--ink);background:var(--ink);box-shadow:0 8px 17px rgba(18,21,40,.15)}
.section-head{margin-bottom:13px;display:flex;align-items:center;justify-content:space-between}
.section-title{margin:0;font-size:18px}
.section-title small{margin-left:7px;color:var(--muted);font-size:8px;font-weight:700;letter-spacing:.16em;vertical-align:2px}
.section-more{min-height:44px;line-height:44px;margin:-10px -10px -10px 0;padding:0 10px;border:0;display:inline-flex;align-items:center;gap:2px;background:transparent;color:var(--muted);font-size:11px;cursor:pointer}
.section-more .icon{width:15px;height:15px}
.collection-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}
.collection-card{overflow:hidden;border:1px solid var(--line);border-radius:21px;background:rgba(255,255,255,.9);box-shadow:var(--soft-shadow);cursor:pointer}
.collection-media{position:relative;aspect-ratio:1/1;overflow:hidden;border-radius:20px 20px 15px 15px;background:#edf0f6}
.collection-media img{width:100%;height:100%;object-fit:cover;display:block}
.status-pill{position:absolute;z-index:2;top:10px;left:10px;padding:6px 9px;border-radius:999px;font-size:9px;font-weight:800;backdrop-filter:blur(12px)}
.status-pill:before{content:"";display:inline-block;width:5px;height:5px;margin-right:5px;border-radius:50%;vertical-align:1px}
.status-pill.live{color:rgba(255,255,255,.96);border-color:rgba(255,255,255,.18);background:rgba(13,17,31,.68)}
.status-pill.live:before{background:#18a860;box-shadow:0 0 8px rgba(0,201,145,.64)}
.status-pill.sold{color:rgba(255,255,255,.78);border-color:rgba(255,255,255,.35);background:rgba(18,21,40,.62)}
.status-pill.sold:before{background:#b8bece}
.serial{position:absolute;right:9px;bottom:9px;padding:5px 7px;border-radius:8px;color:#fff;background:rgba(14,18,35,.48);backdrop-filter:blur(8px);font-size:8px}
.collection-body{padding:13px}
.collection-body h3{margin-bottom:8px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.price-line{display:flex;align-items:flex-end;justify-content:space-between}
.price-line small{display:block;margin-bottom:3px;color:var(--muted);font-size:8px}
.price-line b{font-size:15px}
.circulation{color:var(--blue);font-size:9px;font-weight:700}
</style>
