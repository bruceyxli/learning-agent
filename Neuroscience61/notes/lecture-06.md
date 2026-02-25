# Lecture 6: Synapses / 突触

> 日期: 2026-02-09 | 难度: ⭐⭐⭐ | 状态: 已完成

## 概要 Summary
本节课讲解突触——神经元之间通讯的机制：从化学突触的完整传递流程，到兴奋性/抑制性神经递质，再到两类受体（ionotropic vs metabotropic），以及突触整合和药物作用原理。

## 核心知识点 Key Concepts

---

### 1. Two Types of Synapses / 两种突触

> 📑 **Slides 3-6, 9, 11-12**
> ![Slide 3](images/lec06/slide-03.png)
> ![Slide 4](images/lec06/slide-04.png)
> ![Slide 5](images/lec06/slide-05.png)
> ![Slide 6](images/lec06/slide-06.png)
> ![Slide 9](images/lec06/slide-09.png)
> ![Slide 11](images/lec06/slide-11.png)
> ![Slide 12](images/lec06/slide-12.png)

**中文解释**：
突触是神经元之间通讯的连接点，分为两大类：

- **化学突触 (Chemical synapse)**：突触前神经元释放神经递质 → 递质跨过突触间隙 → 与突触后受体结合。大脑中绝大多数突触都是化学突触。
- **电突触 / 间隙连接 (Electrical synapse / Gap junction)**：由 connexin 蛋白组成的直接孔道连接两个神经元，离子可以直接通过。速度极快，但比较少见，存在于视网膜等少数区域。

历史上有两大理论之争：
- **Golgi 的网状理论 (Reticular theory)**：认为所有神经元是直接连通的一张网
- **Cajal 的神经元学说 (Neuron doctrine)**：认为神经元是独立的单元，之间有突触间隙

Cajal 是正确的，他们二人共享了 1906 年诺贝尔奖。

**树突棘 (Dendritic spines)**：树突上约 1 微米的小突起，每个神经元上有数千个，大大增加了表面积，从而增加突触连接的数量——就像树枝上的叶子一样。

**规模**：约 890 亿个神经元 × 每个约 1000 个突触 = 约 89 万亿个突触连接（和最大的语言模型参数量同一数量级！）

**突触超微结构**（电子显微镜下）：突触前末梢含有囊泡和线粒体；突触间隙约 40nm；突触后致密区 (PSD, Postsynaptic Density) 含有受体蛋白。

**English**:
Synapses are the communication junctions between neurons, divided into two main types:

- **Chemical synapse**: The presynaptic neuron releases neurotransmitter molecules into the synaptic cleft (~40 nm gap). These molecules diffuse across and bind to receptors on the postsynaptic membrane. This is the vast majority of synapses in the brain.
- **Electrical synapse (gap junction)**: Connexin proteins form direct pores (connexons) between two neurons, allowing ions to pass directly. They are extremely fast but relatively rare, found in the retina and a few other regions.

Historically, Golgi proposed the reticular theory (all neurons form one continuous network), while Cajal proposed the neuron doctrine (neurons are independent units separated by synaptic gaps). Cajal was proven correct.

**Dendritic spines** are tiny protrusions (~1 micron diameter) on dendrites, numbering in the thousands per neuron. They massively increase the surface area available for synaptic connections — like leaves on a tree.

Scale: ~89 billion neurons x ~1,000 synapses each = ~89 trillion synaptic connections (same order of magnitude as the largest language models!).

Synapse ultrastructure (under electron microscope): presynaptic terminal contains vesicles and mitochondria; synaptic cleft ~40 nm; postsynaptic density (PSD) is packed with receptor proteins.

**例子 Example**：
想象一个十字路口：化学突触就像一个人站在路这边喊话（释放化学信号）给对面的人听；电突触就像两个人直接握手传递信息——更快，但需要直接接触。

**关联知识点**：`[[Lecture 3 - 蛋白质结构]]` `[[Lecture 5 - 动作电位]]`

---

### 2. Chemical Synaptic Transmission Sequence / 化学突触传递步骤

> 📑 **Slides 8, 10, 14**
> ![Slide 8](images/lec06/slide-08.png)
> ![Slide 10](images/lec06/slide-10.png)
> ![Slide 14](images/lec06/slide-14.png)

**中文解释**：
这是本节课的**核心内容**——化学突触传递的完整流程：

