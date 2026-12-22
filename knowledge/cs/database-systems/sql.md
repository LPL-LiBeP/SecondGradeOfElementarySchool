---
id: cs/database-systems/sql
title: SQL 与关系代数
subject: cs
course: 数据库系统
courseSlug: database-systems
order: 2
difficulty: 2
prerequisites: [cs/database-systems/overview]
related: []
tags: [SQL, 查询, 关系代数, 连接]
---

# SQL 与关系代数

## 定位

SQL 是关系数据库的**声明式**查询语言：用户只说明想要什么结果，由系统决定怎样计算。它把上一节点的关系模型与关系代数变成可实际使用的语言，是数据库设计（表与约束）、事务（修改操作的工作单元）、索引与查询优化（如何执行查询）共同的操作接口。本节点学习 SQL 的查询结构、连接、聚合、子查询、NULL 与三值逻辑，并始终对照关系代数理解“声明式语句的集合语义”。

## 知识清单

- SQL 的组成：数据定义（DDL）、数据操纵（DML）、数据控制（DCL）；常用数据类型与约束。
- 基本查询结构 `SELECT ... FROM ... WHERE ...` 与逻辑求值顺序。
- 与关系代数的对应：选择、投影、笛卡尔积、并、差；`DISTINCT` 的作用。
- 连接：内连接、自然连接、外连接、自连接；`ON` 与 `WHERE` 的区别。
- 聚合函数、`GROUP BY`、`HAVING`；聚合对 NULL 的处理。
- 子查询：`IN`、`EXISTS`、相关子查询；`NOT IN` 与 NULL 的陷阱。
- 三值逻辑（TRUE/FALSE/UNKNOWN）；NULL 的比较与聚合语义。
- 集合运算、排序与分页。
- 视图、数据修改语句（`INSERT`、`UPDATE`、`DELETE`）与完整性约束。
- SQL 与关系代数的异同：多重集、NULL、顺序。

## 核心内容

### SQL 的分类与数据定义

SQL（Structured Query Language）主要分为三类：

- **DDL（数据定义语言）**：`CREATE`、`ALTER`、`DROP`，定义和修改数据库对象（表、视图、索引、约束等）。
- **DML（数据操纵语言）**：查询（`SELECT`）与更新（`INSERT`、`UPDATE`、`DELETE`）。
- **DCL（数据控制语言）**：`GRANT`、`REVOKE`，授予或收回权限；事务控制语句（`BEGIN`、`COMMIT`、`ROLLBACK`）也常单列。

表定义同时声明数据类型和约束，例如：

```sql
CREATE TABLE Student (
  sid   CHAR(9) PRIMARY KEY,
  sname VARCHAR(20) NOT NULL,
  dept  VARCHAR(20),
  age   INT CHECK (age >= 0),
  UNIQUE (sname, age),
  FOREIGN KEY (dept) REFERENCES Dept(name)
);
```

约束中，`PRIMARY KEY` 隐含非空与唯一；`UNIQUE` 要求列为空的行不参与唯一性判断（各系统对 NULL 的处理略有差异）；`NOT NULL` 禁止空值；`CHECK` 是用户定义完整性；`FOREIGN KEY` 参照另一个关系的主键，并可配合 `ON DELETE CASCADE`、`ON DELETE SET NULL` 等规则。修改已被视图或外键依赖的对象时，系统可能拒绝或级联；执行 `UPDATE`/`DELETE` 时也要检查这些约束。

### 查询的逻辑求值顺序

一条 `SELECT` 语句的**书写顺序**是 `SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ...`，但概念上的**逻辑求值顺序**是：

$$\text{FROM}\;\rightarrow\;\text{WHERE}\;\rightarrow\;\text{GROUP BY}\;\rightarrow\;\text{HAVING}\;\rightarrow\;\text{SELECT}\;\rightarrow\;\text{DISTINCT}\;\rightarrow\;\text{ORDER BY}.$$

这一顺序解释了很多语法规则：

- `WHERE` 在 `SELECT` 之前求值，所以 `WHERE` 中通常不能使用 `SELECT` 里刚定义的列别名，也不能使用聚合函数（此时还没分组）。`ORDER BY` 可以使用 `SELECT` 的别名，因为它发生在投影之后。
- `GROUP BY` 把行分成组，`SELECT` 对每组输出一个元组，因此 SELECT 中未聚合的列必须出现在 `GROUP BY` 中（标准 SQL 的要求；某些数据库在列函数依赖于分组键时放宽了检查）。
- `HAVING` 在分组之后求值，过滤的是“组”，所以可以使用聚合函数；`WHERE` 过滤的是“行”。
- 逻辑顺序是语义定义，不是实际执行顺序。优化器可以下推谓词、改变连接顺序，但必须保证最终结果等价。

与关系代数的对应：`FROM` 中多个表的名字构成笛卡尔积（再被 `WHERE`/`ON` 过滤），`WHERE` 对应选择 $\sigma$，`SELECT` 对应投影 $\pi$，`DISTINCT` 才对应关系代数的去重。`GROUP BY` 与聚合则从多重集产生新的关系，是关系代数基本运算之外的扩展。

