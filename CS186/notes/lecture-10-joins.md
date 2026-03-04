# Lecture 10: Join Algorithms

> 日期: 2026-03-03 | 难度: ⭐⭐⭐⭐ | 状态: 学习中

## 概要 Summary
This lecture covers the major **join algorithms** used in database systems: Simple Nested Loop Join, Page Nested Loop Join, Block Nested Loop Join, Index Nested Loop Join, Sort-Merge Join, and Grace Hash Join. The theme is that **no single algorithm wins in all cases** — the best choice depends on table sizes, available buffer pages, existing indexes, and whether the output needs to be sorted. We count cost in **I/Os** (disk page reads/writes), ignoring the write cost of the output since it is the same across all approaches.

## 核心知识点 Key Concepts

### 1. Schema, Cost Notation & Overview / 代价记号与概述

> 📑 **Slides 1-4**
> ![Slide 1](images/lec10/slide-01.png)
> ![Slide 2](images/lec10/slide-02.png)
> ![Slide 3](images/lec10/slide-03.png)
> ![Slide 4](images/lec10/slide-04.png)

**中文解释**：
本节课位于 DBMS 架构中的 **查询解析与优化（Query Parsing & Optimization）** 和 **关系运算符（Relational Operators）** 层。在学习了排序和哈希之后，我们将学习不同的连接算法（join algorithms）。

代价记号（Cost Notation）：
- `[R]`：存储关系 R 所需的 **页数**（number of pages）
- `p_R`：关系 R 每页的 **记录数**（records per page）
- `|R|`：关系 R 的 **基数**（cardinality，总记录数），`|R| = p_R * [R]`

运行示例中使用两个表：
- **Reserves**(sid, bid, day, rname): `[R]=1000, p_R=100, |R|=100,000`
- **Sailors**(sid, sname, rating, age): `[S]=500, p_S=80, |S|=40,000`

我们将忽略输出的写代价，因为它在所有方法中相同，且输出通常直接流式传递给下游运算符。

**English**：
This lecture sits at the Query Parsing & Optimization / Relational Operators layer in the DBMS architecture. Having covered sorting and hashing, we now study different join algorithms.

Cost notation:
- `[R]`: number of **pages** to store relation R
- `p_R`: number of **records per page** of R
- `|R|`: **cardinality** (total number of records) of R, where `|R| = p_R * [R]`

Running example:
- **Reserves**(sid, bid, day, rname): `[R]=1000, p_R=100, |R|=100,000`
- **Sailors**(sid, sname, rating, age): `[S]=500, p_S=80, |S|=40,000`

We ignore the write cost of the output (same across all approaches; tuples are often streamed to subsequent operators rather than written to disk).

**关联知识点**：`[[DBMS Architecture]]` `[[External Sorting]]` `[[Hashing]]`

---

### 2. Simple Nested Loop Join (SNLJ) / 简单嵌套循环连接

> 📑 **Slides 5-9**
> ![Slide 5](images/lec10/slide-05.png)
> ![Slide 8](images/lec10/slide-08.png)
> ![Slide 9](images/lec10/slide-09.png)

**中文解释**：
**简单嵌套循环连接（Simple Nested Loop Join）** 是最基本的连接算法，以 **记录** 为单位进行迭代：

```
foreach record r in R do          -- 外层关系（outer relation）
    foreach record s in S do      -- 内层关系（inner relation）
        if θ(r, s) then add <r, s> to result
```

代价分析：
- 对于 R 中的每条记录，需要扫描整个 S
- 代价 = `[R] + |R| * [S]` = 1000 + 100,000 * 500 = **50,001,000 I/Os**

这个代价非常高！因为我们以记录为单位操作，每条 R 记录都要扫描整个 S，非常浪费 I/O。

**English**：
**Simple Nested Loop Join** is the most naive join algorithm, iterating at the **record** granularity:

```
foreach record r in R do          -- outer relation
    foreach record s in S do      -- inner relation
        if θ(r, s) then add <r, s> to result
```

Cost analysis:
- For each record in R, we scan all of S
- Cost = `[R] + |R| * [S]` = 1000 + 100,000 * 500 = **~50,001,000 I/Os**

This is extremely expensive because we operate at record granularity — each R record triggers a full scan of S.

**关联知识点**：`[[Page Nested Loop Join]]` `[[Buffer Management]]`

---

### 3. Changing the Join Order / 改变连接顺序

> 📑 **Slides 10-16**
> ![Slide 10](images/lec10/slide-10.png)
> ![Slide 15](images/lec10/slide-15.png)
> ![Slide 16](images/lec10/slide-16.png)

**中文解释**：
如果我们交换内外关系的顺序（让 S 做外层，R 做内层）：

```
foreach record s in S do
    foreach record r in R do
        if θ(r, s) then add <r, s> to result
```

代价 = `[S] + |S| * [R]` = 500 + 40,000 * 1000 = **40,000,500 I/Os**

