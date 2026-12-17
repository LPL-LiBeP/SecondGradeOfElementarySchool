---
id: physics/theoretical-mechanics/hamilton-jacobi
title: 哈密顿–雅可比方程
subject: physics
course: 理论力学
courseSlug: theoretical-mechanics
order: 8
difficulty: 5
prerequisites: [physics/theoretical-mechanics/canonical-transformations]
related: []
tags: [哈密顿-雅可比方程, 作用量, 可积系统]
---

# 哈密顿–雅可比方程

## 定位

正则变换理论的终极应用：寻找一个使新哈密顿量 $K=0$ 的正则变换，把求解运动方程归结为求解一个一阶偏微分方程（Hamilton–Jacobi 方程）。它连接经典力学的“作用量”与波动方程、量子力学的 WKB 近似，也是可积系统与分析力学数值方法（作用量–角变量）的入口。

## 知识清单

- 哈密顿主函数 $S(q,P,t)$ 与生成函数 $F_2$
- Hamilton–Jacobi 方程（含时与非含时）
- 哈密顿特征函数 $W$，可分离变量
- 作用量–角变量与可积系统
- 完整解与运动积分
- 与 Schrödinger 方程、WKB 近似的对应
- 应用：中心力场、谐振子、自由粒子

## 核心内容

### 1. 哈密顿主函数与 H–J 方程

取第二类生成函数 $F_2(q,P,t)$ 为正则变换的母函数，要求新哈密顿量

$$
K=H+\frac{\partial F_2}{\partial t}=0.
$$

记 $S\equiv F_2(q,P,t)$。由 $p_i=\partial S/\partial q_i$，代入 $H(q,p,t)$ 得到**含时 Hamilton–Jacobi 方程**

$$
\frac{\partial S}{\partial t}+H\left(q,\frac{\partial S}{\partial q},t\right)=0.
$$

它是一阶非线性偏微分方程，$S$ 称为**哈密顿主函数**。由于 $K=0$，新变量 $(Q,P)$ 均为常量参数——若求得 $S(q,P,t)$ 的完整积分（含 $s$ 个独立积分常数 $P_i$，且 $\det\partial^2S/\partial q_i\partial P_j\ne0$），则

$$
Q_i=\frac{\partial S}{\partial P_i}=\text{const}=\beta_i,\qquad
p_i=\frac{\partial S}{\partial q_i},
$$

反解 $q(t;s)$ 即得运动方程的全部解。

### 2. 不含时情形与特征函数

若 $H$ 不显含时间，尝试分离变量

$$
S(q,P,t)=W(q,P)-Et,
$$

其中 $E$ 为分离常数（物理上是能量）。代入得**不含时 Hamilton–Jacobi 方程**

$$
H\left(q,\frac{\partial W}{\partial q}\right)=E,
$$

$W$ 称为**哈密顿特征函数**。此时 $\partial S/\partial t=-E$，$Q_i=\partial W/\partial P_i-t\,\partial E/\partial P_i$，运动仍可由求导得到。

### 3. 可分离变量与例子

若 $W=\sum_i W_i(q_i;P)$ 能使方程中变量分离，则系统**可积**（Liouville 意义下的完全可积）。几个标准例子：

- **自由粒子**：$H=p^2/(2m)$，$W=\sqrt{2mE}\,x$，给出 $x=\sqrt{2E/m}\,t+x_0$。
- **一维谐振子**：$H=\frac{p^2}{2m}+\frac12m\omega^2q^2$，解出 $W$ 的导数为 $\sqrt{2mE-m^2\omega^2q^2}$，积分得 $W(q,E)$，由此得到周期与能量关系 $E=\hbar$ 的经典前身在作用量量子化中出现。
- **中心力场**：用球坐标分离 $W=W_r(r)+L\varphi$，$W_r=\int\sqrt{2m\big[E-V(r)\big]-\frac{L^2}{r^2}}\,dr$，给出与开普勒问题相同的轨道。
- **各向同性谐振子 / 氢原子**：在适当坐标（如抛物坐标）下可分离，是量子力学中可解模型的经典对应。

