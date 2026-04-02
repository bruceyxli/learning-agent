---
tags:
  - neuroscience
  - sensory-systems
  - transduction
  - sensory-coding
  - vision
  - echolocation
  - electroreception
  - magnetoreception
  - polarized-light
  - animal-senses
course: Neuroscience C61
lecture: 11
---

# Lecture 11: Introduction to Sensory Systems

> Date: 2026-04-02 | Difficulty: ⭐⭐⭐ | Status: 已完成

## Summary

This lecture introduces the fundamental principles of sensory systems, beginning with visual illusions that demonstrate how the brain actively interprets rather than passively records the world. It covers the three stages of sensory processing — molecular transduction, sensory coding, and percept construction — and the basic anatomical plan shared by all sensory systems. The second half surveys the remarkable diversity of animal senses beyond human perception, including ultraviolet and infrared vision, polarized light detection, echolocation, electroreception, and magnetoreception, illustrating how evolution has tuned sensory systems to each species' ecological needs.

---

## Key Concepts

---

### 1. The Brain as an Interpreter, Not a Camera

> [!slides]- Slides 1-7
> ![Slide 1](images/lec11/slide-01.png)
> ![Slide 2](images/lec11/slide-02.png)
> ![Slide 3](images/lec11/slide-03.png)
> ![Slide 4](images/lec11/slide-04.png)
> ![Slide 5](images/lec11/slide-05.png)
> ![Slide 6](images/lec11/slide-06.png)
> ![Slide 7](images/lec11/slide-07.png)

The lecture opens with a series of striking visual illusions — the **checker shadow illusion** (two squares of identical luminance appear different because the brain compensates for the shadow), the **rotating snakes illusion** (static patterns appear to move due to how the visual system processes contrast edges), the **blue dots illusion**, the **hidden face in coffee beans**, and a **checkerboard illusion**. These are not failures of the visual system but rather demonstrations of a core principle:

**The brain is not a camera that passively reproduces the world. It is an active interpreter that tries to make sense of incoming information.**

A key design principle of sensory systems is **change detection** (变化检测): things that are changing in the world — in time or space — are usually the most important and informative. Sensory systems are therefore optimized to **enhance the detection of change** rather than faithfully represent static, unchanging features. This explains many illusions: the brain exaggerates contrasts, fills in missing information, and prioritizes edges and motion.

> [!example] Checker Shadow Illusion
> In Adelson's checker shadow illusion, squares A and B are physically identical in luminance, but A appears much darker because the brain "knows" that B is in shadow and automatically compensates — brightening B in your perception. This is not a bug; it is a feature that helps you perceive object surfaces consistently despite variable lighting conditions. If the brain did not do this, the same object would appear to change color every time a cloud passed over the sun.

**Related concepts**: [[Visual Illusions]] [[Change Detection]] [[Perception vs Reality]] [[Edge Enhancement]]

---

### 2. Sensory Physiology: Energy to Internal Representation

> [!slides]- Slides 8-9
> ![Slide 8](images/lec11/slide-08.png)
> ![Slide 9](images/lec11/slide-09.png)

The central question of sensory physiology (感觉生理学) is: **How do neural circuits generate internal representations of the external world?**

Stimuli in the environment come as either **forms of energy** — light (electromagnetic radiation), sound (pressure waves), mechanical force (touch) — or **chemicals** — odors (volatile molecules), tastes (dissolved molecules).

Sensory processing involves **three fundamental stages**:

1. **Molecular transduction** (分子转导): Converting energy or chemicals into a voltage change in the sensory cell. This is the initial conversion from the physical world into the language of the nervous system.

2. **Sensory coding** (感觉编码): Converting the analog graded voltage (receptor potential) into a digital train of action potentials. This is the analog-to-digital conversion that allows information to travel long distances through the nervous system.

3. **Construction of a percept** (知觉构建): Integrating multiple stimulus features across brain areas to build a unified conscious perception. Individual neurons respond to fragments — edges, colors, motion — and higher brain areas combine these into coherent objects and scenes.

