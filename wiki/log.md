# 知识库变更日志

> 记录所有实体页的创建、修改、关联更新。

---

## 更新记录格式

```markdown
## YYYY-MM-DD

### 新增
- [[entities/candidates/xxx]] — 创建候选人页，来源：raw/resumes/xxx.pdf
- [[entities/companies/xxx]] — 创建公司页，来源：raw/companies/xxx.md

### 修改
- [[entities/candidates/xxx]] — 更新经历时间线，补充xxx公司经历
- [[entities/companies/xxx]] — 更新开放职位列表，新增JD关联

### 关联更新
- [[entities/companies/字节跳动]] — 添加候选人[[候选人A]]到"面试过候选人"列表
- [[entities/candidates/候选人B]] — 添加曾任职公司[[公司X]]

### 删除
- [[entities/candidates/xxx]] — 因候选人要求删除个人资料
```

## 2026-06-21

### 完善

- `wiki/index.md` — 完善主索引页，添加原始资料层、实体页、概念页、对比分析、查询页的目录导航
- `wiki/concepts/index.md` — 完善概念页索引，定义标签体系、命名规范、模板示例
- `wiki/comparisons/index.md` — 完善对比页索引，添加候选人、公司、Offer 对比模板
- `wiki/queries/index.md` — 完善查询页索引，添加 FAQ、薪资谈判等问答沉淀规范
- `wiki/entities/candidates/index.md` — 完善候选人索引，添加候选人模板、状态说明
- `wiki/entities/companies/index.md` — 完善公司索引，添加公司模板、公司类型分类
- `wiki/entities/contacts/index.md` — 完善联系人索引，添加联系人模板、角色类型
- `wiki/raw/resumes/index.md` — 完善简历原始材料索引，定义摄入流程和命名规范
- `wiki/raw/jds/index.md` — 完善 JD 原始材料索引，定义摄入流程和命名规范
- `wiki/raw/companies/index.md` — 完善公司原始材料索引，定义摄入流程和命名规范
- `wiki/raw/conversations/index.md` — 完善沟通记录索引，添加隐私保护提示

### 参考来源

- 参考 [llm-wiki](https://github.com/liukunup/llm-wiki) 的目录结构和索引页规范

---

## 历史记录

<!-- 以下为初始化记录 -->

## 2024-06-21

### 新增

- `wiki/AGENT.md` — AI 摄入协议初始化，定义原始材料解析规则、实体页规范、双向链接维护机制
- `wiki/CLAUDE.md` — 软链接到 AGENT.md，供 Claude 使用

### 系统初始化

- 创建目录结构：raw/{resumes,jds,companies,conversations,assets}
- 创建实体目录：entities/{candidates,companies,contacts}
- 创建概念对比查询目录：concepts/、comparisons/、queries/

---

> 每条变更须包含：时间、操作类型、涉及实体、变更说明。
> 遵循原则：**可追溯**、**最小变更**、**双向同步**。