---
id: physics/theoretical-mechanics/hamilton-equations
title: 哈密顿正则方程
subject: physics
course: 理论力学
courseSlug: theoretical-mechanics
order: 4
difficulty: 3
prerequisites: [physics/theoretical-mechanics/lagrangian-mechanics]
related: []
tags: [哈密顿量, 正则方程, 相空间, 能量守恒]
---

# 哈密顿正则方程

## 定位

拉格朗日力学的等价改写：用 Legendre 变换把广义速度换成广义动量，得到坐标与动量对称的一阶方程组。它把 $2s$ 维相空间引入力学，是正则变换、哈密顿–雅可比理论、统计力学与量子力学的共同语言。

## 知识清单

- Legendre 变换与哈密顿量 $H(q,p,t)$
- 哈密顿正则方程（Hamilton 方程）
- 正则变量、相空间与相流
- 能量守恒与 $H$ 的物理意义
- 由正则方程恢复拉格朗日方程
- 循环坐标与正则动量的守恒
- 应用：谐振子、中心力、带电粒子、刚体

## 核心内容

### 1. 从拉格朗日量到哈密顿量

定义**广义动量**

$$
p_i=\frac{\partial L}{\partial\dot q_i},
$$

并对 $L(q,\dot q,t)$ 关于 $\dot q$ 作 Legendre 变换：

$$
H(q,p,t)=\sum_i p_i\dot q_i-L(q,\dot q,t),
\qquad
\text{其中 }\dot q_i\text{ 用 }(q,p)\text{ 反解}.
$$

变换存在的条件是 Hessian $\partial^2L/\partial\dot q_i\partial\dot q_j$ 非奇异（非退化）。对 $L=T-V$ 且 $T=\frac12\dot q^{\mathsf T}M(q)\dot q$ 的标准系统，$\dot q_i$ 可以显式解出，且

$$
H=T+V
$$

恰为总机械能。$H$ 显含时间当且仅当 $L$ 显含时间；$H$ 在正则变换下与 $L$ 相差一个全导数（见变分原理节点）。

### 2. 哈密顿正则方程

对 $H(q,p,t)$ 做 Full Legendre 微分并利用拉格朗日方程，得到

$$
\dot q_i=\frac{\partial H}{\partial p_i},\qquad
\dot p_i=-\frac{\partial H}{\partial q_i},\qquad i=1,\dots,s.
$$

这 $2s$ 个一阶方程完全等价于 $s$ 个二阶拉格朗日方程。坐标与动量地位对称（只差一个负号），构成**正则变量** $(q_i,p_i)$。直接求 $H$ 的全时间导数：

$$
\frac{dH}{dt}=\sum_i\left(\frac{\partial H}{\partial q_i}\dot q_i+\frac{\partial H}{\partial p_i}\dot p_i\right)+\frac{\partial H}{\partial t}
=\frac{\partial H}{\partial t},
$$

所以 $H$ 不显含时间时守恒，这就是**能量守恒**，其证明比拉格朗日框架下更直接。

### 3. 相空间与确定性

$2s$ 维空间中的一点 $(q,p)$ 给出系统的完整初始状态，正则方程是相空间中的一阶自治方程组。解的存在唯一性定理（局部 Lipschitz 条件下）保证：给定初始点，轨迹唯一确定。每条轨迹在相空间中没有交叉，这正是经典决定论的数学形式。一维系统可用相图直观描述：等能线 $H(q,p)=E$ 就是相轨迹，平衡点为 $(\partial H/\partial q,\partial H/\partial p)$ 同时为零的点。

### 4. 循环坐标与守恒律

若 $H$ 不显含 $q_j$，则由 $\dot p_j=-\partial H/\partial q_j=0$ 得 $p_j$ 守恒。若 $H$ 不显含 $p_j$，则 $\dot q_j=\partial H/\partial p_j=0$，该坐标是“平凡”的。后一种情形常通过变换把它消去（见正则变换）。

### 5. 典型例子

