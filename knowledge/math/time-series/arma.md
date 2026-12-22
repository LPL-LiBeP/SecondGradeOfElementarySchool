---
id: math/time-series/arma
title: ARMA 模型
subject: math
course: 时间序列分析
courseSlug: time-series
order: 2
difficulty: 3
prerequisites: [math/time-series/stationarity]
related: []
tags: [AR模型, MA模型, ARMA, 平稳条件]
---

# ARMA 模型

## 定位

ARMA 模型用有限个参数描述时间序列的线性依赖结构，是平稳序列建模的核心：AR 项刻画自身的记忆，MA 项刻画随机冲击的持续影响，两者混合得到简约而灵活的模型。本节点给出滞后算子形式、平稳性与可逆性条件、AR(1)、MA(1)、ARMA(1,1) 的显式协方差与 ACF/ PACF 特征，以及 Yule–Walker 方程与 Wold 表示的联系，为下一节点的模型识别与估计奠基。

## 知识清单

- 滞后算子 $B$ 或 $L$ 与滞后多项式
- MA($q$) 模型、可逆条件与 ACF 的 $q$ 步截尾
- AR($p$) 模型、平稳条件与 Yule–Walker 方程
- ARMA($p,q$) 模型、ARMA 的平稳与可逆条件
- 因果解（$\psi$ 权重）与 MA($\infty$)、AR($\infty$) 表示
- AR(1)、MA(1)、AR(2)、ARMA(1,1) 的自协方差与自相关公式
- Wold 分解与纯线性过程
- 参数冗余与可识别性

## 核心内容

### 1. 滞后算子与模型形式

定义**滞后算子** $B$ 满足 $BX_t=X_{t-1}$，$B^jX_t=X_{t-j}$，$B^0=1$。对多项式 $\Phi(z)=1-\sum_{i=1}^p\phi_iz^i$、$\Theta(z)=1+\sum_{j=1}^q\theta_jz^j$，并约定 $B$ 的多项式按 $\Phi(B)X_t=X_t-\sum_{i=1}^p\phi_iX_{t-i}$、$\Theta(B)\varepsilon_t=\varepsilon_t+\sum_{j=1}^q\theta_j\varepsilon_{t-j}$ 作用。

**MA($q$)**：
$$X_t=\varepsilon_t+\theta_1\varepsilon_{t-1}+\cdots+\theta_q\varepsilon_{t-q}=\Theta(B)\varepsilon_t,\qquad \varepsilon_t\sim WN(0,\sigma^2).$$
**AR($p$)**：
$$X_t=\phi_1X_{t-1}+\cdots+\phi_pX_{t-p}+\varepsilon_t\iff \Phi(B)X_t=\varepsilon_t.$$
**ARMA($p,q$)**：
$$X_t=\sum_{i=1}^p\phi_iX_{t-i}+\varepsilon_t+\sum_{j=1}^q\theta_j\varepsilon_{t-j}\iff \Phi(B)X_t=\Theta(B)\varepsilon_t.$$
这里 $\varepsilon_t$ 为白噪声（通常取方差 $\sigma^2$）。对平稳序列可设均值为 $0$；非零均值通过 $X_t-\mu$ 处理。

直观上，MA($q$) 让一个冲击只在此后 $q$ 期内留下直接痕迹，超过 $q$ 期便不再相关；AR($p$) 则通过反馈使过去的值一代代影响现在。滞后多项式的作用是把这些线性关系写成卷积：MA 的多项式作用在噪声上，AR 的多项式作用在过程自身。平稳性与可逆性本质上是在问相应的多项式逆是否存在，且逆的系数是否绝对可和——只有如此，无穷级数表示才有意义。

### 2. MA($q$) 的协方差与可逆性

对 MA($q$)，因 $\varepsilon_t$ 互不相关，
$$\gamma(h)=\begin{cases}\sigma^2\sum_{j=0}^{q-h}\theta_j\theta_{j+h},&0\le h\le q,\\0,&h>q,\end{cases}$$
其中约定 $\theta_0=1$。故 $\gamma(0)=\sigma^2(1+\theta_1^2+\cdots+\theta_q^2)$，且
$$\rho(h)=\frac{\sum_{j=0}^{q-h}\theta_j\theta_{j+h}}{1+\theta_1^2+\cdots+\theta_q^2},\quad 1\le h\le q,$$
$\rho(h)=0$（$h>q$）。对 MA(1)：
$$\rho(1)=\frac{\theta}{1+\theta^2},\qquad \rho(h)=0\ (h\ge2),$$
$\rho(1)$ 的符号与 $\theta$ 相同且 $|\rho(1)|\le1/2$。

