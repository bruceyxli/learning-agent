# Quiz: Lecture 06 — Index Extensions & Costs

> 范围: Slides 1-44 | 日期: 2026-02-09

---

## 概念题 Concept Questions

### 1. 一张表最多可以有几个 Clustered Index？为什么？

- A) 没有限制，想建多少建多少
- B) 最多一个，因为数据只能有一种物理排列顺序
- C) 最多两个，一个用于读，一个用于写
- D) 最多一个，因为 B+ Tree 只能有一棵

<details>
<summary>答案与解析</summary>

**答案：B**

Clustered Index 意味着 Heap File 中的数据按照索引 key 的顺序（大致）物理排列。一份数据不可能同时按两种不同的顺序物理存放在磁盘上，所以每张表最多一个 Clustered Index。可以有多个 Unclustered Index，因为它们不要求数据按特定顺序排列。
</details>

---

### 2. 复合索引 (lastname, firstname) 建好后，以下哪个查询**不能**利用该索引高效查找？

- A) `WHERE lastname = 'Chen'`
- B) `WHERE lastname = 'Chen' AND firstname = 'Alice'`
- C) `WHERE firstname = 'Alice'`
- D) `WHERE lastname >= 'A' AND lastname < 'D'`

<details>
<summary>答案与解析</summary>

**答案：C**

根据最左前缀规则（Leftmost Prefix Rule），复合索引 (lastname, firstname) 按字典序排列：先按 lastname 排，再在同一 lastname 内按 firstname 排。

- A 可以用：约束了最左列 lastname
- B 可以用：约束了 lastname 和 firstname
- D 可以用：在 lastname 上做范围查询
- **C 不能用**：只约束 firstname 而没有约束 lastname。firstname 只在每个 lastname 内部有序，全局无序，所以索引帮不上忙，只能全表扫描。
</details>

---

### 3. Clustered Index 的叶节点为什么只填到 2/3 满，而不是填满？

- A) 为了节省磁盘空间
- B) 这是 B+ Tree Occupancy Invariant 的要求
- C) 预留空间给未来的插入，减少分裂频率，尽量维持 clustering 性质
- D) 为了让树的高度更高，增加搜索层数

<details>
<summary>答案与解析</summary>

**答案：C**

Clustered Index 的核心价值在于数据物理顺序与索引顺序一致，这让范围查询能用顺序 I/O。如果叶节点填满，新记录的插入会频繁导致分裂，新的叶页可能被分配到磁盘的远处，破坏 clustering 性质。

留 1/3 的空间（2/3 fill factor）给未来的 insert 提供了缓冲：新记录可以直接插入到正确的叶节点中而不需要分裂，从而在一段时间内保持数据的物理连续性。代价是 Scan 需要读 3/2 * B 页（比满填充多 50%）。
</details>

---

## 应用题 Applied Questions

### 4. 一个表有 B=10,000 数据页，B+ Tree Clustered Index 的 fanout F=200。计算以下操作的 I/O 次数（不乘 D）：(a) Scan, (b) Equality Search, (c) Range Search（匹配 50 页）, (d) Insert。

<details>
<summary>答案与解析</summary>

**已知**：B = 10,000, F = 200, Clustered Index (Alt 1, 2/3 fill factor)

**(a) Scan**:
- 叶页数 = 3/2 * B = 3/2 * 10,000 = **15,000 次 I/O**

**(b) Equality Search**:
- 树高 = log_F(1.5B) = log₂₀₀(15,000)
- log₂₀₀(15,000) = log(15,000) / log(200) = 4.176 / 2.301 ≈ **1.81 → 取整为 2**
- Equality = 树高 + 1 = 2 + 1 = **3 次 I/O**
- （根节点常驻内存时，实际只需 2 次磁盘 I/O）

**(c) Range Search（匹配 50 页）**:
- Range = 树高 + 匹配页数 = 2 + 50 = **52 次 I/O**
- 因为是 Clustered，这 50 页是连续的顺序 I/O，非常快

**(d) Insert**:
- Insert = 树高 + 4 = 2 + 4 = **6 次 I/O**
- +4 包括：读目标叶(1) + 写回(1) + 可能的分裂(2)

