---
id: math/harmonic-analysis/distributions
title: 分布与 Sobolev 空间初步
subject: math
course: 调和分析
courseSlug: harmonic-analysis
order: 4
difficulty: 5
prerequisites: [math/harmonic-analysis/fourier-transform]
related: []
tags: [分布, Sobolev空间, 弱导数, Fourier乘子]
---

# 分布与 Sobolev 空间初步

## 定位

奇异积分与 $L^p$ 理论处理“局部奇异但可积”的函数；偏微分方程还需要更广的对象：局部不可积的 $1/x$、$\delta$ 函数、以及只满足逐项可积意义下方程的解。分布（广义函数）理论把函数空间扩充到其对偶，使求导永远可行；Sobolev 空间 $W^{s,p}$（尤其 $H^s$）则在分布意义下重新引入“弱可积性”，成为椭圆方程与正则性理论的标准框架。本节点从测试函数空间与分布的定义出发，介绍其运算、Fourier 变换，然后用 Fourier 乘子定义分数阶 Sobolev 空间并叙述嵌入与椭圆正则性。

## 知识清单

- 测试函数空间 $\mathcal D(\Omega)=C_c^\infty(\Omega)$ 及其收敛概念
- 分布 $\mathcal D'(\Omega)$ 的定义与弱*拓扑收敛
- 分布的例子：$L^1_{\mathrm{loc}}$ 函数、Dirac 测度、主值 $1/x$
- 分布的求导、乘光滑函数、支集、卷积
- 紧支分布与缓增分布 $\mathcal S'(\mathbb R^n)$
- 缓增分布的 Fourier 变换与 Plancherel 延拓
- 弱导数与 Sobolev 空间 $W^{k,p}$、$H^s$ 的 Bessel 势定义
- Sobolev 嵌入、迹、紧嵌入
- 椭圆正则性与基本解

## 核心内容

### 1. 测试函数与分布的定义

设 $\Omega\subset\mathbb R^n$ 是开集（常取 $\Omega=\mathbb R^n$）。**测试函数空间** $\mathcal D(\Omega)=C_c^\infty(\Omega)$ 配备归纳极限拓扑：$\varphi_k\to\varphi$ 指存在紧集 $K\Subset\Omega$ 使所有 $\varphi_k$ 支于 $K$，且对每个多重指标 $\alpha$，$\partial^\alpha\varphi_k\to\partial^\alpha\varphi$ 在 $K$ 上一致收敛。

**分布**是 $\mathcal D(\Omega)$ 上的连续线性泛函 $T:\mathcal D(\Omega)\to\mathbb C$；等价地，对每个紧集 $K$，存在 $C>0$ 与整数 $m$ 使 $|T(\varphi)|\le C\sum_{|\alpha|\le m}\sup_K|\partial^\alpha\varphi|$（局部有限阶）。记 $\mathcal D'(\Omega)$。**收敛**：$T_k\to T$ 指对每个 $\varphi\in\mathcal D(\Omega)$，$T_k(\varphi)\to T(\varphi)$。$\mathcal D'(\Omega)$ 上的弱*拓扑使 $\mathcal D$ 成为其“原像”，且 $\mathcal D'(\Omega)$ 完备。

**正则型分布**：对 $f\in L^1_{\mathrm{loc}}(\Omega)$，令
$$T_f(\varphi)=\int_\Omega f\varphi\,dx\quad(\varphi\in C_c^\infty(\Omega)).$$
不同的 $f$ 给出不同的分布（在零测集意义下）。因此 $L^1_{\mathrm{loc}}(\Omega)\hookrightarrow\mathcal D'(\Omega)$。但分布比局部可积函数多得多。

### 2. 分布的例子与运算

- **Dirac 测度** $\delta_{x_0}(\varphi)=\varphi(x_0)$；其支集为 $\{x_0\}$，是最基本的“点源”。
- **主值** $\mathrm{p.v.}\frac1x$：$\langle\mathrm{p.v.}\frac1x,\varphi\rangle=\lim_{\varepsilon\to0}\int_{|x|>\varepsilon}\frac{\varphi(x)}x\,dx$（一维，$\varphi\in C_c^\infty$）。积分的奇性由对称主值与 $\varphi$ 的 Lipschitz 性抵消。
- **Heaviside 函数** $H=\mathbf 1_{(0,\infty)}$：作为分布，$H'=\delta_0$，因为 $H'(\varphi)=-\int_0^\infty\varphi'(x)dx=\varphi(0)$。这是“分布导数可以产生点测度”的最简例子。

