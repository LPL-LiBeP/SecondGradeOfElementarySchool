---
id: physics/general-relativity/tensor-calculus
title: 张量与黎曼几何基础
subject: physics
course: 广义相对论
courseSlug: general-relativity
order: 2
difficulty: 4
prerequisites: [physics/general-relativity/equivalence-principle, math/differential-geometry/curvature]
related: []
tags: [张量, 度规, Christoffel符号, 曲率张量]
---

# 张量与黎曼几何基础

## 定位

等效原理把引力归因于时空几何，但要把这一思想写成方程，必须使用“不依赖坐标”的语言。本节点给出广义相对论所需的张量分析与黎曼几何：度规度量长度与时间，联络定义平行移动与协变导数，黎曼张量刻画无法被坐标消去的曲率。它们是下一节点 Einstein 场方程的直接工具。

## 知识清单

- 流形、切空间、矢量与对偶矢量的坐标变换
- $(p,q)$ 型张量、缩并、对称性与反对称性
- 度规张量、号差、升降指标、线元与原时
- 仿射联络、Christoffel 符号、挠率
- 协变导数、平行移动、协变导数的莱布尼茨法则
- Levi-Civita 联络的公式：度规兼容且无挠
- 测地线方程、仿射参数、原时
- 黎曼曲率张量：协变导数对易子、几何意义
- 对称性、独立分量数、Ricci 张量与 Ricci 标量
- Einstein 张量、收缩的 Bianchi 恒等式
- 局部平直坐标、潮汐力与测地线偏离方程
- Killing 矢量与时空对称性的初步概念

## 核心内容

### 1. 流形、矢量与张量

在广义相对论中，时空是一个四维流形 $M$，其上每一点都可放一个局域坐标 $x^\mu$。标量是坐标变换下的不变量；逆变矢量（如 $\mathrm dx^\mu/\mathrm d\tau$）的变换为

$$
V'^\mu=\frac{\partial x'^\mu}{\partial x^\nu}V^\nu,
\qquad
\omega'_\mu=\frac{\partial x^\nu}{\partial x'^\mu}\omega_\nu .
$$

后一式定义协变矢量（对偶矢量、1-形式）。一般 $(p,q)$ 型张量在每个指标上按相应的雅可比矩阵变换。这种“每个上指标乘正变换、每个下指标乘逆变换”的构造保证了缩并 $V^\mu\omega_\mu$ 是不变量。张量方程在任意坐标变换下保持形式，这是坐标无关性的数学表达。

同一个几何对象可以用不同坐标分量描述，比如二维平面上的速度在直角坐标下是 $(v_x,v_y)$，在极坐标下是 $(v^r,v^\theta)$。张量变换律告诉我们这些分量如何互换，而不是告诉我们“速度本身随坐标而变”。特别地，单个偏导数 $\partial_\mu V^\nu$ 不是张量：在变换后会出现 $\partial^2x'/\partial x\partial x$ 的额外项，这正是需要引入联络的根源。

### 2. 度规：长度、时间与因果结构

度规 $g_{\mu\nu}$ 是对称、非退化的二阶协变张量，定义相邻两点的线元

$$
\mathrm ds^2=g_{\mu\nu}(x)\,\mathrm dx^\mu\mathrm dx^\nu .
$$

本文采用号差 $(-,+,+,+)$。类时曲线 $\mathrm ds^2<0$，其原时为

$$
\mathrm d\tau=\frac{1}{c}\sqrt{-g_{\mu\nu}\mathrm dx^\mu\mathrm dx^\nu}.
$$

类光曲线 $\mathrm ds^2=0$ 定义光锥，从而决定因果结构。度规及其逆 $g^{\mu\nu}$（满足 $g^{\mu\nu}g_{\nu\rho}=\delta^\mu{}_\rho$）用于升降指标：

$$
V_\mu=g_{\mu\nu}V^\nu,\qquad T^{\mu\nu}=g^{\mu\rho}g^{\nu\sigma}T_{\rho\sigma}.
$$

度规不是普通的“坐标格点背景”：它是动力学的未知场，其弯曲程度由物质分布决定。平坦的 Minkowski 度规 $\eta_{\mu\nu}=\mathrm{diag}(-1,1,1,1)$ 只是真空、无引力时的一种特殊解。

