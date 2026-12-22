---
id: physics/mathematical-physics-methods/special-functions
title: 特殊函数：Legendre 与 Bessel
subject: physics
course: 数学物理方法
courseSlug: mathematical-physics-methods
order: 4
difficulty: 4
prerequisites: [physics/mathematical-physics-methods/separation]
related: []
tags: [Legendre多项式, Bessel函数, 球谐函数, 生成函数]
---

# 特殊函数：Legendre 与 Bessel

## 定位

分离变量在球坐标和柱坐标中分别把角向/径向方程化为 Legendre 方程和 Bessel 方程；它们的解在边界条件与正则性下被离散化，形成正交完备的本征函数族。本节点介绍这两类特殊函数的定义、生成函数、递推、正交归一性、渐近行为和物理应用（多极展开、圆柱波导、圆膜振动、热传导）。它们是"常微分方程的完整解系"的最重要实例，也是理解 Sturm–Liouville 理论的载体。

## 知识清单

- Legendre 方程与 $P_l(x)$、$Q_l(x)$；正则性、整数 $l$ 的来源
- Rodrigues 公式、生成函数 $(1-2xt+t^2)^{-1/2}$、低阶多项式
- 递推关系、正交性 $\int_{-1}^1P_lP_{l'}=\frac{2}{2l+1}\delta_{ll'}$、Fourier–Legendre 展开
- 连带 Legendre 函数 $P_l^m$、球谐函数 $Y_{lm}$、球面上的正交完备性
- Bessel 方程、$J_\nu$、$Y_\nu$、Hankel 函数；整数阶的生成函数
- Bessel 函数的递推、零点、小 $x$ 与大 $x$ 渐近
- 加权正交性 $\int_0^a rJ_\nu(k_mr)J_\nu(k_nr)dr=\frac{a^2}{2}J_{\nu+1}(k_ma)^2\delta_{mn}$；Fourier–Bessel 展开
- 修正 Bessel 函数 $I_\nu,K_\nu$；球 Bessel 函数 $j_l,y_l$
- Gamma 函数与归一化因子；Hermite、Laguerre、Chebyshev 的简要对比
- 应用：多极展开、导体球的边值问题、圆膜/圆柱热传导、量子谐振子与氢原子

## 核心内容

### 1. Legendre 方程与多项式

球坐标下 $\theta$ 的方程在令 $x=\cos\theta$ 后成为

$$
(1-x^2)\frac{d^2P}{dx^2}-2x\frac{dP}{dx}+l(l+1)P=0,\qquad -1<x<1.
$$

在 $x=0$ 处是常点，可作幂级数解；在 $x=\pm1$ 处是正则奇点，Frobenius 指标方程给出指标 $0,0$，一个解解析（$P_l$）、另一个含 $\ln(1\mp x)$ 且发散（$Q_l$）。在球内 $\theta=0,\pi$ 处要求有限，于是 $\theta=0$、$\theta=\pi$ 两端有界单独会把任意 $l$ 的级数中的发散部分留下，选 $l=0,1,2,\dots$ 才使级数截断为多项式，这是球谐函数中 $l$ 取非负整数的根本来源。对每个整数 $l$，Legendre 多项式为

$$
P_l(x)=\frac{1}{2^ll!}\frac{d^l}{dx^l}(x^2-1)^l,\qquad
P_0=1,\ P_1=x,\ P_2=\frac{3x^2-1}{2},\ P_3=\frac{5x^3-3x}{2}.
$$

Rodrigues 公式便于求导、积分和验证正交性（对 $(1-x^2)^l$ 反复分部积分）。生成函数

$$
\frac{1}{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)t^l,\qquad |t|<1,\ |x|\le1,
$$

左边是轴上单位电荷到球面点的 $1/r$ 距离的展开，物理上就是多极展开的来源。两边对 $t$ 求导并比较系数得三项递推

$$
(l+1)P_{l+1}(x)=(2l+1)xP_l(x)-lP_{l-1}(x).
$$

