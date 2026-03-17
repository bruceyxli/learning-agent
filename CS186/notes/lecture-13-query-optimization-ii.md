# Lecture 13: Relational Query Optimization II — Cost Estimation, Search, and Physical Design

> 日期: 2026-03-11 | 难度: ⭐⭐⭐⭐ | 状态: 学习中

## 概要 Summary
This lecture covers the remaining two pillars of query optimization: **cost estimation（代价估计）** — how to estimate the size and cost of intermediate results using statistics and selectivity — and the **search algorithm（搜索算法）** — the System R dynamic programming approach that efficiently finds the best plan. It also introduces **physical database design（物理数据库设计）**, including index selection strategies.

## 核心知识点 Key Concepts

### 1. System R Optimizer: Big Picture / System R 优化器全貌

> 📑 **Slides 1-6**
> ![Slide 2](images/lec13/slide-02.png)
> ![Slide 6](images/lec13/slide-06.png)

**中文解释**：
System R 优化器的三大组成部分回顾：
1. **计划空间**（已讨论）：使用启发式剪枝——只考虑左深树、避免笛卡尔积、按查询块优化
2. **代价估计**：不需要精确，只要能正确比较计划的相对代价
3. **搜索算法**：动态规划

**English**：
The System R optimizer prunes the plan space with heuristics:
- **Left-deep plans only（只考虑左深树）**: restricts search space, enables fully pipelined plans (no intermediate results written to disk)
- **Avoid Cartesian products（避免笛卡尔积）**
- **Optimize one query block at a time（逐查询块优化）**

Cost estimation doesn't need to be exact — just good enough to **compare** plans. The search uses **dynamic programming（动态规划）**.

**关联知识点**：`[[Plan Space]]` `[[Left-Deep Trees]]` `[[Dynamic Programming]]`

---

### 2. Query Blocks / 查询块

> 📑 **Slides 8-9**
> ![Slide 8](images/lec13/slide-08.png)
> ![Slide 9](images/lec13/slide-09.png)

**中文解释**：
查询被分解为**查询块（Query Block）**，每个块独立优化。一个查询块包含 SELECT-FROM-WHERE（可能加 GROUP BY / ORDER BY）。嵌套子查询是独立的块：
- 不相关子查询：计算一次
- 相关子查询：类似函数调用（但有时可以用关系代数等价"去相关化"）

对每个块，优化器考虑：
- FROM 子句中每个关系的所有访问方法
- 所有**左深连接树**（右分支始终是基表）
- 所有连接顺序和连接方法

**English**：
Queries are broken into **query blocks** — each optimized independently:

```sql
SELECT S.sname FROM Sailors S
WHERE S.age IN                    -- Outer block
  (SELECT MAX(S2.age)             -- Nested block
   FROM Sailors S2 GROUP BY S2.rating)
```

For each block, the optimizer considers:
- All relevant **access methods** for each relation in FROM
- All **left-deep join trees** (right branch = base table)
- All **join orders** and **join methods**

**关联知识点**：`[[Query Block]]` `[[Subquery Decorrelation]]`

---

### 3. Left-Deep Trees / 左深树

> 📑 **Slide 10**
> ![Slide 10](images/lec13/slide-10.png)

**中文解释**：
System R 只考虑**左深连接树（Left-Deep Join Tree）**：每个连接的右侧输入都是基表。优点：
- 大幅缩小搜索空间
- 允许生成**全流水线计划**（中间结果不需要写入临时文件）
- 注意：并非所有左深树都能完全流水线化（如 Sort-Merge Join 需要先排序）

**English**：
A **left-deep tree** has the property that the right child of every join is always a base table (or index scan). Benefits:
- Restricts search space dramatically
- Enables **fully pipelined** plans — intermediate results flow through iterators without being materialized
- Note: not all left-deep trees are fully pipelined (e.g., sort-merge join requires sorting first)

```
     ⋈              ⋈              ⋈
    / \            / \            / \
   ⋈   D         ⋈   D        C   D
  / \            / \          / \
 ⋈   C          A   B       A   B
/ \
A   B
Left-deep       Left-deep      NOT left-deep (bushy)
```

**关联知识点**：`[[Left-Deep Trees]]` `[[Pipelining]]` `[[Iterator Interface]]`

---

### 4. Physical Properties / 物理属性

> 📑 **Slide 11**
> ![Slide 11](images/lec13/slide-11.png)

