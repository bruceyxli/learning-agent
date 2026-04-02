---
tags:
  - neuroscience
  - synaptic-transmission
  - neurotransmitters
  - receptors
  - snare
  - gpcr
  - epsp
  - ipsp
  - pharmacology
  - agonist
  - antagonist
  - glutamate
  - gaba
  - acetylcholine
  - ionotropic
  - metabotropic
  - synaptic-integration
course: Neuroscience C61
lecture: 6
---

# Lecture 6: Synapses

## Summary
This lecture covers synapses — the communication mechanisms between neurons: from the complete sequence of chemical synaptic transmission, to excitatory/inhibitory neurotransmitters, to two types of receptors (ionotropic vs metabotropic), and synaptic integration and drug action principles.

## Key Concepts

---

### 1. Two Types of Synapses

> [!slides]- Slides 3-6, 9, 11-12
> ![Slide 3](images/lec06/slide-03.png)
> ![Slide 4](images/lec06/slide-04.png)
> ![Slide 5](images/lec06/slide-05.png)
> ![Slide 6](images/lec06/slide-06.png)
> ![Slide 9](images/lec06/slide-09.png)
> ![Slide 11](images/lec06/slide-11.png)
> ![Slide 12](images/lec06/slide-12.png)

Synapses are the communication junctions between neurons, divided into two main types:

- **Chemical synapse**: The presynaptic neuron releases neurotransmitter molecules into the synaptic cleft (~40 nm gap). These molecules diffuse across and bind to receptors on the postsynaptic membrane. This is the vast majority of synapses in the brain.
- **Electrical synapse (gap junction)**: Connexin proteins form direct pores (connexons) between two neurons, allowing ions to pass directly. They are extremely fast but relatively rare, found in the retina and a few other regions.

Historically, Golgi proposed the reticular theory (all neurons form one continuous network), while Cajal proposed the neuron doctrine (neurons are independent units separated by synaptic gaps). Cajal was proven correct.

**Dendritic spines** are tiny protrusions (~1 micron diameter) on dendrites, numbering in the thousands per neuron. They massively increase the surface area available for synaptic connections — like leaves on a tree.

Scale: ~89 billion neurons x ~1,000 synapses each = ~89 trillion synaptic connections (same order of magnitude as the largest language models!).

Synapse ultrastructure (under electron microscope): presynaptic terminal contains vesicles and mitochondria; synaptic cleft ~40 nm; postsynaptic density (PSD) is packed with receptor proteins.

> [!example] Chemical vs Electrical Synapse
> Imagine a crossroads: a chemical synapse is like someone standing on one side of the road shouting (releasing chemical signals) to the person on the other side; an electrical synapse is like two people directly shaking hands to pass information — faster, but requires direct contact.

**Related**: [[Lecture 3 - Protein Structure]] [[Lecture 5 - Action Potential]]

---

### 2. Chemical Synaptic Transmission Sequence

> [!slides]- Slides 8, 10, 14
> ![Slide 8](images/lec06/slide-08.png)
> ![Slide 10](images/lec06/slide-10.png)
> ![Slide 14](images/lec06/slide-14.png)

This is the **CORE** of the lecture — the complete sequence of chemical synaptic transmission:

1. An **action potential propagates** down the axon to the presynaptic terminal
2. At the terminal: there are **no voltage-gated Na+ channels** — instead there are **voltage-gated Ca2+ channels**
3. **Ca2+ rushes in** down a ~1000x concentration gradient (~1-2 mM extracellular vs ~uM intracellular)
4. **Ca2+ binds proteins on synaptic vesicles** → drives vesicle fusion with the membrane (exocytosis)
5. Each vesicle contains approximately **10,000-30,000 neurotransmitter molecules**
6. Neurotransmitter **diffuses across the synaptic cleft** (~40 nm, takes sub-millisecond)
7. Neurotransmitter **binds postsynaptic receptors** (lock and key mechanism)
8. Receptors open → **ions flux across membrane** → postsynaptic potential change
9. **Vesicles are recycled** for the next round of transmission

Key details:
- Neuromuscular junction: hundreds of vesicles released per AP
- CNS synapses: as few as 1 vesicle per AP
- **Ca2+ is the master trigger for vesicle release at ALL chemical synapses**

