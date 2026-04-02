# CS186 Midterm 2 Cheatsheet

> Covers all topics through Transactions & Concurrency. **Emphasis on post-MT1 content.**
> Remember: All IOs must be integers (ceiling). 1 KB = 1024 bytes (powers of 2).

---

## SHEET 1 — SIDE A: Sorting, Hashing, Joins

### External Merge Sort

**Variables**: N = # pages of data, B = # buffer pages

| Phase | What happens | # Runs produced |
|-------|-------------|-----------------|
| **Pass 0 (Conquer)** | Read B pages, sort in-memory, write out | ⌈N/B⌉ runs of B pages each |
| **Pass 1, 2, ... (Merge)** | Merge B-1 runs at a time (B-1 input + 1 output) | Reduces by factor of B-1 each pass |

**Formulas**:
- **# Passes** = 1 + ⌈log_{B-1}(⌈N/B⌉)⌉
- **Total I/O** = 2N × (# passes)
- **2-pass requirement**: N ≤ B(B-1) ≈ B² → need B ≥ √N for 2 passes

**Two-way sort (B=3 strawman)**: # passes = 1 + ⌈log₂(N)⌉, cost = 2N × passes

---

### External Hashing

**Goal**: Group matching records together (not full sort). For DISTINCT, GROUP BY.

| Phase | What happens | I/O |
|-------|-------------|-----|
| **Divide (Partition)** | Hash h_p into B-1 partitions (1 input + B-1 output buffers) | Read N + Write N = 2N |
| **Conquer (ReHash)** | Read each partition, build in-memory hash table with h_r (different from h_p!), write out | Read N + Write N = 2N |

**Total I/O** ≈ **4N**

**Key**: h_p ≠ h_r (must use different hash functions!)
- h_p: assigns records to partitions
- h_r: within a partition, groups same-value records into contiguous buckets

**Memory requirement**: Each partition ≤ B pages → N/(B-1) ≤ B → N ≤ B(B-1) ≈ B²

---

### Join Algorithms — Cost Summary

**Notation**: [R] = pages of R, |R| = tuples of R, p_R = tuples/page, B = buffer pages

| Algorithm | Cost (I/Os) | Conditions |
|-----------|------------|------------|
| **Simple NLJ** | [R] + \|R\| × [S] | Any θ. Per-tuple granularity |
| **Page NLJ (PNLJ)** | [R] + [R] × [S] | Any θ. 3 buffer pages |
| **Block NLJ (BNLJ)** | [R] + ⌈[R]/(B-2)⌉ × [S] | Any θ. Uses B pages |
| **Index NLJ (INLJ)** | [R] + \|R\| × (index lookup cost) | Equi-join. Index on S's join col |
| **Sort-Merge Join** | Sort(R) + Sort(S) + [R] + [S] | Equi-join. Output is sorted! |
| **Grace Hash Join** | 3 × ([R] + [S]) | Equi-join. Smaller relation fits after partitioning |

**Important Notes**:
- **Put smaller relation as outer** in NLJ variants
- **BNLJ**: chunk size = B-2 pages (1 for inner, 1 for output)
- **INLJ index lookup cost**:
  - Clustered: ≈ height + (matching pages)
  - Unclustered: ≈ height + (matching tuples) — can be worse than scan!
- **SMJ best case** (2-pass sort): 4[R] + 4[S] + [R] + [S] = 5([R]+[S])
  - Requires B > √(max([R],[S]))
- **Grace Hash Join**: partition phase = 2([R]+[S]), build+probe = [R]+[S]
  - Requires each partition of smaller relation fits in B-2 pages

### Sort-Merge Join — Merge Phase

Uses **mark pointer** technique:
- r < s → advance r
- r > s → advance s
- r == s → set mark = s, emit ⟨r,s⟩, advance s
- r ≠ s (block ends) → reset s to mark, advance r, clear mark

Cross-product within matching groups (e.g., 2 R × 3 S = 6 output tuples for same key).

### Grace Hash Join Details

**Phase 1 (Partition)**: hash h_p on join key → B-1 partitions for each of R and S
**Phase 2 (Build & Probe)**: for each partition i:
- Build: load R_i into in-memory hash table (h_r, different from h_p!)
- Probe: stream S_i through, find matches

**Requirement**: smaller relation's largest partition ≤ B-2 pages
**Sensitive to data skew** (unlike sort-merge)

### Hash vs Sort-Merge Comparison

| | Sort-Merge | Hash |
|---|---|---|
| Input already sorted | Advantage | — |
| Output needs sorting | Advantage | — |
| Data skew / bad hash | Not sensitive | Sensitive |
| # passes depends on | Both relations | Smaller relation |

---

## SHEET 1 — SIDE B: Iterators, Relational Algebra, Query Optimization I

### Iterator Interface

```
setup(inputs)  →  init(args)  →  next() [repeated]  →  close()
```
- **Pull-based** model: caller pulls tuples from root
- Composable: any iterator can feed any other
- Enables **pipelining** (no materialization of intermediate results)

### Relational Algebra Operators

| Operator | Symbol | SQL equivalent |
|----------|--------|---------------|
| Selection | σ_condition(R) | WHERE |
| Projection | π_cols(R) | SELECT cols |
| Join | R ⋈_θ S | JOIN ON θ |
| Cross Product | R × S | CROSS JOIN |
| Union | R ∪ S | UNION |
| Difference | R - S | EXCEPT |
| Intersection | R ∩ S | INTERSECT |
| Rename | ρ | AS |
| Group By / Agg | γ | GROUP BY + aggregate |

### Equivalence Rules

- **Selection cascade**: σ(c1∧c2)(R) ≡ σ_c1(σ_c2(R))
- **Selection commute**: σ_c1(σ_c2(R)) ≡ σ_c2(σ_c1(R))
- **Projection cascade**: π_a1(R) ≡ π_a1(π_{a1,...,an}(R)) (keep needed cols)
- **Join/× associative**: (R × S) × T ≡ R × (S × T)
- **Join/× commutative**: R × S ≡ S × R
- **⚠ Rearranging joins can create cross-products!** E.g., R(a,z), S(a,b), T(b,y): moving T next to R without shared predicate → R × T

### Query Optimization Heuristics (Plan Space Pruning)

1. **Selection pushdown**: Apply σ as early as possible (essentially free, shrinks intermediate results)
   - ⚠ Pushing σ into **inner loop of NLJ does NOT save I/Os** (still scan full inner each time)
   - But pushing σ to **outer** DOES help (fewer outer iterations)
2. **Projection pushdown**: Keep only needed columns → smaller tuples → fewer pages
3. **Avoid Cartesian products**: Prefer theta-joins over cross-products
4. **Left-deep trees only** (System R): right child always base table → enables pipelining

### Physical Equivalences

| Category | Options |
|----------|---------|
| Base table access | Heap scan, Index scan (clustered/unclustered) |
| Equi-joins | BNLJ, INLJ, Sort-Merge, Grace Hash |
| Non-equi-joins | BNLJ only |

### Motivating Example (Reserves/Sailors Query)

Reserves: 1000 pages, 100 tuples/page. Sailors: 500 pages, 80 tuples/page. B=5.
```sql
SELECT S.sname FROM R, S WHERE R.sid=S.sid AND R.bid=100 AND S.rating>5
```

| # | Plan | Cost |
|---|------|------|
| 1 | Basic Page NLJ | 500,500 |
| 2 | σ pushdown (outer only) | 250,500 |
| 3 | σ pushdown (both — inner doesn't help!) | 250,500 |
| 4 | Swap join order (R outer, more selective) | 6,000 |
| 5 | Materialize inner | 4,250 |
| 6 | Reorder + materialize | 4,010 |
| 7 | Sort-Merge Join | 3,540 |
| 8 | Block NLJ + materialize | 2,350 |
| 9 | Projection cascade + BNLJ | 1,500 |
| 10 | Index NLJ | **1,010** |

**500× difference** between worst and best plan!

---

## SHEET 2 — SIDE A: Query Optimization II (Cost Estimation & Search)

### Selectivity (Reduction Factor)

sel = |output| / |input|, always between 0 and 1.

| Predicate | Selectivity |
|-----------|------------|
| col = value | 1 / NKeys(col) |
| col > value | (High(col) - value) / (High(col) - Low(col) + 1) |
| col < value | (value - Low(col)) / (High(col) - Low(col) + 1) |
| col1 = col2 (join) | 1 / MAX(NKeys(col1), NKeys(col2)) |
| No info available | 1/10 (magic number!) |

**Result cardinality** = max_tuples × ∏(selectivities)

**Compound predicates** (Independence Assumption):
- AND: sel(p1 ∧ p2) = sel(p1) × sel(p2)
- OR: sel(p1 ∨ p2) = sel(p1) + sel(p2) - sel(p1) × sel(p2)
- NOT: sel(¬p) = 1 - sel(p)

**Join is NOT special**: R ⋈_p S ≡ σ_p(R × S)
- |R ⋈_p S| = sel(p) × |R| × |S|
- For R ⋈_p σ_q(S): result = sel(p) × sel(q) × |R| × |S|

### Histograms

- **Equiwidth**: equal value ranges per bucket
- **Equidepth**: equal record counts per bucket (preferred; 10-bucket = deciles)
- Two assumptions: **Uniformity** (within each bin) + **Independence** (between columns)

### Catalog Statistics

| Stat | Meaning |
|------|---------|
| NTuples(R) | # tuples in R |
| NPages(R) | # pages in R |
| Low(col), High(col) | min/max values |
| NKeys(col) | # distinct values |
| IHeight(I) | index height |
| INPages(I) | # index pages |

### Single-Table Access Cost

| Access Method | Cost |
|---------------|------|
| Sequential scan | NPages(R) |
| Primary key B+ tree | Height(I) + 1 |
| Clustered index match | (NPages(I) + NPages(R)) × selectivity |
| Unclustered index match | (NPages(I) + NTuples(R)) × selectivity |

**⚠ Unclustered index can be WORSE than full scan for low-selectivity queries!**

### System R Dynamic Programming Search

**Principle of Optimality**: best overall plan = best sub-plans composed.

**Algorithm**:
- **Pass 1**: Best plan(s) for each single table (all access methods)
- **Pass 2**: For each pair, combine Pass 1 plans × join methods
- **Pass i**: Combine (i-1)-table plans with single table
- **Pass N**: Final plan + GROUP BY/ORDER BY

**Key**: Retain cheapest plan per (subset, **interesting order**) — not just overall cheapest!

**Interesting orders**: sort orders useful for downstream ORDER BY, GROUP BY, or future merge joins.

**Left-deep trees only**: right child = base table. Enables pipelining. Avoids Cartesian products.

### Physical Properties

| Property | Produced by | Required by | Preserved by |
|----------|-------------|-------------|--------------|
| Sort order | Index scan, Sort | Merge Join | Merge Join, INLJ (outer) |
| Hash grouping | Hash | Hash Join | — |

---

## SHEET 2 — SIDE B: Transactions, Concurrency Control, Recovery

### ACID Properties

| Property | Meaning | Enforced by |
|----------|---------|-------------|
| **Atomicity** | All-or-nothing | Recovery Manager (UNDO log) |
| **Consistency** | Integrity constraints maintained | App + DBMS constraints |
| **Isolation** | As-if-serial execution | Concurrency Control (locks) |
| **Durability** | Committed = permanent | Recovery Manager (REDO log) |

### Concurrency Anomalies

1. **Dirty Read**: read uncommitted data from another txn
2. **Unrepeatable Read**: same read returns different values
3. **Lost Update**: concurrent writes overwrite each other
4. **Inconsistent Read**: read partial updates

### Conflicting Operations

Two ops conflict iff ALL three hold:
1. **Different transactions**
2. **Same data object**
3. **At least one is a WRITE**

| | R(A) | W(A) |
|---|---|---|
| R(A) | No conflict | **Conflict** |
| W(A) | **Conflict** | **Conflict** |

### Conflict Serializability

Schedule is **conflict serializable** ↔ **dependency graph is acyclic**

**Dependency Graph Construction**:
1. Node for each transaction
2. Edge Ti → Tj if Ti has an operation **before** a conflicting operation of Tj
3. **Acyclic** → conflict serializable. Topological sort gives equivalent serial order.
4. **Cycle** → NOT conflict serializable

**Hierarchy**: Serial ⊂ Conflict Serializable ⊂ View Serializable ⊂ All Serializable

**View Serializability**: allows blind writes, but NP-complete to check → not used in practice.

### Locking Protocols

**2PL (Two-Phase Locking)**:
- **Growing phase**: acquire locks only (no releases)
- **Shrinking phase**: release locks only (no acquires)
- **Guarantees**: conflict serializability
- **Problem**: allows dirty reads → non-recoverable schedules

**Strict 2PL** (most common in practice):
- Hold ALL locks until COMMIT or ABORT
- **Guarantees**: conflict serializability + recoverability (no dirty reads)
- **No cascading aborts**

### Lock Modes: S (Shared) and X (Exclusive)

- **S lock**: for READ. Multiple S locks can coexist.
- **X lock**: for WRITE. Exclusive — no other lock allowed.

| Req \ Held | **S** | **X** |
|------------|:-----:|:-----:|
| **S** | ✅ | ❌ |
| **X** | ❌ | ❌ |

### Deadlock Handling

**Deadlock**: cycle in waits-for graph. Three strategies:

1. **Prevention**: resource ordering (impractical for DBs)
2. **Avoidance** (priority by age — older = higher priority):
   - **Wait-Die**: older waits, younger dies (aborts)
   - **Wound-Wait**: older wounds (aborts) younger, younger waits
   - Restarted txns keep original timestamp → no starvation
3. **Detection** (most common): maintain **waits-for graph**, detect cycles, abort victim

### Intent Locks (Multiple Granularity)

Hierarchy: Database → Table → Page → Tuple

- **IS**: intend to S-lock a descendant
- **IX**: intend to X-lock a descendant
- **SIX**: S on this node + IX below (read all, write some)

**Protocol**: Lock top-down (root→leaf), unlock bottom-up (leaf→root)
- To get S or IS: parent must have IS or IX
- To get X or IX: parent must have IX or SIX

**Compatibility Matrix**:

| Req \ Held | IS | IX | S | SIX | X |
|------------|:--:|:--:|:-:|:---:|:-:|
| **IS**     | ✅ | ✅ | ✅ | ✅ | ❌ |
| **IX**     | ✅ | ✅ | ❌ | ❌ | ❌ |
| **S**      | ✅ | ❌ | ✅ | ❌ | ❌ |
| **SIX**    | ✅ | ❌ | ❌ | ❌ | ❌ |
| **X**      | ❌ | ❌ | ❌ | ❌ | ❌ |

**Tip**: X conflicts with everything. IS compatible with everything except X. SIX only compatible with IS.

### Phantom Problem

Locking existing tuples doesn't prevent INSERTs of new qualifying tuples.
**Solutions**: table locks (simple, low concurrency), **index locks** (practical, lock B+ tree ranges), predicate locks (precise but expensive).

### Recovery: STEAL/FORCE Matrix

```
                 STEAL                    NO-STEAL
              (need UNDO)              (no UNDO needed)
         ┌────────────────────┬────────────────────┐
 FORCE   │  UNDO only         │  No logging needed  │
(no REDO)│  (Undo Logging)    │  (trivial but       │
         │                    │   impractical)       │
         ├────────────────────┼────────────────────┤
NO-FORCE │  UNDO + REDO       │  REDO only           │
(need    │  (WAL / ARIES)     │  (Redo Logging)      │
 REDO)   │  ★ BEST PRACTICE   │                      │
         └────────────────────┴────────────────────┘
```

### Primitive Operations

| Op | From → To | Description |
|----|-----------|-------------|
| READ(X) | Buffer → Txn var | Read from memory |
| WRITE(X) | Txn var → Buffer | Write to memory |
| FETCH(X) | Disk → Buffer | Load page to memory |
| FLUSH(X) | Buffer → Disk | Write page to disk |

**Crash wipes memory. Only FLUSH-ed data survives.**

### UNDO Logging (FORCE + STEAL)

- Log stores **OLD values**: `<T, X, old_value>`
- **Rule U1**: FLUSH(log record) before FLUSH(data page)
- **Rule U2**: FLUSH(all dirty pages) before FLUSH(COMMIT record)
- **Order**: Log update → Flush data → Log COMMIT

**Recovery**: scan log **BACKWARD**
- If no `<COMMIT T>`: undo all of T's writes (restore old values)
- Write `<ABORT T>` for uncommitted txns
- Idempotent: setting X = old_val is safe to repeat

### REDO Logging (NO-FORCE + NO-STEAL)

- Log stores **NEW values**: `<T, X, new_value>`
- **Rule R1**: FLUSH(log record) AND FLUSH(COMMIT record) before FLUSH(data page)
- **Order**: Log update → Log COMMIT → Flush data

**Recovery**: scan log **FORWARD**
- If `<COMMIT T>` exists: redo all of T's writes (apply new values)
- Write `<ABORT T>` for uncommitted txns
- Idempotent: setting X = new_val is safe to repeat

### UNDO vs REDO Comparison

| | UNDO | REDO |
|---|------|------|
| Buffer policy | FORCE + STEAL | NO-FORCE + NO-STEAL |
| Log records | Old value | New value |
| Data flush | Before COMMIT | After COMMIT |
| Commit speed | Slow (flush all pages) | Fast (flush log only) |
| Memory pressure | Low (can evict freely) | High (pin until commit) |
| Recovery scan | Backward (undo uncommitted) | Forward (redo committed) |

**WAL/ARIES** (STEAL + NO-FORCE): logs BOTH old and new values → needs both UNDO and REDO.

---

## Pre-MT1 Quick Reference (may still appear)

### SQL Execution Order
```
FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
```

### NULL: `NULL = NULL` → NULL. Use `IS NULL`. COUNT(*) counts NULLs, COUNT(col) doesn't.

### Cost Model: B = pages, R = records/page, D = avg I/O time

| Op | Heap | Sorted | Clustered B+ |
|----|------|--------|-------------|
| Scan | B | B | 3/2·B |
| Equality | B/2 | log₂B | log_F(1.5B)+1 |
| Range | B | log₂B+p | log_F(1.5B)+p |
| Insert | 2 | log₂B+B | log_F(1.5B)+4 |
| Delete | B/2+1 | log₂B+B | log_F(1.5B)+4 |

### B+ Tree: Leaf split = **Copy Up** (key stays in leaf). Interior split = **Push Up** (key moves up).
### Occupancy: non-root min d, max 2d entries. Root: min 1.
### Clustered vs Unclustered: only 1 clustered index per table. Unclustered only useful at <1% selectivity.
### Buffer: LRU (good for random), MRU (good for repeated sequential scan), Clock (LRU approx with ref bits).
### Sequential flooding: LRU fails when working set = buffer + 1. MRU fixes it.
