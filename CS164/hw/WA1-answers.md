# CS164 Written Assignment 1 — Answers

---

## Question 1: DFAs for Binary Languages

Alphabet: Σ = {0, 1}. Empty strings are not binary numbers.

---

### L1: All binary numbers that end with exactly one 0

**Idea**: Track whether the last character was 1, a single 0 (after non-0 or start), or consecutive 0s.

**States (3 states)**:
- **A** (start, not accepting): Haven't read anything, OR last character was 1
- **B** (accepting): Last character was 0, and the one before it was 1 (or this is the first char "0")
- **C** (not accepting): Last two characters were 00

Note: The start state and "last char = 1" state have identical transitions, so they are merged into A.

**Transition Table**:

| State | 0 | 1 |
|-------|---|---|
| →A | B | A |
| *B | C | A |
| C | C | A |

**Graphviz**:
```dot
digraph L1 {
    rankdir=LR;
    node [shape=circle];
    start [shape=point];
    B [shape=doublecircle];

    start -> A;
    A -> B [label="0"];
    A -> A [label="1"];
    B -> C [label="0"];
    B -> A [label="1"];
    C -> C [label="0"];
    C -> A [label="1"];
}
```

**Verification**:
- "0": A→B ✓ | "1": A→A ✗ ✓
- "10": A→A→B ✓ | "100": A→A→B→C ✗ ✓
- "110": A→A→A→B ✓ | "1100": A→A→A→B→C ✗ ✓
- "1010": A→A→B→A→B ✓

---

### L2: All binary numbers divisible by 8

**Idea**: Read bits left-to-right, track value mod 8. After reading bit b, new value = (2 × old + b) mod 8. The naive construction gives 9 states (start + r₀–r₇), but DFA minimization reveals many equivalent states:

- All odd remainders {r₁, r₃, r₅, r₇} have identical behavior → merge into **B**
- Even remainders {r₂, r₆} have identical behavior → merge into **C**
- {q₀, r₄} have identical behavior (both go to r₀ on 0, r₁ on 1) → merge into **S**
- {r₀} is the only accept state → **A**

**States (4 states, minimized)**:
- **S** (start, not accepting) = {q₀, r₄}
- **A** (accepting) = {r₀}
- **B** (not accepting) = {r₁, r₃, r₅, r₇} — odd remainders
- **C** (not accepting) = {r₂, r₆} — even non-zero non-4 remainders

**Transition Table**:

| State | 0 | 1 |
|-------|---|---|
| →S | A | B |
| *A | A | B |
| B | C | B |
| C | S | B |

**Graphviz**:
```dot
digraph L2 {
    rankdir=LR;
    node [shape=circle];
    start [shape=point];
    A [shape=doublecircle];

    start -> S;
    S -> A [label="0"];
    S -> B [label="1"];
    A -> A [label="0"];
    A -> B [label="1"];
    B -> C [label="0"];
    B -> B [label="1"];
    C -> S [label="0"];
    C -> B [label="1"];
}
```

**Verification**:
- "0" (=0): S→A ✓ | "100" (=4): S→B→C→S ✗ ✓
- "1000" (=8): S→B→C→S→A ✓ | "11" (=3): S→B→B ✗ ✓
- "11000" (=24): S→B→B→C→S→A ✓
- "10000" (=16): S→B→C→S→A→A ✓

---

### L3: All binary numbers divisible by 5

**Idea**: Same approach — track value mod 5. Transition: (2 × old + b) mod 5.

**States (6 states)**: Start state q₀ + states r₀ through r₄.

**Transition Table**:

| State | 0 | 1 |
|-------|---|---|
| →q₀ | r₀ | r₁ |
| *r₀ | r₀ | r₁ |
| r₁ | r₂ | r₃ |
| r₂ | r₄ | r₀ |
| r₃ | r₁ | r₂ |
| r₄ | r₃ | r₄ |

**Accept state**: r₀

