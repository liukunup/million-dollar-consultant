# 百万顾问 智能技能包

> 覆盖猎头顾问全工作流的 AI Skill 集合

## 快速开始

1. 确保 AI 代理加载 `AGENTS.md` 获取总体指导原则
2. 填充 `knowledge-base/` 中的数据（薪资可参考 [salaryfly](https://salaryfly.com)）
3. 对话中输入 `@技能名` 触发对应 skill

## 安装说明

### Cherry Studio

**方式一（推荐）**：在对话中对 Cherry Claw 说：
> "请帮我安装 million-dollar-consultant 技能包"

**方式二**：`设置 → 技能 → 从文件夹安装`，选择本项目的 `skills/` 目录。

> **提示**：部分工具要求 skills 位于特定子目录，用 `ln -s` 创建软链接即可复用同一份 `skills/`。

### Hermes Agent

### OpenClaw

### OpenCode

OpenCode 使用自身插件机制管理 skill。**如果在其他工具中已安装，仍需为 OpenCode 单独安装。**

在 `opencode.json` 中添加插件：

```json
{
  "plugin": ["million-dollar-consultant@git+https://github.com/liukunup/million-dollar-consultant.git"]
}
```

重启 OpenCode 即可。查看 `.opencode/INSTALL.md` 或 `docs/README.opencode.md` 获取详细说明。

### Claude Code

```bash
ln -s ../skills .claude/skills
```

如需同时加载 `AGENTS.md`，可创建软链接或复制为 `CLAUDE.md`。

## 目录结构

```
.
├── AGENTS.md                          # AI 代理指导原则
├── knowledge-base/                    # 共享知识库
│   ├── salary-benchmarks.md           # 薪资/年龄/职级基准
│   └── competency-dictionary.md       # 胜任力词库
├── templates/                         # 输出模板
│   ├── jd-breakdown-template.md       # 需求分析报告
│   ├── candidate-assessment-form.md   # 候选人评估
│   ├── offer-negotiation-guide.md     # Offer 谈判策略
│   └── candidate-stewardship-plan.md  # 关系维护计划
└── skills/                            # 核心技能
    ├── jd-generator                   # JD 生成器
    ├── intake-analyzer                # 需求解码专家
    ├── market-mapper                  # 市场地图绘制者
    ├── sourcing-scripter              # 寻才脚本生成器
    ├── interview-coach                # 面试教练与评估师
    ├── offer-negotiatior              # Offer谈判与风险控制官
    ├── onboarding-pal                 # 入职与保温伙伴
    ├── candidate-steward              # 人才关系维护与再激活专家
    ├── multi-match                    # 快速转介与多岗位匹配官
    ├── resume-optimizer               # 简历优化
    ├── data-processor                 # 数据处理
    └── subtext-analysis               # 话外音分析
```

## 技能一览

| 技能 | 触发 | 阶段 |
| :--- | :--- | :--- |
| JD 生成器 | `@jd` | JD 撰写 |
| 需求解码专家 | `@analyze` | 需求分析 |
| 市场地图绘制者 | `@map` | 寻访策略 |
| 寻才脚本生成器 | `@source` | 寻访执行 |
| 面试教练与评估师 | `@interview` / `@assess` | 面试评估 |
| Offer谈判与风险控制官 | `@offer` | Offer 谈判 |
| 入职与保温伙伴 | `@onboard` | 入职跟进 |
| 人才关系维护与再激活专家 | `@steward` | 长期维护 |
| 快速转介与多岗位匹配官 | `@match` | 转介匹配 |
| 简历优化 | `@resume` / `@cv` | 简历优化 |
| 数据处理 | `@data` / `@report` | 数据处理 |
| 话外音分析 | `@undertone` / `@subtext` | 沟通分析 |

## 全流程协作

```
客户无 JD → JD 生成器
    ↓
JD 输入
    ↓
需求解码
    ↓
市场地图 / 寻才脚本（含渠道触达策略）
    ↓
面试流程 → 面试评估 → 简历优化
    ↓
┌── 通过 → Offer谈判
│          ↓
│   ┌── 接受 → 入职保温 → 转正或离职 → 关系维护
│   └── 拒签 → 关系维护
└── 不匹配 → 快速转介 → 同客户/跨客户 → 关系维护 / 重新面试

全流程可调用：
  话外音分析 ← 沟通记录/JD/反馈
  数据处理 ← 数据汇总/上报/格式化
```

## 设计原则

- **谦逊**: 输出以建议和参考为主，鼓励复核
- **职业化**: 遵循行业伦理，格式统一、保密
- **意志坚定**: 非成功节点主动引导维护或转介

## 经验适配

| 层级 | 输出风格 | 说明 |
| :--- | :--- | :--- |
| 初级 | SOP 式详细指令 | 附带话术模板和检查清单 |
| 中级 | 参考校验式输出 | 要点清单和盲点提示 |
| 高级 | 战略洞察式输出 | 市场洞察和风险预判 |

## 知识库

- `knowledge-base/salary-benchmarks.md` — 薪资/年龄/职级基准（参考 [salaryfly](https://salaryfly.com) 填充）
- `knowledge-base/competency-dictionary.md` — 胜任力词库及面试可验证行为指标

## 许可

详见 [LICENSE](LICENSE)。