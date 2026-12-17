---
id: physics/quantum-mechanics/operators
title: 算符、态与表象
subject: physics
course: 量子力学
courseSlug: quantum-mechanics
order: 2
difficulty: 3
prerequisites: [physics/quantum-mechanics/wave-function, math/algebra/linear-transformation]
related: [math/algebra/eigenvalues-jordan, chemistry/inorganic/molecular-structure]
tags: [算符, 本征值, 表象, Dirac记号]
---

# 算符、态与表象

## 定位

本节点把波函数语言提升为抽象的希尔伯特空间语言：可观测量对应厄米算符，测量结果为其本征值，对易关系决定不确定性与守恒量。它是角动量、自旋、微扰论等所有后续内容的共同基础。

## 知识清单

- 希尔伯特空间、态矢量与 Dirac 记号
- 线性算符、厄米算符与可观测量
- 本征方程、本征值、正交归一与完备性
- 算符函数、矩阵表示与表象变换
- 对易关系、不确定性关系
- 测量假设、期望值与 Ehrenfest 定理
- 时间演化、定态与守恒量
- 位置、动量、宇称算符

## 核心内容

### 1. 态矢量与 Dirac 记号

量子态用希尔伯特空间中的矢量 $|\psi\rangle$ 表示，其复共轭对偶为 $\langle\psi|$，内积 $\langle\phi|\psi\rangle$ 是复数，满足 $\langle\phi|\psi\rangle=\langle\psi|\phi\rangle^*$。归一化条件为 $\langle\psi|\psi\rangle=1$。位置表象波函数就是内积分量

$$
\psi(\mathbf r)=\langle\mathbf r|\psi\rangle.
$$

叠加原理即态空间的线性性：若 $|\psi_1\rangle,|\psi_2\rangle$ 是可能态，则 $c_1|\psi_1\rangle+c_2|\psi_2\rangle$ 也是可能态。复合系统的态空间是各子空间张量积。

### 2. 可观测量与厄米算符

可观测量对应线性厄米算符，满足 $\hat A^\dagger=\hat A$。厄米性保证本征值为实数、属于不同本征值的本征矢相互正交，保证本征矢可以构成完备正交基。

本征方程 $\hat A|a_i\rangle=a_i|a_i\rangle$。在离散谱情形，完备性写成

$$
\sum_i|a_i\rangle\langle a_i|=\hat 1.
$$

任意态展开为 $|\psi\rangle=\sum_i c_i|a_i\rangle$，$c_i=\langle a_i|\psi\rangle$。测得本征值 $a_i$ 的概率为 $|c_i|^2$（态已归一），期望值为

$$
\langle A\rangle=\langle\psi|\hat A|\psi\rangle.
$$

若本征值简并，测得其值的概率等于向对应本征子空间投影的模方之和。连续谱用 $\delta$ 函数归一化，例如 $\langle x|x'\rangle=\delta(x-x')$。

### 3. 位置、动量与基本对易关系

位置表象中 $\hat x=x$，$\hat p_x=-i\hbar\partial_x$，动量本征态 $\psi_p(x)=(2\pi\hbar)^{-1/2}e^{ipx/\hbar}$。基本对易关系为

$$
[\hat x,\hat p_x]=i\hbar,\qquad[\hat x,\hat p_y]=0.
$$

一般地，若 $\hat A,\hat B$ 厄米，则

$$
\Delta A\,\Delta B\ge\frac12\left|\langle[\hat A,\hat B]\rangle\right|.
$$

对易的厄米算符有共同本征态，可以同时确定；不对易的算符不能同时具有确定值，且测量顺序一般不可交换。$\hat L^2$ 与 $\hat L_z$ 对易，所以可以同时确定，这是角动量理论的基础。

### 4. 时间演化与守恒量

含时演化满足

$$
i\hbar\frac{\partial}{\partial t}|\psi(t)\rangle=\hat H|\psi(t)\rangle,
\qquad
|\psi(t)\rangle=e^{-i\hat Ht/\hbar}|\psi(0)\rangle
$$

