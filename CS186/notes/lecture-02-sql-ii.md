# Lecture 2: SQL II - JOIN 与子查询

> 日期: 2026-02-03 | 难度: ⭐⭐⭐ | 状态: ✅ 已完成

## 概要 Summary
多表连接（JOIN）的各种类型、子查询的使用方法，以及 CTE（公共表表达式）。

---

## 核心知识点 Key Concepts

### 1. JOIN 类型概览 / Types of Joins

**中文解释**：
JOIN 用于合并两个或多个表的数据。不同 JOIN 类型决定了如何处理不匹配的行。

**English**：
JOINs combine data from two or more tables. Different JOIN types determine how unmatched rows are handled.

**JOIN 类型对比**：
```
┌─────────────────┬─────────────────────────────────┐
│ JOIN 类型        │ 返回结果                         │
├─────────────────┼─────────────────────────────────┤
│ INNER JOIN      │ 只返回两表都匹配的行              │
│ LEFT OUTER JOIN │ 左表全部 + 右表匹配（不匹配为NULL）│
│ RIGHT OUTER JOIN│ 右表全部 + 左表匹配（不匹配为NULL）│
│ FULL OUTER JOIN │ 两表全部（不匹配为NULL）          │
│ CROSS JOIN      │ 笛卡尔积（所有组合）              │
└─────────────────┴─────────────────────────────────┘
```

**关联知识点**：`[[关系代数]]` `[[Join 算法]]`

---

### 2. INNER JOIN / 内连接

**中文解释**：
内连接只返回两个表中满足连接条件的行。不匹配的行被丢弃。

**English**：
Inner join returns only rows that have matching values in both tables.

**代码示例 Code**：
```sql
-- 显式语法（推荐）
SELECT c.name, e.students
FROM courses c
INNER JOIN enrollment e ON c.num = e.c_num;

-- 隐式语法（旧式写法）
SELECT c.name, e.students
FROM courses c, enrollment e
WHERE c.num = e.c_num;
```

**图示**：
```
courses         enrollment        INNER JOIN 结果
+-----+------+  +------+----+    +------+----+
| num | name |  | c_num| stu|    | name | stu|
+-----+------+  +------+----+    +------+----+
| 186 | DB   |  | 186  | 500|    | DB   | 500|
| 162 | OS   |  | 162  | 400| => | OS   | 400|
| 61A | SICP |  +------+----+    +------+----+
+-----+------+                   (61A 被丢弃)
```

**关联知识点**：`[[Nested Loop Join]]` `[[Hash Join]]`

---

### 3. LEFT / RIGHT / FULL OUTER JOIN / 外连接

**中文解释**：
外连接保留一侧或两侧表的所有行，不匹配的部分用 NULL 填充。

**English**：
Outer joins preserve all rows from one or both tables, filling unmatched columns with NULL.

**代码示例 Code**：
```sql
-- LEFT OUTER JOIN：保留左表所有行
SELECT c.name, e.students
FROM courses c
LEFT OUTER JOIN enrollment e ON c.num = e.c_num;

-- 结果：
-- | name | students |
-- | DB   | 500      |
-- | OS   | 400      |
-- | SICP | NULL     |  ← 左表保留，右表无匹配

-- RIGHT OUTER JOIN：保留右表所有行
SELECT c.name, e.students
FROM courses c
RIGHT OUTER JOIN enrollment e ON c.num = e.c_num;

-- FULL OUTER JOIN：保留两表所有行
SELECT c.name, e.students
FROM courses c
FULL OUTER JOIN enrollment e ON c.num = e.c_num;
```

**关联知识点**：`[[NULL 处理]]` `[[COALESCE]]`

---

### 4. CROSS JOIN / 交叉连接（笛卡尔积）

**中文解释**：
交叉连接返回两表的笛卡尔积，即左表每行与右表每行的所有组合。结果行数 = |A| × |B|。

**English**：
Cross join produces the Cartesian product of two tables. Result size = |A| × |B|.

**代码示例 Code**：
```sql
-- 显式语法
SELECT * FROM A CROSS JOIN B;

-- 隐式语法（不带 WHERE 的多表查询）
SELECT * FROM A, B;
```

