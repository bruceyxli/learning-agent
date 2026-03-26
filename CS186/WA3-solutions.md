# Written Assignment 3 — Solutions

> CS164 Programming Languages and Compilers, Spring 2026

---

## Question 1: ChocoPy Semantic Errors

**Line 8: `name:int = 0`**
Attribute `name` in subclass `Dog` is redeclared with type `int`, but parent class `Animal` declares `name` as `str`. ChocoPy requires overridden attributes to have the same type.

**Line 9: `def speak(self)->int:`**
Method `speak` in `Dog` has return type `int`, but the overridden method in `Animal` returns `str`. Overriding methods must have the exact same signature (parameter types and return type).

**Line 12: `b:bool = a`**
Variable `b` is declared as `bool` but initialized with `a`, which has type `int`. `int` is not assignable to `bool`.

**Line 14: `nonlocal c`**
Variable `c` is not defined in any enclosing function scope. `nonlocal` requires the variable to exist in an enclosing function's local scope.

**Line 16: `x = True`**
`x` is a global variable, but there is no `global x` declaration in `bar`. An explicit `global` declaration is required to assign to a global variable inside a function.

**Line 17: `a = False`**
`a` is a parameter of the enclosing function `foo`, but there is no `nonlocal a` declaration in `bar`. An explicit `nonlocal` declaration is required to assign to a variable from an enclosing function scope.

**Line 21: `foo(z)`**
`foo` expects a parameter of type `int`, but `z` has type `Dog`. `Dog` is not assignable to `int`.

**Line 22: `len(z.name)`**
`z` has static type `Dog`, and `Dog.name` is declared as `int` (line 8). `len()` only accepts `str` or `[T]` (list types), not `int`.

---

## Question 2: Java Array Covariance

```java
class Animal {
    void speak() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    void speak() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    void speak() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog[] dogs = { new Dog(), new Dog() };
        Animal[] animals = dogs;       // array covariance: Dog[] -> Animal[]
        animals[0].speak();            // invokes speak() on element
        animals[1] = new Cat();        // throws ArrayStoreException!
    }
}
```

### Explanation

**Why it compiles:** Java's array covariance allows `Dog[]` to be assigned to `Animal[]` because `Dog` is a subclass of `Animal`. The static type of `animals` is `Animal[]`, so the compiler permits storing any `Animal` subtype (including `Cat`) into the array — the assignment `animals[1] = new Cat()` is statically valid.

**Why it throws at runtime:** The actual runtime type of the array object is `Dog[]`, which can only hold `Dog` instances. When the JVM attempts to store a `Cat` object into a `Dog[]`, it performs a runtime type check and throws `ArrayStoreException` because `Cat` is not a `Dog`. This is a fundamental limitation of Java's covariant arrays — the static type system is too permissive, so the JVM must insert runtime checks to maintain type safety.

---

## Question 3: Calculator — Binary Subtraction

### Calculator.jflex changes

**Line 03** — remove the optional minus from the Integer macro:

```
Integer = [0-9]+
```

**Add new rule** (between the `"+"` rule and the `"("` rule):

```
"-"            { return symbol(CalculatorTokens.MINUS); }
```

Complete modified file:

```
/* Calculator.jflex */
01. /* Macros (regexes used in rules below) */
02. Whitespace = [ \t\n\r]
03. Integer = [0-9]+                                           /* CHANGED */
04. %%
05.
06. <YYINITIAL> {
07.     {Whitespace}+  {                                                   }
08.     {Integer}+     { return symbol(CalculatorTokens.INTEGER);          }
09.     "+"            { return symbol(CalculatorTokens.PLUS);             }
10.     "-"            { return symbol(CalculatorTokens.MINUS);            } /* NEW */
11.     "("            { return symbol(CalculatorTokens.LPAREN);           }
12.     ")"            { return symbol(CalculatorTokens.RPAREN);           }
13.     <<EOF>>        { return symbol(CalculatorTokens.EOF);              }
14. }
```

### Calculator.cup changes

1. **Add** `non terminal Node atom;` (new non-terminal)
2. **Change** precedence to include MINUS: `precedence left PLUS, MINUS;`
3. **Replace** grammar rules with two-nonterminal grammar

Complete modified file:

```
/* Calculator.cup */
01. terminal String INTEGER;
02. terminal PLUS;
03. terminal MINUS;
04. terminal LPAREN, RPAREN;
05. terminal UNRECOGNIZED;
06.
07. non terminal Node expr;
08. non terminal Node atom;                                    /* NEW */
09.
10. precedence left PLUS, MINUS;                               /* CHANGED */
11.
12. /* The start symbol. */
13. start with expr;
14.
15. /***** BEGIN PARSER RULES *****/
16.
17. expr ::= atom:a                    {: RESULT = a;              :}
18.        | expr:l PLUS atom:r         {: RESULT = new Add(l, r);  :}
19.        | expr:l MINUS atom:r        {: RESULT = new Sub(l, r);  :}
20.        | MINUS atom:a               {: RESULT = new Neg(a);     :}
21.        ;
22.
23. atom ::= INTEGER:lit               {: RESULT = new Int(lit);    :}
24.        | LPAREN expr:e RPAREN       {: RESULT = e;              :}
25.        ;
26.
27. /***** END PARSER RULES *****/
```

### Why this works

