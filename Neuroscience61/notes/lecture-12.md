---
tags:
  - neuroscience
  - vision
  - retina
  - photoreceptors
  - phototransduction
  - rods-and-cones
  - receptive-fields
  - V1
  - visual-pathway
  - LGN
  - hubel-wiesel
  - color-vision
course: Neuroscience C61
lecture: 12
---

# Lecture 12: Vision 1 — From Light to Neural Code

## Summary

This lecture introduces vision as the dominant primate sense, emphasizing that vision is an act of **inference**, not passive recording. It traces the complete visual pathway: light enters the eye, is transduced by photoreceptors (rods and cones) in the retina, processed through retinal circuits with center-surround receptive fields, relayed through the LGN (lateral geniculate nucleus) in the thalamus, and finally reaches the primary visual cortex (V1), where neurons exhibit orientation and direction selectivity — a groundbreaking discovery by Hubel & Wiesel (Nobel Prize, 1981).

---

## Key Concepts

---

### 1. Vision: The Dominant Primate Sense

> [!slides]- Slides
> ![Slide 5](images/lec12/slide-05.png)

Humans and most primates are diurnal — we evolved in well-lit environments where vision provides an extraordinary information advantage. No other sense comes close to vision's spatial resolution and bandwidth. About one-third of the cerebral cortex — billions of neurons — is devoted purely to processing visual information. Each eye contains approximately 100 million photoreceptors, comparable to a ~100 megapixel camera.

> [!example] Example
> Think about walking into a crowded intersection like Shibuya Crossing in Tokyo. In a single glance, your visual system identifies hundreds of people, reads signs, tracks moving cars, judges distances, and recognizes faces — all simultaneously and effortlessly. No other sense can deliver this much information this quickly.

**Related**: [[Cerebral Cortex]] [[Photoreceptors]] [[Sensory Systems]]

---

### 2. Vision Is Not a Camera — Vision as Inference

> [!slides]- Slides
> ![Slide 6](images/lec12/slide-06.png)
> ![Slide 8](images/lec12/slide-08.png)
> ![Slide 9](images/lec12/slide-09.png)

This is the central philosophical point of the lecture: **vision is an act of inference, not recording**. A camera faithfully captures what is physically there — no interpretation. Your brain, however, makes approximations of the world using context, prior knowledge, and expectation. Visual illusions powerfully demonstrate this: the slides show objects that appear completely different colors on yellow vs. blue backgrounds, but the actual pixel values at the indicated points are identical. Your brain computes color relative to the surrounding context — it doesn't just read the wavelength. This means what you "see" is a construction, not a direct readout of physical reality.

> [!example] Example
> Think of the famous "dress" illusion (blue/black or white/gold) that went viral — the same physical image on a screen is interpreted as completely different colors by different brains, depending on each person's implicit assumptions about the lighting conditions. Your brain is constantly making educated guesses about the world, not passively photographing it.

**Related**: [[Visual Illusions]] [[Color Constancy]] [[Perception]]

---

### 3. The Eye: Anatomy and Key Structures

> [!slides]- Slides
> ![Slide 15](images/lec12/slide-15.png)
> ![Slide 16](images/lec12/slide-16.png)

The visual pathway begins at the eye. Key structures include:
- **Cornea & Lens**: Focus incoming light onto the retina (like a camera lens)
- **Pupil**: Adjustable aperture controlled by the iris
- **Retina**: Light-sensitive sheet lining the back of the eye where phototransduction happens — this is where light is converted to neural signals
- **Fovea**: High-acuity center with densely packed photoreceptors; enables sharp vision and color vision
- **Optic disc**: Where the optic nerve exits — no photoreceptors here, creating the **blind spot**

The blind spot demo is striking: your brain automatically "fills in" the missing region, so you never notice the gap. This is yet another example of vision as active inference rather than passive recording.

> [!example] Example
> The eye is like a sophisticated camera body: the cornea and lens are the optical system, the iris/pupil is the aperture control, and the retina is the image sensor. But unlike a camera sensor, the retina is also a computer — it doesn't just capture light, it begins processing the image before sending it to the brain.

**Related**: [[Retina]] [[Phototransduction]] [[Blind Spot]] [[Fovea]]

---

### 4. Photoreceptors: Rods and Cones

> [!slides]- Slides
> ![Slide 18](images/lec12/slide-18.png)
> ![Slide 20](images/lec12/slide-20.png)
> ![Slide 22](images/lec12/slide-22.png)

