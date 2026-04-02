# Lecture 14: Transactions & Concurrency Control I

> Date: 2026-03-27 | Difficulty: ⭐⭐⭐ | Status: 已完成

## Overview Summary

This lecture introduces transactions（事务）as the fundamental mechanism for managing concurrent access and failures in database systems, covering ACID properties, the formal notion of serializability（可串行化）, and techniques for checking whether a schedule is conflict serializable using dependency graphs.

---

## Key Concepts

### 1. Architecture of a DBMS & the Transaction Manager（事务管理器）

> 📑 **Slides 2-4**
> ![Slide 2](images/lec14/slide-02.png)
> ![Slide 3](images/lec14/slide-03.png)
> ![Slide 4](images/lec14/slide-04.png)

**中文解释**：
数据库管理系统的架构中包含一个事务管理器（Transaction Manager），它与并发控制（Concurrency Control）和恢复管理器（Recovery Manager）协同工作。事务管理器的职责是确保多个用户同时访问数据库时数据保持正确，并在系统故障后能够恢复到一致状态。

**English**：
The DBMS architecture includes several layers: query parsing, optimization, and execution sit on top of the storage and access methods layer. The **Transaction Manager** coordinates two critical subsystems:
- **Concurrency Control（并发控制）**: Ensures correct behavior when multiple transactions execute simultaneously.
- **Recovery Manager（恢复管理器）**: Ensures the database can recover to a consistent state after crashes.

The lock manager is used by concurrency control to manage access to shared data items.

**Related Concepts**: `[[Concurrency Control]]` `[[Recovery Manager]]` `[[Lock Manager]]`

---

### 2. What Can Go Wrong: Concurrency Problems（并发问题）

> 📑 **Slides 5-11**
> ![Slide 5](images/lec14/slide-05.png)
> ![Slide 6](images/lec14/slide-06.png)
> ![Slide 7](images/lec14/slide-07.png)
> ![Slide 8](images/lec14/slide-08.png)
> ![Slide 9](images/lec14/slide-09.png)
> ![Slide 10](images/lec14/slide-10.png)
> ![Slide 11](images/lec14/slide-11.png)

**中文解释**：
当多个用户同时操作数据库时，如果不加以控制，会出现以下四种经典并发问题：
1. **不一致读取（Inconsistent Reads）**：一个事务读到了另一个事务部分更新的数据。
2. **不可重复读（Unrepeatable Reads）**：同一个事务中两次读取同一数据，得到不同的值。
3. **脏读（Dirty Reads）**：读到了另一个尚未提交事务写入的数据，而该事务后来可能回滚。
4. **丢失更新（Lost Updates）**：两个事务同时更新同一数据，一个的更新被另一个覆盖。

**English**：
Without proper concurrency control, several anomalies can arise when multiple users access the database simultaneously:

1. **Inconsistent Reads（不一致读取）**: A transaction reads data that is in the middle of being modified by another transaction. For example, if T1 is transferring $100 from account A to account B (A=1000, B=2000), another transaction T2 might read A after the debit but before the credit, seeing A=900 and B=2000 (total $2900 instead of the correct $3000).

2. **Unrepeatable Reads（不可重复读）**: A transaction reads the same data item twice and gets different values because another transaction modified it in between.

3. **Dirty Reads（脏读）**: A transaction reads a value written by another transaction that has not yet committed. If that other transaction aborts (rolls back), the first transaction has read data that "never existed."

4. **Lost Updates（丢失更新）**: Two transactions read the same value and both write back updates based on their read. One update overwrites the other, effectively losing it.

**Example**：
Consider accounts A=1000 and B=2000:
- **T1**: Transfer $100 from A to B (A := A - 100; B := B + 100)
- **T2**: Add 10% interest to both (A := A * 1.1; B := B * 1.1)

If these run without control, T2 might read A=1000 before T1's debit but read B=2100 after T1's credit, calculating interest on inconsistent balances.

**Related Concepts**: `[[Transaction Isolation]]` `[[ACID Properties]]`

---

### 3. Why We Need Transactions（为什么需要事务）

