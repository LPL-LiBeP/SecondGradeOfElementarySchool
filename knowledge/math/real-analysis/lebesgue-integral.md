---
id: math/real-analysis/lebesgue-integral
title: Lebesgue 积分
subject: math
course: 实变函数
courseSlug: real-analysis
order: 4
difficulty: 4
prerequisites: [math/real-analysis/measurable-functions, math/analysis/definite-integral]
related: []
tags: [Lebesgue积分, 简单函数积分, 非负函数积分, 可积函数]
---

# Lebesgue 积分

## 定位

测度与可测函数是为积分准备的工具。本节把 Riemann 积分"沿定义域分割"的做法改成"沿值域分割"，定义 Lebesgue 积分，使之能处理更一般的函数与集合，并让"积分与极限交换"有系统的定理（下一节）。它是后续 $L^p$ 空间、微分定理、Fubini 定理的共同基础。

## 知识清单

- 简单函数的积分定义
- 非负可测函数的积分（上确界定义）
- 一般可测函数的积分与可积性（$\int|f|<\infty$）
- 积分的基本性质：线性、单调、绝对值不等式、集合可加性
- 零测集上的修改与积分为零的判别
- Chebyshev（Markov）不等式
- 积分的绝对连续性
- 与 Riemann 积分的关系：一致之处与差别（反常积分、条件收敛）

## 核心内容

### 1. 动机：为什么要重新定义积分

Riemann 积分把区间 $[a,b]$ 分成小区间，用矩形面积之和逼近。这种"沿 $x$ 轴分割"的方式对间断太多的函数失效：Dirichlet 函数 $1_{\mathbb Q}$ 处处不连续，任何分割的上、下和分别恒为 $1$ 与 $0$，Riemann 不可积。问题不在于"面积"不存在，而在于分割方式太粗——$\mathbb Q$ 点虽然稠密，但测度为零，它们对面积的贡献应为 $0$。

Lebesgue 的想法是**沿 $y$ 轴分割值域**：把函数值分成若干层，每一层对应定义域中的一个集合，用"层高 × 该集合的测度"求和。这正是上一节简单函数逼近的几何含义。因为测度可以处理很一般的集合，这套办法对可测函数普遍适用。

### 2. 简单函数的积分

设 $(X,\mathcal A,\mu)$ 为测度空间，$E\in\mathcal A$。若简单函数写成标准形
$$
\varphi=\sum_{k=1}^{n}a_k\mathbf 1_{E_k},
$$
其中 $E_k\in\mathcal A$ 两两不交、$a_k\in\mathbb R$，则定义
$$
\int_E\varphi\,d\mu=\sum_{k=1}^{n}a_k\,\mu(E_k\cap E).
$$
按习惯约定：$0\cdot\infty=0$。也就是说，取值 $0$ 的层即使测度无穷也不贡献；取值非零的层若测度无穷，积分就是 $\pm\infty$。简单函数的积分与标准形是否"合并同类项"无关，这是定义良好性的基本检查。

### 3. 非负可测函数的积分

设 $f:E\to[0,+\infty]$ 可测。定义
$$
\int_E f\,d\mu=\sup\left\{\int_E\varphi\,d\mu:\ 0\le\varphi\le f,\ \varphi\ \text{为简单函数}\right\}.
$$
这里上确界取遍所有从下方逼近 $f$ 的非负简单函数。若 $f=+\infty$ 在一个正测度集上，则取 $\varphi=n\mathbf 1_{\{f=+\infty\}}$ 得积分 $+\infty$，符合直觉。由上一节的逼近定理，存在非负简单函数列 $\varphi_n\uparrow f$，所以
$$
\int_E f\,d\mu=\lim_{n\to\infty}\int_E\varphi_n\,d\mu;
$$
不过这个等式严格依赖于下一节的单调收敛定理，现阶段把它看作构造性的刻画。

关键约定：非负函数的积分**总有意义**（可以是 $+\infty$），且积分只依赖于 $f$ 在 $E$ 上的值和测度，不受零测集上取值的影响。

### 4. 一般可测函数的积分

对可测函数 $f:E\to\overline{\mathbb R}$，作正部与负部
$$
f^+=\max\{f,0\},\qquad f^-=\max\{-f,0\},\qquad f=f^+-f^-,\quad |f|=f^++f^-.
$$
若 $\int_E f^+\,d\mu$ 与 $\int_E f^-\,d\mu$ 不同时为 $+\infty$，定义
$$
\int_E f\,d\mu=\int_E f^+\,d\mu-\int_E f^-\,d\mu.
$$
若两者都为 $+\infty$，称积分不存在（避免 $\infty-\infty$）。若
$$
\int_E|f|\,d\mu=\int_E f^+\,d\mu+\int_E f^-\,d\mu<+\infty,
$$
则称 $f$ 在 $E$ 上**Lebesgue 可积**，记 $f\in L^1(E,\mu)$。此时 $f$ 在 $E$ 上几乎处处有限。

