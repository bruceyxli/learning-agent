# CS164 Midterm 2 Cheatsheet (Lectures 9–14)

---

## 1. Semantic Analysis Overview

**Last front-end phase** — catches errors that parsing cannot:
- Undeclared variables, type mismatches, invalid inheritance
- Formal tool: **inference rules** (like regex→lexer, CFG→parser)

ChocoPy checks: all identifiers declared, types correct, inheritance valid, no duplicate class/attribute defs, reserved identifiers not misused.

---

## 2. Scope (Static Scoping)

**Static scope**: determined by program text, not runtime behavior.

**Most-closely nested rule**: use the declaration in the innermost enclosing scope.

**ChocoPy scoping rules**:
- Class names = globally visible (can use before definition, but superclass must be defined before subclass)
- Attributes & methods have **separate namespace** from variables/functions
- `nonlocal x`: x must exist in an enclosing non-global scope
- `global x`: x must exist in the global scope
- Assignment to a variable requires `global`/`nonlocal` or local declaration
- No `return` outside a function/method
- Cannot override attributes from superclass
- First param of method in class C must have type C
- Overriding methods: same signature (except first param type)
- **Multi-pass** needed (class names can be forward-referenced)

---

## 3. Types & Type Systems

**Type** = set of values + set of operations

| Strategy | When checked | Examples |
|----------|-------------|---------|
| Static | Compile time | C, Java, ChocoPy |
| Dynamic | Runtime | Python, Scheme |
| Untyped | Never | Machine code |

---

## 4. Inference Rules

```
⊢ Hypothesis₁   ...   ⊢ Hypothesisₙ
─────────────────────────────────────     [RuleName]
           ⊢ Conclusion
```

- `O ⊢ e : T` = "under environment O, expression e has type T"
- `O ⊢ s` = "under environment O, statement s typechecks"
- **Soundness**: if `⊢ e : T` then e evaluates to a value of type T

---

## 5. Type Environment O

`O` = mapping from identifiers → types. `O(x) = T` means x has type T in current scope.

```
[var-read]    O(id) = T             [int]    i is integer literal
              ─────────────                  ─────────────────
              O ⊢ id : T                     O ⊢ i : int
```

Function type in O: `O(f) = {$ret:T₀, x₁:T₁, ..., xₙ:Tₙ, v₁:T'₁, ..., vₘ:T'ₘ}`
- `$ret` = return type, `xᵢ` = params, `vⱼ` = locals/nested funcs

**O[T/x]** = extend O so x maps to T, everything else unchanged.

Full judgment: **O, M, C, R ⊢ e : T**
- O = variable/function env, M = method/attribute env, C = current class, R = return type

---

## 6. Key Type Rules (Quick Reference)

### Literals & Expressions
| Rule | Expression | Type |
|------|-----------|------|
| [int] | integer literal | int |
| [bool] | True / False | bool |
| [str] | string literal | str |
| [none] | None | object |
| [add] | int + int | int |
| [negate] | -int | int |
| [less] | int < int | bool |
| [and/or] | bool ∧ bool | bool |
| [not] | not bool | bool |
| [str-concat] | str + str | str |
| [str-select] | str[int] | str |
| [str-compare] | str == str | bool |
| [new] | T() where T is class | T |

### Assignment
```
[var-assign]    O(id) = T    O ⊢ e : T₁    T₁ ≤ T
                ──────────────────────────────────────
                         O ⊢ id = e : T₁
```

### Lists
```
[list-literal]    O ⊢ eᵢ : Tᵢ    T = T₁ ⊔ T₂ ⊔ ... ⊔ Tₙ
                  ──────────────────────────────────────────
                        O ⊢ [e₁,...,eₙ] : [T]

[list-concat]     O ⊢ e₁ : [T₁]    O ⊢ e₂ : [T₂]    T = T₁ ⊔ T₂
                  ──────────────────────────────────────────────────
                              O ⊢ e₁ + e₂ : [T]
```

### Function Call
```
[invoke]    O ⊢ eᵢ : T''ᵢ    O(f) = {$ret:T₀, x₁:T₁,...,xₙ:Tₙ,...}    ∀i: T''ᵢ ≤ Tᵢ
            ────────────────────────────────────────────────────────────────────
                                   O ⊢ f(e₁,...,eₙ) : T₀
```

