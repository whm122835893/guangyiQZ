<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { txRecords as d } from '../../../data/fourthBatch'
const router = useRouter()
const tab = ref('全部')
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-txrecords">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>ASSET LEDGER / 资产账本</p><h1>交易记录</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="summary">
        <small>{{ d.month }}</small>
        <div class="net-row"><b>{{ d.net }}</b><span>共 {{ d.count }} 笔流动</span></div>
      </div>

      <div class="tabs">
        <button v-for="t in d.tabLabels" :key="t" :class="{on:tab===t}" @click="tab=t">{{ t }}</button>
      </div>

      <div class="group-head"><h3>{{ d.group }}</h3><span>收入 {{ d.income }} / 支出 {{ d.expense }}</span></div>
      <div class="tx-list">
        <div v-for="(t,i) in d.list" :key="i" class="tx-row">
          <div class="date"><b>{{ t.day }}</b><small>{{ t.mon }}</small></div>
          <div class="tx-body">
            <h4>{{ t.type }} · {{ t.name }}</h4>
            <p>{{ t.time }}</p>
          </div>
          <b class="amount" :class="t.kind">{{ t.amount }}</b>
        </div>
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
.summary{padding-bottom:18px;border-bottom:1px solid var(--line)}
.summary small{color:var(--muted);font-size:10px}
.net-row{display:flex;justify-content:space-between;align-items:center;margin-top:8px}
.net-row b{font-size:28px;letter-spacing:-.03em}
.net-row span{color:var(--green);font-size:10px}
.tabs{display:flex;gap:8px;margin:16px 0 18px}
.tabs button{height:32px;padding:0 16px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.7);color:var(--muted);font-size:10px;cursor:pointer}
.tabs button.on{background:#1a1e34;color:#fff;border-color:#1a1e34}
.group-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.group-head h3{font-size:14px}.group-head span{color:var(--muted);font-size:10px}
.tx-list{border-top:1px solid var(--line)}
.tx-row{display:grid;grid-template-columns:38px 1fr auto;gap:12px;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)}
.date{display:grid;text-align:center}
.date b{color:var(--blue);font-size:16px}
.date small{color:var(--muted);font-size:8px;letter-spacing:.08em}
.tx-body h4{font-size:11px;margin-bottom:5px}
.tx-body p{color:var(--muted);font-size:9px;margin:0}
.amount{font-size:13px}
.amount.in{color:var(--green)}.amount.out{color:var(--red)}.amount.none{color:var(--muted)}
</style>
