---
id: math/real-analysis/convergence-theorems
title: 收敛定理
subject: math
course: 实变函数
courseSlug: real-analysis
order: 5
difficulty: 4
prerequisites: [math/real-analysis/lebesgue-integral]
related: [math/probability/limit-theorems]
tags: [单调收敛定理, 控制收敛定理, Fatou引理, 几乎处处收敛]
---

# 收敛定理

## 定位

Lebesgue 积分真正的威力不在于能积更多函数，而在于它给出了一套系统的"积分与极限交换"定理。本节在 Lebesgue 积分定义的基础上证明单调收敛定理、Fatou 引理与控制收敛定理，并梳理几乎处处收敛、依测度收敛与 $L^1$ 收敛的关系。它上承积分定义，下接 $L^p$ 空间与 Fubini 定理的证明，也是概率论中极限定理的测度论基础。

## 知识清单

- 几乎处处收敛、依测度收敛与 $L^p$ 收敛的定义及相互关系
- Egorov 定理与 Riesz 子列定理（回顾）
- 单调收敛定理（MCT）及其级数形式
- Fatou 引理
- 控制收敛定理（DCT）与有界收敛定理
- 一致可积性与 Vitali 收敛定理（了解）
- 交换积分与极限时各条件的作用及反例

## 核心内容

### 1. 三种收敛方式

设 $(X,\mathcal A,\mu)$ 为测度空间，$f_n,f$ 为其上可测且几乎处处有限的函数。

- **几乎处处收敛**：存在零测集 $N$，当 $x\notin N$ 时 $f_n(x)\to f(x)$，记作 $f_n\to f$ a.e.。
- **依测度收敛**：对每个 $\eta>0$，
$$
\mu\bigl(\{x:|f_n(x)-f(x)|\ge\eta\}\bigr)\to0.
$$
- **$L^p$ 收敛**（$p\ge1$）：$\|f_n-f\|_p=\bigl(\int_X|f_n-f|^p\,d\mu\bigr)^{1/p}\to0$；$p=1$ 时就是 $\int_X|f_n-f|\,d\mu\to0$。

在有限测度空间上三者关系最强：$L^p$ 收敛 $\Rightarrow$ 依测度收敛（由 Chebyshev 不等式），依测度收敛 $\Rightarrow$ 存在子列几乎处处收敛；而几乎处处收敛在有限测度下又"几乎一致"（Egorov 定理）。但反向一般都不成立，具体反例见后文与"常见误区"。

### 2. 单调收敛定理

**定理（单调收敛定理，MCT）** 设 $f_n$ 可测，$0\le f_1\le f_2\le\cdots$，且 $f_n\to f$ a.e.。则
$$
\lim_{n\to\infty}\int_X f_n\,d\mu=\int_X f\,d\mu,
$$
两端均允许为 $+\infty$。

非负性是本质的：没有它，"递增"并不能阻止正负部分的误差。一个直接推论是**非负级数的逐项积分**：
$$
\int_X\sum_{k=1}^\infty u_k\,d\mu=\sum_{k=1}^\infty\int_X u_k\,d\mu,\qquad u_k\ge0\ \text{可测}.
$$

证明思路：先取定一个满足 $0\le\varphi\le f$ 的简单函数 $\varphi$。对任意 $0<c<1$，集合 $E_n=\{f_n\ge c\varphi\}$ 满足 $E_n\uparrow X$（因为 $f_n\uparrow f\ge\varphi$），于是由 $\int_{E_n}\varphi$ 是有限个"常数乘测度"之和及测度的下连续性，$\int_{E_n}\varphi\to\int_X\varphi$。再用 $f_n\ge c\varphi$ 在 $E_n$ 上积分，得
$$
\int_X f_n\,d\mu\ge c\int_{E_n}\varphi\,d\mu\to c\int_X\varphi\,d\mu.
$$
令 $n\to\infty$ 再令 $c\uparrow1$，得 $\lim_n\int f_n\ge\int\varphi$；对所有 $\varphi\le f$ 取上确界即得 $\lim_n\int f_n\ge\int f$。反向不等式由 $f_n\le f$ 与积分的单调性直接给出。

**递减版本**常配合控制条件使用：若 $f_1\in L^1$ 且 $f_n\downarrow f$ a.e.，则 $\int f_n\to\int f$。证明只需对 $f_1-f_n\ge0$ 用 MCT。这里 $f_1\in L^1$ 不可省：在 $\mathbb R$ 上取 $f_n=\mathbf 1_{[n,\infty)}$，则 $f_n\downarrow0$，但 $\int f_n=+\infty$，与 $\int0=0$ 不相等。