The retina contains two types of photoreceptors:

**Rods**: ~120 million per eye, extremely sensitive to dim light, no color (grayscale only), concentrated in the periphery, absent from the fovea.

**Cones**: ~6 million per eye, require more light (daylight vision), come in three types — S (short/blue, peak ~420nm), M (medium/green, peak ~530nm), L (long/red, peak ~560nm) — densely packed in the fovea, responsible for high acuity and color vision.

Each photoreceptor has an **outer segment** made of membrane disks containing light-sensitive proteins (rhodopsin in rods, cone-opsins in cones), an **inner segment** with basic cellular machinery, and a **synaptic ending**.

> [!example] Example
> This explains why you can see better at night by looking slightly to the side rather than directly at a dim star — rods (which are better in low light) are concentrated in the periphery, not the fovea. Conversely, to read fine text, you must look directly at it because high-acuity cones are packed in the fovea. Also, this is why "everything looks gray at night" — only rods are active in dim light, and rods don't encode color.

**Related**: [[Retina]] [[Rhodopsin]] [[Fovea]] [[Color Vision]]

---

### 5. Phototransduction: Turning Light Into Voltage

> [!slides]- Slides
> ![Slide 23](images/lec12/slide-23.png)

Phototransduction converts photons into voltage changes in four steps:
1. **Photon hits** rhodopsin (rods) or opsin (cones)
2. **Photoreceptor protein changes shape** — structural isomerization
3. **G-protein cascade activates** — massive amplification: 1 photon → thousands of ion channel events
4. **Na+ channels close** → rod/cone **hyperpolarizes** → signal passes forward

Key fact: **ONE PHOTON** is enough to trigger this entire cascade — one of the most sensitive detection systems in biology.

Note the counterintuitive feature: photoreceptors **hyperpolarize** in response to light (not depolarize). In darkness, Na+ channels are open and the cell tonically releases neurotransmitter. Light closes channels → hyperpolarization → reduced transmitter release.

> [!example] Example
> The amplification cascade works like a row of dominoes. One photon tips the first domino (isomerizes rhodopsin), which activates a G-protein that activates many molecules of phosphodiesterase, each of which destroys many molecules of cGMP, each of which was holding open an ion channel. One tiny photon → thousands of channels closing. It's like one match starting a forest fire — a tiny input produces a massive output.

**Related**: [[G-Protein]] [[Ion Channels]] [[Action Potential]] [[Hyperpolarization]]

---

### 6. Color Vision and Trichromacy

> [!slides]- Slides
> ![Slide 24](images/lec12/slide-24.png)
> ![Slide 25](images/lec12/slide-25.png)
> ![Slide 27](images/lec12/slide-27.png)
> ![Slide 28](images/lec12/slide-28.png)

Human eyes detect only a narrow band of the electromagnetic spectrum: ~400-700nm (visible light).

**Trichromatic vision**: Three cone types — S (short, ~420nm/blue), M (medium, ~530nm/green), L (long, ~560nm/red). Color perception comes from downstream visual areas **comparing the ratio of outputs** from all three cone types. Colorblindness usually results from a missing or altered M or L cone.

Fun fact: mantis shrimp have 16 photoreceptor types but are actually **worse** at distinguishing colors than humans! Perception quality depends on the brain's computation, not just receptor number.

**Primary vs. secondary qualities** (John Locke, 1689): Wavelength is a primary quality (objective, measurable). The *experience* of "green" is a secondary quality (subjective, exists only in the mind, unmeasurable by instruments).

**Qualia**: The subjective, felt quality of experience. You can know everything about bat echolocation — every neuron, every circuit — and still not know what it *feels like* from the inside. That inner felt quality is a quale.

> [!example] Example
> Imagine you and a friend look at the same red apple. The light reflecting off the apple has the same wavelength (~700nm) hitting both your retinas. But you can never know if the subjective experience of "red" in your friend's mind is the same as yours. Maybe what they experience as "red" is what you would call "blue" — there's no way to compare subjective experiences directly. That's the problem of qualia.

**Related**: [[Electromagnetic Spectrum]] [[Colorblindness]] [[Philosophy]] [[Consciousness]]

---

### 7. Layered Structure of the Retina

> [!slides]- Slides
> ![Slide 17](images/lec12/slide-17.png)
> ![Slide 29](images/lec12/slide-29.png)

