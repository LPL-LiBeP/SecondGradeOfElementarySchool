---
id: math/probability/parameter-estimation
title: 点估计与区间估计
subject: math
course: 概率论与数理统计
courseSlug: probability
order: 7
difficulty: 4
prerequisites: [math/probability/sampling-distribution]
related: []
tags: [参数估计, 极大似然, 无偏性, 置信区间]
---

# 点估计与区间估计

## 定位

参数估计用样本推断总体分布中的未知参数，是数理统计的核心任务。点估计给出一个"最优猜测"（矩估计、极大似然估计），并用无偏性、有效性、一致性评价其好坏；区间估计给出一个以给定置信水平覆盖真值的区间。本节点直接使用上一节点的抽样分布，也为假设检验与回归分析提供基础。

## 知识清单

- 点估计与估计量的概念
- 矩估计法
- 极大似然估计法与对数似然方程
- 估计量的评价标准：无偏性、有效性、一致性、均方误差
- Cramér–Rao 不等式（结论层面）
- 置信区间的概念与枢轴量法
- 正态总体均值的置信区间（$\sigma$ 已知与未知）
- 正态总体方差的置信区间
- 两个正态总体的均值差与方差比的置信区间（了解）
- 样本量的确定

## 核心内容

### 1. 点估计

设总体分布含未知参数 $\theta$（可以是向量）。由样本 $X_1,\dots,X_n$ 构造统计量 $\hat\theta=\hat\theta(X_1,\dots,X_n)$ 来估计 $\theta$，称 $\hat\theta$ 为 $\theta$ 的**估计量**，代入样本值后的数值称为**估计值**。估计量是随机变量，估计值是具体数。

**矩估计法**：用样本矩替换总体矩，令

$$
A_k=\frac1n\sum_{i=1}^nX_i^k=E_\theta(X^k)\quad(k=1,2,\dots)
$$

解出未知参数。其思想是"频率代替概率、样本矩代替总体矩"，操作简单，但一般不保证最优，且当未知参数个数多于可用矩方程时可能无法唯一确定。

**极大似然估计（MLE）**：设总体密度（或分布律）为 $f(x;\theta)$。给定观测值 $x_1,\dots,x_n$，定义似然函数

$$
L(\theta)=\prod_{i=1}^n f(x_i;\theta),
$$

取使 $L(\theta)$ 最大的 $\hat\theta$ 作为 $\theta$ 的估计，称极大似然估计。通常取对数 $\ell(\theta)=\ln L(\theta)$（单调变换不改变极值点），解**对数似然方程**

$$
\frac{\partial\,\ell(\theta)}{\partial\theta_j}=0,\qquad j=1,\dots,m
$$

并检查边界与二阶条件。MLE 具有**不变性**：若 $\hat\theta$ 是 $\theta$ 的 MLE，则 $g(\hat\theta)$ 是 $g(\theta)$ 的 MLE。

典型例子：

- 0-1 总体 $B(1,p)$：$\hat p=\bar X$；
- 正态总体 $N(\mu,\sigma^2)$：$\hat\mu=\bar X$，$\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$；
- 泊松总体 $P(\lambda)$：$\hat\lambda=\bar X$；
- 指数总体 $E(\lambda)$：$\hat\lambda=\frac1{\bar X}$。

注意正态总体方差的 MLE 是 $\frac1n\sum(X_i-\bar X)^2$，而 $S^2=\frac1{n-1}\sum(X_i-\bar X)^2$ 才是 $\sigma^2$ 的无偏估计；二者在小样本时不同。

### 2. 估计量的评价标准