1. **动作电位沿轴突传播**到突触前末梢 (presynaptic terminal)
2. **末梢处没有电压门控 Na⁺ 通道**，取而代之的是**电压门控 Ca²⁺ 通道**
3. **Ca²⁺ 大量涌入**（浓度梯度约 1000 倍：细胞外 ~1-2 mM，细胞内 ~μM）
4. **Ca²⁺ 与囊泡上的蛋白结合** → 驱动囊泡与细胞膜融合（胞吐 / exocytosis）
5. 每个囊泡含有约 **10,000-30,000 个神经递质分子**
6. 神经递质**扩散穿过突触间隙**（~40nm，亚毫秒级完成）
7. 递质**与突触后受体结合**（钥匙与锁的关系）
8. 受体打开 → **离子流入/流出** → 突触后电位变化
9. 囊泡被**回收再利用**，准备下一轮释放

关键细节：
- 肌肉处的突触（神经肌肉接头）：每次 AP 释放数百个囊泡
- CNS 中的突触：可能只释放 1 个囊泡
- **Ca²⁺ 是所有化学突触中驱动囊泡释放的主控触发器**

**English**:
This is the **CORE** of the lecture — the complete sequence of chemical synaptic transmission:

1. An **action potential propagates** down the axon to the presynaptic terminal
2. At the terminal: there are **no voltage-gated Na⁺ channels** — instead there are **voltage-gated Ca²⁺ channels**
3. **Ca²⁺ rushes in** down a ~1000x concentration gradient (~1-2 mM extracellular vs ~μM intracellular)
4. **Ca²⁺ binds proteins on synaptic vesicles** → drives vesicle fusion with the membrane (exocytosis)
5. Each vesicle contains approximately **10,000-30,000 neurotransmitter molecules**
6. Neurotransmitter **diffuses across the synaptic cleft** (~40 nm, takes sub-millisecond)
7. Neurotransmitter **binds postsynaptic receptors** (lock and key mechanism)
8. Receptors open → **ions flux across membrane** → postsynaptic potential change
9. **Vesicles are recycled** for the next round of transmission

Key details:
- Neuromuscular junction: hundreds of vesicles released per AP
- CNS synapses: as few as 1 vesicle per AP
- **Ca²⁺ is the master trigger for vesicle release at ALL chemical synapses**

**例子 Example**：
整个过程就像一个投递系统：
- 动作电位 = 邮递员到达（信号到达）
- Ca²⁺ 进入 = 敲门信号
- 囊泡融合释放递质 = 打开信箱投递包裹
- 递质跨过间隙 = 包裹穿过马路
- 结合受体 = 对面的人拆开包裹
- 离子流入 = 包裹里的信息起了作用

**关联知识点**：`[[Lecture 5 - 动作电位]]` `[[Lecture 5 - 电压门控通道]]`

---

### 3. Neurotransmitter Removal / 神经递质清除

> 📑 **Slides 13, 54, 56**
> ![Slide 13](images/lec06/slide-13.png)
> ![Slide 54](images/lec06/slide-54.png)
> ![Slide 56](images/lec06/slide-56.png)

**中文解释**：
突触传递完成后，必须及时清除突触间隙中的神经递质，否则信号会持续不断。清除机制有两种：

1. **再摄取 (Reuptake)**：突触前细胞、突触后细胞或胶质细胞上的**转运蛋白**将递质泵回细胞内。这是 CNS 中的主要机制。
2. **酶降解 (Enzymatic breakdown)**：突触间隙中的酶直接分解递质。这是神经肌肉接头的主要机制（乙酰胆碱酯酶分解乙酰胆碱）。
3. 还有少量的**扩散** (diffusion) 稀释作用。

**药物案例**：
- **SSRIs (如 Prozac/百忧解)**：阻断血清素 (serotonin) 的再摄取转运蛋白 → 血清素在突触间隙停留更久 → 信号增强 → 抗抑郁效果
- **神经毒剂 (如 Sarin/沙林)**：阻断乙酰胆碱酯酶 → 乙酰胆碱在神经肌肉接头堆积 → 肌肉持续收缩（强直性痉挛）→ 无法呼吸 → 死亡
- **士的宁 (Strychnine，鼠药)**：阻断脊髓中的甘氨酸受体（抑制性）→ 失去抑制 → 全身痉挛

**English**:
After synaptic transmission, neurotransmitter must be cleared from the synaptic cleft promptly, otherwise the signal would persist indefinitely. Two main mechanisms:

