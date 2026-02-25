# Lecture 5: Neuronal Biophysics — Membrane Potential & Action Potential

> 日期: 2026-02-05 | 难度: ⭐⭐⭐ | 状态: 已完成

## 概要 Summary
本节课讲解神经元如何利用电信号进行通讯：从离子梯度和静息膜电位的产生原理，到动作电位的爆发机制，再到髓鞘如何加速信号传导。

## 核心知识点 Key Concepts

### 1. Neurons as Signaling Devices / 神经元是信号装置

> 📑 **Slides 2, 4, 6**
> ![Slide 2](images/lec05/slide-02.png)
> ![Slide 4](images/lec05/slide-04.png)
> ![Slide 6](images/lec05/slide-06.png)

**中文解释**：
神经元不是简单的"电线"——它们不仅仅是中继（relay）信号，而是**转换（transform）**信息。不同类型的神经元接收完全不同形式的输入，但最终都将其转化为电信号输出。视网膜神经元把光转化为电信号；皮肤感觉神经元把机械力转化为电信号；大脑中的神经元则把其他神经元的输入转化为新的神经输出。这种"转换"本质上就是**计算（computation）**。神经元的主要输出信号是**动作电位（action potential）**，它是全或无（all-or-none）的——要么完整发射，要么不发射，没有"半个"动作电位。

**English**：
Neurons are NOT simple wires that passively relay signals. They **transform** information from one form to another. Retinal neurons convert light into electrical signals; skin mechanoreceptors convert physical force into electrical signals; brain neurons convert neural input into neural output. This transformation IS computation. The primary output signal of a neuron is the **action potential**, which follows an all-or-none principle — it either fires fully or not at all, with no partial responses.

**例子 Example**：
想象一个翻译官（translator）：他听到中文（输入），不是原样重复，而是翻译成英文（输出）。神经元也是如此——视网膜细胞"听到"光子，"翻译"成电脉冲。这就是为什么说神经元是计算设备，而不是电话线。

**关联知识点**：`[[动作电位机制]]` `[[膜电位]]`

---

### 2. Membrane Potential / 膜电位

> 📑 **Slides 5, 7-8**
> ![Slide 5](images/lec05/slide-05.png)
> ![Slide 7](images/lec05/slide-07.png)
> ![Slide 8](images/lec05/slide-08.png)

**中文解释**：
膜电位（Vm）是细胞膜内外的**电压差**，定义为 Vm = Vout - Vin。测量时需要两个电极：一个插入细胞内，一个放在细胞外（作为参考电极）。在电极刺入细胞之前，两个电极都在细胞外液中，电压差为 0 mV。一旦电极刺入细胞，电压计立刻跳到大约 **-60 到 -80 mV**。负值说明细胞内部相对于外部带有多余的负电荷。注意：电压**永远是相对值**，不是绝对值——我们把细胞外定义为 0，所有电压都是相对于这个参考点。

**English**：
Membrane potential (Vm) is the voltage difference across the cell membrane, defined as Vm = Vout - Vin. Measurement requires two electrodes: one inserted inside the cell (intracellular) and one outside (extracellular reference). Before impaling the cell, both electrodes read 0 mV because they're both in the same solution. Upon impaling, the voltage jumps to approximately **-60 to -80 mV**. The negative sign indicates an excess of negative charges inside relative to outside. Voltage is ALWAYS relative, never absolute — the outside is defined as 0 by convention.

**例子 Example**：
就像海拔高度——我们说珠穆朗玛峰海拔 8848 米，是相对于"海平面 = 0"的定义。同理，说膜电位是 -65 mV，是因为我们定义"细胞外 = 0 mV"。如果换一个参考点，数字就会不同，但物理现实不变。

**关联知识点**：`[[离子浓度梯度]]` `[[去极化与超极化]]`

---

### 3. Ionic Concentration Gradients / 离子浓度梯度

> 📑 **Slides 9, 24-25**
> ![Slide 9](images/lec05/slide-09.png)
> ![Slide 24](images/lec05/slide-24.png)
> ![Slide 25](images/lec05/slide-25.png)