### 3. Fatou 引理

**引理（Fatou）** 设 $f_n\ge0$ 可测，则
$$
\int_X\liminf_{n\to\infty}f_n\,d\mu\le\liminf_{n\to\infty}\int_X f_n\,d\mu.
$$

证明：令 $g_n=\inf_{k\ge n}f_k$，则 $0\le g_n\uparrow\liminf_k f_k$，且 $g_n\le f_n$。由 MCT 与积分的单调性，
$$
\int_X\liminf_k f_k\,d\mu=\lim_n\int_X g_n\,d\mu\le\liminf_n\int_X f_n\,d\mu.
$$

Fatou 引理不要求 $f_n$ 几乎处处收敛，也不要求 $\mu(X)<\infty$，但**非负性不可省**。反例：在 $(0,1)$ 上取 $f_n=-n\mathbf 1_{(0,1/n)}$，则 $f_n\to0$ a.e.，$\int f_n=-1$，而 $\int\liminf f_n=0>-1=\liminf\int f_n$。

不等号可以严格：在 $(0,1)$ 上取 $f_n=n\mathbf 1_{(0,1/n)}$，则 $\liminf f_n=0$，但 $\int f_n=1$，故
$$
\int_X\liminf f_n\,d\mu=0<1=\liminf_n\int_X f_n\,d\mu.
$$
这同时说明"积分与极限交换"需要额外条件。

### 4. 控制收敛定理

**定理（Lebesgue 控制收敛定理，DCT）** 设 $f_n\to f$ a.e.，且存在 $g\in L^1(X,\mu)$ 使 $|f_n|\le g$ a.e. 对一切 $n$ 成立。则 $f\in L^1$，且
$$
\lim_{n\to\infty}\int_X|f_n-f|\,d\mu=0,
\qquad\text{从而}\qquad
\lim_{n\to\infty}\int_X f_n\,d\mu=\int_X f\,d\mu.
$$

证明要点：由 $|f|\le g$ 知 $f\in L^1$，且 $|f_n-f|\le2g$。对非负可测函数 $2g-|f_n-f|$ 用 Fatou 引理，
$$
\int_X2g\,d\mu\le\liminf_n\int_X\bigl(2g-|f_n-f|\bigr)d\mu
=2\int_Xg\,d\mu-\limsup_n\int_X|f_n-f|\,d\mu,
$$
移项得 $\limsup_n\int|f_n-f|\le0$，故 $\int|f_n-f|\to0$，最后由 $\bigl|\int f_n-\int f\bigr|\le\int|f_n-f|$ 得积分收敛。

**有界收敛定理**：若 $\mu(X)<\infty$、$|f_n|\le M$ 且 $f_n\to f$ a.e.，则 $\int f_n\to\int f$。这是 DCT 取 $g=M$ 的特例，之所以要求有限测度，是因为常数 $M$ 只有在 $\mu(X)<\infty$ 时才属于 $L^1$。

DCT 有两个必须检查的条件：**a.e. 收敛**与**同一个可积控制函数**。缺一不可：
- 控制函数不可积：在 $\mathbb R$ 上取 $f_n=\mathbf 1_{[n,n+1]}$，则 $f_n\to0$ 处处成立，能罩住所有 $f_n$ 的函数只能取 $g\equiv1\notin L^1$，而 $\int f_n=1$ 不趋于 $0$。类似地 $f_n=\frac1n\mathbf 1_{[0,n]}$ 一致有界、处处收敛到 $0$，但积分恒为 $1$。
- 没有一致可积性：在 $(0,1)$ 上取 $f_n=n\mathbf 1_{(0,1/n)}$，则 $f_n\to0$ a.e.，但 $\int f_n=1$；尖峰越来越窄、越来越高，任何可积函数都无法同时罩住它们。

### 5. 一致可积与 Vitali 收敛定理（了解）

在有限测度空间上，把 a.e. 收敛升级为 $L^1$ 收敛的精确条件是**一致可积**：对任意 $\varepsilon>0$，存在 $\delta>0$，使得对一切 $n$ 及任意满足 $\mu(E)<\delta$ 的可测集 $E$，都有 $\int_E|f_n|\,d\mu<\varepsilon$。

