# Lecture 9: Sorting and Hashing

> 日期: 2026-03-03 | 难度: ⭐⭐⭐⭐ | 状态: 学习中

## 概要 Summary
This lecture covers two fundamental **out-of-core algorithms（外部算法）** used in database query execution: **External Merge Sort（外部归并排序）** and **External Hashing（外部哈希）**. Both solve the problem of processing data that is far larger than available RAM, using a divide-and-conquer approach with disk I/O as the primary cost metric. Sorting produces fully ordered output; hashing groups matching records together without requiring a total order.

## 核心知识点 Key Concepts

### 1. Why Sort? Motivation for Sorting in Databases / 数据库中排序的动机

> 📑 **Slides 3-5**
> ![Slide 3](images/lec09/slide-03.png)
> ![Slide 4](images/lec09/slide-04.png)
> ![Slide 5](images/lec09/slide-05.png)

**中文解释**：
排序在数据库中有两大类用途：

1. **"会合"（Rendezvous）**：将相同值的记录聚集在一起
   - 去重（`DISTINCT`）
   - 分组聚合（`GROUP BY`）
   - 即将学习的 Sort-Merge Join 算法
2. **显式排序需求**：
   - 有序输出（`ORDER BY`）
   - 批量加载 B+ 树索引的第一步

核心挑战：如何用 1GB 的内存排序 100GB 的数据？为什么不用虚拟内存？因为 DBMS 比操作系统更了解数据的访问模式，可以做更高效的 I/O 决策。

**English**：
Sorting serves two main purposes in a DBMS:

1. **Rendezvous**: bringing matching records together
   - Eliminating duplicates (`DISTINCT`)
   - Grouping for summarization (`GROUP BY`)
   - Sort-merge join algorithm
2. **Explicit ordering**:
   - Ordered output (`ORDER BY`)
   - First step in bulk-loading tree indexes

The core challenge: sort 100GB of data with only 1GB of RAM. Virtual memory is not the answer because the DBMS understands access patterns better than the OS and can make smarter I/O decisions.

**关联知识点**：`[[Buffer Management]]` `[[B+ Tree Bulk Loading]]` `[[Query Execution]]`

---

### 2. Out-of-Core Algorithms / 外部算法

> 📑 **Slide 6**
> ![Slide 6](images/lec09/slide-06.png)

**中文解释**：
**外部算法（Out-of-Core Algorithms）** 是能够处理超过内存大小数据的算法。"Core" 是 RAM 的旧称，所以 "out of core" 意味着数据不能全部放入内存。

两大设计主题：
1. **单遍流式处理（Single-pass streaming）**：数据以流的形式一次通过 RAM
2. **分治法（Divide and Conquer）**：将数据分成 RAM 大小的块，分别处理后再合并

**English**：
**Out-of-core algorithms** can process data larger than RAM. "Core" is an old term for RAM, so "out of core" means data that exceeds memory capacity.

Two design themes:
1. **Single-pass streaming**: data flows through RAM in one pass
2. **Divide and Conquer**: split data into RAM-sized chunks, process each, then combine results

**关联知识点**：`[[Buffer Management]]` `[[Disk I/O]]`

---

### 3. Single-Pass Streaming and Double Buffering / 单遍流式处理与双缓冲

> 📑 **Slides 8-11**
> ![Slide 8](images/lec09/slide-08.png)
> ![Slide 9](images/lec09/slide-09.png)
> ![Slide 10](images/lec09/slide-10.png)
> ![Slide 11](images/lec09/slide-11.png)

**中文解释**：
**单遍流式处理（Single-pass Streaming）** 是最简单的外部算法模式，也叫 "Map" 操作：
- 从 INPUT 读取一块数据到 **输入缓冲区（Input Buffer）**
- 对每条记录执行 f(x)，结果写入 **输出缓冲区（Output Buffer）**
- 输入缓冲区用完时，再读下一块
- 输出缓冲区满时，写出到 OUTPUT

