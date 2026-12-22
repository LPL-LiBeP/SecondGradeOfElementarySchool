---
id: math/functional-analysis/spectral-theory
title: 谱理论与紧算子
subject: math
course: 泛函分析
courseSlug: functional-analysis
order: 6
difficulty: 5
prerequisites: [math/functional-analysis/bounded-operators, math/algebra/eigenvalues-jordan]
related: []
tags: [谱, 解析泛函演算, 谱定理, 紧自伴算子]
---

# 谱理论与紧算子

## 定位

有限维矩阵可以化为 Jordan 标准形，本质上是因为“特征值”刻画了算子。在无穷维 Banach 空间上，特征值只是谱的一部分；$T-\lambda I$ 不可逆时，可能既没有特征向量，也没有 Jordan 块。本节点建立谱、预解式与预解集的基本性质，引入解析泛函演算，并证明 Hilbert 空间上紧自伴算子的谱定理。这是理解积分算子、Sturm–Liouville 问题、量子力学自伴算子的入口。

## 知识清单

- 谱 $\sigma(T)$、预解集 $\rho(T)$、预解式 $R(\lambda,T)$
- 谱的基本性质：非空、紧致、包含于闭圆盘
- Neumann 级数与谱半径公式
- 预解式恒等式与解析性
- 解析泛函演算 $f(T)$、谱映照定理
- 谱投影与不变子空间分解
- 紧算子谱的 Fredholm 择一性
- 紧自伴（及紧正规）算子的谱定理
- 例子：乘子算子、位移算子、积分算子、Sturm–Liouville 算子

## 核心内容

### 1. 谱与预解式

设 $X\ne\{0\}$ 是复 Banach 空间，$T\in B(X)$。称 $\lambda\in\mathbb C$ 为 $T$ 的**谱点**，若 $T-\lambda I$ 在 $B(X)$ 中不可逆；记 $\sigma(T)$。其补集 $\rho(T)=\mathbb C\setminus\sigma(T)$ 称为**预解集**，对 $\lambda\in\rho(T)$ 定义**预解式**
$$R(\lambda,T)=(T-\lambda I)^{-1}.$$
这里约定 $R(\lambda,T)=(T-\lambda I)^{-1}$；注意不同教材用 $(\lambda I-T)^{-1}$，两者只差符号，推导时须统一。预解式是 $B(X)$ 中的解析函数；**预解式恒等式**为
$$R(\lambda,T)-R(\mu,T)=(\lambda-\mu)R(\lambda,T)R(\mu,T).$$
证明：从 $(T-\lambda I)^{-1}-(T-\mu I)^{-1}=(T-\lambda I)^{-1}[(T-\mu I)-(T-\lambda I)](T-\mu I)^{-1}$ 得到。这个恒等式是解析性与谱投影的代数基础。

**定理**：$\sigma(T)$ 是 $\mathbb C$ 中非空紧集，且 $\sigma(T)\subseteq\{\lambda:|\lambda|\le\|T\|\}$。证明：若 $|\lambda|>\|T\|$，Neumann 级数
$$R(\lambda,T)=-\sum_{k=0}^\infty\lambda^{-k-1}T^k$$
在算子范数下绝对收敛（$\|T\|/|\lambda|<1$），故 $\lambda\in\rho(T)$，于是 $\sigma(T)$ 有界；$\rho(T)$ 是开集（若 $T-\lambda I$ 可逆，则 $\lambda$ 的小扰动仍可逆，由 Neumann 级数），故 $\sigma(T)$ 闭。非空性用 Liouville 定理：若 $\sigma(T)=\varnothing$，则 $R(\lambda,T)$ 在整个 $\mathbb C$ 上解析；由 $|\lambda|>\|T\|$ 时的 Neumann 展开知 $\|R(\lambda,T)\|\to0$（$|\lambda|\to\infty$），故 $R$ 有界；Liouville 定理给 $R\equiv0$，与 $R\ne0$ 矛盾。

