---
id: math/manifolds/differential-forms
title: 微分形式与积分
subject: math
course: 微分流形
courseSlug: manifolds
order: 3
difficulty: 4
prerequisites: [math/manifolds/tangent-bundles]
related: []
tags: [微分形式, 外微分, Stokes定理, de Rham]
---

# 微分形式与积分

## 定位

切向量是“方向”，微分量是“测量方向的线性对象”。把每一点的余切空间做外代数，得到微分形式；外微分 $d$ 统一了梯度、旋度、散度，也把微积分基本定理、Green 公式、经典 Stokes 公式和 Gauss 公式统一成一个积分等式。闭形式与恰当形式的差异又给出 de Rham 上同调，用微积分探测流形的拓扑。

## 知识清单

- 余切空间、一次形式与 $df$
- 外代数、$k$-形式、楔积
- 拉回、外微分及其基本性质
- 定向、体积形式与流形上的积分
- 带边流形的定向与 Stokes 定理
- 闭形式、恰当形式、Poincaré 引理
- de Rham 上同调与周期
- 典型例子：圆周上的角形式、球面上的面积形式

## 核心内容

### 1. 从余切空间到一次形式

设 $M$ 是 $n$ 维光滑流形。一点 $p$ 处的余切空间 $T_p^*M$ 是 $T_pM$ 的实对偶。一个**一次微分形式**（1-form）是光滑映射 $\alpha$，给每点 $p$ 一个 $\alpha_p\in T_p^*M$；等价地，$\alpha$ 把光滑向量场线性地送到光滑函数。局部坐标下
$$
\alpha=\alpha_i(x)\,dx^i,\qquad
dx^i\Bigl(\frac{\partial}{\partial x^j}\Bigr)=\delta^i_j .
$$
给定 $f\in C^\infty(M)$，$df$ 是全局定义的一次形式，且 $df(v)=v(f)$ 是方向导数。在局部坐标下 $df=\partial_i f\,dx^i$。注意 $df$ 是余切向量场，而不是向量场；这两者通过度量才可以“互相翻译”，但那样翻译依赖度量的选择。

### 2. 外代数与 $k$-形式

设 $V$ 是 $n$ 维实向量空间，$V^*$ 为其对偶。令 $\Lambda^k V^*$ 由所有**交替 $k$-重线性映射**
$$
\omega:\underbrace{V\times\cdots\times V}_{k}\longrightarrow\mathbb R
$$
组成：交换任意两个自变量会变号。特别地 $\Lambda^0V^*=\mathbb R$、$\Lambda^1V^*=V^*$、$\Lambda^k$ 在 $k>n$ 时为零。若 $\alpha\in\Lambda^k$、$\beta\in\Lambda^l$，楔积（wedge product）
$$
(\alpha\wedge\beta)(v_1,\dots,v_{k+l})
=\frac1{k!\,l!}\sum_{\sigma\in S_{k+l}}\operatorname{sgn}(\sigma)\,
\alpha(v_{\sigma(1)},\dots,v_{\sigma(k)})\,
\beta(v_{\sigma(k+1)},\dots,v_{\sigma(k+l)})
$$
满足双线性、结合律、反交换律
$$
\alpha\wedge\beta=(-1)^{kl}\beta\wedge\alpha,
$$
并规定 $dx^{i_1}\wedge\cdots\wedge dx^{i_k}=0$ 若某个指标重复。因此每个 $k$-形式可唯一写成
$$
\omega=\sum_{1\le i_1<\cdots<i_k\le n}\omega_{i_1\cdots i_k}(x)\,
dx^{i_1}\wedge\cdots\wedge dx^{i_k},
\qquad \dim\Lambda^k\mathbb R^{n*}=\binom nk .
$$
系数 $\omega_I$ 是光滑函数。特别地，$n$-形式只有一个独立基 $dx^1\wedge\cdots\wedge dx^n$，可写成 $f(x)$ 乘它。一个 $k$-形式可以逐点看作“测 $k$ 维无穷小体积带符号的尺子”；$k=1$ 是量方向的线性尺，$k=n$ 时只量“定向体积”。

