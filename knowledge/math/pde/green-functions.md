---
id: math/pde/green-functions
title: Green 函数与积分变换法
subject: math
course: 偏微分方程
courseSlug: pde
order: 6
difficulty: 5
prerequisites: [math/pde/laplace-equation, math/analysis/function-series]
related: []
tags: [Green函数, 积分变换, Fourier变换, 分布解]
---

# Green 函数与积分变换法

## 定位

Green 函数是线性微分算子的"逆核"：给定算子 $L$ 与区域 $\Omega$，$G$ 满足 $LG=\delta$ 并带齐次边界条件，从而任意源项与边界数据的问题都能用积分表示。它统一了 Laplace 的 Poisson 公式、热核与波动方程的传播子，是分离变量法（离散谱）与积分变换法（连续谱）的共同抽象。本节点给出 Green 恒等式与表示公式、基本解、Dirichlet Green 函数、Fourier/Laplace 变换法，以及分布意义下的解。

## 知识清单

- 伴随算子、自伴与形式自伴
- Green 第一、第二恒等式与散度定理
- 基本解（Fourier 变换定义）与 $\delta$ 函数
- 分布解、弱解的概念
- Green 函数的定义与物理意义
- Dirichlet / Neumann Green 函数、Green 函数的对称性
- 用 Green 函数表示边值问题的解
- 零特征值、相容条件与边界积分方程
- 热方程与波动方程的基本解（热核、波动传播子）
- Fourier 变换、Laplace 变换、卷积定理
- 高维 Kirchhoff 公式与降维法
- 镜像法 / 反射法求 Green 函数（半空间、球、条纹）

## 核心内容

### 1. Green 恒等式与表示公式

设 $\Omega$ 有界、边界光滑，$u,v\in C^2(\overline\Omega)$。散度定理给出 **Green 第一恒等式**：

$$
\int_\Omega \big(\nabla u\cdot\nabla v+u\,\Delta v\big)\,dx
=\int_{\partial\Omega}u\,\frac{\partial v}{\partial\nu}\,dS.
$$

交换 $u,v$ 相减得 **Green 第二恒等式**（Lagrange 恒等式）：

$$
\int_\Omega \big(u\,\Delta v-v\,\Delta u\big)\,dx
=\int_{\partial\Omega}\left(u\frac{\partial v}{\partial\nu}
-v\frac{\partial u}{\partial\nu}\right)dS.
$$

取 $v=G(x,y)$ 为 Green 函数，利用 $-\Delta_y G=\delta(x-y)$ 与 $G|_{\partial\Omega}=0$，得 Dirichlet 问题的表示（以下约定 $-\Delta u=f$）：

$$
u(x)=\int_\Omega G(x,y)f(y)\,dy
-\int_{\partial\Omega}\frac{\partial G}{\partial\nu_y}(x,y)g(y)\,dS(y),
$$

其中 $f=-\Delta u$、$g=u|_{\partial\Omega}$，$\nu_y$ 表示关于 $y$ 的外法向。特别地，调和解（$f=0$）完全由边界值的法向导数核（Poisson 核）给出。

### 2. 基本解与 Green 函数

对常系数算子 $L$，**基本解** $\Phi$ 满足 $L\Phi=\delta$（$\mathbb{R}^n$ 上）。以下取 $L=-\Delta$ 为正算子以便 Green 函数为正。例如：

- 拉普拉斯：$-\Delta\Phi=\delta$，$\Phi$ 为 $-\frac{1}{2\pi}\ln|x|$（$n=2$）或 $\frac{1}{n(n-2)|B_1|}|x|^{2-n}$（$n\ge3$）；
- 热：$\partial_t-\Delta$ 的基本解为热核 $K(x,t)=(4\pi t)^{-n/2}e^{-|x|^2/(4t)}$（$t>0$），满足 $K\to\delta_0$ 当 $t\to0^+$；
- 波：$\partial_t^2-c^2\Delta$ 的基本解是推迟传播子，三维时为 $\frac{1}{4\pi c^2 t}\delta(|x|-ct)$ 的分布形式。

