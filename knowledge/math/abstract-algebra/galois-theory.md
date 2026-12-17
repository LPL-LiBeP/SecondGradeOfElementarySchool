---
id: math/abstract-algebra/galois-theory
title: Galois 理论初步
subject: math
course: 抽象代数
courseSlug: abstract-algebra
order: 8
difficulty: 5
prerequisites: [math/abstract-algebra/fields-extensions, math/abstract-algebra/group-homomorphisms]
related: []
tags: [Galois理论, Galois群, 可解性, 分圆域]
---

# Galois 理论初步

## 定位

Galois 理论把"域扩张"与"群"精确对应：中间域对应子群，正规扩张对应正规子群，扩张次数对应群的阶。这一对应把解多项式方程的问题翻译成群论问题：方程可用根式求解，当且仅当其 Galois 群可解。本节点给出 Galois 群、基本定理与可解性的核心陈述与直观，是抽象代数与方程理论的交汇。

## 知识清单

- Galois 群 $\operatorname{Gal}(E/F)$ 与固定域 $E^H$
- Galois 扩张的刻画：正规且可分（有限情形）
- 自同构的个数与可分性：$|\operatorname{Gal}(E/F)|\le[E:F]$
- 基本定理（Galois 对应）：子群 $\leftrightarrow$ 中间域
- 正规子群 $\leftrightarrow$ 正规扩张；伽罗瓦群的大小
- Artin 定理（初步）
- 多项式 Galois 群：根上的置换群
- 可解群、可解性判别与五次方程不可解（Abel–Ruffini）
- 分圆域 $\mathbb{Q}(\zeta_n)$ 与 $(\mathbb{Z}/n\mathbb{Z})^\times$
- Gauss–Wantzel：正 $n$ 边形可作的条件

## 核心内容

### 1. Galois 群与固定域

设 $E/F$ 为域扩张。$E$ 的 $F$-自同构（固定 $F$ 上每个元素的域自同构）的全体在复合下构成群

$$
\operatorname{Gal}(E/F)=\operatorname{Aut}(E/F)=\{\sigma\in\operatorname{Aut}(E):\sigma|_F=\operatorname{id}_F\}.
$$

对 $\sigma\in\operatorname{Gal}(E/F)$，$( \sigma(\alpha))$ 必是 $\alpha$ 在 $F$ 上极小多项式的根；反过来，分裂域上每个把根映到根且固定 $F$ 的置换若是域同态就自动来自自同构。若 $H\le\operatorname{Gal}(E/F)$，定义**固定域**

$$
E^H=\{\alpha\in E:\sigma(\alpha)=\alpha,\ \forall\sigma\in H\}.
$$

$E^H$ 是包含 $F$ 的中间域。固定域与自同构群是 Galois 对应的两个方向。

**基本估计**：对有限扩张 $E/F$，$\operatorname{Gal}(E/F)$ 的阶不超过 $[E:F]$，等号成立当且仅当 $E/F$ 是 Galois 扩张（即 $E$ 是某个可分多项式的分裂域，等价于 $F$ 是 $E$ 中全体 $F$-自同构的固定域）。在特征 $0$ 域上，可分性自动成立，"Galois"就等于"正规（是某个多项式的分裂域）"。

### 2. 基本定理

设 $E/F$ 是有限 Galois 扩张，$G=\operatorname{Gal}(E/F)$。则映射

$$
H\longmapsto E^H
$$

是 $G$ 的子群集合到 $E/F$ 的中间域集合的反序双射，其逆为 $K\mapsto\operatorname{Gal}(E/K)$。更精确地：

- 对任意子群 $H$，$\operatorname{Gal}(E/E^H)=H$，$[E:E^H]=|H|$；
- 对任意中间域 $K$，$E/K$ 是 Galois 扩张，$E^{\operatorname{Gal}(E/K)}=K$，$[E:K]=|\operatorname{Gal}(E/K)|$，$[K:F]=[G:\operatorname{Gal}(E/K)]$；
- **正规对应**：$K/F$ 是 Galois 扩张 $\iff \operatorname{Gal}(E/K)\trianglelefteq G$，此时 $\operatorname{Gal}(K/F)\cong G/\operatorname{Gal}(E/K)$；
- 子群包含关系反序对应于域包含关系：$H_1\subseteq H_2\iff E^{H_1}\supseteq E^{H_2}$。

证明思路：核心是"Artin 定理"与扩张次数估计：对有限子群 $H$，$[E:E^H]=|H|$（Artin），再结合 $|\operatorname{Gal}(E/K)|\le[E:K]$，得到互为逆映射与次数关系。正规对应的要点是：$\sigma(K)=K$ 对所有 $\sigma\in G$ 成立（即 $K/F$ 正规）$\iff$ $\operatorname{Gal}(E/K)$ 在 $G$ 中共轭不变（正规）。

