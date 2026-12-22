---
id: physics/mathematical-physics-methods/green-functions
title: 格林函数方法
subject: physics
course: 数学物理方法
courseSlug: mathematical-physics-methods
order: 6
difficulty: 4
prerequisites: [physics/mathematical-physics-methods/integral-transforms]
related: [math/pde/green-functions]
tags: [Green函数, 边值问题, 镜像法, 本征展开]
---

# 格林函数方法

## 定位

线性微分方程 $Lu=f$ 的解可以看成源 $f$ 经一个"点源响应"叠加而成，这个响应就是 Green 函数 $G$：它满足 $LG=\delta$ 与齐次边界条件。于是解 $u(x)=\int G(x,\xi)f(\xi)\,d\xi$ 把解方程化为求一个受奇性约束的函数。本节点讨论 Sturm–Liouville 算子的 Green 函数、本征函数展开、镜像法，以及 Poisson、热方程和波动方程的 Green 函数；它把分离变量、积分变换和叠加原理统一起来。

## 知识清单

- 线性算子、形式伴随、自伴边界条件；$\delta$ 源与 Green 函数的定义
- 算子的 Green 函数不唯一：可加齐次解；边界条件定出唯一性
- 一阶导跳跃条件、Wronskian 公式；分段构造 $G$
- Green 函数的对称性与互易性
- 本征函数展开：$G(x,\xi)=\sum_n\phi_n(x)\phi_n^*(\xi)/\lambda_n$（带权归一化）
- 镜像法：半空间、接地平面、接地导体球、Dirichlet/Neumann 边界
- Laplace/Poisson 方程的 Dirichlet Green 函数与 Poisson 核
- 时间演化方程：热方程、波动方程的推迟/超前 Green 函数
- 自由空间 Helmholtz 方程、推迟势、Lippmann–Schwinger 方程

## 核心内容

### 1. 定义、存在性与 Green 恒等式

设 $\mathcal L$ 为线性微分算子，带齐次边界条件（如 $u|_{\partial\Omega}=0$）。Green 函数 $G(x,\xi)$ 对固定源点 $\xi$ 满足

$$
\mathcal L_xG(x,\xi)=\delta(x-\xi)\quad(x\in\Omega),\qquad
G(x,\xi)\ \text{满足相应的齐次边界条件}.
$$

则非齐次问题 $\mathcal L u=f$、齐次边界条件的解是 $u(x)=\int_\Omega G(x,\xi)f(\xi)\,d\xi$：因为 $\mathcal L$ 作用于积分时只作用于 $x$，$\int\delta(x-\xi)f(\xi)d\xi=f(x)$。若边界条件是非齐次的，需再加一个满足 $\mathcal L u_h=0$、边界值取给定值的齐次解。这个分解（特解 + 齐次解）与代数中"逆矩阵乘源"完全类似：Green 函数就是连续情形下 $\mathcal L^{-1}$ 的核。

Green 函数不唯一：可加任意 $z$ 满足 $\mathcal L z=0$、齐次边界的函数。但若 $\mathcal L$ 在该边界条件下只有零齐次解（例如 $-\nabla^2$ 带 Dirichlet 边界时本征值都为正，或 Sturm–Liouville 算子的所有 $\lambda_n\ne0$），Green 函数由这些条件唯一确定。若齐次方程有非零解（共振或零模），Green 函数可能不存在；此时需要 Fredholm 可解条件：$f$ 与零模正交，解含任意齐次项。用形式伴随 $\mathcal L^\dagger$（满足 $\int v\mathcal Lu=\int u\mathcal L^\dagger v$ 加边界项）可以把源移到另一边，得到对称性：若 $\mathcal L$ 自伴且边界条件使边界项消失，则 $G(x,\xi)=G(\xi,x)$。

### 2. 一维 Sturm–Liouville 构造与跳跃条件

考虑自伴形式

$$
\mathcal L u=-\frac{d}{dx}\left(p(x)\frac{du}{dx}\right)+q(x)u,
$$

在 $[a,b]$ 上带齐次边界条件（例如 $u(a)=u(b)=0$）。设 $y_1$ 满足左端边界条件、$y_2$ 满足右端边界条件，是 $\mathcal L y=0$ 的两个非零解，Wronskian 取 $W=y_1y_2'-y_1'y_2$。令

$$
G(x,\xi)=-\frac{y_1(x_<)\,y_2(x_>)}{p(\xi)W(\xi)},\qquad
x_<=\min(x,\xi),\quad x_>=\max(x,\xi),
$$

其中常数依赖约定；需注意 W 与 $p$ 交换或改 $y_1,y_2$ 次序都会改变符号，最稳妥的方法是代回检查。这个构造在每个 $x\ne\xi$ 处满足齐次方程、左右边界条件；在 $x=\xi$ 连续，因为两边在 $\xi$ 处都等于 $-y_1(\xi)y_2(\xi)/(pW)$。其导数在 $\xi$ 的跳跃由

