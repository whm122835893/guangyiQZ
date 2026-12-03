<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { http } from '../../api/request'
import BottomTabbar from '../../components/BottomTabbar.vue'

const router = useRouter()

const banners = ref([])
const notices = ref([])
const news = ref([])
// 首发藏品：源站 search 接口当前返回 list:[]，按需求做本地独立发售数据，
// 取自源站 /sell?sell_status=0 实抓样本，不调接口、不依赖源站。
// 字段结构对齐源站 search 卡片：thumb / sell_date / sell_num / money_price(单位分) / uuid。
const dropList = ref([
  {
    uuid: '6b06aa778b1f6',
    title: '铁拐李',
    thumb: '/static/third/xbjeQAlhbDoQqWEnBTN1cW0VeNKXWWpVE2aQyQpz.png',
    sellNum: 11205,
    money_price: 100,               // ￥1.00，源站 money_price 单位为分
    sell_date: '2026-11-25 17:29:24'
  },
  {
    uuid: '6b0698664cf22',
    title: '吕洞宾',
    thumb: '/static/third/tRMhZONA1ItcfypsZSEs7yeyqOSJYnKJhFC8zGa8.png',
    sellNum: 4085,
    money_price: 100,
    sell_date: '2026-11-25 16:12:17'
  },
  {
    uuid: '6b067ebcaf4c0',
    title: '脸谱·喜',
    thumb: '/static/third/X64NPV7Ow0nUqTvBvoVcpiAjWBA8RPiG9OI57PwI.jpg',
    sellNum: 15000,
    money_price: 100,
    sell_date: '2026-11-25 14:22:49'
  }
])
// 对齐源站全局 istime(sell_date)：sell_date 晚于当前时间 → 即将发售
function isTime(sellDate) {
  if (!sellDate) return false
  return new Date(sellDate.replace(/-/g, '/')).getTime() - Date.now() > 0
}
function goDropDetail(d) {
  router.push({ path: '/pages/drops/drop-detail', query: { uuid: d.uuid } })
}
const bannerIdx = ref(0)
const noticeIdx = ref(0)

const quickItems = [
  { label: '邀请好友', img: '/static/home/quick-invite.webp', route: '/pages/index/invite' },
  { label: '签到活动', img: '/static/home/quick-sign.webp', route: '/pages/index/qiandao' },
  { label: '藏品活动', img: '/static/home/quick-activity.webp', route: '/pages/drops/index' },
  { label: '幸运抽奖', img: '/static/home/quick-lottery.webp', route: '/pages/index/lottery/index' },
  { label: '联系我们', img: '/static/home/quick-contact.webp', route: '/pages/mine/help' },
]

let bannerTimer = null
let noticeTimer = null

onMounted(() => {
  http('banner').then(r => { banners.value = (r.data || []).map(b => ({ image: b.image, link: b.link || {} })) }).catch(() => {})
  // 原站：公告滚动条 = announcement/banner；新闻资讯 = announcement?category_id=15
  http('announcement/banner').then(r => { notices.value = (r.data || []).slice(0, 12) }).catch(() => {})
  http('announcement?category_id=15&page=1&per_page=200').then(r => { news.value = (r.data || []).sort((a, b) => (a.created_at > b.created_at ? 1 : -1)).slice(0, 2) }).catch(() => {})
  bannerTimer = setInterval(() => { if (banners.value.length > 1) bannerIdx.value = (bannerIdx.value + 1) % banners.value.length }, 4000)
  noticeTimer = setInterval(() => { if (notices.value.length > 1) noticeIdx.value = (noticeIdx.value + 1) % notices.value.length }, 3500)
})
onUnmounted(() => { clearInterval(bannerTimer); clearInterval(noticeTimer) })

