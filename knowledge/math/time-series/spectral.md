---
id: math/time-series/spectral
title: 谱分析与状态空间初步
subject: math
course: 时间序列分析
courseSlug: time-series
order: 5
difficulty: 4
prerequisites: [math/time-series/arma]
related: [math/analysis/fourier-series]
tags: [谱密度, 周期图, 状态空间, Kalman滤波]
---

# 谱分析与状态空间初步

## 定位

谱分析把平稳序列看成不同频率正弦成分的叠加，从频域刻画自协方差与线性滤波；状态空间模型则用隐状态递推描述动态系统，用 Kalman 滤波统一处理预测、似然与平滑。两者是现代时间序列的两大工具：前者与 ARMA 的频域表示、季节性与滤波设计相连，后者覆盖局部水平模型、ARMA 的状态空间实现及非平稳/时变扩展。

## 知识清单

- 谱密度与自协方差的傅里叶对
- 谱表示定理与正交增量
- 白噪声、AR、MA、ARMA 的谱密度
- 线性滤波与频率响应
- 周期图：定义、渐近性质与不一致性
- 谱估计：平滑、分段平均、加窗、分辨率与泄漏
- 差分与季节差分的频率响应
- 状态空间模型与状态转移、观测方程
- 局部水平模型、ARMA 的状态空间实现
- Kalman 滤波的预测/更新公式、似然与平滑初步

## 核心内容

### 1. 谱密度与谱表示

设 $\{X_t\}$ 零均值宽平稳，$\sum_{h=-\infty}^{\infty}|\gamma(h)|<\infty$。定义**谱密度**（spectral density）
$$f(\omega)=\frac{1}{2\pi}\sum_{h=-\infty}^{\infty}\gamma(h)e^{-ih\omega},\qquad \omega\in[-\pi,\pi].$$
则 $f(\omega)\ge0$、$f(\omega)=f(-\omega)$（实过程），且由傅里叶反演
$$\gamma(h)=\int_{-\pi}^{\pi}e^{ih\omega}f(\omega)\,d\omega,\qquad \gamma(0)=\int_{-\pi}^{\pi}f(\omega)\,d\omega.$$
$f(\omega)d\omega$ 可解释为频率在 $[\omega,\omega+d\omega]$ 内的方差贡献。**谱表示定理**：存在 $[-\pi,\pi]$ 上正交增量过程 $Z(\omega)$（$\operatorname{Var}(dZ(\omega))=f(\omega)d\omega$），使
$$X_t=\int_{-\pi}^{\pi}e^{it\omega}\,dZ(\omega);$$
$X_t$ 是不同频率分量 $e^{it\omega}$ 的随机叠加，正交性保证不同频率不相关。

### 2. 常见模型的谱密度

由 $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$ 及 $\Psi(e^{-i\omega})=\sum_j\psi_je^{-ij\omega}$ 得
$$f(\omega)=\frac{\sigma^2}{2\pi}\big|\Psi(e^{-i\omega})\big|^2.$$
因此：

- **白噪声**：$f(\omega)=\sigma^2/(2\pi)$，平坦谱。
- **MA(1)**：$f(\omega)=\frac{\sigma^2}{2\pi}|1+\theta e^{-i\omega}|^2=\frac{\sigma^2}{2\pi}(1+\theta^2+2\theta\cos\omega)$。
- **AR(1)**：$f(\omega)=\frac{\sigma^2}{2\pi}\frac{1}{|1-\phi e^{-i\omega}|^2}=\frac{\sigma^2}{2\pi(1+\phi^2-2\phi\cos\omega)}$。
- **ARMA($p,q$)**：$f(\omega)=\frac{\sigma^2}{2\pi}\frac{|\Theta(e^{-i\omega})|^2}{|\Phi(e^{-i\omega})|^2}$，是 $\cos\omega$ 的有理函数。

积分验证：对 AR(1)，利用 $\int_{-\pi}^{\pi}\frac{d\omega}{a-b\cos\omega}=\frac{2\pi}{\sqrt{a^2-b^2}}$（$a>|b|$）。这里 $a=1+\phi^2$、$b=2\phi$，$\sqrt{a^2-b^2}=1-\phi^2$，故
$$\gamma(0)=\frac{\sigma^2}{2\pi}\cdot\frac{2\pi}{1-\phi^2}=\frac{\sigma^2}{1-\phi^2},$$
与 Yule–Walker 结果一致。$\phi>0$ 时谱在 $\omega=0$ 附近高（低频主导、强持续性）；$\phi<0$ 时谱在 $\omega=\pi$ 附近高（高频/交替）。

### 3. 线性滤波

