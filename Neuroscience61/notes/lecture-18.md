# Lecture 18: Probing the Brain / 探测大脑

> 日期: 2026-03-31 | 难度: ⭐⭐⭐ | 状态: 已完成

## 概要 Summary

This lecture surveys the major tools and methods neuroscientists use to study the brain, organized around a philosophical framework. It begins with Marr's three levels of analysis (computation, algorithm, implementation) to argue that knowing *how* the brain works is not enough — we also need to understand *why* and *what rules* it follows. The lecture then covers structural imaging (X-ray, CT, MRI), functional recording methods (EEG, ECoG, fMRI, calcium imaging), and causal manipulation techniques (lesion studies, TMS, DBS, optogenetics). A key theme throughout is the distinction between correlation, necessity, and sufficiency in establishing brain-behavior relationships, and the tradeoffs every method faces in spatial resolution, temporal resolution, invasiveness, and brain coverage.

---

## 核心知识点 Key Concepts

---

### 1. Marr's Three Levels of Analysis / 马尔的三个分析层次

> 📑 **Slides 4-7**
> ![Slide 4](images/lec18/slide-04.png)
> ![Slide 5](images/lec18/slide-05.png)
> ![Slide 6](images/lec18/slide-06.png)
> ![Slide 7](images/lec18/slide-07.png)

**中文解释**：
David Marr 提出理解任何信息处理系统（包括大脑）需要三个层次：

1. **计算层（Computational level）**：系统的**目标**是什么？为什么要做这件事？
2. **算法层（Algorithmic level）**：系统使用什么**规则和表征**来实现目标？
3. **实现层（Implementational level）**：物理上**如何实现**？用什么硬件/神经元？

这个框架的核心启示是：**仅仅知道大脑的物理实现（implementation）并不能完全解释行为**。即使我们画出每一个神经元的连接图，如果不理解系统的计算目标和算法策略，我们仍然无法真正理解大脑在做什么。

**English**:
David Marr proposed that understanding any information-processing system (including the brain) requires three levels:

1. **Computation（计算层）**: What is the **goal** of the system? Why does it do what it does?
2. **Algorithm（算法层）**: What **rules and representations** does it use to achieve that goal?
3. **Implementation（实现层）**: **How** is it physically realized? What hardware/neurons carry it out?

The critical insight is that **implementational data alone cannot fully explain behavior**. Even a complete wiring diagram of the brain would not tell us *why* the system is designed that way or *what abstract computations* it performs.

**例子 Example**：
Consider a bird in flight. At the **computation** level, the goal is flight (moving through air). At the **algorithm** level, the strategy is flapping wings in a specific rhythm. At the **implementation** level, the physical substrate is feathers, bones, and muscles. Knowing every feather's structure does not explain *why* birds fly or *what pattern* of wing beats achieves lift. Similarly, for social behavior: the goal might be cooperation, the algorithm might be reinforcement learning or cost-benefit analysis, and the implementation is specific brain circuits. Neuroscience tools mostly probe the implementation level — Marr reminds us we need all three.

**关联知识点**：`[[计算神经科学]]` `[[信息处理]]` `[[行为解释]]`

---

### 2. Correlation vs Causation / 相关性 vs 因果性

> 📑 **Slide 8**
> ![Slide 8](images/lec18/slide-08.png)

**中文解释**：
在神经科学研究中，**相关性（correlation）**和**因果性（causation）**的区别至关重要：

- **相关性**：两件事同时发生，但不一定是因为彼此。可能存在**混淆变量（confounding variable）**。
- **因果性**：A 真正导致了 B。

经典例子：冰淇淋销量和鲨鱼袭击事件呈正相关，但冰淇淋并不导致鲨鱼袭击。真正的原因是夏天（confounding variable）——天热时人们既吃更多冰淇淋，又更常去海边游泳。

这个概念贯穿整个 lecture：大部分脑成像方法只能建立相关性（如 fMRI），而因果性需要通过操纵实验（如 TMS、光遗传学）来建立。

**English**:
The distinction between **correlation（相关性）** and **causation（因果性）** is foundational to interpreting neuroscience data:

- **Correlation**: A and B occur together, but a **confounding variable（混淆变量）** may explain both.
- **Causation**: A truly causes B.

Classic example: ice cream sales and shark attacks are positively correlated — not because ice cream attracts sharks, but because summer (hot weather) drives both. Most brain imaging methods (fMRI, EEG) can only establish correlation. Establishing causation requires manipulation experiments (TMS, optogenetics, lesion studies).

**例子 Example**：
If fMRI shows that a brain region lights up when you look at faces, that is a correlation — the region is *active during* face viewing. But does the region *cause* face perception? Maybe it is doing something else that happens at the same time. To prove causation, you would need to disrupt that region (e.g., with TMS) and show that face perception is impaired (necessity), or stimulate it and produce face perception (sufficiency).

**关联知识点**：`[[实验设计]]` `[[混淆变量]]` `[[fMRI]]` `[[TMS]]`

---

### 3. Tradeoffs in Brain Methods: Four Key Dimensions / 脑研究方法的权衡：四个关键维度

> 📑 **Slide 10**
> ![Slide 10](images/lec18/slide-10.png)

**中文解释**：
没有一种完美的脑研究方法。每种方法都必须在以下四个维度之间做出权衡：

