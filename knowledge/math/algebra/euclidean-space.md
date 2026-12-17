---
id: math/algebra/euclidean-space
title: 欧氏空间与内积
subject: math
course: 高等代数
courseSlug: algebra
order: 7
difficulty: 3
prerequisites: [math/algebra/linear-transformation]
related: [math/algebra/quadratic-forms]
tags: [欧氏空间, 内积, 正交变换, Gram-Schmidt]
---

# 欧氏空间与内积

## 定位

线性空间只有线性结构，没有长度与角度。引入内积后得到欧氏空间，可以谈论正交、投影、长度、夹角，从而有 Gram–Schmidt 正交化、正交变换、最小二乘与实对称矩阵的正交对角化。本节点为二次型与谱定理作准备，也是分析中 Hilbert 空间的有限维原型。

## 知识清单

- 内积的定义与公理（实对称、线性、正定）
- 范数、长度、夹角、距离
- Cauchy–Schwarz 不等式与三角不等式
- 正交、正交组、标准正交基
- Gram–Schmidt 正交化过程
- 正交补与投影定理、最小二乘
- 正交矩阵与正交变换的等价刻画
- 共轭变换（伴随）、自共轭（对称）变换
- 实对称矩阵的谱定理与正交对角化

## 核心内容

### 1. 内积与范数

设 $V$ 是实线性空间。映射 $\langle\cdot,\cdot\rangle:V\times V\to\mathbb{R}$ 称为**内积**，若对任意 $\alpha,\beta,\gamma\in V$ 与 $k\in\mathbb{R}$：

1. 对称性：$\langle\alpha,\beta\rangle=\langle\beta,\alpha\rangle$；
2. 线性性（对第一个变量）：$\langle k\alpha+\beta,\gamma\rangle=k\langle\alpha,\gamma\rangle+\langle\beta,\gamma\rangle$；
3. 正定性：$\langle\alpha,\alpha\rangle\ge0$，且等号成立当且仅当 $\alpha=0$。

则 $(V,\langle\cdot,\cdot\rangle)$ 为**欧氏空间**。（复情形对应 Hermite 内积，共轭对称；本课程以实为主。）由对称性与线性性，内积对第二变量也线性。

定义**长度** $\|\alpha\|=\sqrt{\langle\alpha,\alpha\rangle}$；$\alpha,\beta$ 的夹角 $\theta$ 满足 $\cos\theta=\frac{\langle\alpha,\beta\rangle}{\|\alpha\|\|\beta\|}$（$\alpha,\beta\ne0$）；距离 $\|\alpha-\beta\|$。$\alpha,\beta$ **正交**（$\alpha\perp\beta$）指 $\langle\alpha,\beta\rangle=0$。

**Cauchy–Schwarz 不等式**：$|\langle\alpha,\beta\rangle|\le\|\alpha\|\|\beta\|$。证明：若 $\beta=0$ 显然；否则对任意 $t\in\mathbb{R}$，$0\le\|\alpha+t\beta\|^2=\|\alpha\|^2+2t\langle\alpha,\beta\rangle+t^2\|\beta\|^2$，这是 $t$ 的二次式，判别式 $\le0$，即得。等号成立当且仅当 $\alpha,\beta$ 线性相关。由此得三角不等式 $\|\alpha+\beta\|\le\|\alpha\|+\|\beta\|$。

### 2. 标准正交基与 Gram–Schmidt

一组非零向量若两两正交，称**正交组**；若每个长度为 $1$，称**标准正交组**。正交组线性无关：若 $\sum c_i\alpha_i=0$，与 $\alpha_j$ 作内积得 $c_j\|\alpha_j\|^2=0$。$n$ 维空间中 $n$ 个两两正交的非零向量构成基。

**Gram–Schmidt 正交化**：给定线性无关组 $\alpha_1,\dots,\alpha_s$，令

$$
\beta_1=\alpha_1,\qquad
\beta_k=\alpha_k-\sum_{j=1}^{k-1}\frac{\langle\alpha_k,\beta_j\rangle}{\langle\beta_j,\beta_j\rangle}\beta_j\quad(k\ge2),
$$

再令 $e_k=\beta_k/\|\beta_k\|$，则 $e_1,\dots,e_s$ 是标准正交组，且生成空间与 $\alpha_1,\dots,\alpha_s$ 相同。几何上：每一步把 $\alpha_k$ 减去它在前面各方向上的投影，剩下的部分与前面所有 $\beta_j$ 正交。

在任何标准正交基下，内积有简单形式：若 $\alpha=\sum x_ie_i$、$\beta=\sum y_ie_i$，则 $\langle\alpha,\beta\rangle=\sum x_iy_i$，即坐标的欧氏内积；长度平方 $\sum x_i^2$。

### 3. 正交补与投影

设 $W\subseteq V$ 为子空间，**正交补**

$$
W^\perp=\{\alpha\in V:\langle\alpha,w\rangle=0,\ \forall w\in W\}.
$$

$W^\perp$ 是子空间，且 $V=W\oplus W^\perp$，$\dim W^\perp=n-\dim W$。证明：取 $W$ 的标准正交基 $e_1,\dots,e_r$，扩充为 $V$ 的标准正交基 $e_1,\dots,e_n$，则 $W^\perp=\operatorname{span}\{e_{r+1},\dots,e_n\}$。

