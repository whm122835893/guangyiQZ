<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signin as d } from '../../../data/thirdBatch'

const router = useRouter()
const signed = ref(false)
const days = ref([true, true, false, false, false, false, false]) // 原站当前签到状态
function sign() { if (!signed.value) { signed.value = true; days.value[2] = true } }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-qiandao">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>CHECK IN / 签到</p>
          <h1>签到活动</h1>
        </div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="hero">
        <div class="hero-copy">
          <h2>签到领<span>福利</span></h2>
          <p>参与活动领专属福利</p>
          <i class="hero-bar"></i>
        </div>
        <img class="hero-art" src="/static/third/lv_BJWC6LLH.png" alt="签到装饰" onerror="this.style.display='none'" />
      </div>

      <section class="card sign-card">
        <div class="card-title">
          <span class="c-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg></span>
          <b>连续签到天数</b>
          <em>{{ d.endTime }}</em>
        </div>
        <div class="day-grid">
          <div v-for="(day,i) in d.days" :key="i" class="day" :class="{done:days[i]}">
            <span>{{ day }}</span>
            <div class="day-box">
              <svg v-if="days[i]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b9c2d8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            </div>
          </div>
        </div>
        <button class="sign-btn" :class="{signed}" @click="sign">{{ signed ? '今日已签到' : '立即签到' }}</button>
      </section>

      <section class="card reward-card">
        <div class="card-title"><span class="c-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7ZM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z"/></svg></span><b>活动奖励</b></div>
        <div class="reward-item">
          <img :src="d.reward.img" :alt="d.reward.name" />
          <span>{{ d.reward.name }}</span>
        </div>
      </section>

      <section class="card rule-card">
        <div class="card-title"><span class="c-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/></svg></span><b>活动规则</b></div>
        <p v-for="(r,i) in d.rules" :key="i">{{ r }}</p>
      </section>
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
.hero{position:relative;display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.hero h2{font-size:30px;letter-spacing:-.04em;line-height:1.1}
.hero h2 span{color:var(--blue)}
.hero-copy p{color:var(--muted);font-size:11px;margin-top:6px}
.hero-bar{display:block;width:30px;height:3px;border-radius:2px;background:var(--blue);margin-top:10px}
.hero-art{width:120px;height:auto;opacity:.9}
.card{padding:16px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.86);margin-bottom:12px}
.card-title{display:flex;align-items:center;gap:8px;margin-bottom:14px}
.c-icon{width:26px;height:26px;display:grid;place-items:center;border-radius:8px;background:rgba(83,104,255,.09)}
.card-title b{font-size:13px}
.card-title em{margin-left:auto;color:var(--muted);font-size:9px;font-style:normal}
.day-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-bottom:16px}
.day{text-align:center}
.day span{display:block;color:var(--muted);font-size:8px;margin-bottom:6px}
.day-box{height:38px;display:grid;place-items:center;border:1px dashed rgba(83,104,255,.22);border-radius:10px;background:rgba(238,242,251,.5)}
.day.done .day-box{border:1px solid rgba(83,104,255,.35);background:rgba(83,104,255,.09)}
.sign-btn{width:100%;height:46px;border:0;border-radius:14px;background:linear-gradient(90deg,#5368ff,#8d67f8);color:#fff;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(83,104,255,.28)}
.sign-btn.signed{background:var(--line);color:var(--muted);box-shadow:none}
.reward-item{display:flex;align-items:center;gap:12px}
.reward-item img{width:64px;height:64px;object-fit:cover;border-radius:12px;background:#eef2fb}
.reward-item span{font-size:12px;font-weight:700}
.rule-card p{color:var(--ink-soft);font-size:11px;line-height:1.9;margin-bottom:6px}
</style>
