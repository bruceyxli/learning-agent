# Lecture 1: SQL I - 基础查询

> 日期: 2026-02-03 | 难度: ⭐⭐ | 状态: ✅ 已完成

## 概要 Summary
SQL 基础查询语法，包括 SELECT、WHERE、GROUP BY、聚合函数和 NULL 处理。

---

## 核心知识点 Key Concepts

### 1. 关系模型基础术语 / Relational Model Terminology

**中文解释**：
关系数据库用表（Table）存储数据，每个表由行（Row）和列（Column）组成。

**English**：
A relational database stores data in tables (relations). Each table consists of rows (tuples) and columns (attributes).

**术语对照**：
| 中文 | 英文 | 别名 |
|------|------|------|
| 表 | Table | Relation |
| 行 | Row | Tuple, Record |
| 列 | Column | Attribute, Field |

**例子 Example**：
```
Person 表:
+------+-----+----------+
| name | age | num_dogs |
+------+-----+----------+
| Alice| 25  | 2        |
| Bob  | 30  | NULL     |
+------+-----+----------+
```

**关联知识点**：`[[关系代数]]` `[[数据库设计]]`

---

### 2. SQL 查询执行顺序 / SQL Query Execution Order

**中文解释**：
SQL 语句的书写顺序和执行顺序不同。理解执行顺序有助于正确编写复杂查询。

**English**：
The order in which SQL clauses are written differs from their logical execution order.

**执行顺序（从先到后）**：
```
1. FROM      → 确定数据来源
2. WHERE     → 过滤行（分组前）
3. GROUP BY  → 分组
4. HAVING    → 过滤组（分组后）
5. SELECT    → 选择列
6. ORDER BY  → 排序
7. LIMIT     → 限制返回行数
```

**代码示例 Code**：
```sql
SELECT age, AVG(num_dogs)    -- 5. 选择列
FROM Person                   -- 1. 数据来源
WHERE age >= 18               -- 2. 过滤：只要成年人
GROUP BY age                  -- 3. 按年龄分组
HAVING COUNT(*) > 1           -- 4. 过滤：只要人数>1的组
ORDER BY age DESC             -- 6. 按年龄降序
LIMIT 10;                     -- 7. 只要前10条
```

**关联知识点**：`[[查询优化]]` `[[执行计划]]`

---

### 3. WHERE vs HAVING / 过滤时机

**中文解释**：
- `WHERE`：在分组**之前**过滤行
- `HAVING`：在分组**之后**过滤组

**English**：
- `WHERE` filters rows **before** grouping
- `HAVING` filters groups **after** grouping

**例子 Example**：
```sql
-- 找出成年人中，平均养狗数 > 2 的年龄组
SELECT age, AVG(num_dogs)
FROM Person
WHERE age >= 18          -- 先过滤：只看成年人
GROUP BY age
HAVING AVG(num_dogs) > 2 -- 再过滤：平均养狗数 > 2
```

**关联知识点**：`[[GROUP BY]]` `[[聚合函数]]`

---

### 4. 聚合函数 / Aggregate Functions

**中文解释**：
聚合函数对一组值进行计算，返回单个值。常用于统计分析。

**English**：
Aggregate functions compute a single value from a set of values.

**函数列表**：
| 函数 | 功能 | NULL 处理 |
|------|------|-----------|
| `COUNT(*)` | 计数所有行 | 包含 NULL |
| `COUNT(col)` | 计数非 NULL 值 | 忽略 NULL |
| `SUM(col)` | 求和 | 忽略 NULL |
| `AVG(col)` | 平均值 | 忽略 NULL |
| `MAX(col)` | 最大值 | 忽略 NULL |
| `MIN(col)` | 最小值 | 忽略 NULL |

**代码示例 Code**：
```sql
-- 统计人数、最大年龄、平均养狗数
SELECT
    COUNT(*) AS total_people,
    MAX(age) AS max_age,
    AVG(num_dogs) AS avg_dogs
FROM Person;
```

**关联知识点**：`[[GROUP BY]]` `[[NULL 处理]]`

---

### 5. NULL 值处理 / NULL Handling

**中文解释**：
NULL 表示"未知"或"缺失"，不是 0 或空字符串。NULL 参与的比较运算结果为 NULL（三值逻辑）。

**English**：
NULL represents "unknown" or "missing" data. Any comparison with NULL yields NULL (three-valued logic).

**三值逻辑真值表**：
```
TRUE  AND NULL = NULL
FALSE AND NULL = FALSE  (短路)
TRUE  OR  NULL = TRUE   (短路)
FALSE OR  NULL = NULL
NOT NULL = NULL
```