### 3. 拉回

设 $F:M\to N$ 光滑。对 $N$ 上的 $k$-形式 $\omega$，定义 $M$ 上的 $k$-形式 $F^*\omega$：
$$
(F^*\omega)_p(v_1,\dots,v_k)
=\omega_{F(p)}(dF_p v_1,\dots,dF_p v_k),
\qquad v_i\in T_pM.
$$
这是“把 $N$ 上的尺子沿 $F$ 拉回来量 $M$”。性质包括：
$$
F^*(\omega\wedge\eta)=F^*\omega\wedge F^*\eta,
\qquad F^*(g)=g\circ F\quad(g\text{ 为 }0\text{ 形式}),
\qquad F^*(dg)=d(g\circ F).
$$
拉回与坐标无关，且对复合满足 $(G\circ F)^*=F^*\circ G^*$。在局部坐标中若 $y^j=F^j(x)$，则
$$
F^*(dy^j)=dF^j=\frac{\partial F^j}{\partial x^i}dx^i .
$$
这正说明微分形式换坐标时按 Jacobian 变换，积分换元公式也由此自然出现。

### 4. 外微分

对 $k$-形式 $\omega=\sum_I\omega_I\,dx^I$，定义 $(k+1)$-形式
$$
d\omega=\sum_I d\omega_I\wedge dx^I,\qquad
d\omega_I=\frac{\partial\omega_I}{\partial x^j}dx^j .
$$
在局部坐标中这是定义；可以验证它与坐标图无关，因此是内蕴运算。它满足：

1. $d$ 是实线性的；
2. **分次 Leibniz 律**：若 $\alpha$ 是 $k$-形式，则
   $$d(\alpha\wedge\beta)=d\alpha\wedge\beta+(-1)^k\alpha\wedge d\beta;$$
3. $d^2=0$；
4. 与拉回交换：$d(F^*\omega)=F^*(d\omega)$。

$d$ 在 $0$-形式上就是 $df$；在 $\mathbb R^3$ 中，通过 Hodge 星号与向量场对应，$d$ 分别对应梯度、旋度、散度。但外微分的定义不需要度量或定向，这两个结构只在识别具体向量场、定义体积积分时才出现。

由 $d^2=0$，**恰当形式**（exact，$\omega=d\alpha$）一定是**闭形式**（closed，$d\omega=0$）；反之未必。闭形式模恰当形式的商空间
$$
H^k_{dR}(M)=\frac{\{\omega\in\Omega^k(M):d\omega=0\}}
{\{d\alpha:\alpha\in\Omega^{k-1}(M)\}}
$$
称为 **de Rham 上同调**。它不是只有代数定义的玩具：同伦不变的（同伦等价的流形有同构的 de Rham 上同调），因此能从微分方程的解空间读出拓扑信息。最常用的具体结论是 **Poincaré 引理**：若 $U\subset\mathbb R^n$ 是星形开集（例如凸开集），则对 $k\ge1$，每个闭 $k$-形式都是恰当的；等价地 $H^k_{dR}(U)=0$（$k\ge1$），而 $H^0_{dR}(U)=\mathbb R$（$U$ 连通时）。证明用同伦算子沿从中心出发的径向线段积分，并非本节课重点，但结论必须连同“星形/可缩”假设记忆。

### 5. 定向与积分

$a\in\Lambda^nT_p^*M\setminus\{0\}$ 给 $T_pM$ 一个定向：称一组基 $(v_1,\dots,v_n)$ 正定向，若 $a(v_1,\dots,v_n)>0$。流形 $M$ 可定向，若能用坐标图覆盖使所有转移映射的 Jacobian 行列式为正；等价地，$M$ 存在处处非零的 $n$-形式，称为**体积形式**。连通可定向流形上的任意两个体积形式相差一个处处非零的光滑函数。典型的不可定向流形是 Möbius 带：沿带子走一圈，标架的定向翻转，无法连续地选出一个全局一致的定向。一般地，若沿某条闭路一周后定向翻转，局部体积形式在坐标图重叠处的符号无法相容，因此不存在整体的处处非零 $n$-形式。在可定向流形上，积分 $n$-形式不依赖坐标图选择：若坐标变换的 Jacobian 行列式为负，换元积分也同时产生一个负号，两者抵消。

