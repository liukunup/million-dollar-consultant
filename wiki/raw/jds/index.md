---
okf_version: "0.1"
type: index
title: Raw Job Descriptions
description: 岗位描述原始材料
timestamp: 2026-06-21T00:00:00Z
---

# Raw Job Descriptions

客户岗位描述（JD）原始材料存储目录。只读原始资料，不直接编辑。

## 内容

暂无 JD。摄入第一份 JD 后将在此列出。

## 来源规范

- 每份 JD 保存为 `raw/jds/<YYYYMMDD>-<company>-<position>.<ext>`
- 支持格式: `.pdf`, `.docx`, `.md`, `.txt`
- frontmatter 中 `type` 为 `article`
- frontmatter 中 `resource` 字段填原始文件路径

## 命名规范

- 文件名: `<日期>-<公司>-<职位>.<后缀>`
- 示例: `20250621-bytedance-senior-frontend.md`

## 摄入流程

1. 接收客户 JD
2. 解析关键信息（职位、公司、要求、薪资范围）
3. 创建 `entities/companies/<company>.md`（如尚不存在）
4. 创建对应的候选人搜索条件
5. 记录到 `log.md`

## 调用技能

- `@analyze` - 需求解码，生成人才画像
- `@jd` - 生成结构化 JD