### 3. 仿射联络与协变导数

为了比较不同点的矢量，需要一个联络。选定坐标后，联络的系数常写作 $\Gamma^\mu_{\nu\rho}$，对协变矢量与逆变矢量分别定义

$$
\nabla_\mu\omega_\nu=\partial_\mu\omega_\nu-\Gamma^\rho_{\mu\nu}\omega_\rho,
\qquad
\nabla_\mu V^\nu=\partial_\mu V^\nu+\Gamma^\nu_{\mu\rho}V^\rho .
$$

协变导数满足莱布尼茨法则、对缩并可交换、对常数张量（如 $\delta^\mu{}_\nu$）为零。沿曲线 $x^\mu(\lambda)$ 的平行移动要求 $u^\mu\nabla_\mu V^\nu=0$，其中 $u^\mu=\mathrm dx^\mu/\mathrm d\lambda$。

$\Gamma^\mu_{\nu\rho}$ **不是张量**。它的变换包括一个“齐次部分”与一个由坐标变换二阶导数构成的不齐次项；因此可以在一组坐标中令它为零，而这并不代表没有引力。广义相对论中采用唯一由度规决定的 **Levi-Civita 联络**：它满足无挠

$$
\Gamma^\mu_{\nu\rho}=\Gamma^\mu_{\rho\nu}
$$

以及度规兼容

$$
\nabla_\rho g_{\mu\nu}=0 .
$$

这两条条件把联络完全确定。把度规兼容条件写出并轮换指标，可解出

$$
\Gamma^\lambda_{\mu\nu}
=\frac12 g^{\lambda\rho}
\left(\partial_\mu g_{\nu\rho}+\partial_\nu g_{\mu\rho}-\partial_\rho g_{\mu\nu}\right).
$$

这一公式说明：度规及其一阶导数决定联络，因而决定自由落体的轨迹；度规的二阶导数才进入曲率。若存在挠率，或允许非度规兼容的联络，就会得到别的引力理论（如 Palatini 或 Einstein–Cartan 型），但那不是本文的广义相对论。

### 4. 测地线：为什么自由粒子走“最直的路”

仿射参数化曲线 $x^\mu(\lambda)$ 若其切矢自身平行移动，则称为测地线：

$$
u^\mu\nabla_\mu u^\nu=0
\quad\Longleftrightarrow\quad
\frac{\mathrm d^2x^\nu}{\mathrm d\lambda^2}
+\Gamma^\nu_{\mu\rho}\frac{\mathrm dx^\mu}{\mathrm d\lambda}\frac{\mathrm dx^\rho}{\mathrm d\lambda}=0 .
$$

对类时曲线，原时 $\tau$ 是自然的仿射参数；对类光曲线没有原时，仍可选仿射参数（例如能量归一化）。测地线在几何上是“尽可能直”的世界线；类时测地线还使两点间的原时取极值（通常为极大）。

在局部惯性系里 $\Gamma=0$，测地线方程退化为 $\mathrm d^2x^\mu/\mathrm d\tau^2=0$：这正是“局部没有引力”的数学表述。换到另一组坐标（例如地面上静止的坐标）时，$\Gamma$ 不为零，但方程仍是同一个几何条件的坐标表达。

### 5. 黎曼曲率：平行移动的可积性

考虑一个矢量沿无穷小闭合回路平行移动，回到起点时它未必回到原值。这个“不可积性”由黎曼张量刻画：

$$
[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma .
$$

展开协变导数可得

$$
R^\rho{}_{\sigma\mu\nu}
=\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}
+\Gamma^\rho_{\mu\lambda}\Gamma^\lambda_{\nu\sigma}
-\Gamma^\rho_{\nu\lambda}\Gamma^\lambda_{\mu\sigma}.
$$

它只含联络的一阶导数与二次项，即度规的二阶导数。$R^\rho{}_{\sigma\mu\nu}$ 是 $(1,3)$ 型张量，而 $\Gamma$ 不是。这就是“曲率不能靠坐标选择消去”的精确含义：在任一点可取 $\Gamma=0$（局部平直坐标），但不能同时令 $R^\rho{}_{\sigma\mu\nu}=0$，除非时空本就平坦。

