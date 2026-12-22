---
id: math/numerical-analysis/linear-systems
title: 线性方程组数值解法
subject: math
course: 数值分析
courseSlug: numerical-analysis
order: 4
difficulty: 3
prerequisites: [math/algebra/linear-systems, math/numerical-analysis/errors]
related: []
tags: [LU分解, Cholesky, 迭代法, 共轭梯度]
---

# 线性方程组数值解法

## 定位

解线性方程组 $Ax=b$ 是科学与工程计算中最常见的任务：插值、最小二乘、求积、微分方程离散化最终都会落到它上面。本节点在"高斯消元会做"的基础上回答三个问题：怎样算得快（LU、Cholesky、稀疏结构）、怎样算得稳（选主元、误差分析）、以及大规模问题如何用迭代法（Jacobi、Gauss–Seidel、共轭梯度）。它直接使用线性代数中的矩阵分解与特征值，也复用误差节点的范数、条件数思想；后续特征值计算与常微分方程隐式法都要回到这里。

## 知识清单

- 向量与矩阵范数、相容性、谱半径
- 线性方程组的条件数与误差估计；残量与误差的区别
- Gauss 消元、列主元、完全主元
- LU 分解（Doolittle/Crout）与三角方程求解
- 对称正定矩阵的 Cholesky 分解与 $LDL^{\mathsf T}$ 分解
- 严格对角占优、三对角与带状矩阵（Thomas 算法）
- Jacobi、Gauss–Seidel、SOR 迭代的矩阵形式与收敛条件
- 共轭梯度法（CG）、Krylov 子空间与误差界
- 预条件的基本思想；稀疏矩阵的存储与选型

## 核心内容

### 范数、谱半径与条件数

对 $x\in\mathbb R^n$，
$$\|x\|_1=\sum_i|x_i|,\qquad \|x\|_2=\Big(\sum_ix_i^2\Big)^{1/2},\qquad \|x\|_\infty=\max_i|x_i|.$$
矩阵范数取为算子范数 $\|A\|=\max_{x\ne0}\|Ax\|/\|x\|$，满足相容性 $\|AB\|\le\|A\|\|B\|$。具体地，
$$\|A\|_1=\max_j\sum_i|a_{ij}|,\qquad \|A\|_\infty=\max_i\sum_j|a_{ij}|,\qquad \|A\|_2=\sqrt{\lambda_{\max}(A^{\mathsf T}A)}.$$
谱半径 $\rho(A)=\max_i|\lambda_i|$ 满足 $\rho(A)\le\|A\|$。条件数定义为
$$\kappa(A)=\|A\|\,\|A^{-1}\|,$$
在 2-范数下 $\kappa_2(A)=\sigma_{\max}/\sigma_{\min}$；若 $A$ 对称正定，则 $\kappa_2(A)=\lambda_{\max}/\lambda_{\min}$。$\kappa(A)\ge1$，正交矩阵的条件数为 1。

**误差估计**：设 $A$ 非奇异，$Ax=b$，$A(x+\delta x)=b+\delta b$，则
$$\frac{\|\delta x\|}{\|x\|}\le\kappa(A)\frac{\|\delta b\|}{\|b\|}.$$
若 $A$ 也有扰动，则
$$\frac{\|\delta x\|}{\|x\|}\le\frac{\kappa(A)}{1-\kappa(A)\|\delta A\|/\|A\|}\left(\frac{\|\delta A\|}{\|A\|}+\frac{\|\delta b\|}{\|b\|}\right).$$
设近似解 $\hat x$ 的残量为 $r=b-A\hat x$，有
$$\frac{\|x-\hat x\|}{\|x\|}\le\kappa(A)\frac{\|r\|}{\|b\|}.$$
这说明**残量小不等于误差小**：条件数大时，残量可以很小而误差很大。Hilbert 矩阵是病态典型，其条件数随阶数迅速增长，双精度下较高阶时几乎不可直接求解。

### Gauss 消元与 LU 分解