1. **无偏性**：若 $E_\theta(\hat\theta)=\theta$ 对一切 $\theta$ 成立，称 $\hat\theta$ 为无偏估计。例如 $E\bar X=\mu$，$E S^2=\sigma^2$，故 $\bar X$ 与 $S^2$ 分别是 $\mu$、$\sigma^2$ 的无偏估计。
2. **有效性**：在无偏估计中，方差越小越有效。若 $\hat\theta_1,\hat\theta_2$ 都无偏且 $\operatorname{Var}(\hat\theta_1)\le\operatorname{Var}(\hat\theta_2)$，则称 $\hat\theta_1$ 比 $\hat\theta_2$ 有效。
3. **一致性（相合性）**：若 $\hat\theta_n\xrightarrow{P}\theta$（$n\to\infty$），称 $\hat\theta$ 为一致估计。由大数定律，样本矩是总体矩的一致估计，故矩估计通常具有一致性。
4. **均方误差**：$\operatorname{MSE}(\hat\theta)=E[(\hat\theta-\theta)^2]=\operatorname{Var}(\hat\theta)+[\operatorname{Bias}(\hat\theta)]^2$。它是"方差 + 偏差平方"的权衡：一个略有偏但方差很小的估计可能比无偏但方差大的估计 MSE 更小。

**Cramér–Rao 不等式**（了解）：在正则条件下，对 $\theta$ 的任意无偏估计 $\hat\theta$，

$$
\operatorname{Var}(\hat\theta)\ge\frac{1}{nI(\theta)},\qquad
I(\theta)=E\left[\left(\frac{\partial\ln f(X;\theta)}{\partial\theta}\right)^2\right]=-E\left(\frac{\partial^2\ln f(X;\theta)}{\partial\theta^2}\right).
$$

它给出无偏估计方差的下界；达到下界的估计称为有效估计。不是所有无偏估计都能达到下界。

### 3. 区间估计与枢轴量

点估计只给出一个数，无法反映精度。**置信区间**：对给定 $0<\alpha<1$，若由样本构造的区间 $[L,U]$ 满足

$$
P_\theta(L\le\theta\le U)\ge1-\alpha\qquad(\forall\theta),
$$

则称 $[L,U]$ 为 $\theta$ 的置信水平为 $1-\alpha$ 的置信区间。

**枢轴量法**：找一个含参数 $\theta$ 与样本、但分布不含未知参数的统计量 $G$（枢轴量），由 $P(a\le G\le b)=1-\alpha$ 反解出 $\theta$ 的范围。置信区间的长度反映估计精度，置信水平反映可靠程度；二者通常此消彼长。

**正态总体均值的置信区间**：

- $\sigma$ **已知**：枢轴量 $Z=\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1)$，故
$$
\bar X\ \pm\ z_{\alpha/2}\frac{\sigma}{\sqrt n}.
$$
- $\sigma$ **未知**：用 $S$ 代替 $\sigma$，枢轴量 $T=\frac{\bar X-\mu}{S/\sqrt n}\sim t(n-1)$，故
$$
\bar X\ \pm\ t_{\alpha/2}(n-1)\frac{S}{\sqrt n}.
$$

这里 $z_{\alpha/2}$、$t_{\alpha/2}(n-1)$ 是上侧 $\alpha/2$ 分位数（若教材用下侧分位数，则符号相应调整）。

**正态总体方差 $\sigma^2$ 的置信区间**：由

$$
\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)
$$

取

$$
P\left(\chi^2_{1-\alpha/2}(n-1)\le\frac{(n-1)S^2}{\sigma^2}\le\chi^2_{\alpha/2}(n-1)\right)=1-\alpha,
$$

反解得

$$
\left[\frac{(n-1)S^2}{\chi^2_{\alpha/2}(n-1)},\ 
\frac{(n-1)S^2}{\chi^2_{1-\alpha/2}(n-1)}\right].
$$

注意卡方分布不对称，区间两端用的是不同分位数，不能写成"估计值 $\pm$ 一个对称长度"。

**两个正态总体**（两样本独立）：方差未知但相等时，$\mu_1-\mu_2$ 的置信区间为

$$
(\bar X_1-\bar X_2)\pm t_{\alpha/2}(n_1+n_2-2)\,S_w\sqrt{\frac1{n_1}+\frac1{n_2}},
$$

