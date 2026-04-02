---
tags:
  - neuroscience
  - hearing
  - auditory-system
  - cochlea
  - tonotopy
  - hair-cells
  - mechanotransduction
  - sound-localization
  - vestibular-system
  - binaural-hearing
  - cochlear-implant
course: Neuroscience C61
lecture: 16
---

# Lecture 16: Hearing & Audition

## Summary

This lecture covers the auditory system — how sound waves are captured by the ear, decomposed into component frequencies by the cochlea's basilar membrane, transduced into electrical signals by hair cells via mechanotransduction (tip links and K+ channels), relayed through the auditory pathway (cochlear nucleus → inferior colliculus → MGN → auditory cortex) with preserved tonotopy, localized in space using binaural cues (ITD and ILD), how hearing can be lost and restored (hearing aids, cochlear implants), and a brief overview of the vestibular system for balance.

---

## Key Concepts

---

### 1. Why Hearing Matters & Three Fundamental Computations

> [!slides]- Slides 3, 5
> ![Slide 3](images/lec16/slide-03.png)
> ![Slide 5](images/lec16/slide-05.png)

Hearing is critical for survival — detecting a predator behind you, identifying a baby's cry, or localizing a car horn all depend on your auditory system. The system must solve three fundamental computations:

1. **Detection**: Is there a sound? — separating meaningful signals from background noise
2. **Identification**: What is it? — distinguishing speech, music, alarms, etc.
3. **Localization**: Where is it coming from? — determining spatial position of the sound source

These three computations are processed in parallel throughout the auditory pathway.

> [!example] Forest at Night
> Imagine walking through a forest at night. Detection: you hear a twig snap (something vs. silence). Identification: the snap sounds heavy, not like a squirrel — maybe something large. Localization: it came from your left and behind. In milliseconds, your auditory system has given you the information to decide whether to fight, freeze, or flee.

**Related concepts**: [[Sensory Systems]] [[Auditory Cortex]] [[Sound Localization]]

---

### 2. Properties of Sound: Frequency, Amplitude, and Timbre

> [!slides]- Slides 6-8
> ![Slide 6](images/lec16/slide-06.png)
> ![Slide 7](images/lec16/slide-07.png)
> ![Slide 8](images/lec16/slide-08.png)

Sound is a pressure wave in air with three key physical properties:

1. **Frequency = Pitch**: measured in Hz (cycles per second). High frequency = high pitch (flute), low frequency = low pitch (explosion). Humans hear ~20–20,000 Hz.
2. **Amplitude = Loudness**: the height of the wave, measured in decibels (dB).
3. **Timbre = Spectral Fingerprint**: the unique combination of harmonics that makes a piano sound different from a clarinet playing the same note. Each instrument has a distinct overtone signature.

Different animals have vastly different hearing ranges — bats hear well into the ultrasonic range (echolocation), whales span an enormous range, and frogs have narrow ranges tuned to their species' calls.

> [!example] Timbre — Piano vs Guitar
> Think of timbre this way: when you hear middle C on a piano vs. a guitar, they have the same fundamental frequency (261 Hz), but the piano has strong low harmonics while the guitar has a different harmonic recipe. Your auditory system decomposes these frequency components to tell instruments apart — it's like recognizing someone's face by the unique combination of features.

**Related concepts**: [[Wave Physics]] [[Cochlear Frequency Analysis]] [[Basilar Membrane]]

---

### 3. Anatomy of the Ear: Outer, Middle, and Inner Ear

> [!slides]- Slides 10-13
> ![Slide 10](images/lec16/slide-10.png)
> ![Slide 11](images/lec16/slide-11.png)
> ![Slide 12](images/lec16/slide-12.png)
> ![Slide 13](images/lec16/slide-13.png)

The ear has three divisions, each with a distinct role:

**Outer Ear**: The pinna collects and funnels sound, the ear canal directs it inward, and the eardrum (tympanic membrane) vibrates in response to pressure waves.

**Middle Ear**: Contains three tiny ossicles — malleus, incus, and stapes — the smallest bones in the body. They **amplify** sound by ~20x by concentrating the large-area vibration of the eardrum onto the small oval window.

**Inner Ear**: The cochlea is a snail-shaped, fluid-filled structure where hair cells detect fluid movement and convert mechanical vibrations into electrical impulses sent to the brain.

> [!example] Impedance Matching via Ossicles
> The middle ear ossicles work like a lever system combined with area compression. Imagine pressing your whole palm against a table (eardrum) vs. pressing just your fingertip with the same force (oval window) — the pressure per unit area is much greater at the fingertip. This amplification is essential because sound must transition from air (low impedance) to cochlear fluid (high impedance), and without the ossicles, ~99.9% of sound energy would be reflected.

