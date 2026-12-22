---
id: math/stochastic-calculus/sdes
title: 随机微分方程
subject: math
course: 随机分析
courseSlug: stochastic-calculus
order: 4
difficulty: 5
prerequisites: [math/stochastic-calculus/ito-formula]
related: []
tags: [随机微分方程, 强解, 弱解, 存在唯一性]
---

# 随机微分方程

## 定位

Itô 公式提供了计算工具，本节点研究由它驱动的方程

$$dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dB_t.$$

核心问题是解的存在与唯一：什么条件下存在强解、何时只有弱解、如何证明路径唯一性；同时给出线性方程、几何 Brownian 运动、Ornstein–Uhlenbeck 过程等基本例子。随机微分方程（SDE）是随机分析的主体，联系着扩散过程、偏微分方程（Feynman–Kac）与数理金融。

## 知识清单

- SDE 初值问题；强解、弱解、路径唯一性、分布（laws）唯一性的定义与区别；
- 系数条件：Lipschitz 条件、线性增长条件；局部 Lipschitz 与爆炸；
- Picard 迭代与 $L^2$ 理论：强解存在唯一性；
- 解对初值的连续依赖、流性质、Markov 性与强 Markov 性；
- 线性 SDE 的显式解；几何 Brownian 运动；Ornstein–Uhlenbeck 过程；
- 一维 SDE 的比较定理与边界行为（简述）；
- 鞅问题（martingale problem）与弱解的联系；
- Yamada–Watanabe 判据（弱存在 + 路径唯一 ⇒ 强解）；
- Feynman–Kac 公式与生成元。

## 核心内容

### 1. 强解与弱解

给定滤子概率空间 $(\Omega,\mathcal F,(\mathcal F_t),P)$、其上适应的 Brownian 运动 $B$，以及 $\mathcal F_0$-可测初值 $X_0$，称适应连续过程 $X$ 为方程

$$X_t=X_0+\int_0^t b(s,X_s)\,ds+\int_0^t\sigma(s,X_s)\,dB_s \tag{SDE}$$

的**强解**，若该积分方程对所有 $t$ 几乎必然成立，且 $b,\sigma$ 在 $X$ 下可积。强解是“给定的 Brownian 运动的泛函”，解在同一概率空间上由 $B$ 和 $X_0$ 决定。

若存在某个滤子概率空间、其上的 Brownian 运动 $B$ 以及相适应的过程 $X$ 满足方程，且 $(X,B)$ 的联合分布满足初始条件，则称 $X$ 为**弱解**。弱解只要求“某个概率空间上存在”，不要求 $X$ 是给定 $B$ 的可测泛函。**路径唯一性**指：在同一概率空间、同一 Brownian 运动与同一初值下，任意两个解几乎处处相等；**分布唯一性**指任意两个解具有相同的有限维分布。

一般关系为：强解存在唯一 ⇒ 路径唯一；路径唯一（在弱解存在时）⇒ 分布唯一；反过来一般不成立。Yamada–Watanabe 定理给出：若弱解存在且路径唯一，则强解存在（并且唯一）。这一定理是连接“分析上容易构造的弱解”与“路径意义下的强解”的桥梁。鞅问题的唯一性通常只对应分布唯一性，而不能自动升级为强解。

### 2. 基本存在唯一性定理

设 $b,\sigma:[0,T]\times\mathbb R\to\mathbb R$ 可测，并存在常数 $K$ 使对一切 $t,x,y$：

$$|b(t,x)-b(t,y)|+|\sigma(t,x)-\sigma(t,y)|\le K|x-y|,$$

$$|b(t,x)|+|\sigma(t,x)|\le K(1+|x|).$$

（分别称为 Lipschitz 条件与线性增长条件。）若 $X_0$ 是 $\mathcal F_0$-可测且 $\mathbb E|X_0|^2<\infty$，则 (SDE) 存在唯一的强解，且

$$\mathbb E\sup_{0\le t\le T}|X_t|^2\le C\bigl(1+\mathbb E|X_0|^2\bigr)e^{CT},$$

其中 $C$ 只依赖 $T$ 与 $K$。解的路径连续（由积分表示）。条件对 $x$ 一致，也可以换成每个紧集上局部 Lipschitz 加线性增长；若只有局部 Lipschitz 而无线性增长，解可能在有限时间**爆炸**（例如常微分方程 $dX=X^2dt$），此时只能得到局部解和极大存在时间。

