---
id: physics/theoretical-mechanics/rigid-body-dynamics
title: 刚体动力学
subject: physics
course: 理论力学
courseSlug: theoretical-mechanics
order: 6
difficulty: 4
prerequisites: [physics/theoretical-mechanics/hamilton-equations, physics/mechanics/rigid-body]
related: []
tags: [刚体动力学, 欧拉角, 惯量张量, 欧拉方程]
---

# 刚体动力学

## 定位

把拉格朗日/哈密顿方法用于具有有限转动自由度的刚体：用欧拉角参数化姿态，用惯量张量描述质量分布，得到质心平动、绕定点转动与自由转动的方程。它是机器人、航天器姿态动力学与陀螺仪的理论基础。

## 知识清单

- 刚体的运动学：质心平动 + 绕定点转动；角速度与欧拉角
- 惯量张量、主惯量、惯量主轴与平行轴定理
- 刚体定点转动的动能、角动量与刚体 $L$
- 欧拉方程（主轴上分量形式）
- 无力矩自由刚体：欧拉–潘索情况与对称陀螺
- 拉格朗日陀螺：进动、章动与临界角速度
- 角动量、能量守恒与对称性

## 核心内容

### 1. 运动学描述

刚体上任意一点的位置由质心位置 $\mathbf R$ 与姿态转角确定。选定质心后，姿态可用三个**欧拉角**参数化。常取 3-1-3 约定：先绕 $z$ 轴转 $\phi$（进动），再绕新 $x'$ 轴转 $\theta$（章动），再绕新 $z''$ 轴转 $\psi$（自转）。角速度为

$$
\boldsymbol\omega=\dot\phi\,\hat{\mathbf z}+\dot\theta\,\hat{\mathbf x}'+\dot\psi\,\hat{\mathbf z}''.
$$

在刚体固连主轴坐标系中，角速度分量为

$$
\omega_1=\dot\phi\sin\theta\sin\psi+\dot\theta\cos\psi,\quad
\omega_2=\dot\phi\sin\theta\cos\psi-\dot\theta\sin\psi,\quad
\omega_3=\dot\phi\cos\theta+\dot\psi.
$$

这些表达式在拉格朗日方法中代入动能即可。

### 2. 惯量张量与角动量

刚体对参考点的惯量张量

$$
I_{ij}=\int\rho\left(r^2\delta_{ij}-r_ir_j\right)dV,
$$

其中 $r$ 为相对参考点的位矢。$_I$ 对称正定，可选主轴使对角化，主惯量 $I_1,I_2,I_3$ 满足 $I_1+I_2\ge I_3$ 等三角不等式。绕定点转动的角动量为

$$
\mathbf L=I\boldsymbol\omega,
$$

动能

$$
T=\frac12\boldsymbol\omega\cdot I\boldsymbol\omega
=\frac12\left(I_1\omega_1^2+I_2\omega_2^2+I_3\omega_3^2\right),
$$

只有当 $\boldsymbol\omega$ 沿主轴时 $\mathbf L$ 才与 $\boldsymbol\omega$ 平行。**平行轴定理**：$I=I_C+Md^2$（$d$ 为质心到新轴距离，轴需平行于质心轴）。

### 3. 欧拉方程

在主轴固连系中写角动量定理 $\frac{d\mathbf L}{dt}=\mathbf N$。由于坐标系在转动，

$$
\left(\frac{d\mathbf L}{dt}\right)_{\text{惯性}}=\left(\frac{d\mathbf L}{dt}\right)_{\text{体}}+\boldsymbol\omega\times\mathbf L,
$$

得**欧拉方程**

$$
I_1\dot\omega_1+(I_3-I_2)\omega_2\omega_3=N_1,
$$

$$
I_2\dot\omega_2+(I_1-I_3)\omega_3\omega_1=N_2,
$$

$$
I_3\dot\omega_3+(I_2-I_1)\omega_1\omega_2=N_3.
$$

其中 $\mathbf N$ 为外力矩。欧拉方程也可由拉格朗日方程（用欧拉角坐标）导出，适用于重力场、无力矩等各种情况。

### 4. 无力矩自由刚体

令 $\mathbf N=0$。角动量 $\mathbf L$ 与动能 $T$ 均守恒。于是

$$
\dot\omega_1=-\frac{I_3-I_2}{I_1}\omega_2\omega_3,\quad
\dot\omega_2=-\frac{I_1-I_3}{I_2}\omega_3\omega_1,\quad
\dot\omega_3=-\frac{I_2-I_1}{I_3}\omega_1\omega_2.
$$

