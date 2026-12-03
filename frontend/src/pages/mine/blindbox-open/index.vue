<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { blindbox as d } from '../../../data/thirdBatch'

const router = useRouter()
const opened = ref(false)
const opening = ref(false)
function open() {
  if (opening.value) return
  opening.value = true
  setTimeout(() => { opening.value = false; opened.value = true }, 900)
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-blindbox">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>UNSEAL CHAMBER / 开启舱</p>
          <h1>开启盲盒</h1>
        </div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="subhead">
        <span class="series"><i></i>{{ d.series }}</span>
        <span class="state-pill">盒待开启</span>
      </div>

      <div class="box-stage">
        <div class="stage-top"><span>{{ d.code }}</span><b>等待开启</b></div>
        <div class="orbit">
          <span class="ring ring1"></span>
          <span class="ring ring2"></span>
          <div class="core" :class="{opened}">
            <template v-if="!opened">
              <div class="core-glow"></div>
            </template>
            <template v-else>
              <img :src="d.range[0].img" alt="开启所得" />
              <span class="rarity">RARE · 稀有</span>
            </template>
          </div>
          <i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i>
        </div>
        <p class="selected">已选择 {{ d.selected }}</p>
      </div>

      <section class="range-card">
        <div class="range-head">
          <h3>本期内容范围</h3>
          <small>点击藏品查看详情</small>
        </div>
        <p class="range-tip">展示本期可获得的藏品，实际所得以开启结果为准。</p>
        <div class="range-grid">
          <div v-for="g in d.range" :key="g.title" class="range-item">
            <img :src="g.img" :alt="g.title" />
            <span>{{ g.title }}</span>
          </div>
        </div>
      </section>
    </section>

    <div class="bottom-bar">
      <button class="open-btn" :class="{opening}" @click="open">{{ opened ? '再次开启' : (opening ? '开启中…' : '开启此盲盒') }}</button>
    </div>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 96px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:20px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.subhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.series{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:700}
.series i{width:7px;height:7px;border-radius:50%;background:var(--blue)}
.state-pill{padding:6px 12px;border-radius:10px;background:rgba(83,104,255,.09);color:var(--blue);font-size:10px;font-weight:700}
.box-stage{padding:16px;border:1px solid var(--line);border-radius:24px;background:linear-gradient(160deg,#fff,#eef3ff);box-shadow:0 14px 32px rgba(36,45,84,.07);margin-bottom:14px}
.stage-top{display:flex;justify-content:space-between;font-size:10px;color:var(--muted);letter-spacing:.08em;margin-bottom:8px}
.stage-top b{color:var(--blue);font-weight:700}
.orbit{position:relative;height:250px;display:grid;place-items:center}
.ring{position:absolute;border:1px solid rgba(83,104,255,.18);border-radius:50%}
.ring1{width:230px;height:230px}
.ring2{width:180px;height:180px;border-color:rgba(34,201,230,.22)}
.core{position:relative;width:160px;height:160px;border-radius:22px;background:#fff;box-shadow:0 16px 40px rgba(83,104,255,.18),inset 0 0 0 1px rgba(83,104,255,.12);display:grid;place-items:center;overflow:hidden;transition:transform .5s var(--ease)}
.core.opened{transform:scale(1.04)}
.core img{width:100%;height:100%;object-fit:cover}
.core-glow{width:90px;height:90px;border-radius:18px;background:linear-gradient(135deg,#eaf0ff,#dff6fb);box-shadow:inset 0 0 0 1px rgba(255,255,255,.8)}
.rarity{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);padding:4px 10px;border-radius:8px;background:rgba(26,30,52,.75);color:#ffce3a;font-size:9px;font-weight:800;white-space:nowrap}
.spark{position:absolute;width:8px;height:8px;border-radius:50%;background:var(--blue)}
.s1{top:40px;left:52px}.s2{top:70px;right:54px;background:var(--cyan)}.s3{bottom:48px;left:60px;background:#aca6ff}
.selected{text-align:center;color:var(--muted);font-size:10px;margin:6px 0 0}
.range-card{padding:16px;border:1px solid var(--line);border-radius:20px;background:rgba(255,255,255,.86)}
.range-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.range-head h3{font-size:13px}
.range-head small{color:var(--muted);font-size:9px}
.range-tip{color:var(--muted);font-size:10px;line-height:1.7;margin-bottom:14px}
.range-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.range-item{display:grid;gap:6px;text-align:center}
.range-item img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:#eef2fb}
.range-item span{font-size:10px;color:var(--ink-soft)}
.bottom-bar{position:fixed;z-index:20;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,430px);padding:12px 18px calc(12px + env(safe-area-inset-bottom));background:rgba(248,250,255,.92);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.open-btn{width:100%;height:48px;border:0;border-radius:15px;background:var(--blue);color:#fff;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(83,104,255,.3)}
.open-btn.opening{opacity:.7}
@media(max-width:480px){.bottom-bar{left:0;transform:none;width:100%}}
</style>
