// 第三批页面数据 —— 全部来自原站真机侦查（recon/third-batch/ + recon/samples/）
// 图片均为原站 OSS 下载到 /static/third/ 的真实图片（规则 3：不用 SVG、不用臆造）

const S = '/static/third/'

// 藏品库 / 持仓：投资人真实持有的两件藏品（packages/list 登录态样本）
export const collection = [
  { pid: 124, title: '山水之间', img: S + 'dhzWy3OwpzyqDJXKwj3NEDHCcLFSeUpEx68dCtMD.jpg', count: 1, code: '#04750', type: 'product' },
  { pid: 155, title: '机械迷城', img: S + 'wnPdNWEzsasY6ZuoVbHBPjHi3kOg4f9zBwt6eAG2.jpg', count: 1, code: '#04750', type: 'product' }
]

// 持仓详情通用结构（文案沿用 packages/info 实抓样本；具体藏品字段由 findHolding 派生）
const holdingBase = {
  drop: 'DROP 10 / 2026', story: 'STORY / 太空叙事',
  status: '持有中',
  rights: [
    { k: '系列纪念章', v: '持有可见' },
    { k: '社群身份', v: '已解锁' },
    { k: '活动资格', v: '以公告为准' },
    { k: '可信持有凭证', v: 'LIGHT-03 · 凭证有效' }
  ],
  provenance: [
    { k: '空投所得', t: '2026-10-30 15:57:55' },
    { k: '当前持有', t: '藏品状态正常' }
  ]
}

// 按 pid 派生对应藏品档案：标题/图片/编号来自 collection 实抓数据，不臆造
export function findHolding(pid) {
  const idx = Math.max(0, collection.findIndex(c => String(c.pid) === String(pid)))
  const item = collection[idx]
  return {
    ...holdingBase,
    pid: item.pid,
    seq: String(idx + 1).padStart(2, '0'),
    title: item.title,
    img: item.img,
    code: item.code,
    archive: 'ARCHIVE / ' + item.code
  }
}

// 兼容旧引用
export const holdingInfo = findHolding(124)

// 盲盒
export const blindbox = {
  series: '盲盒系列', code: 'BOX / LUCKY 01', selected: 'BOX-0281',
  range: [
    { title: '关圣帝君', img: S + 'b55hLwybErZ9Cz3FIfQKQGGl2kzoyqPWbTf6YqrZ.jpg' },
    { title: '智多星·吴用', img: S + 'gd2ZPlBDpotzlYCqQ6a6Py5LHETUurIxP9zLLQOA.jpg' },
    { title: 'LIGHTOF机甲-001号', img: S + 'TilR6KzFi2ZMPMVodJ4j1SsXHjtH9pNnnNB0kvlW.jpg' }
  ]
}

// 合成
export const synthesis = {
  // 2026-11-26 复核：原站当前唯一在期配方为 FORMULA 04《齿轮兔》缤纷通道（材料 2→1）
  openTime: '2026-11-25 15:30:00开放',
  tags: [
    // 2026-11-26 全站对照：源站当前仅 1 个在期通道，移除两个已下线的旧通道（金灵圣母/申公豹）
    { label: '缤纷合成', name: '《齿轮兔》缤纷通道', time: '15:30:00', active: true }
  ],
  result: {
    head: '缤纷合成',
    limit: '限定结果随机 1 份',
    materials: [
      { title: '沉沦在世界树之下', img: S + 'chenlun.jpg' },
      { title: '脸谱·喜', img: S + 'lianpuxi.jpg' }
    ],
    consume: '2 → 1'
  },
  inputs: [
    { title: '齿轮兔', img: S + 'gear-rabbit.jpg' },
    { title: '黄天化', img: S + 'huangtianhua.jpg' }
  ]
}