正交关系为

$$
\int_{-1}^1P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\delta_{ll'},\qquad
P_l(-x)=(-1)^lP_l(x).
$$

任何平方可积函数在 $[-1,1]$ 上可展开为 Fourier–Legendre 级数 $f(x)=\sum_{l=0}^\infty c_lP_l(x)$，$c_l=\frac{2l+1}{2}\int_{-1}^1f(x)P_l(x)dx$。由于 $P_l$ 是 $L^2$ 正交基，展开在均方意义收敛；若 $f$ 分段光滑，内点处收敛到平均值，边界处须满足一定正则性。Legendre 多项式的零点全在 $(-1,1)$ 内，$P_l$ 有 $l$ 个实零点，与 Gauss–Legendre 数值积分的最优节点相同；这又是 Sturm–Liouville 振荡定理的体现。

### 2. 连带 Legendre 函数与球谐函数

对带 $\phi$ 依赖的解 $e^{im\phi}$，$\theta$ 方程含 $m^2/\sin^2\theta$ 项，解用连带 Legendre 函数

$$
P_l^m(x)=(-1)^m(1-x^2)^{m/2}\frac{d^m}{dx^m}P_l(x),\qquad 0\le m\le l,
$$

（Condon–Shortley 相位约定；有的书把 $(-1)^m$ 省去，查表时留意）。$P_l^m$ 与 $P_l^{-m}$ 有 $(-1)^m\frac{(l-m)!}{(l+m)!}$ 关系。球谐函数定义为

$$
Y_{lm}(\theta,\phi)=\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,
P_l^m(\cos\theta)\,e^{im\phi},\qquad m=-l,\dots,l,
$$

并约定 $Y_{l,-m}=(-1)^mY_{lm}^*$，使得对所有整数 $m$ 归一化统一。它们是 $-\nabla^2_{\text{sphere}}$ 的本征函数，本征值 $l(l+1)$：

$$
-\left[\frac1{\sin\theta}\partial_\theta(\sin\theta\partial_\theta)+\frac1{\sin^2\theta}\partial_\phi^2\right]Y_{lm}=l(l+1)Y_{lm}.
$$

正交归一：$\int|Y_{lm}|^2d\Omega=1$，$\int Y_{lm}Y_{l'm'}^*d\Omega=\delta_{ll'}\delta_{mm'}$。加法公式

$$
\sum_{m=-l}^{l}Y_{lm}(\Omega)Y_{lm}^*(\Omega')
=\frac{2l+1}{4\pi}P_l(\cos\gamma),
$$

$\gamma$ 为两方向夹角；$l=0$ 时 $Y_{00}=1/\sqrt{4\pi}$。实球谐函数可由 $m>0$ 的 $\cos m\phi$、$\sin m\phi$ 组合得到，这时有 $\sqrt2$ 的归一化差异；它们更适合带轴对称性边界条件的问题。宇称 $Y_{lm}(-\hat r)=(-1)^lY_{lm}(\hat r)$，这决定了电偶极跃迁选择定则和球面展开的奇偶结构。

### 3. Bessel 方程与整数阶 Bessel 函数

柱坐标下径向分离出

$$
x^2\frac{d^2R}{dx^2}+x\frac{dR}{dx}+(x^2-\nu^2)R=0,
$$

其中 $x=kr$，$\nu$ 为分离常数（角向或纵向的指标）。用 Frobenius 法，$x=0$ 是指标方程 $\rho^2-\nu^2=0$ 的正则奇点，指标 $\pm\nu$。对非整数 $\nu$，两个独立解是 $J_\nu$ 与 $J_{-\nu}$；对整数 $n$，$J_{-n}=(-1)^nJ_n$，需取第二类解 $Y_n$（Neumann 函数），它在原点对数发散。$J_\nu$ 的级数为

$$
J_\nu(x)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\left(\frac x2\right)^{2k+\nu}.
$$

整数阶的生成函数与递推：

$$
e^{\frac x2(t-1/t)}=\sum_{n=-\infty}^{\infty}J_n(x)t^n,
\qquad J_{n-1}+J_{n+1}=\frac{2n}{x}J_n,
\qquad J_{n-1}-J_{n+1}=2J_n'.
$$

第三个关系分别对应 $e^{i n\phi}$ 的 Jacobi–Anger 展开 $e^{iz\sin\phi}=\sum_nJ_n(z)e^{in\phi}$（波导/散射中常用）。$J_n$ 在实数轴上是振荡的，相邻零点交错；$n>0$ 时 $J_n$ 在 $x=0$ 附近从 0 上升，首个零点随 $n$ 增大而增大。小 $x$ 渐近 $J_\nu(x)\sim(x/2)^\nu/\Gamma(\nu+1)$（$\nu>-1$）；大 $x$ 渐近

$$
J_\nu(x)\sim\sqrt{\frac{2}{\pi x}}\cos\left(x-\frac{\nu\pi}{2}-\frac{\pi}{4}\right),
$$

$Y_\nu$ 类似但用 $\sin$。Hankel 函数 $H_\nu^{(1)}=J_\nu+iY_\nu$、$H_\nu^{(2)}=J_\nu-iY_\nu$ 在大 $x$ 分别像 $e^{+ix}/x^{1/2}$、$e^{-ix}/x^{1/2}$，是出射/入射柱波；时间因子约定 $e^{-i\omega t}$ 时出射波应取 $H^{(1)}$。热方程或波动方程的圆柱域用 $J_\nu$ 满足原点正则性、$H$ 满足无穷远辐射条件，选哪个取决于区域和边界。

### 4. Bessel 的正交性、展开与修正函数

对参数 $\nu>-1$，在 $[0,a]$ 上 $\mathcal L_vR=-\frac1r(rR')'+\frac{\nu^2}{r^2}R=k^2R$，权重为 $r$。若 $ka$ 是 $J_\nu$ 的零点 $j_{\nu,m}$ 或 $J_\nu'$ 的零点（对应 Dirichlet 或 Neumann 边界），则

$$
\int_0^a rJ_\nu\!\left(\frac{j_{\nu,m}r}{a}\right)
J_\nu\!\left(\frac{j_{\nu,n}r}{a}\right)dr
=\frac{a^2}{2}J_{\nu+1}(j_{\nu,m})^2\delta_{mn}.
$$

$J_\nu$ 的本征值问题在 $r=0$ 是奇异的（$p=r\to0$），但只要 $\nu\ge0$ 且选 $J_\nu$（有界），边界 $r=0$ 是"自然/正则"的，无需另加条件；$Y_\nu$ 因发散被排除。于是任意足够光滑的径向函数可展开为 Fourier–Bessel 级数 $f(r)=\sum_mc_mJ_\nu(j_{\nu,m}r/a)$，系数用上式求。圆膜的 Dirichlet 本征值 $\lambda_{mn}$ 满足 $k_{mn}=j_{\nu,m}/a$，对 $\cos n\theta$、$\sin n\theta$ 各有两种简并（$n>0$）；热方程的衰减率 $Dk^2$，波方程频率 $ck$。这与矩形的 $\sin\sin$ 本征基完全平行：都是 Sturm–Liouville 完备正交基，差别只是 Bessel 零点不是等间距的。

**修正 Bessel 函数。** 把 $x\to ix$ 或方程变为 $x^2R''+xR'-(x^2+\nu^2)R=0$，解为 $I_\nu(x)$（在原点正则、增长）与 $K_\nu(x)$（在原点发散、衰减）；$I_n$ 有生成函数 $e^{(x/2)(t+1/t)}$。它们出现在扩散/热传导稳态（$e^{-r/a}$ 形式）、圆管中的瞬态、以及具有指数势的量子问题（如 Morse 势）。大 $x$ 渐近 $I_\nu\sim e^x/\sqrt{2\pi x}$、$K_\nu\sim\sqrt{\pi/(2x)}e^{-x}$；$K_\nu$ 的指数衰减与 Kramers–Kronig/色散关系和 WKB 的转角问题相连。

**球 Bessel 函数。** 三维径向方程用 $u(r)=rR(r)$ 改写后为 $u''+[k^2-l(l+1)/r^2]u=0$；解为球 Bessel $j_l(kr)=\sqrt{\frac{\pi}{2kr}}J_{l+1/2}(kr)$ 与 $y_l$。$l=0$ 时 $j_0(kr)=\frac{\sin kr}{kr}$、$y_0(kr)=-\frac{\cos kr}{kr}$，其余由递推得到。$j_l$ 在原点正则且 $j_l(z)\sim z^l/(2l+1)!!$；$y_l$ 在原点发散。球面波展开用球 Hankel $h_l^{(1,2)}$。它们用于球形势散射的分波展开、球形势阱、点源的多极展开等。

### 5. 其他特殊函数与 Gamma 函数

Gamma 函数 $\Gamma(z)=\int_0^\infty t^{z-1}e^{-t}dt$（$\operatorname{Re}z>0$，然后解析延拓）满足 $\Gamma(z+1)=z\Gamma(z)$、$\Gamma(n+1)=n!$、反射公式 $\Gamma(z)\Gamma(1-z)=\pi/\sin\pi z$；Legendre 多项式的归一化和 Bessel 系数中反复出现它。Beta 函数 $B(a,b)=\Gamma(a)\Gamma(b)/\Gamma(a+b)$ 与 $B(a,b)=\int_0^1t^{a-1}(1-t)^{b-1}dt$ 对估计积分有用。其他正交多项式族各对应一种 SL 方程：

- Hermite $H_n$：权 $e^{-x^2}$，区间 $(-\infty,\infty)$，方程 $H_n''-2xH_n'+2nH_n=0$，生成函数 $e^{2xt-t^2}$；量子谐振子波函数 $\psi_n\propto H_n(\sqrt{m\omega/\hbar}\,x)e^{-m\omega x^2/(2\hbar)}$。
- Laguerre $L_n^{(\alpha)}$：权 $x^\alpha e^{-x}$，区间 $(0,\infty)$；氢原子径向波函数与连带 Laguerre 有关，主量子数决定径向节点数。
- Chebyshev $T_n$：权 $(1-x^2)^{-1/2}$，$T_n(\cos\theta)=\cos n\theta$；用于数值逼近与谱方法。
- Jacobi/Gegenbauer：更一般的权 $(1-x)^\alpha(1+x)^\beta$，Legendre 是 $\alpha=\beta=0$ 的特殊情形。

超几何函数 $_2F_1$ 把这些族统一为参数的特殊值；这是特殊函数分类的近代框架，但本节点只需要把握：正交多项式、Bessel 都是特定 SL 方程的解族，其正交权来自方程的 $w$，完备性来自 SL 理论；数值上查表或用递推/渐近要检查参数范围。

### 6. 物理应用与展开策略

**多极展开。** 由生成函数和加法公式，位于 $\mathbf r'$ 的点电荷在 $\mathbf r$（$r>r'$）的势为

$$
\frac{1}{|\mathbf r-\mathbf r'|}
=\sum_{l=0}^\infty\frac{r'^l}{r^{l+1}}P_l(\cos\gamma)
=\sum_{l=0}^\infty\frac{4\pi}{2l+1}\frac{r'^l}{r^{l+1}}
\sum_{m=-l}^lY_{lm}(\hat r)Y_{lm}^*(\hat r').
$$

由此定义电多极矩 $q_{lm}=\int\rho(\mathbf r')r'^lY_{lm}^*(\hat r')d^3r'$ 与 $l$ 阶多极势。轴对称体系只留 $m=0$，即 $P_l(\cos\theta)$ 展开；这是为什么偶极、四极场写作 $P_1,P_2$ 等。对称性会使许多多极矩消失（例如中心对称体系的奇 $l$ 矩为零）。展开要求源在半径 $r'$ 的球内、场点在球外，且球内无其他奇性。

**球/圆柱边值问题。** 接地导体球外点电荷用镜像法，或把边界电势展开为 Legendre 级数、通解取 $(r'^l/r^{l+1})(r>a)$ 型，匹配系数；球内 Dirichlet 问题取 $r^lP_l(\cos\theta)$，给出 $u=\sum c_l(r/a)^lP_l$，$c_l$ 由边界电势的 Legendre 系数确定。圆柱问题：内部调和函数取 $r^n\cos n\phi$ 或 $r^n\sin n\phi$，圆管内热传导用 $J_n$ 的径向本征基；波导的截止频率由 $J_m$ 或 $J_m'$ 的零点给出，这决定了 TE/TM 模的分类。边界条件类型（Dirichlet/Neumann）决定用 $J_m$ 的零点还是其导数零点，半径 $a$ 与截止波数的关系 $k_c=j_{m,n}/a$。

**选择本征基的通用逻辑。** 对同一几何，要看边界条件是否与坐标面重合：矩形→三角；圆盘/圆柱→$J_m+Y_m$（内部取 $J_m$）；球→$P_l$ 与 $Y_{lm}$；全空间→球 Bessel/Hankel 与平面波展开。展开系数由正交性投影得到，对非齐次源/边值逐项匹配。若问题有源，还要注意 Green 函数与这些展开的关系：$G$ 的本征展开就是特殊函数双线性级数，这就是"特殊函数、分离变量、Green 函数"三者的共同骨架。数值计算中，特殊函数的递推在远离零点区间可能不稳定（向前/向后递推选择相反），大阶数用渐近或数值库；归一化约定（Legendre 的 $(-1)^m$、球谐的 $\sqrt{}$ 因子）必须与所用公式一致，否则系数差一个常数。

## 关键推导与直觉

**生成函数如何产生递推和正交性。** 记 $g(x,t)=(1-2xt+t^2)^{-1/2}$。两边对 $t$ 求导：$(x-t)g=(1-2xt+t^2)\partial_tg$ 给出 $(l+1)P_{l+1}=(2l+1)xP_l-lP_{l-1}$；对 $x$ 求导给出 $P_l'$ 的关系。把 $g(x,t)$ 和 $g(x,s)$ 在 $[-1,1]$ 上积分，可用变量替换/直接计算得到 $\int P_lP_{l'}dx=\frac{2}{2l+1}\delta$：$\int_{-1}^1\frac{dx}{\sqrt{(1-2xt+t^2)(1-2xs+s^2)}}$ 可通过 $\int_{-1}^1 P_l(x)P_{l'}(x)dx$ 的生成函数核对。更简洁的证明用 Rodrigues 公式分部积分。生成函数的物理意义是球坐标系中的 $1/r$ 展开，因此"电荷的 Legendre 展开"与"函数的 Legendre 展开"是同一件事。因为 $P_l$ 是 $L^2$ 完备基，任意足够好的函数可用 $P_l$ 叠加；Fourier–Legendre 系数可由正交性直接投影，不需要解奇异积分方程。

**为什么 Bessel 的权是 $r$。** 径向算子写成自伴形式 $-\frac1r(rR')'+\frac{\nu^2}{r^2}R$，与 SL 的标准形式 $\frac1w[-(pR')'+qR]$ 比较得 $w(r)=r$、$p=r$。正交关系 $\int_0^a rJ_\nu(k_mr)J_\nu(k_nr)dr=0$（$m\ne n$）来自 Lagrange 恒等式；其归一化积分可以通过积分恒等式 $\int rJ_\nu^2dr=\frac{r^2}{2}[J_\nu^2-J_{\nu-1}J_{\nu+1}]$，在 $J_\nu$ 零点处 $J_{\nu-1}=-J_{\nu+1}=-J_\nu'$，得到 $\frac{a^2}{2}J_{\nu+1}(ka)^2$。这个归一化因子看起来复杂，但它保证每个模态的系数公式正确；用 Bessel 展开拟合圆盘温度时，如果不带权 $r$，系数会错。物理上 $w=r$ 来自极坐标面积元 $rdrd\phi$。

**零点的物理意义。** $J_\nu(k a)$ 的零点对应边界上 Dirichlet 条件为零，$k a$ 越大，径向节点越多。第一零点 $j_{0,1}\approx2.4048$、$j_{1,1}\approx3.8317$，所以基模频率由 $j_{0,1}c/a$ 决定，且圆膜基模没有内部节圆；下一模态是 $m=1$ 的 $j_{1,1}$（有一条节点直径）或 $m=0$ 的 $j_{0,2}\approx5.5201$（一条节圆）。这个排序是几何与方程共同决定的物理结论，不靠记忆：看零点表并注意 Dirichlet 边界选 $J_m$ 零点。对大阶 $n$，零点约满足 $j_{\nu,n}\approx(\nu+\frac12+\frac32n-\frac14)\pi$ 量级（不同文献有不同修正），首个零点 $j_{\nu,1}$ 随 $\nu$ 增大而增大，这也解释了高角向模的截止频率更高。

## 常见误区

- **$P_l$ 与 $Q_l$ 都可以在球内使用** → $Q_l$ 在 $\theta=0,\pi$ 发散，有限球内必须取 $P_l$；球外/全空间才可能用到 $Q$ 或第二解，且需匹配边界/辐射条件。
- **Legendre 多项式是普通幂函数而不是正交基** → 它们在 $[-1,1]$ 上带权 1 正交且完备；任意函数（在合适条件下）可展开为 Legendre 级数，系数由 $\frac{2l+1}{2}\int fP_l$ 给出。
- **Bessel 函数的正交性与 Legendre 一样不带权** → 权是 $r$；在 $[0,a]$ 上的归一化因子是 $\frac{a^2}{2}J_{\nu+1}(j_{\nu,m})^2$；边界类型不同（$J_\nu$ 零点 vs $J_\nu'$ 零点）归一化公式也变。
- **$J_{-n}$ 与 $J_n$ 线性无关，因此可以直接作第二解** → 整数阶 $J_{-n}=(-1)^nJ_n$，不独立；需要 $Y_n$，它在 $r=0$ 有对数/负幂奇异，圆盘内部不能用，但外部/环形区域可用。
- **$J_\nu$ 的零点与 $J_\nu'$ 的零点同一个** → 它们是不同的数列；Dirichlet（值为零）和 Neumann（导数为零）边界条件选不同的根，圆膜振动、热传导和各向同性加热要分别对待。
- **大 $x$ 渐近 $J_\nu\propto\sqrt{2/(\pi x)}\cos(\dots)$ 对 $x$ 很小也适用** → 渐近只在 $x\gg|\nu|$ 时好；小 $x$ 用 $J_\nu\sim(x/2)^\nu/\Gamma(\nu+1)$，中点两者的过渡区需要更多项或数值计算。
- **球谐函数的 $m$ 可以为任意实数** → 单值性 $e^{2\pi im}=1$ 要求 $m$ 整数，且 $\theta$ 端点正则要求 $l$ 整数、$|m|\le l$；这些是边界/拓扑条件，不是定义假设。

## 自查问题

1. 由 Legendre 方程说明 $l$ 为什么必须是非负整数；在 $\theta=0,\pi$ 有界的解如何筛选？（见习题 #1）
2. 计算 $P_2$ 并验证其正交关系；$P_l$ 的 Rodrigues 公式如何给出生成函数？（见习题 #2）
3. 圆膜 Dirichlet 本征频率由哪个方程/零点决定？与 Neumann 边界有何不同？（见习题 #3）
4. 用 $J_0$ 展开 $f(r)=1$（或给定边界温度）在 $0\le r\le a$ 上，系数如何由归一化积分得到？（见习题 #4）
5. 多极展开中 $r$ 和 $r'$ 的幂次如何确定？对称性如何让多极矩消失？（见习题 #5）
