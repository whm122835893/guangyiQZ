<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { contact as d } from '../../../data/fifthBatch'
const router = useRouter()
const zoom = ref(-1)
function copy(t){ if(navigator.clipboard) navigator.clipboard.writeText(t).catch(()=>{}) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-contact">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="brand-block">
        <img :src="d.logo" alt="LIGHTOFART" />
        <h2>{{ d.brand }}</h2>
        <p>{{ d.brandCn }}</p>
      </div>

      <button class="contact-row" @click="copy(d.qq)">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#7c6cff"><path d="M12 2C6.5 2 2 6.3 2 11.6c0 3 1.5 5.7 4 7.4L5 22l3.2-1.6c1.2.3 2.5.5 3.8.5 5.5 0 10-4.3 10-9.3S17.5 2 12 2Z"/></svg>
        <span>官方客服: {{ d.qq }}</span>
        <svg class="cp" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>
      </button>
      <button class="contact-row" @click="copy(d.email)">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#5b6cff"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m2 7 10 6 10-6" stroke="#fff" stroke-width="1.4" fill="none"/></svg>
        <span>官方邮箱: {{ d.email }}</span>
        <svg class="cp" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>
      </button>

      <div class="sec-head"><h3>{{ d.groupTitle }}</h3><span>{{ d.groupHint }}</span></div>
      <div class="qr-grid">
        <button class="qr-card" @click="zoom=0"><img :src="d.qr" alt="QQ群二维码" /></button>
        <button class="qr-card" @click="zoom=1"><img :src="d.qr" alt="微信群二维码" /></button>
      </div>
      <p class="tip">{{ d.tip }}</p>

      <div v-if="zoom>=0" class="overlay" @click="zoom=-1">
        <img :src="d.qr" alt="二维码大图" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:26px}
.phead .back{justify-self:start}.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.brand-block{text-align:center;margin-bottom:22px}
.brand-block img{width:76px;height:76px;border-radius:20px;margin-bottom:12px}
.brand-block h2{font-size:17px;letter-spacing:.08em;margin:0 0 6px;background:linear-gradient(90deg,#5b6cff,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent}
.brand-block p{color:var(--muted);font-size:12px;margin:0}
.contact-row{width:100%;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:15px 16px;margin-bottom:10px;cursor:pointer;text-align:left}
.contact-row span{flex:1;font-size:11px}.contact-row .cp{color:var(--muted)}
.sec-head{display:flex;justify-content:space-between;align-items:baseline;margin:24px 0 14px}
.sec-head h3{font-size:15px;margin:0}.sec-head span{color:var(--muted);font-size:9px}
.qr-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.qr-card{border:1px solid var(--line);border-radius:16px;background:#fff;padding:8px;height:210px;overflow:hidden;cursor:pointer}
.qr-card img{width:100%;height:100%;object-fit:cover;object-position:center 32%;border-radius:10px}
.qr-card:nth-child(2) img{object-position:center 64%}
.tip{text-align:center;color:var(--blue);font-size:11px;font-weight:700;margin:18px 0}
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.85);display:grid;place-items:center;z-index:99;padding:24px}
.overlay img{max-width:100%;max-height:90vh;border-radius:12px}
</style>
