---
id: math/commutative-algebra/noetherian-artinian
title: Noetherian 与 Artinian 环
subject: math
course: 交换代数
courseSlug: commutative-algebra
order: 3
difficulty: 4
prerequisites: [math/commutative-algebra/modules]
related: []
tags: [Noetherian环, Artinian环, 升链条件, Noether正规化]
---

# Noetherian 与 Artinian 环

## 定位

Noether 性与 Artinian 性是两类对偶的链条件：前者（理想升链条件）保证理想有限生成，是 Hilbert 基定理、素理想分解与维数理论等"有限性"结论的基础；后者（理想降链条件）在 Noether 情形下导出零维环的完整结构。本节点在模论之后建立这两类环，并说明为什么"有限生成"是交换代数中可计算性的来源，为整扩张、维数理论与同调代数准备工具。

## 知识清单

- Noether 环：升链条件、理想有限生成、极大元条件
- Hilbert 基定理及 Noether 环的商环、局部化
- Noether 模与短正合列；有限生成模
- Artinian 环与降链条件
- Akizuki–Hopkins–Levitzki 定理：Artinian ⇒ Noetherian
- Artinian 环的结构：零维、有限个 Artinian 局部环之积、极大理想幂零
- 零维 Noether 环的刻画
- 例子与反例：域、$\mathbb Z$、$k[x]$、$k[x_1,x_2,\dots]$、$k[x,xy,xy^2,\dots]$
- Noether 正规化引理（陈述与用途）

## 核心内容

### 1. Noether 环与 Noether 模

环 $R$ 称为 **Noether 环**，如果它满足下列等价条件之一：

1. 理想升链条件（ACC）：每个理想升链 $\mathfrak a_1\subseteq\mathfrak a_2\subseteq\cdots$ 都稳定；
2. 每个理想都是有限生成的；
3. 任意非空理想族都有极大元（对包含关系）。

对 $R$-模 $M$ 完全类似：$M$ 称为 Noether 模，如果子模升链稳定，等价地每个子模有限生成，等价地每个非空子模族有极大元。由定义，$R$ 是 Noether 环当且仅当 $R$ 作为自身的模是 Noether 模。

有限生成模与 Noether 性的关系是整节的主线：若 $R$ 是 Noether 环，则 $R^n$ 是 Noether 模，因此其商模——即任意有限生成 $R$-模——也是 Noether 模，其所有子模都有限生成。反过来，若 $R$ 作为 $R$-模是 Noether 的，则 $R$ 当然是 Noether 环。这一观察使"Noether 环上的有限生成模"成为可计算的对象。

对短正合列
$$0\longrightarrow M'\longrightarrow M\longrightarrow M''\longrightarrow0,$$
有如下结论：$M$ 是 Noether 模当且仅当 $M'$ 与 $M''$ 都是 Noether 模。必要性是升链条件对子模与商模的继承；充分性用"若 $M$ 有非稳定升链，则它在 $M''$ 中的像稳定，从而链只在 $M'$ 中继续严格上升，矛盾"。Artinian 模的对应结论同样成立。

### 2. Hilbert 基定理与 Noether 环的推广

**Hilbert 基定理**：若 $R$ 是 Noether 环，则多项式环 $R[x]$ 也是 Noether 环。反复使用得到 $R[x_1,\dots,x_n]$ 是 Noether 环。

证明要点如下。设 $I\subseteq R[x]$ 是理想。对所有 $f\in I$，取首项系数 $a_f$，这些系数生成 $R$ 的理想 $J$。因为 $R$ 是 Noether 的，$J$ 有限生成，比如由 $a_{f_1},\dots,a_{f_m}$ 生成。设 $d=\max\deg f_i$。对任意 $f\in I$，若 $\deg f>d$，把 $f$ 的首项系数写成 $\sum r_i a_{f_i}$，于是
$$f-\sum_i r_i x^{\deg f-\deg f_i}f_i$$
的次数严格下降且仍在 $I$ 中。对次数归纳，可将 $f$ 逐次化简为次数 $<d$ 的元素；而 $I\cap\{g:\deg g<d\}$ 是有限生成 $R$-模 $R+Rx+\cdots+Rx^{d-1}$ 的子模，因而有限生成。于是 $I$ 有限生成。若 $I$ 不是有限生成的，也可以直接取次数极小的反例，得到同样的下降矛盾。

由此立即得到一大类 Noether 环：

- Noether 环的商环 $R/I$ 仍 Noether（理想与 $R$ 中包含 $I$ 的理想对应）；
- Noether 环的局部化 $S^{-1}R$ 仍 Noether（理想与"与 $S$ 不交"的理想对应，升链同样稳定）；
- 若 $R$ 是 Noether 环，则 $R$ 上的任意有限生成 $R$-代数 $R[x_1,\dots,x_n]/I$ 是 Noether 环。