function go(path) { if (path) router.push(path) }
function goBanner() { const link = banners.value[bannerIdx.value]?.link; if (link?.path) go(link.path) }
function goNotice() { const n = notices.value[noticeIdx.value]; if (n?.uuid) router.push({ path: '/pages/news/article-detail', query: { uuid: n.uuid } }) }
function goNews(a) { router.push({ path: '/pages/news/article-detail', query: { uuid: a.uuid } }) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-home">
      <!-- 顶部品牌行（实测 48px 高） -->
      <header class="top-row">
        <div class="brand">
          <img class="brand-logo" src="/static/common/logo.png" alt="光艺" />
          <div>
            <div class="brand-en">LIGHTOFART</div>
            <div class="brand-cn">光艺数字平台</div>
          </div>
        </div>
        <button class="icon-btn" aria-label="设置" @click="go('/pages/settings/index')">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-label="设置" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>
        </button>
      </header>

      <!-- 公告滚动条（实测 40px 高、14px 圆角） -->
      <div class="notice-strip">
        <div class="notice-slide" @click="goNotice">
          <span class="notice-dot"></span>
          <span class="notice-text">{{ notices[noticeIdx]?.title || '' }}</span>
          <b class="notice-link">查看</b>
        </div>
      </div>

      <!-- Banner 轮播（实测 394×274、28px 圆角） -->
      <div class="hero-carousel">
        <div class="hero-swiper" @click="goBanner">
          <img v-for="(b, i) in banners" :key="i" class="hero-image" :class="{ active: i === bannerIdx }" :src="b.image.startsWith('/') ? b.image : '/static/home/banner-' + (i + 1) + '.webp'" alt="" />
          <img v-if="!banners.length" class="hero-image active" src="/static/home/banner-1.webp" alt="" />
        </div>
        <div class="hero-pagination">
          <span v-for="(_, i) in (banners.length || 1)" :key="i" class="hero-dot" :class="{ active: i === bannerIdx }"></span>
        </div>
      </div>

      <!-- 快捷入口（5 个，54×54px 图标） -->
      <nav class="quick-grid" aria-label="快捷功能">
        <button v-for="q in quickItems" :key="q.label" class="quick-item" @click="go(q.route)">
          <span class="quick-icon"><img :src="q.img" alt="" /></span>
          <span>{{ q.label }}</span>
        </button>
      </nav>

      <!-- 首发藏品（对齐源站 launch-card：图片+状态胶囊+标题+限量+价格） -->
      <section class="section">
        <div class="section-head">
          <h2 class="section-title">首发藏品 <small>NEW DROP</small></h2>
          <button class="section-more" @click="go('/pages/drops/index')"> 全部
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="#8f96aa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <div class="launch-scroll">
          <article v-for="d in dropList" :key="d.uuid" class="launch-card" @click="goDropDetail(d)">
            <img :src="d.thumb" mode="aspectFill" alt="数字藏品" />
            <span class="status-pill" :class="isTime(d.sell_date) ? 'live' : ''">{{ isTime(d.sell_date) ? '即将发售' : '发售中' }}</span>
            <div class="launch-info">
              <h3>{{ d.title }}</h3>
              <div class="launch-meta"><span>限量 {{ d.sellNum }} 份</span><b>¥ {{ (d.money_price / 100).toFixed(2) }}</b></div>
            </div>
          </article>
        </div>
      </section>

      <!-- 新闻资讯（2 列卡片，实测 192×201px） -->
      <section class="section news-section">
        <div class="section-head">
          <h2 class="section-title">新闻资讯 <small>NEWS</small></h2>
        </div>
        <div class="brief-grid">
          <article v-for="(a, i) in news" :key="a.uuid || i" class="brief-card" @click="goNews(a)">
            <img :src="a.thumb || '/static/home/news-2.webp'" alt="" />
            <div class="brief-body">
              <h3 class="ellipsis-2">{{ a.title }}</h3>
              <span class="brief-time">阅读 {{ a.click }}</span>
            </div>
          </article>
        </div>
        <div class="all-loaded">已全部加载</div>
      </section>
    </section>
    <BottomTabbar />
  </div>
</template>

<style scoped>
/* 首页样式：从原站 index.css + index-WFedo9wD.css 移植，尺寸为浏览器实测像素 */
.page{padding:4px 18px 15px}
.top-row{min-height:48px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:10px}
.brand-logo{width:34px;height:34px;border-radius:10px;object-fit:cover;display:block}
.brand-en{color:#5368ff;font-size:18px;font-weight:700;line-height:1.05}
.brand-cn{font-size:10px;font-weight:800;letter-spacing:.08em;line-height:1.2;color:#586384}
.notice-strip{height:40px;margin-bottom:15px;overflow:hidden;border:1px solid rgba(83,104,255,.1);border-radius:14px;color:var(--ink-soft);background:rgba(255,255,255,.72);font-size:11px}
.notice-slide{width:100%;height:40px;padding:0 13px;display:grid;grid-template-columns:7px minmax(0,1fr) auto;align-items:center;gap:9px;cursor:pointer}
.notice-dot{width:7px;height:7px;border-radius:50%;background:var(--blue);box-shadow:0 0 0 5px rgba(83,104,255,.08);flex:none}
.notice-text{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.notice-link{color:var(--blue);font-size:10px;white-space:nowrap}
.hero-carousel{position:relative;height:274px;margin-bottom:18px;z-index:1}
.hero-swiper{width:100%;height:100%;overflow:hidden;border-radius:28px;box-shadow:var(--shadow)}
.hero-image{width:100%;height:100%;border-radius:28px;object-fit:cover;display:none}
.hero-image.active{display:block}
.hero-pagination{position:absolute;z-index:4;left:50%;bottom:20px;display:flex;align-items:center;gap:1px;transform:translate(-50%)}
.hero-dot{width:19px;height:19px;display:flex;align-items:center;justify-content:center}
.hero-dot:before{content:"";width:5px;height:5px;border-radius:20px;background:rgba(255,255,255,.58);box-shadow:0 0 0 1px rgba(16,21,43,.12);transition:width .24s var(--ease),background .24s var(--ease)}
.hero-dot.active:before{width:15px;background:#fff}
.quick-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:28px}
.quick-item{min-width:0;min-height:87px;padding:3px 0 0;border:0;background:transparent;cursor:pointer;font-family:inherit}
.quick-icon{width:54px;height:54px;margin:0 auto 8px;display:block;overflow:hidden;border:2px solid rgba(255,255,255,.92);border-radius:18px;background:#eef2f8;box-shadow:0 9px 18px rgba(39,51,92,.12)}
.quick-icon img{width:100%;height:100%;object-fit:cover;display:block}
.quick-item>span:last-child{display:block;white-space:nowrap;font-size:11px;font-weight:650;color:var(--ink)}
.section{margin-top:25px;margin-bottom:28px}
.section-head{margin-bottom:13px;display:flex;align-items:center;justify-content:space-between;min-height:26px}
.section-title{margin:0;font-size:18px;line-height:26px}
.section-title small{margin-left:7px;color:var(--muted);font-size:8px;font-weight:700;letter-spacing:.16em;vertical-align:2px}
.section-more{min-height:44px;line-height:44px;margin:-10px -10px -10px 0;padding:0 10px;border:0;display:inline-flex;align-items:center;gap:2px;background:transparent;color:var(--muted);font-size:11px;cursor:pointer}
.section-more .icon{width:15px;height:15px}
.launch-scroll{--launch-edge:14px;--launch-card-adjust:22px;display:flex;gap:12px;overflow-x:auto;padding:8px 0 26px;margin-left:-14px;margin-right:-14px;scroll-padding-inline:var(--launch-edge);scrollbar-width:none;-webkit-scroll-snap-type:x mandatory;scroll-snap-type:x mandatory}
.launch-scroll::-webkit-scrollbar{display:none}
.launch-card{position:relative;height:198px;flex:0 0 calc(88% - var(--launch-card-adjust));margin-inline:auto;overflow:hidden;border-radius:24px;background:#141827;scroll-snap-align:start;box-shadow:var(--soft-shadow,#0 12px 30px rgba(20,24,39,.18));cursor:pointer}
.launch-card>img{width:100%;height:100%;object-fit:cover;display:block}
.launch-card:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(0deg,rgba(7,10,23,.82),transparent 61%);pointer-events:none}
.launch-info{position:absolute;z-index:2;left:16px;right:16px;bottom:15px;color:#fff}
.launch-info h3{margin:0 0 6px;font-size:18px;line-height:1.25}
.launch-meta{display:flex;justify-content:space-between;align-items:center;color:rgba(255,255,255,.7);font-size:10px}
.launch-meta b{color:#fff;font-size:12px}
.status-pill{position:absolute;z-index:2;top:10px;left:10px;padding:6px 9px;border-radius:999px;color:rgba(255,255,255,.96);background:rgba(13,17,31,.68);border:1px solid rgba(255,255,255,.18);box-shadow:0 5px 14px rgba(13,17,31,.16);text-shadow:0 1px 2px rgba(0,0,0,.18);font-size:10px;font-weight:800;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.status-pill:before{content:"";display:inline-block;width:5px;height:5px;margin-right:5px;border-radius:50%;vertical-align:1px;background:#ff9f1c;box-shadow:0 0 8px rgba(255,159,28,.58)}
.status-pill.live:before{background:#18a860;box-shadow:0 0 8px rgba(0,201,145,.64)}
.brief-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.brief-card{min-width:0;overflow:hidden;border:1px solid var(--line);border-radius:19px;background:rgba(255,255,255,.82);cursor:pointer}
.brief-card>img{width:100%;height:120px;object-fit:cover;display:block}
.brief-body{padding:12px}
.brief-card h3{min-height:37px;font-size:12px;line-height:1.5}
.ellipsis-2{overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.brief-time{color:var(--muted);font-size:10px}
.all-loaded{display:flex;justify-content:center;color:#8f96aa;font-size:10px;margin-top:22px}
</style>
