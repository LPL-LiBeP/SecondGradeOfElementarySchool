---
id: math/riemannian-geometry/metric-connection
title: 黎曼度量与 Levi-Civita 联络
subject: math
course: 黎曼几何
courseSlug: riemannian-geometry
order: 1
difficulty: 4
prerequisites: [math/manifolds/connections-curvature]
related: []
tags: [黎曼度量, Levi-Civita联络, 协变导数, 等距]
---

# 黎曼度量与 Levi-Civita 联络

## 定位

在光滑流形上"加一个度量"是黎曼几何的第一步：它让每个切空间成为欧氏空间，从而可以谈长度、角度与体积。与此同时，度量与"无挠"这两个条件恰好唯一确定一个仿射联络，即 Levi-Civita 联络，使沿曲线的平行移动成为可能。本节点承接微分流形中的联络与曲率，向下支撑测地线、曲率张量、Jacobi 场与比较定理，是全课程的技术地基。

## 知识清单

- 黎曼度量的定义（对称正定的 $(0,2)$ 张量场）与局部矩阵表示；
- 典型例子：欧氏空间、球面、双曲空间、乘积流形、拉回度量与共形度量；
- 曲线长度、能量、黎曼距离及其诱导的度量拓扑；
- 仿射联络、协变导数与平行移动；
- Levi-Civita 联络的存在唯一性（无挠 + 度量相容）；
- Koszul 公式与 Christoffel 符号；
- 等距、局部等距与正交标架下的结构方程（简要）。

## 核心内容

### 1. 黎曼度量

设 $M$ 是光滑流形。一个黎曼度量（Riemannian metric）是 $M$ 上一个对称、正定的 $(0,2)$ 张量场 $g$：对每点 $p$，$g_p:T_pM\times T_pM\to\mathbb R$ 是对称双线性型且正定。在局部坐标 $(x^1,\dots,x^n)$ 下，

$$g=g_{ij}\,dx^i\otimes dx^j,\qquad g_{ij}=g\!\left(\frac{\partial}{\partial x^i},\frac{\partial}{\partial x^j}\right),$$

$(g_{ij})$ 是逐点对称正定矩阵。曲线 $\gamma:[a,b]\to M$ 的长度与能量分别定义为

$$L(\gamma)=\int_a^b\sqrt{g(\dot\gamma,\dot\gamma)}\,dt,\qquad E(\gamma)=\frac12\int_a^b g(\dot\gamma,\dot\gamma)\,dt.$$

长度对重新参数化不变，能量则依赖速度的平方；弧长参数化下两者相差一个常数。由此定义黎曼距离

$$d(p,q)=\inf\{L(\gamma):\gamma(a)=p,\ \gamma(b)=q\},$$

它使 $M$ 成为度量空间，且诱导的拓扑与流形拓扑一致。

典型例子：$\mathbb R^n$ 取 $g_{ij}=\delta_{ij}$；$S^2$ 的圆形度量在球坐标下为 $d\theta^2+\sin^2\theta\,d\phi^2$；双曲平面可取上半平面模型 $\{(x,y):y>0\}$ 配 $g=y^{-2}(dx^2+dy^2)$；若 $F:N\to M$ 是浸入，则 $F^*g$ 给出 $N$ 上的拉回度量；共形变换把 $g$ 换成 $e^{2u}g$，保持角度但不保持长度。

### 2. 仿射联络、协变导数与平行移动

$M$ 上的仿射联络 $\nabla$ 是对 $(X,Y)\mapsto\nabla_XY$ 的映射，满足对 $X$ 的 $C^\infty$-线性、对 $Y$ 的莱布尼茨律 $\nabla_X(fY)=X(f)Y+f\nabla_XY$。其挠率为

$$T(X,Y)=\nabla_XY-\nabla_YX-[X,Y].$$

称 $\nabla$ 与度量 $g$ 相容，是指对任意光滑向量场 $X,Y,Z$ 有

$$X\,g(Y,Z)=g(\nabla_XY,Z)+g(Y,\nabla_XZ).$$

沿曲线 $\gamma$ 的平行移动由线性常微分方程 $\nabla_{\dot\gamma}V=0$ 定义。若 $\nabla$ 与 $g$ 相容，则平行移动保持内积，从而保持向量的长度与夹角；但它一般依赖路径，绕闭路平行移动所产生的变换构成和乐群（holonomy group），它是曲率的整体表现。

### 3. Levi-Civita 联络：存在唯一性

**定理（黎曼几何基本定理）** 每个黎曼流形 $(M,g)$ 上存在唯一一个与 $g$ 相容且无挠的仿射联络，称为 Levi-Civita 联络。

唯一性由两部分性质推出：两个候选联络之差 $A(X,Y)=\nabla^1_XY-\nabla^2_XY$ 满足 $A(X,Y)=A(Y,X)$ 与 $g(A(X,Y),Z)+g(Y,A(X,Z))=0$，逐一循环可得 $g(A(X,Y),Z)=-g(A(X,Y),Z)$，故 $A=0$。存在性由下面的 Koszul 公式给出。