1. **空间分辨率（Spatial Resolution）**：能精确到多小的区域？（单个细胞？还是整个脑区？）
2. **时间分辨率（Temporal Resolution）**：能捕捉多快的变化？（毫秒级？还是秒级？）
3. **脑覆盖范围（Brain Coverage）**：能同时观测多大范围的脑？（全脑？还是局部？）
4. **侵入性（Invasiveness）**：对组织的损伤有多大？（无创？还是需要手术？）

这四个维度往往互相矛盾——想要高空间分辨率（如单细胞记录），通常就需要侵入性操作；想要全脑覆盖（如 fMRI），时间分辨率就会变差。

**English**:
No single brain method is perfect. Every tool involves tradeoffs across four dimensions:

1. **Spatial resolution（空间分辨率）**: How precisely can you locate activity? (single cell vs. brain region)
2. **Temporal resolution（时间分辨率）**: What timescale can you capture? (milliseconds vs. seconds)
3. **Brain coverage（脑覆盖范围）**: How much of the brain can you observe at once? (whole brain vs. local patch)
4. **Invasiveness（侵入性）**: How much tissue damage does the method cause? (non-invasive vs. surgical)

These dimensions are typically in tension — high spatial resolution (e.g., single-unit recording) usually requires invasive procedures; whole-brain coverage (e.g., fMRI) usually sacrifices temporal resolution.

**例子 Example**：
Think of it like choosing a camera: a microscope gives you incredible zoom (high spatial resolution) but only shows a tiny area (low coverage). A satellite gives you the whole landscape (high coverage) but you cannot see individual people (low spatial resolution). And to get the microscope view of the brain, you often need surgery (high invasiveness).

**关联知识点**：`[[空间分辨率]]` `[[时间分辨率]]` `[[方法学]]`

---

### 4. Structural Imaging: X-Ray and CT / 结构成像：X 射线和 CT

> 📑 **Slides 9, 11-12**
> ![Slide 9](images/lec18/slide-09.png)
> ![Slide 11](images/lec18/slide-11.png)
> ![Slide 12](images/lec18/slide-12.png)

**中文解释**：
**结构成像（Structural Imaging）**的目标是看清大脑的解剖结构——哪里有组织、哪里有损伤。

**X 射线（X-Ray）**：
- 使用高能、短波长的光（电磁辐射）
- 软组织（大脑、肌肉）让 X 射线穿透，骨骼会吸收 X 射线
- 历史意义：**首次能看到活人体内的结构**
- 局限：对**软组织对比度（soft-tissue contrast）**很差——大脑基本看不清；**电离辐射（ionizing radiation）**会损伤 DNA

**CT 扫描（CAT/CT Scan）**：
- 本质是**三维 X 射线**——从多个角度拍摄 X 射线，用计算机重建 3D 图像
- 非侵入性（non-invasive），但**辐射剂量非常高**
- 可以看到脑内出血、肿瘤等大的结构变化
- 在急诊中常用（快速、方便）

**English**:
**Structural imaging（结构成像）** aims to visualize the brain's anatomy — where tissue exists and where damage has occurred.

**X-ray（X 射线）**: Uses high-energy, short-wavelength electromagnetic radiation. Soft tissue (brain, muscle) transmits X-rays; bone absorbs them. Historic significance: first time we could see inside a living body. Limitations: very **poor soft-tissue contrast（软组织对比度差）** — the brain is mostly invisible; **ionizing radiation（电离辐射）** damages DNA.

**CT scan（CT 扫描）**: Essentially a 3D X-ray — captures X-ray images from multiple angles and computationally reconstructs a 3D volume. Non-invasive but involves **very high radiation exposure**. Can detect hemorrhages, tumors, and large structural changes. Commonly used in emergency rooms for its speed.

**例子 Example**：
If a patient comes to the ER after a head injury, doctors will often order a CT scan first — it is fast (minutes) and can immediately show if there is bleeding inside the skull. But if you want to see the fine details of brain structures (like the hippocampus), CT is insufficient — you need MRI.

**关联知识点**：`[[结构成像]]` `[[电离辐射]]` `[[急诊神经影像]]`

---

### 5. MRI: Magnetic Resonance Imaging / 磁共振成像

> 📑 **Slides 13-15**
> ![Slide 13](images/lec18/slide-13.png)
> ![Slide 14](images/lec18/slide-14.png)
> ![Slide 15](images/lec18/slide-15.png)

**中文解释**：
**MRI（磁共振成像）**是目前最重要的结构脑成像技术：

- 使用**强磁场（magnetic fields）**，**不使用辐射（no radiation）**
- 原理：氢原子核在磁场中会排列方向，施加射频脉冲后原子核发生共振，释放信号被检测
- 最大优势：**优秀的软组织对比度（excellent soft tissue contrast）**——可以清晰区分灰质、白质、脑脊液
- 非侵入性、安全（无电离辐射）
- 可用于人类和动物（slides 展示了海豚脑、人脑、小鼠全身的 MRI 图像）

**English**:
**MRI (Magnetic Resonance Imaging,（磁共振成像）)** is the gold standard for structural brain imaging:

- Uses **magnetic fields（磁场）** — **no ionizing radiation**
- Principle: Hydrogen nuclei in the body align in a strong magnetic field; radiofrequency pulses cause them to resonate and emit detectable signals
- Key advantage: **excellent soft tissue contrast（优秀的软组织对比度）** — can clearly distinguish gray matter, white matter, and cerebrospinal fluid
- Non-invasive and safe (no radiation damage)
- Works across species — the slides show MRI of a dolphin brain, human brain, and mouse body

**例子 Example**：
Compare a CT scan and an MRI of the same brain: on CT, the brain looks like a blurry gray blob with some lighter and darker areas. On MRI, you can see the folds of the cortex in sharp detail, distinguish the hippocampus from surrounding structures, and even visualize white matter tracts. This is why MRI is the preferred method for diagnosing conditions like multiple sclerosis, brain tumors, and subtle structural abnormalities.

**关联知识点**：`[[结构成像]]` `[[磁场]]` `[[灰质]]` `[[白质]]` `[[软组织对比度]]`

---

### 6. EEG: Electroencephalography / 脑电图

> 📑 **Slides 16-20**
> ![Slide 16](images/lec18/slide-16.png)
> ![Slide 17](images/lec18/slide-17.png)
> ![Slide 18](images/lec18/slide-18.png)
> ![Slide 19](images/lec18/slide-19.png)
> ![Slide 20](images/lec18/slide-20.png)

**中文解释**：
**EEG（脑电图）**是最经典的功能脑记录方法之一：

**原理**：
- 在头皮上放置电极，测量**数百万神经元产生的电场总和（summed electrical fields）**
- 信号穿过颅骨时会衰减到**纳伏级（nanovolts）**——非常微弱
- 所测量的主要是**皮层锥体神经元的突触后电位**

**优势**：
- **极高的时间分辨率（~毫秒级）**——能捕捉大脑的快速变化
- 便宜、便携、完全无创
- 适合研究认知过程的时间动态

**局限**：
- **空间分辨率极差（~厘米级）**——无法精确定位信号来源
- 只能记录皮层表面活动，深部结构的信号基本看不到

**脑电波频段**：
- **Delta（<4 Hz）**：深度睡眠
- **Theta（4-8 Hz）**：导航和记忆
- **Alpha（8-15 Hz）**：放松清醒状态
- **Beta（15-30 Hz）**：主动认知活动
- **Gamma（>30 Hz）**：高度兴奋/注意

**种族偏差问题**：
标准 EEG 电极在未编辫的卷曲发质上的阻抗是可接受水平的 **12 倍以上**。81 项 EEG 研究中仅 5 项包含黑人参与者。CMU 本科生 Etienne 等人（2020）发明了 **Sevo 电极**——灵活的翼形夹，可以滑入辫子下方，阻抗降低了 95%。

**English**:
**EEG (Electroencephalography,（脑电图）)** is one of the oldest functional brain recording methods:

**Principle**: Electrodes on the scalp measure the **summed electrical fields（电场总和）** generated by millions of neurons. The signal attenuates to **nanovolts** crossing the skull. It primarily captures **postsynaptic potentials of cortical pyramidal neurons**.

**Strengths**: Extremely **high temporal resolution (~milliseconds)** — captures rapid brain dynamics. Cheap, portable, completely non-invasive.

**Limitations**: Very **poor spatial resolution (~centimeters)** — cannot pinpoint signal source. Only records cortical surface activity; deep structures are largely invisible.

**Brain wave bands**: Delta <4 Hz (deep sleep), Theta 4-8 Hz (navigation/memory), Alpha 8-15 Hz (relaxed wakefulness), Beta 15-30 Hz (active cognition), Gamma >30 Hz (high arousal/attention).

**Racial bias in EEG**: Standard electrodes on unbraided textured hair produce >12x acceptable impedance. Only 5/81 EEG studies included Black participants. The **Sevo electrode（Sevo 电极）** by Etienne et al. (2020) — a flexible wing-shaped clip that slides under cornrows — reduced impedance by 95%, making EEG more inclusive.

**例子 Example**：
When you close your eyes and relax, your EEG shows prominent alpha waves (8-15 Hz) — this is one of the earliest discoveries in EEG research. The moment you open your eyes and focus on a task, alpha waves suppress and beta/gamma activity increases. EEG can capture this transition in real time (milliseconds), but it cannot tell you *exactly which brain region* is responsible — that is its fundamental spatial limitation.

**关联知识点**：`[[脑电波]]` `[[时间分辨率]]` `[[空间分辨率]]` `[[无创记录]]` `[[科学公平性]]`

---

### 7. ECoG: Electrocorticography / 皮层脑电图

> 📑 **Slide 21**
> ![Slide 21](images/lec18/slide-21.png)

**中文解释**：
**ECoG（皮层脑电图）**本质上是"去掉了颅骨的 EEG"——电极直接放在大脑皮层表面：

- **空间分辨率大幅提升**：从 EEG 的厘米级提高到**毫米级（~mm）**，因为信号不再需要穿过颅骨
- **时间分辨率仍然极高**：毫秒级
- **高度侵入性**：需要开颅手术，只在**临床必需**时使用
- 最常见的应用：**癫痫（epilepsy）**术前定位——在清醒患者的大脑上放置电极网格，确定发作起源区域
- 这也为研究者提供了珍贵的机会：在清醒的人脑上直接记录语言、记忆、语音处理等高级认知功能

