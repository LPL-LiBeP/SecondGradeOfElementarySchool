---
id: math/stochastic-calculus/girsanov
title: Girsanov 定理与等价测度
subject: math
course: 随机分析
courseSlug: stochastic-calculus
order: 5
difficulty: 5
prerequisites: [math/stochastic-calculus/ito-formula]
related: []
tags: [Girsanov定理, 等价测度, 测度变换, Radon-Nikodym]
---

# Girsanov 定理与等价测度

## 定位

此前我们都在一个固定的概率测度 $P$ 下研究 Brownian 运动和 SDE。很多问题需要更换测度：在 Black–Scholes 定价中把漂移换成无风险利率，在扩散方程弱解构造中把漂移消掉或制造出来，在统计中改变似然比。Girsanov 定理精确回答“改变测度后，连续局部鞅会获得什么漂移”：以随机指数作为 Radon–Nikodym 密度，新的 Brownian 运动是原 Brownian 运动减去一个由互变差决定的漂移。它把 Itô 公式、指数鞅与 Lévy 特征刻画串在一起，是随机分析的核心定理之一。

## 知识清单

- 等价测度与 Radon–Nikodym 导数；
- 随机指数 $\mathcal E(M)$ 与指数鞅；Novikov、Kazamaki 条件；
- Girsanov 定理：连续局部鞅版本与 Brownian 版本；
- 测度变换下的漂移公式 $X-\langle X,M\rangle$；
- 密度过程的一致可积性、严格局部鞅与 Föllmer 测度；
- Cameron–Martin 定理作为特例；
- 应用：风险中性测度、弱解构造、参数估计与 Bayes 公式。

## 核心内容

### 1. 测度变换与密度过程

设 $(\Omega,\mathcal F,(\mathcal F_t),P)$ 满足通常条件，$T<\infty$。给定 $P$ 下非负可积的随机变量 $Z_T$，若 $\mathbb E_PZ_T=1$，则定义新概率测度

$$Q(A)=\int_A Z_T\,dP,\qquad A\in\mathcal F_T,$$

记作 $dQ=Z_T\,dP$，$Z_T=\dfrac{dQ}{dP}$ 是 Radon–Nikodym 导数。若 $Z_T>0$ $P$-a.s.，则 $Q$ 与 $P$ 在 $\mathcal F_T$ 上**等价**（$Q\sim P$）。为使其对每个中间时刻都有效，令

$$Z_t=\mathbb E_P[Z_T\mid\mathcal F_t],$$

则 $(Z_t)$ 是 $P$-鞅。对任意 $\mathcal F_t$-可测有界随机变量 $\xi$，

$$\mathbb E_Q[\xi\mid\mathcal F_t]=\frac{\mathbb E_P[Z_T\xi\mid\mathcal F_t]}{Z_t},$$

这是测度变换下的 Bayes 公式。特别地，若 $\xi\in\mathcal F_t$，则 $\mathbb E_Q[\xi]=\mathbb E_P[Z_t\xi]$。当 $Q$ 只由局部鞅密度给出、$\mathbb E_PZ_T<1$ 时，$Q$ 只是绝对连续测度，不能在 $\mathcal F_T$ 上成为概率测度并保持等价；此时需要讨论 Föllmer 测度或局部化的测度变换。

### 2. 随机指数与 Novikov 条件

设 $M$ 是 $P$ 下的连续局部鞅，$M_0=0$。由 Itô 公式（或上一节点）可知

$$\mathcal E(M)_t=\exp\Bigl(M_t-\frac12\langle M\rangle_t\Bigr)$$

是连续局部鞅，且 $d\mathcal E(M)_t=\mathcal E(M)_t\,dM_t$，$\mathcal E(M)_0=1$。它正是“密度过程”的候选者。

要使 $\mathcal E(M)_T$ 成为 $Q$ 的密度（即 $\mathbb E_P\mathcal E(M)_T=1$ 且 $\mathcal E(M)$ 是一致可积鞅），需要额外条件。最常用的充分条件是**Novikov 条件**

$$\mathbb E_P\Bigl[\exp\Bigl(\frac12\langle M\rangle_T\Bigr)\Bigr]<\infty.$$

