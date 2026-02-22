# CS 186: Introduction to Database Systems

> UC Berkeley | Spring 2026
> 数据库系统导论

## 课程信息 Course Info

| 项目 | 内容 |
|------|------|
| **官网** | https://cs186berkeley.net/ |
| **笔记** | https://cs186berkeley.net/notes/ |
| **难度** | 中等偏上 |
| **前置** | CS 61B (数据结构), CS 61C (计算机架构) |

---

## 学习目标 Learning Objectives

完成本课程后，你将能够：
- [x] 编写复杂的 SQL 查询
- [x] 理解数据库存储结构（磁盘、缓冲区、文件）
- [ ] 实现 B+ 树索引
- [ ] 优化查询执行计划
- [ ] 理解事务的 ACID 特性
- [ ] 掌握并发控制和恢复机制
- [ ] 了解分布式数据库和 NoSQL 系统

---

## 课程大纲 Syllabus

### Module 1: SQL 基础 ✅
| Lecture | 主题 | 状态 |
|---------|------|------|
| 1 | SQL I - 基本查询 | ✅ |
| 2 | SQL II - 高级查询 | ✅ |

### Module 2: 存储与索引
| Lecture | 主题 | 状态 |
|---------|------|------|
| 3 | Disks, Buffers, Files - 磁盘与文件管理 | ✅ |
| 4 | B+ Trees I - B+树基础 | ⬜ |
| 5 | B+ Trees II - B+树进阶 | ⬜ |
| 6 | Indices - 索引 | ⬜ |
| 7 | Buffer Management - 缓冲区管理 | ⬜ |

### Module 3: 查询处理
| Lecture | 主题 | 状态 |
|---------|------|------|
| 8 | Sorting - 外部排序 | ⬜ |
| 9 | Hashing - 哈希 | ⬜ |
| 10 | Joins I - 连接算法 | ⬜ |
| 11 | Joins II - 连接优化 | ⬜ |
| 12 | Query Optimization I - 查询优化 | ⬜ |
| 13 | Query Optimization II - 代价估计 | ⬜ |

### Module 4: 事务与并发
| Lecture | 主题 | 状态 |
|---------|------|------|
| 14 | Transactions & Concurrency I - 事务基础 | ⬜ |
| 15 | Transactions & Concurrency II - 并发控制 | ⬜ |
| 16 | Transactions & Concurrency III - 锁协议 | ⬜ |

### Module 5: 恢复
| Lecture | 主题 | 状态 |
|---------|------|------|
| 17 | Recovery I - 日志与恢复 | ⬜ |
| 18 | Recovery II - ARIES 算法 | ⬜ |

### Module 6: 分布式系统
| Lecture | 主题 | 状态 |
|---------|------|------|
| 19 | Parallel Query Processing - 并行查询 | ⬜ |
| 20 | Distributed Transactions - 分布式事务 | ⬜ |
| 21 | 2PC - 两阶段提交 | ⬜ |
| 22 | Paxos - 共识算法 | ⬜ |

### Module 7: NoSQL
| Lecture | 主题 | 状态 |
|---------|------|------|
| 23 | NoSQL - Data Models | ⬜ |
| 24 | NoSQL - MongoDB | ⬜ |
| 25 | MapReduce | ⬜ |
| 26 | Spark | ⬜ |

---

## 项目 Projects

| # | 项目名称 | 主题 | 状态 |
|---|---------|------|------|
| 1 | SQL | 编写 SQL 查询 | ⬜ |
| 2 | B+ Trees | 实现 B+ 树 | ⬜ |
| 3 | Joins & Query Optimization | 实现连接算法 | ⬜ |
| 4 | Concurrency | 实现锁机制 | ⬜ |
| 5 | Recovery | 实现 ARIES | ⬜ |
| 6 | NoSQL | NoSQL 应用 | ⬜ |

---

## 资源链接 Resources

- [课程笔记 Notes](https://cs186berkeley.net/notes/)
- [Join 动画演示](https://cs186berkeley.net/) (Join Animations)
- [数据库系统概念 (教材)](https://www.db-book.com/)

---

## 文件夹结构

```
CS186/
├── README.md           ← 你在这里
├── materials/
│   ├── slides/         # 课件 PDF
│   ├── transcripts/    # 视频字幕
│   └── readings/       # 补充阅读
├── notes/              # 学习笔记
├── code/
│   ├── examples/       # 代码示例
│   └── exercises/      # 练习题
├── quizzes/            # 测验题目
└── projects/           # 项目代码
```