1. **Reuptake**: Transporter proteins (located on presynaptic cells, postsynaptic cells, or glial cells) pump the neurotransmitter back into cells. This is the dominant mechanism in the CNS.
2. **Enzymatic breakdown**: Enzymes in the synaptic cleft destroy the neurotransmitter. This is dominant at the neuromuscular junction (acetylcholinesterase breaks down acetylcholine).
3. Some contribution from simple **diffusion**.

**Drug examples**:
- **SSRIs (e.g., Prozac)**: Block the serotonin reuptake transporter → serotonin remains in the cleft longer → enhanced signal → antidepressant effect
- **Nerve agents (e.g., Sarin)**: Block acetylcholinesterase → acetylcholine accumulates at the neuromuscular junction → tonic muscle spasm → inability to breathe → death
- **Strychnine (rat poison)**: Blocks glycine receptors (inhibitory) in the spinal cord → loss of inhibition → lethal spasms

**例子 Example**：
想象一个对讲机通话系统：说完话后必须挂断（清除递质）。再摄取就像把话筒收回去；酶降解就像把声波消除。如果 SSRI 阻止了挂断，对话就会持续更久。如果 Sarin 阻止了消音器（酶），信号就永远不会停止，肌肉就一直收缩。

**关联知识点**：`[[药理学]]` `[[Lecture 5 - 离子通道]]`

---

### 4. Otto Loewi's Experiment / Loewi 经典实验

> 📑 **Slides 15-19, 20**
> ![Slide 15](images/lec06/slide-15.png)
> ![Slide 16](images/lec06/slide-16.png)
> ![Slide 17](images/lec06/slide-17.png)
> ![Slide 18](images/lec06/slide-18.png)
> ![Slide 19](images/lec06/slide-19.png)
> ![Slide 20](images/lec06/slide-20.png)

**中文解释**：
1920 年复活节前夜，德国生理学家 Otto Loewi 在梦中想到一个实验设计，半夜醒来写了下来，但第二天发现自己写的字根本看不清。幸运的是，第二天晚上同样的灵感再次出现，这次他直接冲进实验室。

**实验过程**：
- 取两颗蛙心（Heart A 和 Heart B），放在盐溶液中
- Heart A：保留迷走神经 (vagus nerve)，电刺激迷走神经 → 心跳变慢
- 将 Heart A 浸泡的液体转移到 Heart B（Heart B 没有连接任何神经）
- Heart B 也变慢了！

**结论**：迷走神经刺激释放了某种化学物质（后来被鉴定为乙酰胆碱 acetylcholine），Loewi 最初称之为 "Vagusstoff"（迷走物质）。

Otto Loewi 和 Henry Dale 因此共享了诺贝尔奖。乙酰胆碱是人类第一个鉴定出的神经递质，是外周神经系统的 #1 递质，也是尼古丁 (nicotine) 作用的靶点。

**English**:
In 1920, on Easter night, German physiologist Otto Loewi dreamed of an experimental design. He woke up and scribbled notes, but the next morning he couldn't decipher his own handwriting. Fortunately, the same idea returned the following night, and this time he went straight to the lab.

**The experiment**:
- Two frog hearts (Heart A and Heart B) in saline solution
- Heart A: vagus nerve attached; stimulating the vagus nerve → heart slows down
- Transfer the fluid from Heart A's bath to Heart B (which has no nerve attached)
- Heart B also slows down!

**Conclusion**: Vagus nerve stimulation released a chemical substance (later identified as acetylcholine), which Loewi initially called "Vagusstoff" (vagus substance).

Otto Loewi and Henry Dale shared the Nobel Prize. Acetylcholine was the first neurotransmitter ever identified, is the #1 neurotransmitter in the peripheral nervous system, and is the target of nicotine.

**例子 Example**：
这个实验的巧妙之处在于：如果神经传递是纯电的，那么 Heart A 的液体不应该对 Heart B 有任何效果。但液体本身就能让 Heart B 变慢，证明了一定有某种化学物质被释放到了液体中。这就像：如果你在一杯水里加了盐，把水倒给另一个人喝，他也能尝到咸味——证明"咸味"是通过化学物质（盐）传递的，而不是通过电信号。

**关联知识点**：`[[神经科学史]]` `[[Acetylcholine 乙酰胆碱]]`

---

### 5. Key Neurotransmitters: Glutamate vs GABA / 谷氨酸 vs GABA

> 📑 **Slides 23-24, 26**
> ![Slide 23](images/lec06/slide-23.png)
> ![Slide 24](images/lec06/slide-24.png)
> ![Slide 26](images/lec06/slide-26.png)

**中文解释**：

