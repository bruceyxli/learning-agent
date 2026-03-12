# Lecture 15: Taste (Gustation) / 味觉

> 日期: 2026-03-12 | 难度: ⭐⭐⭐ | 状态: 已完成

## 概要 Summary

This lecture begins with a brief review of pheromones and the vomeronasal organ (VNO), then covers the gustatory system — the five basic taste modalities (sweet, salty, umami, sour, bitter), their evolutionary functions, transduction mechanisms (ion channels vs GPCRs), the gustatory pathway from tongue to cortex, the distinction between spicy/cool (thermosensation via TRP channels) and true taste, conditioned taste aversion as a form of learning, and the multisensory nature of flavor perception.

---

## 核心知识点 Key Concepts

---

### 1. Pheromones Review: The Vomeronasal Organ (VNO) / 信息素回顾：犁鼻器

> 📑 **Slides 2-6**
> ![Slide 2](images/lec15/slide-02.png)
> ![Slide 3](images/lec15/slide-03.png)

**中文解释**：
犁鼻器（VNO）是专门检测信息素（pheromone）的感觉器官，与主嗅觉系统在解剖和功能上是分开的：

- 位于主嗅觉上皮下方，由骨头隔开
- 拥有独立的感觉神经元和不同的受体
- 通路：VNO → 副嗅球（accessory olfactory bulb）→ 内侧杏仁核（medial amygdala）→ 下丘脑（hypothalamus）
- 与主嗅觉通路基本隔离

TRPC2 基因敲除实验揭示了 VNO 的功能：
- **TRPC2⁻/⁻ 雄鼠**：失去雄-雄攻击行为，对雌雄不分的交配行为——说明 VNO 用于性别识别，而非交配本身
- **TRPC2⁻/⁻ 雌鼠**：母性攻击性大幅下降，出现雄性化行为（如骑乘）

**English**:
The vomeronasal organ（犁鼻器）is a dedicated pheromone（信息素）detector, anatomically and functionally separate from the main olfactory system. It connects via the accessory olfactory bulb → medial amygdala → hypothalamus, enabling rapid, innate social and reproductive behaviors.

TRPC2 knockout experiments show that without a functional VNO, male mice lose male-male aggression and show indiscriminate courtship, while females lose maternal aggression and display masculinized behaviors. The VNO is required for **sex discrimination** from pheromonal cues, not for mating itself.

> 📑 **Slides 4-6**
> ![Slide 4](images/lec15/slide-04.png)
> ![Slide 5](images/lec15/slide-05.png)
> ![Slide 6](images/lec15/slide-06.png)

**人类没有功能性 VNO**：
- VNO 在胎儿发育中存在，但出生后退化，无神经连接
- 所有 VNO 受体基因都是**假基因（pseudogene）**——存在于基因组中但不表达
- 没有功能性 TRPC2 通道
- 但这**不代表**人类没有化学信号——只是这些信号必须通过主嗅觉系统（普通嗅觉受体神经元）而非专用信息素通路来处理

**例子 Example**：
Think of it this way: rodents have a "pheromone hotline" (VNO) — a direct, private line for social/sexual signals. Humans lost this hotline, but can still pick up some of the same signals through the "main switchboard" (regular olfactory system). The signal exists, but the processing is different.

**关联知识点**：`[[嗅觉系统]]` `[[GPCR]]` `[[杏仁核]]` `[[下丘脑]]`

---

### 2. Evolutionary Function of Taste / 味觉的进化功能

> 📑 **Slide 9**
> ![Slide 9](images/lec15/slide-09.png)

**中文解释**：
味觉为什么进化出来？两个核心功能：

1. **识别营养食物（Identify Nutritious Food）**：
   - 卡路里是生存的关键
   - 甜味 → 糖/碳水化合物（能量）
   - 鲜味 → 氨基酸/蛋白质
   - 咸味 → 必需矿物质
   - 例如：成熟的芒果 = 非常甜且热量密集 → 产生奖赏感

2. **避免有毒食物（Avoid Poisonous Food）**：
   - 有毒食物通常是苦的
   - 植物产生数千种有毒生物碱（alkaloid）
   - 我们有约 30 种不同的苦味受体来覆盖这种巨大的化学多样性
   - 例如：咖啡因、植物毒素、酒精等都尝起来是苦的