> 📑 **Slide 12**
> ![Slide 12](images/lec14/slide-12.png)

**中文解释**：
为了解决上述并发问题，我们需要事务机制。事务将一组数据库操作打包成一个不可分割的单元，要么全部执行成功，要么全部回滚，同时保证并发事务之间互不干扰。

**English**：
To handle the problems described above, databases use **transactions（事务）**. A transaction bundles a sequence of database operations into a single logical unit. The DBMS guarantees that:
- Each transaction executes as if it were running **alone** on the database (isolation).
- Each transaction either completes **entirely** or has **no effect** at all (atomicity).
- The system can survive **crashes** without losing committed work (durability).

**Related Concepts**: `[[ACID Properties]]` `[[Atomicity]]` `[[Isolation]]`

---

### 4. Turing Award Aside

> 📑 **Slide 13**
> ![Slide 13](images/lec14/slide-13.png)

**中文解释**：
事务处理是数据库领域最重要的贡献之一，多位图灵奖获得者（如 Jim Gray、Charles Bachman 等）的工作都与事务相关。这反映了事务理论在计算机科学中的核心地位。

**English**：
The theory and implementation of transactions is one of the most celebrated contributions in computer science. Several Turing Award winners (including Jim Gray for transaction processing) have been recognized for foundational work in this area. This underscores how critical correct concurrent data management is to computing.

---

### 5. What is a Transaction（什么是事务）

> 📑 **Slides 14-15**
> ![Slide 14](images/lec14/slide-14.png)
> ![Slide 15](images/lec14/slide-15.png)

**中文解释**：
事务是用户定义的一组数据库操作序列，被视为一个原子（不可分割）单元。一个事务以 `BEGIN` 开始，以 `COMMIT`（提交）或 `ABORT/ROLLBACK`（回滚）结束。在我们的事务模型中，操作主要包括对数据库对象的读（Read）和写（Write）。

**English**：
A **transaction（事务）** is a sequence of one or more operations (reads and writes on database objects) that is treated as a single, indivisible (**atomic（原子的）**) unit of work.

**Our Transaction Model**:
- Operations: `R(A)` = read object A, `W(A)` = write object A
- A transaction begins implicitly and ends with either:
  - **COMMIT（提交）**: All changes are made permanent.
  - **ABORT / ROLLBACK（回滚）**: All changes are undone; the database is as if the transaction never happened.

**Example**：
```
T1: BEGIN; R(A); A := A - 100; W(A); R(B); B := B + 100; W(B); COMMIT;
```
This transaction transfers $100 from A to B. Either the full transfer happens, or nothing happens.

**Related Concepts**: `[[ACID Properties]]` `[[Atomicity]]` `[[Commit]]` `[[Abort]]`

---

### 6. ACID Properties（ACID 属性）

> 📑 **Slide 16**
> ![Slide 16](images/lec14/slide-16.png)

**中文解释**：
ACID 是事务的四大核心属性：
- **原子性（Atomicity）**：事务中的所有操作要么全部执行，要么全部不执行。
- **一致性（Consistency）**：事务执行前后，数据库都满足所有完整性约束。
- **隔离性（Isolation）**：并发执行的事务互不干扰，每个事务感觉自己独占数据库。
- **持久性（Durability）**：一旦事务提交，其结果永久保存，即使系统崩溃也不会丢失。

**English**：
The four guarantees that a DBMS provides for every transaction are collectively known as **ACID**:

| Property | Meaning |
|----------|---------|
| **A - Atomicity（原子性）** | "All or nothing" — either all actions in the transaction are reflected in the DB, or none are. |
| **C - Consistency（一致性）** | If the DB was consistent before the transaction, it is consistent after. The transaction must respect all integrity constraints. |
| **I - Isolation（隔离性）** | Each transaction executes as if it were the **only** transaction in the system. Concurrent transactions do not interfere with each other. |
| **D - Durability（持久性）** | Once a transaction commits, its effects persist even if the system crashes immediately after. |

