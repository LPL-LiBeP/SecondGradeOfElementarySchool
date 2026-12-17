---
id: math/analysis/real-numbers
title: 实数与确界原理
subject: math
course: 数学分析
courseSlug: analysis
order: 1
difficulty: 2
prerequisites: []
related: [math/analysis/sequences]
tags: [实数, 完备性, 确界, 上确界, 阿基米德性质]
---

# 实数与确界原理

## 定位

数学分析的逻辑起点。分析中的极限、连续、积分都建立在实数系 $\mathbb{R}$ 的完备性（连续性）之上。本节点建立实数系的公理结构与确界原理，它既是后续数列极限理论的基石，也是理解"为什么有理数不够用"的入口。

## 知识清单

- 实数系的公理结构：域公理、序公理、完备性公理（确界原理）
- 上界、下界；上确界 $\sup E$、下确界 $\inf E$ 的定义与 $\varepsilon$ 刻画
- 确界原理及其与 $\mathbb{Q}$ 的对比
- 最大元、最小元与确界的区别
- 阿基米德性质
- 有理数在实数中的稠密性
- 常用不等式：三角不等式、均值不等式、Bernoulli 不等式
- 实数完备性的若干等价表述（本节点只列关系，细节在后续节点展开）

## 核心内容

### 1. 实数系的公理结构

实数集 $\mathbb{R}$ 配有加法、乘法运算与序关系 $\le$，满足：

1. **域公理**：$(\mathbb{R},+,\cdot)$ 是数域（交换、结合、分配、单位元、逆元）。
2. **序公理**：$\le$ 是全序且与运算相容（$a\le b \implies a+c\le b+c$；$a\le b, c\ge 0 \implies ac\le bc$）。
3. **完备性公理（确界原理）**：$\mathbb{R}$ 的任一非空有上界的子集都有（属于 $\mathbb{R}$ 的）最小上界。

有理数集 $\mathbb{Q}$ 满足前两条，但不满足第三条：例如 $E=\{x\in\mathbb{Q}: x>0,\ x^2<2\}$ 在 $\mathbb{Q}$ 中有上界 (如 $2$) 却没有 $\mathbb{Q}$ 中的上确界——按实数意义它应有的最小上界 $\sqrt2\notin\mathbb{Q}$。这说明"完备性"不是技术细节，而是把 $\mathbb{Q}$ 补成 $\mathbb{R}$ 的本质要求。

### 2. 界与确界

设 $E\subseteq\mathbb{R}$ 非空。

- $M$ 是 $E$ 的**上界**：$\forall x\in E,\ x\le M$。$E$ 有上界时称**有上界**。
- $S$ 是 $E$ 的**上确界**（记 $\sup E$）：$S$ 是上界，且对一切上界 $M$ 有 $S\le M$，即 $S$ 是最小上界。
- 等价的 $\varepsilon$ 刻画（重要）：

$$
S=\sup E \iff
\begin{cases}
\forall x\in E,\ x\le S,\\
\forall \varepsilon>0,\ \exists x\in E,\ x>S-\varepsilon.
\end{cases}
$$

- $m$ 是 $E$ 的**下界**：$\forall x\in E,\ x\ge m$。**下确界** $\inf E$ 是最大下界，等价刻画为

$$
\inf E = I \iff \forall x\in E,\ x\ge I,\quad \text{且}\quad \forall \varepsilon>0,\ \exists x\in E,\ x<I+\varepsilon.
$$

- 若 $\sup E\in E$，则称 $E$ 有**最大元** $\max E$（此时 $\max E=\sup E$）；若 $\inf E\in E$，称 $E$ 有**最小元** $\min E$。

注意：记号的约定——非空无上界集常记 $\sup E=+\infty$，无下界集记 $\inf E=-\infty$；空集一般不讨论确界。这些记号不表示"确界是一个实数"。

### 3. 确界原理

**定理（确界原理）**：$\mathbb{R}$ 中任一非空有上界的集合必有上确界；任一非空有下界的集合必有下确界。

这是实数完备性的核心表述，也是公理。在应用中常通过以下 $\varepsilon$ 刻画使用它：证明某数 $S$ 是 $\sup E$ 时，分别验证"$S$ 是上界"与"$\varepsilon$ 逼近"两条。

### 4. 阿基米德性质与稠密性

**阿基米德性质**：对任意 $a>0,\ b\in\mathbb{R}$，存在 $n\in\mathbb{N}$ 使 $na>b$。

推论：

- $\inf\{1/n:n\in\mathbb{N}_+\}=0$；即 $1/n$ 可以任意小，实数中不存在"无穷小量"。
- 对任意实数 $x$ 与 $n\in\mathbb{N}$，存在整数 $m$ 使 $\frac{m}{n}\le x<\frac{m+1}{n}$（用 Archimedes 性质加取整）。

**有理数的稠密性**：任意两个实数 $a<b$ 之间存在有理数。证明：取 $n$ 使 $1/n<b-a$，再用上面的整数分割找到 $m/n\in(a,b)$。

### 5. 常用不等式

以下不等式在极限估计中高频出现：

