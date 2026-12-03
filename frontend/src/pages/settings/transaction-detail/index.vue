<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { txDetail as d } from '../../../data/fifthBatch'
const router = useRouter()
const copied = ref(false)
function copy(){ if(navigator.clipboard) navigator.clipboard.writeText(d.rows[3].v).catch(()=>{}); copied.value=true; setTimeout(()=>copied.value=false,1500) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-txdetail">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <button class="icon-btn round" aria-label="复制" @click="copy">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>
        </button>
      </header>

      <div class="amount-card">
        <div class="ac-head"><span class="ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" stroke-width="1.8"><path d="M7 17 17 7M8 7h9v9"/></svg></span><em>{{ d.status }}</em></div>
        <div class="ac-amount">{{ d.amount }}</div>
        <div class="ac-desc">{{ d.desc }}</div>
      </div>

      <div class="detail-card">
        <div v-for="(r,i) in d.rows" :key="i" class="d-row"><span>{{ r.k }}</span><b>{{ r.v }}</b></div>
      </div>

      <div class="note">{{ d.note }}</div>
      <button class="dark-btn" @click="copied=true">{{ d.btn }}</button>
      <div v-if="copied" class="toast">已复制交易编号</div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}.phead .icon-btn:last-child{justify-self:end}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.amount-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px;margin-bottom:14px}
.ac-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
.ac-head .ico{width:38px;height:38px;border-radius:12px;background:rgba(108,120,255,.1);display:grid;place-items:center}
.ac-head em{color:var(--green);font-style:normal;font-size:10px;font-weight:700}
.ac-amount{font-size:30px;font-weight:800;letter-spacing:-.03em;margin-bottom:6px}
.ac-desc{color:var(--muted);font-size:11px}
.detail-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:4px 18px;margin-bottom:14px}
.d-row{display:flex;justify-content:space-between;align-items:center;padding:15px 0;border-bottom:1px solid var(--line);font-size:11px}
.d-row:last-child{border-bottom:none}.d-row span{color:var(--muted)}.d-row b{font-size:11px}
.note{color:var(--muted);font-size:10px;line-height:1.7;text-align:center;margin-bottom:18px}
.dark-btn{width:100%;height:50px;border:none;border-radius:16px;background:#1a1e34;color:#fff;font-size:13px;font-weight:700;cursor:pointer}
.toast{position:fixed;left:50%;bottom:120px;transform:translateX(-50%);background:rgba(20,24,44,.92);color:#fff;padding:10px 20px;border-radius:20px;font-size:12px;z-index:99}
</style>
