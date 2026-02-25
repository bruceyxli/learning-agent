# Lecture 8: Buffer Management

> 日期: 2026-02-24 | 难度: ⭐⭐⭐ | 状态: 学习中

## 概要 Summary
The **Buffer Manager** maps disk pages into RAM frames, manages dirty pages, and uses replacement policies (LRU, Clock, MRU) to minimize cache misses. The choice of policy depends on the access pattern — LRU/Clock for random access, MRU for repeated sequential scans.

## 核心知识点 Key Concepts

### 1. Buffer Manager Architecture / 缓冲管理器架构

> 📑 **Slides 3-7**
> ![Slide 3](images/lec08/slide-03.png)
> ![Slide 4](images/lec08/slide-04.png)
> ![Slide 5](images/lec08/slide-05.png)
> ![Slide 6](images/lec08/slide-06.png)
> ![Slide 7](images/lec08/slide-07.png)

**中文解释**：
缓冲管理器位于文件/索引管理和磁盘空间管理之间。它的目标是：创造一种 **在内存中直接读写磁盘页面的假象**。

RAM 中有一个 **缓冲池（Buffer Pool）**，由多个 **帧（Frame）** 组成，每个帧可以存放一个磁盘页面。缓冲管理器提供 Read Page 和 Write Page 的 API。

**English**：
The Buffer Manager sits between the Files & Index Management layer and the Disk Space Manager in the DBMS architecture. Its goal: **create the illusion of addressing and modifying disk pages directly in memory**.

- **Buffer Pool**: A large chunk of RAM (MBs-GBs) allocated at DBMS boot time, divided into **frames**
- Each frame can hold one disk **page**
- The Buffer Manager provides `ReadPage` and `WritePage` APIs

**关联知识点**：`[[Disk Space Manager]]` `[[DBMS Architecture]]`

---

### 2. Page Mapping: Reading Pages into Frames / 页面映射

> 📑 **Slides 8-10**
> ![Slide 8](images/lec08/slide-08.png)
> ![Slide 9](images/lec08/slide-09.png)
> ![Slide 10](images/lec08/slide-10.png)

**中文解释**：
当请求读取一个页面时：
1. 如果页面已在缓冲池中 → 直接返回（**cache hit，缓存命中**）
2. 如果不在 → 从磁盘读入一个空闲帧中（**cache miss，缓存未命中**）
3. 如果没有空闲帧 → 需要 **驱逐（evict）** 一个现有页面

**English**：
When a page is requested:
1. Page already in buffer pool → return it directly (**cache hit**)
2. Page not in pool → read from disk into a free frame (**cache miss**)
3. No free frames → must **evict** an existing page using a replacement policy

**关联知识点**：`[[Cache Hit/Miss]]` `[[Page Replacement]]`

---

### 3. Buffer Manager Metadata: Pin Count & Dirty Bit / 元数据：引用计数和脏位

> 📑 **Slides 11-16**
> ![Slide 12](images/lec08/slide-12.png)
> ![Slide 13](images/lec08/slide-13.png)
> ![Slide 15](images/lec08/slide-15.png)
> ![Slide 16](images/lec08/slide-16.png)

**中文解释**：
缓冲管理器为每个帧维护一个元数据表：

| 字段 | 含义 |
|------|------|
| **FrameId** | 帧编号 |
| **PageId** | 当前存储的页面编号 |
| **Dirty Bit（脏位）** | 该页面在内存中是否被修改过 |
| **Pin Count（引用计数）** | 当前有多少操作正在使用该页面 |

- **Dirty page（脏页）**：页面在内存中被修改但尚未写回磁盘。驱逐时必须先写回。
- **Pin Count > 0**：该页正在被使用，**不能被驱逐**
- **Pin Count = 0**：该页不再被使用，**可以被替换**

还维护一个 **哈希表（hash table）** 将 PageId 映射到 FrameId，用于快速查找。

**English**：
The Buffer Manager maintains metadata for each frame:

| Field | Meaning |
|-------|---------|
| **Dirty Bit** | Has the page been modified in memory? If yes, must write back to disk before eviction |
| **Pin Count** | Number of current users of this page. Pin count > 0 → **cannot be evicted** |

