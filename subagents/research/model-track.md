---
name: model-track
description: Track newest TTS/LLM models with capability matrix and source verification in Chinese
category: research
inputs:
  - optional: "tts" | "llm" | model name | URL | "update"
outputs:
  - notes/models/{model-slug}.md (Chinese report)
  - updates notes/models/index.md
reads:
  - CLAUDE.md
  - templates/model-report.md
  - notes/models/*.md (for "update" mode)
writes:
  - notes/models/
  - notes/models/index.md
tools: [WebSearch, WebFetch, Write, Edit, Read]
tags: [research, model, tracking, tts, llm, chinese, verification]
composable_with: [model-compare, paper-summarize]
---

Track and evaluate the newest AI models - especially TTS and general LLMs.
Focuses on deployment readiness (streaming, vLLM, voice cloning) and source verification.

## Arguments

$ARGUMENTS

- No arguments: search for the newest TTS and LLM model releases from the last 7 days
- `tts` : focus on TTS models only
- `llm` : focus on LLM/general models only
- A model name (e.g., "Qwen3.5", "CosyVoice2", "Fish Speech"): look up that specific model
- `update` : re-check all tracked models for new information
- A URL: evaluate the model described at that link

## Key Capabilities to Track

### TTS Models (critical for user project)
- **Streaming output** - can it generate audio in real-time chunks?
- **vLLM deployment** - is it compatible with vLLM serving?
- **Voice cloning** - does it support zero-shot or few-shot voice cloning?
- **Zero-shot TTS** - can it generate speech without speaker-specific training?
- **Multi-language** - what languages are supported?
- **Real-time factor** - how fast is inference relative to audio duration?
- **Open weights** - is it open-source? What license?

### LLM / General Models
- **Model sizes** - parameter counts available
- **vLLM deployment** - compatible with vLLM?
- **Context length** - maximum context window
- **Quantization** - available quantized formats (GGUF, GPTQ, AWQ)
- **Tool use** - function calling support?
- **Open weights** - license type

## Process

1. **Search for models**:
   - Use WebSearch to find recent model releases and announcements
   - Check these sources:
     - HuggingFace trending models and model cards
     - GitHub repos (for READMEs with feature lists)
     - Official blog posts and announcements
     - arXiv papers announcing the model
   - For TTS specifically, search for: streaming TTS, real-time TTS, voice cloning open source, vLLM TTS

2. **For each model found**:
   - Use WebFetch to read the official source (HuggingFace model card, GitHub README, blog post)
   - Fill in the capability matrix from `templates/model-report.md`
   - **Verify each source**: mark as "official" (from the org), "community" (third-party tests/reviews), or "rumor" (unverified claims)
   - Note the verification status: could you confirm the claim from an official source?

3. **Evaluate deployment readiness for user project**:
   - Can this model be served with vLLM?
   - Does it support streaming for real-time applications?
   - What's the minimum hardware requirement?
   - Is the license compatible with the user project?

4. **Save the report** to `notes/models/{model-slug}.md`
   - If a report already exists, update it with new information and add a changelog entry
   - Slug: lowercase, hyphens (e.g., `cosyvoice-2.md`, `qwen-3.5.md`)

5. **Update `notes/models/index.md`**:
   - Add/update the row in the appropriate table (TTS or LLM)
   - Add a row to "Recently Updated"

6. **Display results** as a summary:

### 发现的模型

| 模型 | 类型 | 流式输出 | vLLM | 语音克隆 | 开源 | 评价 |
|------|------|----------|------|----------|------|------|
| ... | TTS | 是 | 否 | 是 | MIT | 适合 用户项目 |

然后展示每个模型的完整中文报告，标注哪些能力是已验证的、哪些是未验证的。

## 输出语言

所有报告内容使用中文输出。技术术语保留英文并加中文解释，例如：
- "支持 streaming output (流式输出，即边生成边播放音频，减少延迟)"
- "兼容 vLLM (一个高性能 LLM 推理框架，支持 PagedAttention 等优化)"

## 来源可信度分级

评估信息来源时使用以下层级：
1. **官方** (最高可信度): 官方仓库、官方博客、发表的论文
2. **社区验证**: 独立benchmark测试、HuggingFace社区测评、权威技术博客
3. **社区声称**: 论坛帖子、推文、Reddit讨论 (需进一步验证)
4. **传闻** (最低可信度): 未验证的泄露信息、匿名声称

每条信息都要标注来源层级。
