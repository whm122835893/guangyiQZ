<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()

const tabs = [
  { label: '首页', path: '/pages/index/index', icon: 'home' },
  { label: '市场', path: '/pages/market/index', icon: 'grid' },
  { label: '资讯', path: '/pages/news/index', icon: 'news' },
  { label: '我的', path: '/pages/mine/index', icon: 'user' },
]
const current = computed(() => route.path)
</script>

<template>
  <nav class="bottom-tabbar">
    <div v-for="t in tabs" :key="t.path" class="tab-item" :class="{ active: current === t.path }" @click="router.push(t.path)">
      <img class="tab-icon" :src="'/static/tabbar/' + t.icon + (current === t.path ? '-active' : '') + '.png'" alt="" />
      <span class="tab-label">{{ t.label }}</span>
    </div>
  </nav>
</template>

<style scoped>
/* 原站 uni-tabbar 实测：满宽、60px 高、白底、无圆角、图标 24×24 */
.bottom-tabbar{position:fixed;z-index:20;left:0;bottom:0;width:100%;height:60px;display:grid;grid-template-columns:repeat(4,1fr);background:#fff;box-shadow:0 -1px 0 rgba(38,49,86,.06)}
.tab-item{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.tab-icon{width:24px;height:24px;object-fit:contain;display:block}
.tab-label{font-size:10px;line-height:14px;color:#8f96aa}
.tab-item.active .tab-label{color:var(--blue)}
</style>
