---
id: math/algebra/eigenvalues-jordan
title: 特征值、特征向量与 Jordan 标准形
subject: math
course: 高等代数
courseSlug: algebra
order: 6
difficulty: 4
prerequisites: [math/algebra/linear-transformation]
related: [math/algebra/quadratic-forms, physics/quantum-mechanics/operators]
tags: [特征值, 对角化, Jordan标准形, 最小多项式]
---

# 特征值、特征向量与 Jordan 标准形

## 定位

不是每个线性变换都能对角化，但每个复方阵都可以化为 Jordan 标准形——这是矩阵相似分类的最终答案。本节点从特征多项式与最小多项式出发，给出可对角化的充要条件、Cayley–Hamilton 定理，以及 Jordan 标准形的存在与唯一性。它是理解线性变换结构与动力系统 $A^k$ 的基础。

## 知识清单

- 特征值、特征向量、特征子空间
- 特征多项式的性质：相似不变性、迹与行列式
- 特征值的代数重数与几何重数
- 可对角化的充要条件
- Cayley–Hamilton 定理
- 最小多项式；不变因子与初等因子
- 不变子空间分解、循环子空间
- Jordan 标准形的存在唯一性（复方阵）
- 幂零矩阵的 Jordan 形；矩阵相似的判别
- 应用：矩阵函数 $e^{tA}$、递推数列

## 核心内容

### 1. 特征多项式

设 $A\in M_n(P)$，特征多项式 $\chi_A(\lambda)=\det(\lambda I-A)$，它是 $n$ 次首一多项式。展开可知

$$
\chi_A(\lambda)=\lambda^n-\operatorname{tr}(A)\lambda^{n-1}+\cdots+(-1)^n\det A,
$$

其中 $\operatorname{tr}(A)=\sum_i a_{ii}$ 为迹。相似矩阵的特征多项式相同：$\det(\lambda I-P^{-1}AP)=\det(P^{-1}(\lambda I-A)P)=\det(\lambda I-A)$。特征值是 $\chi_A$ 在 $P$ 中的根；在代数闭域（如 $\mathbb{C}$）中恰有 $n$ 个根计重数。特征值的和 $=\operatorname{tr}A$，积 $=\det A$。

**代数重数** $a_\lambda$ 是 $\lambda$ 在 $\chi_A$ 中的重数；**几何重数** $g_\lambda=\dim\ker(\lambda I-A)$。恒有 $1\le g_\lambda\le a_\lambda$。证明：取特征子空间基并扩充为整个空间基，矩阵为 $\begin{pmatrix}\lambda I_{g_\lambda}&*\\0&B\end{pmatrix}$，故 $\chi_A=(\lambda-t)^{g_\lambda}\chi_B$。

### 2. 可对角化的充要条件

$A$ 可对角化 $\iff$ 存在由特征向量组成的基 $\iff$ 所有特征值的几何重数等于代数重数 $\iff$ 每个特征子空间维数等于重数，且全部特征值落在基域中。充分性：把所有特征子空间的基合并，得到 $n$ 个线性无关的特征向量（不同特征子空间之和为直和），在它们下 $A$ 为对角矩阵。另一个等价条件：**最小多项式无重根**且（若基域非代数闭）在基域中完全分裂成互异一次式之积。

**不可对角化的典型例**：$J_2(0)=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，特征值 $0$ 二重，但 $\ker(0I-A)$ 只是一维，几何重数为 $1<2$，不能对角化。类似地 $J_k(0)$ 只有 $k$ 个特征值 $0$，几何重数 $1$。

### 3. Cayley–Hamilton 定理

**定理**：$A$ 的特征多项式 $\chi_A(\lambda)$ 满足 $\chi_A(A)=0$（矩阵零矩阵）。

意义：矩阵的高次幂可约化到次数小于 $n$ 的组合；因此 $A^{-1}$ 也可由 $I,A,\dots,A^{n-1}$ 表出（当 $A$ 可逆时，由常数项 $\det A\ne0$）。这是 $\lambda$-矩阵理论的推论，也可直接由 $\lambda I-A$ 的伴随矩阵恒等式 $( \lambda I-A)A^*(\lambda)=\chi_A(\lambda)I$ 比较系数得到。

**最小多项式** $m_A(\lambda)$ 是使 $m_A(A)=0$ 的次数最低的首一多项式。由 Cayley–Hamilton，$m_A\mid\chi_A$。$m_A$ 的根恰是 $A$ 的互异特征值，且每个特征值在 $m_A$ 中的重数等于该特征值对应的最大 Jordan 块的大小。$A$ 可对角化 $\iff m_A$ 的每个不可约因子都是一次且互不重复（在代数闭域上：$m_A$ 无重根）。

### 4. Jordan 标准形

在复数域上，任意 $n$ 阶方阵 $A$ 都相似于分块对角矩阵

$$
J=\operatorname{diag}(J_{k_1}(\lambda_1),\dots,J_{k_s}(\lambda_s)),\qquad
J_k(\lambda)=\begin{pmatrix}\lambda&1&0&\cdots&0\\0&\lambda&1&\cdots&0\\\vdots&\vdots&\ddots&\ddots&\vdots\\0&0&\cdots&\lambda&1\\0&0&\cdots&0&\lambda\end{pmatrix},
$$

其中 $J_k(\lambda)$ 为 $k$ 阶 Jordan 块。除块的排列次序外，Jordan 标准形唯一。对应地，$\mathbb{C}^n$ 分解为 $A$-不变的循环子空间 $W_i$ 的直和，$A|_{W_i}$ 在适当基下是一个 Jordan 块：存在循环向量 $v$ 使 $v,Av,\dots,A^{k-1}v$ 为 $W$ 的基。