**中文解释**：
神经元内外的离子分布极不均匀，这种不均匀是一切电信号的基础。细胞**外**液高浓度的离子有三种：Na+（钠，~140 mM）、Cl-（氯）、Ca2+（钙）。这三种在外面浓度高，成分类似海水（食盐水）。细胞**内**液只有一种离子浓度高——**K+（钾）**，它是唯一一个内高外低的离子。

**English**：
There is a highly asymmetric distribution of ions across the neuronal membrane, and this asymmetry is the foundation of all electrical signaling. Three ions are concentrated **outside** the cell: Na+ (~140 mM), Cl-, and Ca2+. Their composition resembles seawater. Only one major ion is concentrated **inside** the cell: **K+ (potassium)** — the only ion with higher intracellular than extracellular concentration.

**例子 Example**：
记忆口诀：**外面三兄弟像海水（Na+、Cl-、Ca2+），K+ 宅在家里不出门**。想象一栋房子（细胞），门外是咸咸的海水（Na+、Cl-、Ca2+ 多），屋里的 K+ 是个宅男，喜欢待在家里。

**关联知识点**：`[[钠钾泵]]` `[[化学梯度→静息电位]]`

---

### 4. Na+/K+ ATPase Pump / 钠钾泵

> 📑 **Slide 11**
> ![Slide 11](images/lec05/slide-11.png)

**中文解释**：
钠钾泵是一种嵌在细胞膜上的**蛋白质机器**，它利用 ATP 的能量**逆浓度梯度**运输离子：每消耗 1 个 ATP，将 **3 个 Na+ 泵出**细胞、**2 个 K+ 泵入**细胞。它就是维持离子浓度梯度的"发电机"。没有它，扩散作用（diffusion）会让内外离子浓度趋于平衡，电信号就无法产生。这个泵消耗你每日总能量的约 **10%**！药物**乌本苷（ouabain）**可以阻断钠钾泵——一旦被阻断，离子梯度崩溃，膜电位归零，细胞死亡。

**English**：
The Na+/K+ ATPase is a membrane-spanning protein machine that uses ATP energy to transport ions **against** their concentration gradients: per cycle, it pumps **3 Na+ OUT** and **2 K+ IN**, consuming **1 ATP**. It is the engine that creates and maintains the ionic concentration gradients. Without it, diffusion would equilibrate all gradients and electrical signaling would cease. This pump consumes roughly **10% of your total daily energy**! The drug **ouabain** blocks the pump — when blocked, gradients collapse, voltage drops to 0, and the cell dies.

**例子 Example**：
把钠钾泵想象成一个水坝上的抽水机：自然状态下，水会从高处流向低处（扩散）。抽水机不断把水从低处抽到高处（逆浓度梯度），维持水位差（电压差）。一旦抽水机坏了（被 ouabain 毒药阻断），水位很快平衡，大坝就发不了电了。

**代码示例 Code**：
```python
# 模拟钠钾泵的工作原理
class NaKPump:
    def __init__(self):
        self.na_inside = 15    # mM (低)
        self.na_outside = 140  # mM (高)
        self.k_inside = 140    # mM (高)
        self.k_outside = 5     # mM (低)
        self.atp_used = 0

    def pump_cycle(self):
        """每个循环: 3 Na+ 出, 2 K+ 进, 消耗 1 ATP"""
        self.na_inside -= 3
        self.na_outside += 3
        self.k_inside += 2
        self.k_outside -= 2
        self.atp_used += 1
        return f"Pumped 3 Na+ OUT, 2 K+ IN | ATP used: {self.atp_used}"

pump = NaKPump()
print(pump.pump_cycle())
# Output: Pumped 3 Na+ OUT, 2 K+ IN | ATP used: 1
```

**关联知识点**：`[[离子浓度梯度]]` `[[离子通道 vs 泵]]`

---

### 5. How Chemical Gradients Create Resting Potential / 化学梯度如何产生静息电位

> 📑 **Slides 15-18**
> ![Slide 15](images/lec05/slide-15.png)
> ![Slide 16](images/lec05/slide-16.png)
> ![Slide 17](images/lec05/slide-17.png)
> ![Slide 18](images/lec05/slide-18.png)

