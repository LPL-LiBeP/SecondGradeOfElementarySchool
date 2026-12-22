---
id: math/functional-analysis/banach-hilbert
title: Banach 空间与 Hilbert 空间
subject: math
course: 泛函分析
courseSlug: functional-analysis
order: 3
difficulty: 4
prerequisites: [math/functional-analysis/normed-spaces]
related: []
tags: [Hilbert空间, 内积, 正交投影, Riesz表示]
---

# Banach 空间与 Hilbert 空间

## 定位

赋范空间统一了极限，却缺少“角度”与正交结构。Hilbert 空间是完备的内积空间，它把有限维线性代数中的投影、坐标展开与正交分解推广到无穷维，是量子力学、偏微分方程与 Fourier 分析的标准舞台。本节点建立内积、投影定理、Riesz 表示与标准正交基，并对照 Banach 空间说明：哪些结论只依赖完备性，哪些结论本质地依赖内积。

## 知识清单

- 内积空间的定义、Cauchy–Schwarz 不等式与诱导范数
- 平行四边形法则与极化恒等式
- Hilbert 空间及例子：$\ell^2$、$L^2(\mu)$、$H^s$
- 正交性、勾股定理与最佳逼近
- 投影定理与正交分解
- Riesz 表示定理
- 标准正交基、Bessel 不等式、Parseval 等式
- 可分 Hilbert 空间与 Hilbert 空间上的伴随算子

## 核心内容

### 1. 内积与 Cauchy–Schwarz 不等式

设 $H$ 是 $\mathbb K$（$\mathbb R$ 或 $\mathbb C$）上的线性空间。**内积**是映射 $\langle\cdot,\cdot\rangle:H\times H\to\mathbb K$，它对第一变量线性，对第二变量共轭线性，满足
$$\langle x,y\rangle=\overline{\langle y,x\rangle},\qquad \langle x,x\rangle\ge0,\quad \langle x,x\rangle=0\iff x=0.$$
令 $\|x\|=\sqrt{\langle x,x\rangle}$。**Cauchy–Schwarz 不等式**
$$|\langle x,y\rangle|\le\|x\|\,\|y\|$$
揭示内积被范数控制：把 $x$ 投影到 $y$ 方向，或对二次式 $\|x-ty\|^2\ge0$ 取判别式即可证明；等号成立当且仅当 $x,y$ 线性相关。由此可得范数的三角不等式
$$\|x+y\|^2=\|x\|^2+2\operatorname{Re}\langle x,y\rangle+\|y\|^2\le(\|x\|+\|y\|)^2.$$
基本例子：$\ell^2$ 上的 $\langle x,y\rangle=\sum x_n\overline{y_n}$；$L^2(\mu)$ 上的 $\langle f,g\rangle=\int f\overline g\,d\mu$；有限维欧氏空间；Sobolev 空间 $H^1$ 上的 $\langle f,g\rangle=\int(f\bar g+\nabla f\cdot\nabla\bar g)$。

### 2. 平行四边形法则与极化恒等式

由展开式立即得到**平行四边形法则**
$$\|x+y\|^2+\|x-y\|^2=2(\|x\|^2+\|y\|^2).$$
它的几何含义是：平行四边形两条对角线平方和等于四条边平方和。反之，**Jordan–von Neumann 定理**：若 Banach 空间的范数满足平行四边形法则，则它由某个内积通过 $\|x\|^2=\langle x,x\rangle$ 给出。内积可由范数通过**极化恒等式**恢复（第一变量线性约定）：
$$\langle x,y\rangle=\frac14\bigl(\|x+y\|^2-\|x-y\|^2+i\|x+iy\|^2-i\|x-iy\|^2\bigr).$$
因此判断一个范数是否来自内积，最方便的必要条件就是检验平行四边形法则。例如 $\ell^1$ 中取 $e_1,e_2$，左边 $\|e_1+e_2\|_1^2+\|e_1-e_2\|_1^2=4+4=8$，右边 $2(1+1)=4$，故 $\ell^1$ 不是 Hilbert 空间；$C[0,1]$ 的 $\sup$ 范数同样违反此法则。