**谷氨酸 (Glutamate / Glutamic acid)**：
- CNS（中枢神经系统）中**最主要的兴奋性神经递质**
- 其受体允许 Na⁺（和少量 Ca²⁺）流入细胞 → 去极化 (depolarization)
- 它是一种氨基酸，味精 (MSG) 的主要成分就是谷氨酸钠

**GABA (γ-氨基丁酸 / Gamma-aminobutyric acid)**：
- CNS 中**最主要的抑制性神经递质**
- 其受体允许 Cl⁻ 流入细胞 → 超极化 (hyperpolarization)
- 有趣的是，GABA 是由谷氨酸合成的！（兴奋变抑制）

**临床意义**：
- 阻断 GABA 受体 → 癫痫 (epilepsy)。实验中将青霉素 (penicillin) 直接涂在大脑皮层上可以引起癫痫发作（因为青霉素在高浓度时阻断 GABA 受体）
- 增强 GABA 受体 → 镇静。酒精 (alcohol)、苯二氮卓类 (benzodiazepines, 如安定)、巴比妥类 (barbiturates) 都增强 GABA 作用
- 过度增强 GABA → 呼吸停止 → 死亡

**甘氨酸 (Glycine)**：脊髓中的主要抑制性递质（不是大脑）

其他重要递质：多巴胺 (dopamine)、血清素 (serotonin)、去甲肾上腺素 (norepinephrine)、乙酰胆碱 (acetylcholine)、内源性大麻素 (endocannabinoids)、内源性阿片肽 (opioids)

**English**:

**Glutamate (glutamic acid)**:
- The **#1 excitatory neurotransmitter** in the CNS
- Its receptors allow Na⁺ (and some Ca²⁺) to flow in → depolarization
- It is an amino acid; the main ingredient in MSG (monosodium glutamate, 味精)

**GABA (gamma-aminobutyric acid)**:
- The **#1 inhibitory neurotransmitter** in the CNS
- Its receptors allow Cl⁻ to flow in → hyperpolarization
- Interestingly, GABA is synthesized FROM glutamate!

**Clinical significance**:
- Blocking GABA receptors → epilepsy (penicillin applied directly to brain cortex causes seizures because at high concentrations it blocks GABA receptors)
- Enhancing GABA receptors → sedation (alcohol, benzodiazepines, barbiturates all enhance GABA)
- Too much GABA enhancement → respiratory arrest → death

**Glycine**: Dominant inhibitory neurotransmitter in the spinal cord (not the brain)

Other important neurotransmitters: dopamine, serotonin, norepinephrine, acetylcholine, endocannabinoids, opioids

**例子 Example**：
大脑的活动就像一辆车：谷氨酸是油门（兴奋），GABA 是刹车（抑制）。正常驾驶需要两者配合。如果刹车失灵（GABA 被阻断）→ 车失控（癫痫）；如果刹车踩太狠（GABA 过度增强，比如喝太多酒）→ 车停下来（镇静甚至昏迷）。

**关联知识点**：`[[Lecture 5 - 离子与电位]]` `[[药理学]]` `[[氨基酸]]`

---

### 6. Ionotropic vs Metabotropic Receptors / 离子型 vs 代谢型受体

> 📑 **Slides 31, 42-44, 46**
> ![Slide 31](images/lec06/slide-31.png)
> ![Slide 42](images/lec06/slide-42.png)
> ![Slide 43](images/lec06/slide-43.png)
> ![Slide 44](images/lec06/slide-44.png)
> ![Slide 46](images/lec06/slide-46.png)

**中文解释**：

突触后受体分为两大类，各有特点：

**离子型受体 (Ionotropic receptors)**：
- 受体**本身就是**离子通道（配体门控 / ligand-gated）
- 速度极快：微秒级 (microseconds)
- 1 个递质分子 → 打开 1 个通道
- 例子：谷氨酸受体、GABA-A 受体、烟碱型乙酰胆碱受体 (nicotinic ACh receptor)
- 关键词：**速度 (SPEED)**