> [!example] Delivery System Analogy
> The whole process is like a delivery system:
> - Action potential = the courier arrives (signal arrives)
> - Ca2+ entry = the doorbell rings
> - Vesicle fusion releasing neurotransmitter = opening the mailbox and dropping off the package
> - Neurotransmitter crossing the cleft = the package crosses the street
> - Binding to receptor = the recipient opens the package
> - Ion influx = the information in the package takes effect

**Related**: [[Lecture 5 - Action Potential]] [[Lecture 5 - Voltage-Gated Channels]]

---

### 3. Neurotransmitter Removal

> [!slides]- Slides 13, 54, 56
> ![Slide 13](images/lec06/slide-13.png)
> ![Slide 54](images/lec06/slide-54.png)
> ![Slide 56](images/lec06/slide-56.png)

After synaptic transmission, neurotransmitter must be cleared from the synaptic cleft promptly, otherwise the signal would persist indefinitely. Two main mechanisms:

1. **Reuptake**: Transporter proteins (located on presynaptic cells, postsynaptic cells, or glial cells) pump the neurotransmitter back into cells. This is the dominant mechanism in the CNS.
2. **Enzymatic breakdown**: Enzymes in the synaptic cleft destroy the neurotransmitter. This is dominant at the neuromuscular junction (acetylcholinesterase breaks down acetylcholine).
3. Some contribution from simple **diffusion**.

**Drug examples**:
- **SSRIs (e.g., Prozac)**: Block the serotonin reuptake transporter → serotonin remains in the cleft longer → enhanced signal → antidepressant effect
- **Nerve agents (e.g., Sarin)**: Block acetylcholinesterase → acetylcholine accumulates at the neuromuscular junction → tonic muscle spasm → inability to breathe → death
- **Strychnine (rat poison)**: Blocks glycine receptors (inhibitory) in the spinal cord → loss of inhibition → lethal spasms

> [!example] Walkie-Talkie Analogy
> Imagine a walkie-talkie communication system: after speaking, you must hang up (clear the neurotransmitter). Reuptake is like taking the microphone back; enzymatic breakdown is like eliminating the sound waves. If an SSRI prevents the hang-up, the conversation lasts longer. If Sarin disables the silencer (enzyme), the signal never stops and muscles keep contracting.

**Related**: [[Pharmacology]] [[Lecture 5 - Ion Channels]]

---

### 4. Otto Loewi's Experiment

> [!slides]- Slides 15-19, 20
> ![Slide 15](images/lec06/slide-15.png)
> ![Slide 16](images/lec06/slide-16.png)
> ![Slide 17](images/lec06/slide-17.png)
> ![Slide 18](images/lec06/slide-18.png)
> ![Slide 19](images/lec06/slide-19.png)
> ![Slide 20](images/lec06/slide-20.png)

In 1920, on Easter night, German physiologist Otto Loewi dreamed of an experimental design. He woke up and scribbled notes, but the next morning he couldn't decipher his own handwriting. Fortunately, the same idea returned the following night, and this time he went straight to the lab.

**The experiment**:
- Two frog hearts (Heart A and Heart B) in saline solution
- Heart A: vagus nerve attached; stimulating the vagus nerve → heart slows down
- Transfer the fluid from Heart A's bath to Heart B (which has no nerve attached)
- Heart B also slows down!

**Conclusion**: Vagus nerve stimulation released a chemical substance (later identified as acetylcholine), which Loewi initially called "Vagusstoff" (vagus substance).

Otto Loewi and Henry Dale shared the Nobel Prize. Acetylcholine was the first neurotransmitter ever identified, is the #1 neurotransmitter in the peripheral nervous system, and is the target of nicotine.

> [!example] Proving Chemical Transmission
> The elegance of this experiment lies in: if nerve transmission were purely electrical, the fluid from Heart A should have no effect on Heart B. But the fluid alone slowed Heart B, proving that some chemical substance was released into the fluid. It's like: if you add salt to a glass of water and give it to someone else to drink, they also taste the saltiness — proving that "saltiness" is transmitted through a chemical substance (salt), not through an electrical signal.

**Related**: [[History of Neuroscience]] [[Acetylcholine]]

---

### 5. Key Neurotransmitters: Glutamate vs GABA

