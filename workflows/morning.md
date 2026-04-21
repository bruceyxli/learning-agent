---
name: morning
description: 早晨例行 - 加载上下文，扫描最新论文，开始今日记录
steps:
  - skill: daily-context
    args: "3"
    description: 加载最近 3 天的上下文
  - skill: paper-summarize
    args: ""
    description: 扫描最新 AI/LLM 论文
  - skill: daily-log
    args: ""
    description: 开始今天的日志（交互式）
---

## 用途

每天早晨运行一次。帮你快速进入工作状态：
1. 先回顾最近几天做了什么（daily-context）
2. 看看 AI 圈今天有什么新论文（paper-summarize）
3. 开始今天的日志记录（daily-log）

## 使用方式

```
/workflow morning
```
