---
id: math/real-analysis/signed-measure
title: 符号测度与 Radon–Nikodym 定理
subject: math
course: 实变函数
courseSlug: real-analysis
order: 9
difficulty: 5
prerequisites: [math/real-analysis/product-fubini]
related: []
tags: [符号测度, Hahn分解, Radon-Nikodym定理, 测度分解]
---

# 符号测度与 Radon–Nikodym 定理

## 定位

前几节的测度都非负。实际中常遇到"带符号的量"：电荷分布、正负质量、概率密度与 Dirac 测度之差、变上限积分之差。本节把测度推广为符号测度，建立 Hahn–Jordan 分解，证明 Radon–Nikodym 定理与 Lebesgue 分解。它是测度论的高潮，也是概率论中条件期望、密度与测度变换，以及泛函分析中"绝对连续"概念的来源。学习它需要先熟悉乘积测度与 Fubini 定理提供的分解、累积工具。

## 知识清单

- 符号测度的定义（允许 $\pm\infty$，但不同时取）
- 正集、负集与 Hahn 分解
- Jordan 分解与全变差 $|\nu|$
- 绝对连续（$\nu\ll\mu$）与相互奇异（$\nu\perp\mu$）
- Radon–Nikodym 定理与 Radon–Nikodym 导数
- Lebesgue 分解
- 与绝对连续函数、Lebesgue 微分定理的联系
- 唯一性与 $\sigma$-有限条件的作用

## 核心内容

### 1. 符号测度

设 $(X,\mathcal A)$ 为可测空间。**符号测度**（signed measure）是集函数 $\nu:\mathcal A\to[-\infty,+\infty]$，满足：
1. $\nu(\varnothing)=0$；
2. $\nu$ 不同时取 $+\infty$ 与 $-\infty$；
3. 对两两不交的可测列 $\{E_n\}$，
$$
\nu\left(\bigcup_{n=1}^\infty E_n\right)=\sum_{n=1}^\infty\nu(E_n),
$$
其中级数在扩张实数意义下收敛（不出现 $\infty-\infty$）。

若 $\nu$ 只取有限值，称**有限符号测度**；正测度是符号测度的特例。条件 2 不可省：若允许某集合测度 $+\infty$、另一集合测度 $-\infty$，可数可加性会在 $\infty-\infty$ 处失去意义。

设 $\mu$ 是正测度。若可测集 $E$ 满足 $\nu(F)\ge0$ 对所有可测 $F\subset E$ 成立，称 $E$ 为**正集**；若 $\nu(F)\le0$ 对所有可测 $F\subset E$ 成立，称 $E$ 为**负集**。正集、负集对可数并封闭；但一个正集的补集未必是负集，因为 $\nu$ 在补集上仍可能取正值。

### 2. Hahn 分解

**定理（Hahn 分解）**：设 $\nu$ 是有限符号测度，则存在可测集 $P,N$，使
$$
X=P\cup N,\qquad P\cap N=\varnothing,
$$
其中 $P$ 是正集，$N$ 是负集。并且在 $|\nu|$-零测集意义下分解唯一：若 $X=P'\cup N'$ 是另一分解，则 $P\triangle P'$、$N\triangle N'$ 都是 $|\nu|$-零测集。

分解的存在性可从"使 $\nu(E)$ 取最大值的可测集"出发作极限构造：$P$ 上不应留下任何负的"小口袋"，否则把负子集挪到 $N$ 会使 $\nu(P)$ 更大；对一般符号测度可先局部化到 $|\nu|$ 有限的集合再穷竭。直观上，Hahn 分解按 $\nu$ 的"符号"把空间分成两部分：正集上所有测度非负，负集上所有测度非正。

### 3. Jordan 分解与全变差

固定一个 Hahn 分解 $X=P\cup N$，对可测集 $E$ 定义
$$
\nu^+(E)=\nu(E\cap P),\qquad
\nu^-(E)=-\nu(E\cap N),\qquad
|\nu|(E)=\nu^+(E)+\nu^-(E).
$$
则 $\nu^+,\nu^-$ 都是正测度，且
$$
\nu=\nu^+-\nu^-,\qquad \nu^+\perp\nu^-,
$$
其中 $\nu^+\perp\nu^-$ 表示它们分别集中在 $P$ 与 $N$ 上。**Jordan 分解定理**：上述分解在唯一性意义下成立——若 $\nu=\rho^+-\rho^-$ 且 $\rho^+\perp\rho^-$，则 $\rho^+=\nu^+$、$\rho^-=\nu^-$。称 $\nu^+,\nu^-$ 为 $\nu$ 的正部分与负部分，$|\nu|$ 为**全变差测度**（total variation）。$|\nu|$ 是正测度，并且
$$
|\nu|(E)=\sup\left\{\sum_{i=1}^n|\nu(E_i)|:\ E=\bigsqcup_{i=1}^nE_i\ \text{取遍 }E\text{ 的可测有限划分}\right\}.
$$
对有限符号测度，恒有 $|\nu|(X)<\infty$；但 $|\nu|(X)$ 与 $|\nu(X)|$ 一般不同（可能严格大），它们相等当且仅当 $\nu$ 在正、负部分之一上为零。

