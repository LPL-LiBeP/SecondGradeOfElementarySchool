---
id: math/manifolds/connections-curvature
title: 联络、曲率与测地线
subject: math
course: 微分流形
courseSlug: manifolds
order: 4
difficulty: 4
prerequisites: [math/manifolds/differential-forms, math/differential-geometry/curvature]
related: []
tags: [联络, 曲率, 测地线, Riemann曲率]
---

# 联络、曲率与测地线

## 定位

流形的不同点有不同的切空间，必须选择一种规则才能说“把一个向量沿曲线平行移动”和“对向量场求导”。联络提供这种规则；曲率衡量平行移动绕小圈后是否回到原状，测地线则是“自身平行”的曲线，也就是弯曲空间中的直线。本节把活动标架中的导数、结构方程与 Gauss 方程用无标架语言统一起来，是 Riemann 几何和广义相对论的基础。

## 知识清单

- 仿射联络、连接系数与 Koszul 公式
- Levi-Civita 联络：无挠、度量相容
- 平行移动与和乐
- 曲率张量、局部公式、对称性与 Bianchi 恒等式
- Ricci 曲率、标量曲率、截面曲率
- 测地线方程、指数映射、Hopf–Rinow 定理
- 常曲率空间模型与共形公式
- 典型例子：球面、双曲平面、平坦环面

## 核心内容

### 1. 仿射联络与连接系数

设 $\nabla:\mathfrak X(M)\times\mathfrak X(M)\to\mathfrak X(M)$ 满足：

- 对第一变量 $X$ 是 $C^\infty(M)$-线性的：$\nabla_{fX+gY}Z=f\nabla_XZ+g\nabla_YZ$；
- 对第二变量 $Y$ 是 $\mathbb R$-线性的，并满足 Leibniz 律
  $$\nabla_X(fY)=X(f)Y+f\nabla_XY,$$

则称 $\nabla$ 为**仿射联络**（affine connection）。更一般地，向量丛 $E$ 上的联络 $\nabla_Xs$ 满足同样两条公理；$TM$ 上的联络又称线性联络。第一条“$C^\infty$-线性”意味着 $\nabla_XY$ 在 $p$ 只依赖 $X(p)$ 和 $Y$ 在 $p$ 附近的一阶信息，所以 $\nabla_XY$ 是一个真正的向量场。

在坐标图 $(x^1,\dots,x^n)$ 中，记
$$
\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k .
$$
称 $\Gamma^k_{ij}$ 为**连接系数**（Christoffel 符号）。于是对任意 $X=X^i\partial_i$、$Y=Y^j\partial_j$，
$$
\nabla_XY=
\Bigl(X^i\frac{\partial Y^k}{\partial x^i}+X^iY^j\Gamma^k_{ij}\Bigr)\partial_k .
$$
连接系数不是张量的分量：两个联络之差 $\nabla-\widetilde\nabla$ 才是张量。在坐标变换 $x'^a=x'^a(x)$ 下，$\Gamma$ 除了按 Jacobian 线性变换外还多出一个与二阶导数有关的非齐次项；这正是“不同点的切空间不能直接相减”的代数表现。联络的存在性不是问题：任选一个坐标覆盖并规定 $\Gamma=0$，再用单位分解拼起来，就得到整体联络；困难在于选一个与几何相容的联络。

### 2. 挠率、度量相容与 Levi-Civita 联络

仿射联络的**挠率**（torsion）是 $(1,2)$-型张量
$$
T(X,Y)=\nabla_XY-\nabla_YX-[X,Y].
$$
若 $T\equiv0$，称联络**无挠**（torsion-free）。在坐标中 $T^k_{ij}=\Gamma^k_{ij}-\Gamma^k_{ji}$，所以无挠等价于 $\Gamma^k_{ij}=\Gamma^k_{ji}$。

