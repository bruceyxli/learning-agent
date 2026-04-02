---
tags:
  - neuroscience
  - vision
  - visual-cortex
  - plasticity
  - dorsal-ventral
  - ocular-dominance
  - face-recognition
  - blindsight
  - critical-period
  - motion-perception
course: Neuroscience C61
lecture: 13
---

# Lecture 13: Vision 2 — From Code to Perception

## Summary

This lecture continues the vision series, exploring how early visual experience permanently shapes brain circuitry (critical periods, ocular dominance, amblyopia), how visual information diverges into two processing streams after V1 (dorsal "where" and ventral "what" pathways), the specialized neural machinery for face processing (fusiform face area, prosopagnosia), and the remarkable phenomenon of blindsight — vision without conscious awareness after V1 damage.

---

## Key Concepts

---

### 1. Binocular Vision and Depth Perception

> [!slides]- Slides 4-5
> ![Slide 4](images/lec13/slide-04.png)
> ![Slide 5](images/lec13/slide-05.png)

Your two eyes are separated by ~6cm, so each gets a slightly different view of the world. The brain computes the difference between these two views — this is called **binocular disparity**. Large disparity = nearby object; small disparity = distant object. From this computation, the brain generates **stereopsis** — true 3D depth perception from two 2D images. This process requires the brain to combine input from both eyes.

> [!example] Finger Disparity
> Hold a finger close to your face and alternately close each eye — the finger seems to "jump" left and right (large disparity). Now look at a distant mountain and do the same — it barely moves (small disparity). Your brain uses exactly this difference to compute depth in real time, effortlessly.

**Related concepts**: [[Visual Cortex]] [[V1]] [[Depth Perception]]

---

### 2. LGN Is Monocular, V1 Is Binocular

> [!slides]- Slides 6-7
> ![Slide 6](images/lec13/slide-06.png)
> ![Slide 7](images/lec13/slide-07.png)

The **LGN is monocular**: its 6 layers alternate between left and right eye input — each neuron responds to only one eye. **V1 is where binocularity emerges**: for the first time in the visual pathway, individual neurons receive and integrate input from BOTH eyes. This convergence is what makes stereopsis possible.

> [!example] Phone Lines Analogy
> Think of the LGN as two separate phone lines — one from the left eye, one from the right — running in parallel but never mixing. V1 is the conference call where both lines are finally merged, allowing the brain to compare and compute depth from the two slightly different images.

**Related concepts**: [[LGN]] [[V1]] [[Stereopsis]] [[Visual Pathway]]

---

### 3. Ocular Dominance and Ocular Dominance Columns

> [!slides]- Slides 8-9
> ![Slide 8](images/lec13/slide-08.png)
> ![Slide 9](images/lec13/slide-09.png)

Most V1 neurons respond to both eyes but with a **preference** for one — this is **ocular dominance**. In normal animals, the distribution is roughly balanced. Neurons are organized in **ocular dominance columns** — alternating columns in V1 that prefer the left or right eye, visible as zebra-stripe patterns when viewed from above. This organization is shaped by **competition** between the two eyes' inputs during development.

> [!example] Classroom Seats
> Imagine a classroom with seats alternating between "Team Left Eye" and "Team Right Eye." In a normal brain, both teams have equal territory. The column organization ensures that the cortex systematically represents both eyes across its surface.

**Related concepts**: [[V1]] [[Cortical Columns]] [[Hubel and Wiesel]] [[Developmental Plasticity]]

---

### 4. Monocular Deprivation and Critical Periods

> [!slides]- Slides 10-12
> ![Slide 10](images/lec13/slide-10.png)
> ![Slide 11](images/lec13/slide-11.png)
> ![Slide 12](images/lec13/slide-12.png)

Hubel & Wiesel's monocular deprivation experiments revealed that early visual experience **permanently** reshapes the brain:

- Suturing one eye shut during the **critical period** in kittens caused a dramatic shift in ocular dominance — nearly all V1 neurons became responsive only to the open eye
- The deprived eye lost its cortical representation; ocular dominance columns restructured (open eye columns expanded, deprived eye columns shrank)
- This demonstrates **competition** between the two eyes' inputs for cortical territory during development
- Changes occur at the **cortex**, not the retina or LGN
- Frogs don't naturally have ocular dominance columns, but transplanting a third eye into a tadpole can induce them — competition creates columnar organization

