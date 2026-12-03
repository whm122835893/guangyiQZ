# 光艺（LIGHTOFART）API 接口文档（复刻版规格）

> 依据：原站 JS 包逆向（`this.http(...)` 全量调用提取，共 65 处）+ 原站 API 实测响应样本（`recon/samples/`，28 份）。
> 本项目后端 ThinkPHP 必须按本文档的**路径、方法、参数、响应结构 1:1** 实现。
> 规则 9：本项目后端为独立实现，不代理原站；文档中的示例响应均来自原站实测，仅作数据结构依据。

---

## 0. 全局约定

| 项 | 约定 |
|---|---|
| Base URL | `/`（本项目前后端同源部署，或 `/api` 前缀，实施时统一） |
| 认证 | 请求头 `Authorization: <token>`（无 Bearer 前缀） |
| 成功响应 | `{"code": 0, "data": ..., "message": ""}` |
| 失败响应 | `{"code": 非0, "message": "错误文案"}`（或含 `error` 字段的调试信息） |
| 编码 | JSON（`application/json`） |
| 分页 | 常见 `page` 参数；列表响应形如 `{list:[...], ...统计字段}` |

> 原站实测：未登录调用受保护接口返回 `{"code":0,"data":[],"message":""}`（空数据）或错误对象；具体错误码以实测样本为准。

---

## 1. 认证模块

| # | 接口 | 方法 | 参数 | 响应要点 | 实测样本 |
|---|---|---|---|---|---|
| 1 | `/login` | POST | `{phone, password, phone_code?}` | `data:{token}` | ✔ 登录成功返回 token |
| 2 | `/reg` | POST | `{phone, phone_code, password, password2, invite_code?}` | `data:{token}` | — |
| 3 | `/phone-code` | POST | `{phone, value:"login"\|"password"\|"reg"}` | 发送短信验证码 | — |
| 4 | `/user/passwordbyphone` | POST | `{phone, phone_code, password}` | 忘记密码重置 | — |
| 5 | `/userInfo` | GET | 无（需 token） | 用户资料（昵称/头像/手机号/等级等） | ✔ 256B |
| 6 | `/user/headimg` | POST | 头像上传/更新 | — | — |
| 7 | `/user/name` | POST | 昵称修改 | — | — |
| 8 | `/user/idcard` | GET/POST | `true_name, idCard` | 实名信息与 `is_ok` 状态 | ✔ x4 |
| 9 | `/user/level2password` | POST | 二级密码设置 | — | — |
| 10 | `/user/invite` | GET | 无 | 邀请信息（邀请码/奖励） | ✔ 434B |
| 11 | `/user/sign` | GET/POST | — | 签到相关 | ✔ 231B |

## 2. 首页与运营

| # | 接口 | 方法 | 参数 | 响应要点 | 样本 |
|---|---|---|---|---|---|
| 12 | `/banner` | GET | — | `data:[{image,text,shenhe,link:{type,path}}]` | ✔ 440B，2 条 |
| 13 | `/announcement` | GET | `page?` | 公告列表：`{id,uuid,title,category_id,thumb,banner,click,created_at,category:{id,title},skus,abstract}` | ✔ 10KB，多条 |
| 14 | `/announcement/category` | GET | — | 公告分类列表 | ✔ 189B |
| 15 | `/announcement/banner` | GET | — | 公告 banner 位 | ✔ 18KB |
| 16 | `/announcement/count?category_id=0` | GET | category_id | 分类未读/计数 | — |
| 17 | `/article` | GET | `uuid` | 文章详情（富文本） | — |
| 18 | `/setting/qrcode` | GET | — | `data:{setting:{share_image, oa_qrcode, qq_qr1, qq_qr2, wx_qr1, wx_qr2, email, banben:"1.0.5", hidden}}` | ✔ 613B |

## 3. 藏品（packages = 我的藏品）

| # | 接口 | 方法 | 参数 | 响应要点 | 样本 |
|---|---|---|---|---|---|
| 19 | `/packages/list` | GET | `{type:"all"\|"product"\|"box"\|"spc", is_spe:0\|1, search, page}` | `{list:[{count,title,thumb,product_id,is_hidden,type}], count_product, count_box, count_spc}` | ✔ 561B |
| 20 | `/packages/info/{product_id}` | GET | — | 藏品详情（含 meta_chain 等链上字段） | ✔（原站对无权限数据报错，本项目需容错） |
| 21 | `/packages/sku_list` | GET | `{id}` | 藏品 SKU（编号实例）列表 | ✔ 67B |
| 22 | `/packages/open/{id}` | POST | — | 开盲盒 | — |
| 23 | `/packages/resales` | GET | `{product_id, page}` | 该藏品下的寄售中的实例 | ✔ x4 |

## 4. 市集

