---
id: math/functional-analysis/applications
title: 泛函分析的应用
subject: math
course: 泛函分析
courseSlug: functional-analysis
order: 7
difficulty: 4
prerequisites: [math/functional-analysis/spectral-theory]
related: []
tags: [最佳逼近, Lax-Milgram, 弱解, 不变子空间]
---

# 泛函分析的应用

## 定位

前几节建立了 Banach 空间、Hilbert 空间、算子与谱理论。本节点把这些抽象工具落实为四类典型应用：Hilbert 空间中的最佳逼近与最小二乘；椭圆边值问题的弱解与 Lax–Milgram 定理；特征值问题的变分刻画；以及不动点定理与弱紧性在非线性问题中的使用。目标是看到“为什么需要完备性、投影、对偶与谱”，而不是把泛函分析当成一套孤立公理。

## 知识清单

- 最佳逼近、投影定理、最小二乘与正交多项式
- Lax–Milgram 定理及其证明
- 弱导数、Sobolev 空间 $H_0^1$ 与弱解的定义
- Poisson 方程的 Dirichlet 问题：存在唯一性、正则性、最大值原理
- 特征值问题、Poincaré 不等式、Riesz–Schauder 与变分原理
- 不动点定理：压缩映射、Schauder、Brouwer
- 对偶与凸优化：分离定理、直接法、弱下半连续性
- 不变子空间与谱分解

## 核心内容

### 1. 最佳逼近与最小二乘

设 $H$ 是 Hilbert 空间，$M\subset H$ 是闭线性子空间，$x\in H$。由投影定理，存在唯一 $P_Mx\in M$ 使
$$\|x-P_Mx\|=\operatorname{dist}(x,M),$$
且特征为 $x-P_Mx\in M^\perp$。当 $M$ 由线性无关向量 $\{e_1,\dots,e_n\}$ 张成时，最佳逼近系数 $\alpha=(\alpha_j)$ 满足**法方程**
$$\sum_{k=1}^n\langle e_k,e_j\rangle\alpha_k=\langle x,e_j\rangle\qquad(j=1,\dots,n),$$
即 $G\alpha=b$，其中 Gram 矩阵 $G=(\langle e_k,e_j\rangle)$ 正定。若 $\{e_j\}$ 标准正交，则 $\alpha_j=\langle x,e_j\rangle$，截断误差满足勾股恒等式 $\|x-P_Mx\|^2=\|x\|^2-\sum_{j=1}^n|\langle x,e_j\rangle|^2\to0$（当 $\{e_j\}$ 是标准正交基）。这给 Fourier 级数、Legendre 多项式逼近、样条与有限元投影估计提供了统一框架。

有限维子空间上的最佳逼近只是线性代数；无穷维的要点是完备性保证极限存在，闭性保证距离可达。对凸闭集 $C$，最近点存在唯一但没有线性与正交性，特征为变分不等式
$$\operatorname{Re}\langle x-P_Cx,y-P_Cx\rangle\le0\qquad(\forall y\in C).$$

### 2. Lax–Milgram 定理

设 $H$ 是 Hilbert 空间，$a(\cdot,\cdot):H\times H\to\mathbb K$ 是半双线性形式（复情形对第一变量线性、对第二变量共轭线性）。称 $a$ **有界**若 $|a(u,v)|\le C\|u\|\|v\|$；**强制**（coercive）若存在 $c>0$ 使
$$|a(v,v)|\ge c\|v\|^2\qquad(\forall v\in H).$$

**Lax–Milgram 定理**：若 $a$ 有界且强制，$f\in H^*$（有界共轭线性泛函），则存在唯一 $u\in H$ 使
$$a(u,v)=f(v)\qquad(\forall v\in H),\qquad \|u\|\le\frac1c\|f\|.$$
证明：对每个 $u$，$v\mapsto a(u,v)$ 是有界共轭线性泛函，由 Riesz 表示定理存在唯一 $Au\in H$ 使 $a(u,v)=\langle Au,v\rangle$（约定内积对第一变量线性、对第二变量共轭线性）。$A$ 线性有界；强制条件给 $\|Au\|\|u\|\ge|\langle Au,u\rangle|=|a(u,u)|\ge c\|u\|^2$（由 Cauchy–Schwarz），故 $\|Au\|\ge c\|u\|$，于是 $A$ 单射且值域闭。若 $R(A)\ne H$，取 $0\ne w\perp R(A)$，则 $a(w,w)=\langle Aw,w\rangle=0$，与强制矛盾，故 $R(A)$ 稠密；闭且稠密给出 $R(A)=H$。由 $f$ 的 Riesz 表示 $f(v)=\langle g,v\rangle$，取 $u=A^{-1}g$ 得解；唯一性由强制：若 $a(w,v)=0$ 对所有 $v$，取 $v=w$ 得 $c\|w\|^2\le|a(w,w)|=0$。