当 $M_t=\int_0^t\theta_s\,dB_s$ 时，它成为

$$\mathbb E_P\Bigl[\exp\Bigl(\frac12\int_0^T\theta_s^2\,ds\Bigr)\Bigr]<\infty.$$

还有较弱的 Kazamaki 条件，以及各种针对具体系数的判据。条件不能省略：若只有局部鞅性质，则可能出现 $\mathbb E_P\mathcal E(M)_T<1$ 的严格局部鞅情形，此时密度的总质量小于 $1$，极限测度在 $\mathcal F_T$ 上只是绝对连续的次概率测度。

### 3. Girsanov 定理

**定理（连续局部鞅版本）** 设 $M$ 是 $P$ 下的连续局部鞅，$M_0=0$，并假设 $\mathcal E(M)$ 是一致可积鞅（例如 Novikov 条件成立）。在 $\mathcal F_T$ 上用 $dQ=\mathcal E(M)_T\,dP$ 定义概率测度 $Q\sim P$。若 $X$ 是 $P$ 下的连续局部鞅，则

$$\tilde X_t:=X_t-\langle X,M\rangle_t$$

是 $Q$ 下的连续局部鞅。若 $X$ 是 $P$-Brownian 运动（特别地 $X=B$），则 $\tilde X$ 是 $Q$-Brownian 运动（由 Lévy 特征刻画）。

**Brownian 版本：** 取 $X=B$。若 $M_t=\int_0^t\theta_s\,dB_s$（$\theta$ 可料、适当可积），则

$$\langle B,M\rangle_t=\int_0^t\theta_s\,ds,\qquad \tilde B_t:=B_t-\int_0^t\theta_s\,ds$$

在 $Q$ 下是 Brownian 运动。等价地，

$$B_t=\tilde B_t+\int_0^t\theta_s\,ds,$$

即测度变换后原来的 Brownian 运动获得了漂移 $+\theta$，而 $\tilde B$ 是无漂移的 $Q$-Brownian 运动。注意 $\langle\tilde B\rangle_t=\langle B\rangle_t=t$ 不变：**测度变换只改变漂移，不改变二次变差**（二次变差是路径量）。

一般地，若 $X$ 是任意 $P$-局部鞅，$\tilde X=X-\langle X,M\rangle$ 是 $Q$-局部鞅；直观上“由与 $M$ 的协变差所描述的漂移”被消去。若 $X$ 是 $P$-半鞅，则其有限变差部分在 $Q$ 下要减去 $\langle X,M\rangle$ 的相应部分。

### 4. 证明要点

最关键的是验证：当 $Z=\mathcal E(M)$ 是 $P$-鞅时，对任意 $P$-局部鞅 $X$，$Z(X-\langle X,M\rangle)$ 是 $P$-局部鞅，从而 $X-\langle X,M\rangle$ 是 $Q$-局部鞅。由乘积法则，

$$d\bigl[Z_t(X_t-\langle X,M\rangle_t)\bigr]
=Z_t\,dX_t+(X_t-\langle X,M\rangle_t)\,dZ_t+\langle Z,X\rangle_t^P+Z_t\,d\langle X,M\rangle_t^{(\text{有限变差})}.$$

更简洁地：$dY=dX-d\langle X,M\rangle$（$Y=X-\langle X,M\rangle$），$dZ=Z\,dM$，且 $d\langle Z,Y\rangle=d\langle Z,X\rangle=Z\,d\langle M,X\rangle$，于是

$$d(ZY)=Z\,dY+Y\,dZ+d\langle Z,Y\rangle=Z\,dX+Y\,dZ,$$

是 $P$-局部鞅。由此 $Y$ 是 $Q$-局部鞅。对 $X=B$，$\tilde B_t=B_t-\int_0^t\theta_sds$；其二次变差 $\langle\tilde B\rangle_t=t$，且在 $Q$ 下是连续局部鞅，故由 Lévy 特征刻画，$\tilde B$ 是 $Q$-Brownian 运动。

### 5. 应用

