---
id: math/analysis/parametric-integral
title: 含参变量积分
subject: math
course: 数学分析
courseSlug: analysis
order: 15
difficulty: 4
prerequisites: [math/analysis/definite-integral, math/analysis/function-series]
related: []
tags: [含参积分, 一致收敛, Euler积分]
---

# 含参变量积分

## 定位

含参变量积分把积分看成参数的函数：$I(x)=\int_a^b f(x,t)\,dt$ 或 $I(x)=\int_a^{\infty}f(x,t)\,dt$。研究它是否连续、可导、可积，以及能否交换积分号与极限/求导/积分次序。这是微积分中"带参数的极限过程"的最终综合运用：一致收敛控制极限，Leibniz 法则给出求导公式，而 Euler 积分（$\Gamma$、$B$ 函数）是含参反常积分的典型应用。

## 知识清单

- 含参正常积分的连续性、可导性（Leibniz 求导公式）
- 含参正常积分的积分次序交换
- 含参反常积分的一致收敛
- 含参反常积分的连续性、可导性、可积性
- 一致收敛判别：Weierstrass 判别法、Dirichlet 判别法、Abel 判别法
- Euler 积分：$\Gamma$ 函数与 $B$ 函数的定义、性质与关系
- 典型技巧：引入参数求积分、积分号下求导

## 核心内容

### 1. 含参正常积分

设 $f(x,t)$ 在矩形 $[a,b]\times[c,d]$ 上连续，定义

$$
I(x)=\int_a^b f(x,t)\,dt,\qquad x\in[c,d].
$$

**连续性**：$I(x)$ 在 $[c,d]$ 上连续。证明：$f$ 在紧矩形上一致连续，故

$$
|I(x)-I(x_0)|\le\int_a^b|f(x,t)-f(x_0,t)|\,dt\to0.
$$

**可导性与 Leibniz 公式**：若 $f$ 与 $f_x$ 在 $[a,b]\times[c,d]$ 上连续，则 $I$ 可导且

$$
I'(x)=\int_a^b\frac{\partial f}{\partial x}(x,t)\,dt.
$$

若积分上下限也依赖 $x$：

$$
I(x)=\int_{u(x)}^{v(x)}f(x,t)\,dt,
$$

则（$f,f_x$ 连续，$u,v$ 可导）

$$
I'(x)=f(x,v(x))v'(x)-f(x,u(x))u'(x)+\int_{u(x)}^{v(x)}f_x(x,t)\,dt.
$$

**积分次序交换**：若 $f$ 在矩形上连续，则

$$
\int_c^d\left(\int_a^b f(x,t)\,dt\right)dx
=\int_a^b\left(\int_c^d f(x,t)\,dt\right)dx.
$$

这其实就是二重积分的 Fubini 定理。

**证明要点**：可导性用的是

$$
\frac{I(x+h)-I(x)}{h}-\int_a^b f_x(x,t)\,dt
=\int_a^b\left(\frac{f(x+h,t)-f(x,t)}{h}-f_x(x,t)\right)dt,
$$

需用 $f_x$ 在紧集上的一致连续性来控制差商对整个区间的积分误差；仅 $f$ 连续不够，$f_x$ 连续（或至少包含 $x$ 的区间上一致连续）是必要条件。

### 2. 含参反常积分的一致收敛

设 $I(x)=\int_a^{\infty}f(x,t)\,dt$，$x\in[c,d]$（或区间 $E$）。称它**一致收敛**，若对任意 $\varepsilon>0$，存在只依赖 $\varepsilon$ 的 $M>0$，使当 $B>M$ 时，对一切 $x\in E$ 有

$$
\left|\int_B^{\infty}f(x,t)\,dt\right|<\varepsilon.
$$

等价地，对任意 $\varepsilon>0$，存在 $M$，使当 $B',B>M$ 时，对一切 $x\in E$，

