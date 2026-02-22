# Lecture 4: Introduction to Parsing

> 日期: 2026-02-11 | 难度: ⭐⭐⭐ | 状态: 已完成
>
> Slides: [lecture04introparse.pdf](../materials/slides/lecture04introparse.pdf)

## 概要 Summary

本节介绍语法分析的基础：正则语言的局限性、上下文无关文法（CFG）的定义与用法、推导与解析树、以及文法歧义性问题。

---

## 核心知识点 Key Concepts

### 1. 正则语言的局限性 / Limitations of Regular Languages

> **Slides**: p.3-5

DFA/NFA 只有有限状态，无法处理需要无限记忆的语言：
- **匹配括号** `{ (ⁱ )ⁱ | i ≥ 0 }`：需要计数括号深度
- **回文** `{ w | w = wᴿ }`：需要记住前半段

**关键直觉**：DFA 不能计数（除了有限范围内），不能记住任意长的历史。

---

### 2. 语法分析器概览 / Parser Overview

> **Slides**: p.6-10

| | Lexer | Parser |
|---|---|---|
| **输入** | 字符流 | Token 流 |
| **输出** | Token 流 | Parse Tree |

Parser 的任务：区分合法和不合法的 token 序列，并构建 parse tree。

---

### 3. 编程语言的递归结构 / Recursive Structure

> **Slides**: p.11-16

算术表达式有递归性——表达式的定义里包含表达式：

```
E → int
E → E + E
E → E * E
E → ( E )
```

这些规则叫 **rewrite rules（改写规则）**，可以反复替换直到只剩终结符。

---

### 4. 上下文无关文法 / Context-Free Grammar (CFG)

> **Slides**: p.17-20

**G = (N, T, R, S)**

| 符号 | 含义 | 约定 |
|------|------|------|
| N | 非终结符 Non-terminals | 大写字母 E, S, T |
| T | 终结符 Terminals | 小写/符号 int, +, * |
| R | 产生式 Productions | X → Y₁ Y₂ ... Yₙ |
| S | 起始符号 Start symbol | S ∈ N |

**"上下文无关"**：规则左边只有**一个**非终结符，不看上下文。

---

### 5. CFG 的语言 & 推导 / Language of a CFG

> **Slides**: p.21-26

- **单步推导 `→`**：替换一个非终结符
- **多步推导 `→*`**：零步或多步推导
- **L(G) = { w | S →* w，且 w 全是终结符 }**

**例子**：`S → ε | ( S )` 生成匹配括号语言 { ε, (), (()), ... }

---

### 6. 推导与解析树 / Derivations and Parse Trees

> **Slides**: p.32-50

推导过程画成树：根 = 起始符号，内部节点 = 非终结符，叶子 = 终结符。

**关键**：Parse tree 体现运算结构（优先级/结合性），字符串本身不体现。

**两种推导顺序**：
- **Left-most derivation**：每步替换最左边的非终结符
- **Right-most derivation**：每步替换最右边的非终结符
- 同一棵 parse tree 对应唯一的 left-most 和 right-most derivation

---

### 7. 歧义性 / Ambiguity

> **Slides**: p.51-54

**定义**：如果某个字符串有**多棵不同的 parse tree**，文法就是歧义的。

**例子**：`E → E+E | E*E | int`

`int + int * int` 有两棵树：
- `(int + int) * int`（先加后乘）
- `int + (int * int)`（先乘后加）

**歧义是坏事**：程序的含义变得不确定。

---

### 8. 消除歧义——重写文法 / Rewriting Grammar

> **Slides**: p.55-56

引入新非终结符来编码优先级和结合性：

```
E → E + T | T          ← E 层处理 +（低优先级）
T → T * int | int | (E) ← T 层处理 *（高优先级）
```

- 递归在左边 → 左结合
- * 在更深层 → * 优先级高于 +

---

### 9. 悬空 else 问题 / The Dangling Else

> **Slides**: p.57-60

`if E1 then if E2 then E3 else E4` — else 属于哪个 if？

**修复**：引入 MIF（Matched If）和 UIF（Unmatched If）：
```
E   → MIF | UIF
MIF → if E then MIF else MIF | OTHER
UIF → if E then E | if E then MIF else UIF
```

then 和 else 之间只允许 MIF，强制 else 匹配最近的 if。

---

### 10. 优先级与结合性声明 / Precedence & Associativity Declarations

> **Slides**: p.62-65

实用方案：保留歧义文法 + 声明消歧：

```
%left +       ← 低优先级，左结合
%left *       ← 高优先级，左结合
```

后声明的优先级更高。Parser 工具（bison/yacc）据此自动选择正确的 parse tree。

---

## 重点难点 Key Takeaways

- **正则语言 ⊂ 上下文无关语言**：CFG 能描述嵌套/递归结构
- **CFG = (N, T, R, S)**：四元组定义
- **Parse Tree**：体现运算结构，一棵树对应唯一的 left/right-most derivation
- **歧义**：同一字符串有多棵 parse tree → 需要消歧
- **消歧方法**：重写文法（理论）或 %left/%right 声明（实用工具）
- **Dangling Else**：经典歧义问题，用 MIF/UIF 解决

---

## 问题与疑惑 Questions

- [ ] Parsing 算法（LL, LR）具体如何实现？（下节课内容）
- [ ] %right 声明什么时候用？（赋值运算符 = 是右结合的）
- [ ] 如何判断一个文法是否有歧义？（一般不可判定）

---

## 下一步 Next Steps

- 学习 Lecture 5：Parsing 算法（Top-down / Bottom-up）
- 复习 HW1 中的 CFG 相关题目（Q5, Q6, Q7）

---

*笔记生成日期: 2026-02-11*