**Critical period**: This plasticity is only effective during a specific developmental time window. The same manipulation in adults has no effect.

> [!example] Plants and Sunlight
> Think of two plants growing toward sunlight in a small pot. If you shade one plant during its critical growth phase, the other will take over all the space. Even if you remove the shade later, the stunted plant can never reclaim the territory it lost. Similarly, the cortex allocates its "territory" based on which eye provides useful input during the critical period.

**Related concepts**: [[Plasticity]] [[Critical Period]] [[Competition]] [[Hubel and Wiesel]]

---

### 5. Clinical Application: Amblyopia

> [!slides]- Slide 13
> ![Slide 13](images/lec13/slide-13.png)

**Amblyopia** ("lazy eye") is the clinical manifestation of monocular deprivation. **Strabismus** (misaligned eyes) during early development leads to the brain suppressing input from one eye. Treatment involves surgery or **patching the healthy eye** for several hours per day — this forces the brain to use the weaker eye, exploiting the competition mechanism between the eyes for cortical representation. Treatment must occur during the **critical period** — after that window closes, the deficits become largely permanent.

> [!example] Eye Patching
> You've probably seen young children wearing an eye patch — they're not playing pirate! The patch covers their stronger eye to force the brain to pay attention to the weaker one. It's like a coach benching the star player so the backup gets practice time and develops their skills.

**Related concepts**: [[Critical Period]] [[Ocular Dominance]] [[Competition]] [[Strabismus]]

---

### 6. Dorsal and Ventral Visual Streams

> [!slides]- Slides 15-17
> ![Slide 15](images/lec13/slide-15.png)
> ![Slide 16](images/lec13/slide-16.png)
> ![Slide 17](images/lec13/slide-17.png)

After V1 extracts basic features (edges, orientations, motion), visual information diverges into two parallel processing streams:

**Dorsal stream** — the "**Where/How**" pathway:
- V1 → **Parietal cortex**
- Processes: spatial location, motion, guiding real-time action
- "Where is it? What do I do about it?"

**Ventral stream** — the "**What**" pathway:
- V1 → **Inferotemporal cortex (IT)**
- Processes: object identity, shape, faces, meaning
- "What is it?"

Both streams receive the **same input** from V1 but extract fundamentally different information.

> [!example] Goalkeeper Analogy
> Imagine you're a goalkeeper and a soccer ball is flying toward you. Your dorsal stream computes WHERE the ball is and HOW FAST it's moving so you can dive to catch it. Your ventral stream tells you WHAT it is (a ball, not a bird). Both processes happen simultaneously from the same visual input but serve completely different purposes — one guides your action, the other identifies the object.

**Related concepts**: [[V1]] [[Parietal Cortex]] [[Inferotemporal Cortex]] [[Motion Perception]] [[Object Recognition]]

---

### 7. Area MT/V5 and Motion Perception

> [!slides]- Slides 18-20
> ![Slide 18](images/lec13/slide-18.png)
> ![Slide 19](images/lec13/slide-19.png)
> ![Slide 20](images/lec13/slide-20.png)

**Area MT/V5** is a key region in the dorsal stream dedicated to motion processing. MT neurons respond to the **direction and speed of motion** (not shape, color, or identity). MT receives strong input from V1 and direct subcortical routes — it's built for speed.

**Motion coherence** experiments: Dots on a screen move randomly, with a variable percentage moving in the same direction. MT neurons increase firing as coherence increases — they detect signal amidst noise.

> [!example] Crowd Motion
> Imagine standing in a crowd where everyone is milling around randomly (0% coherence). You can't tell if the crowd is "going" anywhere. But if 50% of people start walking north, you'd quickly detect the pattern despite the random walkers. MT neurons do exactly this — they extract global motion direction from noisy inputs.

**Related concepts**: [[Dorsal Pathway]] [[Motion Perception]] [[V1]]

---

### 8. Patient LM: Akinetopsia — A World Without Motion

> [!slides]- Slide 21
> ![Slide 21](images/lec13/slide-21.png)

**Patient LM** had bilateral damage to area MT/V5 following a stroke, resulting in **akinetopsia** — the complete loss of motion perception. Her visual acuity, color vision, and object recognition were all intact. She described the world as "a series of frozen snapshots" — no continuous motion.

This case powerfully demonstrates that motion perception is a **separable, dedicated computation** in the brain — you can lose it specifically while everything else remains intact. It also proves the dorsal stream (MT) and ventral stream are functionally independent.