**中文解释**：
两种常见的输出**物理属性**：
- **排序顺序（Sort Order）**
- **哈希分组（Hash Grouping）**

某些操作符会**产生**这些属性（如 Index Scan 产生排序、Sort 产生排序、Hash 产生分组），某些**需要**这些属性（如 Merge Join 需要排序输入），某些会**保持**这些属性（如 Merge Join 保持排序、Index NLJ 保持外层排序）。

**English**：
Two common **physical properties** of operator output:

| Property | Produced by | Required by | Preserved by |
|---|---|---|---|
| **Sort order** | Index scan, Sort | Merge Join | Merge Join, INLJ (outer) |
| **Hash grouping** | Hash | Hash Join | — |

These matter because downstream operators may benefit from (or require) sorted/grouped input, and enforcing them later is expensive.

**关联知识点**：`[[Interesting Orders]]` `[[Sort-Merge Join]]` `[[Index Scan]]`

---

### 5. Cost Estimation: Statistics & Catalogs / 代价估计：统计信息与目录

> 📑 **Slides 14-15**
> ![Slide 14](images/lec13/slide-14.png)
> ![Slide 15](images/lec13/slide-15.png)

**中文解释**：
对每个候选计划，需要估计总代价。关键挑战：必须估计每个操作的**输出大小**，因为它决定了下游操作的输入。

System R 的代价公式：`Cost = #I/O + CPU_factor × #tuples`

目录（Catalog）中存储的统计信息：

| 统计量 | 含义 |
|---|---|
| NTuples | 表中元组数（基数） |
| NPages | 表占用的磁盘页数 |
| Low/High | 列的最小/最大值 |
| NKeys | 列的不同值数量 |
| IHeight | 索引的高度 |
| INPages | 索引占用的页数 |

目录**定期更新**，不是实时的（太贵了），反正都是近似值。

**English**：
For each plan node, we need to estimate:
1. **Cost** of the operation itself (I/Os + CPU)
2. **Output size** (cardinality) — feeds into downstream cost estimation

The **catalog** stores per-table and per-index statistics. These are updated **periodically** (not continuously — too expensive, and everything is approximate anyway).

**关联知识点**：`[[Catalog Manager]]` `[[Statistics]]` `[[Cardinality Estimation]]`

---

### 6. Selectivity (Reduction Factor) / 选择率（缩减因子）

> 📑 **Slides 16-20**
> ![Slide 17](images/lec13/slide-17.png)
> ![Slide 20](images/lec13/slide-20.png)

**中文解释**：
**选择率（Selectivity / Reduction Factor）** = |output| / |input|，取值 0 到 1。

基本选择率估计（System R 方法）：

| 谓词 | 选择率 |
|---|---|
| col = value | 1 / NKeys(col) |
| col > value | (High(col) - value) / (High(col) - Low(col) + 1) |
| col1 = col2 | 1 / MAX(NKeys(col1), NKeys(col2)) |
| 无信息 | 1/10（默认假设） |

结果基数 = 最大元组数 × 所有选择率的乘积

Postgres 的默认选择率：等值 0.005，不等式 0.333，范围 0.005，LIKE 0.005

**English**：
**Selectivity** (or Reduction Factor) = |output| / |input|. Always between 0 and 1.

**System R estimates**:
- `col = value`: sel = 1/NKeys(col) — assumes uniform distribution
- `col > value`: sel = (High - value) / (High - Low + 1) — linear interpolation
- `col1 = col2` (for joins): sel = 1/MAX(NKeys(col1), NKeys(col2))
- No info available: assume **1/10** (magic number!)

**Result cardinality** = max tuples × product of all selectivities.

**例子 Example**：
The "bunny ears" example (Slide 19): 100 bunnies, 2 left-ear colors, 10 right-ear colors. P(leftEar = rightEar) = 1/MAX(2,10) = 1/10. This is because we sum over all possible matching colors, and by uniformity + independence, we get 1/MAX.

**关联知识点**：`[[Selectivity]]` `[[Reduction Factor]]` `[[Uniform Distribution Assumption]]`

---

### 7. Histograms for Better Estimation / 直方图

> 📑 **Slides 23-31**
> ![Slide 23](images/lec13/slide-23.png)
> ![Slide 29](images/lec13/slide-29.png)
> ![Slide 30](images/lec13/slide-30.png)