**分布导数**：对多重指标 $\alpha$，定义
$$\langle\partial^\alpha T,\varphi\rangle=(-1)^{|\alpha|}\langle T,\partial^\alpha\varphi\rangle.$$
符号 $(-1)^{|\alpha|}$ 来自分部积分且边界项因 $\varphi$ 紧支而为零。这样定义的导数仍是分布，且与古典/弱导数在正则情形一致；求导运算在 $\mathcal D'$ 上永远可执行，这是分布理论最大的优势。

**乘光滑函数**：对 $a\in C^\infty(\Omega)$，$(aT)(\varphi)=T(a\varphi)$。一般两个分布的乘积没有定义（例如 $\delta\cdot\mathrm{p.v.}\frac1x$ 无意义）；但 $a\in C^m$ 与阶至多 $m$ 的分布可乘。**支集** $\operatorname{supp}T$ 是使 $T$ 在 $U$ 上为零的开集之补集的最大者；$\delta_{x_0}$ 的支集是 $\{x_0\}$。紧支分布构成 $\mathcal E'(\Omega)$。**卷积**：若 $T\in\mathcal D'(\mathbb R^n)$ 且 $S$ 紧支，则 $T*S$ 由
$$\langle T*S,\varphi\rangle=\langle T_x,\langle S_y,\varphi(x+y)\rangle\rangle$$
定义；若 $S=\psi$ 为测试函数，则 $T*\psi$ 是光滑函数，且 $T*\psi\to T$（$\psi$ 为近似恒等）在 $\mathcal D'$ 中。

**分布由函数逼近**：对任意 $T\in\mathcal D'(\Omega)$，可用支集在 $\Omega$ 内的截断与磨光构造 $\varphi_k\in C_c^\infty(\Omega)$ 使 $\varphi_k\to T$ 在 $\mathcal D'(\Omega)$ 中。因此分布是“函数空间完备化”的另一种实现，且 $\mathcal D$ 稠密于 $\mathcal D'$。

### 3. 缓增分布与 Fourier 变换

**Schwartz 空间** $\mathcal S(\mathbb R^n)$ 是速降光滑函数空间（见 Fourier 变换节点），其连续线性泛函空间 $\mathcal S'(\mathbb R^n)$ 称为**缓增分布**。由于 $\mathcal D\subset\mathcal S$ 且 $\mathcal D$ 在 $\mathcal S$ 中稠密，每个缓增分布也是普通分布。例子：$L^p(\mathbb R^n)$ 函数（$1\le p\le\infty$）都是缓增的（用 Hölder 与 $\mathcal S$ 的权衰减）；多项式、$\delta$、$\delta$ 的导数、$\mathrm{p.v.}\frac1x$（缓增）都是。不缓增的例子是 $e^{e^x}$ 等增长过快的函数。

**Fourier 变换**：对 $T\in\mathcal S'(\mathbb R^n)$，定义 $\hat T\in\mathcal S'$ 为
$$\langle\hat T,\varphi\rangle=\langle T,\hat\varphi\rangle\qquad(\varphi\in\mathcal S(\mathbb R^n)),$$
其中 $\hat\varphi(\xi)=\int\varphi(x)e^{-2\pi ix\cdot\xi}dx$。由 $\mathcal S$ 上 Fourier 变换的同构性，这是良定义的同构；并且 $\hat{\hat T}=T(-\cdot)$，$(\partial_jT)\,\hat{}=2\pi i\xi_j\hat T$，$\widehat{x_jT}=-\frac1{2\pi i}\partial_{\xi_j}\hat T$。Fourier 变换在 $L^2$ 上是酉算子（Plancherel），可延拓为 $\mathcal S'$ 的自同构；这个延拓把“求导/乘 $x$”与“乘 $\xi$/求导”精确互换，是分布理论的核心计算工具。

### 4. 弱导数与整数阶 Sobolev 空间

