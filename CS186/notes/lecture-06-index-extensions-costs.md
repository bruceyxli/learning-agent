# Lecture 6: Index Extensions & Costs

> 日期: 2026-02-09 | 难度: ⭐⭐⭐⭐ | 状态: 已完成

## 概要 Summary

B+ Tree 的叶节点可以用三种方式存储数据条目，索引可以是 Clustered 或 Unclustered 的，还可以建在多列上（Composite Key）。本节还扩展了 Cost Model，推导出 Clustered Index 在五种操作上的 I/O 代价公式，并与 Heap File、Sorted File 做 Big-O 比较。

## 核心知识点 Key Concepts

### 1. 索引存储替代方案 / Index Storage Alternatives

**中文解释**：
B+ Tree 的叶节点存的 "data entry" 到底长什么样？有三种选择：

| Alternative | 叶节点存什么 | 特点 |
|-------------|-------------|------|
| **Alt 1: By Value** | 完整的数据记录本身 | 索引文件 = 数据文件，无需额外跳转 |
| **Alt 2: By Reference** | (key, recordId) 对 | 每个匹配记录一个条目，需要根据 recordId 回表查数据 |
| **Alt 3: By Reference List** | (key, list of recordIds) | 每个 key 一个条目，附带所有匹配记录的 ID 列表 |

**Alt 1** 把整条记录嵌入叶子，所以索引本身就是数据文件的组织方式。一张表最多只能有一个 Alt 1 索引（因为数据只能有一种物理排列）。

**Alt 2** 是最常用的方式。叶子存的是 "指针"（recordId），查到后还需要一次额外 I/O 去 Heap File 读真正的记录。

**Alt 3** 更省空间（对于重复 key 的场景），但条目变长，管理更复杂。

**English**：
Alt 1 (By Value) stores the full record in the leaf — the index IS the data file, so only one Alt 1 index per table. Alt 2 (By Reference) stores (key, recordId) pairs — most common, requires a follow-up I/O to fetch the actual record. Alt 3 (By Reference List) stores (key, list of recordIds) — saves space for duplicate keys but creates variable-length entries.

**关联知识点**：`[[B+ Tree]]` `[[Leaf Node]]` `[[Record ID]]`

---

### 2. Clustered vs Unclustered Index / 聚簇索引 vs 非聚簇索引

**中文解释**：
这是索引中**最重要的概念之一**：

**Clustered Index（聚簇索引）**：
- Heap File 中的数据**按照索引的 key 顺序**（大致）排列
- 索引顺序 ≈ 数据物理顺序
- 一张表**最多只能有一个** Clustered Index（因为数据只能按一种方式物理排列）
- 通常通过 Bulk Loading 建立，叶子填充到 **2/3 full**（而非满）来预留空间

**Unclustered Index（非聚簇索引）**：
- 数据在 Heap File 中的物理顺序与索引顺序**无关**
- 可以有多个 Unclustered Index

**Range Query 的巨大差异**：

```
Clustered:   索引叶子 → 连续的数据页（顺序 I/O）
             [1,2,3] → [Page A] → [Page B] → [Page C]  ← 3 次 I/O

Unclustered: 索引叶子 → 分散的数据页（随机 I/O）
             [1,2,3] → [Page X] → [Page A] → [Page Z]  ← 可能每条记录1次 I/O
```

对于范围查询，Clustered Index 可能只需读几页连续数据，而 Unclustered Index 可能每条匹配记录都需要一次随机 I/O 去不同的数据页。

**2/3 Fill Factor**：Clustered Index 的叶节点只填 2/3（不是满的），目的是在索引顺序附近预留空间给未来的 insert，尽量维持 "clustered" 的性质。

**English**：
A **Clustered Index** means the heap file data is approximately sorted in index key order — range scans read contiguous pages (sequential I/O). Only one clustered index per table since data has one physical order. An **Unclustered Index** has no correlation between index order and data order — range scans cause random I/O across scattered pages. Clustered index leaves are filled to 2/3 capacity to leave room for future inserts while preserving the clustering property.

**例子 Example**：
想象一本字典（按字母排序的书）：
- **Clustered** = 目录（table of contents）按章节顺序排，翻到某章后顺序读下去
- **Unclustered** = 索引（index at the back），每个词指向不同的页码，需要反复翻页跳转

**关联知识点**：`[[Bulk Loading]]` `[[Fill Factor]]` `[[Sequential I/O]]` `[[Random I/O]]`

---

### 3. 复合搜索键 / Composite Search Keys

**中文解释**：
索引不一定只建在一个列上，可以建在**多个列**的组合上，形成 Composite Search Key（复合搜索键）。

**例子**：在 `(lastname, firstname)` 上建复合索引。

**排序方式**：按**字典序**（Lexicographic Order）排列：
1. 先按 `lastname` 排序
2. `lastname` 相同时，再按 `firstname` 排序

