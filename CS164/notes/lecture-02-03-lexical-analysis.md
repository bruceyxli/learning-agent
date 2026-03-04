# Lectures 2-3: Lexical Analysis

> 日期: 2026-02-28 | 难度: ⭐⭐⭐ | 状态: 已完成
>
> Slides: [lecture02lex.pdf](../materials/slides/lecture02lex.pdf)

## 概要 Summary

本节系统讲解词法分析的完整流程：从正则表达式描述 token 模式，到 NFA/DFA 有限自动机的理论基础，再到 NFA→DFA 子集构造算法和表驱动实现，构建了从源代码字符流到 token 序列的完整 pipeline。

---

## 核心知识点 Key Concepts

### 1. 词法分析概述 / Lexical Analysis Overview

> 📑 **Slides 1-10**
> ![Slide 1](images/lec02-03/slide-01.png)
> ![Slide 2](images/lec02-03/slide-02.png)
> ![Slide 3](images/lec02-03/slide-03.png)

**原文摘录 (Slide 2-3)**:
```
Structure of a Compiler:
  Source Code → Lexical Analysis → Tokens → Parser → ... → Machine Code

Lexical Analysis goal:
  Partition input string into substrings (the tokens/lexemes)
  and classify them into token classes.

  Example: if (i == j)\n\t\tz = 0;\n\telse\n\t\tz = 1;
```

**中文解释**：
词法分析是编译器的第一个阶段。它的任务是：
1. **分割（Partition）**：将源代码的字符流分割成一个个有意义的子串（lexeme，词素）
2. **分类（Classify）**：给每个子串标记其所属的语法类别（token class）

编译器整体流程回顾：源代码 → **词法分析（Lexical Analysis）** → Tokens → 语法分析（Parsing）→ 中间表示（IR）→ 机器码

> 📑 **Slides 4-5**
> ![Slide 4](images/lec02-03/slide-04.png)
> ![Slide 5](images/lec02-03/slide-05.png)

**原文摘录 (Slide 4)**:
```
Token Class (or Class)
• In English: noun, verb, adjective, ...
• In a programming language: Identifier, Integer, Keyword, Whitespace, ...
• Token classes correspond to sets of strings
• Parser relies on the token distinctions
```

**原文摘录 (Slide 5)**:
```
Tokens correspond to sets of strings:
• Identifier: strings of letters or digits, starting with a letter
• Integer: a non-empty string of digits
• Keyword: "else" or "if" or "begin" or ...
• Whitespace: a non-empty sequence of blanks, newlines, and tabs
• OpenPar: left-parenthesis
```

**中文解释**：
**Token（词法单元）** 就是语法类别，类似自然语言中的"名词""动词"：
- **Identifier（标识符）**：以字母开头的字母/数字串，如 `count`, `x1`
- **Integer（整数）**：非空数字串，如 `42`, `007`
- **Keyword（关键字）**：`if`, `else`, `begin` 等保留字
- **Whitespace（空白符）**：空格、换行、制表符
- **OpenPar（左括号）**：`(`

每个 token 类别对应一个**字符串集合**（set of strings），parser 依赖这些 token 的区分来进行语法分析。

> 📑 **Slides 6-7**
> ![Slide 6](images/lec02-03/slide-06.png)
> ![Slide 7](images/lec02-03/slide-07.png)

**原文摘录 (Slide 6-7)**:
```
An implementation must do two things:
1. Recognize substrings corresponding to tokens (the lexemes)
2. Return the value or lexeme of the token

Token-Lexeme pairs example:
  (Whitespace, "\t\n")  (Keyword, "if")  (OpenPar, "(")
  (Identifier, "i")  (Relation, "==")  (Identifier, "j")
  (ClosePar, ")")  (Identifier, "z")  (Operator, "=")
  (Integer, "0")  (Operator, ";")
```

**中文解释**：
词法分析器（Lexer）的实现需要完成两件事：
1. **识别**：找出输入中哪些子串构成 token
2. **返回**：输出 (token 类别, 词素值) 的二元组

**例子 Example**：
```
输入: if (i == j)\n\t\tz = 0;\n\telse\n\t\tz = 1;

输出 token-lexeme 对:
  (Whitespace, "\t\n")
  (Keyword,    "if")
  (OpenPar,    "(")
  (Identifier, "i")
  (Relation,   "==")
  (Identifier, "j")
  (ClosePar,   ")")
  (Identifier, "z")
  (Operator,   "=")
  (Integer,    "0")
  ...
```

> 📑 **Slides 8-10**
> ![Slide 8](images/lec02-03/slide-08.png)
> ![Slide 9](images/lec02-03/slide-09.png)
> ![Slide 10](images/lec02-03/slide-10.png)

**原文摘录 (Slide 8)**:
```
The lexer usually discards "uninteresting" tokens that don't
contribute to parsing: Whitespace, Comments.

Question: What happens if we just delete all whitespace and
comments before lexing?
```

**原文摘录 (Slide 9-10)**:
```
Lookahead may be required to decide where one token ends and
the next token begins.
  Examples: i vs if, = vs ==

We need:
• A way to describe the lexemes of each token (a pattern)
• A way to resolve ambiguities:
  - Is "if" a keyword or an identifier?
  - Is "==" one token or two "="?
```

