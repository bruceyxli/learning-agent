# CS164 Midterm 1 Cheatsheet (Lectures 1–8)

---

## 1. Compiler Structure (7 Phases)

```
Source → Lexical Analysis → Parsing → Semantic Analysis → IR Gen → Optimization → Code Gen → Machine-Dep Opt → Target
         (chars→tokens)   (tokens→tree)  (type check)     (3-addr)   (faster/smaller)  (assembly)    (registers)
```

**Interpreter** = run as-is | **Compiler** = translate first | **JIT** = compile at runtime

---

## 2. Regular Expressions

### Atomic & Operations

| Operation | Notation | Language L(...) |
|-----------|----------|----------------|
| Empty string | ε | {""} |
| Single char | 'c' | {"c"} |
| Concatenation | AB | {ab \| a∈L(A), b∈L(B)} |
| Union | A\|B | {s \| s∈L(A) or s∈L(B)} |
| Kleene Star | A* | ε ∪ A ∪ AA ∪ AAA ∪ ... |

**Precedence**: `*` > concatenation > `|`

**Shortcuts**: `A+ = AA*` (one or more) · `A? = A|ε` (zero or one)

### Common Patterns

```
Keyword:    'if' | 'else' | 'while' | ...
Integer:    digit+ where digit = '0'|'1'|...|'9'
Identifier: letter (letter | digit)*
Whitespace: (' ' | '\t' | '\n')+
```

**Key trap**: `(letter* | digit*)` ≠ `(letter | digit)*`
- `(letter* | digit*)` = pure letters OR pure digits (no mixing)
- `(letter | digit)*` = any interleaving of letters and digits

### Determining if a Language is Regular

- **Regular**: can build DFA/NFA, or write a regex
- **Not regular**: needs unbounded counting/memory (e.g., matching parens `(^n )^n`, palindromes)
- DFA has finite states → cannot count unboundedly
- LR(1) stack contents form a **regular language** (the DFA runs on the stack)
- Complement of a regular language is regular (swap accept/reject states in DFA)

---

## 3. Lexical Analysis

### Lexing Pipeline

```
RE → (Thompson's) → NFA → (Subset Construction) → DFA → (Table Encoding) → Lexer
```

### Ambiguity Resolution

| Problem | Rule | Example |
|---------|------|---------|
| How much to match? | **Maximal Munch** (longest match) | `==` beats `=` |
| Which token? | **Priority** (listed first wins) | Keyword > Identifier |
| No match? | **Error token** (lowest priority, shortest) | Merge consecutive errors |

### Lexing Process

1. Define token REs: R₁, R₂, ..., Rₙ
2. Build combined R = R₁ \| R₂ \| ... \| Rₙ
3. Scan left-to-right, find **longest** prefix matching some Rⱼ
4. Output `(token_class, lexeme)`, remove matched prefix, repeat

---

## 4. Finite Automata

### DFA vs NFA

| | DFA | NFA |
|---|-----|-----|
| Transitions per input per state | Exactly 1 | 0, 1, or many |
| ε-moves | No | Yes |
| Execution path | Unique | Multiple (accepts if ANY path reaches accept) |
| Implementation | Simple (table lookup) | Simulate multiple states |
| Size | Can be 2^N states | N states (more compact) |

**Key fact**: NFA and DFA recognize the **same** languages (regular languages).

### DFA Table-Driven Implementation

```
T[state][input] = next_state
```
One table lookup per character → O(n) total, very efficient.

---

## 5. Thompson's Construction (RE → NFA)

| RE | NFA Construction |
|----|-----------------|
| ε | → ○ --ε-→ ◎ |
| 'a' | → ○ --a-→ ◎ |
| AB | → [A] --ε-→ [B] → ◎ |
| A\|B | → new_start --ε→ [A] --ε→ new_accept; new_start --ε→ [B] --ε→ new_accept |
| A* | new_start --ε→ [A] --ε→ new_accept; A_accept --ε→ A_start (loop); new_start --ε→ new_accept (bypass) |

---

## 6. Subset Construction (NFA → DFA)

### Algorithm

