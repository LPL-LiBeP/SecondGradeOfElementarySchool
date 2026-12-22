---
id: math/time-series/stationarity
title: 平稳序列与自相关
subject: math
course: 时间序列分析
courseSlug: time-series
order: 1
difficulty: 3
prerequisites: [math/probability/limit-theorems]
related: []
tags: [平稳性, 自协方差, 自相关函数, 白噪声]
---

# 平稳序列与自相关

## 定位

平稳性是时间序列建模的基石：它把"统计规律不随时间漂移"形式化，使有限长度观测可以用来推断总体特征。本节点给出严平稳与宽平稳的定义及关系、自协方差与自相关函数的性质、偏自相关与线性过程，并说明遍历性与差分的作用；后续 ARMA 建模、参数估计与预测都建立在平稳（或差分后平稳）的假定之上。

## 知识清单

- 严平稳与宽平稳（二阶平稳）的定义及蕴含关系
- 自协方差函数 $\gamma(h)$ 与自相关函数 $\rho(h)$ 的性质：对称、极值、非负定
- 偏自相关函数（PACF）与最佳线性预测
- 白噪声、独立白噪声与弱白噪声
- 线性过程与因果性，$\gamma(h)$ 的卷积表达
- 遍历性（均值遍历、协方差遍历）及反例
- 差分运算与趋势/季节性的消除
- 样本自协方差、样本自相关及其抽样性质

## 核心内容

### 1. 严平稳与宽平稳

随机过程 $\{X_t:t\in\mathbb Z\}$ 称为**严平稳**（strictly stationary），若对任意 $k\ge1$、任意时刻 $t_1,\dots,t_k$ 与任意整数 $h$，
$$(X_{t_1+h},\dots,X_{t_k+h})\ \text{与}\ (X_{t_1},\dots,X_{t_k})\ \text{同分布}.$$
它要求所有有限维分布在时间平移下不变。若 $EX_t^2<\infty$，称 $\{X_t\}$ **宽平稳**（weakly stationary，二阶平稳），若
$$EX_t=\mu\ \text{与 }t\text{ 无关},\qquad \operatorname{Cov}(X_{t+h},X_t)=\gamma(h)\ \text{只依赖 }h.$$
由严平稳且二阶矩有限可推出宽平稳（一阶矩与二阶矩只依赖时间差）；反之宽平稳一般推不出严平稳。但对零均值**高斯**过程，宽平稳等价于严平稳，因为高斯过程的有限维分布由均值与协方差完全决定，而平移不变性在均值与协方差上成立。注意：仅要求"均值、方差为常数"比宽平稳弱，必须同时有协方差不随时间变化。

### 2. 自协方差与自相关函数的性质

设宽平稳，$\gamma(h)=\operatorname{Cov}(X_{t+h},X_t)$，$\rho(h)=\gamma(h)/\gamma(0)$。则：

1. **对称性**：$\gamma(-h)=\gamma(h)$，$\rho(-h)=\rho(h)$（由协方差的对称性）。
2. **极值**：$|\gamma(h)|\le\gamma(0)$，$|\rho(h)|\le1$（由 Cauchy–Schwarz 不等式），且 $\rho(0)=1$。
3. **非负定性**：对任意 $n$、任意实数 $c_1,\dots,c_n$ 与时刻 $t_1,\dots,t_n$，
$$\sum_{i,j=1}^n c_ic_j\,\gamma(t_i-t_j)\ge0.$$
这是"$\gamma$ 来自某个协方差"的必要充分条件（Herglotz 定理的时域形式）：$\gamma$ 是平稳过程自协方差当且仅当它是非负定函数。证明只需注意到
$$\sum_{i,j}c_ic_j\gamma(t_i-t_j)=\operatorname{Var}\Big(\sum_{i=1}^nc_iX_{t_i}\Big)\ge0.$$

并非任意满足对称与极值的序列都是合法的自相关函数。例如 $\rho(1)=0.9,\rho(2)=0.1$ 的 Toeplitz 矩阵
$$\begin{pmatrix}1&0.9&0.1\\0.9&1&0.9\\0.1&0.9&1\end{pmatrix}$$
行列式为 $1-2(0.9)^2+2(0.9)^2(0.1)-(0.1)^2\approx-0.468<0$，故它不是正定的，不能作为自相关函数。

### 3. 偏自相关与最佳线性预测

