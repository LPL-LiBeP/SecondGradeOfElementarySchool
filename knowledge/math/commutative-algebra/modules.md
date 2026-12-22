---
id: math/commutative-algebra/modules
title: 模与模同态
subject: math
course: 交换代数
courseSlug: commutative-algebra
order: 1
difficulty: 4
prerequisites: [math/abstract-algebra/rings-ideals]
related: []
tags: [模, 模同态, 正合列, 自由模]
---

# 模与模同态

## 定位

模是向量空间在一般交换环上的推广，也是交换代数的基本语言：理想就是环的模，商环、局部化、Noether 性都要用模来表述。本节点建立模、同态、商模、自由模与正合列，并引入张量积，为后续的局部化与同调代数打基础。

## 知识清单

- 模的定义与等价表述（环同态 $R\to\operatorname{End}_{\mathbb Z}(M)$）
- 典型例子：理想、商环、自由模、阿贝尔群作为 $\mathbb Z$-模
- 子模、商模与模同态；核、像、余核
- 模的同构定理
- 自由模、基、秩；有限生成模与有限表示模
- 直和与直积
- 正合列、短正合列与分裂
- 张量积的定义、泛性质与右正合性
- 平坦模的初步概念
- Nakayama 引理（有限生成条件）

## 核心内容

### 1. 模的定义与例子

设 $R$ 是含幺交换环。一个 $R$-模是阿贝尔群 $(M,+)$ 连同标量乘法 $R\times M\to M$ 满足：$r(m+n)=rm+rn$，$(r+s)m=rm+sm$，$(rs)m=r(sm)$，$1m=m$。

**等价表述**：$R$-模结构等价于一个环同态 $\varphi:R\to\operatorname{End}_{\mathbb Z}(M)$，其中 $\varphi(r)(m)=rm$。因此“模”可以理解成“环在线性变换环中的一种作用”，而 $R$-模同态就是与所有 $\varphi(r)$ 交换的群同态。

例子如下。$R$ 自身是 $R$-模，其子模恰为理想；商环 $R/I$ 是 $R$-模，且 $r\cdot\bar x=\overline{rx}$ 良定义。$R^n$ 是自由模。任意阿贝尔群 $A$ 都是 $\mathbb Z$-模，$n\cdot a$ 为 $n$ 个 $a$ 相加；于是 $\mathbb Z$-模论就是阿贝尔群论。域 $k$ 上的模就是 $k$-向量空间。若 $\varphi:R\to S$ 是环同态，则 $S$ 通过 $r\cdot s=\varphi(r)s$ 成为 $R$-模。这些例子说明：模把“环上的线性代数”与“群上的表示”统一在同一框架中。

### 2. 同态、子模与商模

映射 $f:M\to N$ 称为 $R$-模同态，若 $f$ 是加法群同态且 $f(rm)=rf(m)$ 对一切 $r\in R,m\in M$ 成立。$\ker f$、$\operatorname{im} f$、$\operatorname{coker} f=N/\operatorname{im} f$ 都是 $R$-模。子模是 $M$ 的加法子群 $N$ 满足 $RN\subseteq N$；商模 $M/N$ 取加法商群并定义 $r\cdot(m+N)=rm+N$，因 $N$ 是子模而良定义。

**同构定理**与群的情形平行：$M/\ker f\cong\operatorname{im} f$；若 $K\subseteq N\subseteq M$ 是子模，则 $(M/K)/(N/K)\cong M/N$；$N/(N\cap K)\cong(N+K)/K$。证明只需验证对应的群同构是 $R$-线性的。

由元素 $x_1,\dots,x_n$ 生成的子模记作 $\sum_i Rx_i$。若 $M$ 能由有限个元素生成，则称 $M$ 有限生成；若还有关系 $R^m\to R^n\to M\to0$，则称 $M$ 有限表示。

### 3. 自由模与有限生成模

以集合 $I$ 为基的自由模 $R^{(I)}$ 是 $I$ 上坐标有限非零的 $R$-值函数全体，即直和 $\bigoplus_{i\in I}R$。其基为各标准向量。泛性质：任意映射 $I\to N$ 唯一地延拓为 $R$-线性的 $R^{(I)}\to N$。

