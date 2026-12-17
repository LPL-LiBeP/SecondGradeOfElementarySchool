---
id: math/real-analysis/product-fubini
title: 乘积测度与 Fubini 定理
subject: math
course: 实变函数
courseSlug: real-analysis
order: 8
difficulty: 4
prerequisites: [math/real-analysis/convergence-theorems]
related: []
tags: [乘积测度, Fubini定理, Tonelli定理]
---

# 乘积测度与 Fubini 定理

## 定位

一维积分与多重积分、累次积分之间的换算，是分析中几乎每天都要用的技术。本节在 $\sigma$-有限测度空间上构造乘积测度，证明 Tonelli 定理与 Fubini 定理，给出"先对哪个变量积分都一样"的精确条件，并澄清忽略条件时的著名反例。它在概率论中是独立随机变量与乘积分布的基础，也是卷积、层饼表示与"切片再积分"的严格依据。

## 知识清单

- 乘积 $\sigma$-代数与矩形
- 乘积测度的构造、$\sigma$-有限性与唯一性
- 截面的可测性
- Tonelli 定理（非负可测函数）
- Fubini 定理（可积函数）
- 累次积分交换的条件与反例
- 典型应用：求和与积分交换、卷积、独立性、层饼表示

## 核心内容

### 1. 乘积 $\sigma$-代数与乘积测度

设 $(X,\mathcal A,\mu)$、$(Y,\mathcal B,\nu)$ 为测度空间。**乘积 $\sigma$-代数**定义为
$$
\mathcal A\otimes\mathcal B
=\sigma\bigl(\{A\times B:A\in\mathcal A,\ B\in\mathcal B\}\bigr),
$$
即由所有"矩形"生成的最小 $\sigma$-代数。必须用矩形**生成**而不是只取矩形本身，因为 $\mathcal A\otimes\mathcal B$ 中的集合一般不能写成单个 $E_1\times E_2$，但可以写成可数个矩形之并、交、补的极限。

**定理（乘积测度）**：若 $\mu,\nu$ 都是 $\sigma$-有限测度，则存在唯一测度 $\mu\times\nu$ 定义在 $\mathcal A\otimes\mathcal B$ 上，使
$$
(\mu\times\nu)(A\times B)=\mu(A)\nu(B),\qquad A\in\mathcal A,\ B\in\mathcal B.
$$
存在性：先在矩形族组成的半环上定义 $\rho(A\times B)=\mu(A)\nu(B)$，验证它有限可加（$\sigma$-有限保证可数可加性延拓），再用 Carathéodory 方法延拓到 $\mathcal A\otimes\mathcal B$。唯一性：所有满足该式的测度在一个 $\pi$-系上一致，由单调类（Dynkin）定理在生成的 $\sigma$-代数上一致。若 $\mu,\nu$ 有限，结论当然成立；若某个测度不是 $\sigma$-有限，延拓与唯一性都可能失效。

例如 $\mathbb R^{m+n}=\mathbb R^m\times\mathbb R^n$ 上的 Lebesgue 测度，就是两个 Lebesgue 测度的乘积测度的完备化。

### 2. 截面与 Tonelli 定理

对 $E\subset X\times Y$，定义截面
$$
E_x=\{y\in Y:(x,y)\in E\},\qquad E^y=\{x\in X:(x,y)\in E\}.
$$
若 $E\in\mathcal A\otimes\mathcal B$，则对每个 $x$，$E_x\in\mathcal B$；对每个 $y$，$E^y\in\mathcal A$。并且在 $\nu$ $\sigma$-有限时，$x\mapsto\nu(E_x)$ 是 $\mathcal A$-可测的。类似地，若 $f$ 是乘积可测函数，则每个截面 $f_x(y)=f(x,y)$、$f^y(x)=f(x,y)$ 可测；当 $f\ge0$ 或 $f\in L^1(\mu\times\nu)$ 时，$x\mapsto\int_Yf(x,y)\,d\nu(y)$ 可测（在 $\sigma$-有限条件下）。

