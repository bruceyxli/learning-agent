# Lecture 16: Recovery I

> Date: 2026-03-27 | Difficulty: ⭐⭐⭐⭐ | Status: 已完成

## Overview Summary

This lecture introduces **database recovery（数据库恢复）**, explaining how the Recovery Manager guarantees **Atomicity（原子性）** and **Durability（持久性）** in the face of crashes, and surveys three logging strategies -- UNDO logging, REDO logging, and Write-Ahead Logging (WAL) -- along with the STEAL/NO-STEAL and FORCE/NO-FORCE buffer management policies that determine which strategy is needed.

---

## Key Concepts

### 1. ACID Review & The Recovery Manager（恢复管理器）

> 📑 **Slides 1-2**
> ![Slide 1](images/lec16/slide-01.png)
> ![Slide 2](images/lec16/slide-02.png)

**中文解释**：
ACID 是数据库事务的四大属性：Atomicity（原子性）、Consistency（一致性）、Isolation（隔离性）、Durability（持久性）。之前我们学了 Concurrency Control（并发控制）来保证 Isolation 和 Consistency。这节课的主角是 **Recovery Manager（恢复管理器）**，它负责保证 Atomicity（事务要么全做、要么全不做）和 Durability（一旦提交，数据永不丢失）。

**English**：
The ACID properties form the contract a DBMS makes with its users. The **Concurrency Control** module (locks, 2PL) handles Isolation and Consistency. The **Recovery Manager** handles the other two:
- **Atomicity（原子性）**: If a transaction aborts or the system crashes mid-transaction, all of its effects must be erased -- as if it never happened.
- **Durability（持久性）**: Once a transaction commits, its effects must survive any subsequent crash.

**Example**：
Think of a bank transfer: debit account A, credit account B. If the system crashes after the debit but before the credit, Atomicity demands we undo the debit. If both succeed and we say "committed," Durability demands the result survives even if the power goes out one second later.

**Related**: `[[ACID]]` `[[Concurrency Control]]` `[[Strict 2PL]]`

---

### 2. Motivation: Crash Scenarios（崩溃场景）

> 📑 **Slide 3**
> ![Slide 3](images/lec16/slide-03.png)

**中文解释**：
考虑一个时间线上有 5 个事务 T1-T5，系统在某个时刻崩溃了。有些事务已经 COMMIT（T1, T2, T3），有些还在执行中（T4, T5）。Recovery Manager 需要：
- **REDO**（重做）已提交事务的效果（确保 Durability）
- **UNDO**（撤销）未提交事务的效果（确保 Atomicity）

**English**：
Imagine 5 transactions on a timeline. At crash time:
- **T1, T2, T3** have already committed -- their results **must** be reflected on disk (Durability). If some writes hadn't been flushed, we need to **REDO** them.
- **T4, T5** were still running -- any of their partial writes that reached disk **must** be rolled back (Atomicity). We need to **UNDO** them.

This dual obligation (REDO committed + UNDO uncommitted) is the core challenge of recovery.

**Related**: `[[REDO]]` `[[UNDO]]` `[[Commit]]`

---

### 3. Why Transactions Abort（事务中止的原因）

> 📑 **Slide 4**
> ![Slide 4](images/lec16/slide-04.png)

**中文解释**：
事务可能中止（abort）的原因有多种：
1. **用户主动中止（User-initiated abort）**：应用程序决定取消操作
2. **一致性检查失败（Consistency check failure）**：违反约束条件（如余额不能为负）
3. **死锁（Deadlock）**：两个事务互相等待对方的锁，系统必须中止其中一个
4. **系统故障（System failure）**：整个系统崩溃，所有活跃事务都得中止

**English**：
Transactions can abort for several reasons:
1. **User abort** -- the application issues a ROLLBACK.
2. **Consistency check** -- an integrity constraint is violated.
3. **Deadlock** -- the system detects a cycle in the waits-for graph and kills a victim transaction.
4. **System failure** -- a crash forces all in-flight transactions to abort.

**Related**: `[[Deadlock]]` `[[Rollback]]` `[[Integrity Constraints]]`

---

### 4. Why Databases Crash（数据库崩溃的原因）

> 📑 **Slide 5**
> ![Slide 5](images/lec16/slide-05.png)

**中文解释**：
数据库崩溃的原因五花八门：
- **火灾/疫情等天灾（Fire, pandemic）**：物理破坏
- **操作员失误（Operator error）**：人为错误（如拔错线）
- **配置错误（Configuration error）**：错误的系统设置
- **软件/硬件故障（Software/hardware failure）**：bug 或硬件老化

**English**：
Real-world causes of database crashes include natural disasters (fire, flood, pandemic), human error (operator mistakes, misconfigurations), and technical failures (software bugs, hardware faults). The Recovery Manager must handle all of these gracefully.

**Related**: `[[Fault Tolerance]]` `[[Disaster Recovery]]`

---

### 5. Recovery Discussion Setup: Assumptions（恢复讨论的前提假设）

> 📑 **Slide 6**
> ![Slide 6](images/lec16/slide-06.png)

**中文解释**：
在讨论恢复算法之前，我们先明确两个假设：
1. **Strict 2PL（严格两阶段锁）**：并发控制使用 Strict 2PL，保证隔离性。
2. **In-place updates（原地更新）**：数据直接在原始位置修改（而非 copy-on-write 等方式）。

这些假设简化了恢复的讨论，因为 Strict 2PL 保证我们不会看到未提交的数据（no dirty reads），而 in-place updates 意味着崩溃后磁盘上可能残留未提交的修改。

**English**：
Two standing assumptions for this lecture:
1. **Strict 2PL** is used for concurrency control -- locks are held until commit/abort, preventing cascading aborts.
2. **In-place updates** -- the database overwrites the original data on disk (as opposed to shadow paging or append-only storage).

