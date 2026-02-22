# Lecture 3: Disks, Buffers, Files - 磁盘、缓冲区与文件

> 日期: 2026-02-03 | 难度: ⭐⭐⭐ | 状态: ✅ 已完成

## 概要 Summary
数据库物理存储基础：存储层次、磁盘结构、I/O 代价、文件组织和页面布局。

---

## 核心知识点 Key Concepts

### 1. 存储层次 / Storage Hierarchy

**中文解释**：
计算机存储分为多个层次：CPU 缓存（最快、最小）→ 内存 RAM → 磁盘/SSD（最慢、最大）。数据库数据存在磁盘上，因为数据量太大无法全部放入内存。

**English**：
Computer storage is hierarchical: CPU cache (fastest, smallest) → RAM → Disk/SSD (slowest, largest). Database data resides on disk because datasets exceed memory capacity.

**层次对比**：
```
┌─────────────┬─────────────┬─────────────┐
│    层级      │    速度      │    容量      │
├─────────────┼─────────────┼─────────────┤
│ CPU Cache   │ ~1 ns       │ KB - MB     │
│ RAM         │ ~100 ns     │ GB          │
│ SSD         │ ~0.1 ms     │ TB          │
│ HDD         │ ~5 ms       │ TB          │
└─────────────┴─────────────┴─────────────┘
```

**关联知识点**：`[[Buffer Management]]` `[[缓存策略]]`

---

### 2. 磁盘结构 / Disk Structure

**中文解释**：
磁盘由旋转的盘片组成，数据存储在同心圆磁道上，磁道被分成多个扇区。磁头通过机械臂移动来读写数据。

**English**：
Disks consist of spinning platters with data stored on concentric tracks, divided into sectors. Read/write heads move via an arm assembly to access data.

**术语对照**：
| 中文 | 英文 | 说明 |
|------|------|------|
| 盘片 | Platter | 旋转的圆盘 |
| 磁道 | Track | 同心圆数据存储区 |
| 扇区 | Sector | 磁道上的弧段 |
| 磁头 | Head | 读写数据的组件 |
| 页 | Page | 数据库 I/O 基本单位 |

**关联知识点**：`[[I/O 代价]]` `[[顺序访问]]`

---

### 3. 磁盘 I/O 代价 / Disk I/O Cost

**中文解释**：
读取一个页需要三步：寻道（移动磁头）、旋转延迟（等待扇区转到磁头下）、传输（实际读取）。磁盘 I/O 是数据库最大性能瓶颈。

**English**：
Reading a page requires three steps: seek (move head), rotational delay (wait for sector), transfer (actual read). Disk I/O is the primary database performance bottleneck.

**代价分解**：
| 步骤 | 英文 | 时间 |
|------|------|------|
| 寻道时间 | Seek Time | 2-3 ms |
| 旋转延迟 | Rotational Delay | 0-4 ms |
| 传输时间 | Transfer Time | ~0.25 ms/页 |

**代码示例 Code**：
```python
# I/O 代价计算示例
def random_io_cost(num_pages):
    """随机 I/O：每页都需要寻道"""
    seek_time = 2.5  # ms
    rotational_delay = 2  # ms (平均)
    transfer_time = 0.25  # ms
    return num_pages * (seek_time + rotational_delay + transfer_time)

def sequential_io_cost(num_pages):
    """顺序 I/O：只需一次寻道"""
    seek_time = 2.5
    rotational_delay = 2
    transfer_time = 0.25
    return seek_time + rotational_delay + (num_pages * transfer_time)

# 读取 100 页
print(f"随机 I/O: {random_io_cost(100)} ms")     # 475 ms
print(f"顺序 I/O: {sequential_io_cost(100)} ms") # 29.5 ms
```

**关联知识点**：`[[查询优化]]` `[[索引]]`

---

### 4. 顺序 vs 随机访问 / Sequential vs Random Access

**中文解释**：
顺序访问只需一次寻道然后连续读取；随机访问每次都要寻道。顺序 I/O 比随机 I/O 快 10-100 倍。

**English**：
Sequential access requires one seek then continuous reads; random access requires seeking for each page. Sequential I/O is 10-100x faster than random I/O.

**对比**：
```
顺序读取 N 页:  1 次寻道 + N 次传输 = O(N) 传输
随机读取 N 页:  N 次寻道 + N 次传输 = O(N) 寻道（慢！）
```