**定理（Tonelli）**：设 $f:X\times Y\to[0,\infty]$ 是 $\mathcal A\otimes\mathcal B$-可测函数，则
$$
\int_{X\times Y}f\,d(\mu\times\nu)
=\int_X\left(\int_Yf(x,y)\,d\nu(y)\right)d\mu(x)
=\int_Y\left(\int_Xf(x,y)\,d\mu(x)\right)d\nu(y),
$$
三个积分都允许为 $+\infty$。非负性使所有单调逼近都合法，故不需要任何可积性假设。

证明思路：先对矩形指示函数 $\mathbf 1_{A\times B}$ 验证（这正是乘积测度的定义）；再由线性对矩形生成的非负简单函数验证；对一般非负可测 $f$，取非负简单函数列 $\varphi_n\uparrow f$，对两端用单调收敛定理。两个累次积分都满足同样的单调收敛，因此结果与先积哪个变量无关。

**可测集的形式**：取 $f=\mathbf 1_E$ 即得
$$
(\mu\times\nu)(E)=\int_X\nu(E_x)\,d\mu(x)=\int_Y\mu(E^y)\,d\nu(y),
$$
这正是"Cavalieri 原理"（切片求体积）的严格版本。

### 3. Fubini 定理

**定理（Fubini）**：设 $f\in L^1(X\times Y,\mu\times\nu)$，则
1. 对 $\mu$-a.e. 的 $x$，$f_x\in L^1(Y,\nu)$；对 $\nu$-a.e. 的 $y$，$f^y\in L^1(X,\mu)$；
2. $x\mapsto\int_Yf(x,y)\,d\nu(y)$ 属于 $L^1(X,\mu)$，$y\mapsto\int_Xf(x,y)\,d\mu(x)$ 属于 $L^1(Y,\nu)$；
3. 有
$$
\int_{X\times Y}f\,d(\mu\times\nu)
=\int_X\left(\int_Yf\,d\nu\right)d\mu
=\int_Y\left(\int_Xf\,d\mu\right)d\nu.
$$

**更便于检验的形式**：若 $f$ 乘积可测，且
$$
\int_X\left(\int_Y|f(x,y)|\,d\nu(y)\right)d\mu(x)<\infty
\quad\text{或}\quad
\int_Y\left(\int_X|f(x,y)|\,d\mu(x)\right)d\nu(y)<\infty,
$$
则 $f\in L^1(\mu\times\nu)$（由 Tonelli），Fubini 的三条结论全部成立。

证明：写 $f=f^+-f^-$，对非负函数 $f^+,f^-$ 分别用 Tonelli；由 $\int\int|f|=\int|f|<\infty$ 可知两个累次积分有限，且 $f\in L^1$，再相减即得。注意 Fubini 的结论包含"截面几乎处处可积"与"先积分得到的函数可积"，两者都由 Tonelli 对 $|f|$ 的控制给出。

### 4. 条件不可省：两个反例

**反例 1（不绝对可积，两个累次积分都存在却不相等）**：在 $[0,1]^2$ 上令
$$
f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}.
$$
对 $y>0$，有 $\frac{\partial}{\partial y}\frac{y}{x^2+y^2}=\frac{x^2-y^2}{(x^2+y^2)^2}$；对 $x>0$，有 $\frac{\partial}{\partial x}\frac{x}{x^2+y^2}=-\frac{x^2-y^2}{(x^2+y^2)^2}$。于是对 a.e. 的 $y$，
$$
\int_0^1f(x,y)\,dx=-\frac1{1+y^2},\qquad
\int_0^1\left(\int_0^1f(x,y)\,dx\right)dy=-\frac\pi4;
$$
对 a.e. 的 $x$ 同理得
$$
\int_0^1f(x,y)\,dy=\frac1{1+x^2},\qquad
\int_0^1\left(\int_0^1f(x,y)\,dy\right)dx=\frac\pi4.
$$
两个累次积分都存在且有限，却相差一个符号。原因在于 $f\notin L^1([0,1]^2)$：在原点附近 $|f|\asymp r^{-2}$，由极坐标
$$
\iint|f|\,dx\,dy\asymp\int_0^1\frac{dr}{r}=+\infty.
$$
这说明 Tonelli 的"非负"与 Fubini 的"绝对可积"不能省略；也说明"$f$ 两个变量分别可测、每个内层积分存在"远远不够。

