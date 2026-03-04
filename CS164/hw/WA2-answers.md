# CS164 Written Assignment 2 — Answers

---

## Question 1: Convert to LL(1) Grammars

### (a)

**Original:**
```
S → Sb | D
D → DyE | E | c
E → d | ε
```

**Step 1: Eliminate left recursion on S.**

S → Sb is left-recursive. Non-recursive base: D.

```
S  → DS'
S' → bS' | ε
```

**Step 2: Eliminate left recursion on D.**

D → DyE is left-recursive. Non-recursive bases: E, c.

```
D  → ED' | cD'
D' → yED' | ε
```

**Step 3: E is unchanged.**
```
E → d | ε
```

**Final LL(1) Grammar:**
```
S  → DS'
S' → bS' | ε
D  → ED' | cD'
D' → yED' | ε
E  → d | ε
```

**Verification (no LL(1) conflicts):**
- S has one production → no conflict
- S': Predict(bS') = {b}, Predict(ε) = Follow(S') = {$} → disjoint ✓
- D: Predict(ED') = {d, y, b, $}, Predict(cD') = {c} → disjoint ✓
- D': Predict(yED') = {y}, Predict(ε) = Follow(D') = {b, $} → disjoint ✓
- E: Predict(d) = {d}, Predict(ε) = Follow(E) = {y, b, $} → disjoint ✓

---

### (b)

**Original:**
```
L → float | float − L | float / L | [L]
```

**Left-factor** the three productions starting with `float`:

```
L  → float L' | [L]
L' → − L | / L | ε
```

**Verification:**
- L: Predict(float L') = {float}, Predict([L]) = {\[} → disjoint ✓
- L': Predict(− L) = {−}, Predict(/ L) = {/}, Predict(ε) = Follow(L') = {$, ]} → all disjoint ✓

---

### (c)

**Original:**
```
A → char | char xor char | A nand char
```

**Step 1: Eliminate left recursion** on A → A nand char.

Non-recursive bases: `char`, `char xor char`.

```
A  → char A' | char xor char A'
A' → nand char A' | ε
```

**Step 2: Left-factor** the two A productions (both start with `char`).

```
A   → char A''
A'' → xor char A' | A'
A'  → nand char A' | ε
```

Since A'' → A' expands to A'' → nand char A' | ε, we can write equivalently:

```
A   → char A''
A'' → xor char A' | nand char A' | ε
A'  → nand char A' | ε
```

**Verification:**
- A: single production → no conflict ✓
- A'': Predict(xor...) = {xor}, Predict(nand...) = {nand}, Predict(ε) = Follow(A'') = {$} → all disjoint ✓
- A': Predict(nand...) = {nand}, Predict(ε) = Follow(A') = {$} → disjoint ✓

---

## Question 2: Expression Grammar — LL Parsing

**Original Grammar:**
```
E → E % T | F
T → T − F | F
F → [ T ] | num
```

### (a) Eliminate Left Recursion

E → E % T is left-recursive. Base: F.
T → T − F is left-recursive. Base: F.

```
E  → F E'
E' → % T E' | ε
T  → F T'
T' → − F T' | ε
F  → [ T ] | num
```

### (b) First and Follow Sets

**First sets:**

