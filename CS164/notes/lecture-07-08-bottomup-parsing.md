# Lectures 7-8: Bottom-Up Parsing & LR Parsing

> 日期: 2026-02-28 | 难度: ⭐⭐⭐⭐ | 状态: 已完成
>
> Slides: [lecture07-08-bottomup-parsing.pdf](../materials/slides/lecture07-08-bottomup-parsing.pdf)

## 概要 Summary

自底向上解析（Bottom-Up / LR Parsing）是一种比自顶向下解析更强大且同样高效的语法分析方法，通过移进-归约操作将输入串反向还原为起始符号，配合 DFA 和解析表实现自动化，是实际编程语言解析器生成器的标准选择。

---

## 核心知识点 Key Concepts

### 1. 自底向上解析概述 / Bottom-Up Parsing Overview

> 📑 **Slides 1-12**
> ![Slide 1](images/lec07-08/slide-01.png)
> ![Slide 2](images/lec07-08/slide-02.png)
> ![Slide 3](images/lec07-08/slide-03.png)
> ![Slide 4](images/lec07-08/slide-04.png)

**中文解释**：

自底向上解析（Bottom-Up Parsing），也称为 **LR 解析**，是一种语法分析方法。与自顶向下解析（Top-Down Parsing）从起始符号出发、逐步展开产生式不同，自底向上解析从输入串出发，反复寻找能匹配某个产生式右部的子串，将其替换（归约）为对应的非终结符，直到最终归约为起始符号。

LR 的含义：
- **L** = Left-to-right scanning（从左到右扫描输入）
- **R** = Rightmost derivation（最右推导，但我们是反向追踪它的）

自底向上解析的优势：
- 比自顶向下解析（LL）更通用，能处理更多文法
- 效率相同（线性时间）
- 建立在自顶向下思想的基础上
- 实践中更受青睐

**English**:

Bottom-up parsing, also called **LR parsing**, works by inverting productions: instead of starting from the start symbol and deriving the input string (as in top-down parsing), we start from the input string and repeatedly find a substring β that matches the right-hand side of some production A → β, then replace β with A. We repeat until the entire string has been reduced to the start symbol S.

> 原文摘录（Slide 2）:
> ```
> Bottom-up parsing is more general than top-down parsing
> And just as efficient
> Builds on ideas in top-down parsing
> Preferred method in practice
> Also called LR parsing: L = left-to-right, R = rightmost derivation
> ```

**例子 Example**：

考虑文法 **E → E + ( E ) | int** 和输入串 `int + (int) + (int)`：

> ![Slide 5](images/lec07-08/slide-05.png)
> ![Slide 6](images/lec07-08/slide-06.png)
> ![Slide 7](images/lec07-08/slide-07.png)
> ![Slide 8](images/lec07-08/slide-08.png)
> ![Slide 9](images/lec07-08/slide-09.png)
> ![Slide 10](images/lec07-08/slide-10.png)

自底向上解析的逐步过程：

| 步骤 | 当前串 | 操作 |
|------|--------|------|
| 0 | `int + (int) + (int)` | 初始输入 |
| 1 | **E** `+ (int) + (int)` | 归约 `int` → `E` |
| 2 | `E + (`**E**`) + (int)` | 归约 `int` → `E` |
| 3 | **E** `+ (int)` | 归约 `E + (E)` → `E` |
| 4 | `E + (`**E**`)` | 归约 `int` → `E` |
| 5 | **E** | 归约 `E + (E)` → `E` |

注意整个过程实际上是**最右推导的逆过程**。最右推导（Rightmost Derivation）从 E 开始展开：

```
E → E + (E) → E + (int) → E + (E) + (int) → E + (int) + (int) → int + (int) + (int)
```

自底向上解析就是把这个推导过程反过来走一遍。

> ![Slide 11](images/lec07-08/slide-11.png)

**Important Fact #1（重要事实）**: An LR parser traces a rightmost derivation in reverse.（LR 解析器追踪的是最右推导的逆过程。）

> ![Slide 12](images/lec07-08/slide-12.png)

