<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const domains = ['首发', '购买', '寄售', '求购']
const domain = ref('首发')
const statuses = ['全部', '待付款', '已完成', '已关闭']
const status = ref('待付款')
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-orders">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>ORDERS / 订单管理</p>
          <h1>我的订单</h1>
        </div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="domain-tabs">
        <button v-for="d in domains" :key="d" :class="{on:domain===d}" @click="domain=d">{{ d }}</button>
      </div>

      <div class="status-tabs">
        <button v-for="s in statuses" :key="s" :class="{on:status===s}" @click="status=s">{{ s }}</button>
      </div>

      <div class="empty-card">
        <div class="empty-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
        </div>
        <h3>暂无对应记录</h3>
        <p>当前分类下没有订单，可以切换其他状态继续查看。</p>
        <button @click="router.push('/pages/market/index')">前往市场看看</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.domain-tabs{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--line);margin-bottom:14px}
.domain-tabs button{height:44px;border:0;background:transparent;color:var(--muted);font-size:12px;cursor:pointer;position:relative}
.domain-tabs button.on{color:var(--ink);font-weight:700}
/* 源站实测：下划线 30×3px，蓝→青渐变（此前误记成青→蓝→紫，2026-11-26 对照修正） */
.domain-tabs button.on:after{content:"";position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:30px;height:3px;border-radius:3px;background:linear-gradient(90deg,#5368ff,#22c9e6)}
/* 源站实测：胶囊容器浅灰蓝底 rgba(239,243,251,.88)、边框 rgba(83,104,255,.08)、圆角18、高50（2026-11-26 对照修正） */
.status-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:5px;height:50px;border:1px solid rgba(83,104,255,.08);border-radius:18px;background:rgba(239,243,251,.88);margin-bottom:18px}
.status-tabs button{height:34px;border:0;border-radius:11px;background:transparent;color:var(--muted);font-size:11px;cursor:pointer}
.status-tabs button.on{background:#1a1e34;color:#fff;font-weight:700}
.empty-card{min-height:240px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;border:1px dashed rgba(83,104,255,.28);border-radius:22px;background:rgba(255,255,255,.72)}
.empty-icon{width:56px;height:56px;display:grid;place-items:center;border-radius:50%;background:rgba(83,104,255,.08);margin-bottom:16px}
.empty-card h3{font-size:14px;margin-bottom:8px}
.empty-card p{max-width:230px;color:var(--muted);font-size:11px;line-height:1.7;margin-bottom:20px}
.empty-card button{height:44px;padding:0 28px;border:0;border-radius:14px;background:#1a1e34;color:#fff;font-size:12px;font-weight:700;cursor:pointer;box-shadow:0 8px 18px rgba(26,30,52,.2)}
</style>