设 $g$ 是 Riemann 度量。若
$$
Z\,g(X,Y)=g(\nabla_ZX,Y)+g(X,\nabla_ZY)
$$
对一切 $X,Y,Z$ 成立，则称联络与 $g$ **相容**（metric-compatible）；几何上，沿曲线平行移动保持向量的长度和夹角。Riemann 几何的基本定理：给定 $g$，存在唯一的既无挠又与 $g$ 相容的联络，称为 **Levi-Civita 联络**。存在性由下节的 Koszul 公式给出；唯一性是因为公式右边完全由度量和 Lie 括号决定。其连接系数为
$$
\Gamma^k_{ij}=\frac12 g^{kl}
\bigl(\partial_i g_{jl}+\partial_j g_{il}-\partial_l g_{ij}\bigr).
$$
这里 $(g^{kl})$ 是 $(g_{ij})$ 的逆矩阵。平坦的欧氏度量的 $\Gamma=0$；非零的连接系数只说明坐标弯曲，不说明几何弯曲。

### 3. 平行移动与和乐

给定曲线 $\gamma:I\to M$ 和沿 $\gamma$ 的向量场 $V(t)\in T_{\gamma(t)}M$，若
$$
\nabla_{\dot\gamma}V=0
$$
则称 $V$ 沿 $\gamma$ **平行**。在局部坐标中这是关于系数 $V^i(t)$ 的线性常微分方程组
$$
\dot V^k+\Gamma^k_{ij}(\gamma(t))\dot\gamma^iV^j=0.
$$
给定初值 $V(t_0)=v_0$，解存在唯一且对初值线性。由度量相容性，沿曲线平行移动保持内积，故从 $T_pM$ 到 $T_qM$ 的平行移动是线性等距。

若从 $p$ 出发沿闭路 $\gamma$ 平行移动回到 $p$，得到 $T_pM$ 的一个正交变换，称为**和乐**（holonomy）。所有闭路得到的变换组成和乐群 $\mathrm{Hol}_p(M)$。若绕一个小平行四边形走一圈，平行移动与恒等映射的偏差主阶由曲率 $R(X,Y)$ 给出；在二维定向曲面上，沿一条简单闭曲线绕行后的切向量转角为
$$
\int_D K\,dA\quad(\bmod 2\pi),
$$
这是 Gauss–Bonnet 的局部形式。因此“曲率”可以直观读作“单位面积上的和乐转动”。注意：曲率为零只保证局部平坦；在非单连通流形上仍可能有整体和乐（如去掉顶点的圆锥）。

### 4. 曲率张量

定义 **Riemann 曲率张量**
$$
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z .
$$
它对 $X,Y,Z$ 都是 $C^\infty(M)$-线性的，因此是 $(1,3)$-型张量。局部坐标中令
$$
R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\partial_l ,
$$
则
$$
R^l{}_{kij}
=\partial_i\Gamma^l_{jk}-\partial_j\Gamma^l_{ik}
+\Gamma^l_{im}\Gamma^m_{jk}-\Gamma^l_{jm}\Gamma^m_{ik}.
$$
注意 $\Gamma$ 含度量的二阶导数，故 $R$ 一般含度量的二阶导数，是内蕴曲率的局部分量。对 Levi-Civita 联络，$R$ 有如下对称性：

1. $R(X,Y)Z=-R(Y,X)Z$；
2. 第一 Bianchi 恒等式：$R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0$；
3. $g(R(X,Y)Z,W)=-g(R(X,Y)W,Z)$；
4. 交换对称性：$g(R(X,Y)Z,W)=g(R(Z,W)X,Y)$；
5. 第二 Bianchi 恒等式：$(\nabla_XR)(Y,Z)+(\nabla_YR)(Z,X)+(\nabla_ZR)(X,Y)=0$。

前四条对无挠度量联络成立；第二 Bianchi 恒等式对 Levi-Civita 联络成立，其中 $\nabla R$ 表示对张量的协变导数。固定一点，这些对称性把独立的曲率分量大幅减少；例如 $n=2$ 时曲率完全由 Gauss 曲率决定，$n=3$ 时由 Ricci 曲率决定，$n\ge4$ 时还有不能由 Ricci 决定的 Weyl 部分。

