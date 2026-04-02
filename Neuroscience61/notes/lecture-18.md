---
tags:
  - neuroscience
  - neuroimaging
  - methods
  - fmri
  - eeg
  - optogenetics
  - tms
  - mri
  - calcium-imaging
  - dbs
  - lesion-studies
  - marr
course: Neuroscience C61
lecture: 18
---

# Lecture 18: Probing the Brain

## Summary

This lecture surveys the major tools and methods neuroscientists use to study the brain, organized around a philosophical framework. It begins with Marr's three levels of analysis (computation, algorithm, implementation) to argue that knowing *how* the brain works is not enough — we also need to understand *why* and *what rules* it follows. The lecture then covers structural imaging (X-ray, CT, MRI), functional recording methods (EEG, ECoG, fMRI, calcium imaging), and causal manipulation techniques (lesion studies, TMS, DBS, optogenetics). A key theme throughout is the distinction between correlation, necessity, and sufficiency in establishing brain-behavior relationships, and the tradeoffs every method faces in spatial resolution, temporal resolution, invasiveness, and brain coverage.

---

## Key Concepts

---

### 1. Marr's Three Levels of Analysis

> [!slides]- Slides 4-7
> ![Slide 4](images/lec18/slide-04.png)
> ![Slide 5](images/lec18/slide-05.png)
> ![Slide 6](images/lec18/slide-06.png)
> ![Slide 7](images/lec18/slide-07.png)

David Marr proposed that understanding any information-processing system (including the brain) requires three levels:

1. **Computation**: What is the **goal** of the system? Why does it do what it does?
2. **Algorithm**: What **rules and representations** does it use to achieve that goal?
3. **Implementation**: **How** is it physically realized? What hardware/neurons carry it out?

The critical insight is that **implementational data alone cannot fully explain behavior**. Even a complete wiring diagram of the brain would not tell us *why* the system is designed that way or *what abstract computations* it performs.

> [!example] Bird Flight Analogy
> Consider a bird in flight. At the **computation** level, the goal is flight (moving through air). At the **algorithm** level, the strategy is flapping wings in a specific rhythm. At the **implementation** level, the physical substrate is feathers, bones, and muscles. Knowing every feather's structure does not explain *why* birds fly or *what pattern* of wing beats achieves lift. Similarly, for social behavior: the goal might be cooperation, the algorithm might be reinforcement learning or cost-benefit analysis, and the implementation is specific brain circuits. Neuroscience tools mostly probe the implementation level — Marr reminds us we need all three.

**Related concepts**: [[Computational Neuroscience]] [[Information Processing]] [[Behavioral Explanation]]

---

### 2. Correlation vs Causation

> [!slides]- Slide 8
> ![Slide 8](images/lec18/slide-08.png)

The distinction between **correlation** and **causation** is foundational to interpreting neuroscience data:

- **Correlation**: A and B occur together, but a **confounding variable** may explain both.
- **Causation**: A truly causes B.

Classic example: ice cream sales and shark attacks are positively correlated — not because ice cream attracts sharks, but because summer (hot weather) drives both. Most brain imaging methods (fMRI, EEG) can only establish correlation. Establishing causation requires manipulation experiments (TMS, optogenetics, lesion studies).

> [!example] fMRI Correlation Example
> If fMRI shows that a brain region lights up when you look at faces, that is a correlation — the region is *active during* face viewing. But does the region *cause* face perception? Maybe it is doing something else that happens at the same time. To prove causation, you would need to disrupt that region (e.g., with TMS) and show that face perception is impaired (necessity), or stimulate it and produce face perception (sufficiency).

**Related concepts**: [[Experimental Design]] [[Confounding Variables]] [[fMRI]] [[TMS]]

---

### 3. Tradeoffs in Brain Methods: Four Key Dimensions

> [!slides]- Slide 10
> ![Slide 10](images/lec18/slide-10.png)

No single brain method is perfect. Every tool involves tradeoffs across four dimensions:

1. **Spatial resolution**: How precisely can you locate activity? (single cell vs. brain region)
2. **Temporal resolution**: What timescale can you capture? (milliseconds vs. seconds)
3. **Brain coverage**: How much of the brain can you observe at once? (whole brain vs. local patch)
4. **Invasiveness**: How much tissue damage does the method cause? (non-invasive vs. surgical)

These dimensions are typically in tension — high spatial resolution (e.g., single-unit recording) usually requires invasive procedures; whole-brain coverage (e.g., fMRI) usually sacrifices temporal resolution.

> [!example] Camera Analogy
> Think of it like choosing a camera: a microscope gives you incredible zoom (high spatial resolution) but only shows a tiny area (low coverage). A satellite gives you the whole landscape (high coverage) but you cannot see individual people (low spatial resolution). And to get the microscope view of the brain, you often need surgery (high invasiveness).

**Related concepts**: [[Spatial Resolution]] [[Temporal Resolution]] [[Methodology]]

---

### 4. Structural Imaging: X-Ray and CT

> [!slides]- Slides 9, 11-12
> ![Slide 9](images/lec18/slide-09.png)
> ![Slide 11](images/lec18/slide-11.png)
> ![Slide 12](images/lec18/slide-12.png)

**Structural imaging** aims to visualize the brain's anatomy — where tissue exists and where damage has occurred.

**X-ray**: Uses high-energy, short-wavelength electromagnetic radiation. Soft tissue (brain, muscle) transmits X-rays; bone absorbs them. Historic significance: first time we could see inside a living body. Limitations: very **poor soft-tissue contrast** — the brain is mostly invisible; **ionizing radiation** damages DNA.

**CT scan**: Essentially a 3D X-ray — captures X-ray images from multiple angles and computationally reconstructs a 3D volume. Non-invasive but involves **very high radiation exposure**. Can detect hemorrhages, tumors, and large structural changes. Commonly used in emergency rooms for its speed.

> [!example] ER Head Injury Scenario
> If a patient comes to the ER after a head injury, doctors will often order a CT scan first — it is fast (minutes) and can immediately show if there is bleeding inside the skull. But if you want to see the fine details of brain structures (like the hippocampus), CT is insufficient — you need MRI.

**Related concepts**: [[Structural Imaging]] [[Ionizing Radiation]] [[Emergency Neuroimaging]]

---

### 5. MRI: Magnetic Resonance Imaging

> [!slides]- Slides 13-15
> ![Slide 13](images/lec18/slide-13.png)
> ![Slide 14](images/lec18/slide-14.png)
> ![Slide 15](images/lec18/slide-15.png)

**MRI (Magnetic Resonance Imaging)** is the gold standard for structural brain imaging:

- Uses **magnetic fields** — **no ionizing radiation**
- Principle: Hydrogen nuclei in the body align in a strong magnetic field; radiofrequency pulses cause them to resonate and emit detectable signals
- Key advantage: **excellent soft tissue contrast** — can clearly distinguish gray matter, white matter, and cerebrospinal fluid
- Non-invasive and safe (no radiation damage)
- Works across species — the slides show MRI of a dolphin brain, human brain, and mouse body

> [!example] CT vs MRI Comparison
> Compare a CT scan and an MRI of the same brain: on CT, the brain looks like a blurry gray blob with some lighter and darker areas. On MRI, you can see the folds of the cortex in sharp detail, distinguish the hippocampus from surrounding structures, and even visualize white matter tracts. This is why MRI is the preferred method for diagnosing conditions like multiple sclerosis, brain tumors, and subtle structural abnormalities.

**Related concepts**: [[Structural Imaging]] [[Magnetic Fields]] [[Gray Matter]] [[White Matter]] [[Soft Tissue Contrast]]

---

### 6. EEG: Electroencephalography

> [!slides]- Slides 16-20
> ![Slide 16](images/lec18/slide-16.png)
> ![Slide 17](images/lec18/slide-17.png)
> ![Slide 18](images/lec18/slide-18.png)
> ![Slide 19](images/lec18/slide-19.png)
> ![Slide 20](images/lec18/slide-20.png)

**EEG (Electroencephalography)** is one of the oldest functional brain recording methods:

**Principle**: Electrodes on the scalp measure the **summed electrical fields** generated by millions of neurons. The signal attenuates to **nanovolts** crossing the skull. It primarily captures **postsynaptic potentials of cortical pyramidal neurons**.

**Strengths**: Extremely **high temporal resolution (~milliseconds)** — captures rapid brain dynamics. Cheap, portable, completely non-invasive.

**Limitations**: Very **poor spatial resolution (~centimeters)** — cannot pinpoint signal source. Only records cortical surface activity; deep structures are largely invisible.

**Brain wave bands**: Delta <4 Hz (deep sleep), Theta 4-8 Hz (navigation/memory), Alpha 8-15 Hz (relaxed wakefulness), Beta 15-30 Hz (active cognition), Gamma >30 Hz (high arousal/attention).

**Racial bias in EEG**: Standard electrodes on unbraided textured hair produce >12x acceptable impedance. Only 5/81 EEG studies included Black participants. The **Sevo electrode** by Etienne et al. (2020) — a flexible wing-shaped clip that slides under cornrows — reduced impedance by 95%, making EEG more inclusive.

> [!example] Alpha Wave Suppression
> When you close your eyes and relax, your EEG shows prominent alpha waves (8-15 Hz) — this is one of the earliest discoveries in EEG research. The moment you open your eyes and focus on a task, alpha waves suppress and beta/gamma activity increases. EEG can capture this transition in real time (milliseconds), but it cannot tell you *exactly which brain region* is responsible — that is its fundamental spatial limitation.

**Related concepts**: [[Brain Waves]] [[Temporal Resolution]] [[Spatial Resolution]] [[Non-Invasive Recording]] [[Scientific Equity]]

---

### 7. ECoG: Electrocorticography

> [!slides]- Slide 21
> ![Slide 21](images/lec18/slide-21.png)

**ECoG (Electrocorticography)** is essentially "EEG under the skull" — electrodes are placed directly on the cortical surface:

- **Much better spatial resolution**: ~mm (vs. EEG's ~cm), because signals do not have to traverse the skull
- **Still excellent temporal resolution**: ~milliseconds
- **Highly invasive**: requires craniotomy; only performed for **clinical necessity**
- Primary use: **pre-surgical epilepsy mapping** — electrode grids placed on the brain of awake patients to localize seizure origins
- This gives researchers rare access to directly record language, memory, and speech processing in the awake human brain

> [!example] Epilepsy Patient ECoG Recording
> An epilepsy patient scheduled for surgery may have an ECoG grid implanted for 1-2 weeks. During this time, researchers can ask the patient to perform tasks — say words, recognize faces, recall memories — while recording directly from the cortical surface with millimeter precision. This is how we know, for example, which specific cortical patches are critical for speech production. It is a unique window into the human brain that would be impossible to obtain otherwise.

**Related concepts**: [[EEG]] [[Epilepsy]] [[Language]] [[Invasive Recording]]

---

### 8. fMRI: Functional MRI and the BOLD Signal

> [!slides]- Slides 22-23
> ![Slide 22](images/lec18/slide-22.png)
> ![Slide 23](images/lec18/slide-23.png)

**fMRI (functional MRI)** is the most widely used method for studying human brain function:

**Core principle — the BOLD signal**:
1. Increased neural activity leads to increased **metabolic demand**
2. Local blood flow increases, delivering more **oxygenated hemoglobin**
3. Oxygenated and deoxygenated hemoglobin have **different magnetic properties**, detectable by MRI
4. This is the **BOLD (Blood Oxygen Level Dependent) signal**

Key features: **Whole brain coverage**; spatial resolution ~1-3 mm (each voxel contains ~1 million neurons); **poor temporal resolution: 4-6 second hemodynamic response** — fMRI measures blood flow, **not neural activity directly**; non-invasive, suitable for humans.

Critical limitation: fMRI is an **indirect measure** of neural activity. Its temporal resolution (seconds) cannot capture fast neural dynamics.

> [!example] Face vs House fMRI Experiment
> In a classic fMRI experiment, you show a participant pictures of faces and houses in alternating blocks. The fusiform face area (FFA) shows higher BOLD signal during face blocks, while the parahippocampal place area (PPA) shows higher signal during house blocks. This tells you these regions *correlate with* processing faces and places — but not whether they are *necessary* for it. Also, because the BOLD response takes 4-6 seconds to peak, if a face is shown for just 100 ms, the fMRI "blurs" this event across several seconds.

**Related concepts**: [[BOLD Signal]] [[Hemodynamics]] [[Whole-Brain Imaging]] [[Correlation vs Causation]]

---

### 9. In-Vivo Calcium Imaging

> [!slides]- Slides 24-27
> ![Slide 24](images/lec18/slide-24.png)
> ![Slide 25](images/lec18/slide-25.png)
> ![Slide 26](images/lec18/slide-26.png)
> ![Slide 27](images/lec18/slide-27.png)

**Calcium imaging** is a high-resolution functional recording method widely used in animal research:

**Principle**: Uses **GCaMP** protein — a fusion of **GFP (green fluorescent protein)** + **calmodulin (a calcium-binding protein)**. When a neuron fires an action potential, **Ca2+** floods into the cell. Calmodulin binds Ca2+ and undergoes a **conformational change**, increasing GFP fluorescence ~**10-fold**. An **infrared laser/LED** shines through a glass window implanted in the mouse skull to detect fluorescence changes.

Features: **Single-cell and even dendrite-level resolution**; can simultaneously image **hundreds to thousands of neurons**; temporal resolution ~**100 ms** (slower than EEG because calcium signals are slower than electrical signals); **requires genetic modification** — currently only in animals (mainly mice); **not used in humans**.

Mice can wear a **miniature microscope (miniscope)** and move freely while neural calcium fluorescence is recorded in real time.

> [!example] Mouse Hippocampal Place Cells
> Imagine you want to know which neurons in a mouse's hippocampus are active as it navigates a maze. With calcium imaging, you express GCaMP in hippocampal neurons, implant a glass window, and attach a tiny microscope to the mouse's head. As the mouse runs through the maze, you see individual neurons flicker bright green each time they fire — you can literally watch hundreds of "place cells" light up at different locations. This would be impossible with fMRI (too low resolution) or EEG (too low spatial precision).

**Related concepts**: [[GCaMP]] [[Green Fluorescent Protein]] [[Calmodulin]] [[Action Potential]] [[Mouse Models]]

---

### 10. Methods Comparison: Imaging and Recording

> [!slides]- Slide 28
> ![Slide 28](images/lec18/slide-28.png)

The summary table of all functional imaging/recording methods:

| Method | Spatial Resolution | Temporal Resolution | Invasive? | Human Use? | Coverage |
|--------|-------------------|--------------------:|-----------|------------|----------|
| **fMRI** | ~1-3 mm | ~seconds | No | Yes | Whole brain |
| **EEG** | ~centimeters | ~milliseconds | No | Yes | Scalp surface (cortex) |
| **ECoG** | ~millimeters | ~milliseconds | Clinical need | Yes (clinical) | Partial cortex |
| **Single-unit** | Single cell | ~milliseconds | Yes | Research only | Local region |
| **Neuropixels** | Single cell x hundreds | ~milliseconds | Yes | Research + early clinical | Multiple regions |
| **Ca2+ imaging** | Single cell + dendrite | ~100 ms | Yes (animals) | Not yet available | Hundreds to thousands of neurons |

The fundamental tradeoffs: **high spatial resolution** generally requires **invasive procedures**; **human compatibility** usually means sacrificing spatial resolution or coverage. No single method excels on all dimensions — this is why neuroscientists use **converging evidence** from multiple methods to build a complete picture.

> [!example] Multi-Method Language Study
> To study how the brain processes language, you might use fMRI for whole-brain mapping (which regions activate?), EEG for millisecond timing (when does processing happen?), and ECoG in epilepsy patients for both spatial and temporal precision in specific cortical patches. Each method fills in a different piece of the puzzle that the others cannot provide.

**Related concepts**: [[Spatial Resolution]] [[Temporal Resolution]] [[Methodology]] [[Converging Evidence]]

---

### 11. Correlation, Necessity, and Sufficiency

> [!slides]- Slides 29-30
> ![Slide 29](images/lec18/slide-29.png)
> ![Slide 30](images/lec18/slide-30.png)

Establishing a causal brain-behavior relationship requires three levels of evidence:

1. **Correlation**: A and B co-occur. Example: fMRI shows the **Fusiform Face Area (FFA)** activates during face viewing — FFA activity *correlates with* face processing.

2. **Necessity**: Without A, B does not happen. Example: Lesion or inhibition — remove/disrupt region X, behavior Y is lost, so X is *necessary* for Y.

3. **Sufficiency**: Whenever A occurs, B happens. Example: Stimulation — activate circuit X, behavior Y occurs, so X is *sufficient* for Y.

**Complete causal evidence** requires demonstrating both necessity and sufficiency. Most methods can only establish one.

> [!example] Motor Cortex: Necessity + Sufficiency
> Is the motor cortex *necessary* for voluntary movement? If you lesion it, the patient cannot move the contralateral side — yes, it is necessary. Is it *sufficient*? If you stimulate it with an electrode, the contralateral muscles twitch — yes, it is sufficient. For many other brain-behavior relationships, we have correlation but not both necessity and sufficiency, which is why the field keeps developing new tools.

**Related concepts**: [[Causal Inference]] [[Lesion Studies]] [[Brain Stimulation]] [[fMRI]]

---

### 12. Lesion Studies and TMS

> [!slides]- Slides 31-32
> ![Slide 31](images/lec18/slide-31.png)
> ![Slide 32](images/lec18/slide-32.png)

**Lesion studies** are the original causal approach: observing behavioral changes after brain damage (accidents, stroke, surgery) to infer regional function. Classic examples: Phineas Gage's frontal lobe damage causing personality change; Broca's patient with left frontal damage causing aphasia. Limitation: lesions are **permanent, imprecise (messy)**, often affecting multiple regions and pathways.

**TMS (Transcranial Magnetic Stimulation)** is an elegant modern alternative:
- Rapidly changing magnetic field induces electrical current in underlying cortex, **briefly disrupting a ~1-2 cm patch**
- **Easily reversible** — effects are transient
- Can be used on **healthy participants** — no need to wait for accidental damage
- **High temporal resolution** — can precisely time the disruption
- Clinical uses: treatment-resistant **OCD** and **smoking cessation**; promising for chronic pain, anxiety, PTSD
- Limitation: can only reach **surface cortex** — deep structures are inaccessible

> [!example] TMS Temporal Precision
> Want to test whether the visual cortex is necessary for conscious visual perception at 100 ms after stimulus onset? With TMS, you can show a participant a brief visual stimulus, then deliver a TMS pulse to the visual cortex at exactly 100 ms — if the participant can no longer report seeing the stimulus, you have demonstrated necessity with precise temporal control. Try doing that with a lesion study — impossible, because lesions are permanent and do not have millisecond timing.

**Related concepts**: [[Necessity]] [[Cortical Disruption]] [[Broca]] [[Phineas Gage]] [[Clinical Neuromodulation]]

---

### 13. DBS: Deep Brain Stimulation

> [!slides]- Slide 33
> ![Slide 33](images/lec18/slide-33.png)

**DBS (Deep Brain Stimulation)** uses surgically implanted electrodes to deliver **continuous electrical stimulation** to deep brain structures:

- Most established application: **Parkinson's tremor** — stimulating the subthalamic nucleus dramatically reduces tremor
- Also used for **depression**, **epilepsy**, **OCD**
- Establishes **sufficiency** — stimulating region X leads to behavior Y changing
- Limitation: stimulation is **blunt** — current affects all cells and fibers nearby without cell-type specificity

> [!example] Parkinson's DBS On/Off
> A Parkinson's patient with severe tremor has DBS electrodes implanted in the subthalamic nucleus. When the device is turned on, the tremor stops almost immediately. When turned off, the tremor returns within seconds. This dramatic on/off demonstration shows that stimulating this deep structure is *sufficient* to suppress tremor — but the mechanism is blunt, as the electrode stimulates everything in its vicinity, which is why side effects (mood changes, speech difficulties) can occur.

**Related concepts**: [[Parkinson's Disease]] [[Sufficiency]] [[Subthalamic Nucleus]] [[Neuromodulation]]

---

### 14. Optogenetics: Light-Controlled Neural Activity

> [!slides]- Slides 34-38
> ![Slide 34](images/lec18/slide-34.png)
> ![Slide 35](images/lec18/slide-35.png)
> ![Slide 36](images/lec18/slide-36.png)
> ![Slide 37](images/lec18/slide-37.png)
> ![Slide 38](images/lec18/slide-38.png)

**Optogenetics** is the most revolutionary neuroscience technique of the past two decades, combining **genetics + optics + neuroscience**:

**Principle**:
1. Introduce **light-sensitive proteins (opsins / channelrhodopsin)** into genetically defined neurons via **viral vectors** or transgenic animals
2. Implant a **fiber optic cable** into the target brain area
3. Deliver specific wavelength of light, **channelrhodopsin opens**, ions (Na+, Ca2+) flow in, neuron activates
4. Light off, channel closes, neuron returns to resting state

**Revolutionary advantages**:
- **Millisecond-precision control**
- **Cell-type specificity** — only activates neurons expressing the opsin
- Can establish both **necessity and sufficiency** — use excitatory opsins (channelrhodopsin) for sufficiency, inhibitory opsins (halorhodopsin) for necessity

**Limitations**: Highly invasive (genetic manipulation + fiber implant); currently mainly in **animal research**; not yet routine in humans.

**Demo experiment**: Photostimulation of the mouse **BNST (bed nucleus of the stria terminalis)** to **LH (lateral hypothalamus)** pathway immediately evokes feeding behavior. Light on = eating starts; light off = eating stops. This demonstrates **sufficiency** of this pathway for feeding.

> [!example] Optogenetics vs DBS Analogy
> Compare optogenetics to DBS: both can stimulate neurons. But DBS is like using a megaphone in a crowded room — everyone nearby hears it (all cell types are stimulated). Optogenetics is like calling one specific person's phone — only that person (cell type) responds. This cell-type specificity is what makes optogenetics so powerful for dissecting neural circuits.

**Related concepts**: [[Channelrhodopsin]] [[Viral Vector]] [[Causal Manipulation]] [[Feeding Behavior]] [[Cell-Type Specificity]]

---

### 15. Methods Comparison: Causal Manipulation

> [!slides]- Slide 39
> ![Slide 39](images/lec18/slide-39.png)

Summary of all causal manipulation methods:

| Method | Mechanism | Spatial Precision | Causal Claim | Human Use? |
|--------|-----------|-------------------|--------------|------------|
| **Lesion studies** | Natural/surgical damage | Region-level (~cm) | Necessity (messy, permanent) | Yes (incidental) |
| **TMS** | Magnetic field disrupts cortex | ~1-2 cm | Necessity (clean, reversible) | Yes |
| **DBS** | Implanted electrode stimulation | mm-cm | Sufficiency (blunt) | Yes (clinical) |
| **Optogenetics** | Light-controlled ion channels, cell-type specific | Cell-type level | Necessity + Sufficiency | Animals; future humans |

**Optogenetics** is the only tool that can establish both necessity and sufficiency with cell-type specificity — but it is limited to animals. **TMS** is the cleanest reversible causal tool for human research but is limited to surface cortex. **DBS** reaches deep structures in humans but is blunt and invasive. **Lesion studies** provide causal evidence but are messy and permanent. The ideal neuroscience toolkit combines multiple methods for converging evidence.

> [!example] Multi-Method Fear Study
> To fully understand the neural basis of fear, you might: (1) use fMRI in humans to identify the amygdala as correlated with fear (correlation), (2) study patients with amygdala lesions who show reduced fear (necessity in humans), (3) use TMS on cortical regions connected to amygdala to test their necessity in healthy humans, and (4) use optogenetics in mice to activate specific amygdala cell types and show they are sufficient to produce fear responses. Each method contributes a unique piece of evidence.

**Related concepts**: [[Causal Inference]] [[Optogenetics]] [[TMS]] [[DBS]] [[Converging Evidence]]

---

> [!important] Key Takeaways
> - Marr's three levels of analysis (computation, algorithm, implementation) -- understanding physical implementation alone is insufficient to explain behavior; we also need computational goals and algorithmic strategies
> - Evolution of structural imaging (X-ray to CT to MRI) -- MRI became the gold standard thanks to no radiation and excellent soft tissue contrast
> - EEG has extremely high temporal resolution (~ms) but poor spatial resolution (~cm); fMRI is the opposite -- whole brain coverage and good spatial resolution (~mm) but poor temporal resolution (~s)
> - The BOLD signal is an indirect measure of neural activity -- it reflects blood flow changes with a 4-6 second delay
> - Calcium imaging (GCaMP) detects neural activity indirectly through calcium concentration changes, achieving single-cell resolution, but is limited to animals
> - Correlation vs necessity vs sufficiency -- most imaging methods can only establish correlation; causation requires manipulation experiments
> - Optogenetics is the only tool that can simultaneously demonstrate necessity and sufficiency with cell-type specificity
> - **Key difficulty**: Understanding the physical principles behind each method (MRI magnetic resonance, EEG electrical field attenuation, fMRI BOLD hemodynamics, calcium imaging GCaMP molecular mechanism) and their fundamental limitations

## Questions

- [ ] How does MRI actually generate contrast between gray and white matter at the physical level — what is different about the hydrogen atoms in each tissue type?
- [ ] If fMRI measures blood flow rather than neural activity, could there be situations where neural activity increases but blood flow does not follow — and would fMRI miss this entirely?
- [ ] EEG primarily captures cortical pyramidal neuron activity — what about inhibitory interneurons? Are their signals invisible to EEG?
- [ ] Optogenetics requires genetic modification — what are the ethical and practical barriers to eventually using it in humans?
- [ ] Could combining EEG (high temporal resolution) with fMRI (high spatial resolution) simultaneously give us the "best of both worlds," and what are the technical challenges?

---

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec18/slide-01.png)
> ![Slide 02](images/lec18/slide-02.png)
> ![Slide 03](images/lec18/slide-03.png)
> ![Slide 04](images/lec18/slide-04.png)
> ![Slide 05](images/lec18/slide-05.png)
> ![Slide 06](images/lec18/slide-06.png)
> ![Slide 07](images/lec18/slide-07.png)
> ![Slide 08](images/lec18/slide-08.png)
> ![Slide 09](images/lec18/slide-09.png)
> ![Slide 10](images/lec18/slide-10.png)
> ![Slide 11](images/lec18/slide-11.png)
> ![Slide 12](images/lec18/slide-12.png)
> ![Slide 13](images/lec18/slide-13.png)
> ![Slide 14](images/lec18/slide-14.png)
> ![Slide 15](images/lec18/slide-15.png)
> ![Slide 16](images/lec18/slide-16.png)
> ![Slide 17](images/lec18/slide-17.png)
> ![Slide 18](images/lec18/slide-18.png)
> ![Slide 19](images/lec18/slide-19.png)
> ![Slide 20](images/lec18/slide-20.png)
> ![Slide 21](images/lec18/slide-21.png)
> ![Slide 22](images/lec18/slide-22.png)
> ![Slide 23](images/lec18/slide-23.png)
> ![Slide 24](images/lec18/slide-24.png)
> ![Slide 25](images/lec18/slide-25.png)
> ![Slide 26](images/lec18/slide-26.png)
> ![Slide 27](images/lec18/slide-27.png)
> ![Slide 28](images/lec18/slide-28.png)
> ![Slide 29](images/lec18/slide-29.png)
> ![Slide 30](images/lec18/slide-30.png)
> ![Slide 31](images/lec18/slide-31.png)
> ![Slide 32](images/lec18/slide-32.png)
> ![Slide 33](images/lec18/slide-33.png)
> ![Slide 34](images/lec18/slide-34.png)
> ![Slide 35](images/lec18/slide-35.png)
> ![Slide 36](images/lec18/slide-36.png)
> ![Slide 37](images/lec18/slide-37.png)
> ![Slide 38](images/lec18/slide-38.png)
> ![Slide 39](images/lec18/slide-39.png)
