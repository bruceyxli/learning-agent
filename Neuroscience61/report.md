# TTS Evaluation & Deployment Report

Generated: 2026-02-05 (Evaluation) | Updated: 2026-02-11 (Deployment Progress)

**Voice Cloning Reference**: Yang's voice (`processed_audio/normalized_Yang.wav`)
**Test Dataset**: 40 samples across 4 categories (code, notes, math, tutor)
**GPU**: NVIDIA GeForce RTX 3090 (24GB)

## Model Comparison

| Model         | Type                   | RTF (mean)   | RTF (min) | RTF (max) | First Token (mean) | First Token (min) | First Token (max) | Success Rate  |
|---------------|------------------------|--------------|-----------|-----------|--------------------:|-------------------:|-------------------:|---------------|
| cosyvoice     | CosyVoice2-0.5B        | **0.3606**   | 0.3178    | 0.5340    |        **1.5143s**  |          1.2976s   |          2.5357s   | 40/40 (100%)  |
| cosyvoice_rl  | CosyVoice2-0.5B + RL   | **0.3617**   | 0.3109    | 0.5037    |        **1.5004s**  |          1.1995s   |          2.4771s   | 40/40 (100%)  |
| glm_tts       | GLM-TTS                | 0.4367       | 0.4078    | 0.4794    |          7.5742s    |          1.2560s   |         21.4747s   | 40/40 (100%)  |
| glm_tts_rl    | GLM-TTS + RL           | 0.4407       | 0.4079    | 0.4913    |          7.6040s    |          1.2871s   |         21.5096s   | 40/40 (100%)  |
| qwen_tts_vc   | Qwen3-TTS-Base         | 0.6726       | 0.6537    | 0.8295    |          8.3985s    |          2.0268s   |         22.6006s   | 40/40 (100%)  |
| qwen_tts_vllm | Qwen3-TTS-Base + vLLM  | 1.2662       | 0.0638    | 3.3513    |              N/A    |              N/A   |              N/A   | 40/40 (100%)  |
    
## Rankings

### By RTF (Real-Time Factor) — lower is better

| Rank | Model         | RTF (mean) |
|------|---------------|------------|
| 1    | cosyvoice     | 0.3606     |
| 2    | cosyvoice_rl  | 0.3617     |
| 3    | glm_tts       | 0.4367     |
| 4    | glm_tts_rl    | 0.4407     |
| 5    | qwen_tts_vc   | 0.6726     |
| 6    | qwen_tts_vllm | 1.2662     |

### By First Token Latency — lower is better

| Rank | Model         | Latency (mean) |
|------|---------------|----------------|
| 1    | cosyvoice_rl  | 1.5004s        |
| 2    | cosyvoice     | 1.5143s        |
| 3    | glm_tts       | 7.5742s        |
| 4    | glm_tts_rl    | 7.6040s        |
| 5    | qwen_tts_vc   | 8.3985s        |
| 6    | qwen_tts_vllm | N/A            |

## Key Findings

1. **CosyVoice** achieves the best RTF (~0.36) and first token latency (~1.5s), making it the fastest model for real-time applications.
2. **GLM-TTS** offers a good balance with RTF ~0.44, though its first token latency (~7.6s) is higher than CosyVoice.
3. **Qwen3-TTS (native)** has RTF ~0.67 — still faster than real-time but the slowest among non-vLLM models.
4. **Qwen3-TTS (vLLM)** has amortized RTF ~1.27. The RTF is computed as `batch_time / num_samples / audio_duration` to fairly distribute batch processing overhead. Note: vLLM processes all 40 samples as a single batch, so individual RTF varies widely (0.06–3.35) depending on audio duration.
5. **RL variants** show negligible performance difference from their base models (RTF and latency are nearly identical).
6. All models achieved **100% success rate** on the 40-sample test dataset.

## Notes on vLLM RTF Measurement

The vLLM-Omni backend processes all inputs as a single batch. The per-sample RTF is computed by amortizing the total batch time equally across all samples:

- **Total batch time**: ~417s for 40 samples
- **Per-sample generation time**: ~10.4s (417s / 40)
- **Batch RTF**: 0.565 (batch_time / total_audio_duration)

The amortized per-sample RTF (1.27) is higher than batch RTF (0.57) because shorter audio clips get a disproportionate share of the fixed batch overhead. The batch RTF of **0.565** is the most meaningful metric for throughput comparison.

## Metrics Explanation

- **RTF (Real-Time Factor)**: Generation time / Audio duration. RTF < 1.0 means faster than real-time.
- **First Token Latency**: Time until the first audio chunk is generated (streaming latency).
- **Success Rate**: Number of successful syntheses / Total tests.

---

## CosyVoice Deployment on TAI

Based on the evaluation results above, CosyVoice was selected as the first model to deploy on TAI due to its best-in-class RTF (~0.36) and lowest first token latency (~1.5s).

### Optimization Attempts

Several configuration settings were tested to optimize CosyVoice's inference performance on TAI. Key findings:

1. **No Dynamic Batching Support**: CosyVoice currently does not support dynamic batching, which means it **cannot process multiple requests in parallel**. Each request must be handled sequentially, limiting throughput in production scenarios.

2. **vLLM Version Compatibility**: Different versions of vLLM were tested for compatibility and performance with CosyVoice:
   - **vLLM 0.12**: Compatible and working correctly with CosyVoice.
   - Other versions tested showed compatibility issues or degraded performance.

### Current Limitations

| Limitation | Impact |
|------------|--------|
| No dynamic batching | Cannot serve concurrent requests; sequential processing only |
| Single-request throughput only | Scalability bottleneck under high traffic |

### Next Steps

- Investigate alternative batching strategies or request queuing to improve throughput
- Explore whether future CosyVoice updates will add dynamic batch support
- Continue testing vLLM optimizations on version 0.12
