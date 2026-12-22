---
id: math/numerical-analysis/eigenvalues
title: 矩阵特征值计算
subject: math
course: 数值分析
courseSlug: numerical-analysis
order: 7
difficulty: 4
prerequisites: [math/algebra/eigenvalues-jordan, math/numerical-analysis/linear-systems]
related: []
tags: [幂法, QR算法, 特征值条件数, Rayleigh商]
---

# 矩阵特征值计算

## 定位

特征值问题是线性代数理论的核心，但在实际中，$n$ 较大时不展开特征多项式（数值上极不稳定且代价 $O(n^4)$ 以上），而是用迭代法直接逼近特征值。本节点分两类：**求个别特征值/向量**的幂法、反幂法与 Rayleigh 商迭代，以及**求全部特征值**的 QR 算法；同时强调特征值问题的病态性（非正规矩阵、Jordan 块）与对称矩阵的良好性质。它依赖线性方程组节点中的范数、三角分解与迭代思想，也为动力系统稳定性分析、主成分分析、常微分方程组数值解中的刚性判断提供工具。

## 知识清单

- 特征值与特征向量的敏感性：特征值条件数、Bauer–Fike 定理
- 幂法及其收敛条件与收敛速度
- 反幂法与移位反幂法
- Rayleigh 商与 Rayleigh 商迭代
- 收缩（deflation）与同时迭代简述
- QR 算法：Hessenberg 化、位移、收缩
- 对称矩阵的 Jacobi 旋转法与三对角化
- Lanczos 与 Arnoldi 方法简述
- Gershgorin 圆盘定理与特征值定位

## 核心内容

### 特征值问题的敏感性

设 $A$ 有单特征值 $\lambda$，左、右特征向量 $y^{\mathsf T}、x$ 满足 $Ax=\lambda x$，$y^{\mathsf T}A=\lambda y^{\mathsf T}$，归一化取 $y^{\mathsf T}x=1$。扰动 $A+\varepsilon E$ 下，一阶扰动满足
$$\delta\lambda\approx y^{\mathsf T}Ex,\qquad
\kappa(\lambda)=\frac{\|y\|\,\|x\|}{|y^{\mathsf T}x|}.$$
$\kappa(\lambda)$ 称为特征值的**条件数**。若 $A$ 是正规矩阵（特别地对称矩阵），可取 $y=x$、$\|x\|=1$，条件数为 1：特征值总是良态的，$\kappa_2(A)$ 等于谱条件数意义上的 $\max|\lambda_i|/\min|\lambda_i|$。非正规矩阵可能很病态；Jordan 块
$$J=\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}$$
受扰动 $\varepsilon$ 后特征值变为 $\lambda\pm\sqrt{\varepsilon}$，对 $\varepsilon$ 的依赖是 $\sqrt\varepsilon$（不是线性），这使高重特征值/接近亏损的矩阵在数值上很难精确求出。**Bauer–Fike 定理**给出整体估计：若 $A$ 可对角化为 $X\Lambda X^{-1}$，$A+E$ 的特征值 $\mu$ 满足
$$\min_i|\mu-\lambda_i|\le\kappa_2(X)\|E\|_2.$$
对对称矩阵有 Weyl 不等式 $|\mu_i-\lambda_i|\le\|E\|_2$（谱范数），这体现了对称矩阵的稳定性。

### 幂法

