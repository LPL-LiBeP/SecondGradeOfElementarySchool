---
id: math/stochastic-calculus/continuous-martingales
title: 连续时间鞅
subject: math
course: 随机分析
courseSlug: stochastic-calculus
order: 1
difficulty: 4
prerequisites: [math/stochastic-processes/brownian-martingale]
related: []
tags: [鞅, 停时, 可选停时定理, 一致可积]
---

# 连续时间鞅

## 定位

离散时间的鞅把“公平游戏”形式化，而随机分析面对的是连续时间的过程：Brownian 运动、扩散、随机积分。本节点把鞅、停时、可选停时、Doob 不等式与 Doob–Meyer 分解推广到连续时间，为 Itô 积分提供基础框架：Itô 积分本质上是一类连续局部鞅，而“局部鞅与真鞅的区别”“何时可以应用可选停时定理”正是后续测度变换、随机微分方程中反复出现的核心问题。

## 知识清单

- 滤子、适应的过程、通常条件（右连续、完备）；
- 连续时间鞅、下鞅、局部鞅、平方可积鞅；
- 停时、停时 $\sigma$-代数、首次到达时；
- 可选停时定理（有界停时、一致可积鞅、局部化）；
- Doob 极大不等式与 Doob $L^p$ 不等式；
- 鞅收敛定理：$L^1$ 有界、一致可积、$L^p$ 有界；
- 一致可积性及 UI 鞅的终值表示；
- Doob–Meyer 分解；
- 二次变差 $\langle M\rangle$、互变差 $\langle M,N\rangle$ 与连续局部鞅的稳定性。

## 核心内容

### 1. 滤子与连续时间鞅

给定概率空间 $(\Omega,\mathcal F,P)$，滤子 $(\mathcal F_t)_{t\ge0}$ 是递增的子 $\sigma$-代数族。通常加入两条**通常条件**：右连续 $\mathcal F_t=\bigcap_{s>t}\mathcal F_s$，且每个 $\mathcal F_t$ 包含 $\mathcal F$ 中的零测集。随机过程 $(X_t)$ 称为**适应的**，若 $X_t$ 对每个 $t$ 为 $\mathcal F_t$-可测。连续时间的讨论总假定已取右连续、完备的版本，否则停时、修正定理等会出现技术性漏洞。

适应且可积的过程 $M$ 称为**鞅**，若对一切 $0\le s\le t$ 有

$$\mathbb E[M_t\mid\mathcal F_s]=M_s\qquad\text{a.s.}$$

若 $\mathbb E[M_t\mid\mathcal F_s]\ge M_s$ 则称下鞅，相应地 $\le$ 为上鞅。若存在停时序列 $\tau_n\uparrow\infty$ a.s.，使每个 $M^{\tau_n}=(M_{t\wedge\tau_n})$ 都是一致可积鞅（或用“真鞅”的局部化定义），则称 $M$ 为**局部鞅**。若 $\sup_t\mathbb E[M_t^2]<\infty$，称 $M$ 为平方可积鞅；此时 $M$ 是 $L^2$ 有界鞅，因而是一致可积的。

**基本例子：** Brownian 运动 $B_t$ 是连续鞅；$B_t^2-t$ 也是鞅；Poisson 过程的补偿 $N_t-\lambda t$ 是带跳跃的鞅；指数鞅 $\exp(\lambda B_t-\frac12\lambda^2t)$ 是鞅（$\lambda\in\mathbb R$ 固定）。

### 2. 停时与停时 $\sigma$-代数

$[0,\infty]$ 取值的随机变量 $\tau$ 称为**停时**，若对每个 $t\ge0$，$\{\tau\le t\}\in\mathcal F_t$。直观上，“到时刻 $t$ 为止是否已经触发”是可以在 $t$ 时知道的，不需要预知未来。首次到达时 $\tau_A=\inf\{t\ge0:X_t\in A\}$（$X$ 连续适应、$A$ 闭集）是停时；首次进入开集的时刻在通常条件下也是停时。

停时 $\sigma$-代数定义为 $\mathcal F_\tau=\{A\in\mathcal F: A\cap\{\tau\le t\}\in\mathcal F_t,\ \forall t\}$；当 $\tau$ 有界时，它刻画了“站在时刻 $\tau$ 时能得到的信息”。停止过程 $X^\tau_t=X_{t\wedge\tau}$ 在 $\{\tau<\infty\}$ 上取 $X_\tau$。可料 $\sigma$-代数由左连续适应过程生成；连续适应过程是可料的，这一事实在 Doob–Meyer 分解与随机积分中都会用到。

