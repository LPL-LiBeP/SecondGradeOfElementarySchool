---
id: math/multivariate-statistics/multivariate-distributions
title: 多元正态分布
subject: math
course: 多元统计分析
courseSlug: multivariate-statistics
order: 1
difficulty: 3
prerequisites: [math/probability/multivariate-random-variables]
related: []
tags: [多元正态, 协方差矩阵, 条件分布, 抽样分布]
---

# 多元正态分布

## 定位

多元正态分布是多元统计的"共同语言"：它把一维正态的线性结构推广到随机向量，既是主成分、判别、聚类与典型相关等方法的总体模型，也是样本均值、样本协方差与 Hotelling $T^2$ 等抽样分布的来源。本章先建立密度、特征函数与条件分布，再推出常用统计量的分布，为后续的参数估计与假设检验铺路。

## 知识清单

- 多元正态分布的定义：密度、特征函数、退化情形
- 线性变换、边际分布与独立性判别
- 条件分布、Schur 补与偏相关系数
- 二次型分布与 $\chi^2$ 分布
- 样本均值、样本协方差与 Wishart 分布
- Hotelling $T^2$ 统计量及其 $F$ 分布
- 参数的最大似然估计与无偏修正
- 正态总体下均值向量的检验思路

## 核心内容

### 1. 定义与特征刻画

设 $X=(X_1,\dots,X_p)^T$ 为 $p$ 维随机向量，$\mu\in\mathbb{R}^p$，$\Sigma$ 为 $p\times p$ 对称半正定矩阵。若对任意 $t\in\mathbb{R}^p$，特征函数为

$$
\varphi_X(t)=E\,e^{it^TX}=\exp\left(it^T\mu-\tfrac12 t^T\Sigma t\right),
$$

则称 $X$ 服从 $p$ 元正态分布，记作 $N_p(\mu,\Sigma)$。

当 $\Sigma$ 正定时，$X$ 有密度

$$
f(x)=\frac{1}{(2\pi)^{p/2}|\Sigma|^{1/2}}\exp\left[-\frac12(x-\mu)^T\Sigma^{-1}(x-\mu)\right].
$$

称 $Q(x)=(x-\mu)^T\Sigma^{-1}(x-\mu)$ 为马氏距离平方。把 $\Sigma$ 写成 $\Sigma=AA^T$（$A$ 可逆），令 $Y=A^{-1}(X-\mu)$，则 $Y\sim N_p(0,I_p)$，$Q(x)$ 正是标准化后 $Y$ 的欧氏范数平方。

当 $|\Sigma|=0$ 时称分布退化：$X$ 几乎必然落在 $\mu$ 的某个仿射子空间中，一般没有关于 $p$ 维 Lebesgue 测度的密度；特征函数定义仍然有效。教材中的密度公式默认 $\Sigma>0$，应用前应先检查。

### 2. 线性变换、边际与独立性

**线性变换**：若 $X\sim N_p(\mu,\Sigma)$，$A$ 为 $r\times p$ 矩阵，$b\in\mathbb{R}^r$，则

$$
AX+b\sim N_r(A\mu+b,\;A\Sigma A^T).
$$

证明要点：在 $AX+b$ 的特征函数中，一次项变为 $t^T(A\mu+b)$，二次项变为 $t^TA\Sigma A^Tt$，恰好是 $N_r(A\mu+b,A\Sigma A^T)$ 的特征函数。

**边际分布**：取 $A$ 为坐标选择矩阵，即知每个分量以及任意子向量都服从（多元）正态。反过来，全部边际正态**不能**推出联合正态：令 $Y$ 为标准正态，$Z=SY$，其中 $S$ 独立地以 $1/2$ 概率取 $\pm1$。则 $Y,Z$ 都是标准正态（$Z$ 是 $Y$ 的符号随机化），但 $(Y,Z)$ 只落在两条直线上，不是二元正态。

**独立性**：把 $X$ 按分量分块为 $X=(X_1,X_2)$，对应

$$
\Sigma=\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\ \Sigma_{21}&\Sigma_{22}\end{pmatrix}.
$$