**English**:
Taste evolved for two survival-critical functions: (1) **identifying nutritious food** — sweet signals sugars (calories), umami signals amino acids (protein), salty signals essential minerals; and (2) **avoiding toxins** — bitter tastes warn against poisonous alkaloids（生物碱）. Plants produce thousands of structurally diverse toxic compounds, which is why we need ~30 different bitter receptors to cover this chemical diversity.

**例子 Example**：
A ripe mango tastes intensely sweet because it's packed with sugars — your taste system is essentially saying "eat this, it has energy!" Conversely, chewing on a random leaf that tastes bitter is your body's alarm: "this might be toxic, spit it out!"

**关联知识点**：`[[进化]]` `[[GPCR]]` `[[苦味受体]]`

---

### 3. Five Basic Taste Modalities / 五种基本味觉

> 📑 **Slide 10**
> ![Slide 10](images/lec15/slide-10.png)

**中文解释**：
舌头能感知五种基本味觉：

| 味觉 | 刺激物 | 功能 |
|------|--------|------|
| **甜味 Sweet** | 糖类（sugars） | 热量/能量信号 |
| **咸味 Salty** | 钠离子（Na⁺） | 矿物质平衡 |
| **鲜味 Umami** | 谷氨酸（glutamate） | 蛋白质/氨基酸信号 |
| **酸味 Sour** | 酸（H⁺ ions） | 潜在毒性警告 |
| **苦味 Bitter** | 生物碱（alkaloids） | 毒物警告 |

**重要**：所有五种味觉受体分布在整个舌头上！那张把舌头分成不同味觉区域的"味觉地图"是**错误的**。

**English**:
The tongue senses five basic taste modalities: **sweet** (sugars → caloric energy), **salty** (sodium → mineral balance), **umami**（鲜味）(glutamate → protein), **sour** (acids → potential toxicity), and **bitter** (alkaloids → poison warning). All five types of taste receptors span the **entire tongue** — the old "taste map" dividing the tongue into zones is a myth.

**例子 Example**：
MSG (monosodium glutamate) in ramen broth triggers umami receptors, signaling "this is rich in amino acids/protein." That satisfying, savory depth is your brain recognizing nutritional value.

**关联知识点**：`[[味蕾]]` `[[味觉受体细胞]]` `[[离子通道]]`

---

### 4. Anatomy of a Taste Bud / 味蕾的解剖结构

> 📑 **Slides 11-12**
> ![Slide 11](images/lec15/slide-11.png)
> ![Slide 12](images/lec15/slide-12.png)

**中文解释**：
味蕾（taste bud）是味觉检测的基本单位，每个味蕾包含约 50-150 个味觉受体细胞（TRC）。关键结构：

- **味孔和微绒毛（Taste pore & microvilli）**：暴露在唾液中，微绒毛上的受体蛋白结合溶解的味觉物质
- **味觉受体细胞（TRCs）**：**不是神经元**——它们不产生动作电位！它们释放谷氨酸（glutamate）到味觉神经纤维上
- **味觉干细胞（Gustatory stem cells）**：每约 10 天更新一次 TRC，因为口腔环境非常恶劣（高温、酸性、物理磨损）
- **味觉神经（Gustatory nerves）**：通路中的第一个真正的神经元，将信号从舌头传到脑干的孤束核（nucleus of the solitary tract）

**English**:
Each taste bud contains ~50–150 taste receptor cells（味觉受体细胞）. Key anatomy:
- **Taste pore & microvilli（味孔和微绒毛）**: exposed to saliva; receptor proteins on microvilli bind dissolved tastants
- **TRCs are NOT neurons** — they don't fire action potentials. Instead, they release glutamate（谷氨酸）onto gustatory nerve fibers
- **Gustatory stem cells（味觉干细胞）**: renew TRCs every ~10 days due to the harsh oral environment
- **Gustatory nerves**: the first true neuron in the pathway, carrying signals to the nucleus of the solitary tract（孤束核）in the brainstem

