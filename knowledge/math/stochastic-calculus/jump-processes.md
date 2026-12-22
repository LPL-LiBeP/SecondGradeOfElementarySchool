---
id: math/stochastic-calculus/jump-processes
title: 跳跃过程与 Lévy 过程
subject: math
course: 随机分析
courseSlug: stochastic-calculus
order: 6
difficulty: 5
prerequisites: [math/stochastic-calculus/ito-integral, math/stochastic-calculus/continuous-martingales]
related: []
tags: [Lévy过程, 泊松随机测度, 跳跃, 补偿]
---

# 跳跃过程与 Lévy 过程

## 定位

前几个节点把随机积分与 Itô 公式建立在连续半鞅上，核心代表是 Brownian 运动。然而违约、保险理赔、排队与高频交易中的数据往往在随机时刻发生跳跃。Lévy 过程是“具有独立平稳增量的跳跃过程”，是 Brownian 运动最自然的推广；本节点给出 Poisson 随机测度、补偿、Lévy–Khintchine 公式、Lévy–Itô 分解以及带跳跃的 Itô 公式，把连续随机分析升级为一般半鞅的随机分析，并理解“补偿”在无穷多次小跳跃中的核心作用。

## 知识清单

- Lévy 过程的定义、càdlàg 路径与基本例子；
- Poisson 过程、复合 Poisson 过程与补偿 Poisson 过程；
- Lévy 测度 $\nu$ 与 Poisson 随机测度 $N$、补偿随机测度 $\tilde N$；
- 关于 $\tilde N$ 的随机积分及其 Itô 等距；
- Lévy–Khintchine 公式与 Lévy–Itô 分解；
- 带跳跃的 Itô 公式、乘积法则与 Doléans–Dade 指数；
- 二次变差 $[X]$ 与可预测二次变差 $\langle X\rangle$ 的差异；
- 跳跃扩散 SDE、无穷小生成元与基本例子。

## 核心内容

### 1. 定义与基本例子

设滤子满足通常条件。过程 $X=(X_t)_{t\ge0}$ 称为 **Lévy 过程**，若 $X_0=0$，路径右连左极（càdlàg），且对任意 $s<t$，增量 $X_t-X_s$ 与 $\mathcal F_s$ 独立、分布只依赖于 $t-s$，并且 $X_t\downarrow X_s$（$t\downarrow s$）依概率。后一条件即随机连续性，它排除了固定时刻的跳跃。Brownian 运动、Poisson 过程、复合 Poisson 过程、稳定过程与从属过程都是例子。

对 Borel 集 $A\subset\mathbb R^d\setminus\{0\}$，定义