**推论（Consequence）**：在串 αβγ 中，如果下一步归约是 A → β，那么 γ 一定是一个纯终结符串（string of terminals）。这是因为 αAγ → αβγ 是最右推导中的一步，最右推导总是展开最右边的非终结符，所以 A 右边的 γ 中不会有非终结符。

**关联知识点**：`[[Top-Down Parsing]]` `[[Rightmost Derivation]]` `[[Context-Free Grammar]]`

---

### 2. 移进-归约解析 / Shift-Reduce Parsing

> 📑 **Slides 13-27**
> ![Slide 13](images/lec07-08/slide-13.png)
> ![Slide 14](images/lec07-08/slide-14.png)
> ![Slide 15](images/lec07-08/slide-15.png)
> ![Slide 16](images/lec07-08/slide-16.png)

**中文解释**：

移进-归约解析（Shift-Reduce Parsing）是实现自底向上解析的具体机制。我们用一个分隔符 **▶** 将输入串分为两部分：

- **左边（栈）**：已经处理过的符号（终结符 + 非终结符混合）
- **右边**：尚未检查的输入（纯终结符）

两种基本操作：

1. **移进（Shift）**：将分隔符 ▶ 右移一位，即把右边的一个终结符压入左边的栈中。
   ```
   E + ( ▶ int )   ⇒   E + ( int ▶ )
   ```

2. **归约（Reduce）**：在左边栈的顶部（紧邻 ▶ 的位置），找到匹配某个产生式右部的子串，将其替换为对应的非终结符。
   ```
   E + ( E + ( E ) ▶ )   ⇒   E + ( E ▶ )     [应用 E → E + ( E )]
   ```

**English**:

Shift-Reduce parsing uses a divider **▶** to split the string into two parts: the **left part** (a stack containing terminals and non-terminals) and the **right part** (remaining unexamined input, terminals only). Two operations drive the parser:

- **Shift**: Move ▶ one position to the right, effectively pushing the next input terminal onto the stack.
- **Reduce**: Pop symbols from the top of the stack that match the right-hand side of a production, and push the left-hand side non-terminal.

> 原文摘录（Slide 14-15）:
> ```
> Shift: Move ▶ one place to the right
>        Shifts a terminal to the left string
>        E + ( ▶ int )  ⇒  E + ( int ▶ )
>
> Reduce: Apply an inverse production at the right end of the left string
>         If E → E + ( E ) is a production, then
>         E + ( E + ( E ) ▶ )  ⇒  E + ( E ▶ )
> ```

**例子 Example**：

> ![Slide 17](images/lec07-08/slide-17.png)
> ![Slide 18](images/lec07-08/slide-18.png)
> ![Slide 19](images/lec07-08/slide-19.png)
> ![Slide 20](images/lec07-08/slide-20.png)
> ![Slide 21](images/lec07-08/slide-21.png)
> ![Slide 22](images/lec07-08/slide-22.png)
> ![Slide 23](images/lec07-08/slide-23.png)
> ![Slide 24](images/lec07-08/slide-24.png)
> ![Slide 25](images/lec07-08/slide-25.png)
> ![Slide 26](images/lec07-08/slide-26.png)
> ![Slide 27](images/lec07-08/slide-27.png)

对输入 `int + (int) + (int) $` 的完整移进-归约过程（`$` 表示输入结束标记）：

| 步骤 | 栈（左边） | 输入（右边） | 动作 |
|------|-----------|-------------|------|
| 1 | `▶` | `int + (int) + (int) $` | shift |
| 2 | `int ▶` | `+ (int) + (int) $` | reduce E → int |
| 3 | `E ▶` | `+ (int) + (int) $` | shift |
| 4 | `E + ▶` | `(int) + (int) $` | shift |
| 5 | `E + ( ▶` | `int) + (int) $` | shift |
| 6 | `E + ( int ▶` | `) + (int) $` | reduce E → int |
| 7 | `E + ( E ▶` | `) + (int) $` | shift |
| 8 | `E + ( E ) ▶` | `+ (int) $` | reduce E → E+(E) |
| 9 | `E ▶` | `+ (int) $` | shift |
| 10 | `E + ▶` | `(int) $` | shift |
| 11 | `E + ( ▶` | `int) $` | shift |
| 12 | `E + ( int ▶` | `) $` | reduce E → int |
| 13 | `E + ( E ▶` | `) $` | shift |
| 14 | `E + ( E ) ▶` | `$` | reduce E → E+(E) |
| 15 | `E ▶` | `$` | **accept** |

