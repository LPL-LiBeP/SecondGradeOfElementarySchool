---
id: math/probability/expectation-variance
title: 数学期望与方差
subject: math
course: 概率论与数理统计
courseSlug: probability
order: 3
difficulty: 2
prerequisites: [math/probability/random-variables]
related: [physics/statistical-mechanics/statistical-foundations]
tags: [期望, 方差, 矩, 协方差, 不等式]
---

# 数学期望与方差

## 定位

期望是随机变量的"平均水平"，方差刻画其"分散程度"，协方差与相关系数刻画两个变量的线性关联。本节点给出这些数字特征的严格定义与运算性质，并整理常用分布的期望方差与 Markov、Chebyshev 等不等式。它们是极限定理（大数定律、中心极限定理）与参数估计的必备工具。

## 知识清单

- 数学期望的定义（离散、连续）与可积条件
- 期望的线性性质、独立变量的乘积期望
- 随机变量函数的期望
- 方差、标准差与方差的性质
- 矩：原点矩、中心矩
- 协方差、相关系数与不相关
- 常见分布的期望与方差
- 不等式：Markov、Chebyshev、Cauchy–Schwarz、Jensen

## 核心内容

### 1. 数学期望

**离散型**：若 $X$ 的分布律为 $P(X=x_k)=p_k$，且 $\sum_k|x_k|p_k<\infty$，称

$$
E(X)=\sum_k x_kp_k
$$

为 $X$ 的数学期望（均值）。**连续型**：若 $X$ 的密度为 $f$，且 $\int_{-\infty}^{\infty}|x|f(x)\,dx<\infty$，称

$$
E(X)=\int_{-\infty}^{+\infty}xf(x)\,dx.
$$

要求绝对可积是为了保证级数/积分不依赖求和次序、定义无歧义。若 $\int|x|f(x)dx=\infty$，则称期望不存在。例如 Cauchy 分布 $f(x)=\frac{1}{\pi(1+x^2)}$ 的 $\int|x|f(x)dx=\infty$，故其期望不存在。

**性质**：

1. $E(c)=c$；$E(aX+b)=aE(X)+b$；
2. **线性**：$E(X+Y)=E(X)+E(Y)$（对任意两个期望存在的随机变量，不要求独立）；
3. 若 $X,Y$ **相互独立**且期望存在，则 $E(XY)=E(X)E(Y)$；
4. **随机变量函数的期望**：$E(g(X))=\sum_k g(x_k)p_k$ 或 $\int_{-\infty}^{\infty}g(x)f(x)dx$，无需先求 $g(X)$ 的分布（常称"无意识统计学家法则"）。

### 2. 方差与矩

**方差**：

$$
\operatorname{Var}(X)=E\big[(X-E(X))^2\big]=E(X^2)-\big[E(X)\big]^2,
$$

第二个等号把定义展开即得。标准差 $\sigma_X=\sqrt{\operatorname{Var}(X)}$ 与 $X$ 同量纲。方差刻画取值在均值周围的离散程度：方差越大，取值越分散。性质：

- $\operatorname{Var}(X)\ge0$，且 $\operatorname{Var}(X)=0\iff P(X=E X)=1$；
- $\operatorname{Var}(c)=0$，$\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$；
- 若 $X,Y$ 相互独立，$\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$；一般地
$$
\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y).
$$

**矩**：$E(X^k)$ 称为 $k$ 阶原点矩，$E[(X-E X)^k]$ 称为 $k$ 阶中心矩（假定存在）。一阶原点矩是期望，二阶中心矩是方差。更高阶矩刻画偏斜与尾部，但本课程主要用前两阶。

### 3. 协方差与相关系数

对期望均存在的 $X,Y$，定义**协方差**

$$
\operatorname{Cov}(X,Y)=E\big[(X-E X)(Y-E Y)\big]=E(XY)-E(X)E(Y).
$$

性质：$\operatorname{Cov}(X,X)=\operatorname{Var}(X)$；双线性；$X,Y$ 独立 $\Rightarrow\operatorname{Cov}(X,Y)=0$，但反之不成立（不相关只说明没有线性关系）。

**相关系数**：

$$
\rho_{XY}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\qquad(\sigma_X,\sigma_Y>0).
$$

它满足 $|\rho_{XY}|\le1$，等号当且仅当 $Y=aX+b$ 几乎处处成立（$a\ne0$），即完全线性相关。$\rho$ 只度量**线性**相关程度：$\rho=0$ 不代表独立；存在非线性关系但 $\rho=0$ 的例子（如 $Y=X^2$，$X$ 关于 0 对称，则 $\operatorname{Cov}(X,Y)=E(X^3)=0$）。这提醒我们"不相关"与"独立"不是一回事。

### 4. 常见分布的期望与方差