### 3. Hilbert 空间与例子

完备的内积空间称为 **Hilbert 空间**。例子：

- $\mathbb K^n$ 与 $\ell^2$ 完备，故为 Hilbert 空间；
- $L^2(\mu)$ 完备，是测度论中最重要的一类；
- $H^s(\mathbb R^n)=\{u:\int(1+|\xi|^2)^s|\hat u(\xi)|^2\,d\xi<\infty\}$ 是 Hilbert 空间，内积由加权 Fourier 积分给出；$H^1_0(\Omega)$ 也是 Hilbert 空间；
- 每个有限维内积空间都是 Hilbert 空间。

反例：$C[0,1]$ 若赋 $L^2$ 内积 $\int f\bar g$ 则不完备（其完备化是 $L^2[0,1]$）；$C[0,1]$ 赋 $\sup$ 范数是 Banach 空间但不是 Hilbert 空间（平行四边形法则不成立）；$\ell^1$ 同样只是 Banach 空间。

Hilbert 空间是可分的，当且仅当它存在可数的标准正交基；此时它与 $\ell^2$ 等距同构。非可分的例子是 $\ell^2(I)$（$I$ 不可数），其标准正交基为 $\{e_i\}_{i\in I}$。按定义，无穷维可分 Hilbert 空间在等距同构意义下只有 $\ell^2$ 一个。

### 4. 正交性、投影定理与最佳逼近

若 $\langle x,y\rangle=0$，称 $x,y$ 正交，记 $x\perp y$。正交向量满足勾股定理 $\|x+y\|^2=\|x\|^2+\|y\|^2$。对集合 $M\subset H$，令
$$M^\perp=\{x\in H:\langle x,m\rangle=0\ \forall m\in M\}.$$
$M^\perp$ 是闭子空间。

**投影定理**：设 $M$ 是 Hilbert 空间 $H$ 的闭子空间，则
$$H=M\oplus M^\perp.$$
即每个 $x\in H$ 可唯一写成 $x=P_Mx+(x-P_Mx)$，其中 $P_Mx\in M$、$x-P_Mx\in M^\perp$；并且
$$\|x-P_Mx\|=\operatorname{dist}(x,M)=\inf_{m\in M}\|x-m\|.$$
$P_M$ 是线性有界算子，满足 $P_M^2=P_M$、$P_M^*=P_M$（自伴）、$\|P_M\|\le1$。更一般地，对闭凸集 $C$，最近点 $P_Cx$ 存在唯一（但未必线性），特征是
$$\operatorname{Re}\langle x-P_Cx,y-P_Cx\rangle\le0\qquad(\forall y\in C).$$
投影定理的证明用平行四边形法则：取 $x_n\in M$ 使 $\|x-x_n\|\to d$，对 $\frac{x_n-x_m}{2}$ 使用平行四边形法则可得 $\{x_n\}$ 是 Cauchy 列；由 $M$ 闭得 $x_0=\lim x_n\in M$，且 $x-x_0\perp M$（否则沿正交方向移动会进一步减小距离）。

### 5. Riesz 表示定理

**定理**：设 $H$ 是 Hilbert 空间，$f:H\to\mathbb K$ 是有界线性泛函，则存在唯一 $y\in H$ 使得
$$f(x)=\langle x,y\rangle\quad(\forall x\in H),\qquad \|f\|=\|y\|.$$
若 $f=0$ 取 $y=0$。若 $f\ne0$，令 $N=\ker f$。$N$ 是闭子空间且 $N\ne H$，由投影定理取 $z\in N^\perp$、$\|z\|=1$。记 $\alpha=f(z)$，则对 $x\in H$，$x-f(x)\alpha^{-1}z\in N$，所以
$$\langle x,\overline{\alpha}z\rangle=f(x),$$
即 $y=\overline{\alpha}z$。唯一性来自内积的非退化性。取 $x=y/\|y\|$ 可得 $|f(x)|=\|y\|$，故 $\|f\|=\|y\|$。