区域 $\Omega$ 上的 Dirichlet Green 函数为

$$
G(x,y)=\Phi(x-y)-H(x,y),
$$

其中 $H$ 在 $\Omega$ 内调和（作为 $y$ 的函数）且边界上 $H(x,y)=\Phi(x-y)$，使 $G|_{\partial\Omega}=0$。**对称性**：对自伴算子，$G(x,y)=G(y,x)$（Dirichlet、Neumann 情形在符号约定下成立）。

### 3. Fourier 变换与卷积

对 $x\in\mathbb{R}^n$ 作 Fourier 变换

$$
\hat u(\xi)=\int_{\mathbb{R}^n}e^{-ix\cdot\xi}u(x)\,dx,
$$

则 $\partial_{x_j}\mapsto i\xi_j$、$\Delta\mapsto-|\xi|^2$。常系数线性 PDE 化为代数或 ODE，解出 $\hat u$ 后再逆变换。**卷积定理**：$\widehat{u*v}=\hat u\,\hat v$。全空间上的解通常就是"基本解与数据卷积"：

$$
u(x)=\int G(x-y)\,f(y)\,dy.
$$

例：热方程 $u_t-\Delta u=0$ 的初值解即 $u=K_t*f$；Laplace 方程在全空间无衰减调和解（除常数外无界），故其基本解用于有界区域或作为积分核。**Laplace 变换**（对时间变量）把 $u_t$ 变为 $s\hat u-u(x,0)$，适合半无界时间区域与边值问题；在波动方程与热方程的半空间问题中常用。

### 4. 镜像法与具体 Green 函数

对半空间 $\{x_n>0\}$，Dirichlet 基本解通过镜像：$G(x,y)=\Phi(x-y)-\Phi(x-y^*)$，其中 $y^*$ 是 $y$ 关于边界超平面的反射点。球 $B_R$ 中，Dirichlet Green 函数用反演点 $y^*=R^2y/|y|^2$ 及因子：

$$
G(x,y)=\Phi(x-y)-\left(\frac{R}{|y|}\right)^{n-2}\Phi\big(x-y^*\big)
\quad(n\ge3),
$$

二维相应用对数核。它保证 $G|_{\partial B_R}=0$ 且对称性成立（可由恒等式验证）。由此求法向导数就得到 Poisson 积分公式。

Neumann 问题需修正：$\partial_\nu G=0$ 时基本解需加常数项（或在边上加源）以满足相容条件，Green 函数在差常数意义下唯一。

### 5. 分布与弱解

用 $\delta$ 定义基本解后，"$u$ 满足 PDE"可在分布意义（对测试函数 $\varphi\in C_c^\infty$ 作用）下理解。若 $L$ 有分布基本解 $E$，则对任意 $f$，$u=E*f$ 给出 $Lu=f$ 的分布解。这样处理的好处是：初值/边界数据可以极低正则（测度、$L^p$），并可用能量估计转化为弱解。热核、波动传播子都是分布意义的基本解；Green 函数则是"半空间/有界区域 + 齐次边条件"下的分布基本解。

### 6. 三类方程的 Green 函数对比

- **椭圆（Laplace）**：$G$ 是静态的，描述稳态源的影响，支持瞬时空间非局部；极值原理体现为 $G>0$（Dirichlet）。
- **抛物（热）**：$G$ 是热核，$t>0$ 才存在，正性 + 归一化，体现扩散与不可逆性。
- **双曲（波）**：$G$ 是传播子，支撑在特征锥上，体现有限传播速度与 Huygens 原理（奇维）。

## 关键推导与直觉

