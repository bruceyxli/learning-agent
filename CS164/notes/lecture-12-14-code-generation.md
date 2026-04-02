# Lecture 12-14: Code Generation

> 日期: 2026-03-28 | 难度: ⭐⭐⭐⭐ | 状态: 学习中

## 概要 Summary
This lecture covers code generation for a stack-machine-based compiler, including how to translate expressions, conditionals, function calls/definitions into RISC-V assembly, how to manage activation records and temporaries, and how to generate code for object-oriented languages with inheritance and dynamic dispatch.

## 核心知识点 Key Concepts

### 1. 栈机器 / Stack Machines

> 📑 **Slides 3-5**
> ![Slide 3](images/lec12/slide-03.png)
> ![Slide 4](images/lec12/slide-04.png)
> ![Slide 5](images/lec12/slide-05.png)

**中文解释**：
栈机器（Stack Machine）是一种简单的计算模型。它没有变量或寄存器，只用一个**栈**来存放中间结果。每条指令都从栈顶取操作数，执行运算后将结果压回栈顶。例如，计算 `7 + 5` 只需三条指令：`push 7`、`push 5`、`add`。`add` 会弹出栈顶两个值（7 和 5），相加后将 12 压回栈顶。

**English**：
A stack machine is a simple evaluation model with no variables or registers — just a stack of values for intermediate results. Each instruction finds its operands on top of the stack, removes them, computes the result, and pushes it back. This provides a uniform compilation scheme.

**例子 Example**：
To compute `7 + 5`:
```
push 7    → stack: [7]
push 5    → stack: [5, 7]
add       → stack: [12]
```

**关联知识点**：`[[RISC-V Assembly]]` `[[Java Bytecodes]]`

---

### 2. 累加器优化 / Stack Machine with Accumulator

> 📑 **Slides 8-10**
> ![Slide 8](images/lec12/slide-08.png)
> ![Slide 9](images/lec12/slide-09.png)
> ![Slide 10](images/lec12/slide-10.png)

**中文解释**：
纯栈机器中，每次 `add` 都要做 3 次内存操作（2 次读 + 1 次写）。优化方法是引入一个**累加器寄存器**（accumulator），始终保存栈顶的值。这样 `add` 变成 `acc ← acc + top_of_stack`，只需 1 次内存操作。核心不变量（invariant）：
- 表达式的计算结果始终在累加器中
- 对于 `op(e₁,...,eₙ)`，计算完 `e₁,...,eₙ₋₁` 后各自 push，`eₙ` 的结果留在累加器中
- 计算完毕后，栈恢复到计算之前的状态

**English**：
The accumulator optimization keeps the top of the stack in a dedicated register (`acc`). This reduces memory operations: `add` becomes `acc ← acc + top_of_stack` — only one memory operation instead of three. The key invariant is that expression results are always in the accumulator, and the stack is preserved across subexpression evaluation.

**例子 Example**：
Computing `3 + (7 + 5)` with accumulator:
```
acc ← 3           Acc=3    Stack=<init>
push acc           Acc=3    Stack=3, <init>
acc ← 7           Acc=7    Stack=3, <init>
push acc           Acc=7    Stack=7, 3, <init>
acc ← 5           Acc=5    Stack=7, 3, <init>
acc ← acc+top     Acc=12   Stack=7, 3, <init>
pop                Acc=12   Stack=3, <init>
acc ← acc+top     Acc=15   Stack=3, <init>
pop                Acc=15   Stack=<init>
```

**关联知识点**：`[[Register Allocation]]` `[[Memory Hierarchy]]`

---

### 3. RISC-V 汇编基础 / RISC-V Assembly Basics

> 📑 **Slides 14-18**
> ![Slide 15](images/lec12/slide-15.png)
> ![Slide 16](images/lec12/slide-16.png)
> ![Slide 17](images/lec12/slide-17.png)
> ![Slide 18](images/lec12/slide-18.png)

**中文解释**：
编译器生成栈机器代码后，需要将其映射到真实的处理器指令。课程使用 **RISC-V** 架构（精简指令集计算机）。关键寄存器约定：
- `a0`：累加器，存放表达式结果
- `sp`：栈指针，指向栈的下一个可用位置（栈向低地址增长）
- `t1`：临时寄存器
- `fp`：帧指针