**中文解释**：
这是本节课**最难理解**的概念。关键在于理解三个要素的配合：(1) 浓度梯度，(2) 半透膜（semipermeable membrane），(3) 两种力的平衡。

神经元膜上有**漏钾通道（leak K+ channels）**——它们始终开放，只允许 K+ 通过。因为 K+ 在细胞内浓度高（~140 mM），在外面浓度低（~5 mM），所以 K+ 会沿着浓度梯度**向外扩散**（化学驱动力 / chemical driving force）。但问题来了：K+ 是正电荷，当它外流时，细胞内留下了大量不能通过膜的负离子（如蛋白质负离子），导致细胞内变得越来越负。这个**电场**会吸引 K+，阻止它继续外流（电驱动力 / electrical driving force）。

当化学驱动力（推 K+ 出去）和电驱动力（拉 K+ 回来）**恰好相等**时，K+ 的净流动为零，系统达到**电化学平衡（electrochemical equilibrium）**。此时的电压就是静息膜电位，约 **-60 到 -70 mV**。这个原理由 **Julius Bernstein（1839-1917）** 首先发现。

**English**：
This is the **hardest concept** in the lecture. Three ingredients are needed: (1) a concentration gradient, (2) a semipermeable membrane (only lets specific ions through), and (3) a balance between two opposing forces.

The neuronal membrane has **leak K+ channels** that are always open and selective for K+. Since K+ concentration is high inside (~140 mM) and low outside (~5 mM), K+ diffuses outward driven by the **chemical driving force**. However, K+ carries positive charge — as it exits, it leaves behind impermeant negative ions (large protein anions), making the inside progressively more negative. This growing **electrical field** opposes further K+ efflux (the **electrical driving force**).

When the outward chemical force exactly equals the inward electrical force, there is zero net K+ flux — **electrochemical equilibrium** is reached. The voltage at this point is the resting membrane potential, approximately **-60 to -70 mV**. This principle was first described by **Julius Bernstein (1839-1917)**.

**例子 Example**：
经典的烧杯实验：想象一个烧杯被半透膜隔成两半。左边放高浓度 KCl 溶液，右边放低浓度 KCl 溶液。膜只允许 K+ 通过，Cl- 不能通过。K+ 会从左（高浓度）扩散到右（低浓度），但 Cl- 被挡住了。结果左边变负（失去正电荷），右边变正（获得正电荷）。电压差越来越大，直到电力阻止了更多 K+ 扩散——达到平衡。

这就是为什么你的神经元内部是 -65 mV：K+ 要往外跑（化学力），但电力说"够了，回来"。两力平衡 = 静息电位。

**关联知识点**：`[[膜电位]]` `[[离子通道 vs 泵]]` `[[Nernst 方程]]`

---

### 6. Ion Channels vs Pumps / 离子通道 vs 泵

> 📑 **Slides 21-23**
> ![Slide 21](images/lec05/slide-21.png)
> ![Slide 22](images/lec05/slide-22.png)
> ![Slide 23](images/lec05/slide-23.png)

**中文解释**：
离子通道和离子泵都是嵌在细胞膜上的蛋白质，但工作方式截然不同：

- **离子通道（Ion Channels）**：被动运输。不需要 ATP。离子沿着浓度梯度**顺流而下**。就像水从高处流向低处——不需要消耗能量。通道是选择性的（Na+ 通道只让 Na+ 通过，K+ 通道只让 K+ 通过）。

- **离子泵（Ion Pumps）**：主动运输。需要 ATP。离子被强行**逆浓度梯度**运输。就像把水从低处抽到高处——必须消耗能量。

核心比喻：**泵给电池充电，通道让电池放电用于信号传递。**

离子通道还有一个重要特征：**门控（gating）**。不同类型的通道有不同的开关机制：
- **漏通道（Leak channels）**：始终开放（如 leak K+ channels）
- **电压门控通道（Voltage-gated）**：在特定电压下才打开
- **神经递质门控通道（Neurotransmitter-gated）**：只有神经递质结合时才打开

**English**：
Ion channels and ion pumps are both membrane-spanning proteins, but they operate on fundamentally different principles:

- **Ion Channels**: Passive transport. No ATP required. Ions flow **DOWN** their concentration gradient — like water flowing downhill, requiring no energy input. Channels are selective: Na+ channels pass only Na+, K+ channels pass only K+.

- **Ion Pumps**: Active transport. ATP required. Ions are forced **AGAINST** their concentration gradient — like pumping water uphill, requiring energy.

The core metaphor: **Pumps charge the battery; channels discharge it for signaling.**

Ion channels also have a critical property: **gating**. Different channel types have different gating mechanisms:
- **Leak channels**: Always open (e.g., leak K+ channels that set resting potential)
- **Voltage-gated**: Open at specific membrane voltages
- **Neurotransmitter-gated (ligand-gated)**: Open when a specific neurotransmitter binds

**例子 Example**：
想象一座水坝：
- **泵** = 抽水机，不停地把下游的水抽到上游（消耗电力/ATP），维持水位差
- **通道** = 水坝的闸门，打开后水自然从高处冲向低处（不消耗能量），这股水流可以发电（= 产生电信号）
- 如果只有闸门没有抽水机，水位差很快消失；如果只有抽水机没有闸门，能量被储存但无法利用

**关联知识点**：`[[钠钾泵]]` `[[化学梯度→静息电位]]` `[[动作电位机制]]`

---

### 7. Depolarization & Hyperpolarization / 去极化与超极化

> 📑 **Slides 26, 44**
> ![Slide 26](images/lec05/slide-26.png)
> ![Slide 44](images/lec05/slide-44.png)

**中文解释**：
膜电位的变化方向有两种名称：

- **去极化（Depolarization）**：膜电位**变得不那么负**，向 0 靠近。例如从 -65 mV 变到 -55 mV。这通常由 **Na+ 或 Ca2+ 内流**引起（正电荷进入细胞）。去极化 = **兴奋（excitation）**，让神经元更接近发射动作电位的阈值。

- **超极化（Hyperpolarization）**：膜电位**变得更负**，远离 0。例如从 -65 mV 变到 -75 mV。这通常由 **K+ 外流或 Cl- 内流**引起。超极化 = **抑制（inhibition）**，让神经元远离阈值，更难发射。

**English**：
Changes in membrane potential have two named directions:

- **Depolarization**: Voltage becomes **less negative** (moves toward 0). Example: -65 mV to -55 mV. Caused by **Na+ or Ca2+ flowing IN** (positive charges entering the cell). Depolarization = **excitation**, bringing the neuron closer to the threshold for firing an action potential.

- **Hyperpolarization**: Voltage becomes **more negative** (moves away from 0). Example: -65 mV to -75 mV. Caused by **K+ flowing OUT or Cl- flowing IN**. Hyperpolarization = **inhibition**, moving the neuron farther from threshold and making it harder to fire.

**例子 Example**：
临床应用：**酒精和苯二氮卓类药物（benzodiazepines，如安定）** 能增强 Cl- 通道的活性。Cl- 是负离子，流入细胞使膜电位更负（超极化）→ 更强的抑制 → 这就是为什么喝酒后反应变慢、安定能镇静安眠。过量则可能过度抑制呼吸中枢 → 危险！

记忆技巧："De-polarization"中的"de-"表示"去掉"极化（负电位），就像"defrost"是"去霜"。

**关联知识点**：`[[膜电位]]` `[[动作电位机制]]`

---

### 8. Action Potential Mechanism / 动作电位机制

> 📑 **Slides 29-30, 35, 39**
> ![Slide 29](images/lec05/slide-29.png)
> ![Slide 30](images/lec05/slide-30.png)
> ![Slide 35](images/lec05/slide-35.png)
> ![Slide 39](images/lec05/slide-39.png)

**中文解释**：
动作电位是神经元最重要的输出信号，由 **Hodgkin & Huxley** 在 1939 年利用**枪乌贼巨轴突（squid giant axon）** 首次记录到。他们选择枪乌贼是因为它的逃跑反射轴突直径达 **0.5-1 mm**，足够大到可以插入电极进行细胞内记录。

动作电位的完整过程：