**注意**：在自反 Banach 空间上也有相应的 Lax–Milgram 定理，通常用 Babuška–Brezzi 的 inf-sup 理论证明；Hilbert 情形下上述 Riesz 表示论证最短。该定理不要求 $a$ 对称或正定，只要求有界与强制；若 $a$ 对称（Hermite 型），解还是能量泛函
$$J(v)=\frac12a(v,v)-\operatorname{Re}f(v)$$
的唯一极小点，此时有 Galerkin 逼近与能量误差估计。

### 3. 弱导数与弱解

设 $\Omega\subset\mathbb R^n$ 是有界开集，$1\le p\le\infty$。对 $f\in L^1_{\mathrm{loc}}(\Omega)$，称 $g\in L^1_{\mathrm{loc}}(\Omega)$ 是 $f$ 关于 $x_j$ 的**弱导数**（weak derivative），若
$$\int_\Omega f\,\partial_j\varphi\,dx=-\int_\Omega g\varphi\,dx\qquad(\forall\varphi\in C_c^\infty(\Omega)).$$
弱导数若存在则几乎处处唯一，且是经典导数在分布意义下的推广。**Sobolev 空间**
$$W^{1,p}(\Omega)=\{f\in L^p(\Omega):\partial_jf\in L^p(\Omega)\text{ 对 }j=1,\dots,n\}$$
在范数 $\|f\|_{W^{1,p}}=\|f\|_{L^p}+\sum_j\|\partial_jf\|_{L^p}$ 下是 Banach 空间；$H^1=W^{1,2}$ 是 Hilbert 空间，内积 $\int(f\bar g+\nabla f\cdot\nabla\bar g)$。$H_0^1(\Omega)$ 是 $C_c^\infty(\Omega)$ 在 $H^1$ 范数下的闭包，粗略地说是在边界上为零的 $H^1$ 函数。**Poincaré 不等式**：$\Omega$ 有界连通时，存在 $C_P>0$ 使
$$\|u\|_{L^2(\Omega)}\le C_P\|\nabla u\|_{L^2(\Omega)}\qquad(\forall u\in H_0^1(\Omega)).$$
因此 $\|\nabla u\|_{L^2}$ 是 $H_0^1$ 的等价范数。$H^{-1}(\Omega)$ 是 $H_0^1(\Omega)$ 的对偶，可用 $L^2$ 对偶配对，$f\in H^{-1}$ 时 $\langle f,v\rangle$ 表示 $\int f_0v+\sum f_j\partial_jv$（$f_0,f_j\in L^2$）。

**Poisson 问题的弱形式**：给定 $f\in H^{-1}(\Omega)$，求 $u\in H_0^1(\Omega)$ 使
$$\int_\Omega\nabla u\cdot\nabla v\,dx=\langle f,v\rangle\qquad(\forall v\in H_0^1(\Omega)).$$
取 $a(u,v)=\int_\Omega\nabla u\cdot\nabla v$，由 Cauchy–Schwarz 有界、由 Poincaré 不等式 $|a(v,v)|=\|\nabla v\|_2^2\ge(1+C_P^2)^{-1}\|v\|_{H^1}^2$ 强制，Lax–Milgram 给出唯一弱解，并作出先验估计 $\|u\|_{H^1}\le C\|f\|_{H^{-1}}$。若 $f\in L^2$ 且 $\Omega$ 边界充分光滑（或为凸多边形），则 $u\in H^2(\Omega)\cap H_0^1(\Omega)$，且 $\|u\|_{H^2}\le C\|f\|_2$（椭圆正则性）；在分布意义下 $-\Delta u=f$。若 $f\ge0$，则 $u\ge0$（最大值原理/测试函数的弱比较原理）。这是“先有弱解、再用正则性回到经典解”的典型路线：弱形式只需一阶导数，因而在 Sobolev 空间中直接用 Lax–Milgram；正则性把弱解提升为 $C^2$ 解则依赖椭圆理论（Calderón–Zygmund 估计）。