$$
\left|\int_{B}^{B'}f(x,t)\,dt\right|<\varepsilon.
$$

这就是一致收敛的 Cauchy 准则。**一致收敛的 Weierstrass 判别法**：若 $|f(x,t)|\le M(t)$ 对一切 $x\in E$、$t\ge a$ 成立，且 $\int_a^\infty M(t)\,dt$ 收敛，则 $\int_a^\infty f(x,t)\,dt$ 在 $E$ 上一致收敛。另外还有 Dirichlet 与 Abel 型判别法（含参版本）：前者要求 $\int_a^A f(x,t)\,dt$ 关于 $x$ 一致有界，且 $g(x,t)$ 关于 $t$ 单调、对 $x$ 一致趋于 $0$；后者要求 $\int_a^\infty f(x,t)\,dt$ 一致收敛，$g(x,t)\to g(x)$ 一致且关于 $t$ 单调、一致有界。

### 3. 一致收敛下的性质

设 $f(x,t)$ 在 $[c,d]\times[a,\infty)$ 上连续（或分段连续），$\int_a^\infty f(x,t)\,dt$ 在 $[c,d]$ 上一致收敛，则：

1. $I(x)=\int_a^\infty f(x,t)\,dt$ 在 $[c,d]$ 上连续；
2. 可逐项积分：$\int_c^d I(x)\,dx=\int_a^\infty\left(\int_c^d f(x,t)\,dx\right)dt$；
3. 若 $f_x$ 连续、$\int_a^\infty f_x(x,t)\,dt$ 在 $[c,d]$ 上一致收敛，则 $I$ 可导且 $I'(x)=\int_a^\infty f_x(x,t)\,dt$。

注意：第 3 条要求的是 $\int f_x$ 一致收敛，而不是 $\int f$ 一致收敛；两条要分别验证。若 $\int f$ 一致收敛而 $\int f_x$ 不一致收敛，不能交换求导与积分。瑕积分（奇点在有限端或内部）的讨论完全类似，把 $\infty$ 换成瑕点即可；对两端无穷或内部有瑕点的情况，分段处理。

### 4. Euler 积分

**Gamma 函数**（第二类 Euler 积分）：

$$
\Gamma(s)=\int_0^{\infty}x^{s-1}e^{-x}\,dx,\qquad s>0.
$$

在 $s>0$ 上收敛（$x\to0^+$ 时相当于 $\int_0x^{s-1}dx$，需 $s>0$；$x\to\infty$ 时 $e^{-x}$ 控制）。性质：

- $\Gamma(s+1)=s\,\Gamma(s)$。由分部积分：$\Gamma(s+1)=\int_0^\infty x^s e^{-x}dx=[-x^se^{-x}]_0^\infty+s\int_0^\infty x^{s-1}e^{-x}dx=s\Gamma(s)$（边界项为 $0$）。
- $\Gamma(n)=(n-1)!$（正整数 $n$）。
- $\Gamma(1/2)=\sqrt\pi$（由 $u=\sqrt x$ 化为 Gaussian 积分，或用二重积分极坐标求得）。
- $\Gamma(s)$ 在 $s>0$ 上连续；在 $s>0$ 的每个有界闭区间上，可逐次求导：$\Gamma^{(n)}(s)=\int_0^\infty(\ln x)^n x^{s-1}e^{-x}dx$。
- 余元公式 $\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s}$（$0<s<1$）；倍元公式（Legendre）：
  $$
  \Gamma(s)\Gamma\left(s+\frac12\right)=2^{1-2s}\sqrt\pi\,\Gamma(2s).
  $$

**Beta 函数**（第一类 Euler 积分）：

$$
B(p,q)=\int_0^1 x^{p-1}(1-x)^{q-1}\,dx,\qquad p>0,\ q>0.
$$

性质：$B(p,q)=B(q,p)$（作代换 $x=1-t$）；$B(p,q)$ 关于 $p,q$ 连续可导。与 $\Gamma$ 的关系（$p,q>0$）：

$$
B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}.
$$

例如 $B(1/2,1/2)=\pi$，$B(2,1)=\frac12$，均与公式一致。

### 5. 引入参数求积分：典型方法

含参积分的一个典型应用是人为引入参数、用积分号下求导算出原本难算的积分。例如：

- 对 $I(a)=\int_0^{\infty}e^{-ax}\frac{\sin bx}{x}\,dx$（$a>0$）在积分号下对 $b$ 求导得 $\int_0^\infty e^{-ax}\cos bx\,dx=\frac{a}{a^2+b^2}$，再由 $I(0)=0$ 积分得 $I(b)=\arctan\frac ba$。
- $\int_0^\infty\frac{\arctan bx}{x(1+x^2)}\,dx$ 之类可对参数求导化为有理积分；需先验证求导后积分一致收敛（或用收敛因子 $e^{-\varepsilon x}$ 并在最后令 $\varepsilon\to0$）。

