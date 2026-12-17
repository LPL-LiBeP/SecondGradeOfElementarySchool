---
id: math/complex-analysis/residues
title: 留数及其应用
subject: math
course: 复变函数
courseSlug: complex-analysis
order: 5
difficulty: 3
prerequisites: [math/complex-analysis/complex-series]
related: [math/analysis/improper-integral, physics/electrodynamics/electromagnetic-waves]
tags: [留数, 留数定理, 实积分计算, 辐角原理]
---

# 留数及其应用

## 定位

留数定理把"闭路积分"化为"奇点处留数之和"，是复积分计算的总公式。它一方面统一了 Cauchy 积分公式与复合闭路定理，另一方面提供了计算实积分、无穷级数和与计数零点/极点的有效方法（辐角原理、Rouché 定理）。在物理中，它对应格林函数与频域响应的围道积分计算。

## 知识清单

- 留数的定义：Laurent 展开中 $c_{-1}$ 项
- 各种奇点处留数的计算规则
- 留数定理及其成立条件
- 无穷远点留数与留数总和为零
- 用留数计算三类实积分：有理函数、含三角函数的积分、Fourier 型积分
- 辐角原理
- Rouché 定理及其应用

## 核心内容

### 1. 留数的定义与计算

设 $z_0$ 是 $f$ 的孤立奇点，$f$ 在 $0<|z-z_0|<R$ 内的 Laurent 展开为

$$
f(z)=\sum_{n=-\infty}^{\infty}c_n(z-z_0)^n.
$$

称系数 $c_{-1}$ 为 $f$ 在 $z_0$ 的**留数**（residue），记 $\operatorname{Res}(f,z_0)=c_{-1}$。由 Laurent 系数的积分公式，

$$
\operatorname{Res}(f,z_0)=\frac{1}{2\pi i}\oint_{|z-z_0|=\rho}f(z)\,dz,
$$

即围绕 $z_0$ 作一个充分小的逆时针圆周，积分恰好是 $2\pi i$ 乘以留数。这个积分与 $\rho$ 无关（只要圆含于解析环内）。

计算规则：

1. $z_0$ 为可去奇点或解析点时，$\operatorname{Res}(f,z_0)=0$。
2. $z_0$ 为简单极点时，
$$
\operatorname{Res}(f,z_0)=\lim_{z\to z_0}(z-z_0)f(z).
$$
若 $f(z)=\frac{g(z)}{h(z)}$，$g,h$ 在 $z_0$ 解析，$g(z_0)\ne0$，$h(z_0)=0$，$h'(z_0)\ne0$，则简化为 $\frac{g(z_0)}{h'(z_0)}$。
3. $z_0$ 为 $m$ 阶极点时，
$$
\operatorname{Res}(f,z_0)=\frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\Big[(z-z_0)^m f(z)\Big].
$$
4. $z_0$ 为本性奇点（或有无限多负幂项）时，只能由 Laurent 展开取 $c_{-1}$；不能套用极点的公式。

### 2. 留数定理

**定理**：设 $f$ 在区域 $D$ 内除去有限个孤立奇点 $z_1,z_2,\dots,z_n$ 外解析，$C$ 是 $D$ 内一条分段光滑的简单闭曲线，内部不含其他奇点且 $z_1,\dots,z_n$ 都在 $C$ 内部，则

$$
\oint_C f(z)\,dz=2\pi i\sum_{k=1}^{n}\operatorname{Res}(f,z_k),
$$

其中 $C$ 取逆时针方向。

**证明思路**：在每个奇点周围作互不相交的小圆并各取逆时针方向，由复合闭路定理，$C$ 与这些小圆的积分相等（小圆方向经组合后等价），而每个小圆积分就是 $2\pi i\operatorname{Res}(f,z_k)$。

若 $C$ 内有无穷多个奇点（如本性奇点聚集）不能直接用有限和的留数定理，需另作处理，常规问题中很少出现。

**无穷远点的留数**：设 $f$ 在 $|z|>R$ 解析（或以 $\infty$ 为孤立奇点），定义

