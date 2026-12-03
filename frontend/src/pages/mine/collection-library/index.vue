<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { collection } from '../../../data/thirdBatch'

const router = useRouter()
const tab = ref('all')
const tabs = computed(() => [
  { key: 'all', label: '全部', num: collection.length },
  { key: 'product', label: '山水之间', num: 1 },
  { key: 'box', label: '机械迷城', num: 1 }
])
const list = computed(() => {
  if (tab.value === 'product') return [collection[0]]
  if (tab.value === 'box') return [] // 原站持有盲盒 0
  return collection
})
function open(item) {
  router.push({ path: '/pages/mine/holding-detail', query: { pid: item.pid, uuid: String(item.pid), id: item.pid } })
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-collection">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>PRIVATE ARCHIVE / 私人陈列</p>
          <h1>我的藏品库</h1>
        </div>
        <button class="icon-btn round" aria-label="搜索" @click="router.push('/pages/market/index')">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
      </header>

      <div class="switcher">
        <button class="switch" :class="{on:tab==='all'||tab==='product'}" @click="tab='all'">数字藏品 <em>2</em></button>
        <button class="switch" :class="{on:tab==='box'}" @click="tab='box'">持有盲盒 <em>0</em></button>
      </div>

      <div class="filter-tabs">
        <button v-for="t in tabs" :key="t.key" class="chip" :class="{on:tab===t.key}" @click="tab=t.key">{{ t.label }} {{ t.num }}</button>
      </div>

      <div class="grid">
        <article v-for="item in list" :key="item.pid" class="card" @click="open(item)">
          <div class="thumb">
            <img :src="item.img" :alt="item.title" />
            <span class="badge">持有 {{ item.count }} 件</span>
          </div>
          <div class="meta">
            <h3>{{ item.title }}</h3>
            <div class="meta-foot"><span>{{ item.count }} 个编号</span><b>持有中</b></div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:20px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.switcher{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.62);margin-bottom:16px}
.switch{height:38px;border:0;border-radius:12px;background:transparent;color:var(--muted);font-size:12px;cursor:pointer}
.switch.on{background:#1a1e34;color:#fff;font-weight:700;box-shadow:0 6px 14px rgba(26,30,52,.18)}
.switch em{font-style:normal;opacity:.7;font-size:11px;margin-left:3px}
.filter-tabs{display:flex;gap:8px;overflow-x:auto;margin-bottom:16px;padding-bottom:2px;scrollbar-width:none}
.filter-tabs::-webkit-scrollbar{display:none}
.chip{flex:0 0 auto;height:34px;padding:0 15px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.7);color:var(--ink-soft);font-size:11px;cursor:pointer}
.chip.on{background:#1a1e34;color:#fff;border-color:#1a1e34}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.card{border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.9);overflow:hidden;box-shadow:0 10px 26px rgba(36,45,84,.06);cursor:pointer}
.card:active{transform:scale(.98)}
.thumb{position:relative;aspect-ratio:1;overflow:hidden;background:#eef2fb}
.thumb img{width:100%;height:100%;object-fit:cover;display:block}
.badge{position:absolute;left:10px;bottom:10px;padding:5px 9px;border-radius:8px;background:rgba(26,30,52,.72);color:#fff;font-size:10px;font-weight:700;backdrop-filter:blur(6px)}
.meta{padding:11px 12px 12px}
.meta h3{font-size:13px;margin-bottom:8px}
.meta-foot{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:var(--muted)}
.meta-foot b{color:var(--green);font-weight:700}
</style>