**Graphviz**:
```dot
digraph L3 {
    rankdir=LR;
    node [shape=circle];
    start [shape=point];
    r0 [label="r₀", shape=doublecircle];
    q0 [label="q₀"];
    r1 [label="r₁"];
    r2 [label="r₂"];
    r3 [label="r₃"];
    r4 [label="r₄"];

    start -> q0;
    q0 -> r0 [label="0"];
    q0 -> r1 [label="1"];
    r0 -> r0 [label="0"];
    r0 -> r1 [label="1"];
    r1 -> r2 [label="0"];
    r1 -> r3 [label="1"];
    r2 -> r4 [label="0"];
    r2 -> r0 [label="1"];
    r3 -> r1 [label="0"];
    r3 -> r2 [label="1"];
    r4 -> r3 [label="0"];
    r4 -> r4 [label="1"];
}
```

**Verification**:
- "0" (=0): q₀→r₀ ✓ | "11" (=3): q₀→r₁→r₃ ✗ ✓
- "101" (=5): q₀→r₁→r₂→r₀ ✓
- "1010" (=10): q₀→r₁→r₂→r₀→r₀ ✓
- "1111" (=15): q₀→r₁→r₃→r₂→r₀ ✓ (15 mod 5 = 0)

---

### L4: All binary numbers with exactly two 1's or no 0's

**Idea**: Track (number of 1's seen: 0/1/2/3+) and (whether any 0 has been seen: yes/no).

Accept if: exactly two 1's (regardless of 0's) OR no 0's at all (all 1's).

**States (8 states)**:

| State | Meaning | Accepting? |
|-------|---------|------------|
| q₀ | start, nothing read | No |
| A | zero 1's, has 0 | No |
| B | one 1, no 0's | Yes (no 0's) |
| C | one 1, has 0 | No |
| D | two 1's, no 0's | Yes (both) |
| E | two 1's, has 0 | Yes (exactly two 1's) |
| F | three+ 1's, no 0's | Yes (no 0's) |
| G | three+ 1's, has 0 | No (dead) |

**Transition Table**:

| State | 0 | 1 |
|-------|---|---|
| →q₀ | A | B |
| A | A | C |
| *B | C | D |
| C | C | E |
| *D | E | F |
| *E | E | G |
| *F | G | F |
| G | G | G |

**Graphviz**:
```dot
digraph L4 {
    rankdir=LR;
    node [shape=circle];
    start [shape=point];
    B [shape=doublecircle];
    D [shape=doublecircle];
    E [shape=doublecircle];
    F [shape=doublecircle];

    start -> q0;
    q0 -> A [label="0"];
    q0 -> B [label="1"];
    A -> A [label="0"];
    A -> C [label="1"];
    B -> C [label="0"];
    B -> D [label="1"];
    C -> C [label="0"];
    C -> E [label="1"];
    D -> E [label="0"];
    D -> F [label="1"];
    E -> E [label="0"];
    E -> G [label="1"];
    F -> G [label="0"];
    F -> F [label="1"];
    G -> G [label="0,1"];
}
```

**Verification**:
- "1": q₀→B ✓ (no 0's) | "0": q₀→A ✗ ✓
- "11": q₀→B→D ✓ | "10": q₀→B→C ✗ ✓
- "111": q₀→B→D→F ✓ | "1110": q₀→B→D→F→G ✗ ✓
- "110": q₀→B→D→E ✓ | "101": q₀→B→C→E ✓

---

## Question 2: ε-NFA and DFA for R = (ab | bab)* | (ba)*

### Part 1: ε-NFA Construction (Thompson's Construction)

Build bottom-up from sub-expressions.

**States 0–17, Start: 16, Accept: 17**

**Character transitions**:
- 0 --a→ 1 (for first 'a' in "ab")
- 2 --b→ 3 (for 'b' in "ab")
- 4 --b→ 5 (for first 'b' in "bab")
- 6 --a→ 7 (for 'a' in "bab")
- 8 --b→ 9 (for last 'b' in "bab")
- 10 --b→ 11 (for 'b' in "ba")
- 12 --a→ 13 (for 'a' in "ba")

**ε-transitions**:

| From | To | Purpose |
|------|----|---------|
| 1 | 2 | Concatenation: a·b |
| 5 | 6 | Concatenation: b·a in "bab" |
| 7 | 8 | Concatenation: (ba)·b in "bab" |
| 14 | 0 | Union: start of "ab" branch |
| 14 | 4 | Union: start of "bab" branch |
| 3 | 15 | Union: end of "ab" branch |
| 9 | 15 | Union: end of "bab" branch |
| 16 | 14 | Kleene star (ab\|bab)*: enter inner |
| 16 | 17 | Kleene star (ab\|bab)*: skip (accept ε) |
| 15 | 14 | Kleene star (ab\|bab)*: loop back |
| 15 | 17 | Kleene star (ab\|bab)*: exit to accept |
| 11 | 12 | Concatenation: b·a |
| 18 | 10 | Kleene star (ba)*: enter inner |
| 18 | 19 | Kleene star (ba)*: skip (accept ε) |
| 13 | 10 | Kleene star (ba)*: loop back |
| 13 | 19 | Kleene star (ba)*: exit |
| 20 | 16 | Final union: to (ab\|bab)* |
| 20 | 18 | Final union: to (ba)* |
| 17 | 21 | Final union: (ab\|bab)* accept → final accept |
| 19 | 21 | Final union: (ba)* accept → final accept |

**Start: 20, Accept: 21** (22 states total: 0–21)

**Graphviz (ε-NFA)**:
```dot
digraph eNFA {
    rankdir=LR;
    node [shape=circle, fontsize=10, width=0.4, height=0.4];
    edge [fontsize=9];
    start [shape=point];
    21 [shape=doublecircle];

    start -> 20;

    // Final union
    20 -> 16 [label="ε"];
    20 -> 18 [label="ε"];
    17 -> 21 [label="ε"];
    19 -> 21 [label="ε"];

    // (ab|bab)* Kleene star
    16 -> 14 [label="ε"];
    16 -> 17 [label="ε"];
    15 -> 14 [label="ε"];
    15 -> 17 [label="ε"];

    // ab | bab union
    14 -> 0 [label="ε"];
    14 -> 4 [label="ε"];
    3 -> 15 [label="ε"];
    9 -> 15 [label="ε"];

    // ab concatenation
    0 -> 1 [label="a"];
    1 -> 2 [label="ε"];
    2 -> 3 [label="b"];

    // bab concatenation
    4 -> 5 [label="b"];
    5 -> 6 [label="ε"];
    6 -> 7 [label="a"];
    7 -> 8 [label="ε"];
    8 -> 9 [label="b"];

    // (ba)* Kleene star
    18 -> 10 [label="ε"];
    18 -> 19 [label="ε"];
    13 -> 10 [label="ε"];
    13 -> 19 [label="ε"];

    // ba concatenation
    10 -> 11 [label="b"];
    11 -> 12 [label="ε"];
    12 -> 13 [label="a"];
}
```

### Part 2: Subset Construction (ε-NFA → DFA)

Compute DFA states as ε-closures of reachable NFA state sets.

**DFA Start State S₀** = ε-closure({20}):

Following all ε-transitions from 20:
20 → {16, 18} → {14, 17, 10, 19} → {0, 4, 21, 11} → ...

S₀ = {0, 4, 10, 11, 14, 15, 16, 17, 18, 19, 20, 21}

Contains 21 → **accepting** (both (ab|bab)* and (ba)* accept ε).

**Subset Construction Summary**:

After computing all reachable states and minimizing equivalent states, the resulting DFA has **8 states**:

| DFA State | Accepting? | on a | on b |
|-----------|-----------|------|------|
| →*A | Yes | B | C |
| B | No | dead | D |
| C | No | E | dead |
| *D | Yes | B | F |
| *E | Yes | dead | G |
| F | No | B | dead |
| *G | Yes | E | F |
| dead | No | dead | dead |

**Accept states**: A, D, E, G

**Graphviz (DFA)**:
```dot
digraph DFA_Q2 {
    rankdir=LR;
    node [shape=circle];
    start [shape=point];
    A [shape=doublecircle];
    D [shape=doublecircle];
    E [shape=doublecircle];
    G [shape=doublecircle];

    start -> A;
    A -> B [label="a"];
    A -> C [label="b"];
    B -> dead [label="a"];
    B -> D [label="b"];
    C -> E [label="a"];
    C -> dead [label="b"];
    D -> B [label="a"];
    D -> F [label="b"];
    E -> dead [label="a"];
    E -> G [label="b"];
    F -> B [label="a"];
    F -> dead [label="b"];
    G -> E [label="a"];
    G -> F [label="b"];
    dead -> dead [label="a,b"];
}
```

**Key subset correspondences**:
- **A** (start): accepts ε; ready for new segment
- **B**: read 'a' — waiting for 'b' to complete "ab"
- **C**: read 'b' — waiting for 'a' to complete "ba" or start "bab"
- **D**: completed "ab" segment — can continue or stop
- **E**: completed "ba" segment — can continue or stop
- **F**: read 'b' after a completed segment — need 'a' to continue "bab"
- **G**: completed "bab" segment — can continue or stop

**Verification**:
- ε → A ✓ | "a" → A→B ✗ ✓ | "bb" → A→C→dead ✗ ✓
- "ab" → A→B→D ✓ | "ba" → A→C→E ✓ | "bab" → A→C→E→G ✓
- "abab" → A→B→D→B→D ✓ (ab·ab)
- "baba" → A→C→E→G→E ✓ (ba·ba)
- "abbab" → A→B→D→F→B→D ✓ (ab·bab)

---

## Question 3: DFA for L₃ and NFA for L₄

**Setup**: Σₘ = {a₁, ..., aₘ}. Lₘ = all strings where at least one character aᵢ occurs an **even** number of times (0 counts as even).

---

### DFA for L₃ (Σ = {a, b, c})

**Idea**: Track the parity (Even/Odd) of occurrences of each character. State = (parity_a, parity_b, parity_c).

**States**: 2³ = 8 states. Each state is a tuple (p_a, p_b, p_c) where E = even, O = odd.

**Start**: (E, E, E) — all counts are 0 (even). This is also **accepting**.

**Accept states**: All states EXCEPT (O, O, O) — at least one character has even count.

**Transitions** (reading character x flips the parity of x):

| State | a | b | c |
|-------|---|---|---|
| →*(E,E,E) | (O,E,E) | (E,O,E) | (E,E,O) |
| *(O,E,E) | (E,E,E) | (O,O,E) | (O,E,O) |
| *(E,O,E) | (O,O,E) | (E,E,E) | (E,O,O) |
| *(E,E,O) | (O,E,O) | (E,O,O) | (E,E,E) |
| *(O,O,E) | (E,O,E) | (O,E,E) | (O,O,O) |
| *(O,E,O) | (E,E,O) | (O,O,O) | (O,E,E) |
| *(E,O,O) | (O,O,O) | (E,E,O) | (E,O,E) |
| (O,O,O) | (E,O,O) | (O,E,O) | (O,O,E) |

**Graphviz**:
```dot
digraph L3_DFA {
    rankdir=LR;
    node [shape=doublecircle, fontsize=9, width=0.5];
    start [shape=point];
    OOO [shape=circle, label="OOO"];

    EEE [label="EEE"];
    OEE [label="OEE"];
    EOE [label="EOE"];
    EEO [label="EEO"];
    OOE [label="OOE"];
    OEO [label="OEO"];
    EOO [label="EOO"];

    start -> EEE;

    EEE -> OEE [label="a"];
    EEE -> EOE [label="b"];
    EEE -> EEO [label="c"];

    OEE -> EEE [label="a"];
    OEE -> OOE [label="b"];
    OEE -> OEO [label="c"];

    EOE -> OOE [label="a"];
    EOE -> EEE [label="b"];
    EOE -> EOO [label="c"];

    EEO -> OEO [label="a"];
    EEO -> EOO [label="b"];
    EEO -> EEE [label="c"];

    OOE -> EOE [label="a"];
    OOE -> OEE [label="b"];
    OOE -> OOO [label="c"];

    OEO -> EEO [label="a"];
    OEO -> OOO [label="b"];
    OEO -> OEE [label="c"];

    EOO -> OOO [label="a"];
    EOO -> EEO [label="b"];
    EOO -> EOE [label="c"];

    OOO -> EOO [label="a"];
    OOO -> OEO [label="b"];
    OOO -> OOE [label="c"];
}
```

**8 states, 7 accepting, 1 rejecting.**

---

### NFA for L₄ (Σ = {a, b, c, d})

**Idea**: Use nondeterminism to **guess** which character will have an even count, then verify.

For each character x ∈ {a, b, c, d}, create a 2-state sub-automaton that tracks the parity of x only:
- State (x, E): even count of x — **accepting**
- State (x, O): odd count of x — not accepting
- On input x: toggle parity. On any other input: stay.

**NFA (9 states)**:

- **s₀** (start): ε-transitions to (a,E), (b,E), (c,E), (d,E)

For each character x ∈ {a, b, c, d}:
- **(x, E)** — accepting:
  - On x → (x, O)
  - On any y ≠ x → (x, E)
- **(x, O)** — not accepting:
  - On x → (x, E)
  - On any y ≠ x → (x, O)

**Accept states**: {(a,E), (b,E), (c,E), (d,E)}

**Why this works**: The NFA nondeterministically picks one character to monitor. If that character ends up with an even count, the string is accepted. Since the NFA accepts if **any** branch accepts, the string is accepted iff at least one character has an even count — exactly L₄.

**Graphviz**:
```dot
digraph L4_NFA {
    rankdir=LR;
    node [shape=circle, fontsize=9];
    start [shape=point];
    aE [label="a,E", shape=doublecircle];
    aO [label="a,O"];
    bE [label="b,E", shape=doublecircle];
    bO [label="b,O"];
    cE [label="c,E", shape=doublecircle];
    cO [label="c,O"];
    dE [label="d,E", shape=doublecircle];
    dO [label="d,O"];

    start -> s0;
    s0 -> aE [label="ε"];
    s0 -> bE [label="ε"];
    s0 -> cE [label="ε"];
    s0 -> dE [label="ε"];

    aE -> aO [label="a"];
    aE -> aE [label="b,c,d"];
    aO -> aE [label="a"];
    aO -> aO [label="b,c,d"];

    bE -> bO [label="b"];
    bE -> bE [label="a,c,d"];
    bO -> bE [label="b"];
    bO -> bO [label="a,c,d"];

    cE -> cO [label="c"];
    cE -> cE [label="a,b,d"];
    cO -> cE [label="c"];
    cO -> cO [label="a,b,d"];

    dE -> dO [label="d"];
    dE -> dE [label="a,b,c"];
    dO -> dE [label="d"];
    dO -> dO [label="a,b,c"];
}
```

**Why NFA over DFA**: A DFA would need 2⁴ = 16 states (tracking all 4 parities). The NFA uses only 9 states by exploiting nondeterminism.

---

## Question 4: Regular or Not?

### L₁ = {w ∈ {0,1}* | #0(w) × 2 = #1(w)}

**Not regular.**

A finite automaton has a fixed number of states, so it cannot track the exact count of 0s and 1s for arbitrarily long strings. Recognizing this language requires remembering an unbounded count (#0) to verify that #1 = 2 × #0, which no finite automaton can do.

---

### L₂ = {ww | w ∈ {0,1}*}

**Not regular.**

A finite automaton would need to remember the entire first half w of the string in order to compare it with the second half. Since w can be arbitrarily long, this requires unbounded memory, which a finite automaton with a fixed number of states cannot provide.

---

### L₃ = {w ∈ {0,1}* | |w| ≤ 30}

**Regular.**

L₃ is a **finite language** (it contains exactly 2⁰ + 2¹ + ... + 2³⁰ + 1 = 2³¹ strings, including ε). Every finite language is regular — we can construct a DFA that explicitly enumerates all strings up to length 30, or equivalently write a regular expression: (0|1)⁰ | (0|1)¹ | ... | (0|1)³⁰.

---

## Question 5: CFG for L = {wbwᴿ | w, wᴿ ∈ {a,b}*, w has odd length}

**Key Observation**: We need a palindrome centered on 'b', where the half-string w has odd length. We use two non-terminals to track length parity.

**Grammar**:

```
S → aTa | bTb
T → aSa | bSb | b
```

**Start symbol**: S

**Explanation**:
- **S** generates strings wbwᴿ where |w| is **odd**
- **T** generates strings wbwᴿ where |w| is **even**
- **S → aTa | bTb**: wraps T (even |w|) with one character on each side → |w| becomes even + 1 = odd ✓
- **T → aSa | bSb**: wraps S (odd |w|) with one character on each side → |w| becomes odd + 1 = even ✓
- **T → b**: base case, w = ε, |w| = 0 (even) ✓. Generates just "b".

**Derivation examples**:
- S → aTa → a(b)a = "aba" — w = "a", |w| = 1 ✓
- S → bTb → b(b)b = "bbb" — w = "b", |w| = 1 ✓
- S → aTa → a(bSb)a → a(b(aTa)b)a → a(b(a(b)a)b)a = "abaababa"

  Wait: ab(aba)ba = "abababa"? Let me retrace:
  S → aTa → a(bSb)a → ab(aTa)ba → ab(a(b)a)ba = "abababa"
  w = "aba", |w| = 3 (odd) ✓, wᴿ = "aba", wbwᴿ = "abababa" ✓

---

## Question 6: Ambiguous Grammar

**Grammar**: S → {S}Sa | {S}S | {S} | aS | Sa | a | ε

**Ambiguous string**: **"a"**

This string has (at least) three different parse trees:

### Parse Tree 1: S → a

```
  S
  |
  a
```

**Left-most derivation**: S ⇒ a

---

### Parse Tree 2: S → aS → a(ε) = a

```
    S
   / \
  a   S
      |
      ε
```

**Left-most derivation**: S ⇒ aS ⇒ aε = a

---

### Parse Tree 3: S → Sa → (ε)a = a

```
    S
   / \
  S   a
  |
  ε
```

**Left-most derivation**: S ⇒ Sa ⇒ εa = a

---

These three parse trees are structurally different, proving the grammar is **ambiguous**. The ambiguity arises because the grammar provides multiple ways to derive terminal symbols — directly (S → a) or by combining with ε (S → aS or S → Sa with S → ε).

---

## Question 7: Context-Free Grammars

### (a) L = {xⁱyʲ : 0 ≤ i ≤ j}

**Grammar**:

```
S → xSy | Sy | ε
```

**Explanation**:
- **S → xSy**: generates one matched pair of x and y (x on left, y on right), ensuring i increases with j
- **S → Sy**: generates an extra y without a matching x, allowing j > i
- **S → ε**: base case

This guarantees j ≥ i because every x is paired with a y (via xSy), while additional y's can be added freely (via Sy). No production adds an x without a matching y.

**Examples**:
- ε: S → ε ✓ (i=0, j=0)
- "yyy": S → Sy → Syy → εyy → Sy³ ... Actually: S → Sy → (Sy)y → (ε)yy... need 3 y's: S → Sy → Sy·y → Sy·y·y → ε·yyy = "yyy" ✓ (i=0, j=3)
- "xxyy": S → xSy → x(xSy)y → xxεyy = "xxyy" ✓ (i=2, j=2)
- "xxyyy": S → xSy → x(Sy)y → x(xSy)yy... hmm.
  S → xSy → x(xSy)y → xx(Sy)yy → xx(ε)yyy... that gives "xxyyy" only if we do:
  S → xSy → x(xSy)y → xx(εy)y? No: S → xSy gives x·S·y. Then inner S → xSy gives x·(x·S·y)·y = xx·S·yy. Then inner S → Sy gives xx·(S·y)·yy = xx·S·yyy. Then S → ε: xx·ε·yyy = "xxyyy" ✓ (i=2, j=3)

---

### (b) L = {xⁱyʲzᵏ : i ≥ 0, j ≥ 0, j + k ≤ i}

**Grammar**:

```
S → xSz | A
A → xAy | B
B → xB | ε
```

**Explanation**:
- **S → xSz**: generates matched x-z pairs (x on the far left, z on the far right), ensuring each z has a corresponding x
- **S → A**: stop generating z's, switch to y's
- **A → xAy**: generates matched x-y pairs (x on left, y in the middle before z's), ensuring each y has a corresponding x
- **A → B**: stop generating y's, switch to extra x's
- **B → xB | ε**: generates additional unmatched x's (the "surplus")

**String structure**: x^(extra) · x^(#y) · x^(#z) · y^j · z^k = x^i · y^j · z^k where i = extra + j + k, so j + k ≤ i ✓

The nesting ensures correct ordering: all x's appear first (leftmost), then y's (middle), then z's (rightmost).

**Examples**:
- ε: S → A → B → ε ✓ (i=j=k=0)
- "xxyz": S → xSz → x(A)z → x(xAy)z → x(x(B)y)z → x(x(ε)y)z = "xxyz" ✓ (i=2, j=1, k=1, j+k=2≤2)
- "xxx": S → A → B → xB → x(xB) → xx(xB) → xxx(ε) = "xxx" ✓ (i=3, j=k=0)
- "xxzz": S → xSz → x(xSz)z → xx(A)zz → xx(B)zz → xxεzz = "xxzz" ✓ (i=2, k=2, j+k=2≤2)

---

### (c) L = {wxwᴿ | w ∈ {0,1}* and #1s in w is divisible by 2}

**Grammar**:

```
E → 0E0 | 1O1 | x
O → 0O0 | 1E1
```

**Start symbol**: E

**Explanation**:
- **E** generates wxwᴿ where w has an **even** number of 1s (the desired language)
- **O** generates wxwᴿ where w has an **odd** number of 1s (helper)
- **E → 0E0**: adds '0' to both sides of w. Doesn't change #1s parity (stays even) ✓
- **E → 1O1**: adds '1' to both sides. Inner O has odd #1s, adding one more 1 to w gives odd + 1 = even ✓
- **E → x**: base case, w = ε, #1s = 0 (even) ✓
- **O → 0O0**: adds '0', parity stays odd ✓
- **O → 1E1**: inner E has even #1s, adding one more 1 gives even + 1 = odd ✓
- O has no base case (cannot terminate independently), which is correct: a string with odd #1s in w is never in L

**Examples**:
- "x": E → x ✓ (w = ε, #1 = 0)
- "0x0": E → 0E0 → 0(x)0 ✓ (w = "0", #1 = 0)
- "11x11": E → 1O1 → 1(1E1)1 → 1(1x1)1 = "11x11" ✓ (w = "11", #1 = 2)
- "1001x1001": E → 1O1 → 1(0O0)1 → 1(0(0O0)0)1 → 1(0(0(1E1)0)0)1 → 1(00(1x1)00)1 = "1001x1001" ✓ (w = "1001", #1 = 2)

Note: "1x1" is NOT generated by E (would require w = "1", #1 = 1 which is odd), confirming correctness. ✓