**Example**：
In the transfer example (A := A - 100; B := B + 100):
- **Atomicity**: If the system crashes after debiting A but before crediting B, the entire transaction is rolled back (A goes back to 1000).
- **Consistency**: The sum A + B = 3000 is maintained before and after.
- **Isolation**: No other transaction sees the intermediate state where A=900 but B has not yet been credited.
- **Durability**: Once the transfer commits, even a power failure cannot undo it.

**Related Concepts**: `[[Atomicity]]` `[[Consistency]]` `[[Isolation]]` `[[Durability]]`

---

### 7. Isolation（隔离性）

> 📑 **Slide 17**
> ![Slide 17](images/lec14/slide-17.png)

**中文解释**：
隔离性由并发控制（Concurrency Control）机制保证。其核心思想是：即使多个事务并发执行，每个事务看到的效果应该等同于它们按某种串行顺序依次执行的结果。

**English**：
**Isolation（隔离性）** is guaranteed by the **concurrency control** protocol of the DBMS. The goal is to ensure that the interleaved execution of transactions produces a result that is equivalent to some **serial execution** (one transaction running completely before the next starts). This is the focus of the second half of this lecture (serializability).

**Related Concepts**: `[[Concurrency Control]]` `[[Serializability]]` `[[Serial Schedule]]`

---

### 8. Atomicity and Durability（原子性与持久性）

> 📑 **Slides 18-19**
> ![Slide 18](images/lec14/slide-18.png)
> ![Slide 19](images/lec14/slide-19.png)

**中文解释**：
- **原子性**：如果事务在执行过程中被中止（abort），数据库必须撤销该事务已经执行的所有操作，恢复到事务开始之前的状态。这通常通过日志（Log）来实现。
- **持久性**：一旦事务提交成功，其结果必须持久化到存储介质中。即使系统崩溃，恢复管理器也能通过日志重做（Redo）已提交事务的操作。

**English**：
**Atomicity（原子性）** is implemented by the recovery manager using a **log（日志）**:
- Before modifying any data, the old value is recorded in a log.
- If the transaction aborts (or the system crashes mid-transaction), the log is used to **undo** all changes made by that transaction.

**Durability（持久性）** is also implemented using the log:
- When a transaction commits, its log records are flushed to stable storage (disk).
- After a crash, the recovery manager uses the log to **redo** the effects of all committed transactions that might not have made it to the actual data pages on disk.

These topics (logging and recovery) will be covered in detail in later lectures.

**Related Concepts**: `[[Write-Ahead Logging]]` `[[Recovery Manager]]` `[[Undo/Redo]]`

---

### 9. Transaction Consistency（事务一致性）

> 📑 **Slide 20**
> ![Slide 20](images/lec14/slide-20.png)

**中文解释**：
一致性是指事务不违反数据库的完整性约束。如果数据库在事务开始前是一致的，那么事务完成后也应该是一致的。这部分责任由应用程序（即事务的编写者）承担——事务的逻辑必须正确地维护约束。DBMS 负责检查已声明的约束（如外键、CHECK 约束等）。

**English**：
**Consistency（一致性）** means that a transaction transforms the database from one consistent state to another. The DB is consistent if it satisfies all declared integrity constraints (e.g., foreign keys, CHECK constraints, unique constraints).

Responsibility for consistency is **shared**:
- The **application programmer** must write transactions that maintain logical consistency (e.g., a transfer must debit one account and credit another by the same amount).
- The **DBMS** enforces declared constraints and will abort transactions that violate them.

**Related Concepts**: `[[Integrity Constraints]]` `[[ACID Properties]]`

---

### 10. ACID Summary

> 📑 **Slide 21**
> ![Slide 21](images/lec14/slide-21.png)

**中文解释**：
总结：原子性和持久性由恢复管理器保证（通过日志），隔离性由并发控制保证（通过锁或其他协议），一致性由应用程序和 DBMS 共同保证。

**English**：
Summary of who provides what in ACID:

| Property | Mechanism |
|----------|-----------|
| **Atomicity** | Recovery Manager (log-based undo) |
| **Consistency** | Application + DBMS constraints |
| **Isolation** | Concurrency Control (locks, protocols) |
| **Durability** | Recovery Manager (log-based redo) |

