# SITE-006: Argent — Men's Jewelry & Accessories

## Brand Positioning
- **Name:** Argent
- **Domain:**argent.co (未部署)
- **Audience:** Men 25-45, style-conscious, value craftsmanship over trends
- **Tone:** Refined, understated, confident, tactile
- **References:** Grovemade.com, ToddSnyder.com, HepburnAndCompany.com

## 与已有站点的差异化声明

| 维度 | Site-004 (Nexus) | Site-005 (Sprout) | Site-006 (Argent) |
|------|------------------|--------------------|--------------------|
| Vibe | Ethereal Glass (OLED黑+蓝) | Soft Structuralism (暖白+绿+红) | Terracotta+Slate (深石板灰+暖陶土) |
| Hero | 左右分栏 | 全宽沉浸式图片 | 居中编辑式（大字居中+下方产品展示） |
| Categories | Bento 4列网格 | 横向滚动snap卡片 | 大特征卡垂直堆叠（全宽交替图文） |
| Featured | 4列等分 | 非对称1大3小 | 轮播式（横向scroll-snap 3卡可见） |
| Why X | 3列等分卡片 | 垂直堆叠叙事条 | 分割条+大数字（左数字右文字交替） |
| Reviews | 3列等分卡片 | 单条大引用轮播 | Marquee无限滚动条 |
| Section顺序 | Hero→Trust→Cat→Feat→Tech→Story→Rev→Guides | Hero→Cat→Story→Feat→Why→Rev→Trust→Guides | Hero→Feat→Cat→Why→Story→Rev→Trust→Guides |
| 字体 | Geist + Geist Mono | Outfit + JetBrains Mono | Sora + DM Sans |
| 配色 | OLED黑+Electric Blue | Olive+Brick+Paper | Slate(#1C1E22)+Terracotta(#C66B4E)+Mist(#E8E6E1) |
| 卡片圆角 | 全大圆角(2rem) | 混合（图直角+卡8px） | 全直角(0px) — 硬朗男性质感 |
| 动画重点 | staggered reveal | 手风琴叙事+引用切换 | 视差滚动+marquee无限滚动 |

## Design Read
"Reading this as: DTC e-commerce for style-conscious men, with Terracotta+Slate aesthetic (dark slate + warm terracotta accent), leaning toward Tailwind v4 + Sora font + Framer Motion."

- **Vibe Archetype:** Editorial Luxury — 深石板灰(#1C1E22), 暖陶土(#C66B4E), 雾白(#E8E6E1)
- **Layout Archetype:** Z-Axis Cascade — 大特征卡垂直堆叠+轮播
- **Dials:** DESIGN_VARIANCE: 8 / MOTION_INTENSITY: 6 / VISUAL_DENSITY: 4

## Categories (6)
| slug | name | target |
|------|------|--------|
| necklaces | Necklaces & Pendants | 20 |
| rings | Rings | 20 |
| bracelets | Bracelets & Cuffs | 20 |
| earrings | Earrings & Studs | 20 |
| watches | Watches | 20 |
| accessories | Accessories (Cufflinks, Tie Clips, Wallets, Belts, Sunglasses) | 20 |

## Design System
- **Font:** Sora (display) + DM Sans (body) — via next/font/google
- **Palette:** Slate+Terracotta+Mist — #1C1E22 bg, #C66B4E accent, #E8E6E1 text
- **CSS:** @theme inline, 20+ named classes
- **Cards:** 全直角(0px border-radius) — 硬朗男性质感，不同于004/005
- **Animation:** Framer Motion — 视差滚动 + marquee无限滚动 + whileInView

## Homepage 8 Sections（差异化顺序）
1. Hero — 居中编辑式（大字居中+下方产品展示，非左右分栏非全宽沉浸式）
2. Featured — 轮播式（横向scroll-snap 3卡可见，非4列等分非1大3小）
3. Categories — 大特征卡垂直堆叠（全宽交替图文，非Bento非横向滚动）
4. Why Argent — 分割条+大数字（左数字右文字交替，非3列卡片非垂直叙事条）
5. Brand Story — 全宽暗色背景+居中文字
6. Reviews — Marquee无限滚动条（非3列等分非单条引用）
7. Trust strip — 4个信任标识
8. Guides — 3篇文章卡片
