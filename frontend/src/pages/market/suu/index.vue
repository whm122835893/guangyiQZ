<script setup>
import { useRouter } from 'vue-router'
import { paySuccess as d } from '../../../data/fifthBatch'
const router = useRouter()
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-paysuccess">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="success-block">
        <div class="check"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4 10-10"/></svg></div>
        <h2>{{ d.status }}</h2>
        <p>{{ d.desc }}</p>
      </div>

      <div class="detail-card">
        <div v-for="(r,i) in d.rows" :key="i" class="d-row"><span>{{ r.k }}</span><b>{{ r.v }}</b></div>
      </div>

      <div class="btns">
        <button class="ghost" @click="router.back()">{{ d.btns[0] }}</button>
        <button class="primary" @click="router.push('/pages/mine/orders')">{{ d.btns[1] }}</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:30px}
.phead .back{justify-self:start}.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.success-block{text-align:center;margin-bottom:28px}
.check{width:72px;height:72px;border-radius:22px;background:linear-gradient(135deg,#34c88a,#28a870);display:grid;place-items:center;margin:0 auto 18px;box-shadow:0 12px 30px rgba(52,200,138,.3)}
.success-block h2{font-size:21px;margin:0 0 8px;letter-spacing:-.02em}
.success-block p{color:var(--muted);font-size:11px;line-height:1.7;margin:0}
.detail-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:4px 18px;margin-bottom:22px}
.d-row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line);font-size:11px}
.d-row:last-child{border-bottom:none}.d-row span{color:var(--muted)}.d-row b{font-size:11px}
.btns{display:flex;gap:12px}
.btns button{flex:1;height:48px;border-radius:14px;font-size:12px;font-weight:700;cursor:pointer}
.btns .ghost{border:1px solid var(--line);background:#fff;color:var(--ink)}
.btns .primary{border:none;background:var(--blue);color:#fff}
</style>