### 5. Ricci、标量与截面曲率

对 $p\in M$，取 $T_pM$ 的任意一组标准正交基 $e_1,\dots,e_n$。定义：

- **截面曲率**：对由标准正交向量 $X,Y$ 张成的二维截面 $\sigma$，
  $$K(\sigma)=\langle R(X,Y)Y,X\rangle .$$
- **Ricci 曲率**：$(1,1)$-张量 $\mathrm{Ric}(X,\cdot)$ 由 $Z\mapsto R(Z,X)\cdot$ 的迹给出，或直接写
  $$\mathrm{Ric}(X,Y)=\sum_{i=1}^n\langle R(e_i,X)Y,e_i\rangle .$$
- **标量曲率**：
  $$S=\operatorname{tr}_g\mathrm{Ric}=\sum_{i=1}^n\mathrm{Ric}(e_i,e_i).$$

这些定义与标准正交基无关。截面曲率是“给定二维方向上的曲率”；Ricci 是把一个方向与所有其余方向配对求和；标量是所有方向的总平均。维数越高，Ricci 丢失的信息越多，因此仅知道 Ricci 一般不能恢复完整曲率。若存在常数 $k$ 使所有截面曲率都等于 $k$，则曲率张量具有标准形式
$$
R(X,Y)Z=k\bigl(\langle Y,Z\rangle X-\langle X,Z\rangle Y\bigr).
$$
反之，这个公式当然给出常截面曲率 $k$。在 $n$ 维常曲率 $k$ 空间中，
$$
\mathrm{Ric}=(n-1)k\,g,\qquad S=n(n-1)k.
$$
当 $n=2$ 时，$K$ 就是 Gauss 曲率，$\mathrm{Ric}=Kg$、$S=2K$，与二维曲面理论一致。

### 6. 测地线与指数映射

若曲线 $\gamma$ 满足
$$
\nabla_{\dot\gamma}\dot\gamma=0,
$$
则称为**测地线**（geodesic）。写成局部坐标：
$$
\ddot\gamma^k+\Gamma^k_{ij}(\gamma)\dot\gamma^i\dot\gamma^j=0.
$$
这是一个二阶常微分方程组，给定初始点 $p$ 和初始速度 $v\in T_pM$ 有唯一局部解。测地线的速度长度恒定：
$$
\frac d{dt}\frac12\langle\dot\gamma,\dot\gamma\rangle
=\langle\nabla_{\dot\gamma}\dot\gamma,\dot\gamma\rangle=0.
$$
在欧氏空间中测地线是直线；在球面上是大圆；在双曲平面上的测地线是上半平面的竖直线与以实轴为直径的半圆。更一般的变分原理是：固定端点的曲线中，能量泛函
$$
E(\gamma)=\frac12\int_a^b\langle\dot\gamma,\dot\gamma\rangle\,dt
$$
的一阶临界点正是测地线（由第一变分公式）；再限制弧长参数，它也是长度的临界点。短测地线是局部最短曲线，但不一定是全局最短曲线。

**指数映射**定义在 $T_pM$ 的原点某邻域：$\exp_p(v)=\gamma_v(1)$，其中 $\gamma_v$ 是 $\gamma(0)=p$、$\dot\gamma(0)=v$ 的测地线。由解的连续可微性，$\exp_p$ 在 $0$ 的某邻域内是微分同胚；其单射半径内的测地线唯一且最短。指数映射把“直线”从切空间搬到流形，是法坐标与许多局部计算的出发点。

### 7. 完备性与 Hopf–Rinow 定理

若每一条测地线都可以延拓为定义在整个 $\mathbb R$ 上的测地线，称 $M$ **测地完备**。对连通的 Riemann 流形，下列命题等价（**Hopf–Rinow 定理**）：

1. $M$ 作为度量空间完备（由 Riemann 距离诱导）；
2. $M$ 中每个闭有界子集是紧致的；
3. $M$ 测地完备。