**谱半径**：$r(T)=\sup\{|\lambda|:\lambda\in\sigma(T)\}$。由 Neumann 级数得 $r(T)\le\|T\|$；$r(T)\le\|T^n\|^{1/n}$ 对一切 $n$（谱映照：$\sigma(T^n)=\{z^n:z\in\sigma(T)\}$，故 $r(T^n)=r(T)^n$，且 $r(T^n)\le\|T^n\|$）。更精确地，**Gelfand 谱半径公式**
$$r(T)=\lim_{n\to\infty}\|T^n\|^{1/n}.$$
证明是复分析的：$R(\lambda,T)$ 在 $|\lambda|>r(T)$ 上解析且 $\lambda^{-1}R(\lambda^{-1},T)$ 在原点的某个圆盘内解析，展开得 $\|T^n\|$ 的增长由 $r(T)$ 控制；结合 $\limsup\|T^n\|^{1/n}\le r(T)$ 与上面的反向不等式即得。该公式说明谱半径由算子迭代的渐近增长率决定，是迭代法收敛性的标准判据。

### 2. 谱的分类与例子

对 $T\in B(X)$，$\lambda\in\sigma(T)$ 可按 $T-\lambda I$ 的性态分类：

- **特征值**：$T-\lambda I$ 不单射，即 $N(T-\lambda I)\ne\{0\}$；此时有非零特征向量。
- **连续谱**：$T-\lambda I$ 单射、值域稠密但不满射。
- **剩余谱**：$T-\lambda I$ 单射但值域不稠密。

有限维中只有特征值。无穷维的典型例子：

- **右移算子** $S(x_1,x_2,\dots)=(0,x_1,x_2,\dots)$ 在 $\ell^2$ 上：$\sigma(S)=\{\lambda:|\lambda|\le1\}$。当 $|\lambda|<1$ 时，$\lambda$ 是 $S^*$ 的特征值（对应 $S$ 的剩余谱）；$|\lambda|=1$ 时对应连续谱。直观上，$S$ 是双侧位移的单侧版本，边界处失去“可逆性”。
- **乘法算子** $(M_af)(x)=a(x)f(x)$ 在 $L^2[0,1]$ 上（$a$ 连续）：$\sigma(M_a)=a([0,1])$。谱往往是连续谱，例如 $a(x)=x$ 时 $M_x$ 无特征值，谱为 $[0,1]$。这是“谱 = 函数取值区间”的几何图像。
- **积分算子**：$(Tf)(s)=\int_0^1K(s,t)f(t)\,dt$，$K$ 连续（或 $L^2$）。此时 $T$ 是紧算子，谱由 $0$ 与趋于 $0$ 的特征值组成。
- **微分算子**：$-\frac{d^2}{dx^2}$ 在 $H^2\cap H_0^1$ 上是自伴的，谱为离散的 $\{n^2\pi^2\}$（区间情形），对应 Fourier 级数的频率。对一般区域，谱由椭圆正则性决定。

### 3. 解析泛函演算

设 $U\supset\sigma(T)$ 是开集，$f$ 在 $U$ 上全纯。取 $U$ 内有限条正向圆周 $\gamma$，每条圆周围住一部分 $\sigma(T)$ 且不经过 $\sigma(T)$，并使 $\sigma(T)$ 在 $\gamma$ 内部的绕数为 $1$、在外部的绕数为 $0$。定义
$$f(T)=\frac1{2\pi i}\oint_\gamma f(z)(zI-T)^{-1}\,dz,$$
积分在算子范数下意义明确。由 Cauchy 定理，$f(T)$ 与 $\gamma$ 的选择无关。**性质**：

- $f(T)$ 与 $T$ 可交换，$\|f(T)\|\le\frac{|\gamma|}{2\pi}\sup_\gamma|f(z)|\|R(z,T)\|$；
- $f(z)=1$ 得 $f(T)=I$，$f(z)=z$ 得 $f(T)=T$；多项式与幂级数情形给出通常的 $p(T)$；
- $(fg)(T)=f(T)g(T)$，$(\alpha f+\beta g)(T)=\alpha f(T)+\beta g(T)$（代数同态）；
- **谱映照定理**：$\sigma(f(T))=\{f(\lambda):\lambda\in\sigma(T)\}$；
- 若 $f(z)=\sum_{n=0}^\infty c_nz^n$ 在包含 $\sigma(T)$ 的圆盘内收敛（半径 $>\|T\|$），则 $f(T)=\sum c_nT^n$ 按算子范数收敛。

