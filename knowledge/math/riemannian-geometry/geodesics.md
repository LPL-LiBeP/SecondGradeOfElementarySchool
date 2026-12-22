---
id: math/riemannian-geometry/geodesics
title: 测地线与指数映射
subject: math
course: 黎曼几何
courseSlug: riemannian-geometry
order: 2
difficulty: 4
prerequisites: [math/riemannian-geometry/metric-connection]
related: []
tags: [测地线, 指数映射, 完备性, Hopf-Rinow]
---

# 测地线与指数映射

## 定位

有了 Levi-Civita 联络，"加速度为零"的曲线即测地线：它们局部上是两点间最短的曲线，其方程由联络系数决定。指数映射把切空间的原点附近"摊开"到流形上，是构造法坐标、研究曲率与共轭点的基本工具。本节点解决三个问题：测地线由什么方程刻画、指数映射局部有多少性质、以及测地线能否延伸到全实轴（完备性）与整体结构的关系。

## 知识清单

- 测地线的定义与局部坐标方程；
- 能量泛函与长度泛函的第一变分，测地线的变分刻画；
- 测地线的局部存在唯一性与极大延拓；
- 指数映射、法坐标与 Gauss 引理；
- 度量完备、测地完备与 Hopf–Rinow 定理；
- 最短测地线、割迹的初步概念；
- 常曲率空间（球面、欧氏空间、双曲空间）的测地线。

## 核心内容

### 1. 测地线及其方程

称曲线 $\gamma$ 为测地线（geodesic），若 $\nabla_{\dot\gamma}\dot\gamma=0$，即其切向量沿自身平行移动。在局部坐标下设 $\gamma=(\gamma^1,\dots,\gamma^n)$，代入联络表达式得

$$\ddot\gamma^k+\Gamma^k_{ij}(\gamma)\,\dot\gamma^i\dot\gamma^j=0,\qquad k=1,\dots,n.$$

这是二阶拟线性常微分方程组，满足局部 Lipschitz 条件，故给定初始位置 $p$ 与初始速度 $v\in T_pM$ 后存在唯一解。测地线的速度大小

$$g(\dot\gamma,\dot\gamma)=\text{常数},$$

因此可选取弧长参数；常值曲线也是测地线。由 Lebesgue 覆盖可逐段延拓，得到极大测地线定义区间 $I$，其端点处曲线"跑出"流形或速度无界。

### 2. 第一变分：测地线是能量泛函的临界点

设 $H:(-\varepsilon,\varepsilon)\times[0,1]\to M$ 是固定端点的变分，曲线族 $\gamma_s(t)=H(s,t)$，变分场 $V(t)=\partial_s H(0,t)$ 满足 $V(0)=V(1)=0$。若 $\gamma=\gamma_0$ 为测地线，则能量的第一变分为

$$\left.\frac{d}{ds}\right|_{s=0}E(\gamma_s)=\left[\langle V,\dot\gamma\rangle\right]_0^1-\int_0^1\langle V,\nabla_{\dot\gamma}\dot\gamma\rangle\,dt.$$

端点固定时边界项消失，因此 $E'(0)=0$ 对一切变分成立当且仅当 $\nabla_{\dot\gamma}\dot\gamma=0$。对弧长参数化的测地线，长度泛函的第一变分同理，临界点给出同一条方程（但长度泛函允许任意参数化）。

**要点：** 能量泛函在固定端点下的一阶变分直接给出测地线方程；它的二阶变分还控制最短性（见 Jacobi 场节点）。长度泛函只依赖曲线像，能量还依赖参数化速度，这正是二者性质不同的原因。

### 3. 指数映射与法坐标

定义指数映射 $\exp_p:\mathcal D_p\to M$，其中

$$\mathcal D_p=\{v\in T_pM:\ \text{以 }p\text{ 为起点、初速 }v\text{ 的测地线可延拓到 }t=1\},\qquad \exp_p(v)=\gamma_v(1).$$

由方程的解对初值光滑依赖，$\mathcal D_p$ 是 $0$ 附近的星形开集，$\exp_p$ 光滑。直接求导得

$$d\exp_p|_0=\mathrm{id}_{T_pM},$$

故存在 $r>0$ 使 $\exp_p:B_r(0)\to M$ 是到测地球的微分同胚。其逆给出 $p$ 附近的**法坐标**，此时 $g_{ij}(0)=\delta_{ij}$、$\Gamma^k_{ij}(0)=0$，且 $g_{ij}(x)=\delta_{ij}+O(|x|^2)$。一般不存在使 $g_{ij}\equiv\delta_{ij}$ 的坐标，除非流形局部平坦。

### 4. Gauss 引理

对 $v\in\mathcal D_p$ 与任意 $w\in T_pM$，有 Gauss 引理

$$\left\langle d\exp_p|_v(w),\,d\exp_p|_v(v)\right\rangle=\langle w,v\rangle.$$

几何上，$\exp_p$ 把过原点的直线映为测地线，把以原点为中心的球面映为球面；Gauss 引理说**径向测地线与这些球面正交**。在测地极坐标 $(r,\omega)$ 中，度量写成

$$g=dr^2+g_r,\qquad g_r=\sum_{a,b}g_{ab}(r,\omega)\,d\omega^a d\omega^b,$$

其中没有 $dr\,d\omega^a$ 的交叉项。推论：足够小的测地球是凸的（任意两点由唯一极小测地线连接），且 $\exp_p$ 是到该球的微分同胚。

### 5. 完备性与 Hopf–Rinow 定理

称 $(M,g)$ **度量完备**，若每个 Cauchy 序列收敛；称其**测地完备**，若每条测地线都可延拓到 $\mathbb R$ 上。