**中文解释**：
直方图比简单的 NKeys/Low/High 更精确。两种类型：
- **等宽直方图（Equiwidth）**：每个桶的值域范围相同
- **等深直方图（Equidepth）**：每个桶包含的记录数大致相同（更常用，10 桶等深直方图等同于十分位数）

**计算选择率的两个假设**：
1. **均匀性假设（Uniformity Assumption）**：每个桶内数据均匀分布
2. **独立性假设（Independence Assumption）**：不同列的谓词之间相互独立

**复合谓词**：
- AND: sel(p1 ∧ p2) = sel(p1) × sel(p2)
- OR: sel(p1 ∨ p2) = sel(p1) + sel(p2) - sel(p1) × sel(p2)
- NOT: sel(¬p) = 1 - sel(p)

**English**：
**Histograms** provide finer-grained statistics than simple min/max/NKeys:
- **Equiwidth**: equal value ranges per bucket
- **Equidepth**: equal record counts per bucket (preferred; 10-bucket = deciles)

**Two key assumptions**:
1. **Uniformity**: uniform distribution within each histogram bin
2. **Independence**: predicates on different columns are independent

**Example** (Slides 24-29): 100 rows. σ(p > 99) on equiwidth histogram → 50%. σ(age < 26) using uniformity within bin [25,30): 10+10+15+10+(1/5×5) = 46%.

**Conjunction**: σ(p>99 AND age<26) = 50% × 46% = 23% (independence)
**Disjunction**: σ(p>99 OR age<26) = 50% + 46% - 23% = 73%

**关联知识点**：`[[Histograms]]` `[[Equidepth Histogram]]` `[[Independence Assumption]]`

---

### 8. Join Selectivity / 连接选择率

> 📑 **Slides 32-34**
> ![Slide 33](images/lec13/slide-33.png)
> ![Slide 34](images/lec13/slide-34.png)

**中文解释**：
连接不是特殊情况！回忆代数等价：R ⋈_p S ≡ σ_p(R × S)。

所以连接选择率就是谓词 p 在笛卡尔积上的选择率。

对于 R ⋈_p σ_q(S)：
- 等价于 σ_(p∧q)(R × S)
- 总行数 = s_p × s_q × |R| × |S|

**English**：
Joins are **not** a special case for selectivity. By algebraic equivalence:
- R ⋈_p S ≡ σ_p(R × S)
- Result size = s_p × |R| × |S|

For R ⋈_p σ_q(S):
- Equivalent to σ_(p∧q)(R × S)
- Result size = s_p × s_q × |R| × |S|

Simply compute the selectivity of ALL predicates and multiply by the product of table sizes.

**关联知识点**：`[[Join Selectivity]]` `[[Cartesian Product]]` `[[Selectivity]]`

---

### 9. Cost Estimates for Single-Relation Plans / 单表计划代价估计

> 📑 **Slides 43-46**
> ![Slide 45](images/lec13/slide-45.png)
> ![Slide 46](images/lec13/slide-46.png)

**中文解释**：
单表查询（选择 + 投影 + 可能的聚合）的代价取决于访问方式：

| 访问方式 | 代价 |
|---|---|
| 主键索引匹配 | Height(I) + 1 + 1 |
| 聚簇索引匹配 | (NPages(I) + NPages(R)) × selectivity |
| 非聚簇索引匹配 | (NPages(I) + NTuples(R)) × selectivity |
| 顺序扫描 | NPages(R) |

**English**：
For single-relation plans:

| Access Method | Cost |
|---|---|
| Primary key B+ tree match | Height(I) + 1 + 1 (tree traversal + 1 data page) |
| Clustered index match | (NPages(I) + NPages(R)) × selectivity |
| Unclustered index match | (NPages(I) + NTuples(R)) × selectivity |
| Sequential file scan | NPages(R) |

**例子 Example** (Slide 46): `SELECT S.sid FROM Sailors S WHERE S.rating = 8`
- Clustered index on rating: (1/10)×(50+500) = **55 pages**
- Unclustered index on rating: (1/10)×(50+40000) = **4,005 pages**
- File scan: **500 pages** (cheaper than unclustered index!)

Key insight: an **unclustered index** can be **worse** than a file scan for low-selectivity queries!

**关联知识点**：`[[Index Scan]]` `[[Clustered Index]]` `[[Unclustered Index]]` `[[Sequential Scan]]`

---

### 10. Dynamic Programming Search Algorithm / 动态规划搜索算法