**Related concepts**: [[Mechanotransduction]] [[Hair Cells]] [[Cochlea]]

---

### 4. The Cochlea and Basilar Membrane: Frequency Analysis

> [!slides]- Slides 14-17
> ![Slide 14](images/lec16/slide-14.png)
> ![Slide 15](images/lec16/slide-15.png)
> ![Slide 16](images/lec16/slide-16.png)
> ![Slide 17](images/lec16/slide-17.png)

The cochlea is the auditory system's frequency analyzer. Its key structure is the **basilar membrane**, which performs **tonotopic** frequency decomposition:

- At the **base**: narrow and stiff → resonates at **high frequencies** (~20,000 Hz)
- At the **apex**: wide and flexible → resonates at **low frequencies** (~100-200 Hz)
- Each frequency causes maximal vibration at a specific location along the membrane
- This is essentially a **mechanical Fourier transform** — decomposing complex sounds into frequency components

The **tonotopic map** — spatial representation of frequencies — is preserved all the way from the cochlea through the auditory pathway to the auditory cortex.

> [!example] Basilar Membrane as a Piano
> Think of the basilar membrane like a piano laid out in a spiral. High notes (high frequency) are at the base (stiff end), and low notes (low frequency) are at the apex (floppy end). When a complex sound enters the cochlea — say, a chord with multiple notes — different parts of the basilar membrane vibrate maximally at the corresponding frequencies, effectively separating the chord into its individual notes. Georg von Bekesy won the Nobel Prize in 1961 for demonstrating this traveling wave mechanism.

**Related concepts**: [[Tonotopic Map]] [[Frequency Encoding]] [[Hair Cells]] [[Fourier Transform]]

---

### 5. Hair Cells: Inner vs Outer

> [!slides]- Slides 19-20
> ![Slide 19](images/lec16/slide-19.png)
> ![Slide 20](images/lec16/slide-20.png)

The cochlea contains two types of hair cells with fundamentally different roles:

**Inner Hair Cells (IHCs)**:
- Only ~3,500 per cochlea
- **Primary sensory transducers** — they convert mechanical vibration into neural signals
- Not neurons, but have electrical properties (depolarize and release neurotransmitter)
- Release **glutamate** onto spiral ganglion neurons (SGNs)
- Carry ~95% of auditory information to the brain

**Outer Hair Cells (OHCs)**:
- ~12,000 per cochlea
- Function as **amplifiers** — they enhance low-level sound signals
- Actively change basilar membrane vibration amplitude
- Give the auditory system extraordinary sensitivity to faint sounds

> [!example] Microphones vs Amplifiers
> Think of inner hair cells as the microphones in a recording studio — they capture the sound and convert it to an electrical signal. Outer hair cells are like a built-in amplifier/compressor system that boosts quiet sounds so the microphones can pick them up. Without OHCs, you'd need sounds to be about 40-60 dB louder to hear them. This is why OHC damage (from noise exposure) is so devastating — you lose the amplifier before you lose the microphone.

**Related concepts**: [[Mechanotransduction]] [[Glutamate]] [[Synaptic Transmission]] [[Spiral Ganglion]]

---

### 6. Mechanotransduction: Tip Links and Ion Channels

> [!slides]- Slides 21-22
> ![Slide 21](images/lec16/slide-21.png)
> ![Slide 22](images/lec16/slide-22.png)

Mechanotransduction in hair cells works through **tip links**:

- Microscopic protein cables connecting adjacent cilia tips
- Basilar membrane vibration → cilia bend → tip links stretch → **mechanically gated ion channels open directly**
- This is one of the fastest forms of sensory transduction — no chemical intermediaries!

**Signal cascade**:
1. Tip links pull open → **K+ ions** enter → hair cell **depolarizes**
2. Depolarization → opens **voltage-gated Ca2+ channels** → further depolarization
3. Ca2+ influx triggers **neurotransmitter release** via ribbon synapses
4. Glutamate released onto spiral ganglion neurons → action potentials → brain

The entire apparatus sits within the **organ of Corti** — the sensory epithelium of the cochlea.

> [!example] Mechanical Gating vs Chemical Gating
> Compare this to taste transduction from Lecture 15: salty taste also uses ion channels, but the ions (Na+) passively diffuse through ENaC channels. In the cochlea, the ion channels are mechanically yanked open by physical force on the tip links — like pulling a door open with a rope. This mechanical gating is why hearing can respond to sounds at incredibly high rates (up to 20,000 cycles per second), far faster than any chemical signaling cascade could achieve.

