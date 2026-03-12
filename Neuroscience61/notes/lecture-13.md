2# Lecture 13: Vision 2 — From Code to Perception / 视觉2：从编码到感知

> 日期: 2026-03-05 | 难度: ⭐⭐⭐ | 状态: 已完成

## 概要 Summary

This lecture continues the vision series, exploring how early visual experience permanently shapes brain circuitry (critical periods, ocular dominance, amblyopia), how visual information diverges into two processing streams after V1 (dorsal "where" and ventral "what" pathways), the specialized neural machinery for face processing (fusiform face area, prosopagnosia), and the remarkable phenomenon of blindsight — vision without conscious awareness after V1 damage.

---

## 核心知识点 Key Concepts

---

### 1. Binocular Vision and Depth Perception / 双眼视觉与深度感知

> 📑 **Slides 4-5**
> ![Slide 4](images/lec13/slide-04.png)
> ![Slide 5](images/lec13/slide-05.png)

**中文解释**：
人类的两只眼睛相距约6厘米，因此每只眼睛看到的世界略有不同。大脑利用这种差异来计算深度——这叫做**双眼视差（binocular disparity）**。

关键概念：
- **双眼视觉（Binocular vision）**：两只眼睛视野重叠的区域，这个区域能提供立体视觉
- **双眼视差（Binocular disparity）**：两眼看到的图像之间的微小差异
  - 近处物体 → 大视差（large disparity）
  - 远处物体 → 小视差（small disparity）
- **立体视觉（Stereopsis）**：大脑通过计算双眼视差，从两幅2D图像中重建真正的3D深度感知
- 这一过程需要大脑**整合来自两只眼睛的输入**

**English**:
Your two eyes are separated by ~6cm, so each gets a slightly different view of the world. The brain computes the difference between these two views — this is called **binocular disparity（双眼视差）**. Large disparity = nearby object; small disparity = distant object. From this computation, the brain generates **stereopsis（立体视觉）** — true 3D depth perception from two 2D images. This process requires the brain to combine input from both eyes.

**例子 Example**：
Hold a finger close to your face and alternately close each eye — the finger seems to "jump" left and right (large disparity). Now look at a distant mountain and do the same — it barely moves (small disparity). Your brain uses exactly this difference to compute depth in real time, effortlessly.

**关联知识点**：`[[视觉皮层]]` `[[V1]]` `[[深度感知]]`

---

### 2. LGN Is Monocular, V1 Is Binocular / LGN是单眼的，V1是双眼的

> 📑 **Slides 6-7**
> ![Slide 6](images/lec13/slide-06.png)
> ![Slide 7](images/lec13/slide-07.png)

**中文解释**：
在视觉通路中，**双眼信息的整合**发生在V1，而不是更早：

- **LGN（外侧膝状体）是单眼的（monocular）**：
  - LGN有6层，交替接受来自左眼和右眼的输入
  - 每个LGN神经元只响应一只眼睛的刺激
  - 中心-环绕感受野仍然存在

- **V1（初级视觉皮层）出现双眼神经元（binocular neurons）**：
  - V1是来自两只眼睛的信息首次被整合的地方
  - 这使得立体视觉（stereopsis）成为可能

**English**:
The **LGN is monocular（单眼的）**: its 6 layers alternate between left and right eye input — each neuron responds to only one eye. **V1 is where binocularity emerges（双眼性出现）**: for the first time in the visual pathway, individual neurons receive and integrate input from BOTH eyes. This convergence is what makes stereopsis possible.

**例子 Example**：
Think of the LGN as two separate phone lines — one from the left eye, one from the right — running in parallel but never mixing. V1 is the conference call where both lines are finally merged, allowing the brain to compare and compute depth from the two slightly different images.

**关联知识点**：`[[LGN]]` `[[V1]]` `[[立体视觉]]` `[[视觉通路]]`

---

### 3. Ocular Dominance and Ocular Dominance Columns / 眼优势与眼优势柱

> 📑 **Slides 8-9**
> ![Slide 8](images/lec13/slide-08.png)
> ![Slide 9](images/lec13/slide-09.png)

**中文解释**：
虽然大多数V1神经元接收来自两只眼睛的输入，但它们通常对其中一只眼睛有**偏好**——这叫做**眼优势（ocular dominance）**。