**关联知识点**：`[[外部排序]]` `[[B+ Tree]]`

---

### 5. 文件组织 / File Organization

**中文解释**：
- **Heap File（堆文件）**：记录无序存放，插入 O(1)，查找 O(N)
- **Sorted File（排序文件）**：记录按键排序，查找 O(log N)，插入 O(N)

**English**：
- **Heap File**: Unordered records, O(1) insert, O(N) search
- **Sorted File**: Records sorted by key, O(log N) search, O(N) insert

**操作代价对比（N 页）**：
| 操作 | Heap File | Sorted File |
|------|-----------|-------------|
| 扫描全部 | N | N |
| 等值查找 | N/2 (平均) | log₂N |
| 范围查找 | N | log₂N + 匹配数 |
| 插入 | 2 (读+写) | log₂N + N |
| 删除 | N/2 + 1 | log₂N + N |

**Heap File 实现**：
```
方式1: 链表 (Linked List)
┌────────┐   ┌────────┐   ┌────────┐
│Header  │──→│ Page 1 │──→│ Page 2 │──→ ...
│Page    │   │(有空间) │   │ (满)   │
└────────┘   └────────┘   └────────┘

方式2: 目录页 (Page Directory)
┌─────────────────┐
│ Directory Page  │
├─────────────────┤
│ Page 1: 30% 空  │
│ Page 2: 80% 空  │ ← 插入优先选这个
│ Page 3: 0% 空   │
└─────────────────┘
```

**关联知识点**：`[[B+ Tree]]` `[[索引]]`

---

### 6. 页面布局 / Page Layout

**中文解释**：
页面内部如何组织记录。定长记录用 bitmap 标记占用槽位；变长记录用 slot directory 记录每条记录的位置和长度。

**English**：
How records are organized within a page. Fixed-length records use bitmap for slot tracking; variable-length records use slot directory with offset and length.

**定长记录 (Fixed-Length Records)**：
```
┌─────────────────────────────────────────┐
│Header│ Rec1 │ Rec2 │ Rec3 │ ... │ Free │
└─────────────────────────────────────────┘
Bitmap: [1, 1, 1, 0, 0, ...]  ← 1=占用, 0=空闲
```

**变长记录 (Variable-Length Records)**：
```
┌────────────────────────────────────────────────┐
│ Rec1     │ Rec2       │   Free Space   │Footer │
└────────────────────────────────────────────────┘
                                          ↑
                                    Slot Directory
Footer 结构:
[记录数量][空闲空间指针][Slot1: offset,len][Slot2: offset,len]...
```

**关联知识点**：`[[Record ID]]` `[[变长字段]]`

---

### 7. 记录标识 / Record ID (RID)

**中文解释**：
每条记录的唯一地址由 (页号, 槽号) 组成。这是数据库内部定位记录的方式。

**English**：
Each record's unique address consists of (Page #, Slot #). This is how databases internally locate records.

**例子 Example**：
```
Record ID = (5, 3)
           ↓   ↓
       Page 5, Slot 3

索引条目: key=42 → RID(5, 3)
                      ↓
              直接定位到第5页第3条记录
```

**关联知识点**：`[[B+ Tree]]` `[[索引]]`

---

### 8. 常用数据类型大小 / Data Type Sizes

**中文解释**：
计算页面能存多少记录需要知道各数据类型的字节大小。

**English**：
Calculating how many records fit in a page requires knowing the byte sizes of data types.

**大小参考**：
| 类型 | 大小 |
|------|------|
| Integer | 4 字节 |
| Float | 4 字节 |
| Boolean | 1 字节 |
| Date | 8 字节 |
| Char(N) | N 字节 |
| Varchar(N) | ≤ N 字节 |
| Slot 目录项 | 8 字节 |

**代码示例 Code**：
```python
# 计算一页能存多少条记录
def records_per_page(page_size, record_size, header_size=64):
    """
    page_size: 页大小（字节）
    record_size: 每条记录大小（字节）
    header_size: 页头大小（字节）
    """
    usable_space = page_size - header_size
    return usable_space // record_size

# 例：4KB 页，每条记录 100 字节
print(records_per_page(4096, 100))  # 40 条记录
```

**关联知识点**：`[[代价估计]]` `[[查询优化]]`

