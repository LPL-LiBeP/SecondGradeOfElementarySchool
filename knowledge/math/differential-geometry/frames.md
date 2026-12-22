---
id: math/differential-geometry/frames
title: 活动标架与几何应用
subject: math
course: 微分几何
courseSlug: differential-geometry
order: 4
difficulty: 4
prerequisites: [math/differential-geometry/curvature]
related: []
tags: [活动标架, 联络形式, 结构方程, 高斯-博内]
---

# 活动标架与几何应用

## 定位

前几节在固定坐标中计算第一、第二基本形式。本节改用沿曲面变动的正交标架与对偶余标架：求导的“旋转部分”就是联络形式，曲率则是联络形式的微分。这套语言把 Frenet 公式推广到曲面上，给出 Gauss–Bonnet 定理最紧凑的证明，也是流形课程中联络与曲率形式的前身。

## 知识清单

- 活动正交标架、对偶余标架与联络形式
- 挠率与结构方程
- 曲率形式、Gauss 方程与 Gauss 曲率
- 第二基本形式的标架表示与 Codazzi 条件
- 曲线上的 Darboux 标架与测地曲率
- 用结构法计算曲面曲率的实例
- Gauss–Bonnet 定理的标架证明
- 高斯映射、全曲率与映射度

## 核心内容

### 1. 活动标架、余标架与联络形式

设 $U\subset S$ 是曲面上的坐标邻域，在 $U$ 上取一光滑的定向正交切标架 $e_1,e_2$，令 $e_3=\mathbf n=e_1\times e_2$ 为单位法向量，于是
$$
\langle e_i,e_j\rangle=\delta_{ij},\qquad e_1\times e_2=e_3.
$$
（局部存在这样的标架：从局部坐标出发做 Gram–Schmidt，并要求定向一致。）切余标架 $\theta^1,\theta^2$ 由 $\theta^i(e_j)=\delta^i_j$（$i,j=1,2$）定义。对切向量 $X$，定义**联络形式** $\omega^i_j$（$i,j=1,2$）：
$$
\nabla^S_Xe_j=\omega^i_j(X)e_i.
$$
由 $\langle e_i,e_j\rangle$ 为常数求微分，得到度量相容性对应的**反对称性**
$$
\omega^2_1=-\omega^1_2,\qquad \omega^1_1=\omega^2_2=0.
$$
记 $\omega=\omega^1_2$，则
$$
\nabla_Xe_1=-\omega(X)e_2,\qquad \nabla_Xe_2=\omega(X)e_1.
$$
因此 $\omega$ 是联络在标架 $(e_1,e_2)$ 下的唯一独立矩阵元。由 Levi-Civita 联络的无挠性，对偶余标架满足**结构方程**
$$
d\theta^1=-\omega\wedge\theta^2,\qquad
d\theta^2=\ \ \omega\wedge\theta^1 .
$$
这两式也可用 $d\theta^i(e_1,e_2)=-\theta^i([e_1,e_2])$ 验证。若把 $de_i$ 的法向部分记入第二基本形式，则 $\langle de_i(X),e_3\rangle=II(X,e_i)$，而 $de_3(X)=-SX$（$S=-\nabla e_3$ 为形状算子）。对称性 $h_{ij}=II(e_i,e_j)=h_{ji}$ 与 Codazzi 条件 $\nabla_kh_{ij}=\nabla_ih_{kj}$ 是这些标架方程可积的体现；本节点主要使用切向联络形式 $\omega$ 与 Gauss 方程。

### 2. 曲率形式与 Gauss 方程

对正交标架定义曲率 2-形式
$$
\Omega^i_j=d\omega^i_j+\omega^i_k\wedge\omega^k_j.
$$
在二维切标架中 $\omega^1_1=\omega^2_2=0$，故 $\omega^1_k\wedge\omega^k_2=0$，只剩 $\Omega^1_2=d\omega$。**Gauss 方程**断言
$$
d\omega=K\,\theta^1\wedge\theta^2,
$$
即曲率形式只有一个独立分量，其系数就是高斯曲率 $K=\det(h^i_j)$。这与前面用 $R(X,Y)Z$ 定义的内蕴曲率一致：$\Omega^1_2=R^1_{212}\,\theta^1\wedge\theta^2$。几何上，$d\omega$ 是“绕无穷小闭路平行移动的转动率”，故 $d\omega=K\,dA$ 是曲率最直接的含义；对高维流形，$\omega$ 取值于矩阵，$\omega\wedge\omega$ 项一般不再消失，于是 $\Omega=d\omega+\omega\wedge\omega$ 成为标准的曲率定义。

