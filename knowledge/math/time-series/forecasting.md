---
id: math/time-series/forecasting
title: 预测与诊断
subject: math
course: 时间序列分析
courseSlug: time-series
order: 4
difficulty: 4
prerequisites: [math/time-series/estimation]
related: []
tags: [预测, 最小均方误差, 残差诊断, Box-Jenkins]
---

# 预测与诊断

## 定位

预测是时间序列分析的落脚点：模型估计完成后，要给出未来值的最佳预测及其不确定性区间，并检验模型是否充分刻画了数据的依赖结构。本节点给出最小均方误差预测（条件期望）的理论、ARMA 的递推预测与误差方差、预测区间与更新公式、差分反变换，以及残差诊断与 Box–Jenkins 建模流程。

## 知识清单

- 最小均方误差预测与条件期望
- 预测的递推：AR、MA、ARMA 的 $P_t(h)$
- 预测误差、误差方差与预测区间
- 新息更新公式
- 差分后的反变换预测
- ARMA 预测的 $\psi$ 权重表示
- 残差诊断：白噪声检验、正态性、异方差、参数稳定性
- Ljung–Box 检验与自由度
- Box–Jenkins 建模流程与样本外评估

## 核心内容

### 1. 最优预测准则

设信息集 $\mathcal F_t=\sigma(X_s:s\le t)$。以均方误差（MSE）为损失，$X_{t+h}$ 的**最佳预测**为
$$P_t(h)=E[X_{t+h}\mid\mathcal F_t].$$
理由：对任意仅依赖 $\mathcal F_t$ 的预测 $\hat X$，
$$E[(X_{t+h}-\hat X)^2]=E[(X_{t+h}-P_t(h))^2]+E[(P_t(h)-\hat X)^2],$$
交叉项为 $E[(\hat X-P_t(h))E(X_{t+h}-P_t(h)\mid\mathcal F_t)]=0$（正交投影性质）。故最小 MSE 预测是条件期望，其误差 $e_t(h)=X_{t+h}-P_t(h)$ 与 $\mathcal F_t$ 中任何变量正交，且 $E e_t(h)=0$。对高斯序列，条件期望是线性的，最优预测也是最佳线性预测；对一般线性平稳过程，Wold 表示下的线性投影给出 $P_t(h)=\sum_{j=0}^\infty\psi_{j+h}\varepsilon_{t-j}$（当 $\varepsilon_{t-j}$ 为已知新息时），可化为递推计算。

### 2. ARMA 的递推预测

记 $P_t(h)=E[X_{t+h}\mid\mathcal F_t]$。对 ARMA 模型 $\Phi(B)X_t=\Theta(B)\varepsilon_t$：
- 对未来噪声取条件期望 $E[\varepsilon_{t+h}\mid\mathcal F_t]=0$（$h\ge1$），已知新息 $\varepsilon_{t-j}$（$j\ge0$）保持不变。
- 对未来观测取 $E[X_{t+h}\mid\mathcal F_t]=P_t(h)$（$h\ge1$），已知观测 $X_{t-j}$（$j\ge0$）取实际值；若 $q$ 初值未知，可由新息递推得到。

具体地，把模型写成
$$X_{t+h}=\sum_{i=1}^p\phi_iX_{t+h-i}+\varepsilon_{t+h}+\sum_{j=1}^q\theta_j\varepsilon_{t+h-j},$$
两边对 $\mathcal F_t$ 取条件期望即可逐项计算：$h=1$ 得 $P_t(1)=\sum_{i=1}^p\phi_iX_{t+1-i}+\sum_{j=1}^q\theta_j\varepsilon_{t+1-j}$；$h\ge2$ 时未来 $\varepsilon$ 项为零，历史上最后 $q$ 个新息仍贡献。以 AR(1) 为例：
$$P_t(h)=\phi^hX_t,\qquad e_t(h)=\sum_{j=0}^{h-1}\phi^j\varepsilon_{t+h-j},$$
$$\sigma_h^2=\operatorname{Var}(e_t(h))=\sigma^2\frac{1-\phi^{2h}}{1-\phi^2}.$$
MA(1)：$X_t=\varepsilon_t+\theta\varepsilon_{t-1}$，则 $P_t(1)=\theta\varepsilon_t$，$P_t(h)=0$（$h\ge2$）；误差：$e_t(1)=\varepsilon_{t+1}$，$\sigma_1^2=\sigma^2$；$e_t(2)=\varepsilon_{t+2}+\theta\varepsilon_{t+1}$，$\sigma_2^2=\sigma^2(1+\theta^2)$；$h\ge2$ 时 $\sigma_h^2=\gamma(0)=\sigma^2(1+\theta^2)$。

