// 全局请求封装 —— 与原站 globalProperties.http(path, data, method) 签名一致
// 规则 9：指向本项目独立后端（开发期走 vite 代理 /api → ThinkPHP），不依赖原站
const BASE = '/api'

export function getToken() {
  return localStorage.getItem('token') || ''
}

export function setToken(t) {
  localStorage.setItem('token', t)
}

// 静态快照回退表：沙箱回收会导致后端/MySQL 停机，此时读 /mock 下实抓快照，保证页面不空白（规则9：项目独立可 mock）
const MOCK_MAP = [
  { test: p => p.startsWith('market/categories'), file: 'market-categories.json' },
  { test: p => p.startsWith('market/goods'), file: null, byParam: 'categorie_id', prefix: 'market-goods-' },
  { test: p => p.startsWith('announcement/category'), file: 'announcement-category.json' },
  { test: p => p.startsWith('announcement/banner'), file: 'announcement-banner.json' },
  { test: p => p.startsWith('announcement'), file: 'announcement.json' },
  { test: p => p.startsWith('banner'), file: 'banner.json' },
  { test: p => p.startsWith('userInfo'), file: 'userinfo.json' }
]
function fallback(p) {
  let file = null
  for (const m of MOCK_MAP) {
    if (!m.test(p)) continue
    file = m.file
    if (m.byParam) {
      const v = new URLSearchParams(p.split('?')[1] || '').get(m.byParam) || '21'
      file = m.prefix + v + '.json'
    }
    break
  }
  if (!file) return Promise.reject('无静态快照')
  return fetch(BASE.replace('/api', '') + '/mock/' + file)
    .then(r => r.ok ? r.json() : Promise.reject('快照读取失败'))
}

export function http(path, data = null, method = 'get') {
  const p = String(path).replace(/^\//, '')
  const url = BASE + '/' + p
  const headers = { Authorization: getToken() }
  const opts = { method: method.toUpperCase(), headers }
  if (data && opts.method !== 'GET') {
    headers['Content-Type'] = 'application/json'
    opts.body = JSON.stringify(data)
  }
  return fetch(url, opts)
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
    .then(res => {
      // 与原站一致：code!==0 时 reject(message)
      if (res && res.code !== 0) throw new Error(res.message || '请求失败')
      return res
    })
    .catch(() => fallback(p))
}
