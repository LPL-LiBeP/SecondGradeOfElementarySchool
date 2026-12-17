---
id: math/analysis/multiple-integral
title: 重积分
subject: math
course: 数学分析
courseSlug: analysis
order: 13
difficulty: 3
prerequisites: [math/analysis/multivariable-differential, math/analysis/definite-integral]
related: [math/analysis/line-surface-integral]
tags: [重积分, 二重积分, 三重积分, 变量代换]
---

# 重积分

## 定位

把定积分从一维推广到二维、三维：二重积分的几何意义是曲顶柱体体积（或平面区域上的"总量"），三重积分是空间区域上的总量。计算上通过化为累次积分（Fubini 定理）与变量代换（Jacobi 行列式）化归为一元定积分；它也是曲线/曲面积分、物理场论与概率论的基础。

## 知识清单

- 二重积分的定义（黎曼和）与几何/物理意义
- 可积性与二重积分的性质
- 直角坐标下的累次积分与积分次序交换
- 极坐标下的二重积分
- 三重积分与累次积分（先一后二/先二后一）
- 柱坐标与球坐标
- 一般变量代换与 Jacobi 行列式
- 重积分的应用：体积、质量、质心、转动惯量

## 核心内容

### 1. 二重积分的定义与性质

设 $D$ 为平面有界闭区域，$f$ 在 $D$ 上有界、可积、连续。将 $D$ 分成 $n$ 个小区域 $\Delta\sigma_i$（面积也记为 $\Delta\sigma_i$），在每块上任取点 $(\xi_i,\eta_i)$，作和

$$
\sum_{i=1}^{n}f(\xi_i,\eta_i)\Delta\sigma_i.
$$

当分割的最大直径 $\lambda\to0$ 时，若极限存在且与分割和取点无关，则

$$
\iint_D f(x,y)\,d\sigma=\lim_{\lambda\to0}\sum_{i=1}^{n}f(\xi_i,\eta_i)\Delta\sigma_i.
$$

几何意义：$f\ge0$ 时是曲顶柱体体积；$f=1$ 时是 $D$ 的面积。**连续函数在有界闭区域上必可积**；有界且只有有限条分段光滑曲线上的间断点也可积。

性质：线性、区域可加性（在不重叠的部分上）、保序性、估值定理 $\left|\iint_D f\right|\le\iint_D|f|$、中值定理（$f$ 连续时存在 $(\xi,\eta)\in D$ 使 $\iint_D f=m(D)f(\xi,\eta)$）。这是积分估计与证明不等式的常用工具。

### 2. 直角坐标下的累次积分

若 $D$ 可表示为 $X$ 型区域：$a\le x\le b$，$\varphi_1(x)\le y\le\varphi_2(x)$，且 $f$ 连续，则

$$
\iint_D f(x,y)\,dx\,dy=\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,dy.
$$

若 $D$ 是 $Y$ 型区域：$c\le y\le d$，$\psi_1(y)\le x\le\psi_2(y)$，则

$$
\iint_D f(x,y)\,dx\,dy=\int_c^d dy\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\,dx.
$$

一般区域可分割成有限个 $X$ 型或 $Y$ 型区域再相加。**交换积分次序**的关键是先画区域图、把边界写成另一组不等式；被积函数是 $f(x)g(y)$ 且区域是矩形时可分离为两个一重积分的乘积，但区域不是矩形时不能随意分离。

### 3. 极坐标下的二重积分

作代换 $x=r\cos\theta$，$y=r\sin\theta$，面积元素

$$
dx\,dy=r\,dr\,d\theta.
$$

因此

