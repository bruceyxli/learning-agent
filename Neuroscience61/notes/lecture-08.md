# Lecture 8: Pharmacology Part I / 药理学（上）

> 日期: 2026-02-21 | 难度: ⭐⭐⭐ | 状态: 已完成

## 概要 Summary
本节课介绍神经药理学的核心原理：药物作为化学物质如何在极低剂量下影响神经系统，治疗指数的概念，血脑屏障如何决定药物能否进入大脑，以及多种作用于电压门控 Na⁺ 通道和乙酰胆碱受体的经典药物（河豚毒素、可卡因、尼古丁、咖啡因等）。

## 核心知识点 Key Concepts

---

### 1. Drugs as Chemicals / Pharmacon — 药物即化学物质

> 📑 **Slide 1**
> ![Slide 1](images/lec08/slide-01.png)

**中文解释**：
在神经科学中，"药物"特指**神经活性 (neuroactive)** 或**精神活性 (psychoactive)** 的小分子化合物——它们在极低浓度下就能对神经系统产生巨大影响。这就是所谓的**效力 (potency)**：越少的剂量就能产生效果，药物越"potent"。

"Pharmacon" 是药理学 (pharmacology) 一词的词源，其含义同时包含"药物"和"毒物"——这体现了药理学的核心思想：**同一种分子，在一个剂量下是药，在另一个剂量下就是毒**。大多数分子对神经系统没有任何作用（后面讲到血脑屏障会解释原因），但那些确实有作用的分子往往效力极高。

**肉毒杆菌毒素 (Botulinum toxin / Botox)** 是已知最强效的药物之一：
- 它不是典型的小分子药物，而是一种由细菌产生的**蛋白质**
- 作用机制：**切割 SNARE 蛋白** → 突触囊泡无法与细胞膜融合 → 神经肌肉接头处的乙酰胆碱 (ACh) 无法释放 → 肌肉松弛/瘫痪
- 治疗剂量：仅 0.05 纳克（一纳克 = 十亿分之一克），这个量甚至无法用实验室天平称出
- 致死剂量 (LD50)：约 2 纳克——仍然是极其微小的量
- 临床应用：除了美容（减少皱纹），还用于因严重痉挛需要放松肌肉的治疗场景

**English**:
In neuroscience, "drugs" specifically refers to **neuroactive** or **psychoactive** small molecules — compounds that exert large effects on the nervous system at exquisitely low concentrations. This property is called **potency**: the lower the dose needed to produce an effect, the more potent the drug.

The word "pharmacon," from which pharmacology derives, means both **medicine and poison** — capturing the fundamental idea that virtually every therapeutically useful molecule becomes toxic or lethal at a sufficiently high dose. Most molecules have no effect on the nervous system (the blood-brain barrier explains why), but those that do are often incredibly potent.

**Botulinum toxin (Botox)** is among the most potent drugs known:
- Unlike most drugs, it is a **protein** produced by bacteria, not a small molecule
- Mechanism: it **cleaves SNARE proteins** → synaptic vesicles cannot fuse with the presynaptic membrane → acetylcholine (ACh) cannot be released at the neuromuscular junction → muscle paralysis/relaxation
- Therapeutic dose: only 0.05 nanograms (a nanogram is one billionth of a gram) — too small to weigh on a standard lab scale
- Lethal dose (LD50): ~2 nanograms — still an incredibly tiny amount
- Clinical uses: beyond cosmetics, it is critical for treating conditions involving severe muscle spasms/convulsions

**例子 Example**：
想象你在做蛋糕，食盐加一点点能提味（治疗剂量），但如果加一整袋盐，蛋糕就毁了（毒性剂量）。Botox 更极端——你需要的"盐"只有一粒沙子的百万分之一，多加一点就致命。这就是为什么注射 Botox 必须由专业人员操作：他们要先配制大量溶液，再精确分装成微小剂量。

**关联知识点**：`[[Lecture 6 - SNARE 蛋白与囊泡融合]]` `[[Lecture 6 - 神经肌肉接头]]`

---

### 2. Therapeutic Index / 治疗指数

> 📑 **Slide 2**
> ![Slide 2](images/lec08/slide-02.png)

**中文解释**：
**治疗指数 (Therapeutic Index, TI)** 是衡量一种药物安全性的关键指标，定义为：

$$TI = \frac{LD_{50}}{ED_{50}}$$

- **LD50 (Lethal Dose 50%)**：导致 50% 受试者死亡的剂量
- **ED50 (Effective Dose 50%)** 或治疗剂量：产生治疗效果的有效剂量

TI 越**大**，药物越安全——意味着治疗剂量和致死剂量之间有很大的缓冲空间，即使患者不小心多吃了一些也不会有生命危险。

以 Botox 为例：
- 治疗剂量 ≈ 5 纳克，致死剂量 ≈ 100 纳克
- TI = 100 / 5 = **20**（非常低！）
- 这意味着几乎没有容错空间

相比之下，布洛芬 (ibuprofen) 或对乙酰氨基酚 (Tylenol) 的治疗指数就高得多——你可以多吃不少也不会出问题（虽然过量仍然有毒性）。药物开发的目标之一就是**最大化治疗指数**。

**English**:
The **Therapeutic Index (TI)** is a critical measure of drug safety, defined as the ratio of the lethal dose (LD50) to the effective/therapeutic dose (ED50):

$$TI = \frac{LD_{50}}{ED_{50}}$$

A **high TI** means a wide margin of safety — there is a large gap between the dose that helps and the dose that kills. A **low TI** means the drug is dangerous, with little room for error.

For Botox: therapeutic dose ~5 ng, lethal dose ~100 ng → TI = 20 (very low, meaning extreme precision is required). In contrast, common drugs like ibuprofen and acetaminophen (Tylenol) have much higher therapeutic indices — you can take considerably more than the recommended dose before reaching toxicity. A primary goal of drug development is to **maximize the therapeutic index**.

**例子 Example**：
把治疗指数想象成一条走廊的宽度。TI = 20 就像走在一条很窄的独木桥上——稍微偏一点就掉下去。TI = 1000 就像走在一条宽阔的大马路上——安全得多。这就是为什么 Botox 注射必须极其精确，而你可以比较放心地多吃一两片布洛芬。

