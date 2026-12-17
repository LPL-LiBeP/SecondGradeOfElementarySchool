---
id: math/analysis/improper-integral
title: 反常积分
subject: math
course: 数学分析
courseSlug: analysis
order: 8
difficulty: 3
prerequisites: [math/analysis/definite-integral]
related: [math/probability/random-variables]
tags: [反常积分, 瑕积分, 收敛判别, Cauchy准则]
---

# 反常积分

## 定位

定积分要求积分区间有限、被积函数有界，但物理与概率中常遇到无限区间或无界函数。反常积分用极限定义这两类"广义积分"，把收敛性判断化归为极限存在性；它是概率密度归一化、Gamma 函数与 Fourier 分析的基础。

## 知识清单

- 无穷限反常积分的定义
- 瑕积分（无界函数）的定义与瑕点拆分
- 收敛与绝对收敛、条件收敛
- 反常积分的 Cauchy 收敛准则
- 非负函数的比较判别法与极限形式
- $p$-积分的收敛性
- Dirichlet / Abel 判别法
- 换元、分部积分与 Cauchy 主值

## 核心内容

### 1. 无穷限反常积分

设 $f$ 在 $[a,+\infty)$ 上有定义，且在每个有限区间 $[a,A]$ 上可积。若极限

$$
\lim_{A\to+\infty}\int_a^A f(x)\,dx
$$

存在且有限，则称 $\int_a^{+\infty} f(x)\,dx$ 收敛，极限值就是积分值；否则称发散。类似定义 $\int_{-\infty}^b f$。对 $\int_{-\infty}^{+\infty} f$，要求

$$
\int_{-\infty}^{c} f(x)\,dx\quad\text{与}\quad \int_c^{+\infty} f(x)\,dx
$$

分别收敛（$c$ 任取），两者之和才是积分值；**不能用 $\lim_{A\to+\infty}\int_{-A}^{A} f(x)\,dx$ 代替**。

**Cauchy 准则**：$\int_a^{+\infty}f(x)\,dx$ 收敛 $\iff$ 对任意 $\varepsilon>0$，存在 $A_0$，使当 $A_2>A_1>A_0$ 时

$$
\left|\int_{A_1}^{A_2}f(x)\,dx\right|<\varepsilon.
$$

### 2. 瑕积分

设 $f$ 在 $[a,b)$ 上无界（在 $b$ 附近无界，$b$ 称为瑕点），但在 $[a,b-\eta]$ 上可积。若

$$
\lim_{\eta\to0^+}\int_a^{b-\eta}f(x)\,dx
$$

存在且有限，则称瑕积分 $\int_a^b f(x)\,dx$ 收敛。瑕点在 $a$ 或区间内部时类似处理；若内部 $c$ 是瑕点，必须拆成 $\int_a^c$ 与 $\int_c^b$ 两个积分，**两者都收敛**才称原积分收敛。不能把两边的发散"抵消"。同一积分可以同时有多个瑕点或无穷限，此时分别考察每一段。

### 3. 非负函数的判别法

对在积分区间上 $f(x)\ge0$ 的反常积分，部分积分值随上限单调增加，因而"有界即收敛"。由此得到：

**比较判别法**：若 $0\le f(x)\le g(x)$，则

$$
\int g\ \text{收敛}\implies \int f\ \text{收敛},\qquad
\int f\ \text{发散}\implies \int g\ \text{发散}.
$$

**极限形式**：设 $f,g>0$，$\lim\frac{f(x)}{g(x)}=c$（$0\le c\le+\infty$）。

- $0<c<+\infty$ 时，两积分同敛散；
- $c=0$ 且 $\int g$ 收敛 $\implies\int f$ 收敛；
- $c=+\infty$ 且 $\int g$ 发散 $\implies\int f$ 发散。

**$p$-积分**（基准）：

$$
\int_1^{+\infty}\frac{dx}{x^p}\ \text{收敛}\iff p>1,\qquad
\int_0^{1}\frac{dx}{x^p}\ \text{收敛}\iff p<1.
$$

证明：$p\ne1$ 时 $\int_1^A x^{-p}dx=\frac{A^{1-p}-1}{1-p}$，仅当 $p>1$ 时 $A^{1-p}\to0$ 有有限极限；$p=1$ 时为 $\ln A\to+\infty$。在 $0$ 附近同理：$p<1$ 时 $\varepsilon^{1-p}\to0$。

### 4. 绝对收敛与条件收敛

若 $\int|f|$ 收敛，则 $\int f$ 收敛（由 $|f|$ 的 Cauchy 准则及 $\left|\int_{A_1}^{A_2}f\right|\le\int_{A_1}^{A_2}|f|$），此时称 $f$ 绝对收敛。反之不成立：称 $\int f$ 收敛而 $\int|f|$ 发散为条件收敛。典型例子是

$$
\int_1^{+\infty}\frac{\sin x}{x}\,dx
$$

它收敛（见下面的 Dirichlet 判别法），但 $\int_1^{+\infty}\frac{|\sin x|}{x}\,dx$ 发散，因为 $|\sin x|\ge\sin^2x=\frac{1-\cos2x}{2}$，而 $\int\frac1x$ 发散、$\int\frac{\cos 2x}{x}$ 收敛。同理 $\int_0^{+\infty}\frac{\sin x}{x}dx$ 在 $0$ 处是正常积分，整体收敛但不绝对收敛。