用于求模最大的特征值（主特征值）及其特征向量。取初始向量 $v_0\ne0$，迭代
$$v_{k+1}=Av_k,\qquad \|v\|_\infty\ \text{或}\ \|v\|_2\ \text{归一化},$$
通常同时记录归一化因子
$$\mu_k=\frac{(Av_k)_i}{(v_k)_i}$$
（取绝对值最大的分量）作为特征值估计。若 $A$ 可对角化，$A$ 的特征值满足 $|\lambda_1|>|\lambda_2|\ge\cdots\ge|\lambda_n|$，且 $v_0$ 在对应 $\lambda_1$ 的特征向量方向上的分量非零，则
$$\frac{v_{k+1}}{\text{归一化}}\to x_1,\qquad \mu_k\to\lambda_1,$$
误差按 $|\lambda_2/\lambda_1|^k$ 衰减。若 $|\lambda_2/\lambda_1|$ 接近 1，收敛很慢；此时可用移位 $A-\sigma I$ 改变比值 $|(\lambda_2-\sigma)/(\lambda_1-\sigma)|$（但需要大致知道 $\lambda_1$），即**移位幂法（带位移的反幂法）**更常用。

若初始向量的主分量恰为零（理论上概率为零，实际需检查），迭代会收敛到模次大的特征向量；实际中因舍入误差会慢慢"爬回"主方向。若 $\lambda_1=-\lambda_2$（等模），幂法不收敛，此时 $A^2$ 的特征值同为 $\lambda_1^2$，仍不区分，需要其他方法。

### 反幂法与 Rayleigh 商迭代

**反幂法**对 $A^{-1}$ 做幂法：主特征值变为 $1/\lambda$ 之最大者，对应 $A$ 的模最小特征值。每步需解线性方程组 $Av_{k+1}=v_k$，可预先做 LU 分解。结合移位：
$$(A-\sigma I)v_{k+1}=v_k,$$
其主特征值为 $(\lambda_i-\sigma)^{-1}$，当 $\sigma$ 接近某个 $\lambda_j$ 时 $|(\lambda_j-\sigma)^{-1}|$ 远大于其余，收敛极快（若 $\sigma$ 精确等于 $\lambda_j$，一步或数步即可，但矩阵奇异需谨慎）。

**Rayleigh 商**：对非零向量 $v$，
$$\mu(v)=\frac{v^{\mathsf T}Av}{v^{\mathsf T}v}\quad(\text{对称 }A),$$
它满足 $\lambda_{\min}\le\mu(v)\le\lambda_{\max}$，且对特征向量 $v$ 取值为对应特征值。把 $v$ 按单位正交特征基展开 $v=\sum c_ix_i$，则
$$\mu(v)=\frac{\sum\lambda_ic_i^2}{\sum c_i^2}$$
是特征值的加权平均，与 $x_1$ 的夹角为 $\theta$ 时
$$\mu(v)-\lambda_1=O(\theta^2),$$
即 Rayleigh 商的误差是角度误差的平方，比特征向量本身高两阶精度。**Rayleigh 商迭代**用当前 Rayleigh 商作移位：
$$(A-\mu_kI)v_{k+1}=v_k,$$
对对称矩阵是**三阶收敛**（一般矩阵局部二阶或三阶），是求单个特征值/向量最快的迭代法之一。

**收缩**：求出主特征向量后，把已得部分"剔除"，再对剩余子空间应用幂法，即
$$A_2=A-\lambda_1\frac{x_1y_1^{\mathsf T}}{y_1^{\mathsf T}x_1},$$
这样 $\lambda_1$ 变为 0 而其余特征值不变；或取与 $x_1$ 正交的子空间上的限制，可依次求多个特征值。实际中需要正交化并注意数值误差。

### QR 算法