> 📑 **Slides 47-53**
> ![Slide 47](images/lec13/slide-47.png)
> ![Slide 48](images/lec13/slide-48.png)
> ![Slide 49](images/lec13/slide-49.png)
> ![Slide 52](images/lec13/slide-52.png)

**中文解释**：
System R 使用**动态规划**自底向上构建最优计划：

**最优子结构原理（Principle of Optimality）**（Bellman '57）：最优整体计划由最优子计划组成。例如，连接 A,B,C 的最优左深计划是以下三者中最好的：
- (A ⋈ B 的最优计划) ⋈ C
- (A ⋈ C 的最优计划) ⋈ B
- (B ⋈ C 的最优计划) ⋈ A

**算法**：
- Pass 1：找到每个单表的最优访问计划
- Pass 2：将 Pass 1 的最优计划与另一个表组合，找到所有 2 表连接的最优计划
- Pass i：将 Pass i-1 的最优计划与一个基表组合
- Pass N：得到最终最优计划

**关键**：对每个表子集，不仅保留总体最优计划，还保留每个**有趣顺序（Interesting Order）**的最优计划。

**DP 表结构**：

| 表子集 | 有趣顺序列 | 最优计划 | 代价 |
|---|---|---|---|
| {R, S} | <none> | hashjoin(R,S) | 1000 |
| {R, S} | <R.a, S.b> | sortmerge(R,S) | 1500 |

代价更高的 sort-merge 方案也被保留，因为排序顺序可能让全局计划更优（TINSTAFL — There Is No Such Thing As A Free Lunch!）

**English**：
The System R optimizer uses **dynamic programming** (bottom-up):

**Principle of Optimality**: The best overall plan is composed of best sub-plans. When optimizing A⋈B, we don't need to think about how it will be used when joining with C.

**Algorithm**:
- **Pass 1**: Find best plan(s) for each single table (considering all access methods)
- **Pass 2**: For each pair of tables, combine best Pass 1 plans using all join methods
- **Pass i**: Combine best (i-1)-table plans with single-table plans
- **Pass N**: Final optimal plan

**Key optimization**: For each subset of relations, retain not just the cheapest plan overall, but also the cheapest plan for each **interesting order** — an order useful for downstream operations (ORDER BY, GROUP BY, future merge joins).

**关联知识点**：`[[Dynamic Programming]]` `[[Interesting Orders]]` `[[Principle of Optimality]]`

---

### 11. Complete DP Example / 完整动态规划示例

> 📑 **Slides 54-58**
> ![Slide 54](images/lec13/slide-54.png)
> ![Slide 55](images/lec13/slide-55.png)
> ![Slide 56](images/lec13/slide-56.png)

**中文解释**：
示例查询：
```sql
SELECT S.sid, COUNT(*) AS number
FROM Sailors S, Reserves R, Boats B
WHERE S.sid = R.sid AND R.bid = B.bid AND B.color = 'red'
GROUP BY S.sid
```

可用索引：Sailors 上 B+ tree on sid; Reserves 上聚簇 B+ tree on bid, B+ tree on sid; Boats 上 B+ tree on color

**Pass 1**：每个表的最优访问计划（包括有趣顺序）
- Sailors: filescan, B-tree on sid (interesting order: sid)
- Reserves: filescan, B-tree on bid (interesting: bid), B-tree on sid (interesting: sid)
- Boats: B-tree on color (color 不是有趣顺序)

**Pass 2**：对每个 Pass 1 计划 × 每个未加入的表 × 每个访问方法 × 每个连接方法 → 生成 2 表计划，保留每对表的最优计划

**Pass 3**：用 Pass 2 计划作外层，加入第三个表。然后加上 GROUP BY（如果已经按 sid 排序则免费，否则需要额外排序）。

**English**：
**Pass 1** results for 3-table query (Sailors, Reserves, Boats):

| Subset | Interesting Order | Best Plan |
|---|---|---|
| {Sailors} | n/a | filescan |
| {Sailors} | (sid) | B-tree on sid |
| {Reserves} | n/a | filescan |
| {Reserves} | (bid) | B-tree on bid |
| {Reserves} | (sid) | B-tree on sid |
| {Boats} | n/a | B-tree on color |

**Pass 2**: Combine each Pass 1 plan with each remaining table using all join methods. Only keep cheapest plan per (pair, order). Avoid Cartesian products: only join tables that share a join predicate.

