---
id: math/algebraic-number-theory/number-fields
title: 数域与代数整数
subject: math
course: 代数数论
courseSlug: algebraic-number-theory
order: 1
difficulty: 4
prerequisites: [math/abstract-algebra/fields-extensions]
related: []
tags: [数域, 代数整数, 整闭包, 迹与范数]
---

# 数域与代数整数

## 定位

代数数论的起点。把有理数域 $\mathbb{Q}$ 的有限扩张 $K$ 作为研究对象，定义其中的"整数"——代数整数，并证明它们构成一个环 $\mathcal{O}_K$。后续的 Dedekind 整环、理想分解、分歧与 $\zeta$ 函数都以 $\mathcal{O}_K$ 为舞台；本节解决的核心问题是：$\mathcal{O}_K$ 是什么、有多大、如何用迹与判别式度量它。

## 知识清单

- 数域与次数；实嵌入、复嵌入对与签名 $(r_1,r_2)$
- 代数整数的定义与等价刻画（首一整数多项式、极小多项式、特征多项式）
- 代数整数构成环；整闭包 $\mathcal{O}_K=K\cap\overline{\mathbb Z}$
- 极小多项式、共轭、迹 $\operatorname{Tr}$ 与范数 $N$
- 迹配对 $(x,y)\mapsto\operatorname{Tr}_{K/\mathbb{Q}}(xy)$ 的非退化性
- $\mathbb{Z}$-模结构：$\mathcal{O}_K$ 是秩 $n$ 的自由阿贝尔群
- 整数基、字段判别式 $d_K$ 及其与多项式判别式的关系
- 二次域、分圆域的整数环与判别式

## 核心内容

### 数域与嵌入

数域（number field）是 $\mathbb{Q}$ 的有限扩张 $K$，记 $n=[K:\mathbb{Q}]$。域嵌入 $\sigma:K\hookrightarrow\mathbb{C}$ 恰有 $n$ 个：其中 $r_1$ 个的像落在 $\mathbb{R}$，称为实嵌入；其余成对为 $\sigma,\bar\sigma$，称为复嵌入对，共 $r_2$ 对。于是
$$n=r_1+2r_2,\qquad (r_1,r_2)\text{ 称为 }K\text{ 的签名}.$$
若 $K=\mathbb{Q}(\alpha)$，$f$ 为 $\alpha$ 的极小多项式，则嵌入由 $\alpha$ 的 $n$ 个共轭根给出。全实（$r_2=0$）与全虚（$r_1=0$）是两类重要情形。

### 代数整数

称 $\alpha\in K$ 为代数整数（algebraic integer），若存在首一多项式 $f\in\mathbb{Z}[x]$ 使 $f(\alpha)=0$。等价条件有三：

1. $\alpha$ 的极小多项式属于 $\mathbb{Z}[x]$（首一）；
2. $\alpha$ 在 $\mathbb{Q}$ 上整；
3. $\mathbb{Z}[\alpha]$ 作为 $\mathbb{Z}$-模有限生成。

符号 $\overline{\mathbb Z}$ 表示 $\mathbb{C}$ 中全体代数整数的集合，$\mathcal{O}_K=K\cap\overline{\mathbb Z}$ 称为 $K$ 的整数环（ring of integers）。

**定理（整性成环）**：若 $\alpha,\beta$ 在 $\mathbb{Z}$ 上整，则 $\alpha\pm\beta$ 与 $\alpha\beta$ 也在 $\mathbb{Z}$ 上整，从而 $\mathcal{O}_K$ 是 $K$ 的子环。证明用 $\mathbb{Z}[\alpha]$、$\mathbb{Z}[\beta]$ 有限生成作 $\mathbb{Z}$-模，推出 $\mathbb{Z}[\alpha,\beta]$ 有限生成；其子模 $\mathbb{Z}[\alpha\pm\beta]$、$\mathbb{Z}[\alpha\beta]$ 也有限生成，再用等价刻画 (3)。

**整闭性**：若 $\alpha\in K$ 是某个首一 $\mathcal{O}_K[x]$ 多项式的根，则 $\alpha\in\mathcal{O}_K$。这是"整性传递"的直接结果。

### 极小多项式、迹与范数