**触发**：当膜电位被去极化到**阈值（threshold）**约 -50 到 -45 mV 时，一个**正反馈环路（positive feedback loop）** 被激活：
- 去极化 → 电压门控 Na+ 通道打开 → Na+ 涌入 → 更多去极化 → 更多 Na+ 通道打开 → **爆发式 spike**

**上升相**：膜电位从 -70 mV 飙升到 +30 mV，变化幅度约 100 mV，耗时不到 **1 毫秒**！

**终止（两个机制同时起作用）**：
1. **Na+ 通道失活（inactivation）**：Na+ 通道有一个内置计时器——"球链模型（ball-and-chain）"。通道打开后约 1 ms，一个球状结构会堵住通道内口，强制关闭。这不是通道关闭（closing），而是失活——和关闭是两种不同的状态。
2. **电压门控 K+ 通道延迟打开**：K+ 通道打开速度**故意比 Na+ 通道慢**（进化的精妙设计）。当 K+ 通道打开时，K+ 大量外流，带走正电荷，膜电位迅速恢复（repolarization）。

**下冲**：K+ 通道关闭有延迟，导致膜电位短暂低于静息电位（undershoot / afterhyperpolarization），然后才回到 -70 mV。

**English**：
The action potential is the neuron's primary output signal, first recorded intracellularly by **Hodgkin & Huxley** in 1939 using the **squid giant axon**. They chose the squid because its escape reflex axon is **0.5-1 mm in diameter** — large enough to insert electrodes for intracellular recording.

The complete action potential process:

**Trigger**: When the membrane is depolarized to **threshold** (~-50 to -45 mV), a **positive feedback loop** is activated:
- Depolarization → voltage-gated Na+ channels open → Na+ rushes in → more depolarization → more channels open → **EXPLOSIVE spike**

**Rising phase**: Voltage shoots from -70 mV to +30 mV (~100 mV change) in **< 1 millisecond**!

**Termination (two simultaneous mechanisms)**:
1. **Na+ channel inactivation**: Na+ channels have a built-in timer — the "ball-and-chain" model. ~1 ms after opening, a ball-shaped structure swings into and blocks the channel pore. This is inactivation, NOT closure — they are two distinct conformational states.
2. **Delayed voltage-gated K+ channel opening**: K+ channels are **deliberately slower** than Na+ channels (an elegant evolutionary design). When they open, K+ rushes OUT, carrying positive charges away, causing **repolarization**.

**Undershoot**: K+ channels close with a delay, causing the voltage to briefly dip below resting potential (afterhyperpolarization) before returning to -70 mV.

**例子 Example**：
正反馈就像推特/微博上的病毒式传播：一条帖子被几个人转发（少量 Na+ 通道打开），更多人看到就会更多转发（更多去极化打开更多通道），很快就爆发式传播（spike！）。但有两个"刹车"机制：(1) 帖子自动被屏蔽/限流（Na+ 通道失活），(2) 大量人开始发负面评论（K+ 外流把电位拉回来）。

**代码示例 Code**：
```python
# 动作电位的简化模拟（概念性，非精确 Hodgkin-Huxley 模型）
import numpy as np

def action_potential_phases():
    """展示动作电位各阶段的膜电位变化"""
    phases = {
        "静息 Resting":          -70,   # mV
        "阈下去极化 Subthreshold": -55,  # mV, 还没到阈值
        "阈值 Threshold":         -50,   # mV, 正反馈开始！
        "上升相 Rising (Na+ in)":  +30,  # mV, Na+ 涌入
        "Na+ 失活 Inactivation":   +30,  # mV, Na+ 通道关闭
        "下降相 Falling (K+ out)": -70,  # mV, K+ 外流
        "下冲 Undershoot":        -80,   # mV, K+ 通道延迟关闭
        "恢复 Recovery":          -70,   # mV, 回到静息
    }
    for phase, voltage in phases.items():
        bar = "+" * max(0, voltage + 80) + "-" * max(0, -(voltage + 80))
        print(f"{phase:40s} | {voltage:+4d} mV | {'|' + '=' * (voltage + 80)}")

action_potential_phases()
```

**关联知识点**：`[[去极化与超极化]]` `[[离子通道 vs 泵]]` `[[不应期]]`

---