**证明思路（Picard 迭代）：** 令 $X^{(0)}_t=X_0$，递推定义

$$X^{(n+1)}_t=X_0+\int_0^t b(s,X^{(n)}_s)\,ds+\int_0^t\sigma(s,X^{(n)}_s)\,dB_s.$$

设 $D_n(t)=\mathbb E\sup_{s\le t}|X^{(n+1)}_s-X^{(n)}_s|^2$。由 $(a+b+c)^2$ 不等式、Cauchy–Schwarz 与 Itô 等距，

$$D_n(t)\le C\int_0^t\mathbb E|X^{(n)}_s-X^{(n-1)}_s|^2ds,$$

归纳可得 $D_n(t)\le C_0^{n}T^n/n!$，于是 $\sum_n\sqrt{D_n(t)}<\infty$。因此 $X^{(n)}$ 在 $L^2$ 中（一致于 $t$）收敛到某 $X$；在积分方程中取极限（用 Lipschitz 与 Itô 等距控制）即得 $X$ 满足方程。这一步同时给出了唯一性：若 $X,Y$ 是两个解，同样估计

$$\mathbb E\sup_{s\le t}|X_s-Y_s|^2\le C\int_0^t\mathbb E|X_s-Y_s|^2ds,\qquad X_0=Y_0,$$

由 Grönwall 引理得 $X=Y$。第 3 节给出另一种基于 Itô 公式的唯一性证明。

**解对初值的连续依赖与流性质。** 对每个确定性初值 $x$，记解为 $X^{s,x}_t$，则 $(s,x)\mapsto X^{s,x}_t$ 在 $L^2$ 中连续；并且有流性质 $X^{r,X^{s,x}_r}_t=X^{s,x}_t$（$r\le s\le t$）。解唯一性还给出 $X^{s,x}_t$ 对 $B$ 的连续依赖。

### 3. 路径唯一性：Itô 公式与 Grönwall

设 $X,Y$ 是同一 Brownian 运动下的两个强解。记 $\Delta_t=X_t-Y_t$，则

$$d\Delta_t=\bigl(b(t,X_t)-b(t,Y_t)\bigr)dt+\bigl(\sigma(t,X_t)-\sigma(t,Y_t)\bigr)dB_t.$$

由 Itô 公式与 Itô 等距，

$$\mathbb E|\Delta_t|^2\le (2K+K^2)\int_0^t\mathbb E|\Delta_s|^2ds.$$

若 $\Delta_0=0$，Grönwall 引理给出 $\mathbb E|\Delta_t|^2=0$，故 $\Delta\equiv0$。这个证明显示了路径唯一性的核心：Lipschitz 条件使差过程的漂移与扩散都能用 $\Delta$ 的 $L^2$ 范数控制，Itô 修正项给出额外的常数但被 Growth 吸收。注意：这里用了强解及同一 $B$；对于弱解之间的路径唯一性，需要更精细的方法（如 Yamada–Watanabe 判据）。

### 4. 线性 SDE 与经典例子

**线性 SDE：**

$$dX_t=(a_t+b_tX_t)\,dt+(c_t+d_tX_t)\,dB_t.$$

令

$$\Phi_t=\exp\Bigl(\int_0^t(b_s-\tfrac12d_s^2)ds+\int_0^td_s\,dB_s\Bigr),$$

则 $\Phi$ 解 $d\Phi_t=\Phi_t(b_tdt+d_tdB_t)$，且

$$X_t=\Phi_t\Bigl(X_0+\int_0^t\Phi_s^{-1}\bigl(a_s-d_sc_s\bigr)ds+\int_0^t\Phi_s^{-1}c_s\,dB_s\Bigr).$$

（可通过对 $\Phi^{-1}X$ 用乘积法则直接验证。）常系数时，$\Phi_t=\exp((b-\frac12d^2)t+dB_t)$。

