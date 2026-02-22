# Quiz: Lecture 5 — Neuronal Biophysics: Membrane & Action Potentials

> 日期: 2026-02-05 | 对应: Lecture 5

---

## 概念题 Concept Questions

### Q1. 神经元静息膜电位（resting membrane potential）大约是多少？
- A) 0 mV
- B) +30 mV
- C) -65 mV
- D) -120 mV

<details>
<summary>答案与解析</summary>

**答案：C**

静息膜电位约为 -60 ~ -70 mV（课上用 -65 mV 举例）。负值是因为细胞内有多余的负电荷。0 mV 表示无电荷分离；+30 mV 是动作电位的峰值；-120 mV 太负了，不是正常静息值。
</details>

---

### Q2. 钠钾泵（Na⁺/K⁺ ATPase）每个循环做什么？
- A) 泵入 3 个 Na⁺，泵出 2 个 K⁺
- B) 泵出 3 个 Na⁺，泵入 2 个 K⁺
- C) 泵出 2 个 Na⁺，泵入 3 个 K⁺
- D) 同时泵出 Na⁺ 和 K⁺

<details>
<summary>答案与解析</summary>

**答案：B**

Na⁺/K⁺ ATPase 每个循环泵出 3 个 Na⁺ 到细胞外，泵入 2 个 K⁺ 到细胞内，消耗 1 个 ATP。这维持了 Na⁺ 外高内低、K⁺ 内高外低的浓度梯度。
</details>

---

### Q3. 神经元静息时，膜主要对哪种离子有通透性？
- A) Na⁺
- B) Ca²⁺
- C) K⁺
- D) Cl⁻

<details>
<summary>答案与解析</summary>

**答案：C**

静息时膜上有 leak K⁺ channels（漏钾通道）始终开放，使膜主要对 K⁺ 通透。K⁺ 顺浓度梯度外流，留下多余负电荷，这就是静息电位为负值的直接原因。
</details>

---

### Q4. Channels 和 pumps 的关键区别是什么？
- A) Channels 是蛋白质，pumps 不是
- B) Channels 需要 ATP，pumps 不需要
- C) Channels 是被动的（不需要能量），pumps 是主动的（需要 ATP）
- D) Channels 只存在于神经元，pumps 存在于所有细胞

<details>
<summary>答案与解析</summary>

**答案：C**

Channels 是被动的：离子顺浓度梯度流动，不需要 ATP，只要通道打开。Pumps 是主动的：消耗 ATP 将离子逆浓度梯度搬运。两者都是膜蛋白。
</details>

---

### Q5. 去极化（depolarization）是指什么？
- A) 膜电位从 -65 mV 变为 -80 mV
- B) 膜电位从 -65 mV 变为 -55 mV
- C) 膜电位保持在 -65 mV 不变
- D) 膜电位从 +30 mV 变为 0 mV

<details>
<summary>答案与解析</summary>

**答案：B**

Depolarization = 膜电位变得更接近零（更不负）。从 -65 → -55 是去极化。A 选项（更负）是 hyperpolarization（超极化）。D 是 repolarization（复极化）的一部分。
</details>

---

## 应用题 Application Questions

### Q6. 如果用 ouabain（乌本苷）阻断神经元的钠钾泵，经过足够长的时间，膜电位会怎样变化？
- A) 变得更负（如 -90 mV）
- B) 保持不变
- C) 趋近 0 mV
- D) 飙升到 +30 mV

<details>
<summary>答案与解析</summary>

**答案：C**

阻断钠钾泵后，离子梯度无法维持。Na⁺ 和 K⁺ 会通过通道缓慢泄漏并最终平衡（equilibrate）。没有浓度梯度 → 没有电化学驱动力 → 电压趋近 0 mV。这就是为什么 ouabain 是致命毒药。
</details>

---

### Q7. 一个突变导致神经元的 voltage-gated K⁺ channels 完全无法工作。动作电位会怎样？
- A) 完全无法产生动作电位
- B) 动作电位正常上升，但无法快速回到静息电位
- C) 动作电位的幅度会更小
- D) 动作电位会变得更快

<details>
<summary>答案与解析</summary>

**答案：B**

Voltage-gated Na⁺ channels 仍然正常工作，所以动作电位的上升（depolarization）阶段不受影响。但没有 voltage-gated K⁺ channels → K⁺ 无法快速外流 → repolarization 变得非常缓慢 → 动作电位会停在去极化状态很久才慢慢恢复。这会导致癫痫样活动，因为神经元无法快速再次发射。
</details>

---

### Q8. 为什么动作电位沿轴突只能单向传播，不会往回走？
- A) 轴突的物理结构只允许单向传导
- B) 刚发射过的区域处于 refractory period，Na⁺ 通道失活无法再次打开
- C) K⁺ 通道阻挡了逆向传播
- D) 髓鞘只允许单向通过

<details>
<summary>答案与解析</summary>

**答案：B**

动作电位在某点发射后，该点的 Na⁺ 通道进入 inactivated 状态（不应期），短时间内无法再次被激活。所以当下一段轴突被激活时，电流虽然也会向后扩散，但后方已经处于 refractory period 的区域无法响应。信号只能向前方尚处于静息状态的区域传播。
</details>

---

### Q9. 有髓鞘的轴突比无髓鞘的快 10 倍以上，主要原因是什么？
- A) 髓鞘给离子提供额外的推力
- B) 髓鞘增加了 Na⁺ 通道的数量
- C) 髓鞘作为绝缘体防止电流泄漏，动作电位在 nodes of Ranvier 之间跳跃式传导
- D) 髓鞘降低了 action potential threshold

<details>
<summary>答案与解析</summary>

**答案：C**

髓鞘（myelin）是绝缘体，防止离子泄漏。动作电位不需要逐点传播，而是在暴露的 Nodes of Ranvier 处重新生成，在髓鞘段快速「滑行」。这种跳跃式传导叫做 saltatory conduction（拉丁语 saltare = 跳舞），速度可达 100 m/s（>200 mph）。
</details>

---

## 思考题 Thinking Question

### Q10. 教授提到，神经元本质上就是一块「电池」。请用你自己的话解释：

1. 是什么给这块「电池」充电的？
2. 这块电池储存的能量是用来做什么的？
3. 如果电池「没电了」（电压变为 0），神经元会怎样？

<details>
<summary>参考答案</summary>

1. **Na⁺/K⁺ ATPase（钠钾泵）** 给电池充电——它消耗 ATP，持续将 Na⁺ 泵出、K⁺ 泵入，建立并维持离子浓度梯度。这个浓度梯度通过半透膜（leak K⁺ channels）转化为电压差（约 -65 mV）。

2. 储存的电能用于 **信号传递**——当条件满足（达到 threshold），这个储存的能量以 **action potential** 的形式释放，产生快速的电信号沿轴突传播，最终在突触处将信息传递给下一个神经元。

3. 如果电压变为 0（如被 ouabain 毒素阻断钠钾泵），神经元 **无法产生动作电位**，无法发出信号，相当于「死了」。这就是为什么 ouabain 是致命毒药，也是为什么钠钾泵消耗你每天约 10% 的总能量——维持这块电池的充电状态是生存的基本需求。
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