可证明绕**最大**与**最小**主惯量轴的匀速转动稳定，绕**中间**轴的匀速转动不稳定（网球拍定理 / Dzhanibekov 效应），这是能量与角动量约束下的几何结论。自由对称陀螺（$I_1=I_2\equiv I_\perp$，$I_3$）的 $\omega_3$ 守恒，$\omega_1,\omega_2$ 以频率 $\Omega=(I_3-I_\perp)\omega_3/I_\perp$ 做圆周运动，即规则进动的体轴进动。

### 5. 拉格朗日陀螺与稳定条件

对称陀螺在重力场中，固定点支承、质心距支点 $l$，势能 $V=Mgl\cos\theta$。拉格朗日量（用欧拉角）为

$$
L=\frac12I_\perp(\dot\theta^2+\dot\phi^2\sin^2\theta)+\frac12I_3(\dot\psi+\dot\phi\cos\theta)^2-Mgl\cos\theta.
$$

$\phi$、$\psi$ 循环，故 $p_\phi$、$p_\psi$ 守恒，给出两个降低自由度的量。稳定的“睡陀螺”（$\theta=\theta_0$，$\dot\theta=0$）条件为

$$
I_3^2\omega_3^2\ge 4I_\perp Mgl'\,,
$$

$l'$ 为质心到支点距离；$\omega_3$ 足够大时陀螺直立不倒。

## 关键推导与直觉

### 为什么欧拉方程里多出 $\boldsymbol\omega\times\mathbf L$

角动量定理只对惯性系成立。在体坐标系中，$I$ 是常数矩阵（主轴系），但基矢在转动，矢量求导必须加上基矢变化率 $\boldsymbol\omega\times$。这一项不是“额外力矩”，而是坐标转动的几何效应。它使欧拉方程出现 $\omega_2\omega_3$ 型的非线性耦合项，也是自由刚体姿态演化复杂的根源。

### 为什么自由刚体的三种主惯量轴稳定性不同

令刚体绕某一主轴以 $\omega$ 匀速转动，考察横向小扰动 $(\delta\omega_\perp)$。线性化欧拉方程可得本征频率的平方正比于 $(I_i-I_j)(I_i-I_k)/I_jI_k$：对最大、最小惯量轴，两个因子同号，频率虚部为零（稳定）；对中间轴，两因子异号，扰动指数增长（不稳定）。直观上，最大/最小惯量对应“能量最低/最高”的极端，中间轴像马鞍点。

### 进动与章动的物理图像

重力对质心产生力矩，使角动量矢量缓慢绕竖直方向转动（进动）；同时 $\theta$ 在平衡值附近小幅振动（章动），就像快转的陀螺一边转一边“点头”。快速自转使进动很慢（$I_3\omega_3\gg\sqrt{Mgl'I_\perp}$），实现“陀螺不倒”。

## 常见误区

- **误区：角动量总与角速度同向。** → 正解：一般 $\mathbf L=I\boldsymbol\omega$，只有 $\boldsymbol\omega$ 沿主轴时才同向；否则 $\mathbf L$ 与 $\boldsymbol\omega$ 有夹角。
- **误区：欧拉方程适用于任意坐标系。** → 正解：欧拉方程的标准形式只在固连主轴系写出；在一般坐标系需保留含时惯量张量或附加项。
- **误区：绕中间主轴的转动也稳定。** → 正解：绕中间轴匀速转动不稳定（网球拍定理），微小扰动会指数增长。
- **误区：无外力矩时刚体角速度恒定。** → 正解：角动量与动能守恒，但 $\boldsymbol\omega$ 可绕 $\mathbf L$ 进动；只有绕主轴转动时 $\boldsymbol\omega$ 才恒定。
- **误区：Sleeping 陀螺的稳定条件只与转速有关。** → 正解：需要 $I_3^2\omega_3^2\ge4I_\perp Mgl'$，与质量分布和质心高度都有关。
- **误区：惯量张量与参考点无关。** → 正解：$I_{ij}$ 依赖选定参考点；换参考点要用于平行轴定理或重新计算。

## 自查问题

1. 写出 3-1-3 欧拉角下角速度的三个分量，并说明每一步转角绕哪个轴。
2. 由动能 $T=\frac12\boldsymbol\omega\cdot I\boldsymbol\omega$ 与拉格朗日方程导出欧拉方程（无力矩情形）。
3. 为什么只有绕最大、最小主惯量轴的转动是稳定的？用线性化说明。
4. 推导拉格朗日陀螺“睡陀螺”稳定的临界条件。
5. 平行轴定理的条件是什么？刚体对质心的惯量张量如何随参考点改变？