这些性质使我们可以把多项式/全纯函数的代数运算搬到算子代数上。例如 $\sigma(T)$ 被圆周分开时，取相应的 $f$（在谱的某部分取 $1$、另一部分取 $0$ 的全纯函数——可由 Runge 定理逼近）得到**谱投影** $P$，满足 $P^2=P$、$PT=TP$、$\sigma(T|_{PX})=\sigma(T)\cap U_i$，从而把谱的不交部分对应的不变子空间分解开。这是 Riesz 谱分解的基础。

### 4. 紧算子的谱与 Fredholm 择一性

设 $K\in\mathcal K(X)$ 是紧算子（$X$ Banach）。**定理（Riesz–Schauder）**：

- 对 $\lambda\ne0$，$N(K-\lambda I)$ 与 $N(K^*-\lambda I^*)$ 都是有限维；
- $K$ 的非零谱点全是特征值（$K-\lambda I$ 不单射），且若 $\lambda\ne0$ 在谱中，则 $\lambda$ 是孤立谱点，特征值空间有限维；
- $\sigma(K)$ 至多可数，唯一的可能聚点是 $0$；$0\in\sigma(K)$ 当 $X$ 无穷维；
- 对 $\lambda\ne0$，$K-\lambda I$ 是满射当且仅当它是单射（Fredholm 择一性）；等价地，$K-\lambda I$ 可逆当且仅当 $\lambda$ 不是 $K$ 的特征值；
- $\lambda\ne0$ 是 $K$ 的特征值当且仅当 $\bar\lambda$ 是 $K^*$ 的特征值，且它们的几何重数相同。

证明核心是 Riesz 引理与 Schauder 紧性：若能构造一列在 $\operatorname{ran}$ 相关子空间外距离 $\ge\frac12$ 的向量，利用紧性可导出矛盾。这个定理把无限维方程的求解化为与有限维类似的“特征值检查”，是 Fredholm 积分方程理论的基本结果。

**紧自伴算子的谱定理**：设 $H$ 是 Hilbert 空间，$K\in\mathcal K(H)$ 且 $K^*=K$。则存在至多可数的实数特征值 $\lambda_1,\lambda_2,\dots$（有限个时可从略）与对应的标准正交特征向量 $e_1,e_2,\dots$，使得
$$Kx=\sum_{n}\lambda_n\langle x,e_n\rangle e_n\qquad(\forall x\in H),$$
级数在 $H$ 中收敛；若有无穷多个非零特征值，则 $\lambda_n\to0$；$\{e_n\}$ 补充为 $H$ 的标准正交基后，$K$ 在正交补上为零。因此 $\sigma(K)=\{0\}\cup\{\lambda_n\}$，非零特征值重数有限，$0$ 是唯一可能的聚点。

**紧正规算子**的同类结论（$K^*K=KK^*$）允许复特征值；**紧自伴**情形所有 $\lambda_n\in\mathbb R$，且正负特征值分别给出 $K$ 的“正部”与“负部”。这个定理的证明用 Rayleigh 商。对自伴算子有 $\|K\|=\sup_{\|x\|=1}|\langle Kx,x\rangle|$（自伴性使 $\langle Kx,x\rangle$ 为实数）。若 $K\ne0$，取单位向量 $x_n$ 与符号 $\sigma_n\in\{\pm1\}$ 使 $\sigma_n\langle Kx_n,x_n\rangle\to\|K\|$，用紧性取子列使 $Kx_{n_j}\to y$，则对 $\mu=\lim\sigma_{n_j}\|K\|$ 有
$$\|Kx_{n_j}-\mu x_{n_j}\|^2=\|Kx_{n_j}\|^2-2\mu\langle Kx_{n_j},x_{n_j}\rangle+\mu^2\to\|K\|^2-2\mu^2+\mu^2=0,$$
于是 $y=\lim Kx_{n_j}=\lim\mu x_{n_j}$ 是 $K$ 的特征向量（符号吸收到特征值中）。然后对正交补递归，特征值按绝对值趋于 $0$。

**极小极大原理**：对紧自伴 $K$，将实特征值按递减次序排列为 $\lambda_1\ge\lambda_2\ge\cdots$（重复计重数），则
$$\lambda_{n+1}=\inf_{\dim M=n}\sup_{\substack{x\in M^\perp\\\|x\|=1}}\langle Kx,x\rangle.$$
这把特征值理解为“在所有 $n$ 维子空间正交补上的最大 Rayleigh 商”，是 Courant–Fischer 极小极大原理的无穷维版本，也是数值计算特征值的重要依据。