### 连接

**内连接**只保留满足连接条件的行；**自然连接**在两个关系中同名的属性上做等值连接，并在结果中只保留一份公共属性；**外连接**保留不匹配的行：`LEFT JOIN` 保留左表全部行、右表无匹配时填 NULL；`RIGHT JOIN` 对称；`FULL JOIN` 保留两侧全部行。**自连接**用同一张表取不同别名，用于表内比较（如“员工与其经理”“比本系平均年龄大的学生”）。

连接条件写在 `ON` 或 `WHERE` 中，内连接时结果通常相同，但在外连接中语义不同：

```sql
SELECT S.sid, E.cid
FROM Student S LEFT JOIN Enroll E
     ON S.sid = E.sid AND E.grade >= 90;
```

该查询保留所有学生，只有成绩 ≥ 90 的选课记录才与对应学生配对；没有匹配（包括没有成绩 ≥ 90 课程）的学生仍输出一行，`E.cid` 为 NULL。若把 `E.grade >= 90` 移到 `WHERE`，则在连接结果上再做过滤：成绩 < 90 的配对行被去掉，而被填 NULL 的行使条件为 UNKNOWN，也被去掉，结果近似退化为内连接。一般规则是：对“被保留一侧”的过滤写在 `WHERE`，对“被连接一侧”的过滤写在 `ON`。

### 聚合、分组与空值

五个常用聚合函数是 `COUNT`、`SUM`、`AVG`、`MAX`、`MIN`。除 `COUNT(*)` 外，聚合函数都**忽略输入为 NULL 的元组**：`COUNT(col)` 只统计 `col` 非 NULL 的行；`AVG(col)` 只对非 NULL 值求平均。若没有非 NULL 输入，`COUNT` 返回 0，而 `SUM`、`AVG`、`MAX`、`MIN` 返回 NULL。没有 `GROUP BY` 时，整张表被作为一个组，即使表为空也会返回一行（`COUNT(*)` 为 0，其余为 NULL）。

`GROUP BY` 按分组属性的取值把行分成组，每组产生一个输出元组；`HAVING` 在组上筛选。`NULL` 在分组时被视为相同的值，所有 NULL 会落入同一组；但 `NULL = NULL` 的结果是 UNKNOWN，不能用 `=` 来判断或连接 NULL，应使用 `IS NULL`。

**三值逻辑**：SQL 的比较结果可以是 TRUE、FALSE 或 UNKNOWN。逻辑运算按 Kleene 语义传播：`FALSE AND UNKNOWN` 为 FALSE，`TRUE AND UNKNOWN` 为 UNKNOWN，`TRUE OR UNKNOWN` 为 TRUE，`NOT UNKNOWN` 为 UNKNOWN。`WHERE`、`HAVING`、`ON` 只保留条件为 TRUE 的行，UNKNOWN 与 FALSE 一样被过滤。这是 `NOT IN` 陷阱的根源：

```sql
SELECT sid FROM Student
WHERE sid NOT IN (SELECT sid FROM Enroll WHERE cid = 'C1');
```

若子查询结果含有 NULL，则对任意 `sid`，`sid NOT IN (..., NULL)` 展开为 `sid <> ... AND sid <> NULL`，其中 `sid <> NULL` 为 UNKNOWN，整体无法为 TRUE，查询可能返回空结果。应改用 `NOT EXISTS`，或在子查询中加 `sid IS NOT NULL`。

### 子查询与集合运算

- `IN` / `NOT IN`：把值与列表或子查询的结果比较；`NOT IN` 要注意子查询中的 NULL。
- `EXISTS` / `NOT EXISTS`：只判断子查询是否返回行，不把外层值与 NULL 比较，因此适合做反连接。
- **相关子查询**：子查询引用外层查询的当前行，概念上对外层每行求值一次；优化器通常把它去相关（decorrelation）改写成连接或半连接。
- **标量子查询**必须至多返回一行，否则运行时报错；`= ANY`、`> ALL` 等写法可读性较差，在 NULL 下也有反直觉的语义，应谨慎使用。

集合运算 `UNION`（去重）、`UNION ALL`（保留重复）、`INTERSECT`、`EXCEPT` 要求两边的属性个数与类型相容，并处理 NULL（两个 NULL 在集合运算中被视为相等）。SQL 默认是**多重集（包）语义**：`SELECT` 保留重复，`UNION ALL` 保留重复，只有显式使用 `DISTINCT`、`UNION`、`INTERSECT`、`EXCEPT`（以及主键/唯一约束）才施加去重。

### 视图与数据修改

**视图**（view）是保存下来的查询定义，逻辑上是一张虚表；数据并不单独存储（**物化视图**除外，它是把结果实际存储并需要维护的视图）。`CREATE VIEW V AS SELECT ...` 之后可以像表一样查询。视图简化查询、提供外模式级的逻辑独立性与访问控制。简单视图在满足条件时可以进行 `INSERT`/`UPDATE`/`DELETE`，但含聚合、分组、连接、`DISTINCT` 等的视图通常不可更新，或需要触发器/`INSTEAD OF` 规则。

