---
tags:
  - neuroscience
  - olfaction
  - sensory-systems
  - GPCR
  - pheromones
  - VNO
  - combinatorial-coding
  - limbic-system
  - signal-transduction
course: Neuroscience C61
lecture: 14
---

# Lecture 14: Olfaction and Pheromones

## Summary

This lecture covers the olfactory system — the most ancient sensory modality — from peripheral detection to cortical processing. It explores the anatomy of the olfactory pathway (epithelium -> bulb -> cortex), the GPCR-based molecular transduction cascade, combinatorial receptor coding that enables discrimination of trillions of odors from only ~350 receptors, the direct limbic projections that explain why smells trigger vivid memories, and the vomeronasal organ (VNO) that mediates innate pheromone-driven social behaviors in rodents.

---

## Key Concepts

---

### 1. Olfaction: The Most Primordial Sensory System

> [!slides]- Slides 3-5
> ![Slide 3](images/lec14/slide-03.png)
> ![Slide 4](images/lec14/slide-04.png)
> ![Slide 5](images/lec14/slide-05.png)

Olfaction is unique among the senses because it detects **molecules** rather than energy (light, sound, pressure). Every form of life — from bacteria to primates — detects chemicals in its environment, making chemical sensing the most evolutionarily ancient modality.

Olfaction matters for survival: finding **food**, detecting **mates** via pheromones, sensing **predators** before they are visible, and **navigation** (ants lay pheromone trails). Humans can discriminate up to **a trillion odors** or odor mixtures. We can even distinguish **stereoisomers** — molecules with the same chemical formula but different 3D shapes. The R-form of carvone smells like mint; the S-form smells like rye.

> [!example] Bakery Analogy
> Think about walking into a bakery. Your eyes tell you "there's a building," your ears hear "people talking," but your nose tells you *what's baking* — bread, cinnamon rolls, chocolate. Olfaction provides compositional information about the environment that no other sense can.

> [!slides]- Slide 6
> ![Slide 6](images/lec14/slide-06.png)

**Related concepts**: [[Sensory Systems]] [[Evolution]] [[GPCR]]

---

### 2. Anatomy of the Olfactory Pathway

> [!slides]- Slides 9, 11-12
> ![Slide 9](images/lec14/slide-09.png)
> ![Slide 11](images/lec14/slide-11.png)
> ![Slide 12](images/lec14/slide-12.png)

The olfactory pathway:
- **Odors enter the nose** as volatile molecules dissolved in **mucus**
- **Olfactory receptor neurons (ORNs)** sit in the **nasal epithelium** with **cilia** projecting into the mucus layer — this is where transduction happens
- The epithelium also contains **olfactory stem cells** (ORNs regenerate!) and **sustentacular cells** that supply glucose to cilia
- ORN axons pass through the **cribriform plate** directly to the **olfactory bulb**
- From the bulb, signals project to the **olfactory cortex**

> [!example] Antenna Field Analogy
> Think of the nasal epithelium as a field of antennas (cilia) waving in a sea of mucus, each one tuned to detect specific molecular shapes floating by. The axons from these antennas bundle together and pass through tiny holes in a bony plate (cribriform plate) to reach the brain's first olfactory relay station.

> [!slides]- Slide 13
> ![Slide 13](images/lec14/slide-13.png)

**Clinical connection — COVID-induced anosmia**:
- SARS-CoV-2 infects **sustentacular cells** (which express high levels of viral entry receptors), NOT the ORNs directly
- Without sustentacular cells, cilia retract -> transduction fails -> **anosmia** within 1-2 days
- Usually resolves within weeks/months as sustentacular cells regenerate

**Related concepts**: [[ORN]] [[Olfactory Bulb]] [[Cribriform Plate]] [[COVID]]

---

### 3. Olfactory Transduction Cascade

> [!slides]- Slides 15-16
> ![Slide 15](images/lec14/slide-15.png)
> ![Slide 16](images/lec14/slide-16.png)

Olfactory transduction follows a classic **GPCR signaling cascade**:

1. Odorant binds an **odor receptor** (a 7-transmembrane GPCR)
2. Conformational change releases the **G-protein** (specifically G_olf)
3. G-protein alpha subunit activates **adenylyl cyclase**
4. Adenylyl cyclase produces **cAMP** -> opens **cyclic nucleotide-gated (CNG) channels**
5. Na+ and Ca2+ influx -> **depolarization** of the olfactory neuron

**Signal amplification** is massive: one receptor -> hundreds of G-proteins -> each activates one adenylyl cyclase -> each produces thousands of cAMP. A single odorant molecule can trigger a detectable response.

