# Lecture 5: B+ Tree Indexes

> 日期: 2026-02-09 | 难度: ⭐⭐⭐⭐ | 状态: 已完成

## 概要 Summary

B+ Tree 是数据库最核心的索引结构，解决了 Heap File（读慢）和 Sorted File（写慢）的权衡问题，同时支持高效的等值查询和范围查询。

## 核心知识点 Key Concepts

### 1. 动机：为什么需要索引？ / Why Index?

**中文解释**：
Lecture 4 揭示了一个困境：Heap File 写快读慢（insert: 2D, search: B/2·D），Sorted File 读快写慢（search: log₂B·D, insert: (log₂B+B)·D）。没有完美选择。

**Index 的解决方案**：数据存在 Heap File（保留快速 insert），在 search key 上建额外的数据结构（Index），让查找也接近 log 级别。两全其美。

**English**：
An index is a separate data structure that enables fast lookup by search key while keeping the actual data in a heap file for fast inserts. It resolves the fundamental read-write trade-off between heap and sorted files.

**关联知识点**：`[[Cost Models]]` `[[Heap File]]` `[[Sorted File]]`

---

### 2. 从 Sorted File 到 B+ Tree 的演化 / Evolution

**中文解释**：
Sorted File 的二分查找需要 log₂(B) 次 I/O。如果我们增大每次比较的 "扇出"（fanout），就能大幅减少层数：

| 方案 | Fanout | 搜索 1M 页 |
|------|--------|------------|
| Binary Search | 2 | ~20 次 I/O |
| B+ Tree (F=100) | 100 | 3 次 I/O |
| B+ Tree (F=1000) | 1000 | 2 次 I/O |

每个节点存多个 key，一次 I/O 读一个节点就能排除大量候选。这就是 B+ Tree 的核心思路。

**English**：
By increasing fanout from 2 (binary search) to hundreds or thousands (B+ Tree nodes), we reduce tree height from ~20 to 3-4, dramatically cutting I/O for searches.

**关联知识点**：`[[Binary Search]]` `[[Fanout]]`

---

### 3. B+ Tree 结构 / B+ Tree Structure

**中文解释**：
B+ Tree 有两种节点：

**Interior Nodes（内部节点）**：
- 只存 keys + pointers，用于**导航**
- 不存任何数据条目
- 每个 key 划分左右子树的范围

**Leaf Nodes（叶节点）**：
- 存实际的 **data entries**：(key, recordId) 对
- 叶节点之间有 **prev/next 指针**，形成双向链表
- 所有数据条目都在叶子层，且按 key 排序

```
        [Interior: 17, 42]
       /        |          \
  [Leaf: 3,5,11] → [Leaf: 17,23,31] → [Leaf: 42,58,67]
  ↑ prev/next pointers between leaves ↑
```

**English**：
Interior nodes contain only keys and pointers for routing searches. Leaf nodes contain the actual data entries (key, recordId) and are linked together via prev/next pointers forming a doubly-linked list. All data lives at the leaf level.

**B+ Tree vs B Tree**：
- B+ Tree：数据只在叶子 → 叶子链表支持高效范围查询
- B Tree：数据在所有节点 → 无法高效做范围扫描

**关联知识点**：`[[Leaf Node]]` `[[Interior Node]]` `[[Linked List]]`

---

### 4. Interior Node 路由规则 / Routing Rules

**中文解释**：
Interior node 中每个 key Kᵢ 和指针 Pᵢ 的关系：

```
  P₀  | K₁ | P₁ | K₂ | P₂ | K₃ | P₃
```

- **P₀** 指向所有 key **< K₁** 的子树
- **Pᵢ** 指向所有 key **≥ Kᵢ 且 < Kᵢ₊₁** 的子树
- **最右指针** 指向所有 key **≥ 最后一个 K** 的子树

搜索时：从根开始，比较目标值与节点中的 keys，选择正确的指针向下走。