**双缓冲（Double Buffering）** 优化：
- **主线程（Main Thread）** 在一对 I/O 缓冲区上运行 f(x)
- **I/O 线程（I/O Thread）** 并行地排空/填充另一对未使用的缓冲区
- 主线程准备好新缓冲区时，交换（Swap）！
- 原理：CPU 处理和磁盘 I/O 可以并行进行，因为它们使用不同的硬件资源

**English**：
**Single-pass streaming** is the simplest out-of-core pattern (a "Map" operation):
- Read a chunk from INPUT into an **Input Buffer**
- Compute f(x) for each record, write results to an **Output Buffer**
- When Input Buffer is consumed, read another chunk
- When Output Buffer fills, write it to OUTPUT

**Double buffering** optimization:
- **Main thread** runs f(x) on one pair of I/O buffers
- A second **I/O thread** drains/fills the unused I/O buffers in parallel
- When the main thread is ready for a new buffer, **swap**!
- Key insight: CPU work and disk I/O can overlap because they use different hardware

Double buffering is applicable to all streaming algorithms discussed in this lecture, assuming you have spare RAM buffers.

**关联知识点**：`[[I/O Parallelism]]` `[[Buffer Management]]`

---

### 4. Sorting & Hashing: Formal Problem Specification / 排序与哈希的形式化定义

> 📑 **Slide 12**
> ![Slide 12](images/lec09/slide-12.png)

**中文解释**：
**给定条件**：
- 一个文件 F，包含记录的多重集合 R，占用 **N 个页面（blocks）**
- 两个 "临时" 磁盘（scratch disks），每个有远大于 N 个空闲块
- RAM 中有固定空间，容量等于 **B 个页面**

**排序目标**：
- 生成输出文件 F_S，内容 R 按给定排序准则 **有序存储**

**哈希目标**：
- 生成输出文件 F_H，内容 R 重新排列，使得 **相同值的记录在磁盘上连续存储**
- 即：任何两条相同值的记录之间不会被不同值的记录隔开
- 这样通过顺序扫描就能去重

**English**：
**Given**:
- A file F containing a multiset of records R, consuming **N blocks** of storage
- Two scratch disks, each with >> N blocks of free storage
- A fixed amount of RAM equivalent to **B blocks** of disk

**Sorting** produces output file F_S with contents R **stored in order** by a given sorting criterion.

**Hashing** produces output file F_H with contents R arranged so that **no two records with the same value are separated by a record with a different value** -- i.e., matching records are always stored consecutively. This enables duplicate elimination via a single sequential scan.

**关联知识点**：`[[DISTINCT]]` `[[GROUP BY]]` `[[ORDER BY]]`

---

### 5. Two-Way External Merge Sort (Strawman) / 两路外部归并排序（基础版）

> 📑 **Slides 13-15**
> ![Slide 13](images/lec09/slide-13.png)
> ![Slide 14](images/lec09/slide-14.png)
> ![Slide 15](images/lec09/slide-15.png)

**中文解释**：
这是最简单的外部排序版本，作为入门理解：

**Pass 1（征服阶段）**：
- 每次读取 **1 页** 到内存，在内存中排序，然后写回磁盘
- 只需要 1 个缓冲页
- 结果：N 个已排序的 1 页 "run"

**Pass 2, 3, 4, ...（归并阶段）**：
- 需要 **3 个缓冲页**：2 个输入缓冲 + 1 个输出缓冲
- 每次合并一对 run，产生长度翻倍的 run
- 这是一个流式算法：输入缓冲耗尽时读入新数据，输出缓冲满时写出

**I/O 代价分析**：
- 每一趟读 + 写所有 N 页 = 2N 次 I/O
- 趟数 = ceil(log_2(N)) + 1
- **总 I/O = 2N * (ceil(log_2(N)) + 1)**

