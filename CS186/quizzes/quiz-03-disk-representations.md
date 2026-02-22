# Quiz: Lecture 03 Part 2 — Disk Representations: Files, Pages, Records

> 范围: Slides 27-63 | 日期: 2026-02-09

---

## 概念题 Concept Questions

### 1. 在数据库中，一个 DB File 的定义是什么？Record ID 由什么组成？

- A) DB File 是一个表的索引；Record ID = (tableId, rowNumber)
- B) DB File 是一个页的集合，每页包含记录；Record ID = (pageId, location on page)
- C) DB File 是一个记录的列表；Record ID = (fileName, offset)
- D) DB File 是操作系统的一个文件；Record ID = (diskBlock, sectorNumber)

<details>
<summary>答案与解析</summary>

**答案：B**

DB File = a collection of pages, each containing a collection of records. Record ID (RID) 编码为 (pageID, location on page)，是数据库内部定位记录的唯一方式。这个抽象可以跨多个 OS 文件甚至跨机器。
</details>

---

### 2. Heap File 的 Page Directory 方案比链表方案在插入时更高效，核心原因是什么？

- A) Page Directory 不需要磁盘 I/O
- B) Page Directory 只用一个页就能存所有信息
- C) 读一个 header page 就能看到多个数据页的空闲空间信息，而链表需要逐页加载
- D) Page Directory 把记录按大小排序，所以更快

<details>
<summary>答案与解析</summary>

**答案：C**

链表方案中，要检查一个 free page 是否有足够空间，必须把该页从磁盘加载到内存（一次 I/O）。Page Directory 方案中，一个 header page 里记录了多个数据页的空闲字节数，一次 I/O 就能看到大量页的信息。而且 header page 频繁访问，很可能已经在 buffer cache 中。
</details>

---

### 3. 对于定长记录，Packed 布局删除记录时的核心问题是什么？

- A) 删除操作需要太多 CPU 计算
- B) 删除后必须移动记录填补空洞，导致被移动记录的 Record ID 改变，外部引用失效
- C) 删除后页面空间无法回收
- D) 删除操作需要更新 bitmap

<details>
<summary>答案与解析</summary>

**答案：B**

Packed 布局中，删除中间记录后必须把最后一条记录移到空洞位置来保持紧凑。但被移动记录的 Record ID 从 (Page, 6) 变成 (Page, 3)，所有引用旧 RID 的外部结构（如 B+ Tree 索引）都会失效，需要逐一更新——代价极高。Unpacked/Bitmap 方案通过只清除 bit 来避免这个问题。
</details>

---

## 应用题 Applied Questions

### 4. 一个 Slotted Page 经过多次插入和删除后，虽然总空闲空间有 500 字节，但最大的连续空闲块只有 100 字节。现在需要插入一条 300 字节的记录。数据库应该怎么做？这样做为什么不会影响已有记录的 Record ID？

<details>
<summary>答案与解析</summary>

**做法**：执行页内 **compaction（碎片整理）**——把页内现有记录移动重排，使碎片合并为一大块连续空闲空间（≥500 字节），然后插入新记录。

**为什么不影响 Record ID**：Slotted Page 的 Record ID = (pageId, slot number)，slot number 指的是 Slot Directory 中的位置编号。Compaction 只会改变记录的物理位置并更新 Slot Directory 中的指针，但 slot number 本身不变。外部引用通过 slot number 间接寻址，所以完全不受影响。

这就是 **indirection（间接寻址）** 的威力——解耦逻辑标识和物理位置。
</details>

---

### 5. 假设你有一个表 `Students(id INT, name VARCHAR(50), email VARCHAR(100), age INT, gpa FLOAT)`。请描述一条记录在字节层面的存储布局（使用 Header with Pointers 方案）。哪些字段放前面？哪些放后面？Header 中存什么？

<details>
<summary>答案与解析</summary>

**定长字段**放前面：`id (INT, 4B)`, `age (INT, 4B)`, `gpa (FLOAT, 4B)`
**变长字段**放后面：`name (VARCHAR)`, `email (VARCHAR)`

布局：
```
┌────────┬──●──┬──●──┬─────┬─────┬─────┬──────┬────────────┐
│ Header │ ptr1│ ptr2│ id  │ age │ gpa │ name │   email    │
└────────┴──│──┴──│──┴─────┴─────┴─────┴──▲───┴─────▲──────┘
            │     │                       │         │
            └─────┼───────────────────────┘         │
                  └─────────────────────────────────┘
```