| 分布 | 期望 | 方差 |
|---|---|---|
| 0-1 分布 $B(1,p)$ | $p$ | $p(1-p)$ |
| 二项分布 $B(n,p)$ | $np$ | $np(1-p)$ |
| 泊松分布 $P(\lambda)$ | $\lambda$ | $\lambda$ |
| 几何分布（首次成功次数） | $\frac1p$ | $\frac{1-p}{p^2}$ |
| 均匀分布 $U(a,b)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| 指数分布 $E(\lambda)$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ |
| 正态分布 $N(\mu,\sigma^2)$ | $\mu$ | $\sigma^2$ |

这些结果都可以由定义计算：例如二项分布可写成 $n$ 个独立 0-1 变量之和，用期望线性与方差可加立即得到 $np$ 与 $np(1-p)$；泊松分布的期望与方差均为 $\lambda$，这也说明"方差等于均值"是泊松分布的特征之一。

### 5. 重要不等式

设随机变量的相关期望存在。

- **Markov 不等式**：若 $X\ge0$，则对任意 $a>0$，
$$
P(X\ge a)\le\frac{E(X)}{a}.
$$
- **Chebyshev 不等式**：对任意 $\varepsilon>0$，
$$
P\big(|X-E X|\ge\varepsilon\big)\le\frac{\operatorname{Var}(X)}{\varepsilon^2},
$$
或写 $P(|X-\mu|<k\sigma)\ge1-\frac{1}{k^2}$。它用方差给出偏离均值的概率上界，是大数定律证明的核心工具。
- **Cauchy–Schwarz 不等式**：若 $E(X^2),E(Y^2)<\infty$，则
$$
\big[E(XY)\big]^2\le E(X^2)E(Y^2),
$$
由此可证 $|\rho_{XY}|\le1$。
- **Jensen 不等式**：若 $\varphi$ 为凸函数且期望存在，则 $\varphi(E X)\le E[\varphi(X)]$。例如 $\varphi(x)=x^2$ 给出 $(E X)^2\le E(X^2)$，即 $\operatorname{Var}(X)\ge0$。

## 关键推导与直觉

**方差公式的展开**：

$$
E[(X-EX)^2]=E[X^2-2X\,EX+(EX)^2]=E(X^2)-2(EX)^2+(EX)^2=E(X^2)-(EX)^2.
$$

这个公式在计算上比定义方便，但前提是 $E(X^2)$ 存在。

**Chebyshev 的来源**：对非负随机变量 $Y=(X-\mu)^2$ 用 Markov 不等式，

$$
P(|X-\mu|\ge\varepsilon)=P\big((X-\mu)^2\ge\varepsilon^2\big)\le\frac{E[(X-\mu)^2]}{\varepsilon^2}=\frac{\operatorname{Var}(X)}{\varepsilon^2}.
$$

它给出的是"最坏情形"的上界，通常不紧，却在证明大数定律时足够：当方差固定、样本量增大，样本均值的方差趋于 0，于是偏离概率趋于 0。

**不相关与独立的区别**：协方差只捕捉 $X,Y$ 的线性联动，$\rho=0$ 只能说"没有线性关系"，不能排除非线性依赖。独立是更强的条件：对任意可测的函数 $g,h$，$E[g(X)h(Y)]=E[g(X)]E[h(Y)]$（在期望存在时），而协方差只对应 $g(x)=h(x)=x$ 这一组特例。

## 常见误区

- **误区：$E(XY)=E(X)E(Y)$ 对任意随机变量成立。** → 正解：需要独立（或至少不相关且二阶矩存在）；独立时成立，不独立时一般不等。
- **误区：$\operatorname{Cov}(X,Y)=0$ 等价于 $X,Y$ 独立。** → 正解：独立 $\Rightarrow$ 不相关，反之不然；不相关只排除线性关系。
- **误区：$\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ 总成立。** → 正解：需要 $X,Y$ 独立或至少不相关；一般须加 $2\operatorname{Cov}(X,Y)$。
- **误区：期望一定存在。** → 正解：只有绝对可积时才有有限期望；Cauchy 分布、某些重尾分布期望不存在，不能写 $E(X)$。
- **误区：$E(X^2)=(E X)^2$。** → 正解：二者之差是方差，非负；相等当且仅当 $X$ 几乎处处为常数。
- **误区：Chebyshev 不等式可用于 $X$ 的任意偏离概率并给出紧界。** → 正解：它是上界而非等式，通常较松；且要求方差存在；对 $P(|X-\mu|\ge\varepsilon)$ 给出的是 $\le$ 号。
- **误区：相关系数为 0 说明两变量毫无关系。** → 正解：只说明无线性关系，可能存在平方、周期等非线性关系。

## 自查问题

1. 从定义证明 $\operatorname{Var}(X)=E(X^2)-(E X)^2$。
2. 若 $X\sim B(n,p)$，如何利用 0-1 变量之和求 $E(X)$ 与 $\operatorname{Var}(X)$？
3. 说明独立与不相关的区别，并举例说明不相关却不独立。
4. 由 Markov 不等式推导 Chebyshev 不等式。
5. 若 $X,Y$ 独立，证明 $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$。

（答案与解析见对应习题：`math/probability/expectation-variance#1` 等。）