> [!example] Missing Frames
> Imagine watching a movie where someone randomly deleted every other frame and showed you only still images with gaps. You see a car HERE, then suddenly it's THERE — but you never saw it move. That's what Patient LM's entire visual experience was like, all the time.

**Related concepts**: [[MT V5]] [[Dorsal Pathway]] [[Motion Perception]] [[Double Dissociation]]

---

### 9. Ventral Stream: Building Complexity from Features

> [!slides]- Slides 23-25
> ![Slide 23](images/lec13/slide-23.png)
> ![Slide 24](images/lec13/slide-24.png)
> ![Slide 25](images/lec13/slide-25.png)

The ventral stream builds increasingly complex representations through a **hierarchy**:
- **V1**: Oriented edges (small receptive fields)
- **V2/V4**: Curves, shapes, color combinations (intermediate complexity, medium receptive fields)
- **IT cortex**: Whole objects, categories, faces — **position and size invariant** (large receptive fields covering the entire visual field)

**Patient DF** — bilateral ventral stream damage from carbon monoxide poisoning: Normal visual acuity and color vision, but **absent conscious shape perception** (visual form agnosia). Remarkably, she couldn't tell you which way a mail slot was oriented, but could **correctly post a letter through it** — proving her dorsal stream (action guidance) was intact. This is a classic **double dissociation** between the two streams.

> [!example] Factory Assembly Line
> The ventral stream is like a factory assembly line. Raw materials (edges from V1) are first assembled into components (curves and shapes in V2/V4), then into finished products (recognizable objects in IT cortex). By the end of the line, you don't see "a vertical edge, a curve, and a red patch" — you see "an apple."

**Related concepts**: [[V1]] [[IT Cortex]] [[Object Recognition]] [[Double Dissociation]] [[Visual Hierarchical Processing]]

---

### 10. Visual Agnosia: Apperceptive vs. Associative

> [!slides]- Slide 25
> ![Slide 25](images/lec13/slide-25.png)

Damage to IT cortex impairs object recognition, but the pattern depends on lesion location:

**Apperceptive agnosia**: Cannot assemble features into coherent wholes — unable to copy or match even simple shapes. The brain fails to construct a sensory representation.

**Associative agnosia**: Can see and draw objects accurately but cannot recognize, name, or assign meaning to them. The sensory representation is intact but cannot be linked to meaning, function, or memory.

> [!example] Puzzle Analogy
> Apperceptive agnosia is like having all the puzzle pieces but being unable to fit them together — you can't see the picture. Associative agnosia is like completing the puzzle perfectly but having no idea what the image depicts — "I see it clearly, but I don't know what it is."

**Related concepts**: [[IT Cortex]] [[Object Recognition]] [[Ventral Stream]]

---

### 11. Face Processing and the Fusiform Face Area (FFA)

> [!slides]- Slides 27-29
> ![Slide 27](images/lec13/slide-27.png)
> ![Slide 28](images/lec13/slide-28.png)
> ![Slide 29](images/lec13/slide-29.png)

Faces are among the most special stimulus categories for the visual system:

- Faces are the most important visual category for a social species — reading identity, emotion, intention
- The **Fusiform Face Area (FFA)**: a region in IT cortex that responds preferentially to faces over objects, scenes, or other categories (discovered by Nancy Kanwisher at MIT)
- Faces are processed **holistically**, not feature by feature
- This holistic processing makes faces extremely sensitive to **orientation** — inverted faces are very hard to recognize

The **Thatcher effect** (Obama illusion in the slides): When a face is inverted, you can barely notice that the eyes and mouth have been flipped upside-down. Turn the face right-side up, and the distortion becomes shockingly obvious. This proves face processing depends on holistic configuration, not individual features — inversion disrupts holistic processing.

> [!example] Upside-Down Faces
> Try recognizing your friends from upside-down photos — it's surprisingly difficult, even though you'd recognize their face instantly right-side up. Yet recognizing an upside-down house or car is easy. This asymmetry demonstrates that faces engage a specialized holistic processing mechanism that other objects don't.

**Related concepts**: [[IT Cortex]] [[Face Recognition]] [[Holistic Processing]] [[Nancy Kanwisher]]

---

### 12. Prosopagnosia and Super-Recognizers

> [!slides]- Slides 30-31
> ![Slide 30](images/lec13/slide-30.png)
> ![Slide 31](images/lec13/slide-31.png)