In-place updates are what create the recovery problem: once you overwrite the old value on disk, you need a way to get it back if the transaction aborts.

**Related**: `[[Strict 2PL]]` `[[Shadow Paging]]` `[[In-place Updates]]`

---

### 6. Buffer Manager Impact（缓冲区管理器的影响）

> 📑 **Slide 7**
> ![Slide 7](images/lec16/slide-07.png)

**中文解释**：
Buffer Manager（缓冲区管理器）在内存和磁盘之间管理页面。关键问题在于：数据修改首先发生在**内存（memory）**中的 buffer pool，然后才被刷写（flush）到**磁盘（disk）**。这意味着在任何时刻，内存中的数据和磁盘上的数据可能不一致 -- 这个**不连续性（discontinuity）**正是恢复问题的根源。

**English**：
The Buffer Manager sits between transactions and disk. Changes happen first in the **buffer pool in memory**, then eventually get **flushed to disk**. At any point in time, the in-memory version of a page may differ from the on-disk version. This **memory-disk discontinuity** is the fundamental reason recovery is hard: a crash destroys everything in memory, leaving only whatever was last flushed to disk -- which may be a partial, inconsistent state.

**Example**：
If a transaction updates pages A and B in memory, and only A gets flushed to disk before a crash, disk has the new A but the old B -- an inconsistent state.

**Related**: `[[Buffer Pool]]` `[[FLUSH]]` `[[Page]]`

---

### 7. Primitive Operations（原始操作）

> 📑 **Slide 8**
> ![Slide 8](images/lec16/slide-08.png)

**中文解释**：
为了精确分析恢复问题，我们定义四个原始操作：
- **READ(X)**：从 buffer pool（内存）中读取变量 X 的值到事务的本地变量
- **WRITE(X)**：将事务本地变量的值写入 buffer pool（内存）中的页面
- **FETCH(X)**：将包含 X 的页面从磁盘加载到 buffer pool（内存）
- **FLUSH(X)**：将 buffer pool（内存）中包含 X 的页面写回磁盘

关键区别：READ/WRITE 只涉及内存操作，FETCH/FLUSH 涉及磁盘 I/O。**只有 FLUSH 才能让修改持久化到磁盘**。

**English**：
Four primitive operations model the interaction between transactions, memory, and disk:

| Operation | From | To | Description |
|-----------|------|----|-------------|
| **READ(X)** | Buffer pool | Transaction variable | Read X from the buffer into a local variable |
| **WRITE(X)** | Transaction variable | Buffer pool | Write the local variable's value into the buffer page containing X |
| **FETCH(X)** | Disk | Buffer pool | Bring the disk page containing X into memory |
| **FLUSH(X)** | Buffer pool | Disk | Write the buffer page containing X back to disk |

The critical insight: **a crash wipes out everything in memory**. Only data that has been FLUSH-ed survives. But FLUSH-ing too early (before commit) or too late (after commit) both cause problems.

**Related**: `[[Buffer Pool]]` `[[Disk I/O]]`

---

### 8. Running Example: Doubling A and B（运行示例）

> 📑 **Slides 9-10**
> ![Slide 9](images/lec16/slide-09.png)
> ![Slide 10](images/lec16/slide-10.png)

**中文解释**：
经典运行示例：初始值 A = B = 8。一个事务要将 A 和 B 都翻倍，使 A = B = 16。事务需要执行以下操作序列，我们追踪每一步内存和磁盘中 A、B 的值。

**English**：
The running example throughout this lecture: **A = B = 8** initially on disk. A single transaction wants to double both values, so the final state should be **A = B = 16**.

The transaction executes this sequence of operations:

```
FETCH(A)          -- bring A's page from disk to memory
READ(A)           -- read A=8 into local variable
A := A * 2        -- compute A=16 locally
WRITE(A)          -- write A=16 to buffer pool
FETCH(B)          -- bring B's page from disk to memory
READ(B)           -- read B=8 into local variable
B := B * 2        -- compute B=16 locally
WRITE(B)          -- write B=16 to buffer pool
FLUSH(A)          -- write A=16 from buffer to disk
FLUSH(B)          -- write B=16 from buffer to disk
COMMIT
```

**Related**: `[[Atomicity]]` `[[Durability]]`

---

### 9. Detailed Trace Table（详细追踪表）

> 📑 **Slides 11-17**
> ![Slide 11](images/lec16/slide-11.png)
> ![Slide 12](images/lec16/slide-12.png)
> ![Slide 13](images/lec16/slide-13.png)
> ![Slide 14](images/lec16/slide-14.png)
> ![Slide 15](images/lec16/slide-15.png)
> ![Slide 16](images/lec16/slide-16.png)
> ![Slide 17](images/lec16/slide-17.png)

**中文解释**：
下面的追踪表展示了每一步操作后，内存（Mem）和磁盘（Disk）中 A 和 B 的值。**加粗**的值表示刚刚被修改的。

**English**：
The trace table tracks the state of A and B in both memory and disk after each operation:

| Step | Operation | Mem A | Mem B | Disk A | Disk B |
|------|-----------|-------|-------|--------|--------|
| 0 | (initial) | - | - | 8 | 8 |
| 1 | FETCH(A) | 8 | - | 8 | 8 |
| 2 | READ(A), A:=A*2 | 8 | - | 8 | 8 |
| 3 | WRITE(A) | **16** | - | 8 | 8 |
| 4 | FETCH(B) | 16 | 8 | 8 | 8 |
| 5 | READ(B), B:=B*2 | 16 | 8 | 8 | 8 |
| 6 | WRITE(B) | 16 | **16** | 8 | 8 |
| 7 | FLUSH(A) | 16 | 16 | **16** | 8 |
| 8 | FLUSH(B) | 16 | 16 | 16 | **16** |
| 9 | COMMIT | 16 | 16 | 16 | 16 |