常用指令：
- `lw reg₁, offset(reg₂)`：从内存加载字
- `sw reg₁, offset(reg₂)`：存储字到内存
- `add reg₁, reg₂, reg₃`：加法 `reg₁ ← reg₂ + reg₃`
- `addi reg₁, reg₂, imm`：加立即数
- `li reg, imm`：加载立即数

**English**：
The compiler simulates the stack machine on RISC-V. The accumulator maps to register `a0`, the stack lives in memory with `sp` pointing to the next free location (growing downward). Key macros: `push t` = `sw t, 0(sp); addi sp, sp, -4`, `pop` = `addi sp, sp, 4`, `t ← top` = `lw t, 4(sp)`.

**代码示例 Code**：
```asm
# Stack-machine code for 7 + 5 in RISC-V:
li a0, 7          # acc ← 7
sw a0, 0(sp)      # push acc (store to stack)
addi sp, sp, -4   # adjust sp
li a0, 5          # acc ← 5
lw t1, 4(sp)      # t1 ← top of stack (=7)
add a0, t1, a0    # acc ← t1 + acc = 12
addi sp, sp, 4    # pop
```

**关联知识点**：`[[Instruction Set Architecture]]` `[[MIPS Assembly]]`

---

### 4. 简单语言与代码生成函数 / A Simple Language & the cgen Function

> 📑 **Slides 19-23**
> ![Slide 19](images/lec12/slide-19.png)
> ![Slide 21](images/lec12/slide-21.png)
> ![Slide 22](images/lec12/slide-22.png)
> ![Slide 23](images/lec12/slide-23.png)

**中文解释**：
定义一个简单的整数运算语言，支持函数定义、整数常量、变量引用、加减法、条件表达式和函数调用。代码生成函数 `cgen(e)` 为每个表达式 `e` 生成 RISC-V 代码，保证：
1. 结果放在 `a0` 中
2. `sp` 和栈内容保持不变

代码生成是**递归**的：`cgen(e₁ + e₂)` 由 `cgen(e₁)` 和 `cgen(e₂)` 的代码拼接而成，是对 AST 的递归下降遍历。

核心规则：
- **常量**：`cgen(i) = li a0, i`
- **加法**：先 `cgen(e₁)`，将结果 push，再 `cgen(e₂)`，从栈取出 `e₁` 的值，相加
- **减法**：与加法类似，用 `sub` 替代 `add`

**English**：
The `cgen(e)` function recursively generates RISC-V code for expression `e`. For constants: `cgen(i) = li a0, i`. For addition: evaluate `e₁`, push result, evaluate `e₂`, load top into `t1`, add, pop. Code generation is a recursive descent of the AST — each node's code is a template with "holes" for subexpressions.

**代码示例 Code**：
```
cgen(e₁ + e₂) =
    cgen(e₁)
    push a0           # save e₁ result
    cgen(e₂)
    t1 ← top          # load e₁ result
    add a0, t1, a0    # a0 = e₁ + e₂
    pop
```

**关联知识点**：`[[Abstract Syntax Tree]]` `[[Recursive Descent]]`

---

### 5. 错误的优化：为什么不能省略栈 / Why the Naive Optimization Fails

> 📑 **Slides 24-25**
> ![Slide 24](images/lec12/slide-24.png)
> ![Slide 25](images/lec12/slide-25.png)

**中文解释**：
一个看似合理的优化：把 `e₁` 的结果直接存到 `t1` 而不是 push 到栈上。但这**行不通**！因为当 `e₂` 本身是复杂表达式（如也包含加法）时，`e₂` 的 cgen 也会使用 `t1`，覆盖掉 `e₁` 的值。例如 `3 + (7 + 5)`：计算 `7 + 5` 时会修改 `t1`，丢失之前存的 `3`。

这说明栈机器方案之所以正确，正是因为它利用栈来保存任意多的中间结果，而寄存器数量有限。

**English**：
A tempting optimization — store `e₁`'s result in `t1` instead of pushing — **fails** because `cgen(e₂)` may also use `t1` (e.g., if `e₂` is itself an addition). The stack is essential for arbitrarily nested expressions. This is why code generation uses the stack: it handles unbounded nesting safely.

**关联知识点**：`[[Register Spilling]]` `[[Compiler Correctness]]`

---

### 6. 条件表达式的代码生成 / Code Generation for Conditionals

> 📑 **Slides 27-28**
> ![Slide 27](images/lec12/slide-27.png)
> ![Slide 28](images/lec12/slide-28.png)