每个 $\alpha\in V$ 唯一分解为 $\alpha=\alpha_W+\alpha_{W^\perp}$，其中 $\alpha_W\in W$。**投影** $P_W\alpha=\alpha_W=\sum_{i=1}^r\langle\alpha,e_i\rangle e_i$。投影是 $W$ 中距 $\alpha$ 最近的向量：$\|\alpha-w\|^2=\|\alpha-\alpha_W\|^2+\|\alpha_W-w\|^2$，故取 $w=\alpha_W$ 最小。这就是**最小二乘**的几何基础：不相容方程组 $Ax=b$ 的最小二乘解是使 $b-Ax$ 正交于 $\operatorname{Im}A$ 的 $x$，即解 $A^TAx=A^Tb$（当 $A$ 列满秩时唯一）。

### 4. 正交矩阵与正交变换

$n$ 阶实方阵 $Q$ 满足 $Q^TQ=I$（即 $Q^{-1}=Q^T$）称为**正交矩阵**。等价条件：$Q$ 的列（行）构成标准正交基；$\|Qx\|=\|x\|$（保长度）；$\langle Qx,Qy\rangle=\langle x,y\rangle$（保内积）。$\det Q=\pm1$，$\det Q=1$ 时称旋转（第一类），$-1$ 时称反射型（第二类）。

实线性变换 $T$ 称为**正交变换**，若保持内积：$\langle T\alpha,T\beta\rangle=\langle\alpha,\beta\rangle$。等价刻画：保持长度；把标准正交基映为标准正交基；在标准正交基下矩阵为正交矩阵。二维中正交变换是旋转与反射；三维中是绕某轴旋转（或反射），其特征值出现在单位圆上，实特征值为 $\pm1$。

### 5. 伴随与实对称矩阵的谱定理

对线性变换 $T$，若存在 $T^*$ 使 $\langle T\alpha,\beta\rangle=\langle\alpha,T^*\beta\rangle$ 对一切 $\alpha,\beta$ 成立，称 $T^*$ 为 $T$ 的**伴随（共轭）**；存在唯一，且在标准正交基下矩阵互为转置：$T^*$ 的矩阵是 $A^T$。若 $T=T^*$（$A$ 对称），称**自共轭（对称）变换**。

**谱定理**：实对称矩阵 $A$ 的特征值全为实数，且存在正交矩阵 $Q$ 使

$$
Q^TAQ=Q^{-1}AQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n),
$$

即实对称矩阵可正交对角化。理由：对称矩阵的特征值实（特征向量取实）；不同特征值的特征子空间彼此正交（若 $A\alpha=\lambda\alpha$、$A\beta=\mu\beta$，则 $(\lambda-\mu)\langle\alpha,\beta\rangle=0$）；在每个特征子空间内取标准正交基并合并，得到标准正交的特征向量组。

## 关键推导与直觉

### Cauchy–Schwarz 的几何来源

$\langle\alpha,\beta\rangle=\|\alpha\|\|\beta\|\cos\theta$ 中 $|\cos\theta|\le1$。代数证明的关键是二次式 $\|\alpha+t\beta\|^2\ge0$ 对一切 $t$ 成立，所以其判别式非正。这反映了正定性：内积决定的"长度平方"永不小于零。

### Gram–Schmidt 的投影本质

设已有正交组 $\beta_1,\dots,\beta_{k-1}$，$\alpha_k$ 在这组方向上的正交投影就是 $\sum\frac{\langle\alpha_k,\beta_j\rangle}{\|\beta_j\|^2}\beta_j$，减去投影得正交分量。投影公式来自"在标准正交基下系数就是内积"：沿单位向量 $u$ 的投影是 $\langle\alpha,u\rangle u$。这与正交补分解是同一件事的两种表述。

### 谱定理为什么重要

对称矩阵可正交对角化，意味着可以选一组标准正交的特征向量作为坐标，使二次型/对称变换同时"对线"。于是 $x^TAx$ 在单位球面上的极值就是最大、最小特征值（Rayleigh 商），奇异值分解、主成分分析都以此为起点。这也解释了后面二次型"用正交变换化标准形"的可能性。

## 常见误区

- **误区：内积就是任意正定的双线性型，可以不对称。** → 正解：实内积必须对称；非对称的双线性型不定义夹角与长度，不能叫内积。
- **误区：Cauchy–Schwarz 等号成立当且仅当 $\alpha=\beta$。** → 正解：等号成立当且仅当 $\alpha,\beta$ 线性相关（包含其中一个为零向量的情形）。
- **误区：正交向量组一定线性无关。** → 正解：只要正交组中不含零向量，就线性无关；若含零向量则相关。写"正交组"时默认非零。
- **误区：Gram–Schmidt 改变子空间。** → 正解：只改变基，不改变生成的空间；每一步正交化保持 $\operatorname{span}\{\beta_1,\dots,\beta_k\}=\operatorname{span}\{\alpha_1,\dots,\alpha_k\}$。
- **误区：所有实方阵都可正交对角化。** → 正解：只有实对称（或更一般正规）矩阵可以；一般实矩阵特征值可能为复，且特征向量不一定正交。
- **误区：正交矩阵的行列式总为 $1$。** → 正解：$\det Q=\pm1$，$-1$ 对应含反射的正交变换。

## 自查问题

1. 叙述内积的公理，并证明 $|\langle\alpha,\beta\rangle|\le\|\alpha\|\|\beta\|$。
2. 用 Gram–Schmidt 把给定向量组化为标准正交组。
3. 求子空间 $W$ 的正交补 $W^\perp$ 的一组基，并写出向量到 $W$ 的投影公式。
4. 证明正交矩阵的列向量构成标准正交基，并说明 $\det Q=\pm1$。
5. 证明实对称矩阵不同特征值的特征向量正交，并说明如何正交对角化它。

（答案与解析见对应习题：`math/algebra/euclidean-space#1` 等。）