**例子 Example**：
```
Input: [3,4] [6,2] [9,4] [8,7] [5,6] [3,1] [2]  (7 pages)

Pass 1 (sort each page):
  [3,4] [2,6] [4,9] [7,8] [5,6] [1,3] [2]

Pass 2 (merge pairs):
  [2,3,4,6] [4,7,8,9] [1,3,5,6] [2]

Pass 3 (merge pairs):
  [2,3,4,4,6,7,8,9] [1,2,3,5,6]

Pass 4 (final merge):
  [1,2,2,3,3,4,4,5,6,6,7,8,9]

Passes = ceil(log_2(7)) + 1 = 3 + 1 = 4
Total I/O = 2 * 7 * 4 = 56
```

**English**：
The simplest external sort uses only 3 buffer pages:

**Pass 1 (Conquer)**: Read one page at a time, sort it in memory, write it back. Produces N sorted 1-page runs.

**Pass 2, 3, ... (Merge via streaming)**: Use 3 buffer pages (2 input + 1 output). Merge pairs of runs into runs twice as long. Drain/fill buffers as data streams through.

**Cost analysis**:
- Each pass reads + writes every page: 2N I/Os per pass
- Number of passes: ceil(log_2(N)) + 1
- **Total I/O cost: 2N * (ceil(log_2(N)) + 1)**

**关联知识点**：`[[Merge Sort]]` `[[Streaming]]`

---

### 6. General External Merge Sort / 通用外部归并排序

> 📑 **Slides 16-18**
> ![Slide 16](images/lec09/slide-16.png)
> ![Slide 17](images/lec09/slide-17.png)
> ![Slide 18](images/lec09/slide-18.png)

**中文解释**：
当我们有超过 3 个缓冲页时，可以做得更好：

**Pass 1（征服阶段）**：
- 使用全部 **B 个缓冲页**
- 每次读入 B 页数据，在内存中排序，写出
- 产生 **ceil(N/B) 个已排序的 run**，每个 run 长度为 B 页

**Pass 2, 3, ...（归并阶段）**：
- 每次同时合并 **B-1 个 run**（B-1 个输入缓冲 + 1 个输出缓冲）
- 每趟将 run 数量缩减为原来的 1/(B-1)

**关键原理（Magic Sauce）**：要在 n 个已排序列表中找到全局最小值，只需比较每个列表的 **最小元素（即头部元素）**。因此每个 run 只需要 1 个缓冲页就能参与合并。

**例子 Example (B=4, N=16)**：
```
Pass 1: ceil(16/4) = 4 sorted runs of 4 pages each
Pass 2: Merge 3 runs at a time -> ceil(4/3) = 2 runs
Pass 3: Merge 2 runs -> 1 final sorted file
Total: 3 passes, I/O = 2 * 16 * 3 = 96
```

**English**：
With more than 3 buffer pages, we can leverage all B pages:

**Pass 1 (Conquer)**: Use all B buffer pages. Read B pages at a time, sort in memory, write out. Produces ceil(N/B) sorted runs of B pages each.

**Pass 2, 3, ... (Merge)**: Merge B-1 runs at a time (B-1 input buffers + 1 output buffer). Each pass reduces the number of runs by a factor of B-1.

**Magic Sauce**: To find the global minimum across n sorted lists, you only need to compare the minimum element from each list. So each run needs only 1 buffer page to participate in the merge.

**关联知识点**：`[[K-way Merge]]` `[[Priority Queue]]`

---

### 7. Cost of External Merge Sort / 外部归并排序的代价

> 📑 **Slides 19-21**
> ![Slide 19](images/lec09/slide-19.png)
> ![Slide 20](images/lec09/slide-20.png)
> ![Slide 21](images/lec09/slide-21.png)

**中文解释**：
**公式**：
- 趟数 = **1 + ceil(log_{B-1}(ceil(N/B)))**
- 总 I/O = **2N * 趟数**

**详细例子 (B=5, N=108)**：
- Pass 1: ceil(108/5) = 22 个已排序 run，每个 5 页（最后一个只有 3 页）
- Pass 2: ceil(22/4) = 6 个 run，每个 20 页（最后一个 8 页）
- Pass 3: ceil(6/4) = 2 个 run，分别 80 页和 28 页
- Pass 4: 最终合并成 108 页的有序文件
- 验证公式：1 + ceil(log_4(22)) = 1 + 3 = 4 趟