- Header 中有 2 个指针，分别指向 `name` 和 `email` 的结束位置
- 定长字段通过算术直接计算偏移量访问（O(1)）
- 变长字段通过 header 中的指针定位（也是 O(1)）
- 这样既紧凑又支持快速字段访问
</details>

---

## 代码题 Coding Challenge

### 6. 实现一个简化版的 Slotted Page，支持 insert、delete 和 get 操作。每个 slot 记录 (offset, length)，Record ID 为 slot index。

```python
class SlottedPage:
    def __init__(self, page_size=4096):
        self.page_size = page_size
        self.data = bytearray(page_size)
        self.slots = []          # list of (offset, length) or None
        self.free_space_start = 0  # records grow from top

    def insert(self, record_bytes: bytes) -> int:
        """插入记录，返回 slot index (Record ID 的 location 部分)"""
        # TODO: 实现
        pass

    def delete(self, slot_index: int):
        """删除指定 slot 的记录"""
        # TODO: 实现
        pass

    def get(self, slot_index: int) -> bytes:
        """根据 slot index 获取记录"""
        # TODO: 实现
        pass
```

<details>
<summary>参考答案</summary>

```python
class SlottedPage:
    def __init__(self, page_size=4096):
        self.page_size = page_size
        self.data = bytearray(page_size)
        self.slots = []
        self.free_space_start = 0

    def insert(self, record_bytes: bytes) -> int:
        length = len(record_bytes)
        if self.free_space_start + length > self.page_size:
            raise Exception("No space available")

        offset = self.free_space_start
        self.data[offset:offset + length] = record_bytes
        self.free_space_start += length

        # 找一个空 slot 或者追加新 slot
        for i, slot in enumerate(self.slots):
            if slot is None:
                self.slots[i] = (offset, length)
                return i

        self.slots.append((offset, length))
        return len(self.slots) - 1

    def delete(self, slot_index: int):
        if slot_index >= len(self.slots) or self.slots[slot_index] is None:
            raise Exception("Invalid slot")
        self.slots[slot_index] = None  # 只清指针，不移动数据

    def get(self, slot_index: int) -> bytes:
        if slot_index >= len(self.slots) or self.slots[slot_index] is None:
            raise Exception("Record not found")
        offset, length = self.slots[slot_index]
        return bytes(self.data[offset:offset + length])


# 测试
page = SlottedPage()
rid0 = page.insert(b"Alice,20,CS")
rid1 = page.insert(b"Bob,22,EE")
rid2 = page.insert(b"Charlie,21,Math")

print(f"Record 0: {page.get(rid0)}")  # b'Alice,20,CS'
print(f"Record 1: {page.get(rid1)}")  # b'Bob,22,EE'

page.delete(rid1)  # 删除 Bob

# Record 0 和 Record 2 的 RID 不变！
print(f"Record 0: {page.get(rid0)}")    # b'Alice,20,CS'
print(f"Record 2: {page.get(rid2)}")    # b'Charlie,21,Math'

# 新插入会复用 slot 1
rid3 = page.insert(b"Dave,23,Physics")
print(f"Reused slot: {rid3}")           # 1 (复用了被删除的 slot)
print(f"Record 3: {page.get(rid3)}")    # b'Dave,23,Physics'
```
</details>

---

## 思考题 Open Question

### 7. Slotted Page 通过 Slot Directory 实现了一层 indirection（间接寻址）。在计算机科学的其他领域，你能想到哪些类似的 indirection 设计？它们各自解决了什么问题？

<details>
<summary>参考思路</summary>

经典的 indirection 例子：

1. **虚拟内存 (Virtual Memory)**：虚拟地址 → 页表 → 物理地址。允许 OS 移动物理页、做 swap，应用程序不感知。
2. **DNS**：域名 → DNS → IP 地址。服务器 IP 变了，域名不变。
3. **指针/引用**：变量名 → 指针 → 实际数据。数据移动后只需更新指针。
4. **文件系统 inode**：文件名 → inode → 磁盘块。文件的物理块可以分散，inode 统一管理。
5. **负载均衡器**：客户端 → LB → 后端服务器。后端可以自由伸缩。

共同模式：**用一个稳定的逻辑标识（slot number / 虚拟地址 / 域名）映射到可变的物理位置**，使得物理层的变化不影响上层使用者。
</details>