缩并黎曼张量得到 Ricci 张量与曲率标量：

$$
R_{\sigma\nu}=R^\rho{}_{\sigma\rho\nu},\qquad R=g^{\sigma\nu}R_{\sigma\nu}.
$$

Ricci 张量对称；在四维，黎曼张量有 20 个独立分量（10 个来自 Ricci，另 10 个由无迹的 Weyl 张量描述）。Weyl 张量是共形曲率，不代表局部物质源，但描述潮汐与引力波传播的自由自由度。

### 6. 对称性与 Bianchi 恒等式

黎曼张量满足

$$
R_{\mu\nu\rho\sigma}=-R_{\nu\mu\rho\sigma}=-R_{\mu\nu\sigma\rho}=R_{\rho\sigma\mu\nu},
\qquad R_{\mu[\nu\rho\sigma]}=0 .
$$

这些对称性加上 Bianchi 恒等式

$$
\nabla_{[\lambda}R^\rho{}_{\sigma|\mu\nu]}=0
$$

保证了曲率不是任意的 256 分量数组，而只有 20 个独立分量。对第二 Bianchi 恒等式作两次缩并，得到

$$
\nabla^\mu\left(R_{\mu\nu}-\frac12 Rg_{\mu\nu}\right)=0 .
$$

因此 Einstein 张量

$$
G_{\mu\nu}\equiv R_{\mu\nu}-\frac12 R g_{\mu\nu}
$$

自动满足 $\nabla^\mu G_{\mu\nu}=0$。这一点是下一节点建立场方程的关键：若场方程把 $G_{\mu\nu}$ 与物质的能量动量张量 $T_{\mu\nu}$ 联系起来，则物质的协变守恒 $\nabla^\mu T_{\mu\nu}=0$ 与几何恒等式相容。

最后，Killing 矢量 $\xi^\mu$ 满足

$$
\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu=0,
$$

它生成时间平移、空间转动等时空对称性，对应的守恒量（如能量、角动量）是广义相对论中能量定义困难的一个反映。球对称静态时空有两类 Killing 矢量；Friedmann 宇宙则有空间平移、转动与时间平移的组合对称性。

## 关键推导与直觉

### 从度规兼容与无挠推出 Christoffel 符号

由 $\nabla_\alpha g_{\mu\nu}=0$：

$$
\partial_\alpha g_{\mu\nu}
=\Gamma^\lambda_{\alpha\mu}g_{\lambda\nu}+\Gamma^\lambda_{\alpha\nu}g_{\mu\lambda}.
$$

取 $(\alpha,\mu,\nu)=(\mu,\nu,\rho)$、$(\nu,\mu,\rho)$ 并相加减去 $(\rho,\mu,\nu)$，利用 $g$ 的对称性与 $\Gamma^\lambda_{\mu\nu}=\Gamma^\lambda_{\nu\mu}$：

$$
\partial_\mu g_{\nu\rho}+\partial_\nu g_{\mu\rho}-\partial_\rho g_{\mu\nu}
=2\Gamma^\lambda_{\mu\nu}g_{\lambda\rho}.
$$

乘以 $\frac12 g^{\rho\sigma}$ 即得公式。这个推导的关键不是代数，而是两点：联络由度规决定；没有挠率时，Christoffel 符号在低指标上对称。若挠率 $T^\lambda_{\mu\nu}\equiv\Gamma^\lambda_{\mu\nu}-\Gamma^\lambda_{\nu\mu}$ 不为零，右侧会多出与 $T$ 有关的项。

### 曲率为什么是潮汐

考虑两个相邻的测地线，偏离矢量 $\xi^\mu$ 很小。对测地线方程取变分，得测地线偏离方程

$$
\frac{D^2\xi^\mu}{D\tau^2}=-R^\mu{}_{\nu\rho\sigma}u^\nu\xi^\rho u^\sigma .
$$

在弱场、低速极限下，它化为牛顿潮汐方程：径向相对加速度 $\propto-2GM/r^3$、切向 $\propto+GM/r^3$。因此黎曼张量并非抽象符号，它直接度量一束自由粒子在引力场中相对加速度的不可消去部分。因为 $\Gamma$ 可以在一点被消去而 $R$ 不能，所以等效原理（局部无引力）与潮汐力（曲率的物理表现）能够同时成立。