**例**：$E=\mathbb{Q}(\sqrt2,\sqrt3)$，$G\cong\mathbb{Z}/2\times\mathbb{Z}/2$。中间域有 $\mathbb{Q}$、$\mathbb{Q}(\sqrt2)$、$\mathbb{Q}(\sqrt3)$、$\mathbb{Q}(\sqrt6)$、$E$，对应子群为 $G$、三个阶 $2$ 子群、$\{1\}$。所有子群正规，所以三个二次中间域都在 $\mathbb{Q}$ 上 Galois。这个例子显示了"子群格"与"中间域格"的反序对应。

### 3. 多项式的 Galois 群与根的置换

设 $f\in F[x]$ 可分，$E$ 是 $f$ 在 $F$ 上的分裂域，则 $\operatorname{Gal}(E/F)$ 通过"作用在根上"忠实嵌入 $n$ 个根的对称群 $S_n$（$n=\deg f$）：每个 $F$-自同构把根映为根，且由一组根的像唯一决定（因为 $E$ 由根生成）。因此

$$
\operatorname{Gal}(f/F):=\operatorname{Gal}(E/F)\hookrightarrow S_n.
$$

若 $f$ 在 $F$ 上不可约，则 $G$ 在根集上**传递**（任何两个根都可由某个 $G$ 元素互相送）。这也直观地解释"不可约性对应传递性"，是判别 Galois 群的起点。例如 $x^3-2$ 在 $\mathbb{Q}$ 上：根 $\sqrt[3]2,\omega\sqrt[3]2,\omega^2\sqrt[3]2$，$\operatorname{Gal}$ 是 $S_3$（因为 $\mathbb{Q}(\sqrt[3]2)$ 不含 $\omega$，域扩张次数 $6=|S_3|$）。$x^2+1$ 的 Galois 群为 $\mathbb{Z}/2$。

### 4. 可解性与根式求解

称群 $G$ 为**可解群**，若存在次正规列

$$
G=G_0\trianglerighteq G_1\trianglerighteq\cdots\trianglerighteq G_s=\{e\}
$$

使每个商 $G_i/G_{i+1}$ 阿贝尔。等价地，$G$ 的换位子系列最终降到 $\{e\}$。阿贝尔群、$\mathbb{Z}/n$、$S_3$、$S_4$ 都是可解群（$S_4\trianglerighteq A_4\trianglerighteq V_4\trianglerighteq\{e\}$，各商分别 $\mathbb{Z}/2,\mathbb{Z}/3,\mathbb{Z}/2\times\mathbb{Z}/2$）。

**Galois 可解性定理**（特征 $0$，或更一般地考虑可分多项式）：$f\in F[x]$ 的根可由根式（即对 $f$ 的系数反复取 $n$ 次根与四则运算）表示 $\iff$ $\operatorname{Gal}(f/F)$ 是可解群。

直观：添加一个 $n$ 次根对应一个（循环）$n$ 次扩张，其 Galois 群为 $n$ 阶循环群；逐步添加根式得到可解列的商。反过来，可解列中的每个阿贝尔商对应解出的根式。由于 $S_5$ 不可解（$A_5$ 是非阿贝尔单群，$S_5\trianglerighteq A_5\trianglerighteq\{e\}$ 中 $A_5$ 不阿贝尔），**一般五次方程没有根式求根公式**（Abel–Ruffini 定理）；例如 $x^5-x-1$ 在 $\mathbb{Q}$ 上 Galois 群为 $S_5$，其根不能由根式表示。而次数 $\le4$ 的方程总可根式求解，因为 $S_n$（$n\le4$）可解，这与二次公式、三次 Cardano 公式、四次 Ferrari 方法一致。注意：不可解是说"没有只依赖系数的统一根式公式"，个别五次方程仍可能有根式解（如 $x^5-2$，其 Galois 群是 Frobenius 群，可解）。

### 5. 分圆域与可作图性

**分圆域**：设 $\zeta_n=\mathrm{e}^{2\pi i/n}$ 为本原 $n$ 次单位根。$\mathbb{Q}(\zeta_n)/\mathbb{Q}$ 是 Galois 扩张，次数为 $\varphi(n)$，且

$$
\operatorname{Gal}(\mathbb{Q}(\zeta_n)/\mathbb{Q})\ \cong\ (\mathbb{Z}/n\mathbb{Z})^\times,\qquad a\mapsto(\zeta_n\mapsto\zeta_n^a).
$$

这个群是阿贝尔群，所以分圆扩张的 Galois 群可解，单位根总可用根式表示（这一点与"分圆方程可根式求解"一致）。$\zeta_n$ 的极小多项式是分圆多项式 $\Phi_n(x)=\prod_{\gcd(a,n)=1}(x-\zeta_n^a)$，次数 $\varphi(n)$。