### Method Dispatch
```
[dispatch]    O,M ⊢ e₁ : T₁    M(T₁, f) = {$ret:T₀, self:T,...}
              O,M ⊢ eᵢ : T''ᵢ    T₁ ≤ T    ∀i≥2: T''ᵢ ≤ Tᵢ
              ──────────────────────────────────────────────────
                         O,M ⊢ e₁.f(e₂,...,eₙ) : T₀
```

### None & [] Special Rules
- `None` can be assigned to / passed as non-primitive types (not int, str, bool)
- `[]` can be assigned to / passed as any list type
- `return None` requires R is not int/str/bool

---

## 7. Subtyping

`X ≤ Y` means X can be used where Y is expected (X is subclass of Y).

- **Reflexive**: X ≤ X
- **Transitive**: X ≤ Y ∧ Y ≤ Z → X ≤ Z
- **Inheritance**: class B(A) → B ≤ A
- Everything ≤ `object`

**Soundness theorem**: ∀E. dynamic_type(E) ≤ static_type(E)

### LUB (Least Upper Bound)
`lub(X, Y)` = least common ancestor in inheritance tree.

Used for: list literals `[B(), C()] : [lub(B,C)]`, list concat, if-else expressions.

---

## 8. Stack Machines

Simple evaluation model: no variables/registers, just a **stack** for intermediate results.

**With accumulator**: result always in `acc` (register `a0`), reduces memory ops.

**Key invariant**: after evaluating any expression, the stack is restored to its state before evaluation.

---

## 9. RISC-V Assembly

### Registers
| Register | Role |
|----------|------|
| `a0` | Accumulator (expression result) |
| `sp` | Stack pointer (grows downward) |
| `fp` | Frame pointer (stable within function) |
| `ra` | Return address |
| `t1` | Temporary |

### Instructions
| Instruction | Effect |
|------------|--------|
| `li reg, imm` | reg ← imm |
| `mv r1, r2` | r1 ← r2 |
| `lw r1, off(r2)` | r1 ← Mem[r2+off] |
| `sw r1, off(r2)` | Mem[r2+off] ← r1 |
| `add r1, r2, r3` | r1 ← r2 + r3 |
| `sub r1, r2, r3` | r1 ← r2 - r3 |
| `addi r1, r2, imm` | r1 ← r2 + imm |
| `beq r1, r2, label` | if r1=r2 jump |
| `j label` | unconditional jump |
| `jal label` | jump, save return addr in ra |
| `jr reg` | jump to address in reg |

### Macros
```
push t  =  sw t, 0(sp);  addi sp, sp, -4
pop     =  addi sp, sp, 4
t ← top =  lw t, 4(sp)
```

---

## 10. Code Generation (cgen)

`cgen(e)` generates RISC-V code for expression e. **Result in a0, stack preserved.**

### Constants
```
cgen(i) = li a0, i
```

### Addition / Subtraction
```
cgen(e₁ + e₂) =           cgen(e₁ - e₂) =
  cgen(e₁)                  cgen(e₁)
  push a0                   push a0
  cgen(e₂)                  cgen(e₂)
  t1 ← top                  t1 ← top
  add a0, t1, a0            sub a0, t1, a0
  pop                       pop
```

**Why not store e₁ in t1 directly?** Fails for nested expressions — cgen(e₂) would overwrite t1.

### Conditional
```
cgen(if e₁ = e₂ then e₃ else e₄) =
  cgen(e₁)
  push a0
  cgen(e₂)
  t1 ← top
  pop
  beq a0, t1, true_branch
false_branch:
  cgen(e₄)
  j end_if
true_branch:
  cgen(e₃)
end_if:
```
Each if needs **unique labels**.

---

## 11. Activation Record (AR) & Functions

### AR Layout (for `f(x₁, ..., xₙ)`)
```
High addr  ┌──────────┐
           │  old FP  │
           ├──────────┤
           │   xₙ     │  fp + 4*n
           ├──────────┤
           │   ...    │
           ├──────────┤
           │   x₁     │  fp + 4
           ├──────────┤
           │   RA     │  ← fp points here
           ├──────────┤
Low addr   │  temps   │  ← sp (grows down)
           └──────────┘
```

AR size = **4*(n+2)** bytes (n params + RA + old FP).

### Function Call
```
cgen(f(e₁,...,eₙ)) =
  push fp                # save caller's frame pointer
  cgen(eₙ); push a0     # push args in REVERSE order
  ...
  cgen(e₁); push a0
  jal f_entry            # jump (ra ← return addr)
```

