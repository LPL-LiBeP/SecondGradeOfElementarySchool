---
id: physics/theoretical-mechanics/lagrangian-mechanics
title: 拉格朗日力学
subject: physics
course: 理论力学
courseSlug: theoretical-mechanics
order: 1
difficulty: 3
prerequisites: [physics/mechanics/work-energy, math/analysis/multivariable-differential]
related: [physics/mechanics/newton-laws]
tags: [拉格朗日量, 广义坐标, 拉格朗日方程, 约束]
---

# 拉格朗日力学

## 定位

分析力学的起点。它把牛顿方程改写成用**广义坐标**表述的 Euler–Lagrange 方程，从而系统处理约束、减少自由度，并自然导出动量与能量守恒。本节点是后续变分原理、哈密顿力学、正则变换与场论的共同基础。

## 知识清单

- 约束的分类：完整/非完整、理想约束、定常/非定常
- 广义坐标与自由度的选取
- 拉格朗日量 $L=T-V$ 与拉格朗日方程的建立
- 广义力、非保守外力的处理、耗散函数
- 对称性与循环坐标：广义动量守恒与能量守恒
- 约束反力的恢复（拉格朗日乘子法）
- 典型系统：单摆、双摆、珠子在旋转环上、刚体、带电粒子在电磁场中

## 核心内容

### 1. 约束与广义坐标

约束是限制系统运动的几何或运动学条件。形如 $f(\mathbf r_1,\dots,\mathbf r_N,t)=0$ 的约束称为**完整约束**（holonomic），只含位置与时间；若还含速度且不能积分成位置关系（如 $a_x\dot x+a_y\dot y=0$ 且不可积），则是**非完整约束**。完整约束可以把 $3N$ 个笛卡尔坐标降到 $s=3N-k$ 个独立的**广义坐标** $q_1,\dots,q_s$。例如长度为 $l$ 的单摆只有一个自由度，取摆角 $\theta$ 即可。

**理想约束**指约束反力对任意虚位移所做的虚功为零：$\sum_i\mathbf F_i^{(c)}\cdot\delta\mathbf r_i=0$。光滑接触面、刚性杆、无摩擦铰链都满足这一点。理想约束下，约束反力不出现在拉格朗日方程中，这正是分析力学处理约束的优势所在。

### 2. 拉格朗日量与拉格朗日方程

对保守的完整系统，定义**拉格朗日量**

$$
L(q,\dot q,t)=T-V,
$$

其中 $T$ 用广义速度表示、$V$ 用广义坐标表示（允许显含时间）。运动方程为

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=0,\qquad i=1,\dots,s.
$$

这是一组 $s$ 个二阶常微分方程，与系统的自由度数相同。适用条件：完整约束、理想约束、力可由势 $V$（可为速度相关的情形需另行处理）导出。方程对坐标变换具有不变性——在任意广义坐标下形式不变，这是拉格朗日方法的根本优点。

### 3. 广义力与非保守力

当某些力不能写入势能时，引入**广义力**

$$
Q_j=\sum_i \mathbf F_i\cdot\frac{\partial\mathbf r_i}{\partial q_j}.
$$

方程变为

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=Q_j.
$$

若阻力与速度线性相关，可引入 Rayleigh 耗散函数 $\mathcal F=\frac12\sum_{ij}c_{ij}\dot q_i\dot q_j$，取 $Q_j=-\partial\mathcal F/\partial\dot q_j$。带电粒子在电磁场中的拉格朗日量为

$$
L=\frac12 m v^2-q\phi+q\mathbf A\cdot\mathbf v,
$$

其中势 $V=q\phi-q\mathbf A\cdot\mathbf v$ 含速度，但广义势机制仍给出正确的洛伦兹力方程。

### 4. 对称性与守恒律

若 $L$ 不显含某个广义坐标 $q_j$（**循环坐标**），则 $\partial L/\partial q_j=0$，于是

$$
p_j=\frac{\partial L}{\partial\dot q_j}=\text{const}.
$$

这就是广义动量守恒，是 Noether 定理在力学中的最简形式：**空间平移对称性对应动量守恒，空间转动对称性对应角动量守恒。** 若 $L$ 不显含时间，则