**偏自相关函数**（partial autocorrelation function, PACF）$\phi_{hh}$ 刻画在扣除中间变量 $X_{t+1},\dots,X_{t+h-1}$ 的线性影响后，$X_t$ 与 $X_{t+h}$ 之间的相关。等价地，$\phi_{hh}$ 是最佳线性预测
$$\hat X_{t+h}=\phi_{h1}X_{t+h-1}+\cdots+\phi_{hh}X_t$$
中 $X_t$ 的系数，即 $\phi_{hh}$ 是下面最小化问题的解中最后的系数：
$$\min_{a_1,\dots,a_h} E\Big(X_{t+h}-\sum_{j=1}^ha_jX_{t+h-j}\Big)^2.$$
由投影定理，系数满足 Yule–Walker 型线性方程组，可用 Toeplitz 矩阵递推（Levinson–Durbin 算法）计算。PACF 与 ACF 一起构成模型识别的主要工具：AR(1) 的 ACF 按 $\phi^h$ 指数衰减而 PACF 在滞后 1 后截尾；MA(1) 的 ACF 在滞后 1 后截尾而 PACF 拖尾；ARMA 则两者都拖尾。

### 4. 白噪声

若 $\{X_t\}$ 宽平稳、均值 $\mu$、方差 $\sigma^2$ 且
$$\gamma(h)=\begin{cases}\sigma^2,&h=0,\\0,&h\ne0,\end{cases}$$
则称其为**白噪声**（white noise）。白噪声的 ACF 为 $\rho(0)=1$、$\rho(h)=0$（$h\ne0$）。若进一步假定各 $X_t$ 相互独立同分布，则称**独立白噪声**；若仅要求不相关（二阶矩意义），称**弱白噪声**。二者差别在于：独立蕴含不相关，反之一般不成立（鞅差序列是典型的不相关但不独立的例子）。对白噪声，样本自相关 $\hat\rho(h)$ 在 $n\to\infty$ 时渐近服从 $N(0,1/n)$（$h\ne0$），所以 $|\hat\rho(h)|>1.96/\sqrt n$ 常被当作显著的信号。

### 5. 线性过程

若
$$X_t=\mu+\sum_{j=-\infty}^{\infty}\psi_j\varepsilon_{t-j},\qquad \sum_j|\psi_j|<\infty,\quad \varepsilon_t\sim WN(0,\sigma^2),$$
则 $\{X_t\}$ 是宽平稳的，且
$$\gamma(h)=\sigma^2\sum_{j=-\infty}^{\infty}\psi_j\psi_{j+h}.$$
若 $\psi_j=0$（$j<0$），称过程**因果**（causal），即 $X_t$ 只依赖现在的及过去的噪声。典型例子是 AR(1)：$X_t=\phi X_t+\varepsilon_t$ 在 $|\phi|<1$ 时有因果解 $X_t=\sum_{j=0}^\infty\phi^j\varepsilon_{t-j}$，从而
$$\gamma(h)=\frac{\sigma^2\phi^{|h|}}{1-\phi^2}.$$
线性过程的谱密度为 $f(\omega)=\frac{\sigma^2}{2\pi}\big|\sum_j\psi_je^{-ij\omega}\big|^2$，这将在谱分析中展开。

### 6. 遍历性

**均值遍历**指时间平均依概率（或几乎必然）收敛到总体均值：
$$\frac1n\sum_{t=1}^nX_t\to\mu.$$
**协方差遍历**类似地要求样本自协方差收敛到 $\gamma(h)$。宽平稳不蕴含遍历性：取 $X_t\equiv Z$，其中 $Z$ 为非退化随机变量，则 $\{X_t\}$ 宽平稳（$\gamma(h)=\operatorname{Var}Z$ 对一切 $h$ 为常数），但样本均值恒为 $Z$ 不趋于常数 $\mu$。更一般的判据：若原始过程协方差满足 $\gamma(h)\to0$（如因果线性过程），则在适当条件下均值遍历；充分条件包括 $\frac1n\sum_{h=0}^{n-1}|\gamma(h)|\to0$。这解释了为什么 ARMA 这类自相关指数衰减的序列可以用样本均值估计总体均值。

### 7. 差分与样本自相关

**一阶差分** $\nabla X_t=X_t-X_{t-1}$ 用于消除线性趋势；**季节差分** $\nabla_sX_t=X_t-X_{t-s}$ 用于消除周期为 $s$ 的季节效应；高阶差分 $\nabla^dX_t$ 拟合多项式趋势。差分会在频域引入因子 $|1-e^{-i\omega s}|^2$，相当于高通滤波；过度差分会使序列变成不可逆的 MA 型（如白噪声差分为 $\theta=-1$ 的 MA(1)），应配合单位根检验谨慎使用。

