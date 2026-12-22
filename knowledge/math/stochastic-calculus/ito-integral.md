---
id: math/stochastic-calculus/ito-integral
title: Itô 积分
subject: math
course: 随机分析
courseSlug: stochastic-calculus
order: 2
difficulty: 4
prerequisites: [math/stochastic-calculus/continuous-martingales]
related: []
tags: [Itô积分, 预测过程, 等距, 随机积分]
---

# Itô 积分

## 定位

有了连续时间鞅的框架后，下一个问题是给“$\int_0^t H_s\,dB_s$”赋予严格意义。Brownian 运动的路径几乎必然无限变差，Riemann–Stieltjes 积分不再适用；Itô 积分的做法是把被积过程限制为可料（predictable）过程，先在简单可料过程上定义，再用 $L^2$ 等距延拓。Itô 积分是连续局部鞅，保留了鞅的“公平”结构，是 Itô 公式、随机微分方程、Girsanov 定理与 Malliavin 分析的起点。

## 知识清单

- 简单可料过程与随机积分的初步定义；
- $L^2$ 可积过程空间与 Itô 等距；
- 可料性、局部化与一般局部平方可积被积过程的积分；
- Itô 积分的基本性质：线性、鞅性、路径连续、二次变差；
- Kunita–Watanabe 等距与互变差；
- 与 Riemann–Stieltjes/Stratonovich 积分的区别；
- 典型计算：$\int_0^t B_s\,dB_s$；
- 对 Brownian 运动的鞅表示定理（简述）。

## 核心内容

### 1. 简单可料过程上的积分

固定时间区间 $[0,T]$。一个**简单可料过程**形如

$$H_t=\sum_{i=0}^{n-1}\xi_i\,\mathbf 1_{(t_i,t_{i+1}]}(t),$$

其中 $0=t_0<t_1<\cdots<t_n=T$，每个 $\xi_i$ 是 $\mathcal F_{t_i}$-可测且可积的随机变量。它在每个小区间的取值在区间左端点就已确定，不“预知未来”。定义

$$\int_0^T H_s\,dB_s=\sum_{i=0}^{n-1}\xi_i\,(B_{t_{i+1}}-B_{t_i}).$$

关键的性质是**Itô 等距**：

$$\mathbb E\Bigl[\Bigl(\int_0^T H_s\,dB_s\Bigr)^2\Bigr]=\mathbb E\int_0^T H_s^2\,ds.$$

事实上，交叉项 $\mathbb E[\xi_i\Delta B_i\cdot \xi_j\Delta B_j]=0$（$i<j$）由 $\xi_j,\xi_i$ 在 $\mathcal F_{t_j}$ 可测与 Brownian 增量期望为零得到，而 $\mathbb E[\xi_i^2(\Delta B_i)^2]=\mathbb E[\xi_i^2](t_{i+1}-t_i)$。这个等式把随机积分的大小控制转化为普通时间积分的期望，是把积分延拓到更大被积过程空间的根本工具。

### 2. $L^2$ 空间上的延拓

记 $\mathcal L^2=\mathcal L^2([0,T])$ 为满足 $H$ 可料且

$$\|H\|^2_{\mathcal L^2}:=\mathbb E\int_0^T H_s^2\,ds<\infty$$

的过程空间。简单可料过程在 $\mathcal L^2$ 中稠密；由 Itô 等距，简单过程的积分是 $L^2(\Omega)$ 中的 Cauchy 网，因此存在唯一的 $L^2$ 极限。定义

$$\int_0^T H_s\,dB_s:=\lim_{n\to\infty}\int_0^T H^{(n)}_s\,dB_s$$

（$H^{(n)}$ 为简单可料逼近，极限在 $L^2(\Omega)$ 中）。等距延拓保证了定义与逼近的选取无关，并继续有

$$\mathbb E\Bigl[\Bigl(\int_0^T H_s\,dB_s\Bigr)^2\Bigr]=\mathbb E\int_0^T H_s^2\,ds.$$

过程层面：对 $t\in[0,T]$ 定义 $M_t=\int_0^t H_s\,dB_s$。取 $H$ 只在 $[0,t]$ 上积分、在 $(t,T]$ 取零，便得到 $M$ 是平方可积鞅。它是 $L^2$ 有界的，且路径连续：简单过程的路径连续；一般情形用 Doob 极大不等式与 $L^2$ 逼近得到 $\sup_{t\le T}|M^{(n)}_t-M^{(m)}_t|\to0$（在概率意义下），再由完备化/极限定理取出连续版本。

被积过程要求**可料**（由左连续适应过程生成的 $\sigma$-代数可测）。实际中常见的连续适应过程都可料；而对 Brownian 运动，在自然滤子下，适应且逐步可测（progressively measurable）并满足平方可积性的被积过程也可用可料逼近处理。可料性的作用是防止被积过程“使用未来增量”，这是积分保持鞅性质的根源。