### 3. Darboux 标架与测地曲率

沿着曲面上一条以弧长参数化的曲线 $\gamma$，取 $T=\dot\gamma$、$e=\mathbf n\times T$，则 $(T,e,\mathbf n)$ 是右手单位正交标架。沿 $\gamma$ 有
$$
\nabla^S_TT=\kappa_g e+\kappa_n\mathbf n,
\qquad
\kappa_g=\langle\nabla^S_TT,e\rangle,\quad
\kappa_n=II(T,T).
$$
由 $\langle e,T\rangle=0$ 得 $\langle\nabla_Te,T\rangle=-\langle e,\nabla_TT\rangle=-\kappa_g$；这正是以 $(e_1,e_2)=(T,e)$ 为标架时的 $\omega(T)$：
$$
\omega(T)=\langle\nabla_Te,T\rangle=-\kappa_g.
$$
于是有 **Darboux 方程**
$$
T'=\kappa_g\,e+\kappa_n\,\mathbf n,\qquad
e'=-\kappa_g\,T+\tau_g\,\mathbf n,\qquad
\mathbf n'=-\kappa_n\,T-\tau_g\,e,
$$
其中 $\tau_g$ 是测地挠率；各系数的反对称性由正交性和度量相容性自动满足。由第一式得
$$
\kappa^2=\kappa_g^2+\kappa_n^2,
$$
且 $\gamma$ 是测地线（在仿射参数下）当且仅当 $\kappa_g\equiv0$。这里 $\kappa$ 是空间曲线的曲率，而 $\kappa_n=II(T,T)=h(T,T)$。Darboux 方程是 Frenet 方程在曲面约束下的版本：$T,e$ 是切平面内的标架，$\mathbf n$ 是曲面法向，并非曲线的 Frenet 法向。

### 4. 例子：球面、平面与旋转面

**单位球面。** 取
$$
e_1=\partial_\theta,\quad e_2=\frac1{\sin\theta}\partial_\varphi,\quad e_3=\mathbf x
$$
（$0<\theta<\pi$），则 $\theta^1=d\theta$、$\theta^2=\sin\theta\,d\varphi$。由 $d\theta^1=0$、$d\theta^2=\cos\theta\,d\theta\wedge d\varphi$ 解结构方程得
$$
\omega:=\omega^1_2=-\cos\theta\,d\varphi=-\cot\theta\,\theta^2.
$$
验证：$-\omega\wedge\theta^2=\cos\theta\,d\varphi\wedge\sin\theta\,d\varphi=0$，$\omega\wedge\theta^1=-\cos\theta\,d\varphi\wedge d\theta=\cos\theta\,d\theta\wedge d\varphi=d\theta^2$。因此
$$
d\omega=\sin\theta\,d\theta\wedge d\varphi=1\cdot\theta^1\wedge\theta^2,
$$
即 $K=1$。对半径 $R$ 的球面，$\theta^1=R\,d\theta$、$\theta^2=R\sin\theta\,d\varphi$，同样算得 $K=1/R^2$。这个计算只用了度量给出的余标架，直观展示了内蕴性。

**平面。** $\theta^1=dx,\theta^2=dy$，取 $\omega=0$，则 $d\omega=0$，$K=0$。

**旋转曲面。** 取 $ds^2=dr^2+f(r)^2\,d\varphi^2$，令 $\theta^1=dr,\theta^2=f(r)d\varphi$。设 $\omega=a\,dr+b\,d\varphi$，由 $-\omega\wedge\theta^2=0$ 得 $a=0$；由 $\omega\wedge\theta^1=d\theta^2=f'(r)\,dr\wedge d\varphi$ 得 $b=-f'$，于是
$$
\omega=-f'(r)\,d\varphi .
$$
从而
$$
d\omega=-f''(r)\,dr\wedge d\varphi,\qquad
\theta^1\wedge\theta^2=f(r)\,dr\wedge d\varphi,
$$
所以
$$
K=-\frac{f''}{f}.
$$
当 $f(r)=r$ 时 $K=0$；$f(r)=R\sin(r/R)$ 时 $K=1/R^2$；$f(r)=R\sinh(r/R)$ 时 $K=-1/R^2$。这个公式在流形的指数映射与空间形式中会重现。