**代码示例 Code**：
```sql
-- 错误写法 ❌
SELECT * FROM Person WHERE age = NULL;

-- 正确写法 ✅
SELECT * FROM Person WHERE age IS NULL;
SELECT * FROM Person WHERE age IS NOT NULL;
```

**关联知识点**：`[[三值逻辑]]` `[[COALESCE]]`

---

### 6. DISTINCT 去重 / Removing Duplicates

**中文解释**：
`DISTINCT` 关键字用于移除结果集中的重复行。

**English**：
`DISTINCT` removes duplicate rows from the result set.

**代码示例 Code**：
```sql
-- 返回所有不同的年龄值
SELECT DISTINCT age FROM Person;

-- DISTINCT 作用于所有选择的列
SELECT DISTINCT name, age FROM Person;
```

**关联知识点**：`[[集合操作]]`

---

### 7. ORDER BY 排序 / Sorting Results

**中文解释**：
`ORDER BY` 对结果排序。默认升序（ASC），可指定降序（DESC）。

**English**：
`ORDER BY` sorts results. Default is ascending (ASC); use DESC for descending.

**代码示例 Code**：
```sql
-- 按年龄升序
SELECT * FROM Person ORDER BY age;

-- 按年龄降序，年龄相同则按名字升序
SELECT * FROM Person ORDER BY age DESC, name ASC;
```

**关联知识点**：`[[外部排序]]` `[[索引]]`

---

## 重点难点 Key Takeaways

- ✅ SQL 执行顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT
- ✅ WHERE 过滤行（分组前），HAVING 过滤组（分组后）
- ✅ 使用 `IS NULL` / `IS NOT NULL` 检查空值，不要用 `= NULL`
- ✅ `COUNT(*)` 包含 NULL 行，`COUNT(column)` 忽略 NULL
- ✅ GROUP BY 后 SELECT 只能包含分组列或聚合函数

## 问题与疑惑 Questions

- [x] WHERE 和 HAVING 的区别是什么？→ 已解决
- [x] NULL 参与运算会怎样？→ 结果为 NULL（三值逻辑）

---

## Slides 课件

> 共 48 页 | 来源: [lec00-01-intro-sql-i.pdf](../materials/slides/lec00-01-intro-sql-i.pdf)

<details> 
<summary>展开查看全部 Slides（点击展开）</summary>

![Slide 1](images/lec01/slide-01.png)
![Slide 2](images/lec01/slide-02.png)
![Slide 3](images/lec01/slide-03.png)
![Slide 4](images/lec01/slide-04.png)
![Slide 5](images/lec01/slide-05.png)
![Slide 6](images/lec01/slide-06.png)
![Slide 7](images/lec01/slide-07.png)
![Slide 8](images/lec01/slide-08.png)
![Slide 9](images/lec01/slide-09.png)
![Slide 10](images/lec01/slide-10.png)
![Slide 11](images/lec01/slide-11.png)
![Slide 12](images/lec01/slide-12.png)
![Slide 13](images/lec01/slide-13.png)
![Slide 14](images/lec01/slide-14.png)
![Slide 15](images/lec01/slide-15.png)
![Slide 16](images/lec01/slide-16.png)
![Slide 17](images/lec01/slide-17.png)
![Slide 18](images/lec01/slide-18.png)
![Slide 19](images/lec01/slide-19.png)
![Slide 20](images/lec01/slide-20.png)
![Slide 21](images/lec01/slide-21.png)
![Slide 22](images/lec01/slide-22.png)
![Slide 23](images/lec01/slide-23.png)
![Slide 24](images/lec01/slide-24.png)
![Slide 25](images/lec01/slide-25.png)
![Slide 26](images/lec01/slide-26.png)
![Slide 27](images/lec01/slide-27.png)
![Slide 28](images/lec01/slide-28.png)
![Slide 29](images/lec01/slide-29.png)
![Slide 30](images/lec01/slide-30.png)
![Slide 31](images/lec01/slide-31.png)
![Slide 32](images/lec01/slide-32.png)
![Slide 33](images/lec01/slide-33.png)
![Slide 34](images/lec01/slide-34.png)
![Slide 35](images/lec01/slide-35.png)
![Slide 36](images/lec01/slide-36.png)
![Slide 37](images/lec01/slide-37.png)
![Slide 38](images/lec01/slide-38.png)
![Slide 39](images/lec01/slide-39.png)
![Slide 40](images/lec01/slide-40.png)
![Slide 41](images/lec01/slide-41.png)
![Slide 42](images/lec01/slide-42.png)
![Slide 43](images/lec01/slide-43.png)
![Slide 44](images/lec01/slide-44.png)
![Slide 45](images/lec01/slide-45.png)
![Slide 46](images/lec01/slide-46.png)
![Slide 47](images/lec01/slide-47.png)
![Slide 48](images/lec01/slide-48.png)

</details>
