---
id: math/time-series/estimation
title: 模型识别与参数估计
subject: math
course: 时间序列分析
courseSlug: time-series
order: 3
difficulty: 4
prerequisites: [math/time-series/arma]
related: []
tags: [模型识别, 矩估计, 极大似然, AIC]
---

# 模型识别与参数估计

## 定位

给定观测序列，如何从数据出发定阶、估计参数并选出合适模型，是 Box–Jenkins 方法的核心环节。本节点讨论 ACF/PACF 定阶的规则与不确定性、矩估计（Yule–Walker、MA 的矩方程）、条件与精确极大似然、相合性与渐近正态性，以及 AIC/BIC 等信息准则，并强调平稳性、可逆性与可识别性对估计的约束。

## 知识清单

- 模型识别的 ACF/PACF 规则与样本不确定性
- 均值与方差的预处理
- AR 模型的 Yule–Walker 估计及其性质
- MA 模型的矩估计与可逆根的选择
- 条件最小二乘 / 条件似然与精确似然
- 新息算法（递归预测误差）与似然计算
- 估计量的相合性与渐近正态性
- AIC、BIC 准则与模型选择
- ACF/PACF 的抽样分布（白噪声情形）

## 核心内容

### 1. 识别：从 ACF/PACF 到候选模型

记样本自相关 $\hat\rho(h)$ 与样本偏自相关 $\hat\phi_{hh}$。定阶的经典规则：

- **AR($p$)**：ACF 按指数或正弦指数衰减（拖尾），PACF 在滞后 $p$ 后截尾（$\phi_{hh}=0$，$h>p$）。
- **MA($q$)**：ACF 在滞后 $q$ 后截尾，PACF 拖尾。
- **ARMA($p,q$)**：ACF 与 PACF 均拖尾，需借助 EACF 等扩展表或信息准则。

这些只是总体特征。对白噪声，$\hat\rho(h)$（$h\ne0$）渐近独立且 $\sqrt n\hat\rho(h)\to N(0,1)$，故 $|\hat\rho(h)|>1.96/\sqrt n$ 近似视为显著。实际识别中应先处理均值（差分或去均值）、检查平稳性，再结合多个候选模型与信息准则比较；不能仅凭一张 ACF 图武断定阶。

### 2. 矩估计

**AR($p$) 的 Yule–Walker 估计**：以样本协方差代替总体协方差，解
$$\begin{pmatrix}\hat\gamma(0)&\hat\gamma(1)&\cdots&\hat\gamma(p-1)\\\hat\gamma(1)&\hat\gamma(0)&\cdots&\hat\gamma(p-2)\\\vdots&&\ddots&\vdots\\\hat\gamma(p-1)&\hat\gamma(p-2)&\cdots&\hat\gamma(0)\end{pmatrix}
\begin{pmatrix}\hat\phi_1\\\vdots\\\hat\phi_p\end{pmatrix}
=\begin{pmatrix}\hat\gamma(1)\\\vdots\\\hat\gamma(p)\end{pmatrix}.$$
即 $\hat{\boldsymbol\phi}=\hat\Gamma_p^{-1}\hat{\boldsymbol\gamma}_p$，再用
$$\hat\sigma^2=\hat\gamma(0)-\sum_{i=1}^p\hat\phi_i\hat\gamma(i)$$
估计噪声方差。对 AR(1)：$\hat\phi=\hat\gamma(1)/\hat\gamma(0)=\hat\rho(1)$，$\hat\sigma^2=\hat\gamma(0)(1-\hat\rho(1)^2)$。Yule–Walker 估计在平稳因果 AR 下相合且渐近正态；但其有限样本偏差在小样本或 $\phi$ 接近 1 时不可忽视（$\hat\phi$ 向下偏）。

