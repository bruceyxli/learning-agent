# 错题本 Error Book

> Neuroscience 61 | 持续更新

---

## 2025 Midterm 1 Practice Exam

### Q3. C. elegans as a model organism

> **题目**: *C. elegans* is widely used as a model organism in neuroscience research. Which of the following statements, if true, would **most challenge** its usefulness for understanding complex brain function?

- A) The neural wiring of *C. elegans* can be mapped, but this does not directly reveal how neurons fire in real time. ✅
- B) *C. elegans* demonstrates basic decision-making abilities despite having a small nervous system.
- C) The total number of neurons in *C. elegans* is fixed at 302.
- D) The *C. elegans* nervous system exhibits bilateral symmetry, similar to more complex organisms.
- E) *C. elegans* is easy to grow and manipulate in laboratory settings.

**我的错误答案**: C

**正确答案**: A

**解析**:

The key distinction is between **structural mapping**（结构映射）and **functional dynamics**（功能动态）:

- **Option A** challenges usefulness because: having a complete connectome（连接组）— knowing every wiring connection — does **not** tell you how neurons actually fire in real time. Structure ≠ function. This is a genuine limitation for understanding complex brain function.
- **Option C** (302 neurons is fixed) is actually a **strength**, not a weakness. A fixed, small number makes the nervous system fully mappable and reproducible across individuals — ideal for research.

**记忆要点**: "Map ≠ Function" — 知道线路图不等于理解实时运算。Connectome tells you the hardware, not the software.

---

### Q6. Cell membrane structure

> **题目**: Which of the following is TRUE about the cell membrane?

- A) The nonpolar tails aggregate with the polar heads to form the two layers of the membrane
- B) The polar tails aggregate with other polar tails to form the lipid bilayer
- C) The cell membrane is only composed of phospholipids which aggregate to form a lipid bilayer
- D) The nonpolar tails of phospholipids aggregate in the center of the lipid bilayer with the polar heads facing the outside and interacting with the solution outside ✅
- E) All of the above are NOT true

**正确答案**: D

**解析**:

Cell membrane（细胞膜）= lipid bilayer（脂质双分子层）:

```
   水环境 (aqueous)
━━━━━━━━━━━━━━━━━━━━
  ●●●●●●●●●●●●●●●●   ← polar heads（极性头部）面向水
  ~~~~~~~~~~~~~~~~~~~~~~~~   ← nonpolar tails（非极性尾部）
  ~~~~~~~~~~~~~~~~~~~~~~~~   ← nonpolar tails 聚集在中间
  ●●●●●●●●●●●●●●●●   ← polar heads 面向水
━━━━━━━━━━━━━━━━━━━━
   水环境 (aqueous)
```

**为什么其他选项错**:
- **A**: Nonpolar tails do NOT aggregate with polar heads — they aggregate with **each other** (hydrophobic interaction（疏水作用）)
- **B**: Tails are **nonpolar**, not polar
- **C**: Cell membrane also contains **proteins, cholesterol, carbohydrates** — not only phospholipids

**记忆要点**: "Like dissolves like" — nonpolar tails hide from water in the center; polar heads face the aqueous environment.

---

### Q9. Hershey-Chase Blender Experiment

> **题目**: Which of the following is INCORRECT about the Hershey-Chase "blender experiment"?

- A) The blender separates molecules based on their weight
- B) Sulphur is present in nucleotides but not in amino acids ✅
- C) When exposed to radioactive phosphorus, radioactivity was mostly found inside the bacteria
- D) Bacteria are larger in size than viral protein capsules
- E) The experiment confirmed Oswald Avery's theory that proteins do not carry genetic information

**正确答案**: B

**解析**:

This is a classic trick — the statement **reverses** the actual fact:

| Element | Found in... | NOT found in... |
|---------|------------|-----------------|
| **Sulphur (S)（硫）** | **Amino acids** (proteins) — in methionine, cysteine | Nucleotides (DNA) |
| **Phosphorus (P)（磷）** | **Nucleotides** (DNA) — in the sugar-phosphate backbone | Amino acids (proteins) |

The experiment logic:
1. Label phage protein with ³⁵S → radioactivity stays **outside** bacteria (in discarded protein coat)
2. Label phage DNA with ³²P → radioactivity found **inside** bacteria (DNA entered the cell)
3. Conclusion: **DNA is the genetic material**（DNA是遗传物质）, not protein

**记忆要点**: "**S** for protein (**S**ulfur in amino acid **S**ide chains), **P** for DNA (**P**hosphate backbone)" — Option B flips this, making it incorrect.

---

### Q10. Codon Redundancy

> **题目**: Many amino acids are redundant, encodable by multiple different codons. What is **NOT** one of the potential benefits of redundancy?

- A) The same amino acid may be created, even when single nucleotides are replaced in DNA
- B) Allows neutral genetic mutations to accumulate, which might later become beneficial
- C) Reduces the chance that dysfunctional proteins are created
- D) Synonymous codons may have regulatory differences, such as the speed of transcription, while preserving the same amino acid
- E) The protein will likely remain intact, even when single nucleotides are **removed** from DNA ✅