**例子 Example**：
When you burn your tongue on hot coffee and temporarily lose taste, you're damaging TRCs. But because stem cells regenerate them every ~10 days, your taste recovers relatively quickly — unlike damage to retinal photoreceptors, which is permanent.

**关联知识点**：`[[突触传递]]` `[[谷氨酸]]` `[[干细胞]]`

---

### 5. Transduction Mechanisms: Ion Channels vs GPCRs / 转导机制：离子通道 vs G蛋白偶联受体

> 📑 **Slides 13-14**
> ![Slide 13](images/lec15/slide-13.png)
> ![Slide 14](images/lec15/slide-14.png)

**中文解释**：
味觉转导分为两大类机制：

**A. 离子通道（Ion Channels）—— 咸味和酸味**

| 味觉 | 通道 | 机制 |
|------|------|------|
| **咸味** | ENaC 通道 | 唾液中高浓度 Na⁺ → 打开通道 → Na⁺ 内流 → 去极化 → 释放神经递质 |
| **酸味** | 酸敏感通道 | 低 pH（H⁺ 离子）→ 打开质子敏感通道 → H⁺ 和 Na⁺ 内流 → 去极化 |

**B. G蛋白偶联受体（GPCRs）—— 苦味、甜味和鲜味**

为什么用 GPCR 而不是离子通道？**信号放大（signal amplification）**！一个受体 → 激活多个 G 蛋白 → 酶级联反应 → 从微量物质产生巨大反应。味觉需要的是**灵敏度**而非速度。

- **苦味**：约 30 种不同的苦味受体（T2R 家族）→ 覆盖结构多样的有毒化合物（咖啡因、奎宁、可卡因都尝起来苦）
- **甜味**：T1R2 + T1R3 异源二聚体（heterodimer）
- **鲜味**：T1R1 + T1R3 异源二聚体
- 注意甜味和鲜味共享 T1R3 亚基！

**English**:
Taste transduction uses two fundamentally different mechanisms:

**Salty & Sour** use **ion channels** for direct, fast detection:
- Salty: ENaC channels let Na⁺ flow in when saliva is sodium-rich → depolarization（去极化）
- Sour: acid-sensing channels open when pH drops (H⁺ ions) → depolarization

**Bitter, Sweet & Umami** use **GPCRs** for signal amplification（信号放大）— one receptor triggers many G-proteins → enzyme cascade → massive response from tiny amounts. Taste needs **sensitivity**, not speed.
- Bitter: ~30 different T2R receptors cover structurally diverse toxins
- Sweet: T1R2 + T1R3 heterodimer（异源二聚体）
- Umami: T1R1 + T1R3 heterodimer
- Sweet and umami share the T1R3 subunit

**例子 Example**：
Compare salty vs bitter detection: when you eat a handful of salted peanuts, sodium ions directly flood through ENaC channels — it's fast and proportional. But when you accidentally bite into a bitter seed, even a trace amount of toxin triggers a massive GPCR cascade that screams "DANGER!" — that's the amplification advantage.

**关联知识点**：`[[GPCR]]` `[[离子通道]]` `[[信号转导]]` `[[去极化]]`

---

### 6. Miracle Berries / 神奇果

> 📑 **Slide 15**
> ![Slide 15](images/lec15/slide-15.png)

**中文解释**：
神奇果（*Synsepalum dulcificum*）来自西非，含有一种叫做 **miraculin（神奇蛋白）** 的蛋白质：

- 结合到甜味受体 GPCR 上
- **仅在高酸性 pH 条件下**才激活受体
- 效果：酸的东西在感知上变甜，持续约一小时
- 这是 GPCR 机制的一个精彩演示——同一个受体可以被不同的配体在不同条件下激活

**English**:
Miracle berries from West Africa contain **miraculin（神奇蛋白）**, a protein that binds to sweet receptor GPCRs but only activates them under highly acidic pH conditions. Result: sour foods perceptually taste sweet for about an hour. This elegantly demonstrates how GPCRs can be modulated — the receptor is the same, but the ligand (miraculin) changes its activation conditions.