**中文解释**：
- Lexer 通常**丢弃**对 parsing 无意义的 token（空白符、注释）
- 但不能简单地在词法分析前删除所有空白！因为空白有时是区分 token 的关键（如 `int x` 需要空白分隔）
- **前瞻（Lookahead）** 问题：看到 `i` 时，不确定是标识符 `i` 还是关键字 `if` 的开头；看到 `=` 时，不确定是赋值 `=` 还是比较 `==` 的一半
- 因此需要：(1) 描述 token 模式的工具 → **正则表达式**；(2) 解决歧义的规则 → **最长匹配 & 优先级**

**关联知识点**：`[[正则表达式]]` `[[有限自动机]]` `[[编译器结构]]`

---

### 2. 正则语言与正则表达式 / Regular Languages & Regular Expressions

> 📑 **Slides 11-15**
> ![Slide 11](images/lec02-03/slide-11.png)
> ![Slide 12](images/lec02-03/slide-12.png)
> ![Slide 13](images/lec02-03/slide-13.png)
> ![Slide 14](images/lec02-03/slide-14.png)
> ![Slide 15](images/lec02-03/slide-15.png)

**原文摘录 (Slide 11-12)**:
```
Regular Languages
• There is a simple and useful theory that:
  - is easy to understand
  - can be used to describe all useful token types
  - has efficient implementations

Definition:
  Let Σ be a set of characters (an alphabet).
  A language over Σ is a set of strings of characters drawn from Σ.
```

**原文摘录 (Slide 13-14)**:
```
Examples:
  Alphabet = English characters; Language = English sentences
  Alphabet = ASCII; Language = C programs

We need some notation for specifying which sets we want.
For lexical analysis we care about: regular expressions.
```

**中文解释**：
**正则语言（Regular Language）** 是形式语言理论中最简单的一类语言。

基本定义：
- **字母表（Alphabet）Σ**：一个字符的有限集合（如 ASCII 字符集）
- **语言（Language）**：由 Σ 中字符组成的字符串的集合

正则语言的特点：理论简单、表达力够用（可以描述所有常见的 token 类型）、实现高效。

**正则表达式（Regular Expression）** 是描述正则语言的一种**记号/符号系统**。每个正则表达式定义一个语言，记作 L(A) 表示正则表达式 A 所描述的语言。

> 📑 **Slides 16-19**
> ![Slide 16](images/lec02-03/slide-16.png)
> ![Slide 17](images/lec02-03/slide-17.png)
> ![Slide 18](images/lec02-03/slide-18.png)
> ![Slide 19](images/lec02-03/slide-19.png)

**原文摘录 (Slide 16)**:
```
Atomic Regular Expressions:
• ε (epsilon): L(ε) = {""}   (the language containing the empty string)
• Single character 'c': L('c') = {"c"}
```

**原文摘录 (Slide 17)**:
```
Concatenation:
  L(AB) = { ab | a ∈ L(A) and b ∈ L(B) }
  Example: L('i''f') = {"if"}
```

**原文摘录 (Slide 18)**:
```
Union:
  L(A|B) = { s | s ∈ L(A) or s ∈ L(B) }
  Examples:
    'if' | 'then' | 'else'  = {"if", "then", "else"}
    ('0'|'1')('0'|'1') = {"00", "01", "10", "11"}
```

**原文摘录 (Slide 19)**:
```
Iteration (Kleene Star):
  L(A*) = {""} ∪ L(A) ∪ L(AA) ∪ L(AAA) ∪ ...
  Examples:
    '0'* = {"", "0", "00", "000", ...}
    '1''0'* = {"1", "10", "100", "1000", ...}
```

**中文解释**：
正则表达式由三种基本操作构建而成：

| 操作 | 记号 | 语义 L(...) | 例子 |
|------|------|------------|------|
| **空串** | ε | {""} | 匹配空字符串 |
| **单字符** | 'c' | {"c"} | 'a' 匹配 "a" |
| **连接（Concatenation）** | AB | {ab \| a∈L(A), b∈L(B)} | 'i''f' = {"if"} |
| **联合（Union）** | A\|B | {s \| s∈L(A) 或 s∈L(B)} | 'a'\|'b' = {"a","b"} |
| **迭代（Kleene Star）** | A* | "" ∪ A ∪ AA ∪ AAA ∪ ... | '0'* = {"","0","00",...} |

**运算优先级**（从高到低）：`*`（迭代）> 连接 > `|`（联合）

**例子 Example**：
```
('0'|'1')('0'|'1')
= {"00", "01", "10", "11"}   (所有2位二进制数)

'1''0'*
= {"1", "10", "100", "1000", ...}  (1后跟任意个0)
```

**关联知识点**：`[[有限自动机]]` `[[Token 定义]]` `[[Kleene 闭包]]`

---

### 3. 正则表达式实例 / Regular Expression Examples

> 📑 **Slides 20-22**
> ![Slide 20](images/lec02-03/slide-20.png)
> ![Slide 21](images/lec02-03/slide-21.png)
> ![Slide 22](images/lec02-03/slide-22.png)

**原文摘录 (Slide 20-22)**:
```
Keyword:
  'else' | 'if' | 'begin' | ...

Integer:
  digit = '0' | '1' | '2' | ... | '9'
  number = digit digit*

Abbreviation: A+ = AA*   (one or more A's)
  So: number = digit+
```

**中文解释**：
用正则表达式定义常见的 token 类型：

