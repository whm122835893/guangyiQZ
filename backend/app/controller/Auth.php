<?php
declare(strict_types=1);

namespace app\controller;

use app\BaseController;
use think\facade\Db;
use think\Response;

/**
 * 认证控制器 —— 响应结构与原站 1:1：{code:0, data:..., message:""}
 * token 为 32 位十六进制（对齐原站实测格式）
 */
class Auth extends BaseController
{
    /** 生成 32 位 token 并落库（users 表 token 字段，对齐原站单 token 模式） */
    private function issueToken(int $userId): string
    {
        $token = bin2hex(random_bytes(16));
        Db::name('users')->where('id', $userId)->update(['token' => $token, 'update_time' => date('Y-m-d H:i:s')]);
        return $token;
    }

    private function ok($data = []): Response
    {
        return json(['code' => 0, 'data' => $data, 'message' => '']);
    }

    private function fail(string $msg, int $code = 1): Response
    {
        return json(['code' => $code, 'data' => [], 'message' => $msg]);
    }

    /** POST /login —— {phone, password, phone_code?} */
    public function login()
    {
        $p = (array)$this->request->post();
        $phone = trim((string)($p['phone'] ?? ''));
        $password = (string)($p['password'] ?? '');
        $phoneCode = trim((string)($p['phone_code'] ?? ''));
        $type = (string)($p['type'] ?? 'password');

        if (!preg_match('/^1\d{10}$/', $phone)) {
            return $this->fail('请输入正确的手机号');
        }
        $user = Db::name('users')->where('phone', $phone)->find();
        if (!$user) {
            return $this->fail('账户不存在');
        }
        if ($type === 'code') {
            // 验证码登录：校验 6 位验证码（sms_codes 表，5 分钟有效）
            $sms = Db::name('sms_codes')->where('phone', $phone)->where('value', 'login')->order('id desc')->find();
            if (!$sms || $sms['code'] !== $phoneCode || strtotime($sms['created_at']) + 300 < time()) {
                return $this->fail('验证码错误或已过期');
            }
        } else {
            if ($password === '' || !password_verify($password, $user['password'])) {
                return $this->fail('手机号或密码错误');
            }
        }
        return $this->ok(['token' => $this->issueToken((int)$user['id'])]);
    }

    /** POST /phone-code —— {phone, value:"login"|"password"|"reg"} */
    public function phoneCode()
    {
        $p = (array)$this->request->post();
        $phone = trim((string)($p['phone'] ?? ''));
        $value = (string)($p['value'] ?? 'login');
        if (!preg_match('/^1\d{10}$/', $phone)) {
            return $this->fail('请输入正确的手机号');
        }
        // 开发环境：不接短信网关，验证码直接落库（日志可见），返回结构与原站一致
        $code = str_pad((string)random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        Db::name('sms_codes')->insert([
            'phone' => $phone,
            'value' => $value,
            'code' => $code,
            'created_at' => date('Y-m-d H:i:s'),
        ]);
        return $this->ok(['code' => $code]);
    }

    /** GET /userInfo —— 请求头 Authorization: token */
    public function userInfo()
    {
        $token = trim((string)$this->request->header('authorization', ''));
        if ($token === '') {
            return $this->ok([]);
        }
        $user = Db::name('users')->where('token', $token)->find();
        if (!$user) {
            return $this->ok([]);
        }
        // 字段与原站实测样本对齐：{name,headimg,uuid,multiMany,metaAddress,is_cert,my_money,sign}
        return $this->ok([
            'name' => $user['nickname'],
            'headimg' => $user['headimg'],
            'uuid' => $user['uuid'] ?: '6ae156313c00c',
            'multiMany' => 0,
            'metaAddress' => '0x558BC01c304710B8304BF795348E25DE8bCd7367',
            'is_cert' => (bool)($user['is_cert'] ?? 1),
            'my_money' => (float)($user['my_money'] ?? 59.8),
            'sign' => $user['sign'] ?: '在现实与失重之间，收藏每一次发光。',
        ]);
    }

    /** POST /reg —— 注册（结构与原站字段一致） */
    public function reg()
    {
        $p = (array)$this->request->post();
        $phone = trim((string)($p['phone'] ?? ''));
        $code = trim((string)($p['phone_code'] ?? ''));
        $password = (string)($p['password'] ?? '');
        $password2 = (string)($p['password2'] ?? '');
        $invite = trim((string)($p['invite_code'] ?? ''));

        if (!preg_match('/^1\d{10}$/', $phone)) {
            return $this->fail('请输入正确的手机号');
        }
        $sms = Db::name('sms_codes')->where('phone', $phone)->where('value', 'reg')->order('id desc')->find();
        if (!$sms || $sms['code'] !== $code || strtotime($sms['created_at']) + 300 < time()) {
            return $this->fail('验证码错误或已过期');
        }
        if (strlen($password) < 6) {
            return $this->fail('密码至少 6 位');
        }
        if ($password !== $password2) {
            return $this->fail('两次密码不一致');
        }
        if (Db::name('users')->where('phone', $phone)->count() > 0) {
            return $this->fail('该手机号已注册');
        }
        $inviteUserId = 0;
        if ($invite !== '') {
            $inv = Db::name('users')->where('invite_code', $invite)->value('id');
            $inviteUserId = (int)($inv ?? 0);
        }
        $userId = (int)Db::name('users')->insertGetId([
            'phone' => $phone,
            'password' => password_hash($password, PASSWORD_BCRYPT),
            'nickname' => '用户' . substr($phone, -4),
            'headimg' => '',
            'invite_code' => substr(bin2hex(random_bytes(4)), 0, 8),
            'invite_user_id' => $inviteUserId,
            'is_idcard' => 0,
            'status' => 1,
            'token' => '',
            'create_time' => date('Y-m-d H:i:s'),
        ]);
        return $this->ok(['token' => $this->issueToken($userId)]);
    }
}
