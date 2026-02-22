# Quiz: Lecture 05 — B+ Tree Indexes

> 范围: Slides 1-44 | 日期: 2026-02-09

---

## 概念题 Concept Questions

### 1. B+ Tree 中，数据条目 (key, recordId) 存在哪里？Interior node 的作用是什么？

- A) 数据条目存在所有节点中；Interior node 也存数据
- B) 数据条目只存在 leaf nodes 中；Interior node 只存 keys + pointers 用于导航
- C) 数据条目存在 interior nodes 中；Leaf node 只存指针
- D) 数据条目存在根节点中；其他节点存索引

<details>
<summary>答案与解析</summary>

**答案：B**

B+ Tree 的核心设计：所有 data entries 都在叶子层，interior nodes 只存 keys 和 child pointers 用于路由搜索。这与 B Tree 不同（B Tree 在所有节点存数据）。叶节点之间有 prev/next 指针形成双向链表，支持高效范围查询。
</details>

---

### 2. 一个 B+ Tree 的 fanout F=200，存储 N=8,000,000 条记录。Equality Search 大约需要多少次 I/O？

- A) 2 次
- B) 3 次
- C) 20 次
- D) 40,000 次

<details>
<summary>答案与解析</summary>

**答案：B**

Equality Search = log_F(N) = log₂₀₀(8,000,000)。
log₂₀₀(8M) = log(8M) / log(200) ≈ 6.9 / 2.3 ≈ 3。
实际中根节点常驻内存，所以只需 2 次磁盘 I/O。对比 Sorted File 的 log₂(8M) ≈ 23 次，B+ Tree 快了近 8 倍。
</details>

---

### 3. 叶节点分裂时用 Copy Up，内部节点分裂时用 Push Up。为什么不能反过来？

- A) 只是约定，反过来也可以
- B) 叶节点存实际数据条目，Copy Up 保证数据不丢失；内部节点只存路标，Push Up 不丢数据
- C) Copy Up 比 Push Up 快，所以用在叶节点
- D) Push Up 会导致树不平衡

<details>
<summary>答案与解析</summary>

**答案：B**

叶节点的 entry 是 (key, recordId)——真实的数据条目。如果 Push Up（移走），这条数据就从叶子消失了，再也找不到对应的记录。所以必须 Copy Up（复制一份给 parent 做路标，原件留在叶子）。

内部节点的 key 只是搜索路标，不关联任何数据。Push Up（移走）后，它在 parent 继续做路标，不丢失任何信息。如果 Copy Up，反而会在子节点多留一个无用的 key。
</details>

---

## 应用题 Applied Questions

### 4. 一个 order d=2 的 B+ Tree（每个节点最多 4 个 key）。叶节点已满 [3, 5, 7, 9]，需要插入 key=6。请描述分裂后的结果：左叶、右叶、以及被 Copy Up 到 parent 的 key。

<details>
<summary>答案与解析</summary>

**步骤**：
1. 插入 6 后临时有 [3, 5, 6, 7, 9]（5 个 entries，超过 2d=4）
2. 分裂：左叶 d=2 个，右叶 d+1=3 个
3. 左叶：**[3, 5]**
4. 右叶：**[6, 7, 9]**
5. Copy Up：右叶第一个 key = **6** 复制到 parent

Parent 中多了一个 key=6，左指针指向 [3,5]，右指针指向 [6,7,9]。注意 key=6 同时存在于 parent 和右叶中——这就是 Copy Up。
</details>

---

### 5. 为什么 B+ Tree 的范围查询比 B Tree 高效得多？用查找 "所有 age 在 20-30 之间的记录" 举例说明。

<details>
<summary>答案与解析</summary>

**B+ Tree 的范围查询**：
1. 从根搜索到 age=20 所在的叶节点（log_F(N) 次 I/O）
2. 沿叶节点的 **next 指针**顺序扫描，直到 age>30
3. 总代价：log_F(N) + 匹配的叶页数（连续的顺序 I/O）

**B Tree 的范围查询**：
1. 数据分散在所有层的节点中
2. 没有叶子链表
3. 需要做中序遍历（inorder traversal），在不同层之间上下跳跃
4. 大量随机 I/O，无法利用顺序读取优势