设 $f\in L^1_{\mathrm{loc}}(\Omega)$，$g\in L^1_{\mathrm{loc}}(\Omega)$。称 $g$ 是 $f$ 关于 $x_j$ 的**弱导数**（记 $\partial_jf=g$），若
$$\int_\Omega f\,\partial_j\varphi\,dx=-\int_\Omega g\varphi\,dx\qquad(\forall\varphi\in C_c^\infty(\Omega)).$$
等价地，分布 $\partial_jT_f=T_g$。若弱导数存在则几乎处处唯一；它可能是经典导数的推广，也可能是“高一个阶的函数”。经典 Sobolev 空间
$$W^{k,p}(\Omega)=\{f\in L^p(\Omega):\partial^\alpha f\in L^p(\Omega)\ \forall|\alpha|\le k\}$$
在范数 $\|f\|_{W^{k,p}}=\sum_{|\alpha|\le k}\|\partial^\alpha f\|_p$ 下是 Banach 空间（$1\le p\le\infty$），$H^k=W^{k,2}$ 是 Hilbert 空间。基本性质：

- $C^\infty(\bar\Omega)$（或 $C_c^\infty$，视边界条件）在适当条件下稠密于 $W^{k,p}$；
- $W^{k,p}$ 在坐标变换、乘积（$W^{k,p}$ 在 $kp>n$ 时是代数）、复合下稳定；
- **Poincaré 不等式**：有界区域上 $\|u\|_{L^p}\le C\|\nabla u\|_{L^p}$ 对 $u\in W_0^{1,p}$；
- **Sobolev 嵌入**（$1\le p<n$）：$W^{1,p}(\mathbb R^n)\hookrightarrow L^{p^*}(\mathbb R^n)$，$\frac1{p^*}=\frac1p-\frac1n$，连续；对 $p=1$ 有 $W^{1,1}\hookrightarrow L^{n/(n-1)}$；若 $p>n$ 则 $W^{1,p}\hookrightarrow C^{0,1-n/p}$；对 $p=n$，$W^{1,n}\hookrightarrow L^q$ 对一切有限 $q$（但不必有界）。有界 Lipschitz 区域上 $W^{k,p}\hookrightarrow W^{j,q}$（$1/q=1/p-(k-j)/n$）；**Rellich–Kondrachov**：$W_0^{k,p}(\Omega)\hookrightarrow L^q(\Omega)$ 对 $q<p^*=np/(n-kp)$ 紧。
- **迹定理**：对 Lipschitz 区域，$W^{1,p}(\Omega)\to L^p(\partial\Omega)$ 有连续迹，迹的值域为 $W^{1-1/p,p}(\partial\Omega)$（$1<p<\infty$）；$W_0^{1,p}$ 正是迹为零的 $W^{1,p}$。迹使边界条件在 Sobolev 空间中有了严格意义。

### 5. 分数阶 Sobolev 空间 $H^s$ 与 Bessel 势