**Pass 3**: Join 2-table results with remaining table. Add GROUP BY cost (free if already sorted on sid!).

**关联知识点**：`[[Dynamic Programming]]` `[[Access Methods]]` `[[Join Enumeration]]`

---

### 12. Physical Database Design / 物理数据库设计

> 📑 **Slides 64-73**
> ![Slide 65](images/lec13/slide-65.png)
> ![Slide 68](images/lec13/slide-68.png)
> ![Slide 70](images/lec13/slide-70.png)

**中文解释**：
查询优化器尽力利用索引和聚簇，但**数据库管理员（DBA）**需要做好物理设计。

**索引选择（Index Selection）**的贪心方法：
1. 考虑最重要的查询
2. 看当前索引下的最优计划
3. 判断添加新索引是否能带来更好的计划
4. 考虑索引对更新操作的影响（索引加速查询但减慢更新）

**索引选择要点**：
- WHERE 子句中的属性是索引候选
- **范围条件**对聚簇敏感（需要聚簇索引），**精确匹配**不需要（除非大量重复值）
- 每个关系只能有**一个聚簇索引**
- 选择能惠及多个查询的索引

**English**：
The **DBA** must set up physical design well. Key decision: **which indexes to create**.

**Greedy approach to index selection**:
1. Consider most important queries
2. Check best plan with current indexes
3. See if an additional index enables a better plan
4. Consider impact on updates (indexes speed reads, slow writes)

**Key considerations**:
- WHERE-clause attributes are index candidates
- Range conditions benefit from **clustering**; exact-match less so (unless many duplicates)
- **Only one clustered index per relation** — choose wisely!
- Prefer indexes that benefit **many queries**

**例子 Example** (Slides 69-71):
```sql
SELECT E.ename, D.mgr FROM Emp E, Dept D
WHERE E.dno = D.dno AND D.dname = 'Toy'
```
- B+ tree on D.dname → supports 'Toy' selection
- B+ tree on E.dno → enables index nested loop join
- But if E.age index already exists and query includes `E.age = 25`, the E.dno index becomes less valuable

**关联知识点**：`[[Index Selection]]` `[[Clustered Index]]` `[[Physical Design]]`

---

### 13. Query Tuning / 查询调优

> 📑 **Slides 72-73**
> ![Slide 73](images/lec13/slide-73.png)

**中文解释**：
**自动索引顾问（Index Wizard）**：现代 RDBMS 可以基于查询工作负载自动推荐索引。

如果查询比预期慢：
- 检查索引是否需要重新聚簇、统计信息是否过期
- 使用 `EXPLAIN` 命令检查执行计划
- 优化器常见弱点：NULL 选择率估计差、算术/字符串表达式估计差、OR 条件、复杂子查询、大查询代价估计失败

**English**：
Modern RDBMS have **automated index advisors** that train on query workloads and use optimizer cost metrics.

**When queries run slow**, check:
- Index re-clustering needed? Statistics stale?
- Use `SQL EXPLAIN` to inspect the actual plan
- Common optimizer weak spots: NULL values, arithmetic/string expressions, OR conditions, complex subqueries, large query cost estimation failures

**关联知识点**：`[[EXPLAIN]]` `[[Index Tuning]]` `[[Query Performance]]`

---

## 重点难点 Key Takeaways
- **Cost estimation** uses catalog statistics (NTuples, NPages, NKeys, Low/High) and selectivity formulas
- **Selectivity** = |output|/|input|; for col=value it's 1/NKeys(col); for col1=col2 (joins) it's 1/MAX(NKeys(col1), NKeys(col2))
- **Two key assumptions**: uniformity within histogram bins, independence between predicates
- **Histograms** (especially equidepth) provide much better estimates than simple statistics
- **Conjunction**: multiply selectivities. **Disjunction**: add then subtract product (inclusion-exclusion)
- Joins are NOT special: join selectivity is just the selectivity of the join predicate over the cross-product
- **Dynamic programming** builds optimal plans bottom-up, exploiting the **principle of optimality**
- Retain cheapest plan per **interesting order** (not just overall cheapest) to enable globally optimal plans
- **Unclustered index** can be WORSE than sequential scan for low-selectivity queries
- Each relation can have only **one clustered index** — choose it based on the most important queries
- Despite pruning, System R DP is **exponential** in the number of tables