其中 $S_w^2=\frac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$。方差比 $\sigma_1^2/\sigma_2^2$ 的置信区间由 $F(n_1-1,n_2-1)$ 统计量构造。

**样本量**：对均值的双侧置信区间，若希望半宽不超过 $d$，在 $\sigma$ 已知时需

$$
n\ge\left(\frac{z_{\alpha/2}\sigma}{d}\right)^2
$$

（取整并向上取）。这体现了"精度要求越高，所需样本量越大"。

## 关键推导与直觉

**极大似然为什么合理**：$L(\theta)$ 是观测到当前样本的"概率密度（或概率）"，使它最大的 $\theta$ 就是"最可能产生这组数据的参数"。取对数把乘积化为求和，便于求导；似然方程的解不一定是最大值（可能是鞍点或极小值），要结合边界与二阶条件判断。

**无偏的 $n-1$**：$E\left[\sum(X_i-\bar X)^2\right]=(n-1)\sigma^2$，所以除以 $n-1$ 才无偏；MLE 除以 $n$ 使估计有向下偏（$E\hat\sigma^2=\frac{n-1}{n}\sigma^2$）。这解释了同一个参数为什么有两个常用估计：一个保无偏，一个保似然最大。大样本下两者差异趋于 0。

**置信区间的正确理解**：给定样本后区间已经固定，$\theta$ 是未知常数，不再有"$\theta$ 落在区间里的概率"。正确说法是：在重复抽样中，按此方法构造的区间约有 $1-\alpha$ 的比例覆盖真值。这也说明"置信水平"是方法的长程性质，而非某个具体区间的概率。

## 常见误区

- **误区：极大似然估计一定存在且唯一，并且一定无偏。** → 正解：MLE 可能不存在（如边界情形）或存在多个；即使存在也未必无偏，正态方差 MLE 就是有偏的。
- **误区：无偏估计一定是"最好"的估计。** → 正解：还要看方差；有偏估计若方差很小，均方误差可能更小；评价标准需说明在什么意义下最优。
- **误区：置信水平 $1-\alpha$ 表示"参数落在该区间内的概率为 $1-\alpha$"。** → 正解：参数是确定性未知数，区间由样本决定也是随机的；$1-\alpha$ 是反复抽样下区间覆盖真值的频率。
- **误区：$\sigma$ 未知时也可以用 $\bar X\pm z_{\alpha/2}\sigma/\sqrt n$。** → 正解：$\sigma$ 未知时该式无法计算；应使用 $t$ 分布与 $S$，小样本差别显著。
- **误区：方差的置信区间关于 $S^2$ 对称。** → 正解：卡方分布不对称，区间两端分位数不同，写为 $\left[\frac{(n-1)S^2}{\chi^2_{\alpha/2}},\frac{(n-1)S^2}{\chi^2_{1-\alpha/2}}\right]$，不对称。
- **误区：矩估计与极大似然估计总是相同。** → 正解：两者方法不同，结果可能不同；例如均匀分布的矩估计与 MLE 对端点参数的估计就不同。
- **误区：样本量越大，置信区间一定按 $1/n$ 缩短。** → 正解：区间半宽按 $1/\sqrt n$ 缩小，精度提高需要样本量按平方增长。

## 自查问题

1. 写出矩估计与极大似然估计的基本步骤，并说明二者的区别。
2. 为什么正态总体方差的 MLE 是 $\frac1n\sum(X_i-\bar X)^2$，而无偏估计用 $\frac1{n-1}$？两者期望各是多少？
3. 若要求均值的置信区间半宽不超过 $d$，在 $\sigma$ 已知时样本量如何确定？
4. 解释置信水平 $1-\alpha$ 的正确含义，并说明为什么不能写"$\theta$ 有 $95\%$ 的概率落在该区间"。
5. 正态总体均值在 $\sigma$ 已知与未知时，置信区间分别用什么统计量？为什么后者换成 $t$ 分布？

（答案与解析见对应习题：`math/probability/parameter-estimation#1` 等。）
