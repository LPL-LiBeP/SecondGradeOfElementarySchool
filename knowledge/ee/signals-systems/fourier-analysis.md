---
id: ee/signals-systems/fourier-analysis
title: 傅里叶级数与傅里叶变换
subject: ee
course: 信号与系统
courseSlug: signals-systems
order: 3
difficulty: 3
prerequisites: [ee/signals-systems/lti-convolution, math/analysis/fourier-series]
related: [ee/circuit-analysis/frequency-response]
tags: [傅里叶级数, 傅里叶变换, 频谱, 帕塞瓦尔定理, 调制]
---

# 傅里叶级数与傅里叶变换

## 定位

傅里叶分析把信号分解为不同频率的复指数（正弦）的加权和，是频域方法的基石。它承接 LTI 卷积，给出周期信号的傅里叶级数与非周期信号的傅里叶变换，解释频谱、滤波、调制与采样；后续的拉普拉斯/Z 变换都可看作它的推广。

## 知识清单

- 周期信号与复指数傅里叶级数；三角形式
- 狄利克雷（Dirichlet）条件、级数收敛性与跳变点
- 傅里叶级数的性质与 Parseval 等式
- 傅里叶变换定义、绝对可积收敛条件与常用变换对
- 傅里叶变换性质：时移、频移、尺度、微分、卷积、对偶、Parseval
- 实信号频谱的共轭对称性
- 频率响应、无失真传输条件与带宽

## 核心内容

### 周期信号与傅里叶级数

设 $x(t)$ 是以 $T$ 为周期的信号，基波角频率 $\omega_0=2\pi/T$。若在一个周期内满足狄利克雷条件：绝对可积、只有有限个极大极小点和有限个第一类间断点，则其傅里叶级数收敛，并可写成复指数形式

$$x(t)=\sum_{k=-\infty}^{\infty}a_k e^{jk\omega_0 t},\qquad a_k=\frac1T\int_{T}x(t)e^{-jk\omega_0 t}dt.$$

推导依据是复指数在一个周期上的正交性：

$$\frac1T\int_{T}e^{j(k-m)\omega_0t}dt=\delta[k-m],$$

其中 $\delta[k-m]$ 是离散冲激（$k=m$ 时为 1，否则为 0）。因此 $a_k$ 就是 $x(t)$ 在 $k$ 次谐波上的投影系数。实信号的系数满足 $a_{-k}=a_k^*$，于是可化为三角形式

$$x(t)=a_0+\sum_{k=1}^{\infty}2|a_k|\cos(k\omega_0t+\angle a_k),$$

其中 $a_0$ 是信号的平均值（直流分量）。在连续点级数收敛于 $x(t)$；在跳变点 $t_0$ 收敛于左右极限的平均值 $\frac12[x(t_0^+)+x(t_0^-)]$，而不是 $x(t_0)$ 本身。用有限项截断时，跳变附近会出现过冲，项数增加只能把过冲挤向跳变点而不能消除，这就是吉布斯（Gibbs）现象。

### 傅里叶级数的性质

在相应级数收敛、可逐项操作的条件下：

- **线性**：系数直接相加。
- **时移**：$x(t-t_0)$ 的系数为 $a_k e^{-jk\omega_0t_0}$，只改变相位。
- **频移（调制）**：乘以 $e^{jM\omega_0t}$ 后系数变为 $a_{k-M}$，即谐波序号整体搬移 $M$。
- **微分**：$x'(t)$ 的系数为 $jk\omega_0a_k$（要求 $x$ 连续、$x'$ 分段光滑等）。
- **对称性**：实偶信号的 $a_k$ 为实偶序列；实奇信号的 $a_k$ 为纯虚奇序列。
- **Parseval 等式**：周期信号的平均功率等于各次谐波功率之和，
$$\frac1T\int_{T}|x(t)|^2dt=\sum_{k=-\infty}^{\infty}|a_k|^2.$$

### 傅里叶变换

对非周期信号，令周期趋于无穷，级数变为积分，得到傅里叶变换

