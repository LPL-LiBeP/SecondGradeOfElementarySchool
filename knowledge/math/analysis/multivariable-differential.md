---
id: math/analysis/multivariable-differential
title: 多元函数微分学
subject: math
course: 数学分析
courseSlug: analysis
order: 12
difficulty: 3
prerequisites: [math/analysis/derivative]
related: [math/analysis/multiple-integral, physics/electromagnetism/electrostatic-field]
tags: [多元微分, 偏导数, 全微分, 隐函数, 多元极值]
---

# 多元函数微分学

## 定位

把一元微分学推广到 $\mathbb R^n$ 上的函数。核心问题从"一条曲线上的变化率"变为"沿各个方向的变化率以及能否用一个线性函数局部逼近"，由此引出偏导数、方向导数、全微分、复合函数求导、隐函数存在定理与多元极值。多元情形下"偏导数存在"与"可微"不再等价，这是本章与一元情形最本质的差别。

## 知识清单

- 多元函数的极限与连续
- 偏导数、高阶偏导数与偏导数交换次序
- 方向导数与梯度
- 全微分及其存在条件、可微的充分条件
- 多元复合函数求导（链式法则）
- 隐函数存在定理与隐函数求导
- 多元函数的极值：必要条件、充分条件（Hesse 矩阵）
- 条件极值与 Lagrange 乘数法
- 闭区域上连续函数的最值

## 核心内容

### 1. 多元函数的极限与连续

设 $D\subset\mathbb R^2$，$(x_0,y_0)$ 是 $D$ 的聚点。$\lim_{(x,y)\to(x_0,y_0)}f(x,y)=A$ 指：对任意 $\varepsilon>0$，存在 $\delta>0$，当 $0<\sqrt{(x-x_0)^2+(y-y_0)^2}<\delta$ 且 $(x,y)\in D$ 时，$|f(x,y)-A|<\varepsilon$。它要求点以**任意方式、任意路径**趋于 $(x_0,y_0)$ 时极限都相同，比一元情形强得多。

若 $f$ 在 $D$ 上连续，则 $D$ 是**有界闭区域**时，$f$ 有界、取到最大值与最小值、一致连续。注意：有界闭区域（紧集）这一前提不能丢。

### 2. 偏导数与高阶偏导数

$f$ 在 $(x_0,y_0)$ 对 $x$ 的偏导数

$$
f_x(x_0,y_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x,y_0)-f(x_0,y_0)}{\Delta x}.
$$

它只描述沿坐标轴方向的变化率，且**固定其余变量**，因此偏导数存在只说明沿两条（或 $n$ 条）坐标方向的截线可导，不能推出连续。例如

$$
f(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2},&(x,y)\ne(0,0),\\[2pt]0,&(x,y)=(0,0)\end{cases}
$$

在原点两个偏导数都存在且等于 $0$，但 $f$ 在原点不连续（沿 $y=x$ 趋于 $\frac12\ne0$）。事实上，偏导数存在甚至不能推出偏导数在该点连续。

**二阶混合偏导数交换次序**：若 $f_{xy}$ 与 $f_{yx}$ 在 $(x_0,y_0)$ 某邻域内存在且在 $(x_0,y_0)$ 连续，则 $f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0)$。仅有"存在"是不够的，需要连续性。

### 3. 全微分与可微

设 $z=f(x,y)$ 在 $(x_0,y_0)$ 某邻域内有定义。若存在常数 $A,B$，使

$$
\Delta z=f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0)
=A\Delta x+B\Delta y+o(\rho),\qquad \rho=\sqrt{\Delta x^2+\Delta y^2},
$$

则称 $f$ 在 $(x_0,y_0)$ 处**可微**，全微分为

$$
dz=A\,dx+B\,dy.
$$

若 $f$ 在该点可微，则 $f$ 在该点连续，且 $A=f_x(x_0,y_0)$、$B=f_y(x_0,y_0)$，于是

$$
dz=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy.
$$

**可微的充分条件**：若 $f_x,f_y$ 在 $(x_0,y_0)$ 的某邻域内存在，且在 $(x_0,y_0)$ 连续，则 $f$ 在该点可微。注意这是充分条件，不是必要条件。

**几何意义**：全微分存在等价于曲面 $z=f(x,y)$ 在点 $(x_0,y_0,f(x_0,y_0))$ 处存在切平面，且切平面方程为

