# Lecture 15: Transactions & Concurrency Control II

> Date: 2026-03-27 | Difficulty: ⭐⭐⭐⭐ | Status: 已完成

## Overview Summary

This lecture covers how to **implement transaction isolation using locks**, progressing from basic locking to Two-Phase Locking (2PL), Strict 2PL, deadlock handling strategies, lock modes (shared/exclusive), lock granularity with intent locks, and the phantom problem.

---

## Key Concepts

### 1. Big Picture: Implementing Transactions with Locks / 用锁实现事务

> 📑 **Slides 1-3**
> ![Slide 1](images/lec15/slide-01.png)
> ![Slide 2](images/lec15/slide-02.png)
> ![Slide 3](images/lec15/slide-03.png)

**中文解释**：
上一讲我们讨论了事务（transaction）的 ACID 属性以及如何判断调度（schedule）是否 conflict-serializable。这一讲解决核心问题：DBMS 如何**实际实现**事务隔离？主要有三种方法：基于锁（lock-based）、基于时间戳（timestamp-based）、和乐观并发控制（optimistic）。本课聚焦于**锁（lock）**机制，这是最主流的实现方式。

**English**:
In the previous lecture, we defined ACID properties and the concept of conflict-serializability. The key question now is: **how does the DBMS actually enforce serializable schedules?** There are three major families of concurrency control:
- **Lock-based** (pessimistic) -- the focus of this lecture
- **Timestamp-based**
- **Optimistic** (validation-based)

Lock-based approaches are the most widely used in practice. The idea is simple: before accessing a data element, a transaction must first acquire a **lock（锁）** on it.

**Related**: `[[Transactions & ACID]]` `[[Conflict Serializability]]`

---

### 2. Locks: The Basic Mechanism / 锁的基本机制

> 📑 **Slides 4-6**
> ![Slide 4](images/lec15/slide-04.png)
> ![Slide 5](images/lec15/slide-05.png)
> ![Slide 6](images/lec15/slide-06.png)

**中文解释**：
锁（lock）是 DBMS 内部的一种**约定/协议**，不是操作系统层面的锁。每个数据元素都可以被"上锁"。一个事务在读/写某个数据之前，必须先获取（acquire）该数据的锁；用完之后要释放（release）。如果另一个事务已经持有锁，请求者必须**等待（wait）**。

数据元素的粒度（granularity）可以是：一个字段（field）、一条记录（tuple）、一页（page）、一张表（table）、甚至整个数据库（database）。粒度选择会影响并发性能——后面会详细讨论。

**English**:
A **lock（锁）** is a convention within the DBMS -- it is metadata maintained by the lock manager, not an OS-level lock. The two fundamental actions are:
- **Lock(X)**: request a lock on data element X. If another transaction holds it, the requester **blocks（阻塞）**.
- **Unlock(X)**: release the lock on X, allowing other waiting transactions to proceed.

Data elements can be at various **granularity（粒度）** levels: fields, tuples, pages, tables, or the entire database. Finer granularity allows more concurrency but incurs more locking overhead.

**Example**:
```
T1: Lock(A), Read(A), Write(A), Unlock(A), Lock(B), Read(B), Write(B), Unlock(B)
T2: Lock(A), Read(A), Write(A), Unlock(A), Lock(B), Read(B), Write(B), Unlock(B)
```
When T1 holds Lock(A), T2 must wait until T1 does Unlock(A) before it can proceed.

**Related**: `[[Lock Manager]]` `[[Lock Granularity]]`

---

### 3. Why Locks Alone Are Not Enough / 仅有锁不够

> 📑 **Slides 7-9**
> ![Slide 7](images/lec15/slide-07.png)
> ![Slide 8](images/lec15/slide-08.png)
> ![Slide 9](images/lec15/slide-09.png)

**中文解释**：
仅仅使用锁并不能保证调度是 conflict-serializable 的。如果事务在操作完一个数据后立刻释放锁，然后再去获取下一个数据的锁，那么其他事务可能在中间穿插进来，导致不可序列化的调度。

Slide 7 展示了一个**没有锁**的 non-serializable schedule。Slide 8 展示了加锁后的一个 conflict-serializable 例子——但这只是碰巧成功。Slide 9 指出：如果不遵循某种**协议（protocol）**，锁并不能保证正确性。我们需要一个规则来约束锁的获取和释放顺序。

**English**:
Using locks **without a protocol** does not guarantee conflict-serializability. Consider: if T1 locks A, reads/writes A, unlocks A, then locks B -- another transaction T2 could sneak in and modify A between T1's unlock(A) and lock(B). This interleaving can produce non-serializable results.

The key insight: **we need a locking protocol** that dictates when locks can be acquired and released. This leads us to Two-Phase Locking.