---

### 11. Concurrency Control: Providing Isolation（并发控制：实现隔离）

> 📑 **Slides 22-23**
> ![Slide 22](images/lec14/slide-22.png)
> ![Slide 23](images/lec14/slide-23.png)

**中文解释**：
并发控制的目标是允许多个事务并发执行以提高性能，同时保证结果等价于某种串行执行。最简单的方案是让事务一个接一个地执行（串行执行），但这样吞吐量太低。我们需要允许交错执行（interleaving），同时保证正确性。

**English**：
The simplest approach to isolation is **serial execution（串行执行）** — run one transaction at a time. This is trivially correct but has terrible performance:
- While one transaction waits for disk I/O, the CPU sits idle.
- Throughput is unnecessarily low.

We want to **interleave（交错）** operations from different transactions to keep the CPU and disk busy, but we must ensure the interleaved result is equivalent to *some* serial order. This is the concept of **serializability（可串行化）**.

**Related Concepts**: `[[Serializability]]` `[[Transaction Schedules]]` `[[Throughput]]`

---

### 12. Transaction Schedules（事务调度）

> 📑 **Slide 24**
> ![Slide 24](images/lec14/slide-24.png)

**中文解释**：
调度（Schedule）描述了多个事务的操作在时间上的交错顺序。调度可以用表格形式或字符串形式表示。表格形式将每个事务的操作列在不同的列中，按时间从上到下排列。字符串形式将所有操作写成一行，用下标标注事务编号。

**English**：
A **schedule（调度）** is an ordering of the operations (reads, writes, commits, aborts) of one or more transactions as they are actually executed by the DBMS.

Two common representations:

1. **Tabular form（表格形式）**: A table with one column per transaction, rows represent time steps from top to bottom.

2. **String notation（字符串形式）**: Operations listed in sequence with subscripts indicating which transaction, e.g.:
   ```
   R₁(A) W₁(A) R₂(A) W₂(A) R₁(B) W₁(B) R₂(B) W₂(B)
   ```

A **serial schedule（串行调度）** is one where all operations of one transaction complete before any operation of the next transaction begins.

**Related Concepts**: `[[Serial Schedule]]` `[[Serializability]]` `[[Interleaving]]`

---

### 13. Serial Equivalence and Serializability（串行等价与可串行化）

> 📑 **Slides 25-26**
> ![Slide 25](images/lec14/slide-25.png)
> ![Slide 26](images/lec14/slide-26.png)

**中文解释**：
如果一个调度的执行结果与某个串行调度的结果完全相同，那么这个调度就是可串行化的。可串行化是判断并发调度是否正确的黄金标准。

**English**：
A schedule is **serializable（可串行化的）** if its outcome (the final database state and the values returned by reads) is equivalent to the outcome of some serial schedule of the same transactions.