> [!example] Extreme Sensitivity
> - **Male silk moths** can detect a **single molecule** of bombykol (female sex pheromone) and follow a trail over 1 mile — the ceiling of what amplified GPCR signaling can achieve
> - **Humans** can detect some thiols (skunk, gas odorant) at concentrations of **1 part per trillion** — ~400 molecules per breath

**Related concepts**: [[GPCR]] [[G-Protein]] [[cAMP]] [[Signal Transduction]] [[Phototransduction]]

---

### 4. Odorant Receptor Structure and the One-Receptor-One-Neuron Rule

> [!slides]- Slides 17, 20
> ![Slide 17](images/lec14/slide-17.png)
> ![Slide 20](images/lec14/slide-20.png)

Key features of odorant receptors (ORs):
- Humans have **~350 ORs**, mice have **>1000** — the largest gene family in the genome
- All ORs are **7-transmembrane GPCRs**
- Variable amino acids in the transmembrane domains form the **odorant-binding pocket** — each receptor has a unique pocket shape -> different odor tuning

**One-neuron-one-receptor rule**: Each olfactory neuron expresses only **one unique** olfactory receptor. This is critical for maintaining specificity in the system.

The concept of "receptive field" in olfaction: instead of a spatial location (as in vision), an olfactory neuron's receptive field is the **set of chemical molecules** that can activate its receptor.

**Related concepts**: [[GPCR]] [[Gene Expression]] [[Receptive Field]]

---

### 5. Glomerular Convergence in the Olfactory Bulb

> [!slides]- Slides 22-23
> ![Slide 22](images/lec14/slide-22.png)
> ![Slide 23](images/lec14/slide-23.png)

A beautiful organizational principle: all olfactory neurons expressing the **same receptor converge onto the same glomerulus** in the olfactory bulb.

**Glomerulus**: a spherical functional unit in the olfactory bulb where thousands of ORNs expressing the same receptor type synapse onto mitral/tufted cells.

This was demonstrated by **knocking in a reporter gene (lacZ)** into one olfactory receptor locus — all labeled neurons' axons converge to a single spot in the bulb.

Odor identity is represented as a **spatial map of glomerular activity**: different odorants produce different glomerular patterns; similar odorants produce overlapping patterns.

> [!example] Switchboard Analogy
> Imagine the olfactory bulb as a switchboard with ~350 light bulbs (one per receptor type). When you smell coffee, a specific combination of lights turns on. When you smell tea, a different but partially overlapping set lights up. The pattern IS the code for the smell.

**Related concepts**: [[Olfactory Bulb]] [[Topographic Mapping]] [[Combinatorial Coding]]

---

### 6. Combinatorial Coding of Odors

> [!slides]- Slides 26-27
> ![Slide 26](images/lec14/slide-26.png)
> ![Slide 27](images/lec14/slide-27.png)

The central solution: **combinatorial coding**.

- Any one OR responds to **multiple odorants** — broad tuning
- Any one odorant activates **multiple ORs** — distributed code
- Odor identity = the **unique COMBINATION of ORs activated**
- Read out as a **glomerular activity pattern** in the bulb

With ~350 receptors, the number of possible on/off combinations (2^350) vastly exceeds a trillion. Even concentration changes alter which receptors are recruited, changing the combinatorial pattern and thus the percept.

> [!example] Cinnamon as a Combinatorial Code
> **Cinnamon** is not a single molecule — it's a mixture of dozens of volatile compounds:
> - **Cinnamaldehyde** — the primary 'cinnamon' note
> - **Eugenol** — warm, clove-like; partially overlapping OR set
> - **Ethyl cinnamate** — sweet, floral; fills in the combinatorial pattern
>
> Each activates different ORs. Together they produce the glomerular pattern your cortex has learned to recognize as "cinnamon." This is analogous to how RGB values combine to produce any color on a screen.

**Related concepts**: [[Receptive Field]] [[Glomerulus]] [[Neural Coding]]

---

### 7. Downstream Projections: Limbic System and Proustian Memory

> [!slides]- Slides 29-30
> ![Slide 29](images/lec14/slide-29.png)
> ![Slide 30](images/lec14/slide-30.png)

Olfaction has a unique downstream pathway — it is the **only sensory modality with direct connections to limbic areas** without a thalamic relay:

- Olfactory bulb -> **piriform cortex** (primary olfactory cortex)
- Direct projections to:
  - **Amygdala** — emotional valence tagging
  - **Hippocampus** — contextual memory encoding
  - **Entorhinal cortex** — memory consolidation
