---
id: math/algebraic-number-theory/dedekind-domains
title: Dedekind 整环与理想分解
subject: math
course: 代数数论
courseSlug: algebraic-number-theory
order: 2
difficulty: 4
prerequisites: [math/algebraic-number-theory/number-fields]
related: []
tags: [Dedekind整环, 理想分解, 分式理想, 类群]
---

# Dedekind 整环与理想分解

## 定位

在 $\mathbb{Q}(\sqrt{-5})$ 中 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$，元素分解不唯一，这使代数数论不能直接照搬整数算术。本节点引入 Dedekind 整环，证明数域的整数环 $\mathcal{O}_K$ 正是这类环，并把"元素唯一分解"替换为"非零理想唯一分解为素理想之积"。由此得到的理想类群 $\operatorname{Cl}(K)$ 精确度量了唯一分解失效的程度，是后续 Minkowski 界、类数公式与不分歧扩张理论的核心对象。

## 知识清单

- Dedekind 整环的定义与等价刻画（Noether、整闭、维数 $1$）
- $\mathcal{O}_K$ 是 Dedekind 整环
- 分式理想、理想乘法、逆理想与理想群 $I_K$
- 主理想子群 $P_K$、理想类群 $\operatorname{Cl}(K)$ 与类数 $h_K$
- 非零理想的素理想唯一分解；"包含即整除"
- 素数 $p$ 的分解 $p\mathcal{O}_K=\prod\mathfrak p_i^{e_i}$，$e_i,f_i,g$ 与 $\sum e_if_i=n$
- 理想范数及其乘性；$N(\mathfrak p)=p^f$
- Dedekind–Kummer 分解定理与适用条件
- 类数为 $1$ 与主理想整环/UFD 的等价
- 例子：$\mathbb{Q}(\sqrt{-5})$ 的理想分解与类数

## 核心内容

### Dedekind 整环的定义

整环 $A$ 称为 **Dedekind 整环**，若满足：

1. **Noether 性**：每个理想有限生成；
2. **整闭性**：$A$ 在其分式域中整闭；
3. **维数为 $1$**：每个非零素理想都是极大理想。

在维数 $1$ 的 Noether 整环中，这三条等价于：每个非零真理想都可唯一地写成有限多个素理想的乘积（次序无关）。Dedekind 整环因而也被称为"理想具有唯一分解的整环"。典型例子有主理想整环、整数环 $\mathbb{Z}$、$K$ 的整数环 $\mathcal{O}_K$，以及局部化 $\mathbb{Z}_p$（后文局部域）。

### $\mathcal{O}_K$ 是 Dedekind 整环

- **Noether**：$\mathcal{O}_K$ 是秩 $n$ 的自由 $\mathbb{Z}$-模，因此作为 $\mathbb{Z}$-模是 Noether 的；其理想是子模，故有限生成。
- **整闭**：$\mathcal{O}_K$ 是 $\mathbb{Z}$ 在 $K$ 中的整闭包，而整闭包的整闭包仍是它自身。
- **维数为 $1$**：非零素理想 $\mathfrak p\cap\mathbb{Z}=(p)$ 是 $\mathbb{Z}$ 的非零素理想（因为 $\mathcal{O}_K/\mathfrak p$ 是有限域，若与 $\mathbb{Z}$ 交为 $0$ 则 $\mathcal{O}_K/\mathfrak p$ 包含 $\mathbb{Z}$，不可能是域上的有限代数），故 $\mathfrak p\cap\mathbb{Z}\ne0$；再由整扩张的"上升性"可知 $\mathfrak p$ 极大。

于是 $\mathcal{O}_K$ 满足 Dedekind 条件。注意：$\mathcal{O}_K$ 不一定是主理想整环，但总是 Dedekind 整环。

### 分式理想与理想群

$K$ 的一个 **分式理想**（fractional ideal）是非零有限生成 $\mathcal{O}_K$-子模 $\mathfrak a\subseteq K$，等价地 $\mathfrak a=\alpha^{-1}\mathfrak b$，其中 $\alpha\in K^\times$、$\mathfrak b\subseteq\mathcal{O}_K$ 为非零整理想。分式理想在乘法下构成一个群 $I_K$：

