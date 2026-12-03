<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { synthesis as d } from '../../../data/thirdBatch'

const router = useRouter()
const active = ref(0)
const confirmed = ref(false)
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-synthesis">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>SYNTHESIS / 形态演算</p>
          <h1>藏品活动</h1>
        </div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="formula-label">
        <span>FORMULA 04 / LIMITED</span>
        <b>{{ d.openTime }}</b>
      </div>

      <div class="tag-scroll">
        <button v-for="(t,i) in d.tags" :key="i" class="tag" :class="{on:active===i}" @click="active=i">
          <small>{{ t.label }}</small>
          <span>{{ t.name }}</span>
          <em>{{ t.time }}</em>
        </button>
      </div>

      <p class="intro">使用三类指定素材合成一份限定藏品，提交前可逐一核对材料实例。</p>

      <section class="result-card">
        <div class="result-head">
          <b>{{ d.result.head }}</b>
          <span>{{ d.result.limit }}</span>
        </div>
        <div class="result-stage duo">
          <figure v-for="m in d.result.materials" :key="m.title">
            <img :src="m.img" :alt="m.title" />
            <figcaption>{{ m.title }}</figcaption>
          </figure>
        </div>
        <div class="consume">
          <span>需消耗的材料</span>
          <b>{{ d.result.consume }}</b>
        </div>
      </section>

      <div class="input-head">
        <b>INPUT / 选择材料</b>
        <small>轻触材料位可更换藏品或票券</small>
      </div>
      <div class="material-grid">
        <div v-for="m in d.inputs" :key="m.title" class="material">
          <div class="material-img"><img :src="m.img" :alt="m.title" /><i>+</i></div>
          <span>藏品</span>
          <b>{{ m.title }}</b>
          <em>点击购买</em>
        </div>
      </div>
    </section>

    <div class="bottom-bar">
      <button class="confirm-btn" @click="confirmed=true">{{ confirmed ? '已提交合成' : '缤纷合成' }}</button>
    </div>

    <div v-if="confirmed" class="toast-mask" @click="confirmed=false">
      <div class="toast-card">
        <div class="toast-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#18a860" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg></div>
        <h3>合成申请已提交</h3>
        <p>结果将按平台规则揭晓，请留意活动通知。</p>
        <button @click="confirmed=false">知道了</button>
      </div>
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
.formula-label{display:flex;justify-content:space-between;font-size:9px;font-weight:800;letter-spacing:.08em;margin-bottom:10px}
.formula-label span{color:var(--blue)}
.formula-label b{color:var(--green)}
.tag-scroll{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px;margin-bottom:12px;scrollbar-width:none}
.tag-scroll::-webkit-scrollbar{display:none}
.tag{flex:0 0 auto;min-width:118px;height:70px;padding:10px 13px;border:1px solid var(--line);border-radius:15px;background:rgba(255,255,255,.7);text-align:left;cursor:pointer;display:grid;align-content:center;gap:3px}
.tag.on{background:linear-gradient(135deg,#1a1e34,#2e3566);color:#fff;border-color:transparent;box-shadow:0 10px 20px rgba(26,30,52,.2)}
.tag small{font-size:9px;opacity:.65}
.tag span{font-size:12px;font-weight:700}
.tag em{font-size:9px;font-style:normal;opacity:.55}
.intro{color:var(--ink-soft);font-size:11px;line-height:1.7;margin-bottom:14px}
.result-card{padding:16px;border:1px solid var(--line);border-radius:22px;background:linear-gradient(160deg,#fff,#eef3ff);box-shadow:0 14px 32px rgba(36,45,84,.07);margin-bottom:18px}
.result-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.result-head b{color:var(--blue);font-size:12px}
.result-head span{padding:5px 10px;border-radius:9px;background:rgba(83,104,255,.1);color:var(--blue);font-size:9px;font-weight:700}
.result-stage{display:flex;justify-content:center;gap:16px;padding:8px 0 14px}
.result-stage figure{margin:0;display:grid;justify-items:center;gap:10px}
.result-stage img{width:128px;height:128px;object-fit:cover;border-radius:18px;box-shadow:0 12px 28px rgba(36,45,84,.18)}
.result-stage figcaption{font-size:13px;font-weight:700}
.consume{display:flex;justify-content:space-between;padding-top:12px;border-top:1px solid var(--line);font-size:11px;color:var(--muted)}
.consume b{color:var(--blue)}
.input-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.input-head b{color:var(--blue);font-size:11px;letter-spacing:.06em}
.input-head small{color:var(--muted);font-size:9px}
.material-grid{display:flex;gap:12px}
.material{width:100px;display:grid;justify-items:center;gap:5px;padding:12px 8px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.86)}
.material-img{position:relative;width:100%;aspect-ratio:1}
.material-img img{width:100%;height:100%;object-fit:cover;border-radius:12px}
.material-img i{position:absolute;right:-4px;top:-4px;width:20px;height:20px;display:grid;place-items:center;border-radius:50%;background:var(--blue);color:#fff;font-style:normal;font-size:14px}
.material>span{color:var(--muted);font-size:9px}
.material b{font-size:11px}
.material em{color:var(--blue);font-size:9px;font-style:normal;font-weight:700}
.bottom-bar{position:fixed;z-index:20;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,430px);padding:12px 18px calc(12px + env(safe-area-inset-bottom));background:rgba(248,250,255,.92);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.confirm-btn{width:100%;height:48px;border:0;border-radius:15px;background:var(--blue);color:#fff;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(83,104,255,.3)}
.toast-mask{position:fixed;z-index:50;inset:0;display:grid;place-items:center;background:rgba(18,21,40,.42)}
.toast-card{width:280px;padding:24px;border-radius:20px;background:#fff;text-align:center}
.toast-icon{width:52px;height:52px;display:grid;place-items:center;border-radius:50%;background:rgba(24,168,96,.1);margin:0 auto 14px}
.toast-card h3{font-size:15px;margin-bottom:8px}
.toast-card p{color:var(--muted);font-size:11px;line-height:1.7;margin-bottom:18px}
.toast-card button{width:100%;height:42px;border:0;border-radius:12px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;cursor:pointer}
@media(max-width:480px){.bottom-bar{left:0;transform:none;width:100%}}
</style>