设 $K=\mathbb{Q}(\alpha)$，$f_\alpha\in\mathbb{Q}[x]$ 为 $\alpha$ 的首一极小多项式，次数 $d$，共轭为 $\alpha_1,\dots,\alpha_d$。定义
$$\operatorname{Tr}_{K/\mathbb{Q}}(\alpha)=\sum_{i=1}^{n}\sigma_i(\alpha),\qquad N_{K/\mathbb{Q}}(\alpha)=\prod_{i=1}^{n}\sigma_i(\alpha),$$
其中 $\sigma_i$ 按重数取遍全部嵌入，且每个嵌入在每个共轭根上的值重复 $n/d$ 次。迹是 $\mathbb{Q}$-线性型，范数满足 $N(xy)=N(x)N(y)$。若 $\alpha\in\mathcal{O}_K$，则 $\operatorname{Tr}(\alpha),N(\alpha)\in\mathbb{Z}$；事实上特征多项式 $\prod_i(x-\sigma_i(\alpha))$ 的系数都是整数。

**迹配对**：$(x,y)\mapsto\operatorname{Tr}_{K/\mathbb{Q}}(xy)$ 是 $K$ 上非退化的对称双线性型。非退化源于可分性：若对一切 $y$ 有 $\operatorname{Tr}(xy)=0$，取 $y$ 在某个嵌入下为 $1$、其余嵌入下为 $0$（由中国剩余定理/线性代数可实现），得 $x=0$。限制到 $\mathcal{O}_K$ 上，其值落在 $\mathbb{Z}$ 中。

### $\mathbb{Z}$-模结构与整数基

$\mathcal{O}_K$ 是秩 $n$ 的自由阿贝尔群，即存在整数基 $\omega_1,\dots,\omega_n$ 使
$$\mathcal{O}_K=\mathbb{Z}\omega_1\oplus\cdots\oplus\mathbb{Z}\omega_n.$$
理由：先取 $K/\mathbb{Q}$ 的一组 $\mathbb{Q}$-基，乘适当的非零整数使它们进入 $\mathcal{O}_K$，得到秩 $n$ 的自由子模 $\Lambda\subseteq\mathcal{O}_K$；$\mathcal{O}_K/\Lambda$ 是有限生成的挠阿贝尔群（因为 $\mathcal{O}_K$ 整且在 $\Lambda$ 的 $\mathbb{Q}$-张成中），取自由部分与有限生成挠部分的基即可。上述 $\{\omega_i\}$ 称为整数基。

### 判别式

设 $\sigma_1,\dots,\sigma_n$ 为全部嵌入。对整数基定义
$$d_K=\det\bigl(\sigma_i(\omega_j)\bigr)^2.$$
它是不依赖整数基选取的整数：换基矩阵 $A\in\mathrm{GL}_n(\mathbb{Z})$ 给出行列式平方乘 $\det(A)^2=1$。等价地，
$$d_K=\det\bigl(\operatorname{Tr}_{K/\mathbb{Q}}(\omega_i\omega_j)\bigr).$$
判别式非零，因为嵌入矩阵可逆（迹配对非退化）。其符号为
$$\operatorname{sgn}(d_K)=(-1)^{r_2},$$
且对 $n\ge 2$ 总有 $|d_K|>1$。若 $\alpha$ 有整数基 $\{1,\alpha,\dots,\alpha^{n-1}\}$（即 $\mathcal{O}_K=\mathbb{Z}[\alpha]$），则 $d_K=\operatorname{disc}(f_\alpha)$；一般情形
$$\operatorname{disc}(f_\alpha)=[\mathcal{O}_K:\mathbb{Z}[\alpha]]^2\,d_K,$$
这正是"多项式判别式"与"字段判别式"的区别。

### 二次域与典型例子

设 $K=\mathbb{Q}(\sqrt{d})$，$d$ 为无平方因子非零整数。

- 若 $d\equiv 2,3\pmod 4$，则 $\mathcal{O}_K=\mathbb{Z}[\sqrt d]$，$d_K=4d$；
- 若 $d\equiv 1\pmod 4$，则 $\mathcal{O}_K=\mathbb{Z}\bigl[\frac{1+\sqrt d}{2}\bigr]$，$d_K=d$。