虽然比之前的 50M 少了约 10M，但仍然非常昂贵。**关键结论：连接顺序很重要！** 应该让 **较小的关系做外层**（outer relation）。

**English**：
If we swap the join order (S as outer, R as inner):

Cost = `[S] + |S| * [R]` = 500 + 40,000 * 1000 = **~40,000,500 I/Os**

This is ~10M fewer I/Os than before, but still extremely expensive. **Key insight: join order matters!** Put the **smaller relation as the outer** relation.

Can we improve even more? Yes — by operating at the granularity of **pages** instead of records.

**关联知识点**：`[[Simple Nested Loop Join]]` `[[Query Optimization]]`

---

### 4. Page Nested Loop Join (PNLJ) / 页嵌套循环连接

> 📑 **Slides 17-22**
> ![Slide 17](images/lec10/slide-17.png)
> ![Slide 18](images/lec10/slide-18.png)
> ![Slide 22](images/lec10/slide-22.png)

**中文解释**：
**页嵌套循环连接（Page Nested Loop Join）** 的核心思想：之前的算法在 I/O 方面效率低下，因为以记录为单位操作。改为以 **页** 为单位：

```
for each rpage in R:
    for each spage in S:
        for each rtuple in rpage:
            for each stuple in spage:
                if θ(rtuple, stuple):
                    add <rtuple, stuple> to result buffer
```

代价 = 扫描 R 一次 + 每页 R 扫描 S 一次 = `[R] + [R] * [S]`
= 1000 + 1000 * 500 = **501,000 I/Os**

相比 SNLJ 的 ~50M，改进约 100 倍！只需要 **3 个缓冲页**：1 页给 R，1 页给 S，1 页给输出。

**English**：
**Page Nested Loop Join** improves on SNLJ by operating at the granularity of **pages** instead of records:

```
for each rpage in R:
    for each spage in S:
        for each rtuple in rpage:
            for each stuple in spage:
                if θ(rtuple, stuple):
                    add <rtuple, stuple> to result buffer
```

Cost = Scan R once + scan S per page of R = `[R] + [R] * [S]`
= 1000 + 1000 * 500 = **501,000 I/Os**

This is ~100x better than SNLJ (~50M)! Only needs **3 buffer pages**: 1 for R, 1 for S, 1 for output.

Q: Can we improve this further?

**关联知识点**：`[[Simple Nested Loop Join]]` `[[Block Nested Loop Join]]`

---

### 5. Block Nested Loop Join (BNLJ) / 块嵌套循环连接

> 📑 **Slides 23-28**
> ![Slide 23](images/lec10/slide-23.png)
> ![Slide 25](images/lec10/slide-25.png)
> ![Slide 26](images/lec10/slide-26.png)
> ![Slide 28](images/lec10/slide-28.png)

**中文解释**：
**块嵌套循环连接（Block Nested Loop Join）** 进一步扩展了页嵌套循环的思想：不是每次只加载 R 的 1 页，而是一次加载 R 的 **一个块（block/chunk）**，即 **B-2 页**（B 是总缓冲页数，保留 1 页给 S，1 页给输出）。

```
for each rchunk of B-2 pages of R:
    for each spage of S:
        for all matching tuples in spage and rchunk:
            add <rtuple, stuple> to result buffer
```

代价 = `[R] + ⌈[R]/(B-2)⌉ * [S]`

对于 B=102：
= 1000 + ⌈1000/100⌉ * 500 = 1000 + 10 * 500 = **6,000 I/Os**

这比 PNLJ 的 501,000 好了约 **100 倍**！

关键思想：充分利用缓冲区内存，一次尽可能多地加载外层关系的页面，减少内层关系的扫描次数。

**English**：
**Block Nested Loop Join** extends the page-level idea further: instead of loading just 1 page of R at a time, load a **chunk of B-2 pages** of R (B = total buffer pages, reserving 1 page for S and 1 for output).

```
for each rchunk of B-2 pages of R:
    for each spage of S:
        for all matching tuples in spage and rchunk:
            add <rtuple, stuple> to result buffer
```

Cost = `[R] + ⌈[R]/(B-2)⌉ * [S]`

For B=102:
= 1000 + ⌈1000/100⌉ * 500 = 1000 + 10 * 500 = **6,000 I/Os**

This is ~100x better than PNLJ (501,000)!

**Key insight**: maximize the use of buffer memory by loading as many outer pages as possible, reducing the number of inner scans.

**关联知识点**：`[[Page Nested Loop Join]]` `[[Buffer Management]]`

---

### 6. Index Nested Loop Join (INLJ) / 索引嵌套循环连接

> 📑 **Slides 29-30**
> ![Slide 29](images/lec10/slide-29.png)
> ![Slide 30](images/lec10/slide-30.png)

**中文解释**：
当连接条件是 **等值连接（equi-join）**（如 `r.sid = s.sid`），且内层关系上有 **索引** 时，可以使用 **索引嵌套循环连接**：

```
for each tuple r in R:
    for each tuple s in S where r_i == s_j:   // 通过索引查找
        add <r, s> to result buffer
```

