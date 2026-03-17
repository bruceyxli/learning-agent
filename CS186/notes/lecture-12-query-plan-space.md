# Lecture 12: Relational Query Optimization I — The Plan Space

> 日期: 2026-03-11 | 难度: ⭐⭐⭐ | 状态: 学习中

## 概要 Summary
This lecture introduces **query optimization（查询优化）** — the process by which a DBMS translates a declarative SQL query into an efficient physical execution plan. The focus is on the **plan space（计划空间）**: the set of all equivalent plans the optimizer considers, and how relational algebra equivalence rules, heuristics, and physical operator choices combine to produce plans with vastly different costs.

## 核心知识点 Key Concepts

### 1. Query Optimization Overview / 查询优化概述

> 📑 **Slides 1-5**
> ![Slide 1](images/lec12/slide-01.png)
> ![Slide 2](images/lec12/slide-02.png)
> ![Slide 5](images/lec12/slide-05.png)

**中文解释**：
查询优化是 SQL（声明式语言，说明"要什么"）到物理执行计划（命令式程序，说明"怎么算"）之间的桥梁。我们已经学完了 DBMS 底层的磁盘管理、缓冲管理、文件与索引管理、关系运算符——现在到了"查询解析与优化"层。

**English**：
Query optimization is the bridge between a **declarative** domain-specific language (SQL — "what" you want) and custom **imperative** computer programs ("how" to compute the answer). The query lifecycle involves:

1. **Query Parser（查询解析器）** — checks correctness, authorization, generates a parse tree
2. **Query Rewriter（查询重写器）** — converts to canonical form (flatten views, replace subqueries with joins)
3. **Query Optimizer（查询优化器）** — the focus of this lecture: a **Plan Generator** and a **Plan Cost Estimator** work together, consulting the **Catalog Manager** (schema & statistics), to find the least-cost plan
4. **Query Executor（查询执行器）** — runs the chosen plan

**关联知识点**：`[[Relational Algebra]]` `[[Iterator Interface]]` `[[Cost Models]]`

---

### 2. The Selinger Optimizer / Selinger 优化器

> 📑 **Slides 3-4**
> ![Slide 3](images/lec12/slide-03.png)
> ![Slide 4](images/lec12/slide-04.png)

**中文解释**：
1979 年 Pat Selinger 等人在 IBM System R 中发明了基于代价的查询优化器。这是现代所有关系数据库优化器的基础。另一个常见的优化器架构是 "Cascades"。System R 优化器一次优化一个查询块（Select-Project-Join + GroupBy/Agg + OrderBy），使用目录统计信息来找到估计代价最低的计划。

**English**：
The **System R ("Selinger") optimizer** was invented in 1979. Key characteristics:
- **Cost-based**: uses catalog statistics to estimate plan costs
- Optimizes **one query block at a time** (Select, Project, Join, GroupBy/Agg, OrderBy)
- Often not truly "optimal" — lots of heuristic rules and approximations
- Still the foundation of modern RDBMS optimizers (from startups to commercial products)

**关联知识点**：`[[System R]]` `[[Cost-Based Optimization]]`

---

### 3. Three Components of Query Optimization / 查询优化的三个组成部分

> 📑 **Slides 10-12**
> ![Slide 10](images/lec12/slide-10.png)
> ![Slide 11](images/lec12/slide-11.png)

**中文解释**：
查询优化包含三个基本正交的问题：
1. **计划空间（Plan Space）**：对于给定查询，考虑哪些计划？空间越大越可能找到好计划，但搜索代价越高
2. **代价估计（Cost Estimation）**：如何估计一个计划的代价？目标是找最便宜的
3. **搜索策略（Search Strategy）**：如何在计划空间中搜索？

本节课聚焦于计划空间。优化目标：理想情况下找到实际代价最低的计划；现实中找到估计代价最低的计划——至少避免真正糟糕的计划。

**English**：
Three (mostly) orthogonal concerns:
| Component | Question | Trade-off |
|---|---|---|
| **Plan Space** | What plans are considered? | Larger space → more likely to find cheap plan, harder to search |
| **Cost Estimation** | How is cost of a plan estimated? | Want accurate estimates to pick cheapest |
| **Search Strategy** | How do we search the plan space? | Must be efficient enough to finish quickly |

