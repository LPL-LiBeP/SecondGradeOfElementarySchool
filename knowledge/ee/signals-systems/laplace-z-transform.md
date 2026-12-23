---
id: ee/signals-systems/laplace-z-transform
title: 拉普拉斯变换与 Z 变换
subject: ee
course: 信号与系统
courseSlug: signals-systems
order: 4
difficulty: 4
prerequisites: [ee/signals-systems/lti-convolution, math/ode/constant-coefficient]
related: [ee/control-theory/models-block-diagrams]
tags: [拉普拉斯变换, 收敛域, Z变换, 系统函数, 零极点]
---

# 拉普拉斯变换与 Z 变换

## 定位

傅里叶变换分析的是频率轴 $s=j\omega$ 上的稳态行为，而拉普拉斯变换和 Z 变换把分析扩展到复平面 $s$、$z$，用收敛域（region of convergence, ROC）记录信号的增长方式，从而统一处理因果、反因果、不稳定信号以及带初始条件的系统。它们是连续与离散 LTI 系统分析、稳定性判据和滤波器设计的核心工具。

## 知识清单

- 双边与单边拉普拉斯变换的定义、收敛域
- 常用拉普拉斯变换对
- 拉普拉斯变换性质：时移、s 域平移、尺度、微分、积分、卷积、初值与终值定理
- 系统函数、零极点、因果性与稳定性判据
- Z 变换的定义、收敛域与常用变换对
- Z 变换性质：双边时移、尺度、卷积、初值与终值定理；单边时移的初始项
- 逆变换（部分分式）与收敛域的选择
- s 平面与 z 平面的映射关系

## 核心内容

### 拉普拉斯变换与收敛域

双边拉普拉斯变换定义为

$$X(s)=\int_{-\infty}^{\infty}x(t)e^{-st}dt,\qquad s=\sigma+j\omega.$$

使积分绝对收敛的 $\sigma$ 的集合称为收敛域，即 $\int|x(t)|e^{-\sigma t}dt<\infty$ 的集合。ROC 由 $\sigma$ 的允许范围给出，在 $s$ 平面上通常是右半平面、左半平面、竖直带或全平面；有理变换的 ROC 不包含任何极点。对不同类型信号：

- 时限且绝对可积的信号：ROC 为整个 $s$ 平面。
- 右边信号（某时刻之前为零）：ROC 是某竖直线右侧的半平面；对有理 $X(s)$ 是“最右极点右侧”。
- 左边信号：ROC 是最左极点左侧的半平面。
- 双边信号：ROC 是两条竖直线之间的带，可能为空；对有理变换位于两个相邻极点之间。

例如

$$e^{-at}u(t)\ \leftrightarrow\ \frac{1}{s+a},\quad \operatorname{Re}s>-a;\qquad -e^{-at}u(-t)\ \leftrightarrow\ \frac{1}{s+a},\quad \operatorname{Re}s<-a.$$

同一个代数表达式对应两个完全不同的信号，区别只在 ROC。常用变换对还有：$\delta(t)\leftrightarrow1$（全平面），$u(t)\leftrightarrow1/s$（$\operatorname{Re}s>0$），$t^nu(t)\leftrightarrow n!/s^{n+1}$（$\operatorname{Re}s>0$），$\cos\omega_0t\,u(t)\leftrightarrow s/(s^2+\omega_0^2)$ 与 $\sin\omega_0t\,u(t)\leftrightarrow\omega_0/(s^2+\omega_0^2)$（$\operatorname{Re}s>0$）。若 ROC 包含虚轴，则 $X(j\omega)=X(s)|_{s=j\omega}$，拉普拉斯变换退化为傅里叶变换。

单边拉普拉斯变换定义为 $X_u(s)=\int_{0^-}^{\infty}x(t)e^{-st}dt$，只记录 $t\ge0$ 的行为，适合解含初始条件的微分方程。此时导数不再只是乘 $s$：

$$x'(t)\leftrightarrow sX_u(s)-x(0^-),\qquad x''(t)\leftrightarrow s^2X_u(s)-sx(0^-)-x'(0^-).$$