**Keyword（关键字）**：直接列举所有关键字的并集
```
Keyword = 'else' | 'if' | 'begin' | ...
```

**Integer（整数）**：一个或多个数字字符
```
digit  = '0' | '1' | '2' | ... | '9'
number = digit digit*     // 至少一个数字
       = digit+           // 缩写形式
```

注意缩写：`A+ = AA*`，表示"A 出现一次或多次"（与 `A*` 的"零次或多次"区别）。

> 📑 **Slides 23-25**
> ![Slide 23](images/lec02-03/slide-23.png)
> ![Slide 24](images/lec02-03/slide-24.png)
> ![Slide 25](images/lec02-03/slide-25.png)

**原文摘录 (Slide 23-24)**:
```
Identifier:
  letter = 'A' | ... | 'Z' | 'a' | ... | 'z'
  identifier = letter (letter | digit)*

Question: Is (letter* | digit*) the same as (letter | digit)*?
Answer: No!
  (letter* | digit*) = only letters OR only digits
  (letter | digit)* = any mix of letters and digits
```

**原文摘录 (Slide 25)**:
```
Whitespace:
  (' ' | '\t' | '\n')+
```

**中文解释**：
**Identifier（标识符）**：以字母开头，后跟任意字母或数字
```
letter     = 'A' | ... | 'Z' | 'a' | ... | 'z'
identifier = letter (letter | digit)*
```

**重要辨析**：`(letter* | digit*)` 与 `(letter | digit)*` 不同！
- `(letter* | digit*)`：纯字母串**或者**纯数字串（不能混合）
- `(letter | digit)*`：字母和数字的**任意混合**

例如 `"a1b2"` 属于 `(letter | digit)*` 但不属于 `(letter* | digit*)`。

**Whitespace（空白符）**：
```
whitespace = (' ' | '\t' | '\n')+    // 一个或多个空白字符
```

> 📑 **Slides 26-29**
> ![Slide 26](images/lec02-03/slide-26.png)
> ![Slide 27](images/lec02-03/slide-27.png)
> ![Slide 28](images/lec02-03/slide-28.png)
> ![Slide 29](images/lec02-03/slide-29.png)

**原文摘录 (Slide 26-27)**:
```
Phone Numbers:
  (510) 642-2420
  area     = digit digit digit        = digit³
  exchange = digit digit digit        = digit³
  phone    = digit digit digit digit  = digit⁴
  number   = '(' area ')' exchange '-' phone
```

**原文摘录 (Slide 28-29)**:
```
Email Addresses:
  ksen@cs.berkeley.edu
  name    = letter+
  address = name '@' name ('.' name)*
```

**中文解释**：
正则表达式可以描述各种实际模式：

**电话号码**（如 `(510) 642-2420`）：
```
area     = digit³           // 3位区号
exchange = digit³           // 3位交换码
phone    = digit⁴           // 4位号码
number   = '(' area ')' exchange '-' phone
```

**电子邮件**（如 `ksen@cs.berkeley.edu`）：
```
name    = letter+                    // 一段或多段字母
address = name '@' name ('.' name)*  // 名字@域名(.域名)*
```

**例子 Example**：
```
匹配 "ksen@cs.berkeley.edu":
  name₁ = "ksen"
  '@'
  name₂ = "cs"
  '.' name₃ = ".berkeley"
  '.' name₄ = ".edu"
```

**关联知识点**：`[[正则表达式]]` `[[Token 定义]]` `[[词法规范]]`

---

### 4. 正则表达式到词法规范 / RE to Lexical Specification

> 📑 **Slides 30-33**
> ![Slide 30](images/lec02-03/slide-30.png)
> ![Slide 31](images/lec02-03/slide-31.png)
> ![Slide 32](images/lec02-03/slide-32.png)
> ![Slide 33](images/lec02-03/slide-33.png)

**原文摘录 (Slide 30-33)**:
```
Summary: Regular expressions describe many useful languages.

Given a string s and a regular expression R, is s ∈ L(R)?

RE → Lexical Specification:
  Step 1: Select a set of tokens (Integer, Keyword, Identifier, ...)
  Step 2: Write a regular expression for the lexemes of each token
  Step 3: Construct R = R₁ | R₂ | ... | Rₙ  (union of all token REs)
  Step 4: Let input be x₁...xₙ
  Step 5: For 1 ≤ i ≤ n, check x₁...xᵢ ∈ L(R)
  Step 6: If success, we know x₁...xᵢ ∈ L(Rⱼ) for some j → remove x₁...xᵢ from input, repeat
```

**中文解释**：
从正则表达式到完整的词法分析规范，分为以下步骤：

```
┌──────────────────────────────────────────────────┐
│ Step 1: 选择需要识别的 token 类型                   │
│         (Integer, Keyword, Identifier, ...)       │
│                    ↓                              │
│ Step 2: 为每种 token 写一个正则表达式 Rᵢ             │
│         Keyword = 'if'|'else'|...                 │
│         Integer = digit+                          │
│                    ↓                              │
│ Step 3: 构造总正则 R = R₁ | R₂ | ... | Rₙ         │
│                    ↓                              │
│ Step 4-6: 从左到右扫描输入                          │
│         - 尝试匹配 R 的最长前缀                     │
│         - 确定匹配的是哪个 Rⱼ                       │
│         - 移除已匹配部分，继续                       │
└──────────────────────────────────────────────────┘
```