**English**：
For an interior node with keys K₁ < K₂ < ... < Kₙ and pointers P₀, P₁, ..., Pₙ: pointer Pᵢ leads to the subtree containing all keys K where Kᵢ ≤ K < Kᵢ₊₁. This invariant guides search from root to leaf.

**关联知识点**：`[[Search Algorithm]]` `[[Tree Traversal]]`

---

### 5. B+ Tree 容量与层数 / Capacity and Height

**中文解释**：
一个 order 为 d 的 B+ Tree：
- 每个非根节点：最少 d 个 key，最多 2d 个 key
- 根节点：最少 1 个 key，最多 2d 个 key
- Fanout（每个节点的子指针数）：d+1 到 2d+1

**实际规模**：
- 典型 page size = 4KB，key+pointer ≈ 20 bytes
- Fanout ≈ 200-2000
- 3 层 B+ Tree 可以索引 **数十亿条记录**
- 根节点常驻内存，所以实际查找只需 2-3 次磁盘 I/O

**English**：
With real-world fanout of 200-2000, a 3-4 level B+ Tree can index billions of records. Since the root is typically cached in memory, an equality search costs only 2-3 disk I/Os.

**关联知识点**：`[[Occupancy Invariant]]` `[[Tree Height]]`

---

### 6. 占用率不变量 / Occupancy Invariant

**中文解释**：
B+ Tree 对每个节点的填充率有严格要求：

| | 最少 | 最多 |
|---|---|---|
| **非根节点** | d entries | 2d entries |
| **根节点** | 1 entry | 2d entries |

这保证了：
- 树始终**平衡**（所有叶子在同一层）
- 空间利用率至少 **50%**
- 搜索性能有上界保证

**English**：
The occupancy invariant ensures every non-root node is at least half full (d to 2d entries). This guarantees the tree remains balanced and space utilization is at least 50%.

**关联知识点**：`[[Tree Balance]]` `[[Fill Factor]]`

---

### 7. 搜索操作 / Search

**中文解释**：

**Equality Search**（等值查询）：
1. 从根节点开始
2. 在当前节点中找到正确的指针（比较 key）
3. 沿指针下降到子节点
4. 重复直到到达叶节点
5. 在叶节点中找到目标 key

代价：**log_F(N)** 次 I/O（F=fanout, N=记录数）

**Range Search**（范围查询）：
1. 先用 Equality Search 找到范围起点的叶节点
2. 沿叶节点的 **next 指针** 顺序扫描
3. 直到超出范围上界

代价：**log_F(N) + 匹配页数** 次 I/O

**English**：
Equality search: traverse from root to leaf following pointers = log_F(N) I/Os. Range search: find start leaf + follow next pointers across leaves = log_F(N) + matching pages.

**例子**：F=200, N=8,000,000 → log₂₀₀(8M) ≈ 3 次 I/O

**关联知识点**：`[[Equality Search]]` `[[Range Search]]` `[[Leaf Linked List]]`

---

### 8. 插入 — 简单情况 / Insert (Simple Case)

**中文解释**：
1. 搜索到正确的叶节点
2. 如果叶节点有空间（< 2d entries）→ 直接插入，保持排序
3. 完成

**English**：
If the target leaf has space (fewer than 2d entries), simply insert the new entry in sorted order. No structural changes needed.

**关联知识点**：`[[Leaf Node]]` `[[Sorted Insert]]`

---

### 9. 插入 — 叶节点分裂 + Copy Up / Leaf Split

**中文解释**：
叶节点已满（2d entries），需要分裂：
1. 将 2d+1 个 entries 分成两半
2. 左叶保留前 d 个，右叶获得后 d+1 个
3. **Copy Up**：右叶的第一个 key **复制**一份到 parent

为什么是 **Copy** Up？因为叶节点存的是实际数据条目 (key, recordId)，如果移走就丢数据了。必须保留原件，复制一份给 parent 做路标。