这个定理给出共轭线性的等距映射 $H\to H^*$，$y\mapsto\langle\cdot,y\rangle$；因此 Hilbert 空间是自对偶的。在一般 Banach 空间中 $X^*$ 可能远大于 $X$，例如 $\ell^{1*}\cong\ell^\infty$；这说明 Riesz 表示定理本质地使用了内积与完备性。

### 6. 标准正交基、Bessel 与 Parseval

若 $\{e_\alpha\}_{\alpha\in A}\subset H$ 满足 $\langle e_\alpha,e_\beta\rangle=\delta_{\alpha\beta}$，称其为**标准正交集**。对可数标准正交集 $\{e_n\}$ 与任意 $x\in H$，有 **Bessel 不等式**
$$\sum_{n=1}^\infty|\langle x,e_n\rangle|^2\le\|x\|^2,$$
因为对任意 $N$，$\|x-\sum_{n=1}^N\langle x,e_n\rangle e_n\|^2=\|x\|^2-\sum_{n=1}^N|\langle x,e_n\rangle|^2\ge0$。若等号对所有 $x$ 成立，称其为**标准正交基**（此时 $\overline{\operatorname{span}}\{e_n\}=H$），并有 **Parseval 等式**
$$\|x\|^2=\sum_{n=1}^\infty|\langle x,e_n\rangle|^2,\qquad x=\sum_{n=1}^\infty\langle x,e_n\rangle e_n,$$
级数在 $H$ 范数下收敛。由 Gram–Schmidt 过程可把可分的线性无关集正交化并标准化。可分 Hilbert 空间的任一标准正交基可数，映射 $x\mapsto(\langle x,e_n\rangle)_{n\ge1}$ 是从 $H$ 到 $\ell^2$ 的等距同构（需要完备性与 Parseval）。

在 Hilbert 空间上，对 $T\in B(H)$，存在唯一 $T^*\in B(H)$ 使 $\langle Tx,y\rangle=\langle x,T^*y\rangle$（对每个固定 $y$，用 Riesz 表示定理定义）。称 $T$ **自伴**若 $T=T^*$；**酉**若 $T^*T=TT^*=I$；**正规**若 $TT^*=T^*T$。正交投影是自伴幂等算子，这一组概念是谱理论的起点。

## 关键推导与直觉

### 1. 平行四边形法则是“内积”的指纹

若范数来自内积，展开 $\|x\pm y\|^2$ 时交叉项是 $\pm2\operatorname{Re}\langle x,y\rangle$，相加即得平行四边形法则。反过来，平行四边形法则保证用极化恒等式定义的 $\langle\cdot,\cdot\rangle$ 满足内积公理。于是：**Hilbert 空间 = 范数满足平行四边形法则的 Banach 空间**。这也解释了为什么 $\ell^1$、$\ell^\infty$、$C[0,1]$（$\sup$ 范数）不是 Hilbert 空间：它们的单位球有“方角”，不可能是椭球面。

### 2. 投影定理的变分证明

对闭凸集 $C$ 与 $x\notin C$，取 $x_n\in C$ 使 $\|x-x_n\|\to d=\operatorname{dist}(x,C)$。由平行四边形法则，
$$\|x_n-x_m\|^2=2\|x-x_n\|^2+2\|x-x_m\|^2-4\Big\|x-\frac{x_n+x_m}{2}\Big\|^2\le2(\|x-x_n\|^2+\|x-x_m\|^2)-4d^2\to0,$$
其中用了 $\frac{x_n+x_m}{2}\in C$。于是 $\{x_n\}$ 是 Cauchy 列，由 $C$ 闭得极限 $P_Cx\in C$。若 $y\in C$，函数 $t\mapsto\|x-(P_Cx+t(y-P_Cx))\|^2$ 在 $t=0$ 取极小值，求导得 $\operatorname{Re}\langle x-P_Cx,y-P_Cx\rangle\le0$。对子空间 $M$，取 $y=P_Mx\pm tm$ 可得 $x-P_Mx\perp M$；对 $M^\perp$ 同理。

