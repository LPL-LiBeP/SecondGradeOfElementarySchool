---
id: math/ode/boundary-value
title: 边值问题与定性理论初步
subject: math
course: 常微分方程
courseSlug: ode
order: 6
difficulty: 4
prerequisites: [math/ode/systems-series, math/analysis/fourier-series]
related: []
tags: [边值问题, 特征值, 相平面, 稳定性]
---

# 边值问题与定性理论初步

## 定位

前面各节点主要处理"给定初值求唯一解"的初值问题；而在弦振动、热传导、梁弯曲等问题中，约束条件加在区间两端，形成**边值问题（BVP）**。边值问题不再具有"初值唯一"的简单性质，可能出现无解或无穷多解，其关键角色是**特征值问题**与 **Sturm–Liouville 理论**。本节点第一部分讨论二阶线性边值问题（特征值、相容性条件、打靶法与有限差分），第二部分进入**定性理论**：不求出解而判断解的长期行为（平衡点、相图、稳定性、极限环）。所需工具是线性方程组的矩阵指数、分离变量与 Fourier 级数，以及线性代数中的特征值理论。

## 知识清单

- 二阶线性边值问题的提法（Dirichlet/Neumann/Robin）
- 特征值问题 $-y''=\lambda y$ 与特征函数、正交性
- 非齐次边值问题的相容条件与 Fredholm 二择一
- Sturm–Liouville 问题的自伴性、特征值实性与离散性
- 打靶法与有限差分法简介
- 自治系统、相平面、平衡点与线性化
- 稳定性：李雅普诺夫稳定、渐近稳定、不稳定（定义与判别）
- $2\times2$ 系统的相图分类与中心/焦点
- 极限环与平面动力系统基本定性结论（Poincaré–Bendixson 定性描述）
- 分离变量与 Fourier 级数解波动/热传导方程的初步

## 核心内容

### 边值问题与特征值

考虑区间 $[0,L]$ 上的二阶线性边值问题
$$-y''=\lambda y\quad(\text{或}\ y''+\lambda y=0),\qquad y(0)=0,\quad y(L)=0 .$$
这是最简单的特征值问题。对 $\lambda>0$，通解 $y=C_1\sin(\sqrt\lambda x)+C_2\cos(\sqrt\lambda x)$；$y(0)=0$ 得 $C_2=0$，$y(L)=C_1\sin(\sqrt\lambda L)=0$。要求非零解需 $C_1\ne0$，故
$$\sin(\sqrt\lambda L)=0\quad\Longrightarrow\quad\sqrt\lambda L=n\pi,$$
即
$$\lambda_n=\Big(\frac{n\pi}{L}\Big)^2,\qquad \varphi_n(x)=\sin\frac{n\pi x}{L},\qquad n=1,2,\dots .$$
$\lambda=0$ 只给 $y\equiv0$（平凡解），$\lambda<0$ 由指数解与端点条件也只给零解。所以特征值全为正、离散、无界；特征函数在 $(0,L)$ 内恰有 $n-1$ 个零点，且关于权 1 正交：
$$\int_0^L\sin\frac{n\pi x}{L}\sin\frac{m\pi x}{L}\,\mathrm dx=\frac L2\delta_{nm}.$$
类似地，Neumann 边界 $y'(0)=y'(L)=0$ 给出
$$\lambda_n=\Big(\frac{n\pi}{L}\Big)^2,\quad \varphi_n(x)=\cos\frac{n\pi x}{L},\qquad n=0,1,2,\dots,$$
注意 $n=0$ 对应 $\lambda_0=0$、$\varphi_0=1$（常数解），这是 Neumann 与 Dirichlet 的一个区别。混合边界（一端 Dirichlet、一端 Neumann）给出 $\lambda_n=\big(\frac{(2n-1)\pi}{2L}\big)^2$，特征函数 $\sin\frac{(2n-1)\pi x}{2L}$。一般地，对 $y''+q(x)y+\lambda y=0$（$q$ 连续）且分离边界条件，特征值为离散实数、下有界、趋于 $+\infty$，特征函数构成正交系（Sturm–Liouville 理论）。

### 非齐次边值问题与相容条件

