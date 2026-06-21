---
okf_version: "0.1"
type: index
title: Raw Conversations
description: 沟通记录原始材料
timestamp: 2026-06-21T00:00:00Z
---

# Raw Conversations

与客户或候选人的沟通记录原始材料存储目录。只读原始资料，不直接编辑。

## 内容

暂无沟通记录。摄入第一条记录后将在此列出。

## 来源规范

- 每条记录保存为 `raw/conversations/<YYYYMMDD>-<party>-<topic>.<ext>`
- 支持格式: `.txt`, `.md`, `.json`（导出格式）
- frontmatter 中 `type` 为 `transcript`
- frontmatter 中 `resource` 字段填来源

## 命名规范

- 文件名: `<日期>-<对象>-<话题简称>.<后缀>`
- 示例: `20250621-candidate-zhangwei-salary-discussion.txt`

## 摄入流程

1. 收集沟通记录（微信、邮件、会议纪要）
2. 识别关键信息（问题、答复、承诺、顾虑）
3. 创建 `queries/<question>.md`（如有必要）
4. 更新联系人或候选人的"沟通记录"列表
5. 记录到 `log.md`

## 调用技能

- `@subtext` - 话外音分析，解读言外之意
- `@undertone` - 沟通分析

## 隐私保护

⚠️ 沟通记录涉及敏感信息：
- 未经候选人/客户同意，不得跨项目分享
- 脱敏处理后方可用于案例分析