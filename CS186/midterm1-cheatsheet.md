# CS186 Midterm 1 Cheatsheet (Lectures 01-08)

---

## 1. SQL (Lec 1-2)

### Execution Order
```
FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
```

### WHERE vs HAVING
- **WHERE**: filters rows **before** GROUP BY
- **HAVING**: filters groups **after** GROUP BY (can use aggregates)

### Aggregates & NULL
| Function | NULL handling |
|----------|-------------|
| `COUNT(*)` | counts all rows (incl. NULL) |
| `COUNT(col)` | ignores NULL |
| `SUM/AVG/MAX/MIN` | ignore NULL |

- `NULL = NULL` → NULL (not TRUE!)
- Use `IS NULL` / `IS NOT NULL`, never `= NULL`
- Three-valued logic: `TRUE AND NULL = NULL`, `FALSE AND NULL = FALSE`, `TRUE OR NULL = TRUE`, `FALSE OR NULL = NULL`

### JOINs
| Type | Result |
|------|--------|
| INNER JOIN | only matching rows |
| LEFT OUTER | all left + matched right (NULL if no match) |
| RIGHT OUTER | all right + matched left (NULL if no match) |
| FULL OUTER | all rows from both (NULL where no match) |
| CROSS JOIN | Cartesian product, \|A\| × \|B\| rows |

```
  INNER JOIN       LEFT OUTER      RIGHT OUTER      FULL OUTER
  ┌───┬───┐        ┌───┬───┐       ┌───┬───┐        ┌───┬───┐
  │ A │ B │        │ A │ B │       │ A │ B │        │ A │ B │
  │   ┝━━━┥        ┝━━━┿━━━┥       ┝━━━┿━━━┥        ┝━━━┿━━━┥
  │  ╔╧══╗│        │╔══╧══╗│       │╔══╧══╗│        │╔══╧══╗│
  │  ║▓▓▓║│        │║▓▓▓▓▓║│       │║▓▓▓▓▓║│        │║▓▓▓▓▓║│
  │  ╚╤══╝│        │╚══╤══╝│       │╚══╤══╝│        │╚══╤══╝│
  │   ┝━━━┥        ┝━━━┿━━━┥       ┝━━━┿━━━┥        ┝━━━┿━━━┥
  └───┴───┘        └───┴───┘       └───┴───┘        └───┴───┘
   overlap          ALL A            ALL B           ALL A + B
    only          + matched B      + matched A     + NULLs both
```

### Subqueries
- **Scalar**: returns single value — `WHERE x > (SELECT AVG(y) ...)`
- **IN**: `WHERE x IN (SELECT col ...)`
- **EXISTS**: `WHERE EXISTS (SELECT 1 ... WHERE outer.col = inner.col)`
- **Correlated**: references outer query, executes once per outer row

---

## 2. Disk, Files, Pages, Records (Lec 3)

### Storage Hierarchy
```
CPU Cache (~1ns, KB) → RAM (~100ns, GB) → SSD (~0.1ms, TB) → HDD (~5ms, TB)
```
**Disk I/O is the bottleneck.** DB reads/writes in units of **pages** (4KB-64KB).

### Disk I/O Cost
| Step | Time |
|------|------|
| Seek Time | 2-3 ms |
| Rotational Delay | 0-4 ms |
| Transfer Time | ~0.25 ms/page |

**Sequential I/O is 10-100x faster than random I/O.**

### File Organization
- **Heap File**: unordered, insert O(1), search O(N)
- **Sorted File**: sorted by key, search O(log N), insert O(N)

### Heap File Implementation
- **Linked List**: header → full pages / free pages chains. Slow to find space.
- **Page Directory** (better): header page stores (page ptr, free bytes) for each data page. 1 I/O to see N pages' free info.