Gauss 消元在第 $k$ 步用主元 $a_{kk}^{(k)}$ 消去下方元素，乘子 $l_{ik}=a_{ik}^{(k)}/a_{kk}^{(k)}$。把乘子记录在单位下三角矩阵 $L$ 中，消元结果记为上三角矩阵 $U$，则
$$A=LU$$
（无行交换时）。若交换行，则 $PA=LU$，$P$ 为置换矩阵。Doolittle 分解取 $L$ 为单位下三角，计算顺序为
$$u_{kj}=a_{kj}-\sum_{m<k}l_{km}u_{mj},\qquad
l_{ik}=\frac{1}{u_{kk}}\left(a_{ik}-\sum_{m<k}l_{im}u_{mk}\right).$$
Crout 分解则取 $U$ 为单位上三角。分解完成后，解 $Ax=b$ 变为解两个三角方程：前代 $Ly=Pb$，回代 $Ux=y$，各需 $O(n^2)$；分解本身约 $\frac23n^3$ 次浮点运算，特别适合多个右端项或需要反复求解的场合。

**选主元**：若主元很小（或为零），乘子会很大，舍入误差被剧烈放大。列主元（部分主元）在第 $k$ 步交换行，使 $|a_{ik}^{(k)}|$ 最大的行成为主元行，于是所有乘子满足 $|l_{ik}|\le1$。完全主元同时交换行与列，稳定性更好但搜索代价高，较少使用。向后误差分析给出：计算解是 $(A+\delta A)\hat x=b$ 的精确解，$\|\delta A\|\lesssim c_n\rho_nu\|A\|$，其中增长因子 $\rho_n$ 取决于主元增长；理论上列主元可指数增长，但实际绝大多数矩阵增长很慢。

**特殊矩阵**：
- 严格行对角占优（$|a_{ii}|>\sum_{j\ne i}|a_{ij}|$）的矩阵非奇异，且不选主元的 Gauss 消元稳定（乘子 $|l_{ik}|<1$）。
- 对称正定（SPD）矩阵可用 Cholesky 分解 $A=LL^{\mathsf T}$，其中 $L$ 为下三角且对角元为正：
$$l_{jj}=\sqrt{a_{jj}-\sum_{k<j}l_{jk}^2},\qquad l_{ij}=\frac{a_{ij}-\sum_{k<j}l_{ik}l_{jk}}{l_{jj}}.$$
计算量约为 $\frac13n^3$，是无主元 LU 的一半，且无需选主元；开方失败即说明矩阵不正定。对称不定矩阵可用带对称选主元的 $LDL^{\mathsf T}$ 分解；一般非对称矩阵仍用列主元 LU。
- 三对角矩阵可用 Thomas 算法（追赶法），$O(n)$ 运算、$O(n)$ 存储。

### 经典迭代法

把 $A$ 分裂为 $A=D-L-U$（$D$ 为对角部分，$L,U$ 分别为严格下、上三角部分，均取相应元素），线性方程化为不动点迭代
$$x^{(k+1)}=Bx^{(k)}+f .$$
其收敛的充要条件是 $\rho(B)<1$；误差满足 $e^{(k)}=B^ke^{(0)}$，渐近收敛速度由 $-\ln\rho(B)$ 度量。$\|B\|<1$ 是充分条件而非必要条件。

- **Jacobi 迭代**：$B_J=D^{-1}(L+U)$，$f_J=D^{-1}b$，分量形式
$$x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j\ne i}a_{ij}x_j^{(k)}\Big).$$
它可并行计算，但需要两份向量存储。
- **Gauss–Seidel 迭代**：$B_{GS}=(D-L)^{-1}U$，$f_{GS}=(D-L)^{-1}b$，计算时立即使用已更新的分量：
$$x_i^{(k+1)}=\frac{1}{a_{ii}}\Big(b_i-\sum_{j<i}a_{ij}x_j^{(k+1)}-\sum_{j>i}a_{ij}x_j^{(k)}\Big).$$
- **SOR 迭代**：引入松弛因子 $\omega$，
$$x^{(k+1)}=(1-\omega)x^{(k)}+\omega x_{GS}^{(k+1)},$$
迭代矩阵 $B_\omega=(D-\omega L)^{-1}\big[(1-\omega)D+\omega U\big]$。$0<\omega<2$；$\omega=1$ 即 Gauss–Seidel，$0<\omega<1$ 为低松弛，$1<\omega<2$ 为超松弛。对 SPD 矩阵，$0<\omega<2$ 时 SOR 收敛；一致次序矩阵的最优松弛因子可用 $\omega_{\mathrm{opt}}=\frac{2}{1+\sqrt{1-\rho(B_J)^2}}$ 估算。