关键发现（Hubel & Wiesel）：
- 在正常动物中，眼优势分布大致**平衡**——每只眼睛获得大约相等的皮层代表
- V1中的神经元按照**柱状结构（columns）**组织——对同一只眼睛有偏好的神经元排列在一起，形成**眼优势柱（ocular dominance columns）**
- 从V1表面俯视，这些柱呈现出交替的带状图案（像斑马纹）
- 这种组织结构是由发育过程中两只眼睛输入之间的**竞争（competition）**塑造的

**English**:
Most V1 neurons respond to both eyes but with a **preference** for one — this is **ocular dominance（眼优势）**. In normal animals, the distribution is roughly balanced. Neurons are organized in **ocular dominance columns（眼优势柱）** — alternating columns in V1 that prefer the left or right eye, visible as zebra-stripe patterns when viewed from above. This organization is shaped by **competition** between the two eyes' inputs during development.

**例子 Example**：
Imagine a classroom with seats alternating between "Team Left Eye" and "Team Right Eye." In a normal brain, both teams have equal territory. The column organization ensures that the cortex systematically represents both eyes across its surface.

**关联知识点**：`[[V1]]` `[[皮层柱]]` `[[Hubel & Wiesel]]` `[[发育可塑性]]`

---

### 4. Monocular Deprivation and Critical Periods / 单眼剥夺与关键期

> 📑 **Slides 10-12**
> ![Slide 10](images/lec13/slide-10.png)
> ![Slide 11](images/lec13/slide-11.png)
> ![Slide 12](images/lec13/slide-12.png)

**中文解释**：
Hubel & Wiesel 的另一个关键实验揭示了早期视觉经验如何**永久性地**重塑大脑：

**单眼剥夺实验（Monocular deprivation）**：
- 在发育关键期内，缝合幼猫的一只眼睛（不是损伤眼睛本身，只是阻止光线进入）
- 结果：V1中的眼优势分布发生**剧烈偏移**——几乎所有神经元都只响应开放的那只眼睛
- 被剥夺的眼睛失去了皮层代表——眼优势柱发生重组，开放眼的柱变宽，被剥夺眼的柱变窄

**关键推论**：
- 两只眼睛的输入在发育过程中**相互竞争（compete）**以获得皮层空间
- 变化发生在**皮层（cortex）**，而不是视网膜或LGN——眼睛关闭不会改变视网膜或LGN的感受野
- 人工诱导实验：青蛙本身没有眼优势柱，但如果移植第三只眼到蝌蚪脑中，由于竞争，可以诱导出类似眼优势柱的结构

**关键期（Critical period）**：这种可塑性只在发育的特定时间窗口内有效。成年后缝合眼睛不会产生同样的效果。

**English**:
Hubel & Wiesel's monocular deprivation experiments revealed that early visual experience **permanently** reshapes the brain:

- Suturing one eye shut during the **critical period（关键期）** in kittens caused a dramatic shift in ocular dominance — nearly all V1 neurons became responsive only to the open eye
- The deprived eye lost its cortical representation; ocular dominance columns restructured (open eye columns expanded, deprived eye columns shrank)
- This demonstrates **competition** between the two eyes' inputs for cortical territory during development
- Changes occur at the **cortex**, not the retina or LGN
- Frogs don't naturally have ocular dominance columns, but transplanting a third eye into a tadpole can induce them — competition creates columnar organization

**Critical period**: This plasticity is only effective during a specific developmental time window. The same manipulation in adults has no effect.

**例子 Example**：
Think of two plants growing toward sunlight in a small pot. If you shade one plant during its critical growth phase, the other will take over all the space. Even if you remove the shade later, the stunted plant can never reclaim the territory it lost. Similarly, the cortex allocates its "territory" based on which eye provides useful input during the critical period.

**关联知识点**：`[[可塑性]]` `[[关键期]]` `[[竞争]]` `[[Hubel & Wiesel]]`

---

### 5. Clinical Application: Amblyopia / 临床应用：弱视

> 📑 **Slide 13**
> ![Slide 13](images/lec13/slide-13.png)

**中文解释**：
**弱视（Amblyopia）**，俗称"懒眼（lazy eye）"，是单眼剥夺原理在临床中的直接体现：