此时任意两点都可由一条最短测地线连接。紧致 Riemann 流形自动完备；完备性不是局部性质。例如去掉原点的欧氏平面 $\mathbb R^2\setminus\{0\}$ 不完备：沿直线走向缺失点的测地线在有限弧长后就无法继续。完备性保证 $\exp_p$ 定义在整个 $T_pM$ 上，但即便完备，$\exp_p$ 也未必是单射或整体微分同胚（球面上测地线会回归、共轭点出现）。

### 8. 例子与共形公式

**球面。** 半径为 $r$ 的 $n$ 维球面 $S^n(r)$ 具有常截面曲率
$$
K=\frac1{r^2},\qquad
\mathrm{Ric}=\frac{n-1}{r^2}g,\qquad
S=\frac{n(n-1)}{r^2}.
$$
当 $n=2$ 时即 $K=1/r^2$。测地线是大圆，任意两条大圆会在对径点相交。

**双曲空间。** 上半平面 $\mathbb H=\{y>0\}$ 赋以
$$
g=\frac{dx^2+dy^2}{y^2}
$$
时曲率恒为 $-1$；一般半径缩放得到常负曲率。它是完备、单连通常负曲率的模型。

**平坦空间。** 欧氏空间 $\mathbb R^n$ 曲率为零；平坦环面 $\mathbb R^n/\mathbb Z^n$ 局部与欧氏空间等距，曲率也为零。因此“曲率为零”不推出“流形是欧氏空间”，只推出局部欧氏（局部等距）。

一个方便的计算公式是共形度量：若在二维坐标中 $g=e^{2u(x,y)}(dx^2+dy^2)$，则
$$
K=-e^{-2u}\Delta u,\qquad \Delta u=u_{xx}+u_{yy}.
$$
例如 $g=(dx^2+dy^2)/y^2$ 时 $u=-\log y$，$\Delta u=1/y^2$，于是 $K=-y^2\cdot(1/y^2)=-1$；取球极投影度量 $g=\frac4{(1+x^2+y^2)^2}(dx^2+dy^2)$ 则得 $K=1$。该公式把偏微分方程与曲率直接联系起来，是 Hodge 理论与 Yamabe 问题的起点。

最后，分类定理说：完备、单连通的 $n$ 维常曲率 $k$ 流形在等距意义下唯一：$k>0$ 时为半径 $1/\sqrt k$ 的球面，$k=0$ 时为欧氏空间，$k<0$ 时为双曲空间。这里“完备”“单连通”缺一不可：开球是同一局部模型但不完备，环面与 $\mathbb R\mathbb P^n$ 则是同一局部模型的非单连通商空间。

## 关键推导与直觉

### 1. Koszul 公式

设 $\nabla$ 无挠且与 $g$ 相容。由度量相容，
$$
\begin{aligned}
Xg(Y,Z)&=g(\nabla_XY,Z)+g(Y,\nabla_XZ),\\
Yg(X,Z)&=g(\nabla_YX,Z)+g(X,\nabla_YZ),\\
-Zg(X,Y)&=-g(\nabla_ZX,Y)-g(X,\nabla_ZY).
\end{aligned}
$$
三式相加。由无挠 $\nabla_XY-\nabla_YX=[X,Y]$，并把 $\nabla_XZ=\nabla_ZX+[X,Z]$、$\nabla_YZ=\nabla_ZY+[Y,Z]$ 代入，整理得
$$
\begin{aligned}
2g(\nabla_XY,Z)
={}&Xg(Y,Z)+Yg(X,Z)-Zg(X,Y)\\
&+g([X,Y],Z)-g([Y,Z],X)+g([Z,X],Y).
\end{aligned}
$$
右边只由 $g$ 和括号决定，故 Levi-Civita 联络若存在必唯一。再证明存在性：对固定 $X,Y$，右边关于 $Z$ 线性，由 $g$ 非退化，存在唯一向量 $\nabla_XY$ 使等式成立；然后逐条验证公理即可。取 $X=\partial_i$、$Y=\partial_j$、$Z=\partial_l$ 并用 $g(\partial_k,\partial_l)=g_{kl}$，便得上面的 Christoffel 公式。

