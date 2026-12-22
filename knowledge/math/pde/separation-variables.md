---
id: math/pde/separation-variables
title: 分离变量法
subject: math
course: 偏微分方程
courseSlug: pde
order: 5
difficulty: 4
prerequisites: [math/pde/wave-equation, math/pde/heat-equation, math/analysis/fourier-series]
related: []
tags: [分离变量, 特征函数展开, Sturm-Liouville, 边值问题]
---

# 分离变量法

## 定位

分离变量法（method of separation of variables）是把线性齐次 PDE 与齐次边界条件化为常微分方程特征值问题的标准技术。它的产物是特征函数展开（Fourier 级数及其推广），也是 Sturm–Liouville 理论的物理来源。本节点以热方程、波动方程、Laplace 方程的矩形区域问题为例，系统整理乘积解、特征值、系数确定与非齐次问题的处理，是连接前面三类方程与 Green 函数、积分变换法的枢纽。

## 知识清单

- 乘积解假设与变量分离的步骤
- 齐次边界条件下空间特征值问题的导出
- Sturm–Liouville 问题：自伴性、正交性、完备性
- 特征函数的正交归一化与展开系数公式
- 三类边界条件（Dirichlet、Neumann、Robin）对应的特征值
- 热方程 / 波动方程 / Laplace 方程的分离变量解
- 非齐次方程与非齐次边界条件的处理（特征函数展开、稳态解、常数变易）
- 能量法与解的收敛性、逐项微分条件
- 矩形区域、极坐标下的分离变量（Bessel/Legendre 预告）
- 共振与特征值重数

## 核心内容

### 1. 基本步骤

以有界区间 $0<x<L$ 上的热方程为例：

$$
u_t=a^2u_{xx},\qquad u(0,t)=u(L,t)=0,\qquad u(x,0)=f(x).
$$

假设乘积解 $u(x,t)=X(x)T(t)$。代入得