```
(Adams, Alice) < (Adams, Bob) < (Chen, David) < (Chen, Eve) < (Zhang, Frank)
```

**Leftmost Prefix Rule（最左前缀规则）**：
复合索引 `(A, B, C)` 可以被以下查询利用：
- `WHERE A = ?` -- 可以用索引
- `WHERE A = ? AND B = ?` -- 可以用索引
- `WHERE A = ? AND B = ? AND C = ?` -- 可以用索引
- `WHERE B = ?` -- **不能**用这个索引！
- `WHERE C = ?` -- **不能**用这个索引！
- `WHERE A = ? AND C = ?` -- 只能用 A 部分

原因：索引是按 (A, B, C) 的字典序排的。如果不知道 A 的值，无法在索引中定位 B 的范围。就像在姓名簿中，不知道姓就无法快速找名。

**English**：
A composite search key indexes multiple columns, ordered lexicographically. The **leftmost prefix rule** states that a composite index on (A, B, C) can only be used if the query constrains A (the leftmost column). Queries on B alone or C alone cannot use this index because the B/C values are only sorted within each A value, not globally.

**关联知识点**：`[[Lexicographic Order]]` `[[Index Selection]]` `[[Query Optimization]]`

---

### 4. 扩展代价模型变量 / Extended Cost Model Variables

**中文解释**：
在 Lecture 4 的 Cost Model 基础上，增加索引相关的变量：

| 变量 | 含义 | 说明 |
|------|------|------|
| **B** | 数据页数 (data pages) | Heap File 的页数 |
| **R** | 每页记录数 (records per page) | |
| **D** | 磁盘 I/O 时间 (avg I/O time) | 每次 I/O 的平均时间 |
| **F** | Fanout（扇出） | B+ Tree 内部节点的子指针数 |
| **E** | 每个叶节点的条目数 (entries per leaf) | |

**树的高度**推导：
- 总记录数 = B * R
- 叶节点数 = B * R / E（如果是 Alt 2/3）
- 对于 Clustered Index（Alt 1），叶节点数 ≈ **3/2 * B**（因为 2/3 fill factor）
  - 数据页 B 个，每个叶节点只填 2/3 → 需要 3/2 * B 个叶节点
- 树高 = **log_F(3/2 * B)** ≈ log_F(B)（因为 3/2 是常数，被 log 吸收）

简记为：树高 ≈ **log_F(BR/E)**（通用公式），Clustered Alt 1 时 ≈ log_F(1.5B)

**English**：
F = fanout of B+ Tree interior nodes, E = entries per leaf node. Tree height = log_F(total_leaves). For a Clustered Alt 1 index with 2/3 fill factor, the number of leaves is approximately 3/2 * B, so height ≈ log_F(1.5B). In general, height = log_F(BR/E) where BR = total records, E = entries per leaf.

**关联知识点**：`[[Cost Model]]` `[[Fanout]]` `[[Tree Height]]`

---

### 5. Clustered Index 五种操作的代价 / Five Operation Costs

**中文解释**：
以下推导基于 **Clustered Index, Alt 1**（叶节点就是数据页）：

#### Scan（全表扫描）

读所有叶节点。因为 2/3 fill factor，共 3/2 * B 个叶页：

> **Scan = 3/2 * B * D**

比 Heap File 的 B*D 多 50%，因为 fill factor 导致页数膨胀。

#### Equality Search（等值查询）

1. 从根到叶：log_F(1.5B) 次 I/O
2. 找到叶节点后，数据就在叶子里（Alt 1），不需要回表

> **Equality = (log_F(1.5B) + 1) * D**

注意：课件中写为 **(logF(BR/E) + 2) * D**，这里的 "+2" 包含了到达叶子后可能还要再读一个相邻叶页（如果目标 key 恰好在叶节点边界）。两种写法是等价的，取决于对 "到达正确叶节点" 这一步的精确计算。

#### Range Search（范围查询）

1. 先做 Equality Search 找到起点
2. 沿叶节点链表顺序扫描匹配的页

> **Range = (log_F(1.5B) + pages_matching) * D**

课件公式：**(logF(BR/E) + pages) * D**，其中 pages 是匹配范围覆盖的叶页数。因为是 Clustered 的，匹配记录在物理上连续，所以只需要读 `pages` 个连续页。

#### Insert（插入）

1. 搜索到正确叶节点：log_F(1.5B) 次 I/O
2. 可能需要分裂（平均代价约 3 次 I/O：读叶 + 写两个叶 + 可能写 parent）
3. 总代价约：

> **Insert = (log_F(1.5B) + 4) * D**

课件中的 "+4" 包括：读目标叶(1) + 写回修改后的叶(1) + 可能的分裂写(2)。