**可积性准则**：$f$ 可积 $\iff$ $|f|$ 可积。这与 Riemann 意义下的反常积分不同：Lebesgue 积分只定义绝对收敛的积分，$\int_0^\infty\frac{\sin x}{x}\,dx$ 作为反常 Riemann 积分收敛，但 $\int_0^\infty|\frac{\sin x}{x}|\,dx=+\infty$，所以它不是 Lebesgue 可积的。

### 5. 基本性质

以下均设相关函数可积（或非负，积分允许 $+\infty$）。

1. **线性**：$\int_E(\alpha f+\beta g)\,d\mu=\alpha\int_E f\,d\mu+\beta\int_E g\,d\mu$。
2. **单调性**：若 $f\le g$ a.e.，则 $\int_E f\,d\mu\le\int_E g\,d\mu$。
3. **绝对值不等式**：$\left|\int_E f\,d\mu\right|\le\int_E|f|\,d\mu$。
4. **集合可加性**：若 $E=\bigcup_{n=1}^\infty E_n$，$E_n$ 两两不交可测，则对 $f\in L^1(E)$ 有
   $$
   \int_E f\,d\mu=\sum_{n=1}^\infty\int_{E_n}f\,d\mu,
   $$
   且级数绝对收敛（因为 $\sum_n\int_{E_n}|f|\,d\mu\le\int_E|f|\,d\mu<\infty$）。
5. **零测集修改**：若 $f,g$ 可测且 $f=g$ a.e.，则 $\int_E f\,d\mu=\int_E g\,d\mu$（只要积分有意义）。
6. **积分为零的判别**：对可测 $f\ge0$，$\int_E f\,d\mu=0\iff f=0$ a.e.；对 $f\in L^1$，$\int_E|f|\,d\mu=0\iff f=0$ a.e.。原因是
   $$
   \{|f|>0\}=\bigcup_{n=1}^\infty\left\{|f|\ge\frac1n\right\},
   $$
   每一项测度不超过 $n\int_E|f|\,d\mu=0$，故其并为零测集。

**Chebyshev 不等式**：对可测 $f\ge0$ 与 $\lambda>0$，
$$
\mu(\{f\ge\lambda\})\le\frac1\lambda\int_E f\,d\mu.
$$
证明只需在集合 $\{f\ge\lambda\}$ 上比较 $\lambda\le f$ 再积分。它是"控制大偏差集合测度"的基本工具。

### 6. 积分的绝对连续性

**定理**：设 $f\in L^1(E,\mu)$。则对任意 $\varepsilon>0$，存在 $\delta>0$，使得对一切可测 $F\subset E$，只要 $\mu(F)<\delta$，就有
$$
\int_F|f|\,d\mu<\varepsilon.
$$

证明思路：用截断控制"高而窄"的部分。令 $f_n=\min\{|f|,n\}$。由 $0\le f_n\uparrow|f|$ 与单调收敛定理，$\int_E(|f|-f_n)\to0$。取 $n$ 使 $\int_E(|f|-f_n)<\varepsilon/2$，再取 $\delta=\varepsilon/(2n)$。则
$$
\int_F|f|=\int_F(|f|-f_n)+\int_F f_n\le\frac{\varepsilon}{2}+n\mu(F)<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon.
$$
这里"先用截断把无穷大的尾巴切掉，再对剩下的有界部分用测度控制"是典型的 Lebesgue 论证。它对测度而不是对集合的"位置"给出控制，这正是它比 Riemann 可积性更灵活的地方。

### 7. 与 Riemann 积分的关系

设 $f$ 在 $[a,b]$ 上有界。

- **Riemann 可积 $\Rightarrow$ Lebesgue 可积，且积分相等**。可以把 Riemann 和看成某个阶梯函数的积分；Riemann 可积时，这些阶梯函数对应的上、下积分夹住 $f$，极限相同。Lebesgue 判别准则进一步给出：有界函数 $f$ 在 $[a,b]$ 上 Riemann 可积，当且仅当 $f$ 的**不连续点集**是零测集。因此 Riemann 可积函数几乎处处连续，是 Lebesgue 可积函数的一个很窄的子类。
- **Lebesgue 可积不一定 Riemann 可积**：Dirichlet 函数 $1_{\mathbb Q}$ 在 $[0,1]$ 上可测、有界，故 Lebesgue 可积且积分为 $0$，但它在每一点都不连续，Riemann 不可积。
- **反常积分**：对非负函数，Lebesgue 积分与反常 Riemann 积分（取极限）一致；对变号函数，反常 Riemann 积分可能条件收敛，而 Lebesgue 积分要求绝对可积。因此"广义积分收敛"比"Lebesgue 可积"弱，二者不可混为一谈。
- **区域上的积分**：对 $f$ 在可测集 $E$ 上积分，可写 $\int_E f\,dx$；与重积分的关系由 Fubini 定理处理。本课程默认测度为 Lebesgue 测度，也常把 $\int_E f\,dx$ 简记为 $\int_E f$。

