<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { marketFlow as d } from '../../../data/fourthBatch'

const router = useRouter()
const tabs = [`全部寄售 ${d.saleCount}`, `全部求购 ${d.wantCount}`]
const tab = ref(tabs[0])
const sort = ref('价格优先')
const sorts = ['价格优先', '最近更新', '数量优先']
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-marketflow">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>CIRCULATION / 市场流通</p><h1>全部流通</h1></div>
        <button class="icon-btn round" aria-label="刷新">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>
        </button>
      </header>

      <div class="market-banner">
        <img :src="d.marketImg" alt="数据幻象市场" />
        <div class="mb-copy">
          <p>MARKET / CIRCULATION</p>
          <h2>{{ d.title }}</h2>
          <small>{{ d.desc }}</small>
        </div>
      </div>

      <div class="big-tabs">
        <button v-for="t in tabs" :key="t" :class="{on:tab===t}" @click="tab=t">{{ t }}</button>
      </div>
      <div class="sort-tabs">
        <button v-for="s in sorts" :key="s" :class="{on:sort===s}" @click="sort=s">{{ s }}</button>
      </div>

      <div class="price-list">
        <div v-for="(p,i) in d.prices" :key="i" class="price-row">
          <div class="price"><b>¥{{ p }}</b></div>
          <button :class="{buy:i===0}" @click="router.push('/pages/order-detail/market-payment')">{{ i===0 ? '立即购买' : '购买' }}</button>
        </div>
      </div>
    </section>

    <div class="bottom-bar"><button class="batch-btn" @click="router.push('/pages/market/batch-buy')">批量购买</button></div>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 96px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.market-banner{display:flex;align-items:center;gap:13px;padding:13px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.85);margin-bottom:16px}
.market-banner img{width:56px;height:56px;object-fit:cover;border-radius:13px;background:#1a1e34}
.mb-copy p{margin:0 0 4px;color:var(--blue);font-size:8px;font-weight:800;letter-spacing:.12em}
.mb-copy h2{font-size:14px;margin-bottom:4px}
.mb-copy small{color:var(--muted);font-size:9px;line-height:1.5;display:block}
.big-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:5px;border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.6);margin-bottom:14px}
.big-tabs button{height:38px;border:0;border-radius:10px;background:transparent;color:var(--muted);font-size:11px;cursor:pointer}
.big-tabs button.on{background:#1a1e34;color:#fff;font-weight:700}
.sort-tabs{display:flex;gap:8px;margin-bottom:14px}
.sort-tabs button{height:32px;padding:0 14px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.7);color:var(--muted);font-size:10px;cursor:pointer}
.sort-tabs button.on{background:#1a1e34;color:#fff;border-color:#1a1e34}
.price-list{border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.86);padding:0 14px}
.price-row{display:flex;justify-content:space-between;align-items:center;padding:14px 2px;border-bottom:1px solid var(--line)}
.price-row:last-child{border-bottom:0}
.price b{font-size:15px}
.price-row button{border:0;background:transparent;color:var(--blue);font-size:11px;font-weight:700;cursor:pointer}
.price-row button.buy{font-weight:700}
.bottom-bar{position:fixed;z-index:20;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,430px);padding:12px 18px calc(12px + env(safe-area-inset-bottom));background:rgba(248,250,255,.92);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.batch-btn{width:100%;height:46px;border:0;border-radius:14px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;cursor:pointer;box-shadow:0 8px 18px rgba(83,104,255,.28)}
@media(max-width:480px){.bottom-bar{left:0;transform:none;width:100%}}
</style>
