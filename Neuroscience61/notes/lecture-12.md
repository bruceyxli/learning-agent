# Lecture 12: Vision 1 — From Light to Neural Code / 视觉1：从光到神经编码

> 日期: 2026-03-03 | 难度: ⭐⭐⭐ | 状态: 学习中

## 概要 Summary

This lecture introduces vision as the dominant primate sense, emphasizing that vision is an act of **inference** (推断), not passive recording. It traces the complete visual pathway: light enters the eye, is transduced by photoreceptors (rods and cones) in the retina, processed through retinal circuits with center-surround receptive fields, relayed through the LGN (lateral geniculate nucleus) in the thalamus, and finally reaches the primary visual cortex (V1), where neurons exhibit orientation and direction selectivity — a groundbreaking discovery by Hubel & Wiesel (Nobel Prize, 1981).

---

## 核心知识点 Key Concepts

---

### 1. Vision: The Dominant Primate Sense / 视觉：灵长类的主导感觉

> 📑 **Slides 5**
> ![Slide 5](images/lec12/slide-05.png)

**中文解释**：
人类和大多数灵长类动物是昼行性动物（diurnal），在光线充足的环境中进化。视觉在所有感觉中提供了最大的信息带宽和空间分辨率。一些惊人的数字：
- **1/3 的大脑皮层**专门用于处理视觉信息——数十亿神经元
- 每只眼睛约有 **1亿个光感受器**（相当于约100百万像素的相机）
- 没有其他感觉能接近视觉的空间分辨率和信息吞吐量

**English**:
Humans and most primates are diurnal — we evolved in well-lit environments where vision provides an extraordinary information advantage. No other sense comes close to vision's spatial resolution and bandwidth. About one-third of the cerebral cortex（大脑皮层） — billions of neurons — is devoted purely to processing visual information. Each eye contains approximately 100 million photoreceptors（光感受器）, comparable to a ~100 megapixel camera.

**例子 Example**：
Think about walking into a crowded intersection like Shibuya Crossing in Tokyo. In a single glance, your visual system identifies hundreds of people, reads signs, tracks moving cars, judges distances, and recognizes faces — all simultaneously and effortlessly. No other sense can deliver this much information this quickly.

**关联知识点**：`[[大脑皮层]]` `[[光感受器]]` `[[感觉系统]]`

---

### 2. Vision Is Not a Camera — Vision as Inference / 视觉不是相机——视觉是推断

> 📑 **Slides 6-12**
> ![Slide 6](images/lec12/slide-06.png)
> ![Slide 8](images/lec12/slide-08.png)
> ![Slide 9](images/lec12/slide-09.png)

**中文解释**：
这是本讲最核心的哲学观点：**视觉不是被动记录，而是主动推断（inference）**。

相机 vs 大脑的根本区别：
- **相机（Camera）记录**：忠实捕捉物理世界中实际存在的光信号，不做任何解释
- **大脑（Brain）推断**：利用上下文、先验知识和期望，对世界进行近似估计

证据——视觉错觉（visual illusions）：
- 色彩恒常性错觉（color constancy illusion）：slides 中展示了两组看起来颜色完全不同的物体（在黄色背景和蓝色背景上），但实际上被箭头指向的区域具有完全相同的物理颜色（像素值相同）。你的大脑根据周围环境的颜色"推断"出不同的颜色感知
- 这证明你看到的颜色不是光的物理属性，而是大脑的计算结果

**English**:
This is the central philosophical point of the lecture: **vision is an act of inference, not recording**. A camera faithfully captures what is physically there — no interpretation. Your brain, however, makes approximations of the world using context, prior knowledge, and expectation. Visual illusions powerfully demonstrate this: the slides show objects that appear completely different colors on yellow vs. blue backgrounds, but the actual pixel values at the indicated points are identical. Your brain computes color relative to the surrounding context — it doesn't just read the wavelength. This means what you "see" is a construction, not a direct readout of physical reality.

**例子 Example**：
Think of the famous "dress" illusion (blue/black or white/gold) that went viral — the same physical image on a screen is interpreted as completely different colors by different brains, depending on each person's implicit assumptions about the lighting conditions. Your brain is constantly making educated guesses about the world, not passively photographing it.

**关联知识点**：`[[视觉错觉]]` `[[颜色恒常性]]` `[[感知]]`

---

### 3. The Eye: Anatomy and Key Structures / 眼球：解剖结构