$$
\frac{T'}{a^2T}=\frac{X''}{X}=-\lambda,
$$

其中 $-\lambda$ 是分离常数（因为左端只依赖 $t$、右端只依赖 $x$）。于是

$$
T'+a^2\lambda T=0,\qquad X''+\lambda X=0.
$$

边界条件 $u(0,t)=u(L,t)=0$ 对一切 $t$ 成立且 $T\not\equiv0$，故 $X(0)=X(L)=0$。于是得到 Sturm–Liouville 特征值问题

$$
X''+\lambda X=0,\qquad X(0)=X(L)=0.
$$

非平凡解存在当且仅当 $\lambda_n=(n\pi/L)^2$，$n=1,2,\dots$，特征函数 $X_n(x)=\sin(n\pi x/L)$。对应 $T_n(t)=e^{-a^2(n\pi/L)^2t}$。由线性性叠加：

$$
u(x,t)=\sum_{n=1}^{\infty}c_n e^{-a^2(n\pi/L)^2t}\sin\frac{n\pi x}{L}.
$$

初值给出 $f(x)=\sum c_n\sin(n\pi x/L)$，系数由正交性

$$
c_n=\frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx.
$$

### 2. Sturm–Liouville 理论

一般 Sturm–Liouville 问题

$$
-\big(p(x)y'\big)'+q(x)y=\lambda w(x)y,\quad x\in(a,b),
$$

配以分离的边界条件（如 $y(a)\cos\alpha+y'(a)\sin\alpha=0$ 等）。结论（在 $p>0$、$q$ 连续、$w>0$ 的正则情形）：

1. 特征值实数、下界、趋于 $+\infty$；
2. 不同特征值的特征函数在权 $w$ 下正交：$\int_a^b w(x)y_m y_n\,dx=0$；
3. 特征函数系在 $L^2_w(a,b)$ 中完备，任意 $f$ 可按其特征函数展开；
4. 多重的特征值对应多个正交特征函数（重数有限）。

正交性证明用 Lagrange 恒等式：对两个特征函数 $y_m,y_n$，

$$
\big[p(y_m'y_n-y_my_n')\big]_a^b
=(\lambda_m-\lambda_n)\int_a^b wy_my_n\,dx.
$$

左端由边界条件为零，故当 $\lambda_m\ne\lambda_n$ 时积分为零。这是"展开系数"公式的根源。

### 3. 波动方程与 Laplace 方程

**波动方程**：$u_{tt}=c^2u_{xx}$，齐次 Dirichlet 边界。同样分离得 $X_n=\sin(n\pi x/L)$，$T_n''+c^2(n\pi/L)^2T_n=0$，故

$$
u(x,t)=\sum_{n=1}^{\infty}\left(A_n\cos\frac{n\pi ct}{L}
+B_n\sin\frac{n\pi ct}{L}\right)\sin\frac{n\pi x}{L}.
$$

系数由 $f(x)=u(x,0)$ 与 $g(x)=u_t(x,0)$ 的 Fourier 正弦展开给出：

$$
A_n=\frac2L\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx,\quad
B_n=\frac{2}{n\pi c}\int_0^L g(x)\sin\frac{n\pi x}{L}\,dx.
$$

与 d'Alembert 解比较：二者是同一解的行波表示与驻波表示；驻波频率 $\omega_n=n\pi c/L$，最小频率对应基频。

**Laplace 方程**：矩形 $0<x<a$、$0<y<b$，若 $u=0$ 在三边（$x=0,x=a,y=0$），仅在 $y=b$ 给 $g(x)$，则分离得 $X_n=\sin(n\pi x/a)$，$Y_n$ 解 $Y''-(n\pi/a)^2Y=0$，取满足 $Y(0)=0$ 的解 $\sinh(n\pi y/a)$，于是

$$
u(x,y)=\sum_{n=1}^\infty A_n\sinh\frac{n\pi y}{a}\sin\frac{n\pi x}{a},
$$

其中 $A_n\sinh(n\pi b/a)$ 由 $g$ 的 Fourier 正弦系数确定。

### 4. 非齐次问题的处理

- **非齐次边界**：构造满足边界条件的简单函数 $w(x,t)$，令 $u=v+w$，则 $v$ 满足齐次边界与带源项 $F-(w_t-a^2w_{xx})$ 的方程，再对 $v$ 展开。
- **非齐次方程**：设源项 $F(x,t)$，令 $u=\sum T_n(t)X_n(x)$，代入投影到 $X_n$ 上得

$$
T_n'(t)+a^2\lambda_nT_n(t)=F_n(t),
$$

其解由常数变易（或 Duhamel）给出；波动方程类似。
- **稳态分解**：热方程若边界不随时间变，可先求稳态（Laplace 方程）解 $u_s$，再令 $v=u-u_s$ 化为齐次边界齐次方程。

### 5. 收敛性与操作合法性

Fourier 级数需要具备一致收敛（如 $f$ 分段光滑且满足跳跃条件）才能逐项求导。热方程中 $t>0$ 的因子 $e^{-a^2\lambda_nt}$ 使级数快速收敛，可逐项求导；波动方程没有这种衰减，需更高的初值正则性以保证级数收敛并满足 PDE。分离变量法通常先构造形式解，再在适当函数空间中证明它确实是解（能量法/先验估计）。

## 关键推导与直觉

**（1）为什么分离常数必须取 $-\lambda$ 而非 $+\lambda$？** 因为空间问题带齐次 Dirichlet 边界。若取 $\lambda<0$ 记 $X''-\mu X=0$（$\mu>0$），则 $X=A\cosh(\sqrt\mu x)+B\sinh(\sqrt\mu x)$；$X(0)=0$ 给 $A=0$，$X(L)=0$ 给 $B\sinh(\sqrt\mu L)=0$，只有 $B=0$，无解。$\lambda=0$ 时 $X$ 为线性函数，同样只有零解。故必须有 $\lambda>0$，这正是"边界条件量化了频率"的体现。

**（2）正交性为什么让系数公式成立？** 把 $f=\sum c_nX_n$ 两边乘 $X_m$ 并积分，利用 $\int wX_mX_n=0$（$m\ne n$）与 $\int wX_n^2=\|X_n\|^2$，只剩 $c_m\|X_m\|^2$ 一项。物理上，$X_n$ 是系统的"固有模态"，不同模态在能量内积下互不干扰，初始形态可按模态分解。

**（3）热方程和波动方程驻波解的差异来自 $T$ 方程。** 热方程 $T'+a^2\lambda T=0$ 给指数衰减，所有模态都随时间衰减、频率越高衰减越快（$e^{-a^2(n\pi/L)^2t}$），所以长时间只剩最低模态；波动方程 $T''+c^2\lambda T=0$ 给振荡，各模态不衰减，形成驻波叠加。

## 常见误区

- **误区：任意初值都能直接写成绝对收敛、可逐项求导的 Fourier 级数。** → 正解：需正则性条件（如分段光滑、满足相容条件 $f(0)=f(L)=0$ 等）；否则级数可能不逐项收敛，需在弱解/分布意义下理解或用 Cesàro 求和。
- **误区：分离变量的乘积解可以相加得到全部解。** → 正解：需要特征函数系的完备性（Sturm–Liouville 定理保证），在合适的函数空间内线性组合的闭包才是全部解；形式解的收敛性须另证。
- **误区：非齐次方程只能先求齐次解再用 Duhamel。** → 正解：也可用特征函数展开（把源项投影到各模态），等价于 Fourier 分析；对非齐次边界要先齐次化。
- **误区：Neumann 边界与 Dirichlet 边界的特征值、特征函数形式相同。** → 正解：Neumann 情形 $X'=0$，特征函数为 $\cos(n\pi x/L)$（$n=0$ 对应常数模态）；正负边界混合时特征值由超越方程确定（如 $\tan$ 方程），不再简单。
- **误区：特征值可以重复，所以特征函数无论如何不唯一而展开系数也不唯一。** → 正解：有限重特征值对应的特征空间有限维，取一组正交基后展开系数在该特征空间内的表示才唯一；不同特征值的模态正交，系数唯一。

## 自查问题

1. 分离变量法的基本步骤是什么？分离常数为什么常取为负值？
2. 写出 Sturm–Liouville 问题的一般形式，并用 Lagrange 恒等式证明特征函数正交。
3. 热方程、波动方程在齐次 Dirichlet 边界下的分离变量解分别是什么？长时间行为有何不同？
4. 初值条件如何确定 Fourier 系数？级数的收敛与逐项求导需要什么条件？
5. 非齐次边界与非齐次方程分别如何化归？给出热方程的例子。
6. 矩形区域与极坐标下的分离变量分别导致哪些特殊函数？

（对应习题：`math/pde/separation-variables` 第 1–8 题。）
