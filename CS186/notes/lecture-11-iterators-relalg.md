# Lecture 11: Iterators & Relational Algebra

> 日期: 2026-03-03 | 难度: ⭐⭐⭐ | 状态: 学习中

## 概要 Summary
This lecture covers two major topics: (1) the **Iterator Interface（迭代器接口）** -- a software design pattern used to package relational operator implementations so they can be composed into query plans, and (2) **Relational Algebra（关系代数）** -- the formal language of operators (select, project, join, etc.) that the DBMS uses internally to represent and optimize queries. Together, these form the bridge between SQL (what the user writes) and the physical execution engine (how the DBMS computes the answer).

## 核心知识点 Key Concepts

### 1. Recap: Join Algorithm Summary / 连接算法回顾

> 📑 **Slides 1-2**
> ![Slide 1](images/lec11/slide-01.png)
> ![Slide 2](images/lec11/slide-02.png)

**中文解释**：
本节回顾了之前学习的所有连接算法。核心要点是：没有一种连接算法在所有场景下都是最优的，因此数据库需要实现多种算法，并根据查询优化器的分析选择最佳策略。

**English**：
The lecture begins with a recap of all join algorithms covered so far:

| Join Algorithm | Condition | Notes |
|---|---|---|
| **Nested Loops Join** | Works for arbitrary theta (any predicate) | Use memory in blocks for efficiency |
| **Index Nested Loops** | For equi-joins | Requires an existing index on one side |
| **Sort-Merge Join** | For equi-joins | No index required |
| **Grace Hash Join** | For equi-joins | No index required; hash better when one relation is much smaller |

Key takeaway: **No clear winner** -- you may want to implement all of them. Knowing the cost model for each is essential for query optimization.

**关联知识点**：`[[Nested Loop Join]]` `[[Sort-Merge Join]]` `[[Hash Join]]` `[[Query Optimization]]`

---

### 2. Grace Hash Join Animation / Grace Hash Join 动画演示

> 📑 **Slides 3-17**
> ![Slide 5](images/lec11/slide-05.png)
> ![Slide 6](images/lec11/slide-06.png)
> ![Slide 13](images/lec11/slide-13.png)
> ![Slide 17](images/lec11/slide-17.png)

**中文解释**：
Grace Hash Join 分为两个阶段：

**阶段一：分区（Partition）**
- 使用 1 个输入缓冲区和 B-1 个输出缓冲区
- 对 R 和 S 的每个元组，用分区哈希函数 hash_p(tup.joinkey) 将其分配到 B-1 个分区中
- 输出缓冲区满时刷写到磁盘
- 关键性质：相同 key 的元组一定在同一分区内（例如绿色星号 key 只出现在 Partition 1）
- 缺点：对数据倾斜（key skew）敏感（例如某个 key 出现频率极高导致分区不均）

**阶段二：构建与探测（Build & Probe）**
- 对每个分区 i，将 R_i 的所有元组用新的哈希函数 hash_r 建立内存中的哈希表（使用 B-2 个缓冲区）
- 然后逐页读入 S_i 的元组，在哈希表中探测匹配项
- 匹配的元组对输出到结果缓冲区

**English**：
Grace Hash Join proceeds in two phases:

**Phase 1: Partition (divide)**
- Use 1 input buffer + (B-1) output buffers
- For each tuple in R and S, hash on joinkey using hash_p to assign to one of B-1 partitions
- Flush output buffers to disk when full
- Key property: each key is assigned to exactly one partition (e.g., green star keys only in Partition 1)
- Sensitive to **key skew（数据倾斜）** -- if one key value is very frequent, its partition becomes disproportionately large

**Phase 2: Build & Probe (conquer)**
- For each partition i:
  - **Build**: load R_i into an in-memory hash table using a *new* hash function hash_r (B-2 buffers for the hash table)
  - **Probe**: stream S_i through, probing the hash table for matches
  - Output all matching tuple pairs

**关联知识点**：`[[Hash Join]]` `[[Partitioning]]` `[[Data Skew]]`

---

### 3. Grace Hash Join Cost Analysis / Grace Hash Join 成本分析

> 📑 **Slides 30-32**
> ![Slide 30](images/lec11/slide-30.png)
> ![Slide 31](images/lec11/slide-31.png)
> ![Slide 32](images/lec11/slide-32.png)

**中文解释**：
Grace Hash Join 的 I/O 成本：
- **分区阶段**：读写两个关系 = 2([R] + [S]) 次 I/O
- **匹配阶段**：读两个关系 = [R] + [S] 次 I/O
- **总成本** = 3([R] + [S])

例如：[R]=1000, [S]=500 时，总成本 = 3 * (1000 + 500) = **4500 I/Os**

内存要求：每个 R 的分区大小不能超过 B-2 页（才能放入哈希表）。