**Black–Scholes 风险中性测度。** 设市场测度 $P$ 下 $dS_t=\mu S_t\,dt+\sigma S_t\,dB_t$，无风险利率为 $r$。在有限时域 $[0,T]$ 上取常数

$$\theta=\frac{r-\mu}{\sigma},$$

则 $Z_t=\exp(\theta B_t-\frac12\theta^2 t)$ 满足 Novikov 条件，令 $dQ=Z_TdP$。在 $Q$ 下 $\tilde B_t=B_t-\theta t$ 是 Brownian 运动，故

$$dS_t=rS_t\,dt+\sigma S_t\,d\tilde B_t.$$

这就是风险中性定价的基本变换。（另一种常见记号取 $\tilde B_t=B_t+\lambda t$，$\lambda=(\mu-r)/\sigma$，相应的密度为 $\mathcal E(-\lambda B)_T$；两种约定只差符号，使用时必须统一。）

**弱解构造。** 对 SDE $dX_t=b(t,X_t)dt+\sigma(t,X_t)dB_t$，若可在另一测度下把漂移消去，或把无漂移方程的解通过 Girsanov 密度“改造成”带漂移的解，就可用“弱解存在在某个概率空间上”这一点构造弱解，而不必在给定 Brownian 运动下找强解。

**Cameron–Martin 定理。** 取确定性可微函数 $h$（$\dot h\in L^2[0,T]$），令 $M_t=\int_0^t\dot h_s\,dB_s$，则由 Girsanov 得测度 $Q$，使得 $B_t-h(t)$ 在 $Q$ 下是 Brownian 运动；其密度为 $\exp(\int_0^T\dot h\,dB-\frac12\int_0^T\dot h^2ds)$。这给出了“平移 Brownian 运动”的密度公式，也是随机分析中加性平移的经典结果。

**Bayes 公式的应用。** 在 $Q$ 下求条件期望通常化回 $P$ 下计算：$\mathbb E_Q[\xi\mid\mathcal F_t]=Z_t^{-1}\mathbb E_P[Z_T\xi\mid\mathcal F_t]$。这在金融定价、滤波与统计推断中反复出现。

## 关键推导与直觉

**密度为什么取指数型。** 若希望 $dQ/dP$ 在 $t$ 时已知（可选），且能“按路径”对漂移加权，则应取 $Z_t=\exp(\int_0^t\theta_sdB_s-\frac12\int_0^t\theta_s^2ds)$：指数中的线性项 $\int\theta dB$ 令不同路径获得不同的指数权重，而 $-\frac12\int\theta^2ds$ 保证局部鞅/鞅性（Itô 公式验证 $dZ=Z\theta dB$）。这正好是有限维中正态密度“完全平方”的无穷维版本：把 $e^{\theta x}$ 配平方得到 $e^{\theta^2t/2}\cdot e^{-\frac1{2t}(x-\theta t)^2}$，因此测度变换把均值 $0$ 移到 $\theta t$。

**为什么漂移是 $-\int\theta ds$ 而非 $+\int\theta ds$。** 直观上，密度 $Z_T=\exp(\theta B_T-\frac12\theta^2T)$ 对 $B_T$ 大的路径加权，故在 $Q$ 下 $B$ 更“偏正”，即 $\mathbb E_Q B_t=\theta t>0$。于是 $B$ 本身在 $Q$ 下具有正漂移（均值 $\theta t$），而减去 $\int\theta ds$ 后得到零漂移的 $\tilde B$。有限维计算：$B_t$ 在 $Q$ 下服从 $N(\theta t,t)$，直接验证 $\tilde B_t$ 是 BM。这一符号约定必须与 $\theta$ 的定义一起使用。

**Novikov 条件与严格局部鞅。** 密度 $\mathcal E(M)$ 是局部鞅，但局部鞅不一定是鞅；“是否 $\mathbb E Z_T=1$”决定了新测度的总质量。Novikov 条件本质上控制二次变差的指数矩，排除质量向无穷逃逸。若 $\sup$ 不是有限时域的收敛，例如常系数 $\theta$ 且 $T=\infty$，则 $\mathbb E\mathcal E(\theta B)_\infty=0$，虽然 $\mathbb E\mathcal E(\theta B)_t=1$ 对每个有限 $t$ 都成立；这是有限时域与无限时域的本质差别。