- **几何 Brownian 运动：** $a=0,b=\mu,c=0,d=\sigma$，$X_t=X_0\exp((\mu-\frac12\sigma^2)t+\sigma B_t)$；
- **Ornstein–Uhlenbeck 过程：** $dX_t=-\theta X_tdt+\sigma dB_t$（$\theta>0$），解为
  $$X_t=e^{-\theta t}X_0+\sigma\int_0^te^{-\theta(t-s)}dB_s,$$
  是高斯过程；若初值服从 $N(0,\frac{\sigma^2}{2\theta})$ 则平稳，且 $\mathrm{Cov}(X_t,X_s)=\frac{\sigma^2}{2\theta}e^{-\theta|t-s|}$；
- **常系数线性 SDE 的其他情形**可由上述公式直接代入。

SDE 的强解在系数满足（局部）Lipschitz 条件时具有（强）Markov 性：$X$ 的条件分布只通过当前状态 $X_t$ 依赖过去。直观上，解的流性质排除了“同一个当前状态对应不同未来分布”的情形。生成元为

$$\mathcal L=b(t,x)\partial_x+\frac12\sigma^2(t,x)\partial_{xx},$$

（向量值情形为 $\mathcal L=\sum_i b_i\partial_i+\frac12\sum_{i,j}(\sigma\sigma^\top)_{ij}\partial_{ij}$）。

### 5. 鞅问题与 Feynman–Kac

**鞅问题：** 给定 $x\in\mathbb R$ 与算子 $\mathcal L$，称概率测度（或过程）解鞅问题，若对适当光滑的 $f$，

$$f(X_t)-f(X_0)-\int_0^t\mathcal Lf(X_s)\,ds$$

是局部鞅，且 $X_0=x$ a.s.。鞅问题把 SDE 的“路径构造”转化为“算子的作用”：弱解存在对应于鞅问题解存在；鞅问题唯一性对应分布唯一性。对 Lipschitz 系数的 SDE，鞅问题的唯一性成立。证明弱解存在时常用 Girsanov 定理或时间离散化。

**Feynman–Kac 公式：** 若 $X$ 是具有生成元 $\mathcal L$ 的时间齐次扩散，$g$ 有界连续、$V$ 适当，令

$$u(t,x)=\mathbb E_{t,x}\Bigl[e^{-\int_t^TV(X_s)ds}g(X_T)\Bigr],$$

则（在适当正则性下）$u$ 满足终值问题

$$\partial_tu+\mathcal Lu-Vu=0,\qquad u(T,x)=g(x).$$

这给出了 SDE 与抛物型 PDE 之间的对应：鞅 $e^{-\int_t^sV(X_r)dr}u(s,X_s)$ 的可选停时/Itô 公式是形式推导的关键。带有边界数据时还需考虑边界条件，具体条件取决于扩散是否到达边界。

**一维比较定理（简述）：** 对一维 SDE，若 $b(t,x)\le \tilde b(t,x)$、两方程扩散系数相同且初值 $X_0\le\tilde X_0$ a.s.，则在 Lipschitz 条件下可构造耦合使 $X_t\le\tilde X_t$ a.s.；这是线性/单调性分析中的基本工具。对时间齐次一维扩散的边界行为（是否到达、吸收、反射、爆炸），可用尺度函数（scale function）与 Feller 边界检验判定，超出本节点范围。

## 关键推导与直觉

**Picard 迭代为何收敛。** 在 $L^2$ 意义下，从 $X^{(n)}$ 到 $X^{(n+1)}$ 的映射，其 Lipschitz 常数经一次积分后乘以 $t$，再经一次 Itô 等距后又乘以常数；反复迭代得到因子 $C^n t^n/n!$，阶乘衰减压倒了指数增长，因此迭代在任意有限区间一致收敛。这里「$L^2$ 中收敛」由 Itô 等距控制随机积分，由 Cauchy–Schwarz 控制 Lebesgue 积分。

**路径唯一性用 Itô 公式看最清楚。** 若 $X,Y$ 满足同一 SDE，差 $X-Y$ 的 drift 与 diffusion 都被 $|X-Y|$ 控制；对 $|X-Y|^2$ 用 Itô 公式得

$$|X_t-Y_t|^2=2\int(X_s-Y_s)(b(X_s)-b(Y_s))ds+2\int(X_s-Y_s)(\sigma(X_s)-\sigma(Y_s))dB_s+\int(\sigma(X_s)-\sigma(Y_s))^2ds.$$

