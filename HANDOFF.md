# Site-006 Argent — 交接文档

## 项目概述

**站点**: Site-006 Argent — 男士珠宝 & 配饰独立站
**框架**: Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
**目标市场**: 美国（仅美国境内发货）
**dev server**: `http://localhost:3206`（端口 3206）
**项目路径**: `D:\site-factory\sites\site-006-mens-jewelry\nextjs\`

---

## 快速启动

```powershell
# 杀掉旧进程
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
# 启动 dev server
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next", "dev", "-p", "3206" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-006-mens-jewelry\nextjs"
# 等待启动后验证
Start-Sleep -Seconds 20
Invoke-WebRequest -Uri "http://localhost:3206" -TimeoutSec 15 -UseBasicParsing
```

---

## 当前站点状态

### 路由清单（31 路由，全部 HTTP 200）

| 路径 | 类型 | 说明 |
|------|------|------|
| `/` | 页面 | 首页（全屏 hero + 产品网格 + 分类 + 品牌故事 + Guides） |
| `/shop` | 页面 | 商城页（分类过滤 + 排序 + 分页） |
| `/shop?cat=xxx` | 页面 | 分类过滤 |
| `/product/[id]` | 页面 | 产品详情（JSON-LD + 条件评价 + notFound） |
| `/cart` | 页面 | 购物车 |
| `/checkout` | 页面 | 3步 demo 结账（Contact→Shipping→Review） |
| `/search` | 页面 | 实时搜索（前端 + 分类过滤） |
| `/login` | 页面 | 登录 |
| `/register` | 页面 | 注册 |
| `/account` | 页面 | 账户 |
| `/about` | 页面 | 品牌故事（无虚构历史） |
| `/contact` | 页面 | 联系表单 + 信息 |
| `/faq` | 页面 | 25 个 FAQ + 分类过滤 |
| `/size-guide` | 页面 | 戒指/项链/手链尺寸表 |
| `/care-guide` | 页面 | 4 类材质保养 + 维修服务 |
| `/privacy` | 政策 | 16 条（CCPA + COPPA + CAN-SPAM + 数据泄露） |
| `/terms` | 政策 | 24 条（仲裁 + 集体诉讼放弃 + JAMS + FAA） |
| `/refund` | 政策 | 10 条（部分退款 + 换货 + 损坏品） |
| `/returns` | 政策 | 10 条（换货 + 退货标签 + 高价值订单） |
| `/shipping` | 政策 | 11 条（PO Box + HI/AK + 军事地址） |
| `/warranty` | 政策 | 10 条（转让 + 付费维修 + 重镀服务） |
| `/accessibility` | 政策 | 7 条（WCAG 2.1 AA + ADA） |
| `/cookie-policy` | 政策 | 8 条（独立 Cookie Policy） |
| `/prop65` | 政策 | 加州 Proposition 65 警告 |
| `/api/products` | API | 产品列表 |
| `/api/categories` | API | 分类列表 |
| `/api/search` | API | 全文搜索 |
| `/api/auth/login` | API | Mock 登录 |
| `/api/auth/register` | API | Mock 注册 |
| `/api/auth/logout` | API | Mock 登出 |
| `/sitemap.xml` | SEO | 动态 sitemap（含所有页面 + 产品） |
| `/robots.txt` | SEO | robots.txt |

### 产品数据
- **111 个真实产品**（6 分类）
  - necklaces: 20
  - rings: 20
  - bracelets: 20
  - earrings: 11（Shopify 429 限速，未补全到 20）
  - accessories: 20
  - watches: 20
- 全部 Shopify CDN 图片，0 Unsplash，0 占位图
- 22 个 Luminox 手表 "Default Title" → "One Size"

### 设计系统
- **色调**: Slate #1C1E22 + Terracotta #C66B4E + Mist #E8E6E1
- **字体**: Sora (display) + DM Sans (body)
- **CSS**: Tailwind v4 + CSS 变量 + `globals.css`
- **动画**: Framer Motion（RevealOnScroll 组件）

### Hero 背景
- 静态图 `public/hero-watch-2.jpg`（男士手表，Unsplash，302KB）
- 备选图在 `public/` 目录：hero-bg.jpg, hero-bg-2.jpg, hero-bg-3.jpg, hero-bg-4.jpg, hero-watch-1.jpg, hero-ring-1.jpg, hero-chain-1.jpg, hero-leather-1.jpg
- 多层渐变遮罩（105° 对角 + 底部渐隐 + 暖色辉光）
- 切换方法：改 `app/page.tsx` 中 `heroImage` 的 `useMemo` 返回路径

### Footer
- Newsletter 订阅表单
- 6 列布局：Brand / Shop / Support / Guides / Legal / Contact
- Legal 列包含：Privacy, Cookie Policy, Terms, Refund, Prop 65, Do Not Sell My Info
- 底栏：版权 + Accessibility 链接

---

## 合规要点（美国 DTC 独立站）

### 政策页对标
| 政策页 | 条款数 | 关键内容 |
|--------|--------|----------|
| Terms | 24 | 仲裁(JAMS+FAA) / 集体诉讼放弃 / 责任上限 / 不可抗力 / UGC / 订阅预留 |
| Privacy | 16 | CCPA+CPRA / COPPA / CAN-SPAM / 数据泄露72h / 第三方处理器列表 |
| Shipping | 11 | PO Box / APO-FPO / HI-AK附加费 / 关税声明 / 延迟免责 / 丢失包裹 |
| Returns | 10 | 7天窗口 / 换货流程 / 退货标签 / 高价值$500+保险 / 损坏品48h |
| Refund | 10 | 原路退回 / 部分退款 / 换货差价 / 取消订单 / 非退款项 |
| Warranty | 10 | 1年 / 不可转让 / 付费维修 / 重镀服务 / 90天延长 |
| Cookie | 8 | 4类必要cookie / 未来规划 / 浏览器管理 / CCPA |
| Prop 65 | 8 | 铅/镉/镍披露 / Metal-Containing Jewelry Law / OEHHA链接 |
| Accessibility | 7 | WCAG 2.1 AA / ADA / 已知限制 |

### 退货窗口
- **7 天**（用户决定保留，不改 30 天）
- 全站同步：Returns / Refund / Terms / FAQ / Hero microcopy / Trust Strip

### Footer 必备链接
- "Do Not Sell My Info" → `/privacy#ccpa`
- "Prop 65 Warning" → `/prop65`
- "Cookie Policy" → `/cookie-policy`
- "Accessibility" → `/accessibility`