- **Binary subtraction**: `expr MINUS atom` handles e.g. `1 - 2`.
- **`-123 + 456 + 789` is valid**: `MINUS atom(123)` reduces to `expr` (Neg), then `expr PLUS atom(456)`, then `expr PLUS atom(789)`.
- **`123 + 456 + -789` is invalid**: After `expr PLUS`, the parser expects an `atom`. An `atom` can only begin with `INTEGER` or `LPAREN` — a bare `MINUS` token cannot start an `atom`, so this produces a parse error.
- **`123 + (-789)` is still valid**: `LPAREN MINUS atom(789) RPAREN` reduces to `atom` (since `MINUS atom` -> `expr` inside the parentheses, then `LPAREN expr RPAREN` -> `atom`).
- **No ambiguity**: The grammar is inherently unambiguous because binary operators always have `expr` on the left and `atom` on the right, forcing left-associativity by construction. No shift/reduce or reduce/reduce conflicts arise.

---

## Question 4: ChocoPy List Type Hierarchy

The hierarchy:

```
Creature
├── Bird
│   ├── Eagle
│   └── Sparrow
├── Fish
│   ├── Salmon
│   └── Tuna
└── Mammal
    └── Whale
```

The type of a list literal `[e1, e2, ...]` is `[T]` where `T` is the **least upper bound** (LUB / join) of the element types.

**(a)** `[e, sp]` where `e: Eagle`, `sp: Sparrow`

- LUB(Eagle, Sparrow) = **Bird**
- **Type: `[Bird]`**

**(b)** `[w, m]` where `w: Whale`, `m: Mammal`

- LUB(Whale, Mammal) = **Mammal** (Whale is a subtype of Mammal)
- **Type: `[Mammal]`**

**(c)** `[t, e, w]` where `t: Tuna`, `e: Eagle`, `w: Whale`

- LUB(Tuna, Eagle) = Creature (Tuna in Fish, Eagle in Bird, both under Creature)
- LUB(Creature, Whale) = Creature (Whale in Mammal in Creature)
- **Type: `[Creature]`**

---

## Question 5: Typing Derivation Tree

Given: `O = {int/a, int/b}`

Program:

```python
a : int = 0
b : int = 0
for a in [1, 2]:
    b = a + b
```

### Step-by-step derivation (leaves -> root)

```
(1)  O |- 0 : int                                              [Int]
(2)  int <= int                                                 [Subtype-Refl]
(3)  O |- a : int = 0                                          [VarDef] from (1), (2)

(4)  O |- 0 : int                                              [Int]
(5)  int <= int                                                 [Subtype-Refl]
(6)  O |- b : int = 0                                          [VarDef] from (4), (5)

(7)  O |- 1 : int                                              [Int]
(8)  O |- 2 : int                                              [Int]
(9)  O |- [1, 2] : [int]                                       [List] from (7), (8)

(10) O(a) = int                                                 [Env-Lookup]
(11) O |- a : int                                               [Var] from (10)

(12) O(b) = int                                                 [Env-Lookup]
(13) O |- b : int                                               [Var] from (12)

(14) O |- a + b : int                                           [IntAdd] from (11), (13)
(15) int <= O(b) = int                                          [Subtype-Refl]
(16) O |- b = a + b                                             [Assign] from (14), (15)

(17) O(a) = int                                                 [Env-Lookup]
(18) O |- for a in [1, 2]: b = a + b                            [For] from (9), (17), (16)

(19) O |- program                                               [Program] from (3), (6), (18)
```

### Inverted-tree representation

```
 O|-0:int  int<=int    O|-0:int  int<=int    O|-1:int  O|-2:int     O(a)=int    O(b)=int
 ─────────────────     ─────────────────     ──────────────────     ────────    ────────
 O|- a:int=0           O|- b:int=0           O|-[1,2]:[int]        O|-a:int    O|-b:int
    [VarDef]              [VarDef]               [List]             ─────────────────────
                                                                     O|- a+b : int [IntAdd]
                                                                        int <= int
                                                                   ─────────────────────
                                                              O(a)=int   O|- b=a+b [Assign]
                                                 ──────────────────────────────────────────
                                                   O|- for a in [1,2]: b=a+b        [For]
 ─────────────────────────────────────────────────────────────────────────────────────────
                              O |- program is well-typed                        [Program]
```

---

## Question 6: Tuple Type Rules

### (a) Tuple literal

```
  O |- e_1 : T_1    O |- e_2 : T_2    ...    O |- e_k : T_k
 ─────────────────────────────────────────────────────────────  [Tuple]
         O |- (e_1, e_2, ..., e_k) : (T_1, T_2, ..., T_k)
```

Each element is independently type-checked, and the tuple type is the product of all element types.

### (b) Tuple indexing

```
 O |- e : (T_1, T_2, ..., T_k)    i is an integer literal    0 <= i < k
 ──────────────────────────────────────────────────────────────────────────  [TupleIndex]
                            O |- e[i] : T_{i+1}
```

The index `i` must be an integer **literal** (not an arbitrary expression) so the type checker can statically determine which element type to return. The index must be in bounds (`0 <= i < k`).

### (c) Element-wise tuple addition

```
 O |- e_1 : (S_1, S_2, ..., S_n)    O |- e_2 : (U_1, U_2, ..., U_n)
 For each j in {1,...,n}:  O |- a_j + b_j : T_j   (where a_j : S_j, b_j : U_j)
 ────────────────────────────────────────────────────────────────────────────────  [TupleAdd]
                    O |- e_1 + e_2 : (T_1, T_2, ..., T_n)
```

Key properties:

- Both tuples must have the **same arity** `n` (otherwise it is a type error).
- For each position `j`, the rule delegates to the **existing `+` typing rules** to determine whether `S_j + U_j` is well-typed and what the result type `T_j` is.
- This is **maximally general** — it makes no assumptions about which types support `+`. It works for `int + int -> int`, `str + str -> str`, `[T] + [T] -> [T]`, and even **recursively** for nested tuples (e.g. `((1,2), 5) + ((5,6), 10)` applies this same rule at the inner level to get `((6,8), 15)`).