**实际数据表明**，少量的趟数就能排序大量数据：

| N | B=3 | B=5 | B=9 | B=17 | B=129 | B=257 |
|---|-----|-----|-----|------|-------|-------|
| 100 | 7 | 4 | 3 | 2 | 1 | 1 |
| 1,000 | 10 | 5 | 4 | 3 | 2 | 2 |
| 1,000,000 | 20 | 10 | 7 | 5 | 3 | 3 |
| 1,000,000,000 | 30 | 15 | 10 | 8 | 5 | 4 |

**内存需求（两趟排序）**：
- Pass 1 后有 ceil(N/B) 个 run，每个大小为 B
- Pass 2 最多合并 B-1 个 run
- 所以两趟最多排 **B*(B-1) ~ B^2** 页数据
- 即：排 X 页数据只需约 **B = sqrt(X)** 个缓冲页（仅需 2 趟）

**English**：
**Formulas**:
- Number of passes: **1 + ceil(log_{B-1}(ceil(N/B)))**
- Total I/O cost: **2N * (number of passes)**

**Detailed example (B=5, N=108)**:
- Pass 1: ceil(108/5) = 22 sorted runs of 5 pages each (last run is 3 pages)
- Pass 2: ceil(22/4) = 6 sorted runs of 20 pages each (last run is 8 pages)
- Pass 3: ceil(6/4) = 2 sorted runs, 80 pages and 28 pages
- Pass 4: Final sorted file of 108 pages
- Formula check: 1 + ceil(log_4(22)) = 1 + 3 = 4 passes

**Memory requirement for 2-pass sort**:
- After Pass 1: ceil(N/B) runs of size B
- Pass 2 can merge up to B-1 runs
- So 2 passes can sort up to **B*(B-1) ~ B^2** pages of data
- To sort X pages of data in 2 passes, need about **B = sqrt(X)** buffer pages

**关联知识点**：`[[I/O Cost Model]]` `[[Logarithmic Complexity]]`

---

### 8. External Hashing: Streaming Partition (Divide Phase) / 外部哈希：流式分区（划分阶段）

> 📑 **Slides 22-27**
> ![Slide 22](images/lec09/slide-22.png)
> ![Slide 23](images/lec09/slide-23.png)
> ![Slide 24](images/lec09/slide-24.png)
> ![Slide 25](images/lec09/slide-25.png)
> ![Slide 26](images/lec09/slide-26.png)
> ![Slide 27](images/lec09/slide-27.png)

**中文解释**：
很多时候我们不需要完全排序，只需要将相同值的记录聚集在一起（如去重、分组）。**外部哈希（External Hashing）** 正好解决这个问题。

**Phase 1: Divide（划分阶段）** -- 使用哈希函数 h_p 进行流式分区：
- 使用 B 个缓冲页：**1 个输入缓冲** + **B-1 个输出缓冲**（每个分区一个）
- 从磁盘流式读入记录，对每条记录计算 h_p(key)
- 根据哈希值将记录路由到对应的输出缓冲区
- 输出缓冲区满时写出到对应的分区磁盘文件
- 结果：**B-1 个分区（partitions）**，每个分区大小约为 N/(B-1) 页

**关键性质**：
- 所有具有相同值的记录 **保证** 在同一个分区中
- 但同一个分区内可以包含多个不同的值（取决于 h_p 的映射）
- 分区内的记录 **不一定连续** -- 例如值 "1" 可能出现在分区的不同页面中

**例子 Example (B=4, 即 3 个分区)**：
```
Input Page 1: [1, 2, 3]
  h_p(1) -> partition 1, h_p(2) -> partition 2, h_p(3) -> partition 1
  Partition 1: [1, 3]    Partition 2: [2]

Input Page 2: [5, 1]
  h_p(5) -> partition 3, h_p(1) -> partition 1
  Partition 1: [1, 3, 1]  Partition 2: [2]  Partition 3: [5]

Note: the two 1's are NOT consecutive on disk within partition 1!
```

