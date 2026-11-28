# 0002 · 托管与域名：GitHub Pages，站点域名待决

- 状态：**未决（有冲突）**
- 日期：2026-11-29
- 决策人：wanut

## 背景

托管已定为 GitHub Pages：零成本、与仓库同源、Actions 部署成熟，符合「个人技术品牌根据地」的定位。

问题出在域名。GitHub Pages 的用户站只能是 `<GitHub 用户名>.github.io`。当前 GitHub 账号是 **BinnW**，但期望的站点域名是 **wanut.github.io**。二者只能通过下面三条路径之一对齐。

## 三条路径

| 方案 | 做法 | 影响 |
| --- | --- | --- |
| A. 改 GitHub 用户名 | 把 `BinnW` 改成 `wanut` | 站点即 `wanut.github.io`，品牌一致；代价是老仓库地址与 Issue/PR 链接全部重定向，外部引用过 `BinnW` 的地方需更新 |
| B. 用 `binnw.github.io` | 站点跟账号走 | 零成本，但站点域名与品牌名不一致，长期是负债 |
| C. 自定义域名 | 买 `wanut.com` / `wanut.dev` 之类，Pages 配 CNAME | 品牌完全可控，可迁移托管商；年费 + 备案/解析成本，且域名可用性未知 |

当前实现把域名做了参数化：

- `astro.config.mjs` 读 `SITE_URL` 与 `BASE_PATH` 环境变量，默认 `https://wanut.github.io` 与 `/`。
- 站点内所有链接走 `src/consts.ts` 的 `link(path)`，切换域名或子路径只需改环境变量，不用改代码。

## 建议

优先 **A（改名 BinnW → wanut）**：博客是品牌资产，域名就是招牌；越早改，历史包袱越少。若不希望动账号，则 **C**，但要先确认域名可注册。**B 只作为过渡**，不应长期使用。

## 待办

- [ ] 用户决定 A / B / C
- [ ] 若是 A：改用户名 → 更新 `SITE.github` 与 README 中的链接
- [ ] 若是 C：注册域名 → `public/CNAME` → Actions 里配置 `SITE_URL`
- [ ] 落地后在此 ADR 补「决定」一节并把状态改为「已采纳」