### 3. $\psi$ 权重表示与误差方差

由因果表示 $X_{t+h}=\sum_{j=0}^\infty\psi_j\varepsilon_{t+h-j}$，
$$P_t(h)=\sum_{j=h}^\infty\psi_j\varepsilon_{t+h-j},\qquad e_t(h)=\sum_{j=0}^{h-1}\psi_j\varepsilon_{t+h-j},$$
所以
$$\sigma_h^2=\sigma^2\sum_{j=0}^{h-1}\psi_j^2\ \uparrow\ \gamma(0)=\sigma^2\sum_{j=0}^\infty\psi_j^2.$$
预测误差方差随步长 $h$ 单调增加并收敛到序列方差 $\gamma(0)$；$\psi_j$ 的衰减速度决定预测何时"失效"（$\psi_j$ 快速衰减则短期预测有效，长期趋于均值）。在正态噪声下，
$$X_{t+h}\mid\mathcal F_t\sim N\big(P_t(h),\sigma_h^2\big),$$
故 $1-\alpha$ 预测区间为 $P_t(h)\pm z_{\alpha/2}\sigma_h$（例如 95% 用 $1.96$）。区间只反映新息冲击的不确定性，未计入参数估计误差与模型不确定性；实际区间通常应更宽。

预测是否有效还应做**样本外评估**：在训练段拟合模型，用滚动窗口或扩展窗口对随后各期做一步或多步预测，再以预测误差的均方根（RMSFE）、平均绝对误差（MAE）等指标比较模型。样本内拟合好并不代表样本外可靠，滚动评估能暴露过拟合与结构变化；若不同模型各有优劣，可考虑组合预测来降低模型选择风险。

### 4. 预测更新与差分反变换

**新息更新**：当新的观测 $X_{t+1}$ 到来、得到新息 $\varepsilon_{t+1}=X_{t+1}-P_t(1)$ 后，
$$P_{t+1}(h-1)=P_t(h)+\psi_{h-1}\varepsilon_{t+1}.$$
即旧预测加上"新息乘相应权重"的修正；这正是 Kalman 滤波/递归预测的标量形式。

**差分反变换**：若 $Y_t=(1-B)^dX_t$ 或 $Y_t=X_t-X_{t-1}$（随机游走型），对 $Y$ 的预测积分回 $X$。一阶差分时 $X_{t+h}=X_t+\sum_{j=1}^hY_{t+j}$，故
$$\hat X_t(h)=X_t+\sum_{j=1}^hP_t^Y(j).$$
若进一步含漂移 $\mu$，则加 $h\hat\mu$。随机游走（$Y_t$ 为白噪声 $\sigma^2$）给出 $P_t(h)=X_t$、误差方差 $h\sigma^2$，预测区间宽度随 $\sqrt h$ 增长，典型地体现"预测越远越不确定"。

### 5. 残差诊断

拟合模型后得到残差 $\hat\varepsilon_t$。理想情形下残差应近似白噪声、零均值、同方差、正态且无残余结构。常用检验：

1. **自相关检验**：$\hat\rho_{\hat\varepsilon}(h)$ 落在 $\pm1.96/\sqrt n$ 内；或 **Ljung–Box** 统计量
$$Q(m)=n(n+2)\sum_{h=1}^m\frac{\hat\rho_{\hat\varepsilon}(h)^2}{n-h}\ \xrightarrow{d}\ \chi^2_{m-p-q},$$
自由度减去已估参数 $p+q$（若含均值/漂移再减）。$Q(m)$ 大于临界值则拒绝"残差白噪声"。
2. **正态性**：直方图、Q–Q 图或 Jarque–Bera 检验；偏离正态主要影响区间与信息准则的可靠性。
3. **异方差/条件异方差**：残差平方自相关（Ljung–Box on $\hat\varepsilon_t^2$）或 ARCH-LM 检验。
4. **参数稳定性**：递归残差/CUSUM，或分样本估计比较。
5. **过度参数显著性**：新加参数的 $t$ 统计量、信息准则比较。