**English**：
When we only need to group matching records together (not full ordering), **external hashing** is the right tool.

**Phase 1: Divide (Partition)** -- use hash function h_p for streaming partitioning:
- Use B buffer pages: **1 input buffer** + **B-1 output buffers** (one per partition)
- Stream records from disk, compute h_p(key) for each record
- Route each record to the corresponding output buffer
- When an output buffer fills, flush it to the partition's disk file
- Result: **B-1 partitions**, each approximately N/(B-1) pages in size

**Key properties**:
- All records with the same value are **guaranteed** to be in the same partition
- But a partition can contain multiple different values (depending on h_p)
- Records within a partition are **not necessarily contiguous** by value

**关联知识点**：`[[Hash Function]]` `[[Partitioning]]`

---

### 9. External Hashing: ReHash (Conquer Phase) / 外部哈希：重哈希（征服阶段）

> 📑 **Slides 28-30**
> ![Slide 28](images/lec09/slide-28.png)
> ![Slide 29](images/lec09/slide-29.png)
> ![Slide 30](images/lec09/slide-30.png)

**中文解释**：
**Phase 2: Conquer（征服阶段，ReHash）**：
- 逐个将每个分区读入内存中的 **哈希表**
- 使用 **另一个** 哈希函数 h_r（必须与 h_p 不同！）在 RAM 中建立哈希表
- 每个哈希桶（bucket）包含少量不同值
- 按桶顺序将哈希表内容写出到磁盘
- **结果：相同值的记录在磁盘上连续存储！**

**为什么需要两个不同的哈希函数？**
- h_p 用于分区 -- 决定记录去哪个分区
- h_r 用于重哈希 -- 在分区内将相同值的记录聚集到同一个桶
- 如果用同一个函数，在 Conquer 阶段所有记录会映射到同一个桶，没有用处

**I/O 代价**：
- Divide: 读 N 页 + 写 N 页 = 2N
- Conquer: 读 N 页 + 写 N 页 = 2N
- **总 I/O ~ 4N**（包括初始读取和最终写入）

**例子 Example**：
```
Partition 1: [1, 3, 1]
  -> Build hash table with h_r:
     Bucket A: [1, 1]   (h_r(1) -> A)
     Bucket B: [3]      (h_r(3) -> B)
  -> Write out: [1, 1, 3]  -- 1's are now contiguous!
```

**English**：
**Phase 2: Conquer (ReHash)**:
- Read each partition into a RAM **hash table**, one at a time
- Use a **different** hash function h_r (must differ from h_p!) to build the in-memory hash table
- Each hash table bucket contains a small number of distinct values
- Read out the hash table buckets and write to disk
- **Result: duplicate values are now contiguous on disk!**

**Why two different hash functions?**
- h_p is for partitioning -- determines which partition a record goes to
- h_r is for rehashing -- groups same-valued records into the same bucket within a partition
- Using the same function would put all records in a partition into one bucket, defeating the purpose

**I/O cost**:
- Divide: read N + write N = 2N
- Conquer: read N + write N = 2N
- **Total I/O ~ 4N** (including initial read, final write)

**关联知识点**：`[[Hash Table]]` `[[Divide and Conquer]]`

---

### 10. Memory Requirement for External Hashing / 外部哈希的内存需求

> 📑 **Slide 31**
> ![Slide 31](images/lec09/slide-31.png)

**中文解释**：
**两趟哈希能处理多大的表？**
- Phase 1 产生 **B-1 个分区**
- Phase 2 要求每个分区 **不超过 B 页**（否则无法全部放入 RAM 中的哈希表）
- 所以两趟最多处理 **(B-1) * B ~ B^2** 页数据
- 即：处理 X 页数据只需约 **B = sqrt(X)** 个缓冲页