| # | 接口 | 方法 | 参数 | 响应要点 | 样本 |
|---|---|---|---|---|---|
| 24 | `/market/categories` | GET | — | `data:[{id,uuid,title,thumb,sub:[{id,title}]}]`（周年庆/神话系列/总裁系列/后续活动区） | ✔ 576B |
| 25 | `/market/goods` | GET | `{category_id?, page, sort?, status?}` | `{list:[{id,uuid,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,on_sell,on_buy,min_price,is_like}]}` | ✔ 3.5KB |
| 26 | `/market/likeGoods` | GET | 分页 | 我关注的藏品 | ✔ 238B |
| 27 | `/market/unLikeGoods` | POST | `{id}` | 取消关注 | ✔ x4 |
| 28 | `/market/likeStatus` | GET | `{id}` | 单藏品关注状态 | ✔ x3 |
| 29 | `/market/want` | GET | 分页 | 求购市场 | — |
| 30 | `/makeWant` | POST | 求购下单 | — | — |
| 31 | `/market/resales` | GET | 分页 | 市场寄售列表 | ✔ 67B（空） |
| 32 | `/resales/info/{id}` | GET | — | 寄售单详情 | ✔ 159B |
| 33 | `/resale/quickBuy` | POST | `{resale_id}` | 立即购买 | — |
| 34 | `/resale/multiBuy` | POST | 批量购买 | — | — |
| 35 | `/resale/buy` | POST | 购买（求购方向） | — | — |
| 36 | `/resale/checkNumber` | POST | 购买前数量/风控校验 | ✔ x3 | — |
| 37 | `/resale/close/{id}` | POST | — | 下架寄售 | ✔ x4 |
| 38 | `/resale/my_list` | GET | — | 我的寄售 | ✔ 146B |
| 39 | `/sell` | POST | 寄售发布（价格受 examine_min/max_ratio /100 约束） | — | — |
| 40 | `/search` | GET | `{keyword}` | 全局搜索 | ✔ 42B（空） |

## 5. 订单与钱包

| # | 接口 | 方法 | 参数 | 响应要点 | 样本 |
|---|---|---|---|---|---|
| 41 | `/order/list` | GET | `{domain?, status?, page}` | 订单列表（订单域 tab：market 等） | ✔ 42B（空） |
| 42 | `/order/check?order_id=` | GET | order_id | **支付状态轮询**（前端 8 处调用） | — |
| 43 | `/order/change/{id}` | POST | 状态操作（取消/确认） | ✔ x2 | — |
| 44 | `/products/orders` | GET | — | 发行方商品订单 | ✔ 61B |
| 45 | `/products/{id}` | GET | — | 商品详情 | ✔ 61B |
| 46 | `/wallet/createWallet` | POST | — | 创建钱包 | — |
| 47 | `/wallet/walletStatus` | GET | — | `钱包开通状态` | ✔ 68B |
| 48 | `/bidding/orders` | GET | — | 竞拍/出价订单 | ✔ 42B |
| 49 | `/bidding/cancel` | POST | 取消出价 | — | — |

## 6. 活动模块

| # | 接口 | 方法 | 参数 | 响应要点 | 样本 |
|---|---|---|---|---|---|
| 50 | `/signInfo` | GET | — | `{sign_num, is_sign, git:[{title,thumb}], git_date, sign_beg, sign_end, sign_rule}` | ✔ 537B |
| 51 | `/to_sign` | POST | — | 执行签到 | — |
| 52 | `/turntable` | GET | — | `{times, git:[{id,git,img,product,num}]}` 奖池 | ✔ 1.6KB |
| 53 | `/turntable/play` | POST | — | 抽奖执行，返回中奖项 | — |
| 54 | `/turntable/log` | GET | 分页 | 抽奖记录 | ✔ 33B |
| 55 | `/combination/` | GET/POST | `{type:1\|2}` | 合成材料与方案 | ✔ x4 |
| 56 | `/combination/selectPackage` | POST | 选材料 | — | — |
| 57 | `/bfcombination/` | POST | 批量合成 | — | — |
| 58 | `/decompose/index`、`/decompose/` | GET/POST | 分解 | ✔ x3 | — |
| 59 | `/exchange/index`、`/exchange/` | GET/POST | 兑换 | ✔ x3 | — |
| 60 | `/actLog` | GET | — | 活动/行为日志 | ✔ 52B |

## 7. 消息与客服

| # | 接口 | 方法 | 参数 | 响应要点 | 样本 |
|---|---|---|---|---|---|
| 61 | 消息中心接口 | GET | — | notifications 模块（inbox tab、notice 点红点、notice-reader 富文本） | 由 `/announcement` 系列支撑 |
| 62 | 客服会话 | GET/POST | `chat-message`、`chat-send` | 客服聊天 | 接口名待实测补充 |

## 8. 数据库设计要点（详见 03 文档）

接口样本反推的核心表：users、tokens、sms_codes、categories(系列)、products(藏品系列/goods)、skus(藏品实例)、packages(用户持仓)、resales(寄售)、orders(订单)、wants(求购)、biddings(出价)、banners、announcements、announcement_categories、articles、sign_records、turntables、turntable_prizes、turntable_logs、combinations、synthesis_records、blindbox_logs、invites、wallets、idcards、feedbacks、settings、qrcodes。

---

## 9. 实施注意（从原站踩坑样本得出）

1. `packages/info/{id}` 在原站对部分数据返回 500 错误（`Undefined index: meta_chain`）——复刻版后端需对缺失字段容错返回，而不是照抄报错。
2. 列表为空时原站统一返回 `{"code":0,"data":[]}` 或 `{"code":0,"data":{"list":[]}}`，前端不做报错处理。
3. 图片 URL 带 OSS 处理参数（`?x-oss-process=image/resize,w_512`）——复刻版改为本地静态资源，路径保持一致语义（thumb 小图 / banner 大图）。
4. uuid 为 13 位十六进制字符串（时间戳风格），主键 id 之外的业务标识，复刻版沿用同格式。