### 5. 自伴算子的谱

对一般有界自伴算子 $A$（不紧），也有**谱定理**：存在 $H$ 上唯一的投影值测度 $E$（定义在 $\sigma(A)$ 的 Borel 集上），使
$$A=\int_{\sigma(A)}\lambda\,dE(\lambda),\qquad \langle Ax,y\rangle=\int_{\sigma(A)}\lambda\,d\langle E(\lambda)x,y\rangle.$$
在可分情形，还有乘法模型：存在至多可数个有限测度 $\mu_n$ 与酉算子 $U:H\to\bigoplus_nL^2(\mu_n)$，使 $UAU^{-1}$ 在每个分量上是有界实函数 $m_n$ 的乘法算子。谱等于这些 $m_n$ 的本质值域之并的闭包。乘法模型给出几何图像：谱是乘子取值的“本质范围”。谱测度与 Parseval 框架的联系是量子力学数学表述的基础。无界自伴算子的谱定理需在 Cayley 变换或投影值测度框架下陈述，本节点不展开。

## 关键推导与直觉

### 1. 为什么谱非空而预解集是开的

把 $R(\lambda,T)$ 看成“带参数的逆”。在可逆点附近，用 Neumann 级数扰动：
$$T-(\lambda+h)I=(T-\lambda I)\bigl[I-h(T-\lambda I)^{-1}\bigr],$$
当 $|h|\|R(\lambda,T)\|<1$ 时方括号可逆，故 $R(\lambda+h,T)$ 存在且解析。反之，若 $\lambda\notin\sigma(T)$，则上述级数在半径 $\|R(\lambda,T)\|^{-1}$ 内收敛。至此，$\rho(T)$ 开、$R$ 局部解析。至于 $\sigma(T)$ 非空：若空，$R$ 整函数且有界（$\|R(\lambda,T)\|\le1/\operatorname{dist}(\lambda,\sigma(T))$ 不能直接用于空谱；但由 Neumann 展开可见 $\|R(\lambda,T)\|\to0$ 当 $|\lambda|\to\infty$），Liouville 定理给 $R\equiv0$，矛盾。这正是“复分析进入泛函分析”的关键点。

### 2. 谱半径公式的“迭代”含义

由谱映照定理，$\sigma(T^n)=\{z^n:z\in\sigma(T)\}$，所以 $r(T^n)=r(T)^n$。另一方面，$r(T^n)\le\|T^n\|$ 给 $r(T)\le\|T^n\|^{1/n}$ 对一切 $n$，于是 $r(T)\le\liminf\|T^n\|^{1/n}$。反向不等式来自 $\|T^n\|$ 被 $r(T)+\varepsilon$ 的幂控制：对 $|\lambda|>r(T)$，$R(\lambda,T)$ 的 Laurent 展开 $\sum\lambda^{-n-1}T^n$ 成立（可由 Neumann 级数解析延拓验证），从而 $\|T^n\|\le C_\varepsilon(r(T)+\varepsilon)^n$（由 Cauchy 估计；$R$ 在 $|\lambda|=r+\varepsilon$ 上一致有界）。迭代方法的收敛性（$\|T^n\|\to0$，等价于 $r(T)<1$）由此得到。

### 3. 紧自伴谱定理的证明思路

若 $K\ne0$，令 $\mu=\|K\|$。自伴性使 $\langle Kx,x\rangle\in\mathbb R$，且 $\|K\|=\sup_{\|x\|=1}|\langle Kx,x\rangle|$（由极化恒等式）。取单位向量 $x_n$ 使 $|\langle Kx_n,x_n\rangle|\to\|K\|$，紧性给子列 $Kx_{n_j}\to y$；再由
$$\|Kx_{n_j}-\mu x_{n_j}\|^2=\|Kx_{n_j}\|^2-2\mu\langle Kx_{n_j},x_{n_j}\rangle+\mu^2\to\|K\|^2-2\mu\cdot\mu+\mu^2=0$$
（需取符号使 $\langle Kx_{n_j},x_{n_j}\rangle\to\mu$，必要时用 $-K$ 代替 $K$）得特征向量 $y$ 与特征值 $\mu$。然后 $K$ 在 $y^\perp$ 上仍紧自伴，递归。特征值个数若无限，则它们递减趋于 $0$，否则在 $\|K\|$ 下有无限多个互相正交的单位向量 $e_n$ 使 $\|Ke_n\|\ge\varepsilon$，与紧性矛盾。最后对任意 $x$，$x-\sum\langle x,e_n\rangle e_n$ 与所有 $e_n$ 正交，$K$ 在其上为零，由 Bessel 与 Parseval 得展开式。关键就是用紧性把“几乎取到范数”的序列变成真正的特征向量。