关键事实：若 $M$ 是鞅、$\tau$ 是停时且适当可积，则 $M^\tau$ 仍是鞅。由此对任意有界停时 $\tau$ 有 $\mathbb E[M_\tau]=\mathbb E[M_0]$。

### 3. 可选停时定理

**定理（可选停时，有界版本）** 设 $M$ 是鞅，$\sigma,\tau$ 是停时且存在常数 $T$ 使 $\sigma\le\tau\le T$ 有界，则

$$\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma\qquad\text{a.s.}$$

证明思路：对有界停时用离散化把 $\sigma,\tau$ 逼近为取有限个值的停时，在离散情形用停时分解直接验证；再取极限。连续参数下还可先证 $M^\tau$ 为鞅，再对 $\mathcal F_\sigma$ 用可测性。

对无界停时，结论需要附加条件：若 $M$ 是一致可积鞅，则对几乎处处有限的停时 $\sigma\le\tau$，上述结论仍成立（前提是相应可积性；可由 UI 鞅的终值 $M_\infty$ 与向后鞅收敛得到）；对局部鞅，只能对局部化之后的停时 $M^{\tau_n}$ 应用。

**反例（为什么不能对任意停时用）：** 设 $B$ 是从 $0$ 出发的 Brownian 运动，$\tau=\inf\{t:B_t=1\}$。$\tau$ 是停止时间，且 $B_\tau=1$ a.s.。若误用可选停时定理，会得到 $1=\mathbb E[B_\tau]=\mathbb E[B_0]=0$。问题在于 $B$ 不是一致可积鞅（$\mathbb E|B_t|\to\infty$），停止过程 $B_{t\wedge\tau}$ 的族也不是一致的；事实上 $\mathbb E[B_{t\wedge\tau}]=0$ 对所有 $t$ 成立，但极限 $\mathbb E[B_\tau]=1$，说明积分与极限不能交换。

### 4. Doob 不等式与鞅收敛

以下设 $0\le s\le t$ 或 $0\le t\le T$。

**Doob 极大不等式：** 若 $M$ 是鞅，则对 $\lambda>0$

$$\lambda\,\mathbb P\Bigl(\sup_{t\le T}|M_t|\ge\lambda\Bigr)\le\mathbb E|M_T|.$$

若 $X$ 是非负下鞅，还有 $\lambda\,\mathbb P(\sup_{t\le T}X_t\ge\lambda)\le\mathbb E[X_T]$。

**Doob $L^p$ 不等式：** 对 $p>1$ 与鞅 $M$，

$$\mathbb E\Bigl[\bigl(\sup_{t\le T}|M_t|\bigr)^p\Bigr]\le\Bigl(\frac{p}{p-1}\Bigr)^p\mathbb E|M_T|^p.$$

证明直觉：极大不等式可由“首次越过 $\lambda$”的停时 $\tau_\lambda$ 加可选停时得到：在 $\{\tau_\lambda\le T\}$ 上有 $|M_{\tau_\lambda}|\ge\lambda$，于是 $\lambda\mathbb P(\tau_\lambda\le T)\le\mathbb E[|M_{\tau_\lambda}|1_{\{\tau_\lambda\le T\}}]\le\mathbb E|M_T|$；$L^p$ 不等式则用分布函数积分/分部积分从极大不等式推出。

**鞅收敛定理：**

- 若 $(M_t)$ 是一致可积鞅，则存在 $M_\infty\in L^1(\mathcal F_\infty)$，使得 $M_t\to M_\infty$ a.s. 且 $M_t\to M_\infty$ 在 $L^1$ 中，并且 $M_t=\mathbb E[M_\infty\mid\mathcal F_t]$；
- 更一般地，若 $\sup_t\mathbb E|M_t|<\infty$，则 $M_t$ 几乎必然收敛到某个 $M_\infty$（但 $L^1$ 收敛未必成立）；
- 若对某个 $p>1$，$\sup_t\mathbb E|M_t|^p<\infty$，则 $M_t\to M_\infty$ 在 $L^p$ 中且几乎必然，$M_\infty\in L^p$。