**中文解释**：
条件表达式 `if e₁ = e₂ then e₃ else e₄` 需要**控制流指令**：
- `beq reg₁, reg₂, label`：如果 `reg₁ = reg₂`，跳转到 label
- `j label`：无条件跳转

生成逻辑：先计算 `e₁`（push 结果），再计算 `e₂`，比较二者，若相等跳到 `true_branch` 执行 `e₃`，否则执行 `e₄`（false_branch），最后跳到 `end_if`。注意需要为每个 if 生成**唯一的标签**，避免多个条件表达式的标签冲突。

**English**：
Conditionals require branch instructions. `cgen(if e₁ = e₂ then e₃ else e₄)`: evaluate `e₁` (push), evaluate `e₂`, compare with `beq` to jump to `true_branch` for `e₃`, otherwise fall through to `false_branch` for `e₄`, then jump to `end_if`. Each conditional needs unique labels.

**代码示例 Code**：
```
cgen(if e₁ = e₂ then e₃ else e₄) =
    cgen(e₁)
    push a0
    cgen(e₂)
    t1 ← top
    pop
    beq a0, t1, true_branch
  false_branch:          # e₁ ≠ e₂
    cgen(e₄)
    j end_if
  true_branch:           # e₁ = e₂
    cgen(e₃)
  end_if:
```

**关联知识点**：`[[Control Flow Graph]]` `[[Branch Prediction]]`

---

### 7. 活动记录 / The Activation Record

> 📑 **Slides 29-31**
> ![Slide 29](images/lec12/slide-29.png)
> ![Slide 30](images/lec12/slide-30.png)
> ![Slide 31](images/lec12/slide-31.png)

**中文解释**：
函数调用和定义的代码生成取决于**活动记录**（Activation Record, AR）的布局。在这个简单语言中，AR 需要包含：
- **调用者的帧指针**（old FP）：用于函数返回后恢复
- **实际参数**（actual parameters）：由调用者压入栈
- **返回地址**（return address）：由 `jal` 指令自动保存到 `ra` 寄存器

帧指针 `fp` 指向当前活动记录的顶部（返回地址位置）。由于中间结果也在栈上，`sp` 会变化，但 `fp` 在函数执行期间不变，因此可以用 `fp` 加固定偏移来访问参数。

对于 `f(x, y)`，AR 布局（从高地址到低地址）：old FP, y, x, [SP/FP 指向这里]。

**English**：
The activation record (AR) holds the caller's frame pointer, actual parameters, and the return address. `fp` points to the top of the AR (at the return address). Since `sp` moves as temporaries are pushed/popped, `fp` provides a stable base for accessing parameters at fixed offsets. For `f(x,y)`: the AR is `old FP | y | x | ← SP,FP`.
  
**关联知识点**：`[[Call Stack]]` `[[Stack Frame]]` `[[Calling Convention]]`

---

### 8. 函数调用与定义的代码生成 / Code Generation for Function Call & Definition

> 📑 **Slides 32-35**
> ![Slide 33](images/lec12/slide-33.png)
> ![Slide 34](images/lec12/slide-34.png)
> ![Slide 35](images/lec12/slide-35.png)

**中文解释**：
**函数调用** `f(e₁,...,eₙ)` 的调用序列（calling sequence）：
1. 调用者 push 自己的帧指针（old FP）
2. 逆序计算并 push 参数 `eₙ, ..., e₁`（注意反序压栈）
3. 用 `jal f_entry` 跳转（自动把返回地址存入 `ra`）

**函数定义** `def f(x₁,...,xₙ) = e`：
1. `f_entry:` 标签
2. `mv fp, sp`：设置帧指针
3. `push ra`：保存返回地址
4. `cgen(e)`：生成函数体代码
5. 恢复：`ra ← top`, `addi sp, sp, z`（z = 4*n + 8，清理 AR），`lw fp, 0(sp)`（恢复旧 FP），`jr ra`（返回）

AR 大小 = 4*(n+2) 字节：n 个参数 + 返回地址 + old FP。

**English**：
**Call**: push fp, evaluate & push args in reverse, `jal f_entry`. **Definition**: set `fp = sp`, push `ra`, generate body code, restore `ra` from stack, deallocate AR (`addi sp, sp, 4*n+8`), restore `fp`, `jr ra`. The AR size is `4*(n+2)` bytes.

