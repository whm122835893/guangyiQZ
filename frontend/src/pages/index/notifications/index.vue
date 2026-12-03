<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { notifications as d } from '../../../data/fourthBatch'

const router = useRouter()
const tab = ref('全部')
const tabs = ['全部', '公告', '发售']
function open(item) {
  router.push({ path: '/pages/index/notifications/detail', query: { uuid: '6b06ead47a54f', type: item.type, title: item.title } })
}
function iconStyle(icon) {
  if (icon.startsWith('/')) return { backgroundImage: `url(${icon})`, backgroundSize: 'cover', backgroundPosition: 'center' }
  const map = { mint: '#d9f5e4', yellow: '#fff0b8', dark: '#121528', lavender: '#e9dcfb' }
  return { background: map[icon] || '#eef2fb' }
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-notifications">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>NOTIFICATION / 消息通知</p><h1>通知中心</h1></div>
        <button class="icon-btn round" aria-label="全部已读">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
        </button>
      </header>

      <div class="unread-row"><b>{{ d.unread }} 条未读</b><span>点击通知查看对应内容</span></div>
      <div class="tabs">
        <button v-for="t in tabs" :key="t" :class="{on:tab===t}" @click="tab=t">{{ t }}</button>
      </div>

      <div v-for="(g,gi) in d.groups" :key="gi" class="group">
        <div class="group-head"><h3>{{ g.label }}</h3><span>{{ g.count }} 条通知</span></div>
        <div class="notice-card">
          <div v-for="(item,i) in g.items" :key="i" class="notice" @click="open(item)">
            <div class="n-icon" :style="iconStyle(item.icon)"></div>
            <div class="n-body">
              <div class="n-top"><span class="n-type">{{ item.type }}</span><em>{{ item.time }}</em></div>
              <h4>{{ item.title }}</h4>
              <p>{{ item.desc }}</p>
              <span class="n-dot"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.unread-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.unread-row b{font-size:13px}.unread-row span{color:var(--muted);font-size:10px}
.tabs{display:flex;gap:8px;margin-bottom:18px}
.tabs button{height:34px;padding:0 18px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.7);color:var(--muted);font-size:11px;cursor:pointer}
.tabs button.on{background:#1a1e34;color:#fff;border-color:#1a1e34}
.group{margin-bottom:18px}
.group-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.group-head h3{font-size:13px}.group-head span{color:var(--muted);font-size:10px}
.notice-card{border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.85);padding:0 12px}
.notice{display:flex;gap:11px;padding:14px 0;border-bottom:1px solid var(--line);position:relative;cursor:pointer}
.notice:last-child{border-bottom:0}
.n-icon{flex:0 0 54px;width:54px;height:54px;border-radius:12px}
.n-body{flex:1;min-width:0;padding-right:10px}
.n-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:5px}
.n-type{color:var(--blue);font-size:9px;font-weight:700}
.n-top em{color:var(--muted);font-size:9px;font-style:normal}
.n-body h4{font-size:12px;margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.n-body p{color:var(--muted);font-size:10px;line-height:1.6;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.n-dot{position:absolute;right:0;bottom:16px;width:6px;height:6px;border-radius:50%;background:var(--blue)}
</style>