**反例 2（$\sigma$-有限性不能省）**：在 $[0,1]\times[0,1]$ 上取 $\mu$ 为 Lebesgue 测度、$\nu$ 为计数测度，令 $f=\mathbf 1_\Delta$，其中 $\Delta=\{(x,x):x\in[0,1]\}$ 为对角线。按两种次序积分：
$$
\int_0^1\left(\int_0^1f(x,y)\,dm(x)\right)d\nu(y)
=\int_0^1 0\,d\nu(y)=0,
$$
因为对每个固定的 $y$，单点集 $\{y\}$ 的 Lebesgue 测度为 $0$；而
$$
\int_0^1\left(\int_0^1f(x,y)\,d\nu(y)\right)dm(x)
=\int_0^11\,dm(x)=1,
$$
因为对每个固定 $x$，计数测度给出 $\nu(\{x\})=1$。计数测度在不可数集 $[0,1]$ 上不是 $\sigma$-有限的，此时乘积测度的唯一性与 Fubini 定理都可能失效。这说明"$\sigma$-有限"不是纯技术性的假设。

### 5. 应用

- **求和与积分交换**：以计数测度作为乘积的一个因子，Tonelli/Fubini 给出
$$
\sum_k\int f_k=\int\sum_kf_k
$$
（$f_k\ge0$ 时无条件成立；变号时要求 $\sum_k\int|f_k|<\infty$）。
- **卷积**：对 $f,g\in L^1(\mathbb R)$，$(f*g)(x)=\int f(x-y)g(y)\,dy$ 由 Fubini 保证有定义、满足 $\|f*g\|_1\le\|f\|_1\|g\|_1$ 与结合律。
- **概率论中的独立性**：随机变量 $X,Y$ 独立等价于其联合分布是边缘分布的乘积测度；若独立且 $E|X|,E|Y|<\infty$，用 Fubini 可证 $E[XY]=E[X]E[Y]$。
- **层饼表示**：对 $f\ge0$，$f(x)=\int_0^\infty\mathbf 1_{\{f>t\}}(x)\,dt$；两边积分并用 Tonelli，得
$$
\int_Xf\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt,
$$
把函数积分化成分布函数的积分。
- **变量的"对称性"**：概率、体积、期望中"先对 $x$ 再对 $y$ 与反过来相同"，都是 Fubini 在绝对可积（或非负）条件下的体现。

## 关键推导与直觉

### 1. 乘积测度：从矩形到一般集合

矩形上的"面积 = 长 $\times$ 宽"是唯一自然的定义。所有有限个两两不交矩形之并的测度由有限可加性确定；再由 $\sigma$-有限性把可数可加性延拓到半环上，最后用 Carathéodory 方法得到 $\sigma$-代数上的测度。唯一性用到 $\pi$-系上的测度由它在生成 $\sigma$-代数上唯一确定（单调类定理）。之所以要求两个测度都 $\sigma$-有限，是因为在无限测度情形下，"矩形上的值"不能唯一确定"一般集合上的值"——反例 2 正是这种失控的体现。

### 2. Tonelli 与 Fubini 的分工

Tonelli 处理非负函数：先对指示函数（集合的截面测度）验证，再对简单函数用线性，最后对一般非负可测函数用单调收敛定理。由于非负函数允许积分取 $+\infty$，"先积哪个变量"不会产生无穷大相减的问题。

Fubini 处理变号函数：必须先用 $|f|$ 的可积性保证两个累次积分"绝对收敛"，再把正、负部分分开用 Tonelli。所谓"Fubini 的条件"，本质上是要求把变号函数拆成正部与负部之后，两部分的积分都不出现 $+\infty-\infty$。一旦不满足，累次积分就可能像反例 1 那样各取到不同的"方向性抵消"结果。

