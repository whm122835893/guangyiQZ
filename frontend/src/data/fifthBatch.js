// 第五批页面数据 —— 全部来自原站真机侦查（recon/fifth-batch/）
// 图片均为原站下载的真实图到 /static/third/（规则 3/7：不用 SVG、不臆造）
const S = '/static/third/'

// 系列详情（藏品展示）—— 第七批用真实 resale uuid 复核后补全
// 真实入口：collectible-detail 页流转记录点击 onFlowItemClick →
//   /pages/market/details?uuid=6b06fb0d127f0&iptitle=周年庆&abstract=铁拐李
// 数据来源：GET /market/resales?product_id=667 的 data.list[0] + data.info（真机抓取，非臆造）
export const seriesDetail = {
  eyebrow: 'COLLECTION / 藏品展示',
  title: '藏品详情',
  tag: '数字艺术',
  name: '铁拐李',
  serial: '#04262',
  limitLabel: '限量',
  limit: '11205 份',
  img: S + 'drop-tieguaili.png',
  file: {
    series: '周年庆', issuer: '光艺', total: '11205 份',
    intro: '铁拐李',
    rights: '持有人可查看动态版本、参与系列后续活动并进行个人非商业展示；版权与商业授权仍归创作者及发行方所有。',
    market: '开放流通',
    marketNote: '价格可能随供需变化。提交订单前请核对锁定的寄售编号与最新价格；支付完成后将进入可信确权流程'
  },
  price: '¥49.00',
  buyLabel: '立即购买'
}

// 批量购买（原站无参数时价格正常，带 item 参数时 NaN —— 用无参数真实数据）
export const batchBuy = {
  eyebrow: 'BATCH MATCH / 批量购买',
  title: '设置批量订单',
  name: '数据幻象',
  subtitle: '批量购买',
  lowestLabel: '当前最低价',
  lowest: '¥',
  qtyLabel: '购买数量',
  qtyHint: '从当前最低价开始依次购买',
  maxPriceLabel: '最高单价',
  maxPriceHint: '仅购买不高于该价格的在售藏品',
  maxPrice: 716,
  qty: 2,
  summary: [
    { k: '购买数量', v: '2 份' },
    { k: '最高单价', v: '¥716.00' },
    { k: '最多支付', v: '¥1432.00', hl: true }
  ],
  note: '系统将在最高单价范围内从当前最低价开始依次购买。实际成交差价及未购买部分金额，将按订单结果原路退回。',
  btn: '确认批量订单'
}

// 市集支付（原站金额为 ¥ / undefined，如实保留）
// 市集支付 —— 第七批用原站购买弹层真实数据补全（market-flow 首行 ¥688 立即购买 → 确认订单弹层）
// 真实字段：数据幻象/市场交易·身份、数量1、单价¥688、服务费¥13.76、应付¥701.76
export const marketPay = {
  eyebrow: 'PAYMENT / 订单支付',
  title: '完成支付',
  cardEyebrow: 'MARKET PURCHASE / 市场单笔购买',
  paySymbol: '¥',
  payTip: '订单信息已确认，请使用 汇付 完成本次支付。',
  name: '数据幻象',
  subtitle: '市场交易 · 身份',
  serial: '数据幻象',
  qty: '数量 1 份',
  amountLabel: '藏品金额',
  feeLabel: '服务费用',
  totalLabel: '实付总额',
  amount: '¥688.00',
  fee: '¥13.76',
  total: '¥701.76',
  notice: '支付完成后，系统将生成持有凭证；处理期间该藏品已为你保留。',
  btn: '确认支付 ¥701.76'
}

// 合成任务详情
export const synthRecordDetail = {
  eyebrow: 'TASK DETAIL / 任务详情',
  title: '任务详情',
  taskNo: 'TASK-0824-0618',
  status: '已完成',
  name: '白昼进化计划',
  desc: '三份指定材料已完成消耗，限定结果已生成并进入个人藏品库。',
  flows: [
    { kind: '消耗藏品', name: '绿光记忆', no: '#0142 · 已消耗', img: S + 'lime_chibi_player_1x1.webp' },
    { kind: '消耗碎片', name: '轨道残片', no: '#F-0881 · 已消耗', img: S + 'hologram_astronaut_card_1x1.webp' },
    { kind: '消耗资格', name: '失真许可', no: '#PASS-08 · 已核销', img: S + 'glitch_orbit_statue_1x1.webp' },
    { kind: '所得藏品', name: '白昼进化体', no: '#0006 · 已入库', img: S + 'glitch_torso_statue_1x1.webp', gain: true }
  ],
  timeline: [
    { t: '任务已提交', d: '2026.08.19 20:08' },
    { t: '材料锁定与演算', d: '2026.08.19 20:09' },
    { t: '结果生成并确权', d: '2026.08.19 20:11' }
  ],
  note: '任务完成后不可撤回，已消耗的藏品或票券仅在消耗档案与任务记录中保留。',
  btns: ['返回当前活动', '查看结果藏品']
}