### 5. Dirichlet 与 Abel 判别法

**Dirichlet 判别法**：设 $F(A)=\int_a^A f(x)\,dx$ 在 $A\ge a$ 上一致有界，$g(x)$ 在 $[a,+\infty)$ 上单调且 $g(x)\to0\ (x\to+\infty)$，则 $\int_a^{+\infty} f(x)g(x)\,dx$ 收敛。

**Abel 判别法**：设 $\int_a^{+\infty}f(x)\,dx$ 收敛，$g(x)$ 单调有界，则 $\int_a^{+\infty} f(x)g(x)\,dx$ 收敛。

两者都可用第二积分中值定理或分部积分配合 Cauchy 准则证明。前者解释了 $\int_1^{+\infty}\frac{\sin x}{x}dx$ 的收敛性（$F(A)$ 有界，$1/x\downarrow0$）。

### 6. 换元、分部与主值

对收敛的反常积分，只要能保证变换后仍按相应极限理解，换元公式与分部积分公式仍成立。例如对 $\int_a^{+\infty} f$ 作 $x=\varphi(t)$，需相应处理无穷限或瑕点的对应关系。

**Cauchy 主值**是另一种"对称截断"的记号：

$$
\operatorname{PV}\int_{-\infty}^{+\infty}f(x)\,dx
=\lim_{A\to+\infty}\int_{-A}^{A}f(x)\,dx.
$$

它不要求原反常积分收敛；例如 $f(x)=x$ 时主值为 $0$，但 $\int_{-\infty}^{+\infty}x\,dx$ 发散（两侧分别发散）。主值与反常积分是两个概念，不能混淆。

## 关键推导与直觉

### 为什么 $p>1$ 是分界线

$\int_1^A x^{-p}dx$ 的量级由 $A^{1-p}$ 决定：$p>1$ 时幂次为负，随 $A$ 增大而衰减，尾部面积有限；$p<1$ 时尾部按 $A^{1-p}$ 增长，面积发散；$p=1$ 是临界情形，增长为对数。$0$ 附近的瑕积分情形相反，因为此时起主导作用的是 $\varepsilon^{1-p}$。

### 比较判别法的直观

非负函数的"部分积分"是随上限单调增加的数，只要整体有界就必有极限（单调有界定理）。若 $0\le f\le g$ 且 $\int g$ 有限，则 $\int f$ 的部分积分被 $\int g$ 控制，自然收敛；反之若 $f$ 已发散，比它更大的 $g$ 不可能收敛。这就是"比较"的全部逻辑。

### 条件收敛的来源

$\frac{\sin x}{x}$ 在 $x$ 大时正负交替：每个周期内的正负面积几乎抵消，只留下"半个波形"量级的净面积；同时 $1/x$ 缓慢减小，累积的净面积是一个收敛的交错级数。但若取绝对值，抵消消失，尾部按 $\frac1x$ 衰减不足，故发散。绝对收敛要求"无条件的面积有限"，条件收敛则依赖正负项的特定次序。

## 常见误区

- **误区：$\int_{-\infty}^{+\infty}f(x)dx=\lim_{A\to+\infty}\int_{-A}^{A}f(x)dx$。** → 正解：左右两端必须**分别**收敛；右端是 Cauchy 主值，可能有限而积分本身发散，如 $f(x)=x$。
- **误区：反常积分收敛等价于绝对收敛。** → 正解：$\int_1^{+\infty}\frac{\sin x}{x}dx$ 条件收敛而不绝对收敛。
- **误区：瑕点可以不用拆开，直接两边相消。** → 正解：内部瑕点必须拆成两个积分分别判断，任一部分发散则整体发散；例如 $\int_{-1}^{1}\frac{dx}{x}$ 的发散不能由对称性消成 $0$。
- **误区：比较判别法可以直接用于变号函数。** → 正解：比较判别法要求非负（或先取绝对值）；对变号函数需用绝对收敛或 Dirichlet / Abel 判别法。
- **误区：$p$-积分的分界是 $p>0$。** → 正解：无穷远处是 $p>1$ 收敛，$0$ 附近是 $p<1$ 收敛，两个情形相反。
- **误区：把无穷限直接"代入原函数取极限"就能判断，不必管是否存在。** → 正解：反常积分本质是极限，必须验证极限存在且有限；原函数在无穷远无有限极限时发散。

## 自查问题

1. 用定义判断 $\int_1^{+\infty}\frac{dx}{x^p}$ 的收敛性，并说明 $p=1$ 时的情形。
2. 判断 $\int_0^1\frac{dx}{x^p}$ 何时收敛，并说明与无穷限情形的区别。
3. 证明 $\int_1^{+\infty}\frac{\sin x}{x}dx$ 收敛但不绝对收敛。
4. 计算 $\int_0^{+\infty}e^{-ax}dx\ (a>0)$ 并讨论 $a\le0$ 时的情况。
5. 说明 $\operatorname{PV}\int_{-1}^{1}\frac{dx}{x}$ 与通常意义下 $\int_{-1}^{1}\frac{dx}{x}$ 的区别。

（答案与解析见对应习题：`math/analysis/improper-integral#1` 等。）
