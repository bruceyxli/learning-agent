# Quiz: Lecture 6 — Synapses / 突触

> 日期: 2026-02-09 | 对应: Lecture 6

---

## 概念题 Concept Questions

### Q1. 大脑中绝大多数突触是哪种类型？
- A) 电突触（gap junction）
- B) 化学突触（chemical synapse）
- C) 两种各占一半
- D) 既不是化学也不是电

<details>
<summary>答案与解析</summary>

**答案：B**

绝大多数（vast majority）突触是化学突触，通过释放神经递质传递信号。电突触（gap junctions）存在但很少，主要在视网膜等特定区域，通过 connexin 蛋白直接连通两个神经元。
</details>

---

### Q2. 在突触前末梢，驱动囊泡融合释放神经递质的关键离子是？
- A) Na⁺
- B) K⁺
- C) Ca²⁺
- D) Cl⁻

<details>
<summary>答案与解析</summary>

**答案：C**

动作电位到达轴突末梢后，打开 voltage-gated Ca²⁺ channels。Ca²⁺ 从外面涌入（浓度差约 1000 倍），与囊泡上的蛋白质结合，驱动囊泡融合（exocytosis），释放神经递质。Ca²⁺ 是所有化学突触中驱动囊泡释放的通用机制。
</details>

---

### Q3. CNS 中最主要的兴奋性和抑制性神经递质分别是？
- A) Dopamine 和 Serotonin
- B) Acetylcholine 和 Glycine
- C) Glutamate 和 GABA
- D) Norepinephrine 和 Endorphin

<details>
<summary>答案与解析</summary>

**答案：C**

Glutamate（谷氨酸）是 CNS 中 #1 兴奋性递质，其受体让 Na⁺ 进入 → 去极化。GABA（γ-氨基丁酸）是 CNS 中 #1 抑制性递质，其受体让 Cl⁻ 进入 → 超极化。GABA 由 glutamate 合成。
</details>

---

### Q4. Ionotropic receptor 和 Metabotropic receptor (GPCR) 的核心区别是？
- A) Ionotropic 只在大脑中，Metabotropic 只在肌肉中
- B) Ionotropic 快速（1:1），Metabotropic 慢但有放大效应（1:数百）
- C) Ionotropic 需要 ATP，Metabotropic 不需要
- D) Ionotropic 只对 GABA 响应，Metabotropic 只对 Glutamate 响应

<details>
<summary>答案与解析</summary>

**答案：B**

Ionotropic receptor 本身就是离子通道，1 个递质 → 1 个通道打开，微秒级速度。Metabotropic/GPCR 不是离子通道，通过 G蛋白级联反应放大信号，1 个递质最终可打开几百个通道，但需要 10-100 毫秒。Trade-off：速度 vs 放大。
</details>

---

### Q5. EPSP 和 IPSP 分别代表什么？
- A) EPSP = 超极化，IPSP = 去极化
- B) EPSP = 动作电位，IPSP = 静息电位
- C) EPSP = 兴奋性突触后电位（去极化），IPSP = 抑制性突触后电位（超极化）
- D) EPSP 和 IPSP 都是动作电位的不同阶段

<details>
<summary>答案与解析</summary>

**答案：C**

EPSP (Excitatory Post-Synaptic Potential) 是兴奋性突触后电位，使膜去极化（更接近 threshold）。IPSP (Inhibitory Post-Synaptic Potential) 是抑制性突触后电位，使膜超极化（远离 threshold）。两者都很小（~1-5 mV），不是动作电位。
</details>

---

## 应用题 Application Questions

### Q6. SSRIs（如 Prozac）的抗抑郁机制是什么？
- A) 阻断 serotonin 的释放
- B) 阻断 serotonin 的再摄取，使其在突触间隙停留更久
- C) 直接激活 serotonin 受体
- D) 增加 serotonin 的合成量

<details>
<summary>答案与解析</summary>

**答案：B**

