-- 光艺复刻版 MySQL 建表脚本（依据 docs/03-数据库设计文档.md）
-- 本文件随页面迭代增量补充；当前为登录链路 + 首页数据所需核心表

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `phone` CHAR(11) NOT NULL COMMENT '登录手机号',
  `password` VARCHAR(255) NOT NULL DEFAULT '' COMMENT 'bcrypt',
  `nickname` VARCHAR(50) NOT NULL DEFAULT '',
  `headimg` VARCHAR(255) NOT NULL DEFAULT '',
  `invite_code` VARCHAR(16) NOT NULL DEFAULT '' COMMENT '我的邀请码',
  `invite_user_id` INT UNSIGNED NOT NULL DEFAULT 0,
  `level2_password` VARCHAR(255) NOT NULL DEFAULT '' COMMENT '二级密码',
  `is_idcard` TINYINT NOT NULL DEFAULT 0 COMMENT '实名状态',
  `status` TINYINT NOT NULL DEFAULT 1,
  `token` CHAR(32) NOT NULL DEFAULT '' COMMENT '登录 token（对齐原站 32 位十六进制）',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_phone` (`phone`),
  KEY `uk_invite_code` (`invite_code`),
  KEY `idx_token` (`token`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户';

CREATE TABLE IF NOT EXISTS `sms_codes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `phone` CHAR(11) NOT NULL,
  `value` VARCHAR(20) NOT NULL COMMENT 'login|password|reg',
  `code` VARCHAR(6) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_phone_value` (`phone`, `value`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='短信验证码';

CREATE TABLE IF NOT EXISTS `banners` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `image` VARCHAR(255) NOT NULL,
  `text` VARCHAR(100) DEFAULT NULL,
  `shenhe` CHAR(1) NOT NULL DEFAULT '0' COMMENT '审核标记（原站样本 "0"）',
  `link_type` VARCHAR(20) NOT NULL DEFAULT 'path',
  `link_path` VARCHAR(255) NOT NULL DEFAULT '',
  `sort` INT NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='首页轮播';

CREATE TABLE IF NOT EXISTS `announcement_categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(50) NOT NULL,
  `sort` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='公告分类';

CREATE TABLE IF NOT EXISTS `announcements` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `uuid` CHAR(13) NOT NULL COMMENT '13 位十六进制，对外标识（对齐原站）',
  `category_id` INT UNSIGNED NOT NULL DEFAULT 0,
  `title` VARCHAR(200) NOT NULL,
  `thumb` VARCHAR(255) NOT NULL DEFAULT '',
  `banner` VARCHAR(255) NOT NULL DEFAULT '',
  `content` LONGTEXT NULL,
  `abstract` VARCHAR(255) NOT NULL DEFAULT '',
  `click` INT NOT NULL DEFAULT 0,
  `is_banner` TINYINT NOT NULL DEFAULT 0,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_uuid` (`uuid`),
  KEY `idx_cat_time` (`category_id`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='公告/文章';

-- ── 种子数据：与原站真实数据对齐（规则 3/7） ──

-- 测试账号（与用户提供账号一致）
INSERT INTO `users` (`phone`, `password`, `nickname`, `invite_code`, `is_idcard`, `status`)
SELECT '17587881293', '$2y$10$edKR.xsb4XxN9iYNOZSkouaczAQ8cx4J1eiTiw/25j94Eq2f54gGC', '测试账号', 'GYTEST01', 0, 1
FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM `users` WHERE `phone`='17587881293');

-- 公告分类（对齐原站样本：4=活动公告、11=寄售公告）
INSERT INTO `announcement_categories` (`id`, `title`, `sort`)
SELECT 4, '活动公告', 4 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM `announcement_categories` WHERE `id`=4);
INSERT INTO `announcement_categories` (`id`, `title`, `sort`)
SELECT 11, '寄售公告', 11 FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM `announcement_categories` WHERE `id`=11);

-- 公告种子（对齐原站 /announcement 实测样本前几条）
INSERT INTO `announcements` (`uuid`, `category_id`, `title`, `thumb`, `banner`, `click`, `created_at`, `updated_at`)
SELECT '6b059ac4f183f', 4, '数字藏品《黄天化》合成活动上线!', '', '', 910, '2026-11-24 22:09:47', '2026-11-24 22:09:47'
FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM `announcements` WHERE `uuid`='6b059ac4f183f');
INSERT INTO `announcements` (`uuid`, `category_id`, `title`, `thumb`, `banner`, `click`, `created_at`, `updated_at`)
SELECT '6b0592b6c9b70', 11, '数字藏品《静坐罗汉》寄售公告', '', '', 0, '2026-11-24 21:20:00', '2026-11-24 21:20:00'
FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM `announcements` WHERE `uuid`='6b0592b6c9b70');

-- ── 市集模块（Market）──
CREATE TABLE IF NOT EXISTS `market_categories` (
  `id` INT UNSIGNED NOT NULL,
  `uuid` CHAR(13) NOT NULL,
  `title` VARCHAR(50) NOT NULL,
  `sort` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='市场分类';

CREATE TABLE IF NOT EXISTS `market_goods` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `uuid` CHAR(13) NOT NULL,
  `category_id` INT UNSIGNED NOT NULL DEFAULT 0,
  `title` VARCHAR(100) NOT NULL,
  `thumb` VARCHAR(255) NOT NULL DEFAULT '',
  `sell_num` INT NOT NULL DEFAULT 0 COMMENT '限量份数',
  `release_num` INT NOT NULL DEFAULT 0 COMMENT '流通份数',
  `examine_min_ratio` INT NOT NULL DEFAULT 0,
  `examine_max_ratio` INT NOT NULL DEFAULT 0 COMMENT '已退市价=该值/100',
  `min_price` INT NOT NULL DEFAULT 0 COMMENT '流通中价=该值/100',
  `on_sell` INT NOT NULL DEFAULT 0 COMMENT '在售数量，0=已退市',
  `is_like` TINYINT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_uuid` (`uuid`),
  KEY `idx_cat` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='市场藏品';

