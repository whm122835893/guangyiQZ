<script setup>
import { useRouter } from 'vue-router'
import { help as d } from '../../../data/fourthBatch'
const router = useRouter()
function quick(name) {
  if (name === '平台规则') router.push('/pages/mine/rule-detail')
  else if (name === '问题反馈') router.push('/pages/mine/feedback')
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-help">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>SUPPORT / 服务中心</p><h1>帮助与客服</h1></div>
        <button class="icon-btn round" aria-label="客服">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v12H9l-5 3V5Z"/><path d="M8 10h8M8 13h5"/></svg>
        </button>
      </header>

      <div class="status-card">
        <div class="status-top"><span>SERVICE STATUS / 服务状态</span><em><i></i>{{ d.status }}</em></div>
        <h2>{{ d.ai }}</h2>
        <p>{{ d.human }}</p>
      </div>

      <div class="search-box"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9aa2b8" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span>搜索购买、确权、转赠或账户问题</span></div>

      <h2 class="group-title">快捷服务 <small>QUICK HELP</small></h2>
      <div class="quick-grid">
        <button v-for="q in d.quick" :key="q" @click="quick(q)">
          <span class="q-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v12H9l-5 3V5Z"/></svg></span>
          <em>{{ q }}</em>
        </button>
      </div>

      <h2 class="group-title">常见问题 <small>FAQ</small></h2>
      <div class="faq-list">
        <div v-for="(f,i) in d.faq" :key="i" class="faq">
          <span class="faq-no">{{ String(i+1).padStart(2,'0') }}</span>
          <div><h3>{{ f.q }}</h3><p>{{ f.a }}</p></div>
          <span class="faq-arrow">›</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:20px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.status-card{padding:16px;border-radius:18px;background:linear-gradient(135deg,#14182e,#242a4a);color:#fff;margin-bottom:14px}
.status-top{display:flex;justify-content:space-between;align-items:center;font-size:8px;font-weight:800;letter-spacing:.1em;opacity:.85;margin-bottom:12px}
.status-top em{font-style:normal;display:inline-flex;align-items:center;gap:5px}
.status-top i{width:7px;height:7px;border-radius:50%;background:#78e7a8}
.status-card h2{font-size:14px;margin-bottom:6px}
.status-card p{color:rgba(255,255,255,.6);font-size:10px}
.search-box{height:46px;display:flex;align-items:center;gap:9px;padding:0 14px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.85);margin-bottom:20px}
.search-box span{color:var(--muted);font-size:10px}
.group-title{font-size:17px;margin:20px 0 12px}
.group-title small{margin-left:7px;color:var(--muted);font-size:8px;letter-spacing:.14em}
.quick-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:16px 8px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.85)}
.quick-grid button{display:grid;justify-items:center;gap:8px;border:0;background:transparent;cursor:pointer}
.q-icon{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:rgba(83,104,255,.08);color:var(--blue)}
.quick-grid em{font-size:9px;font-style:normal;color:var(--ink-soft)}
.faq-list{border-top:1px solid var(--line)}
.faq{display:grid;grid-template-columns:28px 1fr 16px;gap:10px;align-items:center;padding:16px 0;border-bottom:1px solid var(--line)}
.faq-no{color:var(--blue);font-size:12px;font-weight:800}
.faq h3{font-size:12px;margin-bottom:5px}
.faq p{color:var(--muted);font-size:10px;margin:0}
.faq-arrow{color:#b8bfd0;font-size:20px}
</style>