Now consider **"Is this bad?"** -- what happens if we crash at different points:

#### Crash Scenario 1: After FLUSH(A), before FLUSH(B) (between steps 7 and 8)
- **Disk state**: A=16, B=8
- **BAD!** The transaction hasn't committed, but A has been partially updated on disk. We have an **inconsistent state（不一致状态）**: A was doubled but B was not. This violates Atomicity.

#### Crash Scenario 2: After FLUSH(B), before COMMIT (between steps 8 and 9)
- **Disk state**: A=16, B=16
- **BAD!** Both values are on disk, but the transaction never committed. The user doesn't know the transaction succeeded. If they retry, A and B could become 32 -- double-applied! This violates the semantics of commit.

#### Crash Scenario 3: After WRITE(B), before FLUSH(A) (between steps 6 and 7)
- **Disk state**: A=8, B=8
- **OK!** Neither value was flushed, so disk still has the original values. The transaction's effects are completely gone -- which is fine since it hadn't committed.

**Example**：

```
Timeline:     FETCH(A) ... WRITE(A) ... WRITE(B) ... FLUSH(A) ... FLUSH(B) ... COMMIT
                                                        ^              ^           ^
                                                     Crash here    Crash here   Crash here
                                                      = BAD!        = BAD!       = OK
```

**Related**: `[[Atomicity]]` `[[Durability]]` `[[Crash Recovery]]`

---

### 10. Delaying FLUSH to After COMMIT? Still Problematic（延迟刷写也有问题）

> 📑 **Slides 18-21**
> ![Slide 18](images/lec16/slide-18.png)
> ![Slide 19](images/lec16/slide-19.png)
> ![Slide 20](images/lec16/slide-20.png)
> ![Slide 21](images/lec16/slide-21.png)

**中文解释**：
有人可能想：如果我们把所有 FLUSH 操作推迟到 COMMIT 之后呢？这样未提交的数据就不会出现在磁盘上了。但这只是把问题挪了个位置：
- 如果 COMMIT 之后、FLUSH 全部完成之前崩溃了怎么办？事务已经告诉用户"成功了"，但数据没有持久化 -- 违反 **Durability（持久性）**！
- 如果在 FLUSH(A) 之后、FLUSH(B) 之前崩溃，同样产生不一致状态。

无论 FLUSH 在 COMMIT 之前还是之后，都有可能出现问题。仅靠调整 FLUSH 顺序无法解决恢复问题 -- 我们需要一个全新的机制。

**English**：
A natural idea: delay all FLUSH operations until after COMMIT. This avoids the "uncommitted data on disk" problem, but creates a **new** problem:
- If we crash **after COMMIT but before all FLUSHes complete**, the user was told "committed" but the data is lost -- **Durability violation**.
- If we crash between FLUSH(A) and FLUSH(B) (both after COMMIT), we again have a partial state on disk.

**Key insight**: No matter whether we FLUSH before or after COMMIT, there is always a window of vulnerability. We cannot atomically FLUSH multiple pages and COMMIT in a single instant. We need a fundamentally different approach.

**Related**: `[[FLUSH]]` `[[COMMIT]]` `[[Durability]]`

---

### 11. The Solution: Write-Ahead Log / WAL（预写日志）

> 📑 **Slides 22-23**
> ![Slide 22](images/lec16/slide-22.png)
> ![Slide 23](images/lec16/slide-23.png)

**中文解释**：
**Write-Ahead Log（预写日志，简称 WAL）** 是解决恢复问题的核心机制：
1. **追加式文件（Append-only file）**：日志是一个只追加的文件，存储在单独的磁盘上
2. **记录每一次更新**：每次修改数据前，先将更新信息写入日志
3. **记录 COMMIT 和 ABORT**：事务的提交和中止也记录在日志中
4. **崩溃恢复**：崩溃后，读取日志来 **REDO（重做）已提交事务** 和 **UNDO（撤销）未提交事务**

为什么日志比直接操作数据页更好？
- **顺序写入（Sequential writes）**：日志是追加写入的，顺序 I/O 比随机 I/O 快得多
- **紧凑的增量（Compact deltas）**：日志只记录变更量（旧值/新值），不需要写整个页面

**English**：
The **Write-Ahead Log (WAL)（预写日志）** is the industry-standard solution:

1. Maintain an **append-only log file** on a separate disk.
2. **Log every update** before (or at least at the same time as) modifying the actual data page.
3. Log **COMMIT** and **ABORT** records.
4. After a crash, replay the log:
   - **REDO** committed transactions whose changes may not have reached disk.
   - **UNDO** uncommitted transactions whose changes may have reached disk.

**Why logging works better than just reordering FLUSHes:**
- **Sequential I/O**: Appending to a log is fast (sequential writes on disk).
- **Compact records**: A log record stores just the delta (old and/or new value of the changed field), not the entire page.
- **Single point of truth**: The log is the authoritative record of what happened. The actual data pages on disk are just a "cache" that can be reconstructed from the log.

**Related**: `[[WAL]]` `[[Sequential I/O]]` `[[Recovery]]`

---

### 12. Two Important Logging Decisions: STEAL vs NO-STEAL, FORCE vs NO-FORCE

> 📑 **Slides 24-25**
> ![Slide 24](images/lec16/slide-24.png)
> ![Slide 25](images/lec16/slide-25.png)

**中文解释**：
恢复策略取决于 Buffer Manager 的两个关键决策：

**决策 1: STEAL（窃取）vs NO-STEAL（不窃取）**
- **STEAL**：允许在事务提交**之前**将其修改的页面刷写到磁盘（为了腾出 buffer 空间）。这意味着磁盘上可能有未提交的数据 → 需要 **UNDO** 能力。
- **NO-STEAL**：不允许在事务提交之前刷写其修改的页面。磁盘上永远不会有未提交的数据 → 不需要 UNDO。但代价是可能需要更大的 buffer pool。

