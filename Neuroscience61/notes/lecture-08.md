---
tags:
  - neuroscience
  - lecture
  - pharmacology
  - neurotoxins
  - blood-brain-barrier
course: Neuroscience C61
lecture: 8
---

# Lecture 8: Pharmacology Part I

## Summary

This lecture introduces core principles of neuropharmacology: how drugs as chemicals affect the nervous system at extremely low doses, the concept of the therapeutic index, how the blood-brain barrier determines whether a drug can reach the brain, and several classic drugs acting on voltage-gated Na+ channels and acetylcholine receptors (tetrodotoxin, cocaine, nicotine, caffeine, etc.).

## Key Concepts

---

### 1. Drugs as Chemicals — Pharmacon

> [!slides]- Slides
> ![Slide 1](images/lec08/slide-01.png)

In neuroscience, "drugs" specifically refers to **neuroactive** or **psychoactive** small molecules — compounds that exert large effects on the nervous system at exquisitely low concentrations. This property is called **potency**: the lower the dose needed to produce an effect, the more potent the drug.

The word "pharmacon," from which pharmacology derives, means both **medicine and poison** — capturing the fundamental idea that virtually every therapeutically useful molecule becomes toxic or lethal at a sufficiently high dose. Most molecules have no effect on the nervous system (the blood-brain barrier explains why), but those that do are often incredibly potent.

**Botulinum toxin (Botox)** is among the most potent drugs known:
- Unlike most drugs, it is a **protein** produced by bacteria, not a small molecule
- Mechanism: it **cleaves SNARE proteins** → synaptic vesicles cannot fuse with the presynaptic membrane → acetylcholine (ACh) cannot be released at the neuromuscular junction → muscle paralysis/relaxation
- Therapeutic dose: only 0.05 nanograms (a nanogram is one billionth of a gram) — too small to weigh on a standard lab scale
- Lethal dose (LD50): ~2 nanograms — still an incredibly tiny amount
- Clinical uses: beyond cosmetics, it is critical for treating conditions involving severe muscle spasms/convulsions

> [!example] Botox Potency
> Imagine you are baking a cake. A pinch of salt enhances the flavor (therapeutic dose), but an entire bag of salt ruins it (toxic dose). Botox is far more extreme — the "salt" you need is one millionth of a grain of sand, and a tiny bit more is lethal. This is why Botox injections must be administered by trained professionals: they prepare large dilute solutions and then dispense precisely measured micro-doses.

**Related**: [[SNARE Proteins and Vesicle Fusion]] [[Neuromuscular Junction]]

---

### 2. Therapeutic Index

> [!slides]- Slides
> ![Slide 2](images/lec08/slide-02.png)

The **Therapeutic Index (TI)** is a critical measure of drug safety, defined as the ratio of the lethal dose (LD50) to the effective/therapeutic dose (ED50):

$$TI = \frac{LD_{50}}{ED_{50}}$$

A **high TI** means a wide margin of safety — there is a large gap between the dose that helps and the dose that kills. A **low TI** means the drug is dangerous, with little room for error.

For Botox: therapeutic dose ~5 ng, lethal dose ~100 ng → TI = 20 (very low, meaning extreme precision is required). In contrast, common drugs like ibuprofen and acetaminophen (Tylenol) have much higher therapeutic indices — you can take considerably more than the recommended dose before reaching toxicity. A primary goal of drug development is to **maximize the therapeutic index**.

> [!example] Therapeutic Index as Corridor Width
> Think of the therapeutic index as the width of a corridor. TI = 20 is like walking on a narrow plank — one small misstep and you fall off. TI = 1000 is like walking on a wide highway — much safer. This is why Botox injections must be extremely precise, while you can be somewhat relaxed about taking an extra ibuprofen tablet.

**Related**: [[Pharmacon Concept]] [[Paracelsus]]

---

### 3. Paracelsus — "The Dose Makes the Poison"

> [!slides]- Slides
> ![Slide 3](images/lec08/slide-03.png)

**Paracelsus** was a 16th-century Swiss physician considered one of the founders of pharmacology. He articulated a principle that remains central to the field:

> **"Everything is a poison; the difference between a poison and a remedy is the dose."**

This insight fundamentally reframed how we think about substances: there is no such thing as an inherently "safe" or "toxic" molecule — only safe or toxic doses. Even water can be lethal (hyponatremia) if consumed in extreme excess. This is the essence of the word "pharmacon" — simultaneously meaning medicine and poison — from which we derive pharmacology, pharmaceutical, and pharmacy.

