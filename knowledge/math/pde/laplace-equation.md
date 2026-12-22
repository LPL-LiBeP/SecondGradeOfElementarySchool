---
id: math/pde/laplace-equation
title: 拉普拉斯方程与调和函数
subject: math
course: 偏微分方程
courseSlug: pde
order: 4
difficulty: 4
prerequisites: [math/pde/classification]
related: [math/complex-analysis/residues]
tags: [Laplace方程, 调和函数, 极值原理, Dirichlet问题]
---

# 拉普拉斯方程与调和函数

## 定位

拉普拉斯方程 $\Delta u=0$ 是椭圆型方程的代表，描述静电场、稳态温度分布、不可压缩无旋流的势函数以及解析函数的实部。它的解——调和函数——由平均值性质、极值原理与正则性刻画，行为与波动、热方程截然不同：解是解析的、极值在边界取到、定解问题由边界值决定。本节点建立平均值性质与 Dirichlet 问题的可解性，并引出 Green 函数与 Poisson 积分公式。

## 知识清单

- 拉普拉斯算子与调和函数
- 平均值性质（圆盘/球面平均）
- 调和函数的正则性（解析性）
- 极值原理与唯一性、比较原理
- 基本解 $\Phi$ 与 Newton 势
- Poisson 积分公式与 Dirichlet 问题的可解性
- Green 函数与 Dirichlet 问题的表示
- 边界值问题的三类边界条件
- Harnack 不等式与 Liouville 定理
- 二维共形映射法与复分析联系
- 外部问题与增长条件

## 核心内容

### 1. 定义与基本性质

设 $\Omega\subset\mathbb{R}^n$ 为开集，$u\in C^2(\Omega)$ 若满足

$$
\Delta u=\sum_{i=1}^n u_{x_ix_i}=0
$$

则称为**调和函数**（harmonic function）。二维时 $\Delta u=u_{xx}+u_{yy}=0$。$u=x^2-y^2$、$u=e^x\cos y$、$\ln|x|$（$x\neq0$）均为调和函数。

**正则性**：若 $u$ 在 $\Omega$ 内调和，则 $u\in C^\infty(\Omega)$，且进一步是实解析的。原因是调和函数可局部写成幂级数，或由平均值性质与球面平均算子的平滑性得到。这与热方程"$t>0$ 后光滑"类似，但椭圆型没有时间方向，光滑性是空间上立即的。

### 2. 平均值性质

记 $B_r(x)$ 为以 $x$ 为心、$r$ 为半径的球，$\partial B_r(x)$ 为其边界。若 $u$ 在包含 $\overline{B_r(x)}$ 的区域调和，则

$$
u(x)=\frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)}u(y)\,dS(y)
=\frac{1}{|B_r(x)|}\int_{B_r(x)}u(y)\,dy.
$$

即球面平均值与球体平均值都等于中心值。推导：对 $r$ 求导，利用 $\frac{\partial u}{\partial r}=\nabla u\cdot\nu$ 与 $\Delta u=0$ 得 $\frac{d}{dr}M(r)=\frac{1}{|\partial B_r|}\int_{B_r}\Delta u=0$，故 $M(r)$ 常数；令 $r\to0$ 得极限 $u(x)$。

**逆定理**：若 $u$ 连续且对每个球满足平均值性质，则 $u$ 调和（可通过与 Poisson 积分比较或用测试函数证明）。

平均值性质是调和函数一切性质的源泉：它说明 $u(x)$ 是周围值的平均，因此不能有严格内部极大或极小。

### 3. 极值原理

若 $u$ 在 $\Omega$ 内调和、在 $\overline\Omega$ 连续，则

$$
\min_{\partial\Omega}u\le u(x)\le\max_{\partial\Omega}u
\qquad\forall x\in\Omega.
$$

严格极值不能在内点取到：若 $u$ 在 $x_0\in\Omega$ 取到最大值 $M$，由平均值性质，$u\equiv M$ 在一个邻域内，再沿连通性推出 $u\equiv M$ 在整个 $\Omega$。这称为强极值原理。

**比较原理与唯一性**：若 $u,v$ 调和且边界上 $u\le v$，则区域内部 $u\le v$；特别地，Dirichlet 问题 $\Delta u=0$ 于 $\Omega$、$u=g$ 于 $\partial\Omega$ 的解若存在则唯一。证明只需对 $w=u-v$ 用极值原理。

### 4. 基本解与 Poisson 积分公式

拉普拉斯方程在 $\mathbb{R}^n\setminus\{0\}$ 的基本解（按 $-\Delta\Phi=\delta_0$ 的约定）为

$$
\Phi(x)=
\begin{cases}
-\dfrac{1}{2\pi}\ln|x|, & n=2,\\[4pt]
\dfrac{1}{n(n-2)|B_1|}|x|^{2-n}, & n\ge3,
\end{cases}
$$

其中 $|B_1|$ 为 $n$ 维单位球体积；它在 $\mathbb{R}^n\setminus\{0\}$ 内调和，并在分布意义下满足 $-\Delta\Phi=\delta_0$（例如 $n=3$ 时 $\Delta(1/(4\pi|x|))=-\delta_0$）。利用它和 Green 第二恒等式可把调和函数用边界值表示。

对球 $B_R(0)$ 上的 Dirichlet 问题，Poisson 积分公式为

$$
u(x)=\frac{R^2-|x|^2}{R\,|\partial B_R|}
\int_{\partial B_R}\frac{u(y)}{|x-y|^n}\,dS(y),\qquad |x|<R.
$$

二维球（圆盘）时 $n=2$，$|\partial B_R|=2\pi R$，即