**决策 2: FORCE（强制）vs NO-FORCE（不强制）**
- **FORCE**：事务提交时，**强制**将所有修改的页面刷写到磁盘。提交后数据一定在磁盘上 → 不需要 **REDO**。但代价是 commit 延迟高（大量随机 I/O）。
- **NO-FORCE**：事务提交时，不要求立即刷写。数据可能还在内存中 → 需要 REDO 能力。但 commit 更快。

**English**：

| Decision | Option | Meaning | Recovery Implication |
|----------|--------|---------|---------------------|
| **Can we flush uncommitted data to disk?** | **STEAL** | Yes -- evict dirty pages of uncommitted txns | Need **UNDO** (to reverse uncommitted changes found on disk) |
| | **NO-STEAL** | No -- pin pages until txn commits | No UNDO needed, but limits buffer flexibility |
| **Must we flush committed data at commit time?** | **FORCE** | Yes -- flush all dirty pages at commit | No **REDO** needed, but slow commits (random I/O) |
| | **NO-FORCE** | No -- commit without flushing data pages | Need REDO (committed data may be lost in crash) |

**Related**: `[[STEAL]]` `[[NO-STEAL]]` `[[FORCE]]` `[[NO-FORCE]]` `[[Buffer Manager]]`

---

### 13. Buffer Management Summary Matrix（缓冲区管理策略矩阵）

> 📑 **Slides 26, 56-57**
> ![Slide 26](images/lec16/slide-26.png)
> ![Slide 56](images/lec16/slide-56.png)
> ![Slide 57](images/lec16/slide-57.png)

**中文解释**：
四种组合形成一个 2x2 矩阵，每种组合需要不同的日志策略：

```
                    STEAL                  NO-STEAL
              (需要 UNDO)              (不需要 UNDO)
           ┌─────────────────────┬─────────────────────┐
   FORCE   │  UNDO only          │  No UNDO, No REDO   │
(不需要     │  (Undo Logging)     │  (Trivial, but      │
 REDO)     │                     │   impractical)       │
           ├─────────────────────┼─────────────────────┤
 NO-FORCE  │  UNDO + REDO        │  REDO only           │
(需要       │  (WAL / ARIES)      │  (Redo Logging)      │
 REDO)     │  ★ BEST PRACTICE    │                      │
           └─────────────────────┴─────────────────────┘
```

- **FORCE + NO-STEAL**：最简单，不需要 UNDO 也不需要 REDO，但实际中不可行（buffer 太小、commit 太慢）
- **FORCE + STEAL**：只需要 UNDO Logging
- **NO-FORCE + NO-STEAL**：只需要 REDO Logging
- **NO-FORCE + STEAL**：需要 UNDO + REDO，这就是 **WAL/ARIES** -- 现代数据库的标准做法，性能最优

**English**：
The four combinations of STEAL/NO-STEAL and FORCE/NO-FORCE produce four recovery regimes:

| | **STEAL** (UNDO needed) | **NO-STEAL** (No UNDO) |
|---|---|---|
| **FORCE** (No REDO) | UNDO Logging only | No logging needed (trivial but impractical) |
| **NO-FORCE** (REDO needed) | **UNDO + REDO (WAL/ARIES)** | REDO Logging only |

The **NO-FORCE + STEAL** combination is what real systems use because:
- STEAL lets the buffer manager evict any page it wants (maximum flexibility, minimum memory pressure).
- NO-FORCE means commits are fast (no forced random I/O at commit time).
- The price: we need both UNDO and REDO logging -- which WAL/ARIES provides.

**Related**: `[[ARIES]]` `[[WAL]]` `[[Buffer Management]]`

---

### 14. UNDO Logging（撤销日志）-- FORCE + STEAL

> 📑 **Slides 27-28**
> ![Slide 27](images/lec16/slide-27.png)
> ![Slide 28](images/lec16/slide-28.png)

**中文解释**：
UNDO Logging（撤销日志）用于 **FORCE + STEAL** 策略。因为使用 FORCE，所有已提交事务的数据在 commit 时已经刷到磁盘了（不需要 REDO）。因为使用 STEAL，未提交事务的数据可能已经在磁盘上了（需要 UNDO）。

**日志记录格式**：
- `<START T>` -- 事务 T 开始
- `<COMMIT T>` -- 事务 T 提交
- `<ABORT T>` -- 事务 T 中止
- `<T, X, v>` -- 事务 T 将变量 X 的**旧值（old value）**记录为 v

注意：UNDO log 记录的是**旧值**，因为恢复时需要用旧值来撤销未提交的修改。

**English**：
**UNDO Logging** is used in a FORCE + STEAL system. The log records store the **old value** of each modified item, so we can undo changes made by uncommitted transactions.

Log record types:
- `<START T>` -- transaction T begins
- `<COMMIT T>` -- transaction T commits
- `<ABORT T>` -- transaction T aborts
- `<T, X, v>` -- transaction T changed X; its **old (before) value** was v

Since the policy is FORCE, all committed data is guaranteed to be on disk -- so we never need to REDO. We only need to UNDO uncommitted transactions whose dirty pages were STEAL-ed to disk.

**Related**: `[[UNDO Logging]]` `[[Old Value]]` `[[STEAL]]`

---

### 15. UNDO Logging Example with Trace（撤销日志示例）

> 📑 **Slides 29-35**
> ![Slide 29](images/lec16/slide-29.png)
> ![Slide 30](images/lec16/slide-30.png)
> ![Slide 31](images/lec16/slide-31.png)
> ![Slide 32](images/lec16/slide-32.png)
> ![Slide 33](images/lec16/slide-33.png)
> ![Slide 34](images/lec16/slide-34.png)
> ![Slide 35](images/lec16/slide-35.png)

