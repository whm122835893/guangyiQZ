<script setup>
import { computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { findHolding } from '../../../data/thirdBatch'
import { http } from '../../../api/request'

const router = useRouter()
const route = useRoute()
const d = computed(() => findHolding(route.query.pid || route.query.id || 124))

// 寄售抽屉：对齐源站 holding-detail 的 market-trade-drawer（开在页内，不跳页）
const tradeVisible = ref(false)
const tradePrice = ref('')
const tradeSubmitting = ref(false)
const toast = ref('')
let toastTimer = null
function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 1800)
}
const canTrade = computed(() => parseFloat(tradePrice.value) > 0)
const tradeHint = computed(() => '当前暂无寄售，提交后将展示在寄售列表。')

// 交易密码弹窗：对齐源站 islou → interaction-modal.centered（PASSWORD / 交易密码）
const pwdVisible = ref(false)
const level2password = ref('')
const canSubmit = computed(() => level2password.value.length > 0)

function openTrade() {
  tradePrice.value = ''
  tradeVisible.value = true
}
function closeTrade() {
  tradeVisible.value = false
  pwdVisible.value = false
}
// 第一步「确认发布寄售」→ 打开交易密码弹窗（源站 confirmTrade → islou=true）
function confirmTrade() {
  if (!canTrade.value || tradeSubmitting.value) return
  level2password.value = ''
  pwdVisible.value = true
}
function closePwd() {
  pwdVisible.value = false
}
// 第二步密码弹窗「确认寄售」→ 真正提交（源站 tapprimary → packages/resales 带 level2password）
function submitResale() {
  if (!canSubmit.value || tradeSubmitting.value) return
  tradeSubmitting.value = true
  http('packages/resales', {
    package_sku_id: d.value.pid,
    money_price: tradePrice.value,
    level2password: level2password.value,
    metaAddress: ''
  }, 'post')
    .then(() => { closeTrade(); showToast('寄售已发布') })
    .catch(() => { closeTrade(); showToast('提交失败，请稍后重试') })
    .finally(() => { tradeSubmitting.value = false })
}
</script>