### 3. 反例 1 的几何图像

$f$ 在原点附近像 $r^{-2}$ 那样爆炸，而二维面积元是 $r\,dr\,d\theta$，所以总绝对积分按 $\int\frac{dr}{r}$ 发散。对固定的 $y>0$，先对 $x$ 积分时，原点附近的奇性被"沿 $x$ 方向"抹平，得到 $-\frac1{1+y^2}$；反过来先对 $y$ 积分得到 $+\frac1{1+x^2}$。两种次序在原点（零测集）附近做了不同的"截断"，而总质量无穷大，截断方式的不同就保留到了极限中。只要 $f$ 绝对可积，这部分质量就可控，两种截断必趋向同一个有限值。

### 4. $\sigma$-有限假设与"对角线"

反例 2 中，对角线在每个水平截面上只是单点（Lebesgue 零测），在每个竖直截面上却是计数测度意义下的"一个点"（计数测度值为 $1$）。两种测度"对点集的度量"完全不同：Lebesgue 测度看不到单点，计数测度却把每个单点都记成一份质量。当计数测度不是 $\sigma$-有限时，这种矛盾无法通过乘积测度的唯一延拓被约束，Fubini 的截面可积性与换序结论都会失效。

## 常见误区

- **误区：只要 $f$ 是可测函数，Fubini 定理就适用。** → 正解：还需要 $f\in L^1(\mu\times\nu)$，或至少一个累次积分的绝对值有限；反例 1 中 $f$ 可测且两个累次积分存在，却不相等。
- **误区：两个累次积分都存在且有限，就一定相等。** → 正解：变号函数需要绝对可积；反例 1 给出 $-\pi/4$ 与 $\pi/4$。只有非负情形的 Tonelli 可以无条件（可能都为 $+\infty$）。
- **误区：Tonelli 定理要求函数可积。** → 正解：Tonelli 只要求非负可测，积分允许为 $+\infty$；可积性是 Fubini 需要的。
- **误区：乘积测度的唯一性与 Fubini 定理不需要 $\sigma$-有限假设。** → 正解：两个测度之一不 $\sigma$-有限时，唯一性与换序都可能失效；反例 2 中计数测度即非 $\sigma$-有限。
- **误区：函数对每个变量分别可测，就一定是乘积可测的。** → 正解：分别可测一般不蕴含联合可测。取 $[0,1]$ 的非 Borel 子集 $A$，则 $f=\mathbf 1_{\{(x,x):x\in A\}}$ 对每个变量可测，但该集合不是 Borel 集，故 $f$ 不乘积可测。
- **误区：若 $E$ 的乘积测度为零，则每个截面的测度都为零。** → 正解：只能得到对 a.e. 的 $x$，$\nu(E_x)=0$；例外截面可以组成一个零测集。
- **误区：Fubini 对级数无条件成立。** → 正解：非负项（Tonelli）或绝对收敛（Fubini）时才能任意换序；条件收敛的双重级数可能因求和次序不同而得到不同结果。

## 自查问题

1. 写出乘积 $\sigma$-代数与乘积测度的定义；说明为什么需要 $\sigma$-有限性，并给出反例。
2. 叙述 Tonelli 定理与 Fubini 定理，比较二者的条件与结论。
3. 证明：若 $f$ 乘积可测且一个累次积分的绝对值有限，则 $f\in L^1(\mu\times\nu)$ 且 Fubini 成立。
4. 验证反例 $f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}$ 的两个累次积分分别为 $\pm\pi/4$，并说明它为何不违反 Fubini。
5. 用 Tonelli/Fubini 证明层饼公式 $\int f=\int_0^\infty\mu(\{f>t\})dt$ 与卷积的 $L^1$ 估计。

（答案与解析见对应习题：`math/real-analysis/product-fubini#1` 等。）