**Hash Join vs Sort-Merge Join 对比**：

| 特性 | Sort-Merge | Hash |
|---|---|---|
| 输入已排序 | 有优势 | -- |
| 需要输出排序 | 有优势 | -- |
| 数据倾斜/坏哈希函数 | 不敏感 | 敏感 |
| 输入已哈希/需要输出哈希 | -- | 有优势 |
| 通过次数依赖 | 两个关系大小 | 较小关系大小 |

**English**：
**Cost of 2-pass Grace Hash Join**:
- Partitioning phase: read + write both relations = 2([R] + [S]) I/Os
- Build & Probe phase: read both relations = [R] + [S] I/Os
- **Total = 3([R] + [S])**

Example: [R]=1000, [S]=500 --> 3 * 1500 = **4500 I/Os**

Memory requirement: each partition of R must fit in B-2 pages (for the in-memory hash table).

**Hash Join vs Sort-Merge Join**:
- **Sorting pros**: good if input already sorted or output needs to be sorted; not sensitive to data skew or bad hash functions
- **Hashing pros**: number of passes depends on size of the *smaller* relation (if smaller relation < B, naive/hybrid hashing is great); good if input already hashed or output needs to be hashed

**关联知识点**：`[[Sort-Merge Join]]` `[[I/O Cost Model]]` `[[Buffer Pages]]`

---

### 4. The Iterator Interface / 迭代器接口

> 📑 **Slides 33-34**
> ![Slide 33](images/lec11/slide-33.png)
> ![Slide 34](images/lec11/slide-34.png)

**中文解释**：
迭代器接口是数据库系统中将算法（排序、哈希、连接等）封装为可复用模块的核心设计模式。

**设计挑战**：
1. 不同的关系操作想使用相同的算法（例如 GROUP BY 和 DISTINCT 都需要排序）
2. 元组不是一次性全部读入的 -- `sort(data)` 这种函数签名行不通

**接口定义**：
```java
abstract class iterator {
    void setup(List<Iterator> inputs); // 配置输入（子节点）
    void init(args);                   // 调用 next 之前初始化状态
    tuple next();                      // 反复调用：返回下一个元组
    void close();                      // 完成时调用
}
```

**关键特性**：
- **Pull-based 拉取模型（拉模型）**：调用者对根节点调用 init()，然后反复调用 next()。如果元组还没准备好，next() 请求会沿查询计划树递归向下传播。
- **可组合性（composability）**：任何迭代器都可以作为任何其他迭代器的输入，因为它们实现了相同的接口。
- **有状态**：迭代器可以维护大量私有内部状态（例如哈希表、排序文件、运行计数等）。

**English**：
The Iterator interface is the core design pattern for packaging algorithms (sorting, hashing, joining, etc.) into reusable components.

**Two challenges addressed**:
1. Different relational operations want to use the same algorithm (e.g., GROUP BY and DISTINCT both need sorting)
2. Tuples are not all available at once -- `sort(data)` won't work!

**Interface definition**:
```java
abstract class iterator {
    void setup(List<Iterator> inputs); // Configure children inputs
    void init(args);                   // Set up state before calling next
    tuple next();                      // Return next tuple (called repeatedly)
    void close();                      // Clean up when finished
}
```

**Key properties**:
- **Pull-based computation model（拉取计算模型）**: the consumer calls init() on the root operator, then calls next() repeatedly. If a tuple is not ready, the next() request propagates recursively down the query plan tree.
- **Composability（可组合性）**: any iterator can be input to any other, since they all implement the same interface.
- **Stateful**: iterators may maintain substantial private internal state (hash tables, running counts, large sorted files, etc.).

**关联知识点**：`[[Query Plan]]` `[[Design Patterns]]` `[[Pull vs Push Model]]`

---

### 5. Streaming vs Blocking Operators / 流式与阻塞操作符

> 📑 **Slides 34-36**
> ![Slide 35](images/lec11/slide-35.png)
> ![Slide 36](images/lec11/slide-36.png)

**中文解释**：
迭代器的 init/next 实现可以是两种模式之一：

**流式（Streaming / On-the-fly）**：每次 next() 调用只做少量常量工作即可产出一个元组。
- 例子：**Select（选择）** 操作 -- 从子节点获取元组，检查谓词，满足条件就返回
- 例子：**Heap Scan（堆扫描）** -- 查询计划的叶子节点，逐个返回记录

**阻塞（Blocking / Batch）**：在消费完所有输入之前不能产出任何输出。
- 例子：**Sort（排序）** -- 必须读入所有数据才能开始输出排好序的元组

**Select 迭代器伪代码**：
```
init(predicate):
    child.init()
    pred = predicate
    current = NULL

next():
    while (current != EOF && !pred(current))
        current = child.next()
    return current

close():
    child.close()
```

