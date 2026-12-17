---
id: math/real-analysis/measure
title: Lebesgue 测度与外测度
subject: math
course: 实变函数
courseSlug: real-analysis
order: 2
difficulty: 3
prerequisites: [math/real-analysis/sets-cardinality, math/analysis/real-numbers]
related: []
tags: [Lebesgue测度, 外测度, 可测集, 零测集]
---

# Lebesgue 测度与外测度

## 定位

Riemann 积分用"分割区间"的方式计算面积，对函数连续性要求较高。Lebesgue 的改进是先把"长度"推广为定义在集合上的**测度**，再在可测集上定义积分。本节用外测度加 Carathéodory 条件构造 Lebesgue 测度，说明哪些集合可以测量、哪些不可以，是整个实变函数课程的地基。

## 知识清单

- $\sigma$-代数与测度的公理化定义
- 测度的单调性、次可加性与连续性
- Lebesgue 外测度的定义与基本性质
- 区间、可数集、Cantor 集的外测度
- Carathéodory 可测条件；可测集构成 $\sigma$-代数
- Lebesgue 测度：平移不变性、完备性、正则性
- 不可测集的存在（Vitali 集，依赖选择公理）
- 零测集与"几乎处处"（a.e.）

## 核心内容

### 1. $\sigma$-代数与测度

设 $X$ 是非空集合，$\mathcal A\subset\mathcal P(X)$。若 $\mathcal A$ 满足：
1. $\varnothing\in\mathcal A$；
2. $A\in\mathcal A\Rightarrow A^c\in\mathcal A$；
3. $A_1,A_2,\dots\in\mathcal A\Rightarrow\bigcup_{n}A_n\in\mathcal A$，

则称 $\mathcal A$ 为 $X$ 上的 **$\sigma$-代数**，$(X,\mathcal A)$ 为**可测空间**。由 De Morgan 律，$\mathcal A$ 对可数交和差也封闭；集合的"可测"就是属于 $\mathcal A$。

**测度**是定义在 $\mathcal A$ 上、取值于 $[0,+\infty]$ 的集合函数 $\mu$，满足：
- $\mu(\varnothing)=0$；
- **可数可加性**：若 $A_n\in\mathcal A$ 两两不交，则
$$
\mu\left(\bigcup_{n=1}^\infty A_n\right)=\sum_{n=1}^\infty\mu(A_n).
$$

称 $(X,\mathcal A,\mu)$ 为**测度空间**。由可数可加性立刻得到：单调性（$A\subset B\Rightarrow\mu(A)\le\mu(B)$）、可数次可加性（$\mu(\bigcup_n A_n)\le\sum_n\mu(A_n)$），以及对有限测度成立的差公式 $\mu(B\setminus A)=\mu(B)-\mu(A)$（$A\subset B$）。

**连续性**是测度最常用的性质：
- 下连续：$A_1\subset A_2\subset\cdots$，则 $\mu(\bigcup_n A_n)=\lim_n\mu(A_n)$；
- 上连续：$A_1\supset A_2\supset\cdots$ 且 $\mu(A_1)<\infty$，则 $\mu(\bigcap_n A_n)=\lim_n\mu(A_n)$。

上连续中"$\mu(A_1)<\infty$"不可省：在 $\mathbb R$ 上取 $A_n=[n,\infty)$，则 $\mu(A_n)=\infty$ 而 $\bigcap_n A_n=\varnothing$。

### 2. Lebesgue 外测度

对任意 $E\subset\mathbb R$，定义
$$
m^*(E)=\inf\left\{\sum_{k=1}^\infty |I_k|:\ E\subset\bigcup_{k=1}^\infty I_k\right\},
$$
其中 $I_k$ 为开区间，$|I_k|$ 表示其长度，并约定 $\inf\varnothing=+\infty$。用开区间覆盖而不是闭区间，是为了让"覆盖"具有足够的灵活性；用可数覆盖是因为可数可加性是测度的公理。

外测度有三条基本性质：
- 非负性与 $m^*(\varnothing)=0$；
- **单调性**：$E\subset F\Rightarrow m^*(E)\le m^*(F)$；
- **可数次可加性**：
$$
m^*\left(\bigcup_{k=1}^\infty E_k\right)\le\sum_{k=1}^\infty m^*(E_k).
$$

它**没有**可数可加性，这正是要引入可测集的原因。