$$
E=\sum_j\dot q_j\frac{\partial L}{\partial\dot q_j}-L=T+V=\text{const}
$$

（仅当 $T$ 是广义速度的二次齐次函数、$V$ 与速度无关时成立）。注意守恒的“能量”是哈密顿量 $H$，而 $H=T+V$ 需要附加条件。

### 5. 约束反力的恢复

若还要求约束反力，可对每个约束引入拉格朗日乘子 $\lambda_a$，用

$$
\frac{d}{dt}\frac{\partial T}{\partial\dot q_j}-\frac{\partial T}{\partial q_j}=Q_j+\sum_a\lambda_a\frac{\partial f_a}{\partial q_j}
$$

联合约束方程求解；$\lambda_a$ 与约束反力成正比。这说明拉格朗日方程并未“丢失”约束信息，只是把约束反力从方程中消去以获得最少的方程数。

## 关键推导与直觉

### 从 $\delta$ 原理看拉格朗日方程

达朗贝尔原理（D'Alembert）把理想约束反力消去，得到

$$
\sum_i\left(\mathbf F_i-m_i\ddot{\mathbf r}_i\right)\cdot\delta\mathbf r_i=0.
$$

将 $\mathbf r_i=\mathbf r_i(q,t)$ 代入，用虚位移展开后分部积分（固定端点），即得 Euler–Lagrange 方程。整个推导只用了理想约束条件，因此结论适用于任意完整、理想的保守系统。这条路线与“最小作用量原理”等价（见变分原理节点）。

### 为什么是 $L=T-V$ 而不是 $T+V$

$L$ 中的势能项取负号，是由拉格朗日方程对位置导数的要求决定的：$\partial L/\partial q=-\partial V/\partial q$ 要在方程右边产生力 $-\partial V/\partial q$。若取 $T+V$，势能会以错误符号进入运动方程。经典力学中 $L$ 的具体形式并非由第一性原理唯一确定，而是通过“给出正确运动方程且满足对称性”来确定，相差全导数 $\frac{d}{dt}F(q,t)$ 的两个 $L$ 给出相同的运动方程。

### 广义坐标下约束自动满足

约束被直接编码在 $\mathbf r_i(q,t)$ 的变换关系中，因此方程只含 $s$ 个独立变量，不需要再求解约束反力。选坐标时要保证各 $q_j$ 相互独立，否则方程会退化或重复计数。

## 常见误区

- **误区：拉格朗日量总是 $L=T+V$。** → 正解：保守完整系统取 $L=T-V$；符号错了就无法给出正确的运动方程。
- **误区：广义坐标可以任取，但个数越多越好。** → 正解：广义坐标必须互相独立，个数等于系统自由度；冗余坐标会引入虚假方程或约束不一致。
- **误区：拉格朗日方程只适用于保守系统。** → 正解：非保守力可通过广义力 $Q_j$ 进入，耗散力可用 Rayleigh 函数，电磁场可用含速度的广义势。
- **误区：$L$ 不显含时间就一定意味着机械能守恒。** → 正解：守恒的是哈密顿量 $H=\sum\dot q_jp_j-L$；只有 $T$ 为速度二次齐次且 $V$ 不依赖速度时才有 $H=T+V$。
- **误区：约束反力在任何方法里都可忽略。** → 正解：只有在理想约束且我们只求运动（不求约束力）时才能消去；求约束力需用乘子法或反过来解牛顿方程。
- **误区：广义动量就是 $m\dot q$。** → 正解：广义动量是 $p_j=\partial L/\partial\dot q_j$，对旋转坐标是角动量，对带电粒子还含 $qA_j$ 项。

## 自查问题

1. 为什么在拉格朗日方程中约束反力自动消失？其背后的约束条件是什么？
2. 一个珠子在竖直放置的光滑圆环上自由滑动，如何选取广义坐标并写出 $L$ 与运动方程？
3. $L$ 不显含时间与能量守恒之间还差什么条件？若 $T$ 不显含时间但含 $\dot q$ 的次幂会怎样？
4. 如何用拉格朗日乘子法恢复约束反力？举一个需要求约束反力的例子。
5. 带电粒子在电磁场中的含速度广义势是如何写出洛伦兹力的？