注意：这假设哈希函数将记录 **均匀分布** 到各个分区！

如果某个分区超过 B 页怎么办？需要 **递归分区（Recursive Partitioning）**。

**English**：
**How big a table can we hash in exactly two passes?**
- Phase 1 produces B-1 partitions
- Phase 2 requires each partition to fit in memory (no more than B pages)
- So two passes handle up to **(B-1) * B ~ B^2** pages of data
- To hash X pages in 2 passes, need about **B = sqrt(X)** buffer pages

Note: this assumes the hash function distributes records **evenly** across partitions!

If a partition exceeds B pages, we need **recursive partitioning**.

**关联知识点**：`[[Memory Requirement for External Sorting]]`

---

### 11. Recursive Partitioning / 递归分区

> 📑 **Slides 32-35**
> ![Slide 32](images/lec09/slide-32.png)
> ![Slide 33](images/lec09/slide-33.png)
> ![Slide 34](images/lec09/slide-34.png)
> ![Slide 35](images/lec09/slide-35.png)

**中文解释**：
当某个分区 **大于 B 页** 时，该分区无法一次性放入内存的哈希表。解决方案：

**递归分区（Recursive Partitioning）**：
1. 对超大分区，使用 **另一个新的** 哈希函数 h_p1 再次进行 Divide
2. 产生更小的子分区
3. 如果子分区仍然太大，继续递归使用 h_p2, h_p3, ...
4. 最终所有分区都小于 B 页时，执行 Conquer 阶段

**重复键问题（Duplicates Wrinkle）**：
- 如果某个键值非常频繁（如性别列中的 "M"），即使递归分区也无法缩小
- 所有相同键值的记录 **必须** 进入同一个分区
- 无论用什么哈希函数，相同键值都映射到同一个桶
- 结果：递归分区对高频重复键 **无效** -- 分区大小不会减小

**English**：
When a partition exceeds B pages, it cannot fit in the in-memory hash table. Solution:

**Recursive Partitioning**:
1. Apply **another** hash function h_p1 to the oversized partition to re-divide it
2. Produces smaller sub-partitions
3. If sub-partitions are still too large, continue recursively with h_p2, h_p3, ...
4. Once all partitions are smaller than B pages, proceed with the Conquer phase

**Duplicates wrinkle**:
- If a key value is very frequent (e.g., "M" in a gender column), recursive partitioning cannot help
- All records with the same key **must** go to the same partition
- No matter which hash function is used, identical keys always hash to the same bucket
- Result: recursive partitioning is **ineffective** for highly duplicated keys -- the partition size does not shrink

**关联知识点**：`[[Data Skew]]` `[[Hash Collisions]]`

---

### 12. Sort vs. Hash: Comparison / 排序与哈希的对比

> 📑 **Slides 36-38**
> ![Slide 36](images/lec09/slide-36.png)
> ![Slide 37](images/lec09/slide-37.png)
> ![Slide 38](images/lec09/slide-38.png)

**中文解释**：
排序和哈希是 **对偶** 关系：

| 维度 | 排序 (Sorting) | 哈希 (Hashing) |
|------|--------------|---------------|
| **策略** | Conquer & Merge（先征服后合并） | Divide & Conquer（先划分后征服） |
| **两趟 I/O** | 4N | 4N |
| **两趟内存需求** | B ~ sqrt(N) | B ~ sqrt(N) |
| **输出** | 完全有序 | 相同值连续，但无全局顺序 |
| **适用场景** | ORDER BY, 需要排序的操作 | DISTINCT, GROUP BY, JOIN |

**关键区别**：
- 排序是 **过度** 的如果只需要分组 -- 分组不需要全局顺序
- 但排序有时仍然更好，因为排序后的数据可以服务更多后续操作

**English**：
Sorting and hashing have a **duality** relationship:

| Dimension | Sorting | Hashing |
|-----------|---------|---------|
| **Strategy** | Conquer & Merge | Divide & Conquer |
| **2-pass I/O** | 4N | 4N |
| **2-pass memory** | B ~ sqrt(N) | B ~ sqrt(N) |
| **Output** | Fully ordered | Matching values contiguous, no global order |
| **Use cases** | ORDER BY, sorted operations | DISTINCT, GROUP BY, JOIN |

**Key difference**: Sorting is **overkill** if we just want to group tuples together -- grouping does not require a total order. But sorting can sometimes be a win because sorted output serves more downstream operations.

**关联知识点**：`[[Query Optimization]]` `[[Sort-Merge Join]]` `[[Hash Join]]`

---

### 13. Parallelizing Hashing and Sorting / 并行化哈希与排序

> 📑 **Slides 39-42**
> ![Slide 39](images/lec09/slide-39.png)
> ![Slide 40](images/lec09/slide-40.png)
> ![Slide 41](images/lec09/slide-41.png)
> ![Slide 42](images/lec09/slide-42.png)

**中文解释**：
两种算法都可以 **跨多台机器并行化**：

**并行哈希**：
- Phase 0: 使用 **网络哈希函数 h_n** 将数据 shuffle 到不同机器
  - 扫描本地数据时流式发送到网络
  - h_n(key) 决定记录去哪台机器
- 每台接收机器同时执行 Phase 1 (h_p) 和 Phase 2 (h_r)
- 关键保证：h_n 确保相同键值的记录到达同一台机器

**并行排序**：
- Phase 0: 按 **值范围（value range）** 将数据 shuffle 到不同机器
  - 例如：机器 1 负责 [-inf, 10]，机器 2 负责 [11, 100]，机器 3 负责 [101, +inf]
- 每台接收机器独立执行外部归并排序
- **难点（data skew）**：如何确保每台机器分到的数据量大致相等？
  - 如果值分布不均匀，某些范围的数据可能远多于其他范围

**English**：
Both algorithms can be **parallelized across multiple machines**:

**Parallel hashing**:
- Phase 0: Use a **network hash function h_n** to shuffle data across machines
  - Stream records to the network as local data is scanned
  - h_n(key) determines which machine receives each record
- Each receiving machine independently runs Phase 1 (h_p) and Phase 2 (h_r)
- Key guarantee: h_n ensures all records with the same key arrive at the same machine

**Parallel sorting**:
- Phase 0: Shuffle data by **value range** across machines
  - E.g., Machine 1 handles [-inf, 10], Machine 2 handles [11, 100], Machine 3 handles [101, +inf]
- Each receiving machine independently runs external merge sort
- **Challenge (data skew)**: How to ensure each machine receives roughly equal data?
  - Uneven value distributions can cause some ranges to have far more data than others

**关联知识点**：`[[Parallel Query Processing]]` `[[Data Skew]]` `[[MapReduce]]`

---

### 14. Summary: Sort/Hash Duality / 总结：排序/哈希对偶

> 📑 **Slide 43**
> ![Slide 43](images/lec09/slide-43.png)

**中文解释**：
本讲核心总结：
- **排序/哈希对偶**：哈希 = 先划分后征服；排序 = 先征服后合并
- 如果只需要分组，排序是过度的，但有时仍然有优势
- 别忘了 **单遍流式处理** 和 **双缓冲** -- 可以用 CPU 工作隐藏 I/O 延迟
- 即使现在有 TB 级 RAM，**内存层次结构（memory hierarchy）** 仍然存在！

**English**：
Key takeaways:
- **Sort/Hash duality**: Hashing is Divide & Conquer; Sorting is Conquer & Merge
- Sorting is overkill if we just want to group tuples together, but sometimes a win anyhow
- Don't forget **one-pass streaming** and **double buffering** -- can hide I/O latency behind CPU work
- Even with TB of RAM today, we still have a **memory hierarchy**!

**关联知识点**：`[[Memory Hierarchy]]` `[[Query Execution]]`

---

## 重点难点 Key Takeaways