### 拉普拉斯变换的性质

在相应积分收敛、极限存在的条件下：

- **线性**：$a x_1+b x_2\leftrightarrow aX_1+bX_2$，ROC 至少包含两者 ROC 的交。
- **双边时移**：$x(t-t_0)\leftrightarrow e^{-st_0}X(s)$，ROC 不变（可能差边界）。
- **s 域平移**：$e^{s_0t}x(t)\leftrightarrow X(s-s_0)$，ROC 平移 $\operatorname{Re}s_0$。
- **尺度**：$x(at)\leftrightarrow \frac{1}{|a|}X(s/a)$，$a\ne0$，ROC 相应缩放。
- **微分**：在适当光滑、可积条件下，$x'(t)\leftrightarrow sX(s)$（双边）；单边变换按上一节公式多出初始值项。
- **积分**：$\int_{-\infty}^{t}x(\tau)d\tau\leftrightarrow X(s)/s$（双边，ROC 还须满足收敛条件）。
- **卷积**：$x(t)*h(t)\leftrightarrow X(s)H(s)$，ROC 至少包含两者 ROC 的交。
- **初值定理**：对因果信号，若 $x(t)$ 在 $t=0$ 不含冲激，则 $x(0^+)=\lim_{s\to\infty}sX(s)$。
- **终值定理**：对因果信号，若 $x(t)$ 当 $t\to\infty$ 有极限（例如 $sX(s)$ 的极点全在左半开平面、至多在原点是单极点），则
$$\lim_{t\to\infty}x(t)=\lim_{s\to0}sX(s).$$

初值、终值定理都要求相应极限存在；不能对增长信号套用终值定理。

### 连续系统函数与稳定性

对零初始条件的 LTI 系统，$Y(s)=H(s)X(s)$，系统函数

$$H(s)=\frac{Y(s)}{X(s)}=\frac{\sum_{k=0}^{M}b_k s^k}{\sum_{k=0}^{N}a_k s^k}.$$

分子的根为零点，分母的根为极点。因为 $H(s)$ 是 $h(t)$ 的拉普拉斯变换，其 ROC 必须连同表达式一起给出。由冲激响应判别：

- $h(t)$ 因果 $\iff H(s)$ 的 ROC 是最右极点右侧。
- 系统 BIBO 稳定 $\iff$ $h$ 绝对可积 $\iff$ $H(s)$ 的 ROC 包含虚轴。
- 因此有理的**因果**系统同时因果且稳定，当且仅当全部极点满足 $\operatorname{Re}s<0$（严格位于左半开平面）。

例如 $H(s)=\frac{1}{s-1}$：若 ROC 为 $\operatorname{Re}s>1$，则 $h(t)=e^{t}u(t)$，因果但不稳定；若 ROC 为 $\operatorname{Re}s<1$，则 $h(t)=-e^{t}u(-t)$，非因果但稳定。只写 $1/(s-1)$ 而不指定 ROC 无法回答稳定性问题。若极点在虚轴上（如 $1/(s^2+1)$，极点为 $\pm j$），则冲激响应含不衰减的正弦或常数，系统不是 BIBO 稳定的。

### Z 变换与收敛域

Z 变换定义为

$$X(z)=\sum_{n=-\infty}^{\infty}x[n]z^{-n},$$

令 $z=re^{j\Omega}$，绝对收敛要求 $\sum|x[n]|r^{-n}<\infty$。ROC 是 $z$ 平面上的圆环（或圆外、圆内、全平面），不包含极点。常见变换对：

- $\delta[n]\leftrightarrow1$，全平面。
- $a^nu[n]\leftrightarrow \dfrac{1}{1-az^{-1}}=\dfrac{z}{z-a}$，$|z|>|a|$。
- $-a^nu[-n-1]\leftrightarrow \dfrac{1}{1-az^{-1}}$，$|z|<|a|$。
- $u[n]\leftrightarrow \dfrac{1}{1-z^{-1}}$，$|z|>1$。
- $na^nu[n]\leftrightarrow \dfrac{az^{-1}}{(1-az^{-1})^2}$，$|z|>|a|$。