> [!example] Hearing a Friend's Voice in a Crowd
> When you hear your friend call your name at a noisy party: (1) Sound waves vibrate hair cells in the cochlea, opening ion channels — that is transduction. (2) The hair cells trigger action potentials in auditory nerve fibers — that is coding. (3) Your auditory cortex integrates the pitch, timing, and spectral features to recognize the voice as your friend's — that is percept construction. All three stages happen in a fraction of a second.

**Related concepts**: [[Receptor Potential]] [[Action Potential]] [[Perception]] [[Stimulus Energy]]

---

### 3. Molecular Transduction: From Energy to Voltage

> [!slides]- Slide 10
> ![Slide 10](images/lec11/slide-10.png)

**Molecular transduction** (分子转导) is the very first step: specialized **receptor proteins** (受体蛋白) on **primary sensory cells** convert energy or chemicals into a change in membrane voltage.

Two classic examples illustrate the molecular machinery:

**Vision — Rhodopsin cascade**: Light photons are absorbed by **rhodopsin** (视紫红质) in photoreceptor cells. Rhodopsin activates a G-protein called **transducin** (转导蛋白), which triggers an intracellular signaling cascade that ultimately changes the membrane potential of the photoreceptor. A single photon can be detected because this cascade amplifies the signal enormously.

**Olfaction — Odorant receptor cascade**: An odorant molecule binds to an **olfactory receptor (OR)** on the cilia of an olfactory neuron. The receptor activates a G-protein called **Golf**, which activates **adenylyl cyclase (AC)**, producing **cAMP**. cAMP directly opens **ion channels**, allowing cations to flow in and depolarize the cell.

In both cases, the key principle is **signal amplification** (信号放大) — a tiny external stimulus triggers a cascade that produces a much larger electrical response.

> [!example] Rhodopsin Amplification
> A single photon of light activates one rhodopsin molecule, which activates ~100 transducin molecules, each of which activates a phosphodiesterase that breaks down thousands of cGMP molecules. The result: one photon closes hundreds of ion channels, producing a measurable voltage change. This is why you can see a single candle flame from 30 miles away on a dark night — the amplification cascade in your photoreceptors is extraordinarily sensitive.

**Related concepts**: [[G-Protein Signaling]] [[Rhodopsin]] [[Olfactory Receptors]] [[Signal Amplification]] [[Ion Channels]]

---

### 4. Sensory Encoding: Analog to Digital Conversion

> [!slides]- Slides 11-12
> ![Slide 11](images/lec11/slide-11.png)
> ![Slide 12](images/lec11/slide-12.png)

Once transduction produces a **receptor potential** (感受器电位) — a graded, analog voltage change — the next step is converting this into **action potentials** (动作电位) — the digital, all-or-none signals that the nervous system uses for long-distance communication.

The receptor potential is **graded**: a stronger stimulus produces a larger voltage change. This analog signal is then converted into a **train of action potentials** whose **firing rate** encodes stimulus intensity. A stronger stimulus produces a higher firing rate.

The slide shows a **mechanoreceptor** with a **slowly adapting** response: when a sustained stimulus is applied, the neuron continues to fire (at a rate proportional to stimulus intensity) for the duration of the stimulus.

**Why use a digital code?** Three critical reasons:

1. **Long-distance propagation** (长距离传播): Action potentials can travel meters along axons without degrading, whereas receptor potentials decay within millimeters.
2. **Noise resistance** (抗噪性): Digital all-or-none signals are far less susceptible to corruption by electrical noise than analog graded signals.
3. **Efficiency** (效率): Encoding information in spike timing and rate is metabolically efficient for the brain's communication needs.