**例子 Example**：
After eating a miracle berry tablet, biting into a lemon tastes like lemonade candy. The acid (H⁺) creates the pH condition that allows miraculin to activate your sweet receptors — you're tasting "sweet" through your sweet receptors, not sour through your acid channels.

**关联知识点**：`[[GPCR]]` `[[甜味受体]]` `[[信号转导]]`

---

### 7. Spicy & Cool: TRP Channels (Not Taste!) / 辣和凉：TRP通道（不是味觉！）

> 📑 **Slides 16-17**
> ![Slide 16](images/lec15/slide-16.png)
> ![Slide 17](images/lec15/slide-17.png)

**中文解释**：
**辣和凉不是味觉**——它们是通过 TRP 离子通道介导的**温度感觉（thermosensation）**！

**辣（Capsaicin → TRPV1）**：
- TRPV1 是一个热敏感的 Ca²⁺ 通道（阈值约 43-50°C）
- 辣椒素（capsaicin）激活同一个受体 → 大脑将其解读为"灼烧的热"
- 2021 年诺贝尔奖（David Julius, UCSF）就是因为发现了这个通道

**凉（Menthol → TRPM8）**：
- TRPM8 对低温**和**薄荷醇（menthol）都有反应
- 薄荷激活冷感神经元 → 你的嘴感觉凉爽，但实际上并不冷

**English**:
Spicy and cool are **NOT tastes** — they are **thermosensation（温度感觉）** mediated by TRP ion channels, not taste receptor cells.

- **Capsaicin（辣椒素）→ TRPV1**: a heat-sensitive Ca²⁺ channel (threshold ~43–50°C). Capsaicin activates the same receptor → brain reads it as burning heat. Nobel Prize 2021 (David Julius, UCSF).
- **Menthol（薄荷醇）→ TRPM8**: responds to cool temperatures AND menthol. Mint activates cold-sensing neurons, making your mouth feel cool without actually being cold.

**例子 Example**：
This is why spicy food feels "hot" and mint feels "cool" — you're literally hijacking your temperature sensors! It also explains why drinking cold water after eating spicy food helps: you're stimulating cold receptors (TRPM8) that counteract the heat signal from TRPV1.

**关联知识点**：`[[离子通道]]` `[[温度感觉]]` `[[感觉受体]]`

---

### 8. Gustatory Pathway: Tongue to Brain / 味觉通路：从舌头到大脑

> 📑 **Slides 18-19**
> ![Slide 18](images/lec15/slide-18.png)
> ![Slide 19](images/lec15/slide-19.png)

**中文解释**：
味觉信号从舌头到大脑的通路：

**主要通路**（4个站点）：
1. **舌头（Tongue）**：TRC 与颅神经纤维（第VII、IX、X颅神经）形成突触
2. **脑干（Brainstem）**：第一个 CNS 中继站——孤束核（Nucleus of the Solitary Tract, NTS）
3. **丘脑（Thalamus）**：通过丘脑腹后内侧核（VPM nucleus）中继
4. **皮层（Cortex）**：味觉皮层（insular cortex, 岛叶皮层）处理味觉 + 体感皮层处理食物质地

**两条平行通路**：
- **脑干 → 杏仁核/下丘脑**：快速、反射性的味觉反应（厌恶、流涎等生理反应）
- **脑干 → 丘脑 → 皮层**：有意识的感知和评估（"我在吃什么？"）+ 味觉与嗅觉、质地的整合 + 食物选择的决策

**English**:
The gustatory pathway has four major stations: **Tongue** (TRCs synapse onto cranial nerves VII, IX, X) → **Brainstem** (nucleus of the solitary tract, NTS（孤束核）) → **Thalamus** (VPM nucleus) → **Cortex** (gustatory cortex in the insular cortex（岛叶皮层）+ somatosensory cortex for texture).

Two parallel streams diverge from the brainstem:
- **Brainstem → Amygdala/Hypothalamus**: fast, reflexive responses (disgust reactions, salivation, physiological regulation)
- **Brainstem → Thalamus → Cortex**: conscious perception, recognition ("what am I eating?"), integration with smell/texture, food choice decisions

