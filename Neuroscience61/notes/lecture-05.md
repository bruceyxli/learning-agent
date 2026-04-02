---
tags:
  - neuroscience
  - membrane-potential
  - action-potential
  - ion-channels
  - nernst-equation
  - myelin
  - refractory-period
  - saltatory-conduction
  - depolarization
  - hyperpolarization
course: Neuroscience C61
lecture: 5
---

# Lecture 5: Neuronal Biophysics — Membrane Potential & Action Potential

## Summary
This lecture covers how neurons use electrical signals to communicate: from ion gradients and the origin of resting membrane potential, to the action potential firing mechanism, to how myelin accelerates signal conduction.

## Key Concepts

### 1. Neurons as Signaling Devices

> [!slides]- Slides 2, 4, 6
> ![Slide 2](images/lec05/slide-02.png)
> ![Slide 4](images/lec05/slide-04.png)
> ![Slide 6](images/lec05/slide-06.png)

Neurons are NOT simple wires that passively relay signals. They **transform** information from one form to another. Retinal neurons convert light into electrical signals; skin mechanoreceptors convert physical force into electrical signals; brain neurons convert neural input into neural output. This transformation IS computation. The primary output signal of a neuron is the **action potential**, which follows an all-or-none principle — it either fires fully or not at all, with no partial responses.

> [!example] Translator Analogy
> Think of a translator: they hear Chinese (input), and rather than repeating it verbatim, they translate it into English (output). Neurons work the same way — retinal cells "hear" photons and "translate" them into electrical pulses. This is why neurons are computing devices, not telephone wires.

**Related:** [[Action Potential Mechanism]] [[Membrane Potential]]

---

### 2. Membrane Potential

> [!slides]- Slides 5, 7, 8
> ![Slide 5](images/lec05/slide-05.png)
> ![Slide 7](images/lec05/slide-07.png)
> ![Slide 8](images/lec05/slide-08.png)

Membrane potential (Vm) is the voltage difference across the cell membrane, defined as Vm = Vout - Vin. Measurement requires two electrodes: one inserted inside the cell (intracellular) and one outside (extracellular reference). Before impaling the cell, both electrodes read 0 mV because they're both in the same solution. Upon impaling, the voltage jumps to approximately **-60 to -80 mV**. The negative sign indicates an excess of negative charges inside relative to outside. Voltage is ALWAYS relative, never absolute — the outside is defined as 0 by convention.

> [!example] Altitude Analogy
> Like altitude — we say Mt. Everest is 8,848 meters, measured relative to "sea level = 0." Similarly, a membrane potential of -65 mV is relative to the convention that "extracellular = 0 mV." Changing the reference point changes the number but not the physical reality.

**Related:** [[Ionic Concentration Gradients]] [[Depolarization and Hyperpolarization]]

---

### 3. Ionic Concentration Gradients

> [!slides]- Slides 9, 24, 25
> ![Slide 9](images/lec05/slide-09.png)
> ![Slide 24](images/lec05/slide-24.png)
> ![Slide 25](images/lec05/slide-25.png)

There is a highly asymmetric distribution of ions across the neuronal membrane, and this asymmetry is the foundation of all electrical signaling. Three ions are concentrated **outside** the cell: Na+ (~140 mM), Cl-, and Ca2+. Their composition resembles seawater. Only one major ion is concentrated **inside** the cell: **K+ (potassium)** — the only ion with higher intracellular than extracellular concentration.

> [!example] Seawater Memory Aid
> **The three outside ions resemble seawater (Na+, Cl-, Ca2+), while K+ stays home inside.** Imagine a house (the cell): outside is salty seawater (high Na+, Cl-, Ca2+), while K+ is a homebody that prefers to stay indoors.

**Related:** [[Na-K ATPase Pump]] [[Chemical Gradients and Resting Potential]]

---

### 4. Na+/K+ ATPase Pump

> [!slides]- Slide 11
> ![Slide 11](images/lec05/slide-11.png)