$$\nu(A)=\mathbb E\bigl[\#\{t\in(0,1]:\Delta X_t\in A\}\bigr],\qquad \Delta X_t=X_t-X_{t-},$$

称为 **Lévy 测度**。它刻画单位时间内跳跃强度的分布，必满足

$$\int_{\mathbb R^d\setminus\{0\}}(1\wedge|x|^2)\,\nu(dx)<\infty.$$

因此 $\nu$ 可能是无穷测度（单位时间内有不可数次小跳跃），但对任意 $\varepsilon>0$，$\nu(\{|x|>\varepsilon\})<\infty$，路径在有限时间区间上只有有限个“大”跳跃。若 $\nu$ 总质量有限，称为有限活动；否则为无穷活动。若 $\int(1\wedge|x|)\nu(dx)<\infty$，则过程有有限变差。

### 2. Poisson 过程与补偿

强度为 $\lambda$ 的 Poisson 过程 $N_t$ 满足

$$\mathbb P(N_t=n)=e^{-\lambda t}\frac{(\lambda t)^n}{n!},\qquad n=0,1,2,\dots$$

其跳跃时刻 $T_n$ 是速率 $\lambda$ 的独立指数随机变量之和。过程 $N_t$ 的均值为 $\lambda t$，是下鞅而非鞅；扣除可预测的漂移后

$$M_t=N_t-\lambda t$$

才是鞅，称为**补偿 Poisson 过程**。注意二次变差的两种版本：

$$[M]_t=\sum_{s\le t}(\Delta M_s)^2=N_t,\qquad \langle M\rangle_t=\lambda t.$$

前者是路径量，跳跃时跳跃；后者是可预测的累计强度，连续增长。这一区别对一切跳跃鞅都存在，是本节最容易混淆之处之一。对任意 $f\in C^2$，

$$f(N_t)-f(N_0)=\sum_{0<s\le t}\bigl(f(N_s)-f(N_{s-})\bigr),$$

因为 $N$ 的路径是纯跳跃的。

### 3. Poisson 随机测度与跳跃积分

在 $[0,\infty)\times(\mathbb R^d\setminus\{0\})$ 上定义随机测度

$$N(B)=\#\{s\in[0,t]:\,(s,\Delta X_s)\in B\},\qquad B=[0,t]\times A.$$

对互不相交的 $B_i$，$N(B_i)$ 相互独立且 $N(B)\sim\mathrm{Poisson}(|B|)$ 型分布；其强度测度为 $dt\,\nu(dx)$，即 $\mathbb E N([0,t]\times A)=t\nu(A)$。若 $\nu(A)<\infty$，则 $N([0,t]\times A)$ 是复合 Poisson 计数；若 $\nu(A)=\infty$，直接计数无意义，但可用 $N(\{|x|>\varepsilon\})$ 极限处理。

补偿后 $\tilde N([0,t]\times A)=N([0,t]\times A)-t\nu(A)$ 是零均值鞅（$\nu(A)<\infty$ 时）。对可预测过程 $H$，可定义随机积分 $\int_0^t\int H(s,x)\,\tilde N(ds,dx)$：先对简单可预测被积函数以“跳跃时刻求和减补偿”定义，再按 $L^2$ 闭包延拓。其基本公式是 **跳跃型 Itô 等距**

$$\mathbb E\Bigl|\int_0^t\int_{\mathbb R^d\setminus\{0\}} H(s,x)\,\tilde N(ds,dx)\Bigr|^2=\mathbb E\int_0^t\int_{\mathbb R^d\setminus\{0\}} |H(s,x)|^2\,ds\,\nu(dx),$$

前提是右端有限。对非负可预测 $H$ 还有补偿公式

$$\mathbb E\int_0^t\int H(s,x)\,N(ds,dx)=\mathbb E\int_0^t\int H(s,x)\,ds\,\nu(dx).$$

纯跳跃鞅 $M_t=\int_0^t\int H\,\tilde N$ 的跳跃为 $H(s,x)$，且 $[M]_t=\int_0^t\int H^2\,N$、$\langle M\rangle_t=\int_0^t\int H^2\,ds\,\nu$（可积时）。这些公式与 Brownian 情形的对应关系是：“$dB$ 积分”换成了“对 $\tilde N$ 的积分”，$dt$ 换成了 $ds\,\nu(dx)$。

### 4. Lévy–Khintchine 公式与 Lévy–Itô 分解

**Lévy–Khintchine 公式。** 设截断函数 $h(x)=x1_{\{|x|\le1\}}$。存在 $b\in\mathbb R^d$、对称非负定矩阵 $\Sigma$ 以及满足上述可积条件的 Lévy 测度 $\nu$，使得

$$\mathbb E\bigl[e^{i\langle\theta,X_t\rangle}\bigr] =\exp\Bigl\{t\Bigl[i\langle b,\theta\rangle-\frac12\langle\theta,\Sigma\theta\rangle +\int_{\mathbb R^d\setminus\{0\}}\bigl(e^{i\langle\theta,x\rangle}-1-i\langle\theta,h(x)\rangle\bigr)\nu(dx)\Bigr]\Bigr\}.$$

反之，任意这样的三元组 $(b,\Sigma,\nu)$ 都给出一个 Lévy 过程。这里 $\Sigma=\sigma\sigma^{\mathsf T}$；$\sigma$ 描述扩散部分，$\nu$ 描述跳跃部分，$b$ 是**截断后的漂移参数**，它依赖截断函数的选择，不能直接等同于 $\mathbb E X_1$（当 $\int|x|\,\nu(dx)<\infty$ 时，$\mathbb E X_1=b+\int_{|x|>1}x\,\nu(dx)$）。

**Lévy–Itô 分解。** 存在一个 Brownian 运动 $B$ 与一个与 $B$ 独立的 Poisson 随机测度 $N$（强度 $dt\,\nu(dx)$），使

$$X_t=X_0+bt+\sigma B_t +\int_0^t\int_{\{|x|\le1\}} x\,\tilde N(ds,dx) +\int_0^t\int_{\{|x|>1\}} x\,N(ds,dx).$$

第一项是漂移；第二项是连续扩散；第三项是可预测补偿后的平方可积鞅，负责无穷多次小跳跃；第四项是有限活动的大跳跃和（因 $\nu(|x|>1)<\infty$，每个有限时间区间内只有有限多个大跳跃）。这四项相互独立。例：Poisson 过程 $N$ 对应 $\sigma=0$、$\nu=\lambda\delta_1$，且在 $|x|\le1$ 截断下 $b=\lambda$，于是 $X_t=\lambda t+(N_t-\lambda t)=N_t$，恰好验证“补偿”的作用。若 $\nu$ 总质量有限，过程就是复合 Poisson 过程加漂移与扩散；若 $\nu$ 无穷，则有无穷活动的小跳跃。

### 5. 带跳跃的 Itô 公式

设 $X$ 为 càdlàg 半鞅，$X^c$ 为其连续局部鞅部分。对 $f\in C^2$，

$$f(X_t)-f(X_0)=\int_0^t f'(X_{s-})\,dX_s+\frac12\int_0^t f''(X_{s-})\,d\langle X^c\rangle_s+\int_0^t\int_{\mathbb R^d\setminus\{0\}}\Bigl(f(X_{s-}+x)-f(X_{s-})-f'(X_{s-})x\Bigr)N(ds,dx).$$

