<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { http } from '../../api/request'
import BottomTabbar from '../../components/BottomTabbar.vue'

const router = useRouter()
const tabs = ref([])
const currentTab = ref(0)
const list = ref([])

onMounted(() => {
  http('announcement/category').then(r => { tabs.value = r.data || [] }).catch(() => {})
  loadList()
})
function loadList() {
  http('announcement?category_id=' + currentTab.value + '&page=1&per_page=20').then(r => { list.value = r.data || [] }).catch(() => {})
}
function selectTab(id) { currentTab.value = id; loadList() }

// 原站 formatRelativeDate：今天/昨天/更早显示日期
function relativeTime(s) {
  if (!s) return ''
  const d = new Date(s.replace(/-/g, '/'))
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const day = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const diff = Math.round((today - day) / 86400000)
  const time = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
  if (diff === 0) return { time, label: '今天' }
  if (diff === 1) return { time, label: '昨天' }
  return { time, label: (d.getMonth() + 1) + '/' + d.getDate() }
}
function openArticle(a) { router.push({ path: '/pages/news/article-detail', query: { uuid: a.uuid } }) }
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page" id="page-news">
      <header class="page-heading">
        <div>
          <p class="eyebrow">NOTICE / 平台公告</p>
          <h1>公告中心</h1>
        </div>
      </header>

      <div class="notice-tabs" role="tablist" aria-label="公告分类">
        <button v-for="t in tabs" :key="t.id" class="notice-tab" :class="{ active: currentTab === t.id }" @click="selectTab(t.id)">{{ t.title }}</button>
      </div>

      <div class="announcement-list">
        <article v-for="a in list" :key="a.uuid" class="announcement-item action" @click="openArticle(a)">
          <span class="announcement-type"><img v-if="a.thumb" :src="a.thumb" alt="" /></span>
          <div class="announcement-copy"><h3>{{ a.title }}</h3></div>
          <span class="announcement-state"><b>{{ relativeTime(a.created_at).time }}</b><small>{{ relativeTime(a.created_at).label }}</small></span>
        </article>
      </div>
      <div class="all-loaded">已全部加载</div>
    </section>
    <BottomTabbar />
  </div>
</template>

<style scoped>
.page{position:relative;z-index:1;padding:4px 18px 60px}
.page-heading{align-items:center;margin:0 2px 21px}
.eyebrow{margin:0 0 6px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;text-align:center}
.page-heading h1{margin:0;font-size:30px;line-height:1.15;letter-spacing:-.04em;text-align:center}
.notice-tabs{display:flex;gap:8px;overflow-x:auto;margin:-8px -18px 1px;padding:8px 18px 20px;scrollbar-width:none}
.notice-tabs::-webkit-scrollbar{display:none}
.notice-tab{flex:none;min-height:44px;line-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:999px;color:var(--ink-soft);background:rgba(255,255,255,.74);font-size:10px;cursor:pointer;font-family:inherit}
.notice-tab.active{color:#fff;border-color:var(--ink);background:var(--ink);box-shadow:0 8px 17px rgba(18,21,40,.15)}
.announcement-list{display:grid;overflow:hidden;border:1px solid var(--line);border-radius:22px;background:rgba(255,255,255,.84)}
.announcement-item{position:relative;min-height:104px;padding:13px;display:grid;grid-template-columns:62px minmax(0,1fr) 44px;align-items:stretch;gap:11px;border-bottom:1px solid var(--line);cursor:pointer}
.announcement-item:last-child{border-bottom:0}
.announcement-type{position:relative;width:62px;height:62px;align-self:center;display:grid;place-items:center;overflow:hidden;border-radius:18px;color:var(--blue);background:#edf0ff;font-size:11px;font-weight:800}
.announcement-type img{width:100%;height:100%;object-fit:cover}
.announcement-copy{min-width:0;display:flex;flex-direction:column;justify-content:center}
.announcement-copy h3{margin:0 0 6px;overflow:hidden;font-size:14px;line-height:1.4;white-space:nowrap;text-overflow:ellipsis}
.announcement-state{align-self:center;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:8px;color:var(--muted);text-align:right}
.announcement-state b{color:var(--ink-soft);font-size:10px;font-weight:700;line-height:1.4}
.announcement-state small{font-size:9px;line-height:1.4}
.all-loaded{display:flex;justify-content:center;color:#8f96aa;font-size:10px;margin-top:22px}
</style>