- 乘积 $\mathfrak a\mathfrak b$ 由所有有限和 $\sum a_ib_i$ 生成；
- 对 Dedekind 整环，每个 $\mathfrak a$ 都有逆
$$\mathfrak a^{-1}=\{x\in K:x\mathfrak a\subseteq\mathcal{O}_K\},$$
且 $\mathfrak a\mathfrak a^{-1}=\mathcal{O}_K$；
- 主分式理想 $(\alpha)=\alpha\mathcal{O}_K$（$\alpha\in K^\times$）构成子群 $P_K\subseteq I_K$。

**理想类群**定义为
$$\operatorname{Cl}(K)=I_K/P_K,\qquad h_K=|\operatorname{Cl}(K)|.$$
当 $h_K=1$ 时 $P_K=I_K$，每个分式理想都是主理想；反之亦然。$h_K$ 的有限性要等到 Minkowski 理论证明，本节先把它作为对象引入。

### 非零理想的唯一分解

**定理**：设 $A$ 为 Dedekind 整环，则每个非零理想 $\mathfrak a$ 都可唯一写成
$$\mathfrak a=\mathfrak p_1^{e_1}\cdots\mathfrak p_r^{e_r},$$
其中 $\mathfrak p_i$ 为互不相同的非零素理想，$e_i\ge1$。由此有两组直接推论：

- **包含即整除**：$\mathfrak a\subseteq\mathfrak b\iff \mathfrak b\mid\mathfrak a$（即 $\mathfrak a=\mathfrak b\mathfrak c$）。
- 最大公因子与最小公倍数的理想版本：$\mathfrak a\cap\mathfrak b=\operatorname{lcm}(\mathfrak a,\mathfrak b)$，$\mathfrak a+\mathfrak b=\gcd(\mathfrak a,\mathfrak b)$。

证明思路：先证任意真理想都被某个极大理想包含，再用 Noether 性（或按范数归纳）证明可写成素理想之积；唯一性由"若 $\mathfrak p$ 包含 $\prod\mathfrak q_i$，则包含某个 $\mathfrak q_i$"及素理想极大性推出，逐次比较指数。对 $\mathcal{O}_K$ 还可用理想范数 $N(\mathfrak a)$ 作归纳：$N(\mathfrak a)>1$ 时存在素理想 $\mathfrak p\supseteq\mathfrak a$，$N(\mathfrak a/\mathfrak p)<N(\mathfrak a)$，归纳即得存在性。

### 素理想的分解

设 $K$ 为次数 $n$ 的数域，$p$ 为素数。由于 $\mathcal{O}_K$ 是有限生成 $\mathbb{Z}$-模，$p\mathcal{O}_K$ 的素分解形如
$$p\mathcal{O}_K=\prod_{i=1}^{g}\mathfrak p_i^{e_i},$$
其中 $\mathfrak p_i$ 是 $\mathcal{O}_K$ 中位于 $p$ 之上的素理想。定义

- **分歧指数** $e_i$（ramification index）；
- **剩余次数** $f_i=[\mathcal{O}_K/\mathfrak p_i:\mathbb{F}_p]$；
- 分解个数 $g$。

则恒有基本等式
$$\sum_{i=1}^{g}e_if_i=n.$$
这是 $\mathbb{F}_p$-向量空间 $\mathcal{O}_K/p\mathcal{O}_K$ 的维数为 $n$，并按中国剩余定理分解为 $\prod\mathcal{O}_K/\mathfrak p_i^{e_i}$，每个因子的 $\mathbb{F}_p$-维数为 $e_if_i$。

称呼：所有 $e_i=1$ 时称 $p$ **不分歧**；$g=n$（即 $e_i=f_i=1$）时称 $p$ **完全分裂**；$g=1,f=n,e=1$ 时称 $p$ **惰性**；$g=1,e=n,f=1$ 时称 $p$ **完全分歧**。$p$ 分歧当且仅当某个 $e_i>1$，这将在下节用判别式判定。

### 理想范数与 Dedekind–Kummer

对非零理想 $\mathfrak a$，定义 **理想范数**
$$N(\mathfrak a)=|\mathcal{O}_K/\mathfrak a|.$$
它满足 $N(\mathfrak a\mathfrak b)=N(\mathfrak a)N(\mathfrak b)$（中国剩余定理把商环分解为直积），且对主理想有 $N((\alpha))=|N_{K/\mathbb{Q}}(\alpha)|$。特别地 $N(\mathfrak p)=p^f$，从而 $N(p\mathcal{O}_K)=p^n$。

