---
name: paper-summarize
description: Find, download, and summarize newest AI/LLM research papers in Chinese
category: research
inputs:
  - optional: query string, URL, or topic keyword
outputs:
  - notes/papers/YYYY/MM/YYYY-MM-DD-slug.md (Chinese summary)
  - notes/papers/YYYY/MM/pdf/YYYY-MM-DD-slug.pdf (downloaded PDF)
reads:
  - CLAUDE.md
  - templates/paper-summary.md
  - notes/papers/index.md
writes:
  - notes/papers/YYYY/MM/
  - notes/papers/YYYY/MM/pdf/
  - notes/papers/index.md
  - notes/papers/topics/{topic}.md
tools: [WebSearch, WebFetch, Write, Edit, Bash]
tags: [research, paper, discovery, batch, chinese]
composable_with: [paper-deep-dive, paper-search, daily-log]
---

Find and summarize the newest AI/LLM research papers.

## Arguments

$ARGUMENTS

- No arguments: search for the most notable AI/LLM papers from the last 3 days
- URL provided: summarize that specific paper
- Topic keyword provided (e.g., "RAG", "reasoning", "agents"): search for recent papers on that topic

## Process

1. **Search for papers**:
   - Use WebSearch to find recent papers on arXiv (cs.CL, cs.AI, cs.LG)
   - Check HuggingFace daily papers: https://huggingface.co/papers
   - If a URL was given, use WebFetch to retrieve that paper directly

2. **For each paper found** (up to 5 unless user specifies otherwise):
   - Use WebFetch to read the abstract and available content
   - For arXiv papers, fetch the abstract page: https://arxiv.org/abs/XXXX.XXXXX
   - If WebFetch fails on a URL, note it and continue with other papers

3. **Generate a structured summary** following the template at `templates/paper-summary.md`:
   - Title (keep English), authors, date, source URL
   - Topic/category tags
   - **All content sections must be written in Chinese (中文)**
   - **关键概念 section**: list key technical terms/concepts with brief Chinese explanations BEFORE the main content, so the reader has context
   - For every technical term on first use: keep English + add Chinese explanation in parentheses, e.g. "Mixture of Experts (MoE, 混合专家模型，将输入路由到不同的子网络处理)"
   - Do NOT assume the reader knows specialized terms - always provide enough context to understand
   - Relevance score (1-5) based on user's interests listed in CLAUDE.md

4. **Download the PDF** for each paper:
   - For arXiv papers: use Bash to run `curl -L -o "notes/papers/YYYY/MM/pdf/YYYY-MM-DD-slug.pdf" "https://arxiv.org/pdf/XXXX.XXXXX"`
   - For other sources: use Bash to run `curl -L -o "notes/papers/YYYY/MM/pdf/YYYY-MM-DD-slug.pdf" "{pdf_url}"`
   - Create the `notes/papers/YYYY/MM/pdf/` directory if it doesn't exist
   - If download fails, note it in the summary but continue the pipeline
   - Add the local PDF path to the summary frontmatter as `pdf: "pdf/YYYY-MM-DD-slug.pdf"`

5. **Save each summary** to `notes/papers/YYYY/MM/YYYY-MM-DD-slug.md`:
   - Create year/month directories if they don't exist
   - Slug: lowercase, hyphens, max 50 chars, derived from paper title

6. **Update indices**:
   - Append a row to the table in `notes/papers/index.md`
   - Create or update the relevant topic file(s) in `notes/papers/topics/{topic}.md`

7. **Display results** as an overview table:

| # | 标题 | 主题 | 相关度 | 核心发现 |
|---|------|------|--------|----------|
| 1 | ... | ... | X/5 | ... |

然后展示每篇论文的完整中文摘要。标注 PDF 下载状态（已下载/失败）。
