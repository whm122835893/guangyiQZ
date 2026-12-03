<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-lotteryrecords">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>DRAW ARCHIVE / 抽奖档案</p><h1>抽奖记录</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="count-row"><span>记录总数</span><b>0</b></div>

      <div class="empty">
        <div class="empty-ico"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg></div>
        <h3>还没有抽奖记录</h3>
        <p>参与抽奖后，你的奖品与领取状态会展示在这里。</p>
        <button @click="router.push('/pages/index/lottery/index')">看看抽奖活动</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.count-row{display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);font-size:11px}
.count-row span{color:var(--muted)}.count-row b{font-size:16px}
.empty{text-align:center;padding-top:70px}
.empty-ico{width:66px;height:66px;border-radius:20px;background:rgba(108,120,255,.08);display:grid;place-items:center;margin:0 auto 18px}
.empty h3{font-size:15px;margin:0 0 8px}
.empty p{color:var(--muted);font-size:11px;margin:0 0 22px}
.empty button{border:none;background:var(--blue);color:#fff;border-radius:14px;padding:12px 24px;font-size:12px;font-weight:700;cursor:pointer}
</style>