**Related concepts**: [[Ion Channels]] [[Depolarization]] [[Synaptic Transmission]] [[Ribbon Synapses]] [[Potassium Channels]]

---

### 7. Auditory Pathway: From Ear to Brain

> [!slides]- Slides 24-26
> ![Slide 24](images/lec16/slide-24.png)
> ![Slide 25](images/lec16/slide-25.png)
> ![Slide 26](images/lec16/slide-26.png)

The auditory pathway relays signals through multiple stations, with **tonotopy preserved** at each level:

1. **Cochlea**: hair cells → spiral ganglion neurons → cochlear nerve
2. **Cochlear Nucleus** (brainstem): first CNS relay — cochlear nerve projects to dorsal, posteroventral, and anteroventral cochlear nuclei
3. **Inferior Colliculus** (midbrain): integration and relay
4. **Thalamus**: Medial Geniculate Nucleus (MGN)
5. **Auditory Cortex**: Primary auditory cortex (A1) with frequency bands from 500 Hz to 16,000 Hz

The tonotopic map is **conserved throughout the entire pathway** — low frequencies (apex) map to one region, high frequencies (base) map to another, maintaining spatial organization at every level.

> [!example] Tonotopy vs Retinotopy
> This is analogous to the visual system's retinotopic map: just as neighboring points in visual space are represented by neighboring neurons in visual cortex, neighboring frequencies in sound space are represented by neighboring neurons in auditory cortex. If you could place an electrode array across A1 and play a rising tone from low to high, you'd see a wave of neural activity sweep across the cortex in an orderly fashion.

**Related concepts**: [[Thalamus]] [[Auditory Cortex]] [[Tonotopic Map]] [[Brainstem]] [[Retinotopic Map]]

---

### 8. Music and the Brain

> [!slides]- Slide 27
> ![Slide 27](images/lec16/slide-27.png)

Music processing engages a remarkably wide network of brain regions, far beyond just auditory cortex:

- **Auditory Cortex**: pitch, rhythm, timbre analysis
- **Motor Cortex**: beat perception, playing instruments
- **Sensory Cortex**: tactile feedback from instruments
- **Prefrontal Cortex**: musical expectations, structural analysis
- **Hippocampus**: musical memory
- **Visual Cortex**: reading sheet music, watching performance
- **Cerebellum**: rhythm and timing coordination
- **Nucleus Accumbens / Amygdala**: emotional response, pleasure from music

Music is truly a whole-brain activity — which is why music therapy can be effective for various neurological conditions.

> [!example] Musical Chills and Dopamine
> When you get "chills" from a beautiful piece of music, that's your nucleus accumbens releasing dopamine — the same reward circuit activated by food, social connection, and other pleasurable stimuli. Music is one of the few activities that simultaneously engages sensory, motor, emotional, and cognitive brain regions, which is why Alzheimer's patients who can barely speak can often still sing familiar songs — the musical memory network is distributed and resilient.

**Related concepts**: [[Dopamine]] [[Reward Circuit]] [[Hippocampus]] [[Cerebellum]]

---

### 9. Sound Localization: Binaural Hearing

> [!slides]- Slides 29-32
> ![Slide 29](images/lec16/slide-29.png)
> ![Slide 30](images/lec16/slide-30.png)
> ![Slide 31](images/lec16/slide-31.png)
> ![Slide 32](images/lec16/slide-32.png)

One ear gives you frequency, intensity, and timing information, but you need **both ears (binaural hearing)** for sound localization. The brain uses two primary cues:

**1. ITD — Interaural Time Difference**:
- The **time difference** between sound arriving at the two ears
- Source directly ahead → zero difference
- Source to one side → near ear receives sound first, up to **~1 ms** maximum delay
- Best for localizing **low-frequency sounds**

**2. ILD — Interaural Level Difference**:
- The **intensity difference** between the two ears
- The head creates an **acoustic shadow** — the far ear receives reduced intensity
- Best for localizing **high-frequency sounds** (short wavelengths are more easily blocked by the head)

The brain integrates both ITD and ILD cues to precisely localize sound sources.

> [!example] How Stereo Headphones Trick Your Brain
> If someone claps to your right, the sound reaches your right ear perhaps 0.5 ms before your left ear (ITD), and is slightly louder in your right ear because your head blocks some of the sound going to the left ear (ILD). Your brainstem circuits (especially the superior olivary complex) compute these tiny differences with astonishing precision. This is also why stereo headphones can create the illusion of spatial sound — by artificially manipulating ITD and ILD between the left and right channels.