> [!example] Telephone Landline vs Walkie-Talkie
> Analog signals are like old landline phones — the further the signal travels, the more static and distortion accumulate. Digital signals are like modern digital radio — the message arrives perfectly clear regardless of distance, because each bit is either 0 or 1. Similarly, a graded receptor potential would degrade over the long distance from your fingertip to your brain (~1 meter), but action potentials are regenerated at each node of Ranvier, arriving at the brain as crisp digital pulses.

**Related concepts**: [[Receptor Potential]] [[Action Potential]] [[Firing Rate Coding]] [[Neural Adaptation]]

---

### 5. Construction of a Percept: From Parts to Whole

> [!slides]- Slide 13
> ![Slide 13](images/lec11/slide-13.png)

The final stage of sensory processing is **percept construction** (知觉构建) — integrating the individual pieces extracted by early sensory areas into a unified, meaningful perception.

The slide shows the **visual processing pathways in the macaque monkey**, which are organized into two major streams:

- **Ventral stream** ("What" pathway / 腹侧通路): V1 → V2 → V3 → V4 → TEO → IT (inferotemporal cortex). This pathway processes **object identity** — what you are looking at (shape, color, face identity).
- **Dorsal stream** ("Where/How" pathway / 背侧通路): V1 → V2 → V3 → MT/MST → VIP/LIP/AIP → FEF/PMd. This pathway processes **spatial location and motion** — where things are and how to interact with them.

A striking example is the **camouflaged horses** image: initially you see only a jumbled pattern, but once your brain constructs the percept, horses pop out of the scene. This demonstrates that perception is an active process of **pattern recognition and integration**, not passive recording.

> [!example] Camouflage Breaking
> Military camouflage works by disrupting the brain's percept construction — it breaks up the outline of a soldier so that the ventral stream cannot group the visual features into a recognizable "person" shape. Once you know where to look, though, the brain rapidly re-groups the features and the person becomes obvious. This is percept construction in action: the raw visual information was always there in V1; it is the higher areas (V4, IT) that succeed or fail at binding it into a coherent object.

**Related concepts**: [[Ventral Stream]] [[Dorsal Stream]] [[Visual Cortex Hierarchy]] [[Object Recognition]] [[Feature Integration]]

---

### 6. Sensory Cell Diversity and the Anatomical Plan

> [!slides]- Slides 14-15
> ![Slide 14](images/lec11/slide-14.png)
> ![Slide 15](images/lec11/slide-15.png)