$$
z-f(x_0,y_0)=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0).
$$

**方向导数与梯度**：沿单位向量 $\boldsymbol l=(\cos\alpha,\cos\beta)$ 的方向导数

$$
\frac{\partial f}{\partial \boldsymbol l}=f_x\cos\alpha+f_y\cos\beta.
$$

梯度 $\nabla f=(f_x,f_y)$，其方向是方向导数最大的方向，最大值为 $|\nabla f|$；梯度垂直于等值线（面）。这些结论需 $f$ 可微（或偏导数连续）才成立，不可微时不能套用。

### 4. 多元复合函数求导（链式法则）

设 $z=f(u,v)$，$u=u(x,y)$，$v=v(x,y)$。若 $f$ 可微（更强于偏导存在），$u,v$ 可微，则

$$
\frac{\partial z}{\partial x}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial x},
\qquad
\frac{\partial z}{\partial y}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial y}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial y}.
$$

一般规律是"沿每条路径乘起来，再把各条路径相加"。抽象复合函数的二阶偏导要分清"对中间变量求偏导"与"对内层变量求偏导"，例如

$$
\frac{\partial^2 z}{\partial x^2}=\frac{\partial^2 f}{\partial u^2}\left(\frac{\partial u}{\partial x}\right)^2
+2\frac{\partial^2 f}{\partial u\partial v}\frac{\partial u}{\partial x}\frac{\partial v}{\partial x}
+\frac{\partial^2 f}{\partial v^2}\left(\frac{\partial v}{\partial x}\right)^2
+\frac{\partial f}{\partial u}\frac{\partial^2 u}{\partial x^2}
+\frac{\partial f}{\partial v}\frac{\partial^2 v}{\partial x^2}.
$$

### 5. 隐函数存在定理与隐函数求导

**单一方程**：设 $F(x,y)$ 在点 $P(x_0,y_0)$ 的某邻域内连续且有连续偏导数，$F(x_0,y_0)=0$，且 $F_y(x_0,y_0)\ne0$，则在 $P$ 的某邻域内方程 $F(x,y)=0$ 唯一确定一个连续可导的函数 $y=y(x)$ 满足 $y(x_0)=y_0$，且

$$
y'=-\frac{F_x}{F_y}.
$$

**方程组**：对 $F(x,y,z)=0$、$F_z\ne0$ 可确定 $z=z(x,y)$，且

$$
\frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\qquad
\frac{\partial z}{\partial y}=-\frac{F_y}{F_z}.
$$

$F_z\ne0$ 是关键条件，它保证方程对 $z$ 可以"解出"局部函数，并使得 $dz$ 能由 $dx,dy$ 线性决定。

### 6. 多元函数的极值

**必要条件**：若 $f$ 在 $(x_0,y_0)$ 取得极值且偏导数存在，则

$$
f_x(x_0,y_0)=0,\qquad f_y(x_0,y_0)=0
$$

（或偏导数不存在，如锥点）。满足此条件且可微的点称为驻点。

**充分条件**：设 $f$ 在驻点 $(x_0,y_0)$ 的某邻域内二阶偏导数连续，记

$$
A=f_{xx}(x_0,y_0),\quad B=f_{xy}(x_0,y_0),\quad C=f_{yy}(x_0,y_0),\quad \Delta=AC-B^2.
$$

则：

- $\Delta>0$ 且 $A<0$ 时为极大值；
- $\Delta>0$ 且 $A>0$ 时为极小值；
- $\Delta<0$ 时不是极值（鞍点，即 $AC<B^2$）；
- $\Delta=0$ 时判别法失效，需另行分析。

注意 $\Delta>0$ 时 $A$ 与 $C$ 同号，故也可以用 $C$ 的符号判断。

### 7. 条件极值：Lagrange 乘数法

求 $f(x,y)$ 在约束 $g(x,y)=0$ 下的极值。构造 Lagrange 函数

$$
L(x,y,\lambda)=f(x,y)+\lambda g(x,y).
$$

若 $f,g$ 可微、$\nabla g\ne0$（约束正则，即 $g_x,g_y$ 不全为零），则条件极值点满足

$$
\begin{cases}
f_x+\lambda g_x=0,\\
f_y+\lambda g_y=0,\\
g(x,y)=0.
\end{cases}
$$

