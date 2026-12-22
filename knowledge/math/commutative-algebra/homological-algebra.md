---
id: math/commutative-algebra/homological-algebra
title: 同调代数初步
subject: math
course: 交换代数
courseSlug: commutative-algebra
order: 6
difficulty: 5
prerequisites: [math/commutative-algebra/modules]
related: []
tags: [复形, 投射分解, Tor, Ext, 整体维数, Koszul复形]
---

# 同调代数初步

## 定位

同调代数用"链复形 + 取同调"把模论中"解方程、测失效"的问题代数化：短正合列是否分裂、模是否平坦、扩张如何分类，都由 $\operatorname{Tor}$ 与 $\operatorname{Ext}$ 统一回答。对交换代数而言，它给出整体维数、正则局部环、Koszul 复形与 Hilbert 合系定理；它是代数几何中层上同调、对偶与形变理论的源头。本节点是课程的收尾：此前关于 Noether 环、局部化、维数的所有工具，在这里汇成"用自由分解测量复杂度"的思想。

## 知识清单

- 复形、链映射、同调群与短正合列的长正合列
- 投射模、内射模与投射分解、内射分解
- Tor 的定义（自由/投射分解张量）、对称性与基本性质
- Ext 的定义（投射分解取 Hom）、$\operatorname{Ext}^1$ 与扩张的分类
- Tor 判定平坦：$M$ 平坦 $\iff\operatorname{Tor}_1(M,N)=0$ 对所有 $N$
- 计算例：$\operatorname{Tor}_i(\mathbb Z/m,\mathbb Z/n)$、$\operatorname{Ext}^1(\mathbb Z/m,\mathbb Z)$、$\operatorname{Tor}_1(R/I,R/J)$
- 整体维数（gl.dim）与部分示例
- 正则局部环与 Bhatia–Auslander–Buchsbaum–Serre 定理
- Hilbert 合冲定理；Koszul 复形
- 局部化与 Tor 交换；Tor 与直极限交换

## 核心内容

### 1. 复形与同调

设 $R$ 是环。**链复形**是 $R$-模与同态的序列
$$C_\bullet:\quad\cdots\longrightarrow C_{i+1}\xrightarrow{\ d_{i+1}\ }C_i\xrightarrow{\ d_i\ }C_{i-1}\longrightarrow\cdots,\qquad d_{i}\circ d_{i+1}=0.$$
称 $\operatorname{im}d_{i+1}$ 为 $i$-维边界，$\ker d_i$ 为 $i$-维闭链；**同调群**定义为
$$H_i(C_\bullet)=\ker d_i/\operatorname{im}d_{i+1}.$$
复形正合（exact）当且仅当它的所有同调群为零。对 $R$-模短正合列 $0\to M'\to M\to M''\to0$，有同调长正合列
$$\cdots\to H_i(M')\to H_i(M)\to H_i(M'')\xrightarrow{\ \delta\ }H_{i-1}(M')\to\cdots,$$
其中 $\delta$ 是连接同态。上同调复形 $C^\bullet$ 的 $H^i=\ker d^i/\operatorname{im}d^{i-1}$ 与链复形同理。

转置为同调（上同调）时指标反向：$\operatorname{Tor}_i$ 用链复形，$\operatorname{Ext}^i$ 用上同调。共变函子 $-\otimes N$ 是右正合但不是左正合，其失效由 $\operatorname{Tor}$ 度量；反变函子 $\operatorname{Hom}(-,N)$ 与共变函子 $\operatorname{Hom}(M,-)$ 都是左正合但不是右正合，其失效由 $\operatorname{Ext}$ 度量。

### 2. 投射模与内射模

$R$-模 $P$ 称为**投射模**，若对任意满射 $M\twoheadrightarrow N$ 与同态 $P\to N$，都存在提升 $P\to M$；等价地，$P$ 是自由模的直和项。$R$-模 $I$ 称为**内射模**，若对任意单射 $M\hookrightarrow N$ 与同态 $M\to I$，都可延拓到 $N\to I$；等价地，$\operatorname{Hom}_R(-,I)$ 是正合函子。

每个模都有投射分解（取自由模满射于它，继续取核的自由模满射，得到
$$\cdots\to P_2\to P_1\to P_0\to M\to0,\quad P_i\ \text{投射或自由}$$
）与内射分解（用 Baer 判据与足够多内射对象）。模 $M$ 的**投射维数** $\operatorname{pd}_R M$ 是其投射分解的最短长度；$\operatorname{pd}M\le n$ 等价于存在长 $n$ 的投射分解 $0\to P_n\to\cdots\to P_0\to M\to0$。