与连续公式相比，多出的是跳跃校正项。若 $X$ 满足 $X_t=X_0+\int_0^t b_sds+\int_0^t\sigma_sdB_s+\int_0^t\int h(s,x)N(ds,dx)$，则 $d\langle X^c\rangle_s=\sigma_s^2ds$。特别地，对 $f(x)=x^2$ 可得到

$$X_t^2=X_0^2+2\int_0^tX_{s-}dX_s+\langle X^c\rangle_t+\sum_{0<s\le t}(\Delta X_s)^2.$$

若改用 $\tilde N$ 写跳跃项，只需把相应跳跃校正项中的 $N$ 改写为 $\tilde N+\nu dt$，并合并可预测积分项；公式等价，但每一项的可积性需另行检查。乘积法则对 càdlàg 半鞅同样成立：

$$d(Z_tX_t)=Z_{t-}dX_t+X_{t-}dZ_t+d[Z,X]_t,$$

其中 $[Z,X]$ 包含连续部分的协变差与所有跳跃乘积 $\sum_{s\le t}\Delta Z_s\Delta X_s$。对满足 $dZ_t=Z_{t-}dX_t$ 的 Doléans–Dade 指数 $Z=\mathcal E(X)$，有

$$\mathcal E(X)_t=\exp\Bigl(X_t-\frac12\langle X^c\rangle_t\Bigr)\prod_{0<s\le t}(1+\Delta X_s)e^{-\Delta X_s},$$

