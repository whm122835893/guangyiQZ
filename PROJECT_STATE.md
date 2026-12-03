# PROJECT STATE — 光艺复刻（guangyi-clone）

> 最后更新：2026-11-26 · 第一~七批共 50 页 + 全站对照刷新（详见 docs/11；无新增路由）

## 已完成（产物路径）
- 原站深度侦查：`docs/01-原站深度分析报告.md`（40+ 路由、65 API）
- API 文档：`docs/02-API接口文档.md`；数据库设计：`docs/03-数据库设计文档.md`
- 剩余页面清单：`docs/04-剩余页面清单.md`（58 页）
- 原站接口真实响应样本：`recon/samples/`；协议全文：`frontend/src/data/legal.json`（规则 9 本地化）
- 视觉基准 + 复刻对照截图：`docs/ref/`（29 张，每页含原站基准与复刻版）

### 已复刻页面（50 个）
**第一批（5）**：登录 `pages/login/index`、首页 `pages/index/index`、市场 `pages/market/index`、我的 `pages/mine/index`、资讯 `pages/news/index`
**第二批（8）**：
- 注册 `pages/register`（真机实测单页表单，非 3 步；端到端注册通过）
- 藏品详情 `pages/market/collectible-detail`（?gid=661，寄售实例列表，底部栏 fixed 修复）
- 发起求购 `pages/market/bid-create`（原站该路由实为 PURCHASE REQUEST；数量步进/单价/总价联动，makeWant 端到端通过）
- 订单详情 `pages/order-detail/order-detail`、订单支付 `pages/order-detail/market-payment`（深色渐变主卡 + 支付完成态）
- 钱包/账户授权 `pages/settings/wallet`、实名认证 `pages/settings/identity`、协议详情 `pages/settings/legal-detail`（?xieyis=1/2）
- 共享底部 tabbar：`components/BottomTabbar.vue`
**第三批（9，资产与活动）**：
- 藏品库 `pages/mine/collection-library`、持仓详情 `pages/mine/holding-detail`
- 订单 `pages/mine/orders`、盲盒开启 `pages/mine/blindbox-open`
- 合成 `pages/index/synthesis`、幸运抽奖 `pages/index/lottery/index`
- 邀请 `pages/index/invite`、签到 `pages/index/qiandao`、发售 `pages/drops/index`
- 数据层 `src/data/thirdBatch.js`（原站真实数据本地化）；图片 112 张 `public/static/third/`；侦查记录 `docs/05-第三批侦查与实现记录.md`
**第四批（15，辅助页）**：
- 收藏 `pages/market/favorites`、市场流通 `pages/market/market-flow`
- 通知中心 `pages/index/notifications/index`、公告详情 `pages/index/notifications/detail`
- 公告归档 `pages/news/announcements`、新闻索引 `pages/news/new-xin`、文章详情 `pages/news/article-detail`
- 设置首页 `pages/settings/index`、交易记录 `pages/settings/transaction-records`
- 实名设置 `pages/settings/identity-settings`、设备管理 `pages/settings/device-settings`、关于 `pages/settings/about-settings`
- 规则详情 `pages/mine/rule-detail`、帮助 `pages/mine/help`、反馈 `pages/mine/feedback`
- 数据层 `src/data/fourthBatch.js`；图片累计 122 张；侦查记录 `docs/06-第四批侦查与实现记录.md`
- 原站为空/异常路由（search/support-records/down/drop-detail）按规则7不臆造，未实现
**第五批（12，详情页/记录页/入口页）**：
- 藏品详情 `pages/market/details`、批量购买 `pages/market/batch-buy`、市集支付 `pages/market/market-payment`、支付完成 `pages/market/suu`
- 活动记录 `pages/index/synthesis-records`、任务详情 `pages/index/synthesis-record-detail`、抽奖记录 `pages/index/lottery/lottery-records`
- 加入社群 `pages/index/community`、联系我们 `pages/index/group`、智能客服 `pages/mine/support-chat`
- 交易详情 `pages/settings/transaction-detail`、注册步骤3 `pages/login/register-step3`（原站 `/pages/login/register` 实测为步骤3，因历史 redirect 占用改挂独立路径，见 `docs/07`）
- 数据层 `src/data/fifthBatch.js`；侦查记录 `docs/07-第五批侦查与实现记录.md`
- 原站为空路由（index-suu/web-view/webview/announcement-detail备用/holding-detail备用）按规则7跳过
**第六批（1，收尾补做）**：
- 首发详情 `pages/drops/drop-detail`（真实参数 `?uuid=6b06aa778b1f6&time=` 复核后补做；前批 NaN 是缺参数误判；主视觉真实长图 + 放大/规则/分享/收藏交互）
- 侦查记录 `docs/08-第六批侦查与实现记录.md`；从原站运行时 JS 提取全量 55 路由，确认无清单外遗漏；其余跳过项（search/support-records/down/web-view/index-suu 等）真实参数复核确认为空，维持跳过
- **全项目收尾**：原站 55 条路由全部覆盖（9 条原站实测空白/等价路由按规则7不重复实现），累计 50 页，图片 123 张
**第七批（数据补强，纠正误判）**：
- `market/details` 系列详情、`market/market-payment` 市集支付：第五批因错误参数显示 undefined/NaN，本批从原站 JS 反查真实入口（`collectible-detail` 流转项 → `details?uuid={resale_uuid}&iptitle=&abstract=`），用真实参数复核并补全：详情 铁拐李#04262/¥49.00/真实主视觉图/立即购买按钮；支付 ¥688+服务费¥13.76=¥701.76
- 数据文件 `src/data/fifthBatch.js` 的 seriesDetail/marketPay 已更新；交易闭环 details→market-payment→suu 实测全通；记录 `docs/09-第七批数据补强记录.md`
- 无新增路由，仍为 50 页