- **斜视（Strabismus）**——两只眼睛不对齐——如果在早期发育中不纠正，会导致严重的视觉缺陷
- 因为两只眼睛提供的图像不一致，大脑抑制了一只眼睛的输入
- 治疗方法：手术矫正对齐，或者**遮盖健康的眼睛**（用眼罩patch），迫使大脑使用较弱的眼睛
- 遮盖疗法有效的原因：利用了眼间**竞争机制**——通过减少强势眼的输入，让弱势眼在皮层竞争中重新获得代表空间
- 必须在关键期内治疗——成年后效果极为有限

**English**:
**Amblyopia（弱视）** ("lazy eye") is the clinical manifestation of monocular deprivation. **Strabismus（斜视）** (misaligned eyes) during early development leads to the brain suppressing input from one eye. Treatment involves surgery or **patching the healthy eye**（遮盖健康眼）for several hours per day — this forces the brain to use the weaker eye, exploiting the competition mechanism between the eyes for cortical representation. Treatment must occur during the **critical period** — after that window closes, the deficits become largely permanent.

**例子 Example**：
You've probably seen young children wearing an eye patch — they're not playing pirate! The patch covers their stronger eye to force the brain to pay attention to the weaker one. It's like a coach benching the star player so the backup gets practice time and develops their skills.

**关联知识点**：`[[关键期]]` `[[眼优势]]` `[[竞争]]` `[[斜视]]`

---

### 6. Dorsal and Ventral Visual Streams / 背侧通路和腹侧通路

> 📑 **Slides 15-17**
> ![Slide 15](images/lec13/slide-15.png)
> ![Slide 16](images/lec13/slide-16.png)
> ![Slide 17](images/lec13/slide-17.png)

**中文解释**：
V1处理完基本视觉特征（边缘、方向、运动信号）后，信息分流到两条平行的处理通路：

**背侧通路（Dorsal stream）**——"**哪里/怎么做**"通路：
- V1 → **顶叶皮层（Parietal cortex）**
- 处理：空间位置（spatial location）、运动（motion）、实时引导行为（guiding action）
- 问题："Where is it? What do I do about it?"

**腹侧通路（Ventral stream）**——"**是什么**"通路：
- V1 → **下颞叶皮层（Inferotemporal cortex, IT）**
- 处理：物体身份（object identity）、形状（shape）、面孔（faces）、语义（meaning）
- 问题："What is it?"

关键要点：两条通路接收来自V1的**相同输入**（相同的边缘、方向和运动信号），但提取完全不同的信息。

**English**:
After V1 extracts basic features (edges, orientations, motion), visual information diverges into two parallel processing streams:

**Dorsal stream（背侧通路）** — the "**Where/How**" pathway:
- V1 → **Parietal cortex（顶叶皮层）**
- Processes: spatial location, motion, guiding real-time action
- "Where is it? What do I do about it?"

**Ventral stream（腹侧通路）** — the "**What**" pathway:
- V1 → **Inferotemporal cortex (IT)（下颞叶皮层）**
- Processes: object identity, shape, faces, meaning
- "What is it?"

Both streams receive the **same input** from V1 but extract fundamentally different information.

**例子 Example**：
Imagine you're a goalkeeper and a soccer ball is flying toward you. Your dorsal stream computes WHERE the ball is and HOW FAST it's moving so you can dive to catch it. Your ventral stream tells you WHAT it is (a ball, not a bird). Both processes happen simultaneously from the same visual input but serve completely different purposes — one guides your action, the other identifies the object.

**关联知识点**：`[[V1]]` `[[顶叶皮层]]` `[[下颞叶皮层]]` `[[运动感知]]` `[[物体识别]]`

---

### 7. Area MT/V5 and Motion Perception / MT/V5区与运动感知

> 📑 **Slides 18-20**
> ![Slide 18](images/lec13/slide-18.png)
> ![Slide 19](images/lec13/slide-19.png)
> ![Slide 20](images/lec13/slide-20.png)

**中文解释**：
**MT区（Middle Temporal area）**，也称V5，是背侧通路中专门处理运动的关键区域：

- MT神经元对**运动方向和速度**做出反应（不关心形状、颜色或身份）
- 接收来自V1以及直接的皮层下通路的强输入——为速度而生
- **运动一致性（Motion coherence）**实验：
  - 屏幕上显示许多随机运动的点，其中一定比例的点朝同一方向运动
  - 0%一致性 = 完全随机（噪音）；100%一致性 = 所有点同方向
  - MT神经元在一致性增加时放电增加——它们检测混乱中的信号

