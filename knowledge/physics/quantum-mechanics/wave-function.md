---
id: physics/quantum-mechanics/wave-function
title: 波函数与 Schrödinger 方程
subject: physics
course: 量子力学
courseSlug: quantum-mechanics
order: 1
difficulty: 3
prerequisites: [math/analysis/function-series, math/algebra/eigenvalues-jordan, physics/optics/interference]
related: [math/algebra/linear-space, chemistry/inorganic/atomic-structure, physics/optics/interference]
tags: [波函数, 薛定谔方程, 概率诠释, 不确定性原理]
---

# 波函数与 Schrödinger 方程

## 定位

这是量子力学的第一性原理入口。经典力学用相空间中的确定轨道描述粒子，量子力学则改用复值波函数 $\psi(\mathbf r,t)$ 描述状态，其模方给出概率密度。本节点建立概率诠释、Schrödinger 方程与定态解法，是后续算符与表象、一维势、角动量等全部内容的出发点。

## 知识清单

- 微观粒子的波粒二象性与 de Broglie 关系
- 波函数的统计诠释（Born 规则）、归一化与叠加原理
- 概率流密度与连续性方程
- 不确定性原理及其物理含义
- Schrödinger 方程（含时与定态）
- 定态分离变量、边界条件与束缚态判定
- 自由粒子平面波、波包与动量算符的引入

## 核心内容

### 1. 波函数与概率诠释

微观体系的状态由复值函数 $\psi(\mathbf r,t)$ 完全描述。Born 假定：在 $t$ 时刻、在 $\mathbf r$ 附近体积元 $d^3r$ 内发现粒子的概率为 $|\psi|^2 d^3r$，即概率密度 $\rho=\psi^*\psi$。因此 $|\psi|$ 本身没有直接物理意义，但整体相位在干涉中不可忽略。

归一化条件为

$$
\int |\psi(\mathbf r,t)|^2\,d^3r=1.
$$

有限体积内运动的粒子要求 $\psi$ 平方可积；若积分发散（平面波），可用箱归一化或构造波包处理。归一化只能确定到整体相位，故 $\psi$ 与 $e^{i\alpha}\psi$ 描述同一状态。多粒子情形的概率密度定义在 $3N$ 维位形空间上：$|\Psi(\mathbf r_1,\dots,\mathbf r_N,t)|^2$。

概率流密度为

$$
\mathbf j=\frac{\hbar}{2mi}\left(\psi^*\nabla\psi-\psi\nabla\psi^*\right),
$$

它满足连续性方程 $\partial_t\rho+\nabla\cdot\mathbf j=0$。这是含时 Schrödinger 方程与 $i\hbar$ 结构的直接结果，保证总概率守恒。

### 2. 不确定性原理

位置与动量不能同时具有确定值：

$$
\Delta x\,\Delta p_x\ge \frac{\hbar}{2}.
$$

这里的 $\Delta$ 是统计标准差（对同一状态重复测量的标准差），不是仪器误差。它来自波函数的傅里叶结构：若位置分布很窄，波函数在坐标空间高度局域，则其动量分布必然很宽。

能量-时间关系 $\Delta E\,\Delta t\gtrsim\hbar$ 需要谨慎理解：时间不是可观测量，没有时间算符，$\Delta t$ 应理解为状态变化或衰变的特征时间尺度，而不是一次能量测量的“扰动时间”。对任意两个不对易可观测量，由 Cauchy–Schwarz 不等式可得

$$
\Delta A\,\Delta B\ge \frac12\left|\langle[\hat A,\hat B]\rangle\right|.
$$

### 3. Schrödinger 方程

含时 Schrödinger 方程为

$$
i\hbar\frac{\partial\psi}{\partial t}
=\hat H\psi
=-\frac{\hbar^2}{2m}\nabla^2\psi+V(\mathbf r,t)\psi.
$$

它不能由经典力学逻辑地“推导”，而是一个基本假设；其合理性来自两方面。对自由粒子平面波 $\psi\propto e^{i(\mathbf k\cdot\mathbf r-\omega t)}$ 代入，给出 $\hbar\omega=\hbar^2k^2/(2m)$，即 $E=p^2/(2m)$，与 de Broglie 关系 $E=\hbar\omega$、$\mathbf p=\hbar\mathbf k$ 一致；且方程对 $\psi$ 线性，从而容许叠加原理。