**中文解释**：
使用之前的例子（A=B=8，翻倍为 A=B=16），在 UNDO Logging 下的完整执行过程：

**English**：
Using our running example (A=B=8, double both), here is the full trace under UNDO Logging rules:

| Step | Operation | Log Record | Mem A | Mem B | Disk A | Disk B |
|------|-----------|------------|-------|-------|--------|--------|
| 1 | START | `<START T>` | - | - | 8 | 8 |
| 2 | FETCH(A), READ(A) | | 8 | - | 8 | 8 |
| 3 | A := A*2 | | 8 | - | 8 | 8 |
| 4 | WRITE(A) | `<T, A, 8>` | 16 | - | 8 | 8 |
| 5 | FETCH(B), READ(B) | | 16 | 8 | 8 | 8 |
| 6 | B := B*2 | | 16 | 8 | 8 | 8 |
| 7 | WRITE(B) | `<T, B, 8>` | 16 | 16 | 8 | 8 |
| 8 | FLUSH(A) | | 16 | 16 | 16 | 8 |
| 9 | FLUSH(B) | | 16 | 16 | 16 | 16 |
| 10 | COMMIT | `<COMMIT T>` | 16 | 16 | 16 | 16 |

**Key observations about UNDO logging**:
- Log records `<T, A, 8>` and `<T, B, 8>` store the **OLD values** (8, 8)
- Under FORCE policy, we must FLUSH(A) and FLUSH(B) **before** writing `<COMMIT T>`
- The log itself must be flushed to disk before data pages are flushed (this is the "write-ahead" part)

**Crash scenarios under UNDO logging**:
- **Crash after FLUSH(A) before FLUSH(B)**: No `<COMMIT T>` in log, so T is uncommitted. Recovery reads `<T, B, 8>` and `<T, A, 8>`, sets Disk A=8, Disk B=8. Correct!
- **Crash after FLUSH(B) before COMMIT**: No `<COMMIT T>` in log, so T is uncommitted. Recovery undoes both: Disk A=8, Disk B=8. Correct!

**Related**: `[[UNDO Logging]]` `[[Trace Table]]` `[[Crash Recovery]]`

---

### 16. UNDO Logging Rules: U1 and U2（撤销日志规则）

> 📑 **Slide 36**
> ![Slide 36](images/lec16/slide-36.png)

**中文解释**：
UNDO Logging 有两条关键规则：

**规则 U1**：在将修改的数据页 FLUSH 到磁盘**之前**，必须先将对应的日志记录 FLUSH 到磁盘。
- 即：`FLUSH(log record <T, X, v>)` 必须在 `FLUSH(X)` 之前
- 原因：如果数据先到磁盘但日志没到，崩溃后我们不知道需要撤销什么

**规则 U2**：在写入 `<COMMIT T>` 日志记录**之前**，事务 T 修改的所有数据页必须已经 FLUSH 到磁盘。
- 即：所有 `FLUSH(X)` 必须在 `FLUSH(log record <COMMIT T>)` 之前
- 原因：这是 FORCE 策略的体现 -- commit 时数据已在磁盘上

**English**：
Two rules govern UNDO Logging:

**Rule U1 (Write-Ahead)**: Before flushing a modified data page X to disk, the log record `<T, X, old_value>` must already be on disk.
```
Order: Log <T, X, v> to disk  →  FLUSH(X) to disk
```
Reason: If X reaches disk but the log record doesn't, and we crash, we have no way to undo X.

**Rule U2 (Force at Commit)**: Before writing `<COMMIT T>` to the log, all of T's dirty pages must already be flushed to disk.
```
Order: FLUSH(all of T's pages)  →  Log <COMMIT T> to disk
```
Reason: This is the FORCE policy. When we see `<COMMIT T>` in the log, we know all of T's data is safely on disk -- no REDO needed.

**Combined order**: Log update → Flush data → Log commit

**Related**: `[[U1 Rule]]` `[[U2 Rule]]` `[[Write-Ahead]]` `[[FORCE]]`

---

### 17. Recovery with UNDO Log（使用撤销日志进行恢复）

> 📑 **Slides 37-41**
> ![Slide 37](images/lec16/slide-37.png)
> ![Slide 38](images/lec16/slide-38.png)
> ![Slide 39](images/lec16/slide-39.png)
> ![Slide 40](images/lec16/slide-40.png)
> ![Slide 41](images/lec16/slide-41.png)

**中文解释**：
UNDO Log 的恢复算法：
1. **从日志末尾开始向前扫描（Scan from end backward）**
2. 对于每一条记录 `<T, X, v>`，如果 T **没有** `<COMMIT T>` 记录，则将 X 恢复为旧值 v
3. 对于所有未提交的事务，写入 `<ABORT T>` 记录

**三个重要问题**：
- **哪些更新需要撤销？** 只撤销没有 COMMIT 记录的事务的更新
- **需要往回扫描多远？** 需要扫描到所有活跃事务的 `<START T>` 记录（后续会用 checkpoint 优化）
- **恢复过程中又崩溃了怎么办？** UNDO 操作是**幂等的（idempotent）** -- 重复执行结果相同。将 X 设为旧值 v，无论执行多少次，结果都是 v。

**English**：
**UNDO Recovery Algorithm**:

```
1. Scan the log BACKWARD (from end to beginning)
2. Build a set of committed transactions (those with <COMMIT T> records)
3. For each update record <T, X, v>:
   - If T is NOT in the committed set:
     - Write v (the old value) to X on disk
4. For each uncommitted transaction T:
   - Write <ABORT T> to the log
5. Flush the log
```

**Three critical questions answered**:

1. **Which updates are undone?** Only those belonging to transactions without a `<COMMIT T>` record in the log.

2. **How far back do we scan?** We must scan back far enough to find the `<START T>` of every active (uncommitted) transaction. Without checkpointing, this could mean scanning the entire log. (Checkpointing, covered in the next lecture, limits how far back we need to go.)

3. **What if we crash during recovery?** UNDO operations are **idempotent（幂等的）**: setting X = v produces the same result regardless of how many times it's applied. If we crash during recovery, we simply restart recovery from scratch -- the partial undo work we did is harmless.

**Example**：
```
Log: <START T> <T, A, 8> <T, B, 8> <COMMIT T>
                                      ↑ present → T is committed, do nothing

Log: <START T> <T, A, 8> <T, B, 8>   [CRASH - no COMMIT]
     Recovery: set B=8, set A=8, write <ABORT T>
```

**Related**: `[[UNDO Recovery]]` `[[Idempotent]]` `[[Checkpoint]]`

---

### 18. REDO Logging（重做日志）-- NO-FORCE + NO-STEAL

> 📑 **Slides 42-43**
> ![Slide 42](images/lec16/slide-42.png)
> ![Slide 43](images/lec16/slide-43.png)

**中文解释**：
REDO Logging（重做日志）用于 **NO-FORCE + NO-STEAL** 策略。因为使用 NO-STEAL，未提交事务的脏页不会被刷到磁盘（不需要 UNDO）。因为使用 NO-FORCE，已提交事务的数据可能还没刷到磁盘（需要 REDO）。

**关键区别**：REDO log 记录的是**新值（new value）**，而不是旧值！

日志记录格式：
- `<START T>` -- 事务 T 开始
- `<COMMIT T>` -- 事务 T 提交
- `<ABORT T>` -- 事务 T 中止
- `<T, X, v>` -- 事务 T 将变量 X 修改为**新值** v

**English**：
**REDO Logging** is used in a NO-FORCE + NO-STEAL system. The log records store the **new value** of each modified item, so we can redo changes made by committed transactions whose data didn't make it to disk.

Log record types:
- `<START T>` -- transaction T begins
- `<COMMIT T>` -- transaction T commits
- `<ABORT T>` -- transaction T aborts
- `<T, X, v>` -- transaction T changed X to **new value** v

Since the policy is NO-STEAL, no uncommitted data ever reaches disk -- so we never need to UNDO. We only need to REDO committed transactions whose data pages may not have been flushed.

**Related**: `[[REDO Logging]]` `[[New Value]]` `[[NO-FORCE]]` `[[NO-STEAL]]`

---

### 19. REDO Logging Example with Trace（重做日志示例）

> 📑 **Slides 44-50**
> ![Slide 44](images/lec16/slide-44.png)
> ![Slide 45](images/lec16/slide-45.png)
> ![Slide 46](images/lec16/slide-46.png)
> ![Slide 47](images/lec16/slide-47.png)
> ![Slide 48](images/lec16/slide-48.png)
> ![Slide 49](images/lec16/slide-49.png)
> ![Slide 50](images/lec16/slide-50.png)

**中文解释**：
使用同样的例子（A=B=8，翻倍为 A=B=16），在 REDO Logging 下的执行过程。注意关键区别：数据页的 FLUSH 必须在 COMMIT **之后**才能进行。

**English**：
Using our running example under REDO Logging rules. Notice the critical difference: data pages are flushed **after** COMMIT, not before.

| Step | Operation | Log Record | Mem A | Mem B | Disk A | Disk B |
|------|-----------|------------|-------|-------|--------|--------|
| 1 | START | `<START T>` | - | - | 8 | 8 |
| 2 | FETCH(A), READ(A) | | 8 | - | 8 | 8 |
| 3 | A := A*2 | | 8 | - | 8 | 8 |
| 4 | WRITE(A) | `<T, A, 16>` | 16 | - | 8 | 8 |
| 5 | FETCH(B), READ(B) | | 16 | 8 | 8 | 8 |
| 6 | B := B*2 | | 16 | 8 | 8 | 8 |
| 7 | WRITE(B) | `<T, B, 16>` | 16 | 16 | 8 | 8 |
| 8 | COMMIT | `<COMMIT T>` | 16 | 16 | 8 | 8 |
| 9 | FLUSH(A) | | 16 | 16 | 16 | 8 |
| 10 | FLUSH(B) | | 16 | 16 | 16 | 16 |

**Key observations about REDO logging**:
- Log records `<T, A, 16>` and `<T, B, 16>` store the **NEW values** (16, 16)
- `<COMMIT T>` is written and flushed to disk **before** any data page is flushed
- Data pages are flushed **after** commit (NO-FORCE allows this; the commit is fast)
- Under NO-STEAL, pages are **not** flushed before commit

**Crash scenarios under REDO logging**:
- **Crash after COMMIT before FLUSH(A)**: `<COMMIT T>` is in log, so T is committed. Recovery reads `<T, A, 16>` and `<T, B, 16>`, writes A=16 and B=16 to disk. Correct!
- **Crash after FLUSH(A) before FLUSH(B)**: `<COMMIT T>` is in log. Recovery redoes both: A=16, B=16. Correct! (A was already 16 -- redo is idempotent.)
- **Crash before COMMIT**: No `<COMMIT T>` in log. Disk has A=8, B=8 (NO-STEAL means no uncommitted data on disk). Nothing to undo. Correct!

**Related**: `[[REDO Logging]]` `[[Trace Table]]` `[[NO-FORCE]]`

---

### 20. REDO Logging Rule: R1（重做日志规则）

> 📑 **Slide 51**
> ![Slide 51](images/lec16/slide-51.png)