### 5. Gauss–Bonnet 定理的标架证明

设 $D$ 是紧致、定向、边界分段光滑、位于坐标邻域内的曲面区域，边界定向使 $D$ 在左侧。在 $D$ 上取定向正交标架，联络形式记为 $\omega$。由 $d\omega=K\theta^1\wedge\theta^2$ 及 Stokes 公式，
$$
\iint_D K\,dA=\int_{\partial D}\omega .
$$
沿边界把标架取为 $(T,e)$，记它相对原标架的转角为 $\varphi$。若 $e_1'=\cos\varphi\,e_1+\sin\varphi\,e_2$、$e_2'=-\sin\varphi\,e_1+\cos\varphi\,e_2$，直接代入联络形式的定义可得
$$
\omega'=\omega-d\varphi .
$$
在边界标架 $(T,e)$ 中，$\omega'(T)=-\kappa_g$（上一小节已算），于是
$$
\int_{\partial D}\omega=\int_{\partial D}\omega'+\int_{\partial D}d\varphi
=-\oint_{\partial D}\kappa_g\,ds+\int_{\partial D}d\varphi .
$$
对光滑正向简单闭曲线，切向标架一周的转角为 $2\pi$，故 $\int_{\partial D}d\varphi=2\pi$。因此
$$
\iint_D K\,dA+\oint_{\partial D}\kappa_g\,ds=2\pi .
$$
若边界有角点、内角为 $\alpha_i$，则切向的 $2\pi$ 转动中有 $\pi-\alpha_i$ 来自角点跳跃，沿光滑段的转角为 $2\pi-\sum(\pi-\alpha_i)$，从而
$$
\iint_D K\,dA+\oint_{\partial D,\text{光滑段}}\kappa_g\,ds+\sum_i(\pi-\alpha_i)=2\pi .
$$
一般区域可作测地三角剖分，对每个三角形使用这一公式再求和：内部边被两个方向相反的边界经过，测地曲率积分相消；顶点角贡献求和，配合 $F$ 个三角形、$E$ 条边、$V$ 个顶点的组合计数，得到
$$
\iint_D K\,dA+\oint_{\partial D}\kappa_g\,ds+\sum_i(\pi-\alpha_i)=2\pi\chi(D).
$$
对闭曲面边界项消失，得 $\iint_S K\,dA=2\pi\chi(S)$。这里 $\chi$ 的符号约定见前节：球面 $\chi=2$，环面 $\chi=0$。

### 6. 高斯映射与全曲率

对定向曲面，单位法向量 $\mathbf n:S\to S^2$ 称为**高斯映射**。由于 $d\mathbf n=-S$（在切平面上），而 $K=\det S$，故在二维中 $\det(d\mathbf n)=K$，即 $K\,dA$ 就是高斯映射的面积伸缩形式。于是
$$
\int_S K\,dA=\deg(\mathbf n)\cdot\operatorname{area}(S^2)=4\pi\deg(\mathbf n).
$$
与 Gauss–Bonnet 结合，闭、可定向、嵌入 $\mathbb R^3$ 的曲面有 $\deg(\mathbf n)=1-g$（$g$ 为亏格），所以 $\int_S K\,dA=4\pi(1-g)$。对凸闭曲面高斯映射是微分同胚，度为 $1$，全曲率为 $4\pi$；环面的高斯映射度为 $0$，全曲率为零，虽然环面上每点并非平坦。这里“全曲率为零”与“高斯曲率恒为零”是两回事。

## 关键推导与直觉

### 1. 结构方程为什么长成“$d+\omega\wedge$”的样子

