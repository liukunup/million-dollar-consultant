# Installing Million Dollar Consultant for OpenCode

## Prerequisites

- [OpenCode.ai](https://opencode.ai) installed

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

Each skill is triggered by its `@name` command:

| Trigger | Skill |
| :--- | :--- |
| `@analyze` | 需求解码专家 — JD breakdown & profile mapping |
| `@map` | 市场地图绘制者 — Market mapping & outreach strategy |
| `@source` | 寻才脚本生成器 — Sourcing script generation |
| `@interview` / `@assess` | 面试教练与评估师 — Interview coaching & assessment |
| `@offer` | Offer谈判与风险控制官 — Offer negotiation & risk control |
| `@onboard` | 入职与保温伙伴 — Onboarding & retention |
| `@steward` | 人才关系维护与再激活专家 — Long-term stewardship |
| `@match` | 快速转介与多岗位匹配官 — Multi-match & referral |
| `@jd` | JD 生成器 — JD generation |

## Updating

OpenCode installs through a git-backed package spec. To update, clear OpenCode's package cache or reinstall the plugin.

To pin a specific version:

```json
{
  "plugin": ["million-dollar-consultant@git+https://github.com/liukunup/million-dollar-consultant.git#v1.0.0"]
}
```

## Troubleshooting

### Plugin not loading

1. Check logs: `opencode run --print-logs "hello" 2>&1 | grep -i million-dollar`
2. Verify the plugin line in your `opencode.json`
3. Make sure you're running a recent version of OpenCode

### Skills not found

1. Use `skill` tool to list what's discovered
2. Check that the plugin is loading (see above)
3. Each skill needs a `SKILL.md` file with valid YAML frontmatter

## Getting Help

- Report issues: https://github.com/liukunup/million-dollar-consultant/issues
- Main documentation: https://github.com/liukunup/million-dollar-consultant
- OpenCode docs: https://opencode.ai/docs/