**关联知识点**：`[[Stack Data Structure]]` `[[Rightmost Derivation]]` `[[Parse Tree]]`

---

### 3. LR 解析算法与 DFA / LR Parsing Algorithm and DFA

> 📑 **Slides 28-35**
> ![Slide 28](images/lec07-08/slide-28.png)
> ![Slide 29](images/lec07-08/slide-29.png)
> ![Slide 30](images/lec07-08/slide-30.png)

**中文解释**：

移进-归约解析的核心问题是：**什么时候移进，什么时候归约？** 答案是使用一个 **DFA（确定有限自动机）** 来决定。DFA 在栈上运行，根据当前状态和输入符号决定动作。

栈的实现：
- 栈顶就是 ▶ 的位置
- 移进操作 = 把一个终结符压栈
- 归约操作 = 弹出产生式右部的符号数量，然后压入左部非终结符

DFA 决策规则：
- 如果 DFA 当前状态 X 对终结符 tok 有转移 → **移进**
- 如果 DFA 当前状态 X 标记为 "A → β on tok" → **归约**（当看到 tok 时，用产生式 A → β 归约）

**English**:

The key question in shift-reduce parsing is: **when do we shift and when do we reduce?** The answer: use a **DFA (Deterministic Finite Automaton)** that runs on the stack contents. The DFA's current state (determined by the top of the stack) combined with the next input token tells us exactly what action to take.

> 原文摘录（Slide 28-29）:
> ```
> Left string can be implemented as a stack
>   Top of the stack is ▶
> Shift pushes a terminal on the stack
> Reduce pops symbols off the stack (RHS of production)
>   and pushes a non-terminal on the stack (LHS)
>
> Key issue: when to shift or reduce?
>   Use a DFA run on the stack
> ```

> ![Slide 31](images/lec07-08/slide-31.png)
> ![Slide 32](images/lec07-08/slide-32.png)

**LR 解析表（LR Parsing Table）**：

DFA 被表示为一个二维表，包含两部分：

| | 终结符列 | 非终结符列 |
|---|---------|-----------|
| 名称 | **Action 表** | **Goto 表** |
| 条目 | sN (shift to state N), rX→α (reduce), acc (accept), 空 (error) | gN (goto state N) |

表的使用方法：
- 行 = 当前状态（栈顶状态）
- Action 列 = 下一个输入终结符
- Goto 列 = 归约后压入的非终结符

> ![Slide 33](images/lec07-08/slide-33.png)
> ![Slide 34](images/lec07-08/slide-34.png)

**LR 解析算法伪代码**：

```
初始化: 栈 = [<dummy, state_0>], 输入指针指向第一个 token

repeat:
    let s = 栈顶状态
    let a = 当前输入 token

    if Action[s, a] = shift k:
        push <a, k> onto stack
        advance input pointer

    elif Action[s, a] = reduce X → α:
        pop |α| pairs from stack
        let s' = new top state
        push <X, Goto[s', X]> onto stack
        (不移动输入指针)

    elif Action[s, a] = accept:
        done! parsing succeeds

    else:
        error! parsing fails
```

栈中存储的是 **<符号, 状态>** 对。每次移进时压入 `<终结符, 新状态>`；每次归约时弹出产生式右部长度个对，然后查 Goto 表压入 `<非终结符, goto 状态>`。

> ![Slide 35](images/lec07-08/slide-35.png)

**English**:

The LR parsing algorithm maintains a stack of `<symbol, state>` pairs. At each step, it consults the Action table using the top-of-stack state and the current input token:

- **Shift k**: push `<token, k>` and advance input.
- **Reduce X → α**: pop |α| pairs, look up `Goto[new_top_state, X]`, push `<X, goto_state>`.
- **Accept**: parsing complete.
- **Empty entry**: syntax error.

> 原文摘录（Slide 35）:
> ```
> LR parsing can handle more grammars than LL
> Most PL grammars are LR
> The parsing table is simple to represent
> Tools can build the parsing table automatically
> ```