$$
\operatorname{Res}(f,\infty)=-\frac{1}{2\pi i}\oint_{|z|=\rho}f(z)\,dz,
$$

其中圆周取逆时针方向；负号来自 $\infty$ 处的"正向"是顺时针。若 $f$ 在扩充复平面上除有限个奇点外解析，则全部奇点（含 $\infty$）的留数之和为 0：

$$
\sum_{k}\operatorname{Res}(f,z_k)+\operatorname{Res}(f,\infty)=0.
$$

这为计算 $\oint_{|z|=R}$（$R$ 很大）提供了"改算外部留数"的快捷方法。

### 3. 用留数计算实积分

**类型一：有理函数的无穷积分**

$$
\int_{-\infty}^{\infty}\frac{P(x)}{Q(x)}\,dx.
$$

设 $Q$ 在实轴上无零点，且 $\deg Q\ge \deg P+2$。取上半圆围道 $C_R=[-R,R]\cup\Gamma_R$，$\Gamma_R$ 为上半圆周。由 $|P/Q|=O(1/z^2)$，$\Gamma_R$ 上积分模长 $\le \pi R\cdot O(1/R^2)\to0$。于是

$$
\int_{-\infty}^{\infty}\frac{P(x)}{Q(x)}\,dx=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}\left(\frac{P}{Q},z_k\right).
$$

例如 $\int_{-\infty}^{\infty}\frac{dx}{1+x^2}=2\pi i\cdot\frac{1}{2i}=\pi$，其中 $z=i$ 是唯一上半平面极点。

**类型二：三角有理函数的定积分**

对 $\int_0^{2\pi}R(\cos\theta,\sin\theta)\,d\theta$，令 $z=e^{i\theta}$，则

$$
\cos\theta=\frac{z+z^{-1}}{2},\qquad
\sin\theta=\frac{z-z^{-1}}{2i},\qquad
d\theta=\frac{dz}{iz}.
$$

积分化为沿单位圆的闭路积分，再用留数定理。注意 $\sin\theta$ 的表达式分母是 $2i$，符号不能漏。

**类型三：Fourier 型积分**

对 $\int_{-\infty}^{\infty}R(x)e^{iax}\,dx$（$a>0$），若 $R$ 在实轴无极点且 $|z|\to\infty$ 时 $R(z)\to0$，取上半圆围道。此时不用要求 $\deg Q\ge\deg P+2$，因为 Jordan 引理给出

$$
\lim_{R\to\infty}\int_{\Gamma_R}R(z)e^{iaz}\,dz=0\qquad(a>0),
$$

理由是指数因子 $e^{ia(x+iy)}=e^{iax}e^{-ay}$ 在上半平面按 $e^{-a y}$ 衰减；再结合 $R\to0$ 即可。于是

$$
\int_{-\infty}^{\infty}R(x)e^{iax}\,dx=2\pi i\sum_{\operatorname{Im}z_k>0}\operatorname{Res}(R(z)e^{iaz},z_k).
$$

若 $a<0$ 则改取下半圆（此时 $e^{-ay}$ 在下半平面衰减），并注意方向。实部与虚部分别给出 $\int R(x)\cos ax\,dx$ 与 $\int R(x)\sin ax\,dx$。

### 4. 辐角原理与 Rouché 定理

设 $f$ 在简单闭曲线 $C$ 及内部除有限个极点外解析，且在 $C$ 上无零点与极点。则

