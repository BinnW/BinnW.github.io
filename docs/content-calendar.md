# 选题与排期 · content calendar

节奏：**双周一篇**，周四发布。一篇的完整周期约 10 天：选题 1 天 → 大纲 1 天 → 初稿 4 天 → 核实 2 天 → 打磨 2 天。

## 状态流转

```
idea → outline → drafting → verifying → review → published
```

- `idea` 进 GitHub Issue（模板 `post-idea`），不建文件。
- `outline` 起在 `src/content/blog/<slug>.md` 里，frontmatter 写 `draft: true`。
- `verifying` 阶段必须把每个事实核对到一手来源（源码、官方文档、自己跑的代码），确认不了就标注「待核实」。
- `published` 时 `draft: false`，同时更新本文档与 RSS。

## 排期表

| 期号 | 计划发布 | 主线 | 选题 | 状态 |
| --- | --- | --- | --- | --- |
| 001 | 2026-11-29 | tech | Agent 框架全景：先看清地图，再拆 Pi Agent | published |
| 002 | 2026-12-12 | tech | Pi Agent 源码拆解：主循环、工具调用边界与上下文管理 | idea |
| 003 | 2026-12-26 | product | 个人助理型 Agent：从「能聊」到「能代办」的四个能力台阶 | idea |
| 004 | 2027-01-09 | tech | Agent 记忆系统为什么总在第三周失效 | idea |
| 005 | 2027-01-23 | product | 面向 Agent 的最小操作系统：一个进程模型够不够 | idea |
| 006 | 2027-02-06 | tech | 工具调用协议之争：MCP、function calling 与 agent-to-agent | idea |

## 选题池（未排期）

**技术拆解**
- 上下文压缩的四种流派：摘要、检索、结构化记忆、外置草稿本
- Agent 评测：为什么 benchmark 分数和真实体验永远对不上
- 沙箱不是安全边界：Agent 执行环境的三层隔离
- 从 Unix 进程模型看 Agent Runtime 的状态管理
- 观察维度复盘：用五个维度重扫 2026 年新出的框架

**产品实践**
- 我为什么放弃了「万能助手」这个形态
- 单机 Agent 的崩溃恢复：快照、重放与幂等工具
- 给 Agent 设计权限模型：最小权限在自然语言里的困境
- 一个人做 Agent 产品的取舍清单

**暂不收录**：未完成项目的案例复盘。项目完成后统一归档为 `product` 系列。

## 发布前检查（逐项打勾再发布）

- [ ] frontmatter 完整：`title` `description` `date` `track` `tags`
- [ ] `draft: false`
- [ ] 摘要 60–120 字，能独立成立，不含「本文」
- [ ] 每个「待核实」已处理或明确保留
- [ ] 至少 3 个二级标题（TOC 需要）
- [ ] 站内链接检查：指向不存在页面的链接已删除
- [ ] 本地 `pnpm build` 通过
- [ ] 手机宽度下读一遍（500px 窗口）
- [ ] 提交信息格式：`post: <slug>`