> 📑 **Slide 34**
> ![Slide 34](images/lec02-03/slide-34.png)

**原文摘录 (Slide 34)**:
```
Lexing Example: "f+3  +g"
→ (Identifier, "f")
  ('+', "+")
  (Integer, "3")
  (Whitespace, "  ")
  ('+', "+")
  (Identifier, "g")
```

**例子 Example**：
```
输入: "f+3  +g"

逐步匹配:
  "f"  → 匹配 Identifier  → 输出 (Identifier, "f")
  "+"  → 匹配 Operator    → 输出 ('+', "+")
  "3"  → 匹配 Integer     → 输出 (Integer, "3")
  "  " → 匹配 Whitespace  → 输出 (Whitespace, "  ")  → 丢弃
  "+"  → 匹配 Operator    → 输出 ('+', "+")
  "g"  → 匹配 Identifier  → 输出 (Identifier, "g")
```

> 📑 **Slides 35-37**
> ![Slide 35](images/lec02-03/slide-35.png)
> ![Slide 36](images/lec02-03/slide-36.png)
> ![Slide 37](images/lec02-03/slide-37.png)

**原文摘录 (Slide 35)**:
```
Ambiguity #1: How much input is used?
  "Maximal munch": Always pick the longest possible
  substring that matches any R.
```

**原文摘录 (Slide 36)**:
```
Ambiguity #2: Which token is matched?
  "new" matches both Keyword and Identifier REs.
  Rule: use priority ordering — token listed first gets priority.
  → List keywords before identifiers.
```

**原文摘录 (Slide 37)**:
```
Error handling:
  - Add an Error token class matching all "bad" strings
  - Put it last in priority
  - Pick the shortest non-empty string for Error
  - Merge consecutive error tokens
```

**中文解释**：
词法分析需要解决两类歧义：

**歧义 1 — 最长匹配规则（Maximal Munch）**：
当多个长度的前缀都能匹配时，选择**最长的**。
```
输入: "=="
  "="  匹配 Assign
  "==" 匹配 Relation
  → 选择 "==" (最长匹配)
```

**歧义 2 — 优先级规则（Priority Ordering）**：
当同一子串能匹配多个 token 类型时，选择**列表中排在前面的**。
```
"if" 匹配 Keyword 和 Identifier
→ 因为 Keyword 列在 Identifier 前面，选择 Keyword
```

**错误处理**：
- 添加一个 `Error` token 类型，匹配所有无法识别的字符
- 把 Error 放在**最后**（最低优先级）
- 选择最短的非空匹配作为 error token
- 合并连续的 error tokens

> 📑 **Slide 38**
> ![Slide 38](images/lec02-03/slide-38.png)

**原文摘录 (Slide 38)**:
```
Summary:
• Regular expressions provide a concise notation for string patterns
• Need extensions for ambiguities (longest match, priorities) and error handling
• Good algorithms known:
  - Require only single pass over the input
  - Few operations per character (table lookup)
```

**对比 Comparison — 两种歧义解决规则**：

| 歧义类型 | 规则 | 示例 |
|----------|------|------|
| 匹配多长？ | **最长匹配**（Maximal Munch） | "==" 优于 "=" |
| 匹配哪个 token？ | **优先级**（Priority） | Keyword 优于 Identifier |
| 无法匹配？ | **Error（最后，最短）** | 合并连续 error |

**关联知识点**：`[[正则表达式]]` `[[有限自动机]]` `[[DFA 实现]]`

---

### 5. 有限自动机基础 / Finite Automata Basics

> 📑 **Slides 39-41**
> ![Slide 39](images/lec02-03/slide-39.png)
> ![Slide 40](images/lec02-03/slide-40.png)
> ![Slide 41](images/lec02-03/slide-41.png)

**原文摘录 (Slide 39-41)**:
```
Finite Automaton consists of:
• An input alphabet Σ
• A finite set of states
• A start state
• A set of accepting (final) states
• A set of transitions: state →(input) state

State Graph Notation:
• A state:       (circle)
• Start state:   (circle with incoming arrow)
• Accepting state: (double circle)
• A transition:  (arrow labeled with input character)
```

**中文解释**：
**有限自动机（Finite Automaton, FA）** 是实现词法分析的核心理论模型。

一个 FA 由以下五个部分组成：
1. **输入字母表 Σ**：可以读取的字符集合
2. **有限状态集 S**：自动机可能处于的状态
3. **起始状态 s₀**：初始状态（唯一）
4. **接受状态集 F**：标记为"接受"的状态子集
5. **转移函数**：状态 + 输入字符 → 下一个状态

**状态图表示**：
```
○        普通状态 (single circle)
→ ○      起始状态 (arrow pointing to it)
◎        接受状态 (double circle)
○ --a-→ ○  转移 (labeled arrow): 读入字符 a 后从一个状态转到另一个
```

工作方式：自动机从起始状态开始，每读入一个字符就沿着对应的转移走到下一个状态。读完整个输入后，如果处于接受状态则**接受**该字符串，否则**拒绝**。

> 📑 **Slides 42-44**
> ![Slide 42](images/lec02-03/slide-42.png)
> ![Slide 43](images/lec02-03/slide-43.png)
> ![Slide 44](images/lec02-03/slide-44.png)

