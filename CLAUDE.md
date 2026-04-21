# Learning Agent

Personal knowledge management system — course learning, paper reading, and daily tracking.

## User Context

Read `notes/_config/profile.md` for personal context (projects, goals, university).

## Architecture

Four-layer externalization framework (Memory → Skills → Protocols → Harness):

| Layer | Implementation |
|-------|---------------|
| **Memory** | `notes/` — courses, papers, models, daily logs |
| **Skills** | `subagents/` — domain-specific skill definitions |
| **Protocols** | This file + `subagents/*/README.md` |
| **Harness** | Claude Code (tool execution, permissions) |

**Progressive disclosure**: This file is the routing table. For domain-specific rules, read the relevant `subagents/{domain}/README.md` on demand.

## Output Language

- **Tutor skills**: English with Chinese key terms (e.g., "action potential (动作电位)")
- **Research/tracking skills**: Chinese with English technical terms on first use
- All quiz answers and paper summaries in Chinese

## Folder Structure

```
Learning/
├── CLAUDE.md                    # This file (orchestrator)
├── subagents/                   # Skill definitions (Layer 2 detail)
│   ├── tutor/                   # Course learning: note, quiz, add-course
│   ├── research/                # Papers & models: paper-summarize, paper-search, paper-deep-dive, model-track, model-compare
│   └── tracking/                # Daily logs: daily-log, daily-review
├── notes/                       # ALL content (private repo)
│   ├── _config/                 # profile.md, {COURSE}.md overrides
│   ├── courses/{COURSE}/        # lectures/, materials/, quizzes/, cheatsheets/
│   ├── papers/                  # YYYY/MM/ summaries + topics/ indices
│   ├── models/                  # Model tracking reports
│   └── daily/                   # YYYY/MM/ logs + weekly/ summaries
├── workflows/                   # Composable pipelines
└── templates/                   # Output templates
```

## Agent Index

| Command | Domain | Description |
|---------|--------|-------------|
| `/note` | tutor | Generate lecture note from slides PDF |
| `/quiz` | tutor | Generate quiz for a lecture |
| `/add-course` | tutor | Scaffold a new course |
| `/paper-summarize` | research | Find & summarize new AI papers |
| `/paper-search` | research | Search saved papers |
| `/paper-deep-dive` | research | In-depth analysis of one paper |
| `/model-track` | research | Track TTS/LLM models |
| `/model-compare` | research | Compare models side-by-side |
| `/daily-log` | tracking | Record daily progress |
| `/daily-review` | tracking | Review progress (today/week/month) |
| `/workflow` | orchestration | Run a composable pipeline |

For skill details → `subagents/{domain}/README.md`
For machine-readable discovery → `.claude/skills-registry.md`
For composable pipelines → `workflows/index.md`

## Interactive Commands

| Command | Action |
|---------|--------|
| `学习 [course] [Lecture X]` | Section-by-section lecture walkthrough |
| `笔记 [course] [Lecture X]` | Generate note file (= `/note`) |
| `quiz [course] [Lecture X]` | Generate quiz (= `/quiz`) |
| `解释 [concept]` | Deep-dive explanation |
| `对比 [A] vs [B]` | Compare two concepts |

When these are triggered, read `subagents/tutor/README.md` for full teaching instructions.

## Skill Composition

- Skills have YAML frontmatter declaring `reads`, `writes`, `composable_with`
- A skill may ONLY write to paths in its `writes` field
- Workflows chain skills: see `workflows/*.md`
- On failure, announce in Chinese and ask whether to continue or abort

## Learning Principles

1. **Active learning** — guide, don't give answers directly
2. **Spaced repetition** — review at 1-3-7-14 day intervals
3. **Association** — connect new knowledge to existing concepts
4. **Output test** — explain in your own words = true understanding