**Example** (non-serializable even with locks, if no protocol):
```
T1: Lock(A), R(A), W(A), Unlock(A),          Lock(B), R(B), W(B), Unlock(B)
T2:                       Lock(A), R(A), W(A), Unlock(A), Lock(B), R(B), W(B), Unlock(B)
```
T2 reads A after T1 wrote it, but T2 writes B before T1 reads B -- this interleaving may not correspond to any serial order.

**Related**: `[[Conflict Serializability]]` `[[Two-Phase Locking]]`

---

### 4. Two-Phase Locking (2PL) / 两阶段加锁协议

> 📑 **Slides 10-11**
> ![Slide 10](images/lec15/slide-10.png)
> ![Slide 11](images/lec15/slide-11.png)

**中文解释**：
**两阶段加锁（Two-Phase Locking, 2PL）** 是最经典的加锁协议。规则非常简单：

- **第一阶段（Growing Phase / 增长阶段）**：事务只能获取锁，不能释放锁。
- **第二阶段（Shrinking Phase / 收缩阶段）**：事务只能释放锁，不能再获取新锁。

换句话说：**所有的 Lock 操作必须在所有的 Unlock 操作之前完成。** 一旦事务释放了第一把锁，它就再也不能获取任何新的锁了。

**定理（Theorem）**：如果所有事务都遵循 2PL，那么产生的调度一定是 **conflict-serializable（冲突可序列化的）**。

**English**:
**Two-Phase Locking (2PL)（两阶段加锁）** enforces a simple rule: every transaction's lock operations are divided into two phases:
1. **Growing phase（增长阶段）**: the transaction may acquire locks but must not release any.
2. **Shrinking phase（收缩阶段）**: the transaction may release locks but must not acquire any new ones.

**Theorem**: If all transactions follow 2PL, then any resulting schedule is guaranteed to be **conflict-serializable（冲突可序列化）**.

**Example** (Slide 11):
```
T1: Lock(A), R(A), W(A), Lock(B), Unlock(A), R(B), W(B), Unlock(B)
         ^^^^ Growing ^^^^        ^^^^^^^^ Shrinking ^^^^^^^^
```
T1 acquires all locks it needs before it starts releasing any. Even though it unlocks A before finishing with B, it never acquires a new lock after the first unlock. This satisfies 2PL.

**Related**: `[[Conflict Serializability]]` `[[Strict 2PL]]`

---

### 5. Problem with 2PL: Non-Recoverable Schedules / 2PL的问题：不可恢复调度

> 📑 **Slides 12-15**
> ![Slide 12](images/lec15/slide-12.png)
> ![Slide 13](images/lec15/slide-13.png)
> ![Slide 14](images/lec15/slide-14.png)
> ![Slide 15](images/lec15/slide-15.png)

**中文解释**：
2PL 保证了 conflict-serializability，但它**不保证 recoverability（可恢复性）**。问题在于：

1. T1 在 shrinking phase 释放了锁 A。
2. T2 立即获取 A 的锁，读取了 T1 写过的数据（**dirty read / 脏读**）。
3. T2 基于这个脏数据做了操作并提交（commit）。
4. 然后 T1 需要 abort！

这时问题来了：T2 已经 commit 了，但它读取的数据来自一个被 abort 的事务。这就是 **non-recoverable schedule（不可恢复调度）**。为了修复这个问题，我们不得不进行 **cascading abort（级联回滚）**——把依赖于 T1 的所有事务都回滚。这代价非常高。

**English**:
2PL guarantees conflict-serializability, but **not recoverability（可恢复性）**. The issue is **dirty reads（脏读）**:

- In the shrinking phase, T1 releases a lock on A.
- T2 immediately acquires the lock, reads A (which contains T1's uncommitted write).
- T2 commits based on this dirty data.
- Then T1 aborts!

Now we have a **non-recoverable schedule**: T2 committed with data from an aborted transaction. To fix this, we would need a **cascading abort（级联回滚）** -- rolling back T2 and any other transaction that read T1's dirty data. This is extremely expensive.

**Example**:
```
T1: Lock(A), R(A), W(A), Unlock(A), ..., ABORT!
T2:                       Lock(A), R(A), ..., COMMIT
                          ^^ dirty read -- T2 read T1's uncommitted data
```
T2 has already committed but relied on T1's aborted write. Unrecoverable!

**Related**: `[[Dirty Read]]` `[[Cascading Abort]]` `[[Strict 2PL]]`

---

### 6. Strict Two-Phase Locking (Strict 2PL) / 严格两阶段加锁

> 📑 **Slides 16-18**
> ![Slide 16](images/lec15/slide-16.png)
> ![Slide 17](images/lec15/slide-17.png)
> ![Slide 18](images/lec15/slide-18.png)

**中文解释**：
**严格两阶段加锁（Strict 2PL）** 是对 2PL 的增强。规则：

- **所有的锁一直持有，直到事务 commit 或 abort 为止。**

也就是说，shrinking phase 被压缩到一个瞬间——事务结束时一次性释放所有锁。这样做的好处：
1. 保证 **conflict-serializability（冲突可序列化）** -- 因为 Strict 2PL 是 2PL 的子集。
2. 保证 **recoverability（可恢复性）** -- 因为没有事务能读到未提交的数据（no dirty reads）。
3. 避免了 **cascading aborts（级联回滚）**。

Strict 2PL 是**实际数据库系统中最常用的并发控制协议**。

**English**:
**Strict 2PL（严格两阶段加锁）** strengthens 2PL with one additional rule: **all locks are held until the transaction commits or aborts**. There is no early release of locks.

This provides two guarantees:
1. **Conflict-serializability** -- since Strict 2PL is a special case of 2PL.
2. **Recoverability** -- no transaction can ever read uncommitted (dirty) data, because locks are held until commit/abort.

Strict 2PL is the **most commonly used concurrency control protocol in practice**.

**Example**:
```
T1: Lock(A), R(A), W(A), Lock(B), R(B), W(B), COMMIT, Unlock(A), Unlock(B)
         ^^^^^^^^^^^^ All locks held until commit ^^^^^^^^^^^^
```
No other transaction can access A or B until T1 commits or aborts. This eliminates dirty reads entirely.

**Related**: `[[Two-Phase Locking]]` `[[Recoverability]]` `[[ACID]]`

---

### 7. Deadlocks / 死锁

> 📑 **Slide 19**
> ![Slide 19](images/lec15/slide-19.png)

**中文解释**：
**死锁（deadlock）** 是锁机制中不可避免的问题。当两个或多个事务互相等待对方释放锁时，就会形成死锁——谁都无法继续执行。

经典例子：
- T1 持有 A 的锁，请求 B 的锁。
- T2 持有 B 的锁，请求 A 的锁。
- T1 等 T2，T2 等 T1 → 死锁！

**English**:
A **deadlock（死锁）** occurs when two or more transactions are waiting for each other to release locks, creating a **cycle of dependencies** where none can proceed.

**Example**:
```
T1: Lock(A), R(A), ...           Lock(B) -- BLOCKED (T2 holds B)
T2:          Lock(B), R(B), ...  Lock(A) -- BLOCKED (T1 holds A)
```
T1 is waiting for T2 to release B, and T2 is waiting for T1 to release A. Neither can proceed -- **deadlock!**

DBMS must handle deadlocks. There are three strategies: **prevention（预防）**, **avoidance（避免）**, and **detection（检测）**.

**Related**: `[[Deadlock Prevention]]` `[[Deadlock Avoidance]]` `[[Deadlock Detection]]`

---

### 8. Deadlock Prevention / 死锁预防

> 📑 **Slide 20**
> ![Slide 20](images/lec15/slide-20.png)

**中文解释**：
**死锁预防（Deadlock Prevention）** 的经典方法是**资源排序（resource ordering）**：给所有数据元素定义一个全局顺序，所有事务必须按照这个顺序获取锁。例如，如果 A < B，那么任何事务必须先获取 A 的锁再获取 B 的锁。这样就不会出现循环等待。

但这种方法对数据库事务来说**很难实现**，因为：
- 事务在运行前不一定知道它需要访问哪些数据。
- 数据库中数据元素数量巨大，维护全局顺序很困难。

所以实际上数据库很少用这种方法。

**English**:
**Deadlock Prevention（死锁预防）** uses **resource ordering（资源排序）**: impose a global ordering on all data elements, and require transactions to acquire locks in that order. If A < B in the ordering, every transaction must lock A before B. This prevents cycles.

However, this is **impractical for databases** because:
- Transactions often don't know which data elements they'll need in advance.
- The number of data elements is enormous.

**Related**: `[[Deadlock Avoidance]]` `[[Deadlock Detection]]`

---

### 9. Deadlock Avoidance: Wait-Die and Wound-Wait / 死锁避免策略

> 📑 **Slide 21**
> ![Slide 21](images/lec15/slide-21.png)

**中文解释**：
**死锁避免（Deadlock Avoidance）** 使用事务的**年龄/优先级（age/priority）**来决定当两个事务冲突时谁让步。常见的两种策略：

**Wait-Die（等待-死亡）**：
- 如果请求锁的事务**更老**（优先级更高）：它可以**等待（wait）**。
- 如果请求锁的事务**更年轻**（优先级更低）：它必须**abort（die / 死亡）** 并稍后重启。
- 简记：老等年轻，年轻自杀。

**Wound-Wait（伤害-等待）**：
- 如果请求锁的事务**更老**：它**抢占（wound）** 持有者，持有者被 abort。
- 如果请求锁的事务**更年轻**：它**等待（wait）**。
- 简记：老的抢年轻的，年轻的等老的。

两种策略都保证了不会出现死锁，因为它们防止了循环等待。被 abort 的事务重启时**保持原来的时间戳（timestamp）**，这样它最终会变成最老的事务而不会被一直 abort（避免饥饿 / starvation）。

**English**:
**Deadlock Avoidance（死锁避免）** assigns each transaction a **priority based on age** (older = higher priority, using timestamps). When a conflict arises:

**Wait-Die（等待-死亡）** (non-preemptive):
- **Older requests lock held by younger**: older transaction **waits**.
- **Younger requests lock held by older**: younger transaction **aborts (dies)** and restarts later.

**Wound-Wait（伤害-等待）** (preemptive):
- **Older requests lock held by younger**: older **wounds (aborts)** the younger transaction.
- **Younger requests lock held by older**: younger **waits**.

Both policies prevent deadlocks by ensuring no cycle can form. Aborted transactions **restart with their original timestamp**, so they eventually become the oldest and won't keep getting aborted (prevents **starvation / 饥饿**).

**Example**:
```
T1 (older, ts=100), T2 (younger, ts=200)
T2 holds Lock(A), T1 requests Lock(A):

Wait-Die:  T1 is older → T1 WAITS for T2
Wound-Wait: T1 is older → T1 WOUNDS T2 (T2 aborts), T1 gets Lock(A)
```

**Related**: `[[Deadlock Prevention]]` `[[Deadlock Detection]]` `[[Starvation]]`

---

### 10. Deadlock Detection: Waits-For Graph / 死锁检测：等待图

> 📑 **Slides 22-33**
> ![Slide 22](images/lec15/slide-22.png)
> ![Slide 23](images/lec15/slide-23.png)
> ![Slide 24](images/lec15/slide-24.png)
> ![Slide 25](images/lec15/slide-25.png)
> ![Slide 26](images/lec15/slide-26.png)
> ![Slide 27](images/lec15/slide-27.png)
> ![Slide 28](images/lec15/slide-28.png)
> ![Slide 29](images/lec15/slide-29.png)
> ![Slide 30](images/lec15/slide-30.png)
> ![Slide 31](images/lec15/slide-31.png)
> ![Slide 32](images/lec15/slide-32.png)
> ![Slide 33](images/lec15/slide-33.png)

**中文解释**：
**死锁检测（Deadlock Detection）** 是最常用的策略。其思路是：让死锁发生，然后检测并解决。

DBMS 维护一个 **waits-for graph（等待图）**：
- 每个事务是一个节点。
- 如果 Ti 正在等待 Tj 释放锁，就画一条边 Ti → Tj。
- 如果图中出现**环（cycle）**，说明发生了死锁。

检测到死锁后，DBMS 选择环中的一个事务进行 **abort（"射杀" / shoot）**，通常选择代价最低的（如最年轻的、完成工作最少的）。被 abort 的事务释放所有锁，其他等待的事务就可以继续了。

**English**:
**Deadlock Detection（死锁检测）** is the most common approach in real DBMS. The idea: **allow deadlocks to happen, then detect and resolve them**.

The DBMS maintains a **waits-for graph（等待图）**:
- **Nodes** = active transactions
- **Edge Ti → Tj** = Ti is waiting for a lock held by Tj
- **Cycle in the graph = deadlock!**

When a cycle is detected, the DBMS **"shoots" (aborts)** one transaction in the cycle to break it. The victim is typically the one with the least work done (to minimize wasted effort).

**Example** (Slides 22-32 walk through building the waits-for graph step by step with T1, T2, T3, T4):

```
Step-by-step waits-for graph construction:

Initial state: T1, T2, T3, T4 are all active.

1. T1 requests a lock held by T2    →  T1 → T2
2. T3 requests a lock held by T4    →  T3 → T4
3. T2 requests a lock held by T3    →  T2 → T3

   Current graph:  T1 → T2 → T3 → T4     (no cycle yet)

4. T4 requests a lock held by T1    →  T4 → T1

   Current graph:  T1 → T2 → T3 → T4 → T1   (CYCLE!)
                   ^^^^^^^^^^^^^^^^^^^^^^^^^^
                   Deadlock detected!

Resolution: "Shoot" one transaction (e.g., T4).
   T4 aborts, releases its locks.
   T3 can now acquire T4's lock and proceed.
   The cycle is broken.
```

**Related**: `[[Waits-For Graph]]` `[[Deadlock Avoidance]]` `[[Transaction Abort]]`

---

### 11. Lock Modes: Shared (S) and Exclusive (X) / 锁模式：共享锁与排他锁

> 📑 **Slides 34-35**
> ![Slide 34](images/lec15/slide-34.png)
> ![Slide 35](images/lec15/slide-35.png)

**中文解释**：
到目前为止我们讨论的锁是"一刀切"的——不管读还是写都要独占。但实际上，**多个事务同时读取同一个数据是完全安全的**！只有写操作才需要独占访问。

因此引入两种锁模式：
- **S lock（Shared lock / 共享锁）**：用于 **READ** 操作。多个事务可以同时持有同一数据的 S lock。
- **X lock（Exclusive lock / 排他锁）**：用于 **WRITE** 操作。一个事务持有 X lock 时，其他事务不能持有任何锁。

**Lock Compatibility Matrix（锁兼容矩阵）**:

|          | **S (held)** | **X (held)** |
|----------|:------------:|:------------:|
| **S (requested)** | ✅ Compatible | ❌ Conflict |
| **X (requested)** | ❌ Conflict   | ❌ Conflict |

**English**:
So far we treated all locks as exclusive. But **reads don't conflict with each other** -- only writes do. So we introduce two lock modes:

- **S lock (Shared / 共享锁)**: for READ operations. Multiple transactions can hold S locks on the same data simultaneously.
- **X lock (Exclusive / 排他锁)**: for WRITE operations. Only one transaction can hold an X lock, and no other S or X locks can coexist.

**Lock Compatibility Matrix（锁兼容矩阵）**:

| Request \ Held | **S** | **X** |
|----------------|:-----:|:-----:|
| **S**          | Yes   | No    |
| **X**          | No    | No    |

This dramatically **increases concurrency**: read-heavy workloads can proceed in parallel without blocking each other.

**Example**:
```
T1: S-Lock(A), R(A)        -- T1 reads A
T2: S-Lock(A), R(A)        -- T2 also reads A (compatible! no blocking)
T3: X-Lock(A) -- BLOCKED   -- T3 wants to write A, must wait for T1 and T2
```

**Related**: `[[Lock Granularity]]` `[[Intent Locks]]`

---

### 12. Lock Granularity / 锁的粒度

> 📑 **Slide 36**
> ![Slide 36](images/lec15/slide-36.png)

**中文解释**：
**锁粒度（Lock Granularity）** 指的是锁保护的数据单元大小：

- **细粒度（Fine granularity）**：锁定单个 tuple（行）。
  - 优点：高并发——不同事务可以同时操作同一表中的不同行。
  - 缺点：锁的数量巨大，管理开销（overhead）高。

- **粗粒度（Coarse granularity）**：锁定整张 table 或整个 database。
  - 优点：锁少，管理简单。
  - 缺点：低并发——一个事务锁住整张表，其他事务全部等待。

实际中需要在两者之间权衡。DBMS 还支持 **lock escalation（锁升级）**：当一个事务在某张表中获取了太多行级锁时，自动升级为表级锁。

**English**:
**Lock Granularity（锁粒度）** refers to the size of the data unit protected by a lock:

- **Fine granularity（细粒度）**: lock individual tuples.
  - Pro: high concurrency -- different transactions can work on different rows simultaneously.
  - Con: huge number of locks, high overhead.

- **Coarse granularity（粗粒度）**: lock entire tables or the database.
  - Pro: few locks, low overhead.
  - Con: low concurrency -- an entire table is blocked.

Real systems use **lock escalation（锁升级）**: if a transaction acquires too many fine-grained locks on a table, the DBMS automatically escalates to a coarser (table-level) lock to reduce overhead.

**Related**: `[[Multiple Granularity Locking]]` `[[Intent Locks]]`

---

### 13. Multiple Granularity Locking / 多粒度加锁

> 📑 **Slides 37-40**
> ![Slide 37](images/lec15/slide-37.png)
> ![Slide 38](images/lec15/slide-38.png)
> ![Slide 39](images/lec15/slide-39.png)
> ![Slide 40](images/lec15/slide-40.png)

**中文解释**：
**多粒度加锁（Multiple Granularity Locking）** 允许不同事务在不同粒度上加锁。数据库的锁形成一个**层次结构（hierarchy）**：

```
Database（数据库）
  └── Table（表）
       └── Page（页）
            └── Record / Tuple（记录/行）
```

问题来了：如果 T1 对某个 tuple 加了 X lock，T2 想对整个 table 加 S lock，DBMS 怎么知道 table 里有个 tuple 已经被锁了？难道要遍历所有 tuple 检查？

这就引出了**意向锁（Intent Locks）**。

Slide 40 展示了 SQL Server 中实际使用的锁粒度级别，包括 row、key、page、extent、table、database 等。

**English**:
**Multiple Granularity Locking（多粒度加锁）** allows different transactions to lock at different levels of the hierarchy:

```
Database
  └── Table
       └── Page
            └── Record (Tuple)
```

The challenge: if T1 holds an X lock on a single tuple, and T2 wants an S lock on the entire table, how does the DBMS efficiently detect the conflict? It can't afford to scan every tuple's lock status.

Solution: **Intent Locks（意向锁）** -- a mechanism to signal locking intentions at higher levels of the hierarchy.

**Related**: `[[Intent Locks]]` `[[Lock Granularity]]`

---

### 14. Intent Lock Modes: IS, IX, SIX / 意向锁模式

> 📑 **Slides 41-43**
> ![Slide 41](images/lec15/slide-41.png)
> ![Slide 42](images/lec15/slide-42.png)
> ![Slide 43](images/lec15/slide-43.png)

**中文解释**：
**意向锁（Intent Locks）** 在层次结构的**上层节点**上声明"下面某个地方有锁"。三种意向锁模式：

- **IS（Intent Shared / 意向共享锁）**：表示下层某处有 S lock。"我打算在下面某个位置读取数据。"
- **IX（Intent Exclusive / 意向排他锁）**：表示下层某处有 X lock。"我打算在下面某个位置写入数据。"
- **SIX（Shared + Intent Exclusive / 共享意向排他锁）**：表示当前节点持有 S lock（读取所有内容），同时下层某处还要加 X lock（修改部分内容）。

**多粒度加锁协议（Multiple Granularity Locking Protocol）**：
1. 从层次结构的**根（root）** 开始加锁，自上而下。
2. 要获取某节点的 S 或 IS 锁，必须先持有父节点的 IS 或 IX 锁。
3. 要获取某节点的 X 或 IX 锁，必须先持有父节点的 IX 或 SIX 锁。
4. 释放锁时，自下而上（先释放子节点的锁，再释放父节点的）。

**English**:
**Intent Locks（意向锁）** are placed on **ancestors** in the hierarchy to signal that some descendant node is locked:

- **IS (Intent Shared / 意向共享)**: "Some descendant has an S lock." Intention to read somewhere below.
- **IX (Intent Exclusive / 意向排他)**: "Some descendant has an X lock." Intention to write somewhere below.
- **SIX (Shared + Intent Exclusive / 共享意向排他)**: S lock on the current node (read everything) plus IX (intend to write somewhere below). Equivalent to holding S + IX simultaneously.

**Multiple Granularity Locking Protocol**:
1. Lock from **root to leaf** (top-down).
2. To get S or IS on a node, must hold IS or IX on parent.
3. To get X or IX on a node, must hold IX or SIX on parent.
4. Release locks from **leaf to root** (bottom-up).

**Example**:
```
T1 wants to READ tuple r in table T:
   1. IX or IS lock on Database  →  IS(Database)
   2. IS or IX lock on Table T   →  IS(Table T)
   3. S lock on tuple r          →  S(r)

T2 wants to WRITE tuple s in table T:
   1. IX(Database)
   2. IX(Table T)
   3. X(s)

These can coexist! IS and IX are compatible at the Database and Table level.
T1 and T2 work on different tuples without blocking each other.
```

**Related**: `[[Lock Compatibility Matrix]]` `[[Lock Granularity]]`

---

### 15. Lock Compatibility Matrix with Intent Locks / 含意向锁的兼容矩阵

> 📑 **Slides 44-46**
> ![Slide 44](images/lec15/slide-44.png)
> ![Slide 45](images/lec15/slide-45.png)
> ![Slide 46](images/lec15/slide-46.png)

**中文解释**：
完整的锁兼容矩阵如下（✅ = 兼容，❌ = 冲突）：

| Request \ Held | **IS** | **IX** | **S** | **SIX** | **X** |
|----------------|:------:|:------:|:-----:|:-------:|:-----:|
| **IS**         | ✅     | ✅     | ✅    | ✅      | ❌    |
| **IX**         | ✅     | ✅     | ❌    | ❌      | ❌    |
| **S**          | ✅     | ❌     | ✅    | ❌      | ❌    |
| **SIX**        | ✅     | ❌     | ❌    | ❌      | ❌    |
| **X**          | ❌     | ❌     | ❌    | ❌      | ❌    |

记忆技巧：
- **X** 与所有锁都冲突（最严格）。
- **S** 与 S、IS 兼容（都只是读）。
- **IX** 与 IX、IS 兼容（意向锁之间通常兼容，因为实际锁在下层）。
- **SIX** 只与 IS 兼容（因为 SIX = S + IX，S 已经排斥 IX 和 X）。

**English**:
The full **lock compatibility matrix（锁兼容矩阵）** with intent locks:

| Request \ Held | **IS** | **IX** | **S** | **SIX** | **X** |
|----------------|:------:|:------:|:-----:|:-------:|:-----:|
| **IS**         | Yes    | Yes    | Yes   | Yes     | No    |
| **IX**         | Yes    | Yes    | No    | No      | No    |
| **S**          | Yes    | No     | Yes   | No      | No    |
| **SIX**        | Yes    | No     | No    | No      | No    |
| **X**          | No     | No     | No    | No      | No    |

Key intuitions:
- **X** conflicts with everything (exclusive access).
- **S** is compatible with S and IS (reads don't conflict).
- **IX** is compatible with IX and IS (intent locks at the same level are fine; actual conflicts are resolved at lower levels).
- **SIX** is only compatible with IS (SIX = S + IX, and S conflicts with IX).
- **IS** is compatible with everything except X (it's the weakest lock).

**Related**: `[[Shared Lock]]` `[[Exclusive Lock]]` `[[Intent Locks]]`

---

### 16. The Phantom Problem / 幽灵问题

> 📑 **Slides 47-51**
> ![Slide 47](images/lec15/slide-47.png)
> ![Slide 48](images/lec15/slide-48.png)
> ![Slide 49](images/lec15/slide-49.png)
> ![Slide 50](images/lec15/slide-50.png)
> ![Slide 51](images/lec15/slide-51.png)

**中文解释**：
**幽灵问题（Phantom Problem）** 是一个在动态数据库中特有的并发问题。

场景：假设 T1 执行 `SELECT * FROM sailors WHERE rating > 5`，并对所有满足条件的 tuple 加了 S lock。此时 T2 执行 `INSERT INTO sailors VALUES (...)` 插入一条 rating = 8 的新 tuple。这条新 tuple 是在 T1 的查询之后才出现的，T1 并没有对它加锁（因为它在 T1 查询时还不存在）。

如果 T1 再次执行同样的查询，就会看到一条之前没有的"幽灵"记录（phantom tuple / 幽灵元组）。这违反了可序列化性。

问题的根本原因：**我们只能锁定已经存在的数据，无法锁定"还不存在但可能会被创建"的数据。**

**English**:
The **Phantom Problem（幽灵问题）** arises in dynamic databases where tuples can be **inserted or deleted**.

Scenario:
1. T1 executes `SELECT * FROM sailors WHERE rating > 5`, locking all qualifying tuples.
2. T2 inserts a new tuple with rating = 8. This **phantom tuple（幽灵元组）** didn't exist when T1 ran its query, so T1 never locked it.
3. If T1 re-executes the same query, it sees the new tuple -- a **phantom（幽灵）**!

This violates serializability because T1 would get different results if it ran the query again within the same transaction.

Root cause: **we can only lock existing data, not data that might be created in the future**.

**Example**:
```
T1: SELECT * FROM sailors WHERE rating > 5
    → Returns: {sid=1, rating=7}, {sid=2, rating=9}
    → S-locks these two tuples

T2: INSERT INTO sailors VALUES (sid=3, rating=8)
    → Succeeds! No lock conflict (tuple didn't exist)
    → COMMIT

T1: SELECT * FROM sailors WHERE rating > 5
    → Now returns: {sid=1}, {sid=2}, {sid=3}   ← PHANTOM!
```

**Related**: `[[Predicate Locks]]` `[[Index Locks]]` `[[Serializability]]`

---

### 17. Dealing with Phantoms / 解决幽灵问题

> 📑 **Slide 52**
> ![Slide 52](images/lec15/slide-52.png)

**中文解释**：
解决幽灵问题的三种方法：

1. **表级锁（Table-level lock）**：对整张表加锁。简单粗暴，但并发性差。

2. **索引锁（Index lock）**：锁定 B+ tree 索引中涉及的叶子节点或索引范围。如果 WHERE 子句是 `rating > 5`，就锁定索引中 rating > 5 对应的范围。任何想在这个范围内插入数据的事务都会被阻塞。这是实际中**最常用的方法**。

3. **谓词锁（Predicate lock）**：直接锁定一个条件/谓词（如 `rating > 5`），任何满足该条件的 INSERT/UPDATE/DELETE 都会被阻塞。这是理论上最精确的方法，但实现起来开销很大（需要检查新数据是否满足已有的谓词锁），所以实际中很少使用。

**English**:
Three strategies to handle the Phantom Problem:

1. **Table locks（表级锁）**: Lock the entire table. Simple but severely limits concurrency.

2. **Index locks（索引锁）**: Lock the relevant leaf nodes or ranges in a B+ tree index. If the predicate is `rating > 5`, lock the index range for rating > 5. Any INSERT into that range will be blocked. This is the **most practical solution** and is widely used.

3. **Predicate locks（谓词锁）**: Lock a predicate/condition (e.g., `rating > 5`). Any operation that would create a tuple satisfying the predicate is blocked. Theoretically the most precise, but expensive to implement (must check every new tuple against all active predicate locks). Rarely used in practice.

**Related**: `[[B+ Tree Index]]` `[[Table Locks]]` `[[Serializability]]`

---

### 18. Summary / 总结

> 📑 **Slides 53-54**
> ![Slide 53](images/lec15/slide-53.png)
> ![Slide 54](images/lec15/slide-54.png)

**中文解释**：
本讲核心要点总结：

1. **锁（Locks）** 是实现事务隔离的主要机制，但单靠锁不够——需要协议。
2. **2PL（两阶段加锁）** 保证 conflict-serializability：先获取所有锁，再释放。
3. **Strict 2PL（严格两阶段加锁）** 进一步保证 recoverability：锁持有到 commit/abort。
4. **死锁（Deadlock）** 是不可避免的，通过预防、避免或检测来处理。
5. **S/X 锁** 区分读写操作，提高并发性。
6. **多粒度加锁 + 意向锁** 允许不同事务在不同粒度上高效加锁。
7. **幽灵问题** 是动态数据库特有的问题，通过索引锁等方法解决。

**English**:
Key takeaways from this lecture:

1. **Locks** are the primary mechanism for transaction isolation, but require a **protocol**.
2. **2PL** guarantees conflict-serializability: all locks before all unlocks.
3. **Strict 2PL** additionally guarantees recoverability: hold all locks until commit/abort. Most common in practice.
4. **Deadlocks** are unavoidable with locking; handle via prevention, avoidance (Wait-Die, Wound-Wait), or detection (waits-for graph).
5. **S/X lock modes** distinguish reads from writes, enabling concurrent reads.
6. **Multiple granularity locking with intent locks (IS, IX, SIX)** enables efficient locking at different hierarchy levels.
7. The **Phantom Problem** arises from INSERT/DELETE in dynamic databases; solved with index locks or predicate locks.

---

## Key Takeaways

- **Strict 2PL** = the gold standard for concurrency control in practice (conflict-serializable + recoverable)
- **Deadlock detection via waits-for graph** is the most common deadlock handling strategy
- **Intent locks** are the key innovation that makes multiple granularity locking efficient
- The **Phantom Problem** reminds us that locking existing data is not enough -- we must also protect against new data that satisfies active queries

## Difficulty Points

- Understanding **why 2PL alone is not sufficient** (non-recoverable schedules / dirty reads)
- The **lock compatibility matrix with intent locks** requires careful memorization
- The **Phantom Problem** is subtle -- it only manifests in dynamic databases with INSERT/DELETE operations

## Questions

- [ ] How does lock escalation actually work in practice? What thresholds trigger escalation?
- [ ] What are the performance trade-offs between Wait-Die and Wound-Wait in real workloads?
- [ ] How do modern databases like PostgreSQL handle the Phantom Problem? Do they use index locking?

---

<details>
<summary>📑 Complete Slides Reference (click to expand)</summary>

![Slide 1](images/lec15/slide-01.png)
![Slide 2](images/lec15/slide-02.png)
![Slide 3](images/lec15/slide-03.png)
![Slide 4](images/lec15/slide-04.png)
![Slide 5](images/lec15/slide-05.png)
![Slide 6](images/lec15/slide-06.png)
![Slide 7](images/lec15/slide-07.png)
![Slide 8](images/lec15/slide-08.png)
![Slide 9](images/lec15/slide-09.png)
![Slide 10](images/lec15/slide-10.png)
![Slide 11](images/lec15/slide-11.png)
![Slide 12](images/lec15/slide-12.png)
![Slide 13](images/lec15/slide-13.png)
![Slide 14](images/lec15/slide-14.png)
![Slide 15](images/lec15/slide-15.png)
![Slide 16](images/lec15/slide-16.png)
![Slide 17](images/lec15/slide-17.png)
![Slide 18](images/lec15/slide-18.png)
![Slide 19](images/lec15/slide-19.png)
![Slide 20](images/lec15/slide-20.png)
![Slide 21](images/lec15/slide-21.png)
![Slide 22](images/lec15/slide-22.png)
![Slide 23](images/lec15/slide-23.png)
![Slide 24](images/lec15/slide-24.png)
![Slide 25](images/lec15/slide-25.png)
![Slide 26](images/lec15/slide-26.png)
![Slide 27](images/lec15/slide-27.png)
![Slide 28](images/lec15/slide-28.png)
![Slide 29](images/lec15/slide-29.png)
![Slide 30](images/lec15/slide-30.png)
![Slide 31](images/lec15/slide-31.png)
![Slide 32](images/lec15/slide-32.png)
![Slide 33](images/lec15/slide-33.png)
![Slide 34](images/lec15/slide-34.png)
![Slide 35](images/lec15/slide-35.png)
![Slide 36](images/lec15/slide-36.png)
![Slide 37](images/lec15/slide-37.png)
![Slide 38](images/lec15/slide-38.png)
![Slide 39](images/lec15/slide-39.png)
![Slide 40](images/lec15/slide-40.png)
![Slide 41](images/lec15/slide-41.png)
![Slide 42](images/lec15/slide-42.png)
![Slide 43](images/lec15/slide-43.png)
![Slide 44](images/lec15/slide-44.png)
![Slide 45](images/lec15/slide-45.png)
![Slide 46](images/lec15/slide-46.png)
![Slide 47](images/lec15/slide-47.png)
![Slide 48](images/lec15/slide-48.png)
![Slide 49](images/lec15/slide-49.png)
![Slide 50](images/lec15/slide-50.png)
![Slide 51](images/lec15/slide-51.png)
![Slide 52](images/lec15/slide-52.png)
![Slide 53](images/lec15/slide-53.png)
![Slide 54](images/lec15/slide-54.png)

</details>