### 3. Riesz 表示定理的几何图景

有界线性泛函 $f$ 的等值面是超平面，$\ker f$ 是其方向空间；$N^\perp$ 是一维的，因为若 $u,v\in N^\perp$ 线性无关，可张成二维空间，与 $f$ 在该空间上至多一维像矛盾。取 $z\in N^\perp$ 单位向量，$f$ 在该方向上作用；调整长度使得 $f(x)=\langle x,y\rangle$。这就是“泛函 = 内积”的几何含义，也是 $H\cong H^*$ 的来源。

### 4. Bessel 与 Parseval 的投影解释

Bessel 不等式正是 $P_{\operatorname{span}\{e_1,\dots,e_N\}}x=\sum_{n=1}^N\langle x,e_n\rangle e_n$ 的勾股分解：$\|x\|^2=\|P_Nx\|^2+\|x-P_Nx\|^2\ge\sum_{n\le N}|\langle x,e_n\rangle|^2$。若 $\{e_n\}$ 是标准正交基，则 $x-P_Nx\perp e_{N+1}$，范数趋于 $0$，于是 Parseval 成立。由此得到 $\ell^2$ 的完备性证明的逆向：任何 $\ell^2$ 序列 $(c_n)$ 对应 $H$ 中的级数 $\sum c_ne_n$，部分和是 Cauchy 列，极限存在并满足系数为 $c_n$。

## 常见误区

- **误区：内积空间都完备。** → 正解：$C[0,1]$ 赋 $\int f\bar g$ 不完备，其完备化是 $L^2[0,1]$；Hilbert 空间要求完备。
- **误区：Hilbert 空间就是 Banach 空间。** → 正解：Hilbert 一定是 Banach，反之不然（$\ell^1$、$C[0,1]$ 赋 $\sup$ 范数都不满足平行四边形法则）。
- **误区：任意子空间 $M$ 都有 $H=M\oplus M^\perp$。** → 正解：需 $M$ 闭；若 $M$ 稠密且 $M\ne H$，则 $M^\perp=\{0\}$，投影不存在，最佳逼近也可能不存在。
- **误区：Riesz 表示定理对任意 Banach 空间成立。** → 正解：它依赖内积；一般空间 $X^*$ 不必与 $X$ 等距，例如 $\ell^{1*}\cong\ell^\infty$。
- **误区：标准正交集一定是标准正交基。** → 正解：还需完备（极大）；例如 $\{e_n\}_{n\ge1}\subset\ell^2$ 是标准正交集，但不是 $\ell^2$ 的基。
- **误区：正交集一定可数。** → 正解：可分 Hilbert 空间中标准正交集至多可数（因为两两距离为 $1$），但一般 Hilbert 空间可有不可数标准正交基。
- **误区：Cauchy–Schwarz 等号只在 $x=y$ 时成立。** → 正解：等号当且仅当 $x,y$ 线性相关；$x=y$ 只是其中一种情形。
- **误区：Riesz 映射 $y\mapsto\langle\cdot,y\rangle$ 是线性的。** → 正解：若内积对第一变量线性，则该映射是共轭线性的；复情形写作 $\langle x,\cdot\rangle$ 才是线性的。

## 自查问题

1. 证明 Cauchy–Schwarz 不等式并说明等号成立的条件。
2. 验证 $\ell^1$ 的范数不满足平行四边形法则，因此它不是 Hilbert 空间。
3. 叙述投影定理；为什么 $M$ 必须闭？若 $M$ 不闭，最佳逼近一定存在吗？
4. 证明 Riesz 表示定理，并解释它为何说明 Hilbert 空间是自对偶的。
5. 证明 Bessel 不等式与 Parseval 等式；说明可分 Hilbert 空间为何等距同构于 $\ell^2$。

（答案与解析见对应习题 `math/functional-analysis/banach-hilbert#1` 等。）