**Goal**: Ideally find the plan with least **actual** cost. Reality: find the plan with least **estimated** cost. At minimum, avoid really bad plans!

**关联知识点**：`[[Plan Space]]` `[[Cost Estimation]]` `[[Dynamic Programming]]`

---

### 4. Relational Algebra Equivalence Rules / 关系代数等价规则

> 📑 **Slides 13-18**
> ![Slide 14](images/lec12/slide-14.png)
> ![Slide 16](images/lec12/slide-16.png)
> ![Slide 17](images/lec12/slide-17.png)
> ![Slide 18](images/lec12/slide-18.png)

**中文解释**：
要生成候选计划空间，需要将关系代数表达式重写为等价的其他表达式。关键等价规则：

- **选择（Selection）**：
  - 级联：σ(c1∧...∧cn)(R) ≡ σc1(...(σcn(R))...)
  - 交换：σc1(σc2(R)) ≡ σc2(σc1(R))

- **投影（Projection）**：
  - 级联：πa1(...(R)...) ≡ πa1(...(πa1,...,an-1(R))...)（可以提前做部分投影，只要保留后续需要的列）

- **笛卡尔积（Cartesian Product）**：
  - 结合律：R × (S × T) ≡ (R × S) × T
  - 交换律：R × S ≡ S × R

- **连接（Join）**可视为笛卡尔积 + 选择，所以也有结合律和交换律，但要注意重排后可能导致连接退化为笛卡尔积！

**English**：
Equivalence rules allow us to rewrite relational algebra expressions:

**Selections**: can cascade (split conjunctive conditions) and commute (reorder).

**Projections**: can cascade (project early, keeping needed columns).

**Cartesian Product / Joins**: associative and commutative. But beware: naively rearranging joins can turn a join into a cross-product! For example with R(a,z), S(a,b), T(b,y):
- (S ⋈ T) ⋈ R is valid with proper predicates
- But simply moving T next to R without the right predicate creates R × T (expensive!)

**例子 Example**：
```sql
SELECT * FROM R, S, T WHERE R.a = S.a AND S.b = T.b;
```
Four equivalent join orderings exist (shown on Slide 18), but one requires a cross-product (R × T).

**关联知识点**：`[[Selection Pushdown]]` `[[Projection Pushdown]]` `[[Join Ordering]]`

---

### 5. Heuristics for Pruning the Plan Space / 剪枝启发式

> 📑 **Slides 19-22**
> ![Slide 20](images/lec12/slide-20.png)
> ![Slide 21](images/lec12/slide-21.png)
> ![Slide 22](images/lec12/slide-22.png)

**中文解释**：
三个常见启发式规则：

1. **选择下推（Selection Pushdown）**：尽早应用选择条件。选择操作本身几乎免费，但能缩小中间结果，从而减少连接代价。

2. **投影下推（Projection Pushdown）**：只保留下游操作需要的列，减小中间结果的元组大小。

3. **避免笛卡尔积（Avoid Cartesian Products）**：优先选择 theta-join 而不是 cross-product。例如 R(a,b), S(b,c), T(c,d)：优先 (R ⋈ S) ⋈ T，而不是 (R × T) ⋈ S。

**English**：
**Selection pushdown**: Apply selections as early as possible. Selections are essentially free (on-the-fly), and they shrink intermediate inputs to expensive joins.

**Projection pushdown**: Keep only the columns needed by downstream operators. Example:
- Before: π_sname(σ(bid=100 ∧ rating>5)(Reserves ⋈ Sailors))
- After: π_sname(π_sid(σ_bid=100(Reserves)) ⋈ π_sname,sid(σ_rating>5(Sailors)))

**Avoid Cartesian products**: Prefer theta-joins over cross-products. Exception: if R × T is small (both tables tiny), cross-product may be acceptable.

**关联知识点**：`[[Selection Pushdown]]` `[[Projection Pushdown]]` `[[Cartesian Product]]`

---

### 6. Physical Equivalences / 物理等价

> 📑 **Slide 24**
> ![Slide 24](images/lec12/slide-24.png)

**中文解释**：
逻辑等价之外，还需考虑物理实现的选择：

**基表访问方式**：
- 堆扫描（Heap Scan）
- 索引扫描（Index Scan），如果相关列上有索引