**原文摘录 (Slide 42-44)**:
```
Example: A simple DFA accepting only "1"
  → (start) --1-→ (accept)

Example: A DFA accepting any number of 1's followed by a single 0
  Alphabet: {0, 1}
  → (A) --1-→ (A)    (loop on 1)
       --0-→ (B)    (accepting state)
```

**中文解释**：
**DFA 例子 1**：只接受字符串 "1"
```
→ ○ --1-→ ◎
```
只有输入恰好为 "1" 时被接受。

**DFA 例子 2**：接受"任意个1后跟一个0"（如 "0", "10", "110", "1110", ...）
```
→ (A) ──1──→ (A)   // 读1时循环
      ──0──→ ◎(B)  // 读0时进入接受状态
```
这个 DFA 的语言是 `1*0`（零个或多个1，最后一个0）。

> 📑 **Slide 45**
> ![Slide 45](images/lec02-03/slide-45.png)

**原文摘录 (Slide 45)**:
```
Another DFA example. Alphabet: {0, 1}
What language does this accept?
Answer: Strings with an even number of characters.
```

**中文解释**：
这个 DFA 有两个状态，每读一个字符（0 或 1）就在两个状态间切换。起始状态同时也是接受状态，因此接受的语言是**偶数长度的字符串**（包括空串）。

**例子 Example**：
```
""     → 接受 (长度0, 偶数)
"0"    → 拒绝 (长度1, 奇数)
"01"   → 接受 (长度2, 偶数)
"110"  → 拒绝 (长度3, 奇数)
"1010" → 接受 (长度4, 偶数)
```

**关联知识点**：`[[NFA]]` `[[DFA]]` `[[正则语言]]`

---

### 6. 非确定有限自动机 / Nondeterministic Finite Automata (NFA)

> 📑 **Slides 46-49**
> ![Slide 46](images/lec02-03/slide-46.png)
> ![Slide 47](images/lec02-03/slide-47.png)
> ![Slide 48](images/lec02-03/slide-48.png)
> ![Slide 49](images/lec02-03/slide-49.png)

**原文摘录 (Slide 47)**:
```
Epsilon Moves:
  The machine can move from state A to state B
  without reading any input.
  A --ε-→ B
```

**原文摘录 (Slide 48)**:
```
Deterministic Finite Automata (DFA):
• One transition per input per state
• No ε-moves

Nondeterministic Finite Automata (NFA):
• Can have multiple transitions for one input in a given state
• Can have ε-moves
```

**原文摘录 (Slide 49)**:
```
Execution of Finite Automata:
• A DFA can take only one path through the state graph
  - Completely determined by input
• An NFA can choose:
  - Whether to make ε-moves
  - Which of multiple transitions for a single input to take
```

**中文解释**：
**NFA（非确定有限自动机）** 与 DFA 的关键区别：

| 特性 | DFA（确定性） | NFA（非确定性） |
|------|-------------|---------------|
| 每个状态对每个输入的转移 | **恰好一个** | **零个、一个或多个** |
| ε-转移（空转移） | **不允许** | **允许** |
| 执行路径 | **唯一确定** | **可以选择多条** |
| 实现难度 | **简单** | 需要模拟多路径 |

**ε-转移（Epsilon Move）**：自动机不读取任何输入字符就可以从一个状态转移到另一个状态。这是 NFA 特有的能力。

```
DFA 执行：输入完全决定路径
  → (A) --0-→ (B) --1-→ (C)     // 输入 "01" 只有唯一路径

NFA 执行：可以"选择"走哪条路
  → (A) --0-→ (B)
       --0-→ (C)     // 输入 "0" 可以到 B 或 C
       --ε-→ (D)     // 不读输入也可以到 D
```

> 📑 **Slides 50-52**
> ![Slide 50](images/lec02-03/slide-50.png)
> ![Slide 51](images/lec02-03/slide-51.png)
> ![Slide 52](images/lec02-03/slide-52.png)

**原文摘录 (Slide 50)**:
```
Rule: An NFA accepts if it CAN get to a final/accepting state.
It can be thought of as being in multiple states simultaneously.
```

**原文摘录 (Slide 51)**:
```
NFAs and DFAs recognize the same set of languages: the regular languages.
DFAs are easier to implement (no choices to simulate).
```

**原文摘录 (Slide 52)**:
```
For a given language, the NFA can be simpler than the DFA.
DFA can be exponentially larger than NFA.
```

**中文解释**：
**NFA 的接受规则**：NFA 接受一个输入，当且仅当**存在某条路径**能到达接受状态。可以理解为 NFA 同时处于多个状态中——只要其中任何一个是接受状态，就接受。

**NFA 与 DFA 的等价性**：
- NFA 和 DFA 识别**完全相同的语言类**——正则语言（Regular Languages）
- 任何 NFA 都可以转换为等价的 DFA（反之亦然）
- 但 DFA 可能比等价的 NFA **指数级地大**（状态数 2^N vs N）

**为什么两者都有用？**
- **NFA 更紧凑**：描述同一语言时状态更少，构造更简单
- **DFA 更好实现**：没有选择需要模拟，执行效率更高

**例子 Example**：
```
语言: 以 1 结尾的二进制串

NFA (2 states):
  → (A) --0,1-→ (A)    // 什么都接受
       --1--→  ◎(B)   // 遇到1可以选择进入接受状态

等价 DFA (2 states, 但每个转移都确定):
  → (A) --0-→ (A)
       --1-→ ◎(B)
  ◎(B) --0-→ (A)
       --1-→ ◎(B)
```