**关联知识点**：`[[DFA]]` `[[Parsing Table]]` `[[Stack Machine]]`

---

### 4. LR(1) 项与闭包运算 / LR(1) Items and Closure Operation

> 📑 **Slides 42-51**
> ![Slide 42](images/lec07-08/slide-42.png)
> ![Slide 43](images/lec07-08/slide-43.png)
> ![Slide 44](images/lec07-08/slide-44.png)

**中文解释**：

**LR(1) 项（LR(1) Item）** 是构建 LR 解析表的核心概念。一个 LR(1) 项是一个二元组：

```
[X → α • β, a]
```

其中：
- `X → αβ` 是文法中的一个产生式
- **圆点 •** 表示解析进度：α 已经在栈上，β 是我们期望接下来看到的
- **a** 是前瞻符号（lookahead terminal），表示在归约完成后期望看到的终结符

三种情况的含义：

| LR(1) 项 | 含义 |
|-----------|------|
| `[A → •XYZ, a]` | 刚开始，期望看到从 XYZa 推导出的串 |
| `[A → X•YZ, a]` | 已经看到 X，期望看到从 YZa 推导出的串 |
| `[A → XYZ•, a]` | 已经看到 XYZ，如果下一个输入是 a，就归约 |

> ![Slide 45](images/lec07-08/slide-45.png)

**English**:

An **LR(1) item** is a pair `[X → α•β, a]` where:
- `X → αβ` is a grammar production
- The **dot (•)** marks how much of the production we have seen so far (α is on the stack, β is what we expect to see next)
- **a** is the lookahead terminal (what we expect to follow X)

The item `[A → XYZ•, a]` means: we have the complete right-hand side XYZ on the stack, and we should reduce A → XYZ **only if** the next input symbol is `a`.

> 原文摘录（Slide 43-44）:
> ```
> The LR(1) item [X → α•β, a] says:
>   We are trying to find an X followed by a,
>   We have α already on top of the stack
>   Expect to see βa
> ```

> ![Slide 46](images/lec07-08/slide-46.png)
> ![Slide 47](images/lec07-08/slide-47.png)
> ![Slide 48](images/lec07-08/slide-48.png)

**增广文法（Augmented Grammar）**：

按照惯例，我们添加一个新的起始产生式 `S → E`，使得解析有一个明确的接受状态。初始 LR(1) 项为：

```
[S → •E, $]
```

含义：我们试图找到 S，方式是找到 E 后面跟着 $（输入结束标记）。

> ![Slide 49](images/lec07-08/slide-49.png)
> ![Slide 50](images/lec07-08/slide-50.png)

**移进、归约与 LR(1) 项的关系**：

- **移进**：当前项 `[E → E+•(E), +]`，如果输入是 `(`，则移进，项变为 `[E → E+(•E), +]`。
- **归约**：当前项 `[E → E+(E)•, +]`，圆点在最右边，如果输入是 `+`（前瞻符号匹配），则执行归约 E → E+(E)。

> ![Slide 51](images/lec07-08/slide-51.png)

**闭包运算（Closure Operation）**：

闭包运算用于扩展一个 LR(1) 项集合，使其包含所有隐含的项。算法如下：

```
Closure(I):
    repeat until no change:
        for each item [X → α • Y β, a] in I:
            for each production Y → γ:
                for each terminal b ∈ First(βa):
                    add [Y → • γ, b] to I
    return I
```

直觉：如果我们期望看到 Yβa（即 `[X → α•Yβ, a]`），那么我们也需要知道如何识别 Y。所以对于 Y 的每个产生式 Y → γ，我们添加 `[Y → •γ, b]`，其中 b 是 βa 的 First 集中的终结符——因为 Y 归约完成后，紧接着应该看到 β 推导出的第一个符号。

**例子 Example**：

文法 E → E + (E) | int，起始项 `[S → •E, $]`：