QR 算法是求全部特征值的标准方法。对 $A$ 做 QR 分解 $A=QR$（$Q$ 正交，$R$ 上三角），然后令
$$A_1=RQ=Q^{\mathsf T}AQ.$$
相似变换保持特征值，迭代 $A_k=Q_kR_k$，$A_{k+1}=R_kQ_k$ 就是无位移 QR 算法。若 $A$ 的特征值模互不相同，$A_k$ 收敛到上三角矩阵（Schur 形式），对角元即特征值。实际实现要点：
- **先化 Hessenberg 形**：用 Householder 变换把 $A$ 化为上 Hessenberg 矩阵 $H$（只有第一副对角线以下为零），QR 迭代在 Hessenberg 形上做，每步运算量为 $O(n^2)$ 而非 $O(n^3)$；对称矩阵可进一步化为三对角，用 Givens 旋转更省。
- **位移加速**：$A_k-\mu_kI=Q_kR_k$，$A_{k+1}=R_kQ_k+\mu_kI$。取**Wilkinson 位移**（2×2 右下子块的较接近的实特征值，或复共轭对的模），对对称矩阵可得三次局部收敛；位移的选取使最后一行下方元素迅速趋于零。
- **收缩**：当副对角元 $h_{n,n-1}$ 足够小（$\le\varepsilon(|h_{n-1,n-1}|+|h_{nn}|)$）时把它置零，把最后一个特征值分离出来，对剩余 $(n-1)\times(n-1)$ 子块继续迭代。这样逐层收缩，直到全部对角化/三角化。
- **复特征值**：实矩阵可能有复共轭特征值，此时采用双位移（implicit double-shift）处理，保持实运算。

对称矩阵的 QR 化后三对角矩阵的 QR 算法特别高效、稳定，且不再需要处理复数，是数值线性代数中的标准路径。

### 对称矩阵的 Jacobi 旋转法与 Lanczos

**Jacobi 方法**：通过正交相似变换（Givens 旋转）逐次消去对称矩阵的非对角元素，形式为 $A'=J^{\mathsf T}AJ$。每一步选取最大的非对角元 $(p,q)$，用旋转角使新矩阵在该位置为零。Jacobi 方法收敛（总体上非对角元平方和单调下降趋于零），精度高、算法简单，适合中小规模对称矩阵和需要高相对精度的情形；缺点是收敛速度不如三对角 QR（Jacobi 是二次收敛但常数大），现代常用循环 Jacobi（cyclically row-by-row）。

**Lanczos 方法**：把对称矩阵通过正交基逐步三对角化 $Q_k^{\mathsf T}AQ_k=T_k$，每步只需一次矩阵-向量乘法；适用于大型稀疏对称矩阵求极端特征值（结合 Ritz 值与 Ritz 向量）。由于有限精度下正交性丢失，需要重正交化。**Arnoldi 方法**是 Lanczos 的非对称推广，得到 Hessenberg 约化；GMRES 等 Krylov 方法与之相关。Lanczos/Arnoldi 的 Ritz 值给出特征值的近似，其收敛性依赖谱的分布与间隙。

### 特征值定位：Gershgorin 圆盘

对 $A=(a_{ij})$，第 $i$ 个 Gershgorin 圆盘为
$$D_i=\Big\{z\in\mathbb C:\ |z-a_{ii}|\le R_i\Big\},\qquad R_i=\sum_{j\ne i}|a_{ij}|.$$
每个特征值至少落在某个 $D_i$ 中；若 $k$ 个圆盘组成连通区域并与其余圆盘分离，则该区域恰含 $k$ 个特征值。它是定位特征值、判断可逆性（若 $0$ 不在任何圆盘中则 $A$ 可逆）、估计谱半径的实用工具。

## 关键推导与直觉

**1. 幂法收敛速度。** 设 $A$ 可对角化，$v_0=\sum c_ix_i$，则
$$A^kv_0=\sum_i c_i\lambda_i^kx_i=\lambda_1^k\Big(c_1x_1+\sum_{i\ge2}c_i\Big(\frac{\lambda_i}{\lambda_1}\Big)^kx_i\Big).$$
归一化后主项 $c_1\lambda_1^kx_1$ 不变，其余项按 $|\lambda_i/\lambda_1|^k$ 衰减；衰减最慢的项是 $i=2$，故误差阶为 $|\lambda_2/\lambda_1|^k$。这解释了为什么模最接近的两个特征值决定幂法的收敛速度，也说明"移位"通过把 $\lambda_1$ 与 $\lambda_2$ 在复平面上的相对位置改变，可以加速收敛。