**关联知识点**：`[[Lecture 8 - Pharmacon 概念]]` `[[Lecture 8 - Paracelsus]]`

---

### 3. Paracelsus — "剂量决定毒性" / 帕拉塞尔苏斯

> 📑 **Slide 3**
> ![Slide 3](images/lec08/slide-03.png)

**中文解释**：
**帕拉塞尔苏斯 (Paracelsus)** 是 16 世纪的瑞士医生，被认为是药理学的奠基人之一。他提出了一个至今仍是药理学核心的原则：

> **"万物皆毒，区分毒药与良药的唯一标准是剂量。"**
> *("Everything is a poison; the difference between a poison and a remedy is the dose.")*

这个观点深刻地改变了人们对药物的理解——没有绝对"安全"或绝对"有毒"的物质，关键在于使用的量。即使是水，喝太多也会导致低钠血症而危及生命。这就是 "pharmacon" 这个词同时意味着 medicine 和 poison 的原因。

**English**:
**Paracelsus** was a 16th-century Swiss physician considered one of the founders of pharmacology. He articulated a principle that remains central to the field:

> **"Everything is a poison; the difference between a poison and a remedy is the dose."**

This insight fundamentally reframed how we think about substances: there is no such thing as an inherently "safe" or "toxic" molecule — only safe or toxic doses. Even water can be lethal (hyponatremia) if consumed in extreme excess. This is the essence of the word "pharmacon" — simultaneously meaning medicine and poison — from which we derive pharmacology, pharmaceutical, and pharmacy.

**例子 Example**：
维生素 A 是身体必需的营养素（治疗/营养剂量），但如果一次大量摄入（比如吃了北极熊的肝脏），会导致严重的维生素 A 中毒甚至死亡。水、氧气、甚至食盐都遵循同样的规律。帕拉塞尔苏斯的洞察告诉我们：**永远不要问"这个东西有没有毒"，要问"在什么剂量下有毒"**。

**关联知识点**：`[[Lecture 8 - 治疗指数]]`

---

### 4. Blood-Brain Barrier (BBB) / 血脑屏障

> 📑 **Slides 5-9**
> ![Slide 5](images/lec08/slide-05.png)
> ![Slide 6](images/lec08/slide-06.png)
> ![Slide 7](images/lec08/slide-07.png)
> ![Slide 8](images/lec08/slide-08.png)
> ![Slide 9](images/lec08/slide-09.png)

**中文解释**：
**血脑屏障 (Blood-Brain Barrier, BBB)** 是大脑中血管内皮细胞之间形成的一道极其严密的屏障，是理解为什么某些药物能影响大脑、而大多数不能的关键。

**结构差异**：
- **外周血管 (Peripheral vessels)**：内皮细胞之间有小间隙，大多数分子可以自由通过这些间隙进入组织（如肠道、肝脏、胰腺等）
- **大脑血管**：内皮细胞之间有**紧密连接 (tight junctions)**，细胞之间几乎没有间隙。你可以把它想象成一层**连续的磷脂双分子层**——任何带电荷的、极性的分子都无法通过

**进化意义**：
大脑为什么需要这道屏障？因为大脑充满了各种**神经递质受体**——几十种受体是身体其他部位没有的。如果大脑的血管像外周一样有间隙，你吃下的任何植物中的数百种化合物都可能结合到这些受体上，产生不可预测的神经活性效应。所以进化选择了这种"封闭"策略来保护大脑。

**物质如何进入大脑**：
1. **主动转运 (Active transport)**：大脑需要的物质（如葡萄糖）通过专门的**转运蛋白/泵 (transporters)** 被主动运入
2. **被动扩散 (Passive diffusion)**：仅限**亲脂性/疏水性 (lipophilic/hydrophobic)** 分子——即"油腻的"、不带电荷的分子，可以直接溶解在磷脂双分子层中并扩散通过。这是大多数精神活性药物进入大脑的方式

**对神经药理学的意义**：
这是设计脑部药物的**两大挑战之一**（另一个未在本讲详述）——大多数药物无法通过 BBB。因此，几乎所有已知的精神活性化合物，无论是天然存在的还是合成的，都是**亲脂性的**。

**English**:
The **Blood-Brain Barrier (BBB)** is a highly selective barrier formed by the endothelial cells lining the brain's vasculature. It is the key to understanding why some drugs can affect the brain while most cannot.

**Structural difference**:
- **Peripheral vessels**: Endothelial cells have small gaps between them, allowing most molecules to freely diffuse into body tissues (GI tract, liver, pancreas, etc.)
- **Brain vessels**: Endothelial cells are connected by **tight junctions** — essentially zero space between cells. It effectively acts as one continuous phospholipid bilayer, impenetrable to polar, charged, or hydrophilic molecules

**Evolutionary rationale**:
The brain is packed with dozens of **neurotransmitter receptors** not found elsewhere in the body. If brain vessels were as permeable as peripheral ones, the hundreds of compounds in any plant you eat could bind these receptors and produce unpredictable neuroactive effects. Evolution selected for this "sealed" architecture to protect the brain from environmental toxins.

**How substances enter the brain**:
1. **Active transport**: Essential molecules (e.g., glucose) are pumped in by dedicated **transporter proteins** expressed on the endothelial cells
2. **Passive diffusion**: Only for **lipophilic/hydrophobic** (non-polar, uncharged, "greasy") molecules — these dissolve into the phospholipid bilayer and diffuse through. This is how most psychoactive drugs enter the brain

**Implications for neuropharmacology**:
The BBB is one of the **two biggest challenges** in designing brain-targeting drugs — most drugs simply cannot cross it. Consequently, nearly all known psychoactive compounds, whether naturally occurring (ethnobotany) or synthetic (chemistry labs), are lipophilic molecules.

**例子 Example**：
把血脑屏障想象成一个只允许VIP（贵宾）入场的高级夜店。外周血管就像普通市场——谁都能进出。而大脑的血管就像有严格安保的夜店大门（紧密连接），只有两种人能进：(1) 名单上的VIP会被保安（转运蛋白）亲自领进去（主动转运），(2) 穿着"油腻外套"（亲脂性）的人可以偷偷从墙壁缝隙溜进去（被动扩散）。带电荷的、亲水的分子就像穿着湿漉漉衣服的人——被磷脂膜完全拒之门外。