| Nonterminal | First |
|---|---|
| F | { [, num } |
| T' | { −, ε } |
| T | { [, num } |
| E' | { %, ε } |
| E | { [, num } |

**Follow sets:**

| Nonterminal | Follow |
|---|---|
| E | { $ } |
| E' | { $ } |
| T | { %, $, ] } |
| T' | { %, $, ] } |
| F | { %, $, −, ] } |

*Derivation of Follow sets:*
- Follow(E) = {$} (start symbol)
- Follow(E') = Follow(E) = {$}
- Follow(T): from `E' → % T E'` → First(E') \ {ε} ∪ Follow(E') = {%} ∪ {$}; from `F → [ T ]` → {]}. Total: **{%, $, ]}**
- Follow(T') = Follow(T) = **{%, $, ]}**
- Follow(F): from `E → F E'` → First(E') \ {ε} ∪ Follow(E) = {%, $}; from `T → F T'` → First(T') \ {ε} ∪ Follow(T) = {−} ∪ {%, $, ]}; from `T' → − F T'` → same. Total: **{%, $, −, ]}**

### (c) LL(1) Parsing Table

|   | `[` | `num` | `%` | `−` | `]` | `$` |
|---|---|---|---|---|---|---|
| **E** | E → FE' | E → FE' | | | | |
| **E'** | | | E' → %TE' | | | E' → ε |
| **T** | T → FT' | T → FT' | | | | |
| **T'** | | | T' → ε | T' → −FT' | T' → ε | T' → ε |
| **F** | F → [T] | F → num | | | | |

### (d) Parsing `− num % num % [num − num]`

The parser starts with **E** on the stack and looks at the first input token **`−`**.

It consults the table at entry **(E, `−`)** — this cell is **empty** (no production).

**Error: The parser fails immediately, having consumed 0 tokens.** It was trying to expand the start symbol E, but the first token `−` is not in First(E) = {`[`, `num`}, so no production applies.

---

## Question 3: LR(1) Parsing Trace

**Grammar:**
```
S → D
D → D + C | C
C → x − | x
```

**DFA States (from the given diagram):**
- **State 0** (start): S' → •S,$; S → •D,$; D → •D+C,+/$; D → •C,+/$; C → •x−,+/$; C → •x,+/$
- **State 1**: S' → S•,$ → accept on $
- **State 2**: S → D•,$; D → D•+C,+/$ → reduce S→D on $, shift + on +
- **State 3**: D → C•,+/$ → reduce D→C on +/$
- **State 4**: C → x•−,+/$; C → x•,+/$ → shift − on −, reduce C→x on +/$
- **State 5**: D → D+•C,+/$; C → •x−,+/$; C → •x,+/$ → shift x
- **State 6**: C → x−•,+/$ → reduce C→x− on +/$
- **State 7**: D → D+C•,+/$ → reduce D→D+C on +/$

**Input:** `x - + x + x - $`

| Stack (top at right) | Input | Action |
|---|---|---|
| ▶ | x − + x + x − $ | shift |
| x | − + x + x − $ | shift |
| x − | + x + x − $ | reduce C → x − |
| C | + x + x − $ | reduce D → C |
| D | + x + x − $ | shift |
| D + | x + x − $ | shift |
| D + x | + x − $ | reduce C → x (lookahead is +) |
| D + C | + x − $ | reduce D → D + C |
| D | + x − $ | shift |
| D + | x − $ | shift |
| D + x | − $ | shift |
| D + x − | $ | reduce C → x − |
| D + C | $ | reduce D → D + C |
| D | $ | reduce S → D |
| S | $ | **accept** |

---

## Question 4: LR(1) DFA for S → T | a, T → {T} | bc

### (a) Complete the DFA

**State 0 (start):**
```
S' → •S, $
S  → •T, $
S  → •a, $
T  → •{T}, $
T  → •bc, $
```

**On S → State 1:**
```
S' → S•, $
```
→ accept on $

**On T → State 2:**
```
S → T•, $
```
→ reduce S → T on $

**On a → State 3:**
```
S → a•, $
```
→ reduce S → a on $

**On b → State 4:**
```
T → b•c, $
```

**On { → State 5:**
```
T → {•T}, $
T → •{T}, }
T → •bc, }
```

**On c (from State 4) → State 6:**
```
T → bc•, $
```
→ reduce T → bc on $

**On T (from State 5) → State 7:**
```
T → {T•}, $
```

**On b (from State 5) → State 8:**
```
T → b•c, }
```

**On { (from State 5) → State 9:**
```
T → {•T}, }
T → •{T}, }
T → •bc, }
```

**On } (from State 7) → State 10:**
```
T → {T}•, $
```
→ reduce T → {T} on $

**On c (from State 8) → State 11:**
```
T → bc•, }
```
→ reduce T → bc on }

**On T (from State 9) → State 12:**
```
T → {T•}, }
```

**On b (from State 9) → State 8** (same as above)

**On { (from State 9) → State 9** (self-loop — same items)

**On } (from State 12) → State 13:**
```
T → {T}•, }
```
→ reduce T → {T} on }

**Total: 14 states (States 0–13).** States with reductions: 2, 3, 6, 10, 11, 13. State 1 accepts.

### (b) Is the grammar LR(1)? LR(2)? LL(1)?

**LR(1)? Yes.** Every state has at most one action per lookahead token. No shift-reduce or reduce-reduce conflicts exist anywhere in the DFA.

**LR(2)? Yes.** Every LR(1) grammar is automatically LR(k) for all k ≥ 1.

**LL(1)? Yes.** Check the predict sets:
- S → T | a: Predict(T) = First(T) = { {, b }, Predict(a) = {a}. Disjoint ✓
- T → {T} | bc: Predict({T}) = { { }, Predict(bc) = {b}. Disjoint ✓

No nonterminal has overlapping predict sets, and there is no left recursion. The grammar is LL(1).

### (c) Parse `{{bc}}` using the LR(1) DFA

Input: `{ { b c } } $`

| Stack (top at right) | Input | Action |
|---|---|---|
| ▶ | { { b c } } $ | shift |
| { | { b c } } $ | shift |
| { { | b c } } $ | shift |
| { { b | c } } $ | shift |
| { { b c | } } $ | reduce T → bc |
| { { T | } } $ | shift |
| { { T } | } $ | reduce T → {T} |
| { T | } $ | shift |
| { T } | $ | reduce T → {T} |
| T | $ | reduce S → T |
| S | $ | **accept** |

---

## Question 5: Ambiguity and LALR(1)

**Grammar:**
```
S → Aa | bAc | Bc | bBa
A → d
B → d
```

### Is it ambiguous?

**No, the grammar is NOT ambiguous.**

The language is {da, bdc, dc, bda} — each string has exactly one derivation:
- "da" → S → Aa → da (only way; S → Bc → dc ≠ da)
- "dc" → S → Bc → dc (only way; S → Aa → da ≠ dc)
- "bdc" → S → bAc → bdc (only way)
- "bda" → S → bBa → bda (only way)

Every string has a unique parse tree, so the grammar is unambiguous.

### Is it LALR(1)?

**No, the grammar is NOT LALR(1).**

Build the LR(1) DFA (key states only):

**State 0:**
```
S' → •S, $
S → •Aa, $    S → •bAc, $
S → •Bc, $    S → •bBa, $
A → •d, a     B → •d, c
```

**State 3 (after shifting b):**
```
S → b•Ac, $   S → b•Ba, $
A → •d, c     B → •d, a
```

**State 5 (d from State 0):**
```
A → d•, a
B → d•, c
```
No conflict: reduce A → d on `a`, reduce B → d on `c`. ✓

**State 9 (d from State 3):**
```
A → d•, c
B → d•, a
```
No conflict: reduce A → d on `c`, reduce B → d on `a`. ✓

The full LR(1) grammar has **no conflicts** — it is LR(1).

However, for **LALR(1)**, we merge States 5 and 9 (same core: {A → d•, B → d•}):

**Merged State 5/9:**
```
A → d•, {a, c}
B → d•, {a, c}
```

Now on lookahead `a`: reduce A → d **or** B → d → **reduce-reduce conflict!**
On lookahead `c`: reduce A → d **or** B → d → **reduce-reduce conflict!**

The merging destroys the disambiguating lookahead information, creating conflicts. Therefore the grammar is **not LALR(1)** (but it is LR(1)).

---

## Question 6: Grammar Examples

### (a) LR(1) but not LL(1)

**Grammar:**
```
S → a b | a c
```

**Language:** {ab, ac}

**Not LL(1):** Both productions start with terminal `a`. An LL(1) parser seeing `a` as lookahead cannot decide which production to use: First(ab) ∩ First(ac) = {a} ≠ ∅. This is a left-factoring problem.

**LR(1):** An LR(1) parser shifts `a`, then uses the next token to decide:
- State 0: S → •ab, $; S → •ac, $. Action: shift `a`.
- State 1: S → a•b, $; S → a•c, $. Action: shift `b` or shift `c`.
- State 2: S → ab•, $. Reduce S → ab on $.
- State 3: S → ac•, $. Reduce S → ac on $.

No shift-reduce or reduce-reduce conflicts. The grammar is LR(1). ✓

### (b) Unambiguous but not LR(1)

**Grammar:**
```
S → A a a | B a b
A → c
B → c
```

**Language:** {caa, cab} (two strings)

**Unambiguous:** Each string has exactly one derivation:
- "caa" → S → Aaa → caa (unique — S → Bab would require "cab")
- "cab" → S → Bab → cab (unique — S → Aaa would require "caa")

**Not LR(1):** After shifting `c`, the parser reaches this state:
```
A → c•, a
B → c•, a
```
Both items have lookahead `a` and both call for a reduce action. On lookahead `a`, the parser cannot decide whether to reduce to A or B — this is a **reduce-reduce conflict**. The true disambiguation requires seeing the *second* token after `c` (the `a` vs `b` at the end), but LR(1) only has 1 token of lookahead.

---