- **Out-of-core algorithms** process data larger than RAM using disk as overflow, with I/O count as the primary cost metric
- **External Merge Sort**: Pass 1 creates sorted runs of B pages; subsequent passes merge B-1 runs at a time. Cost = 2N * (1 + ceil(log_{B-1}(ceil(N/B))))
- **External Hashing**: Phase 1 (Divide) partitions data into B-1 buckets using h_p; Phase 2 (Conquer) rehashes each partition in-memory using h_r. Cost ~ 4N for two passes
- Both algorithms need **B ~ sqrt(N)** memory to complete in just 2 passes
- **Sort/Hash duality**: Sorting = Conquer then Merge; Hashing = Divide then Conquer
- Sorting provides a **total order** (needed for ORDER BY); hashing only **groups matching records** (sufficient for DISTINCT, GROUP BY)
- **Double buffering** overlaps I/O and CPU by using two sets of buffers and a dedicated I/O thread
- **Recursive partitioning** handles oversized hash partitions, but fails for highly duplicated keys
- Both algorithms parallelize naturally across machines: hashing uses h_n for network shuffle; sorting uses value-range partitioning (but must handle data skew)
- On exams: be able to compute the number of passes and total I/O cost for both algorithms given N and B

## 问题与疑惑 Questions
- [ ] In practice, how does a DBMS decide whether to use sorting or hashing for GROUP BY?
- [ ] How is data skew handled in parallel sorting -- what sampling techniques determine good range boundaries?
- [ ] When recursive partitioning fails due to duplicates, what fallback strategies does a real DBMS use?
- [ ] How does the cost change if we account for sequential vs. random I/O patterns in merge sort vs. hashing?

---

<details>
<summary>📎 Complete Slides Reference</summary>

![Slide 1](images/lec09/slide-01.png)
![Slide 2](images/lec09/slide-02.png)
![Slide 3](images/lec09/slide-03.png)
![Slide 4](images/lec09/slide-04.png)
![Slide 5](images/lec09/slide-05.png)
![Slide 6](images/lec09/slide-06.png)
![Slide 7](images/lec09/slide-07.png)
![Slide 8](images/lec09/slide-08.png)
![Slide 9](images/lec09/slide-09.png)
![Slide 10](images/lec09/slide-10.png)
![Slide 11](images/lec09/slide-11.png)
![Slide 12](images/lec09/slide-12.png)
![Slide 13](images/lec09/slide-13.png)
![Slide 14](images/lec09/slide-14.png)
![Slide 15](images/lec09/slide-15.png)
![Slide 16](images/lec09/slide-16.png)
![Slide 17](images/lec09/slide-17.png)
![Slide 18](images/lec09/slide-18.png)
![Slide 19](images/lec09/slide-19.png)
![Slide 20](images/lec09/slide-20.png)
![Slide 21](images/lec09/slide-21.png)
![Slide 22](images/lec09/slide-22.png)
![Slide 23](images/lec09/slide-23.png)
![Slide 24](images/lec09/slide-24.png)
![Slide 25](images/lec09/slide-25.png)
![Slide 26](images/lec09/slide-26.png)
![Slide 27](images/lec09/slide-27.png)
![Slide 28](images/lec09/slide-28.png)
![Slide 29](images/lec09/slide-29.png)
![Slide 30](images/lec09/slide-30.png)
![Slide 31](images/lec09/slide-31.png)
![Slide 32](images/lec09/slide-32.png)
![Slide 33](images/lec09/slide-33.png)
![Slide 34](images/lec09/slide-34.png)
![Slide 35](images/lec09/slide-35.png)
![Slide 36](images/lec09/slide-36.png)
![Slide 37](images/lec09/slide-37.png)
![Slide 38](images/lec09/slide-38.png)
![Slide 39](images/lec09/slide-39.png)
![Slide 40](images/lec09/slide-40.png)
![Slide 41](images/lec09/slide-41.png)
![Slide 42](images/lec09/slide-42.png)
![Slide 43](images/lec09/slide-43.png)

</details>