$$
\frac{1}{2\pi i}\oint_C\frac{f'(z)}{f(z)}\,dz=Z-P,
$$

其中 $Z$、$P$ 分别为 $C$ 内部零点和极点的个数（按重数计）。这是因为 $\frac{f'}{f}$ 在每个零点/极点附近有留数等于其阶数/极点阶数。左边还等于 $f(C)$ 绕原点转的圈数（辐角变化量除以 $2\pi$），所以称为**辐角原理**。

**Rouché 定理**：设 $f,g$ 在 $C$ 及内部解析，且在 $C$ 上 $|f(z)-g(z)|<|f(z)|$，则 $f$ 与 $g$ 在 $C$ 内部零点的个数相同（按重数计）。

理由：在 $C$ 上 $\frac{f-g}{f}$ 的模小于 1，故 $\frac{g}{f}=1+\frac{f-g}{f}$ 的辐角净变化为 0，即 $g(C)$ 与 $f(C)$ 绕原点圈数相同；再由辐角原理二者零点数相等。典型应用：估计 $z^n+a_{n-1}z^{n-1}+\dots+a_0$ 在单位圆内零点个数（与 $z^n$ 比较），或证明多项式在区域内的根数。

## 关键推导与直觉

**留数定理的实质**：Cauchy 定理说解析函数闭路积分为 0；奇点的作用恰是每绕一圈产生一个"残量" $2\pi i\operatorname{Res}$。把区域挖成若干小圆后，大闭路积分等于小圆积分之和，这正是留数定理。

**为何 Jordan 引理需要 $a>0$**：$e^{iaz}$ 在上半平面 $z=x+iy$ 的模为 $e^{-ay}$，$y>0$ 时指数衰减；若 $a<0$ 则在上半平面增长，必须改走下半平面。选择半平面由 $e^{iaz}$ 的衰减方向决定，这是 Fourier 型积分最容易忽略的条件。

**辐角原理的几何图像**：$f(C)$ 围绕原点的圈数 $\frac{1}{2\pi i}\oint\frac{f'}{f}dz$ 就是 $f$ 把边界映成曲线后绕原点的绕数，而绕数等于内部零点数减极点数。Rouché 定理则是"边界上摄动不改变绕数"，所以零点的计数在内部扰动下稳定。

## 常见误区

- **误区：任何奇点都能用 $\lim(z-z_0)f(z)$ 求留数。** → 正解：该公式只对简单极点成立；高阶极点需用 $(m-1)$ 阶导数公式，本性奇点必须看 Laurent 展开的 $c_{-1}$。
- **误区：$z_0$ 是奇点则它一定有非零留数。** → 正解：可去奇点留数为 0，某些奇点（如偶函数在 $0$ 处若只含偶次幂）也可能 $c_{-1}=0$；留数是否为零需计算。
- **误区：留数定理中的 $C$ 不必关心内部是否还有其他奇点。** → 正解：$C$ 内部所有奇点的留数都必须计入；有奇点遗漏结论就错。
- **误区：凡有理函数都可以直接用上半圆围道，只要分母次数比分子高。** → 正解：还要求 $Q$ 在实轴上无零点且 $\deg Q\ge\deg P+2$；若实轴上有极点，需用缩进围道并计入半留数；若不满足次数条件，圆弧积分不趋于 0。
- **误区：Rouché 定理中的不等式可以取等号。** → 正解：需要严格不等式 $|f-g|<|f|$；取等号时零点数可能改变（例如边界上出现零点），结论不保证成立。
- **误区：无穷远点留数就是 $\lim_{z\to\infty}zf(z)$。** → 正解：$\operatorname{Res}(f,\infty)=-\operatorname{Res}\left(\frac{1}{w^2}f\left(\frac1w\right),0\right)$ 一类公式（取决于定义记号），且符号约定与有限点不同；最稳妥的是按定义 $-\frac{1}{2\pi i}\oint_{|z|=\rho}f\,dz$ 计算。

## 自查问题

1. 求 $f(z)=\frac{1}{z(z-1)^2}$ 在 $z=0$ 与 $z=1$ 的留数。
2. 用留数定理计算 $\int_0^{2\pi}\frac{d\theta}{2+\cos\theta}$。
3. 计算 $\int_{-\infty}^{\infty}\frac{e^{ix}}{x^2+1}\,dx$，说明为何取上半圆及 $a>0$ 的作用。
4. 用 Rouché 定理证明 $z^5+3z+1$ 在单位圆内有几个零点。
5. 无穷远点留数的定义为什么带负号？利用全部留数之和为 0 计算一个 $\oint_{|z|=2}$ 的积分。

（答案与解析见对应习题：`math/complex-analysis/residues#1` 等。）