具体计算时，若 $(U,\varphi)$ 是定向坐标图，$\omega=f\,dx^1\wedge\cdots\wedge dx^n$，则
$$
\int_U\omega:=\int_{\varphi(U)}f(\varphi^{-1}(y))\,dy^1\cdots dy^n,
$$
再用从属于坐标覆盖的单位分解把局部积分加起来；局部有限保证不产生无穷求和问题。

### 6. 带边流形与 Stokes 定理

设 $M$ 是紧致定向的 $n$ 维带边光滑流形，$\partial M$ 为其边界（$n-1$ 维闭流形）。$\partial M$ 的**诱导定向**规定为“外法向在最前”：若 $(n_1,v_1,\dots,v_{n-1})$ 是 $M$ 在边界点的正定向标架，其中 $n_1$ 指向外，则 $(v_1,\dots,v_{n-1})$ 为边界正定向。对任意光滑 $(n-1)$-形式 $\omega$，
$$
\boxed{\displaystyle\int_M d\omega=\int_{\partial M}i^*\omega},
$$
其中 $i:\partial M\hookrightarrow M$ 为含入。这就是 **Stokes 定理**。在区间 $[0,1]$ 上，$n=1$，$d\omega=f'\,dx$，边界定向为 $\{1\}$ 正、$\{0\}$ 负，于是
$$
\int_{[0,1]}f'\,dx=f(1)-f(0),
$$
正是微积分基本定理。在平面区域 $D$ 上，取 $\omega=P\,dx+Q\,dy$，$d\omega=(Q_x-P_y)dx\wedge dy$，得到 Green 公式；取 $\omega$ 为通过度量构造的向量场对应的形式，可得散度定理和经典 Stokes 公式。因此 Stokes 定理不是互不相关的公式，而是同一个定理在不同维数和度量的亮相。

若 $M$ 非紧，需对 $\omega$ 或 $M$ 加可积性/紧支撑条件；例如允许 $\omega$ 有紧支撑时，公式仍成立。没有这些条件时不能随意使用。

### 7. 周期与 de Rham 上同调的例子

取
$$
\alpha=\frac{x\,dy-y\,dx}{x^2+y^2}
$$
定义在 $U=\mathbb R^2\setminus\{0\}$ 上。直接计算得 $d\alpha=0$。但对正向单位圆 $S^1$，参数化为 $(\cos t,\sin t)$，
$$
\int_{S^1}\alpha=\int_0^{2\pi}\frac{\cos^2t+\sin^2t}{1}\,dt=2\pi\ne0.
$$
若 $\alpha=df$ 恰当，则由 Stokes（或直接计算）沿闭曲线的积分应为零，因此 $\alpha$ 不是恰当的；这个闭而不恰当的反例说明 $d^2=0$ 的逆命题不成立。闭形式沿闭曲面的积分称为**周期**，它在下滑意义下只依赖上同调类。对 $S^1$ 有
$$
H^0_{dR}(S^1)\cong\mathbb R,\qquad H^1_{dR}(S^1)\cong\mathbb R,
$$
后者由 $[\alpha|_{S^1}]$ 生成，周期归一化为 $2\pi$；这反映 $S^1$ 的“洞”。对 $S^2$，面积形式 $\sigma$ 闭而不恰当，且
$$
H^0_{dR}(S^2)\cong\mathbb R,\quad H^1_{dR}(S^2)=0,\quad H^2_{dR}(S^2)\cong\mathbb R,
$$
其 $H^2$ 生成元由 $\int_{S^2}\sigma=4\pi$ 确定。对闭连通定向 $n$-流形，积分
$$
[\omega]\longmapsto\int_M\omega
$$
从 $H^n_{dR}(M)$ 到 $\mathbb R$ 的同构（$H^n$ 一维），这说明最高维的闭形式差一个常数倍的体积形式。最后，若 $F:M\to N$ 是同维闭定向流形间的光滑映射，则 $F^*\omega$ 与 $\omega$ 在最高维上同调中相差一个常数，即映射的**度** $\deg F$；特别地 $\int_M F^*\omega=(\deg F)\int_N\omega$。

