---
id: physics/electromagnetism/electrostatic-field
title: 静电场与库仑定律
subject: physics
course: 电磁学
courseSlug: electromagnetism
order: 1
difficulty: 2
prerequisites: [math/analysis/definite-integral]
related: [physics/mechanics/work-energy, math/analysis/multivariable-differential]
tags: [静电场, 库仑定律, 电场强度, 电势]
---

# 静电场与库仑定律

## 定位

静电场是电磁学的起点：静止电荷在周围空间激发电场，电场又对置于其中的电荷施力。本节点用库仑定律和叠加原理回答"场从哪来、怎样算"，并引入电场强度 $\mathbf E$ 与电势 $\varphi$ 两个基本量，为后续高斯定理、导体与电介质、稳恒电流提供语言。

## 知识清单

- 电荷的量子化与守恒、点电荷模型
- 库仑定律（平方反比律）及其适用条件
- 电场强度定义、点电荷场强与场强叠加原理
- 电场线与等势面
- 连续电荷分布的场强计算（细棒、圆环、圆盘）
- 静电力做功、静电场的环路定理
- 电势能、电势与电势差、电势叠加
- 场强与电势的微分关系 $\mathbf E=-\nabla\varphi$
- 电偶极子及其远场

## 核心内容

### 1. 电荷与库仑定律

电荷是量子化的，任何电荷量都是基本电荷 $e=1.60\times10^{-19}\,\mathrm C$ 的整数倍；宏观过程电荷守恒。当带电体的线度远小于它到讨论点的距离时，可把它抽象为点电荷。两个点电荷在真空中的相互作用力为

$$
\mathbf F_{12}=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}\,\hat{\mathbf r}_{12},
\qquad
k=\frac{1}{4\pi\varepsilon_0}\approx 9.0\times10^{9}\ \mathrm{N\cdot m^2/C^2},
$$

其中 $\varepsilon_0\approx8.854\times10^{-12}\ \mathrm{C^2/(N\cdot m^2)}$ 为真空电容率，$\hat{\mathbf r}_{12}$ 由 $q_1$ 指向 $q_2$。同号电荷相斥、异号相吸；力满足牛顿第三定律。适用条件：真空中、静止点电荷（或电荷分布为球对称、均匀分布的情形）。在无限大均匀介质中，点电荷间的力只需把 $\varepsilon_0$ 换为 $\varepsilon_0\varepsilon_r$；有限大小介质中的极化效应更复杂，不能简单替换。

多个电荷同时存在时，力满足叠加原理：作用于某电荷的合力等于其他各电荷单独存在时作用力的矢量和。这是把连续电荷分布化为积分的基础。

### 2. 电场强度与场强叠加

定义电场强度

$$
\mathbf E=\frac{\mathbf F}{q_0},
$$

其中 $q_0$ 为充分小的正检验电荷，其引入不扰动原有电荷分布。单位是 $\mathrm{N/C}$（也等于 $\mathrm{V/m}$）。点电荷 $q$ 的场强为

$$
\mathbf E=\frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\hat{\mathbf r},
$$

场强叠加原理给出 $\mathbf E=\sum_i\mathbf E_i$，对连续分布 $ \mathbf E=\int \mathrm d\mathbf E=\int\frac{1}{4\pi\varepsilon_0}\frac{\mathrm dq}{r^2}\hat{\mathbf r}$。电场线从正电荷出发、止于负电荷或无穷远，切线方向为场强方向，线的疏密反映场强大小；电场线不相交，也不闭合。等势面处处与电场线垂直，且电场线指向电势降低的方向。

### 3. 电势能与电势

点电荷 $q_0$ 在点电荷 $q$ 的场中从 $A$ 移到 $B$，静电力做功

$$
W_{AB}=\int_A^B \mathbf F\cdot\mathrm d\mathbf l
=q_0\int_A^B \mathbf E\cdot\mathrm d\mathbf l
=\frac{q_0q}{4\pi\varepsilon_0}\left(\frac1{r_A}-\frac1{r_B}\right).
$$

功只取决于始末位置，与路径无关，因此静电力是保守力，静电场满足环路定理

$$
\oint \mathbf E\cdot\mathrm d\mathbf l=0 .
$$

相应地可以定义电势能 $U$，满足 $W_{AB}=U_A-U_B$；取无穷远为电势能零点，点电荷场的电势能为 $U=q_0q/(4\pi\varepsilon_0 r)$。定义电势

$$
\varphi(P)=\int_P^{\infty}\mathbf E\cdot\mathrm d\mathbf l,
\qquad
\varphi_{\text{点电荷}}=\frac{q}{4\pi\varepsilon_0 r},
$$

单位为伏特 $\mathrm V=\mathrm{J/C}$。电势差 $\varphi_A-\varphi_B=\int_A^B\mathbf E\cdot\mathrm d\mathbf l$。电势是标量，可正可负，叠加时直接代数相加：$\varphi=\sum_i kq_i/r_i$ 或 $\varphi=\int k\,\mathrm dq/r$。零电势点可任选，选择只影响电势的常数平移，不影响电势差与场强（有限电荷分布常取无穷远为零；无限大带电体则不能取无穷远为零）。

### 4. 场强与电势的微分关系

电势的空间变化率给出场强：

$$
\mathbf E=-\nabla\varphi,\qquad
E_x=-\frac{\partial\varphi}{\partial x},\ 
E_y=-\frac{\partial\varphi}{\partial y},\ 
E_z=-\frac{\partial\varphi}{\partial z}.
$$