```
Closure({[S → •E, $]}):

[S → •E, $]         — 初始项
[E → •E+(E), $]     — 因为 S → •E，Y=E，β=ε，a=$，First($)={$}
[E → •E+(E), +]     — 因为 E → •E+(E)，Y=E，β=+(E)，a=$，First(+(E)$)={+}
[E → •int, $]       — 因为 Y=E，产生式 E→int，b∈First($)={$}
[E → •int, +]       — 因为 Y=E，产生式 E→int，b∈First(+(E)$)={+}
```

**关联知识点**：`[[First Set]]` `[[Closure]]` `[[Augmented Grammar]]`

---

### 5. 构建解析 DFA / Constructing the Parsing DFA

> 📑 **Slides 52-56**
> ![Slide 52](images/lec07-08/slide-52.png)
> ![Slide 53](images/lec07-08/slide-53.png)
> ![Slide 54](images/lec07-08/slide-54.png)
> ![Slide 55](images/lec07-08/slide-55.png)

**中文解释**：

有了闭包运算，我们就可以构建 LR(1) 解析 DFA 了。每个 DFA 状态是一个**闭包过的 LR(1) 项集合**。

**构建算法**：

```
1. 起始状态 = Closure({[S → •E, $]})

2. 对每个状态 State 和每个文法符号 y（终结符或非终结符）：
   Transition(State, y) = Closure({[X → αy•β, b] | [X → α•yβ, b] ∈ State})
   如果结果非空，添加为新状态和转移边

3. 重复直到没有新状态产生
```

**状态标记规则**：

- 如果状态包含 `[X → α•, b]`（圆点在最右边），标记为 "reduce X → α **on** b"
  - 含义：当输入是 b 时，执行归约 X → α
- 如果状态包含 `[X → α•yβ, b]` 且 y 是终结符，则对 y 有移进转移
- 如果状态包含 `[S → E•, $]`，标记为 accept

**English**:

To construct the LR(1) parsing DFA:

1. **Start state** = `Closure({[S → •E, $]})`
2. **Transitions**: For each state and each grammar symbol y, compute `Transition(State, y)` by advancing the dot past y in all items where y follows the dot, then taking the closure.
3. **Repeat** until no new states are generated.

Each DFA state is a closed set of LR(1) items. A state containing `[X → α•, b]` indicates a reduce action on input b.

> 原文摘录（Slide 52-53）:
> ```
> Start state: Closure of { [S → •E, $] }
> A DFA state is a closed set of LR(1) items
> A state that contains [X → α•, b] is labeled
>   "reduce X → α on b"
> Transition(State, y):
>   Closure({[X → αy•β, b] | [X → α•yβ, b] ∈ State})
> ```

> ![Slide 56](images/lec07-08/slide-56.png)

LR 解析表可以从 CFG 自动构建。这就是**解析器生成器**（parser generators，如 yacc/bison）的工作原理。

**关联知识点**：`[[DFA Construction]]` `[[Parser Generator]]` `[[Closure Operation]]`

---

### 6. 移进-归约冲突 / Shift-Reduce Conflicts

> 📑 **Slides 57-63**
> ![Slide 57](images/lec07-08/slide-57.png)
> ![Slide 58](images/lec07-08/slide-58.png)

**中文解释**：

**移进-归约冲突（Shift/Reduce Conflict, S/R Conflict）** 发生在一个 DFA 状态中同时包含以下两种项时：

```
[X → α • a β, b]     — 可以移进 a
[Y → γ •, a]          — 可以在输入 a 时归约 Y → γ
```

当输入是 `a` 时，解析器不知道应该移进还是归约。

**典型例子：悬挂 else（Dangling Else）**

```
if E1 then if E2 then S1 else S2
```

这可以解释为：
- `if E1 then (if E2 then S1 else S2)` — else 匹配内层 if
- `if E1 then (if E2 then S1) else S2` — else 匹配外层 if

**默认处理**：遇到 S/R 冲突时，默认选择**移进（shift）**。这恰好让 else 与最近的 if 匹配，符合大多数语言的规定。

**English**:

A **Shift/Reduce conflict** arises when a DFA state contains both an item that allows shifting a terminal `a` and an item that allows reducing on the same terminal `a`. The parser cannot decide which action to take.

The classic example is the **dangling else** problem. The default resolution is to **prefer shift over reduce**, which correctly associates `else` with the nearest unmatched `if`.