**Cameron–Martin 的几何直觉。** 在概率空间上平移 Brownian 运动（把 $B$ 改成 $B+h$）不是改变样本路径的几何，而是改变概率的权重：$Q$ 把更多权重放在朝 $h$ 方向漂移的路径上。密度中的 $-\frac12\int\dot h^2$ 是二次变差的 Itô 修正，没有它，$Q$ 的总质量可能不为 $1$。

## 常见误区

- **误区：测度变换后原 Brownian 运动仍然是 Brownian 运动。** 正解：在 $Q$（由 $\mathcal E(\int\theta dB)$ 定义）下，原 $B$ 有漂移 $+\int\theta ds$，只有 $\tilde B=B-\int\theta ds$ 是 $Q$-Brownian 运动；若 $\theta\ne0$，分布已改变。
- **误区：密度 $\mathcal E(M)$ 总是真鞅、总能定义等价测度。** 正解：一般只是局部鞅；需要 Novikov/Kazamaki 等一致可积条件。否则 $\mathbb E Z_T<1$，在 $\mathcal F_T$ 上只能得到次概率（绝对连续）测度；$T=\infty$ 时应格外小心。
- **误区：Girsanov 定理改变二次变差。** 正解：二次变差由路径决定，在等价测度下不变；改变的只是漂移。$\tilde B$ 的二次变差仍为 $t$，这正是用 Lévy 特征刻画证明其为 BM 的关键。
- **误区：Novikov 条件是必要的。** 正解：它只是充分条件；存在不满足 Novikov 但 $\mathcal E(M)$ 仍为 UI 鞅的情形。必要判据要复杂得多（如 Kazamaki 等）。
- **误区：漂移符号与密度中的指数符号可以随意搭配。** 正解：基于 $dQ=\mathcal E(\int\theta dB)_T\,dP$ 的约定，$B-\int\theta ds$ 是 $Q$-BM，$B$ 的漂移为 $+\theta$；若写 $B+\int\lambda ds$ 是 $Q$-BM，则密度应取 $\mathcal E(-\int\lambda dB)_T$。不一致会得到相反的漂移。
- **误区：任何带漂移的 SDE 都可以用一次 Girsanov 变换消去漂移。** 正解：需要 Novikov 型可积条件；且变换后的测度必须在所给时域上一致存在。非可积系数、爆炸或严格局部鞅时不能直接消去漂移。
- **误区：等价测度下所有零测集都不变。** 正解：若 $Q\sim P$（$Z_T>0$ 且 $\mathbb E Z_T=1$），则零测集一致；若只有 $Q(A)=\mathbb E_P[Z_T1_A]$ 而 $\mathbb E Z_T<1$，则 $Q$ 只是绝对连续而非等价，$P$-零测集仍是 $Q$-零测集，但反向不成立。
- **误区：Cameron–Martin 是独立于 Girsanov 的另一套理论。** 正解：它是取确定性（非随机）漂移的 Girsanov 特例；密度公式和漂移公式完全一致。

## 自查问题

1. 写出等价测度的定义与 Radon–Nikodym 导数，说明密度过程 $Z_t$ 如何定义，以及 Bayes 公式的形式。
2. 写出连续型 Girsanov 定理，并验证在 $Q$ 下 $\tilde B_t=B_t-\int_0^t\theta_sds$ 是 Brownian 运动（指出所用性质与 Lévy 特征刻画）。
3. 说明 Novikov 条件的作用；若 $\mathbb E Z_T<1$，概率解释发生了什么？
4. 在 Black–Scholes 模型中如何选取 $\theta$ 使 $S$ 在 $Q$ 下漂移为 $r$？写出对应密度并说明符号约定。
5. 叙述 Cameron–Martin 定理，并说明它和 Girsanov 定理的关系；举出一个利用 Girsanov 构造弱解的例子思路。

以上问题的详细解答与相关练习见 `math/stochastic-calculus/girsanov` 的习题。