若 $Y_t=\sum_{j=-\infty}^{\infty}c_jX_{t-j}$，则
$$f_Y(\omega)=|C(e^{-i\omega})|^2f_X(\omega),\qquad C(e^{-i\omega})=\sum_jc_je^{-ij\omega}.$$
$|C(e^{-i\omega})|$ 是滤波器的增益：低频通过而高频衰减称低通，反之高通。差分 $\nabla X_t=X_t-X_{t-1}$ 对应 $C(B)=1-B$，增益平方 $|1-e^{-i\omega}|^2=2(1-\cos\omega)$，在 $\omega=0$ 为零、在 $\omega=\pi$ 为 $4$，故差分是**高通滤波**，会放大高频噪声；季节差分 $1-B^s$ 在频率 $2\pi k/s$ 处衰减，用于消除季节成分。

### 4. 周期图与谱估计

对观测 $X_1,\dots,X_n$（去均值），**周期图**
$$I_n(\omega)=\frac{1}{2\pi n}\Big|\sum_{t=1}^nX_te^{-it\omega}\Big|^2,\qquad \omega\in[-\pi,\pi].$$
可证明 $E I_n(\omega)\to f(\omega)$（一致渐近无偏，在 $\omega\ne0$ 处），但
$$\operatorname{Var}(I_n(\omega))\approx f(\omega)^2$$
不随 $n$ 减小（对高斯白噪声，$I_n(\omega_j)/f(\omega_j)$ 渐近为独立 $\mathrm{Exp}(1)$ 变量）。因此周期图**不一致**：它不收敛到真实谱。补救办法是**平滑/平均**：把相邻频率上的周期图平均（滞后窗估计），或把数据分段分别算周期图再平均（分段平均/Welch 法），或对自协方差加窗（Blackman–Tukey）。这带来**偏差–方差权衡**：窗口越宽（平均越多），方差越小但频率分辨率越低。

基本频率 $\omega_k=2\pi k/n$，频率分辨率约 $\Delta\omega=2\pi/n\approx1/n$（周期单位）。**补零**（zero-padding）只是在频域插值、加密网格，不增加信息，不能真正提高分辨率；真正的分辨率由样本长度决定。加窗（如 Hann 窗）可减少频谱泄漏：矩形窗旁瓣高，泄露会污染弱频率处的谱估计，但加窗会加宽主瓣（降低分辨率）。

### 5. 状态空间模型

**线性高斯状态空间模型**：
$$Y_t=Z_t\alpha_t+\varepsilon_t,\qquad \varepsilon_t\sim N(0,H_t),$$
$$\alpha_{t+1}=T_t\alpha_t+R_t\eta_t,\qquad \eta_t\sim N(0,Q_t),$$
其中 $\alpha_t$ 为 $m$ 维隐状态，$\varepsilon_t$ 为观测噪声，$\eta_t$ 为状态扰动，三者相互独立（初始状态 $\alpha_1\sim N(a_1,P_1)$）。状态空间形式灵活：可表示 ARMA、局部水平/趋势、季节、时变参数等。

**局部水平模型**（local level model）：$Y_t=\alpha_t+\varepsilon_t$，$\alpha_{t+1}=\alpha_t+\eta_t$，其中 $\varepsilon_t\sim N(0,H)$、$\eta_t\sim N(0,Q)$。它是随机游走加观测噪声，$\alpha_t$ 为不可观测的"水平"。
**ARMA($p,q$) 的状态空间实现**（Harvey 形式）：取 $\alpha_t=(X_t,\dots,X_{t-p+1})^\top$ 的伴随矩阵形式，可实现状态转移 $T$ 由 AR 系数组成，观测方程取相应的线性组合；MA 项可并入状态或观测噪声（需处理噪声相关性）。

### 6. Kalman 滤波

记 $a_t=E[\alpha_t\mid Y_1,\dots,Y_{t-1}]$、$P_t=\operatorname{Var}(\alpha_t\mid Y_1,\dots,Y_{t-1})$ 为**预测**（先验）；$a_{t|t},P_{t|t}$ 为包含 $Y_t$ 后的**滤波**（后验）。给定 $a_t,P_t$ 时：

- 预测观测：$\hat Y_t=Z_ta_t$，预测误差 $v_t=Y_t-Z_ta_t$，其方差 $F_t=Z_tP_tZ_t^\top+H_t$（新息 $v_t$ 与 $F_t$）。
- 滤波更新：
$$K_t=P_tZ_t^\top F_t^{-1},$$
$$a_{t|t}=a_t+K_tv_t,\qquad P_{t|t}=P_t-K_tF_tK_t^\top=P_t-P_tZ_t^\top F_t^{-1}Z_tP_t.$$
也常写作 $P_{t|t}=(I-K_tZ_t)P_t$。
- 状态预测：
$$a_{t+1}=T_ta_{t|t},\qquad P_{t+1}=T_tP_{t|t}T_t^\top+R_tQ_tR_t^\top.$$
初始 $a_1,P_1$ 给定（扩散初值用于非平稳）。增益 $K_t$ 的直观含义：在"模型先验"与"观测新息"之间按方差加权；观测噪声 $H_t$ 大或先验方差 $P_t$ 小，则增益小，更相信预测。