### 关键修复记录
- 真机窄屏（≤480px）`app-shell` 满宽无圆角（媒体查询），对齐原站 `uni-page-body`（用户指出）
- 市场页数据按原站**登录态**重建：7 张卡片、黄天化开头、真实流通/已退市状态与价格（用户要求"修正"）
- 详情页 fixed 底部栏：取消 pageIn 的 transform 包含块 + 窄屏 overflow，使 fixed 相对视口
- 主图尺寸对齐原站（用户反馈"藏品图和源站大小不一样"）：原站主图为**居中小图+大留白**，此前被 `width:100%/height:440` 撑满卡片。已改为：
  - 首发档案 `pages/drops/drop-detail`：竖版居中 `width:73%;aspect-ratio:235/358`（约 235×358 @390 视口）
  - 藏品详情 `pages/market/details`：正方形居中 `width:60%;aspect-ratio:1`（约 194×194 @390 视口）
  - 对照截图 `docs/ref/fix/`；仅改图片容器尺寸，未动数据/已验收内容
- 首发档案主图 3D 偏摆动画（用户反馈"源站藏品图会转"，2026-11-26）：原站主图为 **3D 水晶展台** `.drop-art-stage > .crystal-tilt > .crystal-yaw`，实测原站：stage 354×600 圆角32 + 网格底纹/光斑渐变 + perspective 1100；主图 240×535 居中；`crystal-yaw` 10s ease-in-out 无限 `rotateY(-12°→12°) rotateX(1.5°→-1°)`；底部椭圆阴影 `crystal-shadow-shift` 同步摆动；指针跟随 tilt（JS 设 `--pointer-rx/--pointer-ry`，transition .22s）。本地已 1:1 复刻全套（含 prefers-reduced-motion 降级），DOM 实测 img 235×528 居中、双帧对比确认动画持续运行。
- 首发档案三处样式对齐源站（用户反馈"图太长/圆角框多一个/价格栏源站是圆角悬浮"，2026-11-26，先侦查源站 DOM 后改）：
  - **图高**：源站是 `uni-image` 拉伸 240×520（`background-size:100% 100%`）+ `crystal-face` 366px `overflow:hidden` 裁顶部 → 视觉露出约 240×366（人物到腰部）。本地改为 `<img>` `object-fit:fill; height:520px`，face 固定 366px 裁切，画面与源站逐像素一致（并排比对确认）
  - **圆角框**：源站 stage 直接挂 page（唯一圆角框），下方销售信息是独立圆角24白卡。本地此前 `.dossier` 大卡把图+信息包一起多出一层框 → 改为 dossier 透明、仅销售信息 `.meta` 做圆角24白卡
  - **价格栏**：源站 `.purchase-dock` = fixed + 圆角20 + 距底16 + 左右18 + **液态毛玻璃**（`background:rgba(255,255,255,.9)` + `backdrop-filter:blur(20px) saturate(1.2)`）+ 细边框 + 柔和投影；无伪元素高光，按钮纯色#f7f7f7。本地按此 1:1 复刻（含 `-webkit-backdrop-filter` 兼容），DOM 实测 bottomGap=16、left=18、radius=20、backdrop=blur(20px) saturate(1.2)
  - **边框高度与内部填充**（用户反馈"边框有点长/是否随图片自适应"，2026-11-26）：源站 stage **固定 600px 高**（CSS 写死，非随图自适应），内部 absolute 定位：`.art-stage-top` 距顶20（状态标签）、`.crystal-scene` 距顶83（图366）、`.crystal-base-line` 距顶485（分隔线）、`.art-stage-copy` 距底28（名称）、`.art-stage-tech` 距底31（技术信息）。本地此前把这些元素放在 stage 外导致边框显空/长 → 已全部移入 stage 内按源站坐标 absolute 定位，并补回图卡右下角发光蓝点 `.crystal-node`。DOM 实测本地 stage=354×600、顶部标签距顶21、名称距底29，与源站一致
  - **卡片宽度对齐**（用户反馈"铁拐李图片和源站一样大小、现在有点长了"，2026-11-26）：源站真机对照图量取卡片 **236×370**（宽高比0.64），本地此前 `.crystal-tilt` 用 `width:67.8%`（244×0.678≈162px），把 1284×2778 原图横向压扁、显得细长。已改为固定 `width:236px`，DOM 实测 face=235×370、人物比例正常不压扁，与源站宽度一致。仅改宽度，未动动画/数据/已验收内容。对照截图 `docs/ref/fix/drop-detail-宽度修正.jpg`
