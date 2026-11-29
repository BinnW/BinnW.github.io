# 0002 · 托管与域名：GitHub Pages + binnw.github.io（过渡方案）

- 状态：已采纳（方案 B，作为过渡，保留改为自定义域名的可能）
- 日期：2026-11-29
- 决策人：wanut

## 背景

托管定为 GitHub Pages：零成本、与仓库同源、Actions 部署成熟，符合「个人技术品牌根据地」的定位。

约束来自 GitHub Pages 的命名规则：用户站只能是 `<GitHub 用户名>.github.io`。当前账号是 **BinnW**，而品牌名是 **wanut**，二者不能同时出现在域名里。

## 决策

选 **B（站点跟账号走）**：仓库命名 `BinnW.github.io`，站点域名 `https://binnw.github.io`，品牌名 `wanut` 只出现在站内（站点标题、W 字标、正文署名）。

理由：

- 不动机器上的已有身份。改用户名会重定向全部仓库与 Issue/PR 链接，外部引用过 `BinnW` 的地方要逐个更新，成本现在付不划算。
- 品牌一致性由**站内**承担：读者从 binnw.github.io 进入后看到的是 wanut 的 W 字标与统一语气，域名只是一个入口。
- 代码层面已把域名参数化，将来换成自定义域名只需要加 `public/CNAME` 并改仓库 Variables，不用改任何页面代码。

被否决的方案：

| 方案 | 为什么没选 |
| --- | --- |
| A. 改名 BinnW → wanut | 品牌最彻底，但会重定向全部历史仓库与外部链接，而当前没有外部引用需要保留，收益不足以抵消风险 |
| C. 自定义域名 | 品牌可控且可迁移托管商，但需要先确认域名可注册并承担年费；留作后续升级路径 |

## 后果

- 需要接受：站点域名 `binnw.github.io` 与品牌名 `wanut` 不一致。这是已知负债，写在这里以免将来重新争论。
- 用户站的 `base` 必须是 `/`，文章链接全部走 `src/consts.ts` 的 `link()`，切换子路径不需要改页面。
- 若将来切自定义域名：加 `public/CNAME` → 更新仓库 Variables `SITE_URL` → 新开一份 ADR 标记本决策被取代（不要直接改这份文件的历史）。

## 相关配置

- `astro.config.mjs`：`site = process.env.SITE_URL ?? 'https://binnw.github.io'`，`base = process.env.BASE_PATH ?? '/'`
- `.github/workflows/deploy.yml`：`SITE_URL: ${{ vars.SITE_URL || 'https://binnw.github.io' }}`
- `src/pages/rss.xml.ts`：`context.site ?? 'https://binnw.github.io'`