**积分**：对 $|\nu|$-可积的 $f$，定义
$$
\int_Ef\,d\nu=\int_Ef\,d\nu^+-\int_Ef\,d\nu^-.
$$
此时两个积分都有限；$f$ 关于 $\nu$ 可积（记 $f\in L^1(\nu)$）当且仅当 $\int|f|\,d|\nu|<\infty$。

### 4. 绝对连续与相互奇异

设 $\mu$ 为正测度，$\nu$ 为符号测度。
- **绝对连续**：记 $\nu\ll\mu$，若对一切可测 $E$，$\mu(E)=0\Rightarrow\nu(E)=0$。它只约束零测集，绝不表示"$\nu(E)\le\mu(E)$"或"$\nu$ 比 $\mu$ 小"；例如 $\nu=2\mu$ 满足 $\nu\ll\mu$。
- **相互奇异**：记 $\nu\perp\mu$，若存在可测集 $S$ 使 $|\nu|(X\setminus S)=0$ 且 $\mu(S)=0$。即 $\nu$ "活在" $S$ 上，$\mu$ "活在" $S^c$ 上。

若 $\nu\ll\mu$ 且 $\nu\perp\mu$，则 $\nu=0$。若 $\nu$ 由密度 $g\in L^1(\mu)$ 给出，$\nu(E)=\int_Eg\,d\mu$，则 $\nu\ll\mu$（由积分的绝对连续性）；反过来正是 Radon–Nikodym 定理的内容。

### 5. Radon–Nikodym 定理

**定理（Radon–Nikodym）**：设 $\mu$ 是 $\sigma$-有限正测度，$\nu$ 是有限符号测度，且 $\nu\ll\mu$。则存在 $f\in L^1(\mu)$，使
$$
\nu(E)=\int_Ef\,d\mu,\qquad E\in\mathcal A.
$$
函数 $f$ 在 $\mu$-a.e. 意义下唯一，记作
$$
f=\frac{d\nu}{d\mu},
$$
称为 $\nu$ 关于 $\mu$ 的 **Radon–Nikodym 导数**。若 $\nu$ 是 $\sigma$-有限符号测度，结论仍成立（例如通过对 $X$ 的 $\sigma$-有限穷竭分块处理），此时 $f$ 只需可测（局部可积），不必全局 $L^1$。

**证明思路（有限正测度情形）**：设 $\nu\ge0$ 且 $\mu,\nu$ 都有限，令 $\lambda=\mu+\nu$。在 $L^2(\lambda)$ 上定义线性泛函
$$
\Phi(\varphi)=\int_X\varphi\,d\nu.
$$
由 Cauchy–Schwarz（对测度 $\nu\le\lambda$），$|\Phi(\varphi)|\le\nu(X)^{1/2}(\int_X\varphi^2\,d\nu)^{1/2}\le\nu(X)^{1/2}\|\varphi\|_{L^2(\lambda)}$，故 $\Phi$ 有界。由 Hilbert 空间上的 Riesz 表示定理，存在 $g\in L^2(\lambda)$ 使
$$
\nu(E)=\int_Eg\,d\lambda=\int_Eg\,d\mu+\int_Eg\,d\nu,\qquad E\in\mathcal A.
$$
由 $\nu\ge0$ 且 $\nu\le\lambda$ 可得 $0\le g\le1$ a.e.（对一切 $E$ 有 $\int_Eg\,d\lambda\ge0$ 与 $\int_E(g-1)\,d\lambda\le0$）。令 $A=\{g=1\}$，则
$$
\nu(A)=\int_Ag\,d\lambda=\lambda(A)=\mu(A)+\nu(A)\ \Longrightarrow\ \mu(A)=0,
$$
因 $\nu\ll\mu$ 又有 $\nu(A)=0$。于是 $\mu(A)=\nu(A)=0$，它们对积分没有贡献。在 $B=X\setminus A$ 上 $g<1$，由上式移项得
$$
\int_E(1-g)\,d\nu=\int_Eg\,d\mu,\qquad E\subset B,
$$
故在 $B$ 上可取 $f=\dfrac{g}{1-g}\ge0$，于是 $\nu(E)=\int_Ef\,d\mu$；在 $A$ 上令 $f=0$。由于 $\nu(X)<\infty$，$f\in L^1(\mu)$。

