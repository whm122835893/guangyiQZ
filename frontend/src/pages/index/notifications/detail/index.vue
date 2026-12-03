<script setup>
import { useRouter, useRoute } from 'vue-router'
import { noticeDetail as d } from '../../../../data/fourthBatch'

const router = useRouter()
const route = useRoute()
const title = route.query.title || d.title
const tag = route.query.type || d.tag
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page active" id="page-notice-detail">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>NOTICE / 用户通知</p><h1>公告详情</h1></div>
        <button class="icon-btn round" aria-label="分享">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </button>
      </header>

      <span class="tag">{{ tag }}</span>
      <h1 class="title">{{ title }}</h1>
      <div class="byline">撰稿：{{ d.author }} <em>{{ d.date }} 发布</em></div>
      <img class="banner" :src="d.banner" alt="寄售公告" />

      <div class="article">
        <p v-for="(p,i) in d.paras" :key="i">{{ p }}</p>
      </div>

      <div class="risk-card">
        <div class="risk-head"><span class="risk-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg></span><b>【光艺数字风险提示】</b></div>
        <p v-for="(r,i) in d.risk" :key="i">{{ r }}</p>
      </div>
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
.tag{color:var(--blue);font-size:10px;font-weight:700}
.title{font-size:23px;line-height:1.35;letter-spacing:-.02em;margin:8px 0 12px}
.byline{color:var(--muted);font-size:10px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.byline em{font-style:normal;margin-left:8px}
.banner{width:100%;aspect-ratio:16/7;object-fit:cover;border-radius:13px;margin:16px 0}
.article p{color:var(--ink-soft);font-size:12px;line-height:2;margin-bottom:16px}
.risk-card{padding:15px;border:1px solid rgba(83,104,255,.22);border-radius:16px;background:rgba(83,104,255,.05);margin-top:8px}
.risk-head{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.risk-icon{width:26px;height:26px;display:grid;place-items:center;border-radius:8px;background:rgba(83,104,255,.1)}
.risk-head b{color:var(--blue);font-size:12px}
.risk-card p{color:var(--ink-soft);font-size:11px;line-height:1.8;margin-bottom:8px}
</style>
