<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { devices as d } from '../../../data/fourthBatch'
const router = useRouter()
const list = ref([...d.list])
function remove(i) { list.value.splice(i, 1) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-device-settings">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>DEVICE TRUST / 设备安全</p><h1>登录设备</h1></div>
        <button class="icon-btn round" aria-label="刷新">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>
        </button>
      </header>

      <div class="intro">
        <p>TRUSTED SESSION <em>{{ d.count }} 台设备</em></p>
        <h2>管理当前账户的登录设备</h2>
        <small>位置或时间异常的设备需要复核；移除后，该设备须重新验证身份。</small>
      </div>

      <div class="device-list">
        <div v-for="(dev,i) in list" :key="i" class="device" :class="{danger:!dev.trust}">
          <span class="d-icon">
            <svg v-if="dev.os.includes('Windows')" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>
          </span>
          <div class="d-body"><b>{{ dev.os }}</b><small>{{ dev.place }}</small><small>{{ dev.status }}</small></div>
          <button v-if="dev.trust" class="d-trust">{{ dev.status }}</button>
          <button v-else class="d-remove" @click="remove(i)">移除设备</button>
        </div>
      </div>
      <div class="tip"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5368ff" stroke-width="1.8"><path d="M12 3 4 7v5c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V7l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg><p>{{ d.tip }}</p></div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:24px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.intro{padding-bottom:16px;border-bottom:1px solid var(--line)}
.intro p{margin:0 0 8px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.12em}
.intro p em{float:right;color:var(--muted);font-style:normal;font-weight:400}
.intro h2{font-size:19px;margin-bottom:8px;letter-spacing:-.02em}
.intro small{color:var(--muted);font-size:10px;line-height:1.6}
.device-list{display:grid;gap:10px;margin:16px 0}
.device{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.86)}
.device.danger{border-color:rgba(83,104,255,.25)}
.d-icon{flex:0 0 42px;width:42px;height:42px;display:grid;place-items:center;border-radius:12px;background:rgba(83,104,255,.08)}
.d-body{flex:1;min-width:0;display:grid;gap:3px}
.d-body b{font-size:12px}
.d-body small{color:var(--muted);font-size:9px}
.d-trust{color:var(--green);font-size:10px;font-weight:700;border:0;background:transparent}
.d-remove{border:1px solid var(--line);border-radius:9px;background:#fff;padding:7px 10px;font-size:10px;cursor:pointer}
.tip{display:flex;gap:9px;align-items:flex-start;padding:13px;border:1px solid rgba(83,104,255,.18);border-radius:14px;background:rgba(83,104,255,.05)}
.tip svg{flex:0 0 auto;margin-top:2px}
.tip p{color:var(--ink-soft);font-size:10px;line-height:1.7;margin:0}
</style>