若势能不显含时间，令 $\psi(\mathbf r,t)=\phi(\mathbf r)e^{-iEt/\hbar}$，得定态方程

$$
\hat H\phi=E\phi.
$$

分离变量成立的关键是 $\hat H$ 不含 $t$。此时概率密度不随时间变化，故称定态；允许的能量 $E$ 由边界条件决定。一般解是定态叠加

$$
\psi(\mathbf r,t)=\sum_n c_n\phi_n(\mathbf r)e^{-iE_nt/\hbar},
$$

其中 $|c_n|^2$ 是测得能量 $E_n$ 的概率（在 $\phi_n$ 归一、正交时）。

### 4. 边界条件与解的物理要求

波函数必须满足适当的边界条件：单值、有限，在势能有限处连续；一阶导数在势能有限跃变处连续，而在无限大跃变处不必连续，但 $\psi$ 本身仍连续。例如无限深势阱外势能无穷大，要求阱外 $\psi=0$。束缚态要求 $\psi\to0$（$r\to\infty$），能量离散；散射态能量连续，用入射波与出射波的组合描述。一维束缚态中，基态无节点，节点数随能级升高而增加。

## 关键推导与直觉

### de Broglie 关系怎样“迫使” Schrödinger 方程的形式

对自由粒子，尝试平面波 $\psi=Ae^{i(kx-\omega t)}$。要求 $E=\hbar\omega$、$p=\hbar k$ 以及非相对论能量 $E=p^2/(2m)$。若把 $E$ 对应为 $i\hbar\partial_t$、把 $p$ 对应为 $-i\hbar\partial_x$，则能量关系变成

$$
i\hbar\partial_t\psi=-\frac{\hbar^2}{2m}\partial_x^2\psi.
$$

这说明 Schrödinger 方程的结构来自“把经典能量关系中的能量、动量替换为相应微分算符”。但“为什么可以这样替换”是量子力学的基本假设，而不是经典逻辑的产物。

### 为什么归一化不随时间改变

用含时方程乘以 $\psi^*$，减去其复共轭乘以 $\psi$，得到连续性方程 $\partial_t\rho+\nabla\cdot\mathbf j=0$。对全空间积分并用散度定理：

$$
\frac{d}{dt}\int|\psi|^2d^3r=-\oint \mathbf j\cdot d\mathbf S=0,
$$

只要波函数在无穷远足够快衰减。因此归一化与方程自洽，概率诠释是稳定的。

## 常见误区

- 误区：波函数是“物质波”，电子像水波一样在空间摊开。 → 正解：$\psi$ 是概率幅，不是可直接测量的物理场；测量到电子总是在某个局域点，$|\psi|^2$ 给出的是概率密度。
- 误区：不确定性原理是因为仪器精度不够或测量会扰动粒子。 → 正解：它源于状态本身的波函数结构，是内在统计性质；即使理想测量也成立。
- 误区：归一化后 $\psi$ 就完全确定。 → 正解：整体相位 $e^{i\alpha}$ 物理等价；但不同态之间的相对相位决定干涉效应。
- 误区：含时方程对任意势能都能分离出 $e^{-iEt/\hbar}$ 的定态。 → 正解：分离变量要求 $\hat H$ 不显含时间；一般含时势需要叠加或含时微扰处理。
- 误区：能量本征值可以是连续任意值。 → 正解：束缚态边界条件导致能量离散；散射态才具有连续谱。

## 自查问题

1. 为什么 $|\psi|^2$ 是概率密度而不是 $|\psi|$？归一化条件怎样写？
2. 从自由粒子平面波出发，说明 Schrödinger 方程与 de Broglie 关系的对应。
3. 定态为什么概率密度不随时间变化？叠加态的情况又如何？
4. 写出概率流密度与连续性方程，并说明其物理意义。
5. $\Delta E\,\Delta t\gtrsim\hbar$ 中的 $\Delta t$ 应当怎样理解？

（答案与解析见对应习题：`physics/quantum-mechanics/wave-function#1` 等。）