### 2. 测地线为什么是能量泛函的临界点

设 $\gamma_s$ 是固定端点的变分，$\gamma_0=\gamma$，$V=\partial_s\gamma_s|_{s=0}$，则 $V(a)=V(b)=0$。能量
$$
E(s)=\frac12\int_a^b g(\dot\gamma_s,\dot\gamma_s)\,dt .
$$
对 $s$ 求导并用度量相容，得
$$
\frac{dE}{ds}\Big|_{s=0}
=\int_a^b g(\nabla_tV,\dot\gamma)\,dt
=\bigl[g(V,\dot\gamma)\bigr]_a^b-\int_a^b g(V,\nabla_t\dot\gamma)\,dt
=-\int_a^b g(V,\nabla_t\dot\gamma)\,dt.
$$
端点 $V=0$ 消去边界项。若对一切这样的 $V$ 都有 $dE=0$，由内积非退化得 $\nabla_{\dot\gamma}\dot\gamma\equiv0$。这就是测地线方程。几何上，测地线是“加速度为零”的曲线；局部最短性来自能量极小的二阶变分（需额外计算/Jacobi 场）。

### 3. 球面与平坦环面的曲率对比

球面有常正曲率：沿小圆走一圈，切向量相对起点转过的角度近似 $K\times$ 面积，所以测地线彼此会合，三角形内角和大于 $\pi$。环面局部是欧氏平面，任何小圈的和乐为零、三角形内角和为 $\pi$，但整体有非平凡闭路（如绕环面一圈），其平行移动仍可为恒等（标准平坦环面），拓扑非平凡不等于曲率非零。圆锥去掉顶点则是平坦（$K=0$）却有非零和乐的例子，正是“局部平坦 $\ne$ 整体欧氏”的说明。

## 常见误区

- **误区：连接系数 $\Gamma^k_{ij}$ 是张量，所以可以逐点讨论其大小。** → 正解：$\Gamma$ 依赖坐标，换坐标时有非齐次项；两个联络的差才是张量。只有曲率 $R$、挠率 $T$ 这类组合才是张量。
- **误区：无挠就意味着平坦。** → 正解：无挠只说明 $\Gamma^k_{ij}=\Gamma^k_{ji}$；平坦要求 $R\equiv0$。球面的 Levi-Civita 联络无挠，但曲率非零。
- **误区：正曲率或正标量曲率就一定是球面。** → 正解：分类定理要求“常曲率 + 完备 + 单连通”；一般正曲率流形形状复杂。标量曲率只是曲率的一个平均，不能决定全部几何。
- **误区：测地线就是坐标中的直线。** → 正解：测地线满足 $\ddot\gamma^k+\Gamma^k_{ij}\dot\gamma^i\dot\gamma^j=0$，弯曲坐标中直线一般不是测地线；反过来非零连接系数的坐标中也可能有笔直的测地线。
- **误区：完备性不影响最短路和指数映射。** → 正解：Hopf–Rinow 的最短测地线和整体指数映射均需完备性；$\mathbb R^2\setminus\{0\}$ 不完备，例如位于原点两侧的两个点，其距离下确界等于直线距离，却不被任何允许的曲线达到。

## 自查问题

1. 为什么满足度量相容与无挠的联络唯一存在？Koszul 公式中每一项来自哪里？（见习题 #1）
2. 如何由 Christoffel 符号写出测地线方程，并验证测地线速度长度守恒？（见习题 #2）
3. 对半径为 $r$ 的球面，$K$、Ricci 张量和标量曲率分别是什么？当 $n=2$ 时如何与 Gauss 曲率对应？（见习题 #3）
4. 为什么 $R\equiv0$ 在非单连通空间上不保证和乐平凡？圆锥去顶点的例子说明了什么？（见习题 #4）
5. 为什么 Hopf–Rinow 定理需要完备性？去掉原点的平面在哪些方面违反完备性？（见习题 #5）