Key insight:
- A **serial schedule** is always correct (by definition — it's equivalent to itself).
- Any schedule that is **equivalent** to a serial schedule is also correct.
- Serializability is the **gold standard** for correctness of concurrent execution.

We do NOT require that the schedule actually IS serial — we just require that it COULD HAVE BEEN serial and produced the same result.

**Related Concepts**: `[[Conflict Serializability]]` `[[View Serializability]]` `[[Serial Schedule]]`

---

### 14. Schedule Examples: Schedules 1, 2, and 3（调度实例）

> 📑 **Slides 27-29**
> ![Slide 27](images/lec14/slide-27.png)
> ![Slide 28](images/lec14/slide-28.png)
> ![Slide 29](images/lec14/slide-29.png)

**中文解释**：
教授用一个经典例子来说明不同调度的正确性：
- **T1**：从 A 转账 $100 到 B（A := A - 100; B := B + 100）
- **T2**：对 A 和 B 各加 10% 利息（A := A * 1.1; B := B * 1.1）
- 初始值：A = 1000, B = 2000

**English**：
The running example uses two transactions:
- **T1 (Transfer)**: A := A - 100; B := B + 100
- **T2 (Interest)**: A := A * 1.1; B := B * 1.1
- **Initial values**: A = 1000, B = 2000

**Schedule 1** (Serial: T1 then T2):
```
T1: R(A) W(A) R(B) W(B)
T2:                      R(A) W(A) R(B) W(B)
```
Result: A = (1000 - 100) * 1.1 = **990**, B = (2000 + 100) * 1.1 = **2310**
Total = 3300 (correct: original 3000 * 1.1 = 3300)

**Schedule 2** (Serial: T2 then T1):
```
T2: R(A) W(A) R(B) W(B)
T1:                      R(A) W(A) R(B) W(B)
```
Result: A = 1000 * 1.1 - 100 = **1000**, B = 2000 * 1.1 + 100 = **2300**
Total = 3300 (also correct)

**Schedule 3** (Interleaved):
```
T1: R(A) W(A)           R(B) W(B)
T2:           R(A) W(A)           R(B) W(B)
```
Result: A = (1000 - 100) = 900, then A = 900 * 1.1 = **990**; B = (2000 + 100) = 2100, then B = 2100 * 1.1 = **2310**
Total = 3300 (same as Schedule 1 — this interleaved schedule is serializable!)

Schedule 3 is equivalent to Schedule 1 (T1 before T2) because T1's operations on each object complete before T2 accesses that same object.

**Related Concepts**: `[[Serial Schedule]]` `[[Serializability]]` `[[Conflict Serializability]]`

---

### 15. Conflicting Operations（冲突操作）

> 📑 **Slide 30**
> ![Slide 30](images/lec14/slide-30.png)

**中文解释**：
两个操作是冲突的，当且仅当满足以下三个条件：
1. 来自**不同的事务**
2. 操作**同一个数据对象**
3. 至少有一个是**写操作**

如果两个操作不冲突，则它们可以自由交换顺序而不影响最终结果。

**English**：
Two operations **conflict（冲突）** if and only if ALL three conditions hold:
1. They belong to **different transactions（不同事务）**.
2. They operate on the **same data object（同一数据对象）**.
3. **At least one is a write（至少一个是写操作）**.

The three types of conflicts:

| Op 1 | Op 2 | Conflict? |
|------|------|-----------|
| R(A) | R(A) | No (both reads) |
| R(A) | W(A) | **Yes** (read-write) |
| W(A) | R(A) | **Yes** (write-read) |
| W(A) | W(A) | **Yes** (write-write) |

Non-conflicting operations can be **swapped** in the schedule without changing the outcome. This is the foundation of conflict serializability.

**Related Concepts**: `[[Conflict Serializability]]` `[[Read-Write Conflict]]` `[[Write-Write Conflict]]`

---

### 16. Conflict Serializable Schedules（冲突可串行化调度）

> 📑 **Slide 31**
> ![Slide 31](images/lec14/slide-31.png)

**中文解释**：
一个调度是冲突可串行化的，当且仅当它可以通过交换不冲突的相邻操作，最终变换成一个串行调度。冲突可串行化是可串行化的一个充分条件（但不是必要条件）。

**English**：
A schedule S is **conflict serializable（冲突可串行化的）** if S can be transformed into a serial schedule by **swapping consecutive non-conflicting operations** from different transactions.

Formally: Two schedules are **conflict equivalent（冲突等价）** if one can be obtained from the other by a series of swaps of adjacent non-conflicting operations. A schedule is conflict serializable if it is conflict equivalent to some serial schedule.

Important: Conflict serializability is a **sufficient** condition for serializability — every conflict serializable schedule is serializable, but not every serializable schedule is conflict serializable.

**Related Concepts**: `[[Serializability]]` `[[View Serializability]]` `[[Conflict Dependency Graph]]`

---

### 17. Conflict Serializability Intuition: Swapping（冲突可串行化直觉：交换操作）

> 📑 **Slides 32-38**
> ![Slide 32](images/lec14/slide-32.png)
> ![Slide 33](images/lec14/slide-33.png)
> ![Slide 34](images/lec14/slide-34.png)
> ![Slide 35](images/lec14/slide-35.png)
> ![Slide 36](images/lec14/slide-36.png)
> ![Slide 37](images/lec14/slide-37.png)
> ![Slide 38](images/lec14/slide-38.png)

**中文解释**：
通过具体例子演示如何通过交换不冲突的相邻操作将一个交错调度变换为串行调度。每次交换都不改变最终结果，因为被交换的两个操作不冲突（即交换后执行效果一样）。如果能最终得到一个串行调度，则原调度是冲突可串行化的。

**English**：
The slides walk through the **swapping procedure** step by step using Schedule 3 from the earlier example:

Starting schedule (interleaved):
```
R₁(A) W₁(A) R₂(A) W₂(A) R₁(B) W₁(B) R₂(B) W₂(B)
```

The idea is:
1. Identify two **adjacent** operations from **different transactions** that do **NOT conflict**.
2. Swap them.
3. Repeat until you either arrive at a serial schedule (success — conflict serializable!) or get stuck (no more valid swaps and it's not serial — not conflict serializable).

For Schedule 3, we can progressively move T2's operations to the right (or T1's to the left) by swapping non-conflicting adjacent pairs:
- `W₂(A)` and `R₁(B)` are on different objects, so they can be swapped.
- `R₂(A)` and `R₁(B)` are on different objects, so they can be swapped.
- Continue until all of T1's operations precede all of T2's operations.

After all valid swaps, we arrive at:
```
R₁(A) W₁(A) R₁(B) W₁(B) R₂(A) W₂(A) R₂(B) W₂(B)
```
This is the serial schedule T1 then T2 — so Schedule 3 **is conflict serializable**.

**Key Insight**: Swapping is tedious for large schedules. We need a more efficient method: the **conflict dependency graph**.

**Related Concepts**: `[[Conflict Dependency Graph]]` `[[Conflict Serializable Schedules]]`

---

### 18. Conflict Dependency Graph（冲突依赖图）

> 📑 **Slides 39-43**
> ![Slide 39](images/lec14/slide-39.png)
> ![Slide 40](images/lec14/slide-40.png)
> ![Slide 41](images/lec14/slide-41.png)
> ![Slide 42](images/lec14/slide-42.png)
> ![Slide 43](images/lec14/slide-43.png)

**中文解释**：
冲突依赖图（也叫优先图/前驱图）是判断冲突可串行化的高效方法。构建方法如下：
1. 每个事务作为图中的一个节点。
2. 对于每一对冲突操作，如果 Ti 的操作在 Tj 的操作之前执行，则从 Ti 画一条有向边到 Tj。
3. 如果图中**没有环（acyclic）**，则调度是冲突可串行化的。
4. 如果图中**有环（cyclic）**，则调度不是冲突可串行化的。

**English**：
The **Conflict Dependency Graph（冲突依赖图）** (also called a **precedence graph（优先图）**) provides an efficient test for conflict serializability.

**Construction Algorithm**:
1. Create one **node** for each transaction Ti.
2. For every pair of conflicting operations where Ti's operation comes before Tj's operation in the schedule, draw a **directed edge** Ti → Tj.
   - This edge means "Ti must come before Tj in any equivalent serial order."
3. Check the graph for cycles.

**Theorem（定理）**:
> A schedule is **conflict serializable** if and only if its conflict dependency graph is **acyclic（无环的）**.

If acyclic, any **topological sort（拓扑排序）** of the graph gives a valid equivalent serial order.

**Example — Building the Graph for Schedule 3**:
```
R₁(A) W₁(A) R₂(A) W₂(A) R₁(B) W₁(B) R₂(B) W₂(B)
```
Conflicts:
- W₁(A) before R₂(A): edge T1 → T2
- W₁(A) before W₂(A): edge T1 → T2 (already exists)
- W₁(B) before R₂(B): edge T1 → T2 (already exists)
- W₁(B) before W₂(B): edge T1 → T2 (already exists)

Graph: `T1 → T2` (no cycle) → **Conflict Serializable**, equivalent serial order: T1, T2.

**Example — A Non-Serializable Schedule**:
If we had a schedule where T1 writes A before T2 reads A (T1 → T2) but also T2 writes B before T1 reads B (T2 → T1), the graph would have a **cycle**: T1 → T2 → T1. This means the schedule is **NOT conflict serializable** — there is no serial order that produces the same result.

**Related Concepts**: `[[Topological Sort]]` `[[Directed Acyclic Graph]]` `[[Conflict Serializability]]`

---

### 19. View Serializability（视图可串行化）

> 📑 **Slide 44**
> ![Slide 44](images/lec14/slide-44.png)

**中文解释**：
视图可串行化是一种比冲突可串行化更宽松的定义。它允许"盲写（blind writes）"——即不先读取就直接覆盖写入的操作。视图可串行化的判定条件是：
1. 每个事务中的每个读操作，在调度 S 和等价串行调度 S' 中读到的值相同。
2. 最终写入每个数据对象的事务在 S 和 S' 中相同。

但是，检查视图可串行化是 NP 完全问题，实际中很少使用。

**English**：
**View Serializability（视图可串行化）** is an alternative (weaker) definition of serializability. A schedule S is view serializable if there exists a serial schedule S' such that:

1. **Same initial reads（相同初始读）**: If Ti reads the initial value of object X in S, then Ti also reads the initial value of X in S'.
2. **Same dependent reads（相同依赖读）**: If Ti reads a value of X written by Tj in S, then Ti also reads the value of X written by Tj in S'.
3. **Same final writes（相同最终写）**: If Ti performs the final write to X in S, then Ti also performs the final write to X in S'.

**Key Differences from Conflict Serializability**:
- View serializability **allows blind writes（盲写）** — writes that are not preceded by a read. These can be swapped more freely.
- Every conflict serializable schedule is view serializable, but NOT vice versa.
- Testing for view serializability is **NP-complete（NP 完全）**, making it impractical for real systems.

**Hierarchy**:
```
Serial Schedules ⊂ Conflict Serializable ⊂ View Serializable ⊂ All Serializable
```

**Related Concepts**: `[[Conflict Serializability]]` `[[Blind Writes]]` `[[NP-Completeness]]`

---

### 20. Notes on Serializability Definitions（可串行化定义的注意事项）

> 📑 **Slide 45**
> ![Slide 45](images/lec14/slide-45.png)

**中文解释**：
几个重要注意事项：
- 冲突可串行化是实际系统中最常用的正确性标准，因为它可以高效检查。
- 视图可串行化虽然允许更多调度，但因 NP 完全性不实用。
- 实际数据库系统通常使用基于锁的协议（如两阶段锁 2PL）来保证冲突可串行化，而不是事后检查。

**English**：
Important notes:
- **Conflict serializability** is the practical standard used by real DBMS implementations because it can be tested efficiently (polynomial time via dependency graph cycle detection).
- **View serializability** is of theoretical interest but is NP-complete to test, so it is not used in practice.
- In real systems, we do NOT check serializability after the fact. Instead, we use **protocols** (like **Two-Phase Locking（两阶段锁）**) that **guarantee** all resulting schedules will be conflict serializable. These protocols will be covered in the next lecture.
- Serializability does not dictate *which* serial order is equivalent — there may be multiple valid equivalent serial orders.

**Related Concepts**: `[[Two-Phase Locking]]` `[[Lock Manager]]` `[[Concurrency Control Protocols]]`

---

### 21. Final Summary

> 📑 **Slide 46**
> ![Slide 46](images/lec14/slide-46.png)

**中文解释**：
本节总结：事务是数据库并发控制和恢复的基本单位。ACID 属性保证了事务的正确性。可串行化是判断并发调度正确性的标准。冲突可串行化可以通过冲突依赖图高效检测。下一讲将介绍如何通过锁协议在实际中实现隔离性。

**English**：
- A **transaction** is an atomic unit of work providing ACID guarantees.
- **Isolation** means concurrent execution is equivalent to some serial order.
- **Conflict serializability** is the practical correctness criterion: testable via the **conflict dependency graph** (acyclic = conflict serializable).
- **View serializability** is more permissive but NP-complete to check.
- Real systems use **locking protocols** to enforce conflict serializability proactively.
- Next lecture: **Two-Phase Locking (2PL)** and other concurrency control mechanisms.

---

## Key Takeaways

1. **Transactions are essential** for correctness in multi-user databases. Without them, concurrent access leads to inconsistent reads, dirty reads, lost updates, and unrepeatable reads.

2. **ACID properties** are the four guarantees every transaction gets: Atomicity (all-or-nothing via logging), Consistency (integrity constraints maintained), Isolation (as-if-serial execution via concurrency control), Durability (committed = permanent via logging).

3. **A schedule is serializable** if its result matches some serial execution. This is the gold standard for concurrent correctness.

4. **Conflicting operations** are from different transactions, on the same object, with at least one write. Non-conflicting operations can be safely reordered.

5. **Conflict serializability** (a sufficient condition for serializability) can be tested efficiently by building a **conflict dependency graph** and checking for **cycles** — acyclic means conflict serializable.

6. **View serializability** is a weaker (more permissive) notion that also allows blind writes, but testing it is NP-complete, so it is not used in practice.

7. **Real DBMS systems don't check serializability after the fact** — they use protocols like Two-Phase Locking (2PL) to guarantee it by construction.

---

## Questions

- [ ] How does Two-Phase Locking (2PL) guarantee conflict serializability? (Next lecture)
- [ ] What are the performance trade-offs of different isolation levels?
- [ ] How does the recovery manager use the log for undo and redo? (Later lecture on recovery)

---

<details>
<summary>📎 Complete Slides (Click to expand)</summary>

### All Lecture 14 Slides

![Slide 1](images/lec14/slide-01.png)
![Slide 2](images/lec14/slide-02.png)
![Slide 3](images/lec14/slide-03.png)
![Slide 4](images/lec14/slide-04.png)
![Slide 5](images/lec14/slide-05.png)
![Slide 6](images/lec14/slide-06.png)
![Slide 7](images/lec14/slide-07.png)
![Slide 8](images/lec14/slide-08.png)
![Slide 9](images/lec14/slide-09.png)
![Slide 10](images/lec14/slide-10.png)
![Slide 11](images/lec14/slide-11.png)
![Slide 12](images/lec14/slide-12.png)
![Slide 13](images/lec14/slide-13.png)
![Slide 14](images/lec14/slide-14.png)
![Slide 15](images/lec14/slide-15.png)
![Slide 16](images/lec14/slide-16.png)
![Slide 17](images/lec14/slide-17.png)
![Slide 18](images/lec14/slide-18.png)
![Slide 19](images/lec14/slide-19.png)
![Slide 20](images/lec14/slide-20.png)
![Slide 21](images/lec14/slide-21.png)
![Slide 22](images/lec14/slide-22.png)
![Slide 23](images/lec14/slide-23.png)
![Slide 24](images/lec14/slide-24.png)
![Slide 25](images/lec14/slide-25.png)
![Slide 26](images/lec14/slide-26.png)
![Slide 27](images/lec14/slide-27.png)
![Slide 28](images/lec14/slide-28.png)
![Slide 29](images/lec14/slide-29.png)
![Slide 30](images/lec14/slide-30.png)
![Slide 31](images/lec14/slide-31.png)
![Slide 32](images/lec14/slide-32.png)
![Slide 33](images/lec14/slide-33.png)
![Slide 34](images/lec14/slide-34.png)
![Slide 35](images/lec14/slide-35.png)
![Slide 36](images/lec14/slide-36.png)
![Slide 37](images/lec14/slide-37.png)
![Slide 38](images/lec14/slide-38.png)
![Slide 39](images/lec14/slide-39.png)
![Slide 40](images/lec14/slide-40.png)
![Slide 41](images/lec14/slide-41.png)
![Slide 42](images/lec14/slide-42.png)
![Slide 43](images/lec14/slide-43.png)
![Slide 44](images/lec14/slide-44.png)
![Slide 45](images/lec14/slide-45.png)
![Slide 46](images/lec14/slide-46.png)

</details>
