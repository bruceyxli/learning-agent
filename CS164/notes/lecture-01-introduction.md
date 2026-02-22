# Lecture 1: Introduction to Programming Languages and Compilers

> 日期: 2026-02-03 | 难度: ⭐⭐ | 状态: 已完成
>
> Slides: [lecture01.pdf](../materials/slides/lecture01.pdf)

## 概要 Summary

本节介绍编译器的基本概念、历史背景，以及编译器的完整架构（7个阶段）。

---

## 核心知识点 Key Concepts

### 1. 语言实现的三种策略 / Three Implementation Strategies

> **Slides**: p.7-8

**原文摘录 (Slide 8)**:
```
• Three major strategies:
  - Interpreters (older, less studied)
  - Compilers (newer, more extensively studied)
  - Just-in-time (JIT) compilers (modern)
• Interpreters run programs "as is"
  - Little or no preprocessing
• Compilers do extensive preprocessing
  - Most implementations use compilers
• JIT
  - Performs compilation during execution
```

**中文解释**：
程序语言可以通过三种方式运行：
- **解释器 (Interpreter)**：直接逐行执行源代码，几乎不做预处理
- **编译器 (Compiler)**：先将源代码完整翻译成机器码，再执行
- **JIT 编译器 (Just-in-Time)**：在运行时动态编译，结合两者优点

**对比 Comparison**：

| 特性 | 解释器 | 编译器 | JIT |
|-----|--------|--------|-----|
| 翻译时机 | 运行时逐行 | 运行前一次性 | 运行时按需 |
| 执行速度 | 慢 | 快 | 中等偏快 |
| 启动速度 | 快 | 慢（需编译） | 中等 |
| 典型语言 | Python, Ruby | C, C++, Rust | Java, JavaScript (V8) |

**关联知识点**：`[[词法分析]]` `[[语法分析]]`

---

### 2. 编译器的历史 / History of Compilers

> **Slides**: p.9-11

**原文摘录 (Slide 9-10)**:
```
(Short) History of High-Level Languages
• 1953 IBM develops the 701
• All programming done in assembly
• Problem: Software costs exceeded hardware costs!
• John Backus: "Speedcoding"
  - An interpreter
  - Ran 10-20 times slower than hand-written assembly

FORTRAN I
• 1954 IBM develops the 704: 12K FPS
• John Backus
  - Idea: translate high-level code to assembly
  - Many thought this impossible
• 1954-7 FORTRAN I project
• By 1958, >50% of all software is in FORTRAN
• Cut development time dramatically (2 wks → 2 hrs)
```

**原文摘录 (Slide 11)**:
```
FORTRAN I
• The first compiler
  - Produced code almost as good as hand-written
  - Huge impact on computer science
• Led to an enormous body of theoretical work
• Modern compilers preserve the outlines of FORTRAN I
```

**中文解释**：
- 1953年：IBM 701，所有程序用汇编语言编写
- 问题：**软件成本超过硬件成本！**
- John Backus 发明 "Speedcoding"（解释器），但比手写汇编慢 10-20 倍
- 1954-1957年：FORTRAN I 项目 —— **第一个编译器**
- 1958年：超过 50% 的软件用 FORTRAN 编写
- 开发时间从 **2 周缩短到 2 小时**

**关键人物**：John Backus（图灵奖得主）

---

### 3. 编译器的七个阶段 / Seven Phases of a Compiler

> **Slides**: p.12-13

**原文摘录 (Slide 13)**:
```
The Structure of a Compiler
1. Lexical Analysis
2. Parsing
3. Semantic Analysis
4. Intermediate Code Generation
5. Machine Independent Optimization
6. Code Generation
7. Machine-Dependent Optimization
```

**中文解释**：

```
源代码 Source Code
    ↓
┌─────────────────────────────────┐
│  1. 词法分析 Lexical Analysis    │  → 字符流 → Tokens
├─────────────────────────────────┤
│  2. 语法分析 Parsing             │  → Tokens → 语法树
├─────────────────────────────────┤
│  3. 语义分析 Semantic Analysis   │  → 类型检查、作用域
├─────────────────────────────────┤
│  4. 中间代码生成 IR Generation   │  → 三地址码
├─────────────────────────────────┤
│  5. 机器无关优化 Optimization    │  → 更快、更小
├─────────────────────────────────┤
│  6. 代码生成 Code Generation     │  → 汇编代码
├─────────────────────────────────┤
│  7. 机器相关优化                  │  → 寄存器分配
└─────────────────────────────────┘
    ↓
目标代码 Target Code (Machine Code)
```

**关联知识点**：`[[词法分析]]` `[[语法分析]]` `[[语义分析]]` `[[中间代码]]`

---

### 4. 词法分析 / Lexical Analysis

> **Slides**: p.14-16

**原文摘录 (Slide 14)**:
```
Lexical Analysis
• Reads a stream of characters
• Groups characters into sequences: lexemes
• For each lexeme, outputs a token
• Sequence of tokens is passed to syntax analyzer

  position = initial + rate * 60
```

**中文解释**：
词法分析器读取字符流，将其分割成有意义的词法单元（tokens）。