<template>
  <div class="app-shell detail-mode">
    <div class="status-bar"></div>
    <section class="page active" id="page-holding">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>PRIVATE ARCHIVE / 持有档案</p>
          <h1>藏品档案</h1>
        </div>
        <span class="ph-placeholder"></span>
      </header>

      <article class="hero-card">
        <div class="hero-tags">
          <span class="tag-outline">{{ d.drop }}</span>
          <span class="tag-blue">{{ d.archive }}</span>
        </div>
        <div class="art-frame">
          <img :src="d.img" :alt="d.title" />
          <span class="art-dot"></span>
        </div>
        <div class="slider"><i></i><i></i></div>
        <div class="hero-caption">
          <div>
            <p class="story">{{ d.story }}</p>
            <h2>{{ d.title }}</h2>
          </div>
          <div class="hero-right">
            <span class="status-pill">{{ d.status }}</span>
            <small>轻触查看 / VIEW</small>
          </div>
        </div>
      </article>

      <div class="code-pill">{{ d.code }}<small>持有中 · 藏品 {{ d.seq }}</small></div>

      <section class="block status-block">
        <div class="block-head"><h3>当前持有状态</h3><b>{{ d.status }} · {{ d.code }}</b></div>
        <p>藏品已完成可信确权，当前处于个人正常持有状态，可查看凭证并使用平台开放的藏品管理功能。</p>
      </section>

      <section class="block">
        <div class="block-head"><h3>持有权益 <small>RIGHTS</small></h3></div>
        <div class="rights">
          <div v-for="r in d.rights" :key="r.k" class="right-row"><span>{{ r.k }}</span><b>{{ r.v }}</b></div>
        </div>
      </section>

      <section class="block">
        <div class="block-head"><h3>流转记录 <small>PROVENANCE</small></h3></div>
        <div class="timeline">
          <div v-for="(p,i) in d.provenance" :key="i" class="tl-row">
            <span class="tl-dot" :class="{last:i===d.provenance.length-1}"></span>
            <div><b>{{ p.k }}</b><small>{{ p.t }}</small></div>
          </div>
        </div>
      </section>

      <p class="disclaimer">数字藏品仅用于收藏与平台规则内的权益使用。寄售、转赠、合成等操作会受到当前状态、活动锁定与平台规则限制，请在提交前核对对应说明。</p>
    </section>

    <div class="bottom-bar">
      <button class="btn ghost" @click="router.push('/pages/order-detail/order-detail')">查看关联订单</button>
      <button class="btn primary" @click="openTrade">发起寄售</button>
    </div>

    <!-- 寄售抽屉：1:1 对齐源站 market-trade-drawer -->
    <div v-if="tradeVisible" class="market-trade-drawer" @click="closeTrade">
      <div class="market-trade-sheet" @click.stop>
        <header class="market-trade-head">
          <div>
            <span class="micro-label">CONSIGNMENT / 发起寄售</span>
            <h2 class="trade-title">发起寄售</h2>
          </div>
          <button class="market-trade-close" aria-label="关闭交易面板" @click="closeTrade">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </header>
        <div class="market-trade-summary">
          <small class="trade-label">当前藏品</small>
          <b class="trade-name">{{ d.title }} {{ d.code }}</b>
          <span class="trade-copy">选择个人持有的藏品编号，并设置本次市场展示价格。</span>
        </div>
        <div class="market-trade-field">
          <b class="field-title">寄售价格</b>
          <input v-model="tradePrice" class="market-trade-input" inputmode="decimal" placeholder="请输入寄售价格" />
          <p class="market-trade-hint">{{ tradeHint }}</p>
        </div>
        <button class="market-trade-confirm" :disabled="!canTrade" @click="confirmTrade">确认发布寄售</button>
      </div>
    </div>

    <!-- 交易密码弹窗：1:1 对齐源站 interaction-modal.centered -->
    <div v-if="pwdVisible" class="interaction-modal centered" role="dialog" aria-modal="true">
      <div class="interaction-sheet" @click.stop>
        <header class="interaction-head">
          <div>
            <span class="micro-label">PASSWORD / 交易密码</span>
            <h2>输入交易密码</h2>
          </div>
          <button class="interaction-close" aria-label="关闭操作弹窗" @click="closePwd">
            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </header>
        <div class="interaction-body">
          <section class="interaction-summary">
            <input v-model="level2password" type="password" placeholder="输入交易密码" />
          </section>
        </div>
        <div class="interaction-actions">
          <button class="secondary" @click="closePwd">取消</button>
          <button class="primary" :disabled="!canSubmit" @click="submitResale">确认寄售</button>
        </div>
      </div>
    </div>

    <div v-if="toast" class="hold-toast">{{ toast }}</div>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 96px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.hero-card{padding:16px;border:1px solid var(--line);border-radius:24px;background:linear-gradient(160deg,#fff,#eef3ff);box-shadow:0 14px 32px rgba(36,45,84,.07);margin-bottom:14px}
.hero-tags{display:flex;justify-content:space-between;margin-bottom:14px}
.tag-outline,.tag-blue{padding:6px 11px;border-radius:10px;font-size:10px;font-weight:700}
.tag-outline{background:#fff;border:1px solid var(--line);color:var(--ink-soft)}
.tag-blue{background:rgba(83,104,255,.1);color:var(--blue)}
.art-frame{position:relative;aspect-ratio:1;border-radius:18px;overflow:hidden;background:#eef2fb;box-shadow:0 8px 22px rgba(36,45,84,.1)}
.art-frame img{width:100%;height:100%;object-fit:cover;display:block}
.art-dot{position:absolute;right:12px;bottom:12px;width:16px;height:16px;border:2px solid #fff;border-radius:50%;background:var(--cyan)}
.slider{display:flex;gap:5px;justify-content:center;margin:12px 0}
.slider i{width:16px;height:3px;border-radius:2px;background:#d9e0f5}
.slider i:first-child{background:var(--blue)}
.hero-caption{display:flex;justify-content:space-between;align-items:flex-end}
.story{margin:0 0 5px;color:var(--muted);font-size:10px;letter-spacing:.08em}
.hero-caption h2{font-size:22px;letter-spacing:-.03em}
.hero-right{display:grid;justify-items:end;gap:5px}
.status-pill{padding:5px 11px;border-radius:9px;background:#1a1e34;color:#fff;font-size:10px;font-weight:700}
.hero-right small{color:var(--blue);font-size:9px}
.code-pill{display:inline-flex;flex-direction:column;gap:3px;padding:10px 16px;border-radius:12px;background:#1a1e34;color:#fff;font-size:12px;font-weight:700;margin-bottom:14px}
.code-pill small{color:rgba(255,255,255,.55);font-size:9px;font-weight:400}
.block{padding:15px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.86);margin-bottom:12px}
.status-block{border-left:3px solid var(--blue)}
.block-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:9px}
.block-head h3{font-size:13px}
.block-head h3 small{margin-left:6px;color:var(--muted);font-size:8px;letter-spacing:.12em}
.block-head b{color:var(--green);font-size:10px}
.block p{margin:0;color:var(--ink-soft);font-size:11px;line-height:1.8}
.rights{border-top:1px solid var(--line)}
.right-row{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line);font-size:11px}
.right-row:last-child{border-bottom:0}
.right-row b{color:var(--ink-soft);font-weight:600}
.timeline{padding-left:4px}
.tl-row{position:relative;display:flex;gap:12px;padding-bottom:14px}
.tl-row:last-child{padding-bottom:0}
.tl-dot{position:relative;flex:0 0 10px;width:10px;height:10px;margin-top:4px;border-radius:50%;background:var(--blue)}
.tl-dot:after{content:"";position:absolute;top:14px;left:4px;width:1px;height:26px;background:var(--line)}
.tl-dot.last:after{display:none}
.tl-row div{display:grid;gap:3px}
.tl-row b{font-size:11px}
.tl-row small{color:var(--muted);font-size:10px}
.disclaimer{color:var(--muted);font-size:10px;line-height:1.8;margin:6px 2px 0}
.bottom-bar{position:fixed;z-index:20;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,430px);display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px 18px calc(12px + env(safe-area-inset-bottom));background:rgba(248,250,255,.92);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.btn{height:46px;border-radius:14px;font-size:12px;font-weight:700;cursor:pointer}
.btn.ghost{border:1px solid var(--line);background:#fff;color:var(--ink)}
.btn.primary{border:0;background:var(--blue);color:#fff;box-shadow:0 8px 18px rgba(83,104,255,.28)}
@media(max-width:480px){.bottom-bar{left:0;transform:none;width:100%}}

/* 寄售抽屉 —— 1:1 移植源站 market-trade-drawer 全局样式 */
.market-trade-drawer{position:fixed;z-index:100;inset:0 auto 0 50%;width:min(100%,430px);padding:18px;display:grid;place-items:end center;background:rgba(18,21,40,.42);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transform:translate(-50%)}
.market-trade-sheet{width:100%;max-height:calc(100dvh - 36px);overflow-y:auto;padding:16px;border:1px solid rgba(255,255,255,.72);border-radius:28px;background:#f9faff;box-shadow:0 28px 76px rgba(18,21,40,.3);scrollbar-width:none}
.market-trade-sheet::-webkit-scrollbar{display:none}
.market-trade-head{margin-bottom:14px;display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.market-trade-head .micro-label{color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.market-trade-head h2{margin:4px 0 0;font-size:20px}
.market-trade-close{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:14px;background:#fff;cursor:pointer}
.market-trade-summary{margin-bottom:13px;padding:13px 14px;border:1px solid rgba(83,104,255,.13);border-radius:18px;background:rgba(83,104,255,.05)}
.market-trade-summary small,.market-trade-summary b,.market-trade-summary span{display:block}
.market-trade-summary small{margin-bottom:5px;color:var(--blue);font-size:10px;font-weight:750}
.market-trade-summary b{margin-bottom:5px;font-size:14px}
.market-trade-summary span{color:var(--muted);font-size:10px;line-height:1.5}
.market-trade-field{margin-bottom:13px}
.market-trade-field>b{display:block;margin-bottom:8px;font-size:11px}
.market-trade-input{width:100%;height:52px;padding:0 14px;border:1px solid var(--line);border-radius:16px;outline:0;color:var(--ink);background:#fff;font-size:14px}
.market-trade-input:focus{border-color:rgba(83,104,255,.42);box-shadow:0 0 0 4px rgba(83,104,255,.07)}
.market-trade-hint{margin:7px 2px 0;color:var(--muted);font-size:10px;line-height:1.5}
.market-trade-confirm{width:100%;min-height:50px;line-height:50px;border:0;border-radius:16px;color:#fff;background:var(--blue);font-size:11px;font-weight:800;cursor:pointer}
.market-trade-confirm:disabled{opacity:.5;cursor:not-allowed}
@media(max-width:480px){.market-trade-drawer{left:0;transform:none;width:100%}}
/* 交易密码弹窗 —— 1:1 移植源站 interaction-modal / interaction-sheet */
.interaction-modal{position:fixed;z-index:110;inset:0 auto 0 50%;width:min(100%,430px);padding:18px;display:grid;place-items:end center;background:rgba(18,21,40,.38);-webkit-backdrop-filter:blur(13px);backdrop-filter:blur(13px);transform:translate(-50%)}
.interaction-modal.centered{place-items:center}
.interaction-sheet{width:100%;max-height:calc(100dvh - 36px);overflow-y:auto;padding:16px;border:1px solid rgba(255,255,255,.7);border-radius:28px;background:rgba(249,250,255,.98);box-shadow:0 28px 72px rgba(18,21,40,.28);scrollbar-width:none}
.interaction-sheet::-webkit-scrollbar{display:none}
.interaction-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.interaction-head .micro-label{display:block;margin-bottom:5px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.14em}
.interaction-head h2{font-size:19px;line-height:1.3;margin:0}
.interaction-close{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:14px;color:var(--ink);background:#fff;cursor:pointer}
.interaction-body{display:grid;gap:10px;margin-top:14px}
.interaction-summary{padding:15px;border:1px solid rgba(83,104,255,.14);border-radius:18px;background:linear-gradient(145deg,#fff,#eff2ff)}
.interaction-summary input{width:100%;height:46px;padding:0 14px;border:1px solid var(--line);border-radius:14px;outline:0;background:#fff;color:var(--ink);font-size:14px;text-align:center;letter-spacing:.08em}
.interaction-summary input:focus{border-color:rgba(83,104,255,.42);box-shadow:0 0 0 4px rgba(83,104,255,.07)}
.interaction-actions{margin-top:14px;display:grid;grid-template-columns:.8fr 1.2fr;gap:10px}
.interaction-actions button{min-height:49px;line-height:49px;border:1px solid var(--line);border-radius:16px;color:var(--ink);background:#fff;font-size:10px;font-weight:750;cursor:pointer}
.interaction-actions .primary{color:#fff;border-color:var(--blue);background:var(--blue);box-shadow:0 10px 24px rgba(83,104,255,.2)}
.interaction-actions .primary:disabled{opacity:.5;cursor:not-allowed}
@media(max-width:480px){.interaction-modal{left:0;transform:none;width:100%}}
.hold-toast{position:fixed;z-index:120;left:50%;bottom:110px;transform:translateX(-50%);padding:11px 20px;border-radius:12px;background:rgba(18,21,40,.88);color:#fff;font-size:12px;white-space:nowrap}
</style>