> [!slides]- Slides 23-24, 26
> ![Slide 23](images/lec06/slide-23.png)
> ![Slide 24](images/lec06/slide-24.png)
> ![Slide 26](images/lec06/slide-26.png)

**Glutamate (glutamic acid)**:
- The **#1 excitatory neurotransmitter** in the CNS
- Its receptors allow Na+ (and some Ca2+) to flow in → depolarization
- It is an amino acid; the main ingredient in MSG (monosodium glutamate)

**GABA (gamma-aminobutyric acid)**:
- The **#1 inhibitory neurotransmitter** in the CNS
- Its receptors allow Cl- to flow in → hyperpolarization
- Interestingly, GABA is synthesized FROM glutamate!

**Clinical significance**:
- Blocking GABA receptors → epilepsy (penicillin applied directly to brain cortex causes seizures because at high concentrations it blocks GABA receptors)
- Enhancing GABA receptors → sedation (alcohol, benzodiazepines, barbiturates all enhance GABA)
- Too much GABA enhancement → respiratory arrest → death

**Glycine**: Dominant inhibitory neurotransmitter in the spinal cord (not the brain)

Other important neurotransmitters: dopamine, serotonin, norepinephrine, acetylcholine, endocannabinoids, opioids

> [!example] Gas Pedal and Brake Analogy
> Brain activity is like driving a car: glutamate is the gas pedal (excitation), GABA is the brake (inhibition). Normal driving requires both working together. If the brake fails (GABA is blocked) → the car goes out of control (epilepsy); if the brake is pressed too hard (GABA is overly enhanced, e.g., drinking too much alcohol) → the car stops (sedation or even coma).

**Related**: [[Lecture 5 - Ions and Potentials]] [[Pharmacology]] [[Amino Acids]]

---

### 6. Ionotropic vs Metabotropic Receptors

> [!slides]- Slides 31, 42-44, 46
> ![Slide 31](images/lec06/slide-31.png)
> ![Slide 42](images/lec06/slide-42.png)
> ![Slide 43](images/lec06/slide-43.png)
> ![Slide 44](images/lec06/slide-44.png)
> ![Slide 46](images/lec06/slide-46.png)

Postsynaptic receptors fall into two major categories, each with distinct properties:

**Ionotropic receptors**:
- The receptor **IS** the ion channel (ligand-gated)
- Very fast: microseconds
- 1 neurotransmitter molecule → 1 channel opens
- Examples: glutamate receptors, GABA-A receptors, nicotinic ACh receptors
- Key word: **SPEED**

**Metabotropic receptors (GPCRs / G protein-coupled receptors)**:
- The receptor is **NOT** an ion channel
- Neurotransmitter binds → activates G-proteins → effector enzymes → signaling molecules → ion channels
- Slow: 10-100 milliseconds
- 1 neurotransmitter molecule → **hundreds** of channels respond (**AMPLIFICATION**)
- Examples: dopamine receptors, serotonin receptors, opioid receptors, muscarinic ACh receptors
- The **#1 pharmacological drug target** in medicine

**Classic example**: Rhodopsin in the retina is a GPCR. 1 photon → activates rhodopsin → hundreds of channels respond → ultra-sensitive vision. This is why the human eye can detect even a few photons in near-total darkness.

**Core trade-off**: Ionotropic = speed; Metabotropic = amplification/sensitivity.

> [!example] Doorbell vs Radio Station
> - An ionotropic receptor is like pressing a doorbell: you press once (1 neurotransmitter), the door opens once (1 channel opens), and the response is very fast.
> - A metabotropic receptor (GPCR) is like calling a radio station's hotline: you make one call (1 neurotransmitter), the station broadcasts the message, and thousands of people hear it (hundreds of channels are activated). A bit slower, but the reach is much greater.

**Related**: [[Lecture 3 - Protein Structure]] [[Pharmacology]] [[Visual System]]

---

### 7. EPSP, IPSP & Synaptic Summation

> [!slides]- Slides 33, 35, 37-39
> ![Slide 33](images/lec06/slide-33.png)
> ![Slide 35](images/lec06/slide-35.png)
> ![Slide 37](images/lec06/slide-37.png)
> ![Slide 38](images/lec06/slide-38.png)
> ![Slide 39](images/lec06/slide-39.png)

