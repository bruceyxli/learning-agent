# Lecture 7: Spatial Indexes

> 日期: 2026-02-24 | 难度: ⭐⭐⭐ | 状态: 学习中

## 概要 Summary
This lecture introduces the **K-d tree**, a spatial index structure for multi-dimensional data that supports equality search, range search, and nearest neighbor search — problems that B+ trees cannot efficiently handle.

## 核心知识点 Key Concepts

### 1. Motivation for Spatial Indexes / 空间索引的动机

> 📑 **Slides 1-4**
> ![Slide 1](images/lec07/slide-01.png)
> ![Slide 2](images/lec07/slide-02.png)
> ![Slide 3](images/lec07/slide-03.png)
> ![Slide 4](images/lec07/slide-04.png)

**中文解释**：
B+ 树的搜索键是单列或多列的组合，但它本质上只能沿 **一个维度** 排序。当数据是多维的（如二维坐标点），我们需要一种能同时处理多个维度查询的索引结构。

**English**：
B+ trees index data along a single dimension. For multi-dimensional data (e.g., 2D points), we need an index that supports:
- **Equality search**: Does point (x, y) exist?
- **Range search**: Find all points within a rectangular region
- **Nearest neighbor**: Find the closest point to a given (x, y)

**例子 Example**：
- **Astronomy（天文学）**: Map of stars with (x, y) coordinates — find stars in a region, find nearest star
- **Games（游戏）**: Objects in a game world — detect collisions, determine which objects to render on screen

**关联知识点**：`[[B+ Tree]]` `[[Range Search]]`

---

### 2. K-d Tree Concept / K-d 树的基本概念

> 📑 **Slide 5**
> ![Slide 5](images/lec07/slide-05.png)

**中文解释**：
K-d 树（K-dimensional tree）是一种平衡二叉树，通过在 **多个维度上交替分割** 来组织多维数据。与 B+ 树只在一个维度上分割不同，K-d 树能高效地支持多维查询。

**English**：
The **K-d tree** (K-dimensional tree), invented by Jon Bentley (1975), is a balanced binary tree that splits on **multiple dimensions** in alternation. Key properties:
- Balanced binary tree structure
- Splits alternate between dimensions (x, y, x, y, ...)
- Supports equality, range, and nearest neighbor search
- Height is **log₂(n)** for n points

**关联知识点**：`[[B+ Tree]]` `[[Binary Search Tree]]`

---

### 3. K-d Tree Construction / K-d 树的构建

> 📑 **Slides 6-14**
> ![Slide 6](images/lec07/slide-06.png)
> ![Slide 7](images/lec07/slide-07.png)
> ![Slide 8](images/lec07/slide-08.png)
> ![Slide 9](images/lec07/slide-09.png)
> ![Slide 10](images/lec07/slide-10.png)
> ![Slide 11](images/lec07/slide-11.png)
> ![Slide 12](images/lec07/slide-12.png)
> ![Slide 13](images/lec07/slide-13.png)
> ![Slide 14](images/lec07/slide-14.png)

**中文解释**：
构建步骤：
1. 如果只有一个点，它就是叶节点
2. 否则，用一条垂直于某个轴的线将点分成两半
3. 对两半递归地构建 K-d 树

分割规则：
- **轮流交替（Round-robin）**：先按 x 分，再按 y 分，再按 x...
- **按中位数分割（Median split）**：保证树是平衡的，每侧大约一半的点

**English**：
Construction algorithm:
1. Single point → leaf node
2. Otherwise, divide points in half by a line **perpendicular to one axis**
3. Recursively build K-d trees for each half

Split rules:
- **Round-robin** across dimensions: x → y → x → y → ...
- Split on the **median** value to keep the tree **balanced**

**例子 Example**：
With 8 points (A-H) in 2D:
```
Step 1: Split by x at median x₁  →  left half | right half
Step 2: Split by y at median y₁, y₂  →  further subdivide
Step 3: Split by x again at x₂  →  keeps alternating
...until each leaf has one point
```

Final tree structure:
```
              x₁
            /      \
          y₁        y₂
         /  \      /   \
        A    B    x₂    y₃
                 / \    / \
                C   D  E   F
                          / \
                         G   H
```

Optional: connect leaf pages (like B+ tree) to speed up full scans.