**Heap Scan 迭代器伪代码**：
```
init(relation):
    heap = open heap file
    cur_page = heap.first_page()
    cur_slot = cur_page.first_slot()

next():
    if (cur_page == NULL) return EOF
    current = [cur_page, cur_slot]
    cur_slot = cur_slot.advance()
    if (cur_slot == NULL) {
        cur_page = cur_page.advance()
        if (cur_page != NULL)
            cur_slot = cur_page.first_slot()
    }
    return current

close():
    heap.close()
```

**English**：
Iterator init/next implementations fall into two categories:

**Streaming (on-the-fly)**: small, constant amount of work per next() call.
- Example: **Select** -- pull a tuple from child, check predicate, return if satisfied
- Example: **Heap Scan** -- leaf of the query plan, iterate through pages and slots

**Blocking (batch)**: does not produce output until it consumes its entire input.
- Example: **Sort** -- must read all data before producing any sorted output

The key insight is that tuples stream through the plan's call stack without being stored to disk between operators. Some operators like Sort use disk *internally*, but this is not exposed outside the operator.

**关联知识点**：`[[Select Operator]]` `[[Heap Scan]]` `[[External Sort]]`

---

### 6. Group By on Sorted Input / 排序输入上的 Group By

> 📑 **Slides 37-39**
> ![Slide 37](images/lec11/slide-37.png)
> ![Slide 38](images/lec11/slide-38.png)
> ![Slide 39](images/lec11/slide-39.png)

**中文解释**：
如果输入已按分组列排序，Group By 可以用流式方式实现：

**聚合函数的状态管理**：

| 聚合类型 | 状态 | 初始值 | merge(x) | 最终结果 |
|---|---|---|---|---|
| **COUNT** | count | 0 | count++ | count |
| **SUM** | sum | 0 | sum += x | sum |
| **AVG** | [count, sum] | [0, 0] | [count++, sum+=x] | sum/count |
| **MIN** | min | +infinity | min > x ? x : min | min |

**工作流程**：
1. 维护当前分组的状态
2. 逐个处理排好序的元组
3. 当遇到新分组时，输出旧分组的最终结果，初始化新分组状态
4. 将当前元组合并到分组状态中

优雅之处：任意时刻只需在内存中保存一个元组的部分结果！

注意：排序不是 Group By 的唯一实现方式，也可以用哈希来实现。

**English**：
If input is sorted on the group column, Group By can be implemented as a streaming operator:

**Aggregate function state management**:

| agg_type | state | init | merge(x) | final |
|---|---|---|---|---|
| **COUNT** | count | 0 | count++ | count |
| **SUM** | sum | 0 | sum += x | sum |
| **AVG** | [count, sum] | [0, 0] | [count++, sum+=x] | sum/count |
| **MIN** | min | +infinity | min > x ? x : min | min |

**Pseudocode for next()**:
```
next():
    result = NULL
    do {
        tup = child.next()
        if (group(tup) != cur_group) {   // New group!
            if (cur_group != NULL)
                result = [cur_group, final() of all aggs]
            cur_group = group(tup)
            call init() on group state
        }
        call merge(tup) to merge tup into state
    } while (!result)
    return result
```

Neat property: only maintains **one tuple of partial results** in memory at any time!

Note: sorting is not the only way to implement Group By -- hashing works too.

**关联知识点**：`[[GROUP BY]]` `[[Aggregation]]` `[[External Sort]]`

---

### 7. A Full Query Plan / 完整查询计划

> 📑 **Slides 40-41**
> ![Slide 40](images/lec11/slide-40.png)
> ![Slide 41](images/lec11/slide-41.png)

**中文解释**：
一个完整的（单表）查询计划是**单线程**的，由多个迭代器组成一棵树：

```
    GroupBy     ← 流式
       |
     Sort       ← 阻塞
       |
    Select      ← 流式
       |
   Heap Scan    ← 流式（叶节点）
```

**执行流程**：
1. 对根节点 GroupBy 调用 init() → 递归向下传播到 Heap Scan
2. 对根节点调用 next() → 请求向下传播
3. 阻塞操作符（Sort）在第一次 next() 调用时会消费所有子节点输入
4. 流式操作符（Select、GroupBy）每次只处理少量工作

关键要点：**元组在计划的调用栈中流动，不会将每个操作符的输出存储到磁盘上**。Sort 等操作符内部可能使用磁盘，但这不暴露给外部。

**English**：
A full single-table query plan is **single-threaded**, composed of a tree of iterators:

```
    GroupBy     ← streaming
       |
     Sort       ← blocking
       |
    Select      ← streaming
       |
   Heap Scan    ← streaming (leaf)
```

**Execution flow**:
1. Call init() on root GroupBy → propagates recursively down to Heap Scan
2. Call next() on root → request propagates down the chain
3. The blocking operator (Sort) consumes all child input on its first next() call
4. Streaming operators (Select, GroupBy) do small amounts of work per call

