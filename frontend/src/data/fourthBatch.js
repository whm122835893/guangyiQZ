// 第四批页面数据 —— 全部来自原站真机侦查（recon/fourth-batch/ + recon/samples/）
// 图片均为原站下载的真实图到 /static/third/（规则 3/7：不用 SVG、不臆造）

const S = '/static/third/'

// 市场流通 —— 顶部统计 + 8 条寄售价格（原站列表为极简价格行）
export const marketFlow = {
  title: '数据幻象市场',
  marketImg: S + 'glitch_torso_statue_1x1.webp',
  desc: '共 8 条寄售信息，价格以确认订单时显示的信息为准。',
  saleCount: 8, wantCount: 4,
  prices: [688, 702, 716, 728, 742, 756, 768, 784]
}

// 消息通知
export const notifications = {
  unread: 2,
  groups: [
    {
      label: '今天', count: 3,
      items: [
        { type: '公告同步', cat: 'notice', title: '部分藏品寄售限价区间调整', desc: '8月22日起调整三个系列的寄售价格区间，点击查看完整公告。', time: '10:30', icon: 'mint' },
        { type: '藏品发售', cat: 'drop', title: '「零界航标 · 01」今晚正式发售', desc: '藏品将于今天 20:00 开售，可查看藏品介绍、发售时间与参与条件。', time: '09:50', icon: S + 'space_girl_astronaut_BJlEpzmD.webp' },
        { type: '公告同步', cat: 'notice', title: '「数据幻象」系列寄售功能开放', desc: '符合持有条件的藏品可于8月23日起申请寄售，开放范围详见公告。', time: '09:45', icon: 'yellow' }
      ]
    },
    {
      label: '较早通知', count: 3,
      items: [
        { type: '藏品发售', cat: 'drop', title: '「星际漫游 · 2B」已正式发售', desc: '公开库存正在发售，点击查看剩余数量、购买限制与藏品介绍。', time: '昨天', icon: 'dark' },
        { type: '公告同步', cat: 'notice', title: '「零界航标」首发活动公告', desc: '正式发售时间、购买方式、限购规则及藏品交付说明已经公布。', time: '08.19', icon: 'lavender' },
        { type: '藏品发售', cat: 'drop', title: '「无相卷 · 众生」首发已售罄', desc: '本期 888 份藏品已完成名额锁定，可进入详情查看首发结果。', time: '08.18', icon: S + 'jade_mythology_scroll_BpndES1A.webp' }
      ]
    }
  ]
}

// 公告归档
export const announcements = {
  total: 289,
  tabs: ['全部', '活动公告', '寄售公告', '限价公告', '运营公告'],
  list: [
    { tag: '寄售公告', title: '数字藏品《黄飞虎》《四周年纪念勋章》寄售公告', time: '22:09', day: '今天' },
    { tag: '寄售公告', title: '数字藏品《铁拐了》《苏妲己》寄售公告', time: '22:03', day: '今天' },
    { tag: '寄售公告', title: '数字藏品《黄老回归》寄售公告', time: '18:52', day: '今天' },
    { tag: '活动公告', title: '数字藏品《铁拐李》合成活动上线!', time: '18:06', day: '今天' },
    { tag: '活动公告', title: '数字藏品《吕洞宾》寄售公告', time: '18:03', day: '今天' },
    { tag: '寄售公告', title: '数字藏品《沉沦在世界树之下》《脸谱·喜》寄售公告', time: '16:38', day: '今天' },
    { tag: '活动公告', title: '数字藏品《吕洞宾》合成活动上线!', time: '16:11', day: '今天' },
    { tag: '寄售公告', title: '数字藏品《斗战胜佛》寄售公告', time: '15:57', day: '今天' },
    { tag: '寄售公告', title: '数字藏品《挖耳罗汉》寄售公告', time: '15:48', day: '今天' },
    { tag: '寄售公告', title: '数字藏品《魔礼海》寄售公告', time: '15:22', day: '今天' },
    { tag: '活动公告', title: '数字藏品《齿轮兔》缤纷合成活动上线!', time: '14:20', day: '今天' },
    { tag: '活动公告', title: '数字藏品《挖耳罗汉》合成活动上线!', time: '13:21', day: '今天' },
    { tag: '寄售公告', title: '数字藏品《黄天化》寄售公告', time: '13:06', day: '今天' },
    { tag: '活动公告', title: '数字藏品《魔礼海》合成活动上线!', time: '13:04', day: '今天' },
    { tag: '活动公告', title: '数字藏品《黄天化》合成活动上线!', time: '22:09', day: '昨天' }
  ]
}

// 公告/通知详情（uuid=6b06ead47a54f）
export const noticeDetail = {
  tag: '寄售公告',
  title: '数字藏品《铁拐了》《苏妲己》寄售公告',
  author: '运营组', date: '2026-11-25 22:03:55',
  banner: S + '5xsmhmok7a3oYTcNYEUyDtOTU05d7pOmH2ojygdY.jpg',
  paras: ['尊敬的光艺数字用户：', '您好！', '数字藏品《铁拐了》《苏妲己》（限价100），将开放寄售，敬请留意！', '光艺市场运营组', '2026-11-25 22:03:55'],
  risk: ['平台数字藏品仅作收藏观赏，官方不指导价格，请理性购买，严禁炒作。', '光艺数字藏品交易仅为用户间提供数字藏品相互流转服务。']
}