Key rules:
- When a page is requested: **pin it** (increment pin count), return address
- When done using a page: **unpin it** (decrement pin count), set dirty bit if modified
- An in-memory **hash table** maps PageId → FrameId for fast lookup

**关联知识点**：`[[Dirty Page]]` `[[Hash Table]]`

---

### 4. Page Request Procedure / 页面请求流程

> 📑 **Slide 17**
> ![Slide 17](images/lec08/slide-17.png)

**中文解释**：
当请求一个页面时的完整流程：

1. 如果请求的页面 **不在** 缓冲池中：
   - a. 选择一个 **未被引用（pin count = 0）** 的帧用于替换
   - b. 如果该帧是 **脏的（dirty）**，先将其写回磁盘，标记为 clean
   - c. 将请求的页面从磁盘读入该帧
2. **Pin 该页面**，返回其内存地址

优化：如果访问模式可预测（如顺序扫描），可以 **预取（prefetch）** 多个页面。

**English**：
Complete procedure when a page is requested:

1. If requested page is **not** in the pool:
   - a. Choose an **unpinned** (pin count = 0) frame for replacement
   - b. If that frame is **dirty**, write it back to disk first, mark clean
   - c. Read the requested page into the frame
2. **Pin** the page and return its address

Optimization: if access patterns are predictable (e.g., sequential scans), **prefetch** several pages at once.

**关联知识点**：`[[Sequential Scan]]` `[[Prefetch]]`

---

### 5. LRU Replacement Policy / LRU 最近最少使用策略

> 📑 **Slides 18-22**
> ![Slide 18](images/lec08/slide-18.png)
> ![Slide 19](images/lec08/slide-19.png)
> ![Slide 20](images/lec08/slide-20.png)
> ![Slide 22](images/lec08/slide-22.png)

**中文解释**：
**LRU（Least Recently Used，最近最少使用）**：
- 记录每个帧 **最后一次被 unpin 的时间**
- 需要替换时，选择 **最久没被使用** 的未固定帧
- 适合 **热门页面被重复访问** 的场景（时间局部性，temporal locality）

缺点：需要维护 "最小值" 查找（用优先队列），开销较大。

**English**：
**LRU (Least Recently Used)**:
- Track the **last unpinned time** for each frame
- When replacement needed, evict the frame with the **oldest** last-used time (among unpinned frames)
- Good for **repeated access to popular pages** (temporal locality)

Drawback: requires finding the minimum last-used time → needs a priority heap → costly.

**例子 Example**：

| FrameId | PageId | Dirty? | Pin Count | Last Used |
|---------|--------|--------|-----------|-----------|
| 1 | 1 | N | 0 | 43 |
| 2 | 2 | Y | 1 | 21 |
| 3 | 3 | N | 0 | 22 |
| 4 | 6 | N | 2 | 11 |
| 5 | 4 | N | 0 | 24 |
| 6 | 5 | N | 0 | 15 |

Replace which frame? → Frame 6 (Page 5, last used = 15, unpinned). Frame 4 has last used = 11 but pin count = 2, so it's **not eligible**.

**关联知识点**：`[[Cache Eviction]]` `[[Temporal Locality]]`

---

### 6. Clock Replacement Policy / Clock 时钟替换策略

> 📑 **Slides 23-31**
> ![Slide 24](images/lec08/slide-24.png)
> ![Slide 25](images/lec08/slide-25.png)
> ![Slide 26](images/lec08/slide-26.png)
> ![Slide 27](images/lec08/slide-27.png)
> ![Slide 28](images/lec08/slide-28.png)
> ![Slide 29](images/lec08/slide-29.png)
> ![Slide 30](images/lec08/slide-30.png)

**中文解释**：
**Clock 策略** 是 LRU 的近似，但更高效：

每个帧有一个 **reference bit（引用位）**，加上一个 **时钟指针（clock hand）** 在帧之间循环。

