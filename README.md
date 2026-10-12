# Qelora 项目备份

备份日期：2026-10-12（Asia/Shanghai）。本分支包含正式部署、支付接入、产品价格调整的本地源码与历史，以及产品价格表和页面截图。

- 网站：https://qeloratrading.com
- 服务器：47.90.153.25
- 服务目录：/var/www/qeloratrading/current（部署文档记录，操作前核实实际链接）
- 网站服务：qelora.service；支付对账：qelora-payments-worker.service
- 支付密钥：服务器 /etc/qelora/payments.env，不提交 GitHub。
- 订单数据库：服务器 /var/lib/qelora-payments/orders.sqlite，不属于本次本地源码备份。
- 部署与支付运维：deployment/HANDOFF-ZH.md、deployment/PAYMENTS-HANDOFF-ZH.md。
- HANDOFF.md、HANDOVER.md 为早期文档；正式部署信息以 deployment 文档为准。

后续可以在服务器上调整项目，或克隆本仓库调整源码后部署。GitHub 提交不会自动发布到服务器。更改线上部署需保留支付环境文件、订单数据库及 worker，确认新发布目录构建完成后再切换 current。

本次不备份可重新生成的 node_modules、.next、tsbuildinfo、工具日志和浏览器临时快照。未提交的产品价格表位于 outputs/price-list-20260915；页面截图位于 backup-artifacts/visual-qa。