SSRIs (Selective Serotonin Reuptake Inhibitors) 阻断 serotonin 再摄取转运蛋白。正常情况下，serotonin 释放后约 1 ms 就被回收。SSRI 阻断回收 → serotonin 在突触间隙多停留几毫秒 → 信号增强 → 抗抑郁效果。
</details>

---

### Q7. 如果用药物完全阻断大脑中的 GABA 受体，最可能发生什么？
- A) 患者陷入昏迷
- B) 患者出现癫痫发作
- C) 患者感到极度困倦
- D) 没有明显效果

<details>
<summary>答案与解析</summary>

**答案：B**

GABA 是大脑中最主要的抑制性递质。阻断 GABA 受体 → 失去抑制 → 兴奋失控 → 癫痫发作。教授举例：青霉素（penicillin）直接接触大脑表面会立即引起癫痫，因为它是强效 GABA 受体阻断剂。反之，增强 GABA（如酒精、苯二氮卓类）→ 镇静。
</details>

---

### Q8. 视网膜中的 rhodopsin（视紫红质）是什么类型的受体？它为什么让我们能在极暗的环境下看见东西？
- A) Ionotropic receptor，因为它反应速度极快
- B) Metabotropic receptor (GPCR)，因为 1 个光子 → 放大 → 几百个通道响应
- C) Voltage-gated channel，因为它对光敏感
- D) Leak channel，因为它始终开放

<details>
<summary>答案与解析</summary>

**答案：B**

Rhodopsin 是 GPCR。1 个光子激活 1 个 rhodopsin → 激活多个 G蛋白 → 级联放大 → 最终影响几百个离子通道。这种巨大的放大效应使我们在星光下（极少量光子）都能产生足够的神经信号来看见东西。这是 GPCR "以速度换放大" 的经典例子。
</details>

---

### Q9. 一个皮层神经元静息电位 -65 mV，threshold -50 mV。如果每个兴奋性突触产生 1 mV 的 EPSP，每个抑制性突触产生 -1 mV 的 IPSP，当同时收到 20 个 EPSP 和 8 个 IPSP 时，这个神经元会 fire 吗？
- A) 会，因为 20 - 8 = 12 mV，从 -65 到 -53 mV，超过 threshold
- B) 不会，因为 20 - 8 = 12 mV，从 -65 到 -53 mV，没到 threshold (-50 mV)
- C) 会，因为 20 个 EPSP 就够了
- D) 不会，因为 IPSP 完全抵消了 EPSP

<details>
<summary>答案与解析</summary>

**答案：B**

线性求和：20 × (+1) + 8 × (-1) = +12 mV。从 -65 mV 去极化到 -65 + 12 = **-53 mV**。Threshold 是 -50 mV，-53 < -50，还差 3 mV，不够 fire。需要再多 3 个 EPSP（或减少 3 个 IPSP）才能达到 threshold。
</details>

---

## 思考题 Thinking Question

### Q10. 教授问了一个深层问题：为什么进化选择了复杂的化学突触，而不是用更简单更快的电突触？

请用你自己的话思考这个问题。

<details>
<summary>参考答案</summary>

化学突触虽然比电突触慢（~1ms 延迟），但有巨大优势：**每一步都可以被调控（regulation）**。

1. Ca²⁺ 通道可以被调控 → 控制释放多少递质
2. 囊泡数量可以改变 → 控制突触强度
3. 受体数量可以增减 → 改变突触灵敏度
4. 再摄取速度可以调节 → 控制信号持续时间
5. GPCR 级联提供多样化的下游效应

这种可调控性是**学习和记忆**的基础——大脑通过改变突触强度来储存信息。如果只有电突触（直连），就无法精细调控连接强度，也就无法学习。

所以：化学突触 = 牺牲一点速度，换来了极大的灵活性和可塑性。
</details>

---

## 成绩追踪

| 题号 | 正确? | 备注 |
|------|--------|------|
| Q1 | | |
| Q2 | | |
| Q3 | | |
| Q4 | | |
| Q5 | | |
| Q6 | | |
| Q7 | | |
| Q8 | | |
| Q9 | | |
| Q10 | | 开放题 |