INSERT INTO `market_categories` (`id`,`uuid`,`title`,`sort`) VALUES
(21,'6ae4038eb0078','周年庆',1),(23,'6ae4bbf9b914e','神话系列',2),
(24,'6ae4d0c84afc0','总裁系列',3),(28,'6aeeb18e87637','后续活动区',4)
ON DUPLICATE KEY UPDATE `title`=VALUES(`title`);

INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b056ce310160',21,'静坐罗汉','/static/market/6b056ce310160.webp',5000,4420,100,10000,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b054d48b00d5',21,'申公豹','/static/market/6b054d48b00d5.webp',12500,12450,100,8000,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b052315b4cc7',21,'二郎显圣真君','/static/market/6b052315b4cc7.webp',748,722,100,30000,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b050fcd2110d',21,'金灵圣母','/static/market/6b050fcd2110d.webp',1000,996,100,50000,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b0509c34cb94',23,'封狼居胥-霍去病','/static/market/6b0509c34cb94.webp',10000,8170,100,25800,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6aff026acf631',28,'爆爆鲨','/static/market/6aff026acf631.webp',845460,497840,500,2000,500,2948,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6aeeea8c2043a',28,'齿轮兔','/static/market/6aeeea8c2043a.webp',800000,290920,500,500,500,7686,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b053b66995a8',23,'魔礼红','/static/market/6b053b66995a8.webp',3000,2,100,15000,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b0527d2ebe06',23,'敖丙','/static/market/6b0527d2ebe06.webp',30000,3,100,5000,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like) VALUES ('6b04373579ca2',23,'魔礼青','/static/market/6b04373579ca2.webp',2000,3,100,25800,0,0,0) ON DUPLICATE KEY UPDATE title=VALUES(title);

CREATE TABLE IF NOT EXISTS `favorites` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `goods_uuid` CHAR(13) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_ug` (`user_id`,`goods_uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='我的收藏';

-- ── 2026-11-25 修正：市场页按原站登录态真机数据 1:1 对齐（7 张卡片，含真实状态/价格/限量/流通） ──
DELETE FROM market_goods;
INSERT INTO market_goods (uuid,category_id,title,thumb,sell_num,release_num,examine_min_ratio,examine_max_ratio,min_price,on_sell,is_like,sort) VALUES
('6b0599ffd64f2',21,'黄天化','/static/market/6b0599ffd64f2.webp',99252,98860,100,2500,2500,31,0,1),
('6b056ce310160',21,'静坐罗汉','/static/market/6b056ce310160.webp',5000,4420,100,10000,0,0,0,2),
('6b054d48b00d5',21,'申公豹','/static/market/6b054d48b00d5.webp',12500,12450,100,8000,0,0,0,3),
('6b050fcd2110d',21,'金灵圣母','/static/market/6b050fcd2110d.webp',1000,996,100,50000,0,0,0,4),
('6b0509c34cb94',21,'封狼居胥-霍去病','/static/market/6b0509c34cb94.webp',10000,8170,100,25800,0,0,0,5),
('6aff026acf631',21,'爆爆鲨','/static/market/6aff026acf631.webp',845460,426240,500,2000,500,2937,0,6),
('6aeeea8c2043a',21,'齿轮兔','/static/market/6aeeea8c2043a.webp',800000,290920,500,500,500,7245,0,7);

-- ── 藏品详情在售实例（原站 market/resales?product_id=661 实测）──
CREATE TABLE IF NOT EXISTS `resales` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `resale_id` BIGINT NOT NULL COMMENT '原站寄售id',
  `product_id` INT UNSIGNED NOT NULL COMMENT '商品gid，如661黄天化',
  `uuid` CHAR(13) NOT NULL,
  `nft_id` INT NOT NULL COMMENT '藏品编号',
  `money_price` DECIMAL(10,2) NOT NULL,
  `status_value` VARCHAR(20) NOT NULL DEFAULT '寄售中',
  `sort` INT NOT NULL DEFAULT 99,
  PRIMARY KEY (`id`),
  KEY `idx_pid` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='藏品在售实例';

INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (148229,661,'6b06a14ea67ef',53294,15.00,'寄售中',1);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147869,661,'6b069d5803891',95572,20.00,'寄售中',2);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147672,661,'6b069903e17e7',79970,25.00,'寄售中',3);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147680,661,'6b069903e5241',81593,25.00,'寄售中',4);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147679,661,'6b069903e4ab7',81204,25.00,'寄售中',5);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (148722,661,'6b06add339a8c',34811,25.00,'锁单中',6);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147677,661,'6b069903e3be2',81079,25.00,'寄售中',7);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147676,661,'6b069903e33c3',80842,25.00,'寄售中',8);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147675,661,'6b069903e2c7c',80363,25.00,'寄售中',9);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147674,661,'6b069903e2523',80192,25.00,'寄售中',10);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147673,661,'6b069903e1e9f',80140,25.00,'寄售中',11);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147662,661,'6b069903dd3ef',78089,25.00,'寄售中',12);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147671,661,'6b069903e1107',79937,25.00,'寄售中',13);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147670,661,'6b069903e0a54',79837,25.00,'寄售中',14);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147669,661,'6b069903e0389',79806,25.00,'寄售中',15);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147668,661,'6b069903dfce1',79268,25.00,'寄售中',16);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147667,661,'6b069903df63e',79102,25.00,'寄售中',17);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147666,661,'6b069903def34',78928,25.00,'寄售中',18);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147665,661,'6b069903de88f',78782,25.00,'寄售中',19);
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES (147664,661,'6b069903de195',78549,25.00,'寄售中',20);
-- 黄天化 gid 对齐原站（详情页 ?gid=661）
UPDATE market_goods SET gid=661 WHERE uuid='6b0599ffd64f2';

-- ── 订单表（求购/购买共用）──
CREATE TABLE IF NOT EXISTS `orders` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_no` VARCHAR(32) NOT NULL,
  `user_id` INT UNSIGNED NOT NULL DEFAULT 0,
  `product_id` INT UNSIGNED NOT NULL DEFAULT 0,
  `type` VARCHAR(20) NOT NULL DEFAULT 'want' COMMENT 'want求购/buy购买',
  `price` DECIMAL(10,2) NOT NULL DEFAULT 0,
  `num` INT NOT NULL DEFAULT 1,
  `total` DECIMAL(10,2) NOT NULL DEFAULT 0,
  `status` TINYINT NOT NULL DEFAULT 0 COMMENT '0待支付 1已支付 2已完成',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`order_no`),
  KEY `idx_uid` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单';

-- ═══════════════════════════════════════════════════════════════════════
-- ── 2026-11-26 全站对照刷新：源站实时数据快照（API 实抓，规则 2/7）──
-- 市场实时价/流通量（源站 market/goods?categorie_id=21）
UPDATE market_goods SET min_price=7000,on_sell=14 WHERE title='铁拐李';
UPDATE market_goods SET min_price=500,on_sell=187 WHERE title='脸谱·喜';
UPDATE market_goods SET min_price=2500,on_sell=35 WHERE title='沉沦在世界树之下';
UPDATE market_goods SET min_price=700,on_sell=61 WHERE title='挖耳罗汉';
UPDATE market_goods SET min_price=4000,on_sell=16 WHERE title='魔礼海';
UPDATE market_goods SET min_price=1300,on_sell=54 WHERE title='黄天化';
UPDATE market_goods SET min_price=2000,on_sell=54 WHERE title='黄佬回归';
UPDATE market_goods SET min_price=7000,on_sell=9 WHERE title='静坐罗汉';
UPDATE market_goods SET min_price=2000,on_sell=20 WHERE title='苏妲己';
-- 藏品详情在售实例（源站 market/resales?product_id=667，编号 5 位补零由前端 padNo 渲染）
DELETE FROM resales WHERE product_id=667;
INSERT INTO resales (resale_id,product_id,uuid,nft_id,money_price,status_value,sort) VALUES
(154091,667,'6b075c9b3765b',10010,70.00,'寄售中',0),
(152134,667,'6b070bda3a6d4',4272,78.00,'寄售中',1),
(151218,667,'6b06f297c99b6',5003,80.00,'寄售中',2),
(151230,667,'6b06f2a45c807',720,80.00,'寄售中',3),
(151246,667,'6b06f2ee286bd',4219,89.00,'寄售中',4),
(150615,667,'6b06ec398bfa1',10009,95.00,'寄售中',5),
(150614,667,'6b06ec2b80761',9991,98.00,'寄售中',6),
(150604,667,'6b06ec0d17f2e',9989,99.00,'寄售中',7),
(150580,667,'6b06eb95b7231',9652,100.00,'寄售中',8),
(150582,667,'6b06eba0e9284',9665,100.00,'寄售中',9),
(150583,667,'6b06ebab1afff',9695,100.00,'寄售中',10),
(150584,667,'6b06ebb734483',7490,100.00,'寄售中',11);
