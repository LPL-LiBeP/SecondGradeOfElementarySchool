---
id: math/advanced-pde/energy-methods
title: 能量方法与双曲方程
subject: math
course: 偏微分方程 II
courseSlug: advanced-pde
order: 4
difficulty: 5
prerequisites: [math/advanced-pde/weak-solutions, math/pde/wave-equation]
related: []
tags: [能量方法, 双曲方程, 波动方程, 有限传播速度]
---

# 能量方法与双曲方程

## 定位

双曲方程没有最大值原理，能替代它的核心工具是由方程导出的"能量"守恒或单调性。本节点以波动方程为模型，建立能量估计、Galerkin 弱解存在性、唯一性与稳定性，并用锥能量证明有限传播速度；d'Alembert 公式与 Kirchhoff 公式则给出特征线的几何图像。这是后续拟线性双曲系统与非线性波动方程的技术基础。

## 知识清单

- 波动方程与能量泛函
- 能量守恒、含源项的能量估计与 Gronwall 不等式
- 能量空间与弱解的定义
- Galerkin 逼近与存在性
- 唯一性、对初值的连续依赖
- 有限传播速度、依赖域与影响域
- 一维 d'Alembert 公式；高维 Kirchhoff 公式
- 高阶能量估计与解的正则性
- 边界条件与低阶项的处理
- 对称双曲系统的能量方法

## 核心内容

### 1. 波动方程与能量恒等式

考虑齐次波动方程
$$
u_{tt}-\Delta u=0\quad\text{于 }\Omega,\qquad u=0\quad\text{于 }\partial\Omega,
$$
初值 $u(0)=g$、$u_t(0)=h$。对光滑解定义能量
$$
E(t):=\frac12\int_\Omega\big(u_t^2+|\nabla u|^2\big)\,dx .
$$
求导并用方程：
$$
E'(t)=\int_\Omega\big(u_tu_{tt}+\nabla u\cdot\nabla u_t\big)
=\int_\Omega u_t(u_{tt}-\Delta u)+\int_{\partial\Omega}u_t\,\partial_\nu u
=0,
$$
最后一个等号用了 $u_t=0$ 于 $\partial\Omega$。于是能量守恒；它给出 $L^\infty(0,T;H^1_0)$ 与 $L^\infty(0,T;L^2)$ 的先验界，这是整个存在性理论的基石。

若右端有源项 $u_{tt}-\Delta u=f$，则
$$
E'(t)=\int_\Omega f u_t\le \|f(t)\|_{L^2}\|u_t(t)\|_{L^2}\le \|f(t)\|_{L^2}\sqrt{2E(t)}.
$$
记 $e(t)=\sqrt{E(t)}$，则 $e'(t)\le \|f\|_{L^2}/\sqrt2$，故
$$
\sqrt{E(t)}\le \sqrt{E(0)}+\frac1{\sqrt2}\int_0^t\|f(s)\|_{L^2}\,ds.
$$
含低阶项 $u_{tt}-\Delta u+b\cdot\nabla u+cu=f$ 时，把 $u_t$ 乘方程积分，能量导数多出 $-\int b\cdot\nabla u\,u_t-\int c u u_t$，用 Cauchy–Schwarz 与 Poincaré 不等式控制，再用 Gronwall 引理得到指数增长型的先验估计。注意此时能量一般不再守恒。

### 2. 弱解与能量空间

设 $g\in H^1_0(\Omega)$、$h\in L^2(\Omega)$、$f\in L^2(0,T;L^2(\Omega))$。称
$$
u\in C([0,T];H^1_0(\Omega))\cap C^1([0,T];L^2(\Omega))
$$
为弱解，若 $u(0)=g$、$u_t(0)=h$，且对任意 $\varphi\in C_c^\infty((0,T)\times\Omega)$（或适当光滑的检验函数）有
$$
\int_0^T\!\!\int_\Omega\big(-u_t\varphi_t+\nabla u\cdot\nabla\varphi\big)\,dx\,dt
=\int_0^T\!\!\int_\Omega f\varphi\,dx\,dt.
$$
也可把 $u$ 看作 $L^2(0,T;H^1_0)$ 中函数，$u_t\in L^2(0,T;L^2)$，$u_{tt}\in L^2(0,T;H^{-1})$，在 $H^{-1}$ 意义下满足方程。弱解的存在与唯一性在能量空间内成立，且解连续依赖初值与源项。

### 3. Galerkin 存在性