### Page Layout
**Fixed-Length Records**:
- Packed: RID = (pageId, record#). Delete shifts records → **RID unstable** (bad)
- **Bitmap** (preferred): RID = (pageId, slotId). Delete flips bit → **RID stable**

**Variable-Length Records — Slotted Page**:
```
┌─────────────────────────────────────────────────────────┐
│ Rec1 │ Rec2 │ Rec3 │  ···free space···  │S3│S2│S1│N│FS│
│ ──────────────────→                      ←────────────  │
└─────────────────────────────────────────────────────────┘
  Records grow →                       ← Slot Dir grows
                                       N = # slots
                                       FS = free space ptr
                                       Sᵢ = (offset, len)
```
- Slot directory: (offset, length) per record
- RID = (pageId, slot#) — stable even after compaction
- Delete: set slot pointer to null. Compaction updates pointers only.

### Record Layout
- Fixed fields: arithmetic offset → O(1) access
- Variable fields: **header with pointers** to end of each var-length field
  - Fixed fields first, then variable fields → O(1) access to any field

### Record ID (RID)
- = (PageID, Slot#)
- Unique internal address for any record

---

## 3. Cost Model (Lec 4)

### Variables
| Var | Meaning |
|-----|---------|
| **B** | # data pages in file |
| **R** | # records per page |
| **D** | avg time for 1 disk I/O |

### Heap File vs Sorted File I/O Costs

| Operation | Heap File | Sorted File |
|-----------|-----------|-------------|
| **Scan** | B | B |
| **Equality** | B/2 | log₂(B) |
| **Range** | B | log₂(B) + pages |
| **Insert** | 2 | log₂(B) + B |
| **Delete** | B/2 + 1 | log₂(B) + B |

(All × D for time. Assumes single match for equality, packed sorted file.)

**Key insight**: No winner in all ops. Heap: write fast, read slow. Sorted: read fast, write slow.

---

## 4. B+ Tree (Lec 5)

### Structure
- **Interior nodes**: keys + pointers (routing only, no data)
- **Leaf nodes**: data entries (key, recordId), linked as **doubly-linked list**
- All data lives at leaf level
- Height = **log_F(N)** where F = fanout, N = # records

```
                    ┌─────────┐
                    │  17 │35 │          ← Interior (routing only)
                    └──┬──┬──┬┘
               <17 ┌──┘  │  └──┐ ≥35
                   ▼     ▼     ▼
              ┌──────┐┌──────┐┌──────┐
              │2│5│12││17│20 ││35│38 │  ← Leaf (actual data entries)
              └──┬───┘└──┬───┘└──────┘
                 ╰──────►╰──────►       ← Linked list for range scans
```

### Routing Rule
```
P₀ | K₁ | P₁ | K₂ | P₂ | ...
```
- P₀ → keys < K₁
- Pᵢ → keys where Kᵢ ≤ key < Kᵢ₊₁

### Occupancy Invariant (order = d)
| | Min entries | Max entries |
|---|---|---|
| Non-root node | d | 2d |
| Root node | 1 | 2d |

Guarantees: balanced tree, ≥50% space utilization.

### Search
- **Equality**: root → leaf = **log_F(N)** I/Os
- **Range**: find start leaf + follow next ptrs = **log_F(N) + matched pages**

### Insert
1. Find correct leaf
2. If space → insert in sorted order
3. If leaf full (2d entries) → **Leaf Split**:
   - Left: first d entries, Right: last d+1 entries
   - **Copy Up**: right leaf's first key → parent (copy, not move! leaf has data)
4. If parent full → **Interior Split**:
   - **Push Up**: middle key → grandparent (move, not copy! interior keys are just guides)
5. If root splits → new root created, tree grows **one level taller** (bottom-up growth)

```
LEAF SPLIT (Copy Up) — key stays in leaf AND goes to parent:

  Before: Leaf [1|2|3|4] full, insert 5 (d=2)
  After:
              ┌──[3]──┐          ← 3 COPIED up
              ▼       ▼
          [1│2]    [3│4│5]       ← 3 still in right leaf!

INTERIOR SPLIT (Push Up) — key moves out, NOT kept:

  Before: Interior [10|20|30|40] full, child pushes 25 (d=2)
  After:
              ┌──[30]──┐         ← 30 PUSHED up (removed from below)
              ▼        ▼
          [10│20│25] [40]        ← 30 is gone from interior!
```

### Copy Up vs Push Up
| | Copy Up (leaf split) | Push Up (interior split) |
|---|---|---|
| Operation | **copy** key to parent | **move** key to parent |
| Why | leaf stores data, can't lose it | interior stores guides, safe to move |
| Result | key in both leaf AND parent | key only in parent |

### Delete (simplified)
- Find leaf, remove entry, done. No merge/redistribute in this course.

### Bulk Loading
1. Sort all data by search key
2. Fill leaves left-to-right to desired fill factor
3. Build interior nodes bottom-up

Better than repeated inserts: sequential I/O, controllable fill factor, fewer total I/Os.

---

## 5. Index Extensions & Costs (Lec 6)

### Index Storage Alternatives
| Alt | Leaf stores | Notes |
|-----|------------|-------|
| **Alt 1 (By Value)** | full data record | Index IS the data file. Max 1 per table |
| **Alt 2 (By Reference)** | (key, recordId) | Most common. Need extra I/O to fetch record |
| **Alt 3 (By List)** | (key, [recordId list]) | Saves space for dup keys, variable-length |

### Clustered vs Unclustered
| | Clustered | Unclustered |
|---|---|---|
| Data order | ≈ index key order | unrelated to index order |
| Range scan | **sequential I/O** (fast) | **random I/O** (slow) |
| Per table | **max 1** | unlimited |
| Fill factor | 2/3 (leaves) | N/A |

```
CLUSTERED (data ≈ index order):        UNCLUSTERED (data unrelated):

Index:  [1│2│3│4│5│6│7│8]              Index:  [1│2│3│4│5│6│7│8]
         │ │ │ │                                │ │ │ │
         ▼ ▼ ▼ ▼                                ▼ ▼ ▼ ▼
Data:  [1,2,3│4,5,6│7,8,9]            Data:  [4,1,8│6,2,7│3,9,5]
        ──────────────────→                     ↗  ↙   ↘  ↗
        sequential I/O (fast)                  random I/O (slow!)
        range 1-4 = 2 pages                    range 1-4 = up to 4 pages
```

**Clustered range scan**: read contiguous pages.
**Unclustered range scan**: each record may need 1 random I/O → can be worse than full scan!

### Composite Search Key
- Index on (A, B, C) → sorted lexicographically
- **Leftmost Prefix Rule**: can use index for:
  - `WHERE A = ?` ✅
  - `WHERE A = ? AND B = ?` ✅
  - `WHERE A = ? AND B = ? AND C = ?` ✅
  - `WHERE B = ?` ❌
  - `WHERE C = ?` ❌
  - `WHERE A = ? AND C = ?` → only A part ⚠️

### Extended Cost Model Variables
| Var | Meaning |
|-----|---------|
| **F** | Fanout of B+ Tree interior nodes |
| **E** | Entries per leaf node |

Tree height ≈ **log_F(1.5B)** for Clustered Alt 1 (2/3 fill factor)

### Big-O Comparison (all file organizations)

| Operation | Heap | Sorted | Clustered B+ Tree |
|-----------|------|--------|--------------------|
| **Scan** | B | B | 3/2 · B |
| **Equality** | B/2 | log₂(B) | log_F(1.5B) + 1 |
| **Range** | B | log₂(B) + pages | log_F(1.5B) + pages |
| **Insert** | 2 | log₂(B) + B | log_F(1.5B) + 4 |
| **Delete** | B/2 + 1 | log₂(B) + B | log_F(1.5B) + 4 |

(All in I/O count. × D for time.)

**Clustered B+ Tree wins overall** — log_F base is huge (F=200-2000), so 3-4 levels index billions of records.

### Selectivity Rule
Unclustered index only useful when **selectivity < ~1%**. Otherwise full table scan (sequential I/O) beats random I/O from unclustered index.

**1 random I/O ≈ 100 sequential I/Os** on HDD.

---

## 6. K-d Tree / Spatial Indexes (Lec 7)

### Why K-d Tree?
B+ Tree indexes 1 dimension. For multi-dimensional data (2D points), need K-d tree.

### Structure
- Balanced binary tree
- Alternates splitting dimension: x → y → x → y → ...
- Split at **median** → balanced, height = **log₂(n)**

### Operations & Costs (Alt 2)

| Operation | Cost (I/Os) |
|-----------|-------------|
| Equality | log₂(B·R) + 2 |
| Range | (log₂(B·R) + 1) · #pages |
| Insert | log₂(B·R) + 4 |
| Delete | log₂(B·R) + 4 |

### Range Search Algorithm
```python
def search(node, rect):
    if leaf: check if point in rect
    elif splits by x:
        if rect.x_start <= node.x: search(left)
        if rect.x_end >= node.x: search(right)
    # similar for y
```
Prune subtrees that can't overlap query rectangle.

### Nearest Neighbor Search
1. Descend to leaf containing query point P
2. Track **best so far** (closest point found)
3. **Backtrack** up tree, check sibling subtrees
4. **Prune**: if dist(P, best) < distance to splitting plane → skip subtree
5. Average: O(log n), worst: O(n)

**Common mistake**: only searching the subtree where P would be inserted is WRONG — nearest neighbor may be in a different subtree.

---

## 7. Buffer Management (Lec 8)

### Buffer Pool
- RAM divided into **frames**, each holds one page
- **Hash table**: PageId → FrameId (fast lookup)

### Metadata per frame
| Field | Meaning |
|-------|---------|
| **Dirty Bit** | page modified in memory? Must write back before eviction |
| **Pin Count** | # current users. Pin > 0 → **cannot evict** |

### Page Request Flow
1. Page in pool → return it (cache hit)
2. Page not in pool (cache miss):
   a. Find unpinned frame (pin count = 0)
   b. If dirty → write to disk first
   c. Read requested page into frame
3. Pin page, return address

### Replacement Policies

**LRU (Least Recently Used)**:
- Evict the frame with **oldest last-unpin time** (among unpinned)
- Good for: random access, temporal locality
- Bad for: repeated sequential scan → **sequential flooding** (0% hit rate when pages > frames)

**Clock (LRU approximation)**:
- Each frame has **ref bit**; clock hand sweeps circularly
- On replacement:
  1. Pinned → skip
  2. Unpinned, ref=1 → **clear ref bit**, skip (second chance)
  3. Unpinned, ref=0 → **evict!**
- After loading: set ref=1, pin, advance hand

```
            ┌───┐
        ┌───┤r=1├───┐
    ┌───┤   └───┘   ├───┐
    │r=0│            │r=1│
    └─┬─┘   Clock   └───┘
      │       Hand
      ▼     ──►
  ╔═══╗              ┌───┐
  ║r=0║ ← EVICT!     │pin│ ← skip
  ╚═══╝              └───┘
    └───┐            ┌───┘
        └───┤r=1├───┘
            └───┘
            clear→r=0
```

**MRU (Most Recently Used)**:
- Evict the **most recently used** unpinned frame (opposite of LRU)
- Good for: repeated sequential scans (avoids sequential flooding)
- Example: 7 pages, 6 frames — LRU: 0% hits, MRU: ~53% hits

### Sequential Flooding
When working set = buffer size + 1, LRU always evicts the **next needed page** → 0% cache hits. MRU fixes this by keeping early pages cached.

### Policy Selection
| Access Pattern | Best Policy |
|---------------|-------------|
| Random / hot-cold pages | LRU / Clock |
| Repeated sequential scan | MRU |

**DBMS manages its own buffer** (not OS) — knows access patterns, can prefetch, choose policy per operation.

---

## Quick Reference: Complete Cost Table

| Op | Heap | Sorted | Clustered B+ Tree | K-d Tree (Alt 2) |
|----|------|--------|--------------------|-------------------|
| Scan | B | B | 3/2·B | B |
| Eq. | B/2 | log₂B | log_F(1.5B)+1 | log₂(BR)+2 |
| Range | B | log₂B+p | log_F(1.5B)+p | (log₂(BR)+1)·p |
| Insert | 2 | log₂B+B | log_F(1.5B)+4 | log₂(BR)+4 |
| Delete | B/2+1 | log₂B+B | log_F(1.5B)+4 | log₂(BR)+4 |

*p = # matching pages. All values are I/O counts (× D for time).*
*B = data pages, R = records/page, F = B+ tree fanout.*
*I/O counts on exams must be **integers** (use ceiling).*
