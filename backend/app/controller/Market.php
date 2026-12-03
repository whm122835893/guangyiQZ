<?php
declare(strict_types=1);

namespace app\controller;

use app\BaseController;
use think\facade\Db;

/**
 * 市集控制器 —— 响应结构对齐原站实测样本
 * recon/samples/market_categories.json / market_goods_page_1.json
 */
class Market extends BaseController
{
    private function ok($data = [])
    {
        return json(['code' => 0, 'data' => $data, 'message' => '']);
    }

    /** GET /market/categories —— 分类列表（含 sub） */
    public function categories()
    {
        $rows = Db::name('market_categories')->order('sort asc, id asc')->select()->toArray();
        $data = array_map(function ($r) {
            return [
                'id' => (int)$r['id'],
                'uuid' => $r['uuid'],
                'title' => $r['title'],
                'thumb' => '',
                'sub' => [
                    ['id' => (int)$r['id'], 'uuid' => $r['uuid'], 'title' => '全部', 'thumb' => ''],
                ],
            ];
        }, $rows);
        return $this->ok($data);
    }

    /** GET /market/goods —— 藏品列表 */
    public function goods()
    {
        $catId = (int)$this->request->get('categorie_id', 0);
        $isBox = (int)$this->request->get('is_box', 0);
        $key = trim((string)$this->request->get('key', ''));
        $perPage = max(1, min(50, (int)$this->request->get('per_page', 20)));

        $q = Db::name('market_goods');
        if ($catId > 0) $q->where('category_id', $catId);
        if ($key !== '') $q->where('title', 'like', '%' . $key . '%');
        $rows = $q->order('sort asc, id asc')->limit($perPage)->select()->toArray();

        $token = $this->request->header('Authorization', '');
        $liked = [];
        if ($token) {
            $uid = Db::name('users')->where('token', $token)->value('id');
            if ($uid) {
                $liked = Db::name('favorites')->where('user_id', $uid)->column('goods_uuid');
            }
        }

        $list = array_map(function ($r) use ($liked) {
            return [
                'id' => (int)$r['id'],
                'gid' => (int)($r['gid'] ?? 0),
                'uuid' => $r['uuid'],
                'title' => $r['title'],
                'thumb' => $r['thumb'],
                'sell_num' => (int)$r['sell_num'],
                'release_num' => (int)$r['release_num'],
                'examine_min_ratio' => (int)$r['examine_min_ratio'],
                'examine_max_ratio' => (int)$r['examine_max_ratio'],
                'on_sell' => (int)$r['on_sell'],
                'on_buy' => 0,
                'min_price' => (int)$r['min_price'],
                'is_like' => in_array($r['uuid'], $liked),
            ];
        }, $rows);
        return $this->ok(['list' => $list]);
    }

    /** GET /market/resales?product_id=661 —— 藏品详情在售实例列表（对齐原站样本） */
    public function resales()
    {
        $pid = (int)$this->request->get('product_id', 0);
        $perPage = max(1, min(50, (int)$this->request->get('per_page', 20)));
        $page = max(1, (int)$this->request->get('page', 1));

        $goods = Db::name('market_goods')->where('gid', $pid)->find();
        // 详情头信息（原站 info 结构）
        $info = [
            'count_resale' => Db::name('resales')->where('product_id', $pid)->count(),
            'title' => $goods ? $goods['title'] : '',
            'thumb' => $goods ? $goods['thumb'] : '',
            'video' => '',
            'sell_num' => $goods ? (int)$goods['sell_num'] : 0,
            'release_num' => $goods ? (int)$goods['release_num'] : 0,
            'is_want' => 0,
            'is_bidding' => 0,
            'examine_min_ratio' => $goods ? (int)$goods['examine_min_ratio'] : 0,
            'examine_max_ratio' => $goods ? (int)$goods['examine_max_ratio'] : 0,
            'ip' => ['id' => 21, 'uuid' => '6ae4038eb0078', 'thumb' => '', 'title' => '周年庆', 'url' => ''],
            'abstract' => $goods ? $goods['title'] : '',
            'images' => $goods ? [$goods['thumb']] : [],
        ];

        $rows = Db::name('resales')->where('product_id', $pid)->order('sort asc')
            ->page($page, $perPage)->select()->toArray();
        $list = array_map(function ($r) use ($goods) {
            return [
                'status' => 1,
                'id' => (int)$r['resale_id'],
                'uuid' => $r['uuid'],
                'money_price' => number_format((float)$r['money_price'], 2, '.', ''),
                'nftId' => (int)$r['nft_id'],
                'status_value' => $r['status_value'],
                'title' => $goods ? $goods['title'] : '',
                'thumb' => $goods ? $goods['thumb'] : '',
            ];
        }, $rows);
        return $this->ok([
            'list' => $list,
            'info' => $info,
            'multiBuy' => false,
            'multiMany' => 0,
        ]);
    }

    /** GET /market/likeStatus?product_id=661 */
    public function likeStatus()
    {
        $pid = (int)$this->request->get('product_id', 0);
        $token = $this->request->header('Authorization', '');
        $liked = false;
        if ($token) {
            $uid = Db::name('users')->where('token', $token)->value('id');
            if ($uid) {
                $goods = Db::name('market_goods')->where('gid', $pid)->value('uuid');
                if ($goods) $liked = Db::name('favorites')->where('user_id', $uid)->where('goods_uuid', $goods)->count() > 0;
            }
        }
        return $this->ok(['is_like' => $liked]);
    }
}