### Function Definition
```
cgen(def f(x₁,...,xₙ) = e) =
f_entry:
  mv fp, sp              # set frame pointer
  push ra                # save return address
  cgen(e)                # generate body code
  ra ← top               # restore ra
  addi sp, sp, z         # deallocate AR (z = 4*n + 8)
  lw fp, 0(sp)           # restore old fp
  jr ra                  # return
```

### Variable Access
```
cgen(xᵢ) = lw a0, (4*i)(fp)     # i-th parameter at fp + 4*i
```
Use `fp` (stable) not `sp` (moves with push/pop).

---

## 12. Temporaries in the AR (Revised cgen)

**Problem**: push/pop for every intermediate value is slow.
**Solution**: pre-allocate temp slots in AR using `NT(e)`.

### NT Equations
```
NT(int) = 0                NT(id) = 0
NT(e₁ + e₂) = max(NT(e₁), 1 + NT(e₂))
NT(e₁ - e₂) = max(NT(e₁), 1 + NT(e₂))
NT(if e₁=e₂ then e₃ else e₄) = max(NT(e₁), 1+NT(e₂), NT(e₃), NT(e₄))
NT(f(e₁,...,eₙ)) = max(NT(e₁)+n-1, ..., NT(eₙ))
```

### Revised cgen (with nt parameter)
```
cgen(e₁ + e₂, nt) =
  cgen(e₁, nt)
  sw a0, -nt(fp)          # store in temp slot
  cgen(e₂, nt + 4)        # next slot
  lw t1, -nt(fp)          # reload e₁
  add a0, t1, a0
```
Temps at fixed negative offsets from fp. **No sp adjustment needed.**

Revised AR size = **(2 + n + NT(e))** words.

---

## 13. Object Layout (OO Code Generation)

### ChocoPy Object Layout
```
Offset 0:   Class Tag        (identifies the class)
Offset 4:   Object Size      (in words)
Offset 8:   Dispatch Pointer (→ dispatch table)
Offset 12:  Attribute 1
Offset 16:  Attribute 2
...
```

### Subclass Layout Rule (Prefix Rule)
Subclass appends new attributes **after** inherited ones → inherited attribute offsets unchanged.
```
class A: a, d       → [Atag|5|*|a|d]
class B(A): a, d, b → [Btag|6|*|a|d|b]      a always at offset 12
class C(A): a, d, c → [Ctag|6|*|a|d|c]      d always at offset 16
```
This ensures parent class methods work on subclass objects.

---

## 14. Dynamic Dispatch (Dispatch Tables)

Each class has a **dispatch table** = array of method entry points.

**Key rule**: method `f` has the **same offset** in the dispatch table of a class and all its subclasses.

```
         A       B       C
Offset
  0      fA      fB      fA      ← f (B overrides, C inherits)
  4              g       h       ← new methods appended
```

### Calling `e.f()`
1. Evaluate `e` → object `x`
2. Read `x`'s dispatch pointer → table `D`
3. Call `D[Offset_f](x)` where `self` = `x`

`self` is passed as the **first argument** to all methods.

---

## 15. Typing Derivation Trees (How to Build)

| Step | Action |
|------|--------|
| 1 | Identify O (type environment) at that point |
| 2 | Start from leaves: constants → [Int]/[Str]/[Bool], variables → [Var] lookup O |
| 3 | Combine upward: each node = one inference rule |
| 4 | Check subtyping where needed (assignments, function args) |

Two formats (both accepted on exam):
- **Numbered list**: (1) O ⊢ 0:int [Int], (2) int ≤ int [Refl], ...
- **Tree**: hypotheses above the line, conclusion below

---

## Quick Reference: Exam Traps

| Trap | Watch out for |
|------|--------------|
| Subtyping direction | `T_arg ≤ T_param` (not the other way!) |
| None assignment | Cannot assign None to int/str/bool |
| [] assignment | Can only assign to list-type variables |
| Scope of method params | self must have type of enclosing class |
| Override rules | Same signature required (except self type) |
| cgen stack invariant | Stack must be preserved after evaluating any expression |
| Naive register optimization | Fails for nested expressions |
| AR parameter order | Args pushed in **reverse** order |
| Variable access | Use fp + offset (not sp) |
| Dispatch table offset | Same method = same offset across class hierarchy |
| NT(constant) = 0 | Constants don't need temp slots |
| Unique labels | Each if/while needs unique branch labels |