The retina is not just a sensor — it's a **multi-layered neural circuit**, actually part of the brain (developmentally, it buds out from the forebrain). Three main cell layers (outer to inner):
1. **Photoreceptors**: Rods and cones — farthest from the light (light must pass through all other layers first!)
2. **Bipolar cells**: Intermediate layer connecting photoreceptors to ganglion cells
3. **Retinal Ganglion Cells (RGCs)**: Innermost layer — their axons bundle together to form the **optic nerve**

Critical signal-type transition: Photoreceptors and bipolar cells use **analog/graded potentials** (cells are small enough). RGCs use **digital/action potentials** because their axons must travel long distances to the brain.

> [!example] Example
> It's like the difference between a whisper chain and a telephone call. In a small room (short distances within the retina), you can whisper (graded potentials). But to send a message across town (from the eye to the brain via the optic nerve), you need a telephone (action potentials) — a signal that doesn't degrade with distance.

**Related**: [[Action Potential]] [[Graded Potential]] [[Optic Nerve]] [[Cajal]]

---

### 8. Receptive Fields

> [!slides]- Slides
> ![Slide 30](images/lec12/slide-30.png)
> ![Slide 32](images/lec12/slide-32.png)

A **receptive field** is the region of space that, when stimulated, changes a neuron's firing rate. This is a fundamental organizing principle across ALL sensory systems (touch, taste, vision, etc.).

**RGC center-surround receptive fields**:
- **ON-center cells**: Light in center → excitation (more spikes); light in surround → inhibition (fewer spikes)
- **OFF-center cells**: Light in center → inhibition; light in surround → excitation

Function: **contrast detection**! Uniform illumination across the entire receptive field produces a weak response (center and surround cancel). Maximum response occurs when center and surround are differentially illuminated (e.g., bright spot on dark background). This means the retina is already computing **edges and contrast**, not absolute brightness — computation begins in the eye itself!

> [!example] Example
> Imagine you're trying to find a black cat on a black couch — very difficult because there's no contrast. But a black cat on a white couch is instantly visible. Your retinal ganglion cells are basically "edge detectors" — they respond most strongly where brightness changes, not where brightness is uniform. This is remarkably similar to edge-detection filters in computer vision (like Sobel filters or the first layers of convolutional neural networks).

**Related**: [[Retinal Ganglion Cells]] [[Contrast]] [[Edge Detection]] [[Convolutional Neural Networks]]

---

### 9. Contralateral Connectivity & the Optic Chiasm

> [!slides]- Slides
> ![Slide 34](images/lec12/slide-34.png)

Visual information follows a key principle: **contralateral organization** — each hemisphere processes visual information from the opposite side of the visual field.

At the **optic chiasm**, axons from the **nasal retina** of each eye cross to the opposite hemisphere, while axons from the **temporal retina** stay on the same side. Result: left visual field → right hemisphere; right visual field → left hemisphere.

This contralateral organization is a general principle of the nervous system — the same pattern is seen in the motor system and somatosensory system.

> [!example] Example
> If a person has a stroke damaging the right visual cortex, they will lose vision in the **left** visual field of BOTH eyes (not lose vision in the left eye). This is because the right visual cortex processes the left visual field from both eyes. Understanding this anatomy is essential for diagnosing neurological lesions in clinical medicine.

**Related**: [[Optic Nerve]] [[Optic Chiasm]] [[Cerebral Hemispheres]] [[Contralateral Control]]

---

### 10. Lateral Geniculate Nucleus (LGN)

> [!slides]- Slides
> ![Slide 35](images/lec12/slide-35.png)
> ![Slide 37](images/lec12/slide-37.png)

The **Lateral Geniculate Nucleus (LGN)** in the thalamus is the relay station between retina and visual cortex.

Key features:
- **6-layered structure**: Each layer receives input from only ONE eye (not both)
- **Two pathways**: Magnocellular (M) for motion/depth; Parvocellular (P) for color/fine detail
- LGN receptive fields look just like RGC receptive fields (center-surround)
- LGN primarily functions as a **gate** that modulates information flow to V1 based on attentional state, arousal, sleep, etc. — it doesn't dramatically transform the visual signal

> [!example] Example
> Think of the LGN as a security checkpoint at an airport. The information (passengers/visual signals) passes through largely unchanged, but the checkpoint can speed up or slow down the flow based on conditions (heightened security = less attention; normal flow = focused attention). During sleep, the LGN largely blocks visual input from reaching the cortex, which is why you don't "see" the room while sleeping even though your eyes may be processing light.