**English**：
When a leaf is full, split it: left gets first d entries, right gets last d+1. The first key of the right leaf is **copied up** to the parent. Copy (not move) because leaf entries are actual data — removing them would lose data.

**关联知识点**：`[[Copy Up]]` `[[Leaf Split]]`

---

### 10. 插入 — 内部节点分裂 + Push Up / Interior Split

**中文解释**：
如果 parent 也满了，需要分裂内部节点：
1. 将 2d+1 个 keys 分成两半
2. 中间的 key **Push Up**（移走）到更上层的 parent
3. 左右各得 d 个 keys

为什么是 **Push** Up？因为内部节点的 key 只是路标（导航用），不存数据。移走不丢任何东西，放到上层继续做路标。

**Copy Up vs Push Up 对比**：

| | Copy Up (叶分裂) | Push Up (内部分裂) |
|---|---|---|
| **操作** | 复制 key 到 parent | 移动 key 到 parent |
| **原因** | 叶存数据，不能丢 | 内部只存路标，可以移 |
| **结果** | key 在叶和 parent 都有 | key 只在 parent |

**树的生长**：如果 split 一直传播到根，根也分裂，生成新根 → 树长高一层。B+ Tree 总是**从底向上生长**，始终保持平衡。

**English**：
When an interior node is full, split it and **push up** the middle key to the parent. Push (not copy) because interior keys are just routing guides — moving them loses no data. If splits propagate to the root, a new root is created and the tree grows taller. Growth is always bottom-up, maintaining perfect balance.

**关联知识点**：`[[Push Up]]` `[[Interior Split]]` `[[Tree Growth]]`

---

### 11. 删除（简化版） / Delete (Simplified)

**中文解释**：
简化策略（本课程范围）：
1. 搜索到包含目标 key 的叶节点
2. 直接删除该 data entry
3. **不做合并、不做重分配**，即使节点低于半满

为什么可以简化？
- 实际中节点很少降到半满以下
- 完整 delete 算法（合并 merge + 重分配 redistribute）非常复杂
- 定期重建索引比维护完美平衡更实际

**English**：
Simplified delete: find the leaf, remove the entry, done. We don't enforce the occupancy invariant on delete in this course. The full delete algorithm (merge + redistribute) is complex and rarely needed in practice — periodic index rebuilds are more practical.

**关联知识点**：`[[Delete]]` `[[Merge]]` `[[Redistribute]]`

---

### 12. Bulk Loading / 批量加载

**中文解释**：
要建立一个新 B+ Tree 索引，如果逐条 insert 效率极低（每条都要从根遍历到叶）。

**Bulk Loading 步骤**：
1. **排序**所有数据按 search key
2. 从左到右**顺序填充**叶节点到指定 fill factor
3. 自底向上构建内部节点

**优势 vs Repeated Inserts**：

| | Bulk Loading | Repeated Inserts |
|---|---|---|
| I/O 模式 | 顺序写 | 随机读写 |
| 空间利用率 | 可控 fill factor | ~50%（频繁 split） |
| 总 I/O 次数 | 少（无重复遍历） | 多（每条从根到叶） |
| 缓存效率 | 好（顺序处理） | 差（随机访问） |
| 磁盘布局 | 叶子连续 | 叶子分散 |

**English**：
Bulk loading: sort data, fill leaves left-to-right to a fill factor, build interior nodes bottom-up. Much faster than repeated inserts due to sequential I/O, better space utilization, and fewer total I/Os.

**关联知识点**：`[[Fill Factor]]` `[[Sequential I/O]]` `[[Index Rebuild]]`

---

## 重点难点 Key Takeaways

