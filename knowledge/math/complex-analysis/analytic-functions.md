---
id: math/complex-analysis/analytic-functions
title: 解析函数与 Cauchy–Riemann 方程
subject: math
course: 复变函数
courseSlug: complex-analysis
order: 2
difficulty: 2
prerequisites: [math/complex-analysis/complex-numbers, math/analysis/derivative]
related: []
tags: [解析函数, Cauchy-Riemann方程, 调和函数, 初等复函数]
---

# 解析函数与 Cauchy–Riemann 方程

## 定位

解析函数是复变函数课程的中心对象。本节点从复导数出发，用 Cauchy–Riemann 方程把"复可导"翻译成实部的偏导关系，说明解析函数为何比实可导函数强得多；并在此框架下系统整理指数、对数、幂、三角等初等复函数。后面的积分定理、级数展开、留数计算都默认函数解析。

## 知识清单

- 复变函数导数的定义与可导性
- Cauchy–Riemann（C-R）方程及可导的充分条件
- 解析（全纯）函数的定义：点解析与区域解析的区别
- 解析函数与调和函数的关系、共轭调和函数
- 指数函数、对数函数、幂函数
- 复三角函数与双曲函数
- 解析函数的运算性质

## 核心内容

### 1. 复导数

设 $f$ 在区域 $D$ 内有定义，$z_0\in D$。称 $f$ 在 $z_0$ **可导**，若极限

$$
f'(z_0)=\lim_{\Delta z\to0}\frac{f(z_0+\Delta z)-f(z_0)}{\Delta z}
$$

存在且与 $\Delta z\to0$ 的方式无关，其中 $\Delta z\in\mathbb C$、$\Delta z\ne0$。这一定义形式上与实函数相同，但 $\Delta z$ 可从任意复方向趋于 0，要求高得多。

可导必连续。和、差、积、商、复合与实函数同样可导，且求导规则相同；特别地，多项式处处可导，有理函数在分母不为零处可导。

### 2. Cauchy–Riemann 方程

设 $f(z)=u(x,y)+iv(x,y)$。若 $f$ 在 $z_0=x_0+iy_0$ 可导，则沿实方向（$\Delta z=\Delta x$）与虚方向（$\Delta z=i\Delta y$）得到同一导数，比较实部虚部得

$$
\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\qquad
\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}.
$$

这就是 **Cauchy–Riemann 方程**。这是可导的**必要条件**。反过来，若 $u,v$ 在 $z_0$ 的某邻域内具有连续的一阶偏导（即实可微），且在该点满足 C-R 方程，则 $f$ 在 $z_0$ 可导，且

$$
f'(z)=\frac{\partial u}{\partial x}+i\frac{\partial v}{\partial x}
=\frac{\partial v}{\partial y}-i\frac{\partial u}{\partial y}.
$$

**要点**：仅有 C-R 方程并不足以保证可导，还必须配合 $u,v$ 的可微性。例如 $f(z)=\sqrt{|xy|}$（取 $v=0$）：在原点 $u_x(0,0)=u_y(0,0)=v_x(0,0)=v_y(0,0)=0$，C-R 成立；但 $z=re^{i\theta}$ 时 $f(z)/z=\sqrt{|\cos\theta\sin\theta|}\,e^{-i\theta}$ 随 $\theta$ 变化，故 $f$ 在原点不可导。实际解题时，对初等函数通常直接验证 C-R 加可微性。

由 $f'=u_x+iv_x$ 还可得 $|f'|^2=u_x^2+v_x^2=u_x^2+u_y^2$（用 C-R），即导数的模等于 $f$ 作为实映射的伸缩率的平方根，这为后面的共形性埋下伏笔。

### 3. 解析函数

称 $f$ 在 $z_0$ **解析**（analytic / holomorphic），若 $f$ 在 $z_0$ 的某个邻域内处处可导。在区域 $D$ 内处处解析的函数称为 $D$ 上的解析函数。

**点可导与解析不同**：$f(z)=|z|^2=x^2+y^2$ 只在 $z=0$ 可导（用 C-R 检查，$u_x=2x,v_y=0,u_y=2y,v_x=0$，仅当 $x=y=0$ 满足），因此它在 $0$ 可导却不解析，在任何邻域内都不解析。解析性是"邻域性质"。

解析函数的实部与虚部各自满足 C-R，因此互相约束。一个区域上的解析函数由实部（或虚部，或边界条件）在相当程度上决定，这正是调和函数理论的起点。解析函数的一个重要性质是：它在区域内无穷次可导，且导数仍是解析函数（这要等到 Cauchy 积分公式才能真正证明，此处只作结论）。

### 4. 调和函数与共轭调和函数

若实函数 $u(x,y)$ 在区域 $D$ 内有连续二阶偏导且满足 Laplace 方程

$$
\Delta u=\frac{\partial^2 u}{\partial x^2}+\frac{\partial^2 u}{\partial y^2}=0,
$$

则称 $u$ 为 $D$ 上的**调和函数**（harmonic function）。若 $f=u+iv$ 解析，则

$$
u_{xx}+u_{yy}=(v_{xy}-v_{yx})=0,
$$

所以解析函数的实部与虚部都是调和函数（这里用到了 $u_{xx}=v_{yx}$、$u_{yy}=-v_{xy}$，即二阶偏导连续可交换）。称 $v$ 为 $u$ 的**共轭调和函数**。

反过来，给定调和函数 $u$，能否找到 $v$ 使 $u+iv$ 解析？在**单连通区域**内可以，并且 $v$ 在相差一个实常数的意义下唯一：由 C-R 方程 $v_x=-u_y$、$v_y=u_x$，$v$ 的形式微分为