**等值连接实现**：
- Block (Chunk) Nested Loop：简单，利用额外内存
- Index Nested Loop：一侧小且另一侧有合适索引时好用
- Sort-Merge Join：内存较小、表大小相近时好用
- Grace Hash Join：一侧较小时比排序更优

**非等值连接**：只能用 Block Nested Loop

**English**：
Beyond logical rewrites, the optimizer also chooses **physical implementations**:

| Category | Options |
|---|---|
| **Base table access** | Heap scan, Index scan |
| **Equi-joins** | Block NLJ, Index NLJ, Sort-Merge Join, Grace Hash Join |
| **Non-equi-joins** | Block NLJ only |

**关联知识点**：`[[Nested Loop Join]]` `[[Sort-Merge Join]]` `[[Hash Join]]` `[[Index Scan]]`

---

### 7. Motivating Example: Exploring the Plan Space / 示例：探索计划空间

> 📑 **Slides 26-28**
> ![Slide 26](images/lec12/slide-26.png)
> ![Slide 27](images/lec12/slide-27.png)
> ![Slide 28](images/lec12/slide-28.png)

**中文解释**：
使用以下 schema 和统计信息贯穿整个示例：

| Table | Tuple Size | Tuples/Page | Pages | Key Stats |
|---|---|---|---|---|
| Reserves(sid, bid, day, rname) | 40 bytes | 100 | 1000 | 100 distinct boats |
| Sailors(sid, sname, rating, age) | 50 bytes | 80 | 500 | 10 distinct ratings |

Buffer pages B = 5, cost metric = I/Os only.

查询：
```sql
SELECT S.sname FROM Reserves R, Sailors S
WHERE R.sid = S.sid AND R.bid = 100 AND S.rating > 5
```

**Plan 1**（基本 Page NLJ，选择在上方）：
- Scan Sailors (500) + For each page, scan Reserves (500 × 1000) = **500,500 IOs**

**English**：
**Plan 1**: Naive page nested loops with selections on top (on-the-fly). Scan Sailors as outer (500 pages), for each page scan Reserves (1000 pages). Total: **500,500 IOs**. This misses opportunities: selections could be pushed down, no indexes used.

**关联知识点**：`[[Page Nested Loop Join]]` `[[Cost Analysis]]`

---

### 8. Selection Pushdown Analysis / 选择下推分析

> 📑 **Slides 30-38**
> ![Slide 32](images/lec12/slide-32.png)
> ![Slide 37](images/lec12/slide-37.png)

**中文解释**：
**Plan 2**（将 rating>5 下推到外层 Sailors 上）：
- Scan Sailors (500)，过滤后只有 250 页的 Sailors（10 个 rating 均匀分布，rating>5 保留 50%）
- 对每页高评分 Sailors，扫描 Reserves = 250 × 1000 = **250,500 IOs**

**Plan 3**（同时将 bid=100 下推到内层 Reserves 上）：
- 问题：在 nested loop join 中，选择下推到内层并不节省 I/O！因为每次仍然要全扫描 Reserves 来找匹配元组，选择只是在读取后过滤
- 仍然是 **250,500 IOs**

关键洞察：将选择下推到 nested loop join 的**内层**不会减少 I/O，因为无论是否过滤，都需要读取相同数量的页面。

**English**：
**Plan 2**: Push σ(rating>5) to outer (Sailors). Half the sailors pass (250 pages of outer loops). Cost: 500 + 250×1000 = **250,500 IOs**.

**Plan 3**: Additionally push σ(bid=100) to inner (Reserves). **Key insight**: pushing a selection into the **inner loop** of a nested loop join **doesn't save I/Os**! We still scan all 1000 pages of Reserves each time — the selection just filters tuples on-the-fly after reading. Cost remains **250,500 IOs**.

**关联知识点**：`[[Selection Pushdown]]` `[[Nested Loop Join]]`

---

### 9. Join Ordering / 连接顺序

> 📑 **Slides 40-43**
> ![Slide 42](images/lec12/slide-42.png)
> ![Slide 43](images/lec12/slide-43.png)

**中文解释**：
**Plan 4**（交换内外表：Reserves 为外层，Sailors 为内层）：
- Scan Reserves (1000)，bid=100 的只有 10 页（100,000 条 / 100 种 boat = 1000 条，每页 100 条 = 10 页）
- 对每页 bid=100 的 Reserves，扫描 Sailors = 10 × 500
- 总计：1000 + 10 × 500 = **6,000 IOs**