代价 = `[R] + |R| * (cost to find matching S tuples)`

查找匹配 S 元组的代价取决于索引类型：
- **Alt. 1（数据记录即索引）**：树遍历代价（通常 2-4 I/Os）
- **Alt. 2 或 3**：
  - 查找 RID(s)：通常 2-4 I/Os（B+ 树）
  - 获取实际记录：
    - **聚集索引（Clustered Index）**：每 **页** 匹配的 S 元组 1 I/O
    - **非聚集索引（Unclustered Index）**：每个匹配的 S **元组** 最多 1 I/O

**English**：
When the join predicate is an **equi-join** (e.g., `r.sid = s.sid`) and there is an **index** on the inner relation, we can use **Index Nested Loop Join**:

```
for each tuple r in R:
    for each tuple s in S where r_i == s_j:   // via index lookup
        add <r, s> to result buffer
```

Cost = `[R] + |R| * (cost to find matching S tuples)`

The lookup cost depends on the index type:
- **Alt. 1 (data records as index entries)**: cost to traverse tree (typically 2-4 IOs)
- **Alt. 2 or 3**:
  - Cost to lookup RID(s): typically 2-4 IOs for B+ Tree
  - Cost to retrieve records from RID(s):
    - **Clustered index**: 1 I/O per **page** of matching S tuples
    - **Unclustered index**: up to 1 I/O per matching S **tuple**

**关联知识点**：`[[B+ Tree Index]]` `[[Clustered vs Unclustered]]` `[[Equi-Join]]`

---

### 7. Sort-Merge Join (SMJ) / 排序归并连接

> 📑 **Slides 52-117**
> ![Slide 52](images/lec10/slide-52.png)
> ![Slide 55](images/lec10/slide-55.png)
> ![Slide 30](images/lec10/slide-30.png)
> ![Slide 34](images/lec10/slide-34.png)
> ![Slide 39](images/lec10/slide-39.png)
> ![Slide 45](images/lec10/slide-45.png)
> ![Slide 117](images/lec10/slide-117.png)

**中文解释**：
**排序归并连接（Sort-Merge Join）** 要求 **等值连接谓词**（equi-joins 和 natural joins），输出按连接属性 **排序**。

两个阶段：
1. **排序阶段（Sort）**：分别对 R 和 S 按连接键排序（如果还没排好的话，可以利用已有的索引排序）
2. **归并阶段（Merge/Join）**：同时扫描两个排好序的关系，输出匹配的元组

归并阶段的关键概念 — **mark 指针**：
- R 是 "outer loop"，向前推进；S 是 "inner loop"，向前推进并回退到 mark
- 当 `r < s` 时：推进 r
- 当 `r > s` 时：推进 s
- 当 `r == s` 时：记录当前 S 位置为 mark，输出 `<r, s>`，推进 s
- 当 `r != s`（匹配块结束）：将 s 回退到 mark，推进 r，重置 mark

这确保 R 中相同键值的所有元组都能与 S 中对应块中的所有元组匹配（产生笛卡尔积）。

**伪代码**：
```
do {
    if (!mark) {
        while (r < s) { advance r }
        while (r > s) { advance s }
        mark = s           // mark start of "block" in S
    }
    if (r == s) {
        result = <r, s>
        advance s
        return result
    }
    else {
        reset s to mark
        advance r
        mark = NULL
    }
}
```

**English**：
**Sort-Merge Join** requires an **equality predicate** (equi-joins & natural joins). The output is **sorted** on the join attribute.

Two stages:
1. **Sort phase**: Sort R and S on the join key (input might already be sorted from an earlier sort/merge or index scan)
2. **Merge/Join phase**: Scan both sorted relations simultaneously, emit matching tuples

Key concept in the merge phase -- the **mark pointer**:
- R is the "outer loop" (advances forward), S is the "inner loop" (advances forward + back-tracks to mark)
- `r < s`: advance r
- `r > s`: advance s
- `r == s`: set mark = s, emit `<r, s>`, advance s
- `r != s` (end of matching block): reset s to mark, advance r, mark = NULL

This ensures all tuples in R with the same key get matched with all tuples in S with that key (cross product within matching groups).

**例子 Example**：

Sailors (sorted by sid):

| sid | sname |
|-----|-------|
| 22 | dustin |
| 28 | yuppy |
| 31 | lubber |
| 31 | lubber2 |
| 44 | guppy |
| 58 | rusty |

Reserves (sorted by sid):

| sid | bid |
|-----|-----|
| 28 | 103 |
| 28 | 104 |
| 31 | 101 |
| 31 | 102 |
| 42 | 142 |
| 58 | 107 |

Result: (28, yuppy, 103), (28, yuppy, 104), (31, lubber, 101), (31, lubber, 102), (31, lubber2, 101), (31, lubber2, 102), (58, rusty, 107)

Notice sid=31 has 2 sailors x 2 reserves = 4 output tuples (cross product within the matching group).