## 关键推导与直觉

### 1. 为什么非负函数的积分要用上确界

非负函数 $f$ 未必能由一列简单函数"精确"地一步表示，只能逐步逼近。如果把积分定义为"某个简单函数列的极限"，就必须证明极限与所选逼近列无关。改用上确界定义，可以一次把所有简单函数都考虑进去，定义自动与逼近方式无关；代价是必须证明这个上确界与"从下面逼近的简单函数列极限"一致——这正是下一节单调收敛定理要补上的桥梁。另一个好处是：上确界定义使得单调性、可加性等性质可以直接通过简单函数验证，再取极限传递。

### 2. 水平分割与"面积"的对应

把非负函数 $f$ 的值域分成 ${[k/n,(k+1)/n)}$ 这些层，第 $k$ 层对应集合 $E_{k,n}=\{k/n\le f<(k+1)/n\}$。用高度 $k/n$ 近似这一层，得到简单函数
$$
\varphi_n=\frac1n\sum_{k=0}^\infty k\,\mathbf 1_{E_{k,n}}.
$$
它的积分是 $\frac1n\sum k\,m(E_{k,n})$，正是"层高 $k/n$ 乘集合测度 $m(E_{k,n})$"之和。当 $n\to\infty$，层高趋于 $0$，这个和应趋于下方的面积 $\int f$。所以 Lebesgue 积分可以直观理解为**函数图像下方区域（按 $y$ 轴切条）的面积**；与 Riemann 积分按 $x$ 轴切条的区别只在于分割方向，但切条更细、对函数要求更低，因为每一条的底 $E_{k,n}$ 只要可测就够了。

### 3. 绝对连续性为什么成立

若 $f\in L^1$，它在"高值"区域很窄，在"低值"区域幅度很小。截断 $f_n=\min\{|f|,n\}$ 把高值区域压平，余下误差 $\int(|f|-f_n)$ 由单调收敛趋于 $0$；低值部分则满足 $\int_F f_n\le n\mu(F)$，只要 $F$ 足够小，这个量就足够小。这个"高值靠尾部小、低值靠测度小"的两段控制是 Lebesgue 积分中反复出现的思想：**可积性把无穷大的"高度"和无穷大的"宽度"分开控制**。

## 常见误区

- **误区：Lebesgue 积分就是 Riemann 积分的极限，所以 $\int_0^\infty\frac{\sin x}{x}\,dx$ 可积。** → 正解：Lebesgue 积分按 $\int f=\int f^+-\int f^-$ 定义，要求绝对可积；$\int|\sin x/x|=\infty$，故该函数不是 Lebesgue 可积的。反常 Riemann 积分可以条件收敛。
- **误区：函数可测就一定有积分，或者积分一定有限。** → 正解：非负可测函数积分可以等于 $+\infty$；一般可测函数若正、负部积分都为 $+\infty$，则积分不存在；要积分有限必须 $\int|f|<\infty$。
- **误区：$f\ge0$ 且 $\int_E f=0$ 可以推出 $f$ 处处为零。** → 正解：只能推出几乎处处为零；在零测集上函数可以任意大，积分不变。这个区别正是测度论的常见易错点。
- **误区：可积函数在任意小测度集上的积分也自动小，无需附加条件。** → 正解：这正是"积分的绝对连续性"，它对 $L^1$ 函数成立；但它需要证明，而且若函数只是反常可积（如 $1/x$ 在 $(0,1)$ 上不是 Lebesgue 可积），结论失效。
- **误区：Riemann 可积与 Lebesgue 可积等价。** → 正解：Riemann 可积函数一定 Lebesgue 可积，反之不成立（Dirichlet 函数）。有界函数 Riemann 可积 $\iff$ 不连续点集零测。
- **误区：零测集上的改动可能改变积分。** → 正解：测度完备且积分按几乎处处定义，零测集上的改动不改变 Lebesgue 积分；这也是可以"在零测集上随意取极限"的依据。

## 自查问题

1. 写出简单函数积分的定义，并说明为什么约定 $0\cdot\infty=0$ 是必要的。
2. 如何用简单函数定义非负可测函数的积分？为什么用上确界而不是某个特定的逼近列？
3. 什么是 Lebesgue 可积？说明 $\int|f|<\infty$ 与 $\int f$ 有限的关系，并判断 $\frac{\sin x}{x}$ 在 $(0,\infty)$ 上是否可积。
4. 证明 Chebyshev 不等式，并说明它在"依测度收敛"与"积分控制"之间的桥梁作用。
5. 叙述积分的绝对连续性并给出证明思路；它与 Riemann 积分的哪种性质形成对比？

（答案与解析见对应习题：`math/real-analysis/lebesgue-integral#1` 等。）