> [!example] Vitamin A Toxicity
> Vitamin A is an essential nutrient at normal doses, but massive acute intake (e.g., eating polar bear liver) causes severe vitamin A toxicity and even death. Water, oxygen, and even table salt follow the same principle. Paracelsus's insight tells us: **never ask "is this substance toxic?" — instead ask "at what dose is it toxic?"**

**Related**: [[Therapeutic Index]]

---

### 4. Blood-Brain Barrier (BBB)

> [!slides]- Slides
> ![Slide 5](images/lec08/slide-05.png)
> ![Slide 6](images/lec08/slide-06.png)
> ![Slide 7](images/lec08/slide-07.png)
> ![Slide 8](images/lec08/slide-08.png)
> ![Slide 9](images/lec08/slide-09.png)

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

> [!example] BBB as a VIP Nightclub
> Think of the BBB as a VIP-only nightclub. Peripheral vessels are like an open market — anyone can walk in and out. But the brain's vessels are like a door with strict security (tight junctions). Only two types of visitors get in: (1) those on the guest list, who are personally escorted by bouncers (transporter proteins — active transport), and (2) those wearing a "greasy coat" (lipophilic molecules) who can slip through the walls (passive diffusion). Charged, hydrophilic molecules are like people in wet clothes — completely blocked by the phospholipid membrane.

**Related**: [[Phospholipid Bilayer]] [[Ion Channels and Membrane Permeability]]

---

### 5. Tetrodotoxin (TTX)

> [!slides]- Slides
> ![Slide 10](images/lec08/slide-10.png)
> ![Slide 11](images/lec08/slide-11.png)
> ![Slide 12](images/lec08/slide-12.png)
> ![Slide 14](images/lec08/slide-14.png)
> ![Slide 15](images/lec08/slide-15.png)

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

> [!example] Fugu Preparation
> Fugu (puffer fish) in Japanese cuisine is an extremely expensive delicacy, but preparing it requires specially trained and certified chefs. The chef must perfectly remove the glands containing TTX — one wrong cut and the diner could die of respiratory arrest within minutes. It is like a bomb disposal expert defusing a bomb: TTX's "trigger" is its affinity for the Na+ channel, and the "safe zone" is the blood-brain barrier — at least your brain won't be directly affected.

**Related**: [[Voltage-Gated Na+ Channels]] [[Action Potential]] [[Blood-Brain Barrier]]

---

### 6. Saxitoxin

> [!slides]- Slides
> ![Slide 17](images/lec08/slide-17.png)
> ![Slide 18](images/lec08/slide-18.png)
> ![Slide 19](images/lec08/slide-19.png)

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

> [!example] Red Tide as Chemical Warfare
> A red tide is like a chemical weapons attack — dinoflagellates in the seawater release saxitoxin, and shellfish act like sponges absorbing and concentrating the toxin. A seemingly fresh oyster can be a "time bomb." This is why governments ban shellfish harvesting during red tide events. The Glu→Asp mutation is like changing one small component in a lock cylinder — the key (toxin) looks the same, but it just won't fit anymore.

**Related**: [[TTX]] [[Voltage-Gated Na+ Channels]] [[Evolutionary Resistance]]

---

### 7. Batrachotoxin

> [!slides]- Slides
> ![Slide 20](images/lec08/slide-20.png)
> ![Slide 21](images/lec08/slide-21.png)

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

> [!example] Three Thieves, One Lock
> Imagine three thieves from different countries (TTX from Japanese puffer fish, saxitoxin from red tides, batrachotoxin from South American jungles) who have never met each other, yet all target the same lock — the voltage-gated Na+ channel. They use different keys, but the target and effect are identical: plug the lock so neurons cannot "open the door" to transmit signals.

**Related**: [[TTX]] [[Saxitoxin]] [[Voltage-Gated Na+ Channels]]

---

### 8. Cocaine as Local Anesthetic

> [!slides]- Slides
> ![Slide 22](images/lec08/slide-22.png)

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

> [!example] Dentistry Then vs Now
> Imagine you are at the dentist. The dentist injects novocaine — your gums go numb, but your brain functions normally because the drug cannot cross the BBB. Now imagine a dentist 100 years ago using cocaine — the gums go numb just the same, but because cocaine crosses the BBB, you might also feel euphoric and energized! Same pharmacological class, but one difference in molecular structure (charged vs. uncharged) determines whether it reaches the brain.

**Related**: [[Voltage-Gated Na+ Channels]] [[Blood-Brain Barrier]] [[TTX]]

---

### 9. Acetylcholine Receptors: Nicotinic vs Muscarinic

