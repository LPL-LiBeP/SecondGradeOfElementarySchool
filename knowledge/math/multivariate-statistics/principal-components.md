---
id: math/multivariate-statistics/principal-components
title: 主成分分析与因子分析
subject: math
course: 多元统计分析
courseSlug: multivariate-statistics
order: 2
difficulty: 3
prerequisites: [math/multivariate-statistics/multivariate-distributions, math/algebra/eigenvalues-jordan]
related: []
tags: [主成分, 因子分析, 特征值, 降维]
---

# 主成分分析与因子分析

## 定位

高维数据中变量往往高度相关，直接分析既受多重共线性困扰，也难以可视化与解释。主成分分析（PCA）用少数几个正交的线性组合尽可能保留总方差，因子分析（FA）则进一步假设观测变量由少数不可观测的公共因子生成。两者同属"降维/潜变量"方法，是后续回归、判别与典型相关中处理高维数据的工具箱。

## 知识清单

- 主成分的定义、约束极值刻画与特征值分解
- 贡献率、碎石图与主成分个数的选取
- 标准化：协方差阵与相关阵的选择
- 主成分载荷、得分与"变量主成分"
- 因子分析模型与协方差分解 $\Sigma=\Lambda\Lambda^T+\Psi$
- 因子载荷估计：主成分法、主轴因子法、极大似然法
- 因子旋转与简单结构
- 因子得分、KMO 与 Bartlett 球形检验
- PCA 与 FA 的联系与区别

## 核心内容

### 1. 主成分的定义与推导

设 $X=(X_1,\dots,X_p)^T$ 的协方差阵为 $\Sigma$，特征值为 $\lambda_1\ge\lambda_2\ge\dots\ge\lambda_p\ge0$，对应标准正交特征向量 $e_1,\dots,e_p$。第一主成分是 $Y_1=e_1^TX$，其中

$$
e_1=\arg\max_{\|a\|=1} a^T\Sigma a .
$$

推导：约束 $a^Ta=1$，拉格朗日函数 $L(a,\lambda)=a^T\Sigma a-\lambda(a^Ta-1)$，令 $\partial L/\partial a=0$ 得 $\Sigma a=\lambda a$。故极值点必为特征向量，极大值就是最大特征值 $\lambda_1$。一般地，第 $k$ 个主成分 $Y_k=e_k^TX$ 是在与 $Y_1,\dots,Y_{k-1}$ 不相关的线性组合中方差最大者。

于是 $Cov(Y)=E^T\Sigma E=\Lambda=\mathrm{diag}(\lambda_1,\dots,\lambda_p)$（$E=[e_1,\dots,e_p]$），且

$$
\sum_{k=1}^p Var(Y_k)=\sum_{k=1}^p\lambda_k=\mathrm{tr}\,\Sigma=\sum_{j=1}^p Var(X_j).
$$

第 $k$ 个主成分的方差贡献率为 $\lambda_k/\sum_j\lambda_j$，前 $m$ 个的累计贡献率为 $\sum_{k\le m}\lambda_k/\sum_j\lambda_j$。若 $\Sigma$ 有重特征值，对应的主成分不唯一，只能在特征子空间内任取标准正交基。

### 2. 标准化、载荷与主成分个数

协方差阵依赖变量量纲，量纲大的变量会"抢走"主成分。若变量量纲不同或数量级悬殊，应先标准化 $Z_j=(X_j-\mu_j)/\sqrt{\sigma_{jj}}$，再对相关阵 $R$ 作特征分解，此时 $\mathrm{tr}\,R=p$，平均方差为 $1$。对标准化数据，相关阵的特征向量乘以 $\sqrt{\lambda_k}$ 即得第 $k$ 个主成分与原始变量 $X_j$ 的相关系数，称为载荷：

$$
\mathrm{Corr}(Y_k,X_j)=\sqrt{\lambda_k}\,e_{kj}\quad(\text{对标准化变量}).
$$

主成分个数 $m$ 的选取没有唯一答案，常用：累计贡献率达到 80%–85%；相关阵情形取 $\lambda_k>1$（Kaiser 准则）；观察碎石图的拐点；必要时用交叉验证或平行分析。经验法则不能替代解释性。

样本情形用 $S$（或 $R$）代替 $\Sigma$，特征分解得到样本主成分；第 $i$ 个样品的得分为 $y_{ik}=\hat e_k^T(x_i-\bar x)$。

### 3. 因子分析模型

因子分析假设 $p$ 个观测变量由 $m$ 个公共因子与特殊因子线性生成：

$$
X=\mu+\Lambda f+\varepsilon,
$$

其中 $\Lambda$ 为 $p\times m$ 因子载荷矩阵，$E f=0$，$Cov(f)=I_m$，$E\varepsilon=0$，$Cov(\varepsilon)=\Psi=\mathrm{diag}(\psi_1,\dots,\psi_p)$，且 $f$ 与 $\varepsilon$ 独立。由此

$$
\Sigma=\Lambda\Lambda^T+\Psi,\qquad
h_i^2=\sum_{j=1}^m\lambda_{ij}^2,\qquad \psi_i=\sigma_{ii}-h_i^2.
$$

$h_i^2$ 称为第 $i$ 个变量的共同度（公共因子解释的方差比例），$\psi_i$ 为特殊方差。因子载荷 $\lambda_{ij}$ 可解释为 $X_i$ 与因子 $f_j$ 的相关系数。

关键困难是**不可识别性**：若 $T$ 为 $m$ 阶正交阵，则 $\Lambda^*=\Lambda T$ 给出

$$
\Lambda^*(\Lambda^*)^T=\Lambda TT^T\Lambda^T=\Lambda\Lambda^T,
$$