The Na+/K+ ATPase is a membrane-spanning protein machine that uses ATP energy to transport ions **against** their concentration gradients: per cycle, it pumps **3 Na+ OUT** and **2 K+ IN**, consuming **1 ATP**. It is the engine that creates and maintains the ionic concentration gradients. Without it, diffusion would equilibrate all gradients and electrical signaling would cease. This pump consumes roughly **10% of your total daily energy**! The drug **ouabain** blocks the pump — when blocked, gradients collapse, voltage drops to 0, and the cell dies.

> [!example] Dam Pump Analogy
> Think of the pump as a water pump on a dam: naturally, water flows downhill (diffusion). The pump constantly moves water from low to high ground (against the concentration gradient), maintaining the height difference (voltage difference). If the pump breaks down (blocked by ouabain), the water levels quickly equalize and the dam can no longer generate power.

**Code:**
```python
# Simulation of the Na+/K+ ATPase pump
class NaKPump:
    def __init__(self):
        self.na_inside = 15    # mM (low)
        self.na_outside = 140  # mM (high)
        self.k_inside = 140    # mM (high)
        self.k_outside = 5     # mM (low)
        self.atp_used = 0

    def pump_cycle(self):
        """Each cycle: 3 Na+ out, 2 K+ in, consumes 1 ATP"""
        self.na_inside -= 3
        self.na_outside += 3
        self.k_inside += 2
        self.k_outside -= 2
        self.atp_used += 1
        return f"Pumped 3 Na+ OUT, 2 K+ IN | ATP used: {self.atp_used}"

pump = NaKPump()
print(pump.pump_cycle())
# Output: Pumped 3 Na+ OUT, 2 K+ IN | ATP used: 1
```

**Related:** [[Ionic Concentration Gradients]] [[Ion Channels vs Pumps]]

---

### 5. How Chemical Gradients Create Resting Potential

> [!slides]- Slides 15-18
> ![Slide 15](images/lec05/slide-15.png)
> ![Slide 16](images/lec05/slide-16.png)
> ![Slide 17](images/lec05/slide-17.png)
> ![Slide 18](images/lec05/slide-18.png)

This is the **hardest concept** in the lecture. Three ingredients are needed: (1) a concentration gradient, (2) a semipermeable membrane (only lets specific ions through), and (3) a balance between two opposing forces.

The neuronal membrane has **leak K+ channels** that are always open and selective for K+. Since K+ concentration is high inside (~140 mM) and low outside (~5 mM), K+ diffuses outward driven by the **chemical driving force**. However, K+ carries positive charge — as it exits, it leaves behind impermeant negative ions (large protein anions), making the inside progressively more negative. This growing **electrical field** opposes further K+ efflux (the **electrical driving force**).

When the outward chemical force exactly equals the inward electrical force, there is zero net K+ flux — **electrochemical equilibrium** is reached. The voltage at this point is the resting membrane potential, approximately **-60 to -70 mV**. This principle was first described by **Julius Bernstein (1839-1917)**.

> [!example] Beaker Experiment
> The classic beaker experiment: imagine a beaker split in two by a semipermeable membrane. The left side has high-concentration KCl, the right has low-concentration KCl. The membrane only allows K+ through, not Cl-. K+ diffuses from left (high) to right (low), but Cl- is blocked. The left side becomes negative (losing positive charges) and the right becomes positive (gaining positive charges). The voltage difference grows until the electrical force stops further K+ diffusion — equilibrium is reached.
>
> This is why the inside of your neuron sits at -65 mV: K+ wants to flow out (chemical force), but the electrical force says "enough, come back." Balance of the two forces = resting potential.

**Related:** [[Membrane Potential]] [[Ion Channels vs Pumps]] [[Nernst Equation]]

---

### 6. Ion Channels vs Pumps

> [!slides]- Slides 21-23
> ![Slide 21](images/lec05/slide-21.png)
> ![Slide 22](images/lec05/slide-22.png)
> ![Slide 23](images/lec05/slide-23.png)

Ion channels and ion pumps are both membrane-spanning proteins, but they operate on fundamentally different principles:

- **Ion Channels**: Passive transport. No ATP required. Ions flow **DOWN** their concentration gradient — like water flowing downhill, requiring no energy input. Channels are selective: Na+ channels pass only Na+, K+ channels pass only K+.

- **Ion Pumps**: Active transport. ATP required. Ions are forced **AGAINST** their concentration gradient — like pumping water uphill, requiring energy.

The core metaphor: **Pumps charge the battery; channels discharge it for signaling.**

Ion channels also have a critical property: **gating**. Different channel types have different gating mechanisms:
- **Leak channels**: Always open (e.g., leak K+ channels that set resting potential)
- **Voltage-gated**: Open at specific membrane voltages
- **Neurotransmitter-gated (ligand-gated)**: Open when a specific neurotransmitter binds

> [!example] Dam Analogy
> Imagine a dam:
> - **Pumps** = the water pump, constantly moving water from downstream to upstream (consuming electricity/ATP), maintaining the water level difference
> - **Channels** = the dam's floodgates — when opened, water naturally rushes from high to low (no energy needed), and this flow can generate electricity (= electrical signals)
> - With only floodgates and no pump, the water level difference vanishes quickly; with only a pump and no floodgates, energy is stored but cannot be used

**Related:** [[Na-K ATPase Pump]] [[Chemical Gradients and Resting Potential]] [[Action Potential Mechanism]]

---

### 7. Depolarization & Hyperpolarization

> [!slides]- Slides 26, 44
> ![Slide 26](images/lec05/slide-26.png)
> ![Slide 44](images/lec05/slide-44.png)

Changes in membrane potential have two named directions:

- **Depolarization**: Voltage becomes **less negative** (moves toward 0). Example: -65 mV to -55 mV. Caused by **Na+ or Ca2+ flowing IN** (positive charges entering the cell). Depolarization = **excitation**, bringing the neuron closer to the threshold for firing an action potential.

- **Hyperpolarization**: Voltage becomes **more negative** (moves away from 0). Example: -65 mV to -75 mV. Caused by **K+ flowing OUT or Cl- flowing IN**. Hyperpolarization = **inhibition**, moving the neuron farther from threshold and making it harder to fire.

> [!example] Clinical Application
> **Alcohol and benzodiazepines (e.g., diazepam)** enhance Cl- channel activity. Cl- is a negative ion; flowing into the cell makes the membrane potential more negative (hyperpolarization) leading to stronger inhibition. This is why alcohol slows your reactions and benzodiazepines are sedatives. Overdose can excessively inhibit the respiratory center — dangerous!
>
> Memory trick: "De-polarization" — the prefix "de-" means removing the polarization (negative potential), just like "defrost" means removing frost.

**Related:** [[Membrane Potential]] [[Action Potential Mechanism]]

---

### 8. Action Potential Mechanism

> [!slides]- Slides 29, 30, 35, 39
> ![Slide 29](images/lec05/slide-29.png)
> ![Slide 30](images/lec05/slide-30.png)
> ![Slide 35](images/lec05/slide-35.png)
> ![Slide 39](images/lec05/slide-39.png)

The action potential is the neuron's primary output signal, first recorded intracellularly by **Hodgkin & Huxley** in 1939 using the **squid giant axon**. They chose the squid because its escape reflex axon is **0.5-1 mm in diameter** — large enough to insert electrodes for intracellular recording.

The complete action potential process:

**Trigger**: When the membrane is depolarized to **threshold** (~-50 to -45 mV), a **positive feedback loop** is activated:
- Depolarization → voltage-gated Na+ channels open → Na+ rushes in → more depolarization → more channels open → **EXPLOSIVE spike**

**Rising phase**: Voltage shoots from -70 mV to +30 mV (~100 mV change) in **< 1 millisecond**!

**Termination (two simultaneous mechanisms)**:
1. **Na+ channel inactivation**: Na+ channels have a built-in timer — the "ball-and-chain" model. ~1 ms after opening, a ball-shaped structure swings into and blocks the channel pore. This is inactivation, NOT closure — they are two distinct conformational states.
2. **Delayed voltage-gated K+ channel opening**: K+ channels are **deliberately slower** than Na+ channels (an elegant evolutionary design). When they open, K+ rushes OUT, carrying positive charges away, causing **repolarization**.