**一维谐振子**：$H=\frac{p^2}{2m}+\frac12m\omega^2q^2$，方程为 $\dot q=p/m$、$\dot p=-m\omega^2q$，解为 $q=A\cos(\omega t+\phi)$，相轨迹是椭圆。

**中心力场**：$H=\frac{p_r^2}{2m}+\frac{p_\varphi^2}{2mr^2}+V(r)$，$\dot p_\varphi=0$（角动量守恒）；$p_\varphi=L$ 使有效势出现在 $p_r$ 的方程中。

**带电粒子**：$H=\frac{1}{2m}(\mathbf p-q\mathbf A)^2+q\phi$，正则动量 $\mathbf p=m\mathbf v+q\mathbf A$，与机械动量 $m\mathbf v$ 不同。

## 关键推导与直觉

### Legendre 变换的几何意义

$L$ 是“速度的图像”，$H$ 是“动量的图像”。Legendre 变换把函数用切线的截距重新编码：$H=p\dot q-L$ 是 $L$ 在斜率 $p$ 处的截距。由于 $\partial H/\partial q=-\partial L/\partial q$、$\partial H/\partial p=\dot q$，正则方程就是“切线斜率与截距的互换关系”，也是拉格朗日方程的一阶化。变换非奇异的条件对应速度—动量关系可逆，这正是动能项非退化的要求。

### 正则方程为什么给出能量守恒

$L$ 不显含时间时，由拉格朗日方程可得 $\frac{d}{dt}(\sum\dot q_ip_i-L)=0$，这正是 $H$。而正则方程下对 $\frac{dH}{dt}$ 的直接计算表明，时间依赖只能来自 $H$ 的显式时间依赖，不会来自 $q,p$ 的演化。这解释了为什么“$L$ 不显含时间”在拉格朗日力学里需要附加 $T$ 为齐次二次的条件，而在哈密顿力学里化作一个干净的命题：$H$ 的定义已经用上了 $p=\partial L/\partial\dot q$。

### 正则变量与“对称性”

常数 $-\partial H/\partial q_i$ 是作用于 $p_i$ 的“广义力”，$\partial H/\partial p_i$ 是“广义速度”。这种 $q\leftrightarrow p$ 的对称性是正则变换、泊松括号与量子力学对易关系的根源；数学上它对应相空间的辛结构（symplectic structure）。

## 常见误区

- **误区：$H$ 总是等于 $T+V$。** → 正解：对 $L=T(\dot q)-V(q)$ 且 $T$ 二次齐次时成立；若势含速度、$T$ 非二次或约束显含时间，需按 Legendre 变换定义计算。
- **误区：正则动量就是 $m\dot q$。** → 正解：$p_i=\partial L/\partial\dot q_i$，对旋转坐标是角动量，对带电粒子是 $m\mathbf v+q\mathbf A$，对磁场中的速度相关项也不相同。
- **误区：正则方程中的 $q$ 与 $p$ 地位完全对称。** → 正解：$\dot q=+\partial H/\partial p$ 而 $\dot p=-\partial H/\partial q$，差一个负号；这一负号对应相空间的辛结构。
- **误区：$H$ 不显含时间等价于 $L$ 不显含时间。** → 正解：两者通过 Legendre 变换联系，$H$ 显含时间当且仅当 $L$ 显含时间；但要区分“$H$ 守恒”与“$H=H(q,p)$”的额外条件。
- **误区：相轨迹可以相交，只要位置和速度相同。** → 正解：相交意味着同一点有两个不同的后续，违反方程的解的唯一性；相轨迹只能重合不能交叉。

## 自查问题

1. 写出从 $L$ 到 $H$ 的 Legendre 变换，说明为什么要求动能对速度的 Hessian 非奇异。
2. 证明 $\frac{dH}{dt}=\frac{\partial H}{\partial t}$，并据此说明能量守恒的条件。
3. 谐振子的相轨迹是什么形状？能量改变时形状如何变化？
4. 带电粒子在磁场中的正则动量与机械动量有何区别？它如何改变哈密顿形式？
5. 为什么一维系统的相轨迹不能相交？举出一个相轨迹闭合的例子。
