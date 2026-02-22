# 知识图谱 Knowledge Graph

> 记录知识点之间的联系和依赖关系

---

## CS186 数据库系统

### 核心概念层级

```
数据库系统 Database Systems
│
├── 数据模型 Data Models
│   ├── 关系模型 Relational Model
│   │   └── SQL 查询语言
│   └── NoSQL 模型
│       ├── Document (MongoDB)
│       ├── Key-Value
│       └── Graph
│
├── 存储层 Storage Layer
│   ├── 磁盘 Disk I/O
│   ├── 缓冲池 Buffer Pool
│   ├── 文件组织 File Organization
│   └── 索引结构 Index Structures
│       ├── B+ Tree (主要)
│       ├── Hash Index
│       └── Bitmap Index
│
├── 查询处理 Query Processing
│   ├── 外部排序 External Sorting
│   ├── 哈希 Hashing
│   ├── 连接算法 Join Algorithms
│   │   ├── Nested Loop Join
│   │   ├── Sort-Merge Join
│   │   └── Hash Join
│   └── 查询优化 Query Optimization
│       ├── 代价模型 Cost Model
│       └── 执行计划 Query Plan
│
├── 事务处理 Transaction Processing
│   ├── ACID 特性
│   ├── 并发控制 Concurrency Control
│   │   ├── 锁 Locking (2PL)
│   │   └── 多版本 MVCC
│   └── 恢复 Recovery
│       └── ARIES 算法
│
└── 分布式系统 Distributed Systems
    ├── 并行查询 Parallel Query
    ├── 分布式事务
    │   ├── 2PC 两阶段提交
    │   └── Paxos 共识
    └── MapReduce / Spark
```

---

## 概念关联 Concept Links

### 前置依赖
| 概念 | 需要先学 |
|------|---------|
| B+ Tree | 磁盘 I/O, 二叉搜索树 |
| Query Optimization | SQL, Join Algorithms |
| 2PL | Transactions, ACID |
| ARIES | Logging, Buffer Management |
| 2PC | Transactions, 分布式基础 |

### 跨课程关联
| CS186 概念 | 关联课程/概念 |
|------------|--------------|
| B+ Tree | CS 61B: 树结构, 平衡树 |
| Buffer Pool | CS 61C: 缓存, 内存层级 |
| 并发控制 | CS 162: 操作系统, 锁 |
| 分布式事务 | CS 162: 分布式系统 |
| Hash | CS 61B: 哈希表 |

---

## 重要公式与规则

### I/O 代价计算
```
页面数 = 记录数 / 每页记录数
读取代价 = 页面数 × 磁盘寻道时间
```

### B+ Tree
```
高度 h = ⌈log_d(N)⌉  (d = 扇出, N = 记录数)
搜索代价 = h 次 I/O
```

### Join 代价 (Nested Loop)
```
代价 = |R| + |R| × |S| 页面 I/O
```

---

*随着学习进展，持续更新此图谱*