则 $X_1\perp X_2\iff\Sigma_{12}=0$。理由是联合特征函数等于两个边际特征函数之积，当且仅当指数中的交叉项 $t_1^T\Sigma_{12}t_2$ 恒为零。注意一般随机向量"协方差为零"只说明不相关；在**联合正态**这一附加条件下才等价于独立。

### 3. 条件分布与偏相关

设 $\Sigma_{22}>0$。给定 $X_2=x_2$ 时，

$$
X_1\mid X_2=x_2\ \sim\ N_p\left(\mu_1+\Sigma_{12}\Sigma_{22}^{-1}(x_2-\mu_2),\ \Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\right).
$$

其中 $\Sigma_{11\cdot2}=\Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}$ 称为 Schur 补；条件均值是 $x_2$ 的线性函数，条件协方差不依赖 $x_2$。这解释了为什么正态下"条件期望是线性函数"。

进一步，记 $\Sigma^{-1}=(\sigma^{ij})$，偏相关系数为

$$
\rho_{ij\cdot\text{其余}}=\frac{-\sigma^{ij}}{\sqrt{\sigma^{ii}\sigma^{jj}}}.
$$

它度量扣除其余变量的线性影响后 $X_i$ 与 $X_j$ 的相关，一般有 $|\rho_{ij\cdot\text{其余}}|\le|\rho_{ij}|$。

### 4. 二次型与样本分布

若 $X\sim N_p(\mu,\Sigma)$，$\Sigma>0$，则

$$
(X-\mu)^T\Sigma^{-1}(X-\mu)\sim\chi^2_p.
$$

更一般地，对对称矩阵 $A$，当 $A\Sigma$（等价地 $\Sigma^{1/2}A\Sigma^{1/2}$）幂等且秩为 $r$ 时，$(X-\mu)^TA(X-\mu)\sim\chi^2_r$。

设 $X_1,\dots,X_n$ 独立同分布于 $N_p(\mu,\Sigma)$，记

$$
\bar X=\frac1n\sum_{i=1}^n X_i,\qquad S=\frac1{n-1}\sum_{i=1}^n (X_i-\bar X)(X_i-\bar X)^T.
$$

则：

1. $\bar X\sim N_p(\mu,\Sigma/n)$，且 $\bar X$ 与 $S$ 相互独立；
2. $(n-1)S\sim W_p(\Sigma,n-1)$（Wishart 分布），且 $E(S)=\Sigma$；
3. Hotelling 统计量满足

$$
T^2=n(\bar X-\mu)^TS^{-1}(\bar X-\mu),\qquad
\frac{n-p}{p(n-1)}T^2\sim F_{p,n-p}\quad (n>p).
$$

$p=1$ 时 $T^2=n(\bar X-\mu)^2/S^2$，化为 $t^2\sim F_{1,n-1}$，这是记忆锚点。

### 5. 参数估计与均值检验

正态总体的对数似然（略去常数）为

$$
\ell(\mu,\Sigma)=-\frac n2\log|\Sigma|-\frac12\sum_{i=1}^n(x_i-\mu)^T\Sigma^{-1}(x_i-\mu).
$$

对 $\mu$ 求导得 $\hat\mu=\bar x$；对 $\Sigma$ 求导（利用 $\log|\Sigma|$ 与 $\Sigma^{-1}$ 的矩阵求导）得

$$
\hat\Sigma=\frac1n\sum_{i=1}^n(x_i-\bar x)(x_i-\bar x)^T,
$$

它是最大似然估计但**有偏**；无偏估计是 $S$。当 $n\le p$ 时 $\hat\Sigma$ 奇异，谈密度与 $S^{-1}$ 都需谨慎，实际推断常要求 $n>p+1$。

检验 $H_0:\mu=\mu_0$（$\Sigma$ 未知）用 $T^2$ 统计量：若 $T^2>\frac{(n-1)p}{n-p}F_{p,n-p}(\alpha)$ 则拒绝。两样本情形改用合并协方差阵，形式类似；三组及以上则进入多元方差分析（MANOVA），用 Wilks $\Lambda$ 等统计量。

## 关键推导与直觉