因此 $\mathbb Z$、域 $k$、$\mathbb Z[x_1,\dots,x_n]$、$k[x_1,\dots,x_n]$ 以及它们的商环和局部化都是 Noether 环。域是 Noether 环（只有 $0$ 与 $R$ 两个理想）；主理想整环都是 Noether 环。

反例也很典型：$R=k[x_1,x_2,\dots]$ 不是 Noether 环，因为理想 $(x_1,x_2,\dots)$ 不是有限生成的，且
$$(x_1)\subsetneq(x_1,x_2)\subsetneq(x_1,x_2,x_3)\subsetneq\cdots$$
是不稳定的升链。另一个值得记住的事实是：**Noether 环的子环不必是 Noether 环**，例如
$$k[x,xy,xy^2,xy^3,\dots]\subseteq k[x,y]$$
是 Noether 环 $k[x,y]$ 的非 Noether 子环，其理想 $(xy,xy^2,xy^3,\dots)$ 不是有限生成的。这说明"Noether 性"不是可以随意传给子环的性质，它在取子环时可能失效，只有取商环、局部化和有限生成代数时才保持。

### 3. Artinian 环

环 $R$ 称为 **Artinian 环**，如果它满足理想降链条件（DCC）：每个理想降链 $\mathfrak a_1\supseteq\mathfrak a_2\supseteq\cdots$ 都稳定；等价地，任意非空理想族有极小元。同样可定义 Artinian 模。

Artinian 环的基本例子：域（理想只有 $0,R$）；有限环（有限多个理想）；$k[x]/(x^n)$（只有有限多个理想）；有限维 $k$-代数。反例：$\mathbb Z$ 不是 Artinian，因为
$$(p)\supsetneq(p^2)\supsetneq(p^3)\supsetneq\cdots$$
是严格的降链；$k[x]$ 也不是 Artinian（降链 $(x)\supsetneq(x^2)\supsetneq\cdots$）。

**Akizuki–Hopkins–Levitzki 定理**：每个 Artinian 环都是 Noether 环。证明要点是：Artinian 环只有有限多个极大理想（若有无穷多个互异极大理想 $\mathfrak m_1,\mathfrak m_2,\dots$，则 $\mathfrak m_1\supsetneq\mathfrak m_1\mathfrak m_2\supsetneq\cdots$ 为严格降链）；每个极大理想都幂零（用降链条件结合 Nakayama 型的论证）；再用中国剩余定理把环分解为有限个 Artinian 局部环之积，每个局部因子 $R/\mathfrak m_i^{n_i}$ 作为有限长度模是 Noether 的。

由此得到 Artinian 环的结构定理：

- Artinian 环的每个素理想都是极大的，因而 $\dim R=0$；
- $R\cong R_1\times\cdots\times R_r$，其中每个 $R_i$ 是 Artinian 局部环，极大理想 $\mathfrak m_i$ 幂零；
- 每个 Artinian 整环是域（若 $x\ne0$ 不是单位，则 $(x)\supsetneq(x^2)\supsetneq\cdots$ 为严格降链）；
- Artinian 环的极大理想幂零、只有有限多个极大理想，且 Spec $R$ 是有限离散空间。

反过来，对 Noether 环有：
$$R\ \text{Noether 且}\ \dim R=0\quad\Longleftrightarrow\quad R\ \text{Artinian}.$$
方向"$\Leftarrow$"即上面的 AHL 定理；"$\Rightarrow$"的证明是：Noether 环的零维意味着每个素理想极大，由 Noether 性每个理想的极小素理想存在且为极大，从而模掉根号的某个幂为零；再用有限个极大理想的中国剩余分解与每个局部因子的有限长度。零维 Noether 环有时称为 Artin 环。

### 4. Noether 正规化引理

**Noether 正规化引理**：设 $k$ 是域，$A$ 是有限生成 $k$-代数且是整环，则存在 $k$ 上代数无关的元素 $x_1,\dots,x_d\in A$，使 $A$ 在 $k[x_1,\dots,x_d]$ 上整，且 $A$ 作为 $k[x_1,\dots,x_d]$-模有限生成；这里 $d=\operatorname{tr.deg}_k\operatorname{Frac}A$。

证明思路是对 $A$ 的生成元个数归纳：先通过适当的线性换元使一个新生成元在旧的生成元中满足首一方程（无限域时直接取线性组合；有限域时须用更精细的幂次换元），从而把 $A$ 表示成较少变量的多项式环上的有限整扩张。这个引理在维数理论中用于证明
$$\dim A=\operatorname{tr.deg}_k\operatorname{Frac}A,$$
也是 Hilbert 零点定理与代数几何中维数定义的基础。它把"有限生成代数"的维数问题化归为多项式环的维数问题。