> 📑 **Slides 13-16**
> ![Slide 15](images/lec12/slide-15.png)
> ![Slide 16](images/lec12/slide-16.png)

**中文解释**：
视觉通路的起点是眼睛（eye）。光进入眼球后经历以下路径：

关键结构：
- **角膜（Cornea）和晶状体（Lens）**：将入射光聚焦到视网膜上，类似相机镜头
- **瞳孔（Pupil）**：控制进光量的可调节开口（虹膜 iris 控制其大小）
- **视网膜（Retina）**：贴在眼球后部的光敏感细胞层，**光转导（phototransduction）在这里发生**——光信号在这里被转换成神经信号
- **中央凹（Fovea）**：视网膜中央的高敏锐度区域，光感受器密度最高，负责清晰视觉和颜色视觉
- **视盘（Optic disc）**：视神经离开眼球的位置——这里**没有光感受器**，所以形成**盲点（blind spot）**

盲点演示：闭上右眼，左眼盯着 + 号，慢慢前后移动距离，当圆点恰好落在盲点上时它会"消失"。你的大脑会自动"填补"这个缺失区域——这又是视觉推断的另一个例子！

**English**:
The visual pathway begins at the eye. Key structures include:
- **Cornea & Lens**: Focus incoming light onto the retina (like a camera lens)
- **Pupil**: Adjustable aperture controlled by the iris（虹膜）
- **Retina（视网膜）**: Light-sensitive sheet lining the back of the eye where phototransduction（光转导）happens — this is where light is converted to neural signals
- **Fovea（中央凹）**: High-acuity center with densely packed photoreceptors; enables sharp vision and color vision
- **Optic disc（视盘）**: Where the optic nerve exits — no photoreceptors here, creating the **blind spot（盲点）**

The blind spot demo is striking: your brain automatically "fills in" the missing region, so you never notice the gap. This is yet another example of vision as active inference rather than passive recording.

**例子 Example**：
The eye is like a sophisticated camera body: the cornea and lens are the optical system, the iris/pupil is the aperture control, and the retina is the image sensor. But unlike a camera sensor, the retina is also a computer — it doesn't just capture light, it begins processing the image before sending it to the brain.

**关联知识点**：`[[视网膜]]` `[[光转导]]` `[[盲点]]` `[[中央凹]]`

---

### 4. Photoreceptors: Rods and Cones / 光感受器：视杆细胞和视锥细胞

> 📑 **Slides 18-22**
> ![Slide 18](images/lec12/slide-18.png)
> ![Slide 20](images/lec12/slide-20.png)
> ![Slide 22](images/lec12/slide-22.png)

**中文解释**：
视网膜包含两种光感受器：

**视杆细胞（Rods）**：
- 每只眼约 **~1.2亿个**
- 对微弱光线极其敏感——负责暗光/夜间视觉（scotopic vision）
- **不能感知颜色**，只能感知灰度（grayscale）
- 集中分布在**视网膜周边**
- **中央凹区域没有**视杆细胞

**视锥细胞（Cones）**：
- 每只眼约 **~600万个**
- 需要较强光线——负责日间视觉（photopic vision）
- 有**三种类型**：S（短波长/蓝色）、M（中波长/绿色）、L（长波长/红色）→ 产生颜色视觉
- **密集分布在中央凹**
- 负责高敏锐度（high acuity）视觉

视杆和视锥细胞的结构：
- **外段（Outer segment）**：由折叠膜盘组成，光感受器蛋白（rhodopsin/视紫红质 和 cone-opsins/视锥蛋白）位于此
- **内段（Inner segment）**：基本细胞机构（细胞核、线粒体等）
- **突触末端（Synaptic ending）**：与下游神经元形成突触

**English**:
The retina contains two types of photoreceptors:

**Rods（视杆细胞）**: ~120 million per eye, extremely sensitive to dim light, no color (grayscale only), concentrated in the periphery（周边视网膜）, absent from the fovea.

**Cones（视锥细胞）**: ~6 million per eye, require more light (daylight vision), come in three types — S (short/blue, peak ~420nm), M (medium/green, peak ~530nm), L (long/red, peak ~560nm) — densely packed in the fovea, responsible for high acuity and color vision.

Each photoreceptor has an **outer segment**（外段）made of membrane disks containing light-sensitive proteins (rhodopsin in rods, cone-opsins in cones), an **inner segment**（内段）with basic cellular machinery, and a **synaptic ending**（突触末端）.

