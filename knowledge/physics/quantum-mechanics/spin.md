---
id: physics/quantum-mechanics/spin
title: 自旋与 Pauli 方程
subject: physics
course: 量子力学
courseSlug: quantum-mechanics
order: 5
difficulty: 4
prerequisites: [physics/quantum-mechanics/angular-momentum]
related: []
tags: [自旋, Pauli矩阵, 泡利方程, 自旋轨道耦合]
---

# 自旋与 Pauli 方程

## 定位

自旋是粒子内禀角动量，不能由轨道角动量解释。它解释了 Stern–Gerlach 分裂、反常 Zeeman 效应、原子精细结构与 Pauli 不相容原理。本节点建立自旋-1/2 的形式、两自旋耦合、自旋-轨道耦合与 Pauli 方程，是从单粒子量子力学走向多体与量子统计的枢纽。

## 知识清单

- 自旋的实验证据（Stern–Gerlach）
- 自旋-1/2 态与 Pauli 矩阵
- 自旋算符、本征态与进动
- 两自旋耦合：单态与三重态
- 自旋-轨道耦合与精细结构
- Pauli 方程及其非相对论来源
- 自旋与磁场的相互作用

## 核心内容

### 1. 自旋-1/2 与 Pauli 矩阵

电子自旋量子数 $s=1/2$，$S_z$ 本征值为 $\pm\hbar/2$。定义 $\hat{\mathbf S}=\frac{\hbar}{2}\boldsymbol\sigma$，其中 Pauli 矩阵

$$
\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

它们满足 $\sigma_i^2=1$、$\{\sigma_i,\sigma_j\}=2\delta_{ij}$、$[\sigma_i,\sigma_j]=2i\varepsilon_{ijk}\sigma_k$。自旋态写成二分量的旋量

$$
|\chi\rangle=\begin{pmatrix}\chi_\uparrow\\ \chi_\downarrow\end{pmatrix},
\qquad |\chi_\uparrow|^2+|\chi_\downarrow|^2=1.
$$

$|\uparrow\rangle=(1,0)^T$、$|\downarrow\rangle=(0,1)^T$ 是 $S_z$ 本征态；$S_x$ 本征态为 $(\uparrow\pm\downarrow)/\sqrt2$。总角动量 $\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$ 仍满足角动量代数，其量子数 $j$ 可取半整数。

### 2. 磁矩、进动与 Stern–Gerlach

与自旋相联的磁矩为

$$
\boldsymbol\mu=-g\frac{q}{2m}\mathbf S,
$$

对电子 $g\approx2$（更精确值 $g-2$ 由量子电动力学给出）。均匀磁场 $\mathbf B$ 中哈密顿量为 $\hat H=-\boldsymbol\mu\cdot\mathbf B$，自旋绕 $\mathbf B$ 做拉莫尔进动，角频率 $\omega_L=g|q|B/(2m)$。Stern–Gerlach 实验中银原子束在非均匀磁场中分裂为两束：银原子整体电中性，分裂来自磁矩在磁场梯度中受力，且磁矩的空间取向只有两个，直接证明自旋 $1/2$ 与空间取向量子化；若按经典连续取向，只会得到连续分布。

### 3. 两个自旋-1/2 的耦合

两个自旋的 4 维空间分解为总自旋 $s=1$（三重态）与 $s=0$（单态）：

$$
\begin{aligned}
|1,1\rangle&=|\uparrow\uparrow\rangle,\\
|1,0\rangle&=\frac{|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle}{\sqrt2},\\
|1,-1\rangle&=|\downarrow\downarrow\rangle,\\
|0,0\rangle&=\frac{|\uparrow\downarrow\rangle-|\downarrow\uparrow\rangle}{\sqrt2}.
\end{aligned}
$$

三重态在交换两个粒子下对称，单态反对称。一般的角动量加法给出 $j=j_1+j_2,j_1+j_2-1,\dots,|j_1-j_2|$，可用 Clebsch–Gordan 系数展开。总自旋 $\hat{\mathbf S}=\hat{\mathbf S}_1+\hat{\mathbf S}_2$ 与总角动量是理解氦原子与多电子原子的基础。

### 4. 自旋-轨道耦合

原子中电子在电场中运动，在电子静止参考系中部分电场转化为磁场，与自旋磁矩耦合。对中心势 $V(r)$，

$$
\hat H_{\rm SO}
=\frac{1}{2m^2c^2}\frac{1}{r}\frac{dV}{dr}\hat{\mathbf L}\cdot\hat{\mathbf S}
$$