Face recognition ability varies enormously across the population, forming a **spectrum**:

**Prosopagnosia** — one end: Inability to recognize faces despite normal visual acuity. Can see a face but cannot identify whose face it is. May not recognize their own face in a mirror. Can be **acquired** (stroke/brain injury to occipital/temporal regions) or **developmental** (born this way, affects ~2% of people).

**Super-recognizers** — the other end: Top 1-2% of population for face recognition. Essentially never forget a face — can recognize people from brief, partial, or years-old encounters. Can identify individuals from poor-quality CCTV footage. **Real-world application**: London Police actively recruit super-recognizers for crowd surveillance, major event security, and cold case identification.

> [!example] Party Recognition
> Imagine attending a large party where you briefly meet 100 people. A person with prosopagnosia might not recognize ANY of them the next day, even close friends. A super-recognizer might remember every single face and recognize them years later in a completely different context — even from a blurry photo.

**Related concepts**: [[FFA]] [[Face Recognition]] [[Individual Differences]]

---

### 13. "Jennifer Aniston Neuron" — Concept Cells in the Hippocampus

> [!slides]- Slide 32
> ![Slide 32](images/lec13/slide-32.png)

In the hippocampus, researchers discovered remarkably selective **concept cells**. Recording from individual neurons in epilepsy patients (who already had electrodes implanted for treatment), they found neurons that responded ONLY to images of a specific person — e.g., one neuron fired strongly to various photos of Jennifer Aniston but not to Brad Pitt or other faces. The same neuron even responded to her written name — indicating it encodes a **concept**, not just visual features. Similar neurons were found for other specific individuals and landmarks.

> [!example] Neural File
> It's as if your brain has a tiny "file" for each important person or concept you know, represented by a single neuron (or small group). When you encounter Jennifer Aniston — whether seeing her face, reading her name, or hearing about her — that specific neural "file" activates. This bridges the gap between visual perception and semantic memory.

**Related concepts**: [[Hippocampus]] [[Concept Representation]] [[Face Recognition]] [[Memory]]

---

### 14. Blindsight: Vision Without Visual Cortex

> [!slides]- Slides 34-35
> ![Slide 34](images/lec13/slide-34.png)
> ![Slide 35](images/lec13/slide-35.png)

**Blindsight** is one of the most fascinating phenomena in neuroscience:

Damage to V1 (usually from stroke) creates a **scotoma** — a blind patch where the patient reports seeing nothing. Standard exams confirm: flash a light in the scotoma → patient says "nothing."

But when **forced to guess** (forced-choice paradigm), blindsight patients perform at **~90% accuracy** on visual tasks — despite reporting no vision! They can:
- **Localize** where a light is and point to it accurately
- **Identify** the direction of motion
- **Detect** emotional expressions on faces
- **Navigate** around obstacles — then deny having seen them

**Explanation**: Visual signals reach the brain through multiple pathways, not just via V1. **Subcortical pathways** (e.g., through the superior colliculus) can process visual information and guide behavior without V1. V1 damage eliminates **conscious visual experience**, but subcortical routes remain intact. This reveals a profound dissociation: **conscious perception and visually guided behavior can be separated**.

> [!example] Building Analogy
> Imagine a building with a main entrance (V1) and a back door (subcortical pathways). If you brick up the main entrance, people (visual information) can still get in through the back door — but the receptionist at the front desk (conscious awareness) doesn't know anyone came in. The person is in the building (guiding behavior), but the front desk has no record (no conscious experience). That's blindsight.

**Related concepts**: [[V1]] [[Superior Colliculus]] [[Consciousness]] [[Subcortical Pathways]] [[Scotoma]]

---

## Key Takeaways