$$
[G_x]_{\xi^-}^{\xi^+}=-\frac{y_1y_2'-y_1'y_2}{pW}=-\frac1p,
$$

从而 $-p[G_x]_{\xi^-}^{\xi^+}=1$，即 $\mathcal L G=-\frac{d}{dx}(pG_x)+\cdots=\delta(x-\xi)$ 中的 $\delta$ 来自这个跳跃（$qG$ 连续不产生 $\delta$）。所以把上式写成负号与否取决于 W 的定义和跳跃方向，必须自行核对。其物理含义是：Green 函数在源点连续但通量在源点突变，突变幅度等于源强；这是电学的高斯定理、弹性中的集中力条件的一维版本。

从变分/能量角度看，若 $\mathcal L$ 是正定自伴的（如 $-d^2/dx^2$ 带 Dirichlet 条件，$\int u\mathcal Lu\,dx=\int p(u')^2+\cdots\ge0$，且只有零函数使之为零），则 Green 函数是对称正核：$G(x,\xi)=G(\xi,x)$，且 $\iint u(x)G(x,\xi)u(\xi)\,dx\,d\xi>0$ 对非零 $u$ 成立（这要求 $(pW)$ 符号一致，前面公式中的符号因此被固定）。这种正性对应椭圆型方程的极值原理和变分极小性质。

### 3. 本征函数展开与完备性

设 $\mathcal L$ 是自伴 Sturm–Liouville 算子，带权 $w(x)$，本征值问题

$$
\mathcal L\phi_n=\lambda_n w(x)\phi_n,\qquad
\int_a^b\phi_n(x)\phi_m(x)w(x)\,dx=\delta_{nm}
$$

（后一个归一化条件设定了 $\phi_n$ 的尺度）。则 Green 函数可展开为

$$
G(x,\xi)=\sum_{n=1}^{\infty}\frac{\phi_n(x)\phi_n(\xi)}{\lambda_n}.
$$

因为作用在每一项 $\mathcal L_x\phi_n=\lambda_n w\phi_n$ 上，求和给出 $w(x)\sum_n\phi_n(x)\phi_n(\xi)$，由完备性等于 $\delta(x-\xi)$。若无权，则分母要乘 $w_n$；离散谱求和、连续谱换成积分（如自由空间用 Fourier 积分）。这一个公式把三种方法连起来：本征函数展开（分离变量）、Green 函数和积分变换（Laplace 或 Fourier 空间中的代数式）本质相同。例：$[0,1]$ 上 $-\phi''=\lambda\phi$，$\phi_n=\sqrt2\sin(n\pi x)$，$\lambda_n=n^2\pi^2$，故

$$
G(x,\xi)=2\sum_{n=1}^\infty
\frac{\sin(n\pi x)\sin(n\pi\xi)}{n^2\pi^2}
=x_<(1-x_>).
$$

闭式可由分段解 $-G''=\delta$、$G(0)=G(1)=0$、连续和斜率跳跃直接得到，或由级数求和验证（$x=\xi=1/2$ 时得 $1/4$）。和式中源点处 $\lambda_n^{-1}$ 的衰减决定完备性问题的光滑程度；若源是一般函数，解与源同正则性加两阶，展开系数按 $1/n^2$ 衰减。

### 4. 镜像法：半空间与导体球

镜像法求 Dirichlet Green 函数依赖区域边界的几何对称性。对上半空间 $z>0$ 的 Dirichlet 问题，源点 $\xi=(0,0,d)$ 的镜像为 $\xi^*=(0,0,-d)$，则

$$
G_D(\mathbf r,\xi)=\frac{1}{4\pi|\mathbf r-\xi|}
-\frac{1}{4\pi|\mathbf r-\xi^*|},
$$

在平面 $z=0$ 上两项相等，故 $G_D=0$。它满足 $\nabla^2G=-\delta(\mathbf r-\xi)$（在 $z>0$ 内），因为第二项在区域内无奇性，是齐次的。对域内 $-\nabla^2u=f$、边界 $u=\phi$ 的边值问题，表示的公式为

$$
u(\mathbf r)=\int_\Omega G_D(\mathbf r,\xi)f(\xi)\,d^3\xi
-\oint_{\partial\Omega}\phi(\xi)\,\frac{\partial G_D}{\partial n_\xi}\,dS_\xi,
$$

其中 $n$ 取 $\Omega$ 的外法向。代入 $G_D$ 可得 $\partial_{z_\xi}G_D=z/(2\pi R^3)$，从而 $-\partial_nG=z/(2\pi R^3)$，对 $z=0$ 面上的 $\phi$ 得到标准 Poisson 核 $P(z,\mathbf x-\mathbf x')=\frac{z}{2\pi(z^2+|\mathbf x-\mathbf x'|^2)^{3/2}}$。物理解释：接地面外部的电场等于真实电荷加其镜像 $q'=-q$，镜像电荷位于导体内部，故在导体外部等价；面上感应电荷密度为 $\sigma=-\varepsilon_0\partial_n\phi$，总感应电荷等于 $-q$（对无限大平面），而单个点电荷受力用镜像计算并除以 2（避免自作用能重复计数）。