**中文解释**：
REDO Logging 的关键规则 **R1**：在将数据页 X FLUSH 到磁盘**之前**，必须确保：
1. 对应的日志记录 `<T, X, v>` 已经在磁盘上
2. `<COMMIT T>` 记录也已经在磁盘上

即：先写日志和 COMMIT 记录，再刷数据页。

**English**：
**Rule R1**: Before flushing data page X to disk, **both** the log record `<T, X, v>` **and** the `<COMMIT T>` record must already be on the disk log.

```
Order: Log <T, X, v> to disk  →  Log <COMMIT T> to disk  →  FLUSH(X) to disk
```

This is the opposite order from UNDO logging! In UNDO logging, we flush data **before** commit. In REDO logging, we commit **before** flushing data.

| | UNDO Logging | REDO Logging |
|---|---|---|
| Data FLUSH timing | Before COMMIT | After COMMIT |
| Log stores | Old value | New value |
| Order | Log → Flush data → Commit | Log → Commit → Flush data |

**Related**: `[[R1 Rule]]` `[[Write-Ahead]]` `[[REDO Logging]]`

---

### 21. Recovery with REDO Log（使用重做日志进行恢复）

> 📑 **Slides 52-53**
> ![Slide 52](images/lec16/slide-52.png)
> ![Slide 53](images/lec16/slide-53.png)

**中文解释**：
REDO Log 的恢复算法：
1. **从日志开头向后扫描（Scan from beginning forward）**
2. 找出所有有 `<COMMIT T>` 记录的事务（已提交集合）
3. 对于每一条记录 `<T, X, v>`，如果 T 在已提交集合中，则将 X 设为新值 v
4. 对于所有未提交的事务，写入 `<ABORT T>` 记录

注意与 UNDO 的方向相反：UNDO 从后往前扫描，REDO 从前往后扫描。这是因为 REDO 需要按照事务执行的顺序重放操作。

**English**：
**REDO Recovery Algorithm**:

```
1. Scan the log FORWARD (from beginning to end)
2. Build a set of committed transactions (those with <COMMIT T> records)
3. For each update record <T, X, v>:
   - If T IS in the committed set:
     - Write v (the new value) to X on disk
4. For each uncommitted transaction T:
   - Write <ABORT T> to the log
5. Flush the log
```

**Key differences from UNDO recovery**:
- **Scan direction**: Forward (beginning → end) vs. Backward for UNDO
- **Which txns are acted on**: Committed txns (redo their changes) vs. Uncommitted txns (undo their changes) for UNDO
- **Value used**: New value (to redo) vs. Old value (to undo) for UNDO
- **Idempotent**: Yes -- writing X = v is idempotent regardless of current value of X

**Related**: `[[REDO Recovery]]` `[[Idempotent]]` `[[Forward Scan]]`

---

### 22. Comparison: UNDO vs REDO Logging（撤销 vs 重做日志对比）

> 📑 **Slides 54-55**
> ![Slide 54](images/lec16/slide-54.png)
> ![Slide 55](images/lec16/slide-55.png)

**中文解释**：
两种日志策略各有优劣：

| 特性 | UNDO Logging | REDO Logging |
|------|-------------|--------------|
| 策略组合 | FORCE + STEAL | NO-FORCE + NO-STEAL |
| 日志记录值 | 旧值（old value） | 新值（new value） |
| 数据 FLUSH 时机 | COMMIT 之前 | COMMIT 之后 |
| COMMIT 速度 | 慢（需要先刷所有脏页） | 快（只需刷日志） |
| 内存压力 | 低（可以 STEAL 页面） | 高（不能 STEAL，页面要留在内存） |
| 恢复方向 | 从后往前（撤销未提交） | 从前往后（重做已提交） |
| 恢复延迟 | 短（已提交的已在磁盘） | 可能长（需要重做很多） |

核心权衡：UNDO 的 FLUSH 早（commit 慢但内存灵活），REDO 的 FLUSH 晚（commit 快但占内存）。

**English**：
A side-by-side comparison of the two logging strategies:

| Property | UNDO Logging | REDO Logging |
|----------|-------------|--------------|
| Buffer policy | FORCE + STEAL | NO-FORCE + NO-STEAL |
| Log records store | Old value | New value |
| Data flush timing | Before COMMIT | After COMMIT |
| Commit latency | **Slow** (must flush all dirty pages before committing) | **Fast** (only flush log records) |
| Memory pressure | **Low** (can steal/evict pages freely) | **High** (must pin all dirty pages until commit) |
| Recovery scan | Backward (undo uncommitted) | Forward (redo committed) |
| Recovery speed | Fast (committed data already on disk) | May be slow (need to redo many txns) |

**The fundamental tradeoff**: UNDO logging flushes data early (slow commits, low memory usage). REDO logging flushes data late (fast commits, high memory usage). Neither is ideal on its own.

**Related**: `[[UNDO Logging]]` `[[REDO Logging]]` `[[Performance Tradeoff]]`

---

### 23. Write-Ahead Logging for UNDO/REDO: The Best of Both Worlds（WAL：两者兼得）

> 📑 **Slides 58-59**
> ![Slide 58](images/lec16/slide-58.png)
> ![Slide 59](images/lec16/slide-59.png)

**中文解释**：
**Write-Ahead Logging (WAL)** 结合了 UNDO 和 REDO 的优点，使用 **STEAL + NO-FORCE** 策略（最优性能组合）：

- **STEAL**：Buffer Manager 可以随时驱逐脏页（低内存压力）
- **NO-FORCE**：COMMIT 时不需要强制刷所有脏页（快速提交）
- 代价：需要同时支持 UNDO 和 REDO

**日志记录格式**：`<T, X, old_value, new_value>` -- 同时记录旧值和新值！

