---
id: math/harmonic-analysis/fourier-transform
title: Fourier 变换
subject: math
course: 调和分析
courseSlug: harmonic-analysis
order: 1
difficulty: 4
prerequisites: [math/real-analysis/lebesgue-integral, math/analysis/fourier-series]
related: []
tags: [Fourier变换, Plancherel, 卷积, 不确定性原理]
---

# Fourier 变换

## 定位

Fourier 变换把函数从“位置空间”搬到“频率空间”，把平移、卷积与求导变成乘子。它是调和分析、偏微分方程、概率论与量子力学的共同语言。本节点以 $2\pi$ 约定建立 $\mathbb R^n$ 上的 Fourier 变换：先在 $L^1$ 上给出定义与基本运算，再用 $L^1\cap L^2$ 稠密性把变换延拓成 $L^2$ 上的酉算子（Plancherel 定理），最后讨论反演、Riemann–Lebesgue 引理与不确定性原理。后续的 $L^p$ 插值、奇异积分与分布理论都建立在这套定义之上。

## 知识清单

- $L^1(\mathbb R^n)$ 上 Fourier 变换的定义与 $2\pi$ 约定
- 基本性质：线性、平移、调制、伸缩、求导与乘 $x_j$、共轭
- 卷积定理与 Fourier 逆变换
- Riemann–Lebesgue 引理与 Fourier 反演定理
- Schwartz 空间 $\mathcal S$ 及其上的 Fourier 变换对合性质
- Plancherel 定理与 $L^2$ 上的延拓
- Gauss 函数的 Fourier 变换与不确定性原理
- Poisson 求和公式与导数/Heat 方程中的应用

## 核心内容

### 1. 定义与基本性质

对 $f\in L^1(\mathbb R^n;\mathbb C)$，定义其 **Fourier 变换**
$$\hat f(\xi)=\int_{\mathbb R^n}f(x)e^{-2\pi ix\cdot\xi}\,dx,\qquad \xi\in\mathbb R^n.$$
由于 $|e^{-2\pi ix\cdot\xi}|=1$，积分绝对收敛且 $|\hat f(\xi)|\le\|f\|_1$。等价地，$\hat f(\xi)=\langle f,e_\xi\rangle$，其中 $e_\xi(x)=e^{2\pi ix\cdot\xi}$。约定不同教材会使用 $\hat f(\xi)=\int f(x)e^{-ix\cdot\xi}dx$ 或 $\frac1{(2\pi)^{n/2}}\int f(x)e^{-ix\cdot\xi}dx$，公式中的常数与 $2\pi$ 因此不同；本节点统一用上述 $2\pi$ 约定，并称
$$f^\vee(x)=\int_{\mathbb R^n}\hat f(\xi)e^{2\pi ix\cdot\xi}\,d\xi$$
为逆变换（在可积时定义）。

**基本性质**（$a>0$，$y\in\mathbb R^n$，$1\le j\le n$）：

- 平移：$\widehat{\tau_yf}(\xi)=e^{-2\pi iy\cdot\xi}\hat f(\xi)$，$(\tau_yf)(x)=f(x-y)$；调制：$\widehat{e^{2\pi i\eta\cdot x}f}(\xi)=\hat f(\xi-\eta)$。
- 伸缩：$\widehat{f(a\cdot)}(\xi)=a^{-n}\hat f(\xi/a)$；更一般地，对可逆线性变换 $A$，$\widehat{f\circ A}(\xi)=|\det A|^{-1}\hat f(A^{-T}\xi)$。
- 卷积：若 $f,g\in L^1$，则 $(f*g)(x)=\int f(x-y)g(y)dy\in L^1$，且
  $$\widehat{f*g}=\hat f\,\hat g.$$
  反向的乘积公式为 $\widehat{fg}=\hat f*\hat g$（适当条件下），注意常数：在此约定下卷积不出现 $(2\pi)^{-n}$ 因子。
- 导数：若 $f\in C_c^1$，则 $\widehat{\partial_j f}(\xi)=2\pi i\xi_j\hat f(\xi)$；反之若 $x_jf\in L^1$，则 $\widehat{x_jf}(\xi)=-\frac{1}{2\pi i}\partial_{\xi_j}\hat f(\xi)$。
- 共轭与反射：$\widehat{\bar f}(\xi)=\overline{\hat f(-\xi)}$；$\widehat{f(-\cdot)}(\xi)=\hat f(-\xi)$。
- 高斯：对 $f(x)=e^{-\pi|x|^2}$，$\hat f(\xi)=e^{-\pi|\xi|^2}$。这可用伸缩与一维积分 $\int e^{-\pi x^2}e^{-2\pi ix\xi}dx=e^{-\pi\xi^2}$ 得到。