**English**:
**Area MT/V5（中颞视觉区）** is a key region in the dorsal stream dedicated to motion processing. MT neurons respond to the **direction and speed of motion** (not shape, color, or identity). MT receives strong input from V1 and direct subcortical routes — it's built for speed.

**Motion coherence（运动一致性）** experiments: Dots on a screen move randomly, with a variable percentage moving in the same direction. MT neurons increase firing as coherence increases — they detect signal amidst noise.

**例子 Example**：
Imagine standing in a crowd where everyone is milling around randomly (0% coherence). You can't tell if the crowd is "going" anywhere. But if 50% of people start walking north, you'd quickly detect the pattern despite the random walkers. MT neurons do exactly this — they extract global motion direction from noisy inputs.

**关联知识点**：`[[背侧通路]]` `[[运动感知]]` `[[V1]]`

---

### 8. Patient LM: Akinetopsia — A World Without Motion / 患者LM：运动不能症——没有运动的世界

> 📑 **Slide 21**
> ![Slide 21](images/lec13/slide-21.png)

**中文解释**：
**患者LM**是神经科学中最著名的病例之一，她因中风导致双侧MT/V5区损伤，产生了一种极为罕见的症状——**运动不能症（Akinetopsia）**：

- **视力正常**（visual acuity: normal）
- **颜色视觉正常**（color vision: normal）
- **物体识别正常**（object recognition: normal）
- **运动感知完全丧失**（motion perception: completely absent）

她描述世界就像"**一系列冻结的快照（a series of frozen snapshots）**"——没有连续的运动感。

想象这意味着什么：
- 倒茶时看不到液面上升，突然发现杯子已经溢出
- 过马路时看不到车在移动——车突然从一个位置"跳"到另一个位置
- 无法在人群中导航
- 无法读取面部表情的动态变化

**English**:
**Patient LM** had bilateral damage to area MT/V5 following a stroke, resulting in **akinetopsia（运动不能症）** — the complete loss of motion perception. Her visual acuity, color vision, and object recognition were all intact. She described the world as "a series of frozen snapshots" — no continuous motion.

This case powerfully demonstrates that motion perception is a **separable, dedicated computation** in the brain — you can lose it specifically while everything else remains intact. It also proves the dorsal stream (MT) and ventral stream are functionally independent.

**例子 Example**：
Imagine watching a movie where someone randomly deleted every other frame and showed you only still images with gaps. You see a car HERE, then suddenly it's THERE — but you never saw it move. That's what Patient LM's entire visual experience was like, all the time.

**关联知识点**：`[[MT/V5]]` `[[背侧通路]]` `[[运动感知]]` `[[双重分离]]`

---

### 9. Ventral Stream: Building Complexity from Features / 腹侧通路：从特征到复杂表征

> 📑 **Slides 23-25**
> ![Slide 23](images/lec13/slide-23.png)
> ![Slide 24](images/lec13/slide-24.png)
> ![Slide 25](images/lec13/slide-25.png)

**中文解释**：
腹侧通路沿着一个**层级处理（hierarchical processing）**的链条构建越来越复杂的表征：

| 区域 | 处理内容 | 感受野大小 |
|------|---------|-----------|
| **V1** | 定向边缘（Oriented edges）— Hubel & Wiesel发现的 | 小 |
| **V2/V4** | 曲线、形状、颜色组合（Curves, shapes, color combinations）— 中等复杂度 | 中等 |
| **IT皮层（Inferotemporal cortex）** | 完整物体、类别、面孔（Objects, categories, faces）— 位置和大小不变性 | 大（可覆盖整个视野） |

关键趋势：沿腹侧通路前进，信息变得越来越**抽象和一般化**——到IT皮层时，神经元对整个物体做出反应，无论物体的位置、大小或视角如何变化。

**Patient DF**——双侧腹侧通路损伤（一氧化碳中毒）：
- 视力正常、颜色视觉正常
- 但**无法感知物体的形状或朝向**（视觉形式失认症 / visual form agnosia）
- 令人惊奇的是：她无法告诉你信箱口朝哪个方向，但她能**正确地把信投进去**——这说明她的背侧通路（引导动作）仍然完好！