Key insight: **tuples stream through the plan's call stack** -- we don't store each operator's output on disk. Some operators like Sort use disk internally, but this is not exposed outside the operator.

**关联知识点**：`[[Query Plan]]` `[[Streaming Operator]]` `[[Blocking Operator]]`

---

### 8. Overview of Query Execution / 查询执行概览

> 📑 **Slides 43-45**
> ![Slide 43](images/lec11/slide-43.png)
> ![Slide 44](images/lec11/slide-44.png)
> ![Slide 45](images/lec11/slide-45.png)

**中文解释**：
这一节展示了 SQL 查询从文本到执行结果的完整流程：

```
SQL 查询 → Query Parser & Optimizer → 关系代数表达式 → 查询计划 → 执行
```

以下面的查询为例：
```sql
SELECT S.name
FROM Reserves R, Sailors S
WHERE R.sid = S.sid AND R.bid = 100 AND S.rating > 5
```

1. **SQL（声明式）**：用户说"我想要什么"，不指定"怎么做"
2. **关系代数（操作式）**：系统转换为具体的操作步骤
3. **逻辑查询计划**：直接翻译的关系代数树
4. **物理查询计划**：经过优化，选择具体的算法实现（如 Indexed Nested Loop Join、Heap Scan 等）

优化器可能会：
- 将选择条件下推到连接之前执行
- 选择不同的连接算法（如 Index Nested Loop vs Hash Join）
- 调整连接顺序

**English**：
This section shows the complete flow from SQL text to execution:

```
SQL Query → Query Parser & Optimizer → Relational Algebra → Query Plan → Execution
```

Example query:
```sql
SELECT S.name
FROM Reserves R, Sailors S
WHERE R.sid = S.sid AND R.bid = 100 AND S.rating > 5
```

The process:
1. **SQL (declarative)**: user says *what* they want, not *how* to get it
2. **Relational Algebra (operational)**: system converts to explicit operational steps
3. **Logical Query Plan**: direct translation of relational algebra expression tree
4. **Physical (Optimized) Query Plan**: the optimizer chooses specific algorithm implementations (e.g., Indexed Nested Loop Join, B+-Tree Indexed Scan, Heap Scan) and may reorder/restructure operations

The optimizer may:
- Push selection predicates down below the join
- Choose different join algorithms
- Reorder joins

**关联知识点**：`[[Query Optimizer]]` `[[Logical vs Physical Plan]]` `[[DBMS Architecture]]`

---

### 9. SQL vs Relational Algebra / SQL 与关系代数的关系

> 📑 **Slides 45-47**
> ![Slide 46](images/lec11/slide-46.png)
> ![Slide 47](images/lec11/slide-47.png)

**中文解释**：
SQL 和关系代数的本质区别：

| | SQL | 关系代数 |
|---|---|---|
| **性质** | 声明式（Declarative） | 操作式（Operational） |
| **描述** | 描述查询结果是什么 | 描述计算步骤如何执行 |
| **使用者** | 人类用户 | 数据库系统内部 |

**关系代数的特性**：
- **封闭性（Closed）**：操作的结果仍然是关系实例，因此可以丰富地组合
- **类型化（Typed）**：输入模式决定输出模式，可以静态检查查询是否合法
- 类似于线性代数：矩阵运算返回矩阵，输入维度决定输出维度

**纯关系代数使用集合语义（Set Semantics）**：关系实例中没有重复元组。相比之下，SQL 使用多集（Multiset/Bag）语义。

**English**：
The fundamental difference between SQL and Relational Algebra:

| | SQL | Relational Algebra |
|---|---|---|
| **Nature** | Declarative | Operational |
| **Describes** | *What* the query result should be | *How* to compute the result step-by-step |
| **Used by** | Human users | DBMS internally |

**Properties of Relational Algebra**:
- **Closed（封闭性）**: the result of an operation is also a relation instance, enabling rich composition
- **Typed（类型化）**: input schema determines output schema; can statically check whether queries are legal
- Analogous to linear algebra: operations on matrices return matrices; input dimensions determine output dimensions

**Pure relational algebra has set semantics（集合语义）**: no duplicate tuples in a relation instance. SQL, by contrast, has multiset (bag) semantics.

**关联知识点**：`[[SQL]]` `[[Set vs Bag Semantics]]` `[[Query Optimization]]`

---

### 10. Unary Operators: Projection, Selection, Renaming / 一元运算符

> 📑 **Slides 49, 53-56**
> ![Slide 49](images/lec11/slide-49.png)
> ![Slide 53](images/lec11/slide-53.png)
> ![Slide 54](images/lec11/slide-54.png)
> ![Slide 55](images/lec11/slide-55.png)
> ![Slide 56](images/lec11/slide-56.png)

