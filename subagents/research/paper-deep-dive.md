---
name: paper-deep-dive
description: In-depth Chinese analysis of a specific paper with methodology breakdown and context
category: research
inputs:
  - required: paper path, URL, or topic keyword
outputs:
  - appends "深度分析" section to existing paper summary file
reads:
  - CLAUDE.md
  - notes/papers/YYYY/MM/*.md
  - notes/papers/topics/*.md
writes:
  - notes/papers/YYYY/MM/*.md (append only)
tools: [Read, WebFetch, Edit, Grep]
tags: [research, paper, analysis, chinese]
composable_with: [paper-summarize, paper-search]
---

Go in depth on a specific paper - read the full content and provide detailed analysis.

## Arguments

$ARGUMENTS

Accepts:
- A paper filename or path from `notes/papers/` (e.g., `notes/papers/2026/04/2026-04-10-colbert-v3.md`)
- A URL to a paper (arXiv, conference page, etc.)
- A topic keyword - will pick the highest-relevance paper on that topic

## Process

1. **Locate the paper**:
   - If a path is given, read the existing summary from `notes/papers/`
   - If a URL is given, use WebFetch to read the full paper content
   - If a topic is given, find the highest-relevance paper in `notes/papers/topics/{topic}.md`

2. **Fetch full content**: Use WebFetch on the paper URL
   - Prefer arXiv HTML version: `https://arxiv.org/html/XXXX.XXXXX`
   - Fall back to abstract page if HTML isn't available

3. **Provide deep analysis (全部用中文输出)**:
   - 详细的方法论分解 - 每个步骤做了什么，为什么这样做
   - 架构描述 - 用文字描述每个组件的作用
   - 数学公式用通俗中文解释 - 不只是翻译符号，要解释直觉含义
   - 与相关工作的对比
   - 局限性和开放问题
   - 与用户工作的关联 (用户项目、课程 - 参见 CLAUDE.md)
   - 潜在应用和后续方向
   - **所有技术术语首次出现时保留英文并加中文解释**
   - **对于论文中提到的前置知识（如某个经典方法、某个数据集），也要简要解释其背景**

4. **Update the summary file**: Append a `## 深度分析` section to the existing paper summary file

5. **Suggest follow-ups**: 推荐相关论文和值得探索的方向