### 局部平直坐标与“曲率有 20 个分量”

在四维中，度规的 10 个分量可以选 4 个坐标；在一点处，可选择 $g_{\mu\nu}=\eta_{\mu\nu}$ 并令 $\partial_\lambda g_{\mu\nu}=0$（局部惯性系），共 10+40 个条件，足以把坐标自由度外的纯规范部分消掉。但二阶导数 $40\times4=160$ 个分量不可能全为零；真正“坐标不变量”的自由度是黎曼张量的 20 个分量。这个简单的计数解释了为什么不能通过坐标选择把引力场在有限区域完全消去：曲率是二阶导数的组合，是“无法规范掉”的部分。

### Bianchi 恒等式与 Einstein 张量

第二 Bianchi 恒等式 $\nabla_{[\lambda}R^\rho{}_{\sigma|\mu\nu]}=0$ 缩并一次得 $\nabla^\mu R_{\mu\nu}=\frac12\nabla_\nu R$，再缩并一次就可写成 $\nabla^\mu G_{\mu\nu}=0$。反过来，这正是定义 $G_{\mu\nu}$ 的动机：要找一个由度规及二阶导数构成、对称、且散度为零的二阶张量来描述引力，Einstein 张量是最自然的选择（加上宇宙学常数项 $\Lambda g_{\mu\nu}$ 仍守恒）。因此 Bianchi 恒等式不是技术性注脚，而是 Einstein 场方程结构的核心约束。

## 常见误区

- 误区：Christoffel 符号是张量，因此若在某组坐标中为零，就说明没有引力的几何效应。 → 正解：$\Gamma$ 不是张量，变换中有非齐次项；可在一点选局域惯性系使 $\Gamma=0$，但黎曼曲率一般不为零。
- 误区：$\partial_\mu V^\nu$ 与 $\nabla_\mu V^\nu$ 一样是张量。 → 正解：只有协变导数才是张量；偏导数的变换多出二阶导数项，必须由联络项补偿。
- 误区：$\Gamma^\mu_{\nu\rho}$ 的低指标总是对称的。 → 正解：只有无挠（Levi-Civita）联络才对称；有挠理论中挠率张量不为零。广义相对论采用无挠联络。
- 误区：度规兼容 $\nabla g=0$ 与无挠是自动的。 → 正解：这是定义 Levi-Civita 联络的两条独立条件；没有它们，联络与度规不相容，平行移动不保持长度与夹角。
- 误区：黎曼张量零就是 $\Gamma$ 处处零。 → 正解：平坦时空总可以在局部选 $\Gamma=0$，但反之 $\Gamma$ 处处为零只在某些坐标系中成立；$R=0$ 才是内在平坦性的判据。
- 误区：四维黎曼张量有 $4^4=256$ 个独立分量。 → 正解：对称性把它降到 20 个独立分量；Ricci 占 10 个，Weyl 占 10 个。
- 误区：度规的 10 个分量都是物理的。 → 正解：4 个坐标自由度是规范自由度；广义相对论中真实的动力学自由度要在给出初值后看，真空引力波有两个偏振自由度。

## 自查问题

1. 写出一般张量的坐标变换律，并说明为什么偏导数 $\partial_\mu V^\nu$ 不是张量、协变导数却是。
2. 由度规兼容与无挠条件推导 Christoffel 符号的表达式，并指出每一步用到了哪个条件。
3. 为什么自由落体粒子走测地线？在局部惯性系里测地线方程是什么形式？
4. 黎曼张量如何由协变导数的对易子定义？它在四维有几个独立分量？
5. 由 Bianchi 恒等式证明 $\nabla^\mu G_{\mu\nu}=0$；这与物质能量动量守恒有什么关系？
6. 局部平直坐标可以同时令 $g_{\mu\nu}=\eta_{\mu\nu}$、$\Gamma^\mu_{\nu\rho}=0$ 吗？为什么不能同时令黎曼张量为零？

（答案与解析见对应习题：`physics/general-relativity/tensor-calculus#1` 等。）