**关联知识点**：`[[Lecture 3 - 磷脂双分子层]]` `[[Lecture 5 - 离子通道与膜通透性]]`

---

### 5. Tetrodotoxin (TTX) / 河豚毒素

> 📑 **Slides 10-12, 14-15**
> ![Slide 10](images/lec08/slide-10.png)
> ![Slide 11](images/lec08/slide-11.png)
> ![Slide 12](images/lec08/slide-12.png)
> ![Slide 14](images/lec08/slide-14.png)
> ![Slide 15](images/lec08/slide-15.png)

**中文解释**：
**河豚毒素 (Tetrodotoxin, TTX)** 是从河豚 (puffer fish / fugu) 中发现的一种极其强效的毒素，也是实验室中常用的研究工具。它可能由与河豚共生的细菌产生。

**作用机制**：
- TTX 是已知最强效的**电压门控 Na⁺ 通道阻断剂**
- 它像一个"塞子"一样直接**堵住通道的孔道 (pore)**
- Na⁺ 无法流入 → 即使通道门控打开也没有电流 → **无法产生动作电位**
- 在**纳摩尔 (nanomolar)** 浓度下就能发挥作用——效力极高

**为什么不进入大脑**：
- 看 TTX 的化学结构：分子上有大量的 **-OH（羟基）**——这是极性基团，亲水性强
- 溶解在水中后，水分子紧紧包围着它
- 因此 TTX **无法穿过血脑屏障**（极性分子不能通过磷脂双分子层）

**致死机制**：
- TTX 不是通过"沉默大脑"杀人——它根本进不了大脑！
- 它通过阻断**外周运动神经元**（特别是控制呼吸肌的运动神经）的动作电位
- 结果：呼吸肌瘫痪 → **窒息死亡 (asphyxiation)**
- 如果及时人工呼吸并等待药物代谢清除（数小时），患者可以存活

**进化抗性**：
- 河豚、蓝环章鱼 (blue-ring octopus)、某些蝾螈 (newt) 都含有 TTX
- 这些动物（以及捕食它们的天敌）进化出了抗性：**电压门控 Na⁺ 通道上仅一个氨基酸突变**就足以使 TTX 无法结合
- 这是进化论最简洁的例证：一个点突变 → 一个关键性状的改变 → 生存优势

**English**:
**Tetrodotoxin (TTX)** is an extraordinarily potent toxin found in puffer fish (fugu), blue-ringed octopuses, and certain newts. It is likely produced by symbiotic bacteria and is widely used as a research tool in neuroscience labs.

**Mechanism of action**:
- TTX is the most potent known blocker of **voltage-gated Na+ channels**
- It acts as a physical **plug** that occludes the channel pore
- Na+ ions cannot flow → no inward current even when the channel's gate opens → **action potentials are completely abolished**
- Effective at **nanomolar** concentrations — extremely potent

**Why it does NOT cross the BBB**:
- TTX's structure is studded with **-OH (hydroxyl) groups** — polar, hydrophilic moieties
- In solution, it is surrounded by water molecules
- Therefore, it **cannot cross the blood-brain barrier** (polar molecules cannot permeate the phospholipid bilayer)

**Mechanism of death**:
- TTX does NOT kill by silencing the brain — it cannot even reach the brain
- It blocks action potentials in **peripheral motor neurons**, particularly those innervating the respiratory muscles (diaphragm)
- Result: respiratory paralysis → **death by asphyxiation** within minutes
- If artificial respiration is provided quickly and sustained for several hours while the drug washes out, the victim can survive

**Evolutionary resistance**:
- Animals that produce or harbor TTX, as well as their predators, have evolved resistance through a **single amino acid mutation** in their voltage-gated Na+ channel that prevents TTX binding
- This is evolution distilled to its simplest form: one point mutation → one critical trait change → survival advantage. There is no selective pressure for humans to have this mutation because we do not routinely encounter TTX

**例子 Example**：
日本料理中的河豚 (fugu) 是一种极其昂贵的美食，但准备它需要经过专门训练和认证的厨师。厨师必须完美地去除含有 TTX 的腺体——如果切错位置，食客可能在几分钟内因呼吸停止而死。这就像拆弹专家拆炸弹：TTX 的"引线"是它对 Na⁺ 通道的亲和力，而"安全距离"就是血脑屏障——至少你的大脑不会被直接影响。

**关联知识点**：`[[Lecture 5 - 电压门控 Na⁺ 通道]]` `[[Lecture 5 - 动作电位]]` `[[Lecture 8 - 血脑屏障]]`

---

### 6. Saxitoxin / 石房蛤毒素

> 📑 **Slides 17-19**
> ![Slide 17](images/lec08/slide-17.png)
> ![Slide 18](images/lec08/slide-18.png)
> ![Slide 19](images/lec08/slide-19.png)

**中文解释**：
**石房蛤毒素 (Saxitoxin)** 是另一种强效的 Na⁺ 通道阻断剂，与 TTX 有类似的作用机制但来源完全不同。

**来源**：
- 由**甲藻 (dinoflagellates)** 产生——就是引起**赤潮 (red tide)** 的微生物
- 当赤潮爆发时，贝类（如牡蛎、蛤蜊）会滤食含有石房蛤毒素的甲藻
- 人类食用这些被污染的贝类后，就会发生**贝类中毒 (shellfish poisoning)**
- 高剂量同样导致**窒息死亡**

**化学性质**：
- 分子上有 -OH 基团和其他极性基团
- 因此同样是**极性分子**，**不能穿过血脑屏障**
- 和 TTX 一样，杀伤力来自阻断外周运动神经元

**进化抗性**：
- 某些生物通过**单个点突变**获得抗性
- 具体是将 Na⁺ 通道中的**谷氨酸 (Glutamic acid, Glu)** 突变为**天冬氨酸 (Aspartic acid, Asp)**
- 这两个氨基酸结构极其相似——仅差一个碳！但就是这微小的差异就足以使石房蛤毒素无法结合
- 这再次说明了进化可以通过极其微小的分子变化实现重大的功能改变

**English**:
**Saxitoxin** is another potent Na+ channel blocker with a mechanism similar to TTX but from an entirely different biological source.