### 3. 基本性质与局部化

对 $H,K\in\mathcal L^2$，积分具有如下性质：

1. **线性：** $\int(\alpha H+\beta K)\,dB=\alpha\int H\,dB+\beta\int K\,dB$；
2. **鞅性：** $M_t=\int_0^t H_s\,dB_s$ 是平方可积鞅，$M_0=0$；进而对任意有界停时 $\tau$ 有 $\mathbb E[M_\tau]=0$；
3. **路径连续：** 存在连续版本；
4. **二次变差：** $\langle M\rangle_t=\int_0^t H_s^2\,ds$；更一般地，
   $$\langle M,N\rangle_t=\int_0^t H_sK_s\,ds,\qquad M_t=\int H\,dB,\ N_t=\int K\,dB;$$
5. **Kunita–Watanabe 等距：** 对具相应可积性的过程，$\mathbb E[M_tN_t]=\mathbb E\int_0^t H_sK_s\,ds$；
6. **停止：** $\int_0^{t\wedge\tau}H_s\,dB_s$ 的二次变差为 $\int_0^{t\wedge\tau}H_s^2\,ds$。

对不满足 $L^2$ 条件的被积过程，采用**局部化**：若 $H$ 可料且 $\int_0^T H_s^2\,ds<\infty$ a.s.，取停时

$$\tau_n=\inf\Bigl\{t\ge0:\int_0^t H_s^2\,ds\ge n\Bigr\}\wedge T,$$

在 $\{t_i\}$ 上用 $H\mathbf 1_{t\le\tau_n}$ 的积分并令 $n\to\infty$，得到 $[0,T]$ 上的连续**局部鞅** $M_t=\int_0^t H_s\,dB_s$。这一过程未必是鞅；只有当 $\mathbb E\int_0^T H_s^2ds<\infty$ 时才是平方可积鞅。判断“Itô 积分是否为真鞅”是随机分析的重要技术问题，常需借助 Burkholder–Davis–Gundy（BDG）不等式、指数鞅判据等。

对于**连续局部鞅** $N$ 的积分，可类似地定义 $\int H\,dN$，此时 Itô 等距变为

$$\Bigl\langle \int H\,dN\Bigr\rangle_t=\int_0^t H_s^2\,d\langle N\rangle_s.$$

当 $N=B$（$\langle B\rangle_t=t$）时回到上式。若 $N$ 是带跳半鞅，情况需要额外讨论跳跃项；这里只讨论连续情形。

### 4. 典型计算与例子

- **$\int_0^t B_s\,dB_s$：** 取分割左端点 $B_{t_i}$，考察
  $$S_n=\sum_{i=0}^{n-1}B_{t_i}(B_{t_{i+1}}-B_{t_i}).$$
  由 $B_{t_{i+1}}^2-B_{t_i}^2=2B_{t_i}\Delta B_i+(\Delta B_i)^2$，得
  $$S_n=\frac12\Bigl(B_t^2-\sum_{i=0}^{n-1}(\Delta B_i)^2\Bigr).$$
  当分割趋于零时，平方和依概率趋于 $t$（Brownian 的二次变差），故
  $$\int_0^t B_s\,dB_s=\frac12(B_t^2-t).$$
  注意它正好等于 $\frac12 B_t²-\frac12\langle B\rangle_t$，这也是 Itô 公式的特例。
- **确定性被积过程：** 若 $H$ 是确定性可积函数，则 $\int_0^t H_s dB_s$ 是均值为零、方差 $\int_0^t H_s²ds$ 的正态随机变量；对更一般的 $L^2$ 鞅，不再一定是正态。
- **鞅表示定理（Brownian 情形）：** 设 $M$ 是平方可积鞅（对 Brownian 自然滤子），则存在唯一可料的 $H\in\mathcal L^2$ 使
  $$M_t=M_0+\int_0^t H_s\,dB_s.$$
  该定理说明“Brownian 滤子下的所有 $L^2$ 鞅都是由 Brownian 的随机积分生成的”，是 Black–Scholes 定价与 Girsanov 定理的概率基础。
- **与 Stratonovich 积分的对比：** $\int_0^t B_s\circ dB_s=\frac12 B_t^2$；Itô 积分缺少的 $\frac12\langle B\rangle_t$ 正是二次变差修正。两者相差一个修正项 $\frac12\int H'\,d\langle B\rangle$（对 $H(B)$ 形式的被积过程）。

## 关键推导与直觉

**Itô 等距的推导。** 对简单可料 $H$，把积分的平方展开：

$$\mathbb E\Bigl(\sum_i\xi_i\Delta B_i\Bigr)^2 =\sum_i\mathbb E[\xi_i^2(\Delta B_i)^2]+2\sum_{i<j}\mathbb E[\xi_i\xi_j\Delta B_i\Delta B_j].$$