当需要替换时，时钟指针开始扫描：
1. 如果当前帧 **pin count > 0** → 跳过（正在使用）
2. 如果当前帧 **ref bit = 1** → 清除 ref bit，跳过（给它第二次机会）
3. 如果当前帧 **ref bit = 0 且 unpinned** → **替换这一帧！**

替换后：pin 该页面，设置 ref bit = 1，推进时钟指针。

**English**：
**Clock policy** approximates LRU but is much cheaper — O(1) amortized instead of O(log n).

Each frame has a **reference bit (ref bit)** plus a **clock hand** that sweeps circularly through frames.

When replacement is needed:
1. Current frame **pinned** (pin count > 0) → **skip**
2. Current frame **unpinned, ref bit = 1** → **clear ref bit**, advance, skip (second chance)
3. Current frame **unpinned, ref bit = 0** → **evict this frame!**

After replacement: pin the new page, set ref bit = 1, advance clock hand.

**例子 Example**：
```
Request: Read Page 7 (buffer full)
Clock hand at Frame 1:
  Frame 1: pinned → SKIP
  Frame 2: unpinned, ref=1 → clear ref bit, SKIP
  Frame 3: unpinned, ref=0 → REPLACE with Page 7!
  → Pin Page 7, set ref=1, advance clock hand
```

**Key insight**: ref bit gives each page a "second chance" — recently used pages keep their ref bit set, so they survive one sweep of the clock hand.

**关联知识点**：`[[LRU]]` `[[Second Chance Algorithm]]`

---

### 7. Sequential Flooding — LRU's Worst Case / 顺序洪泛 — LRU 的最坏情况

> 📑 **Slides 32-46**
> ![Slide 32](images/lec08/slide-32.png)
> ![Slide 39](images/lec08/slide-39.png)
> ![Slide 41](images/lec08/slide-41.png)
> ![Slide 43](images/lec08/slide-43.png)
> ![Slide 46](images/lec08/slide-46.png)

**中文解释**：
**顺序洪泛（Sequential Flooding）** 是 LRU 的致命弱点。

场景：7 个页面，6 个帧，反复顺序扫描 (Page 1, 2, 3, 4, 5, 6, 7, 1, 2, 3, ...)。

问题：
- 第一轮扫描：Pages 1-6 填满缓冲池
- 读 Page 7 时，LRU 驱逐 Page 1（最久没用的）
- 下一轮回来读 Page 1 时，它已经被驱逐了！LRU 驱逐 Page 2...
- **结果：0% 命中率！每次都要从磁盘读！**

本质原因：当数据量比缓冲池大 1 页时，LRU 总是驱逐下一个要用的页面。

**English**：
**Sequential flooding** is LRU's worst case.

Scenario: 7 pages, 6 buffer frames, repeated sequential scan (1→2→3→4→5→6→7→1→2→...).

What happens with LRU:
- First pass fills frames with Pages 1-6
- Page 7 evicts Page 1 (least recently used)
- Next pass: Page 1 is needed but was just evicted! Evict Page 2 to load Page 1...
- **Result: 0% cache hit rate! Every access is a disk I/O!**

Root cause: when the working set (7 pages) is just barely larger than the buffer (6 frames), LRU always evicts the next page we'll need.

**关联知识点**：`[[LRU]]` `[[Sequential Scan]]` `[[Nested Loop Join]]`

---

### 8. MRU Replacement Policy / MRU 最近最常使用策略

> 📑 **Slides 47-62**
> ![Slide 47](images/lec08/slide-47.png)
> ![Slide 48](images/lec08/slide-48.png)
> ![Slide 50](images/lec08/slide-50.png)
> ![Slide 54](images/lec08/slide-54.png)
> ![Slide 56](images/lec08/slide-56.png)

**中文解释**：
**MRU（Most Recently Used，最近最常使用）**：驱逐 **最近使用过的** 未固定页面 — 与 LRU 完全相反！

对于重复顺序扫描的场景：
- 第一轮：Pages 1-6 填满缓冲池，读 Page 7 时驱逐 Page 6（最近用的）
- 第二轮回来：Pages 1-5 还在缓冲池中！只有 Page 6 和 7 需要交替从磁盘读
- **命中率大幅提升！**