**定理（Hopf–Rinow）** 对连通黎曼流形，下列条件等价：

1. 度量完备；
2. 测地完备；
3. 每个闭有界子集是紧集；
4. 存在某点 $p$ 使 $\exp_p$ 在整个 $T_pM$ 上有定义（事实上对一切点成立）。

并且在此情形下，任意两点间都存在一条长度等于其距离的最短测地线。

证明要点：若测地线在有限时间"卡住"，则其极限点附近可解初值问题，从而可以继续延拓，这给出（1）与（2）之间的联系；用有向切向量球面的紧性、Gauss 引理与测地线长度的一致估计，可把"由最短测地线可达的点集"证成既开又闭，从而得到连通流形上的全局可达性；再配合距离的局部估计得到有界闭集紧性与任意两点间的极小测地线。紧致流形自动完备；$\mathbb R^n\setminus\{0\}$ 与欧氏度量下的开球则不完备。

### 6. 最短性与割迹（初步）

由 Gauss 引理，连接 $p$ 与 $\exp_p(v)$ 的径向测地线在 $|v|$ 足够小时是最短的。最短性一旦在某点之后失效，该点称为割点（cut point），全体割点构成割迹 $\mathrm{Cut}(p)$。割迹可能由两种机制产生：指数映射微分退化的**共轭点**，或存在两条等长的极小测地线。距离函数在 $M\setminus(\{p\}\cup\mathrm{Cut}(p))$ 上光滑；最早出现割点的距离称为单射半径。球面上北极的割迹与共轭点重合，即南极；平坦环面上没有共轭点，但割迹非空；圆柱面上割迹是一条与母线相对的直线。割点与共轭点的精确区分将在后续节点展开。

## 关键推导与直觉

**第一变分公式。** 令 $T(t)=\dot\gamma_0(t)$，$V(t)=\partial_s H(0,t)$。因 $[\partial_s,\partial_t]=0$ 且度量相容，

$$\frac{d}{ds}\frac12 g(T,T)=g(\nabla_s T,T)=g(\nabla_t V,T).$$

对 $t$ 积分并在 $[0,1]$ 上分部积分，利用 $\nabla_t T=\nabla_{\dot\gamma}\dot\gamma$，即得第一变分公式。边界项对应端点处的"动量"，端点固定时它为零。

**Gauss 引理的证明思路。** 令 $v(t)$ 是 $T_pM$ 中长度恒为 1 的曲线，考虑 $H(r,t)=\exp_p(r v(t))$，并记 $\partial_r=H_*(\partial_r)$、$\partial_t=H_*(\partial_t)$。因 $r$ 方向是测地线，$\nabla_{\partial_r}\partial_r=0$；因 $[\partial_r,\partial_t]=0$，有 $\nabla_{\partial_r}\partial_t=\nabla_{\partial_t}\partial_r$。于是

$$\partial_r\langle\partial_r,\partial_t\rangle=\langle\nabla_{\partial_r}\partial_r,\partial_t\rangle+\langle\partial_r,\nabla_{\partial_r}\partial_t\rangle=\tfrac12\partial_t|\partial_r|^2=0.$$

而 $r=0$ 时 $\partial_t=0$，故该内积恒为 $0$。再由 $v(t)$ 变化方向的线性性拼出一般 $w$，即得 Gauss 引理。

**Hopf–Rinow 的直觉。** 局部来看，指数映射把切空间小球映成测地球；整体上它可能"折叠"（例如球面上所有过北极的测地线都在南极汇合）。Hopf–Rinow 说明完备性恰好排除了"测地线跑到无穷远但有限时间内停下"的怪现象，从而保证了从任一点出发的任意方向都能以任意长的时间行走。

## 常见误区

- **误区：** 测地线总是全局最短曲线。**正解：** 只在局部（Gauss 引理意义下）最短；球面上超过半圈的大圆弧不再最短。反过来，最短曲线必是测地线（在弧长参数下）。
- **误区：** 指数映射在整个切空间上都是局部微分同胚。**正解：** 只在原点附近成立；在共轭点处 $d\exp_p$ 退化，且 $\exp_p$ 全局一般不是单射（如球面）。
- **误区：** 完备等价于紧致。**正解：** 完备流形可以是无限体积的（如 $\mathbb R^n$）；紧致性推出完备，但反之不然。
- **误区：** 在法坐标下 $g_{ij}$ 恒等于 $\delta_{ij}$。**正解：** 仅在原点处等于 $\delta_{ij}$，且只有到二阶才有 $g_{ij}=\delta_{ij}+O(|x|^2)$；二阶项正编码曲率。
- **误区：** 完备流形上任意两点间的最短测地线唯一。**正解：** 唯一性需要额外条件（例如 $K\le 0$ 且单连通时由 Cartan–Hadamard 保证）；球面上对径点之间就有无穷多条等长最短测地线。
- **误区：** 指数映射在整个 $T_pM$ 上总是有定义的。**正解：** 对不完备流形，其定义域 $\mathcal D_p$ 可能只是原点的真邻域；"定义在整个切空间"是测地完备的内容之一。

## 自查问题

1. 从第一变分公式出发，说明测地线方程为什么是 $\nabla_{\dot\gamma}\dot\gamma=0$。
2. 指数映射在原点处的微分是什么？怎样由此说明它是局部微分同胚？
3. 用 Gauss 引理说明测地极坐标中为什么没有 $dr\,d\omega$ 项。
4. Hopf–Rinow 定理的四个条件分别是什么意思？其中哪一个最方便验证？
5. 举出割迹非空但没有共轭点的例子，并说明二者区别。

以上问题的详细解答与相关练习见 `math/riemannian-geometry/geodesics` 的习题。
