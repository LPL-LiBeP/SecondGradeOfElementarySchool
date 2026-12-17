---
id: math/real-analysis/sets-cardinality
title: 集合、映射与基数
subject: math
course: 实变函数
courseSlug: real-analysis
order: 1
difficulty: 2
prerequisites: []
related: []
tags: [集合, 映射, 基数, 可数, 不可数]
---

# 集合、映射与基数

## 定位

测度论要回答"一个集合有多大"。在给出长度、面积之前，必须先分清有限与无限，以及无限之中哪些还能排成一列。本节复习集合运算与映射，建立可数集、不可数集与基数比较的基本工具，为下一节 Lebesgue 外测度与零测集做准备。

## 知识清单

- 集合的并、交、差、补、对称差及 De Morgan 律
- 映射的单射、满射、双射；像与原像；复合映射
- 集合的对等与基数；有限集、无限集、可数集
- 可数集的性质：$\mathbb N\times\mathbb N$、$\mathbb Q$、可数个可数集之并
- 不可数集：对角线法、区间套法、$\mathbb R$ 不可数
- 基数比较：单射刻画、Cantor–Bernstein 定理
- Cantor 定理：$|A|<|\mathcal P(A)|$
- 连续统假设与不可数零测集（预告）

## 核心内容

### 1. 集合运算与映射

集合的基本运算是并 $A\cup B$、交 $A\cap B$、差 $A\setminus B$、对称差 $A\triangle B=(A\setminus B)\cup(B\setminus A)$ 与补集 $A^c$。De Morgan 律把"并的补"换为"补的交"：

$$
\left(\bigcup_{i\in I}A_i\right)^c=\bigcap_{i\in I}A_i^c,\qquad
\left(\bigcap_{i\in I}A_i\right)^c=\bigcup_{i\in I}A_i^c.
$$

这些运算对**任意**（可数甚至不可数）指标集都成立，这是后面可测集构成 $\sigma$-代数时很自然要用的结构。

映射 $f:X\to Y$ 给每个 $x\in X$ 指定唯一的 $f(x)\in Y$。若 $f(x_1)=f(x_2)\Rightarrow x_1=x_2$，称 $f$ 为**单射**（injection）；若 $f(X)=Y$，称为**满射**（surjection）；既是单射又是满射则称**双射**（bijection）。对 $A\subset X$、$B\subset Y$，定义

$$
f(A)=\{f(x):x\in A\},\qquad f^{-1}(B)=\{x\in X:f(x)\in B\}.
$$

注意原像与像的区别：原像保持所有集合运算，
$$
f^{-1}\left(\bigcup B_i\right)=\bigcup f^{-1}(B_i),\quad
f^{-1}\left(\bigcap B_i\right)=\bigcap f^{-1}(B_i),\quad
f^{-1}(B^c)=\bigl(f^{-1}(B)\bigr)^c,
$$
而像一般只保持并，不一定保持交或补。这正是可测函数用"原像可测"来定义的根本原因。映射复合满足 $(g\circ f)(x)=g(f(x))$，双射存在逆映射。

### 2. 对等与基数

若存在 $A$ 到 $B$ 的双射，就称 $A$ 与 $B$ **对等**（记 $A\sim B$），并说它们有相同的**基数**（cardinality），记作 $|A|=|B|$。对等是一种等价关系：自反、对称、传递。

- 有限集：能与某个 $\{1,2,\dots,n\}$ 对等（空集与 $n=0$ 对应）。
- 无限集：不是有限集。
- 可数集（countable set）：有限集，或与自然数集 $\mathbb N$ 对等的无限集。后一种情形称为**无限可数集**，其元素可排成一列 $a_1,a_2,\dots$。

有限集不能与自己的真子集对等（抽屉原理）；无限集却可以。例如 $n\mapsto 2n$ 是 $\mathbb N$ 到偶数集的双射，$n\mapsto n+1$ 是 $\mathbb N$ 到 $\mathbb N\setminus\{1\}$ 的双射。可见"个数"的直观在无限时失效，必须用双射来定义。

### 3. 可数集

可数集的核心性质是：**可数个可数集的并仍是可数集**。证明的关键是把 $\mathbb N\times\mathbb N$ 排成一列。可按"斜对角线"顺序列出所有数对：

$$
(1,1);\ (1,2),(2,1);\ (1,3),(2,2),(3,1);\ \dots
$$

每个数对 $(m,n)$ 在有限步内出现，因此 $\mathbb N\times\mathbb N$ 可数。对可数集族 $A_1,A_2,\dots$，把每个 $A_i$ 写成 $\{a_{i1},a_{i2},\dots\}$（有限时末尾截断），则 $\bigcup_i A_i$ 是数对集合 $\{(i,j)\}$ 的像，因而是可数的；去掉重复元素不影响可数性。

由此得到：