> ![Slide 59](images/lec07-08/slide-59.png)
> ![Slide 60](images/lec07-08/slide-60.png)
> ![Slide 61](images/lec07-08/slide-61.png)
> ![Slide 62](images/lec07-08/slide-62.png)

**用优先级和结合性解决 S/R 冲突（Precedence and Associativity）**：

对于表达式文法（如 `E → E + E | E * E | int`），S/R 冲突可以用**运算符优先级**和**结合性**来解决。

**例子 1**：状态中同时有 `[E → E * E •, +]` 和 `[E → E • + E, +]`。

- 输入是 `+`，要决定是归约 `E * E` 还是移进 `+`
- 因为 `*` 优先级高于 `+`，选择**归约**
- 效果：`a * b + c` 解析为 `(a * b) + c`

**例子 2**：状态中同时有 `[E → E + E •, +]` 和 `[E → E • + E, +]`。

- 输入是 `+`，`+` 和 `+` 优先级相同
- 因为 `+` 是**左结合**的，选择**归约**
- 效果：`a + b + c` 解析为 `(a + b) + c`

如果 `+` 是右结合的（如赋值运算符 `=`），就选择移进。

> ![Slide 63](images/lec07-08/slide-63.png)

**悬挂 else 的优先级解法**：可以给 `else` 比 `then` 更高的优先级，或者直接使用默认的"优先移进"策略。

**关联知识点**：`[[Operator Precedence]]` `[[Associativity]]` `[[Dangling Else]]`

---

### 7. 归约-归约冲突 / Reduce-Reduce Conflicts

> 📑 **Slides 64-66**
> ![Slide 64](images/lec07-08/slide-64.png)
> ![Slide 65](images/lec07-08/slide-65.png)
> ![Slide 66](images/lec07-08/slide-66.png)

**中文解释**：

**归约-归约冲突（Reduce/Reduce Conflict, R/R Conflict）** 发生在一个 DFA 状态中同时包含两个归约项，且前瞻符号相同时：

```
[X → α •, a]
[Y → β •, a]
```

当输入是 `a` 时，解析器不知道应该用 X → α 归约还是用 Y → β 归约。

**R/R 冲突比 S/R 冲突更严重**，通常意味着文法本身有歧义或设计问题。

**例子 Example**：

```
S → ε | id | id S
```

对于输入 `id`，存在两棵不同的解析树：
1. 直接用 `S → id` 归约
2. 先用 `S → ε` 生成空串，再用 `S → id S` 归约

**修复方法**：重写文法消除歧义：

```
S → ε | id S
```

这个新文法生成相同的语言（零个或多个 id 的序列），但不再有歧义。

**English**:

A **Reduce/Reduce conflict** occurs when a state contains two items with the dot at the end and the same lookahead: `[X → α•, a]` and `[Y → β•, a]`. The parser cannot decide which production to reduce by.

R/R conflicts are more serious than S/R conflicts and usually indicate a grammar design problem. The fix is typically to **rewrite the grammar** to eliminate ambiguity.

> 原文摘录（Slide 64）:
> ```
> If a state contains both [X → α•, a] and [Y → β•, a]
> Then on input "a" we don't know which production to reduce
> This is called a reduce/reduce conflict
> ```

**关联知识点**：`[[Ambiguous Grammar]]` `[[Grammar Rewriting]]` `[[Shift-Reduce Conflict]]`

---

### 8. LALR(1) 解析 / LALR(1) Parsing

> 📑 **Slides 67-76**
> ![Slide 67](images/lec07-08/slide-67.png)
> ![Slide 68](images/lec07-08/slide-68.png)

**中文解释**：

LR(1) 解析虽然强大，但有一个实际问题：DFA 状态数量太多，通常有**数千个状态**，解析表非常大。

**LALR(1)**（LookAhead LR）是一种优化方法，通过合并具有相同**核心（core）** 的状态来减少状态数量。

**核心（Core）** 的定义：
- 一个 LR(1) 项 `[X → α•β, a]` 的核心是 `X → α•β`（去掉前瞻符号）
- 如果两个状态中的项只有前瞻符号不同（核心相同），就可以合并