$$X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt,\qquad x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega.$$

**存在条件**：若 $\int_{-\infty}^{\infty}|x(t)|dt<\infty$（绝对可积），则 $X(j\omega)$ 存在，且连续、有界，并在 $|\omega|\to\infty$ 时趋于零。这是普通积分意义下的充分条件，不是必要条件：平方可积信号可以在均方意义下定义变换；周期信号、常数信号则需要借助冲激函数，在广义函数意义下讨论。例如 $1\leftrightarrow2\pi\delta(\omega)$，$e^{j\omega_0t}\leftrightarrow2\pi\delta(\omega-\omega_0)$，$\cos\omega_0t\leftrightarrow\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$。

常用变换对（均默认可积情形下）：

- $\delta(t)\leftrightarrow1$。
- $e^{-at}u(t)\ (a>0)\leftrightarrow \dfrac{1}{a+j\omega}$。
- $e^{-a|t|}\ (a>0)\leftrightarrow \dfrac{2a}{a^2+\omega^2}$。
- $u(t)\leftrightarrow \pi\delta(\omega)+\dfrac{1}{j\omega}$（广义意义）。
- 宽为 $T$、幅度为 1 的中心矩形脉冲 $x(t)=1\ (|t|<T/2)$ 的变换为 $\dfrac{2\sin(\omega T/2)}{\omega}$，零点在 $\omega=2\pi k/T$。

$|X(j\omega)|$ 称幅度谱，$\angle X(j\omega)$ 称相位谱。任何实信号都满足共轭对称 $X(-j\omega)=X^*(j\omega)$，因而幅度谱是偶函数、相位谱是奇函数；负频率的功率与正频率对称，并不表示存在“负频率的物理信号”。

### 傅里叶变换的性质

在积分、极限有意义的条件下：

- **线性**：$a x_1+b x_2\leftrightarrow aX_1+bX_2$。
- **时移**：$x(t-t_0)\leftrightarrow e^{-j\omega t_0}X(j\omega)$。
- **频移**：$e^{j\omega_0t}x(t)\leftrightarrow X(j(\omega-\omega_0))$。
- **尺度**：$x(at)\leftrightarrow \dfrac{1}{|a|}X\!\left(\dfrac{j\omega}{a}\right)$，$a\ne0$。
- **时间反转**：$x(-t)\leftrightarrow X(-j\omega)$。
- **微分**：$\dfrac{dx(t)}{dt}\leftrightarrow j\omega X(j\omega)$（要求导数存在且相应积分收敛；广义意义下也成立）。
- **卷积**：若 $x,h$ 的变换存在且卷积收敛，则 $x(t)*h(t)\leftrightarrow X(j\omega)H(j\omega)$。
- **乘积**：$x(t)h(t)\leftrightarrow \dfrac{1}{2\pi}\int_{-\infty}^{\infty}X(j\theta)H(j(\omega-\theta))d\theta$。
- **对偶**：若 $x(t)\leftrightarrow X(j\omega)$ 且两端变换均存在，则 $X(jt)\leftrightarrow2\pi x(-\omega)$。
- **Parseval 等式**：对有限能量信号，$\int|x(t)|^2dt=\dfrac{1}{2\pi}\int|X(j\omega)|^2d\omega$。

这些性质把时域的平移、伸缩、求导、卷积变成频域的乘相位因子、反向缩放、乘 $j\omega$、相乘，因而“在频域分析 LTI 系统”几乎总是比直接在时域解卷积容易。

### 频率响应与无失真传输

对 LTI 系统，若 $h(t)$ 绝对可积，定义频率响应

$$H(j\omega)=\int_{-\infty}^{\infty}h(t)e^{-j\omega t}dt,$$

则零状态响应满足 $Y(j\omega)=X(j\omega)H(j\omega)$，即 $y=x*h$。复指数 $e^{j\omega t}$ 是 LTI 系统的特征函数：输入 $e^{j\omega t}$，输出为 $H(j\omega)e^{j\omega t}$，所以 $|H(j\omega)|$ 是该频率的幅度增益，$\angle H(j\omega)$ 是相移。

