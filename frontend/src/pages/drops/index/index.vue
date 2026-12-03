<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { sellList } from '../../../data/sell'

const router = useRouter()
const tab = ref('全部')
const tabs = ['全部', '即将发售', '发售中', '已售罄']
// 源站 /sell?per_page=100 实抓全量；原站全部处于"已售罄"，其余 tab 无数据
const list = computed(() => tab.value === '全部' ? sellList : [])
// 源站 goDropDetail: navto('/pages/drops/drop-detail?uuid='+a.uuid+'&time='+a.sell_date)
function goDetail(item) {
  router.push({ path: '/pages/drops/drop-detail', query: { uuid: item.uuid, time: item.sellDate } })
}
</script>

<template>
  <div class="app-shell">
    <div class="status-bar"></div>
    <section class="page active" id="page-drops">
      <header class="phead">
        <button class="icon-btn round back" aria-label="返回" @click="router.back()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121528" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="phead-title">
          <p>DROP INDEX / 首发索引</p>
          <h1>首发藏品</h1>
        </div>
        <span class="ph-placeholder"></span>
      </header>

      <div class="tabs">
        <button v-for="t in tabs" :key="t" :class="{on:tab===t}" @click="tab=t">{{ t }}</button>
      </div>

      <template v-if="list.length">
        <div v-for="(item,idx) in list" :key="item.uuid" class="group">
          <div class="group-head">
            <b>{{ item.date }}</b>
            <span>{{ item.time }} 等待通知</span>
          </div>
          <article class="drop-card" @click="goDetail(item)">
            <div class="thumb">
              <img :src="item.img" :alt="item.title" />
              <span class="no">{{ item.no }}</span>
            </div>
            <div class="info">
              <div class="badge">已售罄</div>
              <h3>{{ item.title }}</h3>
              <p class="series">{{ item.series }}</p>
              <div class="info-foot">
                <span>限量 {{ item.sellNum }} · 每人限购 {{ item.xiangou2 }} 份</span>
                <b>{{ item.price }}</b>
              </div>
            </div>
          </article>
        </div>
      </template>
      <div v-else class="empty">该分类下暂无藏品</div>
    </section>
  </div>
</template>

<style scoped>
.page{padding:4px 18px 60px}
.phead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:8px;margin-bottom:18px}
.phead .back{justify-self:start}
.ph-placeholder{width:44px}
.phead-title{text-align:center}
.phead-title p{margin:0 0 4px;color:var(--blue);font-size:9px;font-weight:800;letter-spacing:.16em}
.phead-title h1{margin:0;font-size:20px;line-height:1.2;letter-spacing:-.03em}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:5px;border:1px solid var(--line);border-radius:16px;background:rgba(255,255,255,.62);margin-bottom:18px}
.tabs button{height:34px;border:0;border-radius:11px;background:transparent;color:var(--muted);font-size:11px;cursor:pointer}
.tabs button.on{background:#1a1e34;color:#fff;font-weight:700}
.group{margin-bottom:18px}
.group-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;padding:0 2px}
.group-head b{font-size:14px}
.group-head b.invisible{visibility:hidden}
.group-head span{color:var(--muted);font-size:10px}
/* 源站实测：卡片图为 112×120 竖向矩形（此前误做 96×96 正方形），2026-11-26 对照修正 */
.drop-card{display:grid;grid-template-columns:112px 1fr;gap:14px;padding:12px;border:1px solid var(--line);border-radius:18px;background:rgba(255,255,255,.88);box-shadow:0 8px 22px rgba(36,45,84,.05);cursor:pointer}
.drop-card:active{transform:scale(.995)}
.thumb{position:relative;width:112px;height:120px;border-radius:13px;overflow:hidden;background:#eef2fb}
.thumb img{width:100%;height:100%;object-fit:cover}
.thumb .no{position:absolute;left:6px;top:6px;min-width:22px;height:20px;padding:0 5px;display:grid;place-items:center;border-radius:6px;background:rgba(26,30,52,.72);color:#fff;font-size:10px;font-weight:800}
.info{display:flex;flex-direction:column;min-width:0}
.badge{align-self:flex-start;color:var(--blue);font-size:10px;font-weight:700;margin-bottom:4px}
.info h3{font-size:14px;line-height:1.3;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.series{color:var(--muted);font-size:10px;margin-bottom:auto}
.info-foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:8px}
.info-foot span{color:var(--muted);font-size:9px}
.info-foot b{font-size:13px;color:var(--ink)}
.empty{text-align:center;color:var(--muted);font-size:12px;padding:60px 0}
</style>