**例子 Example**：
When you accidentally taste spoiled milk, two things happen simultaneously: (1) the brainstem-amygdala pathway triggers an immediate gag reflex before you even consciously process it, and (2) the cortical pathway lets you recognize "this is sour milk" and decide to spit it out. The reflexive response protects you; the cortical response updates your future decisions.

**关联知识点**：`[[脑干]]` `[[丘脑]]` `[[岛叶皮层]]` `[[杏仁核]]` `[[颅神经]]`

---

### 9. Taste and Reward / 味觉与奖赏

> 📑 **Slide 20**
> ![Slide 20](images/lec15/slide-20.png)

**中文解释**：
甜食和高脂肪食物能激活大脑的**奖赏中心（reward centers）**。这解释了为什么高糖、高脂肪食物如此难以抗拒——它们直接刺激多巴胺（dopamine）等奖赏相关神经递质的释放。

从进化角度看，这是有道理的：在食物稀缺的环境中，偏好高热量食物有助于生存。但在现代食物充足的环境中，这种进化偏好导致了过度饮食和肥胖问题。

**English**:
Sweet and fatty foods activate **reward centers** in the brain. This makes evolutionary sense — in environments where calories were scarce, a strong drive to seek high-calorie foods promoted survival. In the modern world of abundant processed food, this same reward circuitry drives overeating and obesity.

**例子 Example**：
This is why a salad rarely feels as "rewarding" as a slice of cake — the cake hits your reward circuitry much harder through its combination of sugar and fat, triggering dopamine release that the salad simply cannot match.

**关联知识点**：`[[多巴胺]]` `[[奖赏回路]]` `[[下丘脑]]`

---

### 10. Conditioned Taste Aversion / 条件性味觉厌恶

> 📑 **Slide 21**
> ![Slide 21](images/lec15/slide-21.png)

**中文解释**：
条件性味觉厌恶（CTA）是一种强大的学习形式：

- 动物将特定食物与胃肠不适（恶心）联系起来
- 导致动物学会**在未来避免**该食物
- 关键特征：
  - 即使恶心在**数小时后**才出现也能建立关联（其他形式的经典条件反射通常需要几秒到几分钟的间隔）
  - 可以在**单次试验（single trial）**中习得
  - 非常持久，难以消退

这说明味觉偏好可以被经验修改——它不仅仅是先天的。

**English**:
**Conditioned taste aversion（条件性味觉厌恶, CTA）** is a powerful form of associative learning:
- An animal associates a specific food with gastrointestinal malaise（胃肠不适）(nausea)
- The animal learns to avoid that food in the future
- Unique features: (1) works even if nausea is induced **hours later** (unlike most classical conditioning which requires seconds-to-minutes delay), (2) can be acquired in a **single trial**
- Demonstrates that taste preferences are modifiable through experience

**例子 Example**：
If you ate shrimp at a restaurant and got food poisoning that night, you might feel nauseated just thinking about shrimp for months or years afterward — even if you intellectually know the shrimp wasn't the cause. That's CTA: your brain formed a powerful one-trial association between the taste and the illness, and it persists even against rational knowledge.

**关联知识点**：`[[经典条件反射]]` `[[学习与记忆]]` `[[杏仁核]]`

---

### 11. Flavor Is Multisensory / 风味是多感官的

> 📑 **Slides 22-24**
> ![Slide 22](images/lec15/slide-22.png)
> ![Slide 24](images/lec15/slide-24.png)

**中文解释**：
我们通常说的"味道"（flavor）实际上是多种感觉的整合：

1. **味觉（Taste）**：5 种基本味觉，通过味觉受体细胞检测
2. **嗅觉（Smell）**：**风味的主要贡献者**！通过后鼻腔嗅觉（retronasal olfaction）——食物的气味分子从口腔后部上升到鼻腔
3. **质地（Texture）**：通过体感皮层感知食物的口感
4. **辛辣感（Pungency）**：通过 TRP 通道（辣椒素、芥末、大蒜等）
5. **记忆（Memory）**：学习到的联想、文化背景、进食情境

**果冻豆实验（Jelly Bean Test）**证明了嗅觉的主导作用：
1. 捏住鼻子，闭上眼睛
2. 放一颗果冻豆在嘴里咀嚼
3. 你可能只能尝到"甜"，无法辨别具体口味
4. 松开鼻子——口味立刻变得鲜明！

