# Million Dollar Consultant

> AI-powered skill set for the full recruiting workflow

---

## Quick Start

1. Ensure the AI agent loads `AGENTS.md` for guiding principles
2. Populate `knowledge-base/` with your data (salary data reference: [salaryfly](https://salaryfly.com))
3. Type `@skill-name` to trigger a skill

---

## Installation

### OpenCode

OpenCode uses its own plugin install. Install separately even if you already use it in another harness.

Add to `opencode.json` (global or project-level):

```json
{
  "plugin": ["million-dollar-consultant@git+https://github.com/liukunup/million-dollar-consultant.git"]
}
```

Restart OpenCode. See `.opencode/INSTALL.md` or `docs/README.opencode.md` for details.

### Claude Code

```bash
# Claude Code expects skills under .claude/skills/
ln -s ../skills .claude/skills
```

Also symlink or copy `AGENTS.md` → `CLAUDE.md` if needed.

### Codex CLI

```bash
# Codex CLI supports .agents/skills/ path
ln -s ../skills .agents/skills
```

Codex CLI auto-loads `AGENTS.md` from the project root.

### Pi (Coding Agent)

```bash
ln -s ../skills .pi/skills
```

Pi auto-loads `AGENTS.md`; invoke skills via `/skill:name`.

### CherryStudio

**Method 1 (recommended)**: Tell the built-in Cherry Claw agent in conversation:
> "Please install the million-dollar-consultant skill pack"

**Method 2**: `Settings → Skills → Install from folder`, then select the `skills/` directory.

---

> **Tip**: Some tools expect skills in specific subdirectories; use `ln -s` to symlink without copying.

---

## Directory Structure

```
.
├── AGENTS.md                          # AI agent principles
├── knowledge-base/                    # Shared knowledge
│   ├── salary-benchmarks.md           # Salary, age & level benchmarks
│   └── competency-dictionary.md       # Competency dictionary
├── templates/                         # Output templates
│   ├── jd-breakdown-template.md       # JD breakdown report
│   ├── candidate-assessment-form.md   # Candidate assessment
│   ├── offer-negotiation-guide.md     # Offer negotiation guide
│   └── candidate-stewardship-plan.md  # Stewardship plan
└── skills/                            # Core skills
    ├── jd-generator
    ├── intake-analyzer
    ├── market-mapper
    ├── sourcing-scripter
    ├── interview-coach
    ├── offer-negotiatior
    ├── onboarding-pal
    ├── candidate-steward
    ├── multi-match
    ├── resume-optimizer
    ├── data-processor
    └── subtext-analysis
```

## Skills Overview

| Skill | Trigger | Phase |
| :--- | :--- | :--- |
| JD Generator | `@jd` | JD writing |
| Intake Analyzer | `@analyze` | Requirement analysis |
| Market Mapper | `@map` | Sourcing strategy |
| Sourcing Scripter | `@source` | Sourcing execution |
| Interview Coach | `@interview` / `@assess` | Interview & assessment |
| Offer Negotiator | `@offer` | Offer negotiation |
| Onboarding Pal | `@onboard` | Onboarding & retention |
| Candidate Steward | `@steward` | Long-term stewardship |
| Multi-Match | `@match` | Referral & matching |
| Resume Optimizer | `@resume` / `@cv` | Resume optimization |
| Data Processor | `@data` / `@report` | Data processing |
| Subtext Analysis | `@subtext` | Communication analysis |

## Workflow

```
No JD → JD Generator
    ↓
JD input
    ↓
Intake Analysis
    ↓
Market Mapping / Sourcing Scripts (with channel outreach)
    ↓
Interview Process → Interview Coach → Resume Optimizer
    ↓
┌── Pass → Offer Negotiation
│           ↓
│    ┌── Accept → Onboarding → Resign/Pass → Stewardship
│    └── Decline → Stewardship
└── Mismatch → Multi-Match → Same/Cross client → Stewardship / Re-interview

Cross-phase utilities:
  Subtext Analysis ← conversation/JD/feedback
  Data Processor ← data aggregation/reporting/formatting
```

## Design Principles

- **Humble**: Suggestions, not absolutes — encourage review
- **Professional**: Ethical, structured, confidential
- **Persistent**: Convert every "no" into a next connection

## Level Adaptation

| Level | Style | Details |
| :--- | :--- | :--- |
| Junior | Step-by-step SOP | Scripts & checklists |
| Mid | Reference check | Key points & blind spots |
| Senior | Strategic insight | Market intel & risk foresight |

## Knowledge Base

- `knowledge-base/salary-benchmarks.md` — Salary, age & level benchmarks (populate via [salaryfly](https://salaryfly.com))
- `knowledge-base/competency-dictionary.md` — Competency dictionary with verifiable behaviors

## License

See [LICENSE](LICENSE).