当 $Z_0=1$ 时成立；若要 $Z$ 严格为正，还需 $1+\Delta X_s>0$ 对所有跳跃成立。对 Poisson 过程取 $X=N$，公式给出 $\mathcal E(N)_t=2^{N_t}$，与逐跳解 $Z_t=Z_{t-}(1+\Delta N_t)$ 一致。

### 6. 跳跃扩散、生成元与应用

由 Lévy–Itô 分解驱动的随机微分方程常写成

$$dX_t=b(t,X_{t-})\,dt+\sigma(t,X_{t-})\,dB_t+\int_{\mathbb R^d\setminus\{0\}}h(t,X_{t-},x)\,\tilde N(dt,dx),$$

其中 $\tilde N$ 为补偿随机测度。若 $b,\sigma,h$ 关于 $X$ 满足 Lipschitz 条件、关于其余变量适当可测，且 $\int|h|^2\nu(dx)$ 有界，则可证明路径唯一的强解。其无穷小生成元（对适当光滑的 $f$）为

$$\mathcal Lf(t,x)=b(t,x)\cdot\nabla f(x)+\frac12\operatorname{tr}\bigl(\sigma\sigma^{\mathsf T}(t,x)D^2f(x)\bigr)+\int\bigl[f(x+h)-f(x)-\nabla f(x)\cdot h\bigr]\nu(dx),$$

对时间齐次 Lévy 情形 $b,\sigma$ 为常数，$h=x$。金融中的跳跃扩散模型（如 Merton 模型）把资产价格写成 $dS_t=\mu S_{t-}dt+\sigma S_{t-}dB_t+S_{t-}\int(e^x-1)\tilde N(dt,dx)$，保险中的 Cramér–Lundberg 模型则是复合 Poisson 盈余过程。它们都可用带跳跃的 Itô 公式求期望、推导鞅与定价方程。

## 关键推导与直觉

**为什么 Lévy–Khintchine 公式长这样。** 对复合 Poisson 过程 $X_t=\sum_{i=1}^{N_t}Y_i$，$N$ 的强度为 $\lambda$，$Y_i$ 独立同分布，则

$$\mathbb E e^{i\theta X_t}=\sum_{n=0}^\infty e^{-\lambda t}\frac{(\lambda t)^n}{n!}\Bigl(\mathbb E e^{i\theta Y}\Bigr)^n=\exp\Bigl(\lambda t\Bigl(\mathbb E e^{i\theta Y}-1\Bigr)\Bigr)=\exp\Bigl(t\int(e^{i\theta y}-1)\nu(dy)\Bigr),$$

其中 $\nu=\lambda\mu$。再乘上 Brownian 的因子 $e^{-\frac12t\sigma^2\theta^2}$，把大跳跃与小跳跃分开、对小跳跃用“补偿”后的指数展开，便得到一般公式。补偿项 $-i\theta h(x)$ 正是保证小跳跃积分收敛所付出的代价。

**补偿的直觉。** 对一个跳跃过程，跳跃强度可由历史信息预测；把可预测的累计强度从计数中扣掉，剩余部分在任何时刻的条件期望增量为零，于是成为鞅。Poisson 情形中，$\mathbb E[dN_t\mid\mathcal F_{t-}]=\lambda dt$，所以 $d(N_t-\lambda t)$ 没有可预测漂移。这也解释了为什么 $\langle M\rangle_t=\lambda t$：它是补偿子的“可预测平方变差”；而 $[M]_t=N_t$ 记录实际发生的跳跃次数。

**带跳跃 Itô 公式的来源。** 在小区间上把 $f(X_t)-f(X_{t-})$ 按 Taylor 展开：连续部分贡献 $f'(X_-)dX^c+\frac12f''(X_-)d\langle X^c\rangle$；跳跃部分一次项由 $f'(X_-)\Delta X$ 计入 $\int f'(X_-)dX$，二次及更高阶项不能忽略，必须保留

