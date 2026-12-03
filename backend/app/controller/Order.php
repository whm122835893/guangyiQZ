<?php
declare(strict_types=1);

namespace app\controller;

use app\BaseController;
use think\facade\Db;

/**
 * 订单控制器 —— 响应结构与原站 1:1：{code:0, data:..., message:""}
 */
class Order extends BaseController
{
    private function ok($data = []): \think\Response
    {
        return json(['code' => 0, 'data' => $data, 'message' => '']);
    }
    private function fail(string $msg, int $code = 1): \think\Response
    {
        return json(['code' => $code, 'data' => [], 'message' => $msg]);
    }

    /** POST /makeWant —— 发起求购订单 */
    public function makeWant()
    {
        $p = (array)$this->request->post();
        $price = (float)($p['money_price'] ?? 0);
        $num = (int)($p['num'] ?? 0);
        $pid = (int)($p['product_id'] ?? 0);
        if ($price < 1 || $num < 1) {
            return $this->fail('参数错误');
        }
        $token = $this->request->header('Authorization', '');
        $uid = $token ? Db::name('users')->where('token', $token)->value('id') : 0;
        $orderNo = date('YmdHis') . str_pad((string)random_int(0, 9999), 4, '0', STR_PAD_LEFT);
        $id = Db::name('orders')->insertGetId([
            'order_no' => $orderNo,
            'user_id' => (int)($uid ?? 0),
            'product_id' => $pid,
            'type' => 'want',
            'price' => $price,
            'num' => $num,
            'total' => $price * $num,
            'status' => 0,
            'created_at' => date('Y-m-d H:i:s'),
        ]);
        return $this->ok(['order_id' => $id, 'order_no' => $orderNo, 'number' => $num]);
    }

    /** GET /order/check?order_id=xxx —— 订单支付状态检查 */
    public function check()
    {
        $id = (int)$this->request->get('order_id', 0);
        $order = Db::name('orders')->where('id', $id)->find();
        if (!$order) {
            return $this->ok(['pay' => false]);
        }
        return $this->ok(['pay' => (int)$order['status'] > 0, 'order' => $order]);
    }

    /** GET /order/list —— 订单列表 */
    public function orderList()
    {
        $token = $this->request->header('Authorization', '');
        $uid = $token ? Db::name('users')->where('token', $token)->value('id') : 0;
        $rows = $uid ? Db::name('orders')->where('user_id', $uid)->order('id desc')->select()->toArray() : [];
        $list = array_map(function ($r) {
            return [
                'id' => (int)$r['id'],
                'order_no' => $r['order_no'],
                'product_id' => (int)$r['product_id'],
                'type' => $r['type'],
                'price' => (float)$r['price'],
                'num' => (int)$r['num'],
                'total' => (float)$r['total'],
                'status' => (int)$r['status'],
                'created_at' => $r['created_at'],
            ];
        }, $rows);
        return $this->ok(['list' => $list]);
    }
}