**例子 Example**：
```
A (2行)    B (3行)     A CROSS JOIN B (6行)
+---+      +---+       +---+---+
| 1 |      | X |       | 1 | X |
| 2 |      | Y |       | 1 | Y |
+---+      | Z |  =>   | 1 | Z |
           +---+       | 2 | X |
                       | 2 | Y |
                       | 2 | Z |
                       +---+---+
```

**关联知识点**：`[[查询优化]]` `[[代价估计]]`

---

### 5. NATURAL JOIN / 自然连接

**中文解释**：
自然连接自动对两表中同名列进行等值连接，并去除重复列。

**English**：
Natural join automatically joins tables on all columns with the same name.

**代码示例 Code**：
```sql
-- 自动匹配同名列
SELECT * FROM courses NATURAL JOIN enrollment;

-- 等价于（假设 num 是唯一同名列）
SELECT * FROM courses c
INNER JOIN enrollment e ON c.num = e.num;
```

**⚠️ 注意**：自然连接可能产生意外结果，因为它会匹配所有同名列。生产环境建议使用显式 JOIN。

**关联知识点**：`[[INNER JOIN]]`

---

### 6. 表别名 / Table Aliases

**中文解释**：
表别名用于简化查询、区分同名列、以及自连接场景。

**English**：
Table aliases simplify queries, disambiguate column names, and enable self-joins.

**代码示例 Code**：
```sql
-- 简化长表名
SELECT c.name, e.students
FROM courses AS c
INNER JOIN enrollment AS e ON c.num = e.num;

-- 自连接：找出同一门课的所有学生对
SELECT s1.name, s2.name
FROM students s1, students s2
WHERE s1.course = s2.course AND s1.id < s2.id;
```

**关联知识点**：`[[自连接]]`

---

### 7. 子查询 / Subqueries

**中文解释**：
子查询是嵌套在另一个查询中的 SELECT 语句，可出现在 WHERE、FROM、SELECT 子句中。

**English**：
A subquery is a SELECT statement nested inside another query, usable in WHERE, FROM, or SELECT clauses.

**子查询类型**：

**① 标量子查询（返回单值）**：
```sql
SELECT * FROM enrollment
WHERE students > (SELECT AVG(students) FROM enrollment);
```

**② 列子查询（返回一列）配合 IN**：
```sql
SELECT * FROM courses
WHERE num IN (SELECT c_num FROM enrollment WHERE students > 100);
```

**③ FROM 子句中的子查询（派生表）**：
```sql
SELECT * FROM (
    SELECT num, students * 2 AS double_stu
    FROM enrollment
) AS derived_table
WHERE double_stu > 500;
```

**关联知识点**：`[[关联子查询]]` `[[EXISTS]]`

---

### 8. 关联子查询 / Correlated Subqueries

**中文解释**：
关联子查询引用外层查询的列，对外层每一行执行一次子查询。

**English**：
A correlated subquery references columns from the outer query and executes once for each outer row.

**代码示例 Code**：
```sql
-- 找出选课人数高于该课程平均值的记录
SELECT *
FROM enrollment e1
WHERE students > (
    SELECT AVG(students)
    FROM enrollment e2
    WHERE e1.department = e2.department  -- 引用外层的 e1
);
```

**EXISTS 用法**：
```sql
-- 找出有人选的课程
SELECT * FROM courses c
WHERE EXISTS (
    SELECT 1 FROM enrollment e
    WHERE c.num = e.c_num
);
```

**关联知识点**：`[[查询优化]]` `[[执行计划]]`

---

### 9. CTE - 公共表表达式 / Common Table Expressions

**中文解释**：
CTE（WITH 子句）为子查询命名，提高可读性，支持递归查询。

**English**：
CTEs (WITH clause) name subqueries for better readability and enable recursive queries.

**代码示例 Code**：
```sql
-- 使用 CTE 简化复杂查询
WITH large_courses AS (
    SELECT c.num, c.name, e.students
    FROM courses c
    INNER JOIN enrollment e ON c.num = e.c_num
    WHERE e.students > 300
)
SELECT * FROM large_courses
WHERE name LIKE 'CS%';

-- 多个 CTE
WITH
    cte1 AS (SELECT ...),
    cte2 AS (SELECT ... FROM cte1)
SELECT * FROM cte2;
```