> [!slides]- Slides
> ![Slide 23](images/lec08/slide-23.png)
> ![Slide 24](images/lec08/slide-24.png)
> ![Slide 25](images/lec08/slide-25.png)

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
| **Nicotine** | Agonist | nAChR | Yes | Lipophilic, no -OH/-NH2 |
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

> [!example] ACh Receptors as Two Types of Doors
> Think of acetylcholine as a master key that opens two different types of doors:
> - **Nicotinic door (nAChR)**: opens directly (ionotropic — the door IS the channel)
> - **Muscarinic door (mAChR)**: turning the key triggers a complex set of mechanisms behind the door (metabotropic — GPCR cascade)
>
> Nicotine is a "copycat key" that mainly opens nicotinic doors in the brain. Curare is like chewing gum jammed into the keyhole — no other key can fit either.
>
> The atropine vs. ipratropium story is like the same person wearing different outfits. Atropine wears "plain clothes" (uncharged) and breezes through security (BBB). Ipratropium wears a "metal jacket" (charged), and the metal detector (phospholipid bilayer) immediately stops it.

**Related**: [[Ionotropic vs Metabotropic Receptors]] [[GPCR]] [[Acetylcholine and Vagus Nerve]] [[Blood-Brain Barrier]]

---

### 10. Agonists vs Antagonists

> [!slides]- Slides
> ![Slide 23](images/lec08/slide-23.png)
> ![Slide 24](images/lec08/slide-24.png)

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

> [!example] Vending Machine Analogy
> Think of a receptor as the coin slot on a vending machine:
> - **Agonist**: a valid coin — insert it, the machine activates, and out comes a drink (biological response)
> - **Antagonist**: a counterfeit coin — it fits into the slot, but the machine doesn't work. Worse, it gets stuck, so real coins can't be inserted either

**Related**: [[Receptor-Ligand Binding]] [[Curare]] [[TTX]]

---

### 11. Caffeine

> [!slides]- Slides
> ![Slide 27](images/lec08/slide-27.png)
> ![Slide 29](images/lec08/slide-29.png)
> ![Slide 30](images/lec08/slide-30.png)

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

> [!example] Caffeine Blocks the "Quiet Mode" Switch
> Imagine your brain has a "quiet mode" switch, and adenosine is the finger constantly pressing it — as the day goes on, more adenosine accumulates and you become increasingly drowsy. Caffeine is like taping over the switch — the adenosine finger is still there, but it can't press down. So coffee makes you feel awake not because it gives you extra energy, but because it **blocks the signal that makes you sleepy**. This also explains why you may feel even more tired after caffeine wears off — all that "blocked" adenosine has been accumulating!

**Related**: [[Antagonist]] [[Blood-Brain Barrier]] [[Modulatory Neurotransmitters]]

---

### 12. Nicotine

> [!slides]- Slides
> ![Slide 31](images/lec08/slide-31.png)
> ![Slide 32](images/lec08/slide-32.png)
> ![Slide 34](images/lec08/slide-34.png)

**Nicotine** is the **world's third most popular psychoactive drug** (after caffeine and alcohol), found in tobacco plants and typically consumed by smoking.

**Chemical properties**:
- Highly **lipophilic**: no -OH groups, no -NH2 groups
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

> [!example] Nicotine as a Forged Letter
> Imagine your cerebral cortex is full of "attention mailboxes" (nAChRs), and normally only the postman (ACh from the basal forebrain) delivers letters. Nicotine is an impostor who forges letters identical to ACh's and stuffs them into these mailboxes en masse — flooding the brain with "stay alert!" signals. Moreover, this impostor wears an invisibility cloak (lipophilic), breezing through all security checkpoints (BBB). The mailbox locks on muscles are slightly different from those in the brain, so the forged letters don't open muscle mailboxes — which is why smoking affects the brain but doesn't cause muscle twitching.

**Related**: [[Agonist vs Antagonist]] [[Nicotinic vs Muscarinic Receptors]] [[Cholinergic System]] [[Blood-Brain Barrier]]

---

## Key Takeaways