Different sensory modalities use **specialized sensory cell types** (特化感觉细胞). The lecture presents a grid covering: **vision** (photoreceptors — rods and cones), **smell** (olfactory sensory neurons), **taste** (taste receptor cells), **touch** (mechanoreceptors — Merkel cells, Meissner's corpuscles, etc.), **thermal senses** (thermoreceptors), **pain** (nociceptors), **hearing** (hair cells in the cochlea), **balance** (hair cells in the vestibular system), and **proprioception** (muscle spindles, Golgi tendon organs).

Despite this diversity, all sensory systems (except olfaction) share a **basic anatomical plan** (基本解剖通路):

**Sensory cell → Spinal cord / Brain stem → Thalamus → Cerebral cortex**

The **thalamus** (丘脑) acts as a critical relay station — nearly all sensory information passes through the thalamus before reaching the cortex. The major exception is the **olfactory system** (嗅觉系统), which projects directly from the olfactory bulb to the olfactory cortex, initially bypassing the thalamus. This may reflect the evolutionary antiquity of olfaction.

> [!example] Thalamus as a Relay Switchboard
> Think of the thalamus as the central switchboard of a telephone system. Visual information arrives from the retina and is routed through the lateral geniculate nucleus (LGN) of the thalamus to visual cortex. Auditory information goes through the medial geniculate nucleus (MGN) to auditory cortex. Touch information goes through the ventral posterior nucleus (VPN) to somatosensory cortex. Each modality has its own dedicated thalamic relay — except smell, which has a direct line that skips the switchboard.

**Related concepts**: [[Thalamus]] [[Sensory Relay]] [[Olfactory System]] [[Photoreceptors]] [[Mechanoreceptors]] [[Nociceptors]]

---

### 7. Beyond Human Vision: UV Light and Bee Color Vision

> [!slides]- Slides 16-24
> ![Slide 16](images/lec11/slide-16.png)
> ![Slide 17](images/lec11/slide-17.png)
> ![Slide 18](images/lec11/slide-18.png)
> ![Slide 19](images/lec11/slide-19.png)
> ![Slide 20](images/lec11/slide-20.png)
> ![Slide 21](images/lec11/slide-21.png)
> ![Slide 22](images/lec11/slide-22.png)
> ![Slide 23](images/lec11/slide-23.png)
> ![Slide 24](images/lec11/slide-24.png)

Humans see only a narrow slice of the electromagnetic spectrum (电磁波谱) — roughly **400-700 nm** (visible light). But many animals sense energy well beyond this range.

**Karl von Frisch** (1886-1982) proved that **honeybees can see color**, including **ultraviolet (UV) light** invisible to humans. His elegant experiment: he trained bees to associate food with a **blue card**, then placed the blue card among many shades of gray. If bees were colorblind, they would confuse the blue card with a gray of matching brightness — but they consistently chose the blue card, proving they perceive color. Von Frisch received the **Nobel Prize in 1973** (shared with Konrad Lorenz and Niko Tinbergen) for his discoveries about animal behavior.

When flowers are photographed in **UV light**, they reveal **"honeyguides"** (蜜标) — UV-reflective patterns invisible to humans that direct bees straight to the nectar. This is a co-evolutionary adaptation: flowers evolved UV patterns to attract pollinators, and bees evolved UV vision to find flowers efficiently.

The lecture lists other extraordinary animal senses: **viper thermal (infrared) vision**, **polarized light sensing** (insects, birds), **echolocation** (bats, dolphins), **electroreception** (sharks, platypus), and **geomagnetic field sensing** (birds, sea turtles).

> [!example] Flowers Under UV Photography
> A sunflower looks uniformly yellow to us, but under UV photography, it reveals a striking "bullseye" pattern — the center absorbs UV (appearing dark) while the petals reflect UV (appearing bright). To a bee, this contrast creates an unmistakable landing target pointing straight to the pollen and nectar. We are literally blind to an entire communication channel between flowers and their pollinators.

**Related concepts**: [[Electromagnetic Spectrum]] [[Color Vision]] [[UV Vision]] [[Karl von Frisch]] [[Honeybee Behavior]] [[Co-evolution]]

---

### 8. Infrared Vision: Pit Vipers and Thermal Imaging

> [!slides]- Slides 25-28
> ![Slide 25](images/lec11/slide-25.png)
> ![Slide 26](images/lec11/slide-26.png)
> ![Slide 27](images/lec11/slide-27.png)
> ![Slide 28](images/lec11/slide-28.png)

**Pit vipers** (蝮蛇), including rattlesnakes, can detect **infrared radiation** (红外辐射) — heat emitted by warm-blooded prey — using specialized **pit organs** (颊窝) located between the eye and the nostril on each side of the head.

Each pit organ contains a thin membrane densely packed with **thermoreceptors** that can detect temperature changes as small as **0.003°C**. The two pits work together to provide **triangulation** (三角定位) — by comparing the signal strength in each pit, the snake can locate the precise direction and distance of a warm-blooded animal, even in complete darkness.

This is functionally similar to human-engineered **night vision technology**. The lecture compares two types: **image intensifiers** (which amplify existing visible/near-IR light — the green-tinted devices used by military) and **thermal imaging / infrared cameras** (which detect heat radiation, like the pit viper does). The snake's pit organ is essentially a biological thermal camera that evolved millions of years before humans invented the technology.

> [!example] Rattlesnake Hunting at Night
> A rattlesnake lies coiled beside a desert trail on a moonless night. A mouse runs past. The snake cannot see it (too dark for its eyes), but the pit organs detect the mouse's body heat as a "thermal image" — a warm blob moving against the cool background. The bilateral pits allow triangulation: the signal is slightly stronger in the left pit, so the mouse is to the left. The snake strikes with lethal accuracy — all without a single photon of visible light.

**Related concepts**: [[Infrared Radiation]] [[Thermoreception]] [[Pit Organs]] [[Triangulation]] [[Night Vision Technology]]

---

### 9. Polarized Light Detection and Navigation

> [!slides]- Slides 29-34
> ![Slide 29](images/lec11/slide-29.png)
> ![Slide 30](images/lec11/slide-30.png)
> ![Slide 31](images/lec11/slide-31.png)
> ![Slide 32](images/lec11/slide-32.png)
> ![Slide 33](images/lec11/slide-33.png)
> ![Slide 34](images/lec11/slide-34.png)

**Light polarization** (光偏振): Sunlight oscillates in all planes, but when it bounces off air molecules (Rayleigh scattering), it becomes partially **polarized** — oscillating preferentially in one plane. The **pattern of polarization across the sky** depends on the sun's position, creating an invisible compass visible only to animals with the right photoreceptors.

Many animals exploit this for **navigation** (导航):
- **Honeybees** use polarized skylight to communicate food source directions via their waggle dance, even on partly cloudy days when the sun is not directly visible
- **Desert ants** (Cataglyphis) navigate vast featureless deserts using polarization patterns to maintain a straight path back to their nest
- **Beetles** (dung beetles) roll dung balls in straight lines using polarized moonlight
- **Birds** use polarization cues during migration

Humans are essentially blind to light polarization (though a faint phenomenon called **Haidinger's brush** allows some people to detect it under specific conditions). This represents yet another entire dimension of sensory information that many animals access but we cannot.

> [!example] Desert Ant Path Integration
> A Saharan desert ant (Cataglyphis) leaves its tiny nest hole and wanders over 100 meters in a tortuous path searching for food. When it finds a dead insect, it turns and walks in a nearly straight line directly back to its nest — across featureless sand with no landmarks. How? It uses the polarization pattern of skylight as a compass, combined with step-counting (an internal odometer), to perform **path integration** — continuously computing its position relative to home. Block the ant's view of the sky with a tiny hat, and it is instantly lost.

**Related concepts**: [[Light Polarization]] [[Rayleigh Scattering]] [[Navigation]] [[Path Integration]] [[Waggle Dance]]

---

### 10. Echolocation and Biosonar

> [!slides]- Slides 35-40
> ![Slide 35](images/lec11/slide-35.png)
> ![Slide 36](images/lec11/slide-36.png)
> ![Slide 37](images/lec11/slide-37.png)
> ![Slide 38](images/lec11/slide-38.png)
> ![Slide 39](images/lec11/slide-39.png)
> ![Slide 40](images/lec11/slide-40.png)

Human hearing spans approximately **20-20,000 Hz**, but the range of auditory perception across the animal kingdom is vastly broader:
- **Elephants and whales** can detect **infrasound** (<10 Hz / 次声波) — extremely low-frequency vibrations that travel enormous distances through ground or water
- **Bats and dolphins** can detect **ultrasound** (>50,000 Hz / 超声波) — high-frequency sounds used for **echolocation** (回声定位)

**Echolocation (biosonar)** is one of the most sophisticated sensory adaptations in the animal kingdom. The animal emits high-frequency sound pulses and listens for the returning echoes to construct a detailed "acoustic image" of its surroundings — determining the **distance, size, shape, texture, and even movement** of objects.

**Bats** emit ultrasonic clicks or frequency-modulated sweeps from their mouths or noses. As a bat approaches an insect, it increases its pulse rate (the "terminal buzz"), achieving remarkably precise targeting. **Cetaceans** (whales and dolphins) use echolocation underwater, where sound travels ~4.5x faster than in air, making it an ideal sensory medium.

An arms race has evolved: **moths** have evolved simple ears that detect bat echolocation calls. When a moth detects a bat, it performs **evasive maneuvers** — spiraling, diving, or dropping to the ground — dramatically reducing its chance of capture.

> [!example] Bat-Moth Arms Race
> A bat hunting in the dark emits 10-20 ultrasonic pulses per second while searching. When its echo reveals a moth, the bat increases to 200+ pulses per second in a "terminal buzz" for precise targeting. But the moth's tympanic organ detects the bat's calls. If the bat is far away, the moth turns and flies away. If the bat is close (loud signal in both ears), the moth enters a random evasive dive — spiraling unpredictably to avoid the bat's final approach. Some moth species have even evolved the ability to emit their own ultrasonic clicks that "jam" the bat's sonar.

**Related concepts**: [[Echolocation]] [[Ultrasound]] [[Infrasound]] [[Auditory Range]] [[Predator-Prey Coevolution]]

---

### 11. Electroreception: Sharks, Platypus, and Electric Fish

> [!slides]- Slides 41-48
> ![Slide 41](images/lec11/slide-41.png)
> ![Slide 42](images/lec11/slide-42.png)
> ![Slide 43](images/lec11/slide-43.png)
> ![Slide 44](images/lec11/slide-44.png)
> ![Slide 45](images/lec11/slide-45.png)
> ![Slide 46](images/lec11/slide-46.png)
> ![Slide 47](images/lec11/slide-47.png)
> ![Slide 48](images/lec11/slide-48.png)

**Electroreception** (电感受) is the ability to detect electric fields in the environment — a sense that humans completely lack.

**Passive electroreception in sharks**: **Adrianus Kalmijn** conducted elegant experiments showing that sharks can locate prey buried under sand by detecting the **bioelectric fields** (生物电场) generated by living organisms. In his experiment, a shark could find a **flounder buried under sand** even when the flounder was visually and chemically hidden. The shark's head is covered with hundreds of **electroreceptors** (ampullae of Lorenzini / 洛伦齐尼壶腹) — jelly-filled canals that detect voltage gradients as small as **5 nanovolts per centimeter**. A 2018 *Nature* cover paper revealed the **molecular basis** of this sensory discrimination in sharks and skates.

**Platypus electroreception**: The **platypus** (鸭嘴兽) has ~40,000 electroreceptors in its bill, which it uses to detect the bioelectric fields of crustaceans and insect larvae while foraging in murky water with its eyes, ears, and nostrils closed.

**Active electroreception in electric fish**: Some fish generate their own electric fields and detect **distortions** caused by nearby objects:
- **Electrolocation** (电定位): Conductive objects (like another fish) concentrate the field lines, while resistive objects (like a rock) spread them apart. The fish reads these distortions to navigate and find prey in dark, murky water.
- **Electrocommunication** (电通讯): Different species produce **species-specific electric organ discharge (EOD) patterns** — used for species recognition, mate selection, and territorial signaling.

> [!example] Kalmijn's Shark Experiment
> Kalmijn placed a live flounder under sand in a tank with a shark. The shark found it easily. He then placed the flounder in an electrically insulated chamber under the sand — the shark ignored it. Finally, he buried electrodes that mimicked the flounder's bioelectric field — the shark attacked the electrodes. This triple dissociation proved that sharks use electric fields, not smell or vision, to detect buried prey. It was one of the most elegant sensory biology experiments ever conducted.

**Related concepts**: [[Electroreception]] [[Ampullae of Lorenzini]] [[Bioelectric Fields]] [[Electrolocation]] [[Electrocommunication]] [[Platypus]]

---

### 12. Magnetoreception: Navigating by Earth's Magnetic Field

> [!slides]- Slides 49-55
> ![Slide 49](images/lec11/slide-49.png)
> ![Slide 50](images/lec11/slide-50.png)
> ![Slide 51](images/lec11/slide-51.png)
> ![Slide 52](images/lec11/slide-52.png)
> ![Slide 53](images/lec11/slide-53.png)
> ![Slide 54](images/lec11/slide-54.png)
> ![Slide 55](images/lec11/slide-55.png)

**Magnetoreception** (磁感受) — the ability to detect Earth's **geomagnetic field** (地磁场) — is used for long-distance navigation by a remarkable variety of animals: **migratory birds**, **sea turtles**, **salmon**, **honeybees**, and others.

**Homing pigeon experiments** provide the strongest behavioral evidence. Pigeons can find their way home from hundreds of kilometers away even when transported in covered containers. Classic experiments attached **small magnets** to pigeons' heads to disrupt any magnetic sense. The key finding: magnets disrupted navigation **only on overcast days** — when the sun was visible, pigeons navigated normally using their **sun compass** (太阳罗盘) and did not need the magnetic sense. On cloudy days, with the sun hidden, the magnetic compass became essential, and magnets caused the pigeons to fly in random directions.

This reveals that pigeons have **redundant navigation systems** — a sun compass (primary, when available) and a magnetic compass (backup, for overcast conditions). Many animals likely use multiple cues (sun, stars, magnetic field, landmarks) in a hierarchy.

**Fleissner et al. (2007)** discovered clusters of **magnetic iron crystals (magnetite / 磁铁矿)** located near neurons in the **upper beak** of homing pigeons. These iron-containing structures could potentially act as a biological compass needle — when the magnetic field changes orientation, the crystals physically rotate, mechanically stimulating nearby neurons. However, the exact mechanism of magnetoreception remains one of the **great unsolved mysteries** of sensory biology. Alternative hypotheses include **cryptochrome proteins** in the retina that are sensitive to magnetic fields via quantum effects (radical pair mechanism).

> [!example] Sea Turtle Magnetic Map
> Loggerhead sea turtles hatch on beaches in Florida and spend years migrating around the entire North Atlantic gyre — a circular current spanning thousands of kilometers. Remarkably, when researchers exposed hatchlings to artificial magnetic fields matching different locations along the gyre, the turtles swam in the appropriate direction for that location. The turtles appear to have an inherited "magnetic map" — they know where they are and where to go based solely on the local magnetic field signature, without ever having made the journey before. This innate magnetic navigation is one of the most astonishing feats in the animal kingdom.

**Related concepts**: [[Magnetoreception]] [[Geomagnetic Field]] [[Magnetite]] [[Cryptochrome]] [[Animal Navigation]] [[Homing Pigeons]] [[Sun Compass]]

---

> [!important] Key Takeaways
> - The brain is not a camera -- it actively interprets sensory information, optimizing for **change detection** in time and space, which explains many visual illusions
> - Sensory processing involves three stages: **molecular transduction** (energy/chemicals to voltage), **sensory coding** (analog to digital via action potentials), and **percept construction** (integrating features into unified perception)
> - Transduction relies on receptor proteins that trigger **signal amplification cascades** (e.g., rhodopsin/transducin for vision, OR/Golf/cAMP for olfaction)
> - The digital action potential code is superior for long-distance propagation, noise resistance, and efficiency compared to analog graded potentials
> - All sensory systems share a common anatomical plan: sensory cell → brainstem/spinal cord → **thalamus** → cortex; the olfactory system is the notable exception, bypassing the thalamus
> - The visual system processes information along two streams: **ventral ("what")** for object identity and **dorsal ("where/how")** for spatial/motion processing
> - Animals perceive far beyond the human sensory range: **UV vision** (bees), **infrared** (pit vipers), **polarized light** (insects, birds), **echolocation** (bats, dolphins), **electroreception** (sharks, platypus, electric fish), and **magnetoreception** (birds, turtles)
> - **Key difficulty**: Understanding how the same three-stage framework (transduction → coding → percept) applies across all modalities, and appreciating that "exotic" senses like electroreception and magnetoreception follow the same fundamental principles as vision and hearing

## Questions

- [ ] If the brain enhances change detection, how does it handle situations where the absence of change is important (e.g., a predator remaining perfectly still)?
- [ ] Olfaction bypasses the thalamus initially — does this have functional consequences for how smells are processed compared to other senses (e.g., the strong smell-memory connection)?
- [ ] The molecular mechanism of magnetoreception remains unsolved — what evidence supports the magnetite hypothesis vs. the cryptochrome/radical-pair hypothesis, and could both mechanisms coexist in the same animal?
- [ ] Electric fish use active electroreception for both navigation and communication — how does the brain distinguish between self-generated field distortions (electrolocation) and signals from other fish (electrocommunication)?
- [ ] Pit vipers integrate infrared and visual information — do these two modalities converge in the optic tectum, and if so, how is the combined "thermal-visual" map organized?

---

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec11/slide-01.png)
> ![Slide 02](images/lec11/slide-02.png)
> ![Slide 03](images/lec11/slide-03.png)
> ![Slide 04](images/lec11/slide-04.png)
> ![Slide 05](images/lec11/slide-05.png)
> ![Slide 06](images/lec11/slide-06.png)
> ![Slide 07](images/lec11/slide-07.png)
> ![Slide 08](images/lec11/slide-08.png)
> ![Slide 09](images/lec11/slide-09.png)
> ![Slide 10](images/lec11/slide-10.png)
> ![Slide 11](images/lec11/slide-11.png)
> ![Slide 12](images/lec11/slide-12.png)
> ![Slide 13](images/lec11/slide-13.png)
> ![Slide 14](images/lec11/slide-14.png)
> ![Slide 15](images/lec11/slide-15.png)
> ![Slide 16](images/lec11/slide-16.png)
> ![Slide 17](images/lec11/slide-17.png)
> ![Slide 18](images/lec11/slide-18.png)
> ![Slide 19](images/lec11/slide-19.png)
> ![Slide 20](images/lec11/slide-20.png)
> ![Slide 21](images/lec11/slide-21.png)
> ![Slide 22](images/lec11/slide-22.png)
> ![Slide 23](images/lec11/slide-23.png)
> ![Slide 24](images/lec11/slide-24.png)
> ![Slide 25](images/lec11/slide-25.png)
> ![Slide 26](images/lec11/slide-26.png)
> ![Slide 27](images/lec11/slide-27.png)
> ![Slide 28](images/lec11/slide-28.png)
> ![Slide 29](images/lec11/slide-29.png)
> ![Slide 30](images/lec11/slide-30.png)
> ![Slide 31](images/lec11/slide-31.png)
> ![Slide 32](images/lec11/slide-32.png)
> ![Slide 33](images/lec11/slide-33.png)
> ![Slide 34](images/lec11/slide-34.png)
> ![Slide 35](images/lec11/slide-35.png)
> ![Slide 36](images/lec11/slide-36.png)
> ![Slide 37](images/lec11/slide-37.png)
> ![Slide 38](images/lec11/slide-38.png)
> ![Slide 39](images/lec11/slide-39.png)
> ![Slide 40](images/lec11/slide-40.png)
> ![Slide 41](images/lec11/slide-41.png)
> ![Slide 42](images/lec11/slide-42.png)
> ![Slide 43](images/lec11/slide-43.png)
> ![Slide 44](images/lec11/slide-44.png)
> ![Slide 45](images/lec11/slide-45.png)
> ![Slide 46](images/lec11/slide-46.png)
> ![Slide 47](images/lec11/slide-47.png)
> ![Slide 48](images/lec11/slide-48.png)
> ![Slide 49](images/lec11/slide-49.png)
> ![Slide 50](images/lec11/slide-50.png)
> ![Slide 51](images/lec11/slide-51.png)
> ![Slide 52](images/lec11/slide-52.png)
> ![Slide 53](images/lec11/slide-53.png)
> ![Slide 54](images/lec11/slide-54.png)
> ![Slide 55](images/lec11/slide-55.png)