**中文解释**：
一元运算符作用于单个关系：

**投影 Projection (pi)**：
- 保留指定的列（垂直切片）
- 对应 SQL 的 `SELECT` 列表
- 输出模式由属性列表决定
- 集合语义下会消除重复行；实际系统通常不自动去重（性能和语义原因）

例：pi_{sname, age}(S2) 只保留 sname 和 age 列

**选择 Selection (sigma)**：
- 选择满足条件的行（水平切片）
- 对应 SQL 的 `WHERE` 子句
- 输出模式与输入相同
- 如果输入是集合，不需要去重

例：sigma_{rating>8}(S2) 只保留 rating > 8 的行

**组合选择和投影**：
- pi_{sname}(sigma_{rating>8}(S2)) -- 先选择再投影 ✓
- sigma_{rating>8}(pi_{sname}(S2)) -- 无效！投影后的关系不包含 rating 列 ✗

**重命名 Renaming (rho)**：
- 重命名关系及其属性
- 用于避免两个关系有相同属性名时的混淆
- 语法：rho_{R(sid2, bid2, day)}(R1) 或 rho_{R(sid->sid2, bid->bid2)}(R1)

**English**：
Unary operators act on a single relation:

**Projection (pi)（投影）**:
- Retains only desired columns (vertical slice)
- Corresponds to SQL `SELECT` list
- Output schema determined by the attribute list
- Under set semantics, duplicates are eliminated; real systems don't automatically remove duplicates (for both semantics and performance reasons)

**Selection (sigma)（选择）**:
- Selects a subset of rows satisfying a boolean predicate (horizontal slice)
- Corresponds to SQL `WHERE` clause
- Output schema same as input
- No duplicate elimination needed if input is a set

**Composing Select and Project**:
- pi_{sname}(sigma_{rating>8}(S2)) -- valid: select first, then project
- sigma_{rating>8}(pi_{sname}(S2)) -- **INVALID**: the projected relation has no `rating` column!

**Renaming (rho)（重命名）**:
- Renames relations and their attributes
- Convenient to avoid confusion when two relations share attribute names
- Syntax: rho_{R(sid2, bid2, day)}(R1) or rho_{R(sid->sid2, bid->bid2)}(R1)

**关联知识点**：`[[SELECT clause]]` `[[WHERE clause]]` `[[Schema]]`

---

### 11. Binary Operators: Union, Set Difference, Cross-Product / 二元运算符

> 📑 **Slides 50, 57-63**
> ![Slide 50](images/lec11/slide-50.png)
> ![Slide 57](images/lec11/slide-57.png)
> ![Slide 58](images/lec11/slide-58.png)
> ![Slide 59](images/lec11/slide-59.png)
> ![Slide 60](images/lec11/slide-60.png)
> ![Slide 61](images/lec11/slide-61.png)

**中文解释**：
二元运算符作用于一对关系：

**并集 Union (∪)**：
- 返回在 r1 或 r2 中的所有元组
- 两个输入关系必须**兼容（compatible）**：相同的属性序列和类型
- 集合语义下需要去重
- SQL：`UNION`（去重）vs `UNION ALL`（保留重复）

**差集 Set Difference (−)**：
- 返回在 r1 中但不在 r2 中的元组
- 同样要求两个输入关系兼容
- 如果输入是集合，不需要额外去重
- SQL：`EXCEPT` vs `EXCEPT ALL`
- 注意：S1 − S2 ≠ S2 − S1（差集不可交换）

**叉积 Cross-Product (×)**：
- R1 的每一行与 S1 的每一行配对
- 结果行数 = |R1| * |S1|
- 不需要模式兼容性
- 不会产生重复（如果输入是集合）
- 注意：有重复列名时需要用 rho 重命名解决

例：R1(2行) × S1(3行) = 6行，每行包含 R1 和 S1 的所有列

**English**：
Binary operators act on pairs of relations:

**Union (∪)（并集）**:
- Returns tuples in r1 OR in r2
- Both inputs must be **compatible**: same sequence of attributes and types
- Under set semantics, duplicate elimination is needed
- SQL: `UNION` (eliminates duplicates) vs `UNION ALL` (keeps duplicates)

**Set Difference (−)（差集）**:
- Returns tuples in r1 but NOT in r2
- Both inputs must be compatible
- No duplicate elimination needed if inputs are sets
- SQL: `EXCEPT` vs `EXCEPT ALL`
- Note: S1 − S2 ≠ S2 − S1 (set difference is NOT commutative)

**Cross-Product (×)（叉积）**:
- Each row of R1 paired with each row of S1
- Result size: |R1| * |S1| rows
- No schema compatibility needed
- No duplicates generated (if inputs are sets)
- When attribute names overlap, use rho to rename