巨大改进！原因：选择性更强的过滤器（bid=100，只保留 1/100）放在外层，大大减少了内层扫描次数。

**English**：
**Plan 4**: Swap join order — Reserves (with σ_bid=100) as outer, Sailors (with σ_rating>5) as inner.
- Scan Reserves: 1000 IOs
- After bid=100 filter: 1000 tuples on 10 pages
- For each page of filtered Reserves, scan Sailors: 10 × 500
- Total: 1000 + 5000 = **6,000 IOs** (down from 250,500!)

The key: putting the **more selective** filter on the outer reduces inner scans dramatically.

**关联知识点**：`[[Join Ordering]]` `[[Selectivity]]`

---

### 10. Materialization / 物化

> 📑 **Slides 45-52**
> ![Slide 47](images/lec12/slide-47.png)
> ![Slide 51](images/lec12/slide-51.png)
> ![Slide 52](images/lec12/slide-52.png)

**中文解释**：
之前选择下推到内层不省 I/O，因为是 on-the-fly。但如果我们先**物化**选择结果（写入临时表），就能避免重复扫描。

**Plan 5**（Reserves 外层 + 物化 Sailors rating>5）：
- Scan Reserves (1000) + Scan Sailors (500) + Write T1 (250 pages) + 10 chunks × 250 = 1000 + 500 + 250 + 2500 = **4,250 IOs**

**Plan 6**（Sailors 外层 + 物化 Reserves bid=100）：
- Scan Sailors (500) + Scan Reserves (1000) + Write T1 (10 pages) + 250 chunks × 10 = 500 + 1000 + 10 + 2500 = **4,010 IOs**

物化的关键：将高选择性的过滤结果写入小的临时表，避免重复扫描大表。

**English**：
**Materialization**: Instead of on-the-fly selection on the inner, write the filtered result to a temp table first, then use it repeatedly.

| Plan | Strategy | Cost |
|---|---|---|
| Plan 5 | Reserves outer, materialize σ(rating>5)(Sailors) | 4,250 IOs |
| Plan 6 | Sailors outer, materialize σ(bid=100)(Reserves) | **4,010 IOs** |

Plan 6 wins because the materialized table T1 (bid=100 reserves) is only **10 pages** — much smaller than the 250-page materialized sailors.

**关联知识点**：`[[Materialization]]` `[[Temporary Tables]]`

---

### 11. Alternative Join Algorithms / 其他连接算法

> 📑 **Slides 55-64**
> ![Slide 57](images/lec12/slide-57.png)
> ![Slide 63](images/lec12/slide-63.png)

**中文解释**：
**Plan 7 — Sort-Merge Join**：
- Scan both tables (1500) + Sort reserves bid=100 (2 passes: 10 + 2×10 = 30) + Sort sailors rating>5 (4 passes: 250 + 3×2×250 = 1750) + Merge (260) = **3,540 IOs**

**Plan 8 — Block Nested Loop Join**（with materialization）：
- Scan both (1500) + Write T1 (10) + BNLJ: ceil(250/3) × 10 = 84 × 10 = 840
- Total: 1500 + 10 + 840 = **2,350 IOs**

Block NLJ 利用额外的缓冲页来减少内层扫描次数（每次读入 B-2=3 页的外层块）。

**English**：
**Plan 7 (Sort-Merge Join)**: Sort both filtered inputs on sid, then merge. With B=5:
- Sort reserves (10 pages, 2 passes): 10 + 2×10 = 30 IOs
- Sort sailors (250 pages, 4 passes): 250 + 3×2×250 = 1750 IOs
- Merge: 260 IOs. Total: 1500 + 30 + 1750 + 260 = **3,540 IOs**

**Plan 8 (Block Nested Loop)**: Materialize bid=100 reserves (10 pages), then BNLJ with Sailors as outer. Block size = B-2 = 3 pages. ceil(250/3) = 84 blocks × 10 = 840 IOs for join. Total: **2,350 IOs**.

**关联知识点**：`[[Sort-Merge Join]]` `[[Block Nested Loop Join]]` `[[External Sort]]`

---

### 12. Projection Cascade / 投影级联

> 📑 **Slides 66-67**
> ![Slide 66](images/lec12/slide-66.png)
> ![Slide 67](images/lec12/slide-67.png)