（价电子情形；氢原子还需 Thomas 进动因子 $1/2$，系数形式以具体约定为准）。在中心势中总角动量 $\hat{\mathbf J}=\hat{\mathbf L}+\hat{\mathbf S}$ 守恒，好量子数为 $j=l\pm\frac12$。$\hat{\mathbf L}\cdot\hat{\mathbf S}$ 的本征值为 $\frac{\hbar^2}{2}[j(j+1)-l(l+1)-s(s+1)]$，因而 $l$ 简并解除，产生精细结构；例如氢原子的 $2P_{1/2}$ 与 $2P_{3/2}$ 能级分裂，钠的黄色双线也由此而来。

### 5. Pauli 方程

把非相对论电子波函数推广为二分量旋量，并将 $\hat{\mathbf p}$ 换成最小耦合 $\hat{\boldsymbol\pi}=\hat{\mathbf p}-q\mathbf A$（电子 $q=-e$），得到 Pauli 方程

$$
i\hbar\frac{\partial\psi}{\partial t}
=\left[\frac{1}{2m}\big(\boldsymbol\sigma\cdot\hat{\boldsymbol\pi}\big)^2+q\phi\right]\psi.
$$

利用 $\boldsymbol\sigma\cdot\mathbf a\,\boldsymbol\sigma\cdot\mathbf b=\mathbf a\cdot\mathbf b+i\boldsymbol\sigma\cdot(\mathbf a\times\mathbf b)$ 及 $\hat{\boldsymbol\pi}\times\hat{\boldsymbol\pi}=i q\hbar\mathbf B$，展开后出现与自旋磁矩耦合的项，给出 $g=2$ 的磁矩。Pauli 方程是 Dirac 方程的非相对论极限，自旋在该框架中是相对论量子力学的自然结果；在非相对论量子力学中则作为基本自由度引入。

## 关键推导与直觉

### 为什么自旋-1/2 只有两个态

对一般角动量 $j$，磁量子数 $m$ 取 $-j,-j+1,\dots,j$，共 $2j+1$ 个值。若 $j=\frac12$，只能有 $m=\pm\frac12$，故 $S_z$ 本征值为 $\pm\hbar/2$。Stern–Gerlach 分裂成两束正说明 $2s+1=2$。角动量代数还要求 $j$ 只能取整数或半整数；$s=\frac12$ 是最小的非零半整数情形。

### 单态与三重态为什么会能量不同

如果两电子间有库仑相互作用，交换相互作用使不同交换对称性的空间-自旋组合具有不同的直接积分与交换积分。电子是费米子，总波函数必须反对称：空间对称需配自旋单态，空间反对称需配自旋三重态。因此单态和三重态的能量一般不同（氦原子基态为单态，空间部分对称）。这种“交换能”不是经典磁力，而是库仑相互作用与对称性要求共同产生的。

## 常见误区

- 误区：电子自旋是它绕自身轴旋转。 → 正解：自旋是内禀自由度，没有经典的空间转动对应；若按经典均匀小球自转估算，表面速度会超过光速。
- 误区：自旋磁矩来自电荷转动，$g$ 应等于 1。 → 正解：电子 $g\approx2$，来自相对论量子力学（Dirac 方程）与 QED 修正。
- 误区：Stern–Gerlach 分裂是因为磁场直接作用于电子电荷。 → 正解：银原子整体电中性；分裂来自磁矩在非均匀磁场中的力，且取向只有两个，证明自旋量子化。
- 误区：自旋-轨道耦合很小，可以完全忽略。 → 正解：它决定精细结构、钠双线等可观测效应；重元素中尤为显著。
- 误区：两个电子可以处在完全相同的量子态。 → 正解：电子是费米子，总波函数反对称，不能占据相同的单粒子量子态（Pauli 不相容原理）。

## 自查问题

1. 写出 Pauli 矩阵，并求 $S_z$ 的本征值与归一化本征旋量。
2. 两个自旋-1/2 耦合有哪几种总自旋态？写出单态与三重态。
3. 由自旋磁矩与磁场的相互作用说明拉莫尔进动。
4. 自旋-轨道耦合如何解除氢原子的 $l$ 简并？
5. Pauli 方程如何从 Dirac 方程的非相对论极限得到？其中出现了什么自旋项？

（答案与解析见对应习题：`physics/quantum-mechanics/spin#1` 等。）