**WAL 协议规则**：
1. 在将脏页 FLUSH 到磁盘之前，必须先将所有相关的日志记录刷到磁盘（Write-Ahead）
2. 在事务提交时，必须先将 `<COMMIT T>` 记录刷到磁盘

**恢复时**：
- 用**新值** REDO 已提交但可能未刷盘的事务
- 用**旧值** UNDO 未提交但可能已刷盘的事务

这就是现代数据库（如 PostgreSQL、MySQL/InnoDB）使用的方法，也是下节课要学的 **ARIES** 算法的基础。

**English**：
**Write-Ahead Logging (WAL)（预写日志）** combines UNDO and REDO to achieve the best buffer management policy: **STEAL + NO-FORCE**.

```
Log record format:  <T, X, old_value, new_value>
                           ↑           ↑
                     for UNDO      for REDO
```

**WAL Protocol**:
1. **Write-Ahead Rule**: Before flushing any dirty data page to disk, all log records for that page must be flushed to disk first.
2. **Commit Rule**: Before a transaction is considered committed, `<COMMIT T>` must be flushed to the log on disk.

**Benefits of STEAL + NO-FORCE**:
- **STEAL** → Buffer manager has full flexibility to evict any page → low memory pressure
- **NO-FORCE** → Commits are fast (only sequential log writes) → low commit latency
- **Trade-off**: More complex recovery (need both UNDO and REDO), but this is a one-time cost paid only during crash recovery

**Recovery with WAL**:
1. **REDO phase (forward scan)**: Replay all updates from committed transactions to ensure their changes are on disk.
2. **UNDO phase (backward scan)**: Reverse all updates from uncommitted transactions to remove their changes from disk.

This is the foundation of the **ARIES** recovery algorithm used by virtually all modern relational databases.

**Related**: `[[WAL]]` `[[ARIES]]` `[[STEAL + NO-FORCE]]` `[[Recovery]]`

---

### 24. Remaining Slides

> 📑 **Slides 60-62**
> ![Slide 60](images/lec16/slide-60.png)
> ![Slide 61](images/lec16/slide-61.png)
> ![Slide 62](images/lec16/slide-62.png)

---

## Key Takeaways

1. **The core problem**: Memory and disk can be inconsistent. A crash destroys memory, leaving potentially inconsistent data on disk. The Recovery Manager must restore a consistent state.

2. **Four primitive operations** (READ, WRITE, FETCH, FLUSH) model the interaction between transactions, buffer pool, and disk. Only FLUSH makes changes durable; only FETCH brings data into memory.

3. **STEAL vs NO-STEAL** determines whether uncommitted data can reach disk (→ need UNDO or not). **FORCE vs NO-FORCE** determines whether committed data must be on disk at commit time (→ need REDO or not).

4. **UNDO Logging** (FORCE+STEAL): Stores old values, flushes data before commit, scans backward during recovery. Slow commits but low memory pressure.

5. **REDO Logging** (NO-FORCE+NO-STEAL): Stores new values, flushes data after commit, scans forward during recovery. Fast commits but high memory pressure.

6. **WAL / Write-Ahead Logging** (NO-FORCE+STEAL): Stores both old and new values. Achieves both fast commits AND low memory pressure, at the cost of needing both UNDO and REDO during recovery. This is the industry standard (ARIES).

7. **All recovery operations are idempotent** -- you can safely re-apply them if recovery itself crashes.

---

## Questions

- [ ] How does checkpointing limit the amount of log we need to scan during recovery? (Covered in Recovery II)
- [ ] How does ARIES handle the interaction between WAL and buffer management in detail?
- [ ] What happens with WAL when there are concurrent transactions -- how do we decide the order of UNDO/REDO?
- [ ] How does the log's sequential I/O advantage hold up on modern SSDs where random I/O is much faster than on HDDs?

---

## Quick Reference: Logging Rules Summary

| Rule | Logging Type | Statement |
|------|-------------|-----------|
| **U1** | UNDO | Log record `<T,X,v>` must be on disk **before** FLUSH(X) |
| **U2** | UNDO | All of T's dirty pages must be flushed **before** `<COMMIT T>` |
| **R1** | REDO | Both `<T,X,v>` and `<COMMIT T>` must be on disk **before** FLUSH(X) |
| **WAL** | UNDO/REDO | Log records for a page flushed **before** the page; `<COMMIT T>` flushed at commit |

---

<details>
<summary>📑 Complete Slides Reference (click to expand)</summary>

| Slides | Topic |
|--------|-------|
| 1 | Title |
| 2 | ACID Review, Recovery Manager |
| 3 | Motivation: crash timeline T1-T5 |
| 4 | Why transactions abort |
| 5 | Why databases crash |
| 6 | Assumptions (Strict 2PL, in-place updates) |
| 7 | Buffer Manager recap |
| 8 | Primitive Operations (READ, WRITE, FETCH, FLUSH) |
| 9 | Running Example setup (A=B=8) |
| 10-17 | Trace table and crash scenarios |
| 18-21 | Delaying FLUSH to after COMMIT -- still problematic |
| 22-23 | Solution: Write-Ahead Log |
| 24-25 | STEAL/NO-STEAL, FORCE/NO-FORCE decisions |
| 26 | Buffer Management summary matrix |
| 27-28 | UNDO Logging introduction and log records |
| 29-35 | UNDO Logging example with trace |
| 36 | UNDO Logging Rules (U1, U2) |
| 37-41 | Recovery with UNDO Log |
| 42-43 | REDO Logging introduction |
| 44-50 | REDO Logging example with trace |
| 51 | REDO Logging Rule (R1) |
| 52-53 | Recovery with REDO Log |
| 54-55 | Comparison: UNDO vs REDO |
| 56-57 | Buffer Management summary revisited |
| 58-59 | Write-Ahead Logging (WAL) for UNDO/REDO |
| 60-62 | Closing / backup slides |

</details>
