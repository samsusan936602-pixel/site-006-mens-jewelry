# Site-006 Argent — 交接文档

> 生成时间：2026-07-29
> 路径：`D:\site-factory\sites\site-006-mens-jewelry\nextjs\`

---

## 基本信息

| 项目 | 值 |
|------|-----|
| 品牌名 | Argent |
| 品类 | 男士珠宝配饰 |
| 域名 | argent.co（未部署） |
| 联系邮箱 | support@argent.co |
| 公司 | Argent Inc., Los Angeles, CA |
| 配色 | Editorial Luxury — Slate #1C1E22 + Terracotta #C66B4E + Mist #E8E6E1 |
| 字体 | Sora (display) + DM Sans (body)，via next/font/google |
| 框架 | Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11 |
| 额外依赖 | lucide-react, class-variance-authority, clsx, tailwind-merge |
| 端口 | 3206 |

---

## 产品数据

| 项目 | 值 |
|------|-----|
| 总产品数 | 380 |
| 数据来源 | 真实 Shopify `/products.json` |
| 图片 | 真实 Shopify CDN |

**分类分布：**

| slug | 名称 |
|------|------|
| necklaces | Necklaces & Pendants |
| rings | Rings |
| bracelets | Bracelets & Cuffs |
| earrings | Earrings & Studs |
| watches | Watches |
| accessories | Accessories (Cufflinks, Tie Clips, Wallets, Belts, Sunglasses) |

---

## 设计差异化声明

| 维度 | Site-004 (Nexus) | Site-005 (Sprout) | Site-006 (Argent) |
|------|------------------|--------------------|--------------------|
| Vibe | Ethereal Glass (OLED黑+蓝) | Soft Structuralism (暖白+绿+红) | Editorial Luxury (深石板灰+暖陶土) |
| Hero | 左右分栏 | 全宽沉浸式图片 | 居中编辑式（大字居中+下方产品展示） |
| Categories | Bento 4列网格 | 横向滚动snap卡片 | 大特征卡垂直堆叠（全宽交替图文） |
| Featured | 4列等分 | 非对称1大3小 | 轮播式（横向scroll-snap 3卡可见） |
| Why X | 3列等分卡片 | 垂直堆叠叙事条 | 分割条+大数字（左数字右文字交替） |
| Reviews | 3列等分卡片 | 单条大引用轮播 | Marquee无限滚动条 |
| 字体 | Geist + Geist Mono | Outfit + JetBrains Mono | Sora + DM Sans |
| 卡片圆角 | 全大圆角(2rem) | 混合（图直角+卡8px） | 全直角(0px) — 硬朗男性质感 |
| 动画重点 | staggered reveal | 手风琴叙事+引用切换 | 视差滚动+marquee无限滚动 |

---

## 文件结构

```
site-006-mens-jewelry/
├── SITE-PLAN.md              # 方案文档（含差异化声明表）
├── build-state.json          # 状态机
├── design/                   # 设计资源
└── nextjs/
    ├── app/
    │   ├── layout.tsx         # Sora+DM_Sans via next/font
    │   ├── page.tsx           # 8 sections, 居中编辑式Hero+轮播Featured+大特征卡Categories
    │   ├── globals.css        # @theme inline + named classes + 兼容层
    │   ├── shop/page.tsx      # 分类筛选pills + 排序 + ProductCard grid
    │   ├── product/[id]/page.tsx
    │   ├── cart/ checkout/ about/
    │   ├── privacy/ terms/ refund/ returns/
    │   └── api/ (products, categories)
    ├── components/
    │   ├── layout/ (Header, Footer, CookieBanner)
    │   ├── cart/ (CartDrawer)
    │   ├── product/ (ProductCard)
    │   ├── animations/ (RevealOnScroll, MagneticButton)
    │   ├── ui/ (button, badge, card, input, sheet, Toast)
    │   └── Reveal.tsx
    ├── config/site.ts         # Argent品牌配置, 6分类
    ├── eslint.config.mjs      # ESLint 9 flat config
    └── lib/
        ├── api/ (client.ts, types.ts)
        ├── data/products.ts   # 380真实产品
        └── store/ (cart.ts, ui.ts)
```

---

## 首页 8 Sections

1. Hero — 居中编辑式（大字居中+下方产品展示）
2. Featured — 轮播式（横向scroll-snap 3卡可见）
3. Categories — 大特征卡垂直堆叠（全宽交替图文）
4. Why Argent — 分割条+大数字（左数字右文字交替）
5. Brand Story — 全宽暗色背景+居中文字
6. Reviews — Marquee无限滚动条
7. Trust strip — 4个信任标识
8. Guides — 3篇文章卡片

---

## 启动命令

```powershell
cd "D:\site-factory\sites\site-006-mens-jewelry\nextjs"
npx next build
npx next dev -p 3206
```

---

## TODO

- [ ] 部署 AWS Amplify（需 deploy-config.json）
- [ ] sitemap.xml + robots.txt
- [ ] 产品页 JSON-LD 结构化数据
- [ ] 图片懒加载优化
- [ ] 部署前填写真实法定主体、地址、邮箱

---

## 续接提示词

```
你正在续接 Site-006 Argent 男士珠宝独立站项目。

项目路径：D:\site-factory\sites\site-006-mens-jewelry\nextjs\
交接文档：D:\site-factory\sites\site-006-mens-jewelry\HANDOVER.md
Agent架构：D:\site-factory\AGENT-SYSTEM.md
构建标准：D:\site-factory\BUILD-STANDARDS.md

当前状态：
- 380个真实产品（Shopify店铺抓取）
- 6个分类：necklaces, rings, bracelets, earrings, watches, accessories
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- 设计：Editorial Luxury风格，Slate+Terracotta配色，Sora字体
- 首页8个section，全直角卡片设计
- 与Site-004/005完全不同的布局骨架

设计铁律（见AGENT-SYSTEM.md）：
1. 每站设计必须独一无二
2. 产品图片唯一性
3. 字体用next/font/google自托管
4. 禁止Inter/Roboto/Arial/Fraunces
5. 动画用cubic-bezier曲线，Framer Motion

请先阅读 HANDOVER.md 和 AGENT-SYSTEM.md，然后告诉我你想做什么。
```