// 幸运抽奖 —— 转盘 8 格（含中心按钮位），奖品图来自原站
export const lotteryGoods = [
  { title: '关圣帝君', img: S + 'b55hLwybErZ9Cz3FIfQKQGGl2kzoyqPWbTf6YqrZ.jpg' },
  { title: '智多星·吴用', img: S + 'gd2ZPlBDpotzlYCqQ6a6Py5LHETUurIxP9zLLQOA.jpg' },
  { title: '《南京》合成资格卡', img: S + 'wuBbkjDl9k1w4wYe2K9UzrPQsB8yeY43VyxRv9kA.jpg' },
  { title: 'LIGHTOF机甲-001号', img: S + 'TilR6KzFi2ZMPMVodJ4j1SsXHjtH9pNnnNB0kvlW.jpg' },
  { title: '活动资格卡', img: S + 'FcT92OGKFYev8WM1CXJDRDqblInKwoLKu829ozME.jpg' },
  { title: 'LIGHTOF机甲-002号', img: S + 'KUdiAMqxNAocsgePUMB5bTTZpuqomZgBLay3FVVE.jpg' },
  { title: 'LIGHTOF机甲-001号', img: S + 'TilR6KzFi2ZMPMVodJ4j1SsXHjtH9pNnnNB0kvlW.jpg' },
  { title: 'LIGHTOF机甲-002号', img: S + 'KUdiAMqxNAocsgePUMB5bTTZpuqomZgBLay3FVVE.jpg' }
]

// 邀请
export const invite = {
  code: 'CA2532',
  link: 'https://h5.lightofart.cn/pages/register?invite_code=CA2532',
  emblem: S + 'orbit_astronaut_emblem_1x1_CeSZb9_K.webp'
}

// 签到
export const signin = {
  days: ['第1天', '第2天', '第3天', '第4天', '第5天', '第6天', '第7天'],
  endTime: '2026-11-22 23:59 结束时间',
  reward: { name: '爆爆鲨', img: S + 'DKuCk3CNA2WKSWWTVdbpm4S006i6m4fgWkDdFjsT.jpg' },
  rules: [
    '1.用户需实名并开通钱包即可参与签到活动。',
    '2.签到活动时间：11月21日-22日，连续两天完成签到即可获得《爆爆鲨》1份。',
    '3.如活动过程中断签到，则无法获得该活动奖励。'
  ]
}