当 $R\neq0$ 时，自由模的基数（秩）与基的选取无关；有限生成自由模 $R^n$ 的秩 $n$ 唯一。注意**有限生成不等于自由**：$\mathbb Z/2$ 是有限生成 $\mathbb Z$-模但不自由；$k[x,y]$ 的理想 $(x,y)$ 是有限生成模，却不能写成自由模 $R^r$（它的“秩”为 $1$，而非主理想，故不是自由模）。有限生成模的典型形状是 $R^n/K$；当 $K$ 也有限生成时就是有限表示模。

### 4. 正合列

称 $M'\xrightarrow{f}M\xrightarrow{g}M''$ 在 $M$ 处正合，若 $\operatorname{im} f=\ker g$；一个复形（相邻复合为零的序列）若处处正合，就称为正合列。短正合列是

$$
0\longrightarrow M'\xrightarrow{f}M\xrightarrow{g}M''\longrightarrow 0,
$$

即 $f$ 单、$g$ 满且 $\operatorname{im} f=\ker g$。任意子模 $N\subseteq M$ 都给出短正合列 $0\to N\to M\to M/N\to0$。

短正合列**分裂**，若存在 $R$-线性的 $s:M''\to M$ 使 $g\circ s=\operatorname{id}_{M''}$；等价地存在 $r:M\to M'$ 使 $r\circ f=\operatorname{id}_{M'}$，也等价于 $M\cong M'\oplus M''$ 且 $f,g$ 与自然嵌入、投影相容。例如

$$
0\longrightarrow\mathbb Z\xrightarrow{\times 2}\mathbb Z\longrightarrow\mathbb Z/2\mathbb Z\longrightarrow 0
$$

不分裂：若分裂则 $\mathbb Z\cong 2\mathbb Z\oplus\mathbb Z/2\mathbb Z$，但左边无挠、右边含非零 $2$-挠元，矛盾。这也说明“短正合列总分裂”只对向量空间成立。

### 5. 张量积

