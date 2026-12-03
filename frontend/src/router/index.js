import { createRouter, createWebHistory } from 'vue-router'

// 路由路径与原站 1:1 对齐（规则 1）
const routes = [
  { path: '/', redirect: '/pages/index/index' },
  {
    path: '/pages/login/index',
    name: 'login',
    component: () => import('../pages/login/index.vue'),
    meta: { authMode: true }
  },
  {
    path: '/pages/register',
    name: 'register',
    component: () => import('../pages/register/index.vue'),
    meta: { authMode: true }
  },
  {
    path: '/pages/login/register',
    redirect: '/pages/register'
  },
  {
    path: '/pages/index/index',
    name: 'home',
    component: () => import('../pages/index/index.vue')
  },
  {
    path: '/pages/market/index',
    name: 'market',
    component: () => import('../pages/market/index.vue')
  },
  {
    path: '/pages/market/collectible-detail',
    name: 'collectible-detail',
    component: () => import('../pages/market/collectible-detail/index.vue')
  },
  {
    path: '/pages/market/bid-create',
    name: 'bid-create',
    component: () => import('../pages/market/bid-create/index.vue')
  },
  {
    path: '/pages/order-detail/order-detail',
    name: 'order-detail',
    component: () => import('../pages/order-detail/order-detail/index.vue')
  },
  {
    path: '/pages/order-detail/market-payment',
    name: 'market-payment',
    component: () => import('../pages/order-detail/market-payment/index.vue')
  },
  {
    path: '/pages/settings/wallet',
    name: 'wallet',
    component: () => import('../pages/settings/wallet/index.vue')
  },
  {
    path: '/pages/settings/identity',
    name: 'identity',
    component: () => import('../pages/settings/identity/index.vue')
  },
  {
    path: '/pages/settings/legal-detail',
    name: 'legal-detail',
    component: () => import('../pages/settings/legal-detail/index.vue')
  },
  {
    path: '/pages/mine/index',
    name: 'mine',
    component: () => import('../pages/mine/index.vue')
  },
  {
    path: '/pages/news/index',
    name: 'news',
    component: () => import('../pages/news/index.vue')
  },
  // ===== 第三批 · 资产与活动（路径与原站 1:1，规则 1） =====
  {
    path: '/pages/mine/collection-library',
    name: 'collection-library',
    component: () => import('../pages/mine/collection-library/index.vue')
  },
  {
    path: '/pages/mine/holding-detail',
    name: 'holding-detail',
    component: () => import('../pages/mine/holding-detail/index.vue')
  },
  {
    path: '/pages/mine/orders',
    name: 'orders',
    component: () => import('../pages/mine/orders/index.vue')
  },
  {
    path: '/pages/mine/blindbox-open',
    name: 'blindbox-open',
    component: () => import('../pages/mine/blindbox-open/index.vue')
  },
  {
    path: '/pages/index/synthesis',
    name: 'synthesis',
    component: () => import('../pages/index/synthesis/index.vue')
  },
  {
    path: '/pages/index/lottery/index',
    name: 'lottery',
    component: () => import('../pages/index/lottery/index.vue')
  },
  {
    path: '/pages/index/invite',
    name: 'invite',
    component: () => import('../pages/index/invite/index.vue')
  },
  {
    path: '/pages/index/qiandao',
    name: 'qiandao',
    component: () => import('../pages/index/qiandao/index.vue')
  },
  {
    path: '/pages/drops/index',
    name: 'drops',
    component: () => import('../pages/drops/index/index.vue')
  },
  // ===== 第六批 · 首发详情（真实参数复核后补做，规则 1/7） =====
  {
    path: '/pages/drops/drop-detail',
    name: 'drop-detail',
    component: () => import('../pages/drops/drop-detail/index.vue')
  },
  // ===== 第四批 · 辅助页（路径与原站 1:1，规则 1） =====
  {
    path: '/pages/market/favorites',
    name: 'favorites',
    component: () => import('../pages/market/favorites/index.vue')
  },
  {
    path: '/pages/market/market-flow',
    name: 'market-flow',
    component: () => import('../pages/market/market-flow/index.vue')
  },
  {
    path: '/pages/index/notifications/index',
    name: 'notifications',
    component: () => import('../pages/index/notifications/index.vue')
  },
  {
    path: '/pages/index/notifications/detail',
    name: 'notification-detail',
    component: () => import('../pages/index/notifications/detail/index.vue')
  },
  {
    path: '/pages/news/announcements',
    name: 'announcements',
    component: () => import('../pages/news/announcements/index.vue')
  },
  {
    path: '/pages/news/new-xin',
    name: 'news-index',
    component: () => import('../pages/news/new-xin/index.vue')
  },
  {
    path: '/pages/news/article-detail',
    name: 'article-detail',
    component: () => import('../pages/news/article-detail/index.vue')
  },
  {
    path: '/pages/settings/index',
    name: 'settings',
    component: () => import('../pages/settings/index/index.vue')
  },
  {
    path: '/pages/settings/transaction-records',
    name: 'tx-records',
    component: () => import('../pages/settings/transaction-records/index.vue')
  },
  {
    path: '/pages/settings/identity-settings',
    name: 'identity-settings',
    component: () => import('../pages/settings/identity-settings/index.vue')
  },
  {
    path: '/pages/settings/device-settings',
    name: 'device-settings',
    component: () => import('../pages/settings/device-settings/index.vue')
  },
  {
    path: '/pages/settings/about-settings',
    name: 'about-settings',
    component: () => import('../pages/settings/about-settings/index.vue')
  },
  {
    path: '/pages/mine/rule-detail',
    name: 'rule-detail',
    component: () => import('../pages/mine/rule-detail/index.vue')
  },
  {
    path: '/pages/mine/help',
    name: 'help',
    component: () => import('../pages/mine/help/index.vue')
  },
  {
    path: '/pages/mine/feedback',
    name: 'feedback',
    component: () => import('../pages/mine/feedback/index.vue')
  },
  {
    path: '/pages/market/details',
    name: 'series-detail',
    component: () => import('../pages/market/details/index.vue')
  },
  {
    path: '/pages/market/batch-buy',
    name: 'batch-buy',
    component: () => import('../pages/market/batch-buy/index.vue')
  },
  {
    path: '/pages/market/market-payment',
    name: 'market-payment',
    component: () => import('../pages/market/market-payment/index.vue')
  },
  {
    path: '/pages/market/suu',
    name: 'pay-success',
    component: () => import('../pages/market/suu/index.vue')
  },
  {
    path: '/pages/index/synthesis-records',
    name: 'synthesis-records',
    component: () => import('../pages/index/synthesis-records/index.vue')
  },
  {
    path: '/pages/index/synthesis-record-detail',
    name: 'synthesis-record-detail',
    component: () => import('../pages/index/synthesis-record-detail/index.vue')
  },
  {
    path: '/pages/index/lottery/lottery-records',
    name: 'lottery-records',
    component: () => import('../pages/index/lottery/lottery-records/index.vue')
  },
  {
    path: '/pages/index/community',
    name: 'community',
    component: () => import('../pages/index/community/index.vue')
  },
  {
    path: '/pages/index/group',
    name: 'contact',
    component: () => import('../pages/index/group/index.vue')
  },
  {
    path: '/pages/mine/support-chat',
    name: 'support-chat',
    component: () => import('../pages/mine/support-chat/index.vue')
  },
  {
    path: '/pages/settings/transaction-detail',
    name: 'transaction-detail',
    component: () => import('../pages/settings/transaction-detail/index.vue')
  },
  {
    // 原站 /pages/login/register 实测为注册步骤3「确认邀请关系」；
    // 因历史 redirect 已占用该路径，独立路径承载步骤3，避免破坏已验收的注册入口
    path: '/pages/login/register-step3',
    name: 'register-step3',
    component: () => import('../pages/login/register/index.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