对实数 $s\in\mathbb R$，定义
$$H^s(\mathbb R^n)=\{f\in\mathcal S'(\mathbb R^n):(1+|\xi|^2)^{s/2}\hat f\in L^2(\mathbb R^n)\},$$
$$\|f\|_{H^s}^2=\int_{\mathbb R^n}(1+|\xi|^2)^s|\hat f(\xi)|^2\,d\xi=\|(1+|\xi|^2)^{s/2}\hat f\|_2^2.$$
这是 Hilbert 空间（内积由 $(1+|\xi|^2)^s\hat f\overline{\hat g}$ 给出）。等价地，存在 Bessel 核 $G_s\in\mathcal S'$（$\hat G_s=(1+|\xi|^2)^{-s/2}$），$f=G_s*g$ 对 $g\in L^2$，$\|f\|_{H^s}=\|g\|_2$；对 $s\ge0$，$G_s\in L^1$ 且是卷积算子。其基本性质：

- $s=0$：$H^0=L^2$；$s$ 为非负整数 $k$：$H^k=W^{k,2}(\mathbb R^n)$（等价范数，由 $\|f\|_{H^k}\asymp\sum_{|\alpha|\le k}\|\partial^\alpha f\|_2$）。
- 对 $s<t$：$H^t\subset H^s$，且嵌入连续、非紧（在 $\mathbb R^n$ 上）；局部紧嵌入需要限制在区域/紧集上。
- **Sobolev 嵌入**：若 $s>n/2$，则 $H^s(\mathbb R^n)\hookrightarrow C_0(\mathbb R^n)$。更精确地，写 $s=n/2+m+\theta$（$m\in\mathbb Z_{\ge0}$，$0<\theta<1$），则 $H^s\hookrightarrow C^{m,\theta}$；当 $s-n/2=M$ 为正整数时，对任意 $0<\alpha<1$ 有 $H^s\hookrightarrow C^{M-1,\alpha}$（端点 $C^{M-1,1}$ 一般不在此结论内）。特别地 $s>n/2$ 时 $H^s$ 是乘法代数。若 $s< n/2$，有 $H^s\hookrightarrow L^q$，其中 $\frac1q=\frac12-\frac{s}{n}$（Hardy–Littlewood–Sobolev 临界指数），即 $q=\frac{2n}{n-2s}$；$s=n/2$ 时 $L^\infty$ 嵌入失效，需用 BMO 等临界空间刻画。
- **Bessel 势与 Riesz 势**：$I_\alpha=(−\Delta)^{-\alpha/2}$ 的卷积核为 $c_{n,\alpha}|x|^{\alpha-n}$（$0<\alpha<n$），Hardy–Littlewood–Sobolev 不等式给出 $\|I_\alpha f\|_q\le C\|f\|_p$，$\frac1q=\frac1p-\frac\alpha n$。分数阶 Sobolev 范数与 Riesz 势控制是研究分数阶 Laplace 方程的基础。
- **有界区域**：$H^s(\Omega)$ 可定义为 $\{f|_\Omega:f\in H^s(\mathbb R^n)\}$（$s\ge0$），范数取 inf；$H_0^s(\Omega)$ 是 $C_c^\infty(\Omega)$ 的闭包。对 $s>1/2$，有迹定理；对 $s>n/2$，$H^s(\Omega)$ 连续嵌入 $C^0$；对 $s< n/2$，嵌入到 $L^{2n/(n-2s)}$（边界条件情形）。

**Fourier 乘子视角**：$H^s$ 的定义是“频率块按 $(1+|\xi|^2)^{s/2}$ 加权后的 $L^2$ 可积性”。一阶导数对应乘 $2\pi i\xi_j$（增长 $|\xi|$），分数阶 $(-\Delta)^{s/2}$ 对应乘 $(2\pi|\xi|)^s$。因此 $s$ 阶导数的 $L^2$ 可积性等价于 $H^s$ 可积性；这就是“Sobolev 空间用 Fourier 侧加权测度刻画”的含义，也是它比逐点导数定义更灵活的原因：对负指标 $s<0$，分布可以是某函数的 $s$ 阶导数，或 $-s$ 阶导数的对偶。

### 6. 椭圆正则性与基本解

**基本解**：对 $-\Delta$，存在分布 $E$ 使 $-\Delta E=\delta_0$（$n\ge3$ 时 $E$ 为常数乘 $|x|^{2-n}$，$n=2$ 为对数型，$n=1$ 为常数乘 $|x|$，具体符号取决于 $-\Delta$ 的定义）。于是 Poisson 方程 $-\Delta u=f$ 的解（在适当函数类中）为 $u=E*f$；$E$ 的奇性 $|x|^{2-n}$ 决定解的正则性提升：$f\in L^2_{\mathrm{loc}}$ 时 $u\in H^2_{\mathrm{loc}}$（至少对光滑系数算子）。

**椭圆正则性**：设 $L$ 为二阶椭圆算子，$u$ 是 $Lu=f$ 的弱解。若系数光滑且 $f\in H^s_{\mathrm{loc}}(\Omega)$，则 $u\in H^{s+2}_{\mathrm{loc}}(\Omega)$；若 $f\in C^\infty$ 则 $u\in C^\infty$（内部正则性）。全局估计需要适当的边界条件与区域正则性，例如 Dirichlet 问题在 $C^{1,1}$ 区域或凸多边形（二维）上 $-\Delta u=f$、$u\in H_0^1$ 给 $\|u\|_{H^{2}}\le C\|f\|_{L^2}$。证明的典型工具是冻结系数（局部化为常系数）、Fourier 乘子、Calderón–Zygmund 估计（$L^p$ 正则性）与椭圆方程的能量估计。分布与 Sobolev 空间使这些估计可以写成一串不等式，而弱解的唯一性来自 Lax–Milgram（能量强制）。

**为什么用分布**：经典导数要求 $u\in C^2$，但 $E$ 在原点有奇性、$\delta$ 不是函数；用分布，$-\Delta E=\delta$ 和 $-\Delta u=f$ 都在同一框架内；用 Sobolev 空间，$H^1$ 弱解可由 Lax–Milgram 得到，再通过正则性提升到 $H^2$、再到 $C^\infty$（若 $f$ 光滑）。这条“弱解 $\to$ 正则性”的链条是偏微分方程现代理论的骨架。

## 关键推导与直觉

### 1. 为什么导数定义带 $(-1)^{|\alpha|}$

分布导数由分部积分定义：对光滑 $f$，$\int\partial_jf\,\varphi=-\int f\,\partial_j\varphi$（$\varphi$ 紧支，无边界项）。要让这个公式在不可求导的对象上仍成立，就把它当作 $\partial_jT$ 的**定义**。每求导一次交换“求导的对象”并产生一个负号，$|\alpha|$ 次得到 $(-1)^{|\alpha|}$。这个定义保证 Leibniz 法则（与光滑系数相乘时）、链式法则与经典情形相容，并且使弱导数与分布导数完全一致。它同时解释了为什么分布 $\delta$ 有各阶导数、为什么 $\delta'$ 是“偶极子”型对象。

### 2. 为什么 Sobolev 空间要求弱导数属于 $L^p$

经典可微性依赖逐点行为，太强；弱导数要求“存在一个 $L^p$ 函数使分部积分公式成立”，既能排除 $C^1$ 中不够的函数，又能包含大量“有角点但导数平方可积”的函数（如 $|x|$、分段 Lipschitz 函数）。$H^1$ 的能量$\int|u|^2+|\nabla u|^2$ 对应一阶弱导数平方可积，是椭圆方程能量空间的自然选择。分数阶 $H^s$ 进一步用 Fourier 权 $(1+|\xi|^2)^s$ 统一整数与非整数阶，使 Sobolev 嵌入、迹、复合、伪微分算子等可以在同一 Hilbert 框架下陈述。

### 3. Sobolev 嵌入的 Fourier 直觉

若 $s>n/2$，$\int|\hat f|d\xi\le(\int(1+|\xi|^2)^s|\hat f|^2)^{1/2}(\int(1+|\xi|^2)^{-s})^{1/2}<\infty$，故 $\hat f\in L^1$，从而 $f$ 连续且趋于零；对导数（或差商）作同样的 Fourier 估计可得相应的 Hölder 连续性。若 $s<n/2$，则 $f=I_s*g$，其中 $g=(1-\Delta)^{s/2}f\in L^2$（准确地说 Fourier 侧为 $(1+|\xi|^2)^{s/2}\hat f$）；对 Riesz 势用 Hardy–Littlewood–Sobolev 不等式得 $H^s\hookrightarrow L^q$，$\frac1q=\frac12-\frac{s}{n}$，即 $q=\frac{2n}{n-2s}$。这个临界指数正是由 $H^s$ 的频率权与 $L^q$ 的尺度变换相匹配决定的；更大的 $q$ 一般不成立。这里的 Fourier 估计既给出嵌入，也说明了为什么临界指标是 $n/2$（$L^\infty$ 端点）与 $2n/(n-2s)$（$L^q$ 端点）。

### 4. 椭圆正则性的“两步”结构

第一步，由能量估计得到 $H^1$ 弱解：$\|u\|_{H^1}\le C\|f\|_{H^{-1}}$（Lax–Milgram，强制）；第二步，用常数系数方程在 Fourier 侧把 $f$ 的 $s$ 阶正则性转为 $u$ 的 $s+2$ 阶正则性：$\hat u(\xi)=\hat f(\xi)/(4\pi^2|\xi|^2)$（符号），乘以 $\xi^2$；变系数用局部冻结 + 交换子（Calderón–Zygmund 型）处理。每一步都需要“$u$ 是弱解”的分布意义定义。缺少分布/Sobolev 框架，正则性定理无法精确到 $H^2$、$H^s$ 的层次。

## 常见误区

- **误区：分布都是函数。** → 正解：$\delta_0$、$\mathrm{p.v.}\frac1x$ 不是局部可积函数；只有“正则型分布”对应 $L^1_{\mathrm{loc}}$ 函数。$\delta$ 更不是函数（但它可以逼近为 $L^1$ 函数列，所以是广义函数）。
- **误区：分布可以随意相乘。** → 正解：两个分布的乘积一般未定义；只有与光滑函数相乘、卷积（一个有紧支）等情形。分布方程中的非线性项需要额外理论（如重整化/乘积定义）或限制正则性。
- **误区：分布的导数一定还是函数。** → 正解：$\mathbf 1_{(0,\infty)}$ 的分布导数在原点是 $\delta_0$，不是函数；分布导数总是分布，但不一定正则。
- **误区：任意 $L^1_{\mathrm{loc}}$ 函数都有弱导数且在 $L^1_{\mathrm{loc}}$ 中。** → 正解：分布导数 $\partial_jT_f$ 总存在为分布，但未必是函数（如 Heaviside 的导数）；弱导数要求在 $L^1_{\mathrm{loc}}$ 中，这点不是自动的。
- **误区：$H^s$ 的范数对整数 $s=k$ 恰好等于 $\sum_{|\alpha|\le k}\|\partial^\alpha f\|_2$。** → 正解：两者等价（常数依赖 $n,s$），但不相等；Fourier 定义给出的 $(1+|\xi|^2)^s$ 产生的是等价范数。$H^0=L^2$ 时两者一致。
- **误区：$H^s(\mathbb R^n)$ 与 $H^t(\mathbb R^n)$ 的包含关系对 $s<t$ 是紧的。** → 正解：在 $\mathbb R^n$ 上 $H^t\subset H^s$ 连续但不紧（平移不紧）；紧性需要局部化/有界区域（Rellich–Kondrachov），并与标度无关。
- **误区：$s>n/2$ 时 $H^s$ 函数是 $C^1$ 的，因为 $s$ 很大。** → 正解：$s>n/2$ 只保证 $H^s\subset C_0$；若 $s=n/2+m+\theta$（$m\in\mathbb Z_{\ge0}$，$0<\theta<1$）则 $H^s\subset C^{m,\theta}$。要得到 $C^1$ 需要 $s>n/2+1$（严格），临界 $s=n/2+1$ 不能推出 $C^1$。$H^s$ 为乘法代数只需 $s>n/2$。
- **误区：Sobolev 嵌入 $W^{1,p}\subset L^{p^*}$ 对 $p\ge n$ 也成立且 $p^*$ 有限。** → 正解：$p<n$ 时 $p^*=np/(n-p)$ 有限；$p=n$ 时 $W^{1,n}$ 可嵌入任意有限 $L^q$（无界区域需额外假设）但不必有界；$p>n$ 时嵌入 $L^\infty$ 与 Hölder，不再用 $p^*=np/(n-p)$（分母非正）。
- **误区：分布 Fourier 变换必须有函数意义下的积分。** → 正解：对 $T\in\mathcal S'$，$\hat T$ 由 $\langle\hat T,\varphi\rangle=\langle T,\hat\varphi\rangle$ 定义，不要求 $T$ 可积；例如 $\hat\delta_0=1$（常数是缓增分布），$\hat1=\delta_0$。
- **误区：椭圆正则性对任意区域与边界条件都给出全局 $H^2$ 估计。** → 正解：需要区域正则性（如 $C^{1,1}$ 或凸多边形）与适当的边界条件；在一般 Lipschitz 区域，边值问题的全局正则性可能失败（甚至 $H^2$ 解未必属于 $H^2$）。内部正则性较普适，但也要系数光滑。

## 自查问题

1. 定义分布及其导数；验证 $\mathbf 1_{(0,\infty)}'=\delta_0$，并说明为什么分布导数可以不是函数。
2. 叙述缓增分布的 Fourier 变换定义；验证 $\widehat{\partial_jT}=2\pi i\xi_j\hat T$ 与 $\widehat{\delta_0}=1$。
3. 定义弱导数与 $H^1$；说明 $H^1=W^{1,2}$，并解释为什么 $H^1$ 是椭圆方程的自然能量空间。
4. 用 Fourier 乘子定义 $H^s(\mathbb R^n)$；证明 $s>n/2$ 时 $H^s\hookrightarrow C_0$，并说明临界指数 $q=2n/(n-2s)$（$s<n/2$）的来源。
5. 叙述椭圆正则性定理；说明分布语言与 Sobolev 空间在其中分别起什么作用。

（答案与解析见对应习题 `math/harmonic-analysis/distributions#1` 等。）
