<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { batchBuy as d } from '../../../data/fifthBatch'
const router = useRouter()
const qty = ref(d.qty)
const maxPrice = ref(d.maxPrice)
const total = computed(() => (qty.value * maxPrice.value).toFixed(2))
const done = ref(false)
function minus(){ if(qty.value>1) qty.value-- }
function plus(){ if(qty.value<99) qty.value++ }
function submit(){ done.value = true; setTimeout(()=>{ done.value=false }, 1800) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-batchbuy">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title"><p>{{ d.eyebrow }}</p><h1>{{ d.title }}</h1></div>
        <button class="icon-btn round" aria-label="帮助" @click="done=true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.4 2.4 0 1 1 3.6 2.1c-.8.5-1.2 1-1.2 1.9"/><circle cx="12" cy="17" r=".6" fill="#121528"/></svg>
        </button>
      </header>

      <div class="hero-card">
        <p class="hero-name">{{ d.name }} / {{ d.subtitle }}</p>
        <p class="hero-low">{{ d.lowestLabel }} {{ d.lowest }}</p>
      </div>

      <div class="setting-card">
        <div class="set-row">
          <div class="set-label"><b>{{ d.qtyLabel }}</b><span>{{ d.qtyHint }}</span></div>
          <div class="stepper">
            <button @click="minus" aria-label="减少">−</button>
            <em>{{ qty }}</em>
            <button @click="plus" aria-label="增加">+</button>
          </div>
        </div>
        <div class="set-row">
          <div class="set-label"><b>{{ d.maxPriceLabel }}</b><span>{{ d.maxPriceHint }}</span></div>
          <div class="price-input"><span>¥</span><input type="number" v-model.number="maxPrice" /></div>
        </div>
      </div>

      <div class="summary-card">
        <div v-for="(s,i) in d.summary" :key="i" class="sum-row">
          <span>{{ s.k }}</span>
          <b :class="{hl:s.hl}">{{ i===0 ? qty+' 份' : i===1 ? '¥'+maxPrice.toFixed(2) : '¥'+total }}</b>
        </div>
      </div>

      <div class="note">{{ d.note }}</div>

      <button class="primary-btn" @click="submit">{{ d.btn }}</button>

      <div v-if="done" class="toast">批量订单已确认</div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:22px}
.phead .back{justify-self:start}.phead .icon-btn:last-child{justify-self:end}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.hero-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:22px;text-align:center;margin-bottom:14px}
.hero-name{color:var(--blue);font-size:12px;font-weight:700;margin:0 0 6px}
.hero-low{color:var(--muted);font-size:10px;margin:0}
.setting-card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:4px 16px;margin-bottom:14px}
.set-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 0;border-bottom:1px solid var(--line)}
.set-row:last-child{border-bottom:none}
.set-label{display:grid;gap:5px}
.set-label b{font-size:12px}
.set-label span{color:var(--muted);font-size:10px}
.stepper{display:flex;align-items:center;gap:10px}
.stepper button{width:34px;height:34px;border:1px solid var(--line);border-radius:10px;background:#fff;font-size:18px;color:var(--ink);cursor:pointer}
.stepper em{min-width:40px;height:34px;display:grid;place-items:center;border:1px solid var(--line);border-radius:10px;font-style:normal;font-size:13px;font-weight:700}
.price-input{display:flex;align-items:center;gap:4px;height:34px;padding:0 12px;border:1px solid var(--line);border-radius:10px;width:96px}
.price-input span{color:var(--muted);font-size:12px}
.price-input input{width:100%;border:none;outline:none;font-size:13px;font-weight:700;color:var(--ink);background:transparent}
.summary-card{background:rgba(108,120,255,.06);border:1px solid var(--line);border-radius:16px;padding:6px 16px;margin-bottom:14px}
.sum-row{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);font-size:11px}
.sum-row:last-child{border-bottom:none}
.sum-row span{color:var(--muted)}
.sum-row b{font-size:12px}.sum-row b.hl{color:var(--blue);font-size:14px}
.note{border-left:3px solid var(--blue);background:rgba(108,120,255,.06);border-radius:8px;padding:12px 14px;color:var(--muted);font-size:10px;line-height:1.7;margin-bottom:22px}
.primary-btn{width:100%;height:50px;border:none;border-radius:16px;background:linear-gradient(100deg,#5b6cff,#7c5bff);color:#fff;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 10px 24px rgba(91,108,255,.28)}
.toast{position:fixed;left:50%;bottom:120px;transform:translateX(-50%);background:rgba(20,24,44,.92);color:#fff;padding:10px 20px;border-radius:20px;font-size:12px;z-index:99}
</style>