**重要提醒**：在积分号下求导必须验证一致性条件；不能仅因逐点收敛就交换极限/积分与求导。若被积函数中的参数只在积分号内，还要注意求导后积分的收敛性。

## 关键推导与直觉

### Leibniz 公式的误差控制

$I'(x)=\int f_x\,dt$ 成立，实质是极限 $\lim_{h\to0}\int_a^b\frac{f(x+h,t)-f(x,t)}{h}dt$ 可以移进积分号。若 $f_x$ 在紧矩形上连续，则一致连续保证差商在整个 $t\in[a,b]$ 上一致地趋于 $f_x(x,t)$（含 $h$ 与 $t$ 的联合控制），从而控制积分。仅 $f$ 连续或仅有逐点收敛不够。

### 含参反常积分的一致性为什么必要

 $\int_a^\infty f(x,t)\,dt$ 是关于参数 $x$ 的一族"截断积分" $I_B(x)=\int_a^B f(x,t)\,dt$ 的极限。若截断对 $x$ 一致收敛，则 $I_B$ 的连续性、可积性、可导性可以一致地传给极限函数 $I$；若只是逐点收敛，极限函数可能不连续，求导与积分也无法交换。这与函数项级数的一致收敛完全平行：积分只是连续参数版本的求和。

### Gamma 函数递推的边界项

分部积分中 $[-x^se^{-x}]_0^\infty$ 在 $s>0$ 时两端都为 $0$：$x\to0$ 时 $x^s\to0$，$x\to\infty$ 时指数衰减，故边界项消失，留下 $s\Gamma(s)$。这就是 $\Gamma(n+1)=n!$ 的来源，也是 $\Gamma(1/2)=\sqrt\pi$ 能够通过递推与倍元公式出现的原因。

## 常见误区

- **误区：$f(x,t)$ 对每个 $t$ 连续就足以推出 $I(x)$ 连续。** → 正解：需要 $f$ 在矩形上关于 $(x,t)$ 一致连续（如连续），或积分关于 $x$ 一致；仅有逐点连续性不够。
- **误区：总可以在积分号下对参数求导。** → 正解：需 $f_x$ 连续（正常积分）或 $\int f_x$ 一致收敛（反常积分）；否则不一定能交换。
- **误区：含参反常积分 $\int f$ 一致收敛就保证 $\int f_x$ 一致收敛，从而可求导。** → 正解：两者需分别验证，$f$ 的一致收敛不能推出导函数积分的一致收敛。
- **误区：Gamma 函数可以在全体实数上由 $\int_0^\infty x^{s-1}e^{-x}dx$ 定义。** → 正解：该积分在 $0$ 端收敛要求 $s>0$，定义域为 $s>0$；其他区域需解析延拓，不是此积分本身。
- **误区：$\Gamma(s+1)=\Gamma(s)$。** → 正解：应为 $\Gamma(s+1)=s\Gamma(s)$；由此 $\Gamma(n)=(n-1)!$，$\Gamma(1)=1$。
- **误区：$B(p,q)$ 对 $p,q$ 的任何正负值都有定义。** → 正解：需 $p>0,q>0$，否则在 $x=0$ 或 $x=1$ 端发散。
- **误区：用 Dirichlet 判别法时 $g(x,t)$ 关于 $t$ 的单调性可以省。** → 正解：Dirichlet/Abel 型判别法要求 $g$ 关于 $t$ 单调（对每个 $x$），并一致趋于 $0$（或有界收敛），缺一不可。

## 自查问题

1. 写出 Leibniz 求导公式（上下限也依赖参数的情形），并说明各条件的作用。
2. 证明：若 $f$ 在矩形上连续，则 $I(x)=\int_a^b f(x,t)\,dt$ 在闭区间上连续。
3. 讨论 $\int_0^{\infty}e^{-xt}\sin t\,dt$ 对 $x$ 的一致收敛性（$x\in[\delta,+\infty)$），并求其值。
4. 由 $\Gamma(s+1)=s\Gamma(s)$ 推导 $\Gamma(n)=(n-1)!$ 并求 $\Gamma(1/2)$。
5. 验证 $B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ 中 $p=q=1/2$ 的情形，并说明所用条件。

（答案与解析见对应习题：`math/analysis/parametric-integral#1` 等。）