**代谢型受体 / GPCR (Metabotropic receptors / G protein-coupled receptors)**：
- 受体**不是**离子通道
- 递质结合 → 激活 G 蛋白 → 效应酶 → 信号分子 → 最终打开离子通道
- 速度较慢：10-100 毫秒
- 1 个递质分子 → 可以激活**数百个通道**（**放大效应 AMPLIFICATION**）
- 例子：多巴胺受体、血清素受体、阿片受体、毒蕈碱型乙酰胆碱受体 (muscarinic ACh receptor)
- 是医学中**第一大药物靶点** (#1 pharmacological drug target)

**经典案例**：视网膜中的视紫红质 (rhodopsin) 就是一个 GPCR。1 个光子 → 激活 rhodopsin → 数百个通道响应 → 超灵敏的视觉。这就是为什么人眼在极暗环境下也能看到微弱的光。

**核心权衡 (Trade-off)**：离子型 = 速度快；代谢型 = 放大/灵敏度高。

**English**:

Postsynaptic receptors fall into two major categories, each with distinct properties:

**Ionotropic receptors**:
- The receptor **IS** the ion channel (ligand-gated)
- Very fast: microseconds
- 1 neurotransmitter molecule → 1 channel opens
- Examples: glutamate receptors, GABA-A receptors, nicotinic ACh receptors
- Key word: **SPEED**

**Metabotropic receptors (GPCRs / G protein-coupled receptors)**:
- The receptor is **NOT** an ion channel
- Neurotransmitter binds → activates G-proteins → effector enzymes → signaling molecules → ion channels
- Slow: 10-100 milliseconds
- 1 neurotransmitter molecule → **hundreds** of channels respond (**AMPLIFICATION**)
- Examples: dopamine receptors, serotonin receptors, opioid receptors, muscarinic ACh receptors
- The **#1 pharmacological drug target** in medicine

**Classic example**: Rhodopsin in the retina is a GPCR. 1 photon → activates rhodopsin → hundreds of channels respond → ultra-sensitive vision. This is why the human eye can detect even a few photons in near-total darkness.

**Core trade-off**: Ionotropic = speed; Metabotropic = amplification/sensitivity.

**例子 Example**：
- 离子型受体就像按门铃：你按一下（1 个递质），门开一次（1 个通道开），反应很快。
- 代谢型受体（GPCR）就像拨打广播电台的电话热线：你打一个电话（1 个递质），电台把消息广播出去，成千上万的人都听到了（数百个通道被激活）。速度慢一点，但影响范围大得多。

**关联知识点**：`[[Lecture 3 - 蛋白质结构]]` `[[药理学]]` `[[视觉系统]]`

---

### 7. EPSP, IPSP & Synaptic Summation / 突触电位与整合

> 📑 **Slides 33, 35, 37-39**
> ![Slide 33](images/lec06/slide-33.png)
> ![Slide 35](images/lec06/slide-35.png)
> ![Slide 37](images/lec06/slide-37.png)
> ![Slide 38](images/lec06/slide-38.png)
> ![Slide 39](images/lec06/slide-39.png)

**中文解释**：

- **EPSP (Excitatory Post-Synaptic Potential / 兴奋性突触后电位)**：兴奋性突触引起的去极化，幅度约 1-5 mV
- **IPSP (Inhibitory Post-Synaptic Potential / 抑制性突触后电位)**：抑制性突触引起的超极化

单个 EPSP（~1-5 mV）远远不够触发动作电位（需要约 15 mV 才能达到阈值）。因此需要**突触整合 (Synaptic summation)**：

在**轴突丘 (axon hillock)**，所有的 EPSP 和 IPSP 进行代数相加：

```
EPSP + EPSP + EPSP - IPSP - IPSP = 净效果
如果 净效果 ≥ 阈值 → 触发动作电位
如果 净效果 < 阈值 → 不触发
```

**这是神经系统最基本的计算**：线性求和 + 阈值非线性 (linear summation + threshold nonlinearity)

两种整合方式：
- **时间整合 (Temporal summation)**：时间上接近的输入叠加（EPSP 持续约 10-20 ms）
- **空间整合 (Spatial summation)**：来自不同位置的输入叠加

平均需要约 **15 个同时激活的兴奋性突触**才能触发一个动作电位。

**兴奋-抑制平衡 (E-I balance)** 至关重要：
- 兴奋过多 → 癫痫 (epilepsy)
- 抑制过多 → 紧张症 (catatonia)

**English**:

- **EPSP (Excitatory Post-Synaptic Potential)**: Depolarization caused by an excitatory synapse, ~1-5 mV in amplitude
- **IPSP (Inhibitory Post-Synaptic Potential)**: Hyperpolarization caused by an inhibitory synapse

A single EPSP (~1-5 mV) is far too small to trigger an action potential (threshold requires ~15 mV of depolarization). Therefore, **synaptic summation** is needed.

At the **axon hillock**, all EPSPs and IPSPs are algebraically summed:

```
EPSP + EPSP + EPSP - IPSP - IPSP = net effect
If net effect >= threshold → action potential fires
If net effect < threshold → no firing
```

**This is the most fundamental computation in the nervous system**: linear summation + threshold nonlinearity.

Two types of summation:
- **Temporal summation**: Inputs close in time add up (EPSPs last ~10-20 ms)
- **Spatial summation**: Inputs from different spatial locations add up

On average, approximately **15 simultaneous excitatory synapses** are needed to fire an action potential.

**Excitation-inhibition (E-I) balance** is crucial:
- Too much excitation → epilepsy
- Too much inhibition → catatonia

**例子 Example**：
想象你站在悬崖边上，15 个人在你背后推你（EPSP），10 个人在前面拉你（IPSP）。净力 = 15 - 10 = 5（推的力量）。如果 5 还不够让你掉下去（没达到阈值），你就安全；如果推的人更多，超过了临界点——你就掉下去了（动作电位触发）。

这也和深度学习中的人工神经元高度相似：
```
output = activation_function(w1*x1 + w2*x2 + ... + wn*xn - bias)
```
其中 `w*x` 就是突触输入（有正有负），`bias` 是阈值，`activation_function` 就是阈值非线性。

**关联知识点**：`[[Lecture 5 - 动作电位与阈值]]` `[[AI/深度学习 - 人工神经元]]`

---

### 8. Drug Mechanisms: Agonist vs Antagonist / 激动剂 vs 拮抗剂

> 📑 **Slides 45, 47**
> ![Slide 45](images/lec06/slide-45.png)
> ![Slide 47](images/lec06/slide-47.png)

**中文解释**：

几乎所有作用于神经系统的药物都通过以下两种机制之一发挥作用：

**激动剂 (Agonist)**：模拟神经递质，**激活**受体
- 就像一把钥匙，既能插进锁孔，又能转动打开门
- 赛洛西宾/LSD (Psilocybin/LSD) → 血清素 5-HT2A 受体的激动剂 → 致幻效果
- 尼古丁 (Nicotine) → 乙酰胆碱受体的激动剂
- 甲基苯丙胺 (Methamphetamine) → 多巴胺系统的激动剂

**拮抗剂 (Antagonist)**：与受体结合但**不激活**它，同时阻止真正的递质结合
- 就像一把钥匙，能插进锁孔但转不动，而且堵住了锁孔不让正确的钥匙进去
- 抗精神病药 (Antipsychotics) → 多巴胺受体拮抗剂 → 副作用：运动障碍、快感缺失 (anhedonia)

**药物设计**：利用蛋白质晶体结构（X 射线晶体学、冷冻电镜 cryo-EM、AlphaFold）来寻找选择性分子。LSD 与 5-HT2A 受体结合的晶体结构已经被解析出来。

**选择性 (Selectivity)** 是药理学的核心：需要精准靶向特定的受体亚型，以最小化副作用。

**English**:

Nearly all drugs that act on the nervous system work through one of two mechanisms:

**Agonist**: Mimics the neurotransmitter and **activates** the receptor
- Like a key that fits the lock AND turns it
- Psilocybin/LSD → serotonin 5-HT2A receptor agonist → psychedelic effects
- Nicotine → acetylcholine receptor agonist
- Methamphetamine → dopamine system agonist

**Antagonist**: Binds the receptor but does **NOT** activate it; blocks the real neurotransmitter from binding
- Like a key that fits the lock but doesn't turn — and blocks the keyhole so the correct key can't get in
- Antipsychotics → dopamine receptor antagonist → side effects: movement problems, anhedonia

**Drug design**: Uses protein crystal structures (X-ray crystallography, cryo-EM, AlphaFold) to find selective molecules. The crystal structure of LSD bound to the 5-HT2A receptor has been solved.

**Selectivity** is the core principle of pharmacology: target specific receptor subtypes to minimize side effects.

**例子 Example**：
抗精神病药物是多巴胺拮抗剂，可以减少精神分裂症的幻觉和妄想（因为这些症状与多巴胺系统过度活跃有关）。但因为多巴胺也负责运动控制（基底神经节）和快乐感，所以副作用包括类帕金森症的运动障碍和情感淡漠。这就是为什么选择性如此重要——理想的药物应该只作用于特定脑区的特定受体亚型。

**代码示例 Code**（概念性 - 药物与受体的相互作用模型）：
```python
class Receptor:
    def __init__(self, name, natural_ligand):
        self.name = name
        self.natural_ligand = natural_ligand
        self.is_occupied = False
        self.is_activated = False

    def bind(self, molecule):
        self.is_occupied = True
        if molecule.is_agonist:
            self.is_activated = True   # Agonist: binds AND activates
            return f"{molecule.name} activated {self.name}"
        else:
            self.is_activated = False  # Antagonist: binds but does NOT activate
            return f"{molecule.name} blocked {self.name}"

class Drug:
    def __init__(self, name, is_agonist):
        self.name = name
        self.is_agonist = is_agonist

# Examples
dopamine_receptor = Receptor("D2 Receptor", "Dopamine")
haloperidol = Drug("Haloperidol (antipsychotic)", is_agonist=False)
methamphetamine = Drug("Methamphetamine", is_agonist=True)

print(dopamine_receptor.bind(haloperidol))      # Blocked (antagonist)
print(dopamine_receptor.bind(methamphetamine))   # Activated (agonist)
```

**关联知识点**：`[[药理学]]` `[[Lecture 3 - 蛋白质结构]]` `[[AI/AlphaFold]]`

---

## 重点难点 Key Takeaways

- 化学突触传递的完整步骤（AP → Ca²⁺ → vesicle fusion → NT release → receptor → postsynaptic response）是最核心的知识
- Ca²⁺ 在突触前末梢是驱动囊泡释放的**关键离子**
- Glutamate = 兴奋（Na⁺ 进入），GABA = 抑制（Cl⁻ 进入）
- Ionotropic = 快速（1:1），Metabotropic/GPCR = 慢但放大（1:数百）
- 突触整合 = 线性加法 + threshold 非线性——这是神经计算的最基本单元
- 几乎所有作用于神经系统的药物都是通过 agonist 或 antagonist 作用于受体
- 难点：理解 GPCR 的信号级联放大机制；理解 E-I balance 对大脑功能的重要性

## 关键术语表 Key Terms

| English | 中文 | 定义 |
|---------|------|------|
| Synapse | 突触 | 两个神经元之间的连接 |
| Chemical synapse | 化学突触 | 通过释放神经递质传递信号的突触 |
| Electrical synapse / Gap junction | 电突触 / 间隙连接 | 通过 connexin 蛋白直接电连接 |
| Synaptic cleft | 突触间隙 | 突触前后之间的间隙 (~40 nm) |
| Vesicle | 囊泡 | 含有神经递质的脂质小泡 |
| Exocytosis | 胞吐 | 囊泡与膜融合释放内容物 |
| Neurotransmitter | 神经递质 | 在突触间传递信号的化学物质 |
| Glutamate | 谷氨酸 | CNS 中最主要的兴奋性神经递质 |
| GABA | γ-氨基丁酸 | CNS 中最主要的抑制性神经递质 |
| Acetylcholine | 乙酰胆碱 | 外周神经系统的主要递质，第一个被发现的递质 |
| Ionotropic receptor | 离子型受体 | 配体门控离子通道，快速 |
| Metabotropic receptor / GPCR | 代谢型受体 | G蛋白偶联受体，慢但有放大效应 |
| Ligand | 配体 | 与受体结合的分子（神经递质或药物）|
| EPSP | 兴奋性突触后电位 | 突触引起的去极化 |
| IPSP | 抑制性突触后电位 | 突触引起的超极化 |
| Summation | 整合/求和 | 多个突触输入的代数相加 |
| Temporal summation | 时间整合 | 时间上接近的输入叠加 |
| Spatial summation | 空间整合 | 不同位置的输入叠加 |
| Agonist | 激动剂 | 激活受体的药物 |
| Antagonist | 拮抗剂 | 阻断受体的药物 |
| Reuptake | 再摄取 | 转运蛋白将神经递质回收 |
| SSRI | 选择性血清素再摄取抑制剂 | 阻断 serotonin 再摄取的抗抑郁药 |
| Dendritic spine | 树突棘 | 树突上的小突起，突触连接位点 |
| Rhodopsin | 视紫红质 | 视网膜中感光的 GPCR |
| Connexin | 连接蛋白 | 组成 gap junction 的蛋白 |
| Axon hillock | 轴突丘 | 突触整合发生的位置，动作电位的发起点 |
| Postsynaptic density (PSD) | 突触后致密区 | 突触后膜上富含受体的区域 |
| Acetylcholinesterase | 乙酰胆碱酯酶 | 分解乙酰胆碱的酶 |
| Anhedonia | 快感缺失 | 无法感受快乐，多巴胺拮抗剂的副作用 |

## 问题与疑惑 Questions
- [ ] GPCR 下游信号通路的详细步骤？（cAMP, IP3 等）
- [ ] 突触可塑性（synaptic plasticity）的具体分子机制？
- [ ] 长时程增强（LTP）和长时程抑制（LTD）如何工作？
- [ ] 不同类型 glutamate 受体（AMPA, NMDA, kainate）的区别？
- [ ] 囊泡融合的分子机制（SNARE 蛋白复合体）的具体细节？
- [ ] 突触整合中，树突本身的电缆属性如何影响信号衰减？

## 关联知识点 Connections
- `[[Lecture 5]]` 动作电位 → 到达轴突末梢后触发突触传递
- `[[Lecture 5]]` Depolarization / Hyperpolarization → EPSP / IPSP
- `[[Lecture 5]]` Voltage-gated channels → 突触前的 voltage-gated Ca²⁺ channels
- `[[Lecture 3]]` 蛋白质结构 → 受体和通道都是蛋白质
- `[[AI/深度学习]]` 突触权重调节 ←→ 神经网络权重更新
- `[[AI/深度学习]]` 突触整合 (线性求和 + 阈值) ←→ 人工神经元 (加权求和 + 激活函数)
- `[[药理学]]` Agonist / Antagonist → 几乎所有神经系统药物的作用原理
- `[[视觉系统]]` Rhodopsin (GPCR) → 光感受的分子基础


---

## Slides 课件

<details>
<summary>点击展开 Lecture slides</summary>

![Slide 01](images/lec06/slide-01.png)

![Slide 02](images/lec06/slide-02.png)

![Slide 03](images/lec06/slide-03.png)

![Slide 04](images/lec06/slide-04.png)

![Slide 05](images/lec06/slide-05.png)

![Slide 06](images/lec06/slide-06.png)

![Slide 07](images/lec06/slide-07.png)

![Slide 08](images/lec06/slide-08.png)

![Slide 09](images/lec06/slide-09.png)

![Slide 10](images/lec06/slide-10.png)

![Slide 11](images/lec06/slide-11.png)

![Slide 12](images/lec06/slide-12.png)

![Slide 13](images/lec06/slide-13.png)

![Slide 14](images/lec06/slide-14.png)

![Slide 15](images/lec06/slide-15.png)

![Slide 16](images/lec06/slide-16.png)

![Slide 17](images/lec06/slide-17.png)

![Slide 18](images/lec06/slide-18.png)

![Slide 19](images/lec06/slide-19.png)

![Slide 20](images/lec06/slide-20.png)

![Slide 21](images/lec06/slide-21.png)

![Slide 22](images/lec06/slide-22.png)

![Slide 23](images/lec06/slide-23.png)

![Slide 24](images/lec06/slide-24.png)

![Slide 25](images/lec06/slide-25.png)

![Slide 26](images/lec06/slide-26.png)

![Slide 27](images/lec06/slide-27.png)

![Slide 28](images/lec06/slide-28.png)

![Slide 29](images/lec06/slide-29.png)

![Slide 30](images/lec06/slide-30.png)

![Slide 31](images/lec06/slide-31.png)

![Slide 32](images/lec06/slide-32.png)

![Slide 33](images/lec06/slide-33.png)

![Slide 34](images/lec06/slide-34.png)

![Slide 35](images/lec06/slide-35.png)

![Slide 36](images/lec06/slide-36.png)

![Slide 37](images/lec06/slide-37.png)

![Slide 38](images/lec06/slide-38.png)

![Slide 39](images/lec06/slide-39.png)

![Slide 40](images/lec06/slide-40.png)

![Slide 41](images/lec06/slide-41.png)

![Slide 42](images/lec06/slide-42.png)

![Slide 43](images/lec06/slide-43.png)

![Slide 44](images/lec06/slide-44.png)

![Slide 45](images/lec06/slide-45.png)

![Slide 46](images/lec06/slide-46.png)

![Slide 47](images/lec06/slide-47.png)

![Slide 48](images/lec06/slide-48.png)

![Slide 49](images/lec06/slide-49.png)

![Slide 50](images/lec06/slide-50.png)

![Slide 51](images/lec06/slide-51.png)

![Slide 52](images/lec06/slide-52.png)

![Slide 53](images/lec06/slide-53.png)

![Slide 54](images/lec06/slide-54.png)

![Slide 55](images/lec06/slide-55.png)

![Slide 56](images/lec06/slide-56.png)

![Slide 57](images/lec06/slide-57.png)

![Slide 58](images/lec06/slide-58.png)

</details>
