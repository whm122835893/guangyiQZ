<?php
// +----------------------------------------------------------------------
// | 光艺复刻版 API 路由 —— 路径与原站 1:1（见 docs/02-API接口文档.md）
// +----------------------------------------------------------------------
use think\facade\Route;

// 认证模块
Route::post('login', 'Auth/login');
Route::post('reg', 'Auth/reg');
Route::post('phone-code', 'Auth/phoneCode');
Route::get('userInfo', 'Auth/userInfo');

// 首页模块
Route::get('banner', 'Index/banner');
Route::get('announcement/banner', 'Index/announcementBanner');
Route::get('announcement/category', 'Index/announcementCategory');
Route::get('announcement', 'Index/announcement');

// 市集模块
Route::get('market/categories', 'Market/categories');
Route::get('market/goods', 'Market/goods');
Route::get('market/resales', 'Market/resales');
Route::get('market/likeStatus', 'Market/likeStatus');

// 订单模块
Route::post('makeWant', 'Order/makeWant');
Route::get('order/check', 'Order/check');
Route::get('order/list', 'Order/orderList');