样本自协方差与样本自相关定义为
$$\hat\gamma(h)=\frac1n\sum_{t=1}^{n-h}(X_t-\bar X)(X_{t+h}-\bar X),\qquad \hat\rho(h)=\frac{\hat\gamma(h)}{\hat\gamma(0)}.$$
实务上常将分母写为 $n$ 或 $n-h$；平稳性保证 $\hat\gamma(h)$ 相合，$\hat\rho(h)$ 的方差约为 $1/n$（对白噪声）。

## 关键推导与直觉

1. **$\gamma(h)$ 对称与非负定**：$\gamma(-h)=\operatorname{Cov}(X_t,X_{t+h})=\operatorname{Cov}(X_{t+h},X_t)=\gamma(h)$。非负定来自方差非负，它比"每个 $\gamma(h)$ 自身不越界"强得多：它要求所有 Toeplitz 子矩阵正定，这正是上面 $\rho(2)=0.1$ 反例失效的原因。几何上，$X_t$ 是 Hilbert 空间 $L^2$ 中的向量，$\gamma(h)=\langle X_{t+h},X_t\rangle$，所以正定性是内积结构的必然结果。
2. **PACF 与最佳线性预测**：把 $X_{t+h}$ 投影到 $\operatorname{span}\{X_{t+1},\dots,X_{t+h-1}\}$ 上得 $\tilde X=\sum_{j=1}^{h-1}a_jX_{t+h-j}$。由正交投影性质，$X_{t+h}-\tilde X$ 与中间变量正交；再对 $X_t$ 做一次一元投影，所得系数恰为 $\phi_{hh}$。所以 PACF 度量的是"不能由中间变量解释的部分"之间的相关，AR(1) 的 PACF 截尾正是马尔可夫性的体现。
3. **AR(1) 的协方差**：由 $X_t=\phi X_{t-1}+\varepsilon_t$ 两边乘以 $X_{t-h}$ 并取期望得 $\gamma(h)=\phi\gamma(h-1)$（$h\ge1$），而 $h=0$ 时 $\gamma(0)=\phi\gamma(1)+\sigma^2=\phi^2\gamma(0)+\sigma^2$，故 $\gamma(0)=\sigma^2/(1-\phi^2)$、$\gamma(h)=\sigma^2\phi^{|h|}/(1-\phi^2)$。这个分 $h=0$ 与 $h\ge1$ 的推导是后面 Yule–Walker 方程的原型。

## 常见误区

- **"宽平稳就是严平稳"** → 一般不是；宽平稳只约束一、二阶矩，高阶分布可随时间变化。但零均值高斯过程下二者等价。
- **"均值与方差不随时间变就够了"** → 还必须自协方差只依赖时间差；例如 $X_t=\varepsilon_t+(-1)^t\varepsilon_{t-1}$ 均值方差恒定但 $\gamma(1)$ 依赖奇偶，非宽平稳。
- **"任意对称、取值为 1 且绝对值不超过 1 的序列都是 ACF"** → 还须非负定；$\rho(1)=0.9,\rho(2)=0.1$ 即为反例。
- **"白噪声就是独立同分布"** → 弱白噪声只保证不相关，不保证独立；独立白噪声才是 iid。
- **"平稳序列的样本均值一定收敛到总体均值"** → 需遍历性；$X_t\equiv Z$ 不遍历。
- **"差分的阶数越高越好"** → 过度差分引入不可逆成分、放大方差、损失自由度；应先用单位根检验判断。
- **"样本自相关可直接用来检验独立性"** → 对白噪声 $\hat\rho(h)$ 渐近 $N(0,1/n)$，但对有色序列需用 Bartlett 公式或 Ljung–Box 统计量。

## 自查问题

1. 严平稳与宽平稳的定义差在哪里？在什么条件下等价？→ 见习题 2、8。
2. 白噪声、独立白噪声、鞅差序列三者关系如何？→ 见习题 4、8。
3. 平稳的随机相位正弦过程 $X_t=A\cos(\omega t+\Theta)$ 是什么类型的平稳？→ 见习题 4。
4. 为什么 $\rho(1)=0.9,\rho(2)=0.1$ 不合法？→ 见习题 6。
5. 什么是遍历性？给出一个宽平稳但不遍历的例子。→ 见习题 5。