---

## 关键文件路径

```
sites/site-006-mens-jewelry/nextjs/
├── app/
│   ├── page.tsx                 # 首页
│   ├── layout.tsx               # 根布局（Sora+DM Sans）
│   ├── globals.css              # 全局样式 + CSS变量
│   ├── sitemap.ts               # 动态 sitemap
│   ├── robots.ts                # robots.txt
│   ├── product/[id]/page.tsx    # 产品详情
│   ├── shop/page.tsx            # 商城
│   ├── checkout/page.tsx        # 3步结账
│   ├── search/page.tsx          # 搜索
│   ├── login/page.tsx           # 登录
│   ├── register/page.tsx        # 注册
│   ├── account/page.tsx         # 账户
│   ├── about/page.tsx           # 品牌故事
│   ├── contact/page.tsx         # 联系表单
│   ├── faq/page.tsx             # FAQ（25题）
│   ├── size-guide/page.tsx      # 尺寸指南
│   ├── care-guide/page.tsx      # 保养指南
│   ├── privacy/page.tsx         # 隐私政策（16条）
│   ├── terms/page.tsx           # 服务条款（24条）
│   ├── refund/page.tsx          # 退款政策（10条）
│   ├── returns/page.tsx         # 退货政策（10条）
│   ├── shipping/page.tsx        # 运输政策（11条）
│   ├── warranty/page.tsx        # 保修政策（10条）
│   ├── accessibility/page.tsx   # 无障碍声明
│   ├── cookie-policy/page.tsx   # Cookie政策（8条）
│   ├── prop65/page.tsx          # 加州Prop 65警告
│   └── api/
│       ├── products/route.ts    # 产品API
│       ├── categories/route.ts  # 分类API
│       ├── search/route.ts      # 搜索API
│       └── auth/
│           ├── login/route.ts   # Mock登录
│           ├── register/route.ts # Mock注册
│           └── logout/route.ts  # Mock登出
├── components/
│   ├── layout/
│   │   ├── Header.tsx           # sticky header + 搜索 + 用户图标
│   │   ├── Footer.tsx           # 6列 + newsletter + 全政策链接
│   │   ├── CookieBanner.tsx     # necessary-only
│   │   └── ...
│   ├── product/ProductCard.tsx  # 高度对齐卡片
│   ├── cart/CartDrawer.tsx      # 居中弹窗
│   ├── animations/RevealOnScroll.tsx
│   ├── ui/Toast.tsx
│   └── ui/button.tsx
├── lib/
│   ├── data/products.ts         # 111产品数据（6120行）
│   ├── api/client.ts            # API客户端
│   ├── api/types.ts             # 类型定义
│   └── store/
│       ├── cart.ts              # Zustand购物车
│       └── auth.ts              # Zustand认证
├── config/
│   └── site.ts                  # 品牌配置 + 分类 + 导航
├── public/
│   ├── hero-watch-2.jpg         # 当前hero背景
│   ├── hero-bg.jpg              # 备选1
│   ├── hero-bg-2.jpg            # 备选2
│   ├── hero-bg-3.jpg            # 备选3
│   ├── hero-ring-1.jpg          # 备选-戒指
│   ├── hero-chain-1.jpg         # 备选-项链
│   └── hero-leather-1.jpg       # 备选-皮带
└── next.config.ts
```

