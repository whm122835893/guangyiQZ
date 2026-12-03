<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { http, getToken } from '../../api/request'
import BottomTabbar from '../../components/BottomTabbar.vue'

const router = useRouter()
const profile = ref({ name: '光艺', headimg: '/static/mine/avatar.png', uuid: '6ae156313c00c', is_cert: true, my_money: 59.8, sign: '在现实与失重之间，收藏每一次发光。' })
const holdingCount = ref(2)
const boxCount = ref(0)

onMounted(() => {
  http('userInfo').then(r => { if (r.data && r.data.name) profile.value = r.data }).catch(() => {})
})

function go(path, query) { router.push(query ? { path, query } : path) }
function goOrder(filter) { go('/pages/mine/orders', { filter }) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page" id="page-mine">
      <header class="page-heading">
        <div>
          <p class="eyebrow">MY SPACE / 数字资产</p>
          <h1>我的空间</h1>
        </div>
        <button class="icon-btn round" aria-label="设置" @click="go('/pages/settings/index')">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>
        </button>
      </header>

      <!-- 用户卡 -->
      <section class="profile-card">
        <div class="profile-top">
          <img class="avatar" :src="profile.headimg" alt="头像" />
          <div class="profile-name">
            <h2>{{ profile.name }}</h2>
            <p>DID {{ profile.uuid }}</p>
          </div>
          <span class="level" v-if="profile.is_cert">已认证</span>
        </div>
        <div class="profile-signal">
          <small>PERSONAL SIGNAL / 个性签名</small>
          <p>{{ profile.sign }}</p>
        </div>
        <div class="asset-stats">
          <div><small>持有藏品</small><b>{{ holdingCount }}</b><em>件</em></div>
          <div><small>持有盲盒</small><b>{{ boxCount }}</b><em>个</em></div>
          <div><small>资产估值</small><b>{{ profile.my_money }}</b><em>元</em></div>
        </div>
      </section>

      <!-- 主功能卡 -->
      <section class="mine-primary-tools">
        <button class="mine-primary-tool action" @click="go('/pages/mine/collection-library')">
          <span>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 8 9 5 9-5v8l-9 5-9-5V8Z"/></svg>
          </span>
          <span><b>我的藏品</b><small>数字藏品与盲盒</small><em>查看持有资产</em></span>
        </button>
        <button class="mine-primary-tool identity action" @click="go('/pages/settings/wallet')">
          <span>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/></svg>
          </span>
          <span><b>账户与钱包</b><small>第三方账户</small><em>汇付 已关联</em></span>
        </button>
      </section>

      <!-- 我的订单 -->
      <div class="section-head">
        <h2 class="section-title">我的订单 <small>ORDERS</small></h2>
        <button class="section-more action" @click="goOrder('all')">全部订单<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></button>
      </div>
      <div class="order-grid">
        <button class="order-item action" @click="goOrder('payment')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>
          <span>待支付</span>
        </button>
        <button class="order-item action" @click="goOrder('processing')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="m3 8 9 5 9-5v8l-9 5-9-5V8ZM12 13v8"/></svg>
          <span>寄售中</span>
        </button>
        <button class="order-item action" @click="goOrder('completed')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
          <span>已完成</span>
        </button>
        <button class="order-item action" @click="goOrder('closed')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          <span>已关闭</span>
        </button>
      </div>

      <!-- 常用功能 -->
      <div class="section-head">
        <h2 class="section-title">常用功能 <small>SERVICE</small></h2>
      </div>
      <section class="menu-card">
        <div class="menu-item action" @click="go('/pages/settings/identity')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7v5c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V7l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg>
          <span>实名认证</span><svg class="icon arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </div>
        <div class="menu-item action" @click="go('/pages/index/synthesis-records')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V5m0 14h16M8 15l3-4 3 3 5-7"/></svg>
          <span>活动记录</span><svg class="icon arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </div>
        <div class="menu-item action" @click="go('/pages/index/lottery/lottery-records')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg>
          <span>抽奖记录</span><svg class="icon arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </div>
        <div class="menu-item action" @click="go('/pages/index/invite')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 8h4m-2-2v4"/></svg>
          <span>邀请好友</span><svg class="icon arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </div>
        <div class="menu-item action" @click="go('/pages/mine/help')">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v12H9l-5 3V5Z"/><path d="M8 10h8M8 13h5"/></svg>
          <span>联系我们</span><svg class="icon arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </section>
    </section>
    <BottomTabbar />
  </div>
</template>

<style scoped>
.page{position:relative;z-index:1;padding:4px 18px 60px}
.page-heading{display:flex;align-items:center;justify-content:space-between;margin:0 2px 21px}
.eyebrow{margin:0 0 6px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}
.page-heading h1{margin:0;font-size:30px;line-height:1.15;letter-spacing:-.04em}
.icon-btn{width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(255,255,255,.8);box-shadow:inset 0 0 0 1px var(--line),var(--soft-shadow);cursor:pointer}
.profile-card{position:relative;min-height:248px;padding:21px;overflow:hidden;border-radius:27px;color:#fff;background:linear-gradient(135deg,#181c34,#2b3359 62%,#6650bb);box-shadow:0 18px 38px rgba(28,33,71,.2)}
.profile-card:before{content:"";position:absolute;right:-48px;top:-65px;width:205px;height:205px;border-radius:50%;border:1px solid rgba(255,255,255,.15);box-shadow:inset 0 0 0 27px rgba(255,255,255,.024),inset 0 0 0 56px rgba(255,255,255,.024)}
.profile-top{position:relative;z-index:1;display:flex;align-items:center;gap:12px}
.avatar{width:58px;height:58px;border-radius:15px;border:1px solid rgba(255,255,255,.2);object-fit:cover}
.profile-name h2{margin-bottom:6px;font-size:19px}
.profile-name p{margin:0;color:rgba(255,255,255,.55);font-size:9px;letter-spacing:.06em}
.level{margin-left:auto;padding:6px 8px;border:1px solid rgba(255,255,255,.17);border-radius:10px;color:#d8ff95;background:rgba(255,255,255,.06);font-size:8px;font-weight:750}
.profile-signal{position:relative;z-index:1;width:66%;margin-top:20px}
.profile-signal small{display:block;margin-bottom:6px;color:#8ee9ff;font-size:7px;font-weight:800;letter-spacing:.14em}
.profile-signal p{margin:0;color:rgba(255,255,255,.78);font-size:11px;line-height:1.9}
.asset-stats{position:relative;z-index:1;display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px;padding-top:17px;border-top:1px solid rgba(255,255,255,.1)}
.asset-stats div{border-right:1px solid rgba(255,255,255,.1)}
.asset-stats div:nth-child(2),.asset-stats div:nth-child(3){padding-left:16px}
.asset-stats div:last-child{border:0}
.asset-stats small{display:block;margin-bottom:7px;color:rgba(255,255,255,.48);font-size:10px}
.asset-stats b{font-size:17px}
.asset-stats em{margin-left:2px;color:rgba(255,255,255,.55);font-size:10px;font-style:normal}
.mine-primary-tools{margin:14px 0 20px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.mine-primary-tool{min-height:96px;padding:14px;display:grid;grid-template-columns:40px 1fr;gap:11px;align-items:center;border:1px solid var(--line);border-radius:20px;text-align:left;color:var(--ink);background:rgba(255,255,255,.86);box-shadow:0 10px 26px rgba(36,45,84,.055);cursor:pointer;font-family:inherit}
.mine-primary-tool>span:first-child{width:40px;height:40px;display:grid;place-items:center;border-radius:14px;color:var(--blue);background:rgba(83,104,255,.08)}
.mine-primary-tool.identity>span:first-child{color:#18a860;background:rgba(24,168,96,.09)}
.mine-primary-tool .icon{width:20px;height:20px}
.mine-primary-tool b,.mine-primary-tool small,.mine-primary-tool em{display:block}
.mine-primary-tool b{margin-bottom:5px;font-size:12px}
.mine-primary-tool small{color:var(--muted);font-size:9px}
.mine-primary-tool em{margin-top:5px;color:var(--blue);font-size:8px;font-style:normal;font-weight:750}
.mine-primary-tool.identity em{color:#18a860}
.section-head{margin-bottom:13px;display:flex;align-items:center;justify-content:space-between}
.section-title{margin:0;font-size:18px}
.section-title small{margin-left:7px;color:var(--muted);font-size:8px;font-weight:700;letter-spacing:.16em;vertical-align:2px}
.section-more{min-height:44px;line-height:44px;margin:-10px -10px -10px 0;padding:0 10px;border:0;display:inline-flex;align-items:center;gap:2px;background:transparent;color:var(--muted);font-size:11px;cursor:pointer}
.section-more .icon{width:15px;height:15px}
.order-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;padding:15px 8px 13px;border:1px solid var(--line);border-radius:21px;background:rgba(255,255,255,.82);margin-bottom:20px}
.order-item{min-height:63px;border:0;display:grid;justify-items:center;align-content:center;gap:7px;background:transparent;cursor:pointer;font-family:inherit}
.order-item .icon{width:21px;height:21px;color:var(--ink-soft)}
.order-item span{font-size:9px}
.menu-card{padding:0 15px;border:1px solid var(--line);border-radius:21px;background:rgba(255,255,255,.82)}
.menu-item{min-height:60px;display:grid;grid-template-columns:36px 1fr auto;gap:10px;align-items:center;border-bottom:1px solid var(--line);cursor:pointer}
.menu-item:last-child{border-bottom:0}
.menu-item .icon{width:15px;height:15px;color:#b2b7c5}
.menu-item span{font-size:11px}
.menu-item .arrow{width:15px;height:15px}
</style>
