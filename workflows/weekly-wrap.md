---
name: weekly-wrap
description: 周末总结 - 回顾本周进度 + 生成周报
steps:
  - skill: daily-review
    args: "week"
    description: 生成本周的总结报告
  - skill: daily-log
    args: "完成本周总结 #personal"
    description: 记录周总结完成
---

## 用途

每周末运行。自动聚合本周的日志并生成结构化的周报，保存到 `notes/daily/weekly/`。

```
/workflow weekly-wrap
```