**关联知识点**：`[[递归查询]]` `[[可读性]]`

---

## 重点难点 Key Takeaways

- ✅ **INNER JOIN**：只返回匹配行；**OUTER JOIN**：保留一侧/两侧所有行
- ✅ **LEFT JOIN** 保留左表全部，右表不匹配填 NULL
- ✅ **CROSS JOIN** 产生笛卡尔积，行数 = |A| × |B|（注意性能）
- ✅ 子查询可用于 WHERE（条件）、FROM（派生表）、SELECT（计算列）
- ✅ 关联子查询对每个外层行执行一次，可能很慢
- ✅ CTE（WITH）提高查询可读性，推荐使用

## 问题与疑惑 Questions

- [x] INNER JOIN 和 WHERE 过滤的区别？→ 结果相同，但 OUTER JOIN 时必须用 ON
- [x] 什么时候用子查询，什么时候用 JOIN？→ 能用 JOIN 就用 JOIN，通常更高效

---

## Slides 课件

> 共 54 页 | 来源: [lec02-sql-ii.pdf](../materials/slides/lec02-sql-ii.pdf)

<details>
<summary>展开查看全部 Slides（点击展开）</summary>

![Slide 1](images/lec02/slide-01.png)
![Slide 2](images/lec02/slide-02.png)
![Slide 3](images/lec02/slide-03.png)
![Slide 4](images/lec02/slide-04.png)
![Slide 5](images/lec02/slide-05.png)
![Slide 6](images/lec02/slide-06.png)
![Slide 7](images/lec02/slide-07.png)
![Slide 8](images/lec02/slide-08.png)
![Slide 9](images/lec02/slide-09.png)
![Slide 10](images/lec02/slide-10.png)
![Slide 11](images/lec02/slide-11.png)
![Slide 12](images/lec02/slide-12.png)
![Slide 13](images/lec02/slide-13.png)
![Slide 14](images/lec02/slide-14.png)
![Slide 15](images/lec02/slide-15.png)
![Slide 16](images/lec02/slide-16.png)
![Slide 17](images/lec02/slide-17.png)
![Slide 18](images/lec02/slide-18.png)
![Slide 19](images/lec02/slide-19.png)
![Slide 20](images/lec02/slide-20.png)
![Slide 21](images/lec02/slide-21.png)
![Slide 22](images/lec02/slide-22.png)
![Slide 23](images/lec02/slide-23.png)
![Slide 24](images/lec02/slide-24.png)
![Slide 25](images/lec02/slide-25.png)
![Slide 26](images/lec02/slide-26.png)
![Slide 27](images/lec02/slide-27.png)
![Slide 28](images/lec02/slide-28.png)
![Slide 29](images/lec02/slide-29.png)
![Slide 30](images/lec02/slide-30.png)
![Slide 31](images/lec02/slide-31.png)
![Slide 32](images/lec02/slide-32.png)
![Slide 33](images/lec02/slide-33.png)
![Slide 34](images/lec02/slide-34.png)
![Slide 35](images/lec02/slide-35.png)
![Slide 36](images/lec02/slide-36.png)
![Slide 37](images/lec02/slide-37.png)
![Slide 38](images/lec02/slide-38.png)
![Slide 39](images/lec02/slide-39.png)
![Slide 40](images/lec02/slide-40.png)
![Slide 41](images/lec02/slide-41.png)
![Slide 42](images/lec02/slide-42.png)
![Slide 43](images/lec02/slide-43.png)
![Slide 44](images/lec02/slide-44.png)
![Slide 45](images/lec02/slide-45.png)
![Slide 46](images/lec02/slide-46.png)
![Slide 47](images/lec02/slide-47.png)
![Slide 48](images/lec02/slide-48.png)
![Slide 49](images/lec02/slide-49.png)
![Slide 50](images/lec02/slide-50.png)
![Slide 51](images/lec02/slide-51.png)
![Slide 52](images/lec02/slide-52.png)
![Slide 53](images/lec02/slide-53.png)
![Slide 54](images/lec02/slide-54.png)

</details>