**对比 Heap File**：
- Scan: 10,000（Clustered 多 50%）
- Equality: 5,000（平均半次扫描）→ Clustered 快 1600 多倍
- Range 50 页: 10,000（全表扫描）→ Clustered 快 192 倍
- Insert: 2（追加到末尾）→ Heap 快 3 倍，但 search 慢太多
</details>

---

### 5. 一个表有 100,000 条记录分布在 1,000 页中。现有一个 Unclustered Index。一个范围查询匹配 5% 的记录（5,000 条）。请分析：用 Unclustered Index 和 Full Table Scan 哪个更快？假设 1 次随机 I/O = 100 次顺序 I/O 的时间。

<details>
<summary>答案与解析</summary>

**方案 1：Unclustered Index Range Scan**
- 匹配 5,000 条记录
- 最坏情况：每条记录在不同的数据页上 → 5,000 次**随机** I/O
- 即使有些记录在同一页，假设平均也要 ~4,000 次随机 I/O
- 等价顺序 I/O 代价 ≈ 4,000 * 100 = **400,000 次顺序 I/O 的时间**

**方案 2：Full Table Scan**
- 顺序读所有 1,000 个数据页
- 代价 = 1,000 次**顺序** I/O
- 等价顺序 I/O 代价 = **1,000 次顺序 I/O 的时间**

**结论**：Full Table Scan 快 **400 倍**！

这就是 "selectivity < 1% 规则" 的直觉来源：5% 的选择率太低（匹配太多），Unclustered Index 产生大量随机 I/O，远不如顺序扫全表。只有当匹配比例很小（< 1%）时，Unclustered Index 的少量随机 I/O 才能比全表扫描的大量顺序 I/O 更快。

**数学验证**：设匹配比例为 s，表有 B 页。
- Unclustered: ~s * B * R 次随机 I/O = s * B * R * 100 (等价顺序)
- Full Scan: B 次顺序 I/O
- 临界点: s * B * R * 100 = B → s = 1/(100*R)
- R=100（每页100条记录）时 → s = 0.01% 才值得用 Unclustered Index
</details>

---

## 代码题 Coding Challenge

### 6. 实现一个 I/O Cost Calculator，给定表参数，计算 Heap File、Sorted File 和 Clustered B+ Tree Index 三种方式下五种操作的 I/O 次数。

```python
import math

def io_cost_calculator(B: int, R: int, D: float, F: int, pages_matched: int) -> dict:
    """
    计算三种文件组织方式下五种操作的 I/O 代价。

    参数:
        B: 数据页数 (data pages)
        R: 每页记录数 (records per page)
        D: 平均 I/O 时间 (ms)
        F: B+ Tree fanout
        pages_matched: 范围查询匹配的页数

    返回:
        dict，结构如下:
        {
            "heap":      {"scan": ..., "equality": ..., "range": ..., "insert": ..., "delete": ...},
            "sorted":    {"scan": ..., "equality": ..., "range": ..., "insert": ..., "delete": ...},
            "clustered": {"scan": ..., "equality": ..., "range": ..., "insert": ..., "delete": ...},
        }
        所有值为 I/O 次数（不乘 D）。
    """
    # TODO: 实现
    pass


# 测试
result = io_cost_calculator(B=10000, R=100, D=5.0, F=200, pages_matched=50)
for file_type, costs in result.items():
    print(f"\n{file_type.upper()}:")
    for op, cost in costs.items():
        print(f"  {op}: {cost:.1f} I/Os")
```

<details>
<summary>参考答案</summary>