### 9. Refractory Period / 不应期

> 📑 **Slides 41, 43**
> ![Slide 41](images/lec05/slide-41.png)
> ![Slide 43](images/lec05/slide-43.png)

**中文解释**：
动作电位发射后的约 **1-2 毫秒** 内，神经元**绝对无法再次发射**——这就是**不应期（refractory period）**。原因是 Na+ 通道处于**失活状态（inactivated state）**——球链堵住了通道口，即使膜电位再次达到阈值，通道也打不开。Na+ 通道必须先回到关闭状态（closed state），然后才能被重新激活。

不应期有两个关键功能：

1. **确保单向传导（unidirectional propagation）**：动作电位只能向前传播，不会回头。已经发射过的膜段处于不应期，无法被重新激活。就像点燃的导火索——燃烧过的部分不会再次燃烧。

2. **限制最大发放频率**：不应期设定了神经元能发射的最快速度。不过，某些特化的神经元，如听觉系统的神经元，可以达到高达 **500 次/秒** 的发放频率！

动作电位沿轴突传播的方式类似**多米诺骨牌**：一个倒下（一段膜发射 AP），引起下一个倒下，依次传播。而不应期确保骨牌只能朝一个方向倒。

**English**：
For approximately **1-2 milliseconds** after firing, a neuron **absolutely cannot fire again** — this is the **refractory period**. The reason is that Na+ channels are stuck in the **inactivated state** — the ball-and-chain blocks the pore, and even if the membrane reaches threshold again, the channels cannot reopen. Na+ channels must first return to the closed state before they can be reactivated.

The refractory period serves two critical functions:

1. **Ensures unidirectional propagation**: The action potential can only travel forward, never backward. The membrane segment that just fired is refractory and cannot be re-excited. Like a burned fuse — the burned portion cannot reignite.

2. **Limits maximum firing rate**: The refractory period sets an upper bound on firing frequency. However, some specialized neurons, such as those in the auditory system, can fire at rates up to **500 Hz (500 times per second)**!

Action potential propagation along the axon resembles **falling dominoes**: one section fires, triggering the next section, which triggers the next. The refractory period ensures the dominoes can only fall in one direction.

**例子 Example**：
想象一排站立的多米诺骨牌。你推倒第一个，它依次推倒后面的。关键是：已经倒下的骨牌不会自己站起来再被推倒一次（= 不应期）。所以"波浪"只能朝一个方向传播。如果你想让它们再倒一次，必须等人把它们重新竖起来（= Na+ 通道从 inactivated 恢复到 closed 状态）。

**关联知识点**：`[[动作电位机制]]` `[[髓鞘与跳跃式传导]]`

---

### 10. Myelin & Saltatory Conduction / 髓鞘与跳跃式传导

> 📑 **Slides 46, 48, 50-52**
> ![Slide 46](images/lec05/slide-46.png)
> ![Slide 48](images/lec05/slide-48.png)
> ![Slide 50](images/lec05/slide-50.png)
> ![Slide 52](images/lec05/slide-52.png)

**中文解释**：
髓鞘（myelin）是包裹在轴突外面的**绝缘层**，由特殊的胶质细胞产生：
- **中枢神经系统（CNS）**：少突胶质细胞（oligodendrocytes）
- **外周神经系统（PNS）**：施万细胞（Schwann cells）

髓鞘不是连续包裹的——每隔一段会有一个裸露的间隙，叫做**朗飞结（Nodes of Ranvier）**。这些节点处的 Na+ 通道密度极高，超过 **10,000 个/微米²**。

有了髓鞘，动作电位不需要沿轴突逐点传播（像多米诺骨牌一个接一个倒），而是可以从一个朗飞结"跳"到下一个——这就是**跳跃式传导（saltatory conduction）**（saltatory 来自拉丁语 saltare，意为"跳跃"）。

速度对比极为惊人：
- **无髓鞘轴突**：< 10 m/s（< 20 mph）
- **有髓鞘轴突**：约 100 m/s（> 200 mph）
- 速度提升 **10 倍以上**！

