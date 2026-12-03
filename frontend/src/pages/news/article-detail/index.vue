<script setup>
import { useRouter } from 'vue-router'
import { articleDetail as d } from '../../../data/fourthBatch'
const router = useRouter()
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page active" id="page-article">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>NOTICE / 新闻资讯</p><h1>新闻资讯</h1></div>
        <button class="icon-btn round" aria-label="分享">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </button>
      </header>

      <span class="cat">{{ d.cat }}</span>
      <h1 class="title">{{ d.title }}</h1>
      <div class="byline"><span>{{ d.date }}</span><em>阅读 {{ d.views }}</em></div>

      <div class="article">
        <p v-for="(p,i) in d.paras" :key="i">{{ p }}</p>
      </div>

      <div class="embed-card">
        <div class="embed-img-wrap"><img :src="d.embed.img" alt="人民日报报道" /></div>
        <div class="embed-body">
          <div class="embed-top"><b>人民日报</b><span>{{ d.embed.date }}</span></div>
          <h3>{{ d.embed.title }}</h3>
          <small>｜{{ d.embed.source }} 浏览量{{ d.embed.views }}</small>
          <div class="audio-row"><span>点击播放本文，约 5分20秒</span><button aria-label="播放"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M4 9v6h4l5 5V4L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4Z"/></svg></button></div>
        </div>
      </div>
      <p class="orig-title">{{ d.origTitle }}</p>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.cat{color:var(--blue);font-size:10px;font-weight:700}
.title{font-size:22px;line-height:1.35;letter-spacing:-.02em;margin:8px 0 14px}
.byline{display:flex;justify-content:space-between;color:var(--muted);font-size:10px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.byline em{font-style:normal}
.article{margin-top:18px}
.article p{color:var(--ink-soft);font-size:12.5px;line-height:2;margin-bottom:18px;text-align:justify}
.embed-card{border:1px solid var(--line);border-radius:16px;background:#fff;overflow:hidden;margin:8px 0 18px}
.embed-img-wrap{position:relative;background:#f5f6fb;padding:12px}
.embed-img-wrap img{width:100%;object-fit:contain;display:block;max-height:200px}
.embed-body{padding:14px}
.embed-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.embed-top b{font-size:12px;color:#c0392b}
.embed-top span{color:var(--muted);font-size:9px}
.embed-body h3{font-size:14px;line-height:1.5;margin-bottom:8px}
.embed-body small{color:var(--muted);font-size:9px}
.audio-row{display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding:9px 11px;border:1px solid var(--line);border-radius:11px;background:#fafbff}
.audio-row span{color:var(--ink-soft);font-size:10px}
.audio-row button{width:32px;height:32px;border:0;border-radius:9px;background:#e8543f;display:grid;place-items:center;cursor:pointer}
.orig-title{font-size:13px;font-weight:700;text-align:center;margin-top:8px}
</style>