$\lambda$ 是乘数，其数值在约束右端变化时有"灵敏度"意义。对多约束、多变量同理。正则条件是必须的：若 $\nabla g=0$ 处恰有极值，方程可能给出错误结论，须直接检验。

**闭区域上的最值**：先求区域内部的驻点与不可微点，再分别求边界上的最值（边界上化为一元问题或参数化），最后比较全部候选值。

## 关键推导与直觉

### 为什么偏导存在不能推出可微

可微要求差商 $\frac{\Delta z-f_x\Delta x-f_y\Delta y}{\rho}\to0$，即沿**所有**方向的一阶误差都是 $o(\rho)$；偏导数只固定两个坐标方向。函数 $xy/(x^2+y^2)$ 沿坐标轴始终为 $0$，偏导存在，但沿 $y=x$ 的线性误差是 $\frac12\rho$，除 $\rho$ 后不趋于零，故不可微。本质上，多元可微性要求"线性逼近在二维邻域上一致成立"。

### 为什么 Hesse 判别法长成 $AC-B^2$

把 $f$ 在驻点处展开到二阶：

$$
f(x_0+\Delta x,y_0+\Delta y)\approx f(x_0,y_0)+\frac12\left(A\Delta x^2+2B\Delta x\Delta y+C\Delta y^2\right).
$$

二次型正定对应极小、负定对应极大，其判别式正是 $AC-B^2$：正定时 $AC-B^2>0$ 且 $A>0$；负定时 $AC-B^2>0$ 且 $A<0$；$AC-B^2<0$ 时二次型不定，驻点附近同时有增有减，故不是极值。

### 隐函数定理的条件在做什么

$F_y\ne0$ 保证方程关于 $y$ 的导数不为零，于是由单变量隐函数定理可在局部解出 $y(x)$；在二元情形 $F_z\ne0$ 保证 $F$ 关于 $z$ 的偏导非零，从而约束曲面可以表成图。若 $F_z=0$，曲面可能竖直或退化，局部不能表示成 $z=z(x,y)$，结论可能失效。

## 常见误区

- **误区：偏导数存在且连续就等价于可微。** → 正解：偏导数存在只描述坐标方向；即使偏导数存在也不一定可微。偏导数在邻域内存在且连续才是可微的充分条件。
- **误区：多元函数可导（偏导存在）必连续。** → 正解：一元可导推出连续，多元不成立；$xy/(x^2+y^2)$ 是反例（偏导存在但不连续）。
- **误区：方向导数公式 $\partial f/\partial\boldsymbol l=\nabla f\cdot\boldsymbol l$ 总成立。** → 正解：需 $f$ 可微；否则方向导数可能不存在或不能用该公式。
- **误区：二阶混合偏导数相等对任何函数都成立。** → 正解：需要 $f_{xy},f_{yx}$ 在邻域内存在且在该点连续；仅有存在性不够。
- **误区：Hesse 判别式中 $\Delta=0$ 时点是极值或不是极值。** → 正解：$\Delta=0$ 判别失效，需要更高阶分析或直接考察函数。
- **误区：Lagrange 乘数法对方程 $g(x,y)=0$ 上所有点都适用。** → 正解：需要 $\nabla g\ne0$（约束正则）；在 $\nabla g=0$ 的点必须单独检查。
- **误区：隐函数求导时把 $z$ 当常数。** → 正解：$z=z(x,y)$，对 $x$ 求导要乘 $z_x$（即 $F_x+F_z z_x=0$），不能遗漏 $F_z$ 与 $z_x$ 项。

## 自查问题

1. 举一个偏导数存在但不连续的函数，并说明它为什么不可微。
2. 写出全微分的定义与几何意义，并说明"偏导数连续"与"可微"之间的关系。
3. $z=f(x+y,xy)$ 视为可微函数，求 $\partial z/\partial x$ 与 $\partial^2 z/\partial x\partial y$。
4. 用 Hesse 判别法求 $f(x,y)=x^3-3x+y^2$ 的所有极值。
5. 用 Lagrange 乘数法求 $x^2+y^2$ 在约束 $x+y=1$ 下的最小值，并检查约束正则性。

（答案与解析见对应习题：`math/analysis/multivariable-differential#1` 等。）