**Koszul 公式：** 对任意光滑向量场 $X,Y,Z$，

$$2g(\nabla_XY,Z)=Xg(Y,Z)+Yg(X,Z)-Zg(X,Y)+g([X,Y],Z)-g([Y,Z],X)+g([Z,X],Y).$$

右端只含 $g$ 与向量场的括号，故由 $g$ 唯一决定。

在局部坐标下，记 $\nabla_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k$，取 $X=\partial_i$、$Y=\partial_j$、$Z=\partial_l$，括号为零，得 **Christoffel 符号**

$$\Gamma^k_{ij}=\frac12 g^{kl}\left(\partial_i g_{jl}+\partial_j g_{il}-\partial_l g_{ij}\right),$$

其中 $(g^{kl})$ 是 $(g_{ij})$ 的逆矩阵。由方程理论，在每点附近可选取法坐标使 $\Gamma^k_{ij}(0)=0$，且 $g_{ij}=\delta_{ij}+O(|x|^2)$。

### 4. 等距与正交标架（简述）

称 $F:(M,g)\to(N,h)$ 为（局部）等距，若 $F^*h=g$。等距保持长度、能量与距离，并把 Levi-Civita 联络、平行移动与曲率一并保持。局部上，正交余标架 $(\omega^i)$ 与联络形式 $(\omega^i_j)$ 满足结构方程

$$d\omega^i+\omega^i_j\wedge\omega^j=0,\qquad \Omega^i_j=d\omega^i_j+\omega^i_k\wedge\omega^k_j,$$

它们把 Cartan 的"活动标架法"与曲率联系起来，是计算具体曲率的便利工具。

## 关键推导与直觉

**唯一性为何成立。** 设 $\nabla^1,\nabla^2$ 都无挠且度量相容。令 $A=\nabla^1-\nabla^2$。无挠给出 $A(X,Y)=A(Y,X)$；度量相容相减给出 $g(A(X,Y),Z)+g(Y,A(X,Z))=0$。于是

$$g(A(X,Y),Z)=-g(Y,A(X,Z))=-g(Y,A(Z,X))=g(X,A(Z,Y))=g(X,A(Y,Z))=-g(Z,A(Y,X))=-g(A(X,Y),Z),$$

故 $A(X,Y)=0$。这段循环论证也解释了为什么"无挠"与"度量相容"缺一不可。

**Koszul 公式的来源。** 从 $g(\nabla_XY,Z)=Xg(Y,Z)-g(Y,\nabla_XZ)$ 出发，反复用无挠性把 $\nabla_XZ$ 换成 $\nabla_ZX$、再把 $\nabla_ZY$ 换成 $\nabla_YZ$，循环三次即得公式。它也是"三指标循环"的几何化表达。

**平行移动的直觉。** 在平面上，向量沿任何路径平移结果相同（和乐群平凡）；在球面上，沿不同大圆把向量从北极搬到同一点，结果一般不同，这种"路径依赖"正是曲率的来源。Levi-Civita 联络是唯一不产生额外"扭曲"（无挠）且不改变长度（度量相容）的平行移动方式。

## 常见误区

- **误区：** Christoffel 符号是张量。**正解：** 它在坐标变换下含非齐次项；只有两个联络系数之差 $A$ 才是张量。$\Gamma$ 的几何意义必须在固定坐标或固定标架下理解。
- **误区：** 只要无挠或只要度量相容，就能唯一确定联络。**正解：** 两个条件同时成立才有唯一性；单独的仿射联络空间非常庞大。
- **误区：** 平行移动与路径无关。**正解：** 一般路径依赖；与路径无关等价于局部平坦。绕闭路的平行移动给出和乐群。
- **误区：** 度量相容意味着沿曲线搬运的向量方向不变。**正解：** 相容只保证内积不变（长度与夹角保持），不保证方向在环境意义下"不变"；例如球面上平行移动不会让向量指向同一个"绝对方向"。
- **误区：** 共形变换 $e^{2u}g$ 保持同一个 Levi-Civita 联络。**正解：** 除 $u$ 为常数外，联络一般会改变（Christoffel 符号多出与 $du$ 有关的项）；共形只保持角度。
- **误区：** 等距必须保持定向。**正解：** 等距可以是反转定向的（如反射），定向只是额外结构。

## 自查问题

1. 唯一性证明中，为什么必须同时使用无挠性与度量相容性？
2. 从 Koszul 公式如何推出局部坐标下的 Christoffel 符号表达式？
3. 平行移动保持哪些量？它在什么条件下与路径无关？
4. 为什么在法坐标的原点处有 $\Gamma^k_{ij}(0)=0$，而 $\Gamma$ 在离开原点后一般非零？
5. 举出一个局部等距但不是整体等距的例子，并说明原因。

以上问题的详细解答与相关练习见 `math/riemannian-geometry/metric-connection` 的习题。
