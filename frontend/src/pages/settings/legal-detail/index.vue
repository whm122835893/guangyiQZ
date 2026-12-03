<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import legal from '../../../data/legal.json'

const route = useRoute()
const router = useRouter()
const type = computed(() => Number(route.query.xieyis || route.query.type || 1))
const isTerms = computed(() => type.value !== 2)
const eyebrow = computed(() => (isTerms.value ? 'TERMS / 服务约定' : 'PRIVACY / 隐私保护'))
const title = computed(() => (isTerms.value ? '用户服务协议' : '隐私政策'))
const content = computed(() => (isTerms.value ? legal.terms : legal.privacy))

function copyLink() {
  const link = isTerms.value ? 'https://guangyi.art/legal/service' : 'https://guangyi.art/legal/privacy'
  if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {})
}
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page subpage active" id="page-legal-detail">
      <header class="detail-head">
        <button class="back-btn" aria-label="返回" @click="router.back()">
          <svg class="icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="detail-head-copy">
          <p class="eyebrow" id="legal-detail-eyebrow">{{ eyebrow }}</p>
          <h1 id="legal-detail-title">{{ title }}</h1>
        </div>
        <button class="head-tool copy-share" aria-label="复制协议链接" @click="copyLink">
          <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/></svg>
        </button>
      </header>
      <article class="legal-copy" id="legal-detail-copy">{{ content }}</article>
    </section>
  </div>
</template>

<style scoped>
.page{padding:0 18px 40px}
.detail-head{display:flex;align-items:center;min-height:62px;margin:0 -18px;padding:2px 18px 0;position:relative}
.back-btn{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.detail-head-copy{flex:1;text-align:center;margin-left:-44px;margin-right:-44px}
.detail-head-copy .eyebrow{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.detail-head-copy h1{margin:0;font-size:17px;line-height:22px}
.head-tool{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:rgba(255,255,255,.9);color:var(--ink);cursor:pointer}
.legal-copy{margin-top:14px;white-space:pre-wrap;color:var(--ink-soft);font-size:12px;line-height:1.85;word-break:break-word}
</style>