Example: R1 (2 rows) x S1 (3 rows) = 6 rows, each containing all columns from both relations.

**关联知识点**：`[[UNION]]` `[[EXCEPT]]` `[[Cartesian Product]]`

---

### 12. Compound Operator: Intersection / 复合运算符：交集

> 📑 **Slides 51, 65-69**
> ![Slide 65](images/lec11/slide-65.png)
> ![Slide 66](images/lec11/slide-66.png)
> ![Slide 69](images/lec11/slide-69.png)

**中文解释**：
**交集 Intersection (∩)**：
- 返回同时在 r1 和 r2 中的元组
- 两个输入关系必须兼容
- SQL：`INTERSECT`
- 如果输入是集合，不需要额外去重

**关键推导**：交集是复合运算符，可以用基本运算符表达：

**S1 ∩ S2 = S1 − (S1 − S2)**

直觉理解：
1. S1 − S2 得到"只在 S1 中的元组"
2. S1 − (S1 − S2) 从 S1 中去掉"只在 S1 中的元组"，剩下的就是"同时在 S1 和 S2 中的元组"

**English**：
**Intersection (∩)（交集）**:
- Returns tuples in r1 AND in r2
- Both inputs must be compatible
- SQL: `INTERSECT`
- No duplicate elimination needed if inputs are sets

**Key derivation**: intersection is a compound operator expressible using basic operators:

**S1 ∩ S2 = S1 − (S1 − S2)**

Intuition:
1. S1 − S2 gives "tuples only in S1"
2. S1 − (S1 − S2) removes "tuples only in S1" from S1, leaving "tuples in both S1 and S2"

**关联知识点**：`[[Set Difference]]` `[[INTERSECT]]`

---

### 13. Compound Operator: Joins / 复合运算符：连接

> 📑 **Slides 70-77**
> ![Slide 70](images/lec11/slide-70.png)
> ![Slide 71](images/lec11/slide-71.png)
> ![Slide 72](images/lec11/slide-72.png)
> ![Slide 73](images/lec11/slide-73.png)
> ![Slide 74](images/lec11/slide-74.png)
> ![Slide 76](images/lec11/slide-76.png)
> ![Slide 77](images/lec11/slide-77.png)

**中文解释**：
连接是最重要的复合运算符。一般形式为 sigma_theta(R × S)。

**三种连接类型（从一般到特殊）**：

**1. Theta Join (theta连接)**：R ⋈_theta S = sigma_theta(R × S)
- 先做叉积，再过滤不满足条件的元组
- theta 可以是任意逻辑表达式

**2. Equi-Join（等值连接）**：
- Theta Join 的特殊情况，theta 只包含等式条件（用 AND 连接）
- 例：R1 ⋈_{sid=sid} S1

**3. Natural Join (自然连接)**：R ⋈ S
- Equi-Join 的特殊情况：自动在所有同名列上做等值连接
- 然后投影掉重复列（每个同名列只保留一份）
- 常用于外键连接

**自然连接的等价表达**：
R1 ⋈ S1 = pi_{unique fields}(sigma_{eq. on matching fields}(R1 × rho_{rename matching fields}(S1)))

例：R1 ⋈ S1 = pi_{sid,bid,day,sname,rating,age}(sigma_{sid=sid1}(R1 × rho_{(sid->sid1)}(S1)))

**English**：
Joins are the most important compound operators. The general form is sigma_theta(R x S).

**Three types of joins (from general to specific)**:

**1. Theta Join（theta连接）**: R ⋈_theta S = sigma_theta(R x S)
- Apply cross-product, then filter tuples that don't match
- theta can be any logical expression

**2. Equi-Join（等值连接）**:
- Special case of theta join where theta only contains equality conditions (with AND between them)
- Example: R1 ⋈_{sid=sid} S1
- When column names are ambiguous, use rho to rename first

**3. Natural Join（自然连接）**: R ⋈ S
- Special case of equi-join: equalities specified on ALL matching column names
- Duplicate columns are projected away (only one copy preserved)
- Commonly used for foreign key joins

**Natural Join expressed using basic operators**:
R1 ⋈ S1 = pi_{unique fields}(sigma_{eq. on matching fields}(R1 x rho_{rename matching fields}(S1)))

**关联知识点**：`[[Cross-Product]]` `[[Selection]]` `[[Foreign Key]]` `[[Join Algorithms]]`

---

### 14. Other Join Variants & Extended Relational Algebra / 其他连接变体与扩展关系代数

> 📑 **Slides 78-79**
> ![Slide 78](images/lec11/slide-78.png)
> ![Slide 79](images/lec11/slide-79.png)

**中文解释**：
**外连接（Outer Join）符号**：
- 左外连接（Left Outer Join）：R ⟕ S
- 右外连接（Right Outer Join）：R ⟖ S
- 全外连接（Full Outer Join）：R ⟗ S