**关联知识点**：`[[DFA]]` `[[子集构造]]` `[[正则语言]]`

---

### 7. NFA 到 DFA 的转换 / NFA to DFA Conversion — Subset Construction

> 📑 **Slides 53-57**
> ![Slide 53](images/lec02-03/slide-53.png)
> ![Slide 54](images/lec02-03/slide-54.png)
> ![Slide 55](images/lec02-03/slide-55.png)
> ![Slide 56](images/lec02-03/slide-56.png)
> ![Slide 57](images/lec02-03/slide-57.png)

**原文摘录 (Slide 53-55)**:
```
NFA to DFA Conversion: Subset Construction

Key idea: Each DFA state = a subset of NFA states.

Algorithm:
1. Start state of DFA = ε-closure of NFA start state
2. For each DFA state S and input character a:
   - Compute T = set of NFA states reachable from S on input a
   - New DFA state = ε-closure(T)
3. DFA accepting states = any DFA state containing an NFA accepting state
```

**原文摘录 (Slide 56)**:
```
An NFA with N states may have 2^N - 1 DFA states in the worst case.
```

**原文摘录 (Slide 57)**:
```
For every NFA there is an equivalent DFA.
But the DFA can be exponentially larger.
```

**中文解释**：
**子集构造法（Subset Construction）** 是将 NFA 转换为等价 DFA 的标准算法。

**核心思想**：DFA 的每个状态对应 NFA 的一个**状态子集**。因为 NFA 可以同时处于多个状态，我们把这"多个状态的集合"当作 DFA 的一个状态。

**算法步骤**：

```
┌──────────────────────────────────────────────────────────┐
│ 1. DFA 起始状态 = ε-closure(NFA 起始状态)                  │
│    (NFA 起始状态通过 ε 转移能到达的所有状态的集合)            │
│                                                          │
│ 2. 对每个 DFA 状态 S 和每个输入字符 a:                      │
│    a) 计算 T = S 中所有 NFA 状态读入 a 后能到达的状态集       │
│    b) 新 DFA 状态 = ε-closure(T)                          │
│    c) 添加转移 S --a-→ ε-closure(T)                       │
│                                                          │
│ 3. DFA 接受状态 = 包含任一 NFA 接受状态的 DFA 状态           │
│                                                          │
│ 4. 重复直到不再产生新的 DFA 状态                             │
└──────────────────────────────────────────────────────────┘
```

**ε-closure（ε 闭包）**：从一个状态集出发，沿 ε 转移能到达的所有状态的集合。

**例子 Example**：
```
NFA:
  → (1) --ε-→ (2) --a-→ (3) --ε-→ (4)
       --ε-→ (5) --b-→ (6)

子集构造:
  DFA 起始状态: ε-closure({1}) = {1, 2, 5}

  从 {1,2,5} 读 a:
    状态2读a→{3}, ε-closure({3}) = {3, 4}
    新 DFA 状态 {3,4}

  从 {1,2,5} 读 b:
    状态5读b→{6}, ε-closure({6}) = {6}
    新 DFA 状态 {6}
```

**复杂度分析**：
- NFA 有 N 个状态 → DFA **最坏情况**有 2^N - 1 个状态
- 实际中通常远少于最坏情况
- 这是 NFA 更紧凑的原因：同一语言的 NFA 可能只有 N 个状态，DFA 却需要指数级

**关联知识点**：`[[NFA]]` `[[DFA]]` `[[Thompson 构造法]]` `[[ε-closure]]`

---

### 8. 正则表达式到 NFA / Regular Expressions to NFA — Thompson's Construction

> 📑 **Slides 58-60**
> ![Slide 58](images/lec02-03/slide-58.png)
> ![Slide 59](images/lec02-03/slide-59.png)
> ![Slide 60](images/lec02-03/slide-60.png)

**原文摘录 (Slide 58)**:
```
Implementation Pipeline:
  Regular Expression → NFA → DFA → Table-driven implementation of DFA
```

**原文摘录 (Slide 59-60)**:
```
RE to NFA Construction (Thompson's Construction):
• For ε:    → (start) --ε-→ (accept)
• For input 'a':  → (start) --a-→ (accept)
```

**中文解释**：
**完整的实现管线（Pipeline）**：

```
正则表达式 (RE)
    ↓  Thompson's Construction
NFA
    ↓  Subset Construction
DFA
    ↓  Table encoding
表驱动实现 (Table-driven DFA)
```

**Thompson 构造法（Thompson's Construction）** 是将正则表达式转换为 NFA 的算法。它对每种 RE 操作定义了对应的 NFA 构造规则。

**基本情况**：

```
ε:      → ○ --ε-→ ◎        (空串: 一个ε转移)

'a':    → ○ --a-→ ◎        (单字符: 一个a转移)
```

> 📑 **Slides 61-64**
> ![Slide 61](images/lec02-03/slide-61.png)
> ![Slide 62](images/lec02-03/slide-62.png)
> ![Slide 63](images/lec02-03/slide-63.png)
> ![Slide 64](images/lec02-03/slide-64.png)