Kalman 滤波给出预测误差分解，从而得到**似然**：
$$\log L=-\frac12\sum_{t=1}^n\Big(\log|F_t|+v_t^\top F_t^{-1}v_t\Big)+C$$
（忽略常数），可用于参数的极大似然估计（ML），并与新息算法一致。**平滑**（smoothing）利用全部样本估计 $\alpha_t\mid Y_1,\dots,Y_n$，常用 RTS 平滑器；滤波是"实时"估计，预测是"外推"估计，平滑是"事后"估计。

## 关键推导与直觉

1. **为什么谱表示与协方差对偶**：$\gamma(h)=\int e^{ih\omega}f(\omega)d\omega$ 说明 $f$ 是 $\gamma$ 的傅里叶变换；白噪声 $\gamma(h)=\sigma^2\delta_{h0}$ 的变换为常数谱。对 AR(1)，$X_t=\phi X_{t-1}+\varepsilon_t$ 在频域上是 $X$ 的谱乘 $|1-\phi e^{-i\omega}|^2$ 后等于噪声谱，即 $f_X=f_\varepsilon/|1-\phi e^{-i\omega}|^2$，解释了传递函数形式。
2. **周期图为何不一致**：$\hat\gamma(h)$ 在 $h$ 增大时样本量 $n-h$ 减少、方差增大；把 $n$ 个样本直接做成 $I_n(\omega)$，每个频率只用了极少的"自由度"（相当于 2 个）。平均 $m$ 个频率点的周期图相当于增加自由度、把方差从 $f^2$ 降到约 $f^2/m$，代价是偏差与分辨率受损。
3. **Kalman 更新来自正态条件公式**：设 $(\alpha_t,Y_t)$ 在给定 $Y_1,\dots,Y_{t-1}$ 下联合正态，$\operatorname{Cov}(\alpha_t,Y_t)=P_tZ_t^\top$、$\operatorname{Var}(Y_t)=F_t$。条件期望公式给出 $E[\alpha_t\mid Y_1,\dots,Y_t]=a_t+K_t(Y_t-Z_ta_t)$，条件协方差公式给出 $P_t-P_tZ_t^\top F_t^{-1}Z_tP_t$。所以 Kalman 更新本质上就是多元正态的条件分布公式，$K_t$ 是回归系数。
4. **滤波的谱影响**：$f_Y(\omega)=|C(e^{-i\omega})|^2f_X(\omega)$ 来自对 $Y_t=\sum c_jX_{t-j}$ 的自协方差做双重求和并整理为频域乘积；它说明线性滤波在频域上逐频率相乘，设计滤波器就是设计频率响应。

## 常见误区

- **"谱密度可以在任意频率取负值"** → 谱密度非负（$f\ge0$）；它对应自协方差非负定。由样本算出的周期图也非负。
- **"周期图是谱密度的相合估计"** → 它渐近无偏但不一致，方差约为 $f^2$ 不趋于 0，必须平滑/平均/加窗。
- **"补零可以提高谱分辨率"** → 只能加密频率网格、改善绘图插值；真实分辨率由观测长度 $n$ 决定。
- **"差分不会影响谱形状"** → 差分是高通滤波，乘上 $|1-e^{-i\omega}|^2$，显著改变谱，特别是放大高频噪声。
- **"周期图方差大是因为数据不够平稳"** → 即使严格白噪声，周期图也不一致；这是谱估计的固有随机性。
- **"Kalman 滤波的增益越大越好"** → 增益由先验/观测噪声的相对大小决定；它最小化条件均方误差，盲目调大反而放大观测噪声。
- **"状态空间模型只能处理线性高斯问题"** → 状态空间是建模框架，Kalman 滤波依赖线性高斯；粒子滤波、EKF/UKF 等可处理非线性非高斯。
- **"平滑与滤波是同一回事"** → 滤波用截至当前的信息，平滑用全部样本；平滑更精确但不可实时。

## 自查问题

1. 谱密度与自协方差是什么关系？白噪声的谱为什么是常数？→ 见习题 1。
2. MA(1) 与 AR(1) 的谱密度如何计算？它们分别在什么频率处取最大值？→ 见习题 2、3。
3. 周期图为什么是不一致的？平滑/加窗/分段平均如何缓解？→ 见习题 4、8。
4. 差分在频域对应什么？为什么它会放大高频噪声？→ 见习题 5。
5. 局部水平模型的 Kalman 滤波一步更新如何计算？→ 见习题 6。
