<?php
declare(strict_types=1);

namespace app\controller;

use app\BaseController;
use think\facade\Db;

/**
 * 首页控制器（banner / announcement）
 * 响应字段与原站实测样本对齐（recon/samples/banner.json、announcement.json）
 */
class Index extends BaseController
{
    private function ok($data = [])
    {
        return json(['code' => 0, 'data' => $data, 'message' => '']);
    }

    /** GET /banner —— 样本：[{image,text,shenhe,link:{type,path}}] */
    public function banner()
    {
        $rows = Db::name('banners')->order('sort asc, id asc')->select()->toArray();
        $data = array_map(function ($r) {
            return [
                'image' => $r['image'],
                'text' => $r['text'] ?: null,
                'shenhe' => (string)$r['shenhe'],
                'link' => ['type' => $r['link_type'] ?: 'path', 'path' => $r['link_path'] ?: ''],
            ];
        }, $rows);
        return $this->ok($data);
    }

    /** GET /announcement/category —— 公告分类 tab（原站样本：id 0/4/11/13/12） */
    public function announcementCategory()
    {
        $data = [
            ['id' => 0, 'title' => '全部'],
            ['id' => 4, 'title' => '活动公告'],
            ['id' => 11, 'title' => '寄售公告'],
            ['id' => 13, 'title' => '限价公告'],
            ['id' => 12, 'title' => '运营公告'],
        ];
        return $this->ok($data);
    }

    /** GET /announcement/banner —— 公告滚动条（原站返回 uuid/title 列表） */
    public function announcementBanner()
    {
        $rows = Db::name('announcements')->order('created_at desc')->limit(94)->field('uuid,title')->select()->toArray();
        return $this->ok($rows);
    }

    /** GET /announcement —— 公告列表（uuid/category/click 等字段对齐样本） */
    public function announcement()
    {
        $page = max(1, (int)$this->request->get('page', 1));
        $categoryId = (int)$this->request->get('category_id', 0);
        $perPage = max(1, min(200, (int)$this->request->get('per_page', 20)));
        $query = Db::name('announcements')->order('created_at desc');
        if ($categoryId > 0) $query->where('category_id', $categoryId);
        $rows = $query->page($page, $perPage)->select()->toArray();
        $catIds = array_unique(array_column($rows, 'category_id'));
        $cats = [];
        if ($catIds) {
            foreach (Db::name('announcement_categories')->where('id', 'in', $catIds)->select()->toArray() as $c) {
                $cats[$c['id']] = $c;
            }
        }
        $data = array_map(function ($r) use ($cats) {
            $cat = $cats[$r['category_id']] ?? null;
            return [
                'id' => $r['id'],
                'uuid' => $r['uuid'],
                'title' => $r['title'],
                'category_id' => $r['category_id'],
                'thumb' => $r['thumb'],
                'banner' => $r['banner'],
                'click' => (int)$r['click'],
                'created_at' => $r['created_at'],
                'updated_at' => $r['updated_at'],
                'skus' => [],
                'abstract' => $r['abstract'] ?: '',
                'category' => $cat ? ['id' => $cat['id'], 'title' => $cat['title']] : null,
            ];
        }, $rows);
        return $this->ok($data);
    }
}