**English**:
The ventral stream builds increasingly complex representations through a **hierarchy（层级）**:
- **V1**: Oriented edges (small receptive fields)
- **V2/V4**: Curves, shapes, color combinations (intermediate complexity, medium receptive fields)
- **IT cortex**: Whole objects, categories, faces — **position and size invariant**（位置和大小不变性）(large receptive fields covering the entire visual field)

**Patient DF** — bilateral ventral stream damage from carbon monoxide poisoning: Normal visual acuity and color vision, but **absent conscious shape perception** (visual form agnosia). Remarkably, she couldn't tell you which way a mail slot was oriented, but could **correctly post a letter through it** — proving her dorsal stream (action guidance) was intact. This is a classic **double dissociation（双重分离）** between the two streams.

**例子 Example**：
The ventral stream is like a factory assembly line. Raw materials (edges from V1) are first assembled into components (curves and shapes in V2/V4), then into finished products (recognizable objects in IT cortex). By the end of the line, you don't see "a vertical edge, a curve, and a red patch" — you see "an apple."

**关联知识点**：`[[V1]]` `[[IT皮层]]` `[[物体识别]]` `[[双重分离]]` `[[视觉层级处理]]`

---

### 10. Visual Agnosia: Apperceptive vs. Associative / 视觉失认症：统觉型 vs 联想型

> 📑 **Slide 25**
> ![Slide 25](images/lec13/slide-25.png)

**中文解释**：
对下颞叶皮层（IT cortex）的损伤会损害物体识别能力，但具体表现取决于损伤位置：

**统觉型失认症（Apperceptive agnosia）**：
- 无法将视觉特征组合成完整物体
- 看不到物体的整体——无法复制或匹配简单形状
- 对应的是无法"构建感觉表征"

**联想型失认症（Associative agnosia）**：
- 能看到并正确绘制物体，但无法识别或命名它们
- 感觉表征完好，但无法将其与意义、功能或记忆联系起来
- 对应的是"看得到但不知道是什么"

**English**:
Damage to IT cortex impairs object recognition, but the pattern depends on lesion location:

**Apperceptive agnosia（统觉型失认症）**: Cannot assemble features into coherent wholes — unable to copy or match even simple shapes. The brain fails to construct a sensory representation.

**Associative agnosia（联想型失认症）**: Can see and draw objects accurately but cannot recognize, name, or assign meaning to them. The sensory representation is intact but cannot be linked to meaning, function, or memory.

**例子 Example**：
Apperceptive agnosia is like having all the puzzle pieces but being unable to fit them together — you can't see the picture. Associative agnosia is like completing the puzzle perfectly but having no idea what the image depicts — "I see it clearly, but I don't know what it is."

**关联知识点**：`[[IT皮层]]` `[[物体识别]]` `[[腹侧通路]]`

---

### 11. Face Processing and the Fusiform Face Area (FFA) / 面孔加工与梭状回面孔区

> 📑 **Slides 27-29**
> ![Slide 27](images/lec13/slide-27.png)
> ![Slide 28](images/lec13/slide-28.png)
> ![Slide 29](images/lec13/slide-29.png)

**中文解释**：
面孔是视觉系统中最特殊的刺激类别之一：

**为什么面孔特殊？**
- 面孔是社会性物种最重要的视觉类别——用于读取身份、情绪、意图
- **梭状回面孔区（Fusiform Face Area, FFA）**：IT皮层中的一个区域，对面孔的反应**显著强于**物体、场景或其他类别（Nancy Kanwisher, MIT的发现）
- 面孔以**整体方式（holistically）**处理，而不是逐特征处理
- 这种整体处理使面孔对**朝向极其敏感**——倒置的面孔变得极难识别

**Thatcher效应**（slides 26-27中的Obama错觉）：
- 当面孔颠倒时，即使眼睛和嘴巴被翻转（看起来非常怪异），你也很难注意到
- 将同一张脸正过来时，扭曲立刻变得极为明显和令人不安
- 这证明面孔处理依赖于整体配置，而非单个特征——颠倒打破了整体处理

**English**:
Faces are among the most special stimulus categories for the visual system:

- Faces are the most important visual category for a social species — reading identity, emotion, intention
- The **Fusiform Face Area (FFA)（梭状回面孔区）**: a region in IT cortex that responds preferentially to faces over objects, scenes, or other categories (discovered by Nancy Kanwisher at MIT)
- Faces are processed **holistically（整体地）**, not feature by feature
- This holistic processing makes faces extremely sensitive to **orientation** — inverted faces are very hard to recognize

The **Thatcher effect** (Obama illusion in the slides): When a face is inverted, you can barely notice that the eyes and mouth have been flipped upside-down. Turn the face right-side up, and the distortion becomes shockingly obvious. This proves face processing depends on holistic configuration, not individual features — inversion disrupts holistic processing.

**例子 Example**：
Try recognizing your friends from upside-down photos — it's surprisingly difficult, even though you'd recognize their face instantly right-side up. Yet recognizing an upside-down house or car is easy. This asymmetry demonstrates that faces engage a specialized holistic processing mechanism that other objects don't.

**关联知识点**：`[[IT皮层]]` `[[面孔识别]]` `[[整体处理]]` `[[Nancy Kanwisher]]`

---

### 12. Prosopagnosia and Super-Recognizers / 面孔失认症与超级识别者

> 📑 **Slides 30-31**
> ![Slide 30](images/lec13/slide-30.png)
> ![Slide 31](images/lec13/slide-31.png)

**中文解释**：
面孔识别能力在人群中存在巨大的个体差异，形成一个**连续谱**：

**面孔失认症（Prosopagnosia）**——谱系的一端：
- 无法识别面孔——尽管视力完全正常
- 能看到一张脸，但无法判断这是谁的脸
- 甚至可能认不出镜子中的自己
- 影响对家人、同事、朋友的识别
- **获得性（Acquired）**：中风或脑损伤（通常是枕叶/颞叶）导致
- **发育性（Developmental）**：天生如此，影响约2%的人口

**超级识别者（Super-recognizers）**——谱系的另一端：
- 面孔识别能力排在前1-2%
- 基本上永远不会忘记一张脸——即使只是短暂、部分或多年前的接触
- 能从模糊的CCTV监控视频中识别个人
- **实际应用**：伦敦警察积极招募超级识别者，用于人群监控、大型活动安保和冷案调查

**English**:
Face recognition ability varies enormously across the population, forming a **spectrum**:

**Prosopagnosia（面孔失认症）** — one end: Inability to recognize faces despite normal visual acuity. Can see a face but cannot identify whose face it is. May not recognize their own face in a mirror. Can be **acquired** (stroke/brain injury to occipital/temporal regions) or **developmental** (born this way, affects ~2% of people).

**Super-recognizers（超级识别者）** — the other end: Top 1-2% of population for face recognition. Essentially never forget a face — can recognize people from brief, partial, or years-old encounters. Can identify individuals from poor-quality CCTV footage. **Real-world application**: London Police actively recruit super-recognizers for crowd surveillance, major event security, and cold case identification.

**例子 Example**：
Imagine attending a large party where you briefly meet 100 people. A person with prosopagnosia might not recognize ANY of them the next day, even close friends. A super-recognizer might remember every single face and recognize them years later in a completely different context — even from a blurry photo.

**关联知识点**：`[[FFA]]` `[[面孔识别]]` `[[个体差异]]`

---

### 13. "Jennifer Aniston Neuron" — Concept Cells in the Hippocampus / "詹妮弗·安妮斯顿神经元"——海马体中的概念细胞

> 📑 **Slide 32**
> ![Slide 32](images/lec13/slide-32.png)

**中文解释**：
在海马体（hippocampus）中发现了一种令人惊叹的高度选择性神经元——**概念细胞（concept cells）**：

- 研究人员在癫痫患者的海马体中记录单个神经元（这些患者因治疗需要已植入电极）
- 发现某个神经元**只对Jennifer Aniston的面孔图片**产生强烈放电
- 同一神经元对其他面孔（包括Brad Pitt等）几乎没有反应
- 这个神经元甚至对Jennifer Aniston名字的文字也有反应——说明它编码的是**概念**，而不仅仅是视觉特征
- 类似地，找到了对其他特定个人或地标（如悉尼歌剧院）高度选择性的神经元