**例子 Example**：
This explains why you can see better at night by looking slightly to the side rather than directly at a dim star — rods (which are better in low light) are concentrated in the periphery, not the fovea. Conversely, to read fine text, you must look directly at it because high-acuity cones are packed in the fovea. Also, this is why "everything looks gray at night" — only rods are active in dim light, and rods don't encode color.

**关联知识点**：`[[视网膜]]` `[[视紫红质]]` `[[中央凹]]` `[[颜色视觉]]`

---

### 5. Phototransduction: Turning Light Into Voltage / 光转导：将光转变为电压

> 📑 **Slide 23**
> ![Slide 23](images/lec12/slide-23.png)

**中文解释**：
光转导（phototransduction）是将光子（photon）转换为电信号的过程，分为四个步骤：

1. **光子击中光感受器蛋白**：rhodopsin（视杆）或 opsin（视锥）吸收光子
2. **光感受器蛋白改变形状**：发生结构异构化（structural isomerization）——一个分子的物理形状从弯曲变为伸直
3. **G蛋白级联反应激活**：产生巨大的信号放大——**一个光子 → 数千个离子通道事件**
4. **Na+ 通道关闭**：视杆/视锥细胞发生超极化（hyperpolarize）→ 信号向前传递

关键事实：**一个光子就足以触发整个级联反应**——这是生物学中最灵敏的检测系统之一！

注意一个反直觉的特点：光感受器在**有光时超极化**（不是去极化）。在黑暗中，Na+ 通道持续开放，细胞处于相对去极化状态并持续释放神经递质。光照关闭通道，细胞超极化，减少递质释放。这是视觉系统独特的"反向"信号编码方式。

**English**:
Phototransduction（光转导）converts photons into voltage changes in four steps:
1. **Photon hits** rhodopsin (rods) or opsin (cones)
2. **Photoreceptor protein changes shape** — structural isomerization（结构异构化）
3. **G-protein cascade activates** — massive amplification: 1 photon → thousands of ion channel events
4. **Na+ channels close** → rod/cone **hyperpolarizes**（超极化）→ signal passes forward

Key fact: **ONE PHOTON** is enough to trigger this entire cascade — one of the most sensitive detection systems in biology.

Note the counterintuitive feature: photoreceptors **hyperpolarize** in response to light (not depolarize). In darkness, Na+ channels are open and the cell tonically releases neurotransmitter. Light closes channels → hyperpolarization → reduced transmitter release.

**例子 Example**：
The amplification cascade works like a row of dominoes. One photon tips the first domino (isomerizes rhodopsin), which activates a G-protein that activates many molecules of phosphodiesterase, each of which destroys many molecules of cGMP, each of which was holding open an ion channel. One tiny photon → thousands of channels closing. It's like one match starting a forest fire — a tiny input produces a massive output.

**关联知识点**：`[[G蛋白]]` `[[离子通道]]` `[[动作电位]]` `[[超极化]]`

---

### 6. Color Vision and Trichromacy / 颜色视觉与三色视觉

> 📑 **Slides 24-28**
> ![Slide 24](images/lec12/slide-24.png)
> ![Slide 25](images/lec12/slide-25.png)
> ![Slide 27](images/lec12/slide-27.png)
> ![Slide 28](images/lec12/slide-28.png)

**中文解释**：
人眼只能检测电磁波谱中很窄的一段：**~400-700纳米**（可见光）。

**三色视觉（Trichromatic vision）的工作原理**：
- 三种视锥细胞：**S锥（短波长, ~420nm, 蓝色）**、**M锥（中波长, ~530nm, 绿色）**、**L锥（长波长, ~560nm, 红色）**
- 颜色感知**不是**由单个视锥细胞决定的，而是由**下游视觉区域比较三种视锥细胞的输出比例**来计算的
- 大脑计算比率：L发射了多少 vs M发射了多少 vs S发射了多少？
- **色盲（colorblindness）**通常是由于缺少或改变了 M 或 L 视锥细胞

有趣事实：**螳螂虾（mantis shrimp）有16种光感受器**，但区分颜色的能力反而不如人类！这说明感知质量取决于大脑的计算能力，而不仅仅是感受器的数量。

**颜色的哲学本质**（John Locke, 1689）：
- **初级属性（Primary quality）**：客观存在——光的波长（~480nm = "绿色"的波长），可以用光谱仪测量
- **次级属性（Secondary quality）**：主观存在——"绿色"的体验，由大脑构建，只存在于主观体验中，无法被任何仪器测量