例如：$K=\mathbb{Q}(\sqrt2)$，$d_K=8$；$K=\mathbb{Q}(\sqrt5)$，$d_K=5$；$K=\mathbb{Q}(i)$，$d_K=-4$。$d_K$ 称为基本判别式（fundamental discriminant），它满足 $d_K\equiv0,1\pmod 4$ 且不是 $4$ 乘一个 $1\bmod 4$ 的平方自由数的形式。

分圆域：$K=\mathbb{Q}(\zeta_m)$，$\zeta_m$ 为 $m$ 次本原单位根，则 $\mathcal{O}_K=\mathbb{Z}[\zeta_m]$，次数 $\varphi(m)$，判别式为
$$d_K=\frac{m^{\varphi(m)}}{\displaystyle\prod_{p\mid m}p^{\varphi(m)/(p-1)}}$$
（符号按 $r_2$ 定）。特别地 $\mathbb{Q}(\zeta_3)=\mathbb{Q}(\sqrt{-3})$，$d_K=-3$。

### 计算示例

取 $K=\mathbb{Q}(\sqrt2)$，嵌入为 $\sqrt2\mapsto\pm\sqrt2$，整数环 $\mathcal{O}_K=\mathbb{Z}[\sqrt2]$。对 $\alpha=a+b\sqrt2$（$a,b\in\mathbb{Z}$），有
$$\operatorname{Tr}(\alpha)=2a,\qquad N(\alpha)=a^2-2b^2.$$
整数基 $\{1,\sqrt2\}$ 的嵌入矩阵为 $\begin{pmatrix}1&\sqrt2\\1&-\sqrt2\end{pmatrix}$，行列式 $-2\sqrt2$，平方得 $d_K=8$。$\alpha=1+\sqrt2$ 的范数为 $-1$，是可逆元，这在后面讨论单位群时会反复出现。

取 $K=\mathbb{Q}(\zeta_3)$，$\zeta_3^2+\zeta_3+1=0$。其整数环恰为 $\mathbb{Z}[\zeta_3]$，整数基 $\{1,\zeta_3\}$ 的判别式等于 $x^2+x+1$ 的判别式 $-3$，故 $d_K=-3$；并且 $\operatorname{Tr}(\zeta_3)=\zeta_3+\zeta_3^2=-1$，$N(\zeta_3)=1$。

对比 $K=\mathbb{Q}(\sqrt5)$：$x^2-5$ 的判别式为 $20$，而 $\mathcal{O}_K$ 的整数基 $\{1,\frac{1+\sqrt5}{2}\}$ 给出 $d_K=5$，恰好相差指数 $2$ 的平方。可见"多项式判别式 $=$ 指数平方 $\times$ 字段判别式"并非形式口号，而是每次计算都必须核对的实际差额。

### 与后续内容的接口

数域 $K$ 一旦给定，后续理论围绕三个"度量"展开：其一是 $\mathcal{O}_K$ 的理想结构——它不一定是主理想整环，需用理想分解与类群来衡量；其二是判别式 $d_K$——它既度量整数格的密度，也标记哪些素数在 $K$ 中分歧；其三是迹与范数——它们把 $K$ 中的乘法翻译成有理数，用于定义理想范数 $\mathfrak a\mapsto|\mathcal{O}_K/\mathfrak a|$ 并证明类群有限。因此在进入 Dedekind 整环与 Minkowski 理论之前，应把 $\mathcal{O}_K$ 的整数基、判别式与二次域的具体公式练到能随手算出。特别地，$K$ 的嵌入不仅给出迹与范数，也把 $\mathcal{O}_K$ 变成欧氏空间中的格，这正是 Minkowski 格点定理的入口。

最后强调：一个数域由 $\mathcal{O}_K$ 完全决定（$K=\operatorname{Frac}\mathcal{O}_K$），但不同的整数基或生成元选取会带来不同的计算路径；选择使判别式较小的整基往往能显著简化素理想分解的计算。选择不当时，表面上出现的"重复因子"可能只是指数带来的假象，而不代表真正的分歧。

## 关键推导与直觉