**Related concepts**: [[Binaural Hearing]] [[Brainstem]] [[Superior Olivary Complex]] [[Acoustic Shadow]]

---

### 10. Praying Mantis: The One-Eared Animal

> [!slides]- Slide 33
> ![Slide 33](images/lec16/slide-33.png)

The praying mantis is the only known animal with a **single ear**, located on its thorax:
- Detects bat ultrasonic pulses at 25-45 kHz
- Does NOT need to localize the source — it only needs to know "a bat is nearby" (detection only, no localization)
- Upon detecting a bat signal, it performs evasive flight maneuvers
- Communicates via pheromones, so hearing is not needed for social communication

This beautifully illustrates that the complexity of an auditory system is shaped by an animal's **ecological demands**.

> [!example] Smoke Detector vs Thermal Camera
> The mantis is the exception that proves the rule of binaural hearing. Since it only needs to solve the detection problem ("is a bat hunting me?") and not the localization problem ("where exactly is the bat?"), one ear is sufficient. It's like having a smoke detector vs. a thermal camera — the smoke detector just tells you there's a fire somewhere, which is enough to trigger evacuation.

**Related concepts**: [[Evolution]] [[Ultrasound]] [[Pheromones]] [[Bats]]

---

### 11. Hearing Loss and Treatment

> [!slides]- Slides 36-40
> ![Slide 36](images/lec16/slide-36.png)
> ![Slide 37](images/lec16/slide-37.png)
> ![Slide 38](images/lec16/slide-38.png)
> ![Slide 39](images/lec16/slide-39.png)
> ![Slide 40](images/lec16/slide-40.png)

Hearing loss has multiple causes: **genetic**, **infection**, and **noise-induced** (chronic exposure >85 dB).

Key decibel references: whisper 30 dB, conversation 60 dB, traffic 85 dB, AirPods max 101 dB, rock concert 120 dB. **60/60 rule**: no more than 60% volume for no more than 60 minutes.

**Critical fact about hair cells**:
- Only 3,500 IHCs and 12,000 OHCs per cochlea
- Damaged hair cells are **NOT replaced** — unlike taste receptor cells that regenerate every ~10 days
- You lose significant numbers of cells before symptoms appear

**Treatments**:
1. **Hearing aids**: acoustic amplifiers (microphone → amplifier → speaker) for mild-moderate loss
2. **Cochlear implants**: external processor → digital signals → internal implant → electrode array in cochlea → directly stimulates auditory nerve, **bypassing damaged hair cells entirely**

> [!example] Cochlear Implants as Neural Bypass
> Cochlear implants are one of the most successful neural prosthetics ever developed. A deaf person's hair cells may be destroyed, but the spiral ganglion neurons are often still intact. The implant sends electrical signals directly to these neurons, restoring a sense of hearing. It's like a road with a destroyed bridge (hair cells) — the cochlear implant builds a bypass road (electrode array) directly to the other side (auditory nerve). The sound quality isn't identical to natural hearing, but it enables speech comprehension and environmental sound awareness.

**Related concepts**: [[Hair Cells]] [[Neural Prosthetics]] [[Noise Damage]] [[Spiral Ganglion]]

---

### 12. The Vestibular System: Balance

> [!slides]- Slide 42
> ![Slide 42](images/lec16/slide-42.png)

The **vestibular system** is located in the inner ear alongside the cochlea but serves a completely different function:

- **Semicircular canals**: three mutually perpendicular rings that detect **rotation** and **acceleration**
- Functions:
  1. **Postural balance**: keeping you upright while standing and walking
  2. **Visual stabilization**: the vestibulo-ocular reflex (VOR) automatically adjusts eye position when the head moves, keeping the visual image stable
- **Dysfunction** causes vertigo, dizziness, and nausea
- Uses hair cells for mechanotransduction, similar to auditory hair cells

> [!example] The Vestibulo-Ocular Reflex
> Try this: shake your head rapidly side to side while reading this text. You can still read it! That's because your vestibular system detects the head movement and triggers the VOR to move your eyes in the opposite direction, keeping the text stable on your retina. Now try moving the text itself at the same speed — it becomes unreadable, because visual tracking alone is much slower than the VOR reflex. Dysfunction of this system (as in benign paroxysmal positional vertigo, BPPV) makes the world appear to spin, causing intense nausea.