$$
\iint_D f(x,y)\,dx\,dy=\iint_{D'}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta,
$$

其中 $D'$ 是 $D$ 在 $(r,\theta)$ 平面上的像。若 $D$ 为极坐标区域 $\alpha\le\theta\le\beta$，$r_1(\theta)\le r\le r_2(\theta)$，则

$$
\iint_D f=\int_\alpha^\beta d\theta\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr.
$$

因子 $r$ 来自面积元素，不能漏掉。$r,\theta$ 的上下限必须由极坐标下的边界决定；极点处与 $2\pi$ 的角度跳跃要从区域形状判断。

### 4. 三重积分

$\iiint_\Omega f(x,y,z)\,dV$ 用 $\Omega$ 的体积元素 $dV$ 定义。直角坐标下常用"先一后二"或"先二后一"：

- 若 $\Omega$ 是 $z$ 型区域：$(x,y)\in D$，$z_1(x,y)\le z\le z_2(x,y)$，则
  $$
  \iiint_\Omega f\,dV=\iint_D\left(\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\,dz\right)dx\,dy.
  $$
- 若截面面积 $D_z$ 已知：$\iiint_\Omega f\,dV=\int_{c}^{d}dz\iint_{D_z}f\,dx\,dy$（"先二后一"，常用于 $f$ 只依赖 $z$ 时）。

### 5. 柱坐标与球坐标

**柱坐标**：$x=r\cos\theta$，$y=r\sin\theta$，$z=z$，于是

$$
dV=r\,dr\,d\theta\,dz.
$$

适合绕 $z$ 轴旋转的区域（如圆柱、圆锥、抛物面）。

**球坐标**：$x=\rho\sin\varphi\cos\theta$，$y=\rho\sin\varphi\sin\theta$，$z=\rho\cos\varphi$，其中 $\rho\ge0$，$0\le\varphi\le\pi$（与 $z$ 轴夹角），$0\le\theta\le2\pi$，则

$$
dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.
$$

适合球、球壳、锥与球相交的区域。选择坐标时看区域和 $x^2+y^2$、$x^2+y^2+z^2$ 的关系：含 $x^2+y^2$ 用柱坐标，含 $x^2+y^2+z^2$ 用球坐标最省事。

### 6. 一般变量代换与 Jacobi 行列式

设 $x=x(u,v)$，$y=y(u,v)$ 是区域 $D'$ 到 $D$ 的一一变换，在 $D'$ 上具有连续偏导数，且 Jacobi 行列式

$$
J=\frac{\partial(x,y)}{\partial(u,v)}
=\begin{vmatrix}
x_u & x_v\\
y_u & y_v
\end{vmatrix}\ne0.
$$

则

$$
\iint_D f(x,y)\,dx\,dy=\iint_{D'}f(x(u,v),y(u,v))\,|J|\,du\,dv.
$$

三维时

$$
J=\frac{\partial(x,y,z)}{\partial(u,v,w)}\ne0,\qquad
dx\,dy\,dz=|J|\,du\,dv\,dw.
$$

极坐标的 $J=r$、球坐标的 $J=\rho^2\sin\varphi$ 都可由此直接验证。代换要是一一对应的映射（至少除零测集外），且 Jacobi 行列式非零；否则可能重复计数或漏算。

### 7. 重积分的应用

- **体积**：$V=\iiint_\Omega dV=\iint_D(z_{\text{上}}-z_{\text{下}})\,dx\,dy$。
- **质量**：面密度 $\rho(x,y)$ 时 $M=\iint_D\rho\,d\sigma$；体密度 $\rho(x,y,z)$ 时 $M=\iiint_\Omega\rho\,dV$。
- **质心**：$\bar x=\frac1M\iint_D x\rho\,d\sigma$，其余坐标同理。
- **转动惯量**：对 $x$ 轴 $I_x=\iiint_\Omega(y^2+z^2)\rho\,dV$；对 $z$ 轴 $I_z=\iiint_\Omega(x^2+y^2)\rho\,dV$。
- **对称性**：若区域关于某直线/平面对称且被积函数是其奇函数，则积分为 $0$；若是偶函数，则是半区域积分的两倍。这能大幅简化计算。

## 关键推导与直觉

### 累次积分为什么等于重积分

把区域切成细长竖条，再在每条内沿 $y$ 积分得到"该 $x$ 处柱体截面的面积"，最后沿 $x$ 累加。Fubini 定理保证对可积（例如连续）函数，两种次序结果一致。操作上的直觉就是"先算一个方向再算另一个方向"。

### Jacobi 行列式的来源

坐标变换把 $uv$ 平面中的小矩形 $du\times dv$ 映到 $xy$ 平面中的小平行四边形，其两条边近似为 $(x_u\,du,\ y_u\,du)$ 与 $(x_v\,dv,\ y_v\,dv)$，面积为 $|J|\,du\,dv$。因此面积元素按 $|J|$ 缩放；代换时在积分中乘 $|J|$ 正是对面积缩放的补偿。$|J|$ 必须加绝对值，因为面积与定向无关。

### 球坐标体积元为什么含 $\rho^2\sin\varphi$

取 $\rho,\varphi,\theta$ 的三条坐标曲线，其 Jacobi 行列式的绝对值为 $\rho^2\sin\varphi$。直观上，半径为 $\rho$ 的球面上，纬度圈半径是 $\rho\sin\varphi$，经度方向弧长为 $\rho\sin\varphi\,d\theta$，经线方向为 $\rho\,d\varphi$，径向为 $d\rho$，三者相乘得到 $\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$。

## 常见误区

- **误区：极坐标下二重积分直接把 $dx\,dy$ 换成 $dr\,d\theta$。** → 正解：要乘 Jacobi 因子 $r$，即 $dx\,dy=r\,dr\,d\theta$；球坐标则乘 $\rho^2\sin\varphi$。
- **误区：交换积分次序只需把内外积分上下限对调。** → 正解：应先画区域图，重新确定另一组变量的不等式，上下限可能变为函数，不能机械对调。
- **误区：矩形区域上 $\iint_D f(x)g(y)\,d\sigma$ 总等于 $\int f\,dx\int g\,dy$。** → 正解：只有 $D$ 是矩形（积分区域可分离成两个区间的乘积）时才能分离；一般区域不能。
- **误区：变量代换时用 $J$ 本身而非 $|J|$。** → 正解：面积元素变换要取 Jacobi 行列式的绝对值。
- **误区：球坐标范围总是 $\varphi\in[0,2\pi]$。** → 正解：$\varphi$ 是与 $z$ 轴正向的夹角，取 $[0,\pi]$；$\theta\in[0,2\pi]$ 才是绕 $z$ 轴的角度。
- **误区：利用对称性时只要区域对称就认为积分为零。** → 正解：必须同时被积函数关于对称方向是奇函数才为零；若是偶函数则是两倍，不是零。
- **误区：变量代换可以随意使用，不必检查一一对应。** → 正解：变换需（除零测集外）一一、偏导数连续、$J\ne0$；否则可能重复或遗漏。

## 自查问题

1. 写出二重积分的黎曼和定义，并说明 $f=1$ 时它表示什么。
2. 交换 $\int_0^1dy\int_y^1f(x,y)\,dx$ 的积分次序，并画出积分区域。
3. 用极坐标计算 $\iint_D\sqrt{x^2+y^2}\,d\sigma$，其中 $D=\{x^2+y^2\le2x\}$。
4. 用球坐标计算半径为 $R$ 的球体的体积，并解释体积元中 $\rho^2\sin\varphi$ 的来源。
5. 一个关于 $yOz$ 平面对称、面密度为 $\rho(x,y)$ 的薄片，哪些分量上的积分可以化简？为什么？

（答案与解析见对应习题：`math/analysis/multiple-integral#1` 等。）