**1. 代数整数为什么成环。** 关键不是"根的加减乘还是根"（这并不显然），而是把"整"翻译成"有限生成模"：$\alpha$ 整 $\iff$ $\mathbb{Z}[\alpha]$ 有限生成。若 $\alpha,\beta$ 整，则 $\mathbb{Z}[\alpha,\beta]$ 由 $\{\alpha^i\beta^j:0\le i<d_\alpha,\ 0\le j<d_\beta\}$ 有限生成；它的子模 $\mathbb{Z}[\alpha\beta]$ 因 $\mathbb{Z}$ 是 Noether 环而有限生成，故 $\alpha\beta$ 整。$\alpha\pm\beta$ 同理。

**2. 判别式是"体积的平方"。** 把 $K$ 通过 $n$ 个嵌入嵌入到 $\mathbb{R}^{r_1}\times\mathbb{C}^{r_2}$，整数基的像生成一个格。其协体积为 $2^{-r_2}\sqrt{|d_K|}$；判别式正是这个格体积平方（去掉 $2^{-r_2}$ 因子）。换基只改变格的行列式 $\pm1$，故 $d_K$ 与基无关。这解释了后续 Minkowski 理论中 $d_K$ 为何决定格的密度。

**3. 为什么 $\mathcal{O}_K$ 不一定等于 $\mathbb{Z}[\sqrt d]$。** 以 $K=\mathbb{Q}(\sqrt5)$ 为例，$\frac{1+\sqrt5}{2}$ 是 $x^2-x-1$ 的根，因而是代数整数，却不在 $\mathbb{Z}[\sqrt5]$ 中；而且它是 $K$ 中"更小"的整数。取基 $\{1,\frac{1+\sqrt5}{2}\}$ 后判别式为 $5$，而 $\operatorname{disc}(x^2-5)=20$，正好差一个平方因子 $2^2$——$\mathbb{Z}[\sqrt5]$ 在 $\mathcal{O}_K$ 中的指数为 $2$。

## 常见误区

- **误区：代数整数就是普通整数。** → 正解：$\frac{1+\sqrt5}{2}$、$i$、$\zeta_3$ 都是代数整数，通常不是整数。整数只是 $\mathbb{Q}$ 中的代数整数（$\mathcal{O}_{\mathbb{Q}}=\mathbb{Z}$）。
- **误区：每个数域都能写成 $\mathcal{O}_K=\mathbb{Z}[\alpha]$。** → 正解：二次域 $\mathbb{Q}(\sqrt5)$ 已经给出反例，$\mathbb{Z}[\sqrt5]$ 指数为 $2$；存在整数环不是单生成的数域（例如某些三次域）。
- **误区：$\operatorname{disc}(f_\alpha)$ 就是 $d_K$。** → 正解：只有 $\mathcal{O}_K=\mathbb{Z}[\alpha]$ 时才相等，一般差指数平方：$\operatorname{disc}(f_\alpha)=[\mathcal{O}_K:\mathbb{Z}[\alpha]]^2d_K$。
- **误区：判别式的符号任意。** → 正解：$\operatorname{sgn}(d_K)=(-1)^{r_2}$；例如实二次域 $d_K>0$，虚二次域 $d_K<0$。
- **误区：代数整数的极小多项式可以是有理系数首一多项式。** → 正解：必须有整数系数；例如 $\frac12$ 的最小多项式 $2x-1$ 或 $x-\frac12$ 非整数系数，它不是代数整数。

## 自查问题

1. 代数整数与"整闭"的定义如何用有限生成模互相翻译？为什么这能证明整性成环？（习题 #3）
2. 迹配对为何非退化？它与 $\mathcal{O}_K$ 是自由 $\mathbb{Z}$-模有何关系？（习题 #5）
3. $d_K$ 与 $\operatorname{disc}(f_\alpha)$ 的一般关系是什么？用 $\mathbb{Q}(\sqrt5)$ 验证。（习题 #6）
4. 二次域的整数环何时由 $\sqrt d$ 生成、何时需要 $\frac{1+\sqrt d}{2}$？这由 $d$ 的什么条件决定？（习题 #4）
5. 判别式的符号与正负性由什么决定？为什么 $n\ge2$ 时 $|d_K|>1$？（习题 #8）