**感质（Qualia, 感受质）**：体验的主观感受质量。Thomas Nagel（1974）的著名问题："What is it like to be a bat?"——你可以了解蝙蝠回声定位的每一个神经元和回路，但你仍然不知道**从内部感受起来是什么样的**。那个内在的感受质量就是 quale（单数）/ qualia（复数）。

**English**:
Human eyes detect only a narrow band of the electromagnetic spectrum（电磁波谱）: ~400-700nm (visible light).

**Trichromatic vision（三色视觉）**: Three cone types — S (short, ~420nm/blue), M (medium, ~530nm/green), L (long, ~560nm/red). Color perception comes from downstream visual areas **comparing the ratio of outputs** from all three cone types. Colorblindness（色盲）usually results from a missing or altered M or L cone.

Fun fact: mantis shrimp（螳螂虾）have 16 photoreceptor types but are actually **worse** at distinguishing colors than humans! Perception quality depends on the brain's computation, not just receptor number.

**Primary vs. secondary qualities** (John Locke, 1689): Wavelength is a primary quality (objective, measurable). The *experience* of "green" is a secondary quality (subjective, exists only in the mind, unmeasurable by instruments).

**Qualia（感质）**: The subjective, felt quality of experience. You can know everything about bat echolocation — every neuron, every circuit — and still not know what it *feels like* from the inside. That inner felt quality is a quale.

**例子 Example**：
Imagine you and a friend look at the same red apple. The light reflecting off the apple has the same wavelength (~700nm) hitting both your retinas. But you can never know if the subjective experience of "red" in your friend's mind is the same as yours. Maybe what they experience as "red" is what you would call "blue" — there's no way to compare subjective experiences directly. That's the problem of qualia.

**关联知识点**：`[[电磁波谱]]` `[[色盲]]` `[[哲学]]` `[[意识]]`

---

### 7. Layered Structure of the Retina / 视网膜的分层结构

> 📑 **Slides 17, 29**
> ![Slide 17](images/lec12/slide-17.png)
> ![Slide 29](images/lec12/slide-29.png)

**中文解释**：
视网膜不仅仅是一层感光细胞——它是一个**多层神经回路**，是大脑的一部分（发育学上，视网膜实际上是从前脑突出形成的）。

视网膜的三层主要细胞（从外到内）：
1. **光感受器细胞（Photoreceptors）**：视杆和视锥细胞——位于视网膜最外层（离光源最远！光必须穿过前面的所有层才能到达它们）
2. **双极细胞（Bipolar cells）**：中间层——连接光感受器和神经节细胞
3. **视网膜神经节细胞（Retinal Ganglion Cells, RGCs）**：最内层——它们的轴突汇集形成**视神经（optic nerve）**，将信号传入大脑

关键信号类型转变：
- 光感受器和双极细胞使用**模拟信号（graded potentials / 分级电位）**——这些细胞非常小，不需要动作电位就能传递信号
- 神经节细胞使用**数字信号（action potentials / 动作电位）**——因为轴突很长（从眼睛到大脑），需要动作电位来保证长距离传导

Cajal 的经典视网膜解剖图和 Greg Dunn 的艺术作品都展示了视网膜精美的分层结构。

**English**:
The retina is not just a sensor — it's a **multi-layered neural circuit**, actually part of the brain (developmentally, it buds out from the forebrain). Three main cell layers (outer to inner):
1. **Photoreceptors（光感受器）**: Rods and cones — farthest from the light (light must pass through all other layers first!)
2. **Bipolar cells（双极细胞）**: Intermediate layer connecting photoreceptors to ganglion cells
3. **Retinal Ganglion Cells (RGCs)（视网膜神经节细胞）**: Innermost layer — their axons bundle together to form the **optic nerve（视神经）**

Critical signal-type transition: Photoreceptors and bipolar cells use **analog/graded potentials（分级电位）** (cells are small enough). RGCs use **digital/action potentials（动作电位）** because their axons must travel long distances to the brain.

**例子 Example**：
It's like the difference between a whisper chain and a telephone call. In a small room (short distances within the retina), you can whisper (graded potentials). But to send a message across town (from the eye to the brain via the optic nerve), you need a telephone (action potentials) — a signal that doesn't degrade with distance.

**关联知识点**：`[[动作电位]]` `[[分级电位]]` `[[视神经]]` `[[Cajal]]`

---

### 8. Receptive Fields / 感受野

> 📑 **Slides 30-32**
> ![Slide 30](images/lec12/slide-30.png)
> ![Slide 32](images/lec12/slide-32.png)