若要求输出只是输入延迟并缩放，即 $y(t)=Kx(t-t_0)$（$K$ 为非零实常数），则要求

$$H(j\omega)=Ke^{-j\omega t_0},$$

即全部频率上幅度增益为常数、相位是 $\omega$ 的线性函数。只要信号所占频带内满足这两个条件，就称为无幅度失真、无相位失真；$\tau_g(\omega)=-\frac{d}{d\omega}\angle H(j\omega)$ 称为群延迟，恒定群延迟对应线性相位。若 $|H|$ 随频率变化会产生幅度失真，若相位非线性会产生相位失真（不同频率分量的相对延迟不同）。

### 带宽与时间—频带权衡

由尺度性质可见：信号在时域压缩（$a>1$）会使频谱展宽并降低幅度；时域展宽则频谱变窄。因此一个非零信号不可能既严格时限又严格带限：矩形脉冲的频谱延伸到无穷（只是随频率衰减），理想低通滤波器的冲激响应则拖着无限长的尾巴。工程上所说的带宽常取半功率点（$-3$ dB）、第一零点或包含指定能量比例的频率范围，使用时要说明定义。

## 关键推导与直觉

1. **级数系数是投影**。把展开式两边乘以 $e^{-jm\omega_0t}$ 并在一个周期上积分，利用正交性，只有 $k=m$ 项留下，于是得到 $a_m=\frac1T\int_T x(t)e^{-jm\omega_0t}dt$。这也解释了为什么复指数是 LTI 系统的特征函数：$e^{j\omega t}$ 通过系统后仍是指数，只被乘以 $H(j\omega)$。
2. **卷积定理**。$Y(j\omega)=\int[\int x(\tau)h(t-\tau)d\tau]e^{-j\omega t}dt$。在绝对可积等条件下交换积分次序，令 $u=t-\tau$，得 $Y=X\cdot H$。频域把卷积化为乘法，这是 LTI 系统“逐个频率处理”的本质。
3. **矩形脉冲的频谱**。$\int_{-T/2}^{T/2}e^{-j\omega t}dt=\frac{2\sin(\omega T/2)}{\omega}$。时限信号必然占用无限宽频带；$T$ 越小，主瓣越宽。把这一事实与尺度性质一起看，就得到“时宽×带宽近似受限”的直觉。

## 常见误区

1. “所有信号都有普通积分意义下的傅里叶变换” → 绝对可积只是充分条件；常数、周期信号需要冲激，增长信号甚至不存在广义变换。
2. “时移会改变幅度谱” → 时移只乘 $e^{-j\omega t_0}$，幅度谱不变，相位谱改变。
3. “乘以 $\cos\omega_0t$ 后频谱形状不变” → 调制产生位于 $\pm\omega_0$ 的两个半幅度副本；原频谱被搬移、镜像并在幅度上减半。
4. “实信号的频谱是实偶函数” → 实信号满足共轭对称；幅度偶、相位奇。只有实偶信号的变换才是实偶函数。
5. “只要幅度增益恒定就无失真” → 无失真还需要线性相位（恒定群延迟）；反之带限信号在带内满足这两个条件即可。

## 自查问题

1. 傅里叶级数系数为什么是投影？狄利克雷条件保证了什么？间断点处级数收敛到什么值？（见习题 `ee/signals-systems/fourier-analysis#1`）
2. 时移、频移、尺度变换分别使频谱发生什么变化？$x(2t-1)$ 的频谱如何写出？（见习题 `#2`）
3. 实信号的幅度谱和相位谱各有什么对称性？如何用 Parseval 等式计算能量？（见习题 `#3`）
4. 无失真传输对 $H(j\omega)$ 有什么要求？给定一个 $H$ 如何判断？（见习题 `#4`）
5. 卷积定理的推导用到什么条件？它对 LTI 系统分析有什么意义？（见习题 `#5`）