**例子 Example**：
```
源代码: position = initial + rate * 60

词法分析后:
<ID, "position"> <=> <ID, "initial"> <+> <ID, "rate"> <*> <NUM, 60>
```

**复杂例子 (Slide 16)**：
```
源代码: *p->f+=-.12345e-5

词法分析后:
<*> <ID, p> <->> <ID, f> <+=>> <NUM, -.12345e-5>
```

---

### 5. 语法分析 / Parsing

> **Slides**: p.17-18

**原文摘录 (Slide 17)**:
```
Parsing
• Parsing = create a tree-like intermediate representation
  from a sequence of tokens: syntax tree
• Interior node = operation
• Children of a node = operands
```

**原文摘录 (Slide 18)**:
```
Parsing
<ID,1> <=> <ID,2> <+> <ID,3> <*> <NUM,60>
```

**中文解释**：
语法分析器接收 tokens 序列，构建语法树（Syntax Tree）。
- 内部节点 = 操作符
- 子节点 = 操作数

**例子 Example**：
```
Tokens: <ID,1> <=> <ID,2> <+> <ID,3> <*> <NUM,60>

语法树:
           =
          / \
      <ID,1>  +
             / \
         <ID,2>  *
                / \
            <ID,3> 60
```

---

### 6. 语义分析 / Semantic Analysis

> **Slides**: p.19-20

**原文摘录 (Slide 19)**:
```
Semantic Analysis
• Uses syntax tree
• Checks for semantic consistency
  - Type checking: each operator has matching operands
  - Array index cannot be a floating point number
  - Cannot apply modulo (%) operator on a string
  - Permit some type conversions: coercion
    • Integer to float
```

**中文解释**：
语义分析检查程序的"意义"是否正确：
- **类型检查**：操作符与操作数类型是否匹配
- **类型转换（coercion）**：允许某些隐式转换（如 int → float）
- **其他检查**：
  - 数组下标不能是浮点数
  - 不能对字符串取模 (%)

---

### 7. 中间代码生成 / Intermediate Code Generation

> **Slides**: p.21-22

**原文摘录 (Slide 21)**:
```
Intermediate Code Generation
• Generate a low-level machine-like intermediate
  representation from syntax tree
  - Easy to produce
  - Easy to translate to the target machine language
• Three-address code
  - Three or fewer operands per instruction
  - Assignment instruction has at most one operator
```

**中文解释**：
生成低级的、类似机器码的中间表示：
- 易于生成
- 易于翻译到目标机器语言
- 常用形式：**三地址码**（每条指令最多三个操作数）

**例子 Example**：
```
源代码: position = initial + rate * 60

三地址码:
t1 = inttofloat(60)
t2 = rate * t1
t3 = initial + t2
position = t3
```

---

### 8. 代码优化与生成 / Optimization & Code Generation

> **Slides**: p.23-24

**原文摘录 (Slide 23)**:
```
Code Optimization
• Improve intermediate code
  - Faster code
  - Uses fewer resources
  - May use less power
```

**原文摘录 (Slide 24)**:
```
Code Generation
• Produces assembly code (usually)
  - which is then assembled into executables by an assembler
• Registers and memory locations are selected for each variables used
• Judicious assignment of registers to hold variables
```

**中文解释**：
- **优化目标**：更快、更小、更省电
- **代码生成**：产生汇编代码，分配寄存器

---

### 9. 现代编译器趋势 / Modern Compiler Trends

> **Slides**: p.25-26

**原文摘录 (Slide 25)**:
```
Compilers Today
• The overall structure of almost every compiler adheres to our outline
• The proportions have changed since FORTRAN
  - Early: lexing, parsing most complex, expensive
  - Today: optimization dominates all other phases,
    lexing and parsing are cheap
```

**原文摘录 (Slide 26)**:
```
Trends in Compilation
• Optimization for speed is less interesting. But:
  - scientific programs
  - advanced processors (DSP, advanced speculative architectures)
  - Small devices where speed = longer battery life
• Ideas from compilation used for improving code reliability:
  - memory safety
  - detecting concurrency errors (data races)
```

**中文解释**：
- **历史变化**：早期词法/语法分析最复杂，现在**优化占主导**
- **现代应用**：
  - 科学计算
  - 嵌入式设备（省电 = 长续航）
  - 代码可靠性（内存安全、并发错误检测）

---

## 重点难点 Key Takeaways

- **编译器 vs 解释器**：翻译时机不同（运行前 vs 运行时）
- **编译器七阶段**：词法 → 语法 → 语义 → 中间码 → 优化 → 代码生成 → 机器优化
- **词法分析**：字符 → Tokens（分词）
- **语法分析**：Tokens → 语法树（检查结构）
- **语义分析**：语法树 → 类型检查（检查意义）
- **现代趋势**：优化占主导，编译技术用于代码可靠性

---

## 问题与疑惑 Questions

- [ ] 三地址码具体是什么格式？
- [ ] JIT 编译器如何决定哪些代码需要编译？
- [ ] 类型转换（coercion）的规则是什么？

---

## 下一步 Next Steps

- 学习 Lecture 2-3：词法分析 & 有限自动机
- 完成 WA1：Lexical Analysis, Regex, Finite Automata

---

*笔记生成日期: 2026-02-03*