**关联知识点**：`[[External Sort]]` `[[Merge Phase]]` `[[Equi-Join]]`

---

### 8. Cost of Sort-Merge Join / 排序归并连接的代价

> 📑 **Slide 117**
> ![Slide 117](images/lec10/slide-117.png)

**中文解释**：
排序归并连接的代价：

- **排序阶段**：Sort R + Sort S（使用外部排序的代价）
- **归并阶段**：`[R] + [S]`（最好情况，每个关系扫描一次）
  - 最坏情况下，最后一项可能是 `|R| * [S]`（所有键相同），但这极不可能

**最好情况总代价** = Sort R + Sort S + `[R] + [S]`

如果 B > sqrt(max([R], [S]))，则 R 和 S 都可以在 2 趟内排好：
- 最好情况代价 = `4*[R] + 4*[S] + [R] + [S]` = 4*1000 + 4*500 + 1000 + 500 = **7,500 I/Os**

对于 B=102，这比 BNLJ 的 6,000 稍多一些，但 SMJ 产生 **排好序的输出**！

**English**：
Sort-Merge Join cost:

- **Sort phase**: Sort R + Sort S (using external sort cost)
- **Merge phase**: `[R] + [S]` (best case: one scan through each)
  - Worst case: last term could be `|R| * [S]` (all keys identical), but very unlikely

**Best case total cost** = Sort R + Sort S + `[R] + [S]`

If B > sqrt(max([R], [S])), both R and S can be sorted in 2 passes:
- Best case cost = `4*[R] + 4*[S] + [R] + [S]` = 4*1000 + 4*500 + 1000 + 500 = **7,500 I/Os**

For B=102, this is slightly more than BNLJ (6,000), but SMJ produces **sorted output** -- which may save costs downstream!

**关联知识点**：`[[External Sort]]` `[[Block Nested Loop Join]]`

---

### 9. Sort First vs Join First — Operator Order Matters / 排序优先 vs 连接优先

> 📑 **Slides 118-120**
> ![Slide 118](images/lec10/slide-118.png)
> ![Slide 119](images/lec10/slide-119.png)
> ![Slide 120](images/lec10/slide-120.png)

**中文解释**：
考虑一个需要连接后排序的查询：
```sql
SELECT sid, bid, sname, rname
FROM R, S
WHERE R.sid = S.sid
ORDER BY sid
```

**方案 1：先排序再连接（Sort-Merge Join）**
- Sort R: 2 * [R] * 2 = 4000
- Sort S: 2 * [S] * 2 = 2000
- R + S = 1500
- 总计 = **7,500 I/Os**

**方案 2：先连接再排序（Block NLJ + Sort）**
- Block NLJ: [S] + ⌈[S]/(B-2)⌉ * [R] = 5,500
- Sort output: 4 * [R]（假设每个 reservation 恰好匹配一个 sailor，输出有 |R| 条）= 4,000
- 总计 = **9,500 I/Os**

结论：**运算符顺序很重要**！SMJ 一举两得：既完成了连接又完成了排序。

**English**：
Consider a query that needs a join followed by a sort. Comparing:

**Option 1: Sort-Merge Join** (sort first, join later — output already sorted)
- Sort R + Sort S + merge = 4000 + 2000 + 1500 = **7,500 I/Os**

**Option 2: Block NLJ + Sort afterward**
- Block NLJ = 5,500
- Sort the output = 4,000
- Total = **9,500 I/Os**

Takeaway: **Operator order matters!** SMJ kills two birds with one stone — it joins AND sorts simultaneously.

**关联知识点**：`[[Query Optimization]]` `[[Sort-Merge Join]]`

---

### 10. Hash-Based Joins — Decomposing with Hash Functions / 基于哈希的连接

> 📑 **Slides 123-127**
> ![Slide 123](images/lec10/slide-123.png)
> ![Slide 125](images/lec10/slide-125.png)
> ![Slide 126](images/lec10/slide-126.png)
> ![Slide 127](images/lec10/slide-127.png)

**中文解释**：
哈希连接的核心思想基于一个重要性质：等值连接可以 **分解** 为多个较小的 "部分连接"。

例如：
```sql
SELECT * FROM R JOIN S ON r.sid = s.sid
WHERE r.sid = 4 OR r.sid = 6
```
等价于：
```sql
(SELECT * FROM R JOIN S ON r.sid = s.sid WHERE r.sid = 4)
UNION ALL
(SELECT * FROM R JOIN S ON r.sid = s.sid WHERE r.sid = 6)
```

推广到哈希：用哈希函数 `h(join_key)` 将 R 和 S 分区，然后只需在 **同一分区内** 做连接。如果两个元组能匹配，它们一定在同一个分区中！

**English**：
The key insight behind hash joins is that an equi-join can be **decomposed** into smaller "partial joins."

Using a hash function `h(join_key)`, we can partition both R and S, then only join tuples **within the same partition**. If two tuples match on the join key, they must hash to the same partition!

