# Lectures 5-6: Top-Down Parsing

> 日期: 2026-02-28 | 难度: ⭐⭐⭐ | 状态: 已完成
>
> Slides: [lecture05-06-topdown-parsing.pdf](../materials/slides/lecture05-06-topdown-parsing.pdf)

## 概要 Summary

本节课介绍自顶向下解析（Top-Down Parsing）的核心方法：从递归下降解析到预测解析（LL(1)），包括左递归消除、左因子提取、First/Follow 集合计算，以及 LL(1) 解析表的构建与使用。

---

## 核心知识点 Key Concepts

### 1. 递归下降解析 / Recursive Descent Parsing

> 📑 **Slides 1-9**
> ![Slide 1](images/lec05-06/slide-01.png)
> ![Slide 2](images/lec05-06/slide-02.png)
> ![Slide 3](images/lec05-06/slide-03.png)
> ![Slide 4](images/lec05-06/slide-04.png)
> ![Slide 5](images/lec05-06/slide-05.png)

**中文解释**：

自顶向下解析（Top-Down Parsing）的核心思想是：从文法的起始符号开始，自上而下、从左到右地构建语法树（parse tree）。终端符号按照 t1, t2, t3, t4, t5 的顺序依次出现。

递归下降解析（Recursive Descent Parsing）是自顶向下解析的一种实现方式。它为文法中的每个非终端符号编写一个匹配函数，按顺序尝试所有产生式，如果某条产生式匹配失败就回溯（backtrack）尝试下一条。

**English**:

Top-down parsing constructs the parse tree from the root (start symbol) downward to the leaves (terminals), processing input left-to-right. Recursive descent parsing is a straightforward implementation: for each non-terminal, we write a function that tries each production rule in order. If a production fails to match the input, we backtrack and try the next production.

**原文摘录 Slide Excerpt**:

```
Grammar:
  E → T + E | T
  T → ( E ) | int | int * T

Token stream: int * int

Top-down parsing: Parse tree constructed top-to-bottom, left-to-right.
Terminals seen in order: t1 t2 t3 t4 t5
```

**递归下降算法伪代码 Pseudocode (Slide 5)**:

> ![Slide 5](images/lec05-06/slide-05.png)

```
match-A():
    choose an A-production A → X1 X2 ... Xn
    for i = 1 to n:
        if Xi is a non-terminal:
            call match-Xi()
        else if Xi is a terminal:
            if Xi == current input token:
                advance input
            else:
                backtrack (try next production)
    if all Xi matched:
        success
    else:
        failure
```

**例子 Example（解析 `int * int`）**:

> ![Slide 6](images/lec05-06/slide-06.png)
> ![Slide 7](images/lec05-06/slide-07.png)

以文法 `E → T + E | T`，`T → ( E ) | int | int * T` 为例，解析 `int * int`：

| 步骤 | 尝试的产生式 | 结果 |
|------|-------------|------|
| 1 | E0 → T1 + E2 | 尝试 T1... |
| 2 | T1 → ( E3 ) | 失败：`(` 不匹配 `int` |
| 3 | T1 → int | 匹配 `int`，但下一个 `+` 不匹配 `*` |
| 4 | T1 → int * T2 | 匹配 `int *`，但之后 `+` 无法匹配，整个 E0 → T1+E2 失败 |
| 5 | 回溯到 E0，尝试 E0 → T1 | 尝试 T1... |
| 6 | T1 → int * T2 | 匹配 `int *`，然后 T2... |
| 7 | T2 → int | 匹配 `int`，输入耗尽，成功！ |

最终解析树：`E0 → T1 → int * T2 → int`

**另一个例子（Slide 9）**：

> ![Slide 9](images/lec05-06/slide-09.png)

文法 `S → S 0 | 1`，解析 `"10"`。这个例子引出了左递归问题。

**原文摘录 Summary (Slide 8)**:

```
Try all productions exhaustively.
Fringe of parse tree = t1 t2 ... tk A ...
  - t1 t2 ... tk are terminals already matched
  - A is the leftmost non-terminal
Try A → B C giving t1 t2 ... tk B C ...
Backtrack on mismatch.
Stop when no non-terminals in the fringe.
```