### 4. 特征值问题与变分原理

考虑 $-\Delta u=\lambda u$ 于 $\Omega$，$u=0$ 于 $\partial\Omega$，取弱形式：$u\in H_0^1$ 满足
$$\int_\Omega\nabla u\cdot\nabla v=\lambda\int_\Omega uv\qquad(\forall v\in H_0^1).$$
由 Rellich–Kondrachov 定理，有界光滑（或 Lipschitz）区域上嵌入 $H_0^1(\Omega)\hookrightarrow L^2(\Omega)$ 是紧的；于是算子 $T=-\Delta^{-1}:L^2\to L^2$ 是紧自伴正算子。由紧自伴谱定理，存在 $L^2$ 的标准正交基 $\{e_k\}$ 与特征值 $0<\mu_1\le\mu_2\le\cdots\to\infty$，使
$$\int_\Omega\nabla e_k\cdot\nabla v=\mu_k\int_\Omega e_kv,\qquad \mu_k\to\infty.$$
特征值的变分刻画（极小极大，Courant–Fischer）为
$$\mu_1=\inf_{u\in H_0^1,\,u\ne0}\frac{\int|\nabla u|^2}{\int|u|^2}=\inf_{\substack{u\in H_0^1\\\|u\|_2=1}}\int|\nabla u|^2,$$
$$\mu_{k+1}=\inf_{\dim M=k}\ \sup_{\substack{u\in M^\perp\cap H_0^1\\\|u\|_2=1}}\int|\nabla u|^2.$$
$\mu_1$ 由 Rayleigh 商刻画，是 Poincaré 最佳常数 $C_P^{-2}$；其极小元可取非负。对 $k$ 个节点域也有类似公式。这些公式把偏微分方程的谱与有限维特征值计算联系起来，是有限元谱逼近与 Courant 节点域理论的出发点。

**Fredholm 择一性**：对紧算子 $K$，方程 $u-Ku=f$ 要么对所有 $f$ 有唯一解（当 $1$ 不是 $K$ 的特征值），要么齐次方程有非零解（此时需可解性条件 $f\perp\ker(I-K^*)$）。带低阶项的椭圆方程 $Lu=f$ 可以写成 $(I-K)u=g$（$K$ 紧），于是由 Fredholm 择一性判别可解性与唯一性。这是泛函分析处理边值问题的一般套路。

### 5. 不动点定理

**压缩映射原理（Banach）**：设 $(X,d)$ 是完备度量空间，$T:X\to X$ 满足存在 $q\in[0,1)$ 使 $d(Tx,Ty)\le qd(x,y)$ 对一切 $x,y$。则 $T$ 有唯一不动点 $x^*$，且从任意 $x_0$ 出发迭代 $x_{n+1}=Tx_n$ 满足
$$\|x_n-x^*\|\le\frac{q^n}{1-q}\|x_1-x_0\|.$$
证明：$\{x_n\}$ 是 Cauchy 列（相邻差由 $q^n$ 控制），完备性给极限 $x^*$，由压缩性 $Tx^*=x^*$；唯一性：若 $x^*,y^*$ 都是不动点，$d(x^*,y^*)\le qd(x^*,y^*)$，故相等。应用：Picard–Lindelöf 定理（常微分方程局部解的存在唯一性，在适当加权范数或短时间区间上）、积分方程 $u=Ku+f$ 的解（当 $\|K\|<1$）、隐函数定理的迭代证明、随机微分方程与数据同化。

**Schauder 不动点定理**：设 $C$ 是 Banach 空间中的非空闭凸集，$T:C\to C$ 连续且紧（相对紧的像），则 $T$ 有不动点。**Brouwer 不动点定理**：有限维闭单位球上的连续自映射有不动点。应用：非线性椭圆/抛物方程的可解性（先验估计 + 紧嵌入 + Schauder 不动点/度理论）、非线性积分方程、Galerkin 方法取极限等。**Leray–Schauder 度**是 Brouwer 度的无穷维推广，用于处理无界域与非线性项的增长。