**代码示例 Code**：
```
# Function call cgen(f(e₁,...,eₙ)):
push fp              # save caller's frame pointer
cgen(eₙ)            # evaluate last arg
push a0
...
cgen(e₁)            # evaluate first arg
push a0
jal f_entry          # jump, save return addr in ra

# Function definition cgen(def f(x₁,...,xₙ) = e):
f_entry:
  mv fp, sp          # set frame pointer
  push ra            # save return address
  cgen(e)            # generate body
  ra ← top           # restore return address
  addi sp, sp, z     # pop AR (z = 4*n + 8)
  lw fp, 0(sp)       # restore old frame pointer
  jr ra              # return
```

**关联知识点**：`[[Calling Convention]]` `[[Recursion]]` `[[Fibonacci]]`

---

### 9. 变量访问的代码生成 / Code Generation for Variables

> 📑 **Slides 36-38**
> ![Slide 36](images/lec12/slide-36.png)
> ![Slide 37](images/lec12/slide-37.png)
> ![Slide 38](images/lec12/slide-38.png)

**中文解释**：
函数的"变量"就是它的形式参数，都存在活动记录中。问题是：当中间结果被 push 到栈上时，`sp` 会变化，所以不能用 `sp` 的固定偏移来找变量。

解决方案：使用**帧指针 `fp`**。`fp` 在函数执行期间不变，始终指向返回地址的位置。对于 `def f(x₁, x₂) = e`：
- `x₁` 在 `fp + 4` 处
- `x₂` 在 `fp + 8` 处
- 一般地，第 i 个参数 `xᵢ` 在 `fp + 4*i` 处

因此：`cgen(xᵢ) = lw a0, z(fp)`，其中 `z = 4*i`。

**English**：
Variables (function parameters) are in the AR. Since `sp` moves as temporaries are pushed, we use `fp` (which is stable) to access them. For parameter `xᵢ`: `cgen(xᵢ) = lw a0, (4*i)(fp)`. The frame pointer always points to the return address slot, so parameters are at positive offsets from `fp`.

**关联知识点**：`[[Frame Pointer]]` `[[Stack Pointer]]` `[[Variable Scoping]]`

---

### 10. 临时变量分配到活动记录 / Allocating Temporaries in the AR

> 📑 **Slides 42-49**
> ![Slide 42](images/lec12/slide-42.png)
> ![Slide 46](images/lec12/slide-46.png)
> ![Slide 48](images/lec12/slide-48.png)
> ![Slide 49](images/lec12/slide-49.png)

**中文解释**：
原始栈机器方案的问题：AR 和中间结果在栈上交替存放，每次存取临时值都要操作 `sp` 并访问内存，效率低。

改进方案：在编译时计算函数体需要的**最大临时变量数** `NT(e)`，然后直接在 AR 中预留空间。这样临时变量存在 `fp` 的固定负偏移处，不再需要动态调整 `sp`。

NT 方程（递归计算）：
- `NT(int) = 0`，`NT(id) = 0`
- `NT(e₁ + e₂) = max(NT(e₁), 1 + NT(e₂))`
- `NT(e₁ - e₂) = max(NT(e₁), 1 + NT(e₂))`
- `NT(if e₁=e₂ then e₃ else e₄) = max(NT(e₁), 1+NT(e₂), NT(e₃), NT(e₄))`
- `NT(f(e₁,...,eₙ)) = max(NT(e₁)+n-1, ..., NT(eₙ))`

修改后的 AR 布局：Old FP | xₙ | ... | x₁ | RA | Temp 1 | ... | Temp NT(e)，大小为 `2 + n + NT(e)` 个字。

**English**：
Instead of interleaving ARs and temporaries on the stack, pre-allocate `NT(e)` temporary slots in the AR. The revised `cgen(e, nt)` takes the next available temporary position. This eliminates dynamic `sp` adjustments for temporaries. The revised AR has `2 + n + NT(e)` elements: return address, frame pointer, n arguments, and NT(e) temporary slots.

**代码示例 Code**：
```
# Revised cgen for addition:
cgen(e₁ + e₂, nt) =
    cgen(e₁, nt)
    sw a0, -nt(fp)         # store e₁ result in temp slot
    cgen(e₂, nt + 4)       # e₂ uses next temp slot
    lw t1, -nt(fp)         # reload e₁ result
    add a0, t1, a0         # a0 = e₁ + e₂
```

**关联知识点**：`[[Compiler Optimization]]` `[[Static Analysis]]`

---

### 11. 面向对象语言的对象布局 / Object Layout for OO Languages

