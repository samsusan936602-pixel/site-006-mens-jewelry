# Qelora 部署与邮件交接

网站：https://qeloratrading.com
公司：QELORA TRADING LLC
地址：60 E S TEMPLE ST STE 400, SALT LAKE CITY, UT 84111
注册日期：2026-09-10
客服：support@qeloratrading.com

## 服务器隔离

- 服务器：47.90.153.25。
- 新站用户：qelora；Node 22.23.2 位于 /opt/qelora。
- 新站目录：/var/www/qeloratrading；current 指向 releases/20260914-final/.next/standalone。
- 新站进程：qelora.service；只监听 127.0.0.1:3207，内存上限 512 MB、CPU 配额 80%。
- 独立 Nginx 配置：/etc/nginx/conf.d/qeloratrading.conf。
- 原站 kavirotrading.com 的目录、配置与 8091 服务未修改。
- 原站配置 SHA256：2402845944e67fe93a0074f92a4962d9b3a2d45c60a88dc99ea137d7c5acbc76。
- TLS：Let's Encrypt，覆盖根域与 www；当前证书到期日 2026-12-13。现有 certbot-renew.timer 自动续期，成功后 reload Nginx。Cloudflare Full (strict)。
- www 与 HTTP 统一跳转 HTTPS 根域。

## 网站功能与后续接入

111 件现有商品已按用户确认保留价格、规格并开放可售选项。公司介绍、联系页、页脚和政策联系资料已更新。EIN、SSN、生日、个人住址及密钥不进入公开网站。

结账保留联系信息、配送地址、订单核对和付款区域；表单有必填/邮箱/ZIP 校验，前后切换保留信息。目前不采集银行卡、不收费、不创建订单、不伪造成功提示。税费待正式支付集成时计算。结账信息只在当前页面内存中，刷新会清除。

模拟登录/注册接口返回 503，账户页面引导游客购物。联系页面使用真实客服邮件链接；移除模拟表单及订阅成功功能。

正式支付接入仍需支付商账号、服务端价格/库存校验、订单数据库、税费计算、支付回调验签与幂等处理。当前并未实现真实账户或订单后台。

## DNS 完整记录

下表为 API 导出的实际记录。DNS only 的邮件记录不走橙云代理。CF DKIM 长 TXT 在 DNS 中分段显示是正常情况。

| 类型 | 主机名 | MX 优先级 | 内容 | 代理 |
|---|---|---|---|---|
| A | qeloratrading.com | — | 47.90.153.25 | Proxied |
| CNAME | brevo1._domainkey.qeloratrading.com | — | b1.qeloratrading-com.dkim.brevo.com | DNS only |
| CNAME | brevo2._domainkey.qeloratrading.com | — | b2.qeloratrading-com.dkim.brevo.com | DNS only |
| CNAME | www.qeloratrading.com | — | qeloratrading.com | Proxied |
| MX | qeloratrading.com | 13 | route3.mx.cloudflare.net | DNS only |
| MX | qeloratrading.com | 59 | route2.mx.cloudflare.net | DNS only |
| MX | qeloratrading.com | 81 | route1.mx.cloudflare.net | DNS only |
| TXT | cf2024-1._domainkey.qeloratrading.com | — | "v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiweykoi+o48IOGuP7GR3X0MOExCUDY/BCRHoWBnh3rChl7WhdyCxW3jgq1daEjPPqoi7sJvdg5hEQVsgVRQP4DcnQDVjGMbASQtrY4WmB1VebF+RPJB2ECPsEDTpeiI5ZyUAwJaVX7r6bznU67g7LvFq35yIo4sdlmtZGV+i0H4cpYH9+3JJ78k" "m4KXwaf9xUJCWF6nxeD+qG6Fyruw1Qlbds2r85U9dkNDVAS3gioCvELryh1TxKGiVTkg4wqHTyHfWsp7KD3WQHYJn0RyfJJu6YEmL77zonn7p2SRMvTMP3ZEXibnC9gz3nnhR6wcYL8Q7zXypKTMD58bTixDSJwIDAQAB" | DNS only |
| TXT | _dmarc.qeloratrading.com | — | v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com | DNS only |
| TXT | qeloratrading.com | — | brevo-code:f7c2f1f9e796a167f255bda0f4316d29 | DNS only |
| TXT | qeloratrading.com | — | "v=spf1 include:_spf.mx.cloudflare.net ~all" | DNS only |

仅有一条根域 SPF：v=spf1 include:_spf.mx.cloudflare.net ~all。Brevo 此账户使用其基础设施的 envelope sender 处理 SPF，域名认证要求为 Brevo code、两个 DKIM CNAME 和 DMARC；不另加第二条 SPF，不修改 Cloudflare MX。DMARC 当前 p=none 用于监测，不能描述为强制拒收策略。