#### Delete（删除）

1. 搜索到正确叶节点
2. 删除条目，写回
3. 代价与 Insert 类似：

> **Delete = (log_F(1.5B) + 4) * D**

**English**：
For a Clustered Alt 1 index with 2/3 fill factor:
- **Scan**: 3/2 * B * D (50% more pages than heap due to fill factor)
- **Equality**: (log_F(1.5B) + 1) * D (traverse tree + read leaf with data)
- **Range**: (log_F(1.5B) + pages) * D (find start + scan contiguous leaves)
- **Insert**: (log_F(1.5B) + 4) * D (find leaf + read/write/possible split)
- **Delete**: (log_F(1.5B) + 4) * D (find leaf + read/write/possible merge)

**关联知识点**：`[[Cost Model]]` `[[Sequential I/O]]` `[[B+ Tree Operations]]`

---

### 6. Big-O 比较表 / Big-O Comparison Table

**中文解释**：
将三种文件组织方式的五种操作放在一起比较（Big-O，忽略常数）：

| 操作 | Heap File | Sorted File | Clustered B+ Tree Index |
|------|-----------|-------------|------------------------|
| **Scan** | O(B) | O(B) | O(B) |
| **Equality** | O(B) | O(log B) | O(log_F B) |
| **Range** | O(B) | O(log B + pages) | O(log_F B + pages) |
| **Insert** | O(1) | O(B) | O(log_F B) |
| **Delete** | O(B) | O(B) | O(log_F B) |

**关键观察**：
1. **Scan**：三者都是 O(B)，因为都要读所有数据。Clustered Index 的常数因子是 3/2。
2. **Equality**：Clustered Index 的 log_F(B) 远好于 Sorted File 的 log₂(B)，因为 F 通常是几百到几千（而 Sorted 的 fanout 只有 2）。
3. **Insert/Delete**：Clustered Index 只需 O(log_F B)，远好于 Sorted File 的 O(B)（Sorted File 要移动大量数据）。
4. **Insert**：Heap File 仍然最快（O(1)），但代价是 Equality/Range 都是 O(B)。

**结论**：Clustered B+ Tree Index 在所有操作上都表现良好（全能型选手），而 Heap 和 Sorted 各有明显短板。

**English**：
In Big-O terms, Clustered B+ Tree matches Sorted File for search operations (with better log base F >> 2) and matches Heap File's insert simplicity (O(log_F B) vs O(1), but far better than Sorted's O(B)). It is the best all-around performer, which is why it is the default index in virtually every RDBMS.

**关联知识点**：`[[Heap File]]` `[[Sorted File]]` `[[Asymptotic Analysis]]`

---

### 7. 常数因子很重要 / Constant Factors Matter

**中文解释**：
Big-O 分析虽然有用，但在数据库实践中**常数因子极其重要**，不能忽略：

**1 次随机 I/O ≈ 100 次顺序 I/O**

这是因为：
- **随机 I/O**（HDD）：磁头寻道 + 盘片旋转 ≈ 10ms
- **顺序 I/O**（HDD）：无需寻道，直接读 ≈ 0.1ms
- 即使 SSD 上，随机 vs 顺序也有 5-10 倍差距

**实际影响**：
- Unclustered Index 的 Range Query：每条匹配记录可能一次随机 I/O
- Clustered Index 的 Range Query：连续读（顺序 I/O）
- 如果匹配 1000 条记录：Unclustered 可能需要 1000 次随机 I/O，Clustered 可能只要 10 次顺序 I/O

**Selectivity < 1% Rule（选择性规则）**：
一条经验法则：**只有当查询选择性 < 1%**（即匹配记录占总记录的比例 < 1%）时，Unclustered Index 才值得使用。否则全表扫描（Sequential Scan）反而更快，因为顺序读比大量随机读快得多。

**English**：
Big-O hides critical constant factors. One random I/O costs roughly 100x a sequential I/O on HDD. This means an unclustered index range scan can be far worse than a sequential scan for low-selectivity queries. Rule of thumb: unclustered indexes are only beneficial when selectivity is below ~1% of the table. Above that threshold, a full table scan with sequential I/O wins.

**例子 Example**：
表有 10,000 页。查询匹配 5% 的记录（500 页的数据）：
- Full Scan: 10,000 次顺序 I/O ≈ 10,000 * 0.1ms = 1 秒
- Unclustered Index: ~500 * R 次随机 I/O（每条记录一次）≈ 灾难性的慢
- Clustered Index: log_F(10000) + 500 次顺序 I/O ≈ 极快

**关联知识点**：`[[Random I/O]]` `[[Sequential I/O]]` `[[Query Optimizer]]` `[[Selectivity]]`

---

## 重点难点 Key Takeaways

