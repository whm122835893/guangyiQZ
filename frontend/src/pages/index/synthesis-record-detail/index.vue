<script setup>
import { useRouter } from 'vue-router'
import { synthRecordDetail as d } from '../../../data/fifthBatch'
const router = useRouter()
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-synthdetail">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <button class="icon-btn round" aria-label="帮助" @click="router.back()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.4 2.4 0 1 1 3.6 2.1c-.8.5-1.2 1-1.2 1.9"/><circle cx="12" cy="17" r=".6" fill="#121528"/></svg>
        </button>
      </header>

      <div class="task-card">
        <div class="task-top"><span>{{ d.taskNo }}</span><em>{{ d.status }}</em></div>
        <h2>{{ d.name }}</h2>
        <p>{{ d.desc }}</p>
      </div>

      <div class="sec-head"><h3>消耗与结果</h3><span>ASSET FLOW</span></div>
      <div class="flow-grid">
        <div v-for="(f,i) in d.flows" :key="i" class="flow-card">
          <img :src="f.img" alt="" />
          <span class="f-kind" :class="{gain:f.gain}">{{ f.kind }}</span>
          <b>{{ f.name }}</b>
          <small>{{ f.no }}</small>
        </div>
      </div>

      <div class="sec-head"><h3>任务进度</h3><span>STATUS</span></div>
      <div class="timeline">
        <div v-for="(t,i) in d.timeline" :key="i" class="tl-row">
          <span class="dot"></span>
          <div><b>{{ t.t }}</b><small>{{ t.d }}</small></div>
        </div>
      </div>

      <p class="note">{{ d.note }}</p>
      <div class="btns">
        <button class="ghost" @click="router.back()">{{ d.btns[0] }}</button>
        <button class="primary" @click="router.back()">{{ d.btns[1] }}</button>
      </div>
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
.task-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:18px;margin-bottom:24px}
.task-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.task-top span{color:var(--blue);font-size:11px;font-weight:700}
.task-top em{background:var(--green);color:#fff;font-style:normal;font-size:9px;padding:4px 10px;border-radius:12px}
.task-card h2{font-size:19px;margin:0 0 10px;letter-spacing:-.03em}
.task-card p{color:var(--muted);font-size:11px;line-height:1.7;margin:0}
.sec-head{display:flex;align-items:baseline;gap:8px;margin:0 0 14px}
.sec-head h3{font-size:15px;margin:0}.sec-head span{color:var(--muted);font-size:9px;letter-spacing:.1em}
.flow-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:26px}
.flow-card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px}
.flow-card img{width:52px;height:52px;border-radius:12px;object-fit:cover;margin-bottom:10px}
.flow-card .f-kind{display:block;color:var(--blue);font-size:9px;font-weight:700;margin-bottom:4px}
.flow-card .f-kind.gain{color:var(--green)}
.flow-card b{display:block;font-size:12px;margin-bottom:4px}
.flow-card small{color:var(--muted);font-size:9px}
.timeline{padding-left:6px;margin-bottom:20px;border-left:1px solid var(--line)}
.tl-row{position:relative;padding:0 0 20px 20px}
.tl-row .dot{position:absolute;left:-5px;top:2px;width:9px;height:9px;border-radius:50%;background:var(--blue)}
.tl-row div{display:grid;gap:4px}.tl-row b{font-size:11px}.tl-row small{color:var(--muted);font-size:9px}
.note{color:var(--muted);font-size:10px;line-height:1.7;margin-bottom:20px}
.btns{display:flex;gap:12px}
.btns button{flex:1;height:46px;border-radius:14px;font-size:12px;font-weight:700;cursor:pointer}
.btns .ghost{border:1px solid var(--line);background:#fff;color:var(--ink)}
.btns .primary{border:none;background:var(--blue);color:#fff}
</style>
