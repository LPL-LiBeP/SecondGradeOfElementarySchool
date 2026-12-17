---
id: math/analysis/sequences
title: 数列极限与收敛准则
subject: math
course: 数学分析
courseSlug: analysis
order: 2
difficulty: 2
prerequisites: [math/analysis/real-numbers]
related: [math/analysis/limits-continuity]
tags: [数列极限, ε-N, 夹逼定理, 单调有界, Cauchy 准则, 子列]
---

# 数列极限与收敛准则

## 定位

极限概念的第一个严格实现。本节把"无限接近"翻译成 $\varepsilon$-$N$ 语言，建立收敛数列的性质与判别准则（夹逼、单调有界、Cauchy 准则），后续函数极限、级数、连续性都以它为基础。

## 知识清单

- 数列极限的 $\varepsilon$-$N$ 定义与几何意义
- 收敛数列的性质：唯一性、有界性、保号性、四则运算
- 夹逼定理
- 子列与收敛的关系（子列收敛于同极限；奇偶子列判别法）
- 单调有界定理
- Bolzano–Weierstrass 致密性定理
- Cauchy 收敛准则
- 重要极限：$\lim_{n\to\infty}(1+1/n)^n=e$、$\lim_{n\to\infty}\sqrt[n]{n}=1$
- Stolz 定理（求极限的辅助工具）

## 核心内容

### 1. $\varepsilon$-$N$ 定义

**定义**：$\lim_{n\to\infty}x_n=a$ 指

$$
\forall \varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n>N,\ |x_n-a|<\varepsilon.
$$

几何意义：对 $a$ 的任意 $\varepsilon$-邻域 $(a-\varepsilon,a+\varepsilon)$，数列中至多只有有限项落在其外。等价地，$\forall\varepsilon>0$，只有有限个 $n$ 使 $|x_n-a|\ge\varepsilon$。

若不存在这样的 $a$，称 $\{x_n\}$ **发散**；特别地，若 $\forall M>0$ 有 $N$ 使 $n>N$ 时 $x_n>M$，称 $x_n\to+\infty$。

常见证明模式：先"放大" $|x_n-a|$ 到只含 $n$ 的简单式子，再解不等式定 $N(\varepsilon)$。例如

$$
\left|\frac{2n+1}{n+3}-2\right|=\frac{5}{n+3}<\varepsilon \iff n>\frac{5}{\varepsilon}-3,
$$

取 $N=\lceil 5/\varepsilon\rceil$ 即可。

### 2. 收敛数列的性质

设 $x_n\to a$。

- **唯一性**：极限唯一。若又有 $x_n\to b$，取 $\varepsilon=|a-b|/2$，当 $n$ 充分大时 $x_n$ 同时在 $a,b$ 的两个邻域内，矛盾。
- **有界性**：收敛数列必有界（$\exists M,\ |x_n|\le M$）。证明：取 $\varepsilon=1$，存在 $N$ 使 $n>N$ 时 $|x_n|<|a|+1$，再加上前有限项取最大。反之不成立：$(-1)^n$ 有界而发散。
- **保号性**：若 $a>0$，则存在 $N$，当 $n>N$ 时 $x_n>a/2>0$。推论：若 $x_n\ge 0$ 对所有 $n$ 成立，则 $a\ge0$（注意不能推出 $a>0$）。
- **四则运算**：若 $x_n\to a$、$y_n\to b$，则

$$
x_n\pm y_n\to a\pm b,\qquad x_n y_n\to ab,\qquad \frac{x_n}{y_n}\to\frac{a}{b}\ (b\ne 0).
$$

- **夹逼定理**：若存在 $N_0$，当 $n>N_0$ 时 $y_n\le x_n\le z_n$，且 $y_n\to a$、$z_n\to a$，则 $x_n\to a$。
- **无穷小**：$x_n\to 0$ 称无穷小；有界量乘无穷小仍是无穷小。

### 3. 子列

- 若 $x_n\to a$，则任一子列 $x_{n_k}\to a$。
- 若子列 $\{x_{n_k}\}$ 收敛，其极限不一定是原极限。
- **奇偶子列判别法**：若 $x_{2k}\to a$ 且 $x_{2k-1}\to a$，则 $x_n\to a$。
- **发散判别**：若能找到两个子列收敛于不同极限（或某子列发散），则原数列发散。

### 4. 单调有界定理

**定理**：单调递增且有上界的数列收敛，且极限为 $\sup\{x_n\}$；单调递减且有下界的数列收敛，极限为 $\inf\{x_n\}$。

这是确界原理的直接推论（极限的存在性由完备性保证），也是处理递推数列最常用的工具。

### 5. Bolzano–Weierstrass 致密性定理

**定理**：有界数列必有收敛子列。

它等价于确界原理；常用反证/区间二分构造子列证明。注意它只保证"有收敛子列"，不保证原数列收敛。

### 6. Cauchy 收敛准则

**定理**：$\{x_n\}$ 收敛，当且仅当

