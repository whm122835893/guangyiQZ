<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findSell } from '../../../data/sell'

const route = useRoute()
const router = useRouter()

// 按 uuid 从源站 /sell 实抓数据派生（规则7：真实数据不臆造）
// 每张发售卡点击带自己的 uuid/time 进来，详情随之切换；未匹配时回退第一条
const uuid = computed(() => route.query.uuid || '')
const sel = computed(() => findSell(uuid.value))
const drop = computed(() => ({
  name: sel.value.title,
  status: '已售罄',
  code: 'DROP ' + sel.value.no + ' / 2026',
  introNo: 'DROP ' + sel.value.no,
  kind: '动态数字雕塑',
  time: sel.value.sellDate,
  price: sel.value.price.replace('￥', ''),
  issuer: '光艺',
  amount: sel.value.sellNum + ' 份',
  limit: '限购 ' + sel.value.xiangou2 + ' 份',
  series: sel.value.series,
  img: sel.value.img
}))

const openTime = computed(() => route.query.time ? String(route.query.time).replace('+', ' ') : drop.value.time)
const liked = ref(false)
const ruleOpen = ref(false)

function like() { liked.value = !liked.value }
function viewArt() { ruleOpen.value = 'art' }
function viewRule() { ruleOpen.value = 'rule' }
function closeOverlay() { ruleOpen.value = false }

// 原站首发档案主图为 3D 水晶展台：10s 偏摆动画 + 指针跟随倾斜（pointer tilt）
const pointerRx = ref(0)
const pointerRy = ref(0)
const tiltStyle = computed(() => ({ '--pointer-rx': pointerRx.value + 'deg', '--pointer-ry': pointerRy.value + 'deg' }))
const faceStyle = computed(() => ({ '--art-image': `url(${drop.value.img})` }))

// 源站图片用 uni-app mode="widthFix"：等比缩放、高度自适应，容器高度 = min(等比高, 364)+2。
// 正方形图等比后约 236px 高完整显示为正方形；竖版图等比超高则裁切到 366。不再用 object-fit:fill 强行拉长。
const FACE_W = 236
const MAX_H = 364
const faceH = ref(MAX_H + 2) // 容器高度随图自适应
const imgH = ref(MAX_H + 2)  // 图片实际等比高度
function onArtLoad(e) {
  const img = e.target
  const nw = img.naturalWidth || 1
  const nh = img.naturalHeight || 1
  const ratioH = FACE_W * nh / nw // 按宽度等比缩放后的高度
  imgH.value = Math.round(ratioH)
  faceH.value = Math.min(Math.round(ratioH), MAX_H) + 2
}
const faceBoxStyle = computed(() => ({ height: faceH.value + 'px' }))
const artImgStyle = computed(() => ({ height: imgH.value + 'px' }))
// 源站外框 .drop-art-stage 无固定高度，靠内容撑起：scene 高(min(dhe,364)+2) + 上边距82 + 下边距150。
// 本地 scene 顶距 83px、图冻结后底部留白随图高变化：框高 = 图高 + 83(上) + 150(下)。
// 竖版图封顶 366 → 约 599px；正方形图约 242 → 约 475px，下面不再空一大片。
const stageH = computed(() => Math.min(faceH.value, 366) + 83 + 150)
const artStageStyle = computed(() => ({ height: stageH.value + 'px' }))
function onMove(e) {
  const t = e.touches ? e.touches[0] : e
  if (!t) return
  const r = e.currentTarget.getBoundingClientRect()
  const px = (t.clientX - r.left) / r.width - 0.5
  const py = (t.clientY - r.top) / r.height - 0.5
  pointerRx.value = -py * 10
  pointerRy.value = px * 14
}
function onLeave() { pointerRx.value = 0; pointerRy.value = 0 }
</script>