> [!important] Key Points
> 1. **Binocularity emerges in V1**: LGN layers are monocular; V1 is the first area where inputs from both eyes converge, enabling stereopsis
> 2. **Ocular dominance columns**: Alternating columns in V1 preferring left vs. right eye; shaped by competition during development
> 3. **Critical period + competition**: Monocular deprivation during the critical period dramatically shifts ocular dominance; the two eyes compete for cortical territory
> 4. **Amblyopia**: Clinical application of competition — treat by patching the strong eye during the critical period
> 5. **Two visual streams**: Dorsal (V1 → parietal, "where/how") vs. Ventral (V1 → IT, "what") — same V1 input, different information
> 6. **MT/V5 = motion**: Dedicated area for motion direction/speed; damage causes akinetopsia (Patient LM — "frozen snapshots")
> 7. **Ventral stream hierarchy**: V1 (edges) → V2/V4 (shapes) → IT (objects/faces) — increasing abstraction, increasing receptive field size, position/size invariance
> 8. **Double dissociation**: Patient LM (dorsal damage, no motion but intact object recognition) vs. Patient DF (ventral damage, no shape perception but intact action guidance) — proves the two streams are functionally independent
> 9. **FFA and holistic face processing**: Faces processed holistically, not feature-by-feature; Thatcher effect demonstrates this; prosopagnosia vs. super-recognizers show the spectrum
> 10. **Blindsight**: V1 damage eliminates conscious vision but subcortical pathways allow accurate visual behavior — conscious perception and visual guidance are dissociable

> [!warning] Difficult Concepts
> - **Why competition shapes ocular dominance**: Understanding that balanced input from both eyes is needed to maintain balanced cortical representation, and that deprivation during the critical period causes permanent shifts
> - **Double dissociation logic**: Understanding why having Patient LM (damaged dorsal, intact ventral) AND Patient DF (damaged ventral, intact dorsal) together provides stronger evidence than either alone — it proves the streams are truly independent, not just that one is a "weaker version" of the other
> - **Blindsight and consciousness**: Grasping that accurate visual behavior can exist without conscious visual experience — this challenges intuitive notions that "seeing" and "responding to visual information" are the same thing
> - **Holistic vs. featural processing**: Understanding why inversion specifically disrupts face recognition but not object recognition — holistic processing relies on configural relationships that are disrupted by rotation

---

## Questions

- [ ] How exactly does the brain compute binocular disparity? Which specific V1 neurons are involved?
- [ ] Can the critical period for ocular dominance be reopened in adults? Are there any experimental approaches?
- [ ] Do the dorsal and ventral streams ever communicate, or are they truly independent?
- [ ] What are the subcortical pathways in blindsight? How much visual information can they actually process?
- [ ] Are concept cells (like the "Jennifer Aniston neuron") truly single-neuron representations, or do they involve small populations?
- [ ] Why is developmental prosopagnosia so common (~2%)? What's the genetic or neural basis?

---

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec13/slide-01.png)
>
> ![Slide 02](images/lec13/slide-02.png)
>
> ![Slide 03](images/lec13/slide-03.png)
>
> ![Slide 04](images/lec13/slide-04.png)
>
> ![Slide 05](images/lec13/slide-05.png)
>
> ![Slide 06](images/lec13/slide-06.png)
>
> ![Slide 07](images/lec13/slide-07.png)
>
> ![Slide 08](images/lec13/slide-08.png)
>
> ![Slide 09](images/lec13/slide-09.png)
>
> ![Slide 10](images/lec13/slide-10.png)
>
> ![Slide 11](images/lec13/slide-11.png)
>
> ![Slide 12](images/lec13/slide-12.png)
>
> ![Slide 13](images/lec13/slide-13.png)
>
> ![Slide 14](images/lec13/slide-14.png)
>
> ![Slide 15](images/lec13/slide-15.png)
>
> ![Slide 16](images/lec13/slide-16.png)
>
> ![Slide 17](images/lec13/slide-17.png)
>
> ![Slide 18](images/lec13/slide-18.png)
>
> ![Slide 19](images/lec13/slide-19.png)
>
> ![Slide 20](images/lec13/slide-20.png)
>
> ![Slide 21](images/lec13/slide-21.png)
>
> ![Slide 22](images/lec13/slide-22.png)
>
> ![Slide 23](images/lec13/slide-23.png)
>
> ![Slide 24](images/lec13/slide-24.png)
>
> ![Slide 25](images/lec13/slide-25.png)
>
> ![Slide 26](images/lec13/slide-26.png)
>
> ![Slide 27](images/lec13/slide-27.png)
>
> ![Slide 28](images/lec13/slide-28.png)
>
> ![Slide 29](images/lec13/slide-29.png)
>
> ![Slide 30](images/lec13/slide-30.png)
>
> ![Slide 31](images/lec13/slide-31.png)
>
> ![Slide 32](images/lec13/slide-32.png)
>
> ![Slide 33](images/lec13/slide-33.png)
>
> ![Slide 34](images/lec13/slide-34.png)
>
> ![Slide 35](images/lec13/slide-35.png)