**变分法直接法**：在自反 Banach 空间 $X$ 中，若泛函 $J:X\to\mathbb R\cup\{+\infty\}$ 正常、强制（coercive）、弱下半连续，则 $J$ 在 $X$ 上达到极小。证明：取极小化序列 $\{u_n\}$，强制性给 $\|u_n\|$ 有界；自反性给弱收敛子列 $u_{n_j}\rightharpoonup u$；弱下半连续性给 $J(u)\le\liminf J(u_{n_j})$；极小性给等号，故 $u$ 为极小元。例如能量 $J(u)=\frac12\int|\nabla u|^2-\int fu$ 在 $H_0^1$ 上强制、弱下半连续，从而有极小元；在凸情形它恰是 Lax–Milgram 的解。弱下半连续性的典型来源是凸性（Mazur 引理：凸集在弱拓扑下的闭性可由范数闭性得到）与 $\int|\nabla u|^2$ 的弱下半连续性。若 $J$ 严格凹或非凸，则极小元可能不唯一，存在性需要集中紧性等更精细的工具。

### 6. 对偶、凸优化与不变子空间

**分离与对偶**：Hahn–Banach 几何形式给出凸集的分离；对凸优化问题
$$\inf_{u\in X}J(u),\qquad J(u)=F(u)+G(Au),$$
Fenchel–Rockafellar 对偶把极小极大问题写成 $\sup_{v}$ 形式，强对偶由 Slater 条件等保证。这些内容在变分法、最优控制与机器学习中反复出现。弱*紧性（Banach–Alaoglu）保证对偶问题中乘子序列的紧性。

**不变子空间**：子空间 $M$ 称为 $T$-不变，若 $T(M)\subset M$。有限维中不变子空间由 Jordan 标准形完全描述；无穷维中有许多基本事实：若 $M$ 是 $T$-不变闭子空间，则 $M^\perp$ 是 $T^*$-不变（Hilbert 情形）；自伴紧算子的谱投影 $P$ 与 $T$ 可交换，把 $H$ 分解为不变子空间的正交和；谱定理把 $T$ 的谱分解为作用于不变子空间上的“片段”。一般有界算子是否必有非平凡不变子空间是**不变子空间问题**；在可分的复 Hilbert 空间上至今仍未解决，而在某些 Banach 空间上有反例（Enflo 构造了没有非平凡不变子空间的有界算子）。对紧算子与正规算子，谱定理给出丰富的不变子空间。这提醒我们：把有限维的“特征分解”推广到一般算子，是有限制与开放问题的。

## 关键推导与直觉

### 1. 为什么 Lax–Milgram 不需要对称性

证明的要点是把 $a$ 转化为一个线性算子 $A$。$A$ 的“强制”性质 $\|Au\|\ge c\|u\|$ 给单射与闭值域，再用 Riesz 表示与正交补排除真闭值域。对称性只用于说明解是能量泛函的极小点（变分原理），对存在唯一性不是必需的。对非对称问题，Galerkin 逼近的误差估计需要更精细的 inf-sup 条件（Babuška–Brezzi），其本质是 $a$ 的下确界 $\inf_u\sup_v|a(u,v)|/(\|u\|\|v\|)>0$；对称强制情形该条件自动满足。

### 2. 弱解为什么“弱”

经典的强解要求 $u\in C^2$ 并逐点满足方程；弱形式把 $-\Delta u=f$ 乘以测试函数 $v\in H_0^1$ 并分部积分，使导数从 $u$ 转移到 $v$（$v$ 只需要一阶弱导数并满足边界条件）。这样只需要 $u\in H_0^1$，大大放宽了可解性的函数类要求。能量有界序列在 $H_0^1$ 中弱收敛，弱下半连续性保证极小元存在——这就是为什么泛函分析选择了弱拓扑与 Sobolev 空间，而不是直接留在 $C^2$ 中。

### 3. 紧嵌入与特征值离散性

有界区域上 $H_0^1\hookrightarrow L^2$ 紧，意味着 $-\Delta^{-1}$ 是紧算子。紧自伴算子的谱定理给出离散特征值基，这解释了三类事实：特征值可数、非零特征值有限重数、$\mu_k\to\infty$。若区域无界，谱可能出现连续部分（如 $\mathbb R^n$ 上的 $-\Delta$）；若没有紧嵌入（如某些退化区域），特征值的离散性也可能失效。这就是“几何—嵌入紧性—谱离散”之间的因果链。