<template>
  <div class="app-shell shell-gradient">
    <div class="status-bar"></div>
    <section class="page active" id="page-drop-detail">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>DROP DETAIL / 首发详情</p>
          <h1>首发档案</h1>
        </div>
        <div class="head-actions">
          <button class="icon-btn round" :aria-label="liked?'取消收藏':'收藏'" @click="like">
            <svg v-if="!liked" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="#df3f3f" stroke="#df3f3f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
          </button>
          <button class="icon-btn round" aria-label="分享" @click="ruleOpen='share'">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>
          </button>
        </div>
      </header>

      <!-- 首发档案大卡：源站 stage 固定 600px，状态/图/分隔线/名称均在其内部 absolute 定位 -->
      <article class="dossier">
        <div class="art-stage" :style="artStageStyle" @mousemove="onMove" @mouseleave="onLeave" @touchmove.passive="onMove" @touchend="onLeave">
          <!-- 顶部状态标签（源站 .art-stage-top，距顶 20px） -->
          <div class="art-stage-top">
            <span class="status-pill">{{ drop.status }}</span>
            <span class="code">{{ drop.code }}</span>
          </div>
          <div class="crystal-scene" @click="viewArt" :style="{ height: (Math.min(faceH, 366)) + 'px' }">
            <div class="crystal-tilt" :style="tiltStyle">
              <div class="crystal-yaw">
                <div class="crystal-face" :style="[faceStyle, faceBoxStyle]">
                  <img :key="drop.img" :src="drop.img" :alt="drop.name" :style="artImgStyle" @load="onArtLoad" />
                  <span class="crystal-node"></span>
                </div>
              </div>
            </div>
          </div>
          <!-- 底部分隔线 + 名称/技术信息（源站距底 28-31px） -->
          <div class="crystal-base-line"></div>
          <div class="art-stage-copy"><h2>{{ drop.name }}</h2></div>
          <div class="art-stage-tech">{{ drop.kind }}<br/><button @click="viewArt">轻触查看 / VIEW</button></div>
        </div>
        <div class="meta">
          <div class="meta-row open-time">
            <span>{{ openTime }} 正式开售</span>
            <b class="status-text">{{ drop.status }}</b>
          </div>
          <div class="meta-grid">
            <div><span>首发价格</span><b>¥ {{ drop.price }}</b></div>
            <div><span>发行方</span><b>{{ drop.issuer }}</b></div>
            <div><span>发行量</span><b>{{ drop.amount }}</b></div>
            <div><span>参与资格</span><b class="qualify">实名、账户与活动资格未满足</b></div>
          </div>
          <div class="limit-tag">{{ drop.limit }}</div>
        </div>
      </article>

      <!-- 藏品介绍 -->
      <section class="intro">
        <p class="sec-en">COLLECTIBLE INTRO / 藏品介绍</p>
        <div class="intro-head">
          <span class="drop-no">{{ drop.introNo }}</span>
          <h3>{{ drop.name }}</h3>
        </div>
        <div class="creator-card">
          <span class="logo">Λ</span>
          <div><p>创作者 / 所属系列</p><b>{{ drop.series }}</b></div>
        </div>
        <button class="rule-row" @click="viewRule">
          <span><b>发行与规则</b><small>发售安排 · 参与资格 · 可信说明</small></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8f96aa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </section>
    </section>

    <!-- 底部固定价格条 -->
    <div class="bottom-bar">
      <div class="price"><span>首发价格</span><b>¥ {{ drop.price }}</b></div>
      <button class="status-btn" disabled>{{ drop.status }}</button>
    </div>

    <!-- 弹层：主视觉放大 / 规则 / 分享 -->
    <div v-if="ruleOpen" class="overlay" @click="closeOverlay">
      <div class="sheet" @click.stop>
        <template v-if="ruleOpen==='art'">
          <h4>{{ drop.name }} · {{ drop.kind }}</h4>
          <img :src="drop.img" :alt="drop.name" class="art-big" />
          <p class="sheet-tip">动态数字雕塑 · {{ drop.series }} · 发行 {{ drop.amount }}</p>
        </template>
        <template v-else-if="ruleOpen==='rule'">
          <h4>发行与规则</h4>
          <p><b>发售安排</b>：{{ openTime }} 正式开售，{{ drop.status }}。</p>
          <p><b>参与资格</b>：实名、账户与活动资格需满足后方可参与；{{ drop.limit }}。</p>
          <p><b>可信说明</b>：藏品由发行方 {{ drop.issuer }} 发行，持有凭证自动进入个人藏品库。</p>
        </template>
        <template v-else>
          <h4>分享首发档案</h4>
          <p class="sheet-tip">DROP · {{ drop.name }} · {{ drop.code }}</p>
          <button class="sheet-btn" @click="closeOverlay">关闭</button>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shell-gradient{background:linear-gradient(180deg,#eef2ff 0%,#f6f8ff 32%,#f3f6fc 100%)}
.page{padding:4px 18px 108px}
.phead{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.head-actions{display:flex;gap:8px;justify-self:end}
.icon-btn.round{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.9);display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 12px rgba(36,45,84,.05)}

/* 源站：stage 直接挂 page（无外层白卡），下方销售信息才是独立圆角白卡 → dossier 做透明容器，避免多一层圆角框 */
.dossier{border:0;border-radius:0;background:transparent;padding:0;box-shadow:none}
/* 源站 .art-stage-top：absolute 距顶20px、左右22px、两端对齐 */
.art-stage-top{position:absolute;top:20px;left:22px;right:22px;z-index:3;display:flex;justify-content:space-between;align-items:center}
.status-pill{padding:5px 12px;border-radius:999px;background:rgba(238,240,248,.9);color:var(--ink-soft);font-size:11px;font-weight:700}
.code{color:var(--muted);font-size:11px;font-weight:700;letter-spacing:.03em}
/* 原站实测：stage 354×600 圆角32（唯一圆角框）；face 236×370（源站真机对照量取）+ overflow:hidden 裁剪长图，人物半身露出 */
.art-stage{position:relative;margin:0;min-height:475px;overflow:hidden;border:1px solid rgba(83,104,255,.14);border-radius:32px;background:radial-gradient(circle at 50% 42%,rgba(111,146,255,.18),transparent 32%),radial-gradient(circle at 78% 22%,rgba(80,220,229,.15),transparent 26%),linear-gradient(152deg,#f7f9ff,#eef2ff,#fbfdff);box-shadow:0 24px 54px rgba(39,48,92,.13),inset 0 0 0 7px rgba(255,255,255,.66);cursor:pointer;isolation:isolate;perspective:1100px;user-select:none;touch-action:pan-y}
.art-stage::before{content:"";position:absolute;inset:0;z-index:0;background:url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3e%3cpath d='M.5 0V22M0 .5H22' fill='none' stroke='%235368FF' stroke-opacity='.03'/%3e%3c/svg%3e") repeat;-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,.95),rgba(0,0,0,.2));mask-image:linear-gradient(180deg,rgba(0,0,0,.95),rgba(0,0,0,.2));pointer-events:none}
.art-stage::after{content:"";position:absolute;z-index:0;left:8%;right:8%;bottom:124px;height:34px;border-radius:50%;background:radial-gradient(rgba(47,64,135,.3),rgba(91,115,235,.08) 45%,transparent 72%);filter:blur(8px);transform:translateZ(-30px) scaleX(.82);animation:crystal-shadow-shift 10s ease-in-out infinite;pointer-events:none}
/* 源站 crystal-scene：static 定位、居中、宽244高366，位于 stage 顶部 83px */
.crystal-scene{position:absolute;top:83px;left:50%;transform:translateX(-50%);z-index:2;width:244px;height:366px;display:flex;justify-content:center;align-items:center;transform-style:preserve-3d;pointer-events:none;cursor:pointer}
/* 源站真机实测卡片宽 236px（对照图量取），原 67.8%≈162px 把人物横向压扁显得细长 */
.crystal-tilt{width:236px;transform:rotateX(var(--pointer-rx,0deg)) rotateY(var(--pointer-ry,0deg));transform-style:preserve-3d;transition:transform .22s ease-out}
.crystal-yaw{width:100%;transform-style:preserve-3d;animation:crystal-yaw 10s ease-in-out infinite}
.crystal-face{position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.88);border-radius:18px;background:rgba(12,17,38,.92);box-shadow:inset 0 0 0 1px rgba(114,141,255,.32),inset 0 0 30px rgba(91,118,255,.13)}
.crystal-face::before{content:"";position:absolute;inset:-12%;opacity:.34;background-image:var(--art-image);background-position:center;background-size:cover;filter:blur(18px) saturate(1.25);transform:scale(1.14)}
/* 源站 uni-app mode="widthFix"：图片等比缩放不拉伸，高度自适应；正方形完整显示、竖版由 face overflow 裁切 */
.crystal-face img{position:absolute;top:0;left:0;display:block;width:100%;object-fit:contain;object-position:top center}
/* 源站 .crystal-node：图卡右下角发光蓝点 */
.crystal-node{position:absolute;z-index:5;right:10px;bottom:10px;width:8px;height:8px;border:1px solid #fff;border-radius:50%;background:#8df4ff;box-shadow:0 0 0 5px rgba(141,244,255,.13),0 0 15px rgba(141,244,255,.85);transform:translateZ(10px)}
@keyframes crystal-yaw{0%,100%{transform:rotateY(-12deg) rotateX(1.5deg)}50%{transform:rotateY(12deg) rotateX(-1deg)}}
@keyframes crystal-shadow-shift{0%,100%{transform:translate(-10px) scaleX(.76);opacity:.45}50%{transform:translate(10px) scaleX(.9);opacity:.72}}
@media (prefers-reduced-motion: reduce){
  .crystal-yaw,.art-stage::after{animation:none}
  .crystal-yaw{transform:rotateY(-5deg)}
}
/* 源站 stage 内底部元素：分隔线距顶485、名称距底28、技术信息距底31 */
/* 源站 .crystal-base-line 相对框底定位(bottom:112)，框随图缩短时分隔线跟着上移 */
.crystal-base-line{position:absolute;bottom:112px;left:16%;right:16%;height:1px;background:linear-gradient(90deg,transparent,rgba(83,104,255,.22),transparent);z-index:3}
.art-stage-copy{position:absolute;bottom:28px;left:24px;z-index:3}
.art-stage-copy h2{margin:0;font-size:16px;font-weight:600;color:var(--ink);letter-spacing:-.02em}
.art-stage-tech{position:absolute;bottom:31px;right:24px;z-index:3;text-align:right;color:var(--muted);font-size:9px;line-height:1.7}
.art-stage-tech button{border:0;background:transparent;color:var(--blue);font-size:9px;padding:0;cursor:pointer}
/* 源站 drop-sale-panel：圆角24、白底 rgba(255,255,255,.9)、边框 rgba(83,104,255,.16)、宽 354 */
.meta{border:1px solid rgba(83,104,255,.16);border-radius:24px;background:rgba(255,255,255,.9);padding:16px;margin-top:14px}
.meta-row.open-time{display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;margin-bottom:10px;border-bottom:1px dashed var(--line)}
.meta-row.open-time span{color:var(--ink-soft);font-size:11px;font-weight:600}
.meta-row.open-time b{font-size:12px}
.meta-row.open-time b.status-text{color:var(--muted);font-size:11px}
.meta-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 10px}
.meta-grid div{display:flex;flex-direction:column;gap:3px}
.meta-grid span{color:var(--muted);font-size:10px}
.meta-grid b{font-size:13px}
.meta-grid b.qualify{font-size:10px;color:var(--ink-soft);font-weight:600}
.limit-tag{margin-top:12px;display:inline-block;padding:5px 12px;border-radius:8px;background:var(--blue-soft,#eef1ff);color:var(--blue);font-size:11px;font-weight:700}

.intro{margin-top:18px}
.sec-en{margin:0 0 12px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.intro-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.drop-no{padding:4px 8px;border-radius:6px;background:#1a1e34;color:#fff;font-size:10px;font-weight:800}
.intro-head h3{margin:0;font-size:16px}
.creator-card{display:flex;align-items:center;gap:12px;padding:14px;border:1px solid var(--line);border-radius:16px;background:var(--panel);margin-bottom:12px}
.creator-card .logo{width:38px;height:38px;border-radius:11px;background:#1a1e34;color:#fff;display:grid;place-items:center;font-size:20px;font-weight:800}
.creator-card p{margin:0 0 2px;color:var(--muted);font-size:10px}
.creator-card b{font-size:13px}
.rule-row{width:100%;display:flex;justify-content:space-between;align-items:center;padding:14px;border:1px solid var(--line);border-radius:16px;background:var(--panel);cursor:pointer;text-align:left}
.rule-row span{display:flex;flex-direction:column;gap:4px}
.rule-row b{font-size:13px}
.rule-row small{color:var(--muted);font-size:10px}

/* 源站 purchase-dock：fixed 悬浮液态玻璃卡，距底16、左右18、圆角20；半透明白底 + backdrop-filter:blur(20px) saturate(1.2) + 细边框 + 柔和投影 */
.bottom-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:16px;width:354px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px;padding:12px;background:rgba(255,255,255,.9);-webkit-backdrop-filter:blur(20px) saturate(1.2);backdrop-filter:blur(20px) saturate(1.2);border:1px solid rgba(39,52,93,.1);border-radius:20px;box-shadow:0 12px 30px rgba(31,45,82,.07);z-index:40}
.price{display:flex;flex-direction:column;gap:2px}
.price span{color:var(--muted);font-size:10px}
.price b{font-size:20px;letter-spacing:-.02em}
.status-btn{min-width:130px;height:44px;border:0;border-radius:14px;background:var(--mist);color:var(--muted);font-size:14px;font-weight:700}
@media(max-width:480px){
  .bottom-bar{left:18px;right:18px;transform:none;width:auto}
}

.overlay{position:fixed;inset:0;z-index:60;background:rgba(18,21,40,.55);display:flex;align-items:flex-end;justify-content:center}
.sheet{width:min(100%,430px);max-height:86vh;overflow:auto;background:#fff;border-radius:24px 24px 0 0;padding:22px 20px calc(24px + env(safe-area-inset-bottom))}
.sheet h4{margin:0 0 14px;font-size:16px}
.sheet p{font-size:13px;line-height:1.7;color:var(--ink-soft);margin:0 0 10px}
.sheet p b{color:var(--ink)}
.art-big{width:100%;border-radius:14px;display:block}
.sheet-tip{color:var(--muted)!important;font-size:11px!important;margin-top:10px!important}
.sheet-btn{margin-top:8px;width:100%;height:42px;border:0;border-radius:12px;background:#1a1e34;color:#fff;font-weight:700}
</style>