**原文摘录 (Slide 61-62)**:
```
For AB (concatenation):
  Connect the accepting state of A to the start state of B via ε.
  Start of combined = start of A
  Accept of combined = accept of B

  → [A] --ε-→ [B] →

For A|B (union):
  New start state with ε-transitions to starts of A and B.
  Both A and B connect via ε to a new accepting state.

       ε→ [A] →ε
  → ○              ◎
       ε→ [B] →ε
```

**原文摘录 (Slide 63-64)**:
```
For A* (iteration/Kleene star):
  New start and accept states.
  ε from new start to A start.
  ε from A accept back to A start (loop).
  ε from new start to new accept (bypass = empty string).
  ε from A accept to new accept.

        ┌──── ε ────┐
  → ○ --ε-→ [A] --ε-→ ◎
    └────── ε ──────→ ◎   (bypass)
```

**中文解释**：
**复合构造规则**：

**连接 AB（Concatenation）**：
```
→ [NFA for A] --ε-→ [NFA for B] --→ ◎
   start of A         start of B     accept of B
```
- A 的接受状态通过 ε 连接到 B 的起始状态
- 整体的起始 = A 的起始，整体的接受 = B 的接受

**联合 A|B（Union）**：
```
              ε → [NFA for A] → ε
→ (new start)                      (new accept) ◎
              ε → [NFA for B] → ε
```
- 新的起始状态分别通过 ε 连到 A 和 B 的起始
- A 和 B 的接受状态都通过 ε 连到新的接受状态

**迭代 A*（Kleene Star）**：
```
              ┌──── ε ─────┐
              ↓             │
→ (new start) --ε-→ [NFA for A] --ε-→ (new accept) ◎
       │                                    ↑
       └──────────── ε ────────────────────┘
                  (bypass: 跳过A，匹配空串)
```
- 新的起始通过 ε 到 A 的起始（至少匹配一次）
- A 的接受通过 ε 回到 A 的起始（重复匹配）
- 新的起始通过 ε 直接到新的接受（匹配空串 ε）
- A 的接受通过 ε 到新的接受（结束迭代）

> 📑 **Slide 65**
> ![Slide 65](images/lec02-03/slide-65.png)

**原文摘录 (Slide 65)**:
```
Example: (1|0)*1

Build NFA step by step using Thompson's Construction:
1. NFA for '1', NFA for '0'
2. NFA for '1'|'0' (union construction)
3. NFA for (1|0)* (Kleene star construction)
4. NFA for (1|0)*1 (concatenation with NFA for '1')
```

**中文解释**：
**完整构造示例**：将 `(1|0)*1` 转换为 NFA

```
Step 1: 基本 NFA
  '1': → ○ --1-→ ◎
  '0': → ○ --0-→ ◎

Step 2: Union '1'|'0'
            ε → ○ --1-→ ○ → ε
  → (S)                        (F)
            ε → ○ --0-→ ○ → ε

Step 3: Kleene Star (1|0)*
  在上面基础上添加:
  - 新的起始和接受
  - ε: 新起始 → 旧起始
  - ε: 旧接受 → 旧起始 (循环)
  - ε: 新起始 → 新接受 (bypass)
  - ε: 旧接受 → 新接受

Step 4: Concatenation (1|0)* 后接 '1'
  将 Step 3 的接受 --ε-→ 新的 ○ --1-→ ◎
```

**关联知识点**：`[[子集构造]]` `[[NFA]]` `[[正则表达式]]`

---

### 9. DFA 的表驱动实现 / Table-Driven DFA Implementation

> 📑 **Slides 66-69**
> ![Slide 66](images/lec02-03/slide-66.png)
> ![Slide 67](images/lec02-03/slide-67.png)
> ![Slide 68](images/lec02-03/slide-68.png)
> ![Slide 69](images/lec02-03/slide-69.png)

**原文摘录 (Slide 66)**:
```
A DFA can be implemented by a 2D table T:
  T[state, input] = next_state

Very efficient implementation:
  - One table lookup per input character
```

**原文摘录 (Slide 67)**:
```
Table example:
  States: S, T, U
  Input:  0, 1

       | 0 | 1 |
    S  | T | U |
    T  | T | U |
    U  | T | U |
```

**原文摘录 (Slide 68)**:
```
NFA → DFA conversion is at the heart of tools like flex/jlex.
But DFA can be huge.
In practice, trade off speed vs. space.
```

**中文解释**：
DFA 有一种非常高效的实现方式——**二维转移表（Transition Table）**。

**表结构**：
```
T[state][input] = next_state
```

以状态为行、输入字符为列，每个表项存储下一个状态。

**例子 Example**：
```
DFA 转移表:
         │  0  │  1  │
    ─────┼─────┼─────┤
     S   │  T  │  U  │
    ─────┼─────┼─────┤
     T   │  T  │  U  │
    ─────┼─────┼─────┤
     U   │  T  │  U  │
    ─────┴─────┴─────┘
```

**DFA 执行伪代码**：
```python
def dfa_run(input_string, table, start_state, accept_states):
    state = start_state
    for char in input_string:
        state = table[state][char]    # 一次表查找
    return state in accept_states
```

**执行效率**：
- 每个输入字符只需要**一次表查找（table lookup）**
- 时间复杂度 O(n)，n 为输入长度
- 非常高效！