// 新闻索引
export const newsIndex = {
  total: '新闻记录',
  list: [
    { cat: '新闻资讯', title: '《人民日报》同期两篇文章报道数字藏品释放了什么重磅信号？', views: '16220', img: S + 'news-people.jpg', uuid: '6ae577079ffa6' },
    { cat: '新闻资讯', title: 'AI+区块链正在书写一场"数字文化复兴"', views: '11352', img: S + 'XllejT8sQ4fwQpqa3GeSlq7HD3qgwCltRJ4WuYz8.png', uuid: '' }
  ]
}

// 文章详情（uuid=6ae577079ffa6）
export const articleDetail = {
  cat: '新闻资讯',
  title: '《人民日报》同期两篇文章报道数字藏品释放了什么重磅信号？',
  date: '2026-10-10 18:48:42', views: '16220',
  paras: [
    '2026年9月28日，《人民日报》第5版"评论员观察"栏目与14版"文化"板块，在同一天内以两篇重磅报道，为"数字藏品"这一新兴事物定下基调。这绝非巧合，而是主流权威媒体在"十四五"迈向"十五五"的关键节点，向市场释放出强烈信号。',
    '当"数字藏品"连续第二年写入多地政府工作报告，当辽宁省博物馆的镇馆之宝"玉猪龙"数字藏品登上《人民日报》，当藏族编织等古老非遗依托IP授权变身"广受欢迎的数字藏品"，一个清晰的事实浮出水面：数字藏品已从边缘概念，正式步入国家文化数字化战略的主航道。这背后，是中国经济在"新与旧、快与慢、大与小、增量与存量"良性互动中，寻求高质量发展的深层逻辑。'
  ],
  embed: { img: S + 'Olh6CWNanUuTpMcnG2XVzUUG1FLjPqDvzdR1M2CA.jpg', title: '辽宁省博物馆的"玉猪龙"馆标，有何特殊之处？', source: '人民日报', date: '2026年9月28日 14:01', views: '浏览量21.7万' },
  origTitle: '原标题：辽宁省博物馆藏玉猪龙'
}

// 交易记录
export const txRecords = {
  month: '2026年8月净流入', net: '+ ¥187.00', count: 6,
  tabLabels: ['全部', '购入', '售出', '转赠'],
  group: '08月', income: '¥445', expense: '¥258',
  list: [
    { day: '19', mon: 'AUG', type: '售出', name: '碎光标本 #0321', time: '08:42 · 售出款已到账', amount: '+ ¥328', kind: 'in' },
    { day: '16', mon: 'AUG', type: '购入', name: '小小星旅 #2231', time: '21:06 · 持有凭证已生成', amount: '- ¥407', kind: 'out' },
    { day: '15', mon: 'AUG', type: '售出', name: '流体花园 #0612', time: '16:28 · 已完成结算', amount: '+ ¥117', kind: 'in' },
    { day: '12', mon: 'AUG', type: '转赠', name: '星轨样本 #0081', time: '09:18 · 对方已接收', amount: '—', kind: 'none' }
  ]
}

// 帮助中心
export const help = {
  status: '在线', ai: '智能客服即时响应', human: '人工客服当前平均等待约 3 分钟',
  quick: ['智能客服', '人工客服', '平台规则', '问题反馈'],
  faq: [
    { q: '如何查看藏品确权状态？', a: '持有凭证与可信节点查询' },
    { q: '支付完成后为什么还没有藏品编号？', a: '订单完成与持有凭证同步说明' },
    { q: '转赠需要满足哪些条件？', a: '冷静期、实名与风险确认' }
  ]
}

// 问题反馈
export const feedback = { types: ['功能异常', '内容问题', '体验建议', '其他问题'], eta: '预计 1—3 日处理' }

// 规则详情
export const ruleDetail = {
  no: '01', tag: 'POLICY / HOLDING', title: '购买与持有规则',
  chips: ['实名认证', '首发购买', '持有管理'],
  intro: '本规则用于说明用户参与数字藏品购买、确权与持有时需要满足的基本条件。',
  sections: [
    { no: '1.1', t: '账户条件', d: '用户需完成实名认证，并确保账户状态正常。' },
    { no: '1.2', t: '限购要求', d: '具体限购数量以每期发行页面公布的信息为准。' },
    { no: '1.3', t: '持有凭证', d: '购买完成后，平台将生成对应的数字藏品持有凭证。' }
  ],
  tip: '规则内容如有调整，将以平台最新公告为准。'
}

// 实名设置
export const identitySettings = {
  did: 'DID 52....838', didStatus: '有效', subject: '王**', subStatus: '已脱敏',
  tip: '实名信息由认证服务完成核验，本页面仅展示脱敏结果。若证件或姓名发生变更，可提交更新申请。'
}

// 设备管理
export const devices = {
  count: 2,
  list: [
    { os: 'Windows · 当前设备', place: '香港 · 今天 09:41', status: '本机可信', trust: true },
    { os: 'iPhone · 移动设备', place: '深圳 · 08月17日 21:06', status: '登录位置与常用区域不同', trust: false }
  ],
  tip: '如果这不是你的设备，请立即移除，并保持敏感操作验证开启。'
}

// 关于
export const about = {
  version: 'V1.0',
  rows: [
    { k: '服务主体', v: '光艺数字藏品平台', s: '正常运营' },
    { k: '设计版本', v: '白色轻科幻视觉系统', s: '2026.08' },
    { k: '联系邮箱', v: 'service@light-art.example', s: '客服' }
  ],
  legal: [
    { t: '用户服务协议', d: '平台服务范围与用户使用约定' },
    { t: '隐私政策', d: '个人信息处理与保护说明' }
  ],
  tip: '协议、资质编号与联系方式如有更新，将以平台最新公示内容为准。'
}