右侧序列（$n<n_0$ 时为零）的 ROC 在最外极点之外；左侧序列的 ROC 在最内极点之内；双边序列的 ROC 是两者之间的圆环；时限序列的 ROC 为全 $z$ 平面，至多除去 $z=0$ 和/或 $z=\infty$。Z 变换与拉普拉斯变换的关系来自采样映射 $z=e^{sT}$：$s$ 左半平面对应单位圆内，虚轴对应单位圆，但该映射是多对一的。

### Z 变换的性质与单边变换

在相应级数收敛的条件下：

- **线性**。
- **双边时移**：$x[n-n_0]\leftrightarrow z^{-n_0}X(z)$，ROC 不变（可能除去 0 或 $\infty$）。
- **尺度**：$a^nx[n]\leftrightarrow X(z/a)$，ROC 的半径乘以 $|a|$。
- **卷积**：$x[n]*h[n]\leftrightarrow X(z)H(z)$，ROC 至少包含两者 ROC 的交。
- **时间反转**：$x[-n]\leftrightarrow X(1/z)$，ROC 取倒数。
- **z 域微分**：$nx[n]\leftrightarrow -z\dfrac{dX(z)}{dz}$。
- **初值定理**：对因果序列，$x[0]=\lim_{z\to\infty}X(z)$。
- **终值定理**：对因果序列，若 $x[n]$ 当 $n\to\infty$ 有极限（例如 $(1-z^{-1})X(z)$ 的极点全在单位圆内），则
$$\lim_{n\to\infty}x[n]=\lim_{z\to1}(1-z^{-1})X(z).$$

单边 Z 变换 $X_u(z)=\sum_{n=0}^{\infty}x[n]z^{-n}$ 用于含初始条件的差分方程，时移时必须加入初始项：

$$x[n-1]\leftrightarrow z^{-1}X_u(z)+x[-1],\qquad x[n-2]\leftrightarrow z^{-2}X_u(z)+z^{-1}x[-1]+x[-2],$$

$$x[n+1]\leftrightarrow zX_u(z)-zx[0].$$

例如 $y[n]-0.5y[n-1]=0$、$y[-1]=1$，单边变换得 $Y(z)-0.5[z^{-1}Y(z)+y[-1]]=0$，故 $Y(z)=0.5/(1-0.5z^{-1})$（$|z|>0.5$），反变换得 $y[n]=0.5^{n+1}u[n]$。零输入响应的初值完全包含在 $y[-1]$ 造成的附加项里，这正是单边变换比双边变换多出来的信息。

### 离散系统函数与稳定性

零初始条件下，$H(z)=Y(z)/X(z)$。对常系数差分方程

$$\sum_{k=0}^{N}a_ky[n-k]=\sum_{k=0}^{M}b_kx[n-k]$$

有 $H(z)=\dfrac{\sum_{k=0}^{M}b_kz^{-k}}{\sum_{k=0}^{N}a_kz^{-k}}$。系统 BIBO 稳定当且仅当 $\sum_n|h[n]|<\infty$，等价于 $H(z)$ 的 ROC 包含单位圆 $|z|=1$。对有理的因果系统，ROC 在最外极点之外，因此同时因果且稳定当且仅当所有极点严格满足 $|z|<1$。例如 $H(z)=1/(1-0.5z^{-1})$ 在 $|z|>0.5$ 时因果稳定；同一表达式的另一 ROC $|z|<0.5$ 对应 $h[n]=-0.5^nu[-n-1]$，它也是稳定的，但非因果。

### 逆变换与两种变换的关系

拉普拉斯逆变换通常用部分分式：把 $X(s)$ 展开成一阶或重极点项，再根据 ROC 决定每一项取右边还是左边。例如 $1/(s+2)$ 在 $\operatorname{Re}s>-2$ 时对应 $e^{-2t}u(t)$，在 $\operatorname{Re}s<-2$ 时对应 $-e^{-2t}u(-t)$。若有假分式部分，应先做多项式除法，它对应 $\delta$ 及其导数。