## 邮件状态

- 入站：support@qeloratrading.com → Cloudflare Email Routing → caophan1230@gmail.com。
- 目的 Gmail 已由用户验证，指定 support 路由已启用，Catch-all 未启用。
- Brevo：域名 verified=true、authenticated=true；support 发件人 active=true。
- 公共 DNS：Google DNS 查询 MX、SPF、DKIM、DMARC 返回成功，证据在 public-dns-verification.json。
- 实际邮件收取、Gmail SMTP 登录及收件人邮件头尚未测试；需用户完成 Gmail 别名后验证。DNS 正确不等于送达率评级或保证进入收件箱。

## Gmail 侧设置（由用户完成）

1. 登录 caophan1230@gmail.com → 设置 → 查看所有设置 → 账号和导入。
2. 在“用这个地址发送邮件 / Send mail as”中，添加其他电子邮件地址。
3. 名称填写 QELORA TRADING LLC，地址填写 support@qeloratrading.com。
4. SMTP 服务器：smtp-relay.brevo.com。
5. 用户名：b944c4001@smtp-brevo.com。
6. 端口 465，选择 SSL 加密连接；也可使用 587 + TLS/STARTTLS。
7. 密码使用 Brevo → SMTP & API → SMTP 中的 SMTP key；不是 API key，不是 Gmail 密码。由用户在 Brevo 获取/创建专用 SMTP key，再直接填入 Gmail。
8. Gmail 会向 support 地址发送确认邮件，经 Cloudflare 转到该 Gmail，点击链接/填入确认码。
9. 如用于日常客服，将该地址设为默认发件地址，并将回复地址设为 support@qeloratrading.com。
10. 完成后用另一邮箱向 support 发信验证收信，再从 Gmail 选择 support 发件验证发信；查看收件邮件“显示原始邮件”里的 SPF、DKIM、DMARC 与 From 对齐情况。

Google 官方现已公告：2027 年 1 月起停止第三方地址 Send as 支持（Google Workspace 别名另有规则）。应在此前改用支持 SMTP 的客户端或另行规划企业邮箱；切换客户端可以继续使用 Brevo SMTP，Cloudflare 收信可保留。

## 爬虫

fight_mode=false；ai_bots_protection=disabled；content_bots_protection=disabled；crawler_protection=disabled；is_robots_txt_managed=false；AI search/user/training 均 disabled。保留基础防护。robots.txt 允许公开页面，只排除 API、购物车和结账；sitemap 包含 111 个商品链接。商品详情直接输出 HTML、独立标题、canonical 和 Product JSON-LD。

## 运维

查看状态：systemctl status qelora
查看日志：journalctl -u qelora --since '1 hour ago'
验证 Nginx：nginx -t
重启新站：systemctl restart qelora（只影响新站）。

回滚仅切换 /var/www/qeloratrading/current 到旧的已验证发布目录，再重启 qelora。不要执行全局 Node 进程终止、重启服务器或改动 kavirotrading 的服务。

## 官方参考

- https://developers.cloudflare.com/email-service/get-started/route-emails/
- https://help.brevo.com/hc/en-us/articles/12163873383186-Authenticate-your-domain-with-Brevo-Brevo-code-DKIM-DMARC
- https://help.brevo.com/hc/en-us/articles/7924908994450-Send-transactional-emails-using-Brevo-SMTP
- https://support.google.com/mail/answer/22370?hl=en
- https://support.google.com/mail/answer/17101213?hl=en

## 最终验收（2026-09-14）

- Linux 正式构建成功，退出码 0；本地 TypeScript 校验通过。
- deployment/smoke-test.mjs：4 项通过、0 失败，覆盖公司信息、111 商品可售与 HTML/JSON-LD、禁用模拟认证、robots/sitemap。
- 浏览器验证：商品加载、购物车、空邮箱阻止继续、完整配送地址、核对、回退保留输入、付款按钮禁用。390px 手机宽度无横向溢出。浏览器未捕获错误。
- 使用 Googlebot 和 GPTBot User-Agent 的公开商品请求均 HTTP 200。此测试验证没有直接按这些 UA 拦截，不代表搜索平台已收录。
- HTTP/www 跳转根域 HTTPS；旧站公开 HTTPS 与源站检查均 200，旧配置哈希未变。
- 服务商记录与 DNS 检查通过；真实邮件端到端和投递评级尚待用户完成 Gmail SMTP 设置后测试。
- 源码复核未发现本次范围内的严重问题。服务器只启用最终 qeloratrading.conf；HTTP bootstrap 模板未同时启用。
- 构建存在原有 img 优化建议及 prefer-const 警告，未阻止构建。
