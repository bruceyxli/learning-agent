---
name: daily-review
description: Review progress across projects and generate weekly/monthly Chinese summaries
category: tracking
inputs:
  - optional: "today" | "week" | "month" | "project {name}"
outputs:
  - notes/daily/weekly/YYYY-WXX.md (for weekly reviews)
  - displayed summary
reads:
  - notes/daily/YYYY/MM/*.md
  - notes/daily/weekly/*.md
  - notes/papers/index.md (cross-reference)
  - templates/weekly-summary.md
writes:
  - notes/daily/weekly/
tools: [Read, Write, Glob]
tags: [tracking, review, analytics, chinese]
composable_with: [daily-context, daily-log]
---

Review recent progress across all projects and generate insights.

## Arguments

$ARGUMENTS

- `today` (default) - summarize today's log
- `week` - generate a weekly summary
- `month` - generate a monthly overview
- `project {name}` / `project coursework` / etc. - filter by project tag
- No arguments - defaults to `today`

## Process

1. **Read relevant daily logs** from `notes/daily/YYYY/MM/`
   - For `today`: read today's file
   - For `week`: read last 7 days of logs
   - For `month`: read all logs in the current month
   - For `project X`: read all logs and filter entries by tag

2. **Aggregate by project tag**: Group entries by #project, #coursework, #research, etc.

3. **生成中文总结**:
   - 每个项目的主要成果
   - 未解决的阻碍
   - 观察到的模式 (例如 "这周大部分时间花在了某个项目上")
   - 这段时间读的论文 (与 `notes/papers/` 交叉引用)

4. **周回顾**: 创建/更新 `notes/daily/weekly/YYYY-WXX.md`，使用 `templates/weekly-summary.md` 模板

5. **用中文展示**总结给用户