**Undershoot**: K+ channels close with a delay, causing the voltage to briefly dip below resting potential (afterhyperpolarization) before returning to -70 mV.

> [!example] Viral Post Analogy
> Positive feedback is like a viral post on social media: a few people share it (a few Na+ channels open), more viewers mean more shares (more depolarization opens more channels), and it quickly goes viral (spike!). But two "braking" mechanisms kick in: (1) the post gets auto-throttled/shadow-banned (Na+ channel inactivation), and (2) a wave of negative comments floods in (K+ efflux pulls the voltage back down).

**Code:**
```python
# Simplified action potential simulation (conceptual, not a precise Hodgkin-Huxley model)
import numpy as np

def action_potential_phases():
    """Demonstrate membrane potential changes through action potential phases"""
    phases = {
        "Resting":                -70,   # mV
        "Subthreshold depol.":    -55,   # mV, hasn't reached threshold
        "Threshold":              -50,   # mV, positive feedback begins!
        "Rising (Na+ in)":       +30,   # mV, Na+ rushes in
        "Na+ Inactivation":      +30,   # mV, Na+ channels close
        "Falling (K+ out)":      -70,   # mV, K+ efflux
        "Undershoot":            -80,   # mV, K+ channels close with delay
        "Recovery":              -70,   # mV, back to resting
    }
    for phase, voltage in phases.items():
        bar = "+" * max(0, voltage + 80) + "-" * max(0, -(voltage + 80))
        print(f"{phase:40s} | {voltage:+4d} mV | {'|' + '=' * (voltage + 80)}")

action_potential_phases()
```

**Related:** [[Depolarization and Hyperpolarization]] [[Ion Channels vs Pumps]] [[Refractory Period]]

---

### 9. Refractory Period

> [!slides]- Slides 41, 43
> ![Slide 41](images/lec05/slide-41.png)
> ![Slide 43](images/lec05/slide-43.png)

For approximately **1-2 milliseconds** after firing, a neuron **absolutely cannot fire again** — this is the **refractory period**. The reason is that Na+ channels are stuck in the **inactivated state** — the ball-and-chain blocks the pore, and even if the membrane reaches threshold again, the channels cannot reopen. Na+ channels must first return to the closed state before they can be reactivated.

The refractory period serves two critical functions:

1. **Ensures unidirectional propagation**: The action potential can only travel forward, never backward. The membrane segment that just fired is refractory and cannot be re-excited. Like a burned fuse — the burned portion cannot reignite.

2. **Limits maximum firing rate**: The refractory period sets an upper bound on firing frequency. However, some specialized neurons, such as those in the auditory system, can fire at rates up to **500 Hz (500 times per second)**!

Action potential propagation along the axon resembles **falling dominoes**: one section fires, triggering the next section, which triggers the next. The refractory period ensures the dominoes can only fall in one direction.

> [!example] Domino Analogy
> Imagine a row of standing dominoes. You push the first one over, and it sequentially topples the rest. The key: a domino that has already fallen cannot stand back up and be knocked over again (= refractory period). So the "wave" can only travel in one direction. If you want them to fall again, someone has to stand them back up (= Na+ channels recovering from inactivated to closed state).

**Related:** [[Action Potential Mechanism]] [[Myelin and Saltatory Conduction]]

---

### 10. Myelin & Saltatory Conduction

> [!slides]- Slides 46, 48, 50, 52
> ![Slide 46](images/lec05/slide-46.png)
> ![Slide 48](images/lec05/slide-48.png)
> ![Slide 50](images/lec05/slide-50.png)
> ![Slide 52](images/lec05/slide-52.png)

Myelin is an **insulating sheath** wrapped around axons, produced by specialized glial cells:
- **CNS**: Oligodendrocytes
- **PNS**: Schwann cells