// 交易详情（流转凭据）
export const txDetail = {
  eyebrow: 'RECEIPT / 流转凭据',
  title: '交易详情',
  status: '已完成结算',
  amount: '+ ¥328.00',
  desc: '售出 · 碎光标本 #0321',
  rows: [
    { k: '交易类型', v: '寄售成交' },
    { k: '完成时间', v: '2026.08.19 08:42' },
    { k: '支付账户', v: 'ABC' },
    { k: '交易编号', v: 'TX-0819-0321' },
    { k: '可信节点', v: 'LIGHT-01 · 8AC2' }
  ],
  note: '藏品已转入买家账户，售出款已到账。',
  btn: '查看关联凭证'
}

// 社群入口
export const community = {
  eyebrow: 'COMMUNITY / 社群入口',
  title: '加入社群',
  bandTitle: 'OFFICIAL CHANNELS / 官方社群',
  bandDesc: '收藏交流、首发通知、活动讨论与商务合作，轻触对应卡片查看二维码。',
  verified: '当前账户身份已核验',
  count: '4 个官方入口',
  groupTitle: '官方群组',
  groupHint: '轻触查看二维码',
  cards: [
    { icon: 'qq', label: 'QQ群 · 收藏交流', name: '光艺藏友交流群', desc: '藏品交流、平台答疑与日常讨论', tag: '官方群', tone: 'violet' },
    { icon: 'wechat', label: '微信群 · 公告同步', name: '新品首发通知群', desc: '首发时间、开售通知与公告同步', tag: '通知群', tone: 'mint' },
    { icon: 'spark', label: 'QQ群 · 活动交流', name: '合成与活动交流群', desc: '活动配方、材料收集与玩法交流', tag: '活动群', tone: 'violet' },
    { icon: 'link', label: '企业微信 · 商务联络', name: '品牌商务合作', desc: '品牌联名、IP 授权与发行合作对接', tag: '工作日', tone: 'sand' }
  ]
}

// 联系我们（两张二维码卡用同一张原站长图，object-fit 裁切不同区域）
export const contact = {
  eyebrow: 'CONTACT',
  title: '联系我们',
  brand: 'LIGHTOFART',
  brandCn: '光艺数宇平台',
  logo: S + 'login_CYcPAV36.png',
  qq: '3287605773',
  email: '3287605773@qq.com',
  qr: S + 'urorrVTa4XdYRkupaqZmYGyduGMm4AIU3pKvXwtJ.jpg',
  groupTitle: '官方群组',
  groupHint: '轻触查看二维码',
  tip: '扫码加入或长按保存图片'
}

// 智能客服
export const support = {
  eyebrow: 'AI SUPPORT / 智能服务',
  title: '智能客服',
  status: '智能客服在线 · 通常即时响应',
  secure: '会话已加密',
  bot: '光艺智能客服',
  welcome: '你好，我可以协助查询购买、订单、确权、转赠、关联账户和平台规则。你想了解什么？',
  questions: [
    '为什么订单一直显示确权中？',
    '如何管理关联账户？',
    '藏品转赠需要满足什么条件？',
    '首发购买后在哪里查看？'
  ],
  placeholder: '输入你的问题'
}

// 支付完成
export const paySuccess = {
  eyebrow: 'PAYMENT / 订单支付',
  title: '完成支付',
  status: '支付完成',
  desc: '订单已经完成，持有凭证将在生成后自动进入个人藏品库。',
  rows: [
    { k: '实付金额', v: '¥' },
    { k: '订单编号', v: '—' },
    { k: '完成时间', v: '11.25 22:45' },
    { k: '订单状态', v: '已完成' }
  ],
  btns: ['返回', '查看订单详情']
}

// 注册步骤3（确认邀请关系）
export const registerStep3 = {
  step: 'STEP 03 / 03',
  brand: '光艺',
  brandEn: 'LIGHTVERSE',
  title: '确认邀请关系',
  desc: '邀请码为选填项；从好友邀请链接进入时会自动填入。',
  label: '邀请码（选填）',
  placeholder: '例如 LIGHT-8F3A',
  verify: '校验',
  emptyTip: '未填写邀请码，可直接完成注册',
  skip: '选填',
  agree: '我已阅读并同意 《用户服务协议》 和 《隐私政策》',
  btn: '确认注册'
}