取 $H^1_0(\Omega)$ 中由 $-\Delta$（Dirichlet）的特征函数 $\{w_k\}$ 构成的规范正交基（在 $L^2$ 正交，$H^1_0$ 中正交）。令
$$
u_m(t)=\sum_{k=1}^m c_{km}(t)w_k,
$$
要求对 $k=1,\dots,m$ 有
$$
(u_m''(t),w_k)+(\nabla u_m(t),\nabla w_k)=(f(t),w_k),
$$
并取 $u_m(0)$、$u_m'(0)$ 为 $(g,h)$ 到 $\mathrm{span}\{w_1,\dots,w_m\}$ 的投影。这是一个常微分方程组，局部有解；能量估计
$$
\frac12\|u_m'(t)\|_{L^2}^2+\frac12\|\nabla u_m(t)\|_{L^2}^2\le C
$$
关于 $m$ 一致成立。于是 $u_m$ 在 $L^\infty(0,T;H^1_0)$、$u_m'$ 在 $L^\infty(0,T;L^2)$ 中有界。用弱紧性（或 Aubin–Lions 紧嵌入）抽取收敛子列
$$
u_m\rightharpoonup u\ \text{于 } L^2(0,T;H^1_0),\qquad u_m'\rightharpoonup u'\ \text{于 } L^2(0,T;L^2),
$$
再在弱形式中检验 $\varphi\in C_c^\infty((0,T)\times\Omega)$、利用测试函数光滑性取极限，即得 $u$ 满足方程。初值条件由能量估计与关于时间的一致有界性得到。最后用能量恒等式证明唯一性：两个解之差 $w$ 满足齐次方程与零初值，则 $E_w(t)=E_w(0)=0$，从而 $w=0$。

### 4. 有限传播速度与依赖域

对 $\mathbb R^n$ 中的齐次方程，若无空间边界，能量应取在全空间或局部。设初值支撑在 $B_R$ 内，则解在 $t$ 时刻支撑在 $B_{R+t}$ 内；更一般地，$u(x_0,t)$ 只依赖 $(g,h)$ 在球 $B(x_0,t)$ 上的值。

证明用**锥能量**。固定 $(x_0,T)$，令
$$
E(t)=\frac12\int_{B(x_0,T-t)}\big(u_t^2+|\nabla u|^2\big)\,dx .
$$
对 $t$ 求导，注意球半径 $T-t$ 在缩小，用 Gauss 公式：
$$
E'(t)=-\frac12\int_{\partial B(x_0,T-t)}\big(u_t^2+|\nabla u|^2\big)\,dS+\int_{\partial B}u_t\,\partial_\nu u\,dS\le0,
$$
因为 $u_t\partial_\nu u\le\frac12(u_t^2+|\nabla u|^2)$。若初值在 $B_{R}$ 内、且 $R\le T$，取 $x_0$ 与 $T$ 使初始球不落入后向锥之外，则由 $E(0)=0$ 得 $E(t)=0$，锥内处处为零；这就得到有限传播速度。含源项时，依赖域内还要包含源项的影响，即在锥内积分的源项数据。

### 5. d'Alembert 公式与高维波

**一维**：$u_{tt}-u_{xx}=0$ 于 $\mathbb R$，则
$$
u(x,t)=\frac12\big[g(x+t)+g(x-t)\big]+\frac12\int_{x-t}^{x+t}h(y)\,dy .
$$
推导用特征分解 $(\partial_t-\partial_x)(\partial_t+\partial_x)u=0$，令 $v=u_t+u_x$、$w=u_t-u_x$，分别沿特征线 $x\mp t=\text{const}$ 为常数。该公式说明 $u(x,t)$ 只依赖区间 $[x-t,x+t]$ 上的初值，区间之外为零；依赖域边界正是特征线 $x\pm t=\text{const}$。

**高维**：$n=3$ 时 Kirchhoff 公式用球面平均表示
$$
u(x,t)=\frac{1}{4\pi t}\int_{S(x,t)}h(y)\,dS_y
+\partial_t\!\left(\frac{1}{4\pi t}\int_{S(x,t)}g(y)\,dS_y\right).
$$
$n=2$ 时用圆面平均（Poisson 公式），并出现"尾项"；$n\ge3$ 为奇数时强 Huygens 原理成立（解在光锥外为零），偶数维则一般有尾项。这一奇偶差异是波动方程在偶数维缺乏强 Huygens 性的体现。

### 6. 高阶能量与正则性

若 $g\in H^{k+1}_0(\Omega)$、$h\in H^k(\Omega)$、$f\in L^2(0,T;H^k(\Omega))$，且初值满足适当的相容性条件（例如 $-\Delta g$ 等控制在边界上为零），则
$$
u\in C([0,T];H^{k+1}_0)\cap C^1([0,T];H^k),
$$
并有高阶能量估计。做法是对 $D^\alpha u$ 写方程（或对时间求导），再对每个多指标应用一阶能量估计；有界区域需要边界相容性，否则高阶导数会在边界产生额外分布项。这一"先验正则性 + 有限传播 + 紧性"的组合是处理半线性与拟线性波动方程的标准框架。