```
1. DFA start state = ε-closure({NFA start state})
2. For each DFA state S and input char a:
   a. T = {states reachable from S on input a}
   b. New DFA state = ε-closure(T)
   c. Add transition S --a→ ε-closure(T)
3. DFA accept states = any state containing an NFA accept state
4. Repeat until  no new states
```

**ε-closure(S)**: all states reachable from set S via ε-transitions only.

**Worst case**: N NFA states → up to 2^N DFA states.

---

## 7. Context-Free Grammars (CFG)

### Definition: G = (N, T, R, S)

| Symbol | Meaning | Convention |
|--------|---------|-----------|
| N | Non-terminals | uppercase: E, S, T |
| T | Terminals | lowercase/symbols: int, +, * |
| R | Productions | X → Y₁Y₂...Yₙ |
| S | Start symbol | S ∈ N |

- **Derivation**: S →* w (w is all terminals) means w ∈ L(G)
- **Left-most derivation**: always expand leftmost non-terminal
- **Right-most derivation**: always expand rightmost non-terminal
- Same parse tree ↔ unique left-most derivation ↔ unique right-most derivation

### Ambiguity

- Grammar is **ambiguous** if ∃ string with **multiple parse trees**
- Fix: rewrite grammar with precedence layers, or use `%left`/`%right` declarations

### Precedence via Grammar Rewriting

```
E → E + T | T          ← low precedence (+)
T → T * int | int | (E) ← high precedence (*)
```
Left recursion → left associativity. Deeper layer → higher precedence.

### Dangling Else

```
E → MIF | UIF
MIF → if E then MIF else MIF | OTHER
UIF → if E then E | if E then MIF else UIF
```
Rule: else matches the **nearest** unmatched if (prefer shift in LR parsing).

---

## 8. Top-Down Parsing (LL)

### Recursive Descent

- For each non-terminal, write a function trying each production
- Backtrack on mismatch → **exponential worst case**
- Must **eliminate left recursion** first

### Left Recursion Elimination

```
Original:  S → S α | β
Rewritten: S → β S'
           S' → α S' | ε
```

General: S → Sα₁ | ... | Sαₙ | β₁ | ... | βₘ  ⟹  S → β₁S' | ... | βₘS', S' → α₁S' | ... | αₙS' | ε

### Left Factoring

```
Original:   A → αβ₁ | αβ₂
Rewritten:  A → α A'
            A' → β₁ | β₂
```

### First Sets

```
First(t) = {t}                              (terminal)
If X → ε: add ε to First(X)
If X → A₁A₂...Aₙ:
    add First(A₁) - {ε}
    if ε ∈ First(A₁): add First(A₂) - {ε}
    if ε ∈ First(A₁) and ε ∈ First(A₂): add First(A₃) - {ε}
    ...
    if ALL can derive ε: add ε
```

### Follow Sets

```
1. $ ∈ Follow(S)                            (S = start symbol)
2. If Y → ...X A₁A₂...Aₙ:
     add First(A₁)-{ε} to Follow(X)
     if ε ∈ First(A₁): add First(A₂)-{ε}
     ...
     if A₁...Aₙ all derive ε: add Follow(Y) to Follow(X)
3. If Y → ...X  (X at end): add Follow(Y) to Follow(X)
```

Iterate until no changes (fixed-point).

### LL(1) Parsing Table Construction

```
For each production A → α:
  1. For each terminal b ∈ First(α):
       T[A, b] = α
  2. If ε ∈ First(α):
       For each terminal b ∈ Follow(A):
           T[A, b] = α
```

**LL(1)** iff no cell has multiple entries. Conflicts = **not LL(1)**.

Common reasons for not being LL(1): ambiguity, left recursion, not left-factored.

### LL(1) Parsing Algorithm

```
Stack = [S, $], input pointer at first token
Repeat:
  X = stack top, a = current token
  If X is non-terminal: look up T[X, a], pop X, push RHS reversed
  If X is terminal: if X == a, pop & advance; else error
Until stack empty → ACCEPT
```

---

## 9. Bottom-Up Parsing (LR)

### Key Idea

- Start from input, **reduce** substrings to non-terminals, until reaching S
- Traces **rightmost derivation in reverse**
- More powerful than LL(1): LR(1) ⊃ LL(1)