- **EPSP (Excitatory Post-Synaptic Potential)**: Depolarization caused by an excitatory synapse, ~1-5 mV in amplitude
- **IPSP (Inhibitory Post-Synaptic Potential)**: Hyperpolarization caused by an inhibitory synapse

A single EPSP (~1-5 mV) is far too small to trigger an action potential (threshold requires ~15 mV of depolarization). Therefore, **synaptic summation** is needed.

At the **axon hillock**, all EPSPs and IPSPs are algebraically summed:

```
EPSP + EPSP + EPSP - IPSP - IPSP = net effect
If net effect >= threshold → action potential fires
If net effect < threshold → no firing
```

**This is the most fundamental computation in the nervous system**: linear summation + threshold nonlinearity.

Two types of summation:
- **Temporal summation**: Inputs close in time add up (EPSPs last ~10-20 ms)
- **Spatial summation**: Inputs from different spatial locations add up

On average, approximately **15 simultaneous excitatory synapses** are needed to fire an action potential.

**Excitation-inhibition (E-I) balance** is crucial:
- Too much excitation → epilepsy
- Too much inhibition → catatonia

> [!example] Cliff Analogy & Artificial Neurons
> Imagine you're standing at the edge of a cliff: 15 people behind you are pushing (EPSPs), 10 people in front are pulling you back (IPSPs). Net force = 15 - 10 = 5 (pushing force). If 5 is not enough to push you off (doesn't reach threshold), you're safe; if there are more pushers beyond the tipping point — you fall (action potential fires).
>
> This is also highly analogous to the artificial neuron in deep learning:
> ```
> output = activation_function(w1*x1 + w2*x2 + ... + wn*xn - bias)
> ```
> where `w*x` represents synaptic inputs (positive and negative), `bias` is the threshold, and `activation_function` is the threshold nonlinearity.

**Related**: [[Lecture 5 - Action Potential and Threshold]] [[AI - Artificial Neurons]]

---

### 8. Drug Mechanisms: Agonist vs Antagonist

> [!slides]- Slides 45, 47
> ![Slide 45](images/lec06/slide-45.png)
> ![Slide 47](images/lec06/slide-47.png)

Nearly all drugs that act on the nervous system work through one of two mechanisms:

**Agonist**: Mimics the neurotransmitter and **activates** the receptor
- Like a key that fits the lock AND turns it
- Psilocybin/LSD → serotonin 5-HT2A receptor agonist → psychedelic effects
- Nicotine → acetylcholine receptor agonist
- Methamphetamine → dopamine system agonist

**Antagonist**: Binds the receptor but does **NOT** activate it; blocks the real neurotransmitter from binding
- Like a key that fits the lock but doesn't turn — and blocks the keyhole so the correct key can't get in
- Antipsychotics → dopamine receptor antagonist → side effects: movement problems, anhedonia

**Drug design**: Uses protein crystal structures (X-ray crystallography, cryo-EM, AlphaFold) to find selective molecules. The crystal structure of LSD bound to the 5-HT2A receptor has been solved.

**Selectivity** is the core principle of pharmacology: target specific receptor subtypes to minimize side effects.

> [!example] Antipsychotics and Selectivity
> Antipsychotic drugs are dopamine antagonists that can reduce hallucinations and delusions in schizophrenia (because these symptoms are linked to dopamine system overactivity). But since dopamine is also responsible for motor control (basal ganglia) and pleasure, side effects include Parkinson-like movement disorders and emotional blunting (anhedonia). This is why selectivity is so important — an ideal drug should only act on specific receptor subtypes in specific brain regions.

**Code** (conceptual — drug-receptor interaction model):
```python
class Receptor:
    def __init__(self, name, natural_ligand):
        self.name = name
        self.natural_ligand = natural_ligand
        self.is_occupied = False
        self.is_activated = False

    def bind(self, molecule):
        self.is_occupied = True
        if molecule.is_agonist:
            self.is_activated = True   # Agonist: binds AND activates
            return f"{molecule.name} activated {self.name}"
        else:
            self.is_activated = False  # Antagonist: binds but does NOT activate
            return f"{molecule.name} blocked {self.name}"

class Drug:
    def __init__(self, name, is_agonist):
        self.name = name
        self.is_agonist = is_agonist

# Examples
dopamine_receptor = Receptor("D2 Receptor", "Dopamine")
haloperidol = Drug("Haloperidol (antipsychotic)", is_agonist=False)
methamphetamine = Drug("Methamphetamine", is_agonist=True)

print(dopamine_receptor.bind(haloperidol))      # Blocked (antagonist)
print(dopamine_receptor.bind(methamphetamine))   # Activated (agonist)
```