---

---

## Part 2: Disk Representations — Files, Pages, Records

> Slides 27-63 | 从宏观到微观的三层存储结构

### 9. Files of Pages of Records / 文件→页→记录的层次

**中文解释**：
数据库存储的三层结构：Table → DB File → Pages → Records。一个 DB File 就是一个页的集合，每页包含一组记录。

**English**：
A DB File is a collection of pages, each containing a collection of records. It provides an API for higher DBMS layers: fetch record by Record ID, scan all records, insert/delete/modify.

**Record ID (RID)**：
- 编码为 **(pageID, location on page)**
- 是数据库内部定位任意一条记录的唯一地址
- 这个抽象可以跨多个 OS 文件甚至跨机器

**文件组织类型**：
| 类型 | 英文 | 特点 |
|------|------|------|
| 无序堆文件 | Unordered Heap File | 记录随意放，无特定顺序 |
| 聚簇堆文件 | Clustered Heap File | 记录按某种方式分组 |
| 排序文件 | Sorted File | 严格按键排序 |
| 索引文件 | Index File | B+ Tree、Linear Hashing 等 |

**关联知识点**：`[[Heap File]]` `[[Page Directory]]` `[[Record ID]]`

---

### 10. Heap File 实现 / Heap File Implementation

**中文解释**：
Heap File 中记录无序存放。核心挑战：如何高效找到有空闲空间的页来插入新记录？

**方案 1：链表 (Linked List)**：
```
Header Page → Full Pages 链 → ...
            → Free Pages 链 → ...
```
- 每页存 2 个指针 + free space + 数据
- **问题**：找有足够空间的页需要逐页从磁盘加载检查 → 可能很多次 I/O

**方案 2：Page Directory（页目录）** ✅ 推荐：
```
┌──────────────────┐
│   Header Page    │
├──────────────────┤
│ Page 1 → 30% 空  │──→ Data Page 1
│ Page 2 → 80% 空  │──→ Data Page 2
│ Page N → 0% 空   │──→ Data Page N
└──────────────────┘
```
- 每个条目：指向数据页的指针 + 空闲字节数
- **优势**：1 次 I/O 读 1 个 header page → 看到 N 页的空闲信息；header page 频繁访问，大概率在缓存中

**English**：
Page Directory is preferred because one header page load reveals free space info for many data pages, making insert far more efficient than the linked list approach.

**关联知识点**：`[[Buffer Management]]` `[[Page Layout]]`

---

### 11. Page Layout — 定长记录 / Fixed Length Records

**中文解释**：
一个页内部如何组织记录？关键设计选择：
- 记录长度：Fixed（定长）或 Variable（变长）
- 布局方式：Packed（紧凑）或 Unpacked（可有空隙）

**Fixed Length + Packed（定长紧凑）**：
```
┌────────────┬────────┬────────┬────────┬────────┐
│Page Header │ Rec 1  │ Rec 2  │ Rec 3  │ Rec 4  │
└────────────┴────────┴────────┴────────┴────────┘
```
- Record ID = (pageId, record number)，通过算术计算偏移量
- Insert：直接追加
- **Delete 的致命问题**：删除中间记录后必须移动最后一条来填补，导致被移动记录的 Record ID 改变，所有外部引用（如索引）失效，更新代价极高

**Fixed Length + Unpacked / Bitmap（定长 + 位图）** ✅：
```
┌────────────┬─────────────────────┐
│Page Header │ Bitmap: 1 1 0 1 1 0 │
├────────────┼──────┬──────┬──────┤
│ Rec 1      │Rec 2 │[空]  │Rec 4 │...
└────────────┴──────┴──────┴──────┘
```
- Bitmap 标记每个 slot 是否被占用（1=有, 0=空）
- Record ID = (pageId, slotId)，slot 编号固定不变
- Insert：bitmap 中找第一个 0，放入
- Delete：只需将 bit 从 1 改为 0，**无需移动任何记录，Record ID 稳定**

| | Packed | Unpacked (Bitmap) |
|---|---|---|
| 删除 | 移动记录填补空洞 | 只改 1 bit |
| Record ID | 不稳定 | 稳定 |
| 外部引用 | 需更新 | 不受影响 |
| 额外开销 | 无 | bitmap（极小） |

**关联知识点**：`[[Slotted Page]]` `[[Record ID 稳定性]]`

