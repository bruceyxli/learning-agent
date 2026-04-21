# Tracking Subagent - Daily Logs & Reviews

Read this file when executing any tracking skill (`daily-log`, `daily-review`).

## Output Language

All output in **Chinese**.

## Folder Layout

```
notes/daily/
├── index.md               # Recent entries index
├── YYYY/MM/
│   └── YYYY-MM-DD.md      # Daily log files
└── weekly/
    └── YYYY-WXX.md        # Weekly summaries
```

## Project Tags

Auto-detect from entry content:
- `#project` — Main project (see notes/_config/profile.md)
- `#coursework` — CS 164, CS 186, homework, assignments
- `#research` — Paper reading, research, arXiv
- `#betaagent` — Agent system work
- `#personal` — Everything else

## Cross-References

- When user mentions reading a paper, check `notes/papers/` for matching summary and link
- When user mentions coursework, link to relevant `notes/courses/` lecture