$$
dv=-u_y\,dx+u_x\,dy.
$$

由于 $\Delta u=0$，这个微分形式满足恰当条件 $\frac{\partial(-u_y)}{\partial y}=\frac{\partial u_x}{\partial x}$，在单连通区域的条件下积分与路径无关，从而得到 $v$。在多连通区域，绕洞积分可能非零，$v$ 可能只能局部定义（例如 $u=\ln|z|$ 对应的 $\arg z$ 在圆环上不单值），这正是多值函数的根源。

### 5. 初等复函数

**指数函数** $e^z=e^{x+iy}=e^x(\cos y+i\sin y)$：对任意 $z$ 解析，$(e^z)'=e^z$，以 $2\pi i$ 为周期，值域为 $\mathbb C\setminus\{0\}$。

**对数函数**：满足 $e^w=z$ 的 $w$ 记为 $\log z$。由 $e^w=z$ 得

$$
\log z=\ln|z|+i\arg z=\ln|z|+i(\operatorname{Arg}z+2k\pi),\quad k\in\mathbb Z.
$$

它是多值函数。取 $k=0$ 并限制主辐角 $\operatorname{Arg}z\in(-\pi,\pi)$ 得到主值 $\operatorname{Log}z$，它在去掉负实轴与原点后的区域 $D=\mathbb C\setminus(-\infty,0]$ 上单值解析，且 $(\operatorname{Log}z)'=1/z$。负实轴是它的一条"割线"，跨过它就差了 $2\pi i$。

**幂函数** $z^\alpha=e^{\alpha\log z}$：一般多值；当 $\alpha$ 为整数时单值；当 $\alpha=p/q$ 为有理数时有有限多个值。

**复三角函数与双曲函数**：定义

$$
\sin z=\frac{e^{iz}-e^{-iz}}{2i},\qquad \cos z=\frac{e^{iz}+e^{-iz}}{2},
$$
$$
\sinh z=\frac{e^{z}-e^{-z}}{2},\qquad \cosh z=\frac{e^{z}+e^{-z}}{2}.
$$

它们都在整个复平面上解析，求导公式与实的相同。但要注意：$|\sin z|$ 在复平面上**无界**（例如 $\sin(iy)=i\sinh y$ 随 $y$ 增大按指数增长），这与实三角函数的有界性完全不同；同时 $\sin z$、$\cos z$ 仍以 $2\pi$ 为周期，零点仍是 $k\pi$、$\frac{\pi}{2}+k\pi$。

## 关键推导与直觉

**为什么必须是 C-R 方程**：可导要求沿实方向与沿虚方向的差商趋于同一个数。沿实方向得 $u_x+iv_x$，沿虚方向得 $v_y-iu_y$，两者相等即 $u_x=v_y$、$v_x=-u_y$。几何上，复可导是"局部复线性近似"，即一个伸缩加旋转的相似变换，这迫使实映射的 Jacobi 矩阵具有 $\begin{pmatrix}a&-b\\b&a\end{pmatrix}$ 的形式，正是 C-R 的矩阵表达。

**调和性的直观**：$u_{xx}+u_{yy}=0$ 说明 $u$ 在每一点的值等于其周围小圆周上的平均值（平均值性质），所以调和函数没有局部极值（除非为常数），图像是"鞍形"的。解析函数的实部就带有这种"平均"的特征。

**多值性的来源**：$\log z$ 沿不同路径绕原点一周后虚部增加 $2\pi$，说明"反函数"局部存在却无法整体单值。这里的根因是区域有洞（多连通），与后面黎曼面的构造直接相关。

## 常见误区

- **误区：实部、虚部满足 C-R 方程就一定能求导。** → 正解：还需要 $u,v$ 在实意义下可微（例如偏导连续）；C-R 只是必要条件。$f(z)=\sqrt{|xy|}$ 在原点满足 C-R 却不可导，就是反例。
- **误区：在一点可导就是解析。** → 正解：解析要求在该点的某个邻域内处处可导。$|z|^2$ 只在 $0$ 可导，不解析。
- **误区：任何区域上调和函数都有共轭调和函数。** → 正解：单连通区域上可以构造；多连通区域上共轭函数可能多值，例如 $\ln|z|$ 对应的辐角 $v=\arg z$ 在圆环上无法单值定义。
- **误区：复对数与实对数一样单值。** → 正解：$\log z=\ln|z|+i\arg z$ 多值；只有选定分支（如主值，割去负实轴）后才单值解析。
- **误区：$\sin z$、$\cos z$ 在复平面上有界。** → 正解：实轴上它们有界，但沿虚轴 $\sin(iy)=i\sinh y$ 指数增长，所以复三角函数在整个复平面上无界。
- **误区：$f$ 解析则 $f'$ 连续/解析是自动的。** → 正解：确实成立，但需要证明（由 Cauchy 积分公式导出），不能从"可导"按实函数经验想当然；解析函数具有无穷次可导性，这是复分析与实分析的重大差别。

## 自查问题

1. 用 C-R 方程判断 $f(z)=\bar z$ 与 $f(z)=z^2$ 在何处可导、何处解析。
2. 求 $u(x,y)=x^2-y^2$ 的共轭调和函数，并写出对应的解析函数。
3. 主值 $\operatorname{Log}z$ 为什么必须在负实轴上割开？跨过割线会发生什么？
4. 说明为什么复三角函数在复平面上无界，而实三角函数有界。
5. 举例说明"在一点满足 C-R 方程"与"在该点可导"不是一回事。

（答案与解析见对应习题：`math/complex-analysis/analytic-functions#1` 等。）
