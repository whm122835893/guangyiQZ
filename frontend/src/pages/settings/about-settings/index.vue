<script setup>
import { useRouter } from 'vue-router'
import { about as d } from '../../../data/fourthBatch'
const router = useRouter()
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-about">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>ABOUT / 平台信息</p><h1>关于光艺</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="version-head">
        <p>LIGHT ARTIFACT PLATFORM</p>
        <div><h1>{{ d.version }}</h1><em>当前版本</em></div>
      </div>
      <div class="info-card">
        <div v-for="(r,i) in d.rows" :key="i" class="info-row">
          <span>{{ r.k }}</span>
          <div><b>{{ r.v }}</b><em>{{ r.s }}</em></div>
        </div>
      </div>

      <h2 class="group-title">协议与资质 <small>LEGAL</small></h2>
      <div class="menu-card">
        <div v-for="(l,i) in d.legal" :key="i" class="menu-item" @click="router.push({path:'/pages/settings/legal-detail',query:{xieyis:i===0?1:2}})">
          <div><b>{{ l.t }}</b><small>{{ l.d }}</small></div>
          <span class="link">查看</span>
        </div>
      </div>

      <div class="tip"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/></svg><p>{{ d.tip }}</p></div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:24px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.version-head{padding-bottom:16px;border-bottom:1px solid var(--line)}
.version-head p{margin:0 0 8px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.version-head div{display:flex;justify-content:space-between;align-items:baseline}
.version-head h1{font-size:30px;letter-spacing:-.04em}
.version-head em{color:var(--blue);font-size:10px;font-style:normal}
.info-card{border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.86);padding:0 15px;margin:16px 0}
.info-row{display:flex;justify-content:space-between;align-items:center;padding:15px 0;border-bottom:1px solid var(--line)}
.info-row:last-child{border-bottom:0}
.info-row>span{color:var(--muted);font-size:10px}
.info-row div{display:flex;align-items:center;gap:10px}
.info-row b{font-size:11px}
.info-row em{color:var(--green);font-size:10px;font-style:normal}
.group-title{font-size:16px;margin:22px 0 12px}
.group-title small{margin-left:7px;color:var(--muted);font-size:8px;letter-spacing:.14em}
.menu-card{border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.86);padding:0 15px}
.menu-item{display:flex;justify-content:space-between;align-items:center;min-height:60px;border-bottom:1px solid var(--line);cursor:pointer}
.menu-item:last-child{border-bottom:0}
.menu-item b{display:block;font-size:12px;margin-bottom:5px}
.menu-item small{color:var(--muted);font-size:10px}
.link{color:var(--muted);font-size:10px}
.tip{display:flex;gap:9px;align-items:flex-start;padding:13px;margin-top:16px;border:1px solid rgba(83,104,255,.18);border-radius:14px;background:rgba(83,104,255,.05)}
.tip svg{flex:0 0 auto;margin-top:2px}
.tip p{color:var(--ink-soft);font-size:10px;line-height:1.7;margin:0}
</style>
