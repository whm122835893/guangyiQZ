<script setup>
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { support as d } from '../../../data/fifthBatch'
const router = useRouter()
const input = ref('')
const msgs = ref([{ role:'bot', text:d.welcome }])
const answers = {
  '为什么订单一直显示确权中？': '确权需要区块链节点同步，通常在 1-3 个工作日内完成。若超过时间，可在订单详情查看确权进度或联系人工客服。',
  '如何管理关联账户？': '进入「我的 - 设置 - 关联账户」，可查看和解除已绑定的账户。',
  '藏品转赠需要满足什么条件？': '藏品需完成确权、持有满 90 天且未处于寄售中，方可发起转赠。',
  '首发购买后在哪里查看？': '购买完成后可在「我的 - 藏品库」查看，持有凭证生成后会自动入库。'
}
function send(text){
  const q = (text || input.value).trim()
  if(!q) return
  msgs.value.push({ role:'me', text:q })
  input.value = ''
  nextTick(()=>{
    setTimeout(()=>{ msgs.value.push({ role:'bot', text:answers[q] || '已收到你的问题，智能客服正在整理答复，稍后为你解答。' }) }, 500)
  })
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-support">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <button class="icon-btn round" aria-label="账户">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>
        </button>
      </header>

      <div class="status-strip"><span><i></i>{{ d.status }}</span><b>{{ d.secure }}</b></div>

      <div class="chat-area">
        <div v-for="(m,i) in msgs" :key="i" class="msg" :class="m.role">
          <div v-if="m.role==='bot'" class="bot-name">{{ d.bot }}</div>
          <div class="bubble">{{ m.text }}</div>
        </div>
      </div>

      <div class="quick-qs">
        <button v-for="(q,i) in d.questions" :key="i" @click="send(q)">{{ q }}</button>
      </div>

      <div class="input-bar">
        <input v-model="input" :placeholder="d.placeholder" @keyup.enter="send()" />
        <button aria-label="发送" @click="send()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 4 16 8-16 8 4-8-4-8Z"/></svg></button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 14px 20px;height:100vh;display:flex;flex-direction:column}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:16px}
.phead .back{justify-self:start}.phead .icon-btn:last-child{justify-self:end}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.status-strip{display:flex;justify-content:space-between;align-items:center;background:rgba(52,190,140,.08);border:1px solid rgba(52,190,140,.2);border-radius:12px;padding:9px 14px;margin-bottom:14px;font-size:10px}
.status-strip span{color:var(--green);display:flex;align-items:center;gap:6px}
.status-strip i{width:6px;height:6px;border-radius:50%;background:var(--green)}
.status-strip b{color:var(--muted);font-weight:500}
.chat-area{flex:1;overflow-y:auto;padding:6px 2px}
.msg{margin-bottom:14px;max-width:86%}
.msg.bot .bubble{background:#fff;border:1px solid var(--line);border-radius:4px 14px 14px 14px;padding:12px 14px;font-size:11px;line-height:1.7;color:var(--ink)}
.bot-name{font-size:10px;color:var(--muted);margin-bottom:6px}
.msg.me{margin-left:auto;text-align:right}
.msg.me .bubble{display:inline-block;background:var(--blue);color:#fff;border-radius:14px 4px 14px 14px;padding:11px 14px;font-size:11px;line-height:1.7;text-align:left}
.quick-qs{display:flex;gap:8px;overflow-x:auto;padding:10px 0;margin-bottom:8px}
.quick-qs::-webkit-scrollbar{display:none}
.quick-qs button{flex-shrink:0;border:1px solid var(--line);background:#fff;border-radius:18px;padding:8px 12px;font-size:9px;color:var(--ink);cursor:pointer}
.input-bar{display:flex;gap:10px;align-items:center;padding-top:8px;border-top:1px solid var(--line)}
.input-bar input{flex:1;height:44px;border:1px solid var(--line);border-radius:14px;padding:0 14px;font-size:11px;outline:none;background:#fff}
.input-bar button{width:44px;height:44px;border:none;border-radius:14px;background:var(--blue);display:grid;place-items:center;cursor:pointer}
</style>
