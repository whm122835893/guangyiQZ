<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-favorites">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>FAVORITES / 收藏藏品</p><h1>我的收藏</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="count-row">
        <b>0 <span>件收藏</span></b>
        <button class="sort">排序 <em>最近收藏</em></button>
      </div>

      <div class="sub-row">
        <h3>收藏藏品</h3>
        <span>显示 0 件</span>
      </div>

      <div class="empty-card">
        <h2>暂时没有收藏藏品</h2>
        <p>在市场或藏品详情点击收藏后，藏品会集中显示在这里。</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.count-row{display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--line)}
.count-row b{font-size:20px}
.count-row b span{font-size:11px;font-weight:400;color:var(--ink-soft)}
.sort{border:0;background:transparent;color:var(--muted);font-size:11px;cursor:pointer}
.sort em{font-style:normal;color:var(--ink);margin-left:4px}
.sub-row{display:flex;justify-content:space-between;align-items:center;margin:20px 0 14px}
.sub-row h3{font-size:14px}
.sub-row span{color:var(--muted);font-size:10px}
.empty-card{min-height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;border:1px dashed rgba(83,104,255,.25);border-radius:20px;background:rgba(255,255,255,.7)}
.empty-card h2{font-size:14px;margin-bottom:10px}
.empty-card p{color:var(--muted);font-size:11px;line-height:1.7;max-width:260px}
</style>