- 整数集 $\mathbb Z$ 可数（与 $\mathbb N$ 写出双射）。
- 有理数集 $\mathbb Q$ 可数：$\mathbb Q=\bigcup_{n\ge1}\{m/n:m\in\mathbb Z\}$，每个 $\{m/n:m\in\mathbb Z\}$ 都与 $\mathbb Z$ 对等，是可数个可数集之并。
- $\mathbb Q$ 的任何子集可数：可数集的子集必可数。事实上若 $B\subset A$ 且 $A$ 可数，把 $A$ 排成一列后删去不在 $B$ 中的项，即得 $B$ 的排列或有限集。
- 有限个可数集的 Descartes 积可数。

必须特别区分：**不可数个**可数集的并不一定可数。例如每个单点集 $\{x\}$ 都可数，但 $\mathbb R=\bigcup_{x\in\mathbb R}\{x\}$ 不可数。因此"可数并"中的"可数"不能换成"任意"。

### 4. 不可数集与 Cantor 对角线法

一个集合若无限且不与 $\mathbb N$ 对等，就称为**不可数集**。证明 $[0,1]$ 不可数，常用下面的区间套论证（对角线法的一种严格化形式）。

反设 $[0,1]=\{x_1,x_2,\dots\}$。从闭区间 $I_0=[0,1]$ 出发，对每个 $n$，在 $I_{n-1}$ 中挖去点 $x_n$，取一个闭子区间 $I_n\subset I_{n-1}\setminus\{x_n\}$，使其长度为 $I_{n-1}$ 长度的三分之一。这样得到闭区间套

$$
I_1\supset I_2\supset\cdots,\qquad m(I_n)=3^{-n}\to 0.
$$

由区间套定理（实数完备性），交集 $\bigcap_n I_n$ 非空；长度为 $3^{-n}\to0$ 迫使交集至多一点，故恰有一点 $\xi$。由于 $\xi\in I_n$ 且 $I_n$ 不含 $x_n$，所以 $\xi\ne x_n$ 对一切 $n$ 成立，这与 $[0,1]=\{x_1,x_2,\dots\}$ 矛盾。因此 $[0,1]$ 不可数。用正切函数或其变体可构造 $[0,1]$ 与 $\mathbb R$ 的双射，故 $\mathbb R$ 不可数。

另一种更直观的说法是十进制对角线法：若把 $[0,1]$ 中的数依次写成小数，就构造一个小数使其第 $n$ 位与第 $n$ 个数的第 $n$ 位不同，从而不在列表里。严格处理时需要避开 $0.4999\dots=0.5$ 这类双重展开，区间套法正好规避了这个技术麻烦。

实数集的基数记作 $\mathfrak c$，称为**连续统基数**。它与自然数的幂集基数相等：$|\mathbb R|=2^{\aleph_0}$，这里 $2^{|A|}$ 表示 $A$ 的幂集的基数。直观上，$\mathbb R$ 的每个元素由可数位二进制数字决定，而"可数位 0/1 序列"的个数正是 $|\mathcal P(\mathbb N)|$。

### 5. 基数比较与 Cantor 定理

定义 $|A|\le|B|$ 当且仅当存在单射 $A\to B$；$|A|=|B|$ 当且仅当存在双射；$|A|<|B|$ 指 $|A|\le|B|$ 且不相等。

**Cantor–Bernstein 定理**：若存在单射 $A\to B$ 与单射 $B\to A$，则存在双射 $A\to B$，即 $|A|=|B|$。这个定理让我们不必直接构造双射，只需双向单射。证明思路是：设 $f:A\to B$、$g:B\to A$ 为单射，令

$$
C_0=A\setminus g(B),\qquad C_{n+1}=g\bigl(f(C_n)\bigr),\qquad C=\bigcup_{n\ge0}C_n,
$$

再定义
$$
h(x)=
\begin{cases}
f(x), & x\in C,\\
g^{-1}(x), & x\notin C.
\end{cases}
$$
当 $x\notin C$ 时 $x\notin A\setminus g(B)$，故 $x\in g(B)$，$g^{-1}(x)$ 有定义。逐段验证可知 $h$ 是单射；对任意 $b\in B$，若 $g(b)\in C$，由 $C$ 的构造（$b$ 的原像来自某个 $f(c)$）可找到 $c\in C$ 使 $h(c)=b$；若 $g(b)\notin C$，则 $h(g(b))=b$。故 $h$ 为双射。

**Cantor 定理**：对任意集合 $A$，有 $|A|<|\mathcal P(A)|$。单射 $a\mapsto\{a\}$ 给出 $|A|\le|\mathcal P(A)|$。若存在满射 $\varphi:A\to\mathcal P(A)$，考虑

$$
D=\{a\in A: a\notin \varphi(a)\}\in\mathcal P(A).
$$

由满射性存在 $a_0\in A$ 使 $\varphi(a_0)=D$。若 $a_0\in D$，按 $D$ 的定义 $a_0\notin\varphi(a_0)=D$，矛盾；若 $a_0\notin D$，则 $a_0\notin\varphi(a_0)$，由定义 $a_0\in D$，仍矛盾。因此不存在满射，更不存在双射，所以 $|A|<|\mathcal P(A)|$。