## 问题与疑惑 Questions
- [ ] How do modern optimizers handle correlated subqueries?
- [ ] When does the independence assumption fail badly in practice?
- [ ] How do "adaptive" optimizers (like Eddies) differ from System R?
- [ ] What are the trade-offs between System R DP and Cascades-style top-down optimization?

---

<details>
<summary>📎 完整 Slides 参考 / Full Slides Reference</summary>

![Slide 1](images/lec13/slide-01.png)
![Slide 2](images/lec13/slide-02.png)
![Slide 3](images/lec13/slide-03.png)
![Slide 4](images/lec13/slide-04.png)
![Slide 5](images/lec13/slide-05.png)
![Slide 6](images/lec13/slide-06.png)
![Slide 7](images/lec13/slide-07.png)
![Slide 8](images/lec13/slide-08.png)
![Slide 9](images/lec13/slide-09.png)
![Slide 10](images/lec13/slide-10.png)
![Slide 11](images/lec13/slide-11.png)
![Slide 12](images/lec13/slide-12.png)
![Slide 13](images/lec13/slide-13.png)
![Slide 14](images/lec13/slide-14.png)
![Slide 15](images/lec13/slide-15.png)
![Slide 16](images/lec13/slide-16.png)
![Slide 17](images/lec13/slide-17.png)
![Slide 18](images/lec13/slide-18.png)
![Slide 19](images/lec13/slide-19.png)
![Slide 20](images/lec13/slide-20.png)
![Slide 21](images/lec13/slide-21.png)
![Slide 22](images/lec13/slide-22.png)
![Slide 23](images/lec13/slide-23.png)
![Slide 24](images/lec13/slide-24.png)
![Slide 25](images/lec13/slide-25.png)
![Slide 26](images/lec13/slide-26.png)
![Slide 27](images/lec13/slide-27.png)
![Slide 28](images/lec13/slide-28.png)
![Slide 29](images/lec13/slide-29.png)
![Slide 30](images/lec13/slide-30.png)
![Slide 31](images/lec13/slide-31.png)
![Slide 32](images/lec13/slide-32.png)
![Slide 33](images/lec13/slide-33.png)
![Slide 34](images/lec13/slide-34.png)
![Slide 35](images/lec13/slide-35.png)
![Slide 36](images/lec13/slide-36.png)
![Slide 37](images/lec13/slide-37.png)
![Slide 38](images/lec13/slide-38.png)
![Slide 39](images/lec13/slide-39.png)
![Slide 40](images/lec13/slide-40.png)
![Slide 41](images/lec13/slide-41.png)
![Slide 42](images/lec13/slide-42.png)
![Slide 43](images/lec13/slide-43.png)
![Slide 44](images/lec13/slide-44.png)
![Slide 45](images/lec13/slide-45.png)
![Slide 46](images/lec13/slide-46.png)
![Slide 47](images/lec13/slide-47.png)
![Slide 48](images/lec13/slide-48.png)
![Slide 49](images/lec13/slide-49.png)
![Slide 50](images/lec13/slide-50.png)
![Slide 51](images/lec13/slide-51.png)
![Slide 52](images/lec13/slide-52.png)
![Slide 53](images/lec13/slide-53.png)
![Slide 54](images/lec13/slide-54.png)
![Slide 55](images/lec13/slide-55.png)
![Slide 56](images/lec13/slide-56.png)
![Slide 57](images/lec13/slide-57.png)
![Slide 58](images/lec13/slide-58.png)
![Slide 59](images/lec13/slide-59.png)
![Slide 60](images/lec13/slide-60.png)
![Slide 61](images/lec13/slide-61.png)
![Slide 62](images/lec13/slide-62.png)
![Slide 63](images/lec13/slide-63.png)
![Slide 64](images/lec13/slide-64.png)
![Slide 65](images/lec13/slide-65.png)
![Slide 66](images/lec13/slide-66.png)
![Slide 67](images/lec13/slide-67.png)
![Slide 68](images/lec13/slide-68.png)
![Slide 69](images/lec13/slide-69.png)
![Slide 70](images/lec13/slide-70.png)
![Slide 71](images/lec13/slide-71.png)
![Slide 72](images/lec13/slide-72.png)
![Slide 73](images/lec13/slide-73.png)
![Slide 74](images/lec13/slide-74.png)
![Slide 75](images/lec13/slide-75.png)
![Slide 76](images/lec13/slide-76.png)
![Slide 77](images/lec13/slide-77.png)

</details>
