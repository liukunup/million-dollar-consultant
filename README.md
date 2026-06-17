# Million Dollar Consultant

> 覆盖猎头全工作流的 AI 技能集合 | AI-powered skill set for the full recruiting workflow

---

## 快速开始 | Quick Start

1. 确保 AI 代理加载 `AGENTS.md` 获取总体指导原则 | Ensure the AI agent loads `AGENTS.md` for guiding principles
2. 填充 `knowledge-base/` 中的数据（薪资可参考 [salaryfly](https://salaryfly.com)）| Populate `knowledge-base/` with your data
3. 对话中输入 `@技能名` 触发对应 skill | Type `@skill-name` to trigger a skill

---

## 在各工具中安装使用 | Installation

### OpenCode

项目已原生适配，OpenCode 自动发现 `AGENTS.md` 和 `skills/` 下的 `SKILL.md`，无需额外配置。

Natively supported. OpenCode auto-discovers `AGENTS.md` and `skills/` — no setup needed.

### Claude Code

```bash
# Claude Code 需要 .claude/skills/ 路径
ln -s ../skills .claude/skills
```

Also symlink or copy `AGENTS.md` → `CLAUDE.md` if needed.

### Codex CLI

```bash
# Codex CLI 支持 .agents/skills/ 路径
ln -s ../skills .agents/skills
```

Codex CLI 自动加载根目录 `AGENTS.md`。

### Pi (Coding Agent)

```bash
ln -s ../skills .pi/skills
```

Pi 自动加载 `AGENTS.md`，技能通过 `/skill:name` 调用。

### CherryStudio

设置 → 技能管理 → 导入技能目录 → 选择本项目的 `skills/` 目录。

Settings → Skill Manager → Import → select `skills/` directory.

---

> **提示**：部分工具要求 skills 位于特定子目录，用 `ln -s` 创建软链接即可复用同一份 `skills/`。
> **Tip**: Some tools expect skills in specific subdirectories; use `ln -s` to symlink without copying.

---

## 目录结构 | Directory Structure

```
.
├── AGENTS.md                          # AI 代理指导原则 | AI agent principles
├── knowledge-base/                    # 共享知识库 | Shared knowledge
│   ├── salary-benchmarks.md           # 薪资/年龄/职级基准 | Salary benchmarks
│   └── competency-dictionary.md       # 胜任力词库 | Competency dictionary
├── templates/                         # 输出模板 | Output templates
│   ├── jd-breakdown-template.md       # 需求分析报告 | JD breakdown report
│   ├── candidate-assessment-form.md   # 候选人评估 | Candidate assessment
│   ├── offer-negotiation-guide.md     # Offer 谈判策略 | Offer negotiation guide
│   └── candidate-stewardship-plan.md  # 关系维护计划 | Stewardship plan
└── skills/                            # 核心技能 | Core skills
    ├── 01-intake-analyzer             # 需求解码专家
    ├── 02-market-mapper               # 市场地图绘制者
    ├── 03-sourcing-scripter           # 寻才脚本生成器
    ├── 04-interview-coach             # 面试教练与评估师
    ├── 05-offer-negotiatior           # Offer谈判与风险控制官
    ├── 06-onboarding-pal              # 入职与保温伙伴
    ├── 07-candidate-steward           # 人才关系维护与再激活专家
    ├── 08-multi-match                 # 快速转介与多岗位匹配官
    └── 00-jd-generator                # JD 生成器
```

## 技能一览 | Skills Overview

| 技能 Skill | 触发 Trigger | 阶段 Phase |
| :--- | :--- | :--- |
| 需求解码专家 Intake Analyzer | `@analyze` | 需求分析 Requirement analysis |
| 市场地图绘制者 Market Mapper | `@map` | 寻访策略 Sourcing strategy |
| 寻才脚本生成器 Sourcing Scripter | `@source` | 寻访执行 Sourcing execution |
| 面试教练与评估师 Interview Coach | `@interview` / `@assess` | 面试评估 Interview & assessment |
| Offer谈判与风险控制官 Offer Negotiator | `@offer` | Offer 谈判 Offer negotiation |
| 入职与保温伙伴 Onboarding Pal | `@onboard` | 入职跟进 Onboarding & retention |
| 人才关系维护与再激活专家 Candidate Steward | `@steward` | 长期维护 Long-term stewardship |
| 快速转介与多岗位匹配官 Multi-Match | `@match` | 转介匹配 Referral & matching |
| JD 生成器 JD Generator | `@jd` | JD 撰写 JD writing |

## 全流程协作 | Workflow

```
客户无 JD → 00 JD生成 / JD Generation
    ↓
JD 输入 / JD input
    ↓
01 需求解码 / Intake Analysis
    ↓
02 市场地图 / 03 寻才话术（含渠道触达策略）
Market Mapping & Sourcing Scripts (with channel outreach)
    ↓
面试流程 / Interview Process → 04 面试评估 / Interview Coach
    ↓
┌── 通过 / Pass → 05 Offer谈判 / Offer Negotiation
│                    ↓
│         ┌── 接受 / Accept → 06 入职保温 / Onboarding → 转正或离职 → 07 关系维护
│         └── 拒签 / Decline → 07 关系维护 / Stewardship
└── 不匹配 / Mismatch → 08 转介 / Multi-Match → 同客户/跨客户 → 07/重新面试
```

## 设计原则 | Design Principles

- **谦逊 Humble**: 输出以建议和参考为主，鼓励复核 | Suggestions, not absolutes
- **职业化 Professional**: 遵循行业伦理，格式统一、保密 | Ethical, structured, confidential
- **意志坚定 Persistent**: 非成功节点主动引导维护或转介 | Convert every "no" into a next connection

## 初中高级猎头适配 | Level Adaptation

| 层级 Level | 输出风格 Style | 说明 Details |
| :--- | :--- | :--- |
| 初级 Junior | SOP 式详细指令 Step-by-step SOP | 附带话术模板和检查清单 Scripts & checklists |
| 中级 Mid | 参考校验式输出 Reference check | 要点清单和盲点提示 Key points & blind spots |
| 高级 Senior | 战略洞察式输出 Strategic insight | 市场洞察和风险预判 Market intel & risk foresight |

## 知识库 | Knowledge Base

- `knowledge-base/salary-benchmarks.md` — 薪资/年龄/职级基准（参考 [salaryfly](https://salaryfly.com) 填充）| Salary, age & level benchmarks
- `knowledge-base/competency-dictionary.md` — 胜任力词库及面试可验证行为指标 | Competency dictionary with verifiable behaviors

## 许可 | License

详见 [LICENSE](LICENSE)。