---
name: paper-search
description: Search saved paper summaries by topic, date, or keyword
category: research
inputs:
  - optional: topic, date range, or keyword
outputs:
  - displayed table of matching papers
reads:
  - notes/papers/index.md
  - notes/papers/topics/*.md
  - notes/papers/YYYY/MM/*.md
writes: []
tools: [Read, Grep, Glob]
tags: [research, paper, search, retrieval]
composable_with: [paper-deep-dive]
---

Search previously summarized papers by topic, date range, or keyword.

## Arguments

$ARGUMENTS

Examples:
- `RAG` - find all papers tagged with RAG
- `2026-04` - find all papers from April 2026
- `attention mechanism` - full-text search across summaries
- No arguments - show the full notes/papers/index.md

## Process

1. If a topic is given, check `notes/papers/topics/{topic}.md` first for a curated list
2. Search `notes/papers/index.md` for matching entries
3. If searching by keyword, use Grep across all files in `notes/papers/` for matches
4. If searching by date, filter the index table by date column

## Output

Display results as a table:

| Date | Title | Topics | Relevance | File |
|------|-------|--------|-----------|------|
| ... | ... | ... | X/5 | [link](path) |

Ask if the user wants to deep-dive into any specific paper.
