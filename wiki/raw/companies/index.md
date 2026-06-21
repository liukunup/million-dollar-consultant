---
okf_version: "0.1"
type: index
title: Raw Companies
description: 公司信息原始材料
timestamp: 2026-06-21T00:00:00Z
---

# Raw Companies

目标公司信息原始材料存储目录。只读原始资料，不直接编辑。

## 内容

暂无公司资料。摄入第一份资料后将在此列出。

## 来源规范

- 每份资料保存为 `raw/companies/<YYYYMMDD>-<company>-info.<ext>`
- 支持格式: `.pdf`, `.docx`, `.md`, `.txt`
- frontmatter 中 `type` 为 `article`
- frontmatter 中 `resource` 字段填原始链接或文件路径

## 命名规范

- 文件名: `<日期>-<公司>-info.<后缀>`
- 示例: `20250621-alibaba-info.pdf`

## 摄入流程

1. 收集公司信息（官网、新闻、公开数据）
2. 解析关键信息（融资、产品、团队、新闻）
3. 创建 `entities/companies/<company>.md`
4. 建立与竞品公司的关联
5. 记录到 `log.md`

## 调用技能

- `@market` - 市场地图，生成人才来源清单