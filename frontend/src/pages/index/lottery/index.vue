<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { lotteryGoods } from '../../../data/thirdBatch'

const router = useRouter()
const spinning = ref(false)
const result = ref(null)
const history = ref([])
const winIndex = ref(4) // 中心位结果

// 3x3 布局：索引 0-7 对应外围 8 格，中心为抽奖按钮
const cells = computed(() => {
  const g = lotteryGoods
  // 顺序：左上→右上→右中→右下→左下→左中，中心留按钮
  return [g[0], g[1], g[2], g[5], g[7], g[6], g[3], g[4]]
})
const gridOrder = [0, 1, 2, 5, null, 4, 6, 7, 3] // null 表示中心按钮

function spin() {
  if (spinning.value) return
  spinning.value = true
  result.value = null
  setTimeout(() => {
    const pick = lotteryGoods[Math.floor(Math.random() * lotteryGoods.length)]
    result.value = pick
    history.value.unshift({ name: pick.title, time: nowTime() })
    spinning.value = false
  }, 1200)
}
function nowTime() {
  const d = new Date()
  const p = n => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-lottery">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>LUCKY DRAW / 星轨抽取</p>
          <h1>幸运抽奖</h1>
        </div>
        <button class="icon-btn round" aria-label="帮助">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.8.6-1.5 1.1-1.5 2.2"/><path d="M12 17h.01"/></svg>
        </button>
      </header>

      <div class="pool-label"><span>POOL 08 / SUMMER</span><b>11-11 21:00 结束</b></div>
      <h2 class="act-title">《抽奖券(双十一专场)》抽奖活动</h2>
      <p class="act-desc">包含限定数字藏品、藏品碎片与平台积分，点击抽取后由结果弹层揭晓奖品。</p>

      <section class="grid-card">
        <div class="grid-head">LUCKY GRID / 八格轮闪</div>
        <div class="wheel" :class="{spinning}">
          <template v-for="(idx,i) in gridOrder" :key="i">
            <button v-if="idx===null" class="spin-cell center" @click="spin">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>
              <b>开始抽奖</b>
              <small>点击启动轮闪</small>
            </button>
            <div v-else class="spin-cell prize" :class="{win:spinning&&idx===winIndex}">
              <img :src="lotteryGoods[idx].img" :alt="lotteryGoods[idx].title" />
              <span>{{ lotteryGoods[idx].title }}</span>
            </div>
          </template>
        </div>
        <div class="grid-foot"><span>抽奖消耗规则待活动公布</span><b>等待抽取</b></div>
      </section>

      <div class="history-head"><h3>抽奖记录 <small>DRAW HISTORY</small></h3><span>全部</span></div>
      <div class="history-card">
        <template v-if="history.length">
          <div v-for="(h,i) in history" :key="i" class="history-row">
            <span class="h-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>
            <div><b>{{ h.name }}</b><small>{{ h.time }}</small></div>
          </div>
        </template>
        <template v-else>
          <div class="h-empty-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9aa6c8" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div>
          <b>还没有抽奖记录</b>
          <p>参与抽奖后，每一次惊喜都会记录在这里。</p>
        </template>
      </div>
    </section>

    <div class="bottom-bar"><button class="spin-btn" :class="{spinning}" @click="spin">{{ spinning ? '轮闪中…' : '开始抽奖' }}</button></div>

    <div v-if="result" class="toast-mask" @click="result=null">
      <div class="result-card">
        <p class="result-eyebrow">CONGRATULATIONS / 恭喜</p>
        <img :src="result.img" :alt="result.title" />
        <h3>{{ result.title }}</h3>
        <p class="result-tip">奖品已放入您的藏品库，请留意查收。</p>
        <button @click="result=null">收下奖品</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 96px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:20px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.pool-label{display:flex;justify-content:space-between;font-size:9px;font-weight:800;letter-spacing:.08em;margin-bottom:8px}
.pool-label span{color:var(--blue)}.pool-label b{color:var(--muted)}
.act-title{font-size:19px;line-height:1.3;letter-spacing:-.02em;margin-bottom:8px}
.act-desc{color:var(--ink-soft);font-size:11px;line-height:1.7;margin-bottom:14px}
.grid-card{padding:14px;border:1px solid var(--line);border-radius:22px;background:linear-gradient(160deg,#fff,#eef3ff);box-shadow:0 12px 30px rgba(36,45,84,.07);margin-bottom:18px}
.grid-head{color:var(--blue);font-size:10px;font-weight:800;letter-spacing:.1em;margin-bottom:12px}
.wheel{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;transition:transform .2s}
.wheel.spinning{animation:shimmer .25s linear infinite alternate}
@keyframes shimmer{from{filter:brightness(1)}to{filter:brightness(1.12)}}
.spin-cell{position:relative;aspect-ratio:1;border-radius:14px;overflow:hidden;border:0}
.spin-cell.prize{padding:0;background:#eef2fb;box-shadow:inset 0 0 0 1px var(--line)}
.spin-cell.prize img{width:100%;height:100%;object-fit:cover}
.spin-cell.prize span{position:absolute;left:0;right:0;bottom:0;padding:14px 4px 5px;background:linear-gradient(transparent,rgba(10,14,30,.82));color:#fff;font-size:8px;text-align:center;line-height:1.2}
.spin-cell.prize.win{box-shadow:inset 0 0 0 2px var(--yellow),0 0 16px rgba(255,206,58,.6)}
.spin-cell.center{display:grid;place-content:center;gap:3px;justify-items:center;background:linear-gradient(135deg,#5368ff,#7b5bff);color:#fff;cursor:pointer;box-shadow:0 8px 20px rgba(83,104,255,.35)}
.spin-cell.center b{font-size:11px}.spin-cell.center small{font-size:8px;opacity:.75}
.grid-foot{display:flex;justify-content:space-between;margin-top:12px;font-size:9px;color:var(--muted)}
.grid-foot b{color:var(--blue)}
.history-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.history-head h3{font-size:14px}.history-head h3 small{color:var(--muted);font-size:8px;letter-spacing:.1em;margin-left:6px}
.history-head span{color:var(--muted);font-size:10px}
.history-card{min-height:130px;padding:16px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.h-empty-icon{width:48px;height:48px;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;margin-bottom:12px}
.history-card>b{font-size:12px;margin-bottom:6px}
.history-card>p{color:var(--muted);font-size:10px;line-height:1.6;max-width:230px}
.history-row{width:100%;display:flex;align-items:center;gap:12px;padding:8px 0;text-align:left}
.h-icon{width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:rgba(83,104,255,.08)}
.history-row div{display:grid;gap:3px}.history-row b{font-size:11px}.history-row small{color:var(--muted);font-size:9px}
.bottom-bar{position:fixed;z-index:20;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,430px);padding:12px 18px calc(12px + env(safe-area-inset-bottom));background:rgba(248,250,255,.92);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.spin-btn{width:100%;height:48px;border:0;border-radius:15px;background:var(--blue);color:#fff;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(83,104,255,.3)}
.spin-btn.spinning{opacity:.7}
.toast-mask{position:fixed;z-index:50;inset:0;display:grid;place-items:center;background:rgba(18,21,40,.5)}
.result-card{width:290px;padding:24px;border-radius:22px;background:#fff;text-align:center}
.result-eyebrow{color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em;margin-bottom:14px}
.result-card img{width:150px;height:150px;object-fit:cover;border-radius:18px;box-shadow:0 12px 28px rgba(36,45,84,.2)}
.result-card h3{font-size:16px;margin:14px 0 6px}
.result-tip{color:var(--muted);font-size:11px;margin-bottom:18px}
.result-card button{width:100%;height:44px;border:0;border-radius:13px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;cursor:pointer}
@media(max-width:480px){.bottom-bar{left:0;transform:none;width:100%}}
</style>
