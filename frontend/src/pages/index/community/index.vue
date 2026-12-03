<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { community as d } from '../../../data/fifthBatch'
const router = useRouter()
const active = ref(-1)
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-community">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="band">
        <p class="band-title">{{ d.bandTitle }}</p>
        <p class="band-desc">{{ d.bandDesc }}</p>
        <div class="verify-row"><span><i></i>{{ d.verified }}</span><b>{{ d.count }}</b></div>
      </div>

      <div class="sec-head"><h3>{{ d.groupTitle }}</h3><span>{{ d.groupHint }}</span></div>
      <div class="card-grid">
        <button v-for="(c,i) in d.cards" :key="i" class="comm-card" :class="c.tone" @click="active=i">
          <span class="blob"></span>
          <span class="c-icon">
            <svg v-if="c.icon==='qq'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c3 0 5 2.5 5 6 0 2-1 3.5-1 5 0 1.5.5 2 .5 2s-2 1-4.5 1-4.5-1-4.5-1 .5-.5.5-2c0-1.5-1-3-1-5 0-3.5 2-6 5-6Z"/></svg>
            <svg v-else-if="c.icon==='wechat'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 4C5 4 2 6.5 2 10c0 2 1 3.5 2.5 4.5L4 17l2.5-1.3c.8.2 1.6.3 2.5.3 4 0 7-2.5 7-6S13 4 9 4Z"/><path d="M15 10c3.3 0 6 2.2 6 5s-2.7 5-6 5c-.8 0-1.6-.1-2.3-.3L10 21l.5-2A5.6 5.6 0 0 1 9 15c0-2.8 2.7-5 6-5Z"/></svg>
            <svg v-else-if="c.icon==='spark'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2 14 9l7 3-7 3-2 7-2-7-7-3 7-3 2-7Z"/></svg>
            <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg>
          </span>
          <span class="c-label">{{ c.label }}</span>
          <b class="c-name">{{ c.name }}</b>
          <small class="c-desc">{{ c.desc }}</small>
          <span class="c-foot"><em>{{ c.tag }}</em><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></span>
        </button>
      </div>
      <div v-if="active>=0" class="toast">已选择：{{ d.cards[active].name }}</div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.band{margin-bottom:24px}
.band-title{color:var(--blue);font-size:10px;font-weight:800;letter-spacing:.1em;margin:0 0 8px}
.band-desc{color:var(--muted);font-size:11px;line-height:1.7;margin:0 0 14px}
.verify-row{display:flex;justify-content:space-between;align-items:center;background:rgba(108,120,255,.06);border-radius:10px;padding:10px 14px;font-size:10px}
.verify-row span{color:var(--muted);display:flex;align-items:center;gap:6px}
.verify-row i{width:6px;height:6px;border-radius:50%;background:var(--green);display:inline-block}
.verify-row b{color:var(--blue)}
.sec-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px}
.sec-head h3{font-size:15px;margin:0}.sec-head span{color:var(--muted);font-size:9px}
.card-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.comm-card{position:relative;overflow:hidden;text-align:left;background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px 14px;min-height:170px;cursor:pointer;display:flex;flex-direction:column}
.comm-card .blob{position:absolute;right:-24px;top:-24px;width:96px;height:96px;border-radius:50%;opacity:.5}
.comm-card.violet .blob{background:#e8e0ff}.comm-card.mint .blob{background:#d9f3ea}.comm-card.sand .blob{background:#f6ecd8}
.c-icon{position:relative;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;margin-bottom:auto}
.comm-card.violet .c-icon{background:rgba(124,91,255,.1);color:#7c5bff}
.comm-card.mint .c-icon{background:rgba(52,190,140,.1);color:#34be8c}
.comm-card.sand .c-icon{background:rgba(214,158,60,.12);color:#d69e3c}
.c-label{position:relative;color:var(--blue);font-size:9px;font-weight:700;margin-top:14px;margin-bottom:5px}
.c-name{position:relative;font-size:12px;margin-bottom:5px}
.c-desc{position:relative;color:var(--muted);font-size:9px;line-height:1.5;margin-bottom:10px}
.c-foot{position:relative;display:flex;justify-content:space-between;align-items:center}
.c-foot em{font-style:normal;font-size:9px;color:var(--muted);background:rgba(0,0,0,.04);padding:3px 8px;border-radius:8px}
.c-foot svg{color:var(--muted)}
.toast{position:fixed;left:50%;bottom:100px;transform:translateX(-50%);background:rgba(20,24,44,.92);color:#fff;padding:10px 20px;border-radius:20px;font-size:12px;z-index:99}
</style>