Z 逆变换同样用部分分式（可按 $z$ 或 $z^{-1}$ 展开）结合 ROC；一阶项 $z/(z-a)$ 在 $|z|>|a|$ 时给出 $a^nu[n]$，在 $|z|<|a|$ 时给出 $-a^nu[-n-1]$。重极点会带来 $n$、$n^2$ 等多因子项。

两变换的关系有两条常用途径。其一是采样映射 $z=e^{sT}$：它把 $s$ 左半平面映入 $z$ 单位圆内，但多对一，会产生混叠。其二是双线性变换

$$s=\frac{2}{T}\frac{1-z^{-1}}{1+z^{-1}},$$

它把 $s$ 左半平面对应到单位圆内、虚轴对应到单位圆，且是一一对应；代价是频率轴非线性映射 $\Omega=\frac{2}{T}\tan(\omega/2)$（$\Omega$ 为模拟角频率，$\omega$ 为数字角频率）。这两条关系将在滤波器设计节点中用到。

## 关键推导与直觉

1. **ROC 决定逆变换**。同一 $X(s)=1/(s+1)$ 有两种合法选择：$\operatorname{Re}s>-1$ 时积分 $\int_0^\infty e^{-t}e^{-st}dt$ 收敛，得到 $e^{-t}u(t)$；$\operatorname{Re}s<-1$ 时 $\int_{-\infty}^0-e^{-t}e^{-st}dt$ 收敛，得到 $-e^{-t}u(-t)$。ROC 不是附加说明，而是变换的一部分。
2. **因果与稳定在复平面上的含义**。因果对应 $h$ 右边，因而 ROC 在最右极点右侧；稳定对应 $\int|h|dt<\infty$，即 $H(s)$ 在 $s=j\omega$ 处绝对收敛，因而虚轴在 ROC 内。两者同时成立，虚轴必须夹在最右极点左侧，所以所有极点在左半开平面。
3. **终值定理为什么有条件**。$sX(s)$ 的极点若落在右半平面，$x(t)$ 含增长模态，$t\to\infty$ 的极限不存在，但 $\lim_{s\to0}sX(s)$ 仍可能算出一个数，造成“假终值”。例如 $X(s)=1/(s-1)$，$\lim_{s\to0}sX(s)=0$，而 $x(t)=e^tu(t)$ 发散。因此必须先检查极限存在或极点位置条件。

## 常见误区

1. “写出 $X(s)$ 的表达式就能直接查表反变换” → 必须同时指定 ROC；同一表达式在不同 ROC 下对应右边、左边或双边信号。
2. “极点都在左半平面就稳定” → 对因果系统成立；一般系统要看 ROC 是否包含虚轴。$1/(s-1)$ 取 $\operatorname{Re}s<1$ 时非因果但稳定。
3. “Z 变换的 ROC 是 $|z|>1$ 就稳定” → 稳定是单位圆包含在 ROC 中；对因果系统还要求所有极点在单位圆内。ROC 与极点位置要一起看。
4. “终值定理无条件适用” → 极限不存在或 $sX(s)$ 有右半平面极点时会得到错误结果；必须先验证条件。
5. “单边变换和双边变换的时移性质相同” → 单边变换对 $x[n-1]$ 产生 $z^{-1}X(z)+x[-1]$，微分也产生初始值项；忽略它们会漏掉零输入响应。

## 自查问题

1. 为什么同一个 $1/(s+a)$ 会对应因果、反因果两个不同的时域信号？ROC 在这里起什么作用？（见习题 `ee/signals-systems/laplace-z-transform#1`、`#2`）
2. 怎样由 $H(s)$ 的极点和 ROC 判断因果性与 BIBO 稳定性？离散情形有什么对应判据？（见习题 `#3`）
3. 双边 Z 变换的 ROC 如何由序列的支撑范围确定？为什么收敛域不能包含极点？（见习题 `#4`）
4. 对有理的因果离散系统，为什么“稳定”等价于极点全部严格位于单位圆内？（见习题 `#5`）
5. 对有理的因果离散系统，为什么稳定等价于极点全部严格位于单位圆内？这一判据为什么不能直接套用到非因果系统？（见习题 `#5`）