### 4. 作用量–角变量

对周期运动，定义作用量

$$
I_i=\frac{1}{2\pi}\oint p_i\,dq_i,
$$

而 H–J 方程为 $H(I)=E$，角变量 $\theta_i=\partial S/\partial I_i$ 满足 $\dot\theta_i=\partial E/\partial I_i=\omega_i(I)$。$I$ 为运动常数，$\theta$ 线性增长。这给出“频率随作用量变化”的可积系统图像，也把量子化条件 $\oint p\,dq=nh$（Bohr–Sommerfeld）自然地呈现出来。

### 5. 与量子力学的联系

把 $S$ 视为“作用量（相位）”，令 $\psi=e^{iS/\hbar}$ 代入 Schrödinger 方程，取 $\hbar\to0$ 极限即得 H–J 方程。因此 H–J 方程是波动光学的“几何光学极限”，Hamilton 力学与波动力学在此对接；这也是 WKB 近似的基础。

## 关键推导与直觉

### 为什么 $K=0$ 的变换可以解出运动

正则变换保持方程形式；若能把新哈密顿量变成零，则新正则方程是 $\dot Q_i=\partial K/\partial P_i=0$、$\dot P_i=0$，即新变量全都是常数。这相当于把系统的全部自由度“积分掉”了；代价是必须求解一个偏微分方程。H–J 方程就是“把运动方程的求解转化为求一个恰当生成函数”的表述。生成函数 $S$ 依赖的 $P_i$ 就是积分常数，$Q_i=\partial S/\partial P_i$ 是共轭常数，适当选取初始条件即得轨迹。

### 为什么 $S$ 又被称为作用量

在真实轨道上沿时间积分，H–J 的解与 $\int L\,dt$ 只差常数；$p_i=\partial S/\partial q_i$ 对应“动量是作用量对坐标的梯度”，这正是分析力学与场论中“正则动量即相位梯度”的根源。故由 $S$ 到量子波动 $\psi\sim e^{iS/\hbar}$ 的过渡自然而合理。

### 可积性与混沌

H–J 方程可分离相当于找到了足够多的相互对易的运动积分（$s$ 个独立守恒量且泊松括号两两为零），使系统完全可积；相空间被限制在 $s$ 维环面上，运动是准周期的。若无法找到足够的积分，系统可能呈现混沌。这一判断是理解“为什么三体问题一般不可积”的入口。

## 常见误区

- **误区：H–J 方程是线性的，所以好解。** → 正解：它是非线性一阶偏微分方程，一般不可解；能用分离变量求解的系统是特殊（可积）的。
- **误区：$S$ 就是系统的能量。** → 正解：$S$ 是生成函数（作用量），能量是分离常数 $E$；不含时情形 $S=W-Et$，只有 $\partial S/\partial t=-E$ 这一关系。
- **误区：任意系统都能用作用量–角变量描述。** → 正解：这要求系统完全可积（$s$ 个独立、对易的积分）；不可积系统一般没有这种全局表示。
- **误区：H–J 方程只对周期运动有意义。** → 正解：作用量–角变量是专门用于周期/准周期运动的；含时 H–J 方程及其完整积分对一般运动也适用。
- **误区：$S$ 可唯一确定。** → 正解：H–J 方程的解可以相差任意形式 $S\to S+f(P,t)$（全微分项）和不同积分常数，运动方程只依赖 $q$ 的导数。

## 自查问题

1. 如何选取生成函数使 $K=0$？由此写出含时 H–J 方程。
2. 求自由粒子的 H–J 完整积分，并由此得到其运动。
3. 对一维谐振子写出 $W$ 的表达式与周期，说明能量如何由作用量表示。
4. 说明作用量–角变量的定义，以及为什么角变量随时间线性变化。
5. 从 $S$ 到 $\psi\sim e^{iS/\hbar}$ 的过渡说明了 H–J 方程与量子力学的什么关系？