$$
\forall\varepsilon>0,\ \exists N,\ \forall m,n>N,\ |x_m-x_n|<\varepsilon.
$$

等价说法：$\forall \varepsilon>0,\ \exists N,\ \forall n>N,\ p\in\mathbb{N},\ |x_{n+p}-x_n|<\varepsilon$。

与定义的区别：定义要求事先知道极限 $a$，Cauchy 准则只看数列内部项与项的靠近程度，因此可直接用于判定"收敛"，但无法给出极限值。Cauchy 准则的成立本质上是实数完备性的体现。

### 7. 重要极限与 Stolz 定理

- $e$ 的定义：$e=\lim_{n\to\infty}(1+1/n)^n$，且 $2<e<3$。数列单调增、有上界见"关键推导"。
- $\lim_{n\to\infty}\sqrt[n]{n}=1$。
- **Stolz 定理**（$\frac{*}{\infty}$ 型）：若 $y_n$ 严格增且 $y_n\to+\infty$，且 $\lim\frac{x_{n+1}-x_n}{y_{n+1}-y_n}=L$，则 $\lim\frac{x_n}{y_n}=L$（$L$ 可为有限或 $+\infty$；$0/0$ 型有相应版本）。这是数列的"洛必达法则"。

## 关键推导与直觉

### 单调有界证明 $e$ 存在

令 $x_n=(1+1/n)^n$。用二项式定理展开：

$$
x_n=\sum_{k=0}^{n}\binom{n}{k}\frac{1}{n^k}
=\sum_{k=0}^{n}\frac{1}{k!}\prod_{j=0}^{k-1}\left(1-\frac{j}{n}\right).
$$

固定 $k$ 时每个乘积因子随 $n$ 增大而增大，且 $x_{n+1}$ 的展开项比 $x_n$ 多一项且对应项更大，故 $x_n$ 单调增。又每项 $\le 1/k!$，于是

$$
x_n\le 1+1+\frac{1}{2!}+\frac{1}{3!}+\cdots+\frac{1}{n!}
< 1+1+\frac{1}{2}+\frac{1}{2^2}+\cdots+\frac{1}{2^{n-1}}<3.
$$

由单调有界定理极限存在，记为 $e$。

### 夹逼证明 $\sqrt[n]{n}\to 1$

设 $t_n=\sqrt[n]{n}-1\ge 0$，则 $n=(1+t_n)^n\ge 1+\frac{n(n-1)}{2}t_n^2$（只保留二项式展开中 $t_n^2$ 项），故

$$
t_n^2\le \frac{2}{n-1}\to 0,
$$

从而 $t_n\to 0$，即 $\sqrt[n]{n}\to 1$。

### 为什么用 Cauchy 准则判定发散

调和数列 $H_n=1+\frac12+\cdots+\frac1n$：取 $m=2n$，有

$$
|H_{2n}-H_n|=\frac{1}{n+1}+\cdots+\frac{1}{2n}>\frac{n}{2n}=\frac12,
$$

不满足 Cauchy 准则（取 $\varepsilon=1/2$ 即可），故 $H_n$ 发散。这个证明不需要任何极限的猜测，体现了 Cauchy 准则"内部判定"的价值。

## 常见误区

- **误区：有界 $\implies$ 收敛。** → 正解：$(-1)^n$ 有界但发散；需要单调或满足 Cauchy 准则等附加条件。
- **误区：有一个子列收敛，则原数列收敛。** → 正解：仅知道子列收敛不够；需要所有子列（或足够"稠密"的两类子列）收敛于同一极限。例如 $x_n=(-1)^n$ 的偶子列收敛于 1，但原数列发散。
- **误区：$\varepsilon$-$N$ 定义中的 $N$ 与 $\varepsilon$ 无关。** → 正解：$N$ 一般依赖 $\varepsilon$，写作 $N(\varepsilon)$；$\varepsilon$ 越小 $N$ 通常越大。
- **误区：单调有界定理对"单调"数列就成立。** → 正解：必须同时有界（增数列要有上界，减数列要有下界）。
- **误区：Cauchy 准则中的 $|x_m-x_n|<\varepsilon$ 只需对相邻两项 $|x_{n+1}-x_n|$ 成立。** → 正解：相邻差趋于 0 不保证 Cauchy；例如 $x_n=\sqrt n$ 的相邻差 $\to0$，但 $x_n$ 发散。必须对所有 $m,n>N$（或所有步长 $p$）成立。

## 自查问题

1. 写出 $\lim_{n\to\infty}\frac{1}{n}=0$ 的 $\varepsilon$-$N$ 证明，并指出 $N$ 如何依赖 $\varepsilon$。
2. 为什么有界不足以保证收敛？举两个反例（一个发散有界，一个无界）。
3. 用单调有界定理说明 $x_1=1,\ x_{n+1}=\sqrt{2+x_n}$ 收敛，并求极限。
4. 若 $x_n$ 的奇数项子列与偶数项子列都收敛于 $a$，能否断言 $x_n\to a$？为什么？

（答案与解析见对应习题：`math/analysis/sequences#1` 等。）
