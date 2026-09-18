# Qelora 站内支付交接

网站：https://qeloratrading.com/checkout

## 已确认的业务配置

- 采用站内自有 Accept.js 表单，取代早期 Accept Hosted 跳转方案。
- 用户确认商户 Live / Transaction Processing / e-commerce / 自有表单 PCI 要求已准备。
- 税费 0；USD；标准运费 $7.95，商品小计满 $50 免运费；仅美国收货地址，允许独立境外账单地址。
- 111 件商品沿用现有价格、规格和可售状态。服务端按规格 ID 重新计价，不信任浏览器价格。
- 用户明确要求继续使用现有密钥，不轮换。密钥仅在服务器 /etc/qelora/payments.env，root:qelora，0640。页面只接收令牌化所需的公开 Client Key 和 API Login ID；Transaction Key 与 Signature Key 不返回浏览器。

## 付款与状态

1. 浏览器在自有表单中收集卡字段，Accept.js 直接发送给网关；本站 API 只接受 opaqueData，不接收卡号/CVV。
2. 服务器生成唯一 20 字符 invoice reference、15 分钟订单会话，先持久化再扣款。
3. 单个订单以 SQLite 原子状态转换保证只发起一次扣款。重复请求复用结果；网络超时保留待确认状态，不自动重扣。
4. 卡请求响应、交易详情查询、签名 webhook 和后台对账共同更新状态。订单金额、币种、invoice、交易号全部匹配后才可确认。
5. UI 区分拒付、错误、审核中、已授权、已捕获待结算、已结算、退款、撤销。确认弹窗源于真实状态，不伪造成功。
6. 浏览器只保存商品购物车和待查订单 reference；地址、卡字段、支付令牌不保存到 localStorage/sessionStorage。订单状态要求同一浏览器的 HttpOnly Secure cookie。

## 回调与对账

Webhook URL：https://qeloratrading.com/api/payments/webhook

订阅：authcapture.created、void.created、refund.created、fraud.held、fraud.approved、fraud.declined（完整前缀 net.authorize.payment.）。

网关 webhook 的 HMAC-SHA512 使用后台显示的 Signature Key 字符串作为 UTF-8 字节，摘要以 `sha512=` 加十六进制表示。已通过真实网关 ping 验证；不是将 Signature Key 先解码成二进制后计算。正文使用原始字节，常量时间比较，错误签名 401。

已签名事件先提交私有持久化队列，再快速响应 200。后台 worker 查询交易详情、重试临时失败、去重通知，并查询未结算与已结算交易以恢复丢失响应。超过 15 分钟仍无法确定的交易创建商户人工复核通知，绝不自动重扣。

取消退款只取消退款本身，原始销售订单保持原状态。部分退款按退款交易号聚合；重复回调不会重复累计。

## 服务器位置

- 服务：qelora.service，127.0.0.1:3207。
- Worker：qelora-payments-worker.service，独立运行，重启自动恢复。
- 订单/回调数据库：/var/lib/qelora-payments/orders.sqlite，SQLite WAL，服务账号专用目录 0700，数据库 0600。
- 最小事件日志：/var/lib/qelora-payments/payment-events.ndjson，仅时间、事件、reference、交易号、状态、金额、responseCode。
- 订单通知：Brevo API → caophan1230@gmail.com，失败排队重试；邮件通知失败不改变付款结果。
- 当前服务运行目录：/var/www/qeloratrading/current，指向独立发布目录的 .next/standalone。
- Worker scripts/ 与 lib/payments/ 必须显式复制进 standalone，Next 不会自动带上独立脚本。
- 旧站 kavirotrading.com 的配置和 8091 服务保留。原配置 SHA256：2402845944e67fe93a0074f92a4962d9b3a2d45c60a88dc99ea137d7c5acbc76。

## 查看订单和运维

在服务器上运行（列表不输出地址）：

```sh
sudo -u qelora /opt/qelora/node-v22.23.2-linux-x64/bin/node /var/www/qeloratrading/current/scripts/orders-admin.mjs
```

查看某一订单的商品和收货地址：在命令最后添加其 `QLR-...` reference。仅在受控服务器终端使用，不把结果放进公开日志。

```sh
systemctl status qelora qelora-payments-worker
journalctl -u qelora-payments-worker --since '1 hour ago'
```

付款开关 `/etc/qelora/payments.env` 中的 `PAYMENTS_ENABLED`。修改后重启 qelora。保持 `MERCHANT_LIVE_VERIFIED=true`、`PAYMENT_TAX_CONFIRMED=zero`。只有状态已匹配且为 captured_pending_settlement / settled 的订单才能按业务规则安排发货；授权、pending、held 不应视为已完成收款。

回滚通过 `previous` 发布链接恢复代码，保留 /var/lib/qelora-payments 数据库；如果回滚到没有支付的旧版本，先关闭付款入口。不得覆盖或删除订单数据库。

## 验收与限制

最终运行版本：20260918-payments；2026-09-19 复核 `PAYMENTS_ENABLED=true`，webhook 订阅 active。网站和对账 worker 均 active。已制作数据库一致性备份，发布代码只读，支持回滚。

验收结果：16 项支付单元/回归测试通过；TypeScript 和生产构建通过；API 会话、服务端计价、地址错误、重复请求、订单归属检查通过；有效 webhook 200、无效 webhook 401；真实网关 ping 通过；`/checkout` 和 `/api/health` 为 200，旧 Stripe webhook 为 404；浏览器付款字段与按钮 enabled，桌面及 390px 手机视图无横向溢出，相关浏览器错误为空。

| 验证阶段 | 本次结果 |
|---|---|
| Token 创建 | Hosted 合同诊断成功；最终使用 Accept.js，未提交卡数据生成实际付款 nonce |
| 付款表单加载 | 站内自有表单及 Accept.js 加载正常，付款字段可用 |
| 交易授权 | 未测试真实卡交易 |
| capturedPendingSettlement | 仅状态逻辑测试通过，未发生本次真实交易 |
| settled | 仅状态逻辑测试通过，未发生本次真实交易 |
| 资金到账 | 未验证；须查商户结算及收款账户 |

单元/回归测试覆盖服务端价格、地址、签名、订单归属、幂等、并发领取、过期、超时、退款、重复购买与已结算交易恢复。API 验收脚本 `payment-acceptance.mjs` 不发送卡交易，仅创建并移除自己的未付款报价、检查签名和执行无收费 token 合同诊断。

真实卡付款、授权、capturedPendingSettlement、settled 和资金入账均不得以 token/ping/构建通过代替验证；未执行真实扣款测试。首次真实交易由商户自行发起后，在商户后台和本站状态中核对。

本次沿用服务器现有 SSH 访问，未添加临时 SSH 规则；没有可用的阿里云账号认证来操作云安全组，所以未实施“临时云安全组白名单再撤销”的指定访问方式。未修改共享服务器的 SSH/防火墙规则。

## 官方参考

- https://developer.authorize.net/api/reference/features/acceptjs.html
- https://developer.authorize.net/api/reference/features/webhooks.html
- https://api.authorize.net/xml/v1/schema/AnetApiSchema.xsd

Accept.js 自有表单具有与全托管方案不同的 PCI 范围；商户的 PCI 确认由用户提供，本次技术检查不是 PCI 认证。