**可逆性**指可把 MA 写成收敛的 AR($\infty$)：
$$\varepsilon_t=\Theta(B)^{-1}X_t=\sum_{j=0}^\infty\pi_jX_{t-j},\qquad \sum_j|\pi_j|<\infty.$$
这要求 $\Theta(z)=1+\theta_1z+\cdots+\theta_qz^q$ 的**所有根在单位圆外**（$|z|>1$）。对 MA(1)，可逆 $\iff|\theta|<1$。由于 $\rho(1)=\theta/(1+\theta^2)$ 在 $\theta$ 与 $1/\theta$ 处取值相同，模型 $\theta$ 与 $1/\theta$ 的自协方差一致；通常取可逆的那个（如 $\theta=0.5$ 与 $\theta=2$ 等价，取 $0.5$；$\theta=1.5$ 与 $\theta=2/3$ 等价，取 $2/3$）。

对一般的 MA($q$)，可逆条件也可由多项式根判断：若 $\Theta(z)$ 的某个根落在单位圆内，则可把它反演到圆外，得到与实际相同的自协方差但可逆的表示。以 q=2 为例，$\Theta(z)=1+\theta_1z+\theta_2z^2$ 的根全在单位圆外等价于 $|\theta_2|<1$、$\theta_1+\theta_2>-1$、$\theta_2-\theta_1>-1$。这组条件在建模时用来排除不稳定、不可逆的 MA 表示。可逆性的实际意义在于：给定无限长的观测，可由 $X_t$ 的过去值递推还原白噪声（新息），从而得到预测与似然函数的递推计算；若允许不可逆表示，同一组观测分布就对应不唯一的噪声实现，不利于解释。

### 3. AR($p$) 的平稳性与 Yule–Walker

AR($p$) 的**平稳条件**是 $\Phi(z)=1-\phi_1z-\cdots-\phi_pz^p$ 的所有根在单位圆外（$|z|>1$），等价地特征方程 $\lambda^p-\phi_1\lambda^{p-1}-\cdots-\phi_p=0$ 的根在单位圆内。满足时存在因果解
$$X_t=\Phi(B)^{-1}\varepsilon_t=\sum_{j=0}^\infty\psi_j\varepsilon_{t-j},\qquad \psi_j=O(r^j),\ 0<r<1.$$
对 AR($p$) 两边乘 $X_{t-h}$ 取期望，利用 $E[\varepsilon_tX_{t-h}]=0$（$h\ge1$，因果性）得 **Yule–Walker 方程**：
$$\gamma(h)=\sum_{i=1}^p\phi_i\gamma(h-i),\qquad h\ge1,$$
$$\gamma(0)=\sum_{i=1}^p\phi_i\gamma(i)+\sigma^2.$$
写成矩阵形式 $\Gamma_p\boldsymbol\phi=\boldsymbol\gamma_p$，其中 $\Gamma_p=(\gamma(i-j))_{i,j=1}^p$、$\boldsymbol\gamma_p=(\gamma(1),\dots,\gamma(p))^\top$。若已知模型参数，可由 $\gamma(0)=\sigma^2/(1-\sum_{i=1}^p\phi_i\rho(i))$ 回代；若已知样本协方差，则解出 $\hat{\boldsymbol\phi}=\hat\Gamma_p^{-1}\hat{\boldsymbol\gamma}_p$ 即为 Yule–Walker 估计。

AR(1)：$\Phi(z)=1-\phi z$ 的根为 $z=1/\phi$，平稳条件 $|\phi|<1$；$\gamma(h)=\frac{\sigma^2\phi^{|h|}}{1-\phi^2}$，$\rho(h)=\phi^{|h|}$。AR(2)：$\gamma(1)=\frac{\phi_1\gamma(0)}{1-\phi_2}$，$\rho(1)=\frac{\phi_1}{1-\phi_2},\ \rho(2)=\frac{\phi_1^2}{1-\phi_2}+\phi_2$；平稳条件为 $\Phi(z)=0$ 的根全在单位圆外，对 AR(2) 等价于 $|\phi_2|<1$、$\phi_1+\phi_2<1$、$\phi_2-\phi_1<1$。AR(2) 的偏自相关为 $\phi_{11}=\rho(1)$、$\phi_{22}=(\rho(2)-\rho(1)^2)/(1-\rho(1)^2)=\phi_2$，在滞后 2 之后截尾；这正是 PACF 用于识别 AR 阶数的依据。

