---
id: math/multivariate-statistics/correlation
title: 典型相关与多元回归
subject: math
course: 多元统计分析
courseSlug: multivariate-statistics
order: 5
difficulty: 4
prerequisites: [math/multivariate-statistics/principal-components]
related: [math/probability/regression]
tags: [典型相关, 多元回归, Hotelling T2, Wilks lambda]
---

# 典型相关与多元回归

## 定位

本节点处理"两组变量之间的线性关系"：多元回归研究如何用一组自变量预测一个或多个响应，典型相关（CCA）研究两组变量整体的线性关联强度。两者的矩阵工具与主成分一脉相承（投影、特征分解、SVD），并把前面的多元正态、判别分析与假设检验串联起来，是多元统计从描述走向推断的收束章节。

## 知识清单

- 多元线性回归的矩阵形式、最小二乘与投影
- 回归参数的分布、无偏性与假设检验（整体 $F$、单个 $t$）
- 多重共线性的表现与诊断
- 多元响应回归与 MANOVA
- 典型相关的定义、最大化问题与求解
- 典型变量、载荷、冗余分析
- Wilks $\lambda$ 与典型相关的显著性检验
- Hotelling $T^2$ 的一样本与两样本形式
- CCA 与主成分、判别分析的联系

## 核心内容

### 1. 多元线性回归

设 $Y$ 为 $n\times1$ 响应向量，$X$ 为 $n\times q$ 设计矩阵（含截距列），模型为

$$
Y=X\beta+\varepsilon,\qquad E\varepsilon=0,\quad Cov(\varepsilon)=\sigma^2I_n .
$$

最小二乘法最小化 $\|Y-X\beta\|^2$，正规方程 $X^T(Y-X\beta)=0$ 给出

$$
\hat\beta=(X^TX)^{-1}X^TY,\qquad \hat Y=HY,\qquad e=Y-\hat Y=(I-H)Y,
$$

其中 $H=X(X^TX)^{-1}X^T$ 是对称幂等阵，$\hat Y$ 是 $Y$ 在 $\mathrm{col}(X)$ 上的正交投影。由此 $X^Te=0$，残差与设计空间正交。

无偏性与方差：$E\hat\beta=\beta$，$Cov(\hat\beta)=\sigma^2(X^TX)^{-1}$；Gauss–Markov 定理说明在 $E\varepsilon=0,\ Cov(\varepsilon)=\sigma^2I$ 下 $\hat\beta$ 是 $\beta$ 的最优线性无偏估计。$\hat\sigma^2=e^Te/(n-q)$ 是 $\sigma^2$ 的无偏估计。当 $\varepsilon\sim N(0,\sigma^2I)$ 时，$\hat\beta\sim N(\beta,\sigma^2(X^TX)^{-1})$，$e^Te/\sigma^2\sim\chi^2_{n-q}$，且二者独立。

检验 $H_0:C\beta=d$（$C$ 为 $r\times q$ 行满秩阵）用

$$
F=\frac{(C\hat\beta-d)^T[C(X^TX)^{-1}C^T]^{-1}(C\hat\beta-d)}{r\hat\sigma^2}\sim F_{r,n-q}.
$$

取 $C$ 选择单个系数得 $t$ 检验；取 $C$ 只保留斜率部分得整体显著性的 $F$ 检验。判定系数 $R^2=1-SSE/SST$ 随变量增加单调不减，比较模型应看调整 $R^2$ 或信息准则。

**多重共线性**：若 $X$ 的列近似线性相关，$(X^TX)^{-1}$ 的对角元很大，系数估计方差膨胀、符号不稳定。诊断可用方差膨胀因子 $VIF_j=1/(1-R_j^2)$（$R_j^2$ 为第 $j$ 个自变量对其余自变量回归的 $R^2$）或 $X^TX$ 的条件数；处理方式包括剔除/合并变量、主成分回归、岭回归，而不是单纯删掉不显著的变量。

### 2. 多元响应回归与 MANOVA

若 $Y$ 有 $p$ 列（$n\times p$ 矩阵），模型 $Y=XB+E$，则

$$
\hat B=(X^TX)^{-1}X^TY,
$$

每一列分别做最小二乘即可得到 $\hat B$。但联合推断不能只看逐列的 $t$ 检验，因为响应之间存在相关。检验 $H_0:CB=D$ 常用 Wilks $\lambda$

$$
\Lambda=\frac{|E|}{|H+E|},
$$

其中 $E,H$ 分别为误差阵与假设阵（如一元方差分析中的组内、组间离差阵的多元推广）。$\Lambda$ 越小越倾向拒绝。还有 Pillai 迹、Hotelling–Lawley 迹、Roy 最大根等统计量，各有不同的功效侧重。

一元方差分析的多组均值比较推广为多元方差分析（MANOVA）：$H_0:\mu_1=\dots=\mu_g$ 用 $\Lambda=|W|/|B+W|$，$W$ 为组内离差阵、$B$ 为组间离差阵。两组时 $\Lambda=1/(1+T^2/(n_1+n_2-2))$，与两样本 Hotelling 检验一致。