- **Alt 1/2/3 三种存储方式**：Alt 1 把数据嵌入叶子（索引=数据文件），Alt 2 存 (key, recordId)（最常用），Alt 3 存 (key, recordId 列表)
- **Clustered vs Unclustered**：Clustered 索引的数据物理顺序与索引顺序一致，范围查询做顺序 I/O；Unclustered 则是随机 I/O。每张表最多一个 Clustered Index
- **2/3 Fill Factor**：Clustered Index 叶节点只填 2/3，预留空间给未来插入
- **Composite Search Key**：多列索引按字典序排列，遵守最左前缀规则
- **树高 = log_F(1.5B)**：F 通常几百到几千，所以 3-4 层就够索引数十亿记录
- **Clustered Index 是全能型**：在 Big-O 上各操作都表现良好，是 RDBMS 的默认选择
- **常数因子决定实际性能**：1 随机 I/O ≈ 100 顺序 I/O，Unclustered Index 在低选择性查询上表现糟糕
- **Selectivity < 1% 规则**：Unclustered Index 只在高选择性（匹配比例很小）时有优势

## 为什么这很重要 Why This Matters

- 理解 Clustered vs Unclustered 是**数据库调优**的基础
- `CREATE INDEX` 时选择哪些列、是否 Clustered，直接影响查询性能
- 查询优化器（Query Optimizer）在选择执行计划时，核心就是根据这些代价公式来决定用哪个索引
- 面试常考："什么时候不该用索引？"——就是 Selectivity 太低时

## 问题与疑惑 Questions

- [x] Alt 1 和 Clustered 有什么关系？→ Alt 1 天然就是 Clustered（数据在叶子里，叶子有序=数据有序）。Clustered 也可以用 Alt 2 实现（数据在 Heap 但物理排列接近索引顺序）
- [x] 为什么一张表只能有一个 Clustered Index？→ 数据只能有一种物理排列顺序
- [x] 2/3 fill factor 如何影响代价公式？→ 叶页数从 B 变成 3/2*B，Scan 变慢 50%，但 insert 时分裂更少
- [x] Composite Index (A,B) 能加速 WHERE B=? 吗？→ 不能，必须从最左列开始匹配
- [x] 什么时候全表扫描比索引快？→ 选择性低（匹配比例大）时，尤其是 Unclustered Index

---

## Slides 课件

> 共 44 页 | 来源: [lec06-tree-index-ext-costs.pdf](../materials/slides/lec06-tree-index-ext-costs.pdf)

<details>
<summary>点击展开全部 Slides</summary>

![Slide 01](images/lec06/slide-01.png)
![Slide 02](images/lec06/slide-02.png)
![Slide 03](images/lec06/slide-03.png)
![Slide 04](images/lec06/slide-04.png)
![Slide 05](images/lec06/slide-05.png)
![Slide 06](images/lec06/slide-06.png)
![Slide 07](images/lec06/slide-07.png)
![Slide 08](images/lec06/slide-08.png)
![Slide 09](images/lec06/slide-09.png)
![Slide 10](images/lec06/slide-10.png)
![Slide 11](images/lec06/slide-11.png)
![Slide 12](images/lec06/slide-12.png)
![Slide 13](images/lec06/slide-13.png)
![Slide 14](images/lec06/slide-14.png)
![Slide 15](images/lec06/slide-15.png)
![Slide 16](images/lec06/slide-16.png)
![Slide 17](images/lec06/slide-17.png)
![Slide 18](images/lec06/slide-18.png)
![Slide 19](images/lec06/slide-19.png)
![Slide 20](images/lec06/slide-20.png)
![Slide 21](images/lec06/slide-21.png)
![Slide 22](images/lec06/slide-22.png)
![Slide 23](images/lec06/slide-23.png)
![Slide 24](images/lec06/slide-24.png)
![Slide 25](images/lec06/slide-25.png)
![Slide 26](images/lec06/slide-26.png)
![Slide 27](images/lec06/slide-27.png)
![Slide 28](images/lec06/slide-28.png)
![Slide 29](images/lec06/slide-29.png)
![Slide 30](images/lec06/slide-30.png)
![Slide 31](images/lec06/slide-31.png)
![Slide 32](images/lec06/slide-32.png)
![Slide 33](images/lec06/slide-33.png)
![Slide 34](images/lec06/slide-34.png)
![Slide 35](images/lec06/slide-35.png)
![Slide 36](images/lec06/slide-36.png)
![Slide 37](images/lec06/slide-37.png)
![Slide 38](images/lec06/slide-38.png)
![Slide 39](images/lec06/slide-39.png)
![Slide 40](images/lec06/slide-40.png)
![Slide 41](images/lec06/slide-41.png)
![Slide 42](images/lec06/slide-42.png)
![Slide 43](images/lec06/slide-43.png)
![Slide 44](images/lec06/slide-44.png)

</details>
