<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { seriesDetail as d } from '../../../data/fifthBatch'
const router = useRouter()
const liked = ref(false)
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-details">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <button class="icon-btn round" :class="{liked}" aria-label="收藏" @click="liked=!liked">
          <svg width="20" height="20" viewBox="0 0 24 24" :fill="liked?'#ff5a7a':'none'" stroke="#121528" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
        </button>
      </header>

      <div class="art-card">
        <div class="art-main"><img :src="d.img" :alt="d.name" /></div>
        <div class="art-meta">
          <div><b>{{ d.tag }}</b><span class="lim">{{ d.limitLabel }} {{ d.limit }}</span></div>
          <div><em class="name-no">{{ d.name }} {{ d.serial }}</em></div>
        </div>
      </div>

      <div class="info-card">
        <div class="card-head"><h3>系列档案</h3><span>COLLECTION FILE</span></div>
        <div class="info-grid">
          <div><small>所属系列</small><b>{{ d.file.series }}</b></div>
          <div><small>发行方</small><b>{{ d.file.issuer }}</b></div>
          <div><small>发行总量</small><b>{{ d.file.total }}</b></div>
        </div>
      </div>

      <div class="info-card">
        <div class="card-head"><h3>作品介绍</h3><span>WORK PROFILE</span></div>
        <p class="intro">{{ d.file.intro }}</p>
        <div class="work-art"><img :src="d.img" :alt="d.name" /></div>
      </div>

      <div class="info-card">
        <div class="card-head"><h3>权益与发行说明</h3><span>RIGHTS &amp; ISSUE</span></div>
        <p class="intro">{{ d.file.rights }}</p>
        <div class="market-line"><b>市场状态</b><span>{{ d.file.market }}</span></div>
        <p class="intro small">{{ d.file.marketNote }}</p>
      </div>
    </section>
    <div class="bottom-price">
      <div class="bp-price"><span>商品价格</span><b>{{ d.price }}</b></div>
      <button class="bp-buy" @click="router.push({path:'/pages/market/market-payment'})">{{ d.buyLabel }}</button>
    </div>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 90px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}.phead .icon-btn:last-child{justify-self:end}
.phead .icon-btn.liked{background:rgba(255,90,122,.1)}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.art-card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:14px;margin-bottom:14px}
/* 原站藏品详情主图：正方形居中、四周大留白（约 194×194 @390 视口），非撑满卡片 */
.art-main{display:flex;justify-content:center;background:linear-gradient(145deg,#f4f5fa,#eef0f8);border-radius:16px;overflow:hidden;box-shadow:inset 0 0 40px rgba(120,130,200,.05);padding:8px 0}
.art-main img{width:60%;aspect-ratio:1;height:auto;object-fit:cover;object-position:center 30%;border-radius:12px}
.art-meta{padding:14px 4px 2px}
.art-meta>div{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.art-meta b{color:var(--blue);font-size:11px;font-weight:800}
.art-meta em.name-no{color:var(--blue);font-size:13px;font-style:normal;font-weight:800}
.art-meta span.lim{color:var(--muted);font-size:10px}
.info-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:18px;margin-bottom:14px}
.card-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:14px}
.card-head h3{font-size:14px;margin:0}.card-head span{color:var(--muted);font-size:9px;letter-spacing:.08em}
.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.info-grid div{display:grid;gap:6px}.info-grid small{color:var(--muted);font-size:10px}.info-grid b{font-size:12px}
.intro{color:var(--muted);font-size:11px;line-height:1.8;margin:0}
.intro.small{margin-top:12px;font-size:10px}
.work-art{margin-top:12px;border-radius:14px;overflow:hidden;background:linear-gradient(180deg,#3a9a86,#1a6b5a);height:150px}
.work-art img{width:100%;height:100%;object-fit:cover;object-position:center 22%;opacity:.95}
.market-line{display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}
.market-line b{font-size:11px}.market-line span{color:var(--green);font-size:11px}
.bottom-price{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,430px);background:#fff;border-top:1px solid var(--line);padding:12px 18px calc(12px + env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:center;gap:12px;z-index:20}
.bp-price{display:flex;flex-direction:column;gap:2px}
.bottom-price span{color:var(--muted);font-size:10px}.bottom-price b{font-size:18px;color:var(--ink)}
.bp-buy{flex:1;max-width:190px;height:44px;border:0;border-radius:14px;background:linear-gradient(100deg,#5b6cff,#7c5bff);color:#fff;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(91,108,255,.25)}
@media(max-width:480px){.bottom-price{left:0;transform:none;width:100%}}
</style>
