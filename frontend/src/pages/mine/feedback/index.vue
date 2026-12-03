<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { feedback as d } from '../../../data/fourthBatch'
const router = useRouter()
const type = ref(d.types[0])
const desc = ref('')
const contact = ref('')
const sent = ref(false)
function submit() { if (desc.value.trim()) sent.value = true }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-feedback">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>FEEDBACK / 问题反馈</p><h1>提交问题反馈</h1></div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="intro-row"><span>ISSUE REPORT</span><em>{{ d.eta }}</em></div>
      <h2 class="big-title">告诉我们发生了什么</h2>
      <p class="lead">选择问题类型并描述出现页面、操作步骤和异常结果。</p>

      <div class="type-grid">
        <button v-for="t in d.types" :key="t" :class="{on:type===t}" @click="type=t">{{ t }}</button>
      </div>

      <label class="field-label">问题描述</label>
      <textarea v-model="desc" placeholder="请描述问题发生的页面、操作步骤和看到的结果"></textarea>
      <p class="hint">请勿填写密码、证件号码或第三方账户凭据</p>

      <div class="upload-row"><span>可添加 1 张问题截图</span><button>添加截图</button></div>

      <label class="field-label">联系方式（选填）</label>
      <input v-model="contact" placeholder="用于接收处理结果" />

      <button class="submit" @click="submit">提交反馈</button>

      <div v-if="sent" class="toast-mask" @click="sent=false">
        <div class="toast-card"><div class="ok-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#18a860" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg></div><h3>反馈已提交</h3><p>我们会在 1—3 日内处理，请留意通知。</p><button @click="sent=false">知道了</button></div>
      </div>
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
.intro-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.intro-row span{color:var(--muted);font-size:9px;letter-spacing:.1em}
.intro-row em{color:var(--blue);font-size:10px;font-style:normal;font-weight:700}
.big-title{font-size:20px;letter-spacing:-.02em;margin-bottom:8px}
.lead{color:var(--muted);font-size:11px;line-height:1.6;margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.type-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px}
.type-grid button{height:50px;border:1px solid var(--line);border-radius:13px;background:rgba(255,255,255,.8);font-size:12px;cursor:pointer}
.type-grid button.on{border-color:var(--blue);background:rgba(83,104,255,.08);color:var(--blue);font-weight:700}
.field-label{display:block;font-size:12px;font-weight:700;margin-bottom:8px}
textarea{width:100%;height:150px;padding:13px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.8);font-size:11px;font-family:inherit;resize:none;outline:none}
textarea:focus,input:focus{border-color:var(--blue)}
.hint{color:var(--muted);font-size:9px;margin:8px 0 16px}
.upload-row{display:flex;justify-content:space-between;align-items:center;padding:13px 14px;border:1px dashed rgba(83,104,255,.28);border-radius:14px;background:rgba(83,104,255,.04);margin-bottom:20px}
.upload-row span{color:var(--muted);font-size:10px}
.upload-row button{padding:7px 12px;border:1px solid var(--line);border-radius:9px;background:#fff;font-size:10px;cursor:pointer}
input{width:100%;height:42px;padding:0 13px;border:1px solid var(--line);border-radius:12px;background:rgba(255,255,255,.8);font-size:11px;font-family:inherit;outline:none;margin-bottom:22px}
.submit{width:100%;height:48px;border:0;border-radius:14px;background:var(--blue);color:#fff;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(83,104,255,.3)}
.toast-mask{position:fixed;z-index:50;inset:0;display:grid;place-items:center;background:rgba(18,21,40,.45)}
.toast-card{width:280px;padding:24px;border-radius:20px;background:#fff;text-align:center}
.ok-icon{width:52px;height:52px;display:grid;place-items:center;border-radius:50%;background:rgba(24,168,96,.1);margin:0 auto 14px}
.toast-card h3{font-size:15px;margin-bottom:8px}
.toast-card p{color:var(--muted);font-size:11px;line-height:1.7;margin-bottom:18px}
.toast-card button{width:100%;height:42px;border:0;border-radius:12px;background:var(--blue);color:#fff;font-size:12px;font-weight:700;cursor:pointer}
</style>