- **全站对照刷新**（用户指令"下一个批次→全站再对照刷新"，2026-11-26 13:20，详见 `docs/11-全站对照刷新记录.md`）：真机 390×844 逐页截取源站/本地对照，修正 5 类差异——① 市场 10 条实时价/流通量（数据库）；② 藏品详情 12 条在售实例 + 编号 5 位补零（resales 表 + `padNo()`）；③ 订单页胶囊容器底色/圆角/高 + 下划线渐变方向（纠正 docs/10 误记的青→蓝→紫，实际蓝→青）；④ 发售页卡片图 96×96→112×120；⑤ 合成页删 2 个已下线旧通道。首页/资讯/我的/钱包/实名/设置/新闻区核对一致未动。对照中途 MySQL+后端停机致市场空白（非代码），已重启。SQL 脚本末尾追加数据固化段。截图 `docs/ref/audit/`
- **发售日历点击 bug 修复**（用户反馈"每张图点进去都是同一页"，2026-11-26 15:58，详见 `docs/11` 第六节）：源站 JS chunk 反推真实逻辑 `goDropDetail(a){navto('/pages/drops/drop-detail?uuid='+a.uuid+'&time='+a.sell_date)}`。本地此前所有卡片写死跳 `collectible-detail?isbox:0` 不带 uuid，且 drop-detail 写死单份数据 → 全跳同一页。修法：`GET /sell?per_page=100` 实抓全量 100 条建 `data/sell.js`（图片 100/100 本地命中），发售页卡片 27→100、日期 4→101 处逐卡显示、点击带各自 uuid/time 跳 drop-detail；drop-detail 改按 uuid 从 sellList 派生动态渲染。验证点第1/7/100张分别显示铁拐李/黄天化/机甲剑狮，构建通过。截图 `docs/ref/fix/发售页-*`
- **首发档案正方形图被拉长修复**（用户反馈"每个档案图都是长方形"，2026-11-26 16:29，详见 `docs/11` 第七节）：本地 img 用 `object-fit:fill`+固定520px 把图强拉成长方形，100 张里 46 张正方形图（黄天化等）变形。源站详情 chunk 证实图片用 `mode="widthFix"` 等比缩放、容器高 `min(dhe,364)+2` 随图自适应。已改为 img `object-fit:contain`+按 natural 尺寸等比算高，face/scene 高度随图自适应。验证黄天化正方形不变形、铁拐李竖版仍裁切半身。截图 `docs/ref/fix/首发档案-*正方形*.png`
- **首发档案外框随图自适应修复**（用户反馈"图都等比了那这个框呢"，2026-11-26 17:05，详见 `docs/11` 第八节）：**纠正上次误判**——源站 `.drop-art-stage` CSS 无 height、靠内容撑起，框高=图高+边距，随图自适应；上次记的"固定600px"其实是竖版图(dhe封顶364)特例。本地框写死600px 致正方形图下方大片空白。已加 `stageH=min(faceH,366)+233` 动态绑定、去固定高改 min-height:475px、分隔线由 `top:485` 改 `bottom:112` 随框底。实测脸谱·喜框475px正方形图无空白、铁拐李框599px不变。截图 `docs/ref/fix/首发档案-框随图自适应.png`
- **服务停机空白根治 + 死链路由修复**（用户反馈"市场公告空、我的藏品点进去空"，2026-11-26 20:11，详见 `docs/11` 第九节）：① 沙箱回收停后端致市场/公告空白(第3次)，已在 `public/mock/` 存 8 份实抓快照 + 改 `api/request.js` 失败时按 path 回退，**后端停机下页面也不空**；② "我的藏品"按钮死链 `/pages/mine/packages`（无此路由）改指 `collection-library`，并扫全站修 3 处死链(goOrder/活动记录/抽奖记录/搜索)，未注册路由跳转归零。构建通过

