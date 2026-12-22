---
id: math/riemannian-geometry/homogeneous-spaces
title: 齐性空间与对称空间
subject: math
course: 黎曼几何
courseSlug: riemannian-geometry
order: 6
difficulty: 4
prerequisites: [math/riemannian-geometry/curvature-tensor]
related: []
tags: [齐性空间, 对称空间, Cartan分解, 非负曲率]
---

# 齐性空间与对称空间

## 定位

前面几个节点讨论了一般黎曼流形的局部理论（联络、测地线、曲率、Jacobi 场）。本节点转向对称性极强的两类流形：齐性空间（等距群可迁地作用）与对称空间（每点有一个中心对称的等距）。对称空间既是研究一般流形的模型和反例来源，又与 Lie 代数、Cartan 分解、非负曲率、以及 Lie 群的紧子群分类联系在一起。它是黎曼几何课程的一个收束，也为后续学习 Lie 群、球面定理、非正曲率流形与几何分析提供语言。

## 知识清单

- 等距、等距群，齐性黎曼流形的定义与例子；
- $G/H$ 上的 $G$-不变度量与 $\mathrm{Ad}(H)$-不变的 $\mathfrak m$ 上内积；
- 对称空间的定义：中心对称 $\sigma_p$ 的存在性、唯一性；
- 对称空间的基本性质：$\sigma_p(\exp_p tv)=\exp_p(-tv)$、$\nabla R=0$、等距群可迁；
- 对称空间与 Lie 代数：Cartan 分解 $\mathfrak g=\mathfrak h\oplus\mathfrak m$ 与对合 $\theta$；
- 曲率与 Lie 括号的关系：紧型 $K\ge0$、非紧型 $K\le0$；
- 例子：欧氏空间、球面、双曲空间、紧 Lie 群、格拉斯曼流形、对称正定矩阵空间；
- 对称空间的分类：单连通对称空间分解为欧氏因子、紧型、非紧型；非紧型 $G/K$（$G$ 半单、$K$ 极大紧子群）；
- 秩（rank）与秩一对称空间；非正曲率对称空间与 Cartan–Hadamard。

## 核心内容

### 1. 齐性空间

设 $(M,g)$ 是黎曼流形。若等距群 $\mathrm{Isom}(M,g)$ 在 $M$ 上可迁，即对任意 $p,q\in M$ 存在等距 $f$ 使 $f(p)=q$，则称 $M$ 为**齐性黎曼流形**。此时取定原点 $o$，记 $H=\mathrm{Isom}(M)_o$ 为稳定子，则 $M$ 作为 $G$-空间同构于 $G/H$，其中 $G=\mathrm{Isom}(M)$（或取其含单位元的连通子群）。

在 $G/H$ 上，$G$-不变度量由切空间 $T_oM\cong\mathfrak m$ 上的一个 $\mathrm{Ad}(H)$-不变内积决定，其中 $\mathfrak g=\mathrm{Lie}(G)$、$\mathfrak h=\mathrm{Lie}(H)$，并选取 $\mathfrak h$ 的补空间 $\mathfrak m$（当 $H$ 紧时可用内积取正交补）。在 $G$ 半单、$H$ 紧的情形，Cartan 分解给出 $\mathfrak g=\mathfrak h\oplus\mathfrak m$ 且

$$[\mathfrak h,\mathfrak h]\subset\mathfrak h,\qquad [\mathfrak h,\mathfrak m]\subset\mathfrak m.$$

齐性空间的测地线、指数映射与曲率可以化到 Lie 代数上计算；但一般的齐性度量不唯一，测地线也未必是单参数子群，除非度量具有额外的自然约化（naturally reductive）或对称性。

### 2. 对称空间的定义与例子

一个连通完备黎曼流形 $M$ 称为**对称空间**，若对每个 $p\in M$ 存在等距 $\sigma_p$ 使

$$\sigma_p(p)=p,\qquad (d\sigma_p)_p=-\mathrm{id}_{T_pM}.$$

