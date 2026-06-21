---
okf_version: "0.1"
type: index
title: Comparisons
description: 对比分析页
timestamp: 2026-06-21T00:00:00Z
---

# Comparisons

对比分析页目录。用于对比候选人、公司、职位、Offer 等。

## 用途

- 候选人对比: `candidate-a-vs-candidate-b.md`
- 公司对比: `company-x-vs-company-y.md` (同一职位在不同公司的对比)
- Offer 对比: `offer-comparison.md` (薪资/福利/职级对比)
- 方案对比: 不同招聘渠道的效果对比

## 命名规范

- 文件名: `<a>-vs-<b>.md`
- frontmatter `type` 为 `comparison`

## 模板

```yaml
---
type: comparison
title: 候选人 A vs 候选人 B
description: 两位候选人在同一职位上的对比分析
tags: [comparison, candidate, assessment]
timestamp: 2026-06-21T00:00:00Z
---

# 概览

[[候选人A]] 与 [[候选人B]] 的核心差异...

# 对比维度

| 维度 | 候选人 A | 候选人 B |
|---|---|---|
| 技术能力 | ... | ... |
| 薪资预期 | ... | ... |
| 可入职时间 | ... | ... |
| 文化匹配度 | ... | ... |

# 结论

...
```

## 链接要求

每个对比页**至少 2 个出站链接**到相关实体或概念。