（$\hat H$ 不显含时间时）。任意不显含时间的算符满足 Ehrenfest 定理：

$$
\frac{d}{dt}\langle A\rangle
=\frac{1}{i\hbar}\langle[\hat A,\hat H]\rangle
+\left\langle\frac{\partial \hat A}{\partial t}\right\rangle.
$$

若 $[\hat A,\hat H]=0$ 且 $\hat A$ 不显含时间，则 $\langle A\rangle$ 不随时间变化，$A$ 为守恒量。定态为 $e^{-iE_nt/\hbar}|E_n\rangle$，能量本征态上所有不显含时间且与 $\hat H$ 对易的可观测量都有确定值。

### 5. 表象与矩阵表示

选定一组完备基 $\{|u_i\rangle\}$，态用列向量 $c_i=\langle u_i|\psi\rangle$ 表示，算符用矩阵 $A_{ij}=\langle u_i|\hat A|u_j\rangle$ 表示。基变换由幺正矩阵 $U$ 描述：$c'=Uc$，$A'=UAU^\dagger$；内积、期望值和测量概率在变换下不变。位置表象与动量表象通过傅里叶变换联系。表象选择只影响计算是否方便，不改变物理结论。

## 关键推导与直觉

### 为什么可观测量必须是厄米算符

测量结果必须是实数，因此对任意态，期望值 $\langle A\rangle=\langle\psi|\hat A|\psi\rangle$ 必须为实数。若 $\hat A$ 为厄米，则

$$
\langle\psi|\hat A|\psi\rangle^*
=\langle\psi|\hat A^\dagger|\psi\rangle
=\langle\psi|\hat A|\psi\rangle.
$$

反过来，利用极化恒等式可知，对所有 $\psi$ 期望值均为实等价于 $\hat A=\hat A^\dagger$。此外，厄米性保证本征矢可正交化与完备化，这正是概率诠释（展开系数模方求和为 1）所必需的。

### 对易子与不确定性

记 $\hat A'=\hat A-\langle A\rangle$、$\hat B'=\hat B-\langle B\rangle$。由 Cauchy–Schwarz 不等式

$$
\langle A'^2\rangle\langle B'^2\rangle\ge|\langle A'B'\rangle|^2,
$$

而 $\langle A'B'\rangle$ 的虚部为 $\frac1{2i}\langle[\hat A,\hat B]\rangle$，取模后可得不确定性关系。直观上，若 $[\hat A,\hat B]=0$，二者可以同时对角化，共同本征态没有不确定度；若 $[\hat x,\hat p]=i\hbar$，位置本征态是无限窄的 $\delta$ 波包，其动量分布无限宽。

## 常见误区

- 误区：期望值就是“最可能测得的值”。 → 正解：期望值是重复测量的统计平均；对离散谱，最可能值取决于 $|c_i|^2$ 的分布，二者一般不同。
- 误区：$\langle A\rangle$ 就是算符自身的“值”。 → 正解：单次测量结果只能是某个本征值；期望值不是本征值。
- 误区：不确定关系中的 $\Delta$ 是测量误差。 → 正解：它是同一状态下重复测量结果的标准差，是态本身的性质，与仪器精度无关。
- 误区：任何算符都有实数本征值。 → 正解：只有厄米算符保证实本征值和完备正交本征基；一般线性算符可以非厄米、非对角化。
- 误区：表象变换会改变物理结果。 → 正解：幺正变换只是换基，概率、期望值和谱都不变。

## 自查问题

1. 为什么可观测量对应厄米算符？厄米性还带来哪些性质？
2. 由 $[\hat x,\hat p]=i\hbar$ 说明为什么位置与动量不能同时确定。
3. 写出 Ehrenfest 定理，并说明一个量成为守恒量的条件。
4. 测量后态发生什么变化？连续谱应如何处理？
5. 位置表象与动量表象之间是什么变换？它保持什么不变？

（答案与解析见对应习题：`physics/quantum-mechanics/operators#1` 等。）