$M\otimes_R N$ 由符号 $m\otimes n$ 生成，并满足关系 $(m+m')\otimes n=m\otimes n+m'\otimes n$、$m\otimes(n+n')=m\otimes n+m\otimes n'$、$(rm)\otimes n=m\otimes(rn)$。其泛性质是：双线性映射 $M\times N\to P$ 与 $R$-线性映射 $M\otimes_R N\to P$ 一一对应。

基本性质：$R\otimes_R M\cong M$（$r\otimes m\mapsto rm$）；$(R/I)\otimes_R M\cong M/IM$；张量积与直和交换，且 $M\otimes N\cong N\otimes M$。张量积**右正合**：若 $M'\to M\to M''\to0$ 正合，则

$$
M'\otimes N\longrightarrow M\otimes N\longrightarrow M''\otimes N\longrightarrow0
$$

正合。它一般**不左正合**：把 $0\to\mathbb Z\xrightarrow{\times2}\mathbb Z\to\mathbb Z/2\to0$ 与 $\mathbb Z/2$ 作张量积，得到

$$
0\longrightarrow \mathbb Z/2\xrightarrow{\ \times 2\ } \mathbb Z/2\longrightarrow \mathbb Z/2\longrightarrow 0,
$$

左端映射是零，不再单射。若对所有 $N$ 张量积都保持正合，则称 $M$ 平坦；自由模平坦，因为 $\bigoplus R\otimes N\cong\bigoplus N$。局部化与张量积的关系 $S^{-1}M\cong S^{-1}R\otimes_RM$ 将在局部化一节用到。

### 6. Nakayama 引理

设 $R$ 是局部环，极大理想为 $\mathfrak m$，剩余域 $k=R/\mathfrak m$；设 $M$ 是有限生成 $R$-模。若 $M=\mathfrak m M$，则 $M=0$。更一般地，设 $I\subseteq\operatorname{Jac}(R)$（$I$ 含于所有极大理想之交），$M$ 有限生成，则 $IM=M\Rightarrow M=0$。

**证明要点**：取 $M$ 的最小生成元组 $x_1,\dots,x_n$。由 $M=IM$，每个 $x_i$ 可写成 $x_i=\sum_j a_{ij}x_j$，$a_{ij}\in I$。令 $A=(a_{ij})$，则 $(I_n-A)(x_1,\dots,x_n)^T=0$。因 $I\subseteq\operatorname{Jac}(R)$，$\det(I_n-A)\equiv1\pmod I$ 是单位，用伴随矩阵得 $x_i=0$，故 $M=0$。

另一常用形式：$M/\mathfrak mM$ 是 $k$-向量空间；若 $u_1,\dots,u_n\in M$ 的像构成它的一组基，则 $u_1,\dots,u_n$ 生成 $M$。这把“模的生成元个数”化归为“剩余域上向量空间的维数”，是局部环上最常用的极小生成元判别法。

## 关键推导与直觉

### 为什么张量积会“丢掉”单射性

张量积把双线性问题线性化，但 $\otimes_R N$ 是右正合函子。直觉上，$m\otimes n$ 只记录“模 $N$ 中的关系”：把 $0\to\mathbb Z\xrightarrow{\times2}\mathbb Z$ 与 $\mathbb Z/2$ 张量时，$2$ 在 $\mathbb Z/2$ 中变成 $0$，单射 $\times2$ 就被压成零映射。这正是挠元（torsion）的来源，也是 Tor 的动机：$\operatorname{Tor}_1^R(M,N)$ 精确地度量了张量积偏离左正合的程度。

### 为什么有限生成是 Nakayama 的关键

证明中“最小生成元组”的存在性、以及把 $M=IM$ 写成有限个 $x_j$ 的线性组合并用矩阵行列式，都依赖生成元有限。去掉有限生成条件结论会失败：取 $R=\mathbb Z_{(p)}$，$I=(p)$，$M=\mathbb Z[1/p]$，则 $pM=M$ 但 $M\neq0$。可以把它直观地理解为“无限生成元允许一个无穷矩阵关系，行列式论证抓不到它”。

## 常见误区

- **误区：有限生成模就是自由模。** → 正解：有限生成只给出满射 $R^n\to M$，核未必为零。$\mathbb Z/2$ 是有限生成 $\mathbb Z$-模但不自由；$k[x,y]$ 的理想 $(x,y)$ 也不是自由模。
- **误区：模的子模如果是有限生成模的子模，就一定有限生成。** → 正解：这需要 Noether 性。取 $R=k[x_1,x_2,\dots]$，$R$ 作为自身的模是有限生成（循环）的，但理想 $(x_1,x_2,\dots)$ 不是有限生成模。
- **误区：张量积保持左正合。** → 正解：张量积只有右正合；只有平坦模才对所有 $N$ 保持正合。上面 $\mathbb Z/2$ 的例子说明左端单射性可以丢失。
- **误区：任何短正合列都分裂。** → 正解：只有例如向量空间或自由模作为中间项等特殊情形才保证分裂；$0\to\mathbb Z\xrightarrow{\times2}\mathbb Z\to\mathbb Z/2\to0$ 就是反例。分裂与否实际上由 $\operatorname{Ext}^1$ 度量。
- **误区：Nakayama 引理对任意模都成立。** → 正解：必须有“有限生成”条件（以及 $I\subseteq\operatorname{Jac}(R)$）。$R=\mathbb Z_{(p)}$、$M=\mathbb Z[1/p]$ 满足 $pM=M$ 却 $M\neq0$，说明条件不能省。

## 自查问题

1. 写出模定义的等价表述，并说明为什么 $\mathbb Z$-模就是阿贝尔群。
2. 举出一个有限生成但不自由的模，并说明原因；再举出一个有限生成模的非有限生成子模。
3. 判断短正合列 $0\to2\mathbb Z\to\mathbb Z\to\mathbb Z/2\to0$ 是否分裂，并给出理由。
4. 说明张量积为什么只保证右正合；用 $0\to\mathbb Z\xrightarrow{\times2}\mathbb Z\to\mathbb Z/2\to0$ 举例。
5. Nakayama 引理的证明中哪一步用到了“有限生成”？去掉它会出现什么反例？

（答案与解析见对应习题：`math/commutative-algebra/modules#1` 等。）