**Important fact**: if next reduction is A → β in αβγ, then γ is **all terminals**.

### Shift-Reduce Parsing

| Operation | Description |
|-----------|-------------|
| **Shift** | Push next input terminal onto stack |
| **Reduce** | Pop RHS of production from stack top, push LHS |
| **Accept** | Stack = S, input = $ |
| **Error** | No valid action |

### LR Parsing Table: Action + Goto

| | Terminal columns (Action) | Non-terminal columns (Goto) |
|---|---|---|
| Entries | sN (shift state N), rX→α (reduce), acc, blank (error) | gN (goto state N) |

### LR Parsing Algorithm

```
Stack = [<dummy, state₀>]
Repeat:
  s = top state, a = current token
  Action[s, a] = shift k   → push <a, k>, advance input
  Action[s, a] = reduce X→α → pop |α| pairs, s' = new top state, push <X, Goto[s', X]>
  Action[s, a] = accept     → done!
  Action[s, a] = blank      → error
```

---

## 10. LR(1) Items & DFA Construction

### LR(1) Item: `[X → α • β, a]`

- `α` = already on stack, `β` = expected next, `a` = lookahead for reduce
- `[X → α •, a]`: dot at end → **reduce X → α when next input is a**
- `[S → E •, $]`: **accept**

### Augmented Grammar

Add `S' → S` (or `S → E`) as new start. Initial item: `[S → • E, $]`

### Closure Algorithm

```
Closure(I):
  Repeat until no change:
    For each [X → α • Y β, a] ∈ I:
      For each production Y → γ:
        For each b ∈ First(βa):
          Add [Y → • γ, b] to I
  Return I
```

### DFA Construction

```
Start state = Closure({[S → • E, $]})
Transition(State, y) = Closure({[X → αy • β, b] | [X → α • yβ, b] ∈ State})
Repeat until no new states.
```

### Reduction Labels

- State contains `[X → α •, b]` → reduce X → α **on input b**
- State contains `[S → E •, $]` → accept

---

## 11. Parsing Conflicts

### Shift/Reduce Conflict

Same state has `[X → α • a β, b]` (shift a) and `[Y → γ •, a]` (reduce on a).

**Resolution**:
- Default: prefer **shift** (e.g., dangling else)
- Use operator **precedence** & **associativity**:
  - Higher precedence operator → reduce
  - Same precedence + left-associative → reduce
  - Same precedence + right-associative → shift

### Reduce/Reduce Conflict

Same state has `[X → α •, a]` and `[Y → β •, a]` — two reductions on same lookahead.

**More serious** than S/R. Usually fix by **rewriting the grammar**.

---

## 12. LALR(1)

- **Problem**: LR(1) DFA has too many states (thousands)
- **Solution**: Merge states with same **core** (items ignoring lookahead)
- Core of `[X → α•β, a]` is `X → α•β`
- Merge = union the lookahead sets
- Typically **~10x fewer states** than LR(1)
- May introduce new **R/R conflicts** (rare), never new S/R conflicts
- **Standard** for parser generators (yacc, bison)

### Grammar Class Hierarchy

```
All CFG ⊃ Unambiguous CFG ⊃ LR(1) ⊃ LALR(1) ⊃ SLR ⊃ LR(0)
                                        LL(1) ⊂ LR(1)
```

---

## Quick Reference: Exam Question Types

### From Spring 2023 Midterm

| Topic | What to practice |
|-------|-----------------|
| Regex matching | Find counterexamples for wrong regexes |
| Regular vs non-regular | Justify with DFA argument or counting argument |
| NFA → DFA (subset construction) | ε-closure, transition sets, accept states |
| DFA lexing | Maximal munch + priority + error handling |
| First/Follow sets | Iterative computation with ε propagation |
| LL(1) table | Fill table using First/Follow, identify conflicts |
| Is grammar LL(1)? | Check for multiply-defined table entries |
| LR(1) closure | Expand items with correct lookaheads via First(βa) |
| LR(1) DFA construction | States, transitions, reduction labels |
| Identify LR conflicts | S/R or R/R, which state, which token |