**中文解释**：
**感受野（Receptive field）**是感觉神经科学的核心组织原则之一。

定义：对于任何感觉神经细胞，感受野是**空间中的一个区域，当该区域受到刺激时，会改变该神经元的放电频率**。

这个概念适用于所有感觉系统：
- **触觉的感受野**：皮肤上的一片区域，触摸该区域会激活特定的触觉神经元
- **味觉的感受野**：舌头上的一个区域（苦味在后部，甜味在前部等）
- **视觉的感受野**：视野中的一片区域

**视网膜神经节细胞（RGC）的中心-环绕感受野（Center-surround receptive fields）**：

RGC 不是简单地"光来了就发放"。它们有特殊的感受野结构：

- **ON-center 细胞**：中心区域有光 → 兴奋（发放增加）；周围环形区域有光 → 抑制（发放减少）
- **OFF-center 细胞**：中心区域有光 → 抑制；周围环形区域有光 → 兴奋

这种结构的功能：**对比度检测（contrast detection）**！
- 如果整个感受野均匀照明（中心+环绕都亮），兴奋和抑制相互抵消 → 弱反应
- 如果只有中心亮而环绕暗（或反过来）→ 强反应
- 这意味着视网膜从一开始就在检测**亮度变化/边缘**，而不是绝对亮度

**English**:
A **receptive field（感受野）** is the region of space that, when stimulated, changes a neuron's firing rate. This is a fundamental organizing principle across ALL sensory systems (touch, taste, vision, etc.).

**RGC center-surround receptive fields（中心-环绕感受野）**:
- **ON-center cells**: Light in center → excitation (more spikes); light in surround → inhibition (fewer spikes)
- **OFF-center cells**: Light in center → inhibition; light in surround → excitation

Function: **contrast detection（对比度检测）**! Uniform illumination across the entire receptive field produces a weak response (center and surround cancel). Maximum response occurs when center and surround are differentially illuminated (e.g., bright spot on dark background). This means the retina is already computing **edges and contrast**, not absolute brightness — computation begins in the eye itself!

**例子 Example**：
Imagine you're trying to find a black cat on a black couch — very difficult because there's no contrast. But a black cat on a white couch is instantly visible. Your retinal ganglion cells are basically "edge detectors" — they respond most strongly where brightness changes, not where brightness is uniform. This is remarkably similar to edge-detection filters in computer vision (like Sobel filters or the first layers of convolutional neural networks).

**关联知识点**：`[[视网膜神经节细胞]]` `[[对比度]]` `[[边缘检测]]` `[[卷积神经网络]]`

---

### 9. Contralateral Connectivity & the Optic Chiasm / 对侧连接与视交叉

> 📑 **Slide 34**
> ![Slide 34](images/lec12/slide-34.png)

**中文解释**：
视觉信息从眼睛到大脑的传递遵循一个关键原则：**对侧组织（contralateral organization）**——左侧视野的信息被右侧大脑半球处理，右侧视野的信息被左侧大脑半球处理。

这是如何实现的：
- 每只眼睛的视网膜分为**鼻侧（nasal）**和**颞侧（temporal）**
- 在**视交叉（optic chiasm）**处，来自每只眼睛**鼻侧视网膜**的轴突**交叉**到对侧大脑半球
- **颞侧视网膜**的轴突**不交叉**，留在同侧
- 结果：左侧视野 → 右半球；右侧视野 → 左半球

对侧组织是神经系统的一个**普遍原则**——不仅视觉如此，运动系统、体感系统也遵循这个规律（回忆：左脑控制右半身，右脑控制左半身）。

**English**:
Visual information follows a key principle: **contralateral organization（对侧组织）** — each hemisphere processes visual information from the opposite side of the visual field.

At the **optic chiasm（视交叉）**, axons from the **nasal retina（鼻侧视网膜）** of each eye cross to the opposite hemisphere, while axons from the **temporal retina（颞侧视网膜）** stay on the same side. Result: left visual field → right hemisphere; right visual field → left hemisphere.

This contralateral organization is a general principle of the nervous system — the same pattern is seen in the motor system and somatosensory system.

**例子 Example**：
If a person has a stroke damaging the right visual cortex, they will lose vision in the **left** visual field of BOTH eyes (not lose vision in the left eye). This is because the right visual cortex processes the left visual field from both eyes. Understanding this anatomy is essential for diagnosing neurological lesions in clinical medicine.