## 关键推导与直觉

### 1. 为什么 $d^2=0$

只需在局部坐标中验证。对 $0$-形式 $f$，$d^2f=d(\partial_i f\,dx^i)=\partial_j\partial_i f\,dx^j\wedge dx^i$。交换 $i,j$ 得相反项并利用 $\partial_i\partial_jf=\partial_j\partial_if$，两两抵消。对一般 $k$-形式，$d$ 的分次 Leibniz 律配合 $d(dx^I)=0$ 同样得到 $d^2=0$。它的几何直觉是“边界的边界为空”：$d$ 对应边界的对偶，而一个区域的边界是闭的。

### 2. 角形式为何闭而不恰当

在极坐标 $x=r\cos\theta$、$y=r\sin\theta$（$r>0$）下
$$
\alpha=\frac{x\,dy-y\,dx}{x^2+y^2}=d\theta ,
$$
所以 $d\alpha=0$。然而 $\theta$ 只是局部角函数，无法在 $\mathbb R^2\setminus\{0\}$ 上全局连续单值地定义；$\alpha$ 沿单位圆积分得 $2\pi$，非零。若 $\alpha=df$，则闭曲线积分 $f(\gamma(2\pi))-f(\gamma(0))=0$，矛盾。这个周期量恰好测得“绕原点多少圈”，是拓扑不变量的微分形式载体。

### 3. Stokes 定理的统一

把 $n$-形式分解到坐标片并使用单位分解，只需在半个长方体中验证。由微积分基本定理对最后一个坐标积分，内部面的积分因定向相反而抵消，只剩下边界面；每项恰是边界上的 $(n-1)$-形式积分。这样得到一般 Stokes。由此“一个区域的积分”等于“其边界积分”，无论维数、坐标和度量如何，是 Stokes 思想的核心。

## 常见误区

- **误区：闭形式一定恰当。** → 正解：$d\omega=0$ 只表示局部存在原函数；在非单连通或拓扑非平凡的空间上未必全局存在。角形式 $\alpha$ 在 $\mathbb R^2\setminus\{0\}$ 上闭但不恰当。
- **误区：微分形式与向量场是一回事，$d$ 就是散度。** → 正解：微分形式不依赖度量；只有借助度量与 Hodge 星号才能把 $k$-形式识成向量场，并把 $d$ 翻译成梯度/旋度/散度。缺了这些结构，“散度”没有定义。
- **误区：积分 $n$-形式与坐标无关，所以可以随意换坐标。** → 正解：必须先给流形定向。换坐标时 Jacobian 符号要与体积形式的符号一致；否则只得到记号相反的结果。不可定向流形如 Möbius 带没有整体体积形式。
- **误区：$\partial M$ 总取“逆时针”定向。** → 正解：边界定向由“外法向在前”确定；在平面区域中是通常逆时针，但在高维、内边界和一般带边流形上都应按同一规则检查。
- **误区：Stokes 定理用于任意非紧流形和任意微分形式。** → 正解：紧致带边时公式直接成立；非紧时需紧支撑等附加条件，否则边界项或积分可能不收敛。

## 自查问题

1. 如何对外微分 $d$ 验证 $d^2=0$，并在坐标中计算一个 $1$-形式或 $2$-形式的外微分？（见习题 #1）
2. 为什么 $\alpha=(x\,dy-y\,dx)/(x^2+y^2)$ 在 $\mathbb R^2\setminus\{0\}$ 上闭而不恰当？（见习题 #2）
3. 用 Stokes 定理把单位圆盘上 $dx\wedge dy$ 的积分与边界上的线积分联系起来，会得到什么数值？（见习题 #3）
4. 映射 $F(z)=z^k$ 限制在单位圆 $S^1$ 上，如何用角形式计算它的度？（见习题 #4）
5. 为什么 Möbius 带不可定向、从而没有全局体积形式？定向在流形积分中究竟起什么作用？（见习题 #5）