第二个和为零：$\xi_i,\Delta B_i$ 是 $\mathcal F_{t_j}$-可测的，而 $\mathbb E[\Delta B_j\mid\mathcal F_{t_j}]=0$；第一个和中 $\Delta B_i$ 与 $\xi_i$ 独立（$\xi_i$ 可测于 $\mathcal F_{t_i}$），故 $\mathbb E[\xi_i²(\Delta B_i)²]=\mathbb E[\xi_i²](t_{i+1}-t_i)$。求和即得等距。一般情形由稠密性与 $L^2$ 完备性延拓。

**为什么不能用通常的 Riemann–Stieltjes 积分。** Brownian 路径的总变差几乎必然为无穷：在分割趋于零时，增量绝对值之和发散的阶为 $\sqrt n$ 量级，而二次变差却有限（等于 $t$）。因此不能对路径逐个取通常的积分；必须用“增量平方和”来度量节奏，这正是 Itô 等距与二次变差的来源。选择左端点取值（可料性）则保证被积过程在增量之前已知，从而积分保持鞅性；若在区间内随机选点，极限会多出与二次变差成正比的修正项。

**二次变差为何是 $\int H²ds$。** 对简单过程，$\Delta M_i=\xi_i\Delta B_i$，故平方和为 $\sum \xi_i²(\Delta B_i)²$，取极限每个小区间贡献 $\xi_i²\Delta t$；对一般 $H$ 用停时把 $H$ 截断成有界过程再逼近，得 $\langle M\rangle_t=\int_0^t H_s²ds$。这也说明了为何 $\int H dB$ 的“随机时钟”是 $\int H²ds$ 而非 $t$：局部波动幅度由 $H$ 放大。

**可料性与鞅性的直觉。** 鞅增量 $B_{t_{i+1}}-B_{t_i}$ 在 $\mathcal F_{t_i}$ 条件下均值为零；若 $\xi_i$ 是 $\mathcal F_{t_i}$-可测，则条件期望 $\mathbb E[\xi_i\Delta B_i\mid\mathcal F_{t_i}]=0$，逐项为零。若 $\xi_i$ 能预见未来（例如 $\xi_i=B_{t_{i+1}}-B_{t_i}$），则积分的期望不再为零，鞅性破坏。Itô 积分对可料性的要求正是这一观察的精确化。

## 常见误区

- **误区：$\int_0^t B_s\,dB_s=\frac12 B_t^2$。** 正解：应为 $\frac12(B_t^2-t)$；缺少的 $-\frac12 t$ 来自二次变差。只有 Stratonovich 积分才等于 $\frac12B_t^2$。
- **误区：Itô 积分可以按路径用 Riemann–Stieltjes 方式定义。** 正解：Brownian 路径无限变差，通常的 Riemann–Stieltjes 积分不存在；Itô 积分是 $L^2$ 极限，必须借助概率结构与可料性。
- **误区：被积过程只要适应就可以。** 正解：需要可料性（在平方可积情形可用可料逼近），且要满足相应的可积性/局部可积性；能预见未来的过程如 $B_{t+1}$ 会破坏鞅性。
- **误区：Itô 积分一定是鞅。** 正解：一般只得到局部鞅；当 $H\in\mathcal L^2$ 时为平方可积鞅；否则可能是严格局部鞅。可积性条件不可省略。
- **误区：Itô 等距对任意可测被积过程成立。** 正解：等距要求 $\mathbb E\int H²ds<\infty$；对局部可积 $H$ 需先局部化处理。
- **误区：二次变差只与时间区间长度有关。** 正解：一般 $\langle\int HdB\rangle_t=\int H²ds$ 是随机的；只有 $H\equiv1$ 对应 Brownian 的 $\langle B\rangle_t=t$。
- **误区：Itô 积分对不同的滤子给出同一结果。** 正解：积分依赖于所给滤子与可料结构；扩大的滤子会改变被积过程的可料性和鞅性质。
- **误区：平方可积就是可积。** 正解：平方可积（$L^2$）强于可积（$L^1$）并蕴含一致可积性；但局部平方可积只保证局部鞅，与全局可积不同。

## 自查问题

1. 对简单可料过程定义 Itô 积分并证明 Itô 等距。
2. 解释为什么 Itô 积分需要可料性，并说明使用左端点与使用其他选点会带来什么差别。
3. 如何从简单过程延拓到 $\mathcal L^2$？又如何用局部化处理 $\int H_s^2ds<\infty$ a.s. 的过程？
4. 说明 Itô 积分 $\int HdB$ 是鞅、局部鞅还是平方可积鞅的判断条件，并计算它的二次变差。
5. 计算 $\int_0^t B_s\,dB_s$，并与 Stratonovich 积分比较；简述 Brownian 鞅表示定理的内容。

以上问题的详细解答与相关练习见 `math/stochastic-calculus/ito-integral` 的习题。