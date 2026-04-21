---
name: tts-scan
description: TTS 模型扫描 - 专门检查最新 TTS 模型的部署就绪情况
steps:
  - skill: model-track
    args: "tts"
    description: 查找最新的 TTS 模型并评估
  - skill: model-compare
    args: "tts for project"
    description: 对比所有跟踪的 TTS 模型，给出 用户项目建议
  - skill: daily-log
    args: "扫描最新 TTS 模型 #project #research"
    description: 记录本次扫描
---

## 用途

为 用户项目专门设计。定期运行以确认没有错过重要的 TTS 模型更新：

```
/workflow tts-scan
```

重点关注：流式输出、vLLM 部署、语音克隆能力。
