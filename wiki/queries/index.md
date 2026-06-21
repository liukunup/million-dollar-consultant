---
okf_version: "0.1"
type: index
title: Queries
description: 有价值的问题与答案
timestamp: 2026-06-21T00:00:00Z
---

# Queries

问题与答案目录。有价值的问题及其解答，值得沉淀。

## 用途

- 常见问题解答 (FAQ)
- 薪资谈判话术
- 候选人顾虑应对策略
- 客户反馈分析
- 决策过程文档

## 命名规范

- 文件名: `<YYYYMMDD>-<question-slug>.md`（日期格式如 20250621）
- frontmatter `type` 为 `query`

## 示例

```yaml
---
type: query
title: 候选人询问薪资结构时如何回答？
description: 应对候选人关于薪资构成的常见问题
tags: [offer, salary, negotiation, faq]
timestamp: 2026-06-21T00:00:00Z
---

# 问题

候选人询问薪资结构时如何回答？

# 答案

...

# 话术模板

> "您的薪资结构通常包括基本工资、绩效奖金和股权激励..."

# 相关概念

- [[offer-negotiation]]
- [[salary-benchmarking]]
```

## 链接要求

每个查询页**至少 2 个出站链接**到相关概念或实体。