**关联知识点**：`[[语法分析 Parsing]]` `[[上下文无关文法 CFG]]` `[[回溯 Backtracking]]`

---

### 2. 左递归及其消除 / Left Recursion and Elimination

> 📑 **Slides 10-15**
> ![Slide 10](images/lec05-06/slide-10.png)
> ![Slide 11](images/lec05-06/slide-11.png)
> ![Slide 12](images/lec05-06/slide-12.png)

**中文解释**：

左递归（Left Recursion）是指产生式形如 `S → S α`，即非终端符号在产生式右侧的最左边再次出现自身。这会导致递归下降解析器陷入无限循环——函数 `match-S()` 会不断调用自身而永远不消耗任何输入。

更一般地，如果存在推导 `S →+ S α`（经过一步或多步推导后 S 出现在最左边），就存在左递归。这包括间接左递归（indirect left recursion），例如 `S → A α`，`A → S β`，于是 `S →+ S β α`。

消除左递归的方法是将左递归转化为右递归（right recursion）：

**English**:

Left recursion occurs when a non-terminal `S` has a production `S → S α`, meaning `S` appears as the leftmost symbol on the right-hand side. This causes recursive descent parsers to loop infinitely, since `match-S()` calls itself without consuming any input.

The elimination technique transforms left recursion into right recursion by introducing a new non-terminal `S'` that captures the repetitive suffix.

**消除规则 Elimination Rules**:

> ![Slide 13](images/lec05-06/slide-13.png)

**直接左递归（Direct Left Recursion）**:

```
原文法:  S → S α | β
含义:    β 后面跟任意数量的 α（即 β, βα, βαα, βααα, ...）

消除后:  S  → β S'
         S' → α S' | ε
```

**一般形式（General Form）**:

```
原文法:  S → S α1 | S α2 | ... | S αn | β1 | β2 | ... | βm

消除后:  S  → β1 S' | β2 S' | ... | βm S'
         S' → α1 S' | α2 S' | ... | αn S' | ε
```

**例子 Example**:

> ![Slide 12](images/lec05-06/slide-12.png)

```
原文法:  S → 1 | S 0        (β = 1, α = 0)
生成串:  1, 10, 100, 1000, ...（1 后面跟任意个 0）

消除后:  S  → 1 S'
         S' → 0 S' | ε
```

验证：`S → 1 S' → 1 0 S' → 1 0 0 S' → 1 0 0 ε = 100`，与原文法一致。

**间接左递归（Indirect Left Recursion, Slide 14）**:

> ![Slide 14](images/lec05-06/slide-14.png)

```
S → A α | δ
A → S β

展开后: S → S β α | δ  （间接左递归变成了直接左递归）
再消除: S  → δ S'
        S' → β α S' | ε
```

**递归下降总结 Summary (Slide 15)**:

> ![Slide 15](images/lec05-06/slide-15.png)

```
Recursive descent parsing:
  + Simple and general
  - Must eliminate left recursion first
  - Unpopular due to backtracking (exponential worst case)
  + But can often avoid backtracking → leads to predictive parsing
```

**关联知识点**：`[[递归下降解析 Recursive Descent]]` `[[预测解析 Predictive Parsing]]` `[[右递归 Right Recursion]]`

---

### 3. 预测解析器与 LL(1) / Predictive Parsers and LL(1)

> 📑 **Slides 16-20**
> ![Slide 16](images/lec05-06/slide-16.png)
> ![Slide 17](images/lec05-06/slide-17.png)
> ![Slide 18](images/lec05-06/slide-18.png)

**中文解释**：

预测解析器（Predictive Parser）是递归下降解析器的改进版——它通过"向前看"（lookahead）若干个 token 来预测应该使用哪条产生式，从而完全避免回溯。

LL(k) 文法是一类可以用预测解析器处理的文法：
- 第一个 L：从左到右扫描输入（Left-to-right scan）
- 第二个 L：产生最左推导（Leftmost derivation）
- k：向前看 k 个 token

实践中通常使用 LL(1)，即只需要看下一个 token 就能确定使用哪条产生式。

**English**:

A predictive parser looks ahead at the next token(s) to decide which production to use, completely eliminating backtracking. LL(k) grammars are those where looking at the next k tokens is sufficient to determine the correct production. LL(1) is the most common: for each non-terminal and each possible next token, at most one production can succeed.

The key idea: we build a 2D table where rows are non-terminals, columns are tokens, and each entry tells us which production to apply.

**原文摘录 (Slide 17-18)**:

```
Predictive Parsers:
  - Predict which production to use by looking at the next few tokens.
  - No backtracking.
  - LL(k) grammars:
      L = left-to-right scan of input
      L = leftmost derivation
      k = number of lookahead tokens
  - In practice, LL(1).

LL(1): For each non-terminal and token, at most one production leads to success.
```

**问题：为什么原始文法不是 LL(1)？（Slide 19）**:

> ![Slide 19](images/lec05-06/slide-19.png)

```
文法:  E → T + E | T
       T → int | int * T | ( E )

问题1: 看到 token "int"，T 有两个可能的产生式：T → int 和 T → int * T
问题2: 看到 token "int"（通过 T），E 也有两个可能：E → T+E 和 E → T
```

这些歧义使得解析表中同一个格子会有多个条目，因此不是 LL(1)。

**解决方法：左因子提取（Left Factoring, Slide 20）**:

> ![Slide 20](images/lec05-06/slide-20.png)

将共同的前缀提取出来，引入新的非终端符号：

```
原文法:                          左因子提取后:
E → T + E | T                   E → T X
T → int | int * T | ( E )       X → + E | ε
                                 T → ( E ) | int Y
                                 Y → * T | ε
```

| 对比 | 原文法 | 左因子提取后 |
|------|--------|-------------|
| E 的产生式 | E → T+E \| T（都以 T 开头） | E → TX（唯一选择） |
| T 的产生式 | T → int \| int*T \| (E)（int 开头有两个） | T → intY \| (E)（前缀不同） |
| 是否 LL(1) | 否 | 是 |

**关联知识点**：`[[递归下降解析 Recursive Descent]]` `[[左因子提取 Left Factoring]]` `[[LL(1) 解析表]]`

---

### 4. LL(1) 解析表与解析算法 / LL(1) Parsing Table and Algorithm

> 📑 **Slides 21-27**
> ![Slide 21](images/lec05-06/slide-21.png)
> ![Slide 22](images/lec05-06/slide-22.png)
> ![Slide 23](images/lec05-06/slide-23.png)

**中文解释**：

LL(1) 解析表是一个二维表格，行是非终端符号，列是终端符号（包括 `$` 表示输入结束）。每个格子 `[A, a]` 告诉解析器：当栈顶是非终端符号 A 且下一个输入 token 是 a 时，应该使用哪条产生式。

空白格子表示语法错误——没有任何合法的推导能从 A 产生以 a 开头的串。

**English**:

The LL(1) parsing table is a 2D lookup table. Rows correspond to non-terminals, columns to terminals (plus `$` for end-of-input). Entry `[A, a]` specifies which production of `A` to use when the next input token is `a`. Blank entries indicate syntax errors.

**LL(1) 解析表示例 (Slide 21)**:

左因子提取后的文法：`E → TX`, `X → +E | ε`, `T → (E) | intY`, `Y → *T | ε`

|   | int | * | + | ( | ) | $ |
|---|-----|---|---|---|---|---|
| **E** | TX | | | TX | | |
| **X** | | | +E | | ε | ε |
| **T** | intY | | | (E) | | |
| **Y** | | *T | ε | | ε | ε |

**表格条目解读 (Slides 22-23)**:

> ![Slide 22](images/lec05-06/slide-22.png)
> ![Slide 23](images/lec05-06/slide-23.png)

- `[E, int] = TX`：看到 `int`，E 展开为 TX
- `[Y, +] = ε`：看到 `+`，Y 消失（因为 Y 不能生成以 `+` 开头的串，所以 Y 必须为空）
- `[E, *] = 空`：错误！没有以 `*` 开头的串可以从 E 推导出来

**LL(1) 解析算法 (Slides 24-25)**:

> ![Slide 24](images/lec05-06/slide-24.png)
> ![Slide 25](images/lec05-06/slide-25.png)

