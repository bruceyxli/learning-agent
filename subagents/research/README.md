# Research Subagent - Papers & Models

Read this file when executing any research skill (`paper-summarize`, `paper-search`, `paper-deep-dive`, `model-track`, `model-compare`).

## Output Language

All output MUST be in **Chinese**. Technical terms keep English with Chinese explanation on first use:
- "使用了 Retrieval-Augmented Generation (RAG, 检索增强生成) 技术"
- "支持 zero-shot TTS (零样本语音合成)"
- "采用了 KV-cache (键值缓存) 优化"

## Folder Layout

```
notes/papers/
├── index.md               # Master paper index
├── topics/                # Topic-based indices (agents.md, tts.md, etc.)
├── YYYY/MM/
│   ├── YYYY-MM-DD-slug.md # Paper summaries
│   └── pdf/               # Downloaded PDFs

notes/models/
├── index.md               # Model tracking index
└── {model-slug}.md        # Individual model reports
```

## Paper Frontmatter Schema

```yaml
title: "Paper Title"
authors: "Author1, Author2"
date: "YYYY-MM-DD"
url: "https://..."
arxiv_id: "XXXX.XXXXX"
pdf: "pdf/YYYY-MM-DD-slug.pdf"
topics: [topic1, topic2]
relevance: 1-5
summarized: "YYYY-MM-DD"
```

Slug format: lowercase hyphenated title, max 50 chars.

Every paper summary must include:
- Online link (arXiv, HuggingFace, etc.)
- Local PDF relative path

## Paper Sources (priority order)

1. **arXiv** - cs.CL, cs.AI, cs.LG (last 7 days)
2. **HuggingFace Daily Papers** - huggingface.co/papers
3. **Semantic Scholar** - trending in AI/ML
4. **User-provided URLs**

## Model Sources & Trust Tiers

Sources (priority): HuggingFace > GitHub repos > Official blogs > arXiv > Community

Trust tiers:
1. **Official** (highest): org repo, blog, paper
2. **Community verified**: independent benchmarks, reputable tech blogs
3. **Community claims**: forum posts, tweets
4. **Rumor** (lowest): unverified leaks

## Key TTS Capabilities to Track

Streaming output, vLLM deployment, voice cloning, zero-shot TTS, multi-language, real-time factor, open weights

See `notes/_config/profile.md` for project-specific deployment requirements.

## User Context

Read `notes/_config/profile.md` for personal context (projects, goals, university).