**Source**:
- Produced by **dinoflagellates** — the microorganisms responsible for **red tide** algal blooms
- During red tide events, filter-feeding shellfish (oysters, clams, mussels) accumulate saxitoxin from the dinoflagellates
- Humans who consume contaminated shellfish develop **shellfish poisoning** (paralytic shellfish poisoning, PSP)
- At sufficiently high doses, death occurs by **asphyxiation** (same as TTX)

**Chemical properties**:
- Contains -OH groups and other polar moieties → **polar molecule** → **cannot cross the BBB**
- Like TTX, its lethal effect is entirely peripheral — blocking motor neuron action potentials

**Evolutionary resistance**:
- Achieved via a **single point mutation** in the voltage-gated Na+ channel
- Specifically: **Glutamic acid (Glu) → Aspartic acid (Asp)**
- These two amino acids are remarkably similar — differing by just one carbon atom — yet this tiny change renders the channel insensitive to saxitoxin
- A beautiful demonstration of how minimal molecular changes can produce major functional adaptations

**例子 Example**：
赤潮就像一场化学武器攻击——海水中的甲藻释放石房蛤毒素，贝类像海绵一样吸收并浓缩这些毒素。一个看似新鲜的牡蛎可能就是一颗"定时炸弹"。这就是为什么在赤潮期间各地政府会禁止采集贝类。Glu→Asp 的突变就像把锁芯换了一个小零件——钥匙（毒素）看起来一样，但就是插不进去了。

**关联知识点**：`[[Lecture 8 - TTX]]` `[[Lecture 5 - 电压门控 Na⁺ 通道]]` `[[Lecture 8 - 进化抗性机制]]`

---

### 7. Batrachotoxin / 箭毒蛙毒素

> 📑 **Slides 20-21**
> ![Slide 20](images/lec08/slide-20.png)
> ![Slide 21](images/lec08/slide-21.png)

**中文解释**：
**箭毒蛙毒素 (Batrachotoxin)** 是第三种作用于电压门控 Na⁺ 通道的天然毒素，来自南美洲。

**来源**：
- 存在于南美的**箭毒蛙 (dart frog / poison dart frog)** 体内
- 实际上可能是蛙通过食用某种甲虫获得的，而甲虫中的毒素可能来自共生细菌
- 南美原住民用它来**涂抹飞镖/箭头**以猎杀猎物

**作用机制**：
- 同样**阻断 Na⁺ 通道**
- 极性分子，**不能穿过血脑屏障**
- 当飞镖刺入猎物体内，毒素进入血液 → 不影响大脑 → 但会逐渐**瘫痪外周运动神经元** → 猎物慢慢瘫痪

**关键总结**：TTX、石房蛤毒素、箭毒蛙毒素——三种来自世界不同角落的毒素，都通过阻断同一个目标（电压门控 Na⁺ 通道）来发挥作用。阻断这个通道就等于让神经元"失声"——无法发放动作电位。由于它们都是极性分子，只能影响外周而非中枢神经系统。

**English**:
**Batrachotoxin** is a third major natural toxin that targets voltage-gated Na+ channels, originating from South America.

**Source**:
- Found in **poison dart frogs** of South America
- The frogs likely acquire the toxin by consuming a specific beetle, which may itself obtain it from symbiotic bacteria
- Indigenous peoples of South America have traditionally used it to **tip darts and arrows** for hunting

**Mechanism**:
- Also **blocks Na+ channels**
- Polar molecule → **cannot cross the BBB**
- When a coated dart penetrates prey and the toxin enters the bloodstream → does not reach the brain → but progressively **paralyzes peripheral motor neurons** → the prey becomes immobilized

**Key summary point**: TTX, saxitoxin, and batrachotoxin — three toxins from completely different parts of the world — all converge on the same molecular target: the voltage-gated Na+ channel. Blocking this channel renders neurons non-functional (unable to fire action potentials). Because all three are polar, their effects are restricted to the peripheral nervous system.

**例子 Example**：
想象三个来自不同国家的小偷（TTX 来自日本河豚，石房蛤毒素来自赤潮，箭毒蛙毒素来自南美丛林），他们互不相识，但都盯上了同一把锁——电压门控 Na⁺ 通道。他们用不同的钥匙，但目标和效果相同：堵住这把锁，让神经元无法"开门"传递信号。

**关联知识点**：`[[Lecture 8 - TTX]]` `[[Lecture 8 - Saxitoxin]]` `[[Lecture 5 - 电压门控 Na⁺ 通道]]`

---

### 8. Cocaine as Local Anesthetic / 可卡因作为局部麻醉剂

> 📑 **Slide 22**
> ![Slide 22](images/lec08/slide-22.png)

**中文解释**：
**可卡因 (Cocaine)** 最初被南美原住民发现并使用，它是**第一种被发现并临床使用的局部麻醉剂 (local anesthetic)**。

**药理学分类**：
- 可卡因与**苯佐卡因 (benzocaine)**、**利多卡因 (lidocaine)**、**普鲁卡因/诺佛卡因 (novocaine)** 属于同一类药物
- 它们都通过**阻断电压门控 Na⁺ 通道**来发挥麻醉作用
- 注射到局部组织后 → Na⁺ 通道被阻断 → 该区域的神经元无法发放动作电位 → 感觉信号无法传递到大脑 → **局部麻木**
- 注意：不是神经元不能感知刺激（受体仍然工作），而是**无法发射动作电位**将信号传出

**可卡因的关键区别**：
- 与其他局部麻醉剂不同，可卡因的分子结构**不带电荷、亲脂性强** → 可以**穿过血脑屏障**
- 这意味着可卡因不仅有局部麻醉效果，还有**精神活性效果**（通过影响多巴胺系统等，下节课详述）
- 苯佐卡因、利多卡因、诺佛卡因要么带电荷，要么会在血液中迅速稀释到无效浓度——**不会进入大脑**
- 这就是为什么牙科已经**不再使用可卡因**作为麻醉剂——用的是没有精神活性的替代品

**重要概念**：许多药物有**多个靶点 (multiple targets)**。可卡因既阻断 Na⁺ 通道（局部麻醉），又影响多巴胺转运体（精神活性），一种药物可以有截然不同的药理作用。