**收敛条件**：
- 若 $A$ 严格行对角占优，则 Jacobi 与 Gauss–Seidel 均收敛（由 $\|B_J\|_\infty<1$，且 $\rho(B_{GS})\le\|B_{GS}\|_\infty$ 可证）。
- 若 $A$ 对称正定，则 Gauss–Seidel 收敛；但 Jacobi 不一定收敛。例如
$$A=\begin{pmatrix}1&0.9&0.9\\0.9&1&0.9\\0.9&0.9&1\end{pmatrix}$$
的特征值为 $2.8$ 与 $0.1$（二重），是 SPD；其 Jacobi 迭代矩阵特征值为 $1.8$ 与 $-0.9$（二重），谱半径 $>1$，迭代发散。这提醒我们，两种迭代的收敛性不能互相推出。
- 一般矩阵应先检查 $\rho(B)<1$，或使用 GMRES 等非对称 Krylov 方法。

### 共轭梯度法

对 SPD 矩阵 $A$，解 $Ax=b$ 等价于极小化二次泛函
$$\varphi(x)=\frac12x^{\mathsf T}Ax-b^{\mathsf T}x.$$
CG 从 $x_0$ 出发，令 $r_0=b-Ax_0$，$p_0=r_0$，按
$$\alpha_k=\frac{r_k^{\mathsf T}r_k}{p_k^{\mathsf T}Ap_k},\quad
x_{k+1}=x_k+\alpha_kp_k,\quad
r_{k+1}=r_k-\alpha_kAp_k,$$
$$\beta_k=\frac{r_{k+1}^{\mathsf T}r_{k+1}}{r_k^{\mathsf T}r_k},\quad
p_{k+1}=r_{k+1}+\beta_kp_k$$
迭代。它产生的 $p_0,p_1,\dots$ 是 $A$-正交的，且
$$x_k\in x_0+\mathcal K_k(A,r_0),\qquad \mathcal K_k=\operatorname{span}\{r_0,Ar_0,\dots,A^{k-1}r_0\}.$$
在精确算术下，CG 至多 $n$ 步得到精确解；每一步只需一次矩阵-向量乘法（稀疏矩阵为 $O(\mathrm{nnz})$），无须存储 $A$ 的分解。误差满足
$$\|x_k-x^*\|_A\le2\left(\frac{\sqrt{\kappa_2(A)}-1}{\sqrt{\kappa_2(A)}+1}\right)^k\|x_0-x^*\|_A .$$
因此条件数大时收敛慢。预条件就是求解等价的 $M^{-1}Ax=M^{-1}b$（$M$ 为 SPD 且近似 $A$），使条件数降低；常用对角预条件、不完全 Cholesky 等。CG 只适用于 SPD 矩阵；非对称情形用 GMRES、BiCGSTAB 等，其每步存储和正交化代价更高。

### 稀疏结构与算法选型

直接法的运算量与填充（fill-in）有关：三对角 $O(n)$、带状 $O(nb^2)$、一般稠密 $O(n^3)$；迭代法每步 $O(\mathrm{nnz})$，但迭代次数依赖条件数与预条件质量。实际选型需综合考虑矩阵规模、稀疏性、对称正定性、右端项个数与精度要求：中小规模稠密矩阵优先列主元 LU；SPD 用 Cholesky；大型稀疏 SPD 用 CG 加预条件；大型稀疏非对称用 GMRES 类方法或稀疏直接法。

