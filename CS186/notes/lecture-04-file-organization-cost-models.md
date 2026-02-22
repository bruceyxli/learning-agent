# Lecture 4: File Organization — Cost Models & Intro to Indexes

> 日期: 2026-02-09 | 难度: ⭐⭐⭐ | 状态: 已完成

## 概要 Summary

用代价模型 (B, R, D) 量化比较 Heap File 和 Sorted File 在五种操作上的 I/O 代价，揭示两者的权衡关系，并引入 Index（索引）作为更优解。

## 核心知识点 Key Concepts

### 1. 代价模型的动机 / Why Cost Models?

**中文解释**：
Big-O 在数据库场景下不够用——常数因子非常重要。一次磁盘 I/O (5ms) 比一万次内存操作 (0.01ms) 还慢。所以数据库用 **I/O 次数** 作为代价的衡量单位。

**English**：
Big-O ignores constant factors that matter greatly in DBMS. Disk I/O is the bottleneck, so we count **number of I/O operations** as the cost metric. This is the foundation of query optimization.

**关联知识点**：`[[查询优化]]` `[[PostgreSQL EXPLAIN]]`

---

### 2. 代价模型三变量 / Cost Model Variables (B, R, D)

**中文解释**：

| 变量 | 含义 | 英文 |
|------|------|------|
| **B** | 文件占的数据页总数 | Number of data Blocks |
| **R** | 每页能放多少条记录 | Records per block |
| **D** | 读/写一个页的平均耗时 | avg Disk I/O time |

**代价 = I/O 次数 × D**

**简化假设**（分析时忽略）：
- 顺序 vs 随机 I/O 差异
- 预取（prefetching）和缓存命中
- CPU 开销
- Header page I/O

**其他假设**：
- Insert/Delete 只操作单条记录
- Equality Search 只有一个匹配
- Heap File insert 追加到末尾
- Sorted File 是 packed（无空洞）且按 search key 排序

**关联知识点**：`[[Disk I/O]]` `[[Buffer Management]]`

---

### 3. Scan All Records / 全表扫描

**中文解释**：
读取文件中所有记录。无论 Heap 还是 Sorted，都必须读全部 B 页。

| | Heap File | Sorted File |
|---|---|---|
| **代价** | **B·D** | **B·D** |

**English**：
Both file organizations must read all B pages. Scan cost is identical.

**关联知识点**：`[[Full Table Scan]]` `[[Sequential I/O]]`

---

### 4. Equality Search / 等值查询

**中文解释**：
查找一条特定记录（假设唯一匹配）。

**Heap File**：线性扫描，平均扫到中间。
$$E[\text{pages}] = \sum_{i=1}^{B} i \cdot \frac{1}{B} = \frac{B+1}{2} \approx \frac{B}{2}$$

**Sorted File**：二分查找，每次排除一半。
$$\text{pages} = \log_2(B)$$

| | Heap File | Sorted File |
|---|---|---|
| **代价** | **0.5·B·D** | **log₂(B)·D** |

**例子**：B=10,000 → Heap 5,000 次 vs Sorted 14 次，差 **350 倍**。

**关联知识点**：`[[Binary Search]]` `[[Linear Scan]]`

---

### 5. Range Search / 范围查询

**中文解释**：
查找一个范围内的所有匹配记录。

**Heap File**：数据无序，匹配记录可能在任何页 → 全扫描。
**Sorted File**：二分找到范围起点，然后顺序读匹配的连续页。

| | Heap File | Sorted File |
|---|---|---|
| **代价** | **B·D** | **(log₂(B) + pages)·D** |

其中 pages = 匹配记录跨越的页数。

**关联知识点**：`[[Range Query]]` `[[Sequential Scan]]`

---

### 6. Insert / 插入

**中文解释**：
**Heap File**：追加到末尾。读最后一页 + 写回 = 2 次 I/O。与文件大小无关。
**Sorted File**：二分找到正确位置 + 后面所有记录右移（平均半个文件，每页读+写）。

| | Heap File | Sorted File |
|---|---|---|
| **代价** | **2·D** | **(log₂(B) + B)·D** |

**English**：
Heap insert is O(1) — just append. Sorted insert is O(N) — must shift half the file to maintain order.

**关联知识点**：`[[Heap File Append]]` `[[Sorted File Maintenance]]`

---

### 7. Delete / 删除

**中文解释**：
Delete = 先找到记录 + 删除并维护结构。

**Heap File**：线性扫描找到（B/2），写回该页（+1）。
**Sorted File**：二分找到（log₂B），后续记录全部左移（B 次 I/O：B/2 页 × 读+写）。

| | Heap File | Sorted File |
|---|---|---|
| **代价** | **(0.5·B + 1)·D** | **(log₂(B) + B)·D** |

**关联知识点**：`[[Packed Layout]]` `[[Record Shifting]]`

---

### 8. 完整代价对比表 / Complete Cost Comparison

| 操作 | Heap File | Sorted File | 谁赢？ |
|------|-----------|-------------|--------|
| Scan | B·D | B·D | 平手 |
| Equality Search | 0.5·B·D | log₂(B)·D | Sorted |
| Range Search | B·D | (log₂(B)+pages)·D | Sorted |
| Insert | 2·D | (log₂(B)+B)·D | **Heap** |
| Delete | (0.5·B+1)·D | (log₂(B)+B)·D | **Heap** |

**核心结论**：没有一个方案在所有操作上都赢。Sorted 读快写慢，Heap 写快读慢。

**关联知识点**：`[[Index]]` `[[B+ Tree]]` `[[Query Optimization]]`