**正确答案**: E

**解析**:

Codon redundancy（密码子简并性）protects against **point mutations (substitutions)**（点突变/替换）, but NOT against **deletions**（缺失）.

Why:
- **Substitution** (替换): one nucleotide changes → redundancy means you might still get the same amino acid. ✅ Protected.
- **Deletion** (缺失): one nucleotide removed → causes a **frameshift mutation**（移码突变）→ the entire reading frame shifts → ALL downstream codons are misread → completely different (nonfunctional) protein. ❌ NOT protected.

```
Original:    AUG | GCA | UUC | GAA | ...
                          ↑ delete U
After deletion: AUG | GCA | UCG | AA? | ...  ← 全部错位！
```

**A, B, C, D** are all genuine benefits of redundancy. Only **E** is false because deletion breaks the reading frame entirely — redundancy cannot save you from that.

**记忆要点**: "Redundancy saves substitutions, NOT deletions" — 简并性救得了替换，救不了缺失（移码突变）。

---

## Vocabulary Quiz Round 1 (Lectures 1-5)

### Na⁺/K⁺ Pump — 3 out, 2 in

> **题目**: The Na⁺/K⁺ pump moves _____ Na⁺ out and _____ K⁺ in per cycle.

**我的错误答案**: 2 Na⁺ out, 3 K⁺ in (reversed)

**正确答案**: **3 Na⁺ out, 2 K⁺ in**

**解析**:

The pump is **electrogenic**（生电性的）— it exports one more positive charge than it imports, contributing slightly to the negative resting potential. Each cycle of ATP hydrolysis:
- Pumps **3 Na⁺ OUT** of the cell
- Pumps **2 K⁺ IN** to the cell

This maintains the concentration gradients: Na⁺ high outside, K⁺ high inside.

**记忆要点**: "**3 out, 2 in**" — 三出二进。The bigger number goes OUT.

---

### Repolarization — Voltage-gated K⁺ channels, NOT Cl⁻

> **题目**: During repolarization of an action potential, which channels are primarily responsible?

**我的错误答案**: D (Ligand-gated Cl⁻ channels)

**正确答案**: **B — Voltage-gated K⁺ channels opening**

**解析**:

The action potential has distinct phases driven by different channels:

| Phase | Channel | Ion movement |
|-------|---------|-------------|
| Depolarization（去极化） | Voltage-gated **Na⁺** channels open | Na⁺ rushes IN |
| Repolarization（复极化） | Voltage-gated **K⁺** channels open (delayed) | K⁺ rushes OUT |
| Hyperpolarization（超极化） | K⁺ channels still open past resting potential | K⁺ continues OUT |

Cl⁻ ligand-gated channels are involved in **IPSPs at synapses**（抑制性突触后电位）, NOT in the action potential itself. The AP is entirely about Na⁺ and K⁺ voltage-gated channels.

**记忆要点**: "AP = Na⁺ in (depolarize), K⁺ out (repolarize). Cl⁻ is for synapses, not APs."

---

### Nodes of Ranvier — Where AP regenerates

> **题目**: Saltatory conduction occurs because myelin forces action potentials to regenerate only at the __________.

**我的错误答案**: "rest time"

**正确答案**: **Nodes of Ranvier**（郎飞结）

**解析**:

```
  Myelin    Node    Myelin    Node    Myelin
═══════════╣    ╠═══════════╣    ╠═══════════
            ↑ AP            ↑ AP
         regenerates     regenerates
         here             here
```

- **Myelin**（髓鞘）insulates the axon, preventing ion leakage
- **Nodes of Ranvier** are the small gaps (~1 μm) between myelin segments
- These nodes are packed with **voltage-gated Na⁺ channels**
- The AP "jumps" from node to node = **saltatory conduction**（跳跃传导）
- Result: ~10x faster than unmyelinated conduction (~100 m/s vs <10 m/s)

**记忆要点**: "Ranvier = Regenerate" — both start with R. Myelin = insulator, Nodes = where the action happens.

---

### Neuron Doctrine vs Reticular Theory

> **题目**: Cajal's theory that neurons are discrete, individual cells is called the __________.

**我的错误答案**: "idk"

**正确答案**: **Neuron Doctrine**（神经元学说）

**解析**:

| Scientist | Theory | Claim | Correct? |
|-----------|--------|-------|:--------:|
| **Cajal** | **Neuron Doctrine** | Neurons are **discrete cells** with gaps (synapses) between them | ✅ Yes |
| **Golgi** | **Reticular Theory** | Neurons form one **continuous network** (no gaps) | ❌ No |

Irony: Golgi invented the stain that Cajal used to prove Golgi wrong. They shared the 1906 Nobel Prize, and Golgi used his speech to argue against Cajal's theory.

**记忆要点**: "**Cajal = Correct = Cells are separate**" — all start with C. Golgi = wrong (but invented the stain).

---

## 统计 Summary

| 来源 | 总题数 | 错题 | 需复习 |
|------|:-----:|:----:|:-----:|
| 2025 Midterm 1 | 20 | 1 (Q3) | 4 |
| Vocab Quiz Round 1 | 10 | 4 | 4 |