对接地导体球（半径 $a$，球心为原点），球外源点 $q$ 距球心 $d>a$ 的镜像是在同一直线上距球心 $a^2/d$、电荷 $q'=-qa/d$。验证：对球面上的点 $|\mathbf r|=a$，$\frac{q}{|\mathbf r-\mathbf d|}+\frac{q'}{|\mathbf r-\mathbf d'|}=0$ 成立。这样球外区域的 Dirichlet 边界条件被满足。若导体球不接地或处于外场中，还要加中心处的像电荷/均匀场项以满足总电荷或渐近边界条件。镜像法只对平面、球、圆柱等可反演的边界有效，且镜像位置在求解区域之外；对于多个相交平面或一般形状，要用共形映射、数值边界元或本征展开。

### 5. 时间演化方程的 Green 函数

**热方程。** 对 $\partial_tu-D\nabla^2u=f$，齐次初值（$u(\mathbf x,0)=0$）的因果 Green 函数为

$$
G(\mathbf x,t;\xi,\tau)=\theta(t-\tau)
\frac{1}{(4\pi D(t-\tau))^{3/2}}
\exp\!\left[-\frac{|\mathbf x-\xi|^2}{4D(t-\tau)}\right],
$$

解 $u=\int_0^t\int G(\mathbf x,t;\xi,\tau)f(\xi,\tau)\,d^3\xi\,d\tau$。它的热核形式可积分为 1，体现 Gauss 型热量扩散；$\theta$ 保证因果。这个公式也可由 Fourier 变换看出：空间 Fourier 后 $\hat u_t=-Dk^2\hat u+\hat f$，解出 $\hat G=e^{-Dk^2(t-\tau)}$，再作逆变换即得。它说明热方程在 $t>0$ 的正则化效应：高频被指数压制，不能反演回过去，时间方向有箭头。

**波动方程。** 对 $\partial_t^2u-c^2\nabla^2u=f$，在空间 $\mathbb R^3$ 中推迟 Green 函数为

$$
G_{\text{ret}}(\mathbf x,t;\xi,\tau)
=\frac{\delta\!\left(t-\tau-|\mathbf x-\xi|/c\right)}{4\pi|\mathbf x-\xi|},
$$

其中 $\delta$ 是时间 $\delta$、后面的 $4\pi r$ 是空间分母，因此对源积分得到推迟势 $u=\int \frac{f(\xi,t-r/c)}{4\pi r}\,d^3\xi$。$\delta$ 表明信号以光速 $c$ 沿锥面传播（Huygens 原理在三维的体现），源的作用在 $t$ 时刻到达观测点后立刻结束；二维中 Green 函数在锥内还有非零拖尾（无后效的 Huygens 原理只在奇偶维中不同）。因果性要求用推迟解；超前解时间反演，是另一种边值问题。Fourier 变换得 $(k^2-\omega^2/c^2)\hat G$ 的极点，说明辐射条件（出射边界）如何选择推迟解。Kirchhoff 公式把空间有界区域的边界值和初值写成 Green 函数的表面积分，是惠更斯原理的严格形式。

**Helmholtz 与散射。** 时谐约定 $e^{-i\omega t}$ 下，方程 $(\nabla^2+k^2)G=-\delta$ 的出射 Green 函数是 $G=e^{ikr}/(4\pi r)$，满足 Sommerfeld 辐射条件；若约定 $e^{+i\omega t}$ 则是 $e^{-ikr}/(4\pi r)$，符号约定必须与时间因子一起检查。由它可写 Lippmann–Schwinger 积分方程 $u=u_0+\int G V u$，把微分方程与散射振幅、Born 级数联系起来；这里 $G$ 正是算子 $(\nabla^2+k^2)^{-1}$ 的核，和有限维逆矩阵、本征展开一样都是同一个"算子的核"概念。

## 关键推导与直觉

**为什么 Green 函数在源点只有导数跳跃。** 在一维情形，把 $\mathcal L G=\delta$ 在 $(x_0-\varepsilon,x_0+\varepsilon)$ 上积分。若 $G$ 有界，含 $G'$ 的项积分后是 $-pG'|_{x_0-\varepsilon}^{x_0+\varepsilon}+O(\varepsilon)\to1$。由于 $G$、$qG$ 的积分都趋近零，得到 $p(x_0)[G'(x_0^+)-G'(x_0^-)]=-1$。如果 $G$ 本身不连续，它的一阶导数就含有 $\delta$，二阶项会出现 $\delta'$，与右端的 $\delta$ 不匹配，所以 $G$ 连续、$G'$ 跳跃。这个"连续 + 通量跳跃"条件与求解静电高斯面关系、热流跳跃完全相同。它就是构造 $G$ 的两个拼接条件；在有限区间还需左右边界条件，因此是一阶导数跳跃加上边界值足以确定两个解中的系数。

**从本征展开看逆算子的奇性。** 对对称正定算子，本征函数构成正交基。把源展开 $f=\sum_n f_n\phi_n$，则 $\mathcal Lu=f$ 的系数是 $u_n=f_n/\lambda_n$，而 $\delta$ 的展开系数是 $\phi_n(\xi)$，所以 $G(x,\xi)=\sum_n\phi_n(x)\phi_n(\xi)/\lambda_n$。若 $\lambda_n\ge0$，每项分母可使展开有意义，也可以说"$G$ 是逆算子按本征模的对角化"；若某个 $\lambda_n=0$，逆不存在或只能作用在 $f\perp\phi_n$ 的源上。由于 $n$ 大时 $\lambda_n$ 增长（Sturm–Liouville 正则问题 $\lambda_n\sim n^2$），$\lambda^{-1}\sim n^{-2}$，故 $G(x,\xi)$ 对每个 $\xi$ 至少 $C^1$；在 $x=\xi$ 处二阶导数有 $\delta$，正是级数中 $\sin(n\pi x)\sin(n\pi\xi)/n^2$ 的和具有"尖点"的来源。这就是 Green 函数比一般函数光滑一阶（在 $d$ 维中光滑两阶）的机制。

**镜像法为什么有那个 $-q$。** 对无限大接地面，把真实电荷放在上半空间，边界上的边界条件是 $u=0$。若去掉导体、让整个空间充满电荷 $q$ 与镜像 $-q$，则由于对称性中垂面上电势为零；限制到上半空间，这个解满足 Poisson 方程、正确边界值和无穷远衰减，由唯一性它就是原问题的解。镜像电荷在求解区域内不出现，所以不改变内部方程；它的存在仅用来实现边界条件。计算点电荷自身受力时，电场在上半空间等于 $q$ 与 $-q$ 的和场，但求其"自重能"要使电荷不动（参数化 $q\to\lambda q$ 再积分），不能把全空间场能直接拿来，否则会把 $q$ 和镜像的相互作用能重复计算两倍。

## 常见误区

- **Green 函数就是 $\delta$ 的一个解，可以任意选** → 还必须满足齐次边界条件并选定解的唯一性；若齐次问题有非零解，需可解性条件或广义 Green 函数（加零模投影）。
- **$\mathcal L G=\delta$ 中的 $\delta$ 系数不影响解** → 常数系数必须为 1；若得到 $\mathcal L G=c\delta$，解要除以 $c$。跳跃符号、$p$ 与 Wronskian 的约定是常见出错来源，必须代回检查。
- **镜像电荷是真实电荷的一部分，镜像法给出整个空间的所有场** → 只在求解区域有效；镜像区域内的场不代表真实物理，不能用真实+镜像场的全空间能量去算导体-电荷系统能量。
- **热方程与波动方程的 Green 函数可以混用 $e^{ikr}$ 的规则** → 时间方程需要因果 Green 函数，$e^{ikr}$ 对应的是定态 Helmholtz 方程的出射解；时间因子约定还决定它取 $e^{+ikr}$ 还是 $e^{-ikr}$。
- **Dirichlet Green 函数在边界上一定等于 0，是自然来的** → 是本征展开/镜像构造中强行满足的边界条件；Neumann 边界下 $G$ 的边界法向导数为零、零模需要特殊处理（解只在源与常模正交时存在），二者不能互换。
- **Green 函数展开中分母是 $\lambda_n$ 还是 $\lambda_n w_n$** → 取决于本征函数归一化：常用 $\int w\phi_n\phi_m=\delta_{nm}$ 时分母就是 $\lambda_n$；无权归一化时要补权因子。

## 自查问题

1. 为什么一维 Green 函数连续、一阶导数在源点跳跃？跳跃幅度的物理意义是什么？（见习题 #1）
2. 如何用本征函数展开表示 $-d^2/dx^2$ 在 $[0,1]$ Dirichlet 条件下的 Green 函数？（见习题 #2）
3. 接地导体平面上方的点电荷，其镜像是多少？感应电荷密度和总感应电荷如何？（见习题 #3）
4. 热方程与三维波动方程的因果 Green 函数是什么？为什么三维波动没有拖尾？（见习题 #4）
5. 算子有零本征值时必须满足什么可解性条件？（见习题 #5）