几个基本值：
- 区间：$m^*([a,b])=m^*((a,b))=m^*([a,b))=b-a$。上方由单个覆盖区间给出 $\le b-a$；下方利用紧性取有限子覆盖，由"有限个区间覆盖一个区间时长度之和至少为被覆盖区间长度"得到 $\ge b-a$。
- 可数集：若 $E=\{x_1,x_2,\dots\}$，用长度 $\varepsilon/2^k$ 的开区间覆盖 $x_k$，则 $m^*(E)\le\sum_k\varepsilon/2^k=\varepsilon$。令 $\varepsilon\downarrow0$ 得 $m^*(E)=0$。因此 $\mathbb Q$ 虽然稠密，外测度仍为 $0$。
- Cantor 集：从 $[0,1]$ 开始，第 $n$ 步挖去每个剩余区间的中间三分之一，剩下 $2^n$ 个长度 $3^{-n}$ 的闭区间，总长 $(2/3)^n$。Cantor 集 $C$ 包含在这 $2^n$ 个区间之并中，故 $m^*(C)\le(2/3)^n$ 对一切 $n$ 成立，于是 $m^*(C)=0$。另一方面，$C$ 中的点可用只含数字 $0,2$ 的三进制展开表示，与 $0/1$ 序列一一对应，因此 $C$ 与 $\mathbb R$ 有相同基数，是**不可数**集。这是"不可数但零测"的标准例子。

### 3. Carathéodory 可测条件

称 $E\subset\mathbb R$ 为 **Lebesgue 可测集**，若对任意 $T\subset\mathbb R$ 都有
$$
m^*(T)=m^*(T\cap E)+m^*(T\setminus E). \tag{*}
$$
由次可加性，"$\ge$"自动成立，所以条件实质上是"$\le$"：无论用哪个测试集 $T$ 去切，$E$ 都能把外测度**可加地分开**。这个条件由 Carathéodory 引入；对 Lebesgue 外测度，也可以只对所有区间 $I$ 检验（甚至只对开区间检验），效果相同。

可测集的基本事实：
1. **$\mathcal M$（全体 Lebesgue 可测集）是 $\sigma$-代数**。由条件 $(*)$ 依次验证补、有限并、可数并；验证可数并时，把测试集按 $E_1$、$E_2\setminus E_1$、$\dots$ 逐块分解，再令 $k\to\infty$。
2. **$m=m^*|_{\mathcal M}$ 是测度**：由 $(*)$ 取 $T=\mathbb R$ 即得有限并或可数并情形下的可加性（两两不交时 $T\cap E_j$ 的交叉项消失）。
3. **所有区间、开集、闭集、Borel 集都可测**。特别地，所有零测集的子集都可测（完备性）。
4. **平移不变**：$m(E+t)=m(E)$；**齐次性**：$m(aE)=|a|\,m(E)$。
5. **正则性**：对可测集 $E$，
$$
m(E)=\inf\{m(U):U\supset E,\ U\ \text{开}\},\qquad
m(E)=\sup\{m(K):K\subset E,\ K\ \text{紧}\}\ \ (\text{当 }m(E)<\infty).
$$
外正则性对任意集合的外测度都成立，内正则性则体现"可测集可从内部用紧集逼近"。

**完备性**值得单独强调：若 $N$ 可测且 $m(N)=0$，则 $N$ 的任意子集 $A$ 也可测，且 $m(A)=0$。验证：对任意 $T$，由 $T\cap A\subset N$ 得 $m^*(T\cap A)=0$，又 $T\setminus A\supset T\setminus N$，于是
$$
m^*(T)\le m^*(T\cap A)+m^*(T\setminus A)\le 0+m^*(T\setminus N)\le m^*(T),
$$
故三者相等，$A$ 满足 $(*)$。这条性质保证了"几乎处处"改动函数值不会破坏可测性与积分。

### 4. 不可测集的存在

并非所有集合都可测。Vitali 构造如下：在 $[0,1]$ 上定义等价关系
$$
x\sim y\iff x-y\in\mathbb Q.
$$
每个等价类与 $\mathbb Q$ 对等，都是可数集。用选择公理从每个等价类中选一个代表，组成集合 $V\subset[0,1]$。

对任意 $x\in[0,1]$，其等价类代表 $v\in V\cap[0,1]$ 满足 $x-v\in\mathbb Q\cap[-1,1]$，故
$$
[0,1]\subset V+(\mathbb Q\cap[-1,1])\subset[-1,2],
$$
其中 $A+B=\{a+b:a\in A,b\in B\}$。不同的有理数 $q\ne q'$ 对应的 $V+q$ 与 $V+q'$ 不交：若 $v+q=v'+q'$，则 $v-v'\in\mathbb Q$，说明 $v,v'$ 属同一等价类，按代表元的唯一性 $v=v'$，进而 $q=q'$。

