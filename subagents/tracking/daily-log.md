---
name: daily-log
description: Record daily progress with auto-tagged entries in Chinese
category: tracking
inputs:
  - optional: free-text entry describing what you did
outputs:
  - notes/daily/YYYY/MM/YYYY-MM-DD.md (create or append)
  - updates notes/daily/index.md
reads:
  - templates/daily-log.md
  - notes/daily/YYYY/MM/YYYY-MM-DD.md (if exists)
  - CLAUDE.md (for project tags)
  - notes/papers/index.md (for cross-reference)
writes:
  - notes/daily/YYYY/MM/
  - notes/daily/index.md
tools: [Read, Write, Edit]
tags: [tracking, daily, personal, chinese]
composable_with: [daily-context, daily-review, paper-summarize]
---

Record what you did today. Maintains a daily progress log across all projects.

## Arguments

$ARGUMENTS

- With arguments: append those notes as a new timestamped entry to today's log
- No arguments: interactively ask what the user worked on today

## Process

1. **Determine today's file**: `notes/daily/YYYY/MM/YYYY-MM-DD.md`
   - Create year/month directories if they don't exist

2. **If the file exists**: Read it, then append a new entry under the Log section
   **If the file doesn't exist**: Create it using the template at `templates/daily-log.md`, filling in today's date

3. **If arguments were provided**:
   - Add them as a new entry with the current time
   - Auto-detect the project tag based on keywords:
     - Mentions of main project keywords (read notes/_config/profile.md) -> `#project`
     - Mentions of courses, homework, assignment -> `#coursework`
     - Mentions of paper, reading, research, arXiv -> `#research`
     - Mentions of agent system, commands -> `#agent`
     - Otherwise -> `#personal`

4. **If no arguments**: Ask the user:
   - What did you work on today?
   - Any blockers or issues?
   - What's planned for tomorrow?
   - Any links or references to save?

5. **Cross-reference**: If the user mentions reading a paper, check `notes/papers/` for a matching summary and link to it

6. **Update `notes/daily/index.md`**: Add or update today's row in the table

7. **Confirm**: Show the entry that was added