由等距由一点的值和该点的微分唯一确定，可知 $\sigma_p^2=\mathrm{id}$，$\sigma_p$ 称为关于 $p$ 的**中心对称**。它沿过 $p$ 的测地线满足

$$\sigma_p\bigl(\exp_p(tv)\bigr)=\exp_p(-tv),$$

即把测地线反向、把中点固定在 $p$。对称空间是齐性的：对任意 $p,q$，取连接它们的极小测地线的中点 $m$，则 $\sigma_m(p)=q$。因此等距群可迁。

**基本例子：**

- 欧氏空间 $\mathbb R^n$：$\sigma_p(x)=2p-x$；
- 球面 $S^n$：$\sigma_p(x)=-x+2\langle x,p\rangle p$（绕轴 $p$ 的 $\pi$ 旋转）；
- 双曲空间 $\mathbb H^n$：在双曲面模型中 $\sigma_p$ 是把 $p$ 映为 $-p$ 的洛伦兹等距的相应表达；
- 平坦环面 $\mathbb T^n=\mathbb R^n/\mathbb Z^n$：$\sigma_p(x)=2p-x\bmod\mathbb Z^n$；
- 紧 Lie 群 $K$ 配上双不变度量：$\sigma_g(x)=gx^{-1}g$；
- 格拉斯曼流形 $O(n)/(O(k)\times O(n-k))$（以及复格拉斯曼）；
- 对称正定矩阵空间 $\mathrm{Sym}^+(n)\cong GL(n,\mathbb R)/O(n)$（极分解），配仿射不变度量后是非紧型对称空间；
- 双曲平面 $\mathbb H^2\cong SL(2,\mathbb R)/SO(2)$。

**重要推论：** 对称空间满足 $\nabla R=0$，即曲率张量平行。理由是 $\sigma_p$ 是等距，$\nabla R$ 作为张量在 $p$ 处被 $(d\sigma_p)_p=-\mathrm{id}$ 作用；$\nabla R$ 有奇数个协变指标（关于 $R$ 的五阶张量），故在 $p$ 处 $\nabla R_p=-\nabla R_p$，即 $\nabla R_p=0$；由齐性，处处为零。反过来，完备单连通的 $\nabla R=0$ 流形必为对称空间。

### 3. Cartan 分解

设 $M$ 是对称空间，取 $p=o$。令 $G$ 为包含所有中心对称的等距群，$K=G_o$ 为稳定子。定义 $G$ 的自同构 $\sigma(g)=\sigma_o\,g\,\sigma_o$，在单位元处取微分得到对合 $\theta:\mathfrak g\to\mathfrak g$，$\theta^2=\mathrm{id}$。$\theta$ 的 $+1$ 特征空间是 $\mathfrak k=\mathrm{Lie}(K)$，$-1$ 特征空间记为 $\mathfrak m$。于是有向量空间直和

$$\mathfrak g=\mathfrak k\oplus\mathfrak m,$$

并且由 $\theta$ 是 Lie 代数自同构可得括号关系

$$[\mathfrak k,\mathfrak k]\subset\mathfrak k,\qquad [\mathfrak k,\mathfrak m]\subset\mathfrak m,\qquad [\mathfrak m,\mathfrak m]\subset\mathfrak k.$$

$\mathfrak m$ 通过 $X\mapsto \left.\frac{d}{dt}\right|_{0}\exp(tX)\cdot o$ 与 $T_oM$ 等同，且 $\mathrm{Ad}(K)$ 作用保持 $\mathfrak m$ 上的内积。注意 $\mathfrak m$ **不是** Lie 子代数（因为 $[\mathfrak m,\mathfrak m]\subset\mathfrak k$），这是初学者最容易忽略的一点。

对称空间的截面曲率在原点由括号的平方给出。在由 Killing 型诱导的标准度量下，对 $X,Y\in\mathfrak m$：

- 紧型（$K$ 紧、$G$ 半单紧）时 $K(X,Y)=|([X,Y])|^2\ge0$；
- 非紧型（$G$ 半单、$K$ 极大紧）时 $K(X,Y)=-|([X,Y])|^2\le0$。