**实际工具中的权衡**：
- `flex`/`jlex` 等词法分析器生成工具的核心就是 NFA→DFA 转换
- DFA 可能**非常大**（指数级状态数）
- 实际中需要在**速度（DFA）和空间（NFA）之间权衡**
  - 可以使用 DFA 的紧凑表示（如稀疏表）
  - 也可以直接模拟 NFA（空间小但每步计算多）

**完整 Pipeline 总结**：

```
┌─────────────────────────────────────────────────────────┐
│  Regular Expression                                     │
│        ↓  Thompson's Construction                       │
│  NFA (compact, nondeterministic)                        │
│        ↓  Subset Construction                           │
│  DFA (potentially large, deterministic)                 │
│        ↓  Table Encoding                                │
│  2D Transition Table T[state][input]                    │
│        ↓  Simple loop                                   │
│  Efficient lexer: O(1) per character                    │
└─────────────────────────────────────────────────────────┘
```

**关联知识点**：`[[DFA]]` `[[子集构造]]` `[[flex/jlex]]` `[[词法分析器生成]]`

---

## 重点难点 Key Takeaways

- **词法分析的核心任务**：将字符流分割成 token 序列，每个 token 有类别和值
- **正则表达式**：用三种基本操作（连接、联合、迭代）描述 token 的模式
- **两条歧义解决规则**：最长匹配（Maximal Munch）+ 优先级（Priority）
- **NFA vs DFA**：识别相同语言，NFA 更紧凑，DFA 更易实现
- **子集构造法**：NFA→DFA 的标准算法，DFA 状态 = NFA 状态的子集
- **Thompson 构造法**：RE→NFA 的标准算法，对每种 RE 操作有固定模式
- **完整 Pipeline**：RE → NFA → DFA → Table → Lexer
- **难点**：`(letter* | digit*)` 与 `(letter | digit)*` 的区别；子集构造中 ε-closure 的计算；DFA 指数级膨胀

---

## 问题与疑惑 Questions

- [ ] 在实际编译器中，flex/jlex 如何处理 DFA 状态爆炸的问题？
- [ ] Thompson 构造法产生的 NFA 有多少个状态（与 RE 长度的关系）？
- [ ] 子集构造中，什么样的 NFA 会导致最坏情况（指数级 DFA 状态）？
- [ ] 最长匹配规则在实现中如何高效实现（需要回溯吗）？
- [ ] Lexer 中的 Error token 合并策略对错误恢复有什么影响？

---

## 下一步 Next Steps

- 学习 Lecture 4: Introduction to Parsing
- 完成 PA1：Lexical Analysis 编程作业
- 复习正则表达式 ↔ 有限自动机的转换练习

---

<details>
<summary>📑 完整 Slides 参考 / Full Slides Reference</summary>

| Slide | 主题 |
|-------|------|
| 1 | Title: Lexical Analysis |
| 2 | Compiler Structure Review |
| 3 | Lexical Analysis Goal: Partition & Classify |
| 4 | Token = Syntactic Category |
| 5 | Token Classes: Identifier, Integer, Keyword, etc. |
| 6 | Lexer: Recognize + Return |
| 7 | Token-Lexeme Pairs Example |
| 8 | Discarding Whitespace & Comments |
| 9 | Lookahead Problem |
| 10 | Need: Patterns + Disambiguation |
| 11 | Regular Languages Introduction |
| 12 | Alphabet & Language Definition |
| 13 | Language Examples |
| 14 | Regular Expressions as Notation |
| 15 | L(A) = Language of RE A |
| 16 | Atomic RE: epsilon, single char |
| 17 | Concatenation |
| 18 | Union |
| 19 | Iteration (Kleene Star) |
| 20 | Keyword RE |
| 21-22 | Integer RE, A+ abbreviation |
| 23-24 | Identifier RE, (letter\*\|digit\*) vs (letter\|digit)\* |
| 25 | Whitespace RE |
| 26-27 | Phone Number RE |
| 28-29 | Email Address RE |
| 30 | Summary: RE for Languages |
| 31-32 | Steps 1-3: Token Selection & Union |
| 33 | Steps 4-6: Left-to-Right Matching |
| 34 | Lexing Example: "f+3  +g" |
| 35 | Maximal Munch Rule |
| 36 | Priority Rule |
| 37 | Error Handling |
| 38 | Summary: RE + Disambiguation |
| 39-40 | Finite Automaton Definition |
| 41 | State Graph Notation |
| 42 | Simple DFA: accepts "1" |
| 43-44 | DFA: 1\*0 |
| 45 | DFA: even-length strings |
| 46 | NFA Example |
| 47 | Epsilon Moves |
| 48 | DFA vs NFA Definition |
| 49 | DFA vs NFA Execution |
| 50 | NFA Acceptance Rule |
| 51 | NFA = DFA (same languages) |
| 52 | NFA can be simpler than DFA |
| 53-55 | Subset Construction Algorithm |
| 56 | Worst Case: 2^N states |
| 57 | NFA ↔ DFA Equivalence |
| 58 | Pipeline: RE → NFA → DFA → Table |
| 59-60 | Thompson: Base Cases |
| 61-62 | Thompson: Concatenation & Union |
| 63-64 | Thompson: Kleene Star |
| 65 | Thompson: Full Example (1\|0)\*1 |
| 66 | Table-Driven DFA Implementation |
| 67 | Transition Table Example |
| 68 | flex/jlex, Speed vs Space |
| 69 | PA1 Tips |

</details>

---

*笔记生成日期: 2026-02-28*