**临床意义**：**多发性硬化症（Multiple Sclerosis, MS）** 是一种自身免疫疾病，免疫系统错误地攻击和破坏髓鞘。髓鞘被破坏后，动作电位传导变慢甚至中断，导致肌肉无力、感觉异常、最终可能瘫痪。

**English**：
Myelin is an **insulating sheath** wrapped around axons, produced by specialized glial cells:
- **CNS**: Oligodendrocytes
- **PNS**: Schwann cells

Myelin is NOT continuous — it has regularly spaced gaps called **Nodes of Ranvier**. These nodes have extremely high Na+ channel density, exceeding **10,000 channels per square micrometer**.

With myelin, the action potential does not propagate point-by-point along the axon (like dominoes falling one by one). Instead, it "jumps" from one Node of Ranvier to the next — this is **saltatory conduction** (from Latin *saltare*, meaning "to jump").

The speed comparison is dramatic:
- **Unmyelinated axons**: < 10 m/s (< 20 mph)
- **Myelinated axons**: ~100 m/s (> 200 mph)
- A **10x+ speed increase**!

**Clinical significance**: **Multiple Sclerosis (MS)** is an autoimmune disease where the immune system mistakenly attacks and destroys myelin. When myelin is damaged, action potential conduction slows or fails entirely, leading to muscle weakness, sensory disturbances, and potentially paralysis.

**例子 Example**：
想象从北京到上海的旅行：
- **无髓鞘** = 坐绿皮火车，每站必停（动作电位逐段传播），慢得要命
- **有髓鞘** = 坐高铁，只停几个大站（朗飞结），中间全程高速飞过（绝缘段跳过）
- **多发性硬化** = 高铁铁轨被破坏了一段，列车无法正常通过 → 信号中断

**关联知识点**：`[[不应期]]` `[[动作电位机制]]` `[[Lecture 3 磷脂双分子层]]`

---

## 重点难点 Key Takeaways
- 神经元 = 电池（钠钾泵充电，离子通道放电）
- 静息电位来自 K+ 通过半透膜外流（化学力 vs 电力的平衡）— 最难理解的概念
- 动作电位 = Na+ 正反馈爆发 + Na+ 失活/K+ 外流终止
- 髓鞘 + Nodes of Ranvier = 跳跃式传导，速度提升 10 倍+
- Channels（被动）vs Pumps（主动）的区别是核心概念
- Hodgkin & Huxley 用枪乌贼巨轴突做出了划时代的发现
- 不应期确保信号单向传播并限制最大发射频率
- 去极化（兴奋）vs 超极化（抑制）是理解一切神经药理学的基础

## 关键术语表 Key Terms

| English | 中文 | 定义 |
|---------|------|------|
| Membrane potential | 膜电位 | 细胞内外的电压差 |
| Resting potential | 静息电位 | 神经元不活动时的膜电位 (~-65 mV) |
| Depolarization | 去极化 | 膜电位向零靠近 |
| Hyperpolarization | 超极化 | 膜电位变得更负 |
| Action potential | 动作电位 | 全或无的爆发式电信号 |
| Threshold | 阈值 | 触发动作电位的临界电压 (~-50 mV) |
| Na+/K+ ATPase | 钠钾泵 | 主动运输泵，维持离子梯度 |
| Ion channel | 离子通道 | 被动允许离子通过的膜蛋白 |
| Voltage-gated | 电压门控 | 由电压变化控制开关的通道 |
| Leak channel | 漏通道 | 始终开放的通道 |
| Refractory period | 不应期 | 动作电位后短暂不能再次发射的时期 |
| Myelin | 髓鞘 | 包裹轴突的绝缘物质 |
| Nodes of Ranvier | 朗飞结 | 髓鞘间的裸露间隙 |
| Saltatory conduction | 跳跃式传导 | 动作电位在朗飞结间跳跃传播 |
| Oligodendrocyte | 少突胶质细胞 | CNS 中产生髓鞘的细胞 |
| Schwann cell | 施万细胞 | PNS 中产生髓鞘的细胞 |
| Inactivation | 失活 | Na+ 通道自动关闭的机制 |
| Ouabain | 乌本苷 | 阻断钠钾泵的毒药 |
| Squid giant axon | 枪乌贼巨轴突 | Hodgkin & Huxley 的经典实验材料 |
| Electrochemical driving force | 电化学驱动力 | 化学力和电力的合力 |