**English**:
In the hippocampus, researchers discovered remarkably selective **concept cells（概念细胞）**. Recording from individual neurons in epilepsy patients (who already had electrodes implanted for treatment), they found neurons that responded ONLY to images of a specific person — e.g., one neuron fired strongly to various photos of Jennifer Aniston but not to Brad Pitt or other faces. The same neuron even responded to her written name — indicating it encodes a **concept**, not just visual features. Similar neurons were found for other specific individuals and landmarks.

**例子 Example**：
It's as if your brain has a tiny "file" for each important person or concept you know, represented by a single neuron (or small group). When you encounter Jennifer Aniston — whether seeing her face, reading her name, or hearing about her — that specific neural "file" activates. This bridges the gap between visual perception and semantic memory.

**关联知识点**：`[[海马体]]` `[[概念表征]]` `[[面孔识别]]` `[[记忆]]`

---

### 14. Blindsight: Vision Without Visual Cortex / 盲视：没有视觉皮层的视觉

> 📑 **Slides 33-35**
> ![Slide 34](images/lec13/slide-34.png)
> ![Slide 35](images/lec13/slide-35.png)

**中文解释**：
**盲视（Blindsight）**是神经科学中最引人入胜的现象之一：

**背景**：
- V1损伤（通常因中风）会在视野中产生**暗点（scotoma）**——患者在该区域报告完全看不到任何东西
- 标准神经学检查确认：在暗点中闪光 → 患者说"什么都没看到"

**令人震惊的发现**：
- 当研究者"强迫"患者猜测（forced-choice 范式）时，患者在视觉任务上的准确率高达**~90%**——尽管他们自称什么都看不到！
- 盲视患者在其"盲区"中能做到：
  - **定位光源**——准确地指向它
  - **判断运动方向**
  - **检测面孔的情绪表情**
  - **绕过障碍物行走**——然后否认看到了它们

**解释**：
- 视觉信号不只通过 V1 这一条路径到达大脑
- 存在**皮层下通路（subcortical pathways）**——例如通过上丘（superior colliculus）——可以绕过V1处理视觉信息
- V1损伤消除了**有意识的视觉体验**，但皮层下通路仍然可以引导行为
- 这揭示了一个深刻的问题：**意识感知和视觉引导行为可以分离**

**English**:
**Blindsight（盲视）** is one of the most fascinating phenomena in neuroscience:

Damage to V1 (usually from stroke) creates a **scotoma（暗点）** — a blind patch where the patient reports seeing nothing. Standard exams confirm: flash a light in the scotoma → patient says "nothing."

But when **forced to guess** (forced-choice paradigm), blindsight patients perform at **~90% accuracy** on visual tasks — despite reporting no vision! They can:
- **Localize** where a light is and point to it accurately
- **Identify** the direction of motion
- **Detect** emotional expressions on faces
- **Navigate** around obstacles — then deny having seen them

**Explanation**: Visual signals reach the brain through multiple pathways, not just via V1. **Subcortical pathways（皮层下通路）** (e.g., through the superior colliculus（上丘）) can process visual information and guide behavior without V1. V1 damage eliminates **conscious visual experience**, but subcortical routes remain intact. This reveals a profound dissociation: **conscious perception and visually guided behavior can be separated**.

**例子 Example**：
Imagine a building with a main entrance (V1) and a back door (subcortical pathways). If you brick up the main entrance, people (visual information) can still get in through the back door — but the receptionist at the front desk (conscious awareness) doesn't know anyone came in. The person is in the building (guiding behavior), but the front desk has no record (no conscious experience). That's blindsight.

**关联知识点**：`[[V1]]` `[[上丘]]` `[[意识]]` `[[皮层下通路]]` `[[暗点]]`

---

## 重点难点 Key Takeaways

### 重点 Key Points