**关联知识点**：`[[视神经]]` `[[视交叉]]` `[[大脑半球]]` `[[对侧控制]]`

---

### 10. Lateral Geniculate Nucleus (LGN) / 外侧膝状体

> 📑 **Slides 33, 35-37**
> ![Slide 35](images/lec12/slide-35.png)
> ![Slide 37](images/lec12/slide-37.png)

**中文解释**：
**外侧膝状体（Lateral Geniculate Nucleus, LGN）**位于丘脑（thalamus），是视觉通路中从视网膜到视觉皮层的**中继站（relay station）**。

LGN 的关键特征：
- **六层结构（6 layers）**：每一层只接受来自**一只眼睛**的输入（不是两只眼的混合）
  - 对侧眼（contralateral）和同侧眼（ipsilateral）的输入在不同层分开
- **两种通路**：
  - **大细胞通路（Magnocellular pathway, M channel）**：处理运动和深度信息
  - **小细胞通路（Parvocellular pathway, P channel）**：处理颜色和精细细节
- LGN 神经元的感受野**看起来和 RGC 的感受野一样**——同样是中心-环绕结构
- LGN 主要是一个**信息门控站**——它并不做大量计算变换，而是根据注意力（attention）、睡眠状态等来**调节（gate）**信息是否传递到 V1

**English**:
The **Lateral Geniculate Nucleus (LGN)（外侧膝状体）** in the thalamus is the relay station between retina and visual cortex.

Key features:
- **6-layered structure**: Each layer receives input from only ONE eye (not both)
- **Two pathways**: Magnocellular (M)（大细胞通路）for motion/depth; Parvocellular (P)（小细胞通路）for color/fine detail
- LGN receptive fields look just like RGC receptive fields (center-surround)
- LGN primarily functions as a **gate**（门控站）that modulates information flow to V1 based on attentional state, arousal, sleep, etc. — it doesn't dramatically transform the visual signal

**例子 Example**：
Think of the LGN as a security checkpoint at an airport. The information (passengers/visual signals) passes through largely unchanged, but the checkpoint can speed up or slow down the flow based on conditions (heightened security = less attention; normal flow = focused attention). During sleep, the LGN largely blocks visual input from reaching the cortex, which is why you don't "see" the room while sleeping even though your eyes may be processing light.

**关联知识点**：`[[丘脑]]` `[[注意力]]` `[[视觉通路]]` `[[中心-环绕感受野]]`

---

### 11. Primary Visual Cortex (V1) & Retinotopic Map / 初级视觉皮层与视网膜拓扑映射

> 📑 **Slides 38-39**
> ![Slide 38](images/lec12/slide-38.png)
> ![Slide 39](images/lec12/slide-39.png)

**中文解释**：
**初级视觉皮层（Primary Visual Cortex, V1）**，也称为纹状皮层（striate cortex），位于大脑枕叶（occipital lobe）的后部。这里是视觉处理的皮层起点。


V1 的关键组织原则——**视网膜拓扑映射（Retinotopic map）**：
- V1 中神经元的空间排列与视网膜上的空间位置**有序对应**
- 视网膜上相邻的点在 V1 中也由相邻的神经元处理
- 类似于 Lecture 10 中讨论的 Sperry 实验中的拓扑映射（topographic map）
- 中央凹区域在 V1 中占据了不成比例的大面积（cortical magnification / 皮层放大）——因为中央凹处理最精细的视觉细节

**English**:
**Primary Visual Cortex (V1)（初级视觉皮层）**, also called striate cortex（纹状皮层）, is located at the back of the occipital lobe. It contains a **retinotopic map（视网膜拓扑映射）** — an orderly spatial arrangement of neurons that corresponds to spatial positions on the retina. Neighboring points in visual space are processed by neighboring neurons in V1. The foveal representation is disproportionately large (cortical magnification（皮层放大）) because the fovea processes the highest-resolution visual information.

**例子 Example**：
The retinotopic map is like a stretched, distorted map of the visual world painted on the back of your brain. The center of your gaze (fovea) gets a huge chunk of the map (like how Manhattan takes up a disproportionately large area on a subway map despite being geographically small), while the visual periphery gets compressed into a smaller area.

**关联知识点**：`[[拓扑映射]]` `[[Sperry实验]]` `[[枕叶]]` `[[皮层放大]]`

---

### 12. Hubel & Wiesel: Orientation and Direction Selectivity in V1 / Hubel & Wiesel：V1 的方向选择性