## 关键推导与直觉

**1. 条件数误差界。** 由 $A\delta x=\delta b$ 得 $\delta x=A^{-1}\delta b$，于是
$$\|\delta x\|\le\|A^{-1}\|\,\|\delta b\|=\|A^{-1}\|\|A\|\frac{\|\delta b\|}{\|A\|}\cdot\frac{\|x\|}{\|x\|}\le\kappa(A)\|x\|\frac{\|\delta b\|}{\|b\|},$$
最后一步用了 $\|b\|=\|Ax\|\le\|A\|\|x\|$。残量估计同理：$x-\hat x=A^{-1}r$。这解释了为什么"残量"和"误差"之间差一个条件数。

**2. 迭代收敛判据。** 设 $x^{(k+1)}=Bx^{(k)}+f$，不动点为 $x^*$，则
$$x^{(k)}-x^*=B^k(x^{(0)}-x^*)\to0\quad\Longleftrightarrow\quad\rho(B)<1.$$
若 $\rho(B)<1$，存在算子范数使 $\|B\|<1$；若 $\|B\|<1$ 更可直接用压缩映射。反之 $\rho(B)\ge1$ 时，存在特征向量方向的初值使误差不衰减。这里用到了线性代数中"谱半径是 $B^k$ 衰减的判据"这一事实。

**3. CG 的误差极小性。** 在 $x_0+\mathcal K_k$ 中，CG 的 $x_k$ 使 $\|x-x^*\|_A$ 最小。$A$-正交性保证每次沿新方向 $p_k$ 的修正不会破坏前面方向的极小性；而特征值分布在 $[\lambda_{\min},\lambda_{\max}]$ 上的多项式逼近给出误差界中的因子 $2\big((\sqrt\kappa-1)/(\sqrt\kappa+1)\big)^k$。条件数越小、谱越集中，收敛越快。

## 常见误区

- 残量小就意味着解准确 → 只有 $\kappa(A)$ 适中时才成立；病态方程组必须有条件数估计或高精度计算。
- 行列式小（大）就说明矩阵病态（良态） → 条件数与行列式无关，$cI$ 的行列式可任意大或小但条件数恒为 1。
- 对称矩阵都能用 Cholesky → 必须是正定的；对称不定矩阵需要带选主元的 $LDL^{\mathsf T}$ 分解。
- Gauss 消元不需要选主元 → 小主元会使乘子巨大、误差放大；列主元保证 $|l_{ik}|\le1$，是标准做法。
- 只检验 $\|B\|<1$ 而不检验谱半径 → $\rho(B)<1$ 才是充要条件，$\|B\|<1$ 只是充分条件，且与所选范数有关。
- SPD 矩阵的 Jacobi 一定收敛 → 上面的 $3\times3$ 反例说明不一定；SPD 只保证 Gauss–Seidel 收敛。
- CG 可以直接用于任意矩阵 → 只对 SPD；对非对称、不定矩阵可能失败，应换 GMRES/BiCGSTAB 或正规方程（但会平方条件数）。
- 迭代法一定比直接法省 → 迭代次数大时未必；精度、条件数、预条件与并行性都要考虑。

## 自查问题

1. 条件数如何刻画方程组对右端项与矩阵扰动的敏感度？2-范数下如何计算？（见习题 `linear-systems#1`、`linear-systems#4`）
2. LU 分解与 Gauss 消元是什么关系？列主元为什么必要？（见 `linear-systems#2`、`linear-systems#3`）
3. Cholesky 分解的适用条件与计算量是什么？如何检测矩阵是否正定？（见 `linear-systems#2`）
4. Jacobi、Gauss–Seidel、SOR 的迭代矩阵分别是什么？各自的收敛条件是什么？（见 `linear-systems#5`、`linear-systems#6`、`linear-systems#7`）
5. 共轭梯度法的 Krylov 子空间解释是什么？误差界怎样依赖条件数？（见 `linear-systems#8`）