一般情形：对符号测度 $\nu$ 作 Jordan 分解 $\nu=\nu^+-\nu^-$，分别对正测度 $\nu^\pm$ 应用上述结果得到 $f^\pm$，再令 $f=f^+-f^-$；$\mu$ $\sigma$-有限时，用 $\mu(X_n)<\infty$、$X_n\uparrow X$ 在每个 $X_n$ 上构造并拼接。唯一性：若 $\int_Ef\,d\mu=\int_Eh\,d\mu$ 对一切 $E$ 成立，则 $\int_E(f-h)\,d\mu=0$ 对一切 $E$ 成立；取 $E=\{f>h\}$ 与 $E=\{f<h\}$ 即得 $f=h$ a.e.。

### 6. Lebesgue 分解

**定理（Lebesgue–Radon–Nikodym 分解）**：设 $\mu$ 是 $\sigma$-有限正测度，$\nu$ 是 $\sigma$-有限符号测度。则 $\nu$ 可唯一分解为
$$
\nu=\nu_{ac}+\nu_s,\qquad
\nu_{ac}\ll\mu,\qquad \nu_s\perp\mu,
$$
并且存在可测函数 $f$ 使
$$
\nu_{ac}(E)=\int_Ef\,d\mu,\qquad E\in\mathcal A.
$$
称 $\nu_{ac}$ 为绝对连续部分，$\nu_s$ 为奇异部分。若 $\mu,\nu$ 都有限，则 $f\in L^1(\mu)$。

这是"把测度中能被 $\mu$ 看见的部分用密度 $f$ 表示，剩下的部分放在 $\mu$-零测集上"：$\nu_s$ 是 $\mu$ 完全看不到的奇异质量。典型的例子是
$$
\delta_0\perp m,\qquad \text{Cantor 分布}\perp m,
$$
它们没有关于 Lebesgue 测度的密度；而 $f\,dm$ 与 $\delta_0$ 之和的 Lebesgue 分解就是 $f\,dm+\delta_0$。奇异部分不一定是离散的（原子），Cantor 分布就是连续的奇异测度。

**与微分定理的联系**：取 $\mu=m$ 为 Lebesgue 测度。由 Lebesgue 微分定理（下一层意义下），对 $\nu_{ac}=f\,dm$ 有
$$
f(x)=\lim_{r\to0}\frac{\nu((x-r,x+r))}{2r}\quad\text{a.e.},
$$
而奇异部分集中在 Lebesgue 零测集上，在 $m$-a.e. 点其密度极限为 $0$，在其他点可能为 $+\infty$ 或不存在。这把 Radon–Nikodym 导数从"抽象存在"变成"局部平均的极限"，也解释了"密度"的几何含义。

**与绝对连续函数的联系**：若 $F$ 在 $[a,b]$ 上绝对连续，令 $\nu((c,d])=F(d)-F(c)$，则 $\nu$ 是 $[a,b]$ 上的有限符号测度（其实是正测度当 $F$ 递增），且 $\nu\ll m$；Radon–Nikodym 导数正是 $F'$（a.e.），Lebesgue 微积分基本定理就是 $\nu$ 与其密度的积分关系。这是微积分与测度论在最深刻处的对应。

## 关键推导与直觉

### 1. 为什么必须先做 Hahn 分解

测度的可加性只在被积对象"没有相反符号"时才最安全。Hahn 分解把空间分成正集和负集，使 $\nu$ 在每个部分上是正测度的"半份"。有了它，$\nu^+,\nu^-$ 的构造就是把 $\nu$ 限制在 $P$、$N$ 上；Jordan 分解与全变差 $|\nu|$ 也随之得到。唯一性的直观是：若两个分解不同，它们在某个集合上"正负错位"，该集合上的变差不为零，于是必须落在 $|\nu|$-零测集上。

### 2. RN 定理的证明为什么用 $L^2$ 与 Riesz 表示

直接"构造"密度 $f$ 很难，因为 $f$ 可以是无界的（例如 $\mu=dm$、$\nu=x^{-1/2}dm$ 时 $f=x^{-1/2}$），它不是 $L^2$ 函数。证明的巧妙之处是先用有限测度 $\lambda=\mu+\nu$ 把问题转成一个 $L^2(\lambda)$ 上的有界线性泛函，再用 Hilbert 空间的 Riesz 表示得到 $g\in L^2(\lambda)$；$g$ 本身有界（$0\le g\le1$），但那是在"总测度" $\lambda$ 下；真正想要的密度 $f=g/(1-g)$ 由解方程 $\nu=\int g\,d(\mu+\nu)$ 得到，可能无界。这个"先取一个更大的有限测度、解出有界 $g$、再代数地解出 $f$"的套路是测度论中证明存在性的典型手法。