`INSERT` 一次插入一个或多个元组，省略的属性取默认值或 NULL；`UPDATE ... SET ... WHERE ...` 按条件修改；`DELETE FROM ... WHERE ...` 按条件删除。若省略 `WHERE`，`UPDATE`/`DELETE` 会作用于整张表（这是危险的，但语义如此）。修改必须满足实体完整性、参照完整性与 `CHECK` 等约束；外键的级联规则决定被参照行被删除/更新时，引用行的行为。

## 关键推导与直觉

**为什么逻辑求值顺序重要？** 因为它决定了“名字在哪里可见、过滤在什么粒度上发生”。`WHERE` 在分组前，所以不能使用聚合函数；`HAVING` 在分组后，所以可以使用聚合，且只能引用分组列或聚合。`SELECT` 的别名在 `WHERE`/`GROUP BY`/`HAVING` 中通常不可见，而在 `ORDER BY` 中可见（排序发生在投影之后）。理解了这一点，就不会把本应放在 `HAVING` 的条件写进 `WHERE`（报错），也不会把外连接中保留行的过滤误写进 `ON`（结果多出 NULL 行）或把被连接侧的过滤写进 `WHERE`（丢失左表行）。

**为什么 `NOT IN` 遇到 NULL 会返回空？** 三值逻辑下，`x NOT IN (1, NULL)` 是 `x <> 1 AND x <> NULL`。只要子查询含 NULL，第二项就是 UNKNOWN；而 `WHERE` 只接受 TRUE，于是没有行能通过。`NOT EXISTS` 检查的是子查询结果中是否存在行，不涉及与外层值的比较，所以当子查询有行时返回 FALSE、无行时返回 TRUE，不受 NULL 影响。这是“反连接优先用 `NOT EXISTS`”的原因。

**为什么 SQL 的查询可以看作关系代数加扩展？** 去掉 `DISTINCT` 的 SQL 查询在多重集上求值，每一步保留重复行；若把 `SELECT DISTINCT` 显式加上，并忽略 NULL 的三值细节，SELECT-FROM-WHERE 就与 $\pi$、$\times$、$\sigma$ 对应。优化器正是在关系代数层面做等价变换（选择下推、投影下推），但必须单独处理 NULL（例如外连接、`NOT IN`）——一个在二值逻辑下等价的改写，在三值逻辑下未必等价。

## 常见误区

- 误区：SQL 按书写顺序执行，所以 `SELECT` 中定义的别名可以在 `WHERE` 中使用。→ 正解：逻辑求值顺序为 FROM→WHERE→GROUP BY→HAVING→SELECT→DISTINCT→ORDER BY；`WHERE` 求值时 SELECT 列还没计算，别名通常不可用（`ORDER BY` 可以用）。
- 误区：`WHERE` 与 `HAVING` 可以互换。→ 正解：`WHERE` 在分组前逐行过滤，不能含聚合；`HAVING` 在分组后逐组过滤，可以使用聚合。放错位置要么报错，要么改变结果。
- 误区：左连接中，把右表的条件写在 `ON` 还是 `WHERE` 效果一样。→ 正解：`ON` 只决定右表哪些行可以配对，不满足的左表行仍以 NULL 输出；`WHERE` 在连接结果上过滤，会丢掉这些 NULL 行，通常退化为内连接。
- 误区：`COUNT(*)` 与 `COUNT(col)` 一样；`AVG` 会把 NULL 当 0。→ 正解：`COUNT(*)` 统计行数，`COUNT(col)` 只统计非 NULL；`AVG` 忽略 NULL，且不会把 NULL 当作 0 参与分母。
- 误区：`NOT IN` 与 `NOT EXISTS` 总能互换。→ 正解：子查询含 NULL 时 `NOT IN` 可能返回空结果；`NOT EXISTS` 不受影响。
- 误区：视图一定能更新。→ 正解：只有满足可更新条件的简单视图才能更新；含聚合、分组、连接、`DISTINCT` 等的视图通常不可更新。

## 自查问题

1. 写出 SQL 查询的逻辑求值顺序，并说明 `WHERE` 与 `HAVING`、`ON` 与 `WHERE` 各自的职责。
2. 什么是三值逻辑？为什么子查询含 NULL 时 `NOT IN` 会得到空结果？如何改写？
3. `LEFT JOIN` 中把对右表的过滤写在 `ON` 和写在 `WHERE` 有什么不同？请举例说明。
4. 聚合函数如何处理 NULL？`COUNT(*)`、`COUNT(col)`、`AVG(col)` 在空表和全 NULL 列上的结果分别是什么？
5. SQL 与关系代数在重复元组、NULL 上有何差别？`SELECT DISTINCT` 对应哪种关系代数运算？

答案见习题 `cs/database-systems/sql#1` 至 `#5`。