负号表示场强指向电势降低最快的方向，大小等于电势的空间变化率的最大值。由电势求场强是微分，由场强求电势是积分，两者互为逆运算；利用电势叠加往往比直接做矢量积分的场强叠加更省事（先算标量电势，再求梯度）。

### 5. 典型连续分布与电偶极子

均匀带电圆环（半径 $R$、总电荷 $Q$）轴线上距圆心 $x$ 处，由对称性场强沿轴线：

$$
\varphi=\frac{kQ}{\sqrt{R^2+x^2}},\qquad
E_x=\frac{kQx}{(R^2+x^2)^{3/2}},
$$

方向背离圆环（$Q>0$ 且在 $x>0$ 处）。这是"先求电势再求梯度"的典型例子。均匀带电细棒在中垂线上距棒 $d$ 处的场强为 $E=\dfrac{k\lambda L}{d\sqrt{d^2+(L/2)^2}}$（$\lambda$ 为线电荷密度，$L$ 为棒长），方向垂直于棒；有限长时结果不能退化为无限长直导线的 $2k\lambda/d$，说明对称性与极限条件必须交代清楚。

电偶极子由相距 $l$、电荷 $\pm q$ 的一对点电荷构成，电偶极矩 $\mathbf p=q\mathbf l$，方向由负电荷指向正电荷。远场 $r\gg l$ 时

$$
\varphi=\frac{kp\cos\theta}{r^2},\qquad
E_r=\frac{2kp\cos\theta}{r^3},\quad
E_\theta=\frac{kp\sin\theta}{r^3}.
$$

在中垂线上 $\theta=90^\circ$，$\varphi=0$，但 $\mathbf E\ne0$，大小为 $kp/r^3$，方向与 $\mathbf p$ 相反。若偶极子处于外场中，所受合力矩 $\boldsymbol\tau=\mathbf p\times\mathbf E$，势能 $U_p=-\mathbf p\cdot\mathbf E$。

## 关键推导与直觉

### 从库仑定律到环路定理

点电荷场沿任意路径从 $A$ 到 $B$ 的线积分，只由径向距离决定，因为 $\hat{\mathbf r}\cdot\mathrm d\mathbf l=\mathrm dr$。故 $\int_A^B \mathbf E\cdot\mathrm d\mathbf l=kq(1/r_A-1/r_B)$，只与端点有关；沿闭合路径 $r$ 回到初值，积分为零。再由叠加原理，任意静电场的环路积分都为零。这条定理说明静电场是"无旋场"，也是换用标量电势描述静电场的根本原因：由保守性可以保证势函数存在，且 $\mathbf E=-\nabla\varphi$。

### 圆环场强的极值与极限

圆环轴线上 $E_x=kQx/(R^2+x^2)^{3/2}$。当 $x\to0$ 时 $E\to0$（对称性）；当 $x\to\infty$ 时 $E\sim kQ/x^2$，恢复点电荷场。令 $\mathrm dE/\mathrm dx=0$ 得 $x=R/\sqrt2$，此时 $E_{\max}=2kQ/(3\sqrt3\,R^2)$。直观上，环上各元在轴线上的场强都沿轴向；离环太近时各元方向太散，离环太远时 $1/r^2$ 衰减，中间某个位置叠加最有效。

### 为什么电偶极子的远场衰减更快

正负电荷距离很近，在远处它们的点电荷场一阶相消，剩下的正比于 $l/r$ 的偶极项，因此电势是 $1/r^2$ 而非 $1/r$。沿偶极轴两个电荷的场同向叠加，是 $2kp/r^3$；在中垂线上两场横向分量反向相消、剩余分量与 $\mathbf p$ 反向，是 $kp/r^3$。这一图像在讨论介质极化、分子电偶极矩时反复用到。

## 常见误区

- **误区：电场强度为零的地方，电势也一定为零。** → 正解：场强由电势的梯度决定。等量同号电荷连线中点的 $E=0$，但电势不为零；反过来 $\varphi=0$ 的点（如偶极子中垂线）场强通常也不为零。零电势点可任选，$\varphi$ 的值没有绝对意义。
- **误区：电势是矢量，方向沿电场线。** → 正解：电势是标量，叠加时代数相加；电势沿电场线降低，但"降低"描述的是空间分布，不是给电势附加方向。
- **误区：由 $\varphi$ 求 $E$ 时可以直接对 $\varphi$ 求导取正值。** → 正解：$\mathbf E=-\nabla\varphi$，负号不能丢，它正是"电场线指向电势降低方向"的数学表达。
- **误区：均匀带电圆环的场强可以整体用点电荷公式代替。** → 正解：点电荷公式只适用于距离远大于环半径的远场 $x\gg R$；环心处场强为零，不能代入点电荷场。
- **误区：介质中点电荷间的力一律把 $\varepsilon_0$ 改为 $\varepsilon_0\varepsilon_r$ 即可。** → 正解：仅无限大均匀介质中的点电荷适用；有限介质、界面情形要考虑极化电荷与边界条件，属于导体与电介质节点要处理的问题。

## 自查问题

1. 库仑定律在什么条件下适用？为什么说它是静电场理论的基础？
2. 写出点电荷场的电势并说明零势点选取；为什么无限大带电体不能取无穷远为零势点？
3. 如何说明静电场是保守场？这与电势的存在有什么关系？
4. 求均匀带电圆环轴线上的场强，并讨论 $x\to0$、$x\to\infty$ 两个极限的物理意义。
5. 为什么电偶极子的远场按 $1/r^3$ 衰减，而单点电荷按 $1/r^2$ 衰减？

（答案与解析见对应习题：`physics/electromagnetism/electrostatic-field#1` 等。）