**结构细节**：对特征值 $\lambda$，设 $d_j=\dim\ker(A-\lambda I)^j$（$j\ge1$）。则大小至少为 $j$ 的 Jordan 块个数为 $d_j-d_{j-1}$。这给出从 $A$ 直接算出 Jordan 形的方法：依次计算 $d_1,d_2,\dots$，直到稳定。$d_1$ 是几何重数（总块数），$d_1\dim$ 对应最大块高度。当 $A$ 幂零时特征值全为 $0$，Jordan 形由零特征值的块组成，块大小由 $\ker A^j$ 的维数决定。

**相似判别**：两个复方阵相似 $\iff$ 有相同的 Jordan 标准形 $\iff$ 有相同的不变因子/初等因子。因此"相似"完全由特征值及各类 Jordan 块的大小编码。

### 5. 应用

**计算 $A^k$**：若 $A=PJP^{-1}$，则 $A^k=PJ^kP^{-1}$；$J_k(\lambda)^k$ 可按二项式展开 $(\lambda I+N)^k$ 计算（$N$ 幂零交换）。这解释了递推数列（如 Fibonacci）的通项由特征值及重根处的多项式项构成。

**矩阵指数**：$\mathrm{e}^{tA}=P\mathrm{e}^{tJ}P^{-1}$，$\mathrm{e}^{tJ_k(\lambda)}=\mathrm{e}^{t\lambda}\sum_{m<k}\frac{t^m}{m!}N^m$。这是线性常微分方程组 $\dot x=Ax$ 的解。

## 关键推导与直觉

### Schur 引理与 Jordan 形的来源

在复数域上任意方阵都相似于上三角（Schur 定理，用归纳法找特征向量，再对不变子空间/商空间归纳）。上三角矩阵把空间分解为不变直和链；把对角线元素整理并按特征值分块，再在每个特征子空间内对幂零部分逐步"拉直"，即得 Jordan 形。核心是：$A=\lambda I+N$，$N$ 幂零，而幂零变换总有循环基。

### 为什么几何重数会小于代数重数

特征子空间只含"真正的特征方向"；当特征值有重根而矩阵缺失足够多的特征向量时，必须用广义特征向量补齐：$\ker(\lambda I-A)^k$ 的维数升到代数重数。缺失的特征向量被 Jordan 链的"上移"箭头补上，于是出现 $2\times2$ 或更大的 Jordan 块，块的大小等于链条长度。

### 最小多项式为什么决定对角化

若 $m_A(\lambda)=\prod(\lambda-\lambda_i)^{e_i}$ 且 $A$ 可对角化，则每个 Jordan 块为 $1\times1$，$e_i=1$。反过来 $m_A$ 无重根时，按中国剩余定理（多项式互素）可分解 $V=\bigoplus\ker(A-\lambda_i I)$，每个特征空间维数等于重数，因此对角化。这说明"可对角化"在代数上就是"最小多项式无重根"。

## 常见误区

- **误区：$n$ 个特征值（计重数）就能推出可对角化。** → 正解：还需要 $n$ 个线性无关的特征向量，即每个特征值的几何重数等于代数重数；$J_2(0)$ 是反例。
- **误区：Cayley–Hamilton 定理说 $f(A)=0$ 只对特征多项式成立。** → 正解：任何使 $f(A)=0$ 的非零多项式 $f$ 都是最小多项式的倍式；特征多项式只是其中一个是 $n$ 次的倍式。
- **误区：最小多项式等于特征多项式。** → 正解：$m_A\mid\chi_A$，一般更低；可对角化时 $m_A$ 是互异特征值的一次式乘积，而 $\chi_A$ 有重根。
- **误区：Jordan 标准形可由初等行变换求得。** → 正解：Jordan 形是**相似**变换（换基）的结果，用初等行变换不保持相似（行变换相当于左乘，不是 $P^{-1}AP$）。需用特征子空间/广义特征子空间的维数或不变因子计算。
- **误区：特征值 $\lambda$ 的重根一定对应多个 Jordan 块。** → 正解：代数重数等于 Jordan 块大小之和，块数是几何重数 $\dim\ker(A-\lambda I)$；重根可能只对应一个较大的块，也可能对应多个小块，看几何重数。
- **误区：相似矩阵的 Jordan 形在实数域中也总存在。** → 正解：实矩阵的 Jordan 形（实 Jordan 形）中会出现 $2\times2$ 旋转块对应复特征值；仅当特征值全为实数时才可用实的纯 Jordan 形。在复数域上总存在。

## 自查问题

1. 求矩阵 $A$ 的特征多项式、特征值、代数重数与几何重数，并判断是否可对角化。
2. 叙述 Cayley–Hamilton 定理，并说明它如何用来化简 $A^{30}$ 或求 $A^{-1}$。
3. 计算 $J_3(\lambda)$ 的幂与 $\mathrm{e}^{tJ_3(\lambda)}$，说明幂零部分的作用。
4. 给出 Jordan 标准形存在且（不计块排列）唯一的陈述，并说明由 $\dim\ker(A-\lambda I)^j$ 如何读出块大小。
5. 证明"$A$ 可对角化 $\iff$ 最小多项式无重根"，并指出使用的域条件。

（答案与解析见对应习题：`math/algebra/eigenvalues-jordan#1` 等。）