更准确地，原点处 $R(X,Y)Z=\mp[[X,Y],Z]$（紧型取负号、非紧型取正号，度量由 $-B$ 或 $B$ 给出），截面曲率 $K(X,Y)=\langle R(X,Y)Y,X\rangle$。这一公式把曲率的具体计算转化为 Lie 括号，是 Lie 群框架下算曲率的常用办法。

### 4. 对称空间的整体结构与分类

对称空间的对称性很强，使得其整体结构可以完全由代数数据描述。核心结论是：

1. **等距群与稳定子：** $G^{\circ}$（恒等元连通分支）在 $M$ 上可迁，稳定子 $K$ 紧，且 $M\cong G/K$；
2. **单连通对称空间的分解：** $M\cong \mathbb R^d\times M_{\mathrm{cp}}\times M_{\mathrm{nc}}$，其中 $M_{\mathrm{cp}}$ 为紧型对称空间（截面曲率 $\ge0$）之积，$M_{\mathrm{nc}}$ 为非紧型对称空间（截面曲率 $\le0$）之积；
3. **非紧型的描述：** 若 $M$ 单连通、非紧型，则 $M\cong G/K$，其中 $G$ 是连通半单 Lie 群，$K$ 是极大紧子群，度量为 Killing 型诱导的度量；由 Cartan–Hadamard 定理（$K\le0$），$\exp_o:T_oM\to M$ 是微分同胚，$M$ 微分同胚于欧氏空间；
4. **紧型：** 单连通紧型对称空间形如 $G/K$，$G$ 紧半单、$K$ 为闭子群且 $\mathrm{rank}(K)=\mathrm{rank}(G)$（Cartan 定理）；典型例子为 $S^n$、$\mathbb{CP}^n$、复/实格拉斯曼流形、紧 Lie 群；
5. **秩：** 对称空间的秩是其中最大平坦全测地子空间的维数。秩一的非紧型空间是双曲空间，秩一的紧型空间是球面、复射影空间、四元数射影空间与凯莱平面（$\mathbb{OP}^2$）；秩一对称空间具有丰富的刚性。

紧型对称空间满足 $K\ge0$，非紧型满足 $K\le0$，而一般的紧致对称空间可以由 $K\ge0$ 的例子看出：曲率可以取正也可以取零，但不会变号。对称空间不必是常曲率：例如 $\mathbb{CP}^n$（$n\ge2$）是秩一对称空间，但截面曲率在 $1/4$ 倍最大曲率到最大曲率之间变化。

## 关键推导与直觉

**中心对称与测地线反向。** 设 $\gamma$ 是过 $p$ 的测地线，$\gamma(0)=p$。因为 $\sigma_p$ 等距且 $\sigma_p(p)=p$、$(d\sigma_p)_p=-I$，所以 $\tilde\gamma(t)=\sigma_p(\gamma(t))$ 是满足 $\tilde\gamma(0)=p$、$\tilde\gamma'(0)=-\gamma'(0)$ 的测地线。测地线由初始条件唯一，故 $\tilde\gamma(t)=\gamma(-t)$，即 $\sigma_p(\exp_p tv)=\exp_p(-tv)$。几何上，中心对称把每条过 $p$ 的测地线在参数上反向；这与球面上“绕 $p$ 对应轴旋转 $\pi$”一致。

**$\nabla R=0$ 的奇偶性论证。** 对任意等距 $f$，$f^*\nabla=\nabla$，从而 $f^*(\nabla R)=\nabla R$。在 $p$ 处取 $f=\sigma_p$，$(df)_p=-I$，而 $\nabla R$ 是以 $R$ 的四个指标加上微商方向共五个协变指标的张量，因此 $(f^*\nabla R)_p=(-1)^5\nabla R_p=-\nabla R_p$，比较得 $\nabla R_p=0$。再由对称空间的齐性，$\nabla R=0$ 处处成立。这也说明“局部对称”（$\nabla R=0$）与“整体对称”之间的桥梁：完备单连通时二者等价。