**MA($q$) 的矩估计**：令样本自相关等于理论自相关并解非线性方程组。对 MA(1)，$\rho(1)=\theta/(1+\theta^2)$，由 $\hat\rho(1)$ 解方程
$$\hat\rho(1)\theta^2-\theta+\hat\rho(1)=0,$$
得 $\hat\theta=\big(1\pm\sqrt{1-4\hat\rho(1)^2}\big)/(2\hat\rho(1))$，两个根互为倒数（乘积为 1），选满足 $|\hat\theta|<1$ 的可逆根。若 $|\hat\rho(1)|>1/2$，方程无实根，模型需重新考虑。MA 的矩估计效率较低，实际更常用条件最小二乘或极大似然。

### 3. 条件最小二乘与极大似然

以 ARMA 模型为例。给定前 $p$ 个观测 $X_1,\dots,X_p$ 与噪声的初始值，**条件最小二乘**（conditional least squares, CLS）通过
$$\hat\theta=\arg\min\sum_{t=p+1}^n\varepsilon_t(\theta)^2$$
求解，其中 $\varepsilon_t=X_t-\sum_{i=1}^p\phi_iX_{t-i}-\sum_{j=1}^q\theta_j\varepsilon_{t-j}$ 按模型递推计算（$t>p$），初始噪声常取 0。若噪声为正态，给定初值的条件似然为
$$L_c(\theta,\sigma^2)= -\frac{n-p}{2}\big[\log(2\pi\sigma^2)\big]-\frac{1}{2\sigma^2}\sum_{t=p+1}^n\varepsilon_t(\theta)^2,$$
最大化即等价于最小化平方和，$\hat\sigma_c^2=\frac1{n-p}\sum\hat\varepsilon_t^2$。

**精确似然**需给出 $X_1,\dots,X_p$ 的联合分布。对 AR(1)，$X_1\sim N(0,\sigma^2/(1-\phi^2))$，而给定 $X_{t-1}$ 时 $X_t\sim N(\phi X_{t-1},\sigma^2)$，故对数似然为
$$\log L=-\frac12\log\frac{\sigma^2}{1-\phi^2}-\frac{X_1^2(1-\phi^2)}{2\sigma^2}-\frac{n-1}{2}\log(2\pi\sigma^2)-\frac1{2\sigma^2}\sum_{t=2}^n(X_t-\phi X_{t-1})^2.$$
有限样本下精确似然优于条件似然（受初值影响），大样本下两者一致。一般 ARMA 用**新息算法**（Kalman 滤波或递归预测误差分解）计算精确似然：给定参数可逐项构造预测 $\hat X_t$ 与预测误差方差 $\sigma_t^2$，则
$$\log L\propto-\frac12\sum_{t=1}^n\log\sigma_t^2-\frac12\sum_{t=1}^n\frac{(X_t-\hat X_t)^2}{\sigma_t^2}.$$

### 4. 相合性与渐近正态

在两模型无公共因子、参数处于平稳可逆区域内，极大似然估计（与条件最小二乘）满足
$$\sqrt n(\hat\theta-\theta)\ \xrightarrow{d}\ N\big(0,\ \sigma^2\Gamma_\theta^{-1}\big),$$
其中 $\Gamma_\theta$ 为 $\theta$ 的 Fisher 信息阵（对 ARMA 可用谱密度表达）。因此参数标准误可从 $\hat\sigma^2\hat\Gamma_\theta^{-1}/n$ 得到。注意渐近理论要求模型正确、平稳可逆且无参数冗余；若参数接近单位根（如 $\phi\approx1$），分布不再是上述渐近正态，需要单位根检验与不同的极限理论。

### 5. AIC 与 BIC

对数似然为 $\log\hat L$ 时，定义
$$\mathrm{AIC}=-2\log\hat L+2k,\qquad \mathrm{BIC}=-2\log\hat L+k\log n,$$
其中 $k$ 为自由参数个数（一般 ARMA 取 $k=p+q+1$，含 $\sigma^2$；若含均值常数再加 1）。比较时取较小者。**AIC** 的目标是预测误差最小（渐近等价于最小化 KL 距离），但它不保证选出真实阶（当候选集中包含真模型时，AIC 仍有正概率选得偏大），并且对过拟合的惩罚较轻（每参数 2）。**BIC** 惩罚更重（$k\log n$），在候选族固定、真模型在其中的条件下是相合的选择准则（过拟合概率趋于 0）。当 $n$ 较大时 $\log n$ 明显大于 2，BIC 因而比 AIC 更惩罚参数。实际中二者可能给出不同结论：例如 $n=100$ 时，AIC 可能倾向较大的模型，BIC 则倾向较小者；应同时报告两者并检查残差诊断，而不是只依赖准则数值。