**扩展关系代数 -- Group By / 聚合运算符 (gamma)**：
- gamma_{age, AVG(rating)}(Sailors) -- 按 age 分组，计算 rating 的平均值
- 带 HAVING 子句：gamma_{age, AVG(rating), COUNT(*)>2}(Sailors)
- 隐式组合了 GROUP BY、HAVING 和 SELECT 的功能

**English**：
**Outer Join（外连接）symbols**:
- Left Outer Join: R ⟕ S
- Right Outer Join: R ⟖ S
- Full Outer Join: R ⟗ S

**Extended Relational Algebra -- Group By / Aggregation Operator (gamma)**:
- gamma_{age, AVG(rating)}(Sailors) -- group by age, compute average rating
- With HAVING clause: gamma_{age, AVG(rating), COUNT(*)>2}(Sailors)
- Implicitly combines GROUP BY, HAVING, and SELECT

**关联知识点**：`[[Outer Join]]` `[[GROUP BY]]` `[[HAVING]]` `[[Aggregation]]`

---

### 15. Relational Operators and Query Plans / 关系运算符与查询计划

> 📑 **Slides 80-81**
> ![Slide 80](images/lec11/slide-80.png)
> ![Slide 81](images/lec11/slide-81.png)

**中文解释**：
关系代数表达式可以表示为**表达式树（Expression Tree）**，即**查询计划（Query Plan）**：

- **边（Edges）**：编码元组的"流动"方向
- **顶点（Vertices）**：关系代数运算符
- **源顶点（Source vertices）**：表访问运算符（如 HeapScan）
- 也称为**数据流图（Dataflow Graph）**

例：pi_{sname}(pi_{sid}(pi_{bid}(sigma_{color='red'}(Boats)) ⋈ Reserves) ⋈ Sailors)

```
        pi_{sname}
            |
           ⋈  ← Sailors
            |
        pi_{sid}
            |
           ⋈  ← Reserves
            |
        pi_{bid}
            |
    sigma_{color='red'}
            |
         Boats
```

这种数据流模型不仅用于数据库系统，也广泛应用于大数据系统和机器学习系统。

**English**：
A relational algebra expression can be represented as an **expression tree**, which is the **query plan**:

- **Edges**: encode the "flow" of tuples
- **Vertices**: relational algebra operators
- **Source vertices**: table access operators (e.g., HeapScan)
- Also called a **dataflow graph**

This dataflow model is not specific to DBMSs -- it's also used in big data systems and ML systems (e.g., TensorFlow, Spark).

**关联知识点**：`[[Query Plan]]` `[[Dataflow Graph]]` `[[Query Optimization]]`

---

## Complete Relational Algebra Operator Summary / 关系代数运算符总表

| Category | Operator | Symbol | Description |
|---|---|---|---|
| **Unary (Basic)** | Projection | pi | Retain desired columns (vertical) |
| | Selection | sigma | Select rows by predicate (horizontal) |
| | Renaming | rho | Rename attributes/relations |
| **Binary (Basic)** | Union | ∪ | Tuples in r1 or r2 |
| | Set Difference | − | Tuples in r1 but not r2 |
| | Cross-Product | × | All pairs of tuples |
| **Compound** | Intersection | ∩ | Tuples in r1 and r2 |
| | Theta Join | ⋈_theta | Cross-product + filter |
| | Equi-Join | ⋈_{a=b} | Theta join with equality |
| | Natural Join | ⋈ | Equi-join on all matching columns |
| **Extended** | Group By/Agg | gamma | GROUP BY + aggregation |
| | Outer Joins | ⟕ ⟖ ⟗ | Left/Right/Full outer join |

---

## 重点难点 Key Takeaways

- The **Iterator interface** (init/next/close) is the universal contract for all relational operators, enabling **composability** -- any operator can feed into any other
- Operators are either **streaming** (constant work per tuple, e.g., Select, Project) or **blocking** (must consume all input first, e.g., Sort)
- The query plan is a **pull-based** model: the root operator pulls tuples from its children recursively
- **SQL is declarative** (says *what*); **Relational Algebra is operational** (says *how*) -- the DBMS optimizer bridges the gap
- The 6 **basic operators** are: sigma, pi, rho, ∪, −, ×
- **Intersection** and **joins** are compound operators expressible using basic ops
- Key identity: **S1 ∩ S2 = S1 − (S1 − S2)**
- Join is **sigma_theta(R × S)** -- but we use efficient algorithms (nested loop, sort-merge, hash) rather than actually materializing the cross-product
- **Natural join** automatically matches on all shared column names and projects away duplicates
- Grace Hash Join cost = **3([R] + [S])** for the 2-pass case
- Pure relational algebra uses **set semantics** (no duplicates); SQL uses **multiset/bag semantics**