### 4. 乘法算子为什么是“谱定理的原型”

在 $L^2[0,1]$ 上 $M_xf(x)=xf(x)$ 是自伴算子（$\int xf\bar g$ 对称），$\|M_x\|=1$。对 $f$ 几乎处处非零与 $f$ 支集在 $\{x:|x-\lambda|<\varepsilon\}$ 的函数，可看出 $M_x-\lambda I$ 附近不可逆，所以谱为 $[0,1]$。但它没有特征值：$xf=\lambda f$ 几乎处处给 $f=0$（除非 $\lambda$ 是原子测度点）。因此连续谱本质上来自于“乘子取值是连续分布的”。谱定理把一般自伴算子酉等价于某个乘法算子，就是把抽象的谱计算化为积分。

## 常见误区

- **误区：谱点就是特征值。** → 正解：有限维是这样；无穷维还有连续谱与剩余谱。$M_x$ 在 $L^2[0,1]$ 上无特征值而谱为 $[0,1]$。
- **误区：$T-\lambda I$ 单射则 $\lambda\in\rho(T)$。** → 正解：还需满射且有界逆。例如紧算子 $K$ 的 $0$ 谱点未必是特征值（$x_n\mapsto x_n/n$ 单射）。
- **误区：$\sigma(T)$ 非空性只靠 Neumann 展开。** → 正解：需要复分析（Liouville 定理）；Neumann 展开只证明外部是预解集和谱的有界性。
- **误区：谱半径等于算子范数。** → 正解：$r(T)\le\|T\|$，等号仅对正规算子（Hilbert 空间）或某些特殊情形成立；幂零算子 $r(T)=0<\|T\|$（如 $\begin{pmatrix}0&1\\0&0\end{pmatrix}$）。
- **误区：紧自伴算子的特征值有聚点 $\lambda\ne0$。** → 正解：非零特征值只能以 $0$ 为聚点，且每个非零特征值的特征空间有限维；否则由 Riesz 引理可得无穷多个互相正交且相互距离有下界的向量，紧性矛盾。
- **误区：$K$ 紧则 $I-K$ 可逆。** → 正解：需 $1$ 不是 $K$ 的特征值；例如有限维中 $K=I$ 是紧的但 $I-K=0$。正确结论是 Fredholm 择一性：$I-K$ 单射当且仅当满射。
- **误区：自伴紧算子与“谱 = 特征值全体”仅差一个 $0$。** → 正解：还差 $0$ 的归属：无穷维时 $0$ 总在谱中，但可能不是特征值。
- **误区：解析泛函演算对任意连续函数都可定义。** → 正解：全纯演算要求 $f$ 在 $\sigma(T)$ 的邻域全纯（Choquet 边界函数演算可推广到某些连续函数）；仅连续的函数需借助自伴谱测度等额外结构。
- **误区：谱投影可由 $f(T)$ 中 $f$ 在谱上取 $0/1$ 得到任意分解。** → 正解：谱的不同部分须被开集分离，$f$ 在包含谱的开集上全纯，不能在整个谱上取“跳变”的连续函数。

## 自查问题

1. 证明预解式恒等式，并由此说明 $\sigma(T)$ 是闭集、$R(\lambda,T)$ 在 $\rho(T)$ 上解析。
2. 证明 $\sigma(T)$ 非空且包含于 $\{\lambda:|\lambda|\le\|T\|\}$；给出 $r(T)$ 的 Gelfand 公式的证明思路。
3. 对 $\ell^2$ 上的右移算子 $S$，求 $\sigma(S)$ 并说明哪些谱点是特征值。
4. 叙述紧算子的 Riesz–Schauder 定理与 Fredholm 择一性；为什么无穷维时 $0\in\sigma(K)$？
5. 证明紧自伴算子的谱定理；用极小极大原理解释第二特征值的变分表达。

（答案与解析见对应习题 `math/functional-analysis/spectral-theory#1` 等。）