这些公式把“求导”变成“乘频率”，把“卷积”变成“逐点乘法”，这是 Fourier 分析能够解常系数线性 PDE 的根本原因。

### 2. Riemann–Lebesgue 引理与反演

**Riemann–Lebesgue 引理**：若 $f\in L^1$，则 $\hat f\in C_0(\mathbb R^n)$（连续且在 $|\xi|\to\infty$ 时趋于 $0$），并且 $\|\hat f\|_\infty\le\|f\|_1$。证明用简单函数/光滑紧支撑函数逼近 $f$：对 $C_c^\infty$ 先用导数性质 $\widehat{\partial_jf}\in L^1$ 得到 $|\xi_j||\hat f|\to0$，再取极限。因此 Fourier 变换是 $L^1\to C_0$ 的有界线性算子。

**反演定理**：设 $f\in L^1$ 且 $\hat f\in L^1$。则对几乎处处 $x$，
$$f(x)=\int_{\mathbb R^n}\hat f(\xi)e^{2\pi ix\cdot\xi}\,d\xi=(f^\vee)(x),$$
并且右边可视为 $f$ 的连续版本。证明思路：用 Gauss 因子 $e^{-\varepsilon\pi|\xi|^2}$ 作正则化，先对 Schwartz 函数（或 $f$ 卷积逼近）建立 inversion，再令 $\varepsilon\to0$ 并用控制收敛；另一种标准做法是引入 Fejér 核/热核近似恒等。反演公式说明 Fourier 变换在适当函数类上可逆，$\mathcal F\circ\mathcal F f=f(-\cdot)$（在 $L^2$ 中意义下）。

**Poisson 求和公式**：对适当衰减的 $f$，
$$\sum_{k\in\mathbb Z^n}f(k)=\sum_{m\in\mathbb Z^n}\hat f(m).$$
它将采样与周期化联系起来：$\sum_kf(x-k)$ 的 Fourier 系数正是 $\hat f(m)$。这是调和分析与信号采样、模形式的起点，也显示 Fourier 变换在离散与连续之间的桥梁作用。

### 3. Schwartz 空间与对合性质

**Schwartz 空间**
$$\mathcal S(\mathbb R^n)=\{f\in C^\infty:\sup_{x\in\mathbb R^n}|x^\alpha\partial^\beta f(x)|<\infty\ \forall\alpha,\beta\in\mathbb N_0^n\}$$
由一切速降光滑函数组成。它包含 $C_c^\infty$、Gauss 函数及 Hermite 函数，并且在 $L^p$ 中稠密（$1\le p<\infty$）；在 $L^\infty$ 中则不然（$C_c^\infty$ 在 $L^\infty$ 中的闭包是 $C_0$）。

**定理**：Fourier 变换是 $\mathcal S\to\mathcal S$ 的线性同构，其逆为 $g\mapsto g^\vee$，并且 $\mathcal F^4=I$、$\mathcal F^2f=f(-\cdot)$。证明：由多变量分部积分，$|x|^2$ 与 $\partial$ 的衰减性质在变换下互换（上面导数与乘 $x_j$ 的公式），故速降性保持；反演在 $\mathcal S$ 上可由 Fourier 反演定理验证。Schwartz 空间的优点在于：它使分部积分、Fourier 变换与乘法都可以无边界项地操作，是构造分布与伪微分算子的测试函数空间。

### 4. Plancherel 定理与 $L^2$ 上的 Fourier 变换

由 Fubini 与 Fourier 反演，对 $f\in\mathcal S$ 有
$$\|f\|_2^2=\int f\bar f=\int\hat f\,\overline{\hat f}=\|\hat f\|_2^2.$$
更一般地，对 $f,g\in\mathcal S$，
$$\langle\hat f,\hat g\rangle_{L^2}=\langle f,g\rangle_{L^2}.$$
证明要点：把 $\hat f(\xi)\overline{\hat g(\xi)}$ 写为二重积分，用变量替换与反演；或利用 $\widehat{\bar g}=\overline{\hat g(-\cdot)}$ 与卷积公式。于是 Fourier 变换在 $L^2\cap L^1$ 上保内积。由于 $L^2\cap L^1$ 在 $L^2$ 中稠密，且 $\mathcal F$ 等距，存在唯一的有界线性延拓 $\mathcal F:L^2\to L^2$，称为 **Plancherel 变换**。它仍满足：

- **Plancherel 等式**：$\|\hat f\|_2=\|f\|_2$，$\langle\hat f,\hat g\rangle=\langle f,g\rangle$；
- **对合**：$\widehat{\hat f}=f(-\cdot)$，故 $\mathcal F^{-1}=\mathcal F^3$；
- **卷积定理**：若 $f,g\in L^2$ 且 $f*g$ 有意义（例如 $f\in L^1$、$g\in L^2$），则 $\widehat{f*g}=\hat f\hat g$。

