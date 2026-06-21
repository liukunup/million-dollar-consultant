---
okf_version: "0.1"
type: index
title: Raw Resumes
description: 候选人简历原始材料
timestamp: 2026-06-21T00:00:00Z
---

# Raw Resumes

候选人简历原始材料存储目录。只读原始资料，不直接编辑。

## 内容

暂无简历。摄入第一份简历后将在此列出。

## 来源规范

- 每份简历保存为 `raw/resumes/<YYYYMMDD>-<candidate-name>-resume.<ext>`
- 支持格式: `.pdf`, `.docx`, `.md`
- frontmatter 中 `type` 为 `article`
- frontmatter 中 `resource` 字段填原始文件路径

## 命名规范

- 文件名: `<日期>-<候选人姓名>-resume.<后缀>`
- 示例: `20250621-zhangwei-resume.pdf`

## 摄入流程

1. 接收简历文件
2. 解析关键信息（姓名、经历、技能、教育）
3. 创建 `entities/candidates/<name>.md`
4. 在公司页添加"曾任职公司"链接
5. 记录到 `log.md`

## 调用技能

- `@resume` - 简历优化与候选人评估