**Gauss–Wantzel 定理**：正 $n$ 边形可用尺规作图 $\iff$ $n=2^a p_1p_2\cdots p_k$，其中 $a\ge0$，$p_i$ 是互不相同的 Fermat 素数（形如 $2^{2^m}+1$ 的素数，如 $3,5,17,257,65537$）。结合尺规作图的条件"扩张次数是 $2$ 的幂"，Gauss–Wantzel 的构造部分等价于分圆域 $\mathbb{Q}(\zeta_n)$ 的 Galois 群 $(\mathbb{Z}/n\mathbb{Z})^\times$ 为 $2$-群，即 $\varphi(n)$ 为 $2$ 的幂；这恰好给出上述 $n$ 的形式。$n=17$ 可作是 Gauss 的著名发现。

## 关键推导与直觉

### 为什么"Galois"对应"根的置换"

$E$ 由 $f$ 的根生成，$F$-自同构保持系数域上的多项式关系；$f$ 的根被置换，且由根的像唯一确定整个自同构。因此 $\operatorname{Gal}(E/F)$ 是根集上的置换群。扩张次数 $[E:F]$ 度量"根之间的独立程度"：根越多地独立于 $F$，自同构越多；$[E:F]=|\operatorname{Gal}(E/F)|$ 当且仅当每个根的所有可能像都能实现，即 $E$ 是 Galois 的。对一般多项式，Galois 群是 $S_n$ 的子群，其结构决定方程能否根式解。

### 基本定理的"反序"与"正规"

子群 $H$ 越大，固定域 $E^H$ 越小——不动元素越多则固定它的自同构越多，被固定的元素越少。正规性出现是因为"$K/F$ 正规"要求 $K$ 在 $E$ 的所有 $F$-自同构下不变，这等价于 $K$ 的固定子群在所有共轭下不变，即正规。这个对应把"域的正规扩张"翻译成"群的正规子群"，使群的合成列（单商）对应域的合成列。

### 可解性为什么是"根式"

根式扩张 $F(\sqrt[n]{a})/F$ 的 Galois 群（在含单位根的适当扩域上）是循环群，阿贝尔。若根式扩张不断复合，Galois 群的合成因子都是循环（阿贝尔），故总群可解。反过来可解群的合成列每步阿贝尔，对应扩张可分解为一系列阿贝尔扩张；在含足够单位根后每个阿贝尔扩张可用根式"拆开"（Kummer 理论）。这就是"可解 $\iff$ 根式"的直觉全貌。$A_5$ 单且非阿贝尔，故 $S_5$ 不可解，五次一般方程无根式解。

## 常见误区

- **误区：每个域扩张都是 Galois 扩张。** → 正解：需正规且可分（特征 $0$ 时为"是某个多项式的分裂域"）。$\mathbb{Q}(\sqrt[3]2)/\mathbb{Q}$ 不是 Galois：$x^3-2$ 的复根 $\omega\sqrt[3]2$ 不在其中，扩张的 $F$-自同构不够多。
- **误区：$|\operatorname{Gal}(E/F)|$ 总等于 $[E:F]$。** → 正解：总有 $\le$，等号当且仅当 $E/F$ 是 Galois 扩张；如 $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$ 但 $\operatorname{Gal}$ 只有恒等自同构。
- **误区：Galois 群总是根集上的全对称群 $S_n$。** → 正解：它是 $S_n$ 的子群，大小由多项式决定；如 $x^2+1$ 的群是 $S_2$，$x^3-2$ 的群是 $S_3$，但 $x^4-2$ 的群是 $D_4$（阶 $8<24$）。
- **误区：$A_5$ 是可解群的单群例子。** → 正解：$A_5$ 是**非阿贝尔单群**，不可解；这正导致 $S_5$ 不可解，从而五次方程无根式公式。可解群的反例是 $S_5$，不是 $A_5$ 可解。
- **误区：五次方程"没有解"是因为没有求根公式。** → 正解：任何五次方程在复数域上都有根（代数基本定理）；不可解只是说一般没有只含系数、四则运算和 $n$ 次根的公式。
- **误区：所有 $n$ 都可用尺规作出正 $n$ 边形。** → 正解：仅当 $n=2^a p_1\cdots p_k$（$p_i$ 为互异 Fermat 素数）；例如正 $7$ 边形不可作（$\varphi(7)=6$ 非 $2$ 的幂）。

## 自查问题

1. 求 $\mathbb{Q}(\sqrt2,\sqrt3)/\mathbb{Q}$ 的 Galois 群，写出所有子群与对应的中间域。
2. 证明 $\mathbb{Q}(\sqrt[3]2)/\mathbb{Q}$ 不是 Galois 扩张，并解释 $|\operatorname{Gal}|\ne[E:F]$ 的原因。
3. 求 $x^3-2$ 与 $x^4-2$ 在 $\mathbb{Q}$ 上的 Galois 群，并说明它们是否可解。
4. 叙述 Galois 可解性定理，解释为什么 $S_5$ 不可解导致一般五次方程没有根式解。
5. 求 $\operatorname{Gal}(\mathbb{Q}(\zeta_n)/\mathbb{Q})$，并用它说明正 $n$ 边形的可作图条件。

（答案与解析见对应习题：`math/abstract-algebra/galois-theory#1` 等。）