### 对照检查与数据刷新（2026-11-26，用户指令"找出与源站不一样的地方"）
- 原站进入四周年庆上新期，本地 11/24 快照过时。8 核心页面逐对截图比对，发现 6 处差异并全部修正：
  - 市场页 13 条新藏品（铁拐李¥78/吕洞宾¥600/脸谱·喜¥5/沉沦¥25，彩色插画 15 张新图）
  - 合成页 FORMULA 04 缤纷合成（齿轮兔通道·材料沉沦+脸谱 2→1·按钮"缤纷合成"）
  - 藏品详情 gid=667 铁拐李 15 条真实寄售（¥78–98）
  - 公告中心 10+2 条最新公告（时间自动显示"昨天"）
  - 首页新闻卡片顺序（左人民日报右AI）、订单 tab 渐变下划线
- 全部数据来自原站 API 实抓（market/goods、market/resales、announcement），图片 OSS 下载；记录 `docs/10-对照检查与数据刷新记录.md`

### 后端接口（ThinkPHP 8，`backend/app/controller/`）
- Auth：login / reg / phone-code / userInfo
- Index：banner / announcement / announcement/banner / announcement/category
- Market：categories / goods / resales / likeStatus
- Order：makeWant / order/check / order/list
- 数据库脚本 `backend/sql/guangyi.sql`：+ resales（20 条真实在售）、orders（订单表）

## 环境（沙箱回收后需重启）
- MySQL：`sudo service mysql start`；库 `guangyi`，账号 `guangyi/Guangyi@2026`
- 后端：`cd backend && nohup php think run --host 0.0.0.0 --port 8000 > /tmp/tp-dev.log 2>&1 &`（若 `php think` 被回收残留，用 `lsof -ti:8000` 找 PID 精确 kill，勿 pkill 误伤 shell）
- 前端：`nohup pnpm --dir frontend dev > /tmp/vite-dev.log 2>&1 &`（5173，/api 代理 8000）
- **容错**：后端停机时 `api/request.js` 自动回退 `public/mock/` 实抓快照，市场/公告等只读页不空白（实时价格以快照为准，重启后恢复实时）
- 测试账号：175****1293 / ********（凭据已脱敏，原文见私有记录）；线上预览：`https://a8dfac4cf0cd46b4b.app.workbuddy.host/?sharecode=AVT2XZ34BM`