### 6. 若干实务要点

估计前应去掉非零均值或差分；ARMA 参数不可识别时（公共因子、单位根）应先约化；新息似然的初值选取与平稳性约束（约束优化中令 $\Phi$ 根在单位圆外）影响收敛；模型选择后还需残差白噪声检验与样本外预测评估。信息准则本质是拟合优度与复杂度的权衡，不替代诊断检验。此外，信息准则只应在同一份数据、同一变换（同样的差分与平稳化处理）以及相同样本区间的模型之间比较；对不同差分阶数或不同训练集定义的模型，IC 数值不可直接横向比较。

## 关键推导与直觉

1. **Yule–Walker 为什么相合**：样本协方差 $\hat\gamma(h)$ 是 $\gamma(h)$ 的相合估计，$\hat\Gamma_p$ 为正定 Toeplitz 矩阵，其逆连续依赖于元素，所以 $\hat{\boldsymbol\phi}=\hat\Gamma_p^{-1}\hat{\boldsymbol\gamma}_p$ 相合。直观上，只要过程平稳且遍历，长时间平均就接近总体矩，再代入方程即得真实参数。
2. **MA(1) 矩估计的两个根**：$\rho(1)=\theta/(1+\theta^2)$ 在 $\theta\leftrightarrow1/\theta$ 下不变，故给定 $\hat\rho(1)$ 得到两个根（乘积为 1）。自协方差无法区分可逆与不可逆表示，选 $|\theta|<1$ 的根是识别性约定，而不是数据所强迫的。
3. **AIC/BIC 的惩罚项权衡**：$\log\hat L$ 随参数增加而不减（过拟合），加上 $2k$ 或 $k\log n$ 惩罚后，选择准则平衡"拟合更好"与"参数更多"。当 $n$ 较大时 $\log n-\log$ 更大，BIC 更不鼓励添加参数，因此更简约、对真阶更敏感；AIC 更利于预测；但二者都以模型正确、似然定义合理为前提。

## 常见误区

- **"样本 ACF 截尾就可以断言是 MA"** → 需考虑抽样波动，且 Q 型检验与信息准则也支持才可定阶；ACF/PACF 只是初步识别。
- **"MA 的矩估计只有唯一解"** → MA(1) 有两个互为倒数的根；一般 MA($q$) 也有多解，需施加可逆性约束。
- **"条件似然在大样本下与精确似然不同"** → 大样本下差异趋于 0；差异主要在有限样本（受 $p$ 个初值影响）。
- **"AIC 一定比 BIC 好"** → 各有目标：AIC 偏重预测，BIC 偏重对真阶的相合选择；BIC 在高 $(p,q)$ 下对过拟合更严厉，但依赖样本量与模型族，不能一概而论。
- **"参数估计的渐近正态对任何参数值都成立"** → 需要无单位根、平稳可逆、无公共因子且模型正确；接近单位根时需单独处理。
- **"估计完参数就等于建模完成"** → 还需残差诊断（白噪声、正态性、异方差、参数稳定性）与样本外预测评估。
- **"BIC 的 $k$ 只算 $\phi,\theta$"** → 一般还含 $\sigma^2$，若模型含均值常数也要计入，具体按软件约定统一即可。

## 自查问题

1. 如何根据 ACF/PACF 初判 AR、MA 或 ARMA 的阶？→ 见习题 3。
2. Yule–Walker 方程在估计中如何发挥作用？AR(1) 的 YW 估计是什么？→ 见习题 2、7。
3. MA(1) 的矩估计为什么有两个根？如何选择？→ 见习题 4。
4. 条件似然与精确似然的区别在哪里？→ 见习题 5。
5. AIC 与 BIC 的公式、惩罚差异及各自适用目标是什么？→ 见习题 1、6。
