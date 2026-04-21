---
name: model-compare
description: Side-by-side comparison of tracked models with Chinese recommendation
category: research
inputs:
  - required: two or more model names, or category keyword
outputs:
  - displayed comparison table and recommendation
reads:
  - notes/models/*.md
  - notes/models/index.md
  - CLAUDE.md (for user project requirements context)
writes: []
tools: [Read, Glob]
tags: [research, model, comparison, decision, chinese]
composable_with: [model-track]
---

Compare tracked models side-by-side to help decide which to use.

## Arguments

$ARGUMENTS

- Two or more model names (e.g., "CosyVoice2 vs Fish Speech")
- A category (e.g., "tts" or "llm") - compare all tracked models in that category
- `tts for project` - compare TTS models specifically for user project requirements

## Process

1. **Load model reports** from `notes/models/` for the requested models
   - If a model hasn't been tracked yet, suggest running `/model-track {name}` first

2. **Build comparison table**:
   - For TTS: streaming, vLLM, voice cloning, languages, real-time factor, license
   - For LLM: sizes, context, vLLM, quantization, tool use, license

3. **Highlight differences**: Bold the cells where models differ significantly

4. **用中文给出推荐意见**:
   - For project: 优先考虑流式输出 + vLLM兼容 + 开源权重
   - 说明取舍 (例如 "模型A支持流式输出但不支持语音克隆")
   - 技术术语保留英文并加中文解释

5. **展示**对比表和中文推荐意见
