# Million Dollar Consultant for OpenCode

Complete guide for using the Million Dollar Consultant recruiting skill set with [OpenCode.ai](https://opencode.ai).

## Installation

Add million-dollar-consultant to the `plugin` array in your `opencode.json` (global or project-level):

```json
{
  "plugin": ["million-dollar-consultant@git+https://github.com/liukunup/million-dollar-consultant.git"]
}
```

Restart OpenCode. The plugin installs through OpenCode's plugin manager and registers all recruiting skills.

Verify by trying: `@analyze` or any skill trigger.

OpenCode uses its own plugin install. If you also use Claude Code, Codex, or another harness, install separately for each one.

## Usage

### Loading a Skill

Each skill is triggered by its `@name` command in conversation:

| Trigger | Skill | Phase |
| :--- | :--- | :--- |
| `@jd` | JD 生成器 — JD Generator | JD writing |
| `@analyze` | 需求解码专家 — Intake Analyzer | Requirement analysis |
| `@map` | 市场地图绘制者 — Market Mapper | Sourcing strategy |
| `@source` | 寻才脚本生成器 — Sourcing Scripter | Sourcing execution |
| `@interview` / `@assess` | 面试教练与评估师 — Interview Coach | Interview & assessment |
| `@offer` | Offer谈判与风险控制官 — Offer Negotiator | Offer negotiation |
| `@onboard` | 入职与保温伙伴 — Onboarding Pal | Onboarding & retention |
| `@steward` | 人才关系维护与再激活专家 — Candidate Steward | Long-term stewardship |
| `@match` | 快速转介与多岗位匹配官 — Multi-Match | Referral & matching |

### Workflow

```
客户无 JD → @jd
    ↓
JD 输入 → @analyze
    ↓
@map / @source
    ↓
面试流程 → @interview / @assess
    ↓
┌── 通过 → @offer
│          ↓
│   ┌── 接受 → @onboard → 转正/离职 → @steward
│   └── 拒签 → @steward
└── 不匹配 → @match → 同客户/跨客户 → @steward / 重新面试
```

## How It Works

The plugin registers the skills directory via the `config` hook, so OpenCode discovers all recruiting skills without symlinks or manual config.

### Guiding Principles

The project follows three core principles defined in `AGENTS.md`:

1. **谦逊 Humble** — Suggestions, not absolutes; encourage复核
2. **职业化 Professional** — Ethical, structured, confidential
3. **意志坚定 Persistent** — Convert every "no" into a next connection

### Level Adaptation

| Level | Style |
| :--- | :--- |
| 初级 Junior | Step-by-step SOP with scripts & checklists |
| 中级 Mid | Reference check with key points & blind spots |
| 高级 Senior | Strategic insight with market intel & risk foresight |

## Knowledge Base

- `knowledge-base/salary-benchmarks.md` — Salary, age & level benchmarks
- `knowledge-base/competency-dictionary.md` — Competency dictionary with verifiable behaviors

## Templates

- `templates/jd-breakdown-template.md`
- `templates/candidate-assessment-form.md`
- `templates/offer-negotiation-guide.md`
- `templates/candidate-stewardship-plan.md`

## Troubleshooting

### Plugin not loading

1. Check OpenCode logs: `opencode run --print-logs "hello" 2>&1 | grep -i million-dollar`
2. Verify the plugin line in your `opencode.json` is correct
3. Make sure you're running a recent version of OpenCode

### Skills not found

1. Use OpenCode's `skill` tool to list available skills
2. Check that the plugin is loading (see above)
3. Each skill needs a `SKILL.md` file with valid YAML frontmatter

## Getting Help

- Report issues: https://github.com/liukunup/million-dollar-consultant/issues
- Main documentation: https://github.com/liukunup/million-dollar-consultant
- OpenCode docs: https://opencode.ai/docs/