> [!important] Core Principles
> 1. **Dual nature of pharmacon**: Every drug is both medicine and poison — the key is dosage (Paracelsus principle). The higher the therapeutic index (TI = LD50/ED50), the safer the drug.
>
> 2. **The BBB is the central gatekeeper**: Tight junctions prevent most molecules from entering the brain. Only lipophilic/hydrophobic molecules can cross via passive diffusion; essential molecules (e.g., glucose) enter via active transport. The BBB determines whether a drug has only peripheral effects or also psychoactive effects.
>
> 3. **A single molecular property determines fate**: Whether a molecule is charged or has polar groups directly determines whether it can cross the BBB. The most illustrative comparisons:
>    - Cocaine vs. novocaine (same drug class, but cocaine is lipophilic → psychoactive)
>    - Atropine vs. ipratropium (nearly identical, but one charge difference → completely different clinical applicability)
>
> 4. **Na+ channels are a key target**: TTX, saxitoxin, batrachotoxin, cocaine/lidocaine — toxins and drugs from around the world all target voltage-gated Na+ channels. Block them = block action potentials = disable neurons.
>
> 5. **Elegance of evolutionary resistance**: A single amino acid mutation can render an animal immune to a lethal toxin — evolution at its most concise.
>
> 6. **Agonists vs. antagonists**: The fundamental dichotomy of pharmacology. Agonists activate receptors; antagonists prevent receptor activation (via pore blocking or competitive binding).
>
> 7. **Top 3 most widely used psychoactive drugs globally**: (1) Caffeine (2) Alcohol (3) Nicotine — all cross the BBB.

### Difficult Concepts

- **Why you cannot intuitively predict drug-receptor binding from chemical structure**: Tubocurarine looks nothing like ACh, yet binds nAChR powerfully. A molecule's 3D conformation and charge distribution are far more complex than its 2D structural formula.

- **Multi-target drugs**: Cocaine is both a Na+ channel blocker (local anesthesia) and affects the dopamine system (psychoactivity) — the same molecule can have profoundly different pharmacological identities.

- **Evolutionary significance of the BBB**: The brain's "overprotection" is both an advantage (protecting sensitive receptor systems) and a disadvantage (creating enormous challenges for drug design).

---

## Questions

- [ ] Botulinum toxin is a protein, not a small molecule — how does it reach the neuromuscular junction? Is it limited by some kind of barrier?
- [ ] TTX, saxitoxin, and batrachotoxin all block Na+ channels — do they share the exact same binding site?
- [ ] Does long-term caffeine use lead to adenosine receptor upregulation? Would this explain caffeine tolerance?
- [ ] What is the second major challenge in designing brain-targeting drugs that the professor mentioned but did not elaborate on?
- [ ] Why are atropine-induced hallucinations so different from psychedelic hallucinations? (May be covered next lecture)
- [ ] If a toxin is polar but has a very small molecular weight, could small amounts still cross the BBB? Is the BBB's exclusion criterion based solely on polarity rather than size?

---

## Slides

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec08/slide-01.png)
>
> ![Slide 02](images/lec08/slide-02.png)
>
> ![Slide 03](images/lec08/slide-03.png)
>
> ![Slide 04](images/lec08/slide-04.png)
>
> ![Slide 05](images/lec08/slide-05.png)
>
> ![Slide 06](images/lec08/slide-06.png)
>
> ![Slide 07](images/lec08/slide-07.png)
>
> ![Slide 08](images/lec08/slide-08.png)
>
> ![Slide 09](images/lec08/slide-09.png)
>
> ![Slide 10](images/lec08/slide-10.png)
>
> ![Slide 11](images/lec08/slide-11.png)
>
> ![Slide 12](images/lec08/slide-12.png)
>
> ![Slide 13](images/lec08/slide-13.png)
>
> ![Slide 14](images/lec08/slide-14.png)
>
> ![Slide 15](images/lec08/slide-15.png)
>
> ![Slide 16](images/lec08/slide-16.png)
>
> ![Slide 17](images/lec08/slide-17.png)
>
> ![Slide 18](images/lec08/slide-18.png)
>
> ![Slide 19](images/lec08/slide-19.png)
>
> ![Slide 20](images/lec08/slide-20.png)
>
> ![Slide 21](images/lec08/slide-21.png)
>
> ![Slide 22](images/lec08/slide-22.png)
>
> ![Slide 23](images/lec08/slide-23.png)
>
> ![Slide 24](images/lec08/slide-24.png)
>
> ![Slide 25](images/lec08/slide-25.png)
>
> ![Slide 26](images/lec08/slide-26.png)
>
> ![Slide 27](images/lec08/slide-27.png)
>
> ![Slide 28](images/lec08/slide-28.png)
>
> ![Slide 29](images/lec08/slide-29.png)
>
> ![Slide 30](images/lec08/slide-30.png)
>
> ![Slide 31](images/lec08/slide-31.png)
>
> ![Slide 32](images/lec08/slide-32.png)
>
> ![Slide 33](images/lec08/slide-33.png)
>
> ![Slide 34](images/lec08/slide-34.png)
