<script setup>
import { useRouter } from 'vue-router'
import { ruleDetail as d } from '../../../data/fourthBatch'
const router = useRouter()
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-rule-detail">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>POLICY / 平台规则</p><h1>规则说明</h1></div>
        <button class="icon-btn round" aria-label="搜索">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
      </header>

      <div class="rule-head">
        <span class="big-no">{{ d.no }}</span>
        <div><p>{{ d.tag }}</p><h2>{{ d.title }}</h2></div>
      </div>
      <div class="chips"><span v-for="c in d.chips" :key="c">{{ c }}</span></div>
      <div class="divider"></div>
      <p class="intro">{{ d.intro }}</p>

      <div v-for="s in d.sections" :key="s.no" class="section">
        <span class="sec-no">{{ s.no }}</span>
        <div class="sec-body"><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
      </div>
      <div class="tip">{{ d.tip }}</div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:24px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.rule-head{display:flex;align-items:center;gap:14px;margin-bottom:18px}
.big-no{font-size:52px;font-weight:800;color:rgba(83,104,255,.14);line-height:1;letter-spacing:-.05em}
.rule-head p{margin:0 0 5px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.1em}
.rule-head h2{font-size:18px}
.chips{display:flex;gap:8px;margin-bottom:16px}
.chips span{padding:6px 11px;border-radius:9px;background:rgba(83,104,255,.08);color:var(--ink-soft);font-size:10px}
.divider{height:1px;background:var(--line);margin-bottom:16px}
.intro{color:var(--ink-soft);font-size:11px;line-height:1.8;margin-bottom:18px}
.section{display:grid;grid-template-columns:34px 1fr;gap:10px;padding:14px 0;border-top:1px solid var(--line)}
.sec-no{color:var(--blue);font-size:12px;font-weight:800;padding-top:2px}
.sec-body h3{font-size:12px;margin-bottom:6px}
.sec-body p{color:var(--ink-soft);font-size:11px;line-height:1.7;margin:0}
.tip{padding:13px;border-radius:12px;background:rgba(83,104,255,.05);color:var(--muted);font-size:10px;margin-top:16px}
</style>
