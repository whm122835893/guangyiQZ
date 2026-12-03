<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { announcements as d } from '../../../data/fourthBatch'

const router = useRouter()
const tab = ref('全部')
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-announcements">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>NOTICE ARCHIVE / 公告索引</p><h1>全部公告</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="intro-row">
        <div><p>PLATFORM NOTICE</p><h2>平台公告记录</h2></div>
        <span>共 {{ d.total }} 条</span>
      </div>
      <div class="tabs">
        <button v-for="t in d.tabs" :key="t" :class="{on:tab===t}" @click="tab=t">{{ t }}</button>
      </div>

      <div class="list">
        <article v-for="(a,i) in d.list" :key="i" class="item" @click="router.push('/pages/index/notifications/detail')">
          <div class="tag-box" :class="{act:a.tag==='活动公告'}">{{ a.tag.replace('公告','') }}</div>
          <div class="i-body">
            <h3>{{ a.title }}</h3>
            <div class="i-meta"><b>{{ a.time }}</b><span>{{ a.day }}</span></div>
          </div>
        </article>
      </div>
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
.intro-row{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:14px;border-bottom:1px solid var(--line)}
.intro-row p{margin:0 0 5px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.intro-row h2{font-size:19px;letter-spacing:-.02em}
.intro-row span{color:var(--muted);font-size:10px}
.tabs{display:flex;gap:7px;overflow-x:auto;padding:16px 0 14px;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tabs button{flex:0 0 auto;height:32px;padding:0 14px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.7);color:var(--muted);font-size:10px;cursor:pointer}
.tabs button.on{background:#1a1e34;color:#fff;border-color:#1a1e34}
.list{display:grid;gap:10px}
.item{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.86);cursor:pointer}
.tag-box{flex:0 0 50px;height:50px;display:grid;place-items:center;border-radius:12px;background:rgba(83,104,255,.09);color:var(--blue);font-size:10px;font-weight:700;text-align:center;line-height:1.2;padding:4px}
.tag-box.act{background:rgba(141,103,248,.1);color:var(--violet)}
.i-body{flex:1;min-width:0}
.i-body h3{font-size:12px;line-height:1.4;margin-bottom:7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.i-meta{display:flex;justify-content:space-between;align-items:center}
.i-meta b{color:var(--muted);font-size:10px}
.i-meta span{color:var(--muted);font-size:9px}
</style>
