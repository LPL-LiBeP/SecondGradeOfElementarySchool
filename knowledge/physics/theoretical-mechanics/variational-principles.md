---
id: physics/theoretical-mechanics/variational-principles
title: 变分原理与最小作用量
subject: physics
course: 理论力学
courseSlug: theoretical-mechanics
order: 2
difficulty: 4
prerequisites: [physics/theoretical-mechanics/lagrangian-mechanics]
related: []
tags: [变分原理, 最小作用量, Euler-Lagrange方程]
---

# 变分原理与最小作用量

## 定位

把拉格朗日力学统一到一条变分原理之下：真实轨道使作用量取驻值。它是分析力学的逻辑起点，也是后续场论中变分求场方程、Noether 定理与路径积分的思想源头。

## 知识清单

- 泛函与变分的概念；固定端点变分
- 作用量与 Hamilton 原理（最小作用量原理）
- Euler–Lagrange 方程的变分推导
- 变分法基本引理、边界项与自然边界条件
- 第一类/第二类拉格朗日方程与约束、乘子
- 变分原理在多个自由度与连续场中的推广
- 对称性与 Noether 定理的初步形式

## 核心内容

### 1. 泛函与作用量

**泛函**是把函数映为实数的映射。对系统给定一条轨道 $q(t)$，定义**作用量**

$$
S[q]=\int_{t_1}^{t_2}L\big(q(t),\dot q(t),t\big)\,dt.
$$

**Hamilton 原理（最小作用量原理）**：在固定端点 $q(t_1)=q_1$、$q(t_2)=q_2$ 的一切允许轨道中，真实轨道使 $S$ 取驻值（一阶变分为零），即

$$
\delta S=\int_{t_1}^{t_2}\left(\frac{\partial L}{\partial q}\delta q+\frac{\partial L}{\partial\dot q}\delta\dot q\right)dt=0.
$$

它是一条“整体”判据：比较的是整段轨道，而不是逐点的力平衡。

### 2. 变分推导与 Euler–Lagrange 方程

对第二项分部积分：

$$
\int_{t_1}^{t_2}\frac{\partial L}{\partial\dot q}\delta\dot q\,dt
=\left[\frac{\partial L}{\partial\dot q}\delta q\right]_{t_1}^{t_2}
-\int_{t_1}^{t_2}\frac{d}{dt}\frac{\partial L}{\partial\dot q}\delta q\,dt.
$$

固定端点意味着边界处 $\delta q=0$，边界项消失。由**变分法基本引理**（$\delta q$ 任意），得到

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q}-\frac{\partial L}{\partial q}=0.
$$

多自由度时对每个 $q_i$ 各得一式。推导要点有三：固定端点、$\delta q$ 与 $\delta\dot q$ 的关系、分部积分后边界项为零。若端点自由，则边界项给出**自然边界条件** $\partial L/\partial\dot q=0$。

### 3. 作用量的可加性与 $L$ 的非唯一性

作用量是 $L$ 对时间的积分，具有可加性；轨道分段时总作用量等于各段之和。若将 $L$ 换成

$$
L'=L+\frac{d}{dt}F(q,t),
$$

则 $S'=S+F(q_2,t_2)-F(q_1,t_1)$，在固定端点下只差一个常数，变分不变，运动方程相同。这说明拉格朗日量只在“相差全导数”的意义下唯一，这一自由度在后来的规范理论中会反复出现。

### 4. 约束与乘子的变分处理

若用多余坐标并加约束 $f_a(q,t)=0$，可在作用量中加乘子项

$$
S'=\int\left[L+\sum_a\lambda_a(t)f_a(q,t)\right]dt,
$$

对 $q$ 与 $\lambda$ 同时变分，得到

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}
=\sum_a\lambda_a\frac{\partial f_a}{\partial q_i},
\qquad f_a=0.
$$

乘子 $\lambda_a$ 与约束反力相关。非完整约束的变分处理需要更小心（Chetaev 条件），不能简单地把约束视为“可积”。

### 5. 从离散到连续场

把 $q_i(t)\to\phi(x,t)$、$L\to\mathcal L(\phi,\partial_\mu\phi)$ 代换，得到场的作用量

$$
S[\phi]=\int\mathcal L\,d^4x,
$$

变分给出 Euler–Lagrange 场方程

$$
\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}-\frac{\partial\mathcal L}{\partial\phi}=0.
$$

这一步是从“质点力学”通往“经典场论（电动力学、广义相对论）”的桥梁。连续时间平移对称性对应能量守恒，空间平移、转动对称性对应动量与角动量守恒，这就是 Noether 定理的物理内容。

## 关键推导与直觉

### 为什么最小作用量给出运动方程

在真实轨道附近取变分 $\delta q$，$S$ 的一阶变化为零。从物理图像看，作用量是 $L$ 沿轨道的积分；若在 $q$ 上加一个局域扰动，一阶变化反映“这一小段轨道对整体 $S$ 的贡献”。要求对每个局部扰动都不变，就等价于局部地满足 Euler–Lagrange 方程——这是把全局极值条件化为逐点微分方程的关键。变分基本引理把“积分对任意 $\delta q$ 为零”转化为“被积系数处处为零”，正是这一局部化的技术手段。

### 边界项为何是自然边界条件

固定端点时 $\delta q$ 在两端为零，边界项 $[\partial L/\partial\dot q\,\delta q]$ 自动消失，所以方程不含端点值；端点自由时边界项必须单独为零，给出 $\partial L/\partial\dot q|_{t_1,t_2}=0$。例如自由粒子端点自由时，这个条件说明动量在端点也为零——对应“自由端不受力”。

### 与最小作用量名称的辨析

Hamilton 原理只要求作用量取**驻值**，并非总是取最小值。真正使 $S$ 最小的是短时间、小位移的路径；“最小作用量”是历史遗留的称呼，更准确的表述是“驻值原理”。在弯曲时空或长程路径中作用量甚至可能是鞍点。

## 常见误区

- **误区：最小作用量原理要求作用量取全局最小值。** → 正解：原理只要求一阶变分为零（驻值），最小、最大、鞍点都可能满足 Euler–Lagrange 方程。
- **误区：变分时 $\delta\dot q$ 与 $\delta q$ 无关。** → 正解：$\delta\dot q=\frac{d}{dt}\delta q$，二者由同一变分函数联系，分部积分正是基于这一点。
- **误区：$L$ 的选择是唯一的。** → 正解：相差任意 $q,t$ 的全导数给出相同运动方程；物理上只可确定到这种程度。
- **误区：变分原理只能处理保守系统。** → 正解：非保守力可通过广义力或耗散项加入作用量；变分法的结构可容纳含速度的广义势。
- **误区：拉格朗日乘子法对非完整约束也自动成立。** → 正解：乘子法对完整（可积）约束标准有效，非完整约束需要额外假设，结论不总成立。

## 自查问题

1. 写出作用量的变分推导，指出固定端点条件在何处起作用。
2. 若端点自由，会得到什么样的边界条件？用一个例子验证。
3. 证明 $L'=L+\frac{d}{dt}F(q,t)$ 与 $L$ 给出相同的运动方程。
4. 说明约束乘子 $\lambda_a$ 的物理含义，并解释它与约束反力的联系。
5. 为什么说离散时间平移对称性对应能量守恒？由此理解连续场的 Noether 定理。