### 4. 用不动点/弱紧性证明存在性的统一结构

非线性问题的直接法通常是：先验估计 $\Rightarrow$ 有界 $\Rightarrow$ 抽弱收敛子列 $\Rightarrow$ 用紧性/弱连续性与单调性取极限。线性问题中弱下限连续性与强制性直接给唯一解；非线性问题中需要额外的紧性（Schauder）或单调算子理论（Minty–Browder）。这一结构解释了为什么泛函分析的存在性定理大多都要求自反性（弱紧性）、弱下半连续性（凸性）或紧嵌入（紧性）。

## 常见误区

- **误区：Lax–Milgram 定理要求双线性形式对称正定。** → 正解：只需有界与强制；对称性用于变分原理与能量极小点，非对称问题可由上述算子论证得到唯一性。
- **误区：弱解自动是经典解。** → 正解：弱解在 $H_0^1$ 中；要成为 $C^2$ 经典解需正则性假设（如 $f\in L^2$、边界光滑）与椭圆正则性，否则只能保证弱导数意义下的方程。
- **误区：$H_0^1(\Omega)$ 中的函数在边界上逐点为零。** → 正解：$H_0^1$ 是 $C_c^\infty$ 的闭包，其“边界为零”是迹意义（$u$ 的迹在 $H^{1/2}(\partial\Omega)$ 中为零），对 Sobolev 函数逐点取值没有意义。此外 $H_0^1\subsetneq H^1$（例如非零常数函数在 $H^1$ 中但不在 $H_0^1$ 中）。
- **误区：没有 Poincaré 不等式也可用 $\|\nabla u\|_2$ 作 $H_0^1$ 的等价范数。** → 正解：Poincaré 不等式要求区域有界（或在一个方向有界、边界条件合适）；在无界域上可能失效（如截断的常数序列）。
- **误区：Schauder 定理对任意连续映射成立。** → 正解：要求像相对紧（完全连续）且定义域是闭凸集；仅有连续不够（如平移 $x\mapsto x+1$ 在 $\mathbb R$ 上无不动点）。
- **误区：紧自伴算子的第二个特征值可用 $\sup_{u\perp e_1}\langle Ku,u\rangle$ 这样最简单的序列得到。** → 正解：对第一特征值可用 $\sup_{\|u\|=1}\langle Ku,u\rangle$；对于后续特征值需要极小极大 $\inf_{\dim M=k-1}\sup_{M^\perp}$，且特征值按递减次序排列（或对正算子/绝对值情形另行说明）。$k$ 个正交约束必须同时满足。
- **误区：弱*拓扑与弱拓扑在任意 Banach 空间都一致。** → 正解：仅当 $X$ 自反时 $X^*$ 上的弱*与弱拓扑一致；一般情况下弱*更弱（例如 $c_0^*=\ell^1$ 的弱*拓扑不同于弱拓扑）。
- **误区：不变子空间问题已经解决。** → 正解：可分复杂 Hilbert 空间上的不变子空间问题仍未解决；Banach 空间上有反例。只能对紧、正规等特殊算子类得到谱分解型结果。
- **误区：$-\Delta$ 的特征值可以用 Lax–Milgram 直接得到。** → 正解：Lax–Milgram 用于固定特征值或源项问题；对特征值问题，需把算子写成紧自伴算子的谱问题，或使用变分极小极大与 Rellich–Kondrachov 紧嵌入。

## 自查问题

1. 叙述并证明 Hilbert 空间中的最佳逼近定理；写出最小二乘的法方程。
2. 叙述 Lax–Milgram 定理，并说明为什么强制性与有界性足以保证解的存在唯一。
3. 写出 Poisson 方程的弱形式与能量空间；说明需要哪些假设才能由弱解得到经典解。
4. 如何把 $-\Delta$ 的 Dirichlet 特征值问题化为紧自伴算子的谱问题？给出第一特征值的 Rayleigh 商与极小极大公式。
5. 叙述 Schauder 不动点定理与变分法直接法；各举一个在微分方程或优化中的应用。

（答案与解析见对应习题 `math/functional-analysis/applications#1` 等。）