```
初始化: stack = <S, $>    // S 是起始符号
        input pointer 指向第一个 token

repeat:
    令 X = 栈顶, a = 当前输入 token
    case:
        X 是非终端符号:
            查表 T[X, a]
            如果 T[X, a] = Y1 Y2 ... Yk:
                弹出 X
                将 Yk, ..., Y2, Y1 依次压栈（Y1 在栈顶）
            如果 T[X, a] = 空:
                报错
        X 是终端符号:
            如果 X == a:
                弹出 X，输入指针前进
            如果 X != a:
                报错
until stack 为空
接受输入
```

**完整解析示例：解析 `int * int`（Slide 26）**:

> ![Slide 26](images/lec05-06/slide-26.png)

| 步骤 | 栈 Stack | 输入 Input | 动作 Action |
|------|---------|-----------|-------------|
| 1 | `E $` | `int * int $` | `[E, int] = TX` → 弹出 E，压入 X, T |
| 2 | `T X $` | `int * int $` | `[T, int] = intY` → 弹出 T，压入 Y, int |
| 3 | `int Y X $` | `int * int $` | 匹配 `int`，弹出 int，输入前进 |
| 4 | `Y X $` | `* int $` | `[Y, *] = *T` → 弹出 Y，压入 T, * |
| 5 | `* T X $` | `* int $` | 匹配 `*`，弹出 *，输入前进 |
| 6 | `T X $` | `int $` | `[T, int] = intY` → 弹出 T，压入 Y, int |
| 7 | `int Y X $` | `int $` | 匹配 `int`，弹出 int，输入前进 |
| 8 | `Y X $` | `$` | `[Y, $] = ε` → 弹出 Y（什么也不压入） |
| 9 | `X $` | `$` | `[X, $] = ε` → 弹出 X（什么也不压入） |
| 10 | `$` | `$` | 匹配 `$`，ACCEPT！ |

**LL(1) 语言的性质 (Slide 27)**:

> ![Slide 27](images/lec05-06/slide-27.png)

```
- LL(1) languages are defined by LL(1) parsing tables.
- No multiply-defined entries in the table.
- Parser is simple and fast (linear time).
- No backtracking needed.
- Goal: generate parsing tables automatically from CFG.
```

**关联知识点**：`[[预测解析 Predictive Parsing]]` `[[First 集合]]` `[[Follow 集合]]` `[[栈 Stack]]`

---

### 5. First 集合的计算 / Computing First Sets

> 📑 **Slides 28-35**
> ![Slide 28](images/lec05-06/slide-28.png)
> ![Slide 29](images/lec05-06/slide-29.png)
> ![Slide 30](images/lec05-06/slide-30.png)
> ![Slide 31](images/lec05-06/slide-31.png)

**中文解释**：

在构建 LL(1) 解析表之前，我们需要回顾自顶向下解析的工作原理。在解析过程中，语法树的叶子节点（fringe）形如 `β A γ`，其中：
- `β` 是已经匹配的终端符号
- `A` 是最左边的非终端符号（即将被展开）
- 输入形如 `β b δ`，其中 `b` 是下一个待匹配的 token

解析器需要决定 A 用哪条产生式展开。关键问题是：产生式 `A → α` 最终能推导出以哪些终端符号开头的串？这就是 First 集合要回答的问题。

**English**:

During top-down parsing, we repeatedly expand the leftmost non-terminal. The key question is: given non-terminal `A` on the stack and next input token `b`, which production `A → α` should we use? We need to know what terminals can appear first in strings derived from `α`. This is exactly what First sets compute.

**First 集合的定义 (Slide 34)**:

> ![Slide 34](images/lec05-06/slide-34.png)

```
First(X) = { b | X →* b α for some α } ∪ { ε | X →* ε }

即: X 能推导出的所有串的第一个终端符号的集合，
    如果 X 能推导出空串 ε，则 ε 也在 First(X) 中。
```

**计算规则**:

```
1. 如果 X 是终端符号 t:
       First(t) = { t }

2. 如果 X 是非终端符号，且有产生式 X → ε:
       将 ε 加入 First(X)

3. 如果 X → A1 A2 ... An:
       将 First(A1) - {ε} 加入 First(X)
       如果 ε ∈ First(A1):
           将 First(A2) - {ε} 加入 First(X)
           如果 ε ∈ First(A2):
               将 First(A3) - {ε} 加入 First(X)
               ...
           如果 ε ∈ First(A1) 且 ε ∈ First(A2) 且 ... 且 ε ∈ First(An):
               将 ε 加入 First(X)
```

**例子 Example (Slide 35)**:

> ![Slide 35](images/lec05-06/slide-35.png)

文法：`E → TX`, `X → +E | ε`, `T → (E) | intY`, `Y → *T | ε`

逐步计算：

```
First(E):
  E → TX, 所以 First(E) ⊇ First(T) - {ε}
  First(T) 包含 int 和 (
  因此 First(E) = { int, ( }

First(T):
  T → ( E ): First 包含 (
  T → int Y: First 包含 int
  因此 First(T) = { int, ( }

First(X):
  X → + E: First 包含 +
  X → ε: First 包含 ε
  因此 First(X) = { +, ε }

First(Y):
  Y → * T: First 包含 *
  Y → ε: First 包含 ε
  因此 First(Y) = { *, ε }
```

| 非终端符号 | First 集合 |
|-----------|-----------|
| E | { int, ( } |
| T | { int, ( } |
| X | { +, ε } |
| Y | { *, ε } |

**关联知识点**：`[[Follow 集合]]` `[[LL(1) 解析表构建]]` `[[上下文无关文法 CFG]]`

---

### 6. Follow 集合的计算 / Computing Follow Sets

> 📑 **Slides 36-37**
> ![Slide 36](images/lec05-06/slide-36.png)
> ![Slide 37](images/lec05-06/slide-37.png)

**中文解释**：

Follow 集合回答的问题是：非终端符号 X 后面可能紧跟哪些终端符号？当 X 可以推导出空串 ε 时，Follow 集合帮助解析器决定应该使用 ε 产生式——如果下一个 token 在 Follow(X) 中，就说明 X 应该"消失"（产生 ε）。

**English**:

Follow(X) is the set of terminals that can appear immediately after X in some sentential form derived from the start symbol. When X can derive ε, the Follow set helps decide whether to use the ε-production: if the next token is in Follow(X), then X should produce ε and "get out of the way."

**Follow 集合的定义 (Slide 36)**:

```
Follow(X) = { b | S →* β X b ω for some β, ω }

即: 从起始符号 S 推导出的任意句型中，紧跟在 X 后面的终端符号的集合。
```

**计算规则**:

```
1. 将 $ 加入 Follow(S)            // S 是起始符号，$ 表示输入结束

2. 对每个产生式 Y → ... X A1 A2 ... An:
       将 First(A1) - {ε} 加入 Follow(X)
       如果 ε ∈ First(A1):
           将 First(A2) - {ε} 加入 Follow(X)
           如果 ε ∈ First(A2):
               将 First(A3) - {ε} 加入 Follow(X)
               ...
           如果 A1, A2, ..., An 全部可以推导出 ε:
               将 Follow(Y) 加入 Follow(X)

3. 对每个产生式 Y → ... X（X 在最右边）:
       将 Follow(Y) 加入 Follow(X)
```

**例子 Example (Slide 37)**:

文法：`E → TX`, `X → +E | ε`, `T → (E) | intY`, `Y → *T | ε`

```
Follow(E):
  E 是起始符号 → $ ∈ Follow(E)
  T → ( E ): 右括号 ) 跟在 E 后面 → ) ∈ Follow(E)
  X → + E: E 在产生式末尾 → Follow(X) ⊆ Follow(E)
  Follow(E) = { ), $ }

Follow(X):
  E → T X: X 在产生式末尾 → Follow(E) ⊆ Follow(X)
  Follow(X) = { ), $ }

Follow(T):
  E → T X: First(X) - {ε} = {+} → + ∈ Follow(T)
             ε ∈ First(X) → Follow(E) ⊆ Follow(T)
  Y → * T: T 在产生式末尾 → Follow(Y) ⊆ Follow(T)
  Follow(T) = { +, ), $ }

Follow(Y):
  T → int Y: Y 在产生式末尾 → Follow(T) ⊆ Follow(Y)
  Follow(Y) = { +, ), $ }
```

| 非终端符号 | Follow 集合 |
|-----------|------------|
| E | { ), $ } |
| X | { ), $ } |
| T | { +, ), $ } |
| Y | { +, ), $ } |