对
$$y''+y=f(x)\quad\text{（即 }\lambda=1\text{ 情形）},\qquad y(0)=y(L)=0,$$
若 $\lambda=1$ 不是该边界的特征值（如 $L\ne\pi$），则对任意连续 $f$ 都有唯一解；若 $\lambda=1$ 恰是特征值（如 $L=\pi$），则**并非对任意 $f$ 都有解**。此时由 Lagrange 恒等式（Green 公式）
$$\int_0^\pi\big[y''+y\big]\varphi\,\mathrm dx=\int_0^\pi y\big[\varphi''+\varphi\big]\,\mathrm dx+\Big[y'\varphi-y\varphi'\Big]_0^\pi .$$
取 $\varphi(x)=\sin x$（满足同一齐次边界条件 $\varphi(0)=\varphi(\pi)=0$），边界项为零，且 $\varphi''+\varphi=0$，于是
$$\int_0^\pi f(x)\sin x\,\mathrm dx=0$$
是解存在的**相容条件（正交条件）**；若满足，则解不唯一，可相差任意 $C\sin x$。

例：$y''+y=x$、$y(0)=y(\pi)=0$。$f=x$，$\int_0^\pi x\sin x\,\mathrm dx=\pi\ne0$，故**无解**。而 $y''+4y=1$、$y(0)=y(\pi)=0$ 中 $\lambda=4$ 是特征值（$n=2$），相容条件 $\int_0^\pi\sin2x\cdot1\,\mathrm dx=0$ 成立，故**有无穷多解**：一个特解可由待定系数法得 $y_p=\frac14$，通解 $\frac14+C_1\cos2x+C_2\sin2x$，边界条件给 $C_1=-\frac14$、$C_2$ 任意，即
$$y=\frac14(1-\cos2x)+C\sin2x .$$
这展示了边值问题"解不唯一"的典型机制：自由常数由差分（特征函数方向）提供。上述相容条件正是自伴算子的 Fredholm 二择一：非齐次问题可解 ⇔ 右端与齐次伴随问题的解空间正交。

### Sturm–Liouville 理论

一般 Sturm–Liouville 问题：
$$\frac{\mathrm d}{\mathrm dx}\Big(p(x)\frac{\mathrm dy}{\mathrm dx}\Big)+q(x)y+\lambda w(x)y=0,\qquad a<x<b,$$
配以分离边界条件（如 $y(a)=y(b)=0$，或 $y'(a)=\cdots$），其中 $p>0$、$w>0$（权函数）、$q$ 连续，边界条件使算子自伴。结论：
1. 特征值 $\lambda_n$ 全为实数，且构成趋于 $+\infty$ 的离散集合（适当条件下下有界）。
2. 不同特征值的特征函数关于权 $w$ 正交：$\int_a^bw(x)\varphi_m\varphi_n\,\mathrm dx=0$。
3. 特征函数在 $(a,b)$ 内的零点个数随 $n$ 增加（第 $n$ 个特征函数有 $n-1$ 个零点，按从小到大编号）。
4. 特征函数系在 $L^2_w(a,b)$ 中完备，可展开函数为广义 Fourier 级数。