### 3. 典型相关分析

设 $X\in\mathbb{R}^p$，$Y\in\mathbb{R}^q$，联合协方差分块为

$$
\Sigma=\begin{pmatrix}\Sigma_{XX}&\Sigma_{XY}\\ \Sigma_{YX}&\Sigma_{YY}\end{pmatrix}.
$$

典型相关寻找 $a,b$ 使 $U=a^TX$ 与 $V=b^TY$ 的相关系数最大：

$$
\rho=\max_{a\ne0,b\ne0}\frac{a^T\Sigma_{XY}b}{\sqrt{a^T\Sigma_{XX}a}\;\sqrt{b^T\Sigma_{YY}b}}.
$$

由于目标对 $a,b$ 分别缩放不变，可加约束 $a^T\Sigma_{XX}a=b^T\Sigma_{YY}b=1$。拉格朗日条件给出

$$
\Sigma_{XY}b=\rho\Sigma_{XX}a,\qquad \Sigma_{YX}a=\rho\Sigma_{YY}b.
$$

消去 $b$ 得特征值问题

$$
\Sigma_{XX}^{-1}\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}\,a=\rho^2 a,
$$

$\rho_1^2\ge\dots\ge\rho_m^2$（$m=\min(p,q)$）为特征值，均在 $[0,1]$ 内；对应的单位化 $a_i,b_i$ 给出第 $i$ 对典型变量 $U_i=a_i^TX$、$V_i=b_i^TY$，满足 $Cov(U_i,V_i)=\rho_i$，不同对之间不相关。$\rho_1$ 称为第一典型相关系数。

更对称的看法：令 $\tilde\Sigma_{XY}=\Sigma_{XX}^{-1/2}\Sigma_{XY}\Sigma_{YY}^{-1/2}$，则其奇异值就是典型相关系数，左右奇异向量分别给出 $a_i,b_i$：

$$
\tilde\Sigma_{XY}=U\,\mathrm{diag}(\rho_1,\dots,\rho_m)\,V^T.
$$

因此 CCA 对 $X$、$Y$ 各自的可逆线性变换不变（奇异值不变），变量标准化不改变典型相关系数，只影响 $a,b$ 的坐标表达。

**冗余分析**：在 $\Sigma$ 的分解中，若把 $U_i$ 标准化，则 $X$ 的总方差中被 $V_i$ 解释的比例为 $\rho_i^2$（按单位方差基准），累计冗余为 $\sum_{i=1}^m\rho_i^2/p$。它回答"$Y$ 的典型变量能解释 $X$ 多少方差"，与"$X$ 能预测 $Y$ 多少"相关但不相同。

### 4. 显著性检验与 Hotelling 统计量

对 $H_0:\Sigma_{XY}=0$（两组变量无线性相关），Wilks $\lambda$ 可写为

$$
\Lambda=\prod_{i=1}^m(1-\rho_i^2).
$$

Bartlett 近似：在大样本且 $\rho_i$ 为样本值时，

$$
-\Big(n-1-\frac{p+q+1}{2}\Big)\ln\Lambda\ \sim\ \chi^2_{pq}.
$$

更一般地，检验"前 $k$ 个之后剩余的典型相关全为零"用 $\Lambda_k=\prod_{i=k+1}^m(1-\rho_i^2)$，自由度 $(p-k)(q-k)$。这组检验可用于选取保留几对典型变量。

**Hotelling $T^2$** 是一元 $t^2$ 的多元推广。设 $X_1,\dots,X_n$ 独立同分布于 $N_p(\mu,\Sigma)$，$\bar X,S$ 为样本均值与协方差阵，则

$$
T^2=n(\bar X-\mu_0)^TS^{-1}(\bar X-\mu_0),\qquad
T^2\sim\frac{(n-1)p}{n-p}F_{p,n-p}\quad(n>p).
$$

两样本检验 $H_0:\mu_1=\mu_2$ 时，用合并协方差阵 $S_p$，

$$
T^2=\frac{n_1n_2}{n_1+n_2}(\bar X_1-\bar X_2)^TS_p^{-1}(\bar X_1-\bar X_2),
$$

在 $H_0$ 下 $\dfrac{n-p-1}{(n-2)p}T^2\sim F_{p,n-p-1}$，其中 $n=n_1+n_2$。它可看成把均值差标准化后的"马氏距离平方"，多元情形下拒绝域仍由 $F$ 分布给出；样本量不足（$n\le p$ 或 $n-p-1\le0$）时无法使用。

### 5. 与其他方法的联系

- **与 PCA**：CCA 的白化形式 $\tilde\Sigma_{XY}$ 的奇异值分解，形式上就是分别对 $X,Y$ 做"主成分白化"后找最大交叉相关；PCA 关注组内方差，CCA 关注组间相关。
- **与判别分析**：把 $Y$ 取为类别哑变量时，典型变量与判别分析中的典型判别变量之间存在对应关系，但两者的分布假设与目标不同。
- **与多元回归**：检验 $Y$ 对 $X$ 的全部回归系数为零时，Wilks $\Lambda=\prod(1-\rho_i^2)$，$\rho_i$ 正是 $Y$ 与 $X$ 的典型相关；这把"回归是否显著"与"两组变量是否相关"统一起来。