注意"未拒绝白噪声"只是"没有发现证据"，不等于模型正确；样本量不足、检验功效低时可能漏掉结构。

### 6. Box–Jenkins 流程

流程为：数据预处理（画图、去均值/差分、平稳化）→ 识别（ACF/PACF、信息准则初选 $(p,q)$）→ 估计（矩/CLS/ML，检查平稳可逆）→ 诊断（残差检验）→ 若不通过回到识别；通过后再做样本外预测评估与模型比较（AIC/BIC、滚动预测误差如 RMSFE/MAE）。模型只是对数据的近似，避免过度挖掘；参数的简约性、稳健性与业务可解释性同样重要。对非平稳序列先差分再建模，但需注意过度差分与单位根问题；对季节性可用 $\nabla_s$ 或季节 ARMA，预测后再按季节定义反季节变换回原尺度。若序列存在方差随时间增大的现象，可先做对数或 Box–Cox 变换，预测后再逆变换（注意逆变换的偏差修正）。

## 关键推导与直觉

1. **最优预测是条件期望**：平方损失下，误差正交分解中"预测偏离条件期望"的部分与"不可预测创新"部分正交，故 MSE 在预测等于条件期望时最小。几何上，条件期望是 $L^2$ 空间到 $\mathcal F_t$ 可测子空间的投影，残差与所有可测变量正交。
2. **AR(1) 预测误差的方差**：$X_{t+h}=\phi^hX_t+\sum_{j=0}^{h-1}\phi^j\varepsilon_{t+h-j}$。第一项在 $\mathcal F_t$ 已知，后 $h$ 个噪声独立于 $\mathcal F_t$，故预测误差就是该和，方差为 $\sigma^2\sum_{j=0}^{h-1}\phi^{2j}=\sigma^2(1-\phi^{2h})/(1-\phi^2)$。$h\to\infty$ 时趋于 $\sigma^2/(1-\phi^2)=\operatorname{Var}X_t$，即"长期预测退化为均值、误差达到序列本身的不确定性"。
3. **随机游走的预测区间**：$X_{t+h}=X_t+\sum_{j=1}^h\varepsilon_{t+j}$，点预测 $X_t$，误差方差 $h\sigma^2$。这揭示了"带单位根"的序列为何不能长期预测：不确定性按 $\sqrt h$ 扩张，与平稳 AR 的有限极限方差形成鲜明对照。

## 常见误区

- **"最优预测是最近观测值"** → 仅随机游走等特殊情形如此；一般 ARMA 的最优预测是条件期望，依赖整个历史与新息。
- **"步长越大预测区间越宽，且趋于无穷"** → 平稳 ARMA 的误差方差趋于 $\gamma(0)$（有限），区间宽度有上界；只有非平稳/单位根过程才无限增长。
- **"预测区间只需 $\pm1.96\sigma$"** → 要用对应步长的 $\sigma_h$，且未计参数误差；严格来说应使用 $t$ 分位或考虑模型不确定性。
- **"Ljung–Box 的自由度就是 $m$"** → 需扣除已估参数：$\chi^2_{m-p-q}$。
- **"残差白噪声检验通过就可确认模型正确"** → 这只说明没有检测到自相关；还须检查正态性、异方差、稳定性与样本外表现。
- **"差分后直接对原序列做预测"** → 需将差分预测积分回原水平（累加预测值），并正确传播误差。
- **"ARMA 模型可以无限期精确预测"** → 平稳模型长期预测趋于均值（或线性趋势），预测能力随时间衰减。

## 自查问题

1. 为什么最小均方误差预测是条件期望？其正交性意味着什么？→ 见习题 1、7。
2. AR(1) 与 MA(1) 的 $h$ 步预测与误差方差如何计算？→ 见习题 2、3。
3. 预测区间如何构造？随机游走为何区间宽度随 $\sqrt h$ 增长？→ 见习题 4、6。
4. Ljung–Box 统计量的公式与自由度是什么？→ 见习题 5。
5. 残差诊断应检查哪些方面？通过诊断意味着什么、不意味着什么？→ 见习题 8。