**Related**: [[Thalamus]] [[Attention]] [[Visual Pathway]] [[Center-Surround Receptive Fields]]

---

### 11. Primary Visual Cortex (V1) & Retinotopic Map

> [!slides]- Slides
> ![Slide 38](images/lec12/slide-38.png)
> ![Slide 39](images/lec12/slide-39.png)

**Primary Visual Cortex (V1)**, also called striate cortex, is located at the back of the occipital lobe. It contains a **retinotopic map** — an orderly spatial arrangement of neurons that corresponds to spatial positions on the retina. Neighboring points in visual space are processed by neighboring neurons in V1. The foveal representation is disproportionately large (cortical magnification) because the fovea processes the highest-resolution visual information.

> [!example] Example
> The retinotopic map is like a stretched, distorted map of the visual world painted on the back of your brain. The center of your gaze (fovea) gets a huge chunk of the map (like how Manhattan takes up a disproportionately large area on a subway map despite being geographically small), while the visual periphery gets compressed into a smaller area.

**Related**: [[Topographic Map]] [[Sperry Experiment]] [[Occipital Lobe]] [[Cortical Magnification]]

---

### 12. Hubel & Wiesel: Orientation and Direction Selectivity in V1

> [!slides]- Slides
> ![Slide 40](images/lec12/slide-40.png)
> ![Slide 42](images/lec12/slide-42.png)
> ![Slide 43](images/lec12/slide-43.png)

David Hubel and Torsten Wiesel (Nobel Prize 1981) made the most famous discoveries in visual neuroscience.

**Finding 1 — Orientation selectivity**:
V1 neurons respond best NOT to spots of light (like RGCs/LGN), but to **bars or edges at a specific orientation**. Each neuron has a preferred orientation — maximal firing at that angle, decreasing as the bar rotates away, forming a **bell-shaped tuning curve**. A bar perpendicular to the preferred orientation elicits almost no response.

**Finding 2 — Direction selectivity**:
Many V1 neurons also prefer a specific **direction of motion**. A neuron might fire vigorously for a vertical bar moving left-to-right but barely respond to the same bar moving right-to-left.

**Significance**: This reveals a hierarchical transformation — from "spot detectors" (retina/LGN center-surround) to "edge/line detectors" (V1 orientation selectivity). The visual system progressively abstracts from simple features to complex representations. This directly inspired **convolutional neural networks (CNNs)** in deep learning — the first layers of CNNs learn edge/orientation detectors remarkably similar to V1 neurons!

> [!example] Example
> Imagine you have a team of detectives (V1 neurons), each specialized in finding one type of clue. Detective A only cares about vertical lines. Detective B only cares about horizontal lines. Detective C looks for 45-degree diagonals. When they all report their findings simultaneously, a higher-level detective (higher visual areas) can combine their reports to reconstruct the full scene — "there's a vertical edge here, a horizontal edge there, and a diagonal connecting them" = "that's a triangle." This is how the brain builds complex percepts from simple feature detections.

**Related**: [[V1]] [[Tuning Curve]] [[Convolutional Neural Networks]] [[Hierarchical Visual Processing]]

---

## Key Takeaways

> [!important] Key Points
> 1. **Vision is inference, not recording**: Your brain constructs a model of the visual world using context and prior knowledge. Visual illusions prove this — identical physical stimuli can produce different percepts
> 2. **Visual pathway**: Eye (photoreceptors) → Retina (bipolar cells → RGCs) → Optic nerve → LGN (thalamus) → V1 (occipital cortex)
> 3. **Rods vs Cones**: Rods = dim light, grayscale, peripheral; Cones = daylight, color (S/M/L), fovea
> 4. **Phototransduction**: 1 photon → rhodopsin isomerization → G-protein cascade (massive amplification) → Na+ channels close → hyperpolarization
> 5. **Center-surround receptive fields**: RGCs and LGN neurons detect contrast, not absolute brightness — computation begins in the retina
> 6. **Contralateral organization**: Left visual field → right hemisphere (via optic chiasm)
> 7. **LGN = relay + gate**: 6 layers, eye-specific, similar receptive fields to RGCs, gates info flow based on attention/arousal
> 8. **V1 orientation & direction selectivity**: Hubel & Wiesel (Nobel 1981) — V1 neurons respond to edges at specific orientations and motion directions, not just spots. This represents hierarchical feature abstraction
> 9. **Retinotopic map**: Orderly spatial correspondence between retina and V1, with cortical magnification of the fovea