**关联知识点**：`[[Balanced Tree]]` `[[Median]]`

---

### 4. K-d Tree Equality Search & Cost / 等值查询及代价

> 📑 **Slides 15-18**
> ![Slide 15](images/lec07/slide-15.png)
> ![Slide 16](images/lec07/slide-16.png)
> ![Slide 17](images/lec07/slide-17.png)
> ![Slide 18](images/lec07/slide-18.png)

**中文解释**：
查找一个点的步骤：
1. 从根节点开始
2. 根据当前分割维度比较：如果该节点按 x 分割，比较目标的 x 值；按 y 分割则比较 y 值
3. 走向左子树或右子树
4. 重复直到找到叶节点

**English**：
To find a point (e.g., point D):
1. Start at root — compare D.x with x₁ → go left or right
2. Next level — compare D.y with y₁ → go left or right
3. Continue until reaching the leaf node

**Cost (assuming Alt 2 index)**:

| Operation | Formula |
|-----------|---------|
| Index traversal | log₂(B·R) |
| Read index leaf page | +1 |
| Read heap file page | +1 |
| **Total** | **(log₂(B·R) + 2) · D** |

Where: B = # data blocks, R = # records per block, D = avg disk I/O time

**关联知识点**：`[[B+ Tree Equality Search]]` `[[I/O Cost Model]]`

---

### 5. K-d Tree Range Search / 范围查询

> 📑 **Slides 19-24**
> ![Slide 19](images/lec07/slide-19.png)
> ![Slide 20](images/lec07/slide-20.png)
> ![Slide 21](images/lec07/slide-21.png)
> ![Slide 22](images/lec07/slide-22.png)
> ![Slide 23](images/lec07/slide-23.png)
> ![Slide 24](images/lec07/slide-24.png)

**中文解释**：
范围查询：找到矩形区域 r = [x_s, x_e] × [y_s, y_e] 内的所有点。

算法：从根节点递归搜索，根据分割维度判断是否需要搜索左子树、右子树、或两者都搜索。如果查询范围完全在分割线一侧，只需搜索一侧；如果跨越分割线，两侧都需要搜索。

**English**：
Find all points within rectangle r = [x_s, x_e] × [y_s, y_e]:

```python
def search(n):
    if n is a leaf:
        print n if n is in r
    elif n splits by x:
        if x_s <= n.x: search(n.left)
        if x_e >= n.x: search(n.right)
    else:  # split by y
        if y_s <= n.y: search(n.left)
        if y_e >= n.y: search(n.right)
```

Key insight: we **prune subtrees** that cannot contain points in the query range — we only descend into a subtree if the range overlaps with that subtree's region.

**Cost**:

| Step | I/Os |
|------|------|
| One tree traversal | log₂(B·R) + 1 |
| Repeat for each matching page | × #pages |
| **Total** | **(log₂(B·R) + 1) · #pages · D** |

(Simplified in cost table as `(log₂(B·R) + 2·#pages) · D`)

**关联知识点**：`[[B+ Tree Range Search]]` `[[Tree Pruning]]`

---

### 6. K-d Tree Insert & Delete / 插入与删除

> 📑 **Slides 25-27**
> ![Slide 25](images/lec07/slide-25.png)
> ![Slide 26](images/lec07/slide-26.png)
> ![Slide 27](images/lec07/slide-27.png)

**中文解释**：
插入操作：
1. 搜索树找到应该插入的堆文件页
2. 读取该页并在内存中修改
3. 写回修改后的树叶节点和堆文件页

删除操作类似。

**English**：
**Insertion**:
1. Search tree to find the correct heap file page → log₂(B·R) + 1 I/Os
2. Read the corresponding page → 1 I/O
3. Write back modified tree leaf + heap file page → 2 I/Os
- **Total: (log₂(B·R) + 4) · D**

**Deletion** is similar: **(log₂(B·R) + 4) · D**

**Complete Cost Table**:

| Operation | Heap File | Sorted File | Clustered B+ Tree | K-d Tree |
|-----------|-----------|-------------|-------------------|----------|
| Scan all | B·D | B·D | 3/2·B·D | B·D |
| Equality | 0.5·B·D | log₂(B)·D | (log_F(BR/E)+2)·D | (log₂(BR)+2)·D |
| Range | B·D | (log₂B+pages)·D | (log_F(BR/E)+3·pages)·D | (log₂(BR)+2·#pages)·D |
| Insert | 2·D | (log₂B+B)·D | (log_F(BR/E)+4)·D | (log₂(BR)+4)·D |
| Delete | (0.5B+1)·D | (log₂B+B)·D | (log_F(BR/E)+4)·D | (log₂(BR)+4)·D |

**关联知识点**：`[[I/O Cost Model]]` `[[B+ Tree Insert]]`

---

### 7. Nearest Neighbor Search / 最近邻搜索

> 📑 **Slides 28-45**
> ![Slide 28](images/lec07/slide-28.png)
> ![Slide 29](images/lec07/slide-29.png)
> ![Slide 30](images/lec07/slide-30.png)
> ![Slide 31](images/lec07/slide-31.png)
> ![Slide 32](images/lec07/slide-32.png)
> ![Slide 35](images/lec07/slide-35.png)
> ![Slide 36](images/lec07/slide-36.png)
> ![Slide 39](images/lec07/slide-39.png)
> ![Slide 42](images/lec07/slide-42.png)
> ![Slide 43](images/lec07/slide-43.png)
> ![Slide 44](images/lec07/slide-44.png)
> ![Slide 45](images/lec07/slide-45.png)

**中文解释**：
给定一个点 P，找到数据库中离它最近的点。P 不需要已存在于数据库中。

**朴素方法**：扫描所有点，计算距离 → O(n)，太慢了

**错误的 K-d 树方法**：只搜索 P 会被插入的子树，返回该子树中最近的点。这不对！因为最近的点可能在另一个子树中（如 Slide 30 中的例子）。

**正确的算法**：
1. 从根节点向下遍历，找到 P 所在的叶子区域
2. 记录目前找到的最近点（best so far）
3. **回溯（backtrack）**：返回上层，检查另一侧子树
4. **剪枝（pruning）**：如果当前最近距离 < 到分割线的距离，则无需搜索那一侧（不可能有更近的点）
5. 直到确认没有更近的点为止

**English**：
Given point P, find the closest point in the database. "Closest" is defined by a metric (e.g., Euclidean distance).

**Naive approach**: scan all points → O(n). Can we do better?

**Wrong K-d tree approach**: just descend to where P would be inserted, return closest point in that subtree. **This fails** because the actual nearest neighbor might be in a different subtree (see Slide 30 — P's nearest neighbor is B, but B is in a completely different subtree than where P lands).

**Correct algorithm**:
1. Traverse down to find the leaf region containing P
2. Track the **closest point found so far**
3. **Backtrack up the tree**, checking sibling subtrees
4. **Prune**: if dist(P, best) < distance to the splitting plane, skip that subtree — no point there can be closer
5. Stop when all reachable subtrees have been checked

**例子 Example** (from slides):
```
Searching for NN of P:
1. Descend tree → reach leaf E        → Closest = E
2. Check sibling F                     → Closest = F (closer!)
3. Backtrack to y₂, check right side   → dist(P,F) < dist to (x₃,y₃)
   ❌ Prune! No need to search G, H
4. Backtrack to x₁, check left side
5. Check node B                        → Closest = B (even closer!)
6. Check if A's region could help      → dist(P,B) < dist to split
   ❌ Prune!
7. Done → Nearest neighbor is B
```

**Complexity**: proportional to **log₂(n)** on average, but can traverse **all nodes** in the worst case. Can be generalized to find **N-nearest neighbors**.

**关联知识点**：`[[Euclidean Distance]]` `[[Tree Pruning]]` `[[Backtracking]]`

---

### 8. K-d Tree Generalization & Applications / 推广与应用

> 📑 **Slides 46-49**
> ![Slide 46](images/lec07/slide-46.png)
> ![Slide 47](images/lec07/slide-47.png)
> ![Slide 48](images/lec07/slide-48.png)
> ![Slide 49](images/lec07/slide-49.png)

**中文解释**：
K-d 树可以扩展到更高维度，有许多变体（R-tree, Quadtree, Octree）。主要用于最近邻搜索，被 PostgreSQL、Oracle、SQL Server 等数据库支持。

现代应用：
- **PostGIS**: 基于 PostgreSQL 的地理信息系统，使用 K-d 树支持空间查询
- **RAG（检索增强生成）**: 将文档编码为向量，存入向量数据库（使用 K-d 树索引），用于大语言模型的检索

**English**：
- K-d trees extend to **higher dimensions** (not just 2D)
- Variations: **R-tree**, **Quadtree**, **Octree**
- Supported by: PostgreSQL (PostGIS), Oracle, SQL Server

**Real-world applications**:
- **PostGIS**: Spatial queries on geographic data (e.g., compute total population in a neighborhood)
- **Vector databases & RAG（检索增强生成）**: Documents are encoded into vectors, stored in a vector DBMS indexed by K-d trees (or similar), and retrieved to augment language model generation

**关联知识点**：`[[Vector Database]]` `[[RAG]]` `[[PostGIS]]`

---

## 重点难点 Key Takeaways

- K-d tree splits on **alternating dimensions** (round-robin) at the **median** to stay balanced
- Height = **log₂(n)**, similar cost structure to B+ trees but with multi-dimensional support
- **Range search** prunes subtrees whose regions don't overlap with the query rectangle
- **Nearest neighbor search** backtracks up the tree and prunes subtrees that provably can't contain a closer point
- All I/Os must be written as **integers** (ceiling, never fractional) on exams
- 1 KB = 1024 bytes (powers of 2)

## 问题与疑惑 Questions
- [ ] How does K-d tree performance degrade in very high dimensions? (curse of dimensionality)
- [ ] How do R-trees differ from K-d trees in practice?

---

<details>
<summary>📎 Complete Slides Reference</summary>

![Slide 1](images/lec07/slide-01.png)
![Slide 2](images/lec07/slide-02.png)
![Slide 3](images/lec07/slide-03.png)
![Slide 4](images/lec07/slide-04.png)
![Slide 5](images/lec07/slide-05.png)
![Slide 6](images/lec07/slide-06.png)
![Slide 7](images/lec07/slide-07.png)
![Slide 8](images/lec07/slide-08.png)
![Slide 9](images/lec07/slide-09.png)
![Slide 10](images/lec07/slide-10.png)
![Slide 11](images/lec07/slide-11.png)
![Slide 12](images/lec07/slide-12.png)
![Slide 13](images/lec07/slide-13.png)
![Slide 14](images/lec07/slide-14.png)
![Slide 15](images/lec07/slide-15.png)
![Slide 16](images/lec07/slide-16.png)
![Slide 17](images/lec07/slide-17.png)
![Slide 18](images/lec07/slide-18.png)
![Slide 19](images/lec07/slide-19.png)
![Slide 20](images/lec07/slide-20.png)
![Slide 21](images/lec07/slide-21.png)
![Slide 22](images/lec07/slide-22.png)
![Slide 23](images/lec07/slide-23.png)
![Slide 24](images/lec07/slide-24.png)
![Slide 25](images/lec07/slide-25.png)
![Slide 26](images/lec07/slide-26.png)
![Slide 27](images/lec07/slide-27.png)
![Slide 28](images/lec07/slide-28.png)
![Slide 29](images/lec07/slide-29.png)
![Slide 30](images/lec07/slide-30.png)
![Slide 31](images/lec07/slide-31.png)
![Slide 32](images/lec07/slide-32.png)
![Slide 33](images/lec07/slide-33.png)
![Slide 34](images/lec07/slide-34.png)
![Slide 35](images/lec07/slide-35.png)
![Slide 36](images/lec07/slide-36.png)
![Slide 37](images/lec07/slide-37.png)
![Slide 38](images/lec07/slide-38.png)
![Slide 39](images/lec07/slide-39.png)
![Slide 40](images/lec07/slide-40.png)
![Slide 41](images/lec07/slide-41.png)
![Slide 42](images/lec07/slide-42.png)
![Slide 43](images/lec07/slide-43.png)
![Slide 44](images/lec07/slide-44.png)
![Slide 45](images/lec07/slide-45.png)
![Slide 46](images/lec07/slide-46.png)
![Slide 47](images/lec07/slide-47.png)
![Slide 48](images/lec07/slide-48.png)
![Slide 49](images/lec07/slide-49.png)

</details>
