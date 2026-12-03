<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { registerStep3 as d } from '../../../data/fifthBatch'
const router = useRouter()
const code = ref('')
const agreed = ref(false)
const checked = ref(false)
function verify(){ checked.value = true }
function submit(){ if(agreed.value) router.push('/pages/index/index') }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-register3">
      <header class="reg-head">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span>{{ d.step }}</span>
      </header>

      <div class="brand">
        <span class="brand-logo"><i></i></span>
        <div><b>{{ d.brand }}</b><small>{{ d.brandEn }}</small></div>
      </div>
      <div class="progress"><i></i><i></i><i></i></div>

      <h1 class="title">{{ d.title }}</h1>
      <p class="desc">{{ d.desc }}</p>

      <label class="field-label">{{ d.label }}</label>
      <div class="field">
        <input v-model="code" :placeholder="d.placeholder" />
        <button @click="verify">{{ d.verify }}</button>
      </div>
      <div class="field-tip"><span>{{ d.emptyTip }}</span><b>{{ d.skip }}</b></div>

      <label class="agree"><input type="checkbox" v-model="agreed" /><span>{{ d.agree }}</span></label>

      <button class="submit" :class="{ready:agreed}" @click="submit">{{ d.btn }}</button>
    </section>
  </div>
</template>

<style scoped>
.page{padding:20px 24px 60px;min-height:100vh;background:linear-gradient(180deg,#eef1ff 0%,#f7f8fd 40%,#fff 100%)}
.reg-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:36px}
.reg-head .back{justify-self:start}
.reg-head span{color:var(--blue);font-size:10px;font-weight:800;letter-spacing:.12em}
.brand{display:flex;align-items:center;gap:10px;margin-bottom:20px}
.brand-logo{width:40px;height:40px;border-radius:50%;border:1px solid #d8dcf5;display:grid;place-items:center;background:#fff}
.brand-logo i{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,#a9b2ff,#5b6cff);box-shadow:0 0 0 4px rgba(91,108,255,.12)}
.brand b{display:block;font-size:15px}.brand small{color:var(--muted);font-size:8px;letter-spacing:.14em}
.progress{display:flex;gap:5px;margin-bottom:28px}
.progress i{height:4px;flex:1;border-radius:3px;background:var(--blue)}
.title{font-size:24px;margin:0 0 10px;letter-spacing:-.03em}
.desc{color:var(--muted);font-size:11px;line-height:1.7;margin:0 0 28px}
.field-label{display:block;font-size:11px;font-weight:700;margin-bottom:10px}
.field{display:flex;align-items:center;background:#fff;border:1px solid var(--line);border-radius:14px;padding:0 16px;height:50px;margin-bottom:12px}
.field input{flex:1;border:none;outline:none;font-size:12px;background:transparent}
.field button{border:none;background:none;color:var(--blue);font-size:11px;font-weight:700;cursor:pointer}
.field-tip{display:flex;justify-content:space-between;align-items:center;background:rgba(108,120,255,.06);border-radius:10px;padding:10px 14px;margin-bottom:22px;font-size:10px}
.field-tip span{color:var(--muted)}.field-tip b{color:var(--green);font-weight:600}
.agree{display:flex;align-items:flex-start;gap:8px;font-size:10px;color:var(--muted);line-height:1.6;margin-bottom:22px;cursor:pointer}
.agree input{margin-top:2px;accent-color:var(--blue)}
.submit{width:100%;height:50px;border:none;border-radius:14px;background:#e8eaf0;color:var(--muted);font-size:14px;font-weight:700;cursor:pointer}
.submit.ready{background:var(--blue);color:#fff;box-shadow:0 10px 24px rgba(91,108,255,.28)}
</style>