**（1）条件分布：配方法与 Schur 补。** 分块求逆给出

$$
\Sigma^{-1}=\begin{pmatrix}
\Sigma_{11\cdot2}^{-1} & -\Sigma_{11\cdot2}^{-1}\Sigma_{12}\Sigma_{22}^{-1}\\
-\Sigma_{22}^{-1}\Sigma_{21}\Sigma_{11\cdot2}^{-1} & \Sigma_{22}^{-1}+\Sigma_{22}^{-1}\Sigma_{21}\Sigma_{11\cdot2}^{-1}\Sigma_{12}\Sigma_{22}^{-1}
\end{pmatrix}.
$$

把指数中依赖 $x_1$ 的部分按 $x_1$ 配方，一次项系数恰好给出条件均值 $\mu_1+\Sigma_{12}\Sigma_{22}^{-1}(x_2-\mu_2)$，二次项系数给出条件协方差 $\Sigma_{11\cdot2}$。直觉上，$X_2$ 通过回归系数 $\Sigma_{12}\Sigma_{22}^{-1}$ 提供关于 $X_1$ 的线性信息，剩余的不确定性就是扣除可解释部分后的 Schur 补。

**（2）$T^2$ 的 $F$ 分布：两条事实。** 一是 $\bar X$ 与 $S$ 独立；二是 $(n-1)S\sim W_p(\Sigma,n-1)$ 具有与 $\chi^2$ 类似的分块结构。把 $\bar X-\mu$ 用协方差矩阵标准化后，$T^2$ 可以写成 $p$ 维"均值方差比"的形式；比较一维 $t^2=Z^2/(\chi^2_{n-1}/(n-1))$ 的构造，就得到

$$
\frac{n-p}{p(n-1)}T^2\sim F_{p,n-p}.
$$

自由度中"$n-p$"来自 $S$ 可逆所需的条件，这也是小样本多元推断的典型限制。

**（3）为什么马氏距离平方服从 $\chi^2_p$。** 取 $\Sigma=AA^T$，则 $Y=A^{-1}(X-\mu)\sim N_p(0,I_p)$，于是

$$
(X-\mu)^T\Sigma^{-1}(X-\mu)=Y^TY=\sum_{j=1}^p Y_j^2\sim\chi^2_p.
$$

这既给出了证明，也给出直觉：马氏距离就是把"相关、不同尺度的坐标"白化成独立标准正态后的欧氏距离。

## 常见误区

- **误区**：每个边际都是正态，就能推出联合正态；或两两独立就能推出相互独立。→ **正解**：联合正态需验证联合分布，上面的符号随机化反例说明边际正态不够。在联合正态下，协方差为零才等价于独立。
- **误区**：只要 $\Sigma$ 半正定，就能用密度公式。→ **正解**：密度要求 $\Sigma$ 正定；退化时没有 $p$ 维密度，须用特征函数或低维仿射表示。
- **误区**：不相关就独立。→ **正解**：一般不相关只说明线性无关；联合正态（或特殊结构）才是二者等价的常见场景。
- **误区**：样本协方差分母取 $n$ 才是"正确"的。→ **正解**：最大似然估计分母为 $n$（有偏），无偏估计分母为 $n-1$；大样本下差别可忽略，小样本推断应使用 $S$。
- **误区**：Hotelling $T^2$ 对任意 $n$ 都可用。→ **正解**：要求 $n>p$ 使 $S$ 可逆，$F$ 分布也要求 $n-p>0$；否则 $S$ 奇异，$T^2$ 无定义。

## 自查问题

1. 如何用特征函数证明线性变换 $AX+b$ 仍服从多元正态？协方差如何变换？
2. 一般随机向量不相关不能推出独立，多元正态下为什么可以？
3. 条件分布 $X_1\mid X_2=x_2$ 的均值与协方差分别是什么？请用 Schur 补解释。
4. 为什么 $(X-\mu)^T\Sigma^{-1}(X-\mu)\sim\chi^2_p$？$\Sigma$ 退化时如何修正？
5. $T^2$ 的分布是什么？它与一维 $t$ 检验是什么关系？（自测见本节点习题 #1–#8）