**Dedekind–Kummer 定理**：设 $\mathcal{O}_K=\mathbb{Z}[\theta]$，$f_\theta$ 为 $\theta$ 的极小多项式，$p$ 为素数。若将 $f_\theta$ 在 $\mathbb{F}_p[x]$ 中分解为
$$\bar f_\theta=\bar f_1^{\,e_1}\cdots\bar f_g^{\,e_g},$$
其中 $\bar f_i$ 互不相同且不可约，取首一提升 $f_i\in\mathbb{Z}[x]$，并设 $p\nmid[\mathcal{O}_K:\mathbb{Z}[\theta]]$，则
$$p\mathcal{O}_K=\prod_{i=1}^{g}(p,f_i(\theta))^{e_i},$$
且剩余次数 $f_i=\deg\bar f_i$。这个定理把"在 $\mathcal{O}_K$ 中分解素数"转化为"模 $p$ 分解多项式"，是具体计算的基本工具。条件 $p\nmid$ 指数不可省略：$\mathbb{Q}(\sqrt5)$ 中 $\mathbb{Z}[\sqrt5]\subset\mathcal{O}_K$ 指数为 $2$，模 $2$ 时 $x^2-5\equiv(x-1)^2$ 看似分歧，实际上 $2$ 在 $\mathbb{Q}(\sqrt5)$ 中不分歧（$2$ 惰性）。

### 类群与唯一分解

对 Dedekind 整环 $A$，以下等价：

1. $A$ 是主理想整环；
2. $A$ 是唯一分解整环；
3. $\operatorname{Cl}(K)=1$（$A=\mathcal{O}_K$ 情形）。

"$2\Rightarrow1$"在 Dedekind 情形由理想唯一分解与元素分解的对应得到：任意理想 $\mathfrak a$ 的素因子若是主理想 $(\pi_i)$，则 $\mathfrak a=(\prod\pi_i^{e_i})$ 为主理想。$\operatorname{Cl}(K)$ 的元素 $[\mathfrak a]$ 记录 $\mathfrak a$ 离主理想"有多远"，单位类 $[\mathcal{O}_K]$ 是零元；类数越大，距离主理想的理想越多。

### 例子：$\mathbb{Q}(\sqrt{-5})$

$K=\mathbb{Q}(\sqrt{-5})$，$\mathcal{O}_K=\mathbb{Z}[\sqrt{-5}]$，$d_K=-20$。由 Kummer 定理（此处指数为 $1$）：

- $p=2$：$x^2+5\equiv x^2+1=(x+1)^2\pmod2$，故 $\mathfrak p_2^2=(2)$，$\mathfrak p_2=(2,1+\sqrt{-5})$，$e=2,f=1$；
- $p=3$：$x^2+5\equiv x^2-1=(x-1)(x+1)\pmod3$，故 $\mathfrak p_3\mathfrak p_3'=(3)$，$\mathfrak p_3=(3,1+\sqrt{-5})$，$\mathfrak p_3'=(3,1-\sqrt{-5})$，$e=f=1$；
- 于是 $(6)=\mathfrak p_2^2\mathfrak p_3\mathfrak p_3'$，且 $(1+\sqrt{-5})=\mathfrak p_2\mathfrak p_3$（两边范数都是 $6$，且右边含于左边）。

$\mathfrak p_2$ 不是主理想：若 $\mathfrak p_2=(\alpha)$，则 $|N(\alpha)|=N(\mathfrak p_2)=2$，但 $N(a+b\sqrt{-5})=a^2+5b^2$ 无整数解 $=2$。同理 $\mathfrak p_3$ 非主。由于 $\mathfrak p_2^2=(2)$ 是主理想，$[\mathfrak p_2]$ 是 $2$ 阶元，且 $\mathfrak p_2\mathfrak p_3=(1+\sqrt{-5})$ 给出 $[\mathfrak p_3]=[\mathfrak p_2]$，故 $h_K=2$。这同时说明 $K$ 不是 UFD：$6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 中的理想因子 $\mathfrak p_2$ 无法由元素实现。

## 关键推导与直觉

