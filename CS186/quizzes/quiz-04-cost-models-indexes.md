# Quiz: Lecture 04 — File Organization: Cost Models & Intro to Indexes

> 范围: Slides 1-44 | 日期: 2026-02-09

---

## 概念题 Concept Questions

### 1. 为什么数据库不用 Big-O 来比较文件组织方式的性能？

- A) Big-O 太复杂，计算困难
- B) Big-O 忽略常数因子，而数据库中磁盘 I/O 的常数因子（时间）非常重要
- C) Big-O 只适用于内存数据结构
- D) Big-O 无法描述磁盘操作

<details>
<summary>答案与解析</summary>

**答案：B**

Big-O 忽略常数因子和低阶项，但在数据库中，一次磁盘 I/O（~5ms）比一万次内存操作（~0.01ms）还慢。O(1) 的磁盘操作可能比 O(N) 的内存操作更慢。所以数据库用具体的 I/O 次数 × D 来衡量代价。
</details>

---

### 2. 在代价模型中，Sorted File 的 Equality Search 平均代价为什么是 log₂(B)·D 而不是 (B/2)·D？

- A) Sorted File 的页面更小，所以更快
- B) Sorted File 的数据有序，可以用二分查找，每次排除一半
- C) Sorted File 在内存中有缓存，不需要磁盘 I/O
- D) Sorted File 使用了索引加速

<details>
<summary>答案与解析</summary>

**答案：B**

数据按 search key 排序后，可以用二分查找：读中间页，判断目标在左半还是右半，每次排除一半。log₂(B) 步即可定位。而 Heap File 无序，只能线性扫描，平均 B/2。
</details>

---

### 3. Sorted File 的 insert 和 delete 代价为什么都是 (log₂(B) + B)·D？

- A) 因为需要读取所有页来验证数据完整性
- B) 因为二分查找后需要移动平均半个文件的记录来保持 packed 和有序，每页需读+写
- C) 因为需要更新索引
- D) 因为需要将整个文件重新排序

<details>
<summary>答案与解析</summary>

**答案：B**

Insert：二分找到正确位置 (log₂B)，然后后面的记录全部右移腾出空间。Delete：二分找到记录 (log₂B)，然后后面的记录全部左移填补空洞。平均移动 B/2 页，每页需要 1 读 + 1 写 = 2 I/O，共 B 次 I/O。总计 log₂(B) + B。
</details>

---

## 应用题 Applied Questions

### 4. 一个数据库文件有 B=100,000 页，D=10ms。分别计算以下操作在 Heap File 和 Sorted File 上的耗时：
- (a) Equality Search
- (b) Insert

<details>
<summary>答案与解析</summary>

**(a) Equality Search：**
- Heap：0.5 × 100,000 × 10ms = **500 秒（~8.3 分钟）**
- Sorted：log₂(100,000) × 10ms ≈ 17 × 10ms = **170 毫秒**

**(b) Insert：**
- Heap：2 × 10ms = **20 毫秒**
- Sorted：(log₂(100,000) + 100,000) × 10ms ≈ 100,017 × 10ms ≈ **1000 秒（~16.7 分钟）**

这个例子极好地说明了权衡：Sorted 查找快 3000 倍，但插入慢 50,000 倍。
</details>

---

### 5. 一个系统的工作负载是：70% Equality Search，20% Insert，10% Range Search。你会选 Heap File 还是 Sorted File？为什么？如果有 Index 呢？

<details>
<summary>答案与解析</summary>

**分析**：
- 70% Equality Search → Sorted 大赢（log₂B vs B/2）
- 20% Insert → Heap 大赢（2 vs log₂B+B）
- 10% Range Search → Sorted 赢（log₂B+pages vs B）

**困境**：读操作占 80%（Sorted 好），但 20% 的写操作在 Sorted 上极贵。没有完美选择。

**Index 的解决方案**：数据存在 Heap File（insert 快：2·D），在 search key 上建 Index（如 B+ Tree），让 Equality Search 和 Range Search 也快（接近 log 级别）。两全其美！

这正是 Index 存在的意义。
</details>

---

## 代码题 Coding Challenge

### 6. 实现一个函数，给定操作类型和文件类型，返回 I/O 次数。

```python
import math

def io_cost(operation: str, file_type: str, B: int, pages: int = 0) -> float:
    """
    计算指定操作在指定文件类型上的平均 I/O 次数。

    operation: 'scan', 'equality', 'range', 'insert', 'delete'
    file_type: 'heap', 'sorted'
    B: 文件总页数
    pages: 范围查询匹配的页数 (仅 range 使用)
    """
    # TODO: 实现
    pass
```

<details>
<summary>参考答案</summary>

```python
import math

def io_cost(operation: str, file_type: str, B: int, pages: int = 0) -> float:
    if file_type == 'heap':
        if operation == 'scan':
            return B
        elif operation == 'equality':
            return 0.5 * B
        elif operation == 'range':
            return B
        elif operation == 'insert':
            return 2
        elif operation == 'delete':
            return 0.5 * B + 1
    elif file_type == 'sorted':
        log_b = math.log2(B) if B > 0 else 0
        if operation == 'scan':
            return B
        elif operation == 'equality':
            return log_b
        elif operation == 'range':
            return log_b + pages
        elif operation == 'insert':
            return log_b + B
        elif operation == 'delete':
            return log_b + B
    raise ValueError(f"Unknown operation={operation} or file_type={file_type}")


# 测试
B = 10000
print(f"Heap equality:   {io_cost('equality', 'heap', B)}")      # 5000.0
print(f"Sorted equality: {io_cost('equality', 'sorted', B):.1f}")  # ~13.3
print(f"Heap insert:     {io_cost('insert', 'heap', B)}")         # 2
print(f"Sorted insert:   {io_cost('insert', 'sorted', B):.1f}")   # ~10013.3
print(f"Sorted range:    {io_cost('range', 'sorted', B, 5):.1f}") # ~18.3
```
</details>

---

## 思考题 Open Question

### 7. 代价模型中我们忽略了顺序 I/O vs 随机 I/O 的差异。如果考虑这个因素，Sorted File 的哪些操作会比模型预测的更好？为什么？

<details>
<summary>参考思路</summary>

**Scan 和 Range Search** 会显著更好：

1. **Scan**：Sorted File 的全表扫描是完全顺序的（第 1 页 → 第 2 页 → ...），而 Heap File 的页面在磁盘上可能不连续。顺序 I/O 比随机 I/O 快 10-100 倍，所以 Sorted 的 Scan 实际上比 Heap 快得多，虽然模型说两者相同。

2. **Range Search**：找到起点后的顺序扫描也是顺序 I/O，实际比模型预测更快。

3. **Insert/Delete 的移动部分**：移动后续记录时也是顺序读写，实际也会比随机访问快。

这告诉我们：简化模型提供方向性指导，但实际性能还需考虑硬件特性。现代数据库的查询优化器会使用更精细的代价模型。
</details>