$$
u(re^{i\theta})=\frac{1}{2\pi}\int_0^{2\pi}\frac{R^2-r^2}{R^2-2Rr\cos(\theta-\phi)+r^2}\,g(\phi)\,d\phi.
$$

这个公式的核（Poisson 核）为正且积分为 1，从而给出解的显式表达与稳定性（边界连续时解在闭球连续）。二维中它与单位圆内解析函数的实部通过共形映射相联系。

### 5. Dirichlet 问题的可解性

有界区域 $\Omega$ 上，$\Delta u=0$ 于 $\Omega$、$u=g$ 于 $\partial\Omega$。若 $\partial\Omega$ 与 $g$ 足够光滑（如 $C^2$），用 Perron 方法或边界积分方程可证解存在；对一般区域与连续边界值，需要边界正则性（如外球条件）。**Poisson 核方法**对球/半空间给出显式解；一般区域则需 Green 函数或数值方法（有限元）。

**Neumann 问题**需加相容条件 $\int_{\partial\Omega}\frac{\partial u}{\partial\nu}=0$（由散度定理），且解仅在差一个常数的意义下唯一。**Robin 问题**结合二者，通常有唯一解。

### 6. 进一步性质

- **Harnack 不等式**：对 $\Omega$ 内紧集 $K$，存在 $C>0$ 使 $\sup_K u\le C\inf_K u$，对 $\Omega$ 内非负调和函数成立。这给出内部估计与紧性。
- **Liouville 定理**：$\mathbb{R}^n$ 上有下界（或上有界）的调和函数必为常数；有界调和函数为常数。
- **解析性**：调和函数实解析，故不能有紧支集（除非为零）。
- **二维与复分析**：调和函数的局部共轭调和函数存在当且仅当区域单连通；此时 $u+iv$ 解析。这解释了二维 Laplace 方程为何可用复变函数、共形映射求解。

## 关键推导与直觉

**（1）平均值性质的证明为何要用散度定理？** 球面平均对 $r$ 求导得到的是法向导数的球面积分。由散度定理，$\int_{\partial B_r}\frac{\partial u}{\partial r}=\int_{B_r}\Delta u$。调和时右端为 0，故球面平均与半径无关；$r\to0$ 时它趋于中心值。球体平均则是球面平均的积分平均。

**（2）极值原理的物理与概率直觉。** 调和函数是"平均"平衡态（如稳态温度、静电势）：任一点的温度等于周围点的平均，如果某内点比周围都高，就违背了平均值。概率上，若从 $x$ 出发的 Brownian 运动首次离开 $\Omega$ 的位置为 $\tau$，则 $u(x)=\mathbb{E}[g(X_\tau)]$；$x$ 处的值正是边界值的加权平均，因此不可能超出边界范围。

**（3）Poisson 核从何而来？** 对球上 Dirichlet 问题，Green 函数可写成基本解 $\Phi(x-y)$ 减去一个调和修正项（反射法：$y$ 关于球面的反演点 $R^2y/|y|^2$）。法向导数在边界上计算后，利用 Green 表示公式

$$
u(x)=\int_{\partial B_R}\left(G(y,x)\frac{\partial u}{\partial\nu}(y)-u(y)\frac{\partial G}{\partial\nu_y}(y)\right)dS(y)
$$

（符号约定见教材），代入 $u|_{\partial\Omega}=g$ 与 $G|_{\partial B_R}=0$，即得 Poisson 积分公式。核的显式形式正是几何数据 $R,|x|,|y|$ 的组合。

## 常见误区

- **误区：调和函数在区域内部可以有非平凡的极大值。** → 正解：强极值原理禁止内部严格极值（除非函数为常数）；极值只能在边界或（对非常数调和函数）取不到。
- **误区：极值原理对无界区域同样成立，无需增长条件。** → 正解：无界区域上需附加有界性或增长条件；例如 $\mathbb{R}^2$ 上的 $u=e^x\cos y$ 无界且振荡，不适用于极值原理的结论。
- **误区：Dirichlet 问题对任何连续边界值、任何区域都有经典解。** → 正解：一般区域可能需要边界正则性条件；在尖点等非正则边界上，连续边界值未必能被调和延拓，需 Sobolev 意义下的广义解。
- **误区：Neumann 问题只要给定法向导数就有唯一解。** → 正解：还需相容条件（在连通区域上法向导数积分为零），且解相差任意常数；这是散度定理的直接后果。
- **误区：$n$ 维基本解都是 $\ln|x|$。** → 正解：$n=2$ 用 $\ln|x|$，$n\ge3$ 用 $|x|^{2-n}$ 的常数倍；维数不同导致不同的渐近行为，这影响外部问题的可解性。
- **误区：调和函数的导数没有好的估计。** → 正解：调和函数实解析，且由平均值性质可得 Cauchy 型导数估计（如 $|\nabla u(x)|\le n/r\sup|u|$），这是椭圆正则性理论的入门。

## 自查问题

1. 证明调和函数的球面平均值性质；说明为何它等价于调和。
2. 叙述强极值原理并用它证明 Dirichlet 问题解的唯一性。
3. 写出 $n\ge3$ 与 $n=2$ 时拉普拉斯方程的基本解，并验证 $-\Delta\Phi=\delta_0$（分布意义）。
4. 如何由 Green 第二恒等式得到球上 Dirichlet 问题的 Poisson 积分公式？Poisson 核为何归一化为 1？
5. Neumann 问题为什么要相容条件？解的自由度是什么？
6. 二维 Laplace 方程与复解析函数之间有什么联系？

（对应习题：`math/pde/laplace-equation` 第 1–8 题。）