> 📑 **Slides 40-43**
> ![Slide 40](images/lec12/slide-40.png)
> ![Slide 42](images/lec12/slide-42.png)
> ![Slide 43](images/lec12/slide-43.png)

**中文解释**：
David Hubel 和 Torsten Wiesel（1981年诺贝尔奖）做出了视觉神经科学中最著名的发现。

**实验方法**：
- 在麻醉猫的 V1 中插入电极记录单个神经元
- 在猫面前的屏幕上展示不同方向的光条（bars of light），记录神经元的反应

**关键发现1——方向选择性（Orientation selectivity）**：
- V1 神经元**不是**像 RGC 和 LGN 那样对圆形光点反应最强
- 相反，V1 神经元对**特定方向的线条或边缘**反应最强
- 每个 V1 神经元都有一个**最优方向（preferred orientation）**——当光条恰好是这个角度时，神经元发放最多
- 偏离最优方向越远，反应越弱
- 与最优方向垂直时，几乎没有反应
- 这形成了一个**钟形调谐曲线（tuning curve）**

**关键发现2——方向选择性（Direction selectivity）**：
- 许多 V1 神经元不仅对线条的朝向有偏好，还对线条的**运动方向**有偏好
- 例如，一个神经元可能对从左到右运动的竖线强烈反应，但对从右到左运动的同一竖线几乎不反应

**意义**：
- 从中心-环绕的"点探测器"（retina/LGN）→ "线/边缘探测器"（V1），视觉系统实现了从低级特征到更高级特征的**逐步抽象**
- 这是理解大脑如何从简单光信号构建复杂视觉世界的第一步
- 这也直接启发了深度学习中的**卷积神经网络（CNNs）**——CNN 的第一层通常也是边缘/方向检测器！

**English**:
David Hubel and Torsten Wiesel (Nobel Prize 1981) made the most famous discoveries in visual neuroscience.

**Finding 1 — Orientation selectivity（方向选择性）**:
V1 neurons respond best NOT to spots of light (like RGCs/LGN), but to **bars or edges at a specific orientation**. Each neuron has a preferred orientation — maximal firing at that angle, decreasing as the bar rotates away, forming a **bell-shaped tuning curve（调谐曲线）**. A bar perpendicular to the preferred orientation elicits almost no response.

**Finding 2 — Direction selectivity（运动方向选择性）**:
Many V1 neurons also prefer a specific **direction of motion**. A neuron might fire vigorously for a vertical bar moving left-to-right but barely respond to the same bar moving right-to-left.

**Significance**: This reveals a hierarchical transformation — from "spot detectors" (retina/LGN center-surround) to "edge/line detectors" (V1 orientation selectivity). The visual system progressively abstracts from simple features to complex representations. This directly inspired **convolutional neural networks (CNNs)（卷积神经网络）** in deep learning — the first layers of CNNs learn edge/orientation detectors remarkably similar to V1 neurons!

**例子 Example**：
Imagine you have a team of detectives (V1 neurons), each specialized in finding one type of clue. Detective A only cares about vertical lines. Detective B only cares about horizontal lines. Detective C looks for 45-degree diagonals. When they all report their findings simultaneously, a higher-level detective (higher visual areas) can combine their reports to reconstruct the full scene — "there's a vertical edge here, a horizontal edge there, and a diagonal connecting them" = "that's a triangle." This is how the brain builds complex percepts from simple feature detections.

**关联知识点**：`[[V1]]` `[[调谐曲线]]` `[[卷积神经网络]]` `[[视觉层级处理]]`

---

## 重点难点 Key Takeaways

### 重点 Key Points

1. **Vision is inference, not recording（视觉是推断，不是记录）**: Your brain constructs a model of the visual world using context and prior knowledge. Visual illusions prove this — identical physical stimuli can produce different percepts
2. **Visual pathway**: Eye (photoreceptors) → Retina (bipolar cells → RGCs) → Optic nerve → LGN (thalamus) → V1 (occipital cortex)
3. **Rods vs Cones（视杆 vs 视锥）**: Rods = dim light, grayscale, peripheral; Cones = daylight, color (S/M/L), fovea
4. **Phototransduction（光转导）**: 1 photon → rhodopsin isomerization → G-protein cascade (massive amplification) → Na+ channels close → hyperpolarization
5. **Center-surround receptive fields（中心-环绕感受野）**: RGCs and LGN neurons detect contrast, not absolute brightness — computation begins in the retina
6. **Contralateral organization（对侧组织）**: Left visual field → right hemisphere (via optic chiasm)
7. **LGN = relay + gate（外侧膝状体 = 中继+门控）**: 6 layers, eye-specific, similar receptive fields to RGCs, gates info flow based on attention/arousal
8. **V1 orientation & direction selectivity（V1的方向选择性）**: Hubel & Wiesel (Nobel 1981) — V1 neurons respond to edges at specific orientations and motion directions, not just spots. This represents hierarchical feature abstraction
9. **Retinotopic map（视网膜拓扑映射）**: Orderly spatial correspondence between retina and V1, with cortical magnification of the fovea