**1. 用"理想"替换"元素"为何有效。** 元素分解失败的根源是某些素理想（如 $\mathfrak p_2$）不是主理想；但理想乘法本身无妨，且 Dedekind 整环中非零理想唯一分解。取范数或引用 Noether 性可控制分解的存在；"素理想包含乘积则包含因子"保证唯一性。直觉上，理想分解把"素元素"升级为"素理想"，牺牲了主性却恢复了唯一性。

**2. $\sum e_if_i=n$ 的线性代数来源。** $\mathcal{O}_K/p\mathcal{O}_K$ 是 $n$ 维 $\mathbb{F}_p$-空间；由 $p\mathcal{O}_K=\prod\mathfrak p_i^{e_i}$ 与中国剩余定理，
$$\mathcal{O}_K/p\mathcal{O}_K\cong\prod_i\mathcal{O}_K/\mathfrak p_i^{e_i}.$$
每个 $\mathcal{O}_K/\mathfrak p_i^{e_i}$ 是 $e_i$ 层的 $\mathcal{O}_K/\mathfrak p_i\cong\mathbb{F}_{p^{f_i}}$ 过滤，其 $\mathbb{F}_p$-维数为 $e_if_i$。求和即得等式。这个计数也是判断分解类型（分裂/惰性/分歧）的最直接依据。

**3. $[\mathfrak p_2]$ 的阶。** 若 $\mathfrak p^e=(x)$ 为主理想，则 $[\mathfrak p]$ 是有限阶，阶整除 $e$。$\mathbb{Q}(\sqrt{-5})$ 中 $\mathfrak p_2^2=(2)$ 说明 $\mathfrak p_2$ 的类 $2$ 阶；同时它非主，所以类非平凡，阶恰为 $2$。一般地，有限阶性正是类群有限性的起点，而类群有限性则由 Minkowski 界给出。

## 常见误区

- **误区：$\mathcal{O}_K$ 中元素唯一分解失效，说明理想分解也不成立。** → 正解：Dedekind 整环中每个非零理想都有唯一素分解；失效的只是"每个素理想都主"。二者通过类群区分。
- **误区：$p$ 分解的剩余次数 $f_i$ 就是 $\deg\bar f_i$ 一般成立。** → 正解：仅在 $p\nmid[\mathcal{O}_K:\mathbb{Z}[\theta]]$ 的 Dedekind–Kummer 条件下成立；指数被 $p$ 整除时需用 Dedekind 判别法或其它工具。
- **误区：包含关系与整除关系方向相同。** → 正解：$\mathfrak a\subseteq\mathfrak b\iff\mathfrak b\mid\mathfrak a$；$\mathfrak b$ 包含 $\mathfrak a$ 说明 $\mathfrak a$ 多了因子，互反直觉要记清。
- **误区：类数 $h_K$ 只依赖判别式且 $h_K=1$ 对所有虚二次域成立。** → 正解：$h_K$ 依赖域；$\mathbb{Q}(\sqrt{-5})$ 的类数为 $2$，$\mathbb{Q}(\sqrt{-23})$ 为 $3$，只有 Heegner 的九个虚二次域类数为 $1$。
- **误区：分式理想必须包含在 $\mathcal{O}_K$ 中。** → 正解：分式理想允许分母，如 $\mathfrak p_2^{-1}=\frac12\mathfrak p_2=\frac12(2,1+\sqrt{-5})$；只有"整理想"才要求含于 $\mathcal{O}_K$。

## 自查问题

1. $\mathcal{O}_K$ 为什么是 Dedekind 整环？三条定义各自用到数域的什么性质？（习题 #2）
2. 非零理想的唯一分解与"包含即整除"如何互相推出？（习题 #4）
3. $\sum e_if_i=n$ 如何由中国剩余定理与 $\mathbb{F}_p$-维数得到？（习题 #5）
4. 为什么 $p\nmid[\mathcal{O}_K:\mathbb{Z}[\theta]]$ 在 Dedekind–Kummer 定理中不可省略？用 $\mathbb{Q}(\sqrt5)$ 与 $p=2$ 说明。（习题 #6）
5. 怎样证明 $\mathbb{Q}(\sqrt{-5})$ 的类数是 $2$？其中 $\mathfrak p_2$ 的非主性起了什么作用？（习题 #8）