**Related concepts**: [[Mechanotransduction]] [[Hair Cells]] [[Vestibulo-Ocular Reflex]] [[Inner Ear]]

---

### 13. Conclusions

> [!slides]- Slide 43
> ![Slide 43](images/lec16/slide-43.png)

1. The **cochlea** decomposes complex sounds into component frequencies via the basilar membrane's tonotopic organization
2. **Hair cells** transduce mechanical force into action potentials through tip links and mechanically gated ion channels
3. The **auditory pathway** relays signals through brainstem → midbrain → thalamus → auditory cortex, preserving tonotopy at every level
4. The brain **localizes sound** using binaural cues: ITD for low frequencies and ILD for high frequencies
5. The **vestibular system** uses similar hair cell mechanisms for balance and spatial orientation

---

> [!important] Key Takeaways
> - **Takeaway 1**: The basilar membrane's tonotopic organization — stiff at the base (high frequency), flexible at the apex (low frequency) — is the foundation of frequency encoding throughout the auditory system
> - **Takeaway 2**: Inner hair cells are the primary transducers (only 3,500), outer hair cells are amplifiers (12,000) — completely different functions
> - **Takeaway 3**: Mechanotransduction via tip links directly opens ion channels — the fastest form of sensory transduction, with no chemical intermediate steps
> - **Takeaway 4**: Sound localization relies on binaural cues — ITD (time difference, low frequency) and ILD (level difference, high frequency)
> - **Takeaway 5**: Hair cell damage is irreversible — a stark contrast with taste receptor cells that regenerate
> - **Key difficulty**: Understanding how cochlear implants bypass damaged hair cells by directly stimulating the auditory nerve with electrodes — a classic example of the "neural prosthetic" concept

## Questions

- [ ] How does the brain maintain precise tonotopic mapping across four synaptic relays without degradation?
- [ ] What molecular mechanisms prevent mammalian hair cell regeneration, and can they be overcome therapeutically?
- [ ] How do cochlear implant users learn to interpret artificial electrical patterns as meaningful sound?
- [ ] How does the superior olivary complex compute sub-millisecond ITD differences with biological neurons?

---

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec16/slide-01.png)
> ![Slide 02](images/lec16/slide-02.png)
> ![Slide 03](images/lec16/slide-03.png)
> ![Slide 04](images/lec16/slide-04.png)
> ![Slide 05](images/lec16/slide-05.png)
> ![Slide 06](images/lec16/slide-06.png)
> ![Slide 07](images/lec16/slide-07.png)
> ![Slide 08](images/lec16/slide-08.png)
> ![Slide 09](images/lec16/slide-09.png)
> ![Slide 10](images/lec16/slide-10.png)
> ![Slide 11](images/lec16/slide-11.png)
> ![Slide 12](images/lec16/slide-12.png)
> ![Slide 13](images/lec16/slide-13.png)
> ![Slide 14](images/lec16/slide-14.png)
> ![Slide 15](images/lec16/slide-15.png)
> ![Slide 16](images/lec16/slide-16.png)
> ![Slide 17](images/lec16/slide-17.png)
> ![Slide 18](images/lec16/slide-18.png)
> ![Slide 19](images/lec16/slide-19.png)
> ![Slide 20](images/lec16/slide-20.png)
> ![Slide 21](images/lec16/slide-21.png)
> ![Slide 22](images/lec16/slide-22.png)
> ![Slide 23](images/lec16/slide-23.png)
> ![Slide 24](images/lec16/slide-24.png)
> ![Slide 25](images/lec16/slide-25.png)
> ![Slide 26](images/lec16/slide-26.png)
> ![Slide 27](images/lec16/slide-27.png)
> ![Slide 28](images/lec16/slide-28.png)
> ![Slide 29](images/lec16/slide-29.png)
> ![Slide 30](images/lec16/slide-30.png)
> ![Slide 31](images/lec16/slide-31.png)
> ![Slide 32](images/lec16/slide-32.png)
> ![Slide 33](images/lec16/slide-33.png)
> ![Slide 34](images/lec16/slide-34.png)
> ![Slide 35](images/lec16/slide-35.png)
> ![Slide 36](images/lec16/slide-36.png)
> ![Slide 37](images/lec16/slide-37.png)
> ![Slide 38](images/lec16/slide-38.png)
> ![Slide 39](images/lec16/slide-39.png)
> ![Slide 40](images/lec16/slide-40.png)
> ![Slide 41](images/lec16/slide-41.png)
> ![Slide 42](images/lec16/slide-42.png)
> ![Slide 43](images/lec16/slide-43.png)