> [!warning] Difficult Concepts
> - **Why photoreceptors hyperpolarize to light** (counterintuitive): In darkness, Na+ channels are open; light closes them. Understanding this requires remembering that the "default" state of photoreceptors is depolarized, and light is the signal that changes this
> - **Center-surround receptive field responses**: Predicting how an ON-center or OFF-center cell will respond to different spatial patterns of light (uniform, small spot, annulus, edge)
> - **Optic chiasm anatomy**: Which fibers cross (nasal) and which stay (temporal), and why a right-hemisphere lesion causes left visual field loss in BOTH eyes
> - **From spots to edges**: Understanding how combining multiple center-surround (circular) receptive fields in a line could produce an elongated, orientation-selective receptive field in V1

---

## Questions

- [ ] How exactly does combining multiple center-surround RGC inputs create an orientation-selective V1 neuron? What's the wiring diagram?
- [ ] If the LGN doesn't significantly transform the signal (still center-surround), why does the visual pathway go through it instead of directly from retina to cortex?
- [ ] Do all V1 neurons show both orientation AND direction selectivity, or are these different populations (simple cells vs. complex cells)?
- [ ] How does the visual system handle the analog-to-digital transition from bipolar cells to RGCs — what determines the threshold for an RGC to fire an action potential?
- [ ] The mantis shrimp has 16 photoreceptor types but worse color discrimination — what exactly limits their color processing compared to humans?
- [ ] How do CNNs compare to biological V1? Are the learned filters truly similar, or is this an oversimplification?

---

## Slides

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec12/slide-01.png)
>
> ![Slide 02](images/lec12/slide-02.png)
>
> ![Slide 03](images/lec12/slide-03.png)
>
> ![Slide 04](images/lec12/slide-04.png)
>
> ![Slide 05](images/lec12/slide-05.png)
>
> ![Slide 06](images/lec12/slide-06.png)
>
> ![Slide 07](images/lec12/slide-07.png)
>
> ![Slide 08](images/lec12/slide-08.png)
>
> ![Slide 09](images/lec12/slide-09.png)
>
> ![Slide 10](images/lec12/slide-10.png)
>
> ![Slide 11](images/lec12/slide-11.png)
>
> ![Slide 12](images/lec12/slide-12.png)
>
> ![Slide 13](images/lec12/slide-13.png)
>
> ![Slide 14](images/lec12/slide-14.png)
>
> ![Slide 15](images/lec12/slide-15.png)
>
> ![Slide 16](images/lec12/slide-16.png)
>
> ![Slide 17](images/lec12/slide-17.png)
>
> ![Slide 18](images/lec12/slide-18.png)
>
> ![Slide 19](images/lec12/slide-19.png)
>
> ![Slide 20](images/lec12/slide-20.png)
>
> ![Slide 21](images/lec12/slide-21.png)
>
> ![Slide 22](images/lec12/slide-22.png)
>
> ![Slide 23](images/lec12/slide-23.png)
>
> ![Slide 24](images/lec12/slide-24.png)
>
> ![Slide 25](images/lec12/slide-25.png)
>
> ![Slide 26](images/lec12/slide-26.png)
>
> ![Slide 27](images/lec12/slide-27.png)
>
> ![Slide 28](images/lec12/slide-28.png)
>
> ![Slide 29](images/lec12/slide-29.png)
>
> ![Slide 30](images/lec12/slide-30.png)
>
> ![Slide 31](images/lec12/slide-31.png)
>
> ![Slide 32](images/lec12/slide-32.png)
>
> ![Slide 33](images/lec12/slide-33.png)
>
> ![Slide 34](images/lec12/slide-34.png)
>
> ![Slide 35](images/lec12/slide-35.png)
>
> ![Slide 36](images/lec12/slide-36.png)
>
> ![Slide 37](images/lec12/slide-37.png)
>
> ![Slide 38](images/lec12/slide-38.png)
>
> ![Slide 39](images/lec12/slide-39.png)
>
> ![Slide 40](images/lec12/slide-40.png)
>
> ![Slide 41](images/lec12/slide-41.png)
>
> ![Slide 42](images/lec12/slide-42.png)
>
> ![Slide 43](images/lec12/slide-43.png)