**English**:
What we call "flavor"（风味）is actually a **multisensory integration** of:
1. **Taste**: 5 modalities via TRCs
2. **Smell**: the **dominant contributor** to flavor, mediated by retronasal olfaction（后鼻腔嗅觉）— volatile molecules rise from the back of the mouth to the nasal cavity
3. **Texture**: somatosensory cortex (mouthfeel)
4. **Pungency**: TRP channels (capsaicin, wasabi, garlic)
5. **Memory**: learned associations, culture, context

The **Jelly Bean Test** demonstrates smell's dominance: pinch your nose, chew a jelly bean — you'll likely only taste "sweet." Release your nose, and the specific flavor floods in. Most of what you call "taste" is actually smell.

**例子 Example**：
This is why food tastes "bland" when you have a cold — your taste receptors are working fine (you can still detect sweet, salty, etc.), but without retronasal olfaction, you lose the dominant component of flavor. The "taste" of strawberry vs. cherry is almost entirely olfactory.

**关联知识点**：`[[嗅觉系统]]` `[[后鼻腔嗅觉]]` `[[多感官整合]]` `[[体感皮层]]`

---

### 12. Conclusions / 总结

> 📑 **Slide 25**
> ![Slide 25](images/lec15/slide-25.png)

1. Taste is an **evolutionary function** helping us identify nutritious foods and avoid toxins
2. **Five tastes** are detected by TRCs that communicate with both cortical and sub-cortical brain areas
3. Spicy and cool (mint) are detected by **thermosensory TRP channels**, not taste receptors
4. Taste preferences are subject to **learning and experience** (e.g., conditioned taste aversion)
5. Perceived flavor is a **multi-sensory experience** mediated primarily by olfaction

---

## 重点难点 Key Takeaways

- **重点1**：味觉转导的两种机制——离子通道（咸味/酸味，直接快速）vs GPCR（苦味/甜味/鲜味，信号放大）
- **重点2**：辣和凉不是味觉！它们是通过 TRP 通道的温度感觉
- **重点3**：味觉通路的两条平行流——反射性（脑干→杏仁核）vs 意识性（脑干→丘脑→皮层）
- **重点4**：风味的主要贡献者是嗅觉（后鼻腔嗅觉），而不是味觉本身
- **难点**：理解为什么苦味/甜味/鲜味使用 GPCR 而非离子通道——关键是信号放大（sensitivity over speed）

## 问题与疑惑 Questions

- [ ] How do sweet and umami receptors share T1R3 without cross-activation?
- [ ] What determines whether a novel taste triggers approach vs avoidance in an animal that has never encountered it?
- [ ] How does the brain integrate retronasal olfaction with taste at the cortical level?

---

<details>
<summary>📑 Complete Slides Reference</summary>

![Slide 01](images/lec15/slide-01.png)
![Slide 02](images/lec15/slide-02.png)
![Slide 03](images/lec15/slide-03.png)
![Slide 04](images/lec15/slide-04.png)
![Slide 05](images/lec15/slide-05.png)
![Slide 06](images/lec15/slide-06.png)
![Slide 07](images/lec15/slide-07.png)
![Slide 08](images/lec15/slide-08.png)
![Slide 09](images/lec15/slide-09.png)
![Slide 10](images/lec15/slide-10.png)
![Slide 11](images/lec15/slide-11.png)
![Slide 12](images/lec15/slide-12.png)
![Slide 13](images/lec15/slide-13.png)
![Slide 14](images/lec15/slide-14.png)
![Slide 15](images/lec15/slide-15.png)
![Slide 16](images/lec15/slide-16.png)
![Slide 17](images/lec15/slide-17.png)
![Slide 18](images/lec15/slide-18.png)
![Slide 19](images/lec15/slide-19.png)
![Slide 20](images/lec15/slide-20.png)
![Slide 21](images/lec15/slide-21.png)
![Slide 22](images/lec15/slide-22.png)
![Slide 23](images/lec15/slide-23.png)
![Slide 24](images/lec15/slide-24.png)
![Slide 25](images/lec15/slide-25.png)

</details>