**Vitali 收敛定理**：设 $\mu(X)<\infty$，$f_n\to f$ a.e.，则 $f_n\to f$ 于 $L^1$ 当且仅当 $\{f_n\}$ 一致可积。DCT 中由 $|f_n|\le g\in L^1$ 可推出 $\{f_n\}$ 一致可积（用积分的绝对连续性），故 DCT 是 Vitali 定理的特例。这也解释了"为什么仅有点态收敛和 $L^1$ 有界还不够"：还需要控制尾部不被小测度集放大。

## 关键推导与直觉

### 1. 三条定理的关系

MCT 是基础：它直接来自非负函数积分的上确界定义，不需要收敛之外的条件。Fatou 引理把"下极限"放进积分，由 MCT 对 $g_n=\inf_{k\ge n}f_k$ 得到；DCT 则把 Fatou 引理用在 $2g-|f_n-f|$ 上，用可积控制 $g$ 把无穷大的"尾部"压住。三者可以排成一条清晰的推理链：
$$
\text{积分定义}\ \Longrightarrow\ \text{MCT}\ \Longrightarrow\ \text{Fatou}\ \Longrightarrow\ \text{DCT}.
$$

### 2. "控制"到底控制了什么

在 $f_n=\frac1n\mathbf 1_{[0,n]}$ 中，函数值处处很小，但"支撑"越来越宽，总面积保持不变。DCT 的控制函数 $g$ 强制所有 $f_n$ 都被一个可积的包络罩住，于是既不会出现越来越高的尖峰，也不会出现越来越宽的"尾巴"。这与"积分的绝对连续性"是同一回事：$L^1$ 函数的质量集中在有限区域、有界高度上；一致可积性就是把这些控制对所有 $n$ 统一起来。

### 3. 为什么 Fatou 的方向是 $\le$

积分对极限的下半连续性：$\int\liminf f_n$ 衡量的是"最终一直留在图形下面的面积"，而 $\liminf\int f_n$ 关注的是"每个下标处的面积"的下极限。前者可能因为面积在越来越窄的高峰之间"逃跑"而更小，所以只能是 $\le$。等式成立需要控制（如 DCT），此时面积无处可逃。

## 常见误区

- **误区：DCT 要求 $f_n$ 单调。** → 正解：DCT 不需要单调，只需要 a.e. 收敛与一个与 $n$ 无关的可积控制函数；单调性是 MCT 的条件。
- **误区：a.e. 收敛且有界就能交换积分与极限。** → 正解：还需有限测度（有界收敛定理）或可积控制。$f_n=\frac1n\mathbf 1_{[0,n]}$ 在 $\mathbb R$ 上一致有界、处处收敛于 $0$，但 $\int f_n=1$；原因是测度无限、控制函数 $1$ 不可积。
- **误区：MCT 对递减序列也无需条件。** → 正解：递减版本需要 $f_1\in L^1$；$f_n=\mathbf 1_{[n,\infty)}$ 给出 $\int f_n=\infty$ 而 $\int\lim f_n=0$。
- **误区：Fatou 引理中可以把 $\liminf$ 换成极限，或把非负条件去掉。** → 正解：$\liminf$ 一般不能换；非负性不能去，$f_n=-n\mathbf 1_{(0,1/n)}$ 破坏结论。
- **误区：a.e. 收敛就能推出依测度收敛。** → 正解：还需 $\mu(X)<\infty$；$\mathbf 1_{(n,\infty)}$ 在 $\mathbb R$ 上 a.e. 收敛到 $0$，但 $\mu(\{|f_n|\ge1\})=\infty$。
- **误区：依测度收敛能推出 a.e. 收敛。** → 正解：只能取出 a.e. 收敛的子列；打字机序列是反例（见可测函数一节）。
- **误区：MCT 的结论对非负但未必单调的序列也成立。** → 正解：单调性不可少；取 $f_n=n\mathbf 1_{(0,1/n)}$，则 $\int f_n=1$ 而 $\int\liminf f_n=0$。

## 自查问题

1. 叙述并证明单调收敛定理；举反例说明非负性与单调性各自不能省。
2. 用 MCT 证明 Fatou 引理；再举一个使 Fatou 不等式严格成立的例子。
3. 证明控制收敛定理；说明控制函数 $g$ 必须与 $n$ 无关且可积。
4. 比较 a.e. 收敛、依测度收敛与 $L^1$ 收敛：哪些蕴含关系成立？在什么条件下成立？各举一个反例。
5. 叙述一致可积的定义与 Vitali 收敛定理，并说明它与 DCT 的关系。

（答案与解析见对应习题：`math/real-analysis/convergence-theorems#1` 等。）