---

### 12. Page Layout — 变长记录 Slotted Page / Variable Length Records

**中文解释**：
变长记录大小不一，不能用算术定位。解决方案：Slotted Page（槽式页面）。

**Slotted Page 结构**：
```
┌─────────────────────────────────────────────────┐
│ Record 1  │ Record 2    │ Rec 3 │  Free Space   │
│           │             │       │               │
├───────────┴─────────────┴───────┴───────────────┤
│ Footer: [free ptr] [slot 5][slot 4]...[slot 1]  │
│         Slot Directory (从底部向上增长)            │
└─────────────────────────────────────────────────┘
    记录从顶部向下增长 ↓          ↑ Slot Dir 从底部向上
```

- 每个 Slot 存储：指向记录起始位置的**指针** + 记录**长度**
- **Record ID** = (pageId, slot number)，slot number 是在 slot directory 中的位置
- **Delete**：slot 指针设为 null，不影响其他记录
- **Insert**：放入 free space，在 slot directory 中写入指针+长度
- **Compaction（碎片整理）**：移动记录合并碎片，只需更新 slot directory 中的指针，Record ID 不变

**English**：
Slotted Pages introduce a level of indirection — the slot directory decouples the stable external Record ID (slot number) from the physical location. This allows intra-page compaction without breaking external references.

**真实世界**：PostgreSQL 和 MySQL InnoDB 都使用 slotted page 设计。

**关联知识点**：`[[Compaction]]` `[[Indirection]]` `[[Record Layout]]`

---

### 13. Record Layout — 记录内部的字节表示 / Record Formats

**中文解释**：
单条记录的各字段如何存成字节？目标：快速访问第 i 个字段 + 尽量紧凑。

**定长字段 Fixed Length Fields**：
```
← 4 →← 8 →←1→← 4 →←  7   →
┌─────┬──────┬──┬─────┬────────┐
│  3  │3.142 │T │  3  │HELLO_W │
└─────┴──────┴──┴─────┴────────┘
 INT   DOUBLE BOOL INT  CHAR(7)
```
- 各字段大小在 schema 中已知，直接算术定位 → O(1)

**变长字段 Variable Length Fields**：
- ❌ Padding：按最大长度填充 → 浪费空间
- ❌ Delimiter：分隔符可能出现在数据中；定位第 i 个字段需要从头扫描 O(n)
- ✅ **Header with Pointers（记录头+指针）**：
```
┌────────┬●─┬●─┬───┬────┬───────┬─────┬─────────┐
│ Header │  │  │ M │ 32 │ 94703 │ Bob │ Big, St. │
└────────┴│─┴│─┴───┴────┴───────┴──▲──┴────▲─────┘
          │  │                     │       │
          └──┼─────────────────────┘       │
             └─────────────────────────────┘
  定长字段放前面（算术定位）  变长字段放后面（指针定位）
```
- Header 中的指针指向每个变长字段的结束位置
- 既能 O(1) 定位任意字段，又尽可能紧凑

**关联知识点**：`[[数据类型大小]]` `[[NULL 处理]]`

---

## 重点难点 Key Takeaways

### Part 1: DBMS Architecture & Disk Space Management
- ✅ **磁盘是瓶颈**：磁盘比内存慢约 50,000 倍，减少 I/O 是优化核心
- ✅ **顺序优于随机**：顺序 I/O 比随机 I/O 快 10-100 倍
- ✅ **页是 I/O 单位**：数据库以页（4KB-64KB）为单位读写，不是单条记录

### Part 2: Disk Representations — Files, Pages, Records
- ✅ **三层结构**：Table → File (pages via Page Directory) → Page (records) → Record (fields)
- ✅ **Page Directory > 链表**：1 次 I/O 看 N 页空闲信息 vs N 次 I/O 每次看 1 页
- ✅ **Record ID 稳定性是核心**：Packed 删除会改 RID（坏），Bitmap/Slotted Page 不会（好）
- ✅ **Slotted Page 的精髓**：slot directory 是一层 indirection，解耦 RID 和物理位置
- ✅ **变长记录格式**：Header + Pointers，定长在前变长在后，O(1) 字段访问
- ✅ **Indirection 思想**："All problems in CS can be solved by another level of indirection"

## 为什么这很重要 Why This Matters