```python
import math

def io_cost_calculator(B: int, R: int, D: float, F: int, pages_matched: int) -> dict:
    """
    计算三种文件组织方式下五种操作的 I/O 代价。
    """
    # ====== Heap File ======
    heap = {
        "scan":     B,                          # 读所有页
        "equality": B / 2,                      # 平均扫描一半
        "range":    B,                          # 全表扫描
        "insert":   2,                          # 读末页 + 写末页
        "delete":   B / 2 + 1,                  # 找到(B/2) + 写回(1)
    }

    # ====== Sorted File ======
    log2B = math.log2(B) if B > 0 else 0
    sorted_file = {
        "scan":     B,                          # 读所有页
        "equality": math.ceil(log2B),           # 二分查找
        "range":    math.ceil(log2B) + pages_matched,  # 二分找到起点 + 顺序读
        "insert":   math.ceil(log2B) + B,       # 找位置 + 移动所有页
        "delete":   math.ceil(log2B) + B,       # 找位置 + 移动所有页
    }

    # ====== Clustered B+ Tree Index (Alt 1, 2/3 fill factor) ======
    leaves = 1.5 * B                            # 2/3 fill → 3/2 * B 叶页
    tree_height = math.ceil(math.log(leaves, F)) if F > 1 and leaves > 0 else 0

    clustered = {
        "scan":     1.5 * B,                    # 读所有叶页 (3/2 * B)
        "equality": tree_height + 1,            # 遍历树 + 读叶
        "range":    tree_height + pages_matched, # 遍历树 + 顺序读匹配页
        "insert":   tree_height + 4,            # 遍历树 + 读叶/写叶/可能分裂
        "delete":   tree_height + 4,            # 遍历树 + 读叶/写叶/可能合并
    }

    return {
        "heap": heap,
        "sorted": sorted_file,
        "clustered": clustered,
    }


# 测试
result = io_cost_calculator(B=10000, R=100, D=5.0, F=200, pages_matched=50)
for file_type, costs in result.items():
    print(f"\n{file_type.upper()}:")
    for op, cost in costs.items():
        print(f"  {op:>10s}: {cost:>10.1f} I/Os")

# 预期输出:
# HEAP:
#       scan:    10000.0 I/Os
#   equality:     5000.0 I/Os
#      range:    10000.0 I/Os
#     insert:        2.0 I/Os
#     delete:     5001.0 I/Os
#
# SORTED:
#       scan:    10000.0 I/Os
#   equality:       14.0 I/Os
#      range:       64.0 I/Os
#     insert:    10014.0 I/Os
#     delete:    10014.0 I/Os
#
# CLUSTERED:
#       scan:    15000.0 I/Os
#   equality:        3.0 I/Os
#      range:       52.0 I/Os
#     insert:        6.0 I/Os
#     delete:        6.0 I/Os
```
</details>

---

## 思考题 Open Question

### 7. 一个数据库管理员（DBA）说："索引越多越好，每个列都应该建索引。" 请从以下角度分析这个说法的问题：(a) 写操作代价，(b) 存储空间，(c) Clustered vs Unclustered 的限制，(d) 什么时候索引反而让查询变慢。

<details>
<summary>参考思路</summary>

**(a) 写操作代价**：
- 每个索引都是一棵 B+ Tree
- 每次 INSERT/UPDATE/DELETE 不仅要修改数据，还要更新**每一个**相关索引
- 如果一张表有 10 个索引，一次 INSERT 需要更新 10 棵 B+ Tree
- 写密集型（OLTP）场景下，过多索引会严重拖慢写入性能
- 公式：一次写操作的总代价 ≈ 数据写入 + N * (log_F(B) + 常数) * D，N 为索引数

**(b) 存储空间**：
- 每个索引占用额外的磁盘空间
- Alt 2 索引存 (key, recordId)，每条记录在每个索引中都有一个条目
- 极端情况下，索引占用的总空间可能超过数据本身
- 更多的页 → 更大的 buffer pool 压力 → 更多的 cache miss

**(c) Clustered vs Unclustered 限制**：
- 每张表最多一个 Clustered Index
- 其他所有索引都是 Unclustered
- Unclustered Index 在范围查询上效果有限（随机 I/O）
- 所以不是"建了索引就快"——Unclustered 索引对低选择性查询可能没有帮助

**(d) 索引反而让查询变慢的情况**：
- **低选择性查询**：匹配 > 1% 的记录时，Unclustered Index 的大量随机 I/O 比全表扫描（顺序 I/O）慢得多
- **小表**：如果表只有几十页，全表扫描本身就很快，索引的树遍历开销反而不划算
- **频繁更新的列**：如果某列经常被 UPDATE，索引需要频繁重组，维护代价高
- **查询优化器判断错误**：有时优化器可能错误地选择了索引扫描而非全表扫描，导致性能更差

**正确做法**：只在**高选择性的查询频繁使用的列**上建索引，定期分析查询模式（`EXPLAIN ANALYZE`），删除不用的索引。
</details>