具体数据（7页，6帧，3轮扫描）：
- LRU: 0 hits / 21 attempts = **0% hit rate**
- MRU: ~10 hits / 19 attempts ≈ **53% hit rate**

**English**：
**MRU (Most Recently Used)**: evict the **most recently used** unpinned frame — the exact opposite of LRU.

For repeated sequential scans:
- First pass: fill buffer with Pages 1-6, read Page 7 by evicting Page 6 (most recently used)
- Second pass: Pages 1-5 are still in the buffer! Only Pages 6 and 7 alternate in the last frame
- **Much better hit rate!**

| Policy | Scenario | Hit Rate |
|--------|----------|----------|
| LRU | Repeated sequential scan (7 pages, 6 frames) | **0%** |
| MRU | Repeated sequential scan (7 pages, 6 frames) | **~53%** |

**关联知识点**：`[[LRU]]` `[[Sequential Flooding]]`

---

### 9. Choosing the Right Policy & Real-World Usage / 策略选择与实际应用

> 📑 **Slides 63-67**
> ![Slide 63](images/lec08/slide-63.png)
> ![Slide 64](images/lec08/slide-64.png)
> ![Slide 65](images/lec08/slide-65.png)
> ![Slide 66](images/lec08/slide-66.png)
> ![Slide 67](images/lec08/slide-67.png)

**中文解释**：
没有一种策略在所有场景下都最优：

| 策略 | 适合场景 |
|------|----------|
| **LRU / Clock** | 随机访问，热门页面重复访问 |
| **MRU** | 重复顺序扫描（如嵌套循环连接） |

**预取（Prefetch）** 可以优化顺序扫描：一次请求多个连续页面，让磁盘 I/O 和 CPU 计算并行进行。

**DBMS vs OS 缓冲缓存**：DBMS 几乎总是自己管理缓冲区，因为它比 OS 更了解访问模式，能做更好的：刷脏页顺序、预取策略、替换策略、线程调度。

实际数据库的策略：

| Database | Policy |
|----------|--------|
| **PostgreSQL** | Clock (default) |
| **MySQL (InnoDB)** | Midpoint Insertion LRU (scan resistant) |
| **Oracle** | Touch Count LRU |
| **SQL Server** | Clock (Lazy Writer) |
| **SQLite** | Standard LRU |

**English**：
No single policy wins in all cases:
- **LRU / Clock**: best for random access with hot/cold pages (temporal locality)
- **MRU**: best for repeated sequential scans (avoids sequential flooding)

**Prefetching**: request a run of sequential pages at once — amortizes random I/O overhead, enables CPU-disk parallelism.

**DBMS vs OS Buffer Cache**: The DBMS almost always manages its own buffer because it understands access patterns better than the OS — it can make smarter decisions about flush order, prefetching, replacement, and scheduling.

**关联知识点**：`[[Prefetch]]` `[[Nested Loop Join]]` `[[OS Buffer Cache]]`

---

### 10. Summary / 总结

> 📑 **Slides 68-69**
> ![Slide 68](images/lec08/slide-68.png)
> ![Slide 69](images/lec08/slide-69.png)

**Exam checklist — things you must be able to do:**

- [ ] Explain what **Pin Count** and **Dirty Bit** mean, and when they get set/unset
- [ ] **Run LRU by hand**: given a sequence of page requests and buffer size, trace which pages are evicted
- [ ] **Run Clock by hand**: trace the clock hand, ref bits, and eviction decisions step by step
- [ ] **Run MRU by hand**: same as LRU but evict the most recently used
- [ ] Explain **sequential flooding** and why LRU gets 0% hit rate
- [ ] Explain why **MRU** fixes sequential flooding
- [ ] Know which pages are **eligible for replacement** (pin count = 0 only)

---

## 重点难点 Key Takeaways

- Buffer Manager provides a **level of indirection**: maps disk PageIds to RAM frame addresses
- Every requested page must be **pinned** before use and **unpinned** after use
- **Dirty bit** tracks if a page has been modified — must write back before eviction
- **LRU** is intuitive and good for temporal locality, but suffers from **sequential flooding**
- **Clock** is a cheap approximation of LRU using reference bits and a clock hand
- **MRU** is counterintuitive but optimal for repeated sequential scans
- On exams: be able to trace all three policies by hand with a given page request sequence