这个延拓是调和中 $L^2$ 理论的基石：它把 Fourier 级数的 Parseval 等式推广到连续频率，并把卷积型算子对角化。对 $1\le p\le2$，有 **Hausdorff–Young 不等式**
$$\|\hat f\|_{p'}\le\|f\|_p,\qquad \frac1p+\frac1{p'}=1,$$
其证明可由 $p=1$（$\|\hat f\|_\infty\le\|f\|_1$）与 $p=2$（Plancherel）通过 Riesz–Thorin 插值得到；$p>2$ 时一般不再是 $L^{p'}$ 的有界算子（需限制到分布意义）。

### 5. Gauss 函数、热方程与不确定性原理

**Gauss 函数** $g_t(x)=(4\pi t)^{-n/2}e^{-|x|^2/(4t)}$（$t>0$）满足 $\hat g_t(\xi)=e^{-4\pi^2t|\xi|^2}$，并且 $g_t$ 是热方程 $\partial_tu=\Delta u$ 的基本解：$u(x,t)=(g_t*f)(x)$。在 Fourier 侧，热方程变为 $\partial_t\hat u=-4\pi^2|\xi|^2\hat u$，解为 $\hat u(\xi,t)=e^{-4\pi^2t|\xi|^2}\hat f(\xi)$。这示范了“Fourier 变换把演化方程化为逐频率的常微分方程”。

**不确定性原理（Heisenberg）**：对 $f\in\mathcal S$（或 $f\in H^1$ 且 $xf\in L^2$），
$$\Big(\int_{\mathbb R^n}|x|^2|f(x)|^2\,dx\Big)^{1/2}\Big(\int_{\mathbb R^n}|\xi|^2|\hat f(\xi)|^2\,d\xi\Big)^{1/2}\ge\frac{n}{4\pi}\|f\|_2^2.$$
一维证明：$\int x f'\bar f$ 的实部由 $|f|^2$ 的边界项给出 $-2\operatorname{Re}\int xf'\bar f=\int|f|^2$（分部积分），另一方面 $|\int xf'\bar f|\le\|xf\|_2\|f'\|_2$，而 $\|f'\|_2=2\pi\|\xi\hat f\|_2$（Plancherel），于是 $2\cdot2\pi\|xf\|_2\|\xi\hat f\|_2\ge\|f\|_2^2$。高维对每个坐标求和并用 Cauchy–Schwarz 得常数 $n$。等号在 $f$ 为 Gauss 函数时成立（相差平移与调制）。其含义是：$f$ 与其 Fourier 变换不能同时在位置与频率上高度集中；这是时频分析、采样下界与量子力学不确定性关系的数学核心。

**取值算子的乘子观点**：由 Plancherel，求导 $\partial_j$ 对应于乘子 $2\pi i\xi_j$；常系数微分算子 $P(\partial)$ 对应于乘子 $P(2\pi i\xi)$。于是线性常系数 PDE 的 $L^2$ 分析变成对乘子的分析（特征值、椭圆性、色散关系）。在更一般情形（变系数、非线性），需借助下一节点的插值与奇异积分工具，把 $L^p$ 与极大函数估计建立起来。

## 关键推导与直觉

### 1. 导数—乘法互换的“为什么”

分部积分给出 $\int \partial_jf(x)e^{-2\pi ix\cdot\xi}dx=-\int f(x)\partial_j e^{-2\pi ix\cdot\xi}dx=2\pi i\xi_j\hat f(\xi)$。数学上，这是因为 $e_\xi$ 是 $\partial_j$ 的特征函数，特征值为 $2\pi i\xi_j$。物理上，$\xi$ 是振荡频率，高频函数求导会以因子 $2\pi\xi$ 放大。该公式是“Fourier 变换将微分算子对角化”的最根本表达，也是 Sobolev 范数可用加权 $L^2$ 范数表达的根据。

### 2. 卷积为什么变成乘法

$$(f*g)(x)=\int f(x-y)g(y)dy;$$
取 Fourier 变换并用 Fubini 换元 $z=x-y$：
$$\widehat{f*g}(\xi)=\iint f(x-y)g(y)e^{-2\pi ix\cdot\xi}dx\,dy=\hat f(\xi)\hat g(\xi).$$
这说明线性时不变系统（卷积算子）在频率基下是对角的；滤波器对每个频率的增益就是 $\hat g(\xi)$。这也是用 Fourier 变换求解常系数 ODE/PDE 的代数理由。

### 3. Plancherel 的“能量守恒”解释

$\|f\|_2^2$ 可视为总能量，$\|\hat f\|_2^2$ 可视为各频率能量的密度。Plancherel 等式说总能量不变：$\int|\hat f(\xi)|^2d\xi=\int|f(x)|^2dx$。其证明本质上是反演定理的 Parseval 形式；延拓到 $L^2$ 后，Fourier 变换是 Hilbert 空间上的酉算子（在适当的对合定义下）。这一视角把 Fourier 级数的 Parseval 等式从紧致群推广到 $\mathbb R^n$。

### 4. 不确定性原理的几何含义

若 $f$ 在宽度 $\Delta x$ 的区间内集中，则 $\hat f$ 必须在宽度至少 $\sim1/(4\pi\Delta x)$ 的频率范围内展开；Gauss 函数恰好达到等号。对偶地，时域越窄，频域越宽；这不是技术上的缺陷，而是 Fourier 对合与算子对易关系 $[X,P]=i/(2\pi)$ 的必然结果。它解释了为什么没有同时在时域与频域任意局部化的函数，也解释了为什么 Heisenberg 不等式的常数与 $2\pi$ 约定有关。

## 常见误区

- **误区：Fourier 变换的常数与符号无关紧要。** → 正解：所有卷积、反演、Plancherel 与 Heisenberg 不等式的常数都依赖约定。使用本节点的 $2\pi$ 约定时，$\hat f(\xi)=\int f(x)e^{-2\pi ix\cdot\xi}dx$，$\hat{\hat f}=f(-\cdot)$；若用 $\int f e^{-ix\xi}dx$，则 $2\pi$ 因子要相应移动。
- **误区：对任意 $f\in L^1$ 都有 $\hat f\in L^1$。** → 正解：只有 $L^1\cap\{\hat f\in L^1\}$ 才能直接使用积分反演；$L^1$ 的傅里叶变换属于 $C_0$，但一般不在 $L^1$（例如区间示性函数的变换是 sinc 型，不在 $L^1$）。
- **误区：$\hat f$ 连续则 $f$ 一定连续。** → 正解：$f\in L^1$ 只保证 $\hat f\in C_0$；反演需要更强的可积性（如 $\hat f\in L^1$），否则只得到 $L^2$ 或分布意义的结果。
- **误区：$L^2$ 中的 Fourier 变换每点由积分给出。** → 正解：对 $f\in L^2\setminus L^1$，积分未必收敛；$\hat f$ 由 Plancherel 定理经 $L^1\cap L^2$ 延拓定义，逐点值可修改。
- **误区：$f\in L^1$ 且 $\hat f=0$ 几乎处处则 $f=0$ 处处。** → 正解：$f=0$ 几乎处处；函数本身可能在零测集上取非零值。反演定理也只在几乎处处意义成立。
- **误区：不确定性原理说 $f$ 与 $\hat f$ 不能同时紧支撑。** → 正解：更强：不可能同时在位置与频率上“能量集中”。特别地，非零函数 $f$ 与 $\hat f$ 不能同时具有紧支撑：$C_c^\infty$ 的 Fourier 变换是整函数，若再紧支撑则为零。定量形式见 Heisenberg 不等式。
- **误区：$p>2$ 时 Hausdorff–Young 仍给 $L^{p'}$ 估计。** → 正解：$1\le p\le2$ 才有 $\|\hat f\|_{p'}\le\|f\|_p$；$p>2$ 时一般不能把 Fourier 变换看成 $L^p\to L^{p'}$ 有界算子。
- **误区：$\widehat{fg}=\hat f\hat g$。** → 正解：乘积对应卷积 $\widehat{fg}=\hat f*\hat g$；卷积对应乘积 $\widehat{f*g}=\hat f\hat g$。两者不要混淆。

## 自查问题

1. 在 $2\pi$ 约定下验证 $\widehat{\partial_jf}(\xi)=2\pi i\xi_j\hat f(\xi)$ 与 $\widehat{f(a\cdot)}(\xi)=a^{-n}\hat f(\xi/a)$。
2. 证明卷积定理；用反演定理说明为什么 $\widehat{\hat f}=f(-\cdot)$。
3. 叙述 Riemann–Lebesgue 引理与 Fourier 反演定理的假设；为什么 $L^1$ 函数的变换未必可积？
4. 写出 Plancherel 定理并说明如何从 $\mathcal S$ 延拓到 $L^2$；给出 Hausdorff–Young 不等式的来源。
5. 陈述 Heisenberg 不确定性原理并说明 Gauss 函数取等号的几何含义；解释 $2\pi$ 约定对常数的影响。

（答案与解析见对应习题 `math/harmonic-analysis/fourier-transform#1` 等。）