## 关键推导与直觉

**（1）OLS 的正交投影。** 把 $X$ 的列张成子空间 $S$，$\hat Y$ 是 $Y$ 在 $S$ 上的投影，$e\perp S$ 即 $X^Te=0$。投影阵 $H$ 对称幂等，$e=(I-H)Y$ 落在 $S^\perp$。这一几何图景同时给出正规方程、残差正交性、$SSE$ 分解，也解释了为什么加一个新变量只会让 $R^2$ 不减：子空间只会变大。

**（2）CCA 的拉格朗日推导。** 在 $a^T\Sigma_{XX}a=b^T\Sigma_{YY}b=1$ 下最大化 $a^T\Sigma_{XY}b$，对 $a,b$ 求偏导得

$$
\Sigma_{XY}b=\lambda_1\Sigma_{XX}a,\qquad \Sigma_{YX}a=\lambda_2\Sigma_{YY}b.
$$

左乘 $a^T,b^T$ 并用约束可见 $\lambda_1=\lambda_2=a^T\Sigma_{XY}b=\rho$。把第一式左乘 $\Sigma_{XX}^{-1}$、第二式给出 $\Sigma_{YY}^{-1}\Sigma_{YX}a=\rho b$，代入即得 $\Sigma_{XX}^{-1}\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}a=\rho^2a$。用白化变量 $u=\Sigma_{XX}^{1/2}a,\ v=\Sigma_{YY}^{1/2}b$ 后，问题变成最大化 $u^T\tilde\Sigma_{XY}v$（$\|u\|=\|v\|=1$），其解恰是 SVD 的奇异向量与奇异值。

**（3）$T^2$ 的构造直觉。** 令 $Z=\sqrt n\,S^{-1/2}(\bar X-\mu_0)$，则 $T^2=Z^TZ$。利用 $\bar X$ 与 $S$ 独立、$\sqrt n(\bar X-\mu_0)\sim N_p(0,\Sigma)$ 以及 $(n-1)S\sim W_p(\Sigma,n-1)$，把 $S$ 的 Wishart 结构分块后与单变量 $t^2=Z^2/(\chi^2_\nu/\nu)$ 对照，可积出 $\frac{n-p}{p(n-1)}T^2\sim F_{p,n-p}$。自由度 $n-p$ 的出现说明高维下需要更多样本才能估计协方差。

## 常见误区

- **误区**：多元回归就是把每个响应分别做一元回归，联合检验也逐列做 $t$ 检验即可。→ **正解**：系数估计在 $X$ 相同时确实逐列相同，但响应相关时联合推断必须用 $F$/Wilks 等多元统计量；逐列检验会忽略相关，导致第一类错误膨胀。
- **误区**：典型相关是因果关系或"某个变量最重要"的度量。→ **正解**：CCA 只最大化线性组合的相关，可能由共同趋势或异常点造成；需做显著性检验、冗余分析、交叉验证，因果解释需要额外设计。
- **误区**：典型相关系数个数等于 $\max(p,q)$。→ **正解**：最多 $m=\min(p,q)$ 对；样本中当 $p+q$ 接近或超过 $n$ 时，样本典型相关甚至会接近 1，这是一种过拟合现象。
- **误区**：典型相关依赖标准化，标准化前后结果不同。→ **正解**：CCA 对两组变量各自的可逆线性变换不变，标准化不会改变典型相关系数，只会改变系数向量的表达与载荷。
- **误区**：$R^2$ 高就说明模型好。→ **正解**：$R^2$ 随变量增加只增不减，可能来自过拟合；应看调整 $R^2$、残差诊断、交叉验证与多重共线性。
- **误区**：Wilks $\lambda$ 越小越不显著。→ **正解**：$\Lambda=|E|/|H+E|$ 是"组内变异占比"，越小说明组间差异相对越大，越应拒绝 $H_0$；显著性还需结合 $\chi^2$ 或 $F$ 近似及自由度。
- **误区**：Hotelling $T^2$ 可用于任意样本量。→ **正解**：要求 $n>p$ 使 $S$ 可逆；两样本情形要求 $n>p+1$ 才能得到 $F$ 分布，$n$ 不够时应考虑降维或正则化。

## 自查问题

1. 写出多元线性回归的正规方程与投影阵，说明 $X^Te=0$ 的几何含义与 $R^2$ 的性质。
2. 如何检验 $C\beta=d$？整体 $F$ 与单个 $t$ 检验的关系是什么？
3. 由最大化 $Corr(a^TX,b^TY)$ 推出典型相关的特征值问题，并说明白化后与 SVD 的关系。
4. 写出 Wilks $\lambda$ 与典型相关系数的关系，并说明如何检验剩余典型相关为零。
5. 写出 Hotelling $T^2$ 的一样本与两样本形式及相应 $F$ 分布，解释它与一元 $t$ 检验的关系。（见本节点习题 #1–#8）