## 问题与疑惑 Questions
- [ ] Nernst 方程如何精确计算平衡电位？（课上提到但没深入）
- [ ] Na+ 通道 inactivation 的 ball-and-chain 模型的分子细节？
- [ ] 不同类型神经元的发放频率差异（如听觉系统 500 Hz）是如何实现的？
- [ ] Goldman 方程与 Nernst 方程的区别？（多种离子同时通透时如何计算？）
- [ ] 髓鞘形成的发育时间线是怎样的？（与婴儿运动发育的关系？）

## 关联知识点 Connections
- `[[Lecture 3]]` 磷脂双分子层 → 膜的不透性基础
- `[[Lecture 4]]` DNA → 蛋白质 → 离子通道的基因编码
- `[[Lecture 6]]` 突触传递 → 动作电位到达轴突末梢后发生什么
- `[[AI/深度学习]]` 生物神经元的 threshold → 人工神经网络的 activation function
- `[[AI/深度学习]]` 全或无的动作电位 → 二值激活函数（step function）
- `[[神经科学 × AI]]` 离子通道的选择性 → 注意力机制中的门控（gating in attention mechanisms）


---

## Slides 课件

<details>
<summary>点击展开 Lecture slides</summary>

![Slide 01](images/lec05/slide-01.png)

![Slide 02](images/lec05/slide-02.png)

![Slide 03](images/lec05/slide-03.png)

![Slide 04](images/lec05/slide-04.png)

![Slide 05](images/lec05/slide-05.png)

![Slide 06](images/lec05/slide-06.png)

![Slide 07](images/lec05/slide-07.png)

![Slide 08](images/lec05/slide-08.png)

![Slide 09](images/lec05/slide-09.png)

![Slide 10](images/lec05/slide-10.png)

![Slide 11](images/lec05/slide-11.png)

![Slide 12](images/lec05/slide-12.png)

![Slide 13](images/lec05/slide-13.png)

![Slide 14](images/lec05/slide-14.png)

![Slide 15](images/lec05/slide-15.png)

![Slide 16](images/lec05/slide-16.png)

![Slide 17](images/lec05/slide-17.png)

![Slide 18](images/lec05/slide-18.png)

![Slide 19](images/lec05/slide-19.png)

![Slide 20](images/lec05/slide-20.png)

![Slide 21](images/lec05/slide-21.png)

![Slide 22](images/lec05/slide-22.png)

![Slide 23](images/lec05/slide-23.png)

![Slide 24](images/lec05/slide-24.png)

![Slide 25](images/lec05/slide-25.png)

![Slide 26](images/lec05/slide-26.png)

![Slide 27](images/lec05/slide-27.png)

![Slide 28](images/lec05/slide-28.png)

![Slide 29](images/lec05/slide-29.png)

![Slide 30](images/lec05/slide-30.png)

![Slide 31](images/lec05/slide-31.png)

![Slide 32](images/lec05/slide-32.png)

![Slide 33](images/lec05/slide-33.png)

![Slide 34](images/lec05/slide-34.png)

![Slide 35](images/lec05/slide-35.png)

![Slide 36](images/lec05/slide-36.png)

![Slide 37](images/lec05/slide-37.png)

![Slide 38](images/lec05/slide-38.png)

![Slide 39](images/lec05/slide-39.png)

![Slide 40](images/lec05/slide-40.png)

![Slide 41](images/lec05/slide-41.png)

![Slide 42](images/lec05/slide-42.png)

![Slide 43](images/lec05/slide-43.png)

![Slide 44](images/lec05/slide-44.png)

![Slide 45](images/lec05/slide-45.png)

![Slide 46](images/lec05/slide-46.png)

![Slide 47](images/lec05/slide-47.png)

![Slide 48](images/lec05/slide-48.png)

![Slide 49](images/lec05/slide-49.png)

![Slide 50](images/lec05/slide-50.png)

![Slide 51](images/lec05/slide-51.png)

![Slide 52](images/lec05/slide-52.png)

![Slide 53](images/lec05/slide-53.png)

</details>