**中文解释**：
**Plan 9**（投影级联 + Block NLJ）：
- 在 Reserves 过滤后投影只保留 sid（40 字节元组变成 4 字节），10 页缩减为 1 页
- 1 页可以放入 1 个块，所以 BNLJ 只需扫描 Sailors 一次
- Scan Reserves (1000) + 1 × Scan Sailors (500) = **1,500 IOs**

这是不使用索引的情况下几乎最优的结果！

**English**：
**Plan 9**: Apply projection cascade — after σ(bid=100) on Reserves, project only sid (4 bytes vs 40-byte tuples). This shrinks 10 pages down to **1 page**. Now BNLJ needs only 1 block of outer → scan Sailors once.

Cost: 1000 + 500 = **1,500 IOs**. Nearly optimal without indexes!

**关联知识点**：`[[Projection Pushdown]]` `[[Block Nested Loop Join]]`

---

### 13. Using Indexes / 使用索引

> 📑 **Slides 69-70**
> ![Slide 69](images/lec12/slide-69.png)
> ![Slide 70](images/lec12/slide-70.png)

**中文解释**：
**Plan 10**（使用索引）：
假设有：Reserves.bid 上的聚簇索引，Sailors.sid 上的非聚簇索引（Alt 2 索引在内存中）。

- 通过聚簇索引找 bid=100 的 Reserves 元组：1000 条在 10 页上 = 10 IOs
- 对每条 Reserve 元组（1000 条），用 Sailors.sid 索引找匹配 = 1000 × 1 IO
- 总计：10 + 1000 = **1,010 IOs**

**English**：
**Plan 10 (Index Nested Loop Join)**: With clustered B+ tree on Reserves.bid and unclustered B+ tree on Sailors.sid:
- Index scan Reserves for bid=100: 10 pages (clustered → sequential)
- For each of 1000 matching Reserves tuples, probe Sailors index: 1 IO each
- Total: 10 + 1000 = **1,010 IOs**

**关联知识点**：`[[Index Nested Loop Join]]` `[[Clustered Index]]` `[[Unclustered Index]]`

---

### 14. The Complete Plan Comparison / 全部计划对比

> 📑 **Slide 71**
> ![Slide 71](images/lec12/slide-71.png)

**中文解释**：
一个简单的两表查询就产生了如此多的等价计划，代价差异高达 **500倍**（从 500,500 到 1,010）！

**English**：

| # | Plan | Cost (IOs) |
|---|---|---|
| 1 | Basic page NLJ | 500,500 |
| 2 | Selection pushdown (outer) | 250,500 |
| 3 | Selection pushdown (both) | 250,500 |
| 4 | Join reordering | 6,000 |
| 5 | Materialize inner | 4,250 |
| 6 | Reorder + materialize | 4,010 |
| 7 | Sort-Merge Join | 3,540 |
| 8 | Block NLJ + materialize | 2,350 |
| 9 | Projection cascade + BNLJ | 1,500 |
| 10 | Index Nested Loop | **1,010** |

And this is still only a **subset** of all possible plans for this simple query!

**关联知识点**：`[[Query Optimization]]` `[[Cost Analysis]]`

---

## 重点难点 Key Takeaways
- Query optimization bridges **declarative SQL** to **imperative execution plans**
- The plan space is defined by **relational algebra equivalences** (logical) and **physical implementation choices**
- **Heuristics** prune the space: selection pushdown, projection pushdown, avoid Cartesian products
- **Selection pushdown to the inner loop** of a nested loop join does NOT save I/Os (still must scan the full inner table)
- **Join ordering** matters enormously — put the more selective filter on the outer relation
- **Materialization** helps when the inner loop result is small and reused many times
- **Projection cascade** can dramatically shrink intermediate results (fewer bytes per tuple → fewer pages)
- **Indexes** enable the best plans by avoiding full table scans
- Even a simple 2-table query has plans ranging from 500K to 1K IOs — a **500× difference**!

## 问题与疑惑 Questions
- [ ] When would Sort-Merge Join beat Index NLJ?
- [ ] How does the Cascades optimizer differ from System R?
- [ ] In practice, how does the optimizer decide when to materialize vs. use on-the-fly?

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
![Slide 71](images/lec12/slide-71.png)
![Slide 72](images/lec12/slide-72.png)

</details>
