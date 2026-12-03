<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { invite as d } from '../../../data/thirdBatch'

const router = useRouter()
const copied = ref(false)
function copy() {
  const text = d.link
  if (navigator.clipboard) navigator.clipboard.writeText(text).catch(()=>{})
  copied.value = true
  setTimeout(() => { copied.value = false }, 1800)
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-invite">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>INVITE / 光谱同行</p>
          <h1>邀请好友</h1>
        </div>
        <button class="icon-btn round" aria-label="复制" @click="copy">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </button>
      </header>

      <div class="poster">
        <div class="poster-top"><span>光艺 LIGHTVERSE</span><b>INVITE · 2026</b></div>
        <div class="emblem-wrap">
          <span class="emblem-ring"></span>
          <img :src="d.emblem" alt="光谱徽记" />
        </div>
        <p class="light-connection">LIGHT CONNECTION</p>
        <h2>和光谱旅人<br/>一起收藏数字微光</h2>
        <p class="poster-desc">扫描二维码或使用专属链接，进入光艺数字藏品平台。</p>
        <div class="poster-divider"></div>
        <div class="poster-bottom">
          <div class="code-block">
            <small>光谱旅人的专属邀请码</small>
            <b>{{ d.code }}</b>
          </div>
          <div class="qr-block">
            <div class="qr"><img src="/static/third/invite-qr.png" alt="邀请二维码" /></div>
          </div>
        </div>
      </div>

      <div class="link-card">
        <div class="link-info">
          <small>专属邀请链接</small>
          <p>{{ d.link }}</p>
        </div>
        <button class="copy-btn" @click="copy">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          复制链接
        </button>
      </div>
      <p class="tip">好友通过此链接完成注册与绑定后，邀请关系将自动记录。</p>

      <div v-if="copied" class="copied-toast">链接已复制</div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px;position:relative}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.poster{padding:18px;border-radius:26px;background:linear-gradient(160deg,#14182e 0%,#1d2547 48%,#3b4fbf 100%);color:#fff;box-shadow:0 18px 40px rgba(20,24,46,.28);position:relative;overflow:hidden}
.poster:before{content:"";position:absolute;right:-60px;bottom:-80px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(107,153,255,.35),transparent 68%)}
.poster-top{position:relative;display:flex;justify-content:space-between;font-size:9px;font-weight:700;letter-spacing:.1em;opacity:.85}
.poster-top b{font-weight:700}
.emblem-wrap{position:relative;width:190px;height:190px;margin:16px auto 6px;display:grid;place-items:center}
.emblem-ring{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(120,160,255,.35);box-shadow:inset 0 0 0 22px rgba(120,160,255,.05),inset 0 0 0 44px rgba(120,160,255,.04)}
.emblem-wrap img{position:relative;width:150px;height:150px;border-radius:50%;object-fit:cover;border:1px solid rgba(255,255,255,.15)}
.light-connection{position:relative;color:#8ea8ff;font-size:8px;font-weight:800;letter-spacing:.18em;margin-top:6px}
.poster h2{position:relative;font-size:23px;line-height:1.35;letter-spacing:-.02em;margin:8px 0}
.poster-desc{position:relative;color:rgba(255,255,255,.62);font-size:10px;line-height:1.6}
.poster-divider{position:relative;height:1px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.3) 0 4px,transparent 4px 8px);margin:16px 0}
.poster-bottom{position:relative;display:flex;justify-content:space-between;align-items:flex-end}
.code-block{display:grid;gap:5px}
.code-block small{color:rgba(255,255,255,.55);font-size:9px}
.code-block b{font-size:20px;letter-spacing:.06em}
.qr{width:78px;height:78px;border-radius:10px;background:#fff;padding:6px;position:relative;overflow:hidden}
.qr img{width:100%;height:100%;object-fit:contain}
.link-card{display:flex;align-items:center;gap:10px;padding:12px;margin-top:14px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.86)}
.link-info{flex:1;min-width:0}
.link-info small{color:var(--muted);font-size:9px}
.link-info p{margin-top:4px;font-size:10px;color:var(--ink-soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.copy-btn{height:38px;padding:0 12px;border:0;border-radius:12px;background:var(--blue);color:#fff;font-size:10px;font-weight:700;display:inline-flex;align-items:center;gap:5px;cursor:pointer;white-space:nowrap}
.tip{color:var(--muted);font-size:10px;line-height:1.7;margin:12px 2px 0}
.copied-toast{position:fixed;z-index:60;left:50%;bottom:80px;transform:translateX(-50%);padding:10px 18px;border-radius:12px;background:rgba(18,21,40,.85);color:#fff;font-size:11px}
</style>