**注意**：Follow 集合的计算可能存在相互依赖（如 Follow(X) 依赖 Follow(E)，Follow(E) 又依赖 Follow(X)），需要迭代计算直到所有集合不再变化（不动点算法）。

**关联知识点**：`[[First 集合]]` `[[LL(1) 解析表构建]]` `[[不动点算法 Fixed-Point Iteration]]`

---

### 7. 构建 LL(1) 解析表 / Constructing LL(1) Parsing Tables

> 📑 **Slides 32-33, 38-41**
> ![Slide 32](images/lec05-06/slide-32.png)
> ![Slide 33](images/lec05-06/slide-33.png)
> ![Slide 38](images/lec05-06/slide-38.png)
> ![Slide 39](images/lec05-06/slide-39.png)
> ![Slide 40](images/lec05-06/slide-40.png)
> ![Slide 41](images/lec05-06/slide-41.png)

**中文解释**：

有了 First 和 Follow 集合，就可以自动构建 LL(1) 解析表了。构建基于两个核心直觉：

1. **情况一**：如果下一个 token `b` 属于产生式 `A → α` 能推导出的第一个符号（即 `b ∈ First(α)`），那么 `[A, b]` 应该填入 `α`。
2. **情况二**：如果 `A → α` 能推导出空串（`ε ∈ First(α)`），且 `b` 可以跟在 A 后面（`b ∈ Follow(A)`），那么 `[A, b]` 也应该填入 `α`——因为 A 可以"消失"让 b 出现。

**English**:

With First and Follow sets computed, we can automatically construct the LL(1) parsing table using two rules:

1. If terminal `b` can begin a string derived from `α`, put production `A → α` in entry `[A, b]`.
2. If `α` can derive ε and `b` can follow `A`, then `A` should "vanish" so put `A → α` in entry `[A, b]`.

**构建算法 (Slide 38)**:

```
对每条产生式 A → α:
    1. 对 First(α) 中的每个终端符号 b:
           将 A → α 填入 T[A, b]

    2. 如果 ε ∈ First(α):
           对 Follow(A) 中的每个终端符号 b:
               将 A → α 填入 T[A, b]
```

**计算 First(α) 的方法**（α = X1 X2 ... Xn）：

```
First(α) = First(X1) - {ε}
如果 ε ∈ First(X1): First(α) ∪= First(X2) - {ε}
如果 ε ∈ First(X1) 且 ε ∈ First(X2): First(α) ∪= First(X3) - {ε}
...
如果所有 Xi 都可以推导出 ε: First(α) ∪= {ε}
```

**例子 Example (Slide 39)**:

> ![Slide 39](images/lec05-06/slide-39.png)

```
产生式 Y → * T:
  First(* T) = { * }  （因为 * 是终端符号）
  → T[Y, *] = * T

产生式 Y → ε:
  First(ε) = { ε }
  ε ∈ First(ε)，所以看 Follow(Y) = { +, ), $ }
  → T[Y, +] = ε
  → T[Y, )] = ε
  → T[Y, $] = ε
```

完整构建过程：

| 产生式 | First(右侧) | Follow | 填入的表格位置 |
|--------|------------|--------|--------------|
| E → TX | {int, (} | — | T[E, int]=TX, T[E, (]=TX |
| X → +E | {+} | — | T[X, +]=+E |
| X → ε | {ε} | {), $} | T[X, )]=ε, T[X, $]=ε |
| T → intY | {int} | — | T[T, int]=intY |
| T → (E) | {(} | — | T[T, (]=(E) |
| Y → *T | {*} | — | T[Y, *]=*T |
| Y → ε | {ε} | {+, ), $} | T[Y, +]=ε, T[Y, )]=ε, T[Y, $]=ε |

最终得到的解析表与 Slide 21 中的表格一致，且没有多重定义的条目，确认该文法是 LL(1) 的。

**什么情况下不是 LL(1)？(Slide 40)**:

> ![Slide 40](images/lec05-06/slide-40.png)

