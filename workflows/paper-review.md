---
name: paper-review
description: 深度论文研读 - 发现 + 摘要 + 深度分析一气呵成
steps:
  - skill: paper-summarize
    args: "$ARGUMENTS"
    description: 根据主题查找并摘要论文
  - skill: paper-deep-dive
    args: "highest-relevance"
    description: 对相关度最高的那篇论文做深度分析
  - skill: daily-log
    args: "阅读并深度分析了论文 #research"
    description: 记录今天的论文阅读进度
---

## 用途

当你想深入研究一个特定主题时使用。比如想研究 RAG 的最新进展：

```
/workflow paper-review RAG
```

流程：
1. 找到该主题最新的论文并生成摘要
2. 对相关度最高的那篇做深度分析
3. 在日志中记录今天的研究进度