**2. 特征值条件数与 Rayleigh 商。** 左、右特征向量标量扰动下，$Ax=\lambda x$ 与 $y^{\mathsf T}A=\lambda y^{\mathsf T}$ 的一阶扰动：
$$(A+\varepsilon E)(x+\varepsilon\delta x)=(\lambda+\varepsilon\delta\lambda)(x+\varepsilon\delta x).$$
左乘 $y^{\mathsf T}$ 并利用 $y^{\mathsf T}A=\lambda y^{\mathsf T}$、$y^{\mathsf T}x\ne0$，一阶项给出 $\delta\lambda=y^{\mathsf T}Ex$。于是特征值扰动的放大因子是 $\|y\|\|x\|/|y^{\mathsf T}x|$；正规情形 $y=x$ 时该值为 1。对对称矩阵，Rayleigh 商满足
$$\mu(v)-\lambda_1=\frac{v^{\mathsf T}(A-\lambda_1I)v}{v^{\mathsf T}v}$$
，写 $v$ 与 $x_1$ 夹角 $\theta$，在正交特征基下可估计为 $O(\theta^2)$（因与 $x_1$ 的一阶偏差在对称加权中抵消）。

**3. QR 迭代的直观。** $A_k$ 相似于 $A$；在 Hessenberg 形上做 QR 迭代，每次消去次对角元以下部分，当位移取到位时，$A_k$ 的右下角迅速收敛到特征值。对对称三对角矩阵，Wilkinson 位移下 $h_{n,n-1}$ 的收敛是三次的：一步误差近似为前一步误差的三次方。收缩把已收敛的特征值"剥离"，缩小问题规模。整体看，QR 算法 = 先把矩阵"变瘦"（Hessenberg/三对角化）+ 迭代对齐 Schur 基 + 逐个收缩。

## 常见误区

- 特征值对扰动总是良态的 → 非正规矩阵可能病态，Jordan 块下扰动呈 $\sqrt\varepsilon$ 响应；对称/正规矩阵才良态。
- 幂法求主特征值时模最大特征值唯一就够了 → 还需要初值在主特征向量方向分量非零，并且若 $\lambda_1=-\lambda_2$ 等模则不收敛。
- Rayleigh 商给出的特征值近似和特征向量近似同精度 → 对称矩阵中 Rayleigh 商误差是向量误差的平方，高一阶；一般矩阵不一定。
- 一般矩阵的特征值条件数就是 $\|A\|\|A^{-1}\|$ → 那是求解线性方程组的条件数（谱条件数）；单特征值的条件数取决于左右特征向量，二者不同。
- 先化 Hessenberg 再 QR 是可选优化 → 是实质性的复杂度要求；直接对稠密矩阵做 QR 每步 $O(n^3)$，Hessenberg 化后每步 $O(n^2)$。
- 对称矩阵用 QR 也会遇到复特征值 → 对称矩阵特征值全实，等价地三对角化后用对称 QR，无需双位移。
- 残量 $\|Ax-\hat\lambda x\|$ 小就说明 $\hat\lambda$ 是特征值到同样精度 → 对正规矩阵成立（残量定理），非正规矩阵不成立，需看条件数。
- Gershgorin 圆盘给出的是"特征值近似" → 它是严格定位（包含关系），不是近似值。

## 自查问题

1. 幂法求主特征值需要什么条件？收敛速度由什么决定？（见习题 `eigenvalues#1`、`eigenvalues#5`）
2. 反幂法与移位反幂法的思路是什么？Rayleigh 商迭代为什么对对称矩阵是三阶？（见 `eigenvalues#3`、`eigenvalues#7`）
3. 特征值的条件数如何定义？非正规矩阵为什么会病态？（见 `eigenvalues#4`、`eigenvalues#8`）
4. QR 算法为何要先做 Hessenberg/三对角化？Wilkinson 位移与收缩起什么作用？（见 `eigenvalues#6`）
5. Gershgorin 圆盘定理能给出哪些结论？（见 `eigenvalues#8`）
