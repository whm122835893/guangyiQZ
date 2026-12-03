<script setup>
import { useRouter } from 'vue-router'
import { newsIndex as d } from '../../../data/fourthBatch'
const router = useRouter()
function open(n) {
  if (n.uuid) router.push({ path: '/pages/news/article-detail', query: { uuid: n.uuid } })
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-news-index">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>NOTICE ARCHIVE / 新闻索引</p><h1>全部新闻</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="intro-row">
        <div><p>PLATFORM NOTICE</p><h2>新闻记录</h2></div>
      </div>

      <div class="brief-grid">
        <article v-for="(n,i) in d.list" :key="i" class="brief-card" @click="open(n)">
          <img :src="n.img" :alt="n.title" />
          <div class="brief-body">
            <span class="cat">{{ n.cat }}</span>
            <h3>{{ n.title }}</h3>
            <small>阅读 {{ n.views }}</small>
          </div>
        </article>
      </div>

      <button class="load-more">加载更多新闻</button>
      <p class="page-tip">已显示第 1 页 · 下滑后可继续加载</p>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:24px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.intro-row{padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:16px}
.intro-row p{margin:0 0 5px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.intro-row h2{font-size:19px;letter-spacing:-.02em}
.brief-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:11px}
.brief-card{border:1px solid var(--line);border-radius:17px;background:rgba(255,255,255,.86);overflow:hidden;cursor:pointer}
.brief-card img{width:100%;aspect-ratio:1.25;object-fit:cover;background:#eef2fb}
.brief-body{padding:11px}
.cat{color:var(--blue);font-size:9px;font-weight:700}
.brief-body h3{font-size:11px;line-height:1.45;margin:6px 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.brief-body small{color:var(--muted);font-size:9px}
.load-more{width:100%;height:44px;margin-top:16px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.8);font-size:11px;color:var(--ink-soft);cursor:pointer}
.page-tip{text-align:center;color:var(--muted);font-size:9px;margin-top:12px}
</style>