---

### 9. Index（索引）概念 / Introduction to Indexes

**中文解释**：
Index 是一个额外的数据结构，加速按 search key 的查找和修改。数据本身仍存在 Heap File 中。

**三个核心概念**：

| 概念 | 英文 | 解释 |
|------|------|------|
| **Search Key** | 搜索键 | 表中任意列或多列组合，不需要唯一 |
| **Data Entry** | 数据条目 | 索引中存的内容：**(key, recordId)** 对 |
| **Lookup** | 查找 | 支持等值、范围等操作 |

**工作方式**：
```
Index                              Heap File
┌─────────────────────┐           ┌──────────────────┐
│ (key=3,  rid) ──────────────→   │ 完整记录         │
│ (key=42, rid) ──────────────→   │ 完整记录         │
└─────────────────────┘           └──────────────────┘
  只存 key + 指针                   完整数据
```

**索引类型**：

| 类型 | 支持的查找 | 适用场景 |
|------|-----------|---------|
| **B+ Tree** | 等值 + 范围 | 最通用 |
| **Hash** | 只有等值 | 等值查询极快 |
| **R-Tree** | 2D 空间区域 | 地理数据 |
| **GiST** | 通用搜索 | 可扩展框架 |

**English**：
An index is a data structure enabling fast lookup and modification by search key. Data entries are (key, recordId) pairs pointing to records in heap files. B+ Trees support both equality and range lookups.

**关联知识点**：`[[B+ Tree]]` `[[Hash Index]]` `[[Record ID]]`

---

## 重点难点 Key Takeaways

- ✅ **Big-O 不够用**：数据库用 I/O 次数 × D 作为代价，常数因子很重要
- ✅ **三变量 B, R, D**：B=页数，R=每页记录数，D=单次 I/O 时间
- ✅ **Heap vs Sorted 的权衡**：Heap 写快读慢，Sorted 读快写慢，没有绝对赢家
- ✅ **Sorted 的 insert/delete 都是 O(N)**：因为 packed 要求移动记录，每页需要读+写=2 I/O
- ✅ **Index 的本质**：额外数据结构存 (key, recordId)，加速查找而不改变数据文件
- ✅ **B+ Tree 是最通用的索引**：同时支持等值和范围查询

## 为什么这很重要 Why This Matters

- **查询优化器**用代价模型选择最优执行计划
- 理解 Heap/Sorted 的局限性是理解 **B+ Tree** 设计动机的前提
- PostgreSQL 的 `EXPLAIN` 输出的 cost 就是基于这个代价模型

## 问题与疑惑 Questions

- [x] 为什么 Big-O 在数据库中不够用？→ 常数因子（磁盘 I/O 时间）非常重要
- [x] Sorted File 的 delete 为什么移动部分是 B 而不是 B/2？→ B/2 页 × 2（读+写）= B
- [x] 为什么 Heap 和 Sorted 没有绝对赢家？→ 读与写的权衡
- [x] Index 的 data entry 存什么？→ (key, recordId)，指向 Heap File 中的完整记录

---

## Slides 课件

> 共 44 页 | 来源: [lec04-b-plus-trees-i.pdf](../materials/slides/lec04-b-plus-trees-i.pdf)

<details>
<summary>点击展开全部 Slides</summary>

![Slide 01](images/lec04/slide-01.png)
![Slide 02](images/lec04/slide-02.png)
![Slide 03](images/lec04/slide-03.png)
![Slide 04](images/lec04/slide-04.png)
![Slide 05](images/lec04/slide-05.png)
![Slide 06](images/lec04/slide-06.png)
![Slide 07](images/lec04/slide-07.png)
![Slide 08](images/lec04/slide-08.png)
![Slide 09](images/lec04/slide-09.png)
![Slide 10](images/lec04/slide-10.png)
![Slide 11](images/lec04/slide-11.png)
![Slide 12](images/lec04/slide-12.png)
![Slide 13](images/lec04/slide-13.png)
![Slide 14](images/lec04/slide-14.png)
![Slide 15](images/lec04/slide-15.png)
![Slide 16](images/lec04/slide-16.png)
![Slide 17](images/lec04/slide-17.png)
![Slide 18](images/lec04/slide-18.png)
![Slide 19](images/lec04/slide-19.png)
![Slide 20](images/lec04/slide-20.png)
![Slide 21](images/lec04/slide-21.png)
![Slide 22](images/lec04/slide-22.png)
![Slide 23](images/lec04/slide-23.png)
![Slide 24](images/lec04/slide-24.png)
![Slide 25](images/lec04/slide-25.png)
![Slide 26](images/lec04/slide-26.png)
![Slide 27](images/lec04/slide-27.png)
![Slide 28](images/lec04/slide-28.png)
![Slide 29](images/lec04/slide-29.png)
![Slide 30](images/lec04/slide-30.png)
![Slide 31](images/lec04/slide-31.png)
![Slide 32](images/lec04/slide-32.png)
![Slide 33](images/lec04/slide-33.png)
![Slide 34](images/lec04/slide-34.png)
![Slide 35](images/lec04/slide-35.png)
![Slide 36](images/lec04/slide-36.png)
![Slide 37](images/lec04/slide-37.png)
![Slide 38](images/lec04/slide-38.png)
![Slide 39](images/lec04/slide-39.png)
![Slide 40](images/lec04/slide-40.png)
![Slide 41](images/lec04/slide-41.png)
![Slide 42](images/lec04/slide-42.png)
![Slide 43](images/lec04/slide-43.png)
![Slide 44](images/lec04/slide-44.png)

</details>