**曲率由括号给出的直觉。** 在 Lie 群 $G$ 上取左不变联络，$[X,Y]$ 衡量两条坐标流的交换性；在对称空间中，测地线通过 $\exp$ 与单参数子群对应，而曲率由两个方向的括号 $[X,Y]$ 的范数平方控制。直观上，$[X,Y]$ 越大，沿 $X$ 和 $Y$ 两个方向的平移越不交换，测地线偏离越厉害，曲率绝对值越大。符号则由紧型与非紧型决定。

**非正曲率的整体后果。** 非紧型对称空间的截面曲率 $\le0$，结合 Cartan–Hadamard 定理，其指数映射是整体微分同胚；因此非紧型对称空间（单连通）拓扑上就是欧氏空间，不会出现周期性测地线或非平凡基本群。这解释了为什么非紧型对称空间的几何能被 $\mathfrak m$ 上的括号“线性化”：指数映射把非线性几何拉回到切空间。

## 常见误区

- **误区：齐性空间必为对称空间。** 正解：齐性只要求等距群可迁，如 $S^3$ 上带非双不变左不变度量的 Berger 球面是齐性的，但一般不是对称空间；对称空间要求每点存在中心对称。
- **误区：对称空间的每一点都有许多不同的中心对称。** 正解：连通的对称空间中，中心对称由“固定 $p$ 且在该点微分为 $-\mathrm{id}$”唯一确定。
- **误区：$\mathfrak m$ 是 Lie 子代数。** 正解：由 Cartan 分解，$[\mathfrak m,\mathfrak m]\subset\mathfrak k$ 而不是含于 $\mathfrak m$；只有 $[\mathfrak k,\mathfrak k]\subset\mathfrak k$。
- **误区：对称空间一定是常曲率空间。** 正解：只有少数秩一情形（球面、双曲空间，以及适当缩放的某些空间）才是常曲率；如 $\mathbb{CP}^n$ 对称但非共形平坦，截面曲率变化。
- **误区：$\nabla R=0$ 就推出常曲率。** 正解：对称空间满足 $\nabla R=0$，但 $\mathbb{CP}^n$ 的曲率不是常数；$R$ 的协变导数为零不等于 $R$ 在所有平面上取同一形式。
- **误区：齐性空间的黎曼度量唯一（差一个常数）。** 正解：$G/H$ 上的 $G$-不变度量对应于 $\mathfrak m$ 上 $\mathrm{Ad}(H)$-不变内积；当 $\mathrm{Ad}(H)$ 表示含多个不等价分量时通常有一族度量（如球面上的 Berger 度量）。
- **误区：单连通紧型对称空间的基本群都平凡，所以 $M$ 紧。** 正解：$G/K$ 是紧的，但 $K$ 未必单连通；$S^2=SO(3)/SO(2)$ 中 $SO(2)$ 单连通但群 $SO(3)$ 不单连通，分类时需区分 $G$ 与 $K$ 的拓扑。
- **误区：非紧型对称空间的截面曲率恒为负。** 正解：只能保证 $K\le0$，可以在某些平面上为零（如 $\mathbb R^n$ 因子或 $\mathfrak m$ 中出现交换方向时）；它可以是 Hadamard 流形但不是严格负曲率。

## 自查问题

1. 给出对称空间的定义并证明 $\sigma_p(\exp_p tv)=\exp_p(-tv)$。为什么对称空间是齐性的？
2. 证明对称空间满足 $\nabla R=0$；举例说明反之（在完备单连通条件下）为什么成立。
3. 写出对称空间的 Cartan 分解及三条括号关系，并解释为什么 $\mathfrak m$ 不是 Lie 子代数。
4. 怎样由 Lie 括号的平方判断对称空间截面曲率的符号？紧型与非紧型各对应什么符号？
5. 叙述单连通对称空间的分类定理，并举出紧型与非紧型秩一对称空间的例子。

以上问题的详细解答与相关练习见 `math/riemannian-geometry/homogeneous-spaces` 的习题。