## 档案页修复（2026-11-26）
- 我的藏品两个档案点进去同一个：`collection-library/open()` 曾把 uuid 写死 `6ae44e345a3a9` → 改为按 item.pid 传；`holding-detail` 原写死 `holdingInfo` → 改为 `findHolding(pid)` 按 pid 从 collection 派生（标题/图/编号/序号真实区分，通用文案沿用实抓样本）
- 详情页滑不动：根因是 `.app-shell` 用 `min-height`（被内容撑开≈scrollHeight）配 `overscroll-behavior:contain` 截断滚动链 → 全局 shell.css 改为固定 `height:calc(100vh-22px)` / 窄屏 `100vh`，壳内成为真滚动容器（对齐原站 uni-app），全站长页受益
- 真机 390×844 复核：山水之间(124)/机械迷城(155) 标题序号图片均不同，壳内可滚 ~389px，免责声明可见；线上已重新发布
- 发起寄售误跳求购页：原按钮跳 `/pages/market/bid-create`（实为求购页 makeWant）。查源站 74 个 chunk 无独立寄售页，holding-detail chunk 确认源站是页内弹 `market-trade-drawer` 抽屉、走 `packages/resales`。已改为页内抽屉（标题/摘要/价格输入/确认发布寄售/关闭 + toast「寄售已发布」），CSS 从源站全局 index.css 1:1 移植；真机与线上确认点击不跳页、只弹抽屉
- 寄售交易密码（源站两步确认）：源站 holding-detail 的 `confirmTrade` → `islou=true` 弹密码框（`PASSWORD / 交易密码`、`输入交易密码`、`type=password`、取消/确认寄售），`tapprimary` 带 `level2password` 提交 `packages/resales`。已补第二步 `interaction-modal.centered` 密码弹窗（CSS 1:1 移植），流程=填价格→确认发布寄售→输密码→确认寄售→提交。拦截请求体验证：`{package_sku_id:124,money_price:'18.00',level2password:'654321',metaAddress:''}` 与源站一致；线上确认弹窗正常
- 设置页「交易密码/登录密码」误跳实名认证：原都跳 `/pages/settings/identity`。查源站 settings-index chunk：点交易密码= `setpaws(0)`、登录密码= `setpaws(1)`，均页内弹 `forgot-password-modal`（手机号+短信验证码+新密码+再次输入+显示切换+确认重置），走 `phone-code` + `user/passwordbyphone`。已改为页内弹窗（CSS 1:1 移植），不再跳页；真机/线上确认 URL 不变、弹「修改 交易密码/登录密码」框

## 首页首发藏品补全（2026-11-27）
- 源站首页 `pages-index-index.CfJKJu-d.js`：`getdata()` 调 `http('search',{item_type:''})` 取 `data.list`，`v-for` 渲染 `.launch-card` 横向列表；每卡=图片(aspectFill)+状态胶囊(`istime(sell_date)`：sell_date>now → `即将发售`.live 绿点，否则 `发售中`)+标题+`限量 X 份`+`¥ money_price/100`，点击 `goDropDetail` → `/pages/drops/drop-detail?uuid=`。CSS 从源站 index.css 1:1 移植（198px 高、88%-22px 宽、圆角24、渐变遮罩、毛玻璃胶囊）
- 实抓确认源站 `api.lightofart.cn/search?item_type=` 当前返回 `list:[]`（首页首发区源站当前实际为空），这就是当初做成空容器的原因
- 按用户要求：不依赖源站、本地独立做一条发售数据（取自 `/sell` 实抓样本「铁拐李」uuid=6b06aa778b1f6，字段 thumb/sellNum/money_price/sell_date 对齐源站 search 结构），首页首发区单独显示这张卡；`index.vue` 加 `isTime()`/`goDropDetail()`
- 真机 390×844 验证：1 张卡、标题铁拐李、发售中胶囊、限量 11205 份、¥1.00、尺寸 314×198，点击跳 drop-detail 且 uuid 正确；线上链接同步验证通过
- 卡片居中：源站是多卡横滑列表首卡贴左（`scroll-snap-align:start`），单卡时显得偏左；给 `.launch-card` 加 `margin-inline:auto`（多卡溢出时自动退化为 0，不影响横滑），真机/线上验证单卡左右各 38px 居中
- 扩为 3 张卡（用户要看效果）：再加吕洞宾(uuid 6b0698664cf22)/脸谱·喜(uuid 6b067ebcaf4c0)，均为 `/sell` 实抓真实数据。3 卡总宽 966>容器 382，`margin-inline:auto` 自动退化、回归源站横滑（可滑 584px），首卡居中+右侧露第二卡边缘。真机/线上验证 3 卡标题/限量/价格正确，第三卡点击跳 drop-detail uuid 正确

## 下一步（≤3）
1. 全站 55 路由已做全，第七批补强 2 页误判数据（details/market-payment）→ 等用户最终验收
2. 沙箱回收需重启服务；已完成页面不可私自改动（规则 6）
3. 如需继续，按用户指示定点调整某页，不动其他已验收页

## 待决策
- 无（全站路由已覆盖、误判数据已补强，等用户最终验收或指定调整）