---

## 已知问题 & 待办

### 待补全
1. **earrings 仅 11 个产品**（目标 20）— Shopify 429 限速，需等待解除后从 1994/2941 店铺补抓 9 个
2. **支付功能** — 当前为 demo 结账，需接入 Stripe/PayPal
3. **用户认证** — Mock API，需接入真实后端
4. **产品评价** — 数据结构已预留（Review interface），但无实际评价数据

### 可选优化
- 产品图片 CDN 优化（next/image 配置）
- 搜索引擎索引（Google Search Console 提交 sitemap）
- 社交媒体链接添加到 Footer
- BBB/SSL 安全认证图标
- 产品视频展示
- 会员/积分系统

---

## 建站教训（ERROR-LOG.md Error 43-54）

| # | 教训 | 预防 |
|---|------|------|
| 43 | 状态文件不同步导致 Agent 通信断裂 | 每次操作后同步 build-state.json |
| 44 | Shopify 429 全线限速 | 抓取前检查速率，分批+延迟 |
| 45 | Unsplash 图片混入产品页 | 全站 grep 检查 unsplash 引用 |
| 46 | "Default Title" 变体名 | 抓取后批量替换 |
| 47 | 虚构评价/评分 | 不编造用户数据 |
| 48 | 虚构创始故事/产地 | 品牌叙事基于真实事实 |
| 49 | 30天 vs 7天退货窗口混淆 | 确认目标市场后统一全站 |
| 50 | 政策页缺少交叉引用 | 每个政策页引用相关页面 |
| 51 | Cookie banner 过度声称 | necessary-only 单按钮 |
| 52 | Header fixed 遮挡内容 | 用 sticky 替代 fixed |
| 53 | 产品卡高度不齐 | h-full + flex-col + mt-auto |
| 54 | 美国站缺仲裁/Prop65/CCPA入口 | 美国DTC合规清单checklist |

---

## Codex 新对话提示词

```
你正在接手 Site-006 Argent 男士珠宝独立站的后续开发工作。

## 项目位置
D:\site-factory\sites\site-006-mens-jewelry\nextjs\

## 框架
Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11

## 当前状态
- 31 路由全部 HTTP 200，构建通过
- 111 个真实产品（6分类），全部 Shopify CDN 图片
- 7天退货窗口（用户决定保留，不改）
- 美国市场，仅美国境内发货
- 政策页已对标头部 DTC 站（仲裁/Prop65/CCPA/COPPA/CAN-SPAM 全部就位）
- Hero 背景图：public/hero-watch-2.jpg（男士手表）

## dev server
端口 3206。启动前先杀 node 进程：
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
然后：Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3206" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-006-mens-jewelry\nextjs"

## 关键约束
1. 不使用 Unsplash 占位图 — 产品图全部来自 Shopify CDN
2. 不编造评价/评分/创始故事
3. 退货窗口统一 7 天
4. Footer 必须包含 "Do Not Sell My Info" + "Prop 65 Warning" 链接
5. Terms 必须包含仲裁条款（JAMS + FAA + 集体诉讼放弃）
6. 所有政策页必须有物理地址：1800 Vine St, Suite 300, Los Angeles, CA 90028
7. 政策页之间必须有交叉引用链接
8. 品牌色：Slate #1C1E22 + Terracotta #C66B4E，字体：Sora + DM Sans

## 交接文档
完整信息见 D:\site-factory\sites\site-006-mens-jewelry\HANDOFF.md

## 待办优先级
1. 补全 earrings 到 20 个产品（需等 Shopify 限速解除）
2. 接入真实支付（Stripe/PayPal）
3. 接入真实用户认证后端
4. Google Search Console 提交 sitemap
```