### 7. 边界、低阶项与对称双曲系统

- **边界条件**：Dirichlet 与 Neumann 边界下，能量恒等式的边界项在合适的边界条件下为 $\le0$；Robin 条件需选择符号。
- **对称双曲系统**：$u_t+\sum_{j=1}^n A^j(x,t)u_{x_j}=B(x,t)u+f$，$A^j$ 对称。能量 $\|u\|_{L^2}^2$ 的导数中，空间导数项经分部积分后因 $A^j$ 对称而消失（只剩散度型系数项），从而用 Gronwall 得先验估计。对称性条件是"可对角化实特征值 + 不损失导数"的代数对应。
- **非线性**：对半线性波动 $u_{tt}-\Delta u=F(u)$，能量 $E=\frac12\|\nabla u\|^2+\frac12\|u_t\|^2+\int G(u)$ 在 $F=\nabla G$ 时单调/守恒，配合能量估计与局部压缩映射可得小时间存在性；全局性或爆破取决于非线性增长与空间维数。

## 关键推导与直觉

**能量法的三步走**：① 乘以 $u_t$ 并积分；② 用方程把最高阶项化为 $\frac12\frac d{dt}(\|u_t\|^2+\|\nabla u\|^2)$；③ 用边界条件消去边界项，用 Cauchy–Schwarz + Gronwall 控制低阶项与源项。整个论证不依赖解的显式公式，只依赖"符号条件"（$-\Delta$ 正定、$A^j$ 对称），因此能推广到一般双曲系统。

**有限传播速度的直觉**：波动以有限速度 1 行进，信息不能"超光速"。锥能量 $E(t)$ 的导数 $\le0$ 表明在向后光锥内，任何从边界流入的波也无法改变锥内的总能量；而球面项恰好被吸收。若初值在更小的球内，锥内能量初值为零，故锥内解恒为零。这种"对局部区域积分 + 边界符号"的技巧，是双曲方程与椭圆方程方法上的根本区别。

**d'Alembert 与特征线**：$\partial_t^2-\partial_x^2=(\partial_t-\partial_x)(\partial_t+\partial_x)$。沿特征线 $x-t$ 或 $x+t$ 为常数，方程退化为一阶输运，解为初值沿特征线的叠加。这解释了为什么 $\mathbb R$ 上一维解完全由初值的"左右传播"给出，也解释了 $n=1$ 时依赖域为什么是一个区间而不是球（一维球的边界就是两个点）。

## 常见误区

- **误区：波动方程的能量总是守恒的。** → 正解：只有齐次方程（及合适的边界条件）能量守恒；含源项时 $E'=\int f u_t$，能量可增可减，只能得到指数/多项式增长估计。
- **误区：$L^2$ 中任意满足分布方程的函数都是唯一弱解。** → 正解：弱解必须在能量空间 $C(H^1_0)\cap C^1(L^2)$ 内并满足初值；存在性依赖 Galerkin + 能量界，唯一性依赖能量恒等式，不能任意放宽。
- **误区：有限传播速度对含源项方程也照搬"初值支撑外为零"。** → 正解：源项在光锥内的取值也会影响解，依赖域必须包括源项；"初值支撑外为零"只对无源齐次方程成立。
- **误区：任意维数都有强 Huygens 原理。** → 正解：三维等奇数维有，二维等偶数维有尾项；不能把三维结论直接推广到二维。
- **误区：能量估计可以随意丢弃低阶项。** → 正解：低阶项必须用 Cauchy–Schwarz、Poincaré、Gronwall 处理，且在 $c$ 变号或边界条件不利时能量可能增长或需修改能量泛函。
- **误区：$\mathbb R^n$ 上的 d'Alembert 公式对高维也成立且只用初值的点值。** → 正解：高维用球面平均（Kirchhoff/Poisson），不再只是端点值；一维公式只适用于一维齐次方程。
- **误区：有界区域上初值的正则性越高，解在边界处就越光滑。** → 正解：还需满足高阶相容性条件；否则导数在边界附近出现不连续。

## 自查问题

1. 对 $u_{tt}-\Delta u=f$ 求能量导数，并说明 $f=0$ 时能量为何守恒。源项如何进入 Gronwall 估计？（对应习题 1、2）
2. 能量空间 $C([0,T];H^1_0)\cap C^1([0,T];L^2)$ 在弱解定义中为何自然？Galerkin 法中哪些量关于维数是统一的？（对应习题 3、4）
3. 如何用锥能量证明有限传播速度？球面边界项为何非正？（对应习题 5、6）
4. 一维 d'Alembert 公式依赖哪两条特征线？高维奇偶维的差异是什么？（对应习题 1、7）
5. 高阶能量估计需要什么相容性条件？对称双曲系统的能量法为何要求 $A^j$ 对称？（对应习题 8）