### 4. ARMA($p,q$)

模型 $\Phi(B)X_t=\Theta(B)\varepsilon_t$ 的平稳（且因果）条件是 $\Phi(z)$ 的根全在 $|z|>1$；可逆条件是 $\Theta(z)$ 的根全在 $|z|>1$。平稳可逆时可写
$$X_t=\Phi(B)^{-1}\Theta(B)\varepsilon_t=\sum_{j=0}^\infty\psi_j\varepsilon_{t-j},$$
其中 $\psi$ 由递推确定：比较 $\Phi(z)\Psi(z)=\Theta(z)$ 的系数（$\Psi(z)=\sum_{j\ge0}\psi_jz^j$，$\psi_0=1$）得
$$\psi_k=\sum_{j=1}^{\min(k,p)}\phi_j\psi_{k-j}+\theta_k,\qquad \theta_k=0\ (k>q).$$
因为 $E[\varepsilon_tX_{t-h}]=\psi_h\sigma^2$，ARMA 的协方差满足
$$\gamma(h)=\sum_{i=1}^p\phi_i\gamma(h-i)+\sigma^2\sum_{j=0}^{q-h}\theta_j\psi_{j+h}$$
的递推形式；更常用的是对 $h>q$ 的齐次递推
$$\gamma(h)=\phi_1\gamma(h-1)+\cdots+\phi_p\gamma(h-p),\qquad h>q,$$
且 $\rho(h)$ 在 $h>q$ 后按 AR 部分的特征根衰减。因此 ARMA 的 ACF 与 PACF 均拖尾，这是它区别于纯 AR/纯 MA 的识别特征。

实际识别时，可先看样本 ACF 是否在某阶后截尾、PACF 是否截尾：ACF 截尾而 PACF 拖尾提示 MA，PACF 截尾而 ACF 拖尾提示 AR，两者都不截尾则考虑 ARMA。但样本自相关总有抽样波动，不会严格为零，通常以 $2/\sqrt n$ 作为近似显著性界限，并最终借助 AIC/BIC 在若干候选模型间定阶。

ARMA(1,1)：$X_t=\phi X_{t-1}+\varepsilon_t+\theta\varepsilon_{t-1}$，平稳可逆要求 $|\phi|<1,|\theta|<1$。其 $\psi_j=\phi^{j-1}(\phi+\theta)$（$j\ge1$），$\psi_0=1$。直接计算得
$$\gamma(0)=\frac{\sigma^2(1+\theta^2+2\phi\theta)}{1-\phi^2},$$
$$\gamma(1)=\sigma^2\left[\frac{\phi(1+\theta^2+2\phi\theta)}{1-\phi^2}+\theta\right]=\frac{\sigma^2(1+\phi\theta)(\phi+\theta)}{1-\phi^2},$$
$$\rho(1)=\frac{(\phi+\theta)(1+\phi\theta)}{1+\theta^2+2\phi\theta},\qquad \rho(h)=\phi^{h-1}\rho(1)\ (h\ge2).$$
注意 $\rho(1)$ 与 $\rho(h)$ 的几何衰减从 $h=1$ 起就接上，这是 ARMA(1,1) 的典型形态。

ARMA(1,1) 还揭示了参数的可约性：若 $\phi+\theta=0$，则 $\rho(1)=0$、$\psi_j=0$（$j\ge1$），过程退化为白噪声。这时 $\Theta(z)=1+\theta z$ 与 $\Phi(z)=1-\phi z=1+\theta z$ 有公共因子，参数无法识别。实际建模中应通过约化因子、选择更小的 $(p,q)$ 或借助信息准则来避免这种情形。

### 5. Wold 分解与参数冗余

**Wold 分解**：任何零均值宽平稳序列可写成
$$X_t=\sum_{j=0}^\infty\psi_j\varepsilon_{t-j}+V_t,$$
其中 $\psi_0=1$、$\sum\psi_j^2<\infty$，$\varepsilon_t$ 是白噪声（新息），$V_t$ 是与 $\varepsilon$ 正交的确定性部分（如随机相位正弦）。若 $\psi_1,\psi_2,\dots$ 满足 $\sum|\psi_j|<\infty$，则 ARMA 是 Wold 表示的稳定有理逼近。