- ✅ **B+ Tree 解决 Heap/Sorted 权衡**：数据在 Heap File，索引加速查找
- ✅ **所有数据在叶子层**：叶节点存 (key, recordId)，内部节点只导航
- ✅ **叶子双向链表**：支持高效范围查询（找到起点后顺序扫描）
- ✅ **高 fanout = 低树高**：实际 3-4 层可索引数十亿记录
- ✅ **Occupancy Invariant**：非根节点 d 到 2d entries，保证 ≥50% 利用率
- ✅ **Copy Up vs Push Up**：叶分裂复制（保数据），内部分裂移动（只是路标）
- ✅ **树从底向上生长**：根分裂时树长高，始终平衡
- ✅ **Bulk Loading 远优于逐条插入**：顺序 I/O + 可控 fill factor + 更少总 I/O

## 为什么这很重要 Why This Matters

- B+ Tree 是 **PostgreSQL、MySQL、Oracle** 等几乎所有关系数据库的默认索引
- `CREATE INDEX` 命令背后就是建 B+ Tree
- 理解 B+ Tree 是理解**查询优化**的基础
- `EXPLAIN` 中的 "Index Scan" 就是 B+ Tree 搜索

## 问题与疑惑 Questions

- [x] 为什么数据只存在叶子？→ 支持范围查询（叶子链表顺序扫描）
- [x] Copy Up vs Push Up？→ 叶存数据不能丢(copy)，内部只是路标可以移(push)
- [x] 完整 delete 算法需要掌握吗？→ 不在课程范围，Slide 33 明确说明
- [x] Bulk Loading 比逐条插入好在哪？→ 顺序 I/O、可控 fill factor、更少 I/O

---

## Slides 课件

> 共 44 页 | 来源: [lec05-b-tree-indexes.pdf](../materials/slides/lec05-b-tree-indexes.pdf)

<details>
<summary>点击展开全部 Slides</summary>

![Slide 01](images/lec05/slide-01.png)
![Slide 02](images/lec05/slide-02.png)
![Slide 03](images/lec05/slide-03.png)
![Slide 04](images/lec05/slide-04.png)
![Slide 05](images/lec05/slide-05.png)
![Slide 06](images/lec05/slide-06.png)
![Slide 07](images/lec05/slide-07.png)
![Slide 08](images/lec05/slide-08.png)
![Slide 09](images/lec05/slide-09.png)
![Slide 10](images/lec05/slide-10.png)
![Slide 11](images/lec05/slide-11.png)
![Slide 12](images/lec05/slide-12.png)
![Slide 13](images/lec05/slide-13.png)
![Slide 14](images/lec05/slide-14.png)
![Slide 15](images/lec05/slide-15.png)
![Slide 16](images/lec05/slide-16.png)
![Slide 17](images/lec05/slide-17.png)
![Slide 18](images/lec05/slide-18.png)
![Slide 19](images/lec05/slide-19.png)
![Slide 20](images/lec05/slide-20.png)
![Slide 21](images/lec05/slide-21.png)
![Slide 22](images/lec05/slide-22.png)
![Slide 23](images/lec05/slide-23.png)
![Slide 24](images/lec05/slide-24.png)
![Slide 25](images/lec05/slide-25.png)
![Slide 26](images/lec05/slide-26.png)
![Slide 27](images/lec05/slide-27.png)
![Slide 28](images/lec05/slide-28.png)
![Slide 29](images/lec05/slide-29.png)
![Slide 30](images/lec05/slide-30.png)
![Slide 31](images/lec05/slide-31.png)
![Slide 32](images/lec05/slide-32.png)
![Slide 33](images/lec05/slide-33.png)
![Slide 34](images/lec05/slide-34.png)
![Slide 35](images/lec05/slide-35.png)
![Slide 36](images/lec05/slide-36.png)
![Slide 37](images/lec05/slide-37.png)
![Slide 38](images/lec05/slide-38.png)
![Slide 39](images/lec05/slide-39.png)
![Slide 40](images/lec05/slide-40.png)
![Slide 41](images/lec05/slide-41.png)
![Slide 42](images/lec05/slide-42.png)
![Slide 43](images/lec05/slide-43.png)
![Slide 44](images/lec05/slide-44.png)

</details>