### 3. $\operatorname{Tor}$ 与 $\operatorname{Ext}$ 的定义

取 $M$ 的投射分解 $P_\bullet\to M\to0$，张量 $N$ 得到链复形 $P_\bullet\otimes_R N$，定义
$$\operatorname{Tor}_i^R(M,N)=H_i(P_\bullet\otimes_R N).$$
取 $M$ 的投射分解 $P_\bullet\to M\to0$，对左正合反变函子 $\operatorname{Hom}_R(-,N)$ 得到上链复形，定义
$$\operatorname{Ext}_R^i(M,N)=H^i(\operatorname{Hom}_R(P_\bullet,N)).$$可以证明这些定义与分解的选择无关，并且 $\operatorname{Tor}_i^R(M,N)\cong\operatorname{Tor}_i^R(N,M)$。

基本性质：

- $\operatorname{Tor}_0(M,N)=M\otimes_R N$，$\operatorname{Ext}^0(M,N)=\operatorname{Hom}_R(M,N)$；
- 对任意 $N$，$\operatorname{Tor}_i(M,N)=0$（$i>0$）当且仅当 $M$ 平坦；特别地投射模平坦（自由模平坦）；
- $\operatorname{Tor}_i$ 与局部化交换：$S^{-1}\operatorname{Tor}_i^R(M,N)\cong \operatorname{Tor}_i^{S^{-1}R}(S^{-1}M,S^{-1}N)$；$\operatorname{Tor}_i$ 与直极限交换；
- 对短正合列 $0\to N'\to N\to N''\to0$，有
$$\cdots\to \operatorname{Tor}_{i+1}(M,N'')\to \operatorname{Tor}_i(M,N')\to \operatorname{Tor}_i(M,N)\to \operatorname{Tor}_i(M,N'')\to\cdots,$$
以及 $\operatorname{Ext}$ 的长正合列
$$0\to\operatorname{Hom}(M,N')\to\operatorname{Hom}(M,N)\to\operatorname{Hom}(M,N'')\to\operatorname{Ext}^1(M,N')\to\operatorname{Ext}^1(M,N)\to\cdots.$$

### 4. 关键计算

**例 1**：$\operatorname{Tor}_i(\mathbb Z/m,\mathbb Z/n)$。用自由分解 $0\to\mathbb Z\xrightarrow{\times m}\mathbb Z\to\mathbb Z/m\to0$，张量 $\mathbb Z/n$ 得 $\mathbb Z/n\xrightarrow{\times m}\mathbb Z/n$，故
$$\operatorname{Tor}_1(\mathbb Z/m,\mathbb Z/n)=\ker(\times m:\mathbb Z/n\to\mathbb Z/n)=\{x:\ mx\equiv0\pmod n\}\cong\mathbb Z/\gcd(m,n),$$
$\operatorname{Tor}_i=0$（$i\ge2$），且 $\operatorname{Tor}_0=\mathbb Z/\gcd(m,n)$。

**例 2**：$\operatorname{Ext}^1(\mathbb Z/m,\mathbb Z)$。用同一自由分解并对 $\mathbb Z$ 取 Hom：$0\to\mathbb Z\xrightarrow{\times m}\mathbb Z\to0$，故
$$\operatorname{Ext}^1(\mathbb Z/m,\mathbb Z)\cong\mathbb Z/m\mathbb Z.$$
更一般地 $\operatorname{Ext}^1(\mathbb Z/m,A)\cong A/mA$。

**例 3**：对理想 $I,J\subseteq R$，$\operatorname{Tor}_1(R/I,R/J)\cong (I\cap J)/IJ$。从 $0\to I\to R\to R/I\to0$ 张量 $R/J$ 得 $0\to\operatorname{Tor}_1(R/I,R/J)\to I\otimes R/J\cong I/IJ\to R/J$，右端映射单，故 Tor 就是 $I/IJ$ 中映入 $R/J$ 为零的元素的核，即 $(I\cap J)/IJ$。这解释了代数几何中"交的 Tor 分量"。

**例 4**：$\operatorname{Ext}^1(M,N)$ 分类扩张：短正合列 $0\to N\to E\to M\to0$ 的等价类与 $\operatorname{Ext}^1(M,N)$ 中的元素一一对应，零元对应分裂扩张。同样，短正合列 $0\to K\to P\to M\to0$ 中若 $P$ 投射，则 $\operatorname{Ext}^1(M,K)=0$ 当且仅当它分裂。

**例 5**：若 $0\to K\to F\to M\to0$ 中 $F$ 自由，则 $\operatorname{Tor}_1(M,N)=\ker(K\otimes N\to F\otimes N)$；由此可以递归计算。

### 5. 整体维数、正则局部环与 Hilbert 合系定理

模 $M$ 的**投射维数** $\operatorname{pd}_R M$ 是使存在长 $n$ 投射分解 $0\to P_n\to\cdots\to P_0\to M\to0$ 的最小 $n$（无则 $+\infty$）。环 $R$ 的**整体维数**（global dimension）定义为
$$\operatorname{gl.dim}R=\sup_M\operatorname{pd}_R M.$$
基本例子：域的整体维数是 $0$（每个模投射）；$\operatorname{gl.dim}\mathbb Z=1$（$\mathbb Z$ 是主理想整环，其自由模的子模都是自由/投射，而 $\mathbb Z/n$ 不能有长度 $0$ 的投射分解）；$k[x_1,\dots,x_n]$ 的整体维数为 $n$。

**Hilbert 合冲定理（syzygy theorem）**：若 $k$ 是域，则 $k[x_1,\dots,x_n]$ 上每个有限生成分次模都有长度 $\le n$ 的自由分解。其证明用分次模的 Hilbert 函数递降（每取一次"合冲"核，Hilbert 函数的极点阶数下降一）；结合 Koszul 复形给出 $\operatorname{pd}k=n$，于是 $\operatorname{gl.dim}k[x_1,\dots,x_n]=n$。

**Koszul 复形**：对 $x_1,\dots,x_n\in R$，令 $K_i=\bigwedge^i R^n$，微分由外乘 $\wedge(x)$ 给出：
$$K_\bullet(x;R):\quad 0\to R\xrightarrow{\ x_1\ }R^2\to\cdots\to R^n\xrightarrow{(x_1,\dots,x_n)}R\to0.$$
（当 $n=2$ 时为 $0\to R\to R^2\to R\to0$，微分分别为 $1\mapsto(-x_2,x_1)$ 与 $(a,b)\mapsto ax_1+bx_2$。）若 $x_1,\dots,x_n$ 是 $R$ 中的正则序列（每个 $x_i$ 是非零因子的非零元，在每个商环中如此），则 $K_\bullet$ 正合，给出 $R/(x_1,\dots,x_n)$ 的长度 $n$ 自由分解。对 Noether 局部环 $(R,\mathfrak m)$，此复形是正则局部环 $R=k[x_1,\dots,x_n]_{(x)}$ 中剩余域 $k$ 的自由分解，说明 $\operatorname{pd}k=n$。

**Auslander–Buchsbaum–Serre 定理**：Noether 局部环 $(R,\mathfrak m)$ 有有限整体维数当且仅当它是正则局部环，此时 $\operatorname{gl.dim}R=\dim R$。对一般 Noether 环，$\operatorname{gl.dim}R<\infty$ 当且仅当每个 $R_{\mathfrak m}$（$\mathfrak m$ 极大）都是正则的，且此时 $\operatorname{gl.dim}R=\sup_{\mathfrak m}\dim R_{\mathfrak m}$。作为应用：$k[x,y]/(xy)$ 在原点的局部环维数 $1$ 但不正则，因此有无穷整体维数。另一定理：正则局部环是唯一分解整环。

## 关键推导与直觉

### 为什么 $\operatorname{Tor}$ 度量"非平坦性"

对短正合列 $0\to K\to F\to M\to0$ 张量 $N$，右正合性给出
$$K\otimes N\to F\otimes N\to M\otimes N\to0$$
正合，但一般不知道 $K\otimes N\to F\otimes N$ 是否单。它的核正是 $\operatorname{Tor}_1(M,N)$。直观上 $\operatorname{Tor}_1(M,N)$ 衡量"用 $N$ 与 $M$ 张量时，原本在 $K$ 中的元素被'压成零'的程度"；当 $M$ 平坦时它总是零，这正是平坦性的同调刻画。高阶的 $\operatorname{Tor}_i$ 度量的是"用 $N$ 张量破坏正合性的'循环'程度"。

### $\operatorname{Ext}^1$ 为什么分类扩张

给定 $0\to N\to E\to M\to0$，用投射分解 $P_1\to P_0\to M$ 提升 $E\to M$：$P_0\to M$ 可提升到 $E$，其核 $K\to N$ 是 $P_1$ 上的同态，于是给出 $\operatorname{Hom}(P_1,N)$ 中的一个上闭链；换提升只差上边缘（$\operatorname{Hom}(P_0,N)$ 的像），所以扩张类落在 $H^1=\operatorname{Ext}^1(M,N)$。反过来，给定上同调类可用"pushout"构造 $E=(P_0\oplus N)/\{(d(p),-\varphi(p))\}$。零类对应 $E\cong M\oplus N$ 的分裂扩张。这个构造解释了为什么 $\operatorname{Ext}^1$ 是"障碍的度量"。

### 从局部环到 Koszul 复形：为什么维数等于同调维数

正则局部环 $(R,\mathfrak m)$ 的 $\mathfrak m$ 可由 $d=\dim R$ 个参数 $x_1,\dots,x_d$ 生成；$\dim\mathfrak m/\mathfrak m^2=d$ 保证 $x_1,\dots,x_d$ 在 $\mathfrak m/\mathfrak m^2$ 中线性无关，是正则序列（在 Noether 局部环中，$\mathfrak m$ 的生成元构成正则序列当且仅当 $R$ 是 Cohen–Macaulay）。Koszul 复形给出 $R/\mathfrak m$ 的长度 $d$ 自由分解，从而 $\operatorname{pd}_R(R/\mathfrak m)=d$；反方向由"Hilbert 合冲"思想与 Auslander–Buchsbaum 等式，有限整体维数强制正则性。这体现了"维数=最长极小自由分解长度"的优美对偶。

## 常见误区

- 误区：$\operatorname{Tor}_1(M,N)=0$ 对某个 $N$ 成立就说明 $M$ 平坦。 → 正解：需对所有 $N$ 成立；例如 $\operatorname{Tor}_1(\mathbb Z/2,\mathbb Z/3)=0$ 但 $\mathbb Z/2$ 不平坦（$\operatorname{Tor}_1(\mathbb Z/2,\mathbb Z/2)=\mathbb Z/2$）。
- 误区：$\operatorname{Tor}$ 只定义在 $R$ 是整环或 Noether 环的情形。 → 正解：对任意环上任意模都可用投射/自由分解定义；计算时常利用整环的计算，但定义不需要。
- 误区：$\operatorname{Ext}^1(M,N)$ 就是 $\operatorname{Hom}(M,N)$ 的某种对偶。 → 正解：$\operatorname{Ext}^0=\operatorname{Hom}$，但 $\operatorname{Ext}^1$ 由 $M$ 的投射分解的一阶项决定，例如 $\operatorname{Ext}^1(\mathbb Z/m,\mathbb Z)=\mathbb Z/m$，不能仅由 Hom 得到。
- 误区：每个模的投射分解唯一。 → 正解：不唯一，但 $\operatorname{Tor}$/$\operatorname{Ext}$ 与分解的选择无关（同调群在同伦意义下不变）。因此计算时可任取方便的自由分解。
- 误区：有限整体维数等价于有限维数。 → 正解："有限整体维数"要求每个模投射维数有限，是比"有限 Krull 维数"强得多的条件；对 Noether 局部环它有有限 Krull 维数还须正则才成立。
- 误区：$\operatorname{Ext}^1(M,N)=0$ 意味着 $M$ 投射。 → 正解：它只表明所有 $0\to N\to E\to M\to0$ 型的扩张分裂；取 $N=\mathbb Q/\mathbb Z$（可除群，内射），则对一切 $M$ 有 $\operatorname{Ext}^1(M,N)=0$，但 $M$ 未必投射。

## 自查问题

1. 写复形的同调定义，并说明为什么 $H_i$ 度量"复形偏离正合的的程度"。
2. 用 $0\to\mathbb Z\xrightarrow{\times2}\mathbb Z\to\mathbb Z/2\to0$ 计算 $\operatorname{Tor}_1(\mathbb Z/2,\mathbb Z/2)$ 与 $\operatorname{Ext}^1(\mathbb Z/2,\mathbb Z)$，并说明两者的区别。
3. 证明 $M$ 平坦当且仅当对所有 $N$ 有 $\operatorname{Tor}_1(M,N)=0$。
4. 证明 $\operatorname{Tor}_1(R/I,R/J)\cong(I\cap J)/IJ$，并解释它的几何含义。
5. 说明为什么正则局部环的整体维数等于其维数，并解释 $k[x,y]/(xy)$ 的原点局部环为何有无穷整体维数。

（答案与解析见对应习题：`math/commutative-algebra/homological-algebra#1` 等。）