```
如果解析表中某个格子有多个条目（multiply-defined entries），
则该文法不是 LL(1)。

常见原因:
  - 文法有歧义（ambiguous grammar）
  - 存在左递归（left recursive）
  - 未进行左因子提取（not left-factored）
  - 其他固有的非 LL(1) 特性

注意: 大多数编程语言的文法本身不是 LL(1)，但通常可以通过
调整（tweaking）使其成为 LL(1) 或接近 LL(1)。
```

**课程展望 (Slide 41)**:

> ![Slide 41](images/lec05-06/slide-41.png)

```
Predictive (LL(1)) parsing is simple and efficient.
Next topic: more powerful bottom-up LR(1) parsing strategy.
```

**关联知识点**：`[[First 集合]]` `[[Follow 集合]]` `[[LL(1) 解析表]]` `[[LR(1) 解析]]`

---

## 重点难点 Key Takeaways

- **递归下降解析**是最直觉的自顶向下方法，但回溯导致效率低（最坏指数时间）
- **左递归必须消除**：`S → Sα | β` 转化为 `S → βS'`, `S' → αS' | ε`
- **左因子提取**解决了同一非终端符号的多个产生式以相同前缀开头的问题
- **LL(1) 解析**通过查表（一个 token 的 lookahead）确定产生式，线性时间，无回溯
- **First(X)** = X 能推导出的串的首个终端符号集合（含 ε 如果 X 可以为空）
- **Follow(X)** = 推导过程中能紧跟在 X 后面的终端符号集合
- **LL(1) 表构建的两条规则**：(1) `b ∈ First(α)` → `T[A,b] = α`；(2) `ε ∈ First(α)` 且 `b ∈ Follow(A)` → `T[A,b] = α`
- **表中有冲突（多重条目）** = 文法不是 LL(1)
- 大多数实际编程语言的文法不是天然 LL(1)，但可以通过调整使其适用

## 问题与疑惑 Questions

- [ ] 间接左递归的一般消除算法（多个非终端符号互相递归时）如何系统化处理？
- [ ] LL(1) 无法处理的典型编程语言结构有哪些？实际编译器如何绕过？
- [ ] First/Follow 集合的不动点迭代在复杂文法上是否总是收敛？收敛速度如何？
- [ ] LL(1) 与即将学习的 LR(1) 在表达能力上的具体差异是什么？

---

<details>
<summary>📑 完整 Slides 参考 / Full Slides Reference</summary>

| Slide | 内容 |
|-------|------|
| 1 | Title: Top-Down Parsing |
| 2 | Intro: terminals order, tree top-to-bottom |
| 3-4 | Recursive Descent: grammar and token stream |
| 5 | Recursive descent pseudocode |
| 6 | Example: int*int attempt 1 (backtracking) |
| 7 | Example: int*int success |
| 8 | Summary of recursive descent |
| 9 | Another example: S → S0 \| 1 |
| 10 | Left recursion problem |
| 11 | Left recursion elimination rule |
| 12 | Left recursion elimination example |
| 13 | General left recursion elimination |
| 14 | Indirect left recursion |
| 15 | Recursive descent summary |
| 16 | Recursive descent pseudocode (repeated) |
| 17 | Predictive parsers and LL(k) |
| 18 | LL(1) definition and table idea |
| 19 | Why original grammar is not LL(1) |
| 20 | Left factoring |
| 21 | LL(1) parsing table example |
| 22 | Table entry explanations |
| 23 | Blank entries = errors |
| 24 | LL(1) parsing method description |
| 25 | LL(1) parsing algorithm pseudocode |
| 26 | Full parsing trace: int*int |
| 27 | LL(1) language properties |
| 28-31 | Top-down parsing review and tree building |
| 32-33 | Two cases for choosing productions |
| 34 | Computing First sets: definition and rules |
| 35 | First sets example |
| 36 | Computing Follow sets: definition and rules |
| 37 | Follow sets example |
| 38 | LL(1) table construction algorithm |
| 39 | Table construction example |
| 40 | When a grammar is not LL(1) |
| 41 | Preview: LR(1) parsing next |

</details>

---

*笔记生成日期: 2026-02-28*