**（1）Green 函数为什么是"逆算子"？** 线性算子 $L$ 作用在 $G(\cdot,y)$ 上得 $\delta_y$，于是对任意 $f$，$u(x)=\int G(x,y)f(y)\,dy$ 满足 $Lu=\int \delta_y f=f$。选择 Green 函数时附加的边界条件确保 $u$ 满足相应边界；而齐次边界使 $G$ 在边界消失，避免边界项污染。直观上，$G$ 就是"点源"的响应，任意分布源是点源的叠加（线性）。

**（2）镜像法的几何依据。** 半空间上要 $G=0$ 于边界，只需让 $x$ 与镜像点 $y^*$ 的"源"在边界上恰好抵消：$\Phi(x-y)|_{\text{边界}}=\Phi(x-y^*)|_{\text{边界}}$（因为两点到边界上任一点距离相等），故两者之差在边界为零。球面上则需通过反演保持球面距离的比例关系，$|x-y^*|=|y|/R\cdot|x-y|$（$|x|=R$），这解释了修正因子 $(R/|y|)^{n-2}$ 的出现。

**（3）Fourier 变换为什么把微分方程化为代数方程？** 复指数 $e^{ix\cdot\xi}$ 是平移不变算子的特征函数：$\partial_{x_j}e^{ix\cdot\xi}=i\xi_je^{ix\cdot\xi}$。因此常系数线性算子 $L(\partial)$ 作用在 $e^{ix\cdot\xi}$ 上等于乘 $L(i\xi)$。把 $u$ 分解为这些平面波的和（积分），PDE 就变成逐频率的代数关系；除以 $L(i\xi)$ 就是求逆 Green 函数 $\hat G=1/L(i\xi)$。这解释了为何 Green 函数与 Fourier 变换本质上是同一件事的两种语言。

## 常见误区

- **误区：$\delta$ 函数是普通函数，满足 $\delta(0)=\infty$、$\delta(x)=0$（$x\ne0$）。** → 正解：$\delta$ 是分布（广义函数），只通过与测试函数的积分 $\int\delta\varphi=\varphi(0)$ 定义；不能按普通函数逐点理解或用初等积分。
- **误区：Green 函数必须满足 $LG=0$。** → 正解：Green 函数满足的是非齐次方程 $LG=\delta$（或在点源意义上），只在远离源点处才满足齐次方程；边界上则给齐次条件。
- **误区：Fourier 变换总能直接用于有界区域问题。** → 正解：有界区域用 Fourier 级数（离散谱）；全空间用 Fourier 变换（连续谱）；半空间可用 Fourier 变换 + 镜像，或用 Laplace 变换处理时间。
- **误区：热核与波动传播子可以互相替换来验证解。** → 正解：两者的算子不同（一阶时间 vs 二阶时间），分别对应抛物与双曲型；传播速度、时间可逆性、传播支撑都不同。
- **误区：Green 函数在边界上的法向导数可以随意取。** → 正解：Dirichlet Green 函数法向导数给出 Poisson 核，其符号/归一化由 $G$ 的正规化与边界条件决定；Neumann 情形还需相容条件并差一个常数。
- **误区：基本解唯一。** → 正解：基本解可差一个调和函数；选定边界条件（Green 函数）后唯一。

## 自查问题

1. 写出 Green 第一、第二恒等式，并用 Green 函数导出 Dirichlet 问题解的表示公式。
2. 什么是基本解？验证拉普拉斯方程的基本解满足 $-\Delta\Phi=\delta$。
3. Green 函数的对称性成立的条件是什么？如何用镜像法求半空间与球的 Dirichlet Green 函数？
4. Fourier 变换如何把热方程初值问题化为代数方程？卷积定理在其中起什么作用？
5. 比较 Laplace、热、波动方程 Green 函数的支撑、符号与物理含义。
6. 为什么有界区域用 Fourier 级数而全空间用 Fourier 变换？Laplace 变换适合什么类型的问题？

（对应习题：`math/pde/green-functions` 第 1–8 题。）