**Related**: [[Pharmacology]] [[Lecture 3 - Protein Structure]] [[AlphaFold]]

---

> [!important] Key Takeaways
> - The complete chemical synaptic transmission sequence (AP → Ca2+ → vesicle fusion → NT release → receptor → postsynaptic response) is the most essential knowledge
> - Ca2+ at the presynaptic terminal is the **key ion** driving vesicle release
> - Glutamate = excitation (Na+ entry), GABA = inhibition (Cl- entry)
> - Ionotropic = fast (1:1), Metabotropic/GPCR = slow but amplified (1:hundreds)
> - Synaptic summation = linear addition + threshold nonlinearity — the most fundamental unit of neural computation
> - Nearly all drugs acting on the nervous system work through agonist or antagonist action on receptors
> - Difficult concepts: understanding the GPCR signaling cascade amplification mechanism; understanding E-I balance and its importance for brain function

## Key Terms

- **Synapse** — The junction between two neurons
- **Chemical synapse** — A synapse that transmits signals by releasing neurotransmitters
- **Electrical synapse / Gap junction** — Direct electrical connection via connexin proteins
- **Synaptic cleft** — The gap (~40 nm) between pre- and postsynaptic membranes
- **Vesicle** — A lipid-enclosed sphere containing neurotransmitter molecules
- **Exocytosis** — Fusion of a vesicle with the membrane to release its contents
- **Neurotransmitter** — A chemical substance that transmits signals across a synapse
- **Glutamate** — The #1 excitatory neurotransmitter in the CNS
- **GABA** — The #1 inhibitory neurotransmitter in the CNS
- **Acetylcholine** — The primary neurotransmitter in the peripheral nervous system; the first ever identified
- **Ionotropic receptor** — A ligand-gated ion channel; fast
- **Metabotropic receptor / GPCR** — A G protein-coupled receptor; slow but with amplification
- **Ligand** — A molecule that binds to a receptor (neurotransmitter or drug)
- **EPSP** — Excitatory Post-Synaptic Potential; depolarization caused by a synapse
- **IPSP** — Inhibitory Post-Synaptic Potential; hyperpolarization caused by a synapse
- **Summation** — Algebraic addition of multiple synaptic inputs
- **Temporal summation** — Summation of inputs close together in time
- **Spatial summation** — Summation of inputs from different spatial locations
- **Agonist** — A drug that activates a receptor
- **Antagonist** — A drug that blocks a receptor
- **Reuptake** — Transporter proteins pump neurotransmitter back into cells
- **SSRI** — Selective Serotonin Reuptake Inhibitor; an antidepressant that blocks serotonin reuptake
- **Dendritic spine** — A small protrusion on a dendrite; site of synaptic connections
- **Rhodopsin** — A light-sensitive GPCR in the retina
- **Connexin** — The protein that forms gap junctions
- **Axon hillock** — The site of synaptic integration; initiation point for action potentials
- **Postsynaptic density (PSD)** — A receptor-rich region on the postsynaptic membrane
- **Acetylcholinesterase** — The enzyme that breaks down acetylcholine
- **Anhedonia** — Inability to feel pleasure; a side effect of dopamine antagonists

## Questions
- [ ] What are the detailed steps of the GPCR downstream signaling pathway (cAMP, IP3, etc.)?
- [ ] What are the specific molecular mechanisms of synaptic plasticity?
- [ ] How do long-term potentiation (LTP) and long-term depression (LTD) work?
- [ ] What are the differences between glutamate receptor subtypes (AMPA, NMDA, kainate)?
- [ ] What are the specific details of the vesicle fusion molecular machinery (SNARE protein complex)?
- [ ] How do the cable properties of dendrites affect signal attenuation during synaptic integration?