**关键区别**：B+ Tree 的叶子链表使范围扫描变成**顺序 I/O**，而 B Tree 需要**随机 I/O** 遍历整棵树。在磁盘上，顺序 I/O 比随机 I/O 快 10-100 倍。
</details>

---

## 代码题 Coding Challenge

### 6. 实现 B+ Tree 的 Equality Search 函数。给定一个简化的 B+ Tree 结构，返回搜索路径。

```python
class BPlusNode:
    def __init__(self, keys, children=None, is_leaf=False):
        self.keys = keys          # list of keys
        self.children = children  # list of child nodes (None for leaf)
        self.is_leaf = is_leaf

def search(root: BPlusNode, target: int) -> list:
    """
    在 B+ Tree 中搜索 target，返回从根到叶的搜索路径。
    路径中每个元素是 (node_keys, chosen_index)。
    chosen_index 是选择的 child pointer 索引。

    例如：search(root, 25) 可能返回：
    [([17, 42], 1), ([20, 30], 1), ([25, 27, 29], 'FOUND')]
    """
    # TODO: 实现
    pass
```

<details>
<summary>参考答案</summary>

```python
class BPlusNode:
    def __init__(self, keys, children=None, is_leaf=False):
        self.keys = keys
        self.children = children
        self.is_leaf = is_leaf

def search(root: BPlusNode, target: int) -> list:
    path = []
    node = root

    while not node.is_leaf:
        # 找到正确的 child pointer
        idx = 0
        for i, key in enumerate(node.keys):
            if target >= key:
                idx = i + 1
            else:
                break
        path.append((list(node.keys), idx))
        node = node.children[idx]

    # 到达叶节点，检查是否找到
    if target in node.keys:
        path.append((list(node.keys), 'FOUND'))
    else:
        path.append((list(node.keys), 'NOT_FOUND'))

    return path


# 测试：构建一棵小 B+ Tree
#          [17, 42]
#        /    |     \
#   [3,5]  [17,25]  [42,58]

leaf1 = BPlusNode([3, 5], is_leaf=True)
leaf2 = BPlusNode([17, 25], is_leaf=True)
leaf3 = BPlusNode([42, 58], is_leaf=True)
root = BPlusNode([17, 42], children=[leaf1, leaf2, leaf3])

print(search(root, 25))   # [([17, 42], 1), ([17, 25], 'FOUND')]
print(search(root, 3))    # [([17, 42], 0), ([3, 5], 'FOUND')]
print(search(root, 58))   # [([17, 42], 2), ([42, 58], 'FOUND')]
print(search(root, 10))   # [([17, 42], 0), ([3, 5], 'NOT_FOUND')]
```
</details>

---

## 思考题 Open Question

### 7. B+ Tree 的 occupancy invariant 要求每个非根节点至少半满。如果放松这个要求（比如允许节点只有 1/4 满），会有什么好处和坏处？对比另一个极端：如果要求节点至少 3/4 满呢？

<details>
<summary>参考思路</summary>

**放松到 1/4 满**：
- **好处**：
  - Delete 几乎不需要合并/重分配，维护成本极低
  - Insert 时 split 频率降低（节点有更多空间吸收新插入）
- **坏处**：
  - 空间利用率低（最差只有 25%）
  - 树更高（每个节点存的 key 少 → fanout 降低 → 层数增加）
  - 搜索代价增加

**收紧到 3/4 满**：
- **好处**：
  - 空间利用率高（至少 75%）
  - 树更矮（fanout 更大 → 层数少）
  - 搜索更快
- **坏处**：
  - Insert 和 Delete 时频繁触发 split/merge/redistribute
  - 维护成本极高
  - 大量写操作的场景下性能可能反而更差

**核心权衡**：这就是读性能（紧凑→矮树→快搜索）vs 写性能（宽松→少维护→快写入）的经典权衡。B+ Tree 选择 50% 作为平衡点。实际数据库中，可以通过 fill factor 参数在建索引时调节这个权衡。
</details>