Myelin is NOT continuous — it has regularly spaced gaps called **Nodes of Ranvier**. These nodes have extremely high Na+ channel density, exceeding **10,000 channels per square micrometer**.

With myelin, the action potential does not propagate point-by-point along the axon (like dominoes falling one by one). Instead, it "jumps" from one Node of Ranvier to the next — this is **saltatory conduction** (from Latin *saltare*, meaning "to jump").

The speed comparison is dramatic:
- **Unmyelinated axons**: < 10 m/s (< 20 mph)
- **Myelinated axons**: ~100 m/s (> 200 mph)
- A **10x+ speed increase**!

**Clinical significance**: **Multiple Sclerosis (MS)** is an autoimmune disease where the immune system mistakenly attacks and destroys myelin. When myelin is damaged, action potential conduction slows or fails entirely, leading to muscle weakness, sensory disturbances, and potentially paralysis.

> [!example] Train Analogy
> Imagine traveling from New York to Los Angeles:
> - **Unmyelinated** = taking a local train that stops at every station (action potential propagates point-by-point) — painfully slow
> - **Myelinated** = taking a bullet train that only stops at a few major stations (Nodes of Ranvier), racing through everything in between (insulated segments are skipped)
> - **Multiple Sclerosis** = a section of the bullet train track is destroyed, the train cannot pass normally — signal interrupted

**Related:** [[Refractory Period]] [[Action Potential Mechanism]] [[Lecture 3 Phospholipid Bilayer]]

---

> [!important] Key Takeaways
> - Neurons = batteries (Na+/K+ pump charges them, ion channels discharge them)
> - Resting potential arises from K+ efflux through a semipermeable membrane (balance of chemical vs electrical forces) — the hardest concept
> - Action potential = Na+ positive feedback explosion + Na+ inactivation / K+ efflux termination
> - Myelin + Nodes of Ranvier = saltatory conduction, 10x+ speed increase
> - Channels (passive) vs Pumps (active) distinction is a core concept
> - Hodgkin & Huxley used the squid giant axon for their groundbreaking discovery
> - Refractory period ensures unidirectional propagation and limits maximum firing rate
> - Depolarization (excitation) vs Hyperpolarization (inhibition) is foundational for all neuropharmacology

## Key Terms

- **Membrane potential** — Voltage difference across the cell membrane
- **Resting potential** — Membrane potential of an inactive neuron (~-65 mV)
- **Depolarization** — Membrane potential moves toward zero
- **Hyperpolarization** — Membrane potential becomes more negative
- **Action potential** — All-or-none explosive electrical signal
- **Threshold** — Critical voltage that triggers an action potential (~-50 mV)
- **Na+/K+ ATPase** — Active transport pump that maintains ion gradients
- **Ion channel** — Membrane protein that passively allows specific ions through
- **Voltage-gated** — Channel controlled by voltage changes
- **Leak channel** — Channel that is always open
- **Refractory period** — Brief period after firing during which the neuron cannot fire again
- **Myelin** — Insulating material wrapped around axons
- **Nodes of Ranvier** — Gaps between myelin segments
- **Saltatory conduction** — Action potential jumping between Nodes of Ranvier
- **Oligodendrocyte** — Myelin-producing cell in the CNS
- **Schwann cell** — Myelin-producing cell in the PNS
- **Inactivation** — Automatic self-blocking mechanism of Na+ channels
- **Ouabain** — Drug that blocks the Na+/K+ ATPase pump
- **Squid giant axon** — Classic experimental preparation used by Hodgkin & Huxley
- **Electrochemical driving force** — Combined chemical and electrical force on an ion

## Questions
- [ ] How does the [[Nernst Equation]] precisely calculate equilibrium potential? (mentioned in lecture but not explored in depth)
- [ ] What are the molecular details of the ball-and-chain model of Na+ channel inactivation?
- [ ] How do different neuron types achieve different firing rates (e.g., auditory system at 500 Hz)?
- [ ] What is the difference between the [[Goldman Equation]] and the [[Nernst Equation]]? (How to calculate when multiple ions are permeable simultaneously?)
- [ ] What is the developmental timeline of myelination? (Its relationship to infant motor development?)