> ![Slide 69](images/lec07-08/slide-69.png)
> ![Slide 70](images/lec07-08/slide-70.png)

**合并方法**：

```
LALR(1) 构建:
    1. 构建完整的 LR(1) DFA
    2. 找到所有具有相同核心的状态对
    3. 合并它们（前瞻符号取并集）
    4. 重复直到所有状态的核心都不同
```

> ![Slide 71](images/lec07-08/slide-71.png)
> ![Slide 72](images/lec07-08/slide-72.png)

**例子 Example**：

LR(1) 状态合并示例：
- 状态 1 和状态 5 合并（相同核心）
- 状态 3 和状态 8 合并
- 等等...
- 结果：12 个 LR(1) 状态 → 7 个 LALR(1) 状态

效果：**通常减少约 10 倍的状态数量**。

> ![Slide 73](images/lec07-08/slide-73.png)
> ![Slide 74](images/lec07-08/slide-74.png)

**LALR(1) 的注意事项**：

1. 合并可能引入新的 **归约-归约冲突**（但不会引入新的移进-归约冲突）
2. 这种情况在实践中**非常罕见**
3. 任何合理的编程语言都有 LALR(1) 文法
4. LALR(1) 是编程语言和解析器生成器的**标准选择**

> ![Slide 75](images/lec07-08/slide-75.png)

**文法类层次（Grammar Class Hierarchy）**：

```
所有 CFG（上下文无关文法）
  ⊃ 无歧义 CFG (Unambiguous CFG)
    ⊃ LR(1)
      ⊃ LALR(1)
        ⊃ SLR
          ⊃ LR(0)
    ⊃ LL(1)
      ⊃ LL(0)
```

注意：LR(1) ⊃ LL(1)，即 LR(1) 能处理的文法严格多于 LL(1)。

> ![Slide 76](images/lec07-08/slide-76.png)

**English**:

**LALR(1)** (LookAhead LR) is an optimization of LR(1) that merges states sharing the same **core** (items without lookahead). This typically reduces the number of states by a factor of 10.

Key points:
- LALR(1) may introduce new R/R conflicts (but never new S/R conflicts), though this is rare in practice.
- LALR(1) is an "efficiency hack" — any reasonable programming language has an LALR(1) grammar.
- LALR(1) is the **standard** used by parser generators (yacc, bison, etc.).

> 原文摘录（Slide 73-74）:
> ```
> LALR can introduce new reduce/reduce conflicts (rare)
> LALR is an efficiency hack
> Any reasonable PL has a LALR(1) grammar
> LALR(1) is the standard for PL and parser generators
> ```

**关联知识点**：`[[LR(1) Parsing]]` `[[Parser Generator (yacc/bison)]]` `[[Grammar Hierarchy]]`

---

### 9. LALR 转换的特殊冲突 / Strange Conflicts from LALR Conversion

> 📑 **Slides 77-82**
> ![Slide 77](images/lec07-08/slide-77.png)
> ![Slide 78](images/lec07-08/slide-78.png)
> ![Slide 79](images/lec07-08/slide-79.png)
> ![Slide 80](images/lec07-08/slide-80.png)
> ![Slide 81](images/lec07-08/slide-81.png)
> ![Slide 82](images/lec07-08/slide-82.png)

**中文解释**：

这是一个补充话题，展示 LALR 转换如何引入**虚假的归约-归约冲突**。

**问题场景**：

考虑一个包含产生式 P, R, N, T, NL 的文法。在 LR(1) DFA 中，可能有两个状态（如状态 3 和状态 4）：

- 状态 3：包含 `[N → id •, ,]` 和其他项
- 状态 4：包含 `[T → id •, ,]` 和其他项

这两个状态有**不同的项**但**相同的核心**（都是 `id •` 在某个产生式中）。在 LR(1) 中它们互不冲突——状态 3 在看到 `,` 时归约 N → id，状态 4 在看到 `,` 时归约 T → id，各自在不同的上下文中。

但当 LALR 将它们合并后，新状态同时包含：
```
[N → id •, ,]
[T → id •, ,]
```

这就产生了一个 R/R 冲突：在 `,` 上，不知道该归约 N → id 还是 T → id。