## 关键推导与直觉

### Hilbert 基定理：为什么 $R[x]$ 仍然 Noether

理想 $I\subseteq R[x]$ 的首项系数集合生成的理想 $J$ 被 $R$ 的 Noether 性控制住，这是证明的核心：$J$ 有限生成，取这有限个生成元的代表多项式 $f_1,\dots,f_m$，它们足以在最高次项上"消去"任意 $f\in I$ 的首项，使次数下降。次数下降后剩下的低次部分落在有限生成 $R$-模 $R\oplus Rx\oplus\cdots\oplus Rx^{d-1}$ 的一个子模里，而 Noether 环上的有限生成模是 Noether 模。这就是"对次数归纳 + 对模使用 Noether 性"的标准双重归纳。若 $R$ 不是 Noether 环，首项系数理想可以不是有限生成的，证明失效——$k[x_1,x_2,\dots]$ 的反例正说明这一点。

### 为什么 Artinian ⇒ Noether 是"从对偶到结构"

Artinian 只控制下降，看似比 Noether 弱，但它迫使环"很小"：无穷多个极大理想会给出无限严格降链 $\mathfrak m_1\supsetneq\mathfrak m_1\mathfrak m_2\supsetneq\cdots$（因为若乘积稳定就会与极大性矛盾）；无数个极大理想还可以用互素性做文章。有限多个极大理想加中国剩余定理把问题归约到局部情形；局部 Artinian 环的极大理想幂零（否则由降链条件它的幂稳定于非零理想），于是环是有限长度的，自然 Noether。直观上，"降链条件使环不能有无限长的严格下降，从而不能有'太大'的理想"；但必须警惕：Artinian 的这个结论依赖交换环与 AHL 定理，并非对一般模成立（例如 $\mathbb Z[1/p]/\mathbb Z$ 是 Artinian 但不是 Noether）。

### Noether 性为什么让"有限生成"可计算

Noether 环的每个理想有限生成，所以"给定理想"可以写成有限个生成元；有限生成模的子模也有限生成（因为 $R$ 是 Noether 环），于是每个有限生成的模都有有限表示 $R^m\to R^n\to M\to0$。没有 Noether 性，有限生成模的子模可能不是有限生成（$R=k[x_1,x_2,\dots]$ 作为模是循环的，但理想 $(x_1,x_2,\dots)$ 不是有限生成的），所有关于有限表示、自由分解和同调代数的论证都会失效。

## 常见误区

- 误区：Noether 环一定 Artinian。 → 正解：$\mathbb Z$ 是 Noether 环但不是 Artinian 环，因为 $(p)\supsetneq(p^2)\supsetneq\cdots$ 是严格降链。
- 误区：Noether 环的每个理想都是主理想。 → 正解：Noether 只保证有限生成。$k[x,y]$ 的极大理想 $(x,y)$ 不是主理想，但 $k[x,y]$ 是 Noether 环。
- 误区：Noether 环的子环仍 Noether。 → 正解：子环可以不是 Noether 的；$k[x,xy,xy^2,\dots]\subseteq k[x,y]$ 就是反例。
- 误区：Artinian 环都是有限的。 → 正解：Artinian 只要求降链条件，任意域（即使无限）都是 Artinian 环；$k[x]/(x^2)$ 也有的域是无限而环有限的例子。
- 误区：任意环上有限生成模的子模都有限生成。 → 正解：这需要 Noether 性；$R=k[x_1,x_2,\dots]$ 自身是有限生成（循环）模，但理想 $(x_1,x_2,\dots)$ 不是有限生成的。
- 误区：Artinian 环可以有非极大的素理想。 → 正解：Artinian 环中每个素理想极大（Artinian 整环是域），因此维数为 $0$。

## 自查问题

1. 证明 $R$ 是 Noether 环当且仅当 $R$ 作为 $R$-模是 Noether 模，并说明为什么 Noether 环上的有限生成模的所有子模都有限生成。
2. 用 Hilbert 基定理证明 $k[x,y]$ 是 Noether 环，并给出 $k[x_1,x_2,\dots]$ 不是 Noether 环的两个理由。
3. 证明 Artinian 整环是域；并解释为什么 Artinian 环的维数为 $0$。
4. 举出一个 Noether 环的子环不是 Noether 环的例子，并指明是哪个理想破坏了有限生成性。
5. 陈述 Noether 正规化引理，并说明它在证明 $\dim k[x_1,\dots,x_n]=n$ 时的作用。

（答案与解析见对应习题：`math/commutative-algebra/noetherian-artinian#1` 等。）