**正交性证明**：设 $u,v$ 分别对应 $\lambda,\mu$，满足 $(pu')'+qu+\lambda wu=0$、$(pv')'+qv+\mu wv=0$。用 $v$ 乘第一式、$u$ 乘第二式相减：
$$v(pu')'-u(pv')'+(\lambda-\mu)wuv=0 .$$
而
$$v(pu')'-u(pv')'=\frac{\mathrm d}{\mathrm dx}\Big[p(u'v-uv')\Big],$$
在 $[a,b]$ 上积分：
$$\Big[p(u'v-uv')\Big]_a^b+(\lambda-\mu)\int_a^bwuv\,\mathrm dx=0 .$$
边界项由自伴边界条件为零，于是若 $\lambda\ne\mu$，得 $\int_a^bwuv\,\mathrm dx=0$。取 $\mu=\bar\lambda$（复情形）可证 $\lambda$ 为实（此时 $\int_a^bw|u|^2>0$ 迫使 $\lambda=\bar\lambda$）。这个恒等式就是实对称矩阵"特征向量正交"在函数空间的对应。

### 边值问题的数值方法简述

- **打靶法**：把边值问题化为初值问题，猜测初始斜率 $s=y'(a)$，数值积分到 $x=b$，要求终端值满足边界条件 $y(b;s)=\beta$。对线性边值问题，$y(b;s)$ 关于 $s$ 是线性的，两次试射即可求出 $s$；对非线性问题，则用 Newton 法或割线法迭代修正 $s$。优点是能用初值问题的高精度方法，缺点是初值问题本身可能病态（增长模）导致数值不稳定。
- **有限差分法**：在网格 $x_i$ 上用差商代替导数，例如 $-y''=f$ 给出
$$\frac{-y_{i-1}+2y_i-y_{i+1}}{h^2}=f_i,$$
连成三对角线性方程组求解，误差 $O(h^2)$；边界附近用镜像/虚拟点处理 Neumann 条件。线性问题稳定且易实现，是边值问题数值解的基本方法。

### 自治系统与平衡点

考虑平面自治系统
$$x'=f(x,y),\qquad y'=g(x,y),$$
其中 $f,g$ 连续可微。**平衡点（奇点）** 是满足 $f(x_*,y_*)=g(x_*,y_*)=0$ 的点；非平衡点附近存在唯一的轨道（解曲线），且轨道在时间平移下重合。**线性化**：在平衡点处求 Jacobi 矩阵
$$J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}_{(x_*,y_*)}.$$
若 $J$ 的两个特征值实部都不为零（双曲平衡点），则非线性系统在平衡点附近的轨道拓扑结构与线性化系统相同：
- 两特征值为负实部：**渐近稳定**（稳定节点或稳定焦点）。
- 至少一个特征值为正实部：**不稳定**（不稳定节点、焦点或鞍点）。
- 一正一负：**鞍点**，不稳定。
- 特征值为纯虚数 $\pm i\omega$（中心）：线性化不能判定稳定性，非线性项决定最终类型。例：
$$x'=-y-x(x^2+y^2),\qquad y'=x-y(x^2+y^2).$$
在原点线性化矩阵 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ 特征值为 $\pm i$（中心）；改用极坐标 $r^2=x^2+y^2$，则
$$r'=-r^3,\qquad \theta'=1,$$
故 $r(t)=\frac{r_0}{\sqrt{1+2r_0^2t}}\to0$，原点是**渐近稳定焦点**，说明线性化的"中心"在非线性扰动下可以变为稳定焦点。异曲同工的还有 $r'=r^3$（不稳定焦点）等。

**极限环**：相平面上孤立的闭轨道。它与平衡点不同，代表持续的周期运动；典型例子是 Van der Pol 方程 $x''-\mu(1-x^2)x'+x=0$（$\mu>0$），其相图中有吸引的极限环。判断极限环存在性的 Poincaré–Bendixson 定理（定性表述）：在有界闭的正不变区域内，若不存在平衡点，则存在闭轨道；再结合横向截线与轨道相交的几何约束，可证明极限环的存在与稳定性。这是"不求解而分析解的行为"的典型范例。

### 稳定性概念

对系统 $x'=f(x)$（$f(x_*)=0$）：
- **李雅普诺夫稳定**：对任意 $\varepsilon>0$，存在 $\delta>0$，使初值在 $x_*$ 的 $\delta$-邻域内时，解在所有 $t\ge0$ 都留在 $\varepsilon$-邻域内。
- **渐近稳定**：稳定且 $\lim_{t\to\infty}x(t)=x_*$（在收敛意义下）。
- **不稳定**：不是李雅普诺夫稳定。

对线性系统 $X'=AX$，$X=0$ 渐近稳定 ⇔ $A$ 的所有特征值实部为负；临界情形（实部有零）不能由线性部分判定，需要看非线性项或中心流形。这一判断与常系数节点中"特征根实部全为负 ⇔ 解趋于零"一致，只是视角从"解的公式"变成了"相图的几何性质"；用 Lyapunov 函数 $V$（要求沿轨道 $\dot V\le0$ 或 $<0$）可给出不依赖显式解的稳定性证明。

### 分离变量与 Fourier 级数

热传导方程 $u_t=u_{xx}$、$0<x<L$，边界 $u(0,t)=u(L,t)=0$，初值 $u(x,0)=\phi(x)$：设 $u=T(t)X(x)$，得 $T'/T=X''/X=-\lambda$，于是 $X''+\lambda X=0$ 配 Dirichlet 条件，特征值 $\lambda_n=(n\pi/L)^2$、特征函数 $\sin\frac{n\pi x}{L}$；$T_n=e^{-(n\pi/L)^2t}$。叠加
$$u(x,t)=\sum_{n=1}^\infty c_n\sin\frac{n\pi x}{L}e^{-(n\pi/L)^2t},\qquad c_n=\frac2L\int_0^L\phi(x)\sin\frac{n\pi x}{L}\,\mathrm dx,$$
系数由初值函数在特征函数系上的正交展开确定。弦振动 $u_{tt}=c^2u_{xx}$ 同理得到 $T_n=A_n\cos\frac{n\pi ct}{L}+B_n\sin\frac{n\pi ct}{L}$，对应各阶简正模；这与常系数方程共振现象中的"固有频率"直接对应（频率 $n\pi c/L$ 由边值问题的特征值决定）。这个"分离变量 → 特征值问题 → 正交展开"的流程正是 Sturm–Liouville 理论的应用，也把边值问题与 Fourier 级数节点联系起来。

## 关键推导与直觉

**1. 为什么条件 $\int f\varphi=0$ 是相容条件。** 这是"算子对称性 ⇒ 值域由正交性刻画"的体现。边值问题中微分算子 $L[y]=y''+y$ 配齐次边界条件是自伴的：$\langle Lu,v\rangle=\langle u,Lv\rangle$（括号为 $L^2$ 内积），其中要求 $u,v$ 满足同一齐次边界条件。因此若 $Lu=f$ 有解 $u$，则 $\langle f,v\rangle=\langle Lu,v\rangle=\langle u,Lv\rangle=0$ 对所有齐次解 $v$（即 $Lv=0$）成立；取 $v=\sin x$ 就是 $\int_0^\pi f(x)\sin x\,\mathrm dx=0$。这与有限维线性代数中"$A$ 对称时 $Ax=b$ 可解 ⇔ $b\perp\ker A$"完全一致；$L$ 的零空间由特征函数张成，其维数决定解的自由度。

**2. Sturm–Liouville 特征函数正交性的几何意义。** 证明的关键是 Lagrange 恒等式与边界项消失，本质上是"分部积分两次，边界项因边界条件为零，剩下的积分对称"。它可以类比于对称矩阵的不同特征值的特征向量正交（$u^{\mathsf T}v=0$），把函数看作无穷维空间中的向量、把 $\int wuv$ 看作内积。由此可把任意函数按特征函数展开，这是 Fourier 级数的推广，也是数值上"谱方法"的出发点。

**3. 线性化中心为何可能变为焦点。** 若 $J$ 有特征值 $\pm i\omega$，线性系统是周期运动（中心）；但非线性项一般会引入振幅方向的"平均漂移"。在极坐标下常常体现为 $r'=a r^3+\cdots$ 这样的平均增长/衰减项：$a<0$ 时渐近稳定焦点，$a>0$ 时不稳定，$a=0$（且更高阶项为零）才可能是中心。因此"纯虚特征值"是判断稳定性的临界情形，必须做非线性分析；本例 $r'=-r^3$ 直接给出了收敛速率与稳定结论。相图的几何直觉是：轨道螺旋向内（或外），频率由角度方程 $\theta'$ 决定。

## 常见误区

- 边值问题总有唯一解 → 只有当对应的齐次问题只有零解时，非齐次问题才唯一可解；$\lambda$ 为特征值时可能无解（右端不满足相容性）或有无穷多解（满足相容性）。
- 相容条件用任意函数检验 → 必须用对应齐次边值问题的特征函数（零空间元素），并且积分区间、边界条件要匹配。
- 线性化矩阵有纯虚特征值就能判定中心 → 需要非线性分析；$r'=-r^3$ 等例子说明可变为稳定/不稳定焦点。
- 平衡点附近轨道总是"绕平衡点转" → 稳定节点、鞍点的轨道形态完全不同；相图类型由特征值类型决定。
- Dirichlet 与 Neumann 的特征值完全相同 → Dirichlet 从 $n=1$ 开始、特征函数为 $\sin$；Neumann 从 $n=0$（$\lambda=0$）开始、特征函数为 $\cos$。混合边界给 $(2n-1)$ 型。
- 边值问题离散化后解一定唯一 → 离散矩阵可能奇异/近奇异，对应特征值附近；应检查条件数。
- 正交性对任意 $l$ 的 Legendre 函数成立 → 完整正交系只取有界/多项式那支，另一支在端点有奇性，不参与该 Sturm–Liouville 谱问题。
- 处理 Neumann 边界直接令 $u'(0)=0$ → 有限差分中需用虚拟点（镜像）或二阶单边公式；直接丢弃会降低精度。

## 自查问题

1. $-y''=\lambda y$ 在 Dirichlet 与 Neumann 边界下的特征值、特征函数分别是什么？（见习题 `boundary-value#1`、`boundary-value#3`）
2. 非齐次边值问题何时无解、何时有无穷多解？相容条件如何写？（见 `boundary-value#2`、`boundary-value#4`、`boundary-value#8`）
3. 如何证明 Sturm–Liouville 特征函数关于权函数正交？（见 `boundary-value#7`）
4. 平衡点线性化后有哪些类型？什么情况下线性化不能判定稳定性？（见 `boundary-value#5`、`boundary-value#6`）
5. 分离变量法如何把热传导/波动方程化为特征值问题与 Fourier 级数？（见 `boundary-value#7`、`boundary-value#8`）