- **No thalamic relay** — this is unique to olfaction

This anatomy explains **Proustian memory**: why smells can trigger unusually vivid, emotional, long-ago memories. The direct connection to emotion (amygdala) and memory (hippocampus) circuits means olfactory information reaches these areas with minimal processing.

The **piriform cortex** acts as an **auto-associative pattern completion device** — you don't need all components of an odor mixture to experience the complete percept.

> [!example] Sunscreen and Childhood
> The smell of sunscreen might instantly transport you back to a specific childhood beach vacation — complete with the feeling of warm sand and the sound of waves. This vivid, emotional, almost involuntary recall happens because the smell reached your amygdala and hippocampus *directly*, without the usual thalamic filtering that other senses undergo.

**Related concepts**: [[Amygdala]] [[Hippocampus]] [[Thalamus]] [[Memory]]

---

### 8. Mouse Models of Anosmia

> [!slides]- Slide 31
> ![Slide 31](images/lec14/slide-31.png)

Removing olfaction entirely has profound behavioral consequences:

**OBX model**: bilateral removal of olfactory bulbs produces hyperactivity, anhedonia, elevated anxiety, and impaired social behavior in rodents. Many phenotypes are reversed by chronic antidepressants — making OBX a model for depression.

**Cleaner model: CNGA2 knockout**: CNGA2 encodes the CNG channel required for ORN depolarization — knockouts are genetically anosmic with no surgical trauma. These mice show elevated anxiety and stress hormones. Importantly, **TRPC2-null mice** (VNO-specific knockout) do NOT show anxiety — confirming the effect is from the **main olfactory system**, not pheromone sensing.

**Related concepts**: [[Anosmia]] [[Depression Model]] [[CNGA2]] [[TRPC2]]

---

### 9. Pheromones and the Vomeronasal Organ (VNO)

> [!slides]- Slides 33, 35-36
> ![Slide 33](images/lec14/slide-33.png)
> ![Slide 35](images/lec14/slide-35.png)
> ![Slide 36](images/lec14/slide-36.png)

**Pheromone**: a chemical signal released by one organism to convey information to another member of the **same species**. Unlike regular odors, pheromones trigger **innate, stereotyped** behavioral or physiological responses — no learning required. Functions: sex attraction, territory marking, social hierarchy, alarm signals, trail following.

The **Vomeronasal Organ (VNO)** is a dedicated pheromone detector, anatomically separate from the main olfactory system:
- Located below the main olfactory epithelium, separated by bone
- Own sensory neurons with distinct receptors
- Projects to **accessory olfactory bulb** -> **medial amygdala** -> **hypothalamus**

**TRPC2 knockout — silencing the VNO**:
- **Males**: lose male-male aggression, mount both sexes indiscriminately, cannot distinguish sex by pheromones alone
- **Females** (Kimchi et al., 2007): display FULL male-typical sexual behaviors (mounting, pelvic thrusting, male ultrasonic vocalizations) despite normal hormones

**Key insight**: the neural circuitry for male sexual behavior **exists in the normal female brain** but is actively **SUPPRESSED** by ongoing VNO pheromone input. Removing VNO function unmasks it.

> [!example] Innate vs. Learned Olfactory Responses
> Contrast pheromones with learned olfactory associations: the smell of your grandmother's house requires a learned memory. But a mouse that has NEVER encountered a cat will still freeze when it smells cat urine — because the response is hardwired through the pheromone/predator-odor pathway.

**Related concepts**: [[Pheromone]] [[VNO]] [[Amygdala]] [[Hypothalamus]] [[Innate Behavior]]

---

### 10. Do Humans Have Pheromones?

> [!slides]- Slides 38-39
> ![Slide 38](images/lec14/slide-38.png)
> ![Slide 39](images/lec14/slide-39.png)

Humans **lack a classical pheromone processing system**:
- The VNO is **vestigial** in adult humans — present in fetal development but regresses postnatally, no innervation to accessory olfactory bulb
- All VNO receptor genes are **pseudogenes** — present in genome but not expressed
- No functional TRPC2 channel

However, this does NOT mean humans have no chemosignals — any pheromone-like signal would have to route through the **main olfactory system** (via regular ORNs), not a dedicated pheromonal pathway. Such signals would likely be processed like regular odors but with innate or highly consistent valence.

**Related concepts**: [[VNO]] [[Pseudogene]] [[Evolution]] [[Human Olfaction]]

---

