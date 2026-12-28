# wanut

> 一直游到海水变蓝

个人技术博客，内容两条主线：**技术拆解**（框架全景、设计理念、源码骨架）与**产品实践**（个人助理型 Agent、面向 Agent 的最小操作系统）。

站点：https://binnw.github.io · 作者：wanut · her3wn@gmail.com

## 技术栈

- [Astro 7](https://astro.build) 静态构建，零前端框架
- MDX 文章（`@astrojs/mdx`）+ Astro 内容集合做 schema 校验
- Tailwind CSS v4（`@tailwindcss/vite`），主题色走 CSS 变量，亮暗双主题
- RSS + sitemap 自动生成
- pnpm 管依赖，GitHub Actions 部署到 GitHub Pages

## 快速开始

需要 Node ≥ 22.23.4。

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm check
pnpm build    # 输出到 dist/
pnpm preview
```

> 本机若 `node -v` 是 22.23.0 或更低，Astro 会拒绝启动。用 `PATH="/opt/homebrew/bin:$PATH"` 切到 Homebrew 的 Node 22.23.5，并设 `ASTRO_TELEMETRY_DISABLED=1`（沙箱下写不了 `~/Library/Preferences`）。

## 目录

```text
├── src/
│   ├── components/        SiteHeader / SiteFooter / PostList
│   ├── content/blog/      文章源文件（.md / .mdx）
│   ├── content.config.ts  文章 frontmatter 的 schema
│   ├── layouts/           BaseLayout（SEO、主题脚本、RSS）
│   ├── pages/             首页 / 双主线列表 / 文章详情 / 关于 / 404 / rss.xml
│   ├── styles/global.css  设计令牌 + prose 排版
│   └── consts.ts          站点常量与链接构造 link()
├── public/                favicon（W 字标）、静态资源
├── docs/                  品牌、路线图、选题排期、ADR、文章模板
└── .github/               部署 workflow、Issue/PR 模板
```

## 写作流程

1. 选题先开 Issue（模板「选题想法」），不急着建文件。
2. 复制 `docs/templates/post.md` 到 `src/content/blog/<slug>.md`，`draft: true` 起草。
3. 按六段结构写：主题 → 全景 → 问题 → 拆解 → 延伸 → 我的思考。
4. 事实核对到一手来源；核不了的写「待核实」，不编。
5. `draft: false` 后跑 `pnpm build`，同步更新 `docs/content-calendar.md`。

frontmatter 字段（由 `src/content.config.ts` 校验）：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 一句话结论，不用问句 |
| `description` | 是 | 60–120 字摘要，能独立成立 |
| `date` | 是 | 发布日期 |
| `track` | 是 | `tech` 或 `product`，发布后不再改 |
| `tags` | 否 | 只在文章内展示，不建标签路由 |
| `featured` | 否 | 首页置顶 |
| `draft` | 否 | `true` 时不进入构建产物 |

## 部署

推送到 `main` 触发 `.github/workflows/deploy.yml`：`pnpm build` → 上传 artifact → `actions/deploy-pages`。

域名通过仓库 Variables 配置，无需改代码：

- `SITE_URL`：默认 `https://binnw.github.io`
- `BASE_PATH`：默认 `/`

## 文档

- [docs/brand.md](docs/brand.md) — 品牌资产、颜色、字体、语气
- [docs/roadmap.md](docs/roadmap.md) — 阶段路线、性能预算、月度复盘
- [docs/content-calendar.md](docs/content-calendar.md) — 排期、选题池、发布检查
- [docs/decisions/](docs/decisions/) — 架构决策记录（ADR）
- [docs/templates/post.md](docs/templates/post.md) — 文章模板