**English**:
**Cocaine** was the **first local anesthetic** discovered and used clinically, originally identified through ethnobotany by indigenous South American populations.

**Pharmacological classification**:
- Cocaine belongs to the same drug class as **benzocaine**, **lidocaine**, and **novocaine** (procaine)
- All block **voltage-gated Na+ channels** to produce local anesthesia
- When injected locally → Na+ channels are blocked → neurons in that area cannot fire action potentials → sensory signals cannot reach the brain → **numbness**
- Important: the neurons can still sense stimuli (receptors still function) — they simply cannot **fire spikes** to transmit the information

**The critical difference with cocaine**:
- Unlike other local anesthetics, cocaine is **uncharged and lipophilic** → it **crosses the blood-brain barrier**
- This means cocaine has both local anesthetic AND **psychoactive effects** (via the dopamine system — covered next lecture)
- Benzocaine, lidocaine, and novocaine either carry charges or dilute too rapidly in the blood to reach effective brain concentrations — they **do not enter the brain**
- This is why cocaine is **no longer used in dentistry** — it has been replaced by drugs without psychoactive properties

**Key concept**: Many drugs have **multiple targets**. Cocaine blocks Na+ channels (local anesthesia) AND affects dopamine transporters (psychoactivity) — a single molecule can have profoundly different pharmacological actions depending on the target.

**例子 Example**：
想象你在牙科诊所。牙医给你注射诺佛卡因——你的牙龈麻木了，但你的大脑完全正常，因为药物无法穿过 BBB。现在想象 100 年前的牙医用的是可卡因——牙龈一样麻木了，但因为可卡因能穿过 BBB，你可能还会感觉特别兴奋和精力充沛！同样的药理类别，但一个分子结构上的差异（有无电荷/极性）决定了它能否到达大脑。

**关联知识点**：`[[Lecture 5 - 电压门控 Na⁺ 通道]]` `[[Lecture 8 - 血脑屏障]]` `[[Lecture 8 - TTX]]`

---

### 9. Acetylcholine Receptors: Nicotinic vs Muscarinic / 乙酰胆碱受体：烟碱型 vs 毒蕈碱型

> 📑 **Slides 23-25**
> ![Slide 23](images/lec08/slide-23.png)
> ![Slide 24](images/lec08/slide-24.png)
> ![Slide 25](images/lec08/slide-25.png)

**中文解释**：
**乙酰胆碱 (Acetylcholine, ACh)** 在神经系统中有广泛的作用：
- **外周**：是副交感神经系统（如通过迷走神经控制心率）和**神经肌肉接头**的主要神经递质
- **中枢**：是大脑中重要的调节性神经递质（与觉醒、注意力有关）

ACh 的受体分为两大类：

**1. 烟碱型受体 (Nicotinic acetylcholine receptor, nAChR)**
- 类型：**离子型受体 (ionotropic)** — 本身就是离子通道
- 当 ACh 结合后，通道打开，主要通过 Na⁺ 电流
- 主要位置：神经肌肉接头（所有骨骼肌）、大脑
- 命名原因：70 多年前发现**尼古丁 (nicotine)** 能很好地激活这类受体
- **重要区分**：肌肉上的 nAChR 对尼古丁不太敏感（所以吸烟不会引起肌肉痉挛），但大脑中的 nAChR 亚型对尼古丁**非常敏感**

**2. 毒蕈碱型受体 (Muscarinic acetylcholine receptor, mAChR)**
- 类型：**代谢型受体 (metabotropic)** — 即 **G 蛋白偶联受体 (GPCR)**
- 不直接开启离子通道，而是通过第二信使级联产生效果
- 存在于外周和中枢神经系统
- 命名来源：**毒蕈碱 (muscarine)** 是其激动剂

**关键药物对比**：

| 药物 | 类型 | 靶受体 | 能否过 BBB | 原因 |
|------|------|--------|-----------|------|
| **尼古丁 (Nicotine)** | 激动剂 | 烟碱型 nAChR | 能 | 亲脂，无 -OH/-NH₂ |
| **筒箭毒碱 (Tubocurarine/Curare)** | 拮抗剂 | 烟碱型 nAChR | 不能 | 带正电荷 |
| **毒蕈碱 (Muscarine)** | 激动剂 | 毒蕈碱型 mAChR | 勉强 | 有些极性 |
| **阿托品 (Atropine)** | 拮抗剂 | 毒蕈碱型 mAChR | 能 | 较亲脂 |
| **异丙托溴铵 (Ipratropium)** | 拮抗剂 | 毒蕈碱型 mAChR | 不能 | 多了一个带正电基团 |

**阿托品 vs 异丙托溴铵**——这个对比特别精彩：
- 两者结构**几乎相同**
- 唯一区别：异丙托溴铵多了一个小基团，使其带**正电荷**
- 结果：阿托品能穿过 BBB → 高剂量会引起**极其不愉快的幻觉**（不像迷幻药那种"知道自己在幻觉"的体验，而是完全分不清现实与幻觉）→ 不适合临床使用
- 异丙托溴铵因为带电 → **不穿过 BBB** → 只在外周起作用 → 安全得多 → 可以作为药物使用
- 化学家的策略：给阿托品加一个带电基团 → 问题解决！

**筒箭毒碱 (Curare)**：
- 南美原住民同样用它涂箭头
- 作为 nAChR 的拮抗剂：它能结合受体但**不能激活**它——就像一把能插入锁孔但**转不动**的钥匙
- 正常的钥匙（ACh）就无法插入了 → 肌肉无法收到信号 → 瘫痪
- 分子虽然大部分是亲脂的，但有**两个正电荷** → 不穿过 BBB → 毒性来自外周肌肉瘫痪（特别是膈肌）

**English**:
**Acetylcholine (ACh)** has widespread roles in the nervous system:
- **Peripherally**: primary neurotransmitter of the parasympathetic nervous system (e.g., vagus nerve controlling heart rate) and at **every neuromuscular junction** (all skeletal muscles)
- **Centrally**: important modulatory neurotransmitter in the brain (arousal, attention)

ACh receptors fall into two major classes:

**1. Nicotinic acetylcholine receptor (nAChR)**
- Type: **Ionotropic** — the receptor IS an ion channel
- ACh binding opens the channel, conducting mainly Na+ current
- Location: neuromuscular junctions (all skeletal muscles), brain
- Named because **nicotine** was found to effectively activate these receptors over 70 years ago
- **Critical distinction**: Muscle nAChRs are NOT very sensitive to nicotine (so smoking doesn't cause muscle spasms), but brain nAChR subtypes are **highly sensitive** to nicotine

**2. Muscarinic acetylcholine receptor (mAChR)**
- Type: **Metabotropic** — a **G protein-coupled receptor (GPCR)**
- Does not directly open ion channels; instead signals through second messenger cascades
- Found in both peripheral and central nervous system
- Named after its agonist **muscarine**

**Key drug comparison**:

| Drug | Type | Target | Crosses BBB? | Why? |
|------|------|--------|-------------|------|
| **Nicotine** | Agonist | nAChR | Yes | Lipophilic, no -OH/-NH₂ |
| **Tubocurarine (Curare)** | Antagonist | nAChR | No | Positively charged |
| **Muscarine** | Agonist | mAChR | Marginally | Somewhat polar |
| **Atropine** | Antagonist | mAChR | Yes | Relatively lipophilic |
| **Ipratropium** | Antagonist | mAChR | No | Has extra positively charged group |

**Atropine vs Ipratropium** — a particularly elegant comparison:
- Nearly **identical structures**
- Only difference: ipratropium has one extra chemical group that introduces a **positive charge**
- Consequence: Atropine crosses BBB → at high doses causes **extremely unpleasant hallucinations** (unlike psychedelics where you know you're hallucinating, atropine hallucinations are indistinguishable from reality) → not suitable for clinical use
- Ipratropium is charged → **does NOT cross BBB** → peripheral effects only → much safer → viable drug
- The chemist's solution: add a charged group to atropine → problem solved!

**Tubocurarine (Curare)**:
- Also used by indigenous South American populations to tip arrows/darts
- As an nAChR antagonist: it binds the receptor but **cannot activate** it — like a key that fits the lock but **cannot turn** it
- The real key (ACh) is now blocked from entering → muscle cannot receive signals → paralysis
- Although much of the molecule is lipophilic, it carries **two positive charges** → cannot cross BBB → toxicity comes from peripheral muscle paralysis (especially diaphragm)

**例子 Example**：
想象乙酰胆碱是一把万能钥匙，可以打开两种不同的门：
- **烟碱型门（nAChR）**：直接打开就进去了（离子型——门就是通道）
- **毒蕈碱型门（mAChR）**：钥匙转动后，启动了门后的一套复杂机关（代谢型——GPCR 级联）

尼古丁是一把"模仿钥匙"，主要能打开脑内的烟碱型门。筒箭毒碱则是堵在锁孔里的口香糖——别的钥匙也插不进去了。

阿托品和异丙托溴铵的故事就像：同一个人穿不同的衣服。阿托品穿着"便服"（不带电），可以自由通过安检（BBB）。异丙托溴铵穿上了一件"金属外套"（带电），安检的金属探测器（磷脂双分子层）立刻把它拦下。

**关联知识点**：`[[Lecture 6 - 离子型 vs 代谢型受体]]` `[[Lecture 6 - GPCR]]` `[[Lecture 7 - 乙酰胆碱与迷走神经]]` `[[Lecture 8 - 血脑屏障]]`

---

### 10. Agonists vs Antagonists / 激动剂 vs 拮抗剂

> 📑 **Slides 23-24**
> ![Slide 23](images/lec08/slide-23.png)
> ![Slide 24](images/lec08/slide-24.png)

**中文解释**：
这是药理学中最基本的一对术语：

**激动剂 (Agonist)**：
- 与受体结合并**激活**它，产生生物学效应
- **内源性激动剂 (endogenous agonist)**：身体自身产生的——如乙酰胆碱是 nAChR 的内源性激动剂
- **外源性激动剂 (exogenous agonist)**：外来的——如尼古丁是 nAChR 的外源性激动剂
- 类比：一把能**插入锁孔并转动**的钥匙

**拮抗剂 (Antagonist)**：
- 与受体结合但**不激活**它，反而**阻止**内源性激动剂的作用
- 两种主要机制：
  1. **堵孔型 (Pore blocker)**：直接堵住离子通道的孔道——如 TTX 堵住 Na⁺ 通道
  2. **竞争性结合型 (Competitive antagonist)**：占据激动剂的结合位点，使激动剂无法结合——如筒箭毒碱占据 ACh 在 nAChR 上的结合位点
- 类比：一把能**插入锁孔但转不动**的钥匙——而且它插在那里，别的钥匙也用不了

**注意**：仅仅从分子的外观（化学结构）是**无法直觉判断**一个分子是否会结合某个受体的。例如，筒箭毒碱看起来和乙酰胆碱完全不同，但它确实能结合 nAChR。药物与受体的关系需要实验来确定。

**English**:
These are the most fundamental terms in pharmacology:

**Agonist**:
- Binds to a receptor and **activates** it, producing a biological response
- **Endogenous agonist**: produced by the body — e.g., ACh is the endogenous agonist at nAChRs
- **Exogenous agonist**: comes from outside — e.g., nicotine is an exogenous agonist at brain nAChRs
- Analogy: a key that fits the lock AND turns it

**Antagonist**:
- Binds to a receptor but does **NOT activate** it; instead, it **prevents** the endogenous agonist from acting
- Two main mechanisms:
  1. **Pore blocker**: physically occludes the ion channel pore — e.g., TTX plugging the Na+ channel
  2. **Competitive antagonist**: occupies the agonist binding site, preventing the agonist from binding — e.g., tubocurarine blocking ACh at nAChRs
- Analogy: a key that fits the lock but **cannot turn** — and while it's stuck there, no other key can be used

**Important caveat**: You **cannot intuitively predict** from a molecule's structure whether it will bind a given receptor. For example, tubocurarine looks nothing like ACh, yet it binds the nAChR powerfully. Drug-receptor interactions must be determined experimentally.

**例子 Example**：
把受体想象成一台自动售货机的投币口：
- **激动剂**：正确的硬币——投进去，机器启动，出来一瓶饮料（生物效应）
- **拮抗剂**：一枚假币——刚好能塞进投币口，但机器不工作。更糟的是，它卡在里面了，真硬币也投不进去了

**关联知识点**：`[[Lecture 6 - 受体与配体结合]]` `[[Lecture 8 - Curare]]` `[[Lecture 8 - TTX]]`

---

### 11. Caffeine / 咖啡因

> 📑 **Slides 27, 29-30**
> ![Slide 27](images/lec08/slide-27.png)
> ![Slide 29](images/lec08/slide-29.png)
> ![Slide 30](images/lec08/slide-30.png)

**中文解释**：
**咖啡因 (Caffeine)** 是全世界**使用最广泛的精神活性药物**——据估计约 50% 的人类每天摄入咖啡因。

**化学性质**：
- 分子不带电荷、没有极性基团 → **可以穿过血脑屏障**
- 因此是一种**精神活性物质 (psychoactive substance)**

**作用机制**：
- 咖啡因作用于**腺苷受体 (adenosine receptor)**
- **腺苷 (Adenosine)**：DNA 中 A 的来源，也是 ATP 中的 A。它同时也是大脑中一种重要的**调节性神经递质 (modulatory neurotransmitter)**
- 腺苷的正常功能：**抑制/减弱神经活动** → 让大脑放松、降低兴奋性
- 咖啡因是腺苷受体的**拮抗剂 (antagonist)** → 阻断腺苷的作用
- 逻辑链：腺苷让大脑安静 → 咖啡因阻断腺苷 → 大脑安静不下来 → **觉醒度提高、注意力增强**

**结构相似性**：
- 咖啡因的化学结构与腺苷分子的一部分非常相似——这是它能"欺骗"受体的原因
- 这是少数可以从结构上直觉理解的药物-受体关系之一

**效果**：
- 提高觉醒度 (arousal)
- 增强注意力和专注力 (focus)
- 改善认知和体能表现

**English**:
**Caffeine** is the **world's most widely consumed psychoactive drug** — approximately 50% of humans ingest it daily.

**Chemical properties**:
- The molecule is uncharged, non-polar → **readily crosses the blood-brain barrier**
- Therefore qualifies as a **psychoactive substance**

**Mechanism of action**:
- Caffeine acts at **adenosine receptors**
- **Adenosine**: the "A" in DNA and ATP. Beyond its roles in genetics and energy metabolism, it also functions as an important **modulatory neurotransmitter** throughout the brain
- Normal function of adenosine: **dampens/reduces neural activity** → promotes relaxation, decreases excitability
- Caffeine is an **antagonist** at adenosine receptors → blocks adenosine's action
- Logic chain: adenosine quiets the brain → caffeine blocks adenosine → the brain cannot quiet down → **increased arousal, focus, and alertness**

**Structural similarity**:
- Caffeine's chemical structure closely resembles a portion of the adenosine molecule — this is why it can "fool" the receptor
- This is one of the rare cases where the drug-receptor relationship can be intuitively understood from the molecular structures

**Effects**:
- Increased arousal
- Enhanced attention and focus
- Improved cognitive and physical performance

**例子 Example**：
想象你的大脑里有一个"安静模式"的开关，腺苷就是不断按下这个开关的手指——随着一天的时间推移，腺苷越积越多，你越来越困。咖啡因就像在开关上贴了一块胶布——腺苷的手指还在那儿，但按不下去了。所以你喝了咖啡后感觉清醒，不是因为咖啡给了你额外的能量，而是因为它**阻止了让你困倦的信号**。这也解释了为什么咖啡因的效果消退后你可能会感觉更困——那些被"堵住"的腺苷一直在积累！

**关联知识点**：`[[Lecture 8 - 拮抗剂]]` `[[Lecture 8 - 血脑屏障]]` `[[Lecture 6 - 调节性神经递质]]`

---

### 12. Nicotine / 尼古丁

> 📑 **Slides 31-32, 34**
> ![Slide 31](images/lec08/slide-31.png)
> ![Slide 32](images/lec08/slide-32.png)
> ![Slide 34](images/lec08/slide-34.png)

**中文解释**：
**尼古丁 (Nicotine)** 是全世界**第三大**精神活性药物（仅次于咖啡因和酒精），存在于烟草 (tobacco) 中，通常通过吸烟摄入。

**化学性质**：
- 分子**亲脂性强**：没有 -OH 基团，没有 -NH₂ 基团
- 因此能非常容易地**穿过血脑屏障**
- 吸入后：烟草燃烧 → 尼古丁雾化 → 通过肺部进入血液 → 几秒钟内到达大脑

**作用机制**：
- 尼古丁是**烟碱型乙酰胆碱受体 (nAChR)** 的**激动剂 (agonist)**
- 特别是作用于**大脑中的 nAChR 亚型**——这些受体对尼古丁非常敏感
- 肌肉上的 nAChR 对尼古丁不太敏感（所以吸烟不会引起肌肉抽搐——好事！）
- 大脑中 ACh 的来源：主要来自**基底前脑核团 (basal forebrain nuclei)** → 向整个大脑皮层投射轴突并释放 ACh
- 尼古丁作为外源性激动剂，"模拟"了 ACh 的作用，激活了这些遍布皮层的受体

**效果**：
- 提高觉醒度 (arousal)
- 增强认知能力
- 兼有轻度兴奋和放松的混合效果——可能因人而异，也可能因剂量而异
- 有部分**拟交感神经效果 (sympathomimetic effects)**

**English**:
**Nicotine** is the **world's third most popular psychoactive drug** (after caffeine and alcohol), found in tobacco plants and typically consumed by smoking.

**Chemical properties**:
- Highly **lipophilic**: no -OH groups, no -NH₂ groups
- Therefore crosses the **blood-brain barrier** with extreme ease
- Upon inhalation: tobacco combustion → nicotine aerosolized → enters blood via lungs → reaches the brain **within seconds**

**Mechanism of action**:
- Nicotine is an **agonist** at **nicotinic acetylcholine receptors (nAChRs)**
- Specifically targets **brain nAChR subtypes**, which are highly sensitive to nicotine
- Muscle nAChRs are much less sensitive to nicotine (so smoking doesn't cause muscle spasms — a good thing!)
- The brain's endogenous ACh source: primarily the **basal forebrain nuclei** → send axons throughout the cerebral cortex to release ACh
- Nicotine, as an exogenous agonist, "mimics" ACh by activating these receptors distributed across the cortex

**Effects**:
- Increased arousal
- Enhanced cognitive performance
- A mixed profile of mild stimulation and relaxation — may vary by individual and dose
- Partial **sympathomimetic effects** (more complex peripheral actions)

**例子 Example**：
想象你的大脑皮层中到处都是"注意力信箱"（nAChR），正常情况下只有邮递员（基底前脑发出的 ACh）才会往里面投信。尼古丁就像一个骗子，伪造了和 ACh 一模一样的信件，大量投进这些信箱——让大脑收到了过多的"请保持警觉！"信号。而且这个骗子穿着隐身衣（亲脂性），轻松通过了所有安检（BBB）。肌肉上的信箱锁芯和大脑的略有不同，所以骗子的假信打不开肌肉的信箱——这就是为什么吸烟影响大脑但不会让肌肉抽搐。

**关联知识点**：`[[Lecture 8 - 激动剂 vs 拮抗剂]]` `[[Lecture 8 - 烟碱型 vs 毒蕈碱型受体]]` `[[Lecture 7 - 胆碱能系统]]` `[[Lecture 8 - 血脑屏障]]`

---

## 重点难点 Key Takeaways

### 重点 Key Points

1. **Pharmacon 的双重性**：每种药物既是药也是毒，关键在于剂量 (Paracelsus 原则)。治疗指数 (TI = LD50/ED50) 越高越安全。

2. **血脑屏障 (BBB) 是核心守门人**：紧密连接阻止大多数分子进入大脑。只有亲脂性/疏水性分子能通过被动扩散进入；必需分子（如葡萄糖）通过主动转运进入。BBB 的存在决定了一种药物是仅有外周作用还是有精神活性。

3. **一个分子性质决定命运**：带不带电荷 / 有没有极性基团，直接决定了药物能否穿过 BBB。最典型的对比：
   - 可卡因 vs 诺佛卡因（同类药物，但可卡因亲脂 → 精神活性）
   - 阿托品 vs 异丙托溴铵（几乎相同，但一个电荷的差别 → 完全不同的临床适用性）

4. **Na⁺ 通道是关键靶点**：TTX、石房蛤毒素、箭毒蛙毒素、可卡因/利多卡因——来自全世界的毒素/药物都瞄准电压门控 Na⁺ 通道。阻断它 = 阻断动作电位 = 神经元失能。

5. **进化抗性的简洁性**：仅一个氨基酸突变就能使动物对致命毒素免疫——进化最简洁的证明。

6. **激动剂 vs 拮抗剂**：药理学的基本二分法。激动剂激活受体，拮抗剂阻止受体被激活（堵孔或竞争结合位点）。

7. **全球最常用精神活性药物排名**：(1) 咖啡因 (2) 酒精 (3) 尼古丁 — 它们都能穿过 BBB。

### 难点 Difficult Concepts

- **为什么不能从化学结构直觉判断药物是否结合某受体**：筒箭毒碱看起来和 ACh 毫无关系，但它确实结合 nAChR。分子的三维构象和电荷分布远比二维结构式复杂。

- **多靶点药物**：可卡因既是 Na⁺ 通道阻断剂（局部麻醉）又影响多巴胺系统（精神活性）——同一分子可以有截然不同的药理学身份。

- **BBB 的进化意义**：大脑的"过度保护"既是优势（保护敏感的受体系统）也是劣势（给药物设计带来巨大挑战）。

---

## 问题与疑惑 Questions

- [ ] 肉毒杆菌毒素是蛋白质而非小分子，它是如何到达神经肌肉接头的？是否也受到某种"屏障"限制？
- [ ] TTX、石房蛤毒素、箭毒蛙毒素虽然都阻断 Na⁺ 通道，它们的具体结合位点是否相同？
- [ ] 咖啡因长期使用后腺苷受体是否会上调 (upregulation)？这是否解释了咖啡因耐受性 (tolerance)？
- [ ] Lecture 中提到的第二大挑战（设计脑部药物的另一个巨大挑战）是什么？教授没有详细说明。
- [ ] 阿托品引起的幻觉为什么与迷幻药的幻觉体验如此不同？（下节课可能会涉及）
- [ ] 如果一种毒素是极性的但分子量很小，有没有可能少量穿过 BBB？BBB 的"截止标准"是否只看极性而不看大小？


---

## Slides 课件

<details>
<summary>点击展开 Lecture slides</summary>

![Slide 01](images/lec08/slide-01.png)

![Slide 02](images/lec08/slide-02.png)

![Slide 03](images/lec08/slide-03.png)

![Slide 04](images/lec08/slide-04.png)

![Slide 05](images/lec08/slide-05.png)

![Slide 06](images/lec08/slide-06.png)

![Slide 07](images/lec08/slide-07.png)

![Slide 08](images/lec08/slide-08.png)

![Slide 09](images/lec08/slide-09.png)

![Slide 10](images/lec08/slide-10.png)

![Slide 11](images/lec08/slide-11.png)

![Slide 12](images/lec08/slide-12.png)

![Slide 13](images/lec08/slide-13.png)

![Slide 14](images/lec08/slide-14.png)

![Slide 15](images/lec08/slide-15.png)

![Slide 16](images/lec08/slide-16.png)

![Slide 17](images/lec08/slide-17.png)

![Slide 18](images/lec08/slide-18.png)

![Slide 19](images/lec08/slide-19.png)

![Slide 20](images/lec08/slide-20.png)

![Slide 21](images/lec08/slide-21.png)

![Slide 22](images/lec08/slide-22.png)

![Slide 23](images/lec08/slide-23.png)

![Slide 24](images/lec08/slide-24.png)

![Slide 25](images/lec08/slide-25.png)

![Slide 26](images/lec08/slide-26.png)

![Slide 27](images/lec08/slide-27.png)

![Slide 28](images/lec08/slide-28.png)

![Slide 29](images/lec08/slide-29.png)

![Slide 30](images/lec08/slide-30.png)

![Slide 31](images/lec08/slide-31.png)

![Slide 32](images/lec08/slide-32.png)

![Slide 33](images/lec08/slide-33.png)

![Slide 34](images/lec08/slide-34.png)

</details>