这节课的知识是理解后续内容的基础：
- **B+ 树**：解决 Heap/Sorted 的权衡问题
- **Buffer Management**：管理内存中的页面缓存
- **查询优化**：估算 I/O 代价选择最优执行计划
- **外部排序/Hash**：处理超出内存的数据

## 问题与疑惑 Questions

- [x] 为什么用页而不是记录作为 I/O 单位？→ 磁盘按块读写，页对应磁盘块大小
- [x] Heap 和 Sorted 都有缺点，有没有更好的方案？→ B+ 树（下节课）
- [x] Packed 删除有什么问题？→ Record ID 不稳定，外部引用失效
- [x] Slotted Page 为什么能做 compaction 而不影响外部？→ Slot directory 的 indirection

---

## Slides 课件

> 共 63 页 | 来源: [lec03-disks-buffers-files.pdf](../materials/slides/lec03-disks-buffers-files.pdf)

<details>
<summary>展开查看全部 Slides（点击展开）</summary>

![Slide 1](images/lec03/slide-01.png)
![Slide 2](images/lec03/slide-02.png)
![Slide 3](images/lec03/slide-03.png)
![Slide 4](images/lec03/slide-04.png)
![Slide 5](images/lec03/slide-05.png)
![Slide 6](images/lec03/slide-06.png)
![Slide 7](images/lec03/slide-07.png)
![Slide 8](images/lec03/slide-08.png)
![Slide 9](images/lec03/slide-09.png)
![Slide 10](images/lec03/slide-10.png)
![Slide 11](images/lec03/slide-11.png)
![Slide 12](images/lec03/slide-12.png)
![Slide 13](images/lec03/slide-13.png)
![Slide 14](images/lec03/slide-14.png)
![Slide 15](images/lec03/slide-15.png)
![Slide 16](images/lec03/slide-16.png)
![Slide 17](images/lec03/slide-17.png)
![Slide 18](images/lec03/slide-18.png)
![Slide 19](images/lec03/slide-19.png)
![Slide 20](images/lec03/slide-20.png)
![Slide 21](images/lec03/slide-21.png)
![Slide 22](images/lec03/slide-22.png)
![Slide 23](images/lec03/slide-23.png)
![Slide 24](images/lec03/slide-24.png)
![Slide 25](images/lec03/slide-25.png)
![Slide 26](images/lec03/slide-26.png)
![Slide 27](images/lec03/slide-27.png)
![Slide 28](images/lec03/slide-28.png)
![Slide 29](images/lec03/slide-29.png)
![Slide 30](images/lec03/slide-30.png)
![Slide 31](images/lec03/slide-31.png)
![Slide 32](images/lec03/slide-32.png)
![Slide 33](images/lec03/slide-33.png)
![Slide 34](images/lec03/slide-34.png)
![Slide 35](images/lec03/slide-35.png)
![Slide 36](images/lec03/slide-36.png)
![Slide 37](images/lec03/slide-37.png)
![Slide 38](images/lec03/slide-38.png)
![Slide 39](images/lec03/slide-39.png)
![Slide 40](images/lec03/slide-40.png)
![Slide 41](images/lec03/slide-41.png)
![Slide 42](images/lec03/slide-42.png)
![Slide 43](images/lec03/slide-43.png)
![Slide 44](images/lec03/slide-44.png)
![Slide 45](images/lec03/slide-45.png)
![Slide 46](images/lec03/slide-46.png)
![Slide 47](images/lec03/slide-47.png)
![Slide 48](images/lec03/slide-48.png)
![Slide 49](images/lec03/slide-49.png)
![Slide 50](images/lec03/slide-50.png)
![Slide 51](images/lec03/slide-51.png)
![Slide 52](images/lec03/slide-52.png)
![Slide 53](images/lec03/slide-53.png)
![Slide 54](images/lec03/slide-54.png)
![Slide 55](images/lec03/slide-55.png)
![Slide 56](images/lec03/slide-56.png)
![Slide 57](images/lec03/slide-57.png)
![Slide 58](images/lec03/slide-58.png)
![Slide 59](images/lec03/slide-59.png)
![Slide 60](images/lec03/slide-60.png)
![Slide 61](images/lec03/slide-61.png)
![Slide 62](images/lec03/slide-62.png)
![Slide 63](images/lec03/slide-63.png)

</details>