在正交标架下 $\nabla e_i=\omega^j_i e_j$（$i,j=1,2$），对偶余标架满足 $d\theta^i=-\omega^i_j\wedge\theta^j$；对 $\omega$ 再外微分并展开，得到 $\Omega=d\omega+\omega\wedge\omega$。$\Omega$ 衡量“沿两个方向的求导次序差”，正是曲率。$\omega$ 是一阶量、$\Omega$ 是二阶量，这一层级与流形上的联络、曲率一致。记忆方法：$d^2=0$ 作用在结构方程上给出 Bianchi 恒等式；对二维曲面它自动成立，对高维给出一致性条件。

### 2. 测地曲率为什么是“切向加速度”

在曲面内沿 $\gamma$ 只能测到切向加速度 $\nabla_TT$；把它分解为 $\kappa_g e+\kappa_n\mathbf n$。法向部分来自曲面在空间中的弯曲，内蕴的二维观察者无法直接测量 $\mathbf n$，但能通过 $\kappa_g$ 判断自己是否沿测地线行进。Darboux 方程中 $\kappa_g$ 出现在 $T$ 与 $e$ 的方程里，这是反对称性的几何表现。注意“$\kappa_n=0$ 就一定是测地线”不成立：测地线的条件是 $\kappa_g=0$；球面上的大圆正是 $\kappa_g=0$ 而 $\kappa_n\ne0$ 的典型例子，它的弯曲全部是法向的。

### 3. 从 Gauss–Bonnet 到角盈

对测地三角形，边界三条边 $\kappa_g=0$，三个外角之和为 $\sum(\pi-\alpha_i)=3\pi-\sum\alpha_i$，故 Gauss–Bonnet 给出
$$
\iint_TK\,dA=2\pi-\sum_{i=1}^3(\pi-\alpha_i)=\alpha_1+\alpha_2+\alpha_3-\pi.
$$
这就是角盈公式，它把曲率密度积分与内角直接联系起来。球面上 $K=1>0$，三角形内角和大于 $\pi$；双曲平面上 $K=-1<0$，内角和小于 $\pi$。这是最值得记住的几何图像。

## 常见误区

- **误区：标架是固定的坐标向量。** → 正解：“活动标架”随点变动，联络形式 $\omega$ 正是标架沿方向的旋转率；换标架时 $\omega$ 按 $\omega\mapsto\omega-d\varphi$ 变化，但 $K$ 与标架无关。
- **误区：$\omega$ 是整体定义的某个函数的微分，所以 $K$ 的积分必为零。** → 正解：$\omega$ 依赖标架，一般只能在局部选取；在 $K\ne0$ 时 $d\omega\ne0$。紧致正曲率曲面上不存在处处非零的整体正交标架，这不是 Stokes 定理的反例。
- **误区：Darboux 方程中的 $\kappa_n$ 是空间曲线的曲率。** → 正解：$\kappa_n$ 是法曲率，空间曲率满足 $\kappa^2=\kappa_g^2+\kappa_n^2$；球面大圆的 $\kappa_g=0$，全部曲率是法曲率。
- **误区：闭曲面全曲率为零就处处 $K=0$。** → 正解：环面的 $K$ 在外侧为正、内侧为负，积分为零；全曲率只控制积分，不控制逐点符号。
- **误区：Gauss–Bonnet 的边界项只有 $\oint\kappa_g ds$。** → 正解：分段光滑边界还必须有角点项 $\sum(\pi-\alpha_i)$；漏掉它，测地三角形的角盈公式就不成立。

## 自查问题

1. 为什么联络形式的反对称性来自 $\langle e_i,e_j\rangle$ 为常数？换标架时 $\omega$ 如何变化？（见习题 #1）
2. 在单位球面上，如何用余标架算出 $K=1$？这一计算是否使用了第二基本形式？（见习题 #2）
3. 沿球面的一条纬圆，测地曲率如何用 Darboux 标架计算？它何时为零？（见习题 #3）
4. Darboux 方程如何推出 $\kappa^2=\kappa_g^2+\kappa_n^2$，又怎样用 $\kappa_g$ 判断测地线？（见习题 #4）
5. 在旋转面 $ds^2=dr^2+f(r)^2d\varphi^2$ 上，如何由 $\omega$ 求出 $K=-f''/f$？这与 Clairaut 关系如何配合？（见习题 #5）