取期望（随机积分项期望为零），得 $\mathbb E|X_t-Y_t|^2\le C\int_0^t\mathbb E|X_s-Y_s|^2ds$，Grönwall 立即给出唯一性。对一般初值，常用停止时间处理局部化。

**线性 SDE 的“积分因子”直觉。** 若 $d=0$（固定扩散系数），乘以 $e^{-\int b}$ 可消去 $bX$ 项；当扩散依赖 $X$ 时，Itô 修正要求把因子写成随机指数 $\Phi$（含 $-\frac12d^2$ 项）。$\Phi$ 是“随机积分因子”，$X\Phi^{-1}$ 满足一个只有外生漂移 $a-dc$ 与外生扩散 $c$ 的线性方程，积分即可。几何 Brownian 运动就是这种结构的特例：$\Phi$ 的所有随机性都进入指数，从而 $\Phi$ 本身是正鞅（当 $\mu$ 等条件合适时）。

**强 Markov 性的来源。** 强解由流 $X^{t,x}_s$ 给出，不同初值（或不同出发时刻）的解在重叠时间上一致；将过去信息 $\mathcal F_t$ 条件化后，未来增量只依赖当前状态和独立的将来 Brownian 增量。这一“流 + 唯一性 + 独立增量”的组合正是 Markov 性的来源。若系数的时间依赖需要把时间并入状态，得到时间齐次 Markov 过程。

## 常见误区

- **误区：局部 Lipschitz 就足以保证全局解。** 正解：局部 Lipschitz 只保证爆炸时间之前的局部解；还需要线性增长（或更强的界）来排除有限时间爆炸等情形。例如 ODE 的 $dX=X^2dt$ 在有限时间爆炸。
- **误区：分布唯一性与路径唯一性是一回事。** 正解：路径唯一性更强；分布唯一只保证“统计上一样”，不保证在同一 Brownian 运动下两条路径相同。Yamada–Watanabe 定理（弱存在 + 路径唯一 ⇒ 强解存在）正是处理二者关系的核心结果。
- **误区：有了弱解就有了强解。** 正解：弱解可能定义在更大或不同的概率空间上，未必是给定 Brownian 运动的适应泛函；需要额外条件（如路径唯一性）才能保证强解。
- **误区：SDE 的解总是可微或平滑路径。** 正解：有非平凡扩散项时，解一般与 Brownian 运动类似，路径几乎处处无处可微；这是 Itô 积分的典型特征。
- **误区：几何 Brownian 运动 $dS=\mu Sdt+\sigma SdB$ 的解是 $S_0\exp(\mu t+\sigma B_t)$。** 正解：必须含 Itô 修正 $-\frac12\sigma^2t$，否则代入 Itô 公式不满足方程；正确的指数是 $(\mu-\frac12\sigma^2)t+\sigma B_t$。
- **误区：Picard 迭代需要系数全局有界。** 正解：需要的是 Lipschitz 条件（使映射平滑）与线性增长（控制矩），而非有界；线性增长可以通过 Grönwall 处理。
- **误区：Markov 性对任意解都自动成立。** 正解：需要唯一性（或适当的转移概率可选版本）；路径唯一性/强解条件保证 Markov 性，弱解未必 Markov。
- **误区：鞅问题唯一性就等于强解存在唯一。** 正解：鞅问题唯一性通常只给分布唯一；强解还需要相对于给定 Brownian 的适应可测构造，二者不能混淆。
- **误区：SDE 的解一定服从高斯分布。** 正解：只有线性 SDE（特别是几何 BM、OU 等）给出高斯解；非线性方程的分布一般没有显式形式。

## 自查问题

1. 写出强解、弱解、路径唯一性与分布唯一性的定义，并说明它们之间的一般蕴含关系。
2. 在 Lipschitz 与线性增长条件下，如何用 Picard 迭代构造强解？收敛阶乘从哪里来？
3. 用 Itô 公式与 Grönwall 引理证明路径唯一性，并说明每一步使用了什么条件。
4. 解线性 SDE，写出几何 Brownian 运动与 Ornstein–Uhlenbeck 过程的显式解及其分布性质。
5. 什么是鞅问题？写出 Feynman–Kac 公式并解释它与 SDE 生成元的关系。

以上问题的详细解答与相关练习见 `math/stochastic-calculus/sdes` 的习题。