- 三角不等式：$|a+b|\le |a|+|b|$；反向形式 $|a|-|b|\le |a-b|$。
- 均值不等式（$a_i\ge 0$）：

$$
\sqrt[n]{a_1a_2\cdots a_n}\le \frac{a_1+a_2+\cdots+a_n}{n},
$$

等号成立当且仅当 $a_1=\cdots=a_n$。常用特例：$a^2+b^2\ge 2ab$，$ab\le \frac{a^2+b^2}{2}$。

- Bernoulli 不等式：对 $x>-1$ 与 $n\in\mathbb{N}$，$(1+x)^n\ge 1+nx$。
- 绝对值关系：$|x|\le M \iff -M\le x\le M$；$\max(a,b)=(a+b+|a-b|)/2$。

### 6. 实数完备性的等价表述（概览）

在 $\mathbb{R}$ 中以下命题彼此等价，构成"实数完备性"的多种面貌：

| 命题 | 内容 |
|---|---|
| 确界原理 | 非空有上界子集有上确界 |
| 单调有界定理 | 单调有界数列收敛 |
| 闭区间套定理 | 一列闭区间长度趋于 0 时交集为一点 |
| 致密性定理（Bolzano–Weierstrass） | 有界数列有收敛子列 |
| Cauchy 收敛准则 | 数列的项彼此任意靠近 $\implies$ 收敛 |
| Heine–Borel 有限覆盖定理 | 开区间覆盖闭区间可取出有限子覆盖 |

本节点只要求知道"它们等价、可互相推导"；具体证明在 `math/analysis/sequences` 与 `math/real-analysis` 中展开。

## 关键推导与直觉

### 确界 $\varepsilon$ 刻画的等价性

设 $S$ 是 $E$ 的上界。若存在 $\varepsilon_0>0$ 使 $\forall x\in E,\ x\le S-\varepsilon_0$，则 $S-\varepsilon_0$ 是比 $S$ 小的上界，与 "$S$ 最小上界" 矛盾，故 $\varepsilon$ 刻画中的第二条对一切 $\varepsilon>0$ 成立。反过来，若 $S$ 是上界且对任意 $\varepsilon>0$ 有 $x_\varepsilon\in E$ 满足 $x_\varepsilon>S-\varepsilon$，设 $M<S$ 是某个上界，取 $\varepsilon=S-M>0$，则应有 $x_\varepsilon>M$，与 $M$ 是上界矛盾。因此 $S$ 就是最小上界。

直觉：上确界是"用集合中的点从左边无限逼近的最小上界"。

### 为什么必须要有完备性

分析中大量结论形如"某极限存在"，必须在实数系内保证极限是一个实数。例如数列 $(1+1/n)^n$ 单调递增（展开可证）且有上界，单调有界定理直接断言其极限存在，记为 $e$。若只在 $\mathbb{Q}$ 中讨论，就无法断言"极限存在"。完备性保证了极限运算的封闭性，这是分析得以展开的前提。

### 阿基米德性质的直觉

它断言实数轴上不存在"无穷小"的正数：任何正数 $a$ 乘足够大的整数 $n$ 都能超过任意给定的 $b$。所以 $1/n\to 0$ 才有意义，也是 $\varepsilon$ 可以任意细分的根本原因。

## 常见误区

- **误区：$\sup E$ 一定属于 $E$。** → 正解：上确界可以不在集合中。例如 $E=(0,1)$，$\sup E=1\notin E$；$1$ 不是最大值。只有 $\sup E\in E$ 时它才同时是 $\max E$。
- **误区：只要"有上界"就有上确界。** → 正解：还必须"非空"。空集没有确界；对无上界集说"$\sup E=+\infty$"只是记号，不在实数的意义上成立。
- **误区：有理数稠密，所以分析可以只在 $\mathbb{Q}$ 里做。** → 正解：稠密不能替代完备。$\mathbb{Q}$ 中的许多集合有上界而无可用的上确界，收敛的极限可能跑出 $\mathbb{Q}$。
- **误区：$\inf E$ 与 $\min E$ 是一回事。** → 正解：$\inf E$ 可以不属于 $E$，例如 $E=\{1/n:n\ge 1\}$ 有 $\inf E=0$，但 $0\notin E$，故无最小元。
- **误区：在证明 $S=\sup E$ 时只验证 $S$ 是上界。** → 正解：必须同时验证"最小"（或用 $\varepsilon$ 刻画），否则只能得到"某个上界"。

## 自查问题

1. 用 $\varepsilon$ 语言写出 $\sup E=1$ 的两个条件。
2. $\inf$、$\min$、下界三者是什么关系？举一个只有下确界、没有最小元的集合。
3. 为什么 $E=\{x\in\mathbb{Q}: x>0,\ x^2<2\}$ 在 $\mathbb{Q}$ 中没有上确界，而在 $\mathbb{R}$ 中 $\sup E=\sqrt2$？
4. 阿基米德性质与"$1/n\to 0$"有什么联系？

（答案与解析见对应习题：`math/analysis/real-numbers#1` 等。）