## Connections
- [[Lecture 3]] Phospholipid bilayer — basis of membrane impermeability
- [[Lecture 4]] DNA to protein to ion channel gene encoding
- [[Lecture 6]] Synaptic transmission — what happens when the action potential reaches the axon terminal
- [[AI - Deep Learning]] Biological neuron threshold relates to artificial neural network activation functions
- [[AI - Deep Learning]] All-or-none action potential relates to binary activation functions (step function)
- [[Neuroscience x AI]] Ion channel selectivity relates to gating in attention mechanisms

---

> [!gallery]- Full Lecture Slides
> ![Slide 01](images/lec05/slide-01.png)
>
> ![Slide 02](images/lec05/slide-02.png)
>
> ![Slide 03](images/lec05/slide-03.png)
>
> ![Slide 04](images/lec05/slide-04.png)
>
> ![Slide 05](images/lec05/slide-05.png)
>
> ![Slide 06](images/lec05/slide-06.png)
>
> ![Slide 07](images/lec05/slide-07.png)
>
> ![Slide 08](images/lec05/slide-08.png)
>
> ![Slide 09](images/lec05/slide-09.png)
>
> ![Slide 10](images/lec05/slide-10.png)
>
> ![Slide 11](images/lec05/slide-11.png)
>
> ![Slide 12](images/lec05/slide-12.png)
>
> ![Slide 13](images/lec05/slide-13.png)
>
> ![Slide 14](images/lec05/slide-14.png)
>
> ![Slide 15](images/lec05/slide-15.png)
>
> ![Slide 16](images/lec05/slide-16.png)
>
> ![Slide 17](images/lec05/slide-17.png)
>
> ![Slide 18](images/lec05/slide-18.png)
>
> ![Slide 19](images/lec05/slide-19.png)
>
> ![Slide 20](images/lec05/slide-20.png)
>
> ![Slide 21](images/lec05/slide-21.png)
>
> ![Slide 22](images/lec05/slide-22.png)
>
> ![Slide 23](images/lec05/slide-23.png)
>
> ![Slide 24](images/lec05/slide-24.png)
>
> ![Slide 25](images/lec05/slide-25.png)
>
> ![Slide 26](images/lec05/slide-26.png)
>
> ![Slide 27](images/lec05/slide-27.png)
>
> ![Slide 28](images/lec05/slide-28.png)
>
> ![Slide 29](images/lec05/slide-29.png)
>
> ![Slide 30](images/lec05/slide-30.png)
>
> ![Slide 31](images/lec05/slide-31.png)
>
> ![Slide 32](images/lec05/slide-32.png)
>
> ![Slide 33](images/lec05/slide-33.png)
>
> ![Slide 34](images/lec05/slide-34.png)
>
> ![Slide 35](images/lec05/slide-35.png)
>
> ![Slide 36](images/lec05/slide-36.png)
>
> ![Slide 37](images/lec05/slide-37.png)
>
> ![Slide 38](images/lec05/slide-38.png)
>
> ![Slide 39](images/lec05/slide-39.png)
>
> ![Slide 40](images/lec05/slide-40.png)
>
> ![Slide 41](images/lec05/slide-41.png)
>
> ![Slide 42](images/lec05/slide-42.png)
>
> ![Slide 43](images/lec05/slide-43.png)
>
> ![Slide 44](images/lec05/slide-44.png)
>
> ![Slide 45](images/lec05/slide-45.png)
>
> ![Slide 46](images/lec05/slide-46.png)
>
> ![Slide 47](images/lec05/slide-47.png)
>
> ![Slide 48](images/lec05/slide-48.png)
>
> ![Slide 49](images/lec05/slide-49.png)
>
> ![Slide 50](images/lec05/slide-50.png)
>
> ![Slide 51](images/lec05/slide-51.png)
>
> ![Slide 52](images/lec05/slide-52.png)
>
> ![Slide 53](images/lec05/slide-53.png)
