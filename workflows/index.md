# Workflows Index

Predefined composable workflows that chain multiple skills together.
Workflows are inspired by the "Stage 3" skill composition pattern from the Externalization in LLM Agents paper (2026-04-09).

## Available Workflows

| Name | Description | Steps |
|------|-------------|-------|
| [morning](morning.md) | 早晨例行 - 上下文 + 论文 + 日志 | daily-context -> paper-summarize -> daily-log |
| [paper-review](paper-review.md) | 深度论文研读 | paper-summarize -> paper-deep-dive -> daily-log |
| [weekly-wrap](weekly-wrap.md) | 周末总结 | daily-review(week) -> daily-log |
| [tts-scan](tts-scan.md) | TTS 模型扫描 (for user project) | model-track(tts) -> model-compare -> daily-log |

## Usage

```
/workflow {name}           # run a workflow
/workflow list             # list all workflows
/workflow morning          # e.g., run the morning routine
```

## Adding New Workflows

Create a new file `workflows/{name}.md` with frontmatter:

```yaml
---
name: workflow-name
description: What this workflow does
steps:
  - skill: command-name
    args: "arguments string"
    description: What this step does
---
```

Each step invokes a command from `.claude/commands/`. Steps run in sequence.