> 📑 **Slides 55-63**
> ![Slide 57](images/lec12/slide-57.png)
> ![Slide 58](images/lec12/slide-58.png)
> ![Slide 59](images/lec12/slide-59.png)
> ![Slide 63](images/lec12/slide-63.png)

**中文解释**：
面向对象语言中，对象在内存中类似 C 语言的 `struct`，连续布局。在 ChocoPy 中，每个对象的前 3 个字（12 字节）是**头部信息**：
- **Class Tag**（偏移 0）：标识对象所属的类
- **Object Size**（偏移 4）：对象大小（以字为单位）
- **Dispatch Pointer**（偏移 8）：指向方法调度表的指针

后续是属性（attributes），每个属性在固定偏移处。

子类布局规则：子类 B 继承父类 A 的布局，并在末尾追加自己的新属性。这样父类的属性在子类对象中**偏移不变**，保证父类方法可以正确操作子类对象（Liskov 替换原则）。

**English**：
Objects are laid out contiguously in memory. ChocoPy objects start with a 3-word header: class tag (offset 0), object size (offset 4), dispatch pointer (offset 8), followed by attributes. Subclass B extends A's layout by appending new attributes — this keeps inherited attributes at the same offsets, ensuring parent class methods work on subclass objects unchanged.

**例子 Example**：
```
class A:  a, d          →  [Atag | 5 | *disp | a | d]
class B(A): a, d, b     →  [Btag | 6 | *disp | a | d | b]
class C(A): a, d, c     →  [Ctag | 6 | *disp | a | d | c]
```
Attribute `a` is always at offset 12, `d` at offset 16 — same across A, B, and C.

**关联知识点**：`[[Inheritance]]` `[[Memory Layout]]` `[[Liskov Substitution Principle]]`

---

### 12. 动态分派与调度表 / Dynamic Dispatch & Dispatch Tables

> 📑 **Slides 66-70**
> ![Slide 67](images/lec12/slide-67.png)
> ![Slide 68](images/lec12/slide-68.png)
> ![Slide 69](images/lec12/slide-69.png)
> ![Slide 70](images/lec12/slide-70.png)

**中文解释**：
**动态分派**（Dynamic Dispatch）是 OO 语言的核心机制：调用 `e.f()` 时，实际执行的方法取决于 `e` 的**运行时类型**，而非编译时类型。

实现方式：**调度表**（Dispatch Table）
- 每个类有一个调度表，是一个方法入口点的数组
- 方法 `f` 在父类和所有子类的调度表中，偏移相同（即使被覆盖）
- 对象通过头部的 dispatch pointer 指向其类的调度表

调用 `e.f()` 的步骤：
1. 计算 `e`，得到对象 `x`
2. 读取 `x` 的 dispatch pointer，得到调度表 `D`
3. 在 `D` 中用编译时确定的偏移 `Offset_f` 找到方法地址
4. 调用 `D[Offset_f](x)`，其中 `x` 作为 `self` 参数传入

子类的调度表扩展父类的：被覆盖的方法在同一偏移放新地址，新增方法追加到末尾。

**English**：
Dynamic dispatch uses **dispatch tables** (vtables). Each class has a table of method entry points. A method `f` lives at a fixed offset in the dispatch table for a class **and all its subclasses**. To call `e.f()`: evaluate `e` to get object `x`, read `x`'s dispatch pointer to find table `D`, call `D[Offset_f](x)` where `self` is bound to `x`. Overridden methods replace entries at the same offset; new methods are appended.

**例子 Example**：
```
         A       B       C
Offset
  0      fA      fB      fA    ← f: B overrides, C inherits from A
  4              g       h     ← g is B-only, h is C-only
```
Calling `e.f()` always uses offset 0 in the dispatch table, but the actual function depends on the runtime class of `e`.

**关联知识点**：`[[Virtual Method Table]]` `[[Polymorphism]]` `[[Method Overriding]]`

---

## 重点难点 Key Takeaways
- Stack machines provide a **uniform, simple** compilation scheme — operands and results always in the same place
- The **accumulator optimization** reduces memory operations by keeping the top of stack in a register
- Code generation is a **recursive descent** of the AST — each node's code is a template with holes for subexpressions
- The naive optimization of storing `e₁` result in a register instead of the stack **fails** for nested expressions
- The **activation record** must be co-designed with the code generator; `fp` provides stable access to parameters
- Pre-allocating temporaries in the AR (using `NT(e)`) avoids dynamic stack manipulation for intermediate values
- Object layout uses the **prefix rule**: subclass extends parent layout, keeping inherited attribute offsets unchanged
- 难点：Dynamic dispatch via dispatch tables — understanding why method offsets must be consistent across the inheritance hierarchy