反设 $V$ 可测。平移不变性给出 $m(V+q)=m(V)$，可数可加性给出
$$
m\left(V+(\mathbb Q\cap[-1,1])\right)=\sum_{q\in\mathbb Q\cap[-1,1]}m(V).
$$
若 $m(V)=0$，上式为 $0$，与 $[0,1]\subset V+(\mathbb Q\cap[-1,1])$ 及 $m([0,1])=1$ 矛盾；若 $m(V)>0$，上式右端为 $+\infty$，但左侧集合包含于 $[-1,2]$，测度不超过 $3$，仍矛盾。因此 $V$ 不可测。可见不可测集的存在依赖于选择公理；在通常的 ZFC 框架内，测度不可能对所有子集都可数可加且平移不变。

## 关键推导与直觉

### 1. 为什么外测度不能直接当测度

外测度的定义只用了"用区间从外面盖住"，因此它对"重叠"与"边界"无法控制，只能保证**次可加**：两个不交集合的外测度之和可能严格大于并的外测度。典型地，$V$ 的每个平移 $V+q$ 与 $V$ 外测度都相同，而它们的可数并却只能落在 $[0,1]$ 附近；若不把 $V$ 排除在"可测集"之外，就无法同时维持可数可加性与平移不变性。Carathéodory 条件 $(*)$ 正是把"能被各种测试集干净切开"的集合挑出来，使限制后的 $m^*$ 恢复可加性。

### 2. Cantor 集：不可数却零测

Cantor 集的构造每一步只留下 $2/3$ 的长度，经过可数步后总长趋于 $0$。但从"三进制只用 0 和 2"来看，它的点对应所有 $0/1$ 序列，基数与 $\mathbb R$ 相同。因此"零测"并不等于"可数"，也不等于"稀疏到没有结构"；它只是说区间长度意义上的"体积"为零。这一例子在后续"零测集上任意改动不影响积分"以及"不可测集存在"中反复被引用。

### 3. Vitali 构造的矛盾机制

Vitali 集的关键是：$V$ 的可数个有理平移两两不交、都同测度、合起来覆盖一个正长度的区间，同时又装在一个有限长度的区间里。于是 $m(V)$ 只能取 $0$ 或正数：取 $0$ 盖不住区间，取正数则在有限区间里塞下无穷多份。矛盾说明"所有集合都可测"是不可能的。这个"平移—不交—可数并"的机制也是后面证明不可测性、构造奇异性测度的通用手法。

## 常见误区

- **误区：外测度就是测度，满足可数可加性。** → 正解：外测度只满足次可加性；只有限制在 Carathéodory 可测集上才是可数可加的测度。
- **误区：零测集一定是可数集。** → 正解：Cantor 集不可数，但测度为 $0$；零测集可以非常"多"。
- **误区：任何集合都可有可测的 Lebesgue 测度。** → 正解：Vitali 集不可测（依赖选择公理）；这是测度论的基本边界。
- **误区：测度的上连续性对任意递减序列都成立。** → 正解：需要首项测度有限；$[n,\infty)$ 说明条件不可省。
- **误区：只要零测集的子集就可测（完备性），所以任意集合都可通过子集得到可测性。** → 正解：完备性只保证零测集的子集可测；Vitali 集不是某个零测集的子集，因此并不因此可测。
- **误区：开集、闭集的可测性要靠外测度逐步证明。** → 正解：Carathéodory 条件对区间成立，配合 $\mathcal M$ 是 $\sigma$-代数，就推出所有 Borel 集可测；零测集子集的可测性由完备性单独给出。

## 自查问题

1. 证明 Lebesgue 外测度满足可数次可加性；举一个集合说明它一般不满足可数可加性。
2. 写出 Carathéodory 可测条件，并说明为什么它能使外测度限制后成为测度。
3. 证明可数集的 Lebesgue 测度为 $0$；再证明 Cantor 集的测度为 $0$ 且它不可数。
4. 为什么测度的上连续性需要 $\mu(A_1)<\infty$？请举反例。
5. 叙述 Vitali 集的构造，并指出证明中哪一步用到了选择公理，哪一步用到了平移不变性与可数可加性。

（答案与解析见对应习题：`math/real-analysis/measure#1` 等。）