1. **Binocularity emerges in V1（双眼性在V1出现）**: LGN layers are monocular; V1 is the first area where inputs from both eyes converge, enabling stereopsis
2. **Ocular dominance columns（眼优势柱）**: Alternating columns in V1 preferring left vs. right eye; shaped by competition during development
3. **Critical period + competition（关键期+竞争）**: Monocular deprivation during the critical period dramatically shifts ocular dominance; the two eyes compete for cortical territory
4. **Amblyopia（弱视）**: Clinical application of competition — treat by patching the strong eye during the critical period
5. **Two visual streams（两条视觉通路）**: Dorsal (V1 → parietal, "where/how") vs. Ventral (V1 → IT, "what") — same V1 input, different information
6. **MT/V5 = motion（MT/V5 = 运动）**: Dedicated area for motion direction/speed; damage causes akinetopsia (Patient LM — "frozen snapshots")
7. **Ventral stream hierarchy（腹侧通路层级）**: V1 (edges) → V2/V4 (shapes) → IT (objects/faces) — increasing abstraction, increasing receptive field size, position/size invariance
8. **Double dissociation（双重分离）**: Patient LM (dorsal damage, no motion but intact object recognition) vs. Patient DF (ventral damage, no shape perception but intact action guidance) — proves the two streams are functionally independent
9. **FFA and holistic face processing（FFA与整体面孔加工）**: Faces processed holistically, not feature-by-feature; Thatcher effect demonstrates this; prosopagnosia vs. super-recognizers show the spectrum
10. **Blindsight（盲视）**: V1 damage eliminates conscious vision but subcortical pathways allow accurate visual behavior — conscious perception and visual guidance are dissociable

### 难点 Difficult Concepts

- **Why competition shapes ocular dominance**: Understanding that balanced input from both eyes is needed to maintain balanced cortical representation, and that deprivation during the critical period causes permanent shifts
- **Double dissociation logic**: Understanding why having Patient LM (damaged dorsal, intact ventral) AND Patient DF (damaged ventral, intact dorsal) together provides stronger evidence than either alone — it proves the streams are truly independent, not just that one is a "weaker version" of the other
- **Blindsight and consciousness**: Grasping that accurate visual behavior can exist without conscious visual experience — this challenges intuitive notions that "seeing" and "responding to visual information" are the same thing
- **Holistic vs. featural processing**: Understanding why inversion specifically disrupts face recognition but not object recognition — holistic processing relies on configural relationships that are disrupted by rotation

---

## 问题与疑惑 Questions

- [ ] How exactly does the brain compute binocular disparity? Which specific V1 neurons are involved?
- [ ] Can the critical period for ocular dominance be reopened in adults? Are there any experimental approaches?
- [ ] Do the dorsal and ventral streams ever communicate, or are they truly independent?
- [ ] What are the subcortical pathways in blindsight? How much visual information can they actually process?
- [ ] Are concept cells (like the "Jennifer Aniston neuron") truly single-neuron representations, or do they involve small populations?
- [ ] Why is developmental prosopagnosia so common (~2%)? What's the genetic or neural basis?

---

## Slides 课件

<details>
<summary>点击展开 Lecture slides</summary>

![Slide 01](images/lec13/slide-01.png)

![Slide 02](images/lec13/slide-02.png)

![Slide 03](images/lec13/slide-03.png)

![Slide 04](images/lec13/slide-04.png)

![Slide 05](images/lec13/slide-05.png)

![Slide 06](images/lec13/slide-06.png)

![Slide 07](images/lec13/slide-07.png)

![Slide 08](images/lec13/slide-08.png)

![Slide 09](images/lec13/slide-09.png)

![Slide 10](images/lec13/slide-10.png)

![Slide 11](images/lec13/slide-11.png)

![Slide 12](images/lec13/slide-12.png)

![Slide 13](images/lec13/slide-13.png)

![Slide 14](images/lec13/slide-14.png)

![Slide 15](images/lec13/slide-15.png)

![Slide 16](images/lec13/slide-16.png)

![Slide 17](images/lec13/slide-17.png)

![Slide 18](images/lec13/slide-18.png)

![Slide 19](images/lec13/slide-19.png)

![Slide 20](images/lec13/slide-20.png)

![Slide 21](images/lec13/slide-21.png)

![Slide 22](images/lec13/slide-22.png)

![Slide 23](images/lec13/slide-23.png)

![Slide 24](images/lec13/slide-24.png)

![Slide 25](images/lec13/slide-25.png)

![Slide 26](images/lec13/slide-26.png)

![Slide 27](images/lec13/slide-27.png)

![Slide 28](images/lec13/slide-28.png)

![Slide 29](images/lec13/slide-29.png)

![Slide 30](images/lec13/slide-30.png)

![Slide 31](images/lec13/slide-31.png)

![Slide 32](images/lec13/slide-32.png)

![Slide 33](images/lec13/slide-33.png)

![Slide 34](images/lec13/slide-34.png)

![Slide 35](images/lec13/slide-35.png)

</details>
