# Lectures 9-11: Semantic Analysis & Typechecking in ChocoPy

> 日期: 2026-03-18 | 难度: ⭐⭐⭐⭐ | 状态: 学习中
>
> Slides: [lecture9type.pdf](../materials/slides/lecture9type.pdf)

## 概要 Summary

Semantic analysis is the compiler's last front-end phase — it catches errors that lexing and parsing cannot detect (like undeclared variables and type mismatches). This lecture covers **scope rules**, **type systems**, **inference rules notation**, and the **complete ChocoPy type rules** including subtyping, lists, functions, methods, and attributes.

---

## 核心知识点 Key Concepts

### 1. Semantic Analysis Overview / 语义分析概述

> 📑 **Slides 1-6**
> ![Slide 1](images/lec09-11/slide-001.png)
> ![Slide 2](images/lec09-11/slide-002.png)
> ![Slide 3](images/lec09-11/slide-003.png)
> ![Slide 4](images/lec09-11/slide-004.png)
> ![Slide 5](images/lec09-11/slide-005.png)
> ![Slide 6](images/lec09-11/slide-006.png)

**中文解释**：

语义分析（Semantic Analysis）是编译器前端（front end）的最后一个阶段。之前的阶段：
- **词法分析（Lexical Analysis）**：检测非法的 token
- **语法分析（Parsing）**：检测不合法的 parse tree 结构

语义分析捕捉那些语法正确但**语义错误**的程序，例如：
- `return x + 3` — 变量 `x` 未声明（undeclared variable）
- `y: str = "abc"; print(y % 3)` — 类型不匹配（type mismatch）

**English**:

Semantic analysis is the last front-end phase of a compiler. Parsing cannot catch all errors — some language constructs are **not context-free**. For example, "all used variables must be declared" (scoping) and "methods must be invoked with proper argument types" (typing) require semantic checks beyond what a CFG can express.

ChocoPy's semantic analysis checks:
1. All identifiers are declared
2. Types are correct
3. Inheritance relationships are valid
4. Classes are defined only once
5. Attributes/methods in a class are defined only once
6. Reserved identifiers are not misused

**关联知识点**：`[[Lexical Analysis]]` `[[Parsing]]` `[[Type Systems]]`

---

### 2. Scope / 作用域

> 📑 **Slides 7-19**
> ![Slide 7](images/lec09-11/slide-007.png)
> ![Slide 8](images/lec09-11/slide-008.png)
> ![Slide 9](images/lec09-11/slide-009.png)
> ![Slide 10](images/lec09-11/slide-010.png)
> ![Slide 11](images/lec09-11/slide-011.png)

**中文解释**：

**作用域（Scope）** 是指标识符（identifier）在程序中可访问的区域。

- **静态作用域（Static Scope）**：作用域仅由程序文本决定，与运行时行为无关。ChocoPy 使用静态作用域。
- **动态作用域（Dynamic Scope）**：作用域取决于程序执行。早期 Lisp、Perl 使用动态作用域。

ChocoPy 中引入标识符的方式：
- Class declarations（类声明）
- Attribute definitions（属性定义）
- Method definitions（方法定义）
- Variable declarations（变量声明）
- Function definitions（函数定义）
- Formal parameters（形参）

**注意**：属性和方法的命名空间（namespace）与其他标识符是分开的。

**English**:

The **scope** of an identifier is the portion of a program where that identifier is accessible. The same name may refer to different things in different scopes (but scopes for the same name don't overlap).

**Most-closely nested rule（最近嵌套规则）**: When multiple declarations of `x` exist, the one in the innermost enclosing scope is used.

Implementation uses **symbol tables（符号表）** — a data structure tracking current bindings of identifiers:
- Before processing a block, add the new binding (overriding any existing one)
- After processing the block, remove the binding and restore the old one

**例子 Example**：

```python
x: bool = False
u: int = 0

def f(x: int) -> None:     # x here is int, shadows global x (bool)
    global u
    y: int = 1
    def g(x: int) -> None:  # x here shadows f's x
        nonlocal y           # refers to f's y
        global u
        y = 9
        print(u)
        print(x)
    g(x + y)
    print(x)     # still f's parameter x
    print(y)     # y may have been modified by g

f(1)
print(x)         # global x (bool), unaffected by f's parameter
```

**关联知识点**：`[[Symbol Tables]]` `[[AST Traversal]]`

---

### 3. Scope Special Cases in ChocoPy / ChocoPy 作用域特殊规则

> 📑 **Slides 15-22**
> ![Slide 15](images/lec09-11/slide-015.png)
> ![Slide 16](images/lec09-11/slide-016.png)
> ![Slide 17](images/lec09-11/slide-017.png)
> ![Slide 18](images/lec09-11/slide-018.png)
> ![Slide 20](images/lec09-11/slide-020.png)
> ![Slide 21](images/lec09-11/slide-021.png)

**中文解释**：

并非所有标识符都遵循最近嵌套规则。ChocoPy 中的特殊情况：

1. **类名（Class names）** — 全局可见（globally visible），可以在定义之前使用（use before definition）
   - 例外：如果 B 继承 A，则 A 必须在 B 之前定义
2. **方法和属性名（Method/Attribute names）** — 方法可以在父类中定义，在子类中使用；方法可以被重写（override），但必须保持相同的签名（signature）；属性不能在子类中重新定义
3. **多遍扫描（Multi-pass）** — 因为类名可以前向引用，语义分析不能在一遍中完成。至少需要：
   - Pass 1: 收集所有类名
   - Pass 2: 执行检查

**English**:

Semantic checks specific to ChocoPy:
- Variables, attributes, functions, methods, and parameters **cannot conflict** within a scope
- `nonlocal x`: x must be defined in an enclosing (non-global) scope
- `global x`: x must be defined in the global scope
- If you assign to a variable (or use it as a `for` loop target), it must be declared `global`/`nonlocal` or explicitly declared locally
- No `return` statement outside a function/method body
- A class cannot override an attribute from any superclass
- The first parameter of a method in class C must have type C
- Overriding methods must have the same signature (except first param type)

**例子 Example** (use before definition):
```python
class Foo(object):
    x: "Bar" = None    # Bar used before it's defined — OK!

class Bar(object):
    ...
```

**关联知识点**：`[[Inheritance]]` `[[Multi-pass Compilation]]`

---

### 4. Types and Type Systems / 类型与类型系统

> 📑 **Slides 23-28**
> ![Slide 23](images/lec09-11/slide-023.png)
> ![Slide 24](images/lec09-11/slide-024.png)
> ![Slide 25](images/lec09-11/slide-025.png)
> ![Slide 26](images/lec09-11/slide-026.png)
> ![Slide 27](images/lec09-11/slide-027.png)

**中文解释**：

**类型（Type）** = 一组值（a set of values）+ 一组对该值的操作（a set of operations）

**类型系统（Type System）** 规定了哪些操作对哪些类型有效。类型检查（Type Checking）确保操作使用了正确的类型。

三种语言类型策略：
| 策略 | 说明 | 示例 |
|------|------|------|
| **Statically typed（静态类型）** | 编译时检查 | C, Java, ChocoPy |
| **Dynamically typed（动态类型）** | 运行时检查 | Python, Scheme |
| **Untyped（无类型）** | 不做类型检查 | Machine code |

**静态 vs 动态之争（The Type Wars）**：
- 静态类型：编译时捕获错误，避免运行时开销
- 动态类型：更灵活，快速原型开发更容易
- 实践中：大多数代码用静态类型语言写，但有"逃生机制"（如 C 的 unsafe cast）

**English**:

A **type** is a set of values together with a set of operations on those values. A **type system** specifies which operations are valid for which types. The goal of type checking is to ensure operations are used with correct types — it enforces the intended interpretation of values.

**关联知识点**：`[[Static vs Dynamic Typing]]` `[[Type Inference]]`

---

### 5. Rules of Inference / 推理规则

> 📑 **Slides 33-46**
> ![Slide 33](images/lec09-11/slide-033.png)
> ![Slide 34](images/lec09-11/slide-034.png)
> ![Slide 35](images/lec09-11/slide-035.png)
> ![Slide 38](images/lec09-11/slide-038.png)
> ![Slide 39](images/lec09-11/slide-039.png)
> ![Slide 40](images/lec09-11/slide-040.png)
> ![Slide 42](images/lec09-11/slide-042.png)
> ![Slide 44](images/lec09-11/slide-044.png)
> ![Slide 45](images/lec09-11/slide-045.png)

**中文解释**：

编译器的三种形式化工具：
- **正则表达式** → 词法分析器
- **上下文无关文法** → 语法分析器
- **推理规则（Rules of Inference）** → 类型检查器

推理规则的形式：**如果假设成立，则结论成立**

符号约定：
- `∧` = "and"（与）
- `⇒` = "if-then"（如果-那么）
- `x : T` = "x has type T"（x 的类型是 T）
- `⊢ e : T` = "we can prove that e has type T"（我们可以证明 e 的类型是 T）

推理规则的标准写法：
```
⊢ Hypothesis₁   ...   ⊢ Hypothesisₙ
─────────────────────────────────────
           ⊢ Conclusion
```

**English**:

The formal notation for type checking uses **logical rules of inference**. An inference rule has the form:

```
( Hypothesis₁ ∧ ... ∧ Hypothesisₙ ) ⇒ Conclusion
```

Two basic rules:

**[int]**: `⊢ i : int` (where i is an integer constant — no hypotheses needed)

**[add]**:
```
⊢ e₁ : int    ⊢ e₂ : int
──────────────────────────
    ⊢ e₁ + e₂ : int
```

**例子 Example** — typing `1 + 2`:
```
  ⊢ 1 : int    ⊢ 2 : int
  ─────────────────────────
      ⊢ 1 + 2 : int
```

**Soundness（健全性）**: A type system is **sound** if whenever `⊢ e : T`, then e evaluates to a value of type T. We only want sound rules — but some sound rules are better (more precise) than others.

**关联知识点**：`[[Formal Logic]]` `[[Type Soundness]]`

---

### 5b. How to Build a Typing Derivation Tree / 如何构建类型推导树

**中文解释**：

类型检查的推导过程可以表示为一棵**倒置树（inverted tree）** — 叶子在上，根在下。每个节点对应一条类型规则，假设（hypotheses）在横线上方，结论（conclusion）在下方。

**构建步骤**：

| 步骤 | 做什么 |
|------|--------|
| 1. 画 AST | 理解程序的树结构 |
| 2. 确定 O | 写出类型环境（哪些变量有什么类型） |
| 3. 从叶子开始 | 常量用 [Int]/[Str]/[Bool]，变量用 [Var] 查 O |
| 4. 向上组合 | 每个节点选对应规则，检查假设是否满足 |
| 5. 合到根 | 整个程序 type checks |

**常用规则速查**：

| 规则 | 用于 | 关键条件 |
|------|------|---------|
| `[Int]` | 整数常量 `0, 1, 2...` | 无假设（axiom） |
| `[Var]` | 变量读取 `a, b...` | 查 `O(id) = T` |
| `[IntAdd]` | `e₁ + e₂` | 两边都是 int |
| `[Assign]` | `id = e` | `T_e ≤ O(id)` |
| `[VarDef]` | `id: T = e` | `T_e ≤ T` |
| `[List]` | `[e₁, ..., eₙ]` | 结果类型 `[lub(T₁...Tₙ)]` |
| `[For]` | `for id in e: b` | `e : [T₁]`, `T₁ ≤ O(id)` |

**例子 Example** — 完整推导 `a:int=0; b:int=0; for a in [1,2]: b=a+b`（O = {int/a, int/b}）：

写法一：编号列表（容易写，不容易漏步骤）
```
(1)  O ⊢ 0 : int                                    [Int]
(2)  int ≤ int                                       [Subtype-Refl]
(3)  O ⊢ a : int = 0                                [VarDef] from (1), (2)
(4)  O ⊢ 0 : int                                    [Int]
(5)  int ≤ int                                       [Subtype-Refl]
(6)  O ⊢ b : int = 0                                [VarDef] from (4), (5)
(7)  O ⊢ 1 : int                                    [Int]
(8)  O ⊢ 2 : int                                    [Int]
(9)  O ⊢ [1, 2] : [int]                             [List] from (7), (8)
(10) O(a) = int → O ⊢ a : int                       [Var]
(11) O(b) = int → O ⊢ b : int                       [Var]
(12) O ⊢ a + b : int                                [IntAdd] from (10), (11)
(13) int ≤ O(b) = int                                [Subtype-Refl]
(14) O ⊢ b = a + b                                  [Assign] from (12), (13)
(15) O(a) = int, int ≤ int                           [Env-Lookup]
(16) O ⊢ for a in [1, 2]: b = a + b                 [For] from (9), (15), (14)
(17) O ⊢ program                                    [Program] from (3), (6), (16)
```

写法二：直接画树（更直观）
```
O⊢0:int  int≤int    O⊢0:int  int≤int    O⊢1:int  O⊢2:int    O⊢a:int  O⊢b:int
────────────────     ────────────────     ───────────────      ─────────────────
 O⊢a:int=0            O⊢b:int=0          O⊢[1,2]:[int]        O⊢a+b:int
                                                                 int≤int
                                                              ───────────
                                                O(a)=int       O⊢b=a+b
                                          ─────────────────────────────────
                                           O⊢ for a in [1,2]: b=a+b
────────────────────────────────────────────────────────────────────────────
                         O ⊢ program
```

两种写法考试都给分，选顺手的即可。

**关联知识点**：`[[Inference Rules]]` `[[Type Environment]]` `[[AST]]`

---

### 6. Type Rules for Expressions / 表达式类型规则

> 📑 **Slides 47-54**
> ![Slide 47](images/lec09-11/slide-047.png)
> ![Slide 48](images/lec09-11/slide-048.png)
> ![Slide 49](images/lec09-11/slide-049.png)
> ![Slide 50](images/lec09-11/slide-050.png)
> ![Slide 51](images/lec09-11/slide-051.png)
> ![Slide 52](images/lec09-11/slide-052.png)
> ![Slide 53](images/lec09-11/slide-053.png)
> ![Slide 54](images/lec09-11/slide-054.png)

**中文解释**：

ChocoPy 的基本类型规则汇总：

| 规则名 | 内容 |
|--------|------|
| **[int]** | 整数常量的类型是 `int` |
| **[bool-true/false]** | `True`/`False` 的类型是 `bool` |
| **[str]** | 字符串常量的类型是 `str` |
| **[none]** | `None` 的类型是 `object` |
| **[add]** | `int + int → int`（同理 `*`, `-`, `//`, `%`） |
| **[negate]** | `-int → int` |
| **[less]** | `int < int → bool`（同理 `>=`, `<=`, `>`, `==`, `!=`） |
| **[and]** | `bool and bool → bool`（同理 `or`, `==`, `!=`） |
| **[not]** | `not bool → bool` |
| **[str-concat]** | `str + str → str` |
| **[str-select]** | `str[int] → str` |
| **[str-compare]** | `str == str → bool` |
| **[str-len]** | `len(str) → int` |
| **[is]** | `e₁ is e₂ → bool`（当 T₁, T₂ 不是 int, str, bool 时） |
| **[new]** | `T() → T`（如果 T 是一个类） |

**English**:

These rules form the foundation. Each rule specifies what types the subexpressions must have and what type the resulting expression gets. Type checking builds a **proof tree** — the root is the whole statement, each node applies one rule, and leaves are rules with no hypotheses (like constants).

**例子 Example** — typing `while not False: 1 + 2 * 3`:
```
                         ⊢ False : bool
                         ────────────────    ⊢ 1 : int   ⊢ 2 : int   ⊢ 3 : int
                       ⊢ not False : bool                ─────────────────────
                                                           ⊢ 2 * 3 : int
                                                         ─────────────────────
                                                          ⊢ 1 + 2 * 3 : int
───────────────────────────────────────────────────────────────────────────
                    ⊢ while not False: 1 + 2 * 3
```

**关联知识点**：`[[Typing Derivation Trees]]` `[[ChocoPy Expressions]]`

---

### 7. Type Environments / 类型环境

> 📑 **Slides 61-68**
> ![Slide 61](images/lec09-11/slide-061.png)
> ![Slide 62](images/lec09-11/slide-062.png)
> ![Slide 63](images/lec09-11/slide-063.png)
> ![Slide 64](images/lec09-11/slide-064.png)
> ![Slide 66](images/lec09-11/slide-066.png)
> ![Slide 67](images/lec09-11/slide-067.png)

**中文解释**：

问题：变量引用 `x` 的类型是什么？仅凭 `⊢ x : ?` 无法确定 — 我们需要知道 `x` 在当前作用域中被声明为什么类型。

解决方案：引入**类型环境（Type Environment）** `O`，它是从标识符到类型的映射。

- `O ⊢ e : T` 读作："在 O 给出的类型假设下，表达式 e 的类型是 T"
- `O ⊢ s` 读作："在 O 给出的类型假设下，语句 s 类型检查通过"

**自由变量（Free Variable）**：表达式中引用的、在表达式外部声明的变量。例如在 `def f(x: int) -> int: return x + f(y)` 中，只有 `y` 是自由变量。

**English**:

A **type environment** `O` is a function from Identifiers to Types. It provides context about what types variables have in the current scope.

Key rules with environments:

**[var-read]**:
```
    O(id) = T
─────────────────
   O ⊢ id : T
```

**[add]** (modified):
```
O ⊢ e₁ : int    O ⊢ e₂ : int
──────────────────────────────
      O ⊢ e₁ + e₂ : int
```

The environment is threaded through all rules, passed down from parent to child nodes in the AST.

**关联知识点**：`[[Symbol Tables]]` `[[Free Variables]]` `[[Scope]]`

---

### 8. Subtyping / 子类型

> 📑 **Slides 70-78**
> ![Slide 70](images/lec09-11/slide-070.png)
> ![Slide 71](images/lec09-11/slide-071.png)
> ![Slide 73](images/lec09-11/slide-073.png)
> ![Slide 75](images/lec09-11/slide-075.png)
> ![Slide 76](images/lec09-11/slide-076.png)
> ![Slide 78](images/lec09-11/slide-078.png)

**中文解释**：

简单的赋值规则要求右侧类型完全匹配左侧类型，但这太严格了。例如：
```python
class C(P): ...
x: P = None
x = C()    # C is a subclass of P — should be allowed!
```

**子类型关系（Subtyping）** `X ≤ Y`：X 类型的对象可以在需要 Y 类型的地方使用（X conforms with Y）。在 ChocoPy 中，这意味着 X 是 Y 的子类。

定义：
- `X ≤ X`（自反性 reflexivity）
- `X ≤ Y` 如果 X 直接继承 Y
- `X ≤ Z` 如果 `X ≤ Y` 且 `Y ≤ Z`（传递性 transitivity）

**动态类型 vs 静态类型**：
- **动态类型（Dynamic type）** = 创建对象时使用的类（运行时概念）
- **静态类型（Static type）** = 编译器推断的类型（编译时概念）

**健全性定理**: `∀ E. dynamic_type(E) ≤ static_type(E)`

这是安全的，因为子类只会**添加**属性和方法，重写的方法保持相同的类型签名。

**English**:

The **subtyping relation** `≤` defines when one type can substitute for another. The improved assignment rule becomes:

**[var-assign]**:
```
    O(id) = T    O ⊢ e₁ : T₁    T₁ ≤ T
──────────────────────────────────────────
            O ⊢ id = e₁ : T₁
```

**例子 Example**:
```python
class A(object): ...
class B(A): ...

x: A = None
x = A()      # dynamic type of x's value = A
x = B()      # dynamic type of x's value = B, but static type of x = A
```

**关联知识点**：`[[Inheritance]]` `[[Liskov Substitution Principle]]` `[[Type Soundness]]`

---

### 9. Least Upper Bounds (LUB) / 最小上界

> 📑 **Slides 84-86**
> ![Slide 84](images/lec09-11/slide-084.png)
> ![Slide 85](images/lec09-11/slide-085.png)
> ![Slide 86](images/lec09-11/slide-086.png)

**中文解释**：

**最小上界（Least Upper Bound）** `lub(X, Y)` = Z，满足：
1. `X ≤ Z` 且 `Y ≤ Z`（Z 是上界）
2. 对任何 Z' 满足条件1，都有 `Z ≤ Z'`（Z 是最小的上界）

在 ChocoPy 中，两个类型的 LUB 就是继承树中的**最近公共祖先（Least Common Ancestor）**。

用途 — list literal 和 list concat 的类型推断：

**[list-literal]**: `[e₁, e₂, ..., eₙ] : [lub(T₁, T₂, ..., Tₙ)]`

**[list-concat]**: 如果 `e₁ : [T₁]` 且 `e₂ : [T₂]`，则 `e₁ + e₂ : [lub(T₁, T₂)]`

**English**:

The LUB is needed when the compiler must determine a single type that covers multiple possibilities — like elements in a list literal that may have different types. In ChocoPy's single-inheritance hierarchy, the LUB is simply the least common ancestor in the class tree.

**关联知识点**：`[[Inheritance Tree]]` `[[List Types]]`

---

### 10. Function and Method Rules / 函数与方法规则

> 📑 **Slides 87-94, 99, 110-117**
> ![Slide 87](images/lec09-11/slide-087.png)
> ![Slide 88](images/lec09-11/slide-088.png)
> ![Slide 89](images/lec09-11/slide-089.png)
> ![Slide 90](images/lec09-11/slide-090.png)
> ![Slide 91](images/lec09-11/slide-091.png)
> ![Slide 92](images/lec09-11/slide-092.png)
> ![Slide 99](images/lec09-11/slide-099.png)
> ![Slide 110](images/lec09-11/slide-110.png)
> ![Slide 111](images/lec09-11/slide-111.png)
> ![Slide 116](images/lec09-11/slide-116.png)
> ![Slide 117](images/lec09-11/slide-117.png)

**中文解释**：

函数的类型信息存储在类型环境 O 中：
`O(f) = {$ret:T₀, x₁:T₁, ..., xₙ:Tₙ, v₁:T'₁, ..., vₘ:T'ₘ}`

其中 `$ret` 是返回类型，`xᵢ` 是形参，`vⱼ` 是局部变量/函数。

**函数调用规则 [invoke]**：
- 每个实参的类型必须是对应形参类型的子类型：`T''ᵢ ≤ Tᵢ`

**函数定义规则 [fun-def]**：
- 将形参和局部变量的类型添加到环境中，然后检查函数体
- 记法 `O[T₀/x]` 表示"将 O 修改为把 x 映射到 T₀，其他不变"

**错误规则分析**：
- 如果反转子类型方向（`T₁ ≤ T''₁`），会导致不安全的程序通过类型检查
- 如果函数定义不把参数加入环境，合法的程序会被拒绝

**方法与属性（Methods & Attributes）** 使用独立的映射 M：
- `M(C, f)` = 类 C 中方法 f 的签名
- `M(C, a)` = 类 C 中属性 a 的类型

完整的类型判断形式：`O, M, C, R ⊢ e : T`
- O = 变量类型环境
- M = 方法/属性环境
- C = 当前类
- R = 当前函数/方法的返回类型

**English**:

The function invocation rule checks that argument types conform to parameter types (using subtyping). The function definition rule creates an extended environment with parameter/local bindings to typecheck the body.

**[dispatch]** (method call `e₁.f(e₂,...,eₙ)`):
```
O,M,C,R ⊢ e₁ : T''₁    ...    O,M,C,R ⊢ eₙ : T''ₙ
M(T''₁, f) = {$ret:T₀, x₁:T₁, ..., xₙ:Tₙ, ...}
T''₁ ≤ T₁
for 2 ≤ i ≤ n: T''ᵢ ≤ Tᵢ  or (eᵢ = None and Tᵢ is not int/str/bool)
────────────────────────────────────────────────────────────────────
              O,M,C,R ⊢ e₁.f(e₂,...,eₙ) : T₀
```

The receiver object (`e₁`) is looked up in M to find the method, and its type must conform to the first parameter (self).

**关联知识点**：`[[Function Types]]` `[[Method Dispatch]]` `[[Subtyping]]`

---

### 11. Special Rules for None and [] / None 和空列表的特殊规则

> 📑 **Slides 96-109**
> ![Slide 100](images/lec09-11/slide-100.png)
> ![Slide 101](images/lec09-11/slide-101.png)
> ![Slide 102](images/lec09-11/slide-102.png)
> ![Slide 105](images/lec09-11/slide-105.png)
> ![Slide 106](images/lec09-11/slide-106.png)
> ![Slide 107](images/lec09-11/slide-107.png)
> ![Slide 108](images/lec09-11/slide-108.png)

**中文解释**：

`None` 和 `[]` 是特殊值，需要额外的类型规则：

**Return 类型**需要 R（当前函数返回类型）作为额外上下文：
- `O, R ⊢ return e` 要求 `e` 的类型 `T ≤ R`
- `return` 或 `return None`：R 不能是 int、str 或 bool

**None 规则**：
- `None` 可以赋值给非 int/str/bool 类型的变量
- `None` 可以作为实参传给非 int/str/bool 类型的形参
- `None` 可以赋值给 list 元素（如果元素类型不是 int/str/bool）

**空列表 [] 规则**：
- `[]` 可以赋值给 list 类型的变量
- `[]` 可以作为实参传给 list 类型的形参
- `[]` 可以赋值给 list-of-list 的元素

**English**:

`None` and `[]` are special because they are polymorphic — `None` can be any non-primitive type, and `[]` can be any list type. The rules handle this by adding special cases to assignment, function invocation, and return rules. The key constraint: `None` cannot be assigned to `int`, `str`, or `bool` variables.

The typing judgment is also extended with R (return type): `O, R ⊢ ...` or fully `O, M, C, R ⊢ ...`

**关联知识点**：`[[None Type]]` `[[List Types]]` `[[Polymorphism]]`

---

## 重点难点 Key Takeaways

- **Semantic analysis** catches errors that parsing cannot — it's the last front-end phase
- **Scope** matches identifier uses to declarations; ChocoPy uses **static scoping** with symbol tables
- **Type environments** (`O`) map identifiers to types; the environment is threaded through all inference rules
- **Subtyping** (`≤`) allows a subclass value where a superclass is expected: `∀ E. dynamic_type(E) ≤ static_type(E)`
- **LUB** (least upper bound) = least common ancestor in the inheritance tree; used for list literals and concatenation
- **Inference rules** are precise — virtually any change makes the system **unsound** (accepts bad programs) or **less usable** (rejects good programs)
- **None and []** need special rules because they are polymorphic values
- Full typing judgment: `O, M, C, R ⊢ e : T` — four pieces of context!
- **Methods/attributes** have their own namespace (M), separate from variables/functions (O)

## 难点：
- Understanding why the direction of subtyping matters in function invocation (contravariance intuition)
- The notation `O[T/x]` for environment extension
- Why multiple passes are needed for semantic analysis

## 问题与疑惑 Questions
- [ ] How does the type checker handle mutual recursion between functions?
- [ ] What is the time complexity of computing LUB in the inheritance tree?
- [ ] How do real-world languages (Java, TypeScript) handle the `None`/`null` problem compared to ChocoPy?

---

<details>
<summary>📑 完整 Slides 参考 / Full Slides Reference</summary>

### All Slides (119 pages)

| Slide | Topic |
|-------|-------|
| 1 | Title: Semantic Analysis & Typechecking in ChocoPy |
| 2 | Outline |
| 3-6 | The Compiler So Far / Why Semantic Analysis |
| 7-19 | Scope (static vs dynamic, ChocoPy rules, symbol tables) |
| 20-22 | Semantic Checks Summary |
| 23-28 | Types and Type Systems (static vs dynamic typing) |
| 29-32 | Type Checking in ChocoPy / Type Inference |
| 33-46 | Rules of Inference (notation, soundness) |
| 47-54 | Type Rules for Constants, Arithmetic, Comparisons, Booleans, Strings |
| 55-60 | Type Rules for Statements (if-elif-else, while) |
| 61-68 | Type Environments (O) |
| 69-78 | Variable Assignment with Subtyping |
| 79-86 | Variable Init, For loops, List operations, LUB |
| 87-95 | Function Invocation and Definition Rules (+ wrong rules analysis) |
| 96-109 | Return statements, None rules, [] rules |
| 110-118 | Method Dispatch, Attributes, Extended Judgment (O, M, C, R) |
| 119 | Summary |

</details>