**English**:
**ECoG (Electrocorticography,（皮层脑电图）)** is essentially "EEG under the skull" — electrodes are placed directly on the cortical surface:

- **Much better spatial resolution**: ~mm (vs. EEG's ~cm), because signals do not have to traverse the skull
- **Still excellent temporal resolution**: ~milliseconds
- **Highly invasive**: requires craniotomy（开颅手术）; only performed for **clinical necessity**
- Primary use: **pre-surgical epilepsy mapping（癫痫术前定位）** — electrode grids placed on the brain of awake patients to localize seizure origins
- This gives researchers rare access to directly record language, memory, and speech processing in the awake human brain

**例子 Example**：
An epilepsy patient scheduled for surgery may have an ECoG grid implanted for 1-2 weeks. During this time, researchers can ask the patient to perform tasks — say words, recognize faces, recall memories — while recording directly from the cortical surface with millimeter precision. This is how we know, for example, which specific cortical patches are critical for speech production. It is a unique window into the human brain that would be impossible to obtain otherwise.

**关联知识点**：`[[EEG]]` `[[癫痫]]` `[[语言]]` `[[侵入性记录]]`

---

### 8. fMRI: Functional MRI and the BOLD Signal / 功能性磁共振成像和 BOLD 信号

> 📑 **Slides 22-23**
> ![Slide 22](images/lec18/slide-22.png)
> ![Slide 23](images/lec18/slide-23.png)

**中文解释**：
**fMRI（功能性磁共振成像）**是目前人类脑功能研究中最常用的方法：

**核心原理——BOLD 信号**：
1. 神经元活动增加 → **代谢需求增加（metabolic demand）**
2. 局部血流增加，带来更多**含氧血红蛋白（oxygenated hemoglobin）**
3. 含氧和脱氧血红蛋白（deoxygenated hemoglobin）的**磁性不同** → 可被 MRI 检测
4. 这就是 **BOLD 信号（Blood Oxygen Level Dependent，血氧水平依赖信号）**

**关键特点**：
- **全脑覆盖（whole brain coverage）**：一次扫描可以看到整个大脑
- **空间分辨率 ~1-3 mm**：每个体素（voxel）包含约 **100 万个神经元**
- **时间分辨率差：4-6 秒的血流动力学响应（hemodynamic response）**——这意味着 fMRI 测量的是**血流变化，而不是直接的神经活动**
- **非侵入性**，适用于人类

**核心局限**：fMRI 是对神经活动的**间接测量**——它测的是血流变化的代理指标，而非神经元的电活动本身。时间分辨率慢（秒级），无法捕捉快速的神经动态。

**English**:
**fMRI (functional MRI,（功能性磁共振成像）)** is the most widely used method for studying human brain function:

**Core principle — the BOLD signal（BOLD 信号）**:
1. Increased neural activity → increased **metabolic demand（代谢需求）**
2. Local blood flow increases, delivering more **oxygenated hemoglobin（含氧血红蛋白）**
3. Oxygenated and deoxygenated hemoglobin have **different magnetic properties** → detectable by MRI
4. This is the **BOLD (Blood Oxygen Level Dependent) signal（血氧水平依赖信号）**

Key features: **Whole brain coverage**; spatial resolution ~1-3 mm (each voxel contains ~1 million neurons); **poor temporal resolution: 4-6 second hemodynamic response** — fMRI measures blood flow, **not neural activity directly**; non-invasive, suitable for humans.

Critical limitation: fMRI is an **indirect measure（间接测量）** of neural activity. Its temporal resolution (seconds) cannot capture fast neural dynamics.

**例子 Example**：
In a classic fMRI experiment, you show a participant pictures of faces and houses in alternating blocks. The fusiform face area (FFA) shows higher BOLD signal during face blocks, while the parahippocampal place area (PPA) shows higher signal during house blocks. This tells you these regions *correlate with* processing faces and places — but not whether they are *necessary* for it. Also, because the BOLD response takes 4-6 seconds to peak, if a face is shown for just 100 ms, the fMRI "blurs" this event across several seconds.

**关联知识点**：`[[BOLD 信号]]` `[[血流动力学]]` `[[全脑成像]]` `[[相关性 vs 因果性]]`

---

### 9. In-Vivo Calcium Imaging / 在体钙成像

> 📑 **Slides 24-27**
> ![Slide 24](images/lec18/slide-24.png)
> ![Slide 25](images/lec18/slide-25.png)
> ![Slide 26](images/lec18/slide-26.png)
> ![Slide 27](images/lec18/slide-27.png)

**中文解释**：
**钙成像（Calcium Imaging）**是一种在动物实验中广泛使用的高分辨率功能记录方法：

**原理**：
- 使用 **GCaMP** 蛋白——由 **GFP（绿色荧光蛋白）** + **钙调蛋白（calmodulin）** 融合而成
- 当神经元产生动作电位时，**Ca2+（钙离子）**涌入细胞
- 钙调蛋白与 Ca2+ 结合后**改变构象**，使 GFP 的荧光强度增加约 **10 倍**
- 用**红外激光/LED** 透过小鼠脑内植入的玻璃窗照射，检测荧光变化

**特点**：
- **单细胞甚至树突级分辨率**——可以看到单个神经元的活动
- 可同时记录**数百到数千个神经元**
- 时间分辨率约 **~100 毫秒**（比 EEG 慢，因为钙信号比电信号慢）
- **需要基因改造**——目前只能用于动物（小鼠最常见）
- **不能用于人类**

小鼠可以戴上微型显微镜（miniature microscope / miniscope）自由活动，同时实时记录神经元的钙荧光信号。

**English**:
**Calcium imaging（钙成像）** is a high-resolution functional recording method widely used in animal research:

**Principle**: Uses **GCaMP** protein — a fusion of **GFP (green fluorescent protein,（绿色荧光蛋白）)** + **calmodulin（钙调蛋白, a calcium-binding protein）**. When a neuron fires an action potential, **Ca2+（钙离子）** floods into the cell. Calmodulin binds Ca2+ and undergoes a **conformational change（构象变化）**, increasing GFP fluorescence ~**10-fold**. An **infrared laser/LED** shines through a glass window implanted in the mouse skull to detect fluorescence changes.

Features: **Single-cell and even dendrite-level resolution**; can simultaneously image **hundreds to thousands of neurons**; temporal resolution ~**100 ms** (slower than EEG because calcium signals are slower than electrical signals); **requires genetic modification（基因改造）** — currently only in animals (mainly mice); **not used in humans**.

Mice can wear a **miniature microscope (miniscope)** and move freely while neural calcium fluorescence is recorded in real time.

**例子 Example**：
Imagine you want to know which neurons in a mouse's hippocampus are active as it navigates a maze. With calcium imaging, you express GCaMP in hippocampal neurons, implant a glass window, and attach a tiny microscope to the mouse's head. As the mouse runs through the maze, you see individual neurons flicker bright green each time they fire — you can literally watch hundreds of "place cells" light up at different locations. This would be impossible with fMRI (too low resolution) or EEG (too low spatial precision).

**关联知识点**：`[[GCaMP]]` `[[绿色荧光蛋白]]` `[[钙调蛋白]]` `[[动作电位]]` `[[小鼠模型]]`

---

### 10. Methods Comparison: Imaging and Recording / 方法对比：成像与记录

> 📑 **Slide 28**
> ![Slide 28](images/lec18/slide-28.png)

**中文解释**：
以下是所有功能成像/记录方法的对比总结：

| 方法 | 空间分辨率 | 时间分辨率 | 侵入性？ | 人类可用？ | 覆盖范围 |
|------|-----------|-----------|---------|-----------|---------|
| **fMRI** | ~1-3 mm | ~秒 | 否 | 是 | 全脑 |
| **EEG** | ~厘米 | ~毫秒 | 否 | 是 | 全头皮表面（皮层） |
| **ECoG** | ~毫米 | ~毫秒 | 临床需要 | 是（临床） | 部分皮层 |
| **单细胞记录** | 单细胞 | ~毫秒 | 是 | 仅研究 | 局部脑区 |
| **Neuropixels** | 单细胞 x 数百 | ~毫秒 | 是 | 研究 + 早期临床 | 多个脑区 |
| **Ca2+ 成像** | 单细胞 + 树突 | ~100 ms | 是（动物） | 尚不可用 | 数百至数千神经元 |

**核心规律**：想要高空间分辨率 → 通常需要侵入性操作；想要人类可用 → 通常牺牲空间分辨率或覆盖范围。

**English**:
The summary table of all functional imaging/recording methods reveals the fundamental tradeoffs: **high spatial resolution** generally requires **invasive procedures**; **human compatibility** usually means sacrificing spatial resolution or coverage. No single method excels on all dimensions — this is why neuroscientists use **converging evidence** from multiple methods to build a complete picture.

**例子 Example**：
To study how the brain processes language, you might use fMRI for whole-brain mapping (which regions activate?), EEG for millisecond timing (when does processing happen?), and ECoG in epilepsy patients for both spatial and temporal precision in specific cortical patches. Each method fills in a different piece of the puzzle that the others cannot provide.

**关联知识点**：`[[空间分辨率]]` `[[时间分辨率]]` `[[方法学]]` `[[汇聚证据]]`

---

### 11. Correlation, Necessity, and Sufficiency / 相关、必要和充分

> 📑 **Slides 29-30**
> ![Slide 29](images/lec18/slide-29.png)
> ![Slide 30](images/lec18/slide-30.png)

**中文解释**：
建立脑区与行为之间的因果关系，需要理解三个层次的证据：

1. **相关性（Correlation）**：A 和 B 同时发生。
   - 例子：fMRI 显示看脸时**梭状回面孔区（Fusiform Face Area, FFA）**激活 → 说明 FFA 的活动与面孔处理**相关**，但不能证明因果关系。

2. **必要性（Necessity）**：没有 A，B 就不发生。
   - 例子：**抑制/损伤（Inhibition/Damage）**——移除脑区 X → 行为 Y 消失 → 说明 X 对 Y 是**必要的**。

3. **充分性（Sufficiency）**：只要有 A，B 就发生。
   - 例子：**刺激（Stimulation）**——激活回路 X → 行为 Y 出现 → 说明 X 对 Y 是**充分的**。

**完整的因果证据**需要同时证明必要性和充分性。大多数方法只能建立其中一种。

**English**:
Establishing a causal brain-behavior relationship requires three levels of evidence:

1. **Correlation（相关性）**: A and B co-occur. Example: fMRI shows the **Fusiform Face Area (FFA,（梭状回面孔区）)** activates during face viewing — FFA activity *correlates with* face processing.

2. **Necessity（必要性）**: Without A, B does not happen. Example: Lesion or inhibition — remove/disrupt region X → behavior Y is lost → X is *necessary* for Y.

3. **Sufficiency（充分性）**: Whenever A occurs, B happens. Example: Stimulation — activate circuit X → behavior Y occurs → X is *sufficient* for Y.

**Complete causal evidence** requires demonstrating both necessity and sufficiency. Most methods can only establish one.

**例子 Example**：
Is the motor cortex *necessary* for voluntary movement? If you lesion it, the patient cannot move the contralateral side — yes, it is necessary. Is it *sufficient*? If you stimulate it with an electrode, the contralateral muscles twitch — yes, it is sufficient. For many other brain-behavior relationships, we have correlation but not both necessity and sufficiency, which is why the field keeps developing new tools.

**关联知识点**：`[[因果推断]]` `[[损伤研究]]` `[[脑刺激]]` `[[fMRI]]`

---

### 12. Lesion Studies and TMS / 损伤研究和经颅磁刺激

> 📑 **Slides 31-32**
> ![Slide 31](images/lec18/slide-31.png)
> ![Slide 32](images/lec18/slide-32.png)

**中文解释**：
**损伤研究（Lesion Studies）**是最早的因果方法：
- 通过观察脑损伤（自然事故、中风、手术）后的行为变化来推断脑区功能
- 经典例子：Phineas Gage 的额叶损伤导致性格巨变；Broca 的患者左额叶损伤导致失语
- 局限：损伤是**永久的、不精确的（messy）**，往往影响多个区域和通路

**TMS（经颅磁刺激）**是一种优雅的现代替代方案：
- 快速变化的磁场在皮层下方感应出电流，**短暂干扰 ~1-2 cm 的皮层区域**
- **可逆的（easily reversible）**——效果只持续短暂时间
- 可以在**健康被试**上使用——不需要等待意外损伤
- **高时间分辨率**——可以精确控制干扰的时间点
- 临床应用：治疗**抵抗性 OCD（强迫症）**和**戒烟**；有望治疗慢性疼痛、焦虑、PTSD
- 局限：只能刺激**皮层表面**——深部结构无法到达

**English**:
**Lesion studies（损伤研究）** are the original causal approach: observing behavioral changes after brain damage (accidents, stroke, surgery) to infer regional function. Classic examples: Phineas Gage's frontal lobe damage causing personality change; Broca's patient with left frontal damage causing aphasia. Limitation: lesions are **permanent, imprecise (messy)**, often affecting multiple regions and pathways.

**TMS (Transcranial Magnetic Stimulation,（经颅磁刺激）)** is an elegant modern alternative:
- Rapidly changing magnetic field induces electrical current in underlying cortex, **briefly disrupting a ~1-2 cm patch**
- **Easily reversible** — effects are transient
- Can be used on **healthy participants** — no need to wait for accidental damage
- **High temporal resolution** — can precisely time the disruption
- Clinical uses: treatment-resistant **OCD（强迫症）** and **smoking cessation（戒烟）**; promising for chronic pain, anxiety, PTSD
- Limitation: can only reach **surface cortex（皮层表面）** — deep structures are inaccessible

**例子 Example**：
Want to test whether the visual cortex is necessary for conscious visual perception at 100 ms after stimulus onset? With TMS, you can show a participant a brief visual stimulus, then deliver a TMS pulse to the visual cortex at exactly 100 ms — if the participant can no longer report seeing the stimulus, you have demonstrated necessity with precise temporal control. Try doing that with a lesion study — impossible, because lesions are permanent and do not have millisecond timing.

**关联知识点**：`[[必要性]]` `[[皮层干扰]]` `[[Broca]]` `[[Phineas Gage]]` `[[临床神经调控]]`

---

### 13. DBS: Deep Brain Stimulation / 脑深部电刺激

> 📑 **Slide 33**
> ![Slide 33](images/lec18/slide-33.png)

**中文解释**：
**DBS（脑深部电刺激）**是一种通过手术植入电极来持续刺激深部脑结构的方法：

- 手术植入的电极持续向深部核团输送**电刺激（continuous electrical stimulation）**
- 最成熟的应用：**帕金森病震颤（Parkinson's tremor）**——刺激丘脑底核（subthalamic nucleus）可以显著减少震颤
- 其他应用：**抑郁症（depression）**、**癫痫（epilepsy）**、**OCD（强迫症）**
- 建立的是**充分性（sufficiency）**——刺激该区域→产生或改变行为
- 局限：刺激是**粗糙的（blunt）**——电流会影响附近所有的细胞和纤维，无法选择性地只激活某一类神经元

**English**:
**DBS (Deep Brain Stimulation,（脑深部电刺激）)** uses surgically implanted electrodes to deliver **continuous electrical stimulation（持续电刺激）** to deep brain structures:

- Most established application: **Parkinson's tremor（帕金森震颤）** — stimulating the subthalamic nucleus（丘脑底核）dramatically reduces tremor
- Also used for **depression（抑郁症）**, **epilepsy（癫痫）**, **OCD（强迫症）**
- Establishes **sufficiency（充分性）** — stimulating region X → behavior Y changes
- Limitation: stimulation is **blunt（粗糙的）** — current affects all cells and fibers nearby without cell-type specificity

**例子 Example**：
A Parkinson's patient with severe tremor has DBS electrodes implanted in the subthalamic nucleus. When the device is turned on, the tremor stops almost immediately. When turned off, the tremor returns within seconds. This dramatic on/off demonstration shows that stimulating this deep structure is *sufficient* to suppress tremor — but the mechanism is blunt, as the electrode stimulates everything in its vicinity, which is why side effects (mood changes, speech difficulties) can occur.

**关联知识点**：`[[帕金森病]]` `[[充分性]]` `[[丘脑底核]]` `[[神经调控]]`

---

### 14. Optogenetics: Light-Controlled Neural Activity / 光遗传学：光控神经活动

> 📑 **Slides 34-38**
> ![Slide 34](images/lec18/slide-34.png)
> ![Slide 35](images/lec18/slide-35.png)
> ![Slide 36](images/lec18/slide-36.png)
> ![Slide 37](images/lec18/slide-37.png)
> ![Slide 38](images/lec18/slide-38.png)

**中文解释**：
**光遗传学（Optogenetics）**是神经科学近二十年最革命性的技术，结合了**遗传学 + 光学 + 神经科学**：

**原理**：
1. 通过**病毒载体（viral vectors）**或转基因动物，将**光敏蛋白（opsins / channelrhodopsin，通道视紫红质）**引入特定类型的神经元
2. 将**光纤（fiber optic cable）**植入大脑目标区域
3. 发射特定波长的光 → **通道视紫红质打开** → 离子（Na+、Ca2+）流入 → 神经元激活
4. 光关闭 → 通道关闭 → 神经元回到静息状态

**革命性优势**：
- **毫秒级精确控制（millisecond precision）**——光开即激活，光关即停止
- **细胞类型特异性（cell-type specific）**——只激活表达光敏蛋白的特定神经元类型
- 可以同时建立**必要性和充分性**——用激活型视蛋白（如 channelrhodopsin）证明充分性，用抑制型视蛋白（如 halorhodopsin）证明必要性

**局限**：
- **高度侵入性**——需要基因操作和植入光纤
- 目前主要用于**动物实验**（小鼠最常见）
- 尚未常规用于人类（未来可能）

**演示实验**：刺激小鼠 BNST（终纹床核）到 LH（外侧下丘脑）的通路 → 立即诱发进食行为。光打开，小鼠开始吃东西；光关闭，进食停止。这证明了该通路对进食的**充分性**。

**English**:
**Optogenetics（光遗传学）** is the most revolutionary neuroscience technique of the past two decades, combining **genetics + optics + neuroscience**:

**Principle**:
1. Introduce **light-sensitive proteins (opsins / channelrhodopsin,（通道视紫红质）)** into genetically defined neurons via **viral vectors（病毒载体）** or transgenic animals
2. Implant a **fiber optic cable（光纤）** into the target brain area
3. Deliver specific wavelength of light → **channelrhodopsin opens** → ions (Na+, Ca2+) flow in → neuron activates
4. Light off → channel closes → neuron returns to resting state

**Revolutionary advantages**:
- **Millisecond-precision control（毫秒级精确控制）**
- **Cell-type specificity（细胞类型特异性）** — only activates neurons expressing the opsin
- Can establish both **necessity and sufficiency** — use excitatory opsins (channelrhodopsin) for sufficiency, inhibitory opsins (halorhodopsin) for necessity

**Limitations**: Highly invasive (genetic manipulation + fiber implant); currently mainly in **animal research**; not yet routine in humans.

**Demo experiment**: Photostimulation of the mouse **BNST (bed nucleus of the stria terminalis,（终纹床核）)** to **LH (lateral hypothalamus,（外侧下丘脑）)** pathway → immediately evokes feeding behavior. Light on = eating starts; light off = eating stops. This demonstrates **sufficiency** of this pathway for feeding.

**例子 Example**：
Compare optogenetics to DBS: both can stimulate neurons. But DBS is like using a megaphone in a crowded room — everyone nearby hears it (all cell types are stimulated). Optogenetics is like calling one specific person's phone — only that person (cell type) responds. This cell-type specificity is what makes optogenetics so powerful for dissecting neural circuits.

**关联知识点**：`[[通道视紫红质]]` `[[病毒载体]]` `[[因果操控]]` `[[进食行为]]` `[[细胞类型特异性]]`

---

### 15. Methods Comparison: Causal Manipulation / 方法对比：因果操控

> 📑 **Slide 39**
> ![Slide 39](images/lec18/slide-39.png)

**中文解释**：
以下是所有因果操控方法的对比总结：

| 方法 | 机制 | 空间精度 | 因果声明 | 人类可用？ |
|------|------|---------|---------|-----------|
| **损伤研究** | 自然/手术损伤 | 脑区级（~cm） | 必要性（粗糙、永久） | 是（偶然） |
| **TMS** | 磁场干扰皮层 | ~1-2 cm | 必要性（干净、可逆） | 是 |
| **DBS** | 植入电极电刺激 | mm-cm | 充分性（粗糙） | 是（临床） |
| **光遗传学** | 光控离子通道，细胞类型特异 | 细胞类型级 | 必要性 + 充分性 | 动物；未来人类 |

**核心要点**：光遗传学是唯一能同时建立必要性和充分性的工具，且具有细胞类型特异性——这就是为什么它被认为是革命性的。但它目前无法用于人类。TMS 是人类研究中最干净的可逆性因果工具。

**English**:
The manipulation methods comparison reveals a clear hierarchy: **optogenetics** is the only tool that can establish both necessity and sufficiency with cell-type specificity — but it is limited to animals. **TMS** is the cleanest reversible causal tool for human research but is limited to surface cortex. **DBS** reaches deep structures in humans but is blunt and invasive. **Lesion studies** provide causal evidence but are messy and permanent. The ideal neuroscience toolkit combines multiple methods for converging evidence.

**例子 Example**：
To fully understand the neural basis of fear, you might: (1) use fMRI in humans to identify the amygdala as correlated with fear (correlation), (2) study patients with amygdala lesions who show reduced fear (necessity in humans), (3) use TMS on cortical regions connected to amygdala to test their necessity in healthy humans, and (4) use optogenetics in mice to activate specific amygdala cell types and show they are sufficient to produce fear responses. Each method contributes a unique piece of evidence.

**关联知识点**：`[[因果推断]]` `[[光遗传学]]` `[[TMS]]` `[[DBS]]` `[[汇聚证据]]`

---

## 重点难点 Key Takeaways

- **重点1**：Marr 的三个分析层次（计算、算法、实现）——仅了解大脑的物理实现不足以解释行为，还需要理解计算目标和算法策略
- **重点2**：结构成像（X-ray → CT → MRI）的演进——MRI 凭借无辐射和优秀的软组织对比度成为金标准
- **重点3**：EEG 拥有极高的时间分辨率（~ms）但空间分辨率差（~cm）；fMRI 则相反——全脑覆盖和较好的空间分辨率（~mm）但时间分辨率差（~s）
- **重点4**：BOLD 信号是对神经活动的间接测量——它反映的是血流变化，有 4-6 秒的延迟
- **重点5**：钙成像（GCaMP）通过钙离子浓度变化间接检测神经活动，实现单细胞分辨率，但仅限动物
- **重点6**：相关性 vs 必要性 vs 充分性——大多数成像方法只能建立相关性，因果性需要操纵实验
- **重点7**：光遗传学是唯一能同时证明必要性和充分性且具有细胞类型特异性的工具
- **难点**：理解每种方法的物理原理（MRI 的磁共振、EEG 的电场衰减、fMRI 的 BOLD 血流动力学、钙成像的 GCaMP 分子机制）以及它们各自的根本局限性

## 问题与疑惑 Questions

- [ ] How does MRI actually generate contrast between gray and white matter at the physical level — what is different about the hydrogen atoms in each tissue type?
- [ ] If fMRI measures blood flow rather than neural activity, could there be situations where neural activity increases but blood flow does not follow — and would fMRI miss this entirely?
- [ ] EEG primarily captures cortical pyramidal neuron activity — what about inhibitory interneurons? Are their signals invisible to EEG?
- [ ] Optogenetics requires genetic modification — what are the ethical and practical barriers to eventually using it in humans?
- [ ] Could combining EEG (high temporal resolution) with fMRI (high spatial resolution) simultaneously give us the "best of both worlds," and what are the technical challenges?

---

<details>
<summary>📑 Complete Slides Reference</summary>

![Slide 01](images/lec18/slide-01.png)
![Slide 02](images/lec18/slide-02.png)
![Slide 03](images/lec18/slide-03.png)
![Slide 04](images/lec18/slide-04.png)
![Slide 05](images/lec18/slide-05.png)
![Slide 06](images/lec18/slide-06.png)
![Slide 07](images/lec18/slide-07.png)
![Slide 08](images/lec18/slide-08.png)
![Slide 09](images/lec18/slide-09.png)
![Slide 10](images/lec18/slide-10.png)
![Slide 11](images/lec18/slide-11.png)
![Slide 12](images/lec18/slide-12.png)
![Slide 13](images/lec18/slide-13.png)
![Slide 14](images/lec18/slide-14.png)
![Slide 15](images/lec18/slide-15.png)
![Slide 16](images/lec18/slide-16.png)
![Slide 17](images/lec18/slide-17.png)
![Slide 18](images/lec18/slide-18.png)
![Slide 19](images/lec18/slide-19.png)
![Slide 20](images/lec18/slide-20.png)
![Slide 21](images/lec18/slide-21.png)
![Slide 22](images/lec18/slide-22.png)
![Slide 23](images/lec18/slide-23.png)
![Slide 24](images/lec18/slide-24.png)
![Slide 25](images/lec18/slide-25.png)
![Slide 26](images/lec18/slide-26.png)
![Slide 27](images/lec18/slide-27.png)
![Slide 28](images/lec18/slide-28.png)
![Slide 29](images/lec18/slide-29.png)
![Slide 30](images/lec18/slide-30.png)
![Slide 31](images/lec18/slide-31.png)
![Slide 32](images/lec18/slide-32.png)
![Slide 33](images/lec18/slide-33.png)
![Slide 34](images/lec18/slide-34.png)
![Slide 35](images/lec18/slide-35.png)
![Slide 36](images/lec18/slide-36.png)
![Slide 37](images/lec18/slide-37.png)
![Slide 38](images/lec18/slide-38.png)
![Slide 39](images/lec18/slide-39.png)

</details>