### 3. 绝对连续与奇异的几何图像

把 $\mu$ 想成一种"长度基准"，$\nu$ 想成"质量分布"：$\nu\ll\mu$ 表示 $\mu$ 看不见（测度为零）的集合上 $\nu$ 也看不见，于是可以用"每单位 $\mu$-长度的质量" $f$ 来刻画；$\nu\perp\mu$ 表示两者支持在互不相交的地方，存在 $\mu$-零测集承载 $\nu$ 的全部质量。Lebesgue 分解就是把两者拆开：$\nu_{ac}=f\,dm$ 是能被 Lebesgue 长度感知的"密度部分"，$\nu_s$ 是藏在零测集上的"奇异部分"。Cantor 函数对应的测度 $\nu_s$ 处处连续但奇异：它把 $1$ 的质量全放在测度为零的 Cantor 集上，因此在 Lebesgue 意义下没有密度。

### 4. $\sigma$-有限性为何是必要的

Radon–Nikodym 定理的证明在 $\mu$ 为 $\sigma$-有限时才能把空间切成长度有限的块、逐块使用 Riesz 表示。取 $\mu$ 为 $[0,1]$ 上的计数测度、$\nu$ 为 Lebesgue 测度：计数测度不是 $\sigma$-有限的，$\mu(E)=0$ 只当 $E=\varnothing$，故 $\nu\ll\mu$ 成立；但若 $\nu(E)=\int_Ef\,d\mu$，对单点集 $\{x\}$ 有 $0=\nu(\{x\})=f(x)$，从而 $f\equiv0$，与 $\nu([0,1])=1$ 矛盾。所以定理中的 $\sigma$-有限条件不能随意去掉。

## 常见误区

- **误区：任何测度都能写成关于 Lebesgue 测度的密度积分。** → 正解：只有 $\nu\ll\mu$ 时才有密度；$\delta_0\perp m$、Cantor 分布都是奇异测度，没有密度。
- **误区：$\nu\ll\mu$ 表示 $\nu(E)\le\mu(E)$。** → 正解：绝对连续只约束零测集；$\nu=2\mu$ 或 $\nu(E)=\int_E5\,d\mu$ 都满足 $\nu\ll\mu$，但取值可比 $\mu$ 大得多。称"$\nu$ 关于 $\mu$ 绝对连续"而不是"$\nu$ 小于 $\mu$"。
- **误区：$\sigma$-有限性只是技术性条件，可以省略。** → 正解：计数测度 $[0,1]$ 上的 Lebesgue 测度给出 $\nu\ll\mu$ 但无密度的反例；没有 $\sigma$-有限性，RN 定理不成立。
- **误区：Radon–Nikodym 导数是唯一的函数。** → 正解：只在 $\mu$-a.e. 意义下唯一；在 $\mu$-零测集上可任意改动，且 $f$ 未必连续、未必有界。
- **误区：Hahn 分解的 $P,N$ 是唯一确定的两块。** → 正解：只在 $|\nu|$-零测集意义下唯一；可以把零测集在两块之间来回移动，正、负部分测度 $\nu^\pm$ 才是唯一确定的。
- **误区：全变差的取值与测度的取值一致。** → 正解：$|\nu|(X)\ge|\nu(X)|$，可能严格大；例如 $\nu=\delta_0-\delta_1$ 时 $\nu(X)=0$ 而 $|\nu|(X)=2$。
- **误区：奇异部分一定是离散的或由原子组成。** → 正解：Cantor 分布是连续但关于 Lebesgue 测度奇异的例子，"奇异"不等于"离散"。
- **误区：符号测度可以同时取 $+\infty$ 与 $-\infty$。** → 正解：定义明确禁止，否则可数可加性会出现 $\infty-\infty$ 无法定义；只允许至多取其中一个无穷值。

## 自查问题

1. 写出符号测度的定义；举例说明 $|\nu|(X)\ne|\nu(X)|$。
2. 叙述 Hahn 分解与 Jordan 分解，说明正集、负集、全变差的关系以及唯一性在什么意义下成立。
3. 叙述 Radon–Nikodym 定理；说明 $\sigma$-有限性为什么必要，并给出反例。
4. 叙述 Lebesgue 分解；举例说明绝对连续部分与奇异部分可以同时出现。
5. 用有限测度情形的证明思路解释 RN 定理中 $L^2$ 与 Riesz 表示的作用；解释 $f=g/(1-g)$ 为什么可能出现。

（答案与解析见对应习题：`math/real-analysis/signed-measure#1` 等。）