取 $A=\mathbb N$ 得 $\aleph_0=|\mathbb N|<|\mathcal P(\mathbb N)|=|\mathbb R|=\mathfrak c$，实数确实"比自然数多"。至于是否存在基数严格介于 $\aleph_0$ 与 $\mathfrak c$ 之间的集合，就是著名的**连续统假设**（continuum hypothesis），它与 ZFC 公理系统独立：既不能被证明，也不能被否证。

### 6. 与测度的联系（预告）

基数只区分"能不能排成一列"，并不直接等同于"长度"。下一节将看到：全体有理数虽然稠密且在 $[0,1]$ 中处处逼近，却是可数集，Lebesgue 测度为 $0$；另一方面存在**不可数**而测度仍为 $0$ 的集合（Cantor 集）。因此"可数"与"零测"是两种不同的"小"，前者是基数意义，后者是测度意义。这一区别是实变函数的核心直觉之一。

## 关键推导与直觉

### 1. 对角线法为什么能"造出列表外的元素"

把可数集想成一张无穷表：第 $n$ 行是第 $n$ 个要涵盖的对象。对角线法的精髓是把第 $n$ 行第 $n$ 列的局部信息改成不同的值，从而构造一个对象，它在每一行都与该行登记的对象不同。对实数用区间套实现时，每一步都选一个不包含当前 $x_n$ 的子区间，最后的交点就避开了列表中的每一个元素。这个"逐步排除"的思想，之后在贝拿赫不动点、测度构造与 Vitale 不可测集证明中反复出现。

### 2. $\mathbb Q$ 可数却稠密

$\mathbb Q$ 可数的原因在于它"分层"：分母固定为 $n$ 的那一层是可数的，可数层合起来仍可数。稠密性只是说任何实数附近都有有理数（例如用十进制截断），它并不能让有理数"多到不可数"。直观上，可数集在一条直线上可以分布得非常密，但聚成"一小撮"，正好对应后面测度论中"可数集测度为零"这一事实。

### 3. Cantor–Bernstein 为什么强大

直接构造双射往往很难，例如 $[0,1]$ 与 $(0,1)$ 之间很难写出一个简洁的显式双射，但双向单射却容易构造（把 $(0,1)$ 嵌入 $[0,1]$ 是恒等映射；把 $[0,1]$ 嵌入 $(0,1)$ 可用 $x\mapsto (x+1)/3$）。Cantor–Bernstein 定理保证此时存在某个双射。它把"构造双射"的难题转化为"分别找两个单射"的较易任务，是基数比较的基本工具。

## 常见误区

- **误区：无限集不能与自己的真子集对等。** → 正解：这恰是有限集的特征；$\mathbb N$ 与正偶数集对等，$x\mapsto 2x$ 是双射。
- **误区：$\mathbb Q$ 在 $\mathbb R$ 中稠密，所以 $\mathbb Q$ 不可数。** → 正解：稠密性与基数无关，$\mathbb Q$ 可数而稠密。
- **误区：可数个可数集的并可数，所以任意多个可数集的并也可数。** → 正解：只能是"可数个"；$\mathbb R=\bigcup_{x\in\mathbb R}\{x\}$ 就是不可数个可数集的并。
- **误区：$|A|\le|B|$ 与 $|B|\le|A|$ 不能同时成立，否则矛盾。** → 正解：可以同时成立，此时由 Cantor–Bernstein 定理可知 $|A|=|B|$，并不矛盾。
- **误区：$\mathbb R$ 不可数是因为它有"很多"小数位，所以每个不可数集都比 $\mathbb R$ "大"。** → 正解：不可数集的基数未必大于 $\mathfrak c$；由 Cantor 定理，$\mathcal P(\mathbb R)$ 的基数严格大于 $\mathfrak c$，但 $\mathbb R$ 本身只是连续统基数。
- **误区：可数集与有限集是同一类。** → 正解：可数集包括有限集和可无限列举的集合；无限可数集与有限集基数不同。

## 自查问题

1. 证明 $\mathbb N\times\mathbb N$ 可数，并由此说明 $\mathbb Q$ 可数。
2. 用区间套法证明 $[0,1]$ 不可数；若改用十进制对角线法，需要处理什么技术细节？
3. 叙述 Cantor–Bernstein 定理，并说明它为何能帮助我们证明 $(0,1)$ 与 $[0,1]$ 对等。
4. 判断"可数个可数集的并可数"能否推广到不可数个可数集的并，并给出正反例。
5. 比较 $|\mathbb N|$、$|\mathbb Q|$、$|\mathbb R|$ 与 $|\mathcal P(\mathbb N)|$ 的大小关系，并说明理由。

（答案与解析见对应习题：`math/real-analysis/sets-cardinality#1` 等。）