## 问题与疑惑 Questions
- [ ] When is a push-based model preferred over the pull-based iterator model?
- [ ] How does the query optimizer decide between streaming and blocking implementations of the same logical operator?
- [ ] Can Group By be implemented as a streaming operator using hashing (without sorting)?
- [ ] How does the DBMS handle operators that are both streaming and blocking depending on context (e.g., hash join's build phase is blocking, probe phase is streaming)?

---

<details>
<summary>📎 Complete Slides Reference</summary>

![Slide 1](images/lec11/slide-01.png)
![Slide 2](images/lec11/slide-02.png)
![Slide 3](images/lec11/slide-03.png)
![Slide 4](images/lec11/slide-04.png)
![Slide 5](images/lec11/slide-05.png)
![Slide 6](images/lec11/slide-06.png)
![Slide 7](images/lec11/slide-07.png)
![Slide 8](images/lec11/slide-08.png)
![Slide 9](images/lec11/slide-09.png)
![Slide 10](images/lec11/slide-10.png)
![Slide 11](images/lec11/slide-11.png)
![Slide 12](images/lec11/slide-12.png)
![Slide 13](images/lec11/slide-13.png)
![Slide 14](images/lec11/slide-14.png)
![Slide 15](images/lec11/slide-15.png)
![Slide 16](images/lec11/slide-16.png)
![Slide 17](images/lec11/slide-17.png)
![Slide 18](images/lec11/slide-18.png)
![Slide 19](images/lec11/slide-19.png)
![Slide 20](images/lec11/slide-20.png)
![Slide 21](images/lec11/slide-21.png)
![Slide 22](images/lec11/slide-22.png)
![Slide 23](images/lec11/slide-23.png)
![Slide 24](images/lec11/slide-24.png)
![Slide 25](images/lec11/slide-25.png)
![Slide 26](images/lec11/slide-26.png)
![Slide 27](images/lec11/slide-27.png)
![Slide 28](images/lec11/slide-28.png)
![Slide 29](images/lec11/slide-29.png)
![Slide 30](images/lec11/slide-30.png)
![Slide 31](images/lec11/slide-31.png)
![Slide 32](images/lec11/slide-32.png)
![Slide 33](images/lec11/slide-33.png)
![Slide 34](images/lec11/slide-34.png)
![Slide 35](images/lec11/slide-35.png)
![Slide 36](images/lec11/slide-36.png)
![Slide 37](images/lec11/slide-37.png)
![Slide 38](images/lec11/slide-38.png)
![Slide 39](images/lec11/slide-39.png)
![Slide 40](images/lec11/slide-40.png)
![Slide 41](images/lec11/slide-41.png)
![Slide 42](images/lec11/slide-42.png)
![Slide 43](images/lec11/slide-43.png)
![Slide 44](images/lec11/slide-44.png)
![Slide 45](images/lec11/slide-45.png)
![Slide 46](images/lec11/slide-46.png)
![Slide 47](images/lec11/slide-47.png)
![Slide 48](images/lec11/slide-48.png)
![Slide 49](images/lec11/slide-49.png)
![Slide 50](images/lec11/slide-50.png)
![Slide 51](images/lec11/slide-51.png)
![Slide 52](images/lec11/slide-52.png)
![Slide 53](images/lec11/slide-53.png)
![Slide 54](images/lec11/slide-54.png)
![Slide 55](images/lec11/slide-55.png)
![Slide 56](images/lec11/slide-56.png)
![Slide 57](images/lec11/slide-57.png)
![Slide 58](images/lec11/slide-58.png)
![Slide 59](images/lec11/slide-59.png)
![Slide 60](images/lec11/slide-60.png)
![Slide 61](images/lec11/slide-61.png)
![Slide 62](images/lec11/slide-62.png)
![Slide 63](images/lec11/slide-63.png)
![Slide 64](images/lec11/slide-64.png)
![Slide 65](images/lec11/slide-65.png)
![Slide 66](images/lec11/slide-66.png)
![Slide 67](images/lec11/slide-67.png)
![Slide 68](images/lec11/slide-68.png)
![Slide 69](images/lec11/slide-69.png)
![Slide 70](images/lec11/slide-70.png)
![Slide 71](images/lec11/slide-71.png)
![Slide 72](images/lec11/slide-72.png)
![Slide 73](images/lec11/slide-73.png)
![Slide 74](images/lec11/slide-74.png)
![Slide 75](images/lec11/slide-75.png)
![Slide 76](images/lec11/slide-76.png)
![Slide 77](images/lec11/slide-77.png)
![Slide 78](images/lec11/slide-78.png)
![Slide 79](images/lec11/slide-79.png)
![Slide 80](images/lec11/slide-80.png)
![Slide 81](images/lec11/slide-81.png)

</details>