**参数冗余**：若 $\Phi(z)$ 与 $\Theta(z)$ 有公共因子，则分子分母约去后得到更简约的模型（降阶），故 ARMA 表示不唯一；识别时应避免公共因子，并规定 $\psi_0=1$、通常要求 $\Phi,\Theta$ 的根在单位圆外。不同 $(p,q)$ 也可能是同一过程的约化表示。

从线性滤波的角度看，MA($\infty$) 与 AR($\infty$) 表示是对偶的：前者把 $X_t$ 写成白噪声的滑动加权和，权重 $\psi_j$ 由 $\Phi(z)^{-1}\Theta(z)$ 给出；后者把白噪声写成 $X_t$ 及其过去值的加权和，权重 $\pi_j$ 由 $\Theta(z)^{-1}\Phi(z)$ 给出。Wold 定理保证任何纯非确定平稳序列都有 $\psi$ 表示，而 ARMA 的意义在于让这无穷多个权重由有限参数生成：给定 $\phi,\theta$，$\psi_j$ 由线性递推确定，长期衰减速率由 $\Phi$ 的根控制。这解释了为什么 ARMA 能用少量参数刻画持久性。

## 关键推导与直觉

1. **MA(1) 的自相关只有一步**：$X_t=\varepsilon_t+\theta\varepsilon_{t-1}$，不同时刻仅当噪声下标相差 0 或 1 时相关，因此 $\gamma(h)=0$（$h\ge2$）。这一点使"ACF 在第 $q$ 步后骤然截尾"成为识别 MA($q$) 的依据。
2. **AR(1) 的 ACF 指数衰减**：Yule–Walker 给出 $\gamma(h)=\phi\gamma(h-1)$，迭代得 $\gamma(h)=\phi^h\gamma(0)$，所以 $\rho(h)=\phi^{|h|}$。当 $|\phi|$ 接近 1 时衰减很慢，呈现"持久性"；$\phi<0$ 时正负交替。
3. **ARMA(1,1) 的 $\rho(1)$ 修正**：与 AR(1) 的 $\rho(1)=\phi$ 不同，ARMA(1,1) 的 $\rho(1)=(\phi+\theta)(1+\phi\theta)/(1+\theta^2+2\phi\theta)$。当 $\theta=-\phi$ 时 $\rho(1)=0$，过程退化为白噪声；这提示分子与分母可能存在可约公共因子（模型冗余）。直观上 MA 项"即时"补充了一部分 AR 的记忆。

## 常见误区

- **"MA($q$) 永远平稳"** → 有限阶 MA 对任何 $\theta$ 都宽平稳（有限个噪声的线性组合），但未必可逆；平稳性与可逆性是两个独立条件。
- **"AR($p$) 对任意系数都平稳"** → 只有特征根全在单位圆内才平稳；如 AR(1) 的 $\phi=1.2$ 是非平稳的爆炸过程。
- **"MA(1) 中 $\theta$ 越大自相关越强"** → $\rho(1)=\theta/(1+\theta^2)$ 在 $|\theta|=1$ 时取最大 $1/2$，之后反而下降；$\theta$ 与 $1/\theta$ 给出相同 ACF。
- **"ARMA 的 ACF 只要看一步截尾就行"** → ARMA 的 ACF 与 PACF 都拖尾；截尾只出现在纯 MA（ACF）或纯 AR（PACF）中。识别需两者结合，并考虑抽样波动。
- **"AR 模型可逆性条件与平稳性条件相同"** → 平稳条件针对 $\Phi$，可逆条件针对 $\Theta$；AR 模型自身不存在可逆性要求（其 AR($\infty$) 形式退化为自身），但 ARMA 的两个条件要分别检验。
- **"带公共因子的 ARMA(1,1) 与 ARMA(0,0) 是不同模型"** → 公共因子可约，参数不可识别；如 $\phi=-\theta$ 时 ARMA(1,1) 退化为白噪声。

## 自查问题

1. AR(1) 的平稳条件是什么？$\rho(h)$ 与 PACF 分别长什么样？→ 见习题 1、7。
2. MA(1) 的可逆条件是什么？$\theta=1.5$ 与哪个 $\theta$ 给出相同的自协方差？→ 见习题 3。
3. 如何从 AR($p$) 的 Yule–Walker 方程推出 $\rho(1),\rho(2)$？→ 见习题 5。
4. ARMA(1,1) 的 $\gamma(0),\rho(1),\rho(2)$ 如何计算？→ 见习题 8。
5. 为什么 ARMA 表示不唯一？如何保证可识别？→ 见习题 6。