### 难点 Difficult Concepts

- **Why photoreceptors hyperpolarize to light** (counterintuitive): In darkness, Na+ channels are open; light closes them. Understanding this requires remembering that the "default" state of photoreceptors is depolarized, and light is the signal that changes this
- **Center-surround receptive field responses**: Predicting how an ON-center or OFF-center cell will respond to different spatial patterns of light (uniform, small spot, annulus, edge)
- **Optic chiasm anatomy**: Which fibers cross (nasal) and which stay (temporal), and why a right-hemisphere lesion causes left visual field loss in BOTH eyes
- **From spots to edges**: Understanding how combining multiple center-surround (circular) receptive fields in a line could produce an elongated, orientation-selective receptive field in V1

---

## 问题与疑惑 Questions

- [ ] How exactly does combining multiple center-surround RGC inputs create an orientation-selective V1 neuron? What's the wiring diagram?
- [ ] If the LGN doesn't significantly transform the signal (still center-surround), why does the visual pathway go through it instead of directly from retina to cortex?
- [ ] Do all V1 neurons show both orientation AND direction selectivity, or are these different populations (simple cells vs. complex cells)?
- [ ] How does the visual system handle the analog-to-digital transition from bipolar cells to RGCs — what determines the threshold for an RGC to fire an action potential?
- [ ] The mantis shrimp has 16 photoreceptor types but worse color discrimination — what exactly limits their color processing compared to humans?
- [ ] How do CNNs compare to biological V1? Are the learned filters truly similar, or is this an oversimplification?

---

## Slides 课件

<details>
<summary>点击展开 Lecture slides</summary>

![Slide 01](images/lec12/slide-01.png)

![Slide 02](images/lec12/slide-02.png)

![Slide 03](images/lec12/slide-03.png)

![Slide 04](images/lec12/slide-04.png)

![Slide 05](images/lec12/slide-05.png)

![Slide 06](images/lec12/slide-06.png)

![Slide 07](images/lec12/slide-07.png)

![Slide 08](images/lec12/slide-08.png)

![Slide 09](images/lec12/slide-09.png)

![Slide 10](images/lec12/slide-10.png)

![Slide 11](images/lec12/slide-11.png)

![Slide 12](images/lec12/slide-12.png)

![Slide 13](images/lec12/slide-13.png)

![Slide 14](images/lec12/slide-14.png)

![Slide 15](images/lec12/slide-15.png)

![Slide 16](images/lec12/slide-16.png)

![Slide 17](images/lec12/slide-17.png)

![Slide 18](images/lec12/slide-18.png)

![Slide 19](images/lec12/slide-19.png)

![Slide 20](images/lec12/slide-20.png)

![Slide 21](images/lec12/slide-21.png)

![Slide 22](images/lec12/slide-22.png)

![Slide 23](images/lec12/slide-23.png)

![Slide 24](images/lec12/slide-24.png)

![Slide 25](images/lec12/slide-25.png)

![Slide 26](images/lec12/slide-26.png)

![Slide 27](images/lec12/slide-27.png)

![Slide 28](images/lec12/slide-28.png)

![Slide 29](images/lec12/slide-29.png)

![Slide 30](images/lec12/slide-30.png)

![Slide 31](images/lec12/slide-31.png)

![Slide 32](images/lec12/slide-32.png)

![Slide 33](images/lec12/slide-33.png)

![Slide 34](images/lec12/slide-34.png)

![Slide 35](images/lec12/slide-35.png)

![Slide 36](images/lec12/slide-36.png)

![Slide 37](images/lec12/slide-37.png)

![Slide 38](images/lec12/slide-38.png)

![Slide 39](images/lec12/slide-39.png)

![Slide 40](images/lec12/slide-40.png)

![Slide 41](images/lec12/slide-41.png)

![Slide 42](images/lec12/slide-42.png)

![Slide 43](images/lec12/slide-43.png)

</details>