// 首发藏品（发售页）—— 名称/限量/价格/系列完整来自原站 DOM
export const drops = [
  { no: '01', name: '铁拐李', series: '周年庆', limit: '限量 11205 · 每人限购 1 份', price: '￥1.00', date: '11月25日', img: S + 'xbjeQAlhbDoQqWEnBTN1cW0VeNKXWWpVE2aQyQpz.png' },
  { no: '02', name: '吕洞宾', series: '周年庆', limit: '限量 4085 · 每人限购 4085 份', price: '￥1.00', date: '11月25日', img: S + 'tRMhZONA1ItcfypsZSEs7yeyqOSJYnKJhFC8zGa8.png' },
  { no: '03', name: '脸谱·喜', series: '周年庆', limit: '限量 15000 · 每人限购 1 份', price: '￥1.00', date: '11月25日', img: S + 'X64NPV7Ow0nUqTvBvoVcpiAjWBA8RPiG9OI57PwI.jpg' },
  { no: '04', name: '沉沦在世界树之下', series: '周年庆', limit: '限量 4092 · 每人限购 1 份', price: '￥1.00', date: '11月25日', img: S + '44fhWkYRDI3pmPpuXrL3xSLEj9joFmTW5YOkxliP.jpg' },
  { no: '05', name: '挖耳罗汉', series: '周年庆', limit: '限量 10000 · 每人限购 1 份', price: '￥1.00', date: '11月25日', img: S + 'QSFGWV256Gpr4meR6pf6CFqqXIO6sGqiALvu5IpU.jpg' },
  { no: '06', name: '魔礼海', series: '周年庆', limit: '限量 1122 · 每人限购 1 份', price: '￥1.00', date: '11月25日', img: S + '4sC5ebSW3vc6cb2uqpGe5KI1dpsLUq0YRSRq8QPZ.jpg' },
  { no: '07', name: '黄天化', series: '周年庆', limit: '限量 99252 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'vdCgG2xni2zf64zcH7clMGnpSb5a2skx2DXePXau.jpg' },
  { no: '08', name: '黄佬回归', series: '周年庆', limit: '限量 3000 · 每人限购 1 份', price: '￥69.90', date: '11月24日', img: S + 'fBYR3VXjtj4hvHT2r1dr5vlhu049eOkVA2NyLWw7.png' },
  { no: '09', name: '斗战胜佛', series: '神话系列', limit: '限量 1000 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + '8Bl73iwtTBqGTxL5x6cTFn5xkJtfAY9ItPjtPodU.jpg' },
  { no: '010', name: '静坐罗汉', series: '周年庆', limit: '限量 5000 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'YF8GILPawU3gG2PgvMwJZylKJtJkyjHjoR8n4xBm.jpg' },
  { no: '10', name: '《西王母出行》凭证', series: '周年庆', limit: '限量 500 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + '1zLJB0TefnKftTMMYxnKIe9Ru3sls6S7TmPs5Cpf.jpg' },
  { no: '11', name: '苏妲己', series: '周年庆', limit: '限量 5000 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'yQg5MmYkb7tCx3VhwwN7mzUFeO9nGJzSrfM0gtYj.jpg' },
  { no: '12', name: '申公豹', series: '周年庆', limit: '限量 12500 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'w0rHDKYjxvWmxxzV5uIID8JxOiBKTKh1ZEq2kMJo.jpg' },
  { no: '13', name: '魔礼红', series: '后续活动区', limit: '限量 3000 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + '4saYKVtnmsXYbdagBuS39f0su89iakXazJsjGxU5.jpg' },
  { no: '14', name: '敖丙', series: '后续活动区', limit: '限量 30000 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'CtShb7kmNlxgxr0ZLXTEJj1HnzRY56Eb0iEeyFY6.jpg' },
  { no: '15', name: '二郎显圣真君', series: '神话系列', limit: '限量 748 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'tiMrMrAnSNXY45hBcjPdZizBsAcKEOiD1Ovg09M2.png' },
  { no: '16', name: '黄飞虎', series: '周年庆', limit: '限量 3240 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'lyaNvXJ2GFOgRZJcV06bicaKhF48BfTeUqgfk6Uq.jpg' },
  { no: '17', name: '《黄飞虎》合成资格', series: '周年庆', limit: '限量 248 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'HDy6wuX4ilF9G9NGtzRr2rIGBVDX0rx5GFqJPMZJ.jpg' },
  { no: '18', name: '金灵圣母', series: '周年庆', limit: '限量 1000 · 每人限购 1 份', price: '￥1.00', date: '11月24日', img: S + 'NlOir5Mz3iOXzoKHSkPUdVmExFDDq3K9gPAKFtsR.jpg' },
  { no: '19', name: '封狼居胥-霍去病', series: '后续活动区', limit: '限量 10000 · 每人限购 1 份', price: '￥1.00', date: '11月23日', img: S + 'J15D5gAzqq223TgE9TCaQ2B63MuOpla1HAYgmnNR.jpg' },
  { no: '20', name: '魔礼青', series: '后续活动区', limit: '限量 2000 · 每人限购 1 份', price: '￥1.00', date: '11月23日', img: S + '1x606LxQcF9fymMIGHLqzS4bQdoJjBiPP9nMNFZJ.jpg' },
  { no: '21', name: '中岳大帝·闻聘', series: '周年庆', limit: '限量 0 · 每人限购 1 份', price: '￥1550.00', date: '11月23日', img: S + 'OYTZmr1oc32aNOtpcLTQggnGx6o2FHcT9HwL29tE.jpg' },
  { no: '22', name: '杨任', series: '后续活动区', limit: '限量 5000 · 每人限购 1 份', price: '￥1.00', date: '11月23日', img: S + 'r4238U0OLipYu6twRKSZfrqZl5O9GQwHCYLgKLI8.jpg' },
  { no: '23', name: '雷震子', series: '周年庆', limit: '限量 2500 · 每人限购 1 份', price: '￥1.00', date: '11月23日', img: S + 'bUffFYkFprBsri6Ahx4y6W8iPC4Lbt2MdoFwpSXy.jpg' },
  { no: '24', name: '四周年纪念勋章', series: '周年庆', limit: '限量 30000 · 每人限购 1 份', price: '￥9.90', date: '11月23日', img: S + 'eUXm5COGFNtlnNXOMYQA0AHad0BbMi7dYOhpJ6kO.jpg' },
  { no: '25', name: '姜子牙', series: '后续活动区', limit: '限量 500 · 每人限购 1 份', price: '￥1.00', date: '11月23日', img: S + 'VQ0UK1SdbfEGs72WajJmQsmRDfOIjF4vgWh3Joqq.jpg' },
  { no: '26', name: '观音骑龙', series: '神话系列', limit: '限量 500 · 每人限购 1 份', price: '￥1.00', date: '11月22日', img: S + 'PFA6qKcS0zRv1j2KHj2gu2Ep8dRmXYPqsF3lDRj3.jpg' }
]
