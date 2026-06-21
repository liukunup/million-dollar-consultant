---
okf_version: "0.1"
type: index
title: Contacts
description: 联系人实体页
timestamp: 2026-06-21T00:00:00Z
---

# Contacts

联系人实体页目录。包括 HR、猎头、部门负责人、决策者等。

## 内容

暂无联系人。摄入第一位联系人后将在此列出。

## 命名规范

- 文件名: `<联系人姓名>.md`（如 `lisa-hr.md`）
- frontmatter `type` 为 `contact`

## 模板

```yaml
---
type: contact
name: <联系人姓名>
role: <HR/猎头/部门负责人/其他>
company: [[公司名称]]
created: 2026-06-21T00:00:00Z
source: raw/conversations/<source-file>
---

# <联系人姓名>

## 基本信息

| 字段 | 内容 |
| :--- | :--- |
| 公司 | [[公司名称]] |
| 职位 | <职位名称> |
| 联系方式 | <手机/邮箱> |
| 对接偏好 | <沟通习惯、时段偏好> |

## 角色说明

<该联系人在招聘流程中的职责>

## 关联实体

- **代表公司**: [[公司名称]]
- **沟通记录**: [[queries/对话-xxx]]
- **对接候选人**: [[候选人A]] [[候选人B]]

## 交互历史

| 时间 | 事项 | 结果 |
| :--- | :--- | :--- |
| <YYYY-MM-DD> | <事项描述> | <结果> |
```

## 角色类型

| 角色 | 说明 |
| :--- | :--- |
| `hr` | 人力资源 |
| `headhunter` | 猎头顾问 |
| `hiring_manager` | 招聘经理 |
| `executive` | 高管 |
| `other` | 其他 |

## 关联更新

创建联系人页后需同步更新：
- 关联公司页的"联系人"列表
- 记录到 `log.md`