## 问题与疑惑 Questions
- [ ] How does the revised AR approach handle deeply recursive calls (e.g., `fib(n)`) — does it waste space pre-allocating temps for every frame?
- [ ] How are dispatch tables constructed for languages with multiple inheritance (e.g., C++)?
- [ ] What happens when a method is called on a `None` reference in ChocoPy — where is the null check inserted?

---

<details>
<summary>📎 完整 Slides 参考 / Full Slides Reference</summary>

![Slide 1](images/lec12/slide-01.png)
![Slide 2](images/lec12/slide-02.png)
![Slide 3](images/lec12/slide-03.png)
![Slide 4](images/lec12/slide-04.png)
![Slide 5](images/lec12/slide-05.png)
![Slide 6](images/lec12/slide-06.png)
![Slide 7](images/lec12/slide-07.png)
![Slide 8](images/lec12/slide-08.png)
![Slide 9](images/lec12/slide-09.png)
![Slide 10](images/lec12/slide-10.png)
![Slide 11](images/lec12/slide-11.png)
![Slide 12](images/lec12/slide-12.png)
![Slide 13](images/lec12/slide-13.png)
![Slide 14](images/lec12/slide-14.png)
![Slide 15](images/lec12/slide-15.png)
![Slide 16](images/lec12/slide-16.png)
![Slide 17](images/lec12/slide-17.png)
![Slide 18](images/lec12/slide-18.png)
![Slide 19](images/lec12/slide-19.png)
![Slide 20](images/lec12/slide-20.png)
![Slide 21](images/lec12/slide-21.png)
![Slide 22](images/lec12/slide-22.png)
![Slide 23](images/lec12/slide-23.png)
![Slide 24](images/lec12/slide-24.png)
![Slide 25](images/lec12/slide-25.png)
![Slide 26](images/lec12/slide-26.png)
![Slide 27](images/lec12/slide-27.png)
![Slide 28](images/lec12/slide-28.png)
![Slide 29](images/lec12/slide-29.png)
![Slide 30](images/lec12/slide-30.png)
![Slide 31](images/lec12/slide-31.png)
![Slide 32](images/lec12/slide-32.png)
![Slide 33](images/lec12/slide-33.png)
![Slide 34](images/lec12/slide-34.png)
![Slide 35](images/lec12/slide-35.png)
![Slide 36](images/lec12/slide-36.png)
![Slide 37](images/lec12/slide-37.png)
![Slide 38](images/lec12/slide-38.png)
![Slide 39](images/lec12/slide-39.png)
![Slide 40](images/lec12/slide-40.png)
![Slide 41](images/lec12/slide-41.png)
![Slide 42](images/lec12/slide-42.png)
![Slide 43](images/lec12/slide-43.png)
![Slide 44](images/lec12/slide-44.png)
![Slide 45](images/lec12/slide-45.png)
![Slide 46](images/lec12/slide-46.png)
![Slide 47](images/lec12/slide-47.png)
![Slide 48](images/lec12/slide-48.png)
![Slide 49](images/lec12/slide-49.png)
![Slide 50](images/lec12/slide-50.png)
![Slide 51](images/lec12/slide-51.png)
![Slide 52](images/lec12/slide-52.png)
![Slide 53](images/lec12/slide-53.png)
![Slide 54](images/lec12/slide-54.png)
![Slide 55](images/lec12/slide-55.png)
![Slide 56](images/lec12/slide-56.png)
![Slide 57](images/lec12/slide-57.png)
![Slide 58](images/lec12/slide-58.png)
![Slide 59](images/lec12/slide-59.png)
![Slide 60](images/lec12/slide-60.png)
![Slide 61](images/lec12/slide-61.png)
![Slide 62](images/lec12/slide-62.png)
![Slide 63](images/lec12/slide-63.png)
![Slide 64](images/lec12/slide-64.png)
![Slide 65](images/lec12/slide-65.png)
![Slide 66](images/lec12/slide-66.png)
![Slide 67](images/lec12/slide-67.png)
![Slide 68](images/lec12/slide-68.png)
![Slide 69](images/lec12/slide-69.png)
![Slide 70](images/lec12/slide-70.png)

</details>