一致可积性（UI）的刻画：$\{M_t\}$ 一致可积当且仅当 $M_t\to M_\infty$ 在 $L^1$ 中；$L^p$ 有界（$p>1$）推出 UI；反之 UI 不必 $L^2$ 有界。理解“$L^1$ 有界但非 UI”的最简单例子是一族概率质量逃逸到无穷的密度。

### 5. Doob–Meyer 分解与二次变差

**Doob–Meyer 分解**（连续下鞅版本）：若 $(X_t)$ 是连续下鞅，则存在唯一的分解

$$X_t=X_0+M_t+A_t,$$

其中 $M$ 是连续局部鞅，$M_0=0$；$A$ 是连续、适应、非降、可料、有限变差过程，$A_0=0$。对局部鞅，可写成 $M=M_0+\tilde M+V$，其中 $\tilde M$ 为局部鞅，$V$ 为可料有限变差过程；此时 $V$ 不保证单调。可料性保证 $A$ 不能“偷看未来”，也是唯一性的关键。

**二次变差：** 对连续局部鞅 $M$（$M_0$ 给定），存在唯一的连续适应有限变差过程 $\langle M\rangle$，$\langle M\rangle_0=0$，使

$$M_t^2-\langle M\rangle_t$$

为局部鞅；$\langle M\rangle$ 称为 $M$ 的二次变差。它也可由分割的极限刻画：

$$\langle M\rangle_t=\lim_{|\Pi|\to0}\sum_i (M_{t_{i+1}}-M_{t_i})^2\quad(\text{依概率}).$$

对两个连续局部鞅 $M,N$，极化给出互变差 $\langle M,N\rangle$，使 $M_tN_t-\langle M,N\rangle_t$ 为局部鞅，且

$$\langle M,N\rangle_t=\frac12\bigl(\langle M+N\rangle_t-\langle M\rangle_t-\langle N\rangle_t\bigr).$$

性质：$\langle M\rangle$ 非降、$t\mapsto\langle M\rangle_t$ 连续；对 Brownian 运动有 $\langle B\rangle_t=t$；对 $M_t=\int_0^t H_s\,dB_s$ 有 $\langle M\rangle_t=\int_0^t H_s^2\,ds$。若 $M$ 是局部鞅，停止后 $\langle M^\tau\rangle_t=\langle M\rangle_{t\wedge\tau}$。更重要的是，平方可积鞅 $M$ 满足 $\mathbb E[M_t^2]=\mathbb E[M_0^2]+\mathbb E\langle M\rangle_t$（在 $\langle M\rangle_t$ 可积时）；若 $\sup_t\mathbb E[M_t^2]<\infty$，则 $\mathbb E\langle M\rangle_\infty<\infty$。

连续局部鞅与鞅的一个细微差别是：局部鞅不必一致可积，甚至不必是鞅。经典的严格局部鞅是三维 Bessel 过程 $R$ 的倒数 $1/R_t$：它是非负局部鞅但不是鞅，$\mathbb E[1/R_t]<\mathbb E[1/R_0]$。非负局部鞅总是上鞅，它成为鞅当且仅当期望保持不变。这提醒我们：导数、测度变换中的 Radon–Nikodym 过程往往只保证局部鞅性质，必须额外检验 UI 或鞅性。

## 关键推导与直觉

**可选停时为什么成立。** 对鞅 $M$ 与停时 $\tau$，停止过程 $M^\tau$ 在 $\{\tau\le t\}$ 上只能看到 $\mathcal F_\tau$ 中的信息，因此仍是鞅。对有界停时 $\sigma\le\tau\le T$，把 $\sigma,\tau$ 用取有限值的停时逼近；离散情形下直接由鞅定义逐段相消即可得 $\mathbb E[M_\tau\mid\mathcal F_\sigma]=M_\sigma$。取极限时要控制可积性，这正是“有界/UI”假设的来源。直觉上：鞅在任意“不偷看未来”的停止时刻依然平均不变；一旦停时可能由未来信息触发（例如等 Brownian 第一次到达 1），平均就可能被扭曲。

**Doob 极大不等式的证明图像。** 令 $\tau_\lambda=\inf\{t\le T:|M_t|\ge\lambda\}$。把“在 $[0,T]$ 内曾越过 $\lambda$”这一事件分解到停时 $\tau_\lambda$ 上，再用 $|M|$ 的下鞅性与可选停时，得到 $\lambda\mathbb P(\tau_\lambda\le T)\le\mathbb E|M_T|$。要点是“越过水平时刻的期望值”被终值期望控制；$L^p$ 不等式进一步用 $\int_0^\infty p\lambda^{p-1}\mathbb P(M^*>\lambda)d\lambda$ 得到。