## 问题与疑惑 Questions
- [ ] How does MySQL's "Midpoint Insertion LRU" combine benefits of LRU and scan resistance?
- [ ] In nested-loop join, which policy should be used for the inner vs outer relation?

---

<details>
<summary>📎 Complete Slides Reference</summary>

![Slide 1](images/lec08/slide-01.png)
![Slide 2](images/lec08/slide-02.png)
![Slide 3](images/lec08/slide-03.png)
![Slide 4](images/lec08/slide-04.png)
![Slide 5](images/lec08/slide-05.png)
![Slide 6](images/lec08/slide-06.png)
![Slide 7](images/lec08/slide-07.png)
![Slide 8](images/lec08/slide-08.png)
![Slide 9](images/lec08/slide-09.png)
![Slide 10](images/lec08/slide-10.png)
![Slide 11](images/lec08/slide-11.png)
![Slide 12](images/lec08/slide-12.png)
![Slide 13](images/lec08/slide-13.png)
![Slide 14](images/lec08/slide-14.png)
![Slide 15](images/lec08/slide-15.png)
![Slide 16](images/lec08/slide-16.png)
![Slide 17](images/lec08/slide-17.png)
![Slide 18](images/lec08/slide-18.png)
![Slide 19](images/lec08/slide-19.png)
![Slide 20](images/lec08/slide-20.png)
![Slide 21](images/lec08/slide-21.png)
![Slide 22](images/lec08/slide-22.png)
![Slide 23](images/lec08/slide-23.png)
![Slide 24](images/lec08/slide-24.png)
![Slide 25](images/lec08/slide-25.png)
![Slide 26](images/lec08/slide-26.png)
![Slide 27](images/lec08/slide-27.png)
![Slide 28](images/lec08/slide-28.png)
![Slide 29](images/lec08/slide-29.png)
![Slide 30](images/lec08/slide-30.png)
![Slide 31](images/lec08/slide-31.png)
![Slide 32](images/lec08/slide-32.png)
![Slide 33](images/lec08/slide-33.png)
![Slide 34](images/lec08/slide-34.png)
![Slide 35](images/lec08/slide-35.png)
![Slide 36](images/lec08/slide-36.png)
![Slide 37](images/lec08/slide-37.png)
![Slide 38](images/lec08/slide-38.png)
![Slide 39](images/lec08/slide-39.png)
![Slide 40](images/lec08/slide-40.png)
![Slide 41](images/lec08/slide-41.png)
![Slide 42](images/lec08/slide-42.png)
![Slide 43](images/lec08/slide-43.png)
![Slide 44](images/lec08/slide-44.png)
![Slide 45](images/lec08/slide-45.png)
![Slide 46](images/lec08/slide-46.png)
![Slide 47](images/lec08/slide-47.png)
![Slide 48](images/lec08/slide-48.png)
![Slide 49](images/lec08/slide-49.png)
![Slide 50](images/lec08/slide-50.png)
![Slide 51](images/lec08/slide-51.png)
![Slide 52](images/lec08/slide-52.png)
![Slide 53](images/lec08/slide-53.png)
![Slide 54](images/lec08/slide-54.png)
![Slide 55](images/lec08/slide-55.png)
![Slide 56](images/lec08/slide-56.png)
![Slide 57](images/lec08/slide-57.png)
![Slide 58](images/lec08/slide-58.png)
![Slide 59](images/lec08/slide-59.png)
![Slide 60](images/lec08/slide-60.png)
![Slide 61](images/lec08/slide-61.png)
![Slide 62](images/lec08/slide-62.png)
![Slide 63](images/lec08/slide-63.png)
![Slide 64](images/lec08/slide-64.png)
![Slide 65](images/lec08/slide-65.png)
![Slide 66](images/lec08/slide-66.png)
![Slide 67](images/lec08/slide-67.png)
![Slide 68](images/lec08/slide-68.png)
![Slide 69](images/lec08/slide-69.png)

</details>