```sql
SELECT * FROM R AS r JOIN S AS s ON r.sid = s.sid
-- can be partitioned as:
WHERE hash(r.sid) = 1  UNION ALL  WHERE hash(r.sid) = 2  UNION ALL ...
```

Just pick a hash function so that each partition fits in memory!

**关联知识点**：`[[Hashing]]` `[[Equi-Join]]` `[[Grace Hash Join]]`

---

### 11. Grace Hash Join / Grace 哈希连接

> 📑 **Slides 127-159**
> ![Slide 127](images/lec10/slide-127.png)
> ![Slide 130](images/lec10/slide-130.png)
> ![Slide 135](images/lec10/slide-135.png)
> ![Slide 140](images/lec10/slide-140.png)
> ![Slide 145](images/lec10/slide-145.png)
> ![Slide 150](images/lec10/slide-150.png)
> ![Slide 155](images/lec10/slide-155.png)
> ![Slide 158](images/lec10/slide-158.png)

**中文解释**：
**Grace Hash Join**（以东京大学的 GRACE 数据库机器命名）是一种两阶段的哈希连接算法，要求 **等值连接** 谓词。

**阶段 1：分区（Partition）** — 使用哈希函数 `h_p`
1. 使用 1 个输入缓冲页 + B-1 个输出缓冲页
2. 逐页读取 R 的每条记录，用 `h_p(join_key)` 将其分配到 B-1 个分区之一
3. 当输出缓冲页满时，将其写回磁盘
4. 对 S 执行同样的操作
5. 关键：**同一个 join key 值的 R 和 S 记录一定在同一分区号中**

分区后磁盘上有 B-1 个 R 分区和 B-1 个 S 分区。每个分区大小约为 `[R]/(B-1)` 或 `[S]/(B-1)`。

**阶段 2：构建与探测（Build & Probe）** — 使用 **不同的** 哈希函数 `h_r`
对于每对对应的分区 (R_i, S_i)：
1. **Build**：读取 R_i 的所有页面，用 `h_r` 构建内存中的哈希表（使用 B-2 页）
2. **Probe**：逐页读取 S_i，对每条记录用 `h_r` 在哈希表中查找匹配，输出结果

要求：每个 R 的 **分区** 必须能放入 B-2 页内存。

**注意**：
- 必须使用 **两个不同的哈希函数**（`h_p` 用于分区，`h_r` 用于构建哈希表），否则所有键会映射到同一个桶
- 该算法对 **数据倾斜（key skew）** 敏感 — 如果某个键值非常多，对应的分区可能很大
- 每个分区可以放在不同的磁盘甚至不同的机器上（适合并行化）
- R 是 **构建关系（building relation）**，S 是 **探测关系（probing relation）**
- S 的分区可以任意大（流式处理），但 R 的分区必须 fit in memory

**English**：
**Grace Hash Join** (named after the GRACE database machine at University of Tokyo) is a two-phase hash join requiring an **equality predicate**.

**Phase 1: Partition** — using hash function `h_p`
1. Use 1 input buffer + B-1 output buffers
2. Read each record of R, hash with `h_p(join_key)` to assign to one of B-1 partitions
3. When an output buffer fills, flush it to disk
4. Do the same for S
5. Key property: **R records and S records with the same join key end up in the same partition number**

After partitioning: B-1 partitions of R and B-1 partitions of S on disk. Each partition is ~`[R]/(B-1)` or ~`[S]/(B-1)` pages.

**Phase 2: Build & Probe** — using a **different** hash function `h_r`
For each pair of corresponding partitions (R_i, S_i):
1. **Build**: Read all pages of R_i, build an in-memory hash table using `h_r` (using B-2 pages)
2. **Probe**: Read S_i page by page, for each record look up matches in the hash table using `h_r`, emit results

Requirement: each **partition of R** must fit in B-2 pages of memory.

**Important notes**:
- Must use **two different hash functions** (`h_p` for partitioning, `h_r` for building) — otherwise all keys map to the same bucket
- Sensitive to **key skew** — if one key value is very common, its partition may be large
- Each partition can reside on a different disk or machine (good for parallelism)
- R is the **building relation**, S is the **probing relation**
- S partitions stream through (can be arbitrarily big), but R partitions must fit in memory

**关联知识点**：`[[Hashing]]` `[[Partitioning]]` `[[Naive Hash Join]]`

---

### 12. Cost of Grace Hash Join / Grace 哈希连接的代价

> 📑 **Slides 158-159**
> ![Slide 158](images/lec10/slide-158.png)
> ![Slide 159](images/lec10/slide-159.png)

**中文解释**：
Grace Hash Join 的代价分析：

**分区阶段**：读取 R 和 S，写出到分区
- 代价 = `2 * ([R] + [S])` I/Os（读一次 + 写一次）

**构建与探测阶段**：读取所有分区（不写输出到磁盘）
- 代价 = `[R] + [S]` I/Os

**总代价** = `3 * ([R] + [S])`
= 3 * (1000 + 500) = **4,500 I/Os**