**二次变差的直觉。** 连续局部鞅的路径“没有可预测的漂移”，其增量在条件期望下为零、条件方差由 $\langle M\rangle$ 描述。把 $M^2$ 写成鞅加上一个非降过程：对 $M_t^2$ 应用 Doob–Meyer 分解，其补偿项 $A$ 正是 $\langle M\rangle$；离散情形 $M_t^2-\sum(\Delta M_i)^2$ 为鞅，连续情形平方和极限存在并等于 $\langle M\rangle$。对 Brownian 运动，微观增量方差为时间增量，故累计二次变差恰为 $t$；对一般鞅它是随路径变化的时钟。

**UI 与终值表示。** 若 $M$ 是一致可积鞅，则 $M_t=\mathbb E[M_\infty\mid\mathcal F_t]$，$M_\infty$ 是“终值”；反之，任何 $\xi\in L^1$ 给出的 $M_t=\mathbb E[\xi\mid\mathcal F_t]$ 都自动一致可积（因为条件期望族是 UI 的）。严格局部鞅之所以不 UI，是因为它的“终值”不能无损地把质量留住：在局部化时间之前期望守恒，局部化时间趋于无穷时质量流失，故期望下降。

## 常见误区

- **误区：局部鞅就是鞅。** 正解：局部鞅只要求局部地（被停时局部化后）成为鞅；非负局部鞅是上鞅，但不一定期望守恒，例如三维 Bessel 过程的倒数 $1/R_t$。在应用可选停时或求期望前必须检验 UI 或局部化路径。
- **误区：可选停时定理对任何停时都成立。** 正解：需要停时有界，或鞅一致可积（或对局部鞅先局部化）。Brownian 运动到首次到达 1 的停时 $\tau$ 满足 $B_\tau=1$，却 $\mathbb E B_\tau=1\ne0=\mathbb E B_0$，正是反例。
- **误区：鞅总是几乎必然收敛。** 正解：需 $\sup_t\mathbb E|M_t|<\infty$（或 UI）才能保证 a.s. 收敛；$B_t$ 是鞅但不收敛。$L^1$ 有界只给 a.s. 收敛，$L^1$ 收敛还需要 UI。
- **误区：一致可积等价于 $L^1$ 有界。** 正解：UI 更强；$L^1$ 有界不能保证一致可积。$L^p$ 有界（$p>1$）才推出 UI。
- **误区：Doob–Meyer 分解中的有限变差项任意。** 正解：对下鞅，$A$ 必须非降且可料；对局部鞅，$V$ 必须可料。缺少可料性会破坏唯一性，也无法保证分解与停时、随机积分相容。
- **误区：连续局部鞅的二次变差等于 $t$。** 正解：只有 Brownian 运动等特殊过程有 $\langle B\rangle_t=t$；一般 $\langle M\rangle_t$ 是随机的，且仅凭 $\langle M\rangle$ 无法确定鞅的分布。若 $\langle M\rangle_t=t$，则由 Lévy 特征刻画，$M$ 才是 Brownian 运动。
- **误区：Doob 最大不等式可用 $\sup_t\mathbb E|M_t|$ 等量代替 $\mathbb E|M_T|$。** 正解：不等式中的控制项是固定终端 $T$ 的 $|M_T|$（或下鞅的 $X_T$），一般不能换成其他量。

## 自查问题

1. 写出连续时间鞅、局部鞅与一致可积鞅的定义，并说明“局部鞅不必是鞅”的一个例子。
2. 叙述可选停时定理，说明有界性/一致可积性条件在哪里使用；用 Brownian 运动首次到达 1 的停时解释误用会出什么错。
3. 证明 Doob 极大不等式，并由它推出 $L^p$ 极大不等式。
4. 陈述鞅收敛定理，比较 $L^1$ 有界、一致可积、$L^p$ 有界三种条件的结论差异。
5. 写出 Doob–Meyer 分解与二次变差的定义，解释 $M_t^2-\langle M\rangle_t$ 为局部鞅的含义，并计算 $B_t$ 与 $\int_0^t H_s\,dB_s$ 的二次变差。

以上问题的详细解答与相关练习见 `math/stochastic-calculus/continuous-martingales` 的习题。