$$\sum_{s\le t}\bigl(f(X_s)-f(X_{s-})-f'(X_{s-})\Delta X_s\bigr).$$

不能把它简单并入 $\frac12\int f''d[X]$，因为跳跃时 $[X]$ 也“跳”，而 $f''$ 公式只在连续部分成立。这一项是跳跃过程对 Itô 公式的主要修正，也是跳跃模型中出现非局部积分算子的根源。

## 常见误区

- **误区：Lévy 过程总是泊松过程加漂移。** 正解：一般 Lévy 过程有扩散部分、可能有无穷活动的小跳跃，也可能有无限 Lévy 测度；Poisson 只是有限活动且跳跃全为正整数的特例。
- **误区：$N_t$ 是鞅。** 正解：$N_t$ 有正漂移 $\lambda t$，是下鞅；$N_t-\lambda t$ 才是鞅。
- **误区：跳跃鞅的 $[M]$ 与 $\langle M\rangle$ 相同。** 正解：Poisson 例子中 $[M]_t=N_t$、$\langle M\rangle_t=\lambda t$，二者不同；对一般 càdlàg 半鞅，$[X]_t=\langle X^c\rangle_t+\sum(\Delta X_s)^2$，而 $\langle X\rangle$ 是可预测的补偿量，二者仅在连续情形相同。
- **误区：Lévy 测度是总质量为 1 的概率分布。** 正解：$\nu$ 是强度测度，可能是无穷测度，只要求 $\int(1\wedge|x|^2)\nu(dx)<\infty$；$\nu(A)$ 表示单位时间内跳入 $A$ 的期望次数。
- **误区：跳跃型 Itô 等距中的测度还是 $dt$。** 正解：关于 $\tilde N$ 的等距是 $\mathbb E\int H^2\,ds\,\nu(dx)$；关于 $N$ 的补偿公式也含有 $ds\,\nu(dx)$，不是 Brownian 情形的 $ds$。
- **误区：有跳跃时 Itô 公式仍为 $f'dX+\frac12f''d[X]$。** 正解：$f''$ 项的积分测度是连续部分的可预测二次变差 $\langle X^c\rangle$，跳跃贡献必须用完整的跳跃校正和 $\sum[f(X_s)-f(X_{s-})-f'(X_{s-})\Delta X_s]$ 处理。
- **误区：Lévy–Itô 分解中的 $b$ 总是 $\mathbb E X_t/t$。** 正解：$b$ 依赖截断约定；一般 $\mathbb E X_1=b+\int_{|x|>1}x\nu(dx)$（当积分存在时），小跳跃的补偿项已被吸收进 $b$。
- **误区：$\nu$ 无穷就无法定义过程。** 正解：小跳跃可以通过补偿随机测度的 $L^2$ 积分定义；$\int(1\wedge|x|^2)\nu<\infty$ 正是小跳跃平方可积、大跳跃有限活动的条件。

## 自查问题

1. 写出 Lévy 过程的定义与 Lévy 测度满足的可积条件；分别说明“有限活动”“无穷活动”“有限变差”用 $\nu$ 如何刻画。
2. 对强度为 $\lambda$ 的 Poisson 过程 $N$，验证 $N_t-\lambda t$ 是鞅，并写出 $[N]$ 与 $\langle N\rangle$；解释两者为何不同。
3. 叙述 Lévy–Khintchine 公式与 Lévy–Itô 分解，说明 $\sigma$、$\nu$、$b$ 及截断函数各自的角色；Poisson 过程对应哪组参数？
4. 写出带跳跃的 Itô 公式（包括 $X^c$ 与跳跃校正项），并将其应用于 Poisson 过程与 $f(x)=x^2$ 的情形。
5. 说明补偿随机测度 $\tilde N$ 在无穷活动情形为什么不可缺少，并写出关于 $\tilde N$ 的 Itô 等距与 Doléans–Dade 指数公式。

以上内容对应习题见 `math/stochastic-calculus/jump-processes`。