这是目前我们见过的最优的连接算法（对于这个具体例子）！

**内存要求**：B > sqrt([R])（假设 R 是较小的关系），这样每个 R 的分区才能 fit in B-2 页内存。如果 R 能整个放入 B 页内存，则可以直接用 Naive Hash Join（代价只有 `[R] + [S]`）。

**English**：
Grace Hash Join cost analysis:

**Partitioning phase**: read R and S, write out to partitions
- Cost = `2 * ([R] + [S])` I/Os (one read + one write)

**Build & Probe phase**: read all partitions (don't write output to disk)
- Cost = `[R] + [S]` I/Os

**Total cost** = `3 * ([R] + [S])`
= 3 * (1000 + 500) = **4,500 I/Os**

This is the best join algorithm we've seen so far (for this specific example)!

**Memory requirement**: B > sqrt([R]) (assuming R is the smaller relation), so each partition of R fits in B-2 pages. If R fits entirely in B pages of memory, you can use Naive Hash Join (cost = just `[R] + [S]`).

**关联知识点**：`[[Sort-Merge Join]]` `[[Block Nested Loop Join]]`

---

### 13. Hash Join vs Sort-Merge Join / 哈希连接与排序归并连接的对比

> 📑 **Slide 161**
> ![Slide 161](images/lec10/slide-161.png)

**中文解释**：
**排序的优势**：
- 如果输入已经排好序，或者需要输出排好序的结果
- 不受 **数据倾斜（data skew）** 或坏哈希函数的影响

**哈希的优势**：
- 对于连接操作，趟数取决于 **较小关系** 的大小
  - 例如：如果较小关系 < B 页，naive/hybrid hashing 效果很好
- 如果输入已经哈希好了，或者需要输出哈希好的结果

**English**：
**Sorting pros**:
- Good if input already sorted, or need output sorted
- Not sensitive to data skew or bad hash functions

**Hashing pros**:
- For join: number of passes depends on size of the **smaller relation**
  - E.g., if smaller relation is < B, naive/hybrid hashing is great
- Good if input already hashed, or need output hashed

**关联知识点**：`[[External Sort]]` `[[Hashing]]`

---

### 14. Summary & Recap / 总结回顾

> 📑 **Slides 121-122, 160**
> ![Slide 121](images/lec10/slide-121.png)
> ![Slide 160](images/lec10/slide-160.png)

**中文解释**：

| 算法 | 代价公式 | 示例代价 | 要求 |
|------|---------|---------|------|
| **Simple NLJ** | `[R] + |R|*[S]` | ~50,001,000 | 任意 θ |
| **Page NLJ** | `[R] + [R]*[S]` | 501,000 | 任意 θ |
| **Block NLJ** | `[R] + ⌈[R]/(B-2)⌉*[S]` | 6,000 | 任意 θ |
| **Index NLJ** | `[R] + |R|*(index lookup cost)` | varies | 等值连接 + 索引 |
| **Sort-Merge Join** | `Sort R + Sort S + [R]+[S]` | 7,500 | 等值连接 |
| **Grace Hash Join** | `3*([R]+[S])` | 4,500 | 等值连接 |

关键要点：
- **Nested Loop Joins**：适用于任意连接条件 θ；确保利用内存块（block）；**关系顺序很重要**
- **Index NLJ**：适用于等值连接；需要内层关系有索引
- **Sort-Merge Join**：类似于外部排序算法；输出是排好序的
- **Grace Hash Join**：代价最低（对等值连接），但对数据倾斜敏感
- **没有绝对赢家** — 可能需要实现所有算法，让查询优化器选择最佳方案

**English**：

| Algorithm | Cost Formula | Example Cost | Requirement |
|-----------|-------------|-------------|-------------|
| **Simple NLJ** | `[R] + |R|*[S]` | ~50,001,000 | Any θ |
| **Page NLJ** | `[R] + [R]*[S]` | 501,000 | Any θ |
| **Block NLJ** | `[R] + ⌈[R]/(B-2)⌉*[S]` | 6,000 | Any θ |
| **Index NLJ** | `[R] + |R|*(index lookup)` | varies | Equi-join + index |
| **Sort-Merge** | `Sort R + Sort S + [R]+[S]` | 7,500 | Equi-join |
| **Grace Hash** | `3*([R]+[S])` | 4,500 | Equi-join |

Key takeaways:
- **Nested Loop Joins**: work for arbitrary θ; make sure to utilize memory in blocks; **order of relations matters**
- **Index NLJ**: for equi-joins; need an index on at least one input
- **Sort-Merge Join**: similar to external sort; output is sorted
- **Grace Hash Join**: lowest cost for equi-joins, but sensitive to data skew
- **No clear winners** — may want to implement them all; the query optimizer picks the best

**关联知识点**：`[[Query Optimization]]` `[[Cost Model]]`

---

## 重点难点 Key Takeaways

- **Join order matters** for nested loop joins: put the smaller relation as the outer, the larger as the inner
- **Granularity escalation**: Simple NLJ (record) → Page NLJ (page) → Block NLJ (block of B-2 pages) — each level reduces I/Os by roughly an order of magnitude
- **Block NLJ** uses B-2 pages for the outer chunk, 1 page for inner, 1 page for output
- **Index NLJ** replaces the inner scan with an index lookup — great when you already have an index
- **Sort-Merge Join** sorts both relations then merges; the merge uses a **mark pointer** to handle duplicate join keys; output is sorted (bonus for ORDER BY)
- **Grace Hash Join** partitions both relations using `h_p`, then builds an in-memory hash table on each R partition using `h_r` and probes with S; cost is `3*([R]+[S])`; requires `B > sqrt(smaller relation)`
- **Two different hash functions** are critical in Grace Hash Join — `h_p` for partitioning and `h_r` for the build phase
- Sort-Merge is robust to data skew; Hash Join is sensitive to skew but cheaper when data is well-distributed
- On exams: be able to **compute I/O costs** for all algorithms given table sizes, buffer size, and index availability

## 问题与疑惑 Questions
- [ ] What happens in Grace Hash Join when a single partition overflows B-2 pages? (Recursive partitioning needed?)
- [ ] How does the Naive Hash Join work exactly and when does it apply (when [R] < B)?
- [ ] In practice, how does the query optimizer choose between sort-merge and hash join?
- [ ] How does MRU buffer replacement policy apply to the inner relation in nested loop joins?

---

<details>
<summary>📎 Complete Slides Reference</summary>

![Slide 1](images/lec10/slide-01.png)
![Slide 2](images/lec10/slide-02.png)
![Slide 3](images/lec10/slide-03.png)
![Slide 4](images/lec10/slide-04.png)
![Slide 5](images/lec10/slide-05.png)
![Slide 6](images/lec10/slide-06.png)
![Slide 7](images/lec10/slide-07.png)
![Slide 8](images/lec10/slide-08.png)
![Slide 9](images/lec10/slide-09.png)
![Slide 10](images/lec10/slide-10.png)
![Slide 11](images/lec10/slide-11.png)
![Slide 12](images/lec10/slide-12.png)
![Slide 13](images/lec10/slide-13.png)
![Slide 14](images/lec10/slide-14.png)
![Slide 15](images/lec10/slide-15.png)
![Slide 16](images/lec10/slide-16.png)
![Slide 17](images/lec10/slide-17.png)
![Slide 18](images/lec10/slide-18.png)
![Slide 19](images/lec10/slide-19.png)
![Slide 20](images/lec10/slide-20.png)
![Slide 21](images/lec10/slide-21.png)
![Slide 22](images/lec10/slide-22.png)
![Slide 23](images/lec10/slide-23.png)
![Slide 24](images/lec10/slide-24.png)
![Slide 25](images/lec10/slide-25.png)
![Slide 26](images/lec10/slide-26.png)
![Slide 27](images/lec10/slide-27.png)
![Slide 28](images/lec10/slide-28.png)
![Slide 29](images/lec10/slide-29.png)
![Slide 30](images/lec10/slide-30.png)
![Slide 31](images/lec10/slide-31.png)
![Slide 32](images/lec10/slide-32.png)
![Slide 33](images/lec10/slide-33.png)
![Slide 34](images/lec10/slide-34.png)
![Slide 35](images/lec10/slide-35.png)
![Slide 36](images/lec10/slide-36.png)
![Slide 37](images/lec10/slide-37.png)
![Slide 38](images/lec10/slide-38.png)
![Slide 39](images/lec10/slide-39.png)
![Slide 40](images/lec10/slide-40.png)
![Slide 41](images/lec10/slide-41.png)
![Slide 42](images/lec10/slide-42.png)
![Slide 43](images/lec10/slide-43.png)
![Slide 44](images/lec10/slide-44.png)
![Slide 45](images/lec10/slide-45.png)
![Slide 46](images/lec10/slide-46.png)
![Slide 47](images/lec10/slide-47.png)
![Slide 48](images/lec10/slide-48.png)
![Slide 49](images/lec10/slide-49.png)
![Slide 50](images/lec10/slide-50.png)
![Slide 51](images/lec10/slide-51.png)
![Slide 52](images/lec10/slide-52.png)
![Slide 53](images/lec10/slide-53.png)
![Slide 54](images/lec10/slide-54.png)
![Slide 55](images/lec10/slide-55.png)
![Slide 56](images/lec10/slide-56.png)
![Slide 57](images/lec10/slide-57.png)
![Slide 58](images/lec10/slide-58.png)
![Slide 59](images/lec10/slide-59.png)
![Slide 60](images/lec10/slide-60.png)
![Slide 61](images/lec10/slide-61.png)
![Slide 62](images/lec10/slide-62.png)
![Slide 63](images/lec10/slide-63.png)
![Slide 64](images/lec10/slide-64.png)
![Slide 65](images/lec10/slide-65.png)
![Slide 66](images/lec10/slide-66.png)
![Slide 67](images/lec10/slide-67.png)
![Slide 68](images/lec10/slide-68.png)
![Slide 69](images/lec10/slide-69.png)
![Slide 70](images/lec10/slide-70.png)
![Slide 71](images/lec10/slide-71.png)
![Slide 72](images/lec10/slide-72.png)
![Slide 73](images/lec10/slide-73.png)
![Slide 74](images/lec10/slide-74.png)
![Slide 75](images/lec10/slide-75.png)
![Slide 76](images/lec10/slide-76.png)
![Slide 77](images/lec10/slide-77.png)
![Slide 78](images/lec10/slide-78.png)
![Slide 79](images/lec10/slide-79.png)
![Slide 80](images/lec10/slide-80.png)
![Slide 81](images/lec10/slide-81.png)
![Slide 82](images/lec10/slide-82.png)
![Slide 83](images/lec10/slide-83.png)
![Slide 84](images/lec10/slide-84.png)
![Slide 85](images/lec10/slide-85.png)
![Slide 86](images/lec10/slide-86.png)
![Slide 87](images/lec10/slide-87.png)
![Slide 88](images/lec10/slide-88.png)
![Slide 89](images/lec10/slide-89.png)
![Slide 90](images/lec10/slide-90.png)
![Slide 91](images/lec10/slide-91.png)
![Slide 92](images/lec10/slide-92.png)
![Slide 93](images/lec10/slide-93.png)
![Slide 94](images/lec10/slide-94.png)
![Slide 95](images/lec10/slide-95.png)
![Slide 96](images/lec10/slide-96.png)
![Slide 97](images/lec10/slide-97.png)
![Slide 98](images/lec10/slide-98.png)
![Slide 99](images/lec10/slide-99.png)
![Slide 100](images/lec10/slide-100.png)
![Slide 101](images/lec10/slide-101.png)
![Slide 102](images/lec10/slide-102.png)
![Slide 103](images/lec10/slide-103.png)
![Slide 104](images/lec10/slide-104.png)
![Slide 105](images/lec10/slide-105.png)
![Slide 106](images/lec10/slide-106.png)
![Slide 107](images/lec10/slide-107.png)
![Slide 108](images/lec10/slide-108.png)
![Slide 109](images/lec10/slide-109.png)
![Slide 110](images/lec10/slide-110.png)
![Slide 111](images/lec10/slide-111.png)
![Slide 112](images/lec10/slide-112.png)
![Slide 113](images/lec10/slide-113.png)
![Slide 114](images/lec10/slide-114.png)
![Slide 115](images/lec10/slide-115.png)
![Slide 116](images/lec10/slide-116.png)
![Slide 117](images/lec10/slide-117.png)
![Slide 118](images/lec10/slide-118.png)
![Slide 119](images/lec10/slide-119.png)
![Slide 120](images/lec10/slide-120.png)
![Slide 121](images/lec10/slide-121.png)
![Slide 122](images/lec10/slide-122.png)
![Slide 123](images/lec10/slide-123.png)
![Slide 124](images/lec10/slide-124.png)
![Slide 125](images/lec10/slide-125.png)
![Slide 126](images/lec10/slide-126.png)
![Slide 127](images/lec10/slide-127.png)
![Slide 128](images/lec10/slide-128.png)
![Slide 129](images/lec10/slide-129.png)
![Slide 130](images/lec10/slide-130.png)
![Slide 131](images/lec10/slide-131.png)
![Slide 132](images/lec10/slide-132.png)
![Slide 133](images/lec10/slide-133.png)
![Slide 134](images/lec10/slide-134.png)
![Slide 135](images/lec10/slide-135.png)
![Slide 136](images/lec10/slide-136.png)
![Slide 137](images/lec10/slide-137.png)
![Slide 138](images/lec10/slide-138.png)
![Slide 139](images/lec10/slide-139.png)
![Slide 140](images/lec10/slide-140.png)
![Slide 141](images/lec10/slide-141.png)
![Slide 142](images/lec10/slide-142.png)
![Slide 143](images/lec10/slide-143.png)
![Slide 144](images/lec10/slide-144.png)
![Slide 145](images/lec10/slide-145.png)
![Slide 146](images/lec10/slide-146.png)
![Slide 147](images/lec10/slide-147.png)
![Slide 148](images/lec10/slide-148.png)
![Slide 149](images/lec10/slide-149.png)
![Slide 150](images/lec10/slide-150.png)
![Slide 151](images/lec10/slide-151.png)
![Slide 152](images/lec10/slide-152.png)
![Slide 153](images/lec10/slide-153.png)
![Slide 154](images/lec10/slide-154.png)
![Slide 155](images/lec10/slide-155.png)
![Slide 156](images/lec10/slide-156.png)
![Slide 157](images/lec10/slide-157.png)
![Slide 158](images/lec10/slide-158.png)
![Slide 159](images/lec10/slide-159.png)
![Slide 160](images/lec10/slide-160.png)
![Slide 161](images/lec10/slide-161.png)

</details>