模型不变。因此确定 $\Lambda$ 必须借助约束或旋转；给定 $m$ 后，是否可解还受参数个数与 $\Sigma$ 元素个数关系的限制。

### 4. 估计与旋转

**主成分法**：先取 $S$ 的前 $m$ 个特征对，令 $\hat\Lambda=(\sqrt{\hat\lambda_1}\hat e_1,\dots,\sqrt{\hat\lambda_m}\hat e_m)$，再以 $\hat\Psi=\mathrm{diag}(s_{ii}-\sum_j\hat\lambda_{ij}^2)$ 估计特殊方差。它相当于把 $S$ 的"共同部分"用主成分子空间逼近，前提是 $\hat h_i^2\le s_{ii}$。

**主轴因子法**：用 $S-\hat\Psi$ 代替 $S$ 作特征分解来更新载荷，与共同度交替迭代，直到收敛。它的出发点正是 $\Sigma-\Psi=\Lambda\Lambda^T$ 秩至多为 $m$。

**极大似然法**：在 $X$ 服从多元正态的假设下，对 $\Sigma=\Lambda\Lambda^T+\Psi$ 最大化似然，需加识别约束（如 $\Lambda^T\Psi^{-1}\Lambda$ 对角），并可用似然比检验因子个数。

**旋转**：以 Varimax 为例，选择正交 $T$ 使每一列载荷平方的方差之和最大，使载荷向 $0$ 与 $\pm1$ 两极分化，得到"简单结构"——每个变量只在少数因子上有大载荷。旋转不改变共同度与模型拟合，只改变解释方向。

**因子得分**：公共因子不可观测，可用回归法估计：因为 $Cov(f,X)=\Lambda^T$，故 $E(f\mid X)=\Lambda^T\Sigma^{-1}(X-\mu)$；也有 Bartlett 得分

$$
\hat f_B=(\Lambda^T\Psi^{-1}\Lambda)^{-1}\Lambda^T\Psi^{-1}(X-\mu).
$$

### 5. 适用性检验

**Bartlett 球形检验**：检验 $H_0:\Sigma=\sigma^2I$（相关阵为单位阵），统计量近似服从 $\chi^2_{p(p-1)/2}$；显著才说明变量间有足够相关，值得做因子分析。**KMO 统计量**比较简单相关系数平方和与偏相关系数平方和，一般 $>0.6$ 可以接受、$<0.5$ 不宜。

## 关键推导与直觉

**（1）为什么极值方向是特征向量。** 在主成分约束下，$\Sigma$ 的特征向量张成正交主轴。用谱分解 $\Sigma=\sum_{j=1}^p\lambda_j e_je_j^T$，任意单位向量 $a$ 写成 $a=\sum c_je_j$，则

$$
a^T\Sigma a=\sum_{j=1}^p\lambda_jc_j^2,\qquad \sum c_j^2=1.
$$

这是特征值的凸组合，最大值为 $\lambda_1$，取到当且仅当非零系数都落在最大特征值对应的特征子空间。这给出比拉格朗日乘子更"看得见"的直觉。

**（2）因子模型是协方差阵的低秩加对角分解。** $\Sigma=\Lambda\Lambda^T+\Psi$ 意味着减去对角阵后剩余部分秩至多为 $m$；而 PCA 用 $\Lambda\Lambda^T$ 以"秩 $m$ 且保留最大迹"的方式逼近整个 $\Sigma$，不考虑 $\Psi$。因此 PCA 的载荷中混入了每个变量自身的特殊方差，这是两种方法载荷不可混用的根源。

**（3）旋转为什么不改变拟合。** 模型只依赖 $\Lambda\Lambda^T$，而正交旋转保持这一乘积；旋转只是把 $m$ 维因子空间换个坐标系。这也解释了"因子分析结果不唯一"：同一协方差阵可以有无数个旋转等价的载荷解。

## 常见误区

- **误区**：主成分个数一律取特征值大于 1 的个数。→ **正解**：该法则针对相关阵（标准化数据），只是经验准则；用协方差阵时特征值尺度随量纲变化，不能机械使用，应结合累计贡献率与碎石图。
- **误区**：主成分是导致原始变量变化的"因子/原因"。→ **正解**：主成分只是原始变量的线性组合，用来概括方差；只有因子分析才假设不可观测的公共因子作为生成机制。
- **误区**：因子分析的载荷可以直接用主成分的特征向量代替。→ **正解**：PCA 载荷常取 $\sqrt{\hat\lambda_k}\hat e_k$，但 $S$ 的主成分方向与 $\Sigma-\Psi$ 的主轴方向一般不同；两者数值接近只是共同度高时的近似。
- **误区**：因子解唯一，$m$ 确定后载荷就确定了。→ **正解**：载荷在任何正交旋转下不改变 $\Lambda\Lambda^T$，解只在旋转等价意义下唯一；解释结构时须结合旋转与专业知识。
- **误区**：KMO 或 Bartlett 检验通过就说明因子模型合适。→ **正解**：这些只是"变量间有相关性"的必要前期检查；因子个数、载荷解释与残差检验同样重要。

## 自查问题

1. 如何从约束极值问题推出主成分方向是协方差阵的特征向量？贡献率如何计算？
2. 为什么标准化前用协方差阵、标准化后用相关阵？两者结果何时一致？
3. 写出因子模型的协方差分解，并解释共同度、特殊方差的含义。为什么载荷只能确定到正交旋转？
4. 主成分法与主轴因子法的出发点有何不同？因子得分有哪两种常用估计？
5. 如何判断数据是否适合做因子分析？（见本节点习题 #1–#8）