**修复方法**：

添加一个**虚拟产生式（dummy production）** 来区分核心：

```
R → id bogus
```

其中 `bogus` 是一个永远不会匹配的终结符。这个产生式使得原来核心相同的状态有了不同的核心，从而在 LALR 合并时不会被合并，避免了冲突。

**English**:

When converting from LR(1) to LALR(1), merging states with the same core can occasionally introduce **spurious reduce/reduce conflicts**. This happens when two states that are distinct in LR(1) (with different items but the same core) get merged, combining their lookahead sets and creating ambiguity that didn't exist before.

The fix is to add a **dummy production** (e.g., `R → id bogus`) that differentiates the cores of the problematic states, preventing them from being merged.

This situation is rare in practice, but it is important to understand for debugging parser generator warnings.

**关联知识点**：`[[LALR(1) Parsing]]` `[[Reduce-Reduce Conflict]]` `[[Parser Generator Debugging]]`

---

## 重点难点 Key Takeaways

- **自底向上解析是最右推导的逆过程**。这是理解整个 LR 解析的基础直觉。
- **移进-归约机制**：用栈和分隔符 ▶ 实现，两种操作——移进（push terminal）和归约（pop RHS, push LHS）。
- **LR(1) 项 `[X → α•β, a]`** 编码了解析器的完整状态：已看到什么（α）、期望什么（β）、什么时候归约（lookahead a）。
- **闭包运算**是构建 DFA 状态的核心：当期望看到非终结符 Y 时，自动展开 Y 的所有产生式。
- **S/R 冲突**通过优先级/结合性解决，**R/R 冲突**通常需要重写文法。
- **LALR(1) = LR(1) 合并同核心状态**，大幅减少状态数，是实际解析器生成器的标准。
- 文法类层次：`LL(1) ⊂ LR(1) ⊃ LALR(1)`，LR 比 LL 更强大。
- **解析表的两部分**：Action 表（终结符 → shift/reduce/accept/error）和 Goto 表（非终结符 → 状态转移）。

## 问题与疑惑 Questions

- [ ] 如何手动构建一个完整的 LR(1) DFA？需要做一个小文法的完整例题来巩固。
- [ ] LALR(1) 引入虚假 R/R 冲突的实际案例还有哪些？
- [ ] SLR 和 LALR(1) 的区别是什么？SLR 用 Follow 集代替精确前瞻，具体有什么局限？
- [ ] 解析器生成器（如 yacc/bison）在实现中如何高效构建 LALR(1) 表，而不需要先构建完整的 LR(1) DFA？

---

<details>
<summary>📑 完整 Slides 参考 / Full Slides Reference</summary>

| Slide | 主题 |
|-------|------|
| 1-2 | LR Parsing 概述 |
| 3-4 | 文法示例与归约思想 |
| 5-10 | 自底向上解析步骤演示 |
| 11-12 | 最右推导逆过程 |
| 13-16 | 移进-归约记号与操作 |
| 17-27 | 完整移进-归约示例 |
| 28-30 | 栈实现与 DFA 决策 |
| 31-32 | LR 解析表（Action + Goto） |
| 33-34 | LR 解析算法 |
| 35 | LR 解析总结 |
| 36-41 | 复习回顾 |
| 42-44 | LR(1) 项定义 |
| 45 | 解析上下文示例 |
| 46-48 | 增广文法与初始项 |
| 49-50 | 项的移进与归约 |
| 51 | 闭包运算算法 |
| 52-55 | DFA 构建算法 |
| 56 | 自动构建解析表 |
| 57-58 | 移进-归约冲突 |
| 59-62 | 优先级与结合性解决 S/R 冲突 |
| 63 | 悬挂 else 的优先级解法 |
| 64-66 | 归约-归约冲突 |
| 67-68 | 解析器生成器 |
| 69-72 | LALR(1) 合并同核心状态 |
| 73-74 | LALR(1) 注意事项 |
| 75 | 文法类层次图 |
| 76 | 解析总结 |
| 77-82 | LALR 转换的特殊 R/R 冲突 |

</details>

---

*笔记生成日期: 2026-02-28*