> [!important] Key Takeaways
> - **Olfaction is the most ancient sensory system** — it detects molecules (not energy), enabling organisms to know *what* is in the environment
> - **Olfactory transduction** uses a GPCR -> G-protein (G_olf) -> adenylyl cyclase -> cAMP -> CNG channel cascade, with massive signal amplification at each step
> - **One-neuron-one-receptor rule**: each ORN expresses only one type of OR
> - **Glomerular convergence**: all ORNs expressing the same receptor converge onto the same glomerulus in the olfactory bulb
> - **Combinatorial coding** solves the "350 receptors vs. trillion odors" problem: each odor activates a unique combination of receptors
> - **No thalamic relay** — olfaction projects directly to limbic structures (amygdala, hippocampus), explaining Proustian memory
> - **VNO** is a dedicated pheromone detector in rodents; TRPC2 KO reveals that male sexual circuitry exists in female brains but is suppressed by VNO input
> - **Humans lack a functional VNO** — all VNO receptor genes are pseudogenes; any chemosignal must route through the main olfactory system

## Key Comparisons

| Feature | Main Olfactory System | Vomeronasal System |
|---------|----------------------|--------------------|
| Location | Olfactory epithelium (nasal cavity roof) | Below main epithelium, separated by bone |
| Receptors | ~350 ORs (humans), >1000 (mice) | V1R, V2R families (distinct GPCRs) |
| Channel | CNG (CNGA2) | TRPC2 |
| Relay | Olfactory bulb -> piriform cortex | Accessory olfactory bulb -> medial amygdala |
| Thalamus | No thalamic relay (unique!) | No thalamic relay |
| Function | General odor detection | Innate pheromone-driven behaviors |
| In humans | Functional | Vestigial (pseudogenes) |
| Response type | Learned + some innate | Innate, hardwired |

## Questions
- [ ] How does the "one-neuron-one-receptor" rule work at the molecular level? What mechanism ensures only one OR gene is expressed?
- [ ] How does the piriform cortex perform auto-associative pattern completion — what circuit mechanisms underlie this?
- [ ] Are there any human odorants that reliably trigger innate behavioral responses (like predator odors in mice)?

---

> [!gallery]- Full Lecture Slides
> ![Slide 1](images/lec14/slide-01.png)
> ![Slide 2](images/lec14/slide-02.png)
> ![Slide 3](images/lec14/slide-03.png)
> ![Slide 4](images/lec14/slide-04.png)
> ![Slide 5](images/lec14/slide-05.png)
> ![Slide 6](images/lec14/slide-06.png)
> ![Slide 7](images/lec14/slide-07.png)
> ![Slide 8](images/lec14/slide-08.png)
> ![Slide 9](images/lec14/slide-09.png)
> ![Slide 10](images/lec14/slide-10.png)
> ![Slide 11](images/lec14/slide-11.png)
> ![Slide 12](images/lec14/slide-12.png)
> ![Slide 13](images/lec14/slide-13.png)
> ![Slide 14](images/lec14/slide-14.png)
> ![Slide 15](images/lec14/slide-15.png)
> ![Slide 16](images/lec14/slide-16.png)
> ![Slide 17](images/lec14/slide-17.png)
> ![Slide 18](images/lec14/slide-18.png)
> ![Slide 19](images/lec14/slide-19.png)
> ![Slide 20](images/lec14/slide-20.png)
> ![Slide 21](images/lec14/slide-21.png)
> ![Slide 22](images/lec14/slide-22.png)
> ![Slide 23](images/lec14/slide-23.png)
> ![Slide 24](images/lec14/slide-24.png)
> ![Slide 25](images/lec14/slide-25.png)
> ![Slide 26](images/lec14/slide-26.png)
> ![Slide 27](images/lec14/slide-27.png)
> ![Slide 28](images/lec14/slide-28.png)
> ![Slide 29](images/lec14/slide-29.png)
> ![Slide 30](images/lec14/slide-30.png)
> ![Slide 31](images/lec14/slide-31.png)
> ![Slide 32](images/lec14/slide-32.png)
> ![Slide 33](images/lec14/slide-33.png)
> ![Slide 34](images/lec14/slide-34.png)
> ![Slide 35](images/lec14/slide-35.png)
> ![Slide 36](images/lec14/slide-36.png)
> ![Slide 37](images/lec14/slide-37.png)
> ![Slide 38](images/lec14/slide-38.png)
> ![Slide 39](images/lec14/slide-39.png)
> ![Slide 40](images/lec14/slide-40.png)