## Connections
- [[Lecture 5]] Action potential → triggers synaptic transmission upon arriving at axon terminal
- [[Lecture 5]] Depolarization / Hyperpolarization → EPSP / IPSP
- [[Lecture 5]] Voltage-gated channels → presynaptic voltage-gated Ca2+ channels
- [[Lecture 3]] Protein structure → receptors and channels are all proteins
- [[AI - Deep Learning]] Synaptic weight modulation <-> neural network weight updates
- [[AI - Deep Learning]] Synaptic integration (linear summation + threshold) <-> artificial neurons (weighted sum + activation function)
- [[Pharmacology]] Agonist / Antagonist → the mechanism of action for nearly all nervous system drugs
- [[Visual System]] Rhodopsin (GPCR) → molecular basis of photoreception

---

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec06/slide-01.png)
>
> ![Slide 02](images/lec06/slide-02.png)
>
> ![Slide 03](images/lec06/slide-03.png)
>
> ![Slide 04](images/lec06/slide-04.png)
>
> ![Slide 05](images/lec06/slide-05.png)
>
> ![Slide 06](images/lec06/slide-06.png)
>
> ![Slide 07](images/lec06/slide-07.png)
>
> ![Slide 08](images/lec06/slide-08.png)
>
> ![Slide 09](images/lec06/slide-09.png)
>
> ![Slide 10](images/lec06/slide-10.png)
>
> ![Slide 11](images/lec06/slide-11.png)
>
> ![Slide 12](images/lec06/slide-12.png)
>
> ![Slide 13](images/lec06/slide-13.png)
>
> ![Slide 14](images/lec06/slide-14.png)
>
> ![Slide 15](images/lec06/slide-15.png)
>
> ![Slide 16](images/lec06/slide-16.png)
>
> ![Slide 17](images/lec06/slide-17.png)
>
> ![Slide 18](images/lec06/slide-18.png)
>
> ![Slide 19](images/lec06/slide-19.png)
>
> ![Slide 20](images/lec06/slide-20.png)
>
> ![Slide 21](images/lec06/slide-21.png)
>
> ![Slide 22](images/lec06/slide-22.png)
>
> ![Slide 23](images/lec06/slide-23.png)
>
> ![Slide 24](images/lec06/slide-24.png)
>
> ![Slide 25](images/lec06/slide-25.png)
>
> ![Slide 26](images/lec06/slide-26.png)
>
> ![Slide 27](images/lec06/slide-27.png)
>
> ![Slide 28](images/lec06/slide-28.png)
>
> ![Slide 29](images/lec06/slide-29.png)
>
> ![Slide 30](images/lec06/slide-30.png)
>
> ![Slide 31](images/lec06/slide-31.png)
>
> ![Slide 32](images/lec06/slide-32.png)
>
> ![Slide 33](images/lec06/slide-33.png)
>
> ![Slide 34](images/lec06/slide-34.png)
>
> ![Slide 35](images/lec06/slide-35.png)
>
> ![Slide 36](images/lec06/slide-36.png)
>
> ![Slide 37](images/lec06/slide-37.png)
>
> ![Slide 38](images/lec06/slide-38.png)
>
> ![Slide 39](images/lec06/slide-39.png)
>
> ![Slide 40](images/lec06/slide-40.png)
>
> ![Slide 41](images/lec06/slide-41.png)
>
> ![Slide 42](images/lec06/slide-42.png)
>
> ![Slide 43](images/lec06/slide-43.png)
>
> ![Slide 44](images/lec06/slide-44.png)
>
> ![Slide 45](images/lec06/slide-45.png)
>
> ![Slide 46](images/lec06/slide-46.png)
>
> ![Slide 47](images/lec06/slide-47.png)
>
> ![Slide 48](images/lec06/slide-48.png)
>
> ![Slide 49](images/lec06/slide-49.png)
>
> ![Slide 50](images/lec06/slide-50.png)
>
> ![Slide 51](images/lec06/slide-51.png)
>
> ![Slide 52](images/lec06/slide-52.png)
>
> ![Slide 53](images/lec06/slide-53.png)
>
> ![Slide 54](images/lec06/slide-54.png)
>
> ![Slide 55](images/lec06/slide-55.png)
>
> ![Slide 56](images/lec06/slide-56.png)
>
> ![Slide 57](images/lec06/slide-57.png)
>
> ![Slide 58](images/lec06/slide-58.png)
