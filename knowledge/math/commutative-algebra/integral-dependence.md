---
id: math/commutative-algebra/integral-dependence
title: 整扩张与整元
subject: math
course: 交换代数
courseSlug: commutative-algebra
order: 4
difficulty: 4
prerequisites: [math/commutative-algebra/noetherian-artinian]
related: []
tags: [整扩张, 整元, 整闭, 上升定理, 维数]
---

# 整扩张与整元

## 定位

整扩张是系数环上"代数整数"的推广：元素 $x$ 在 $A$ 上整，是指它满足一个首一多项式方程。整扩张把域扩张的代数性搬到了环上，其主要定理（上升、不可比、降链）描述 $\operatorname{Spec}B$ 与 $\operatorname{Spec}A$ 之间的纤维结构，是维数不变性与零点定理的技术核心。本节点位于 Noether 环之后、维数理论之前，是"局部有限"思想的延伸。

## 知识清单

- 整元与整扩张的定义；等价刻画（有限生成 $A$-模、$A[x]$ 有限生成）
- 整元集合构成子环；整扩张的传递性
- 整扩张的典型例子：$\mathbb Z\subseteq\mathbb Z[i]$、$A\subseteq A[x]/(f)$（$f$ 首一）、$\operatorname{Spec}$ 上的有限态射
- 上升定理（lying over、going up）、不可比定理（incomparability）
- 降链定理（going down）及其整闭前提
- 整扩张保持维数
- Noether 正规化引理与 Zariski 引理
- 整闭与整闭包；反例：$\mathbb Z[\sqrt5]$、$k[t^2,t^3]$

## 核心内容

### 1. 整元与整扩张

设 $A\subseteq B$ 是环的扩张。元素 $x\in B$ 称为在 $A$ 上**整**，如果存在首一多项式
$$f(T)=T^n+a_{n-1}T^{n-1}+\cdots+a_0\in A[T]$$
使 $f(x)=0$。若 $B$ 的每个元素都在 $A$ 上整，则称 $A\subseteq B$ 为整扩张，$B$ 称为 $A$ 上的整代数。

下面几条等价刻画经常用到：$x$ 在 $A$ 上整，当且仅当 $A[x]$ 是有限生成 $A$-模；当且仅当 $x$ 落在某个包含 $A$ 的有限生成 $A$-子模中；当且仅当存在 $A$-模 $M$ 有限生成且忠实（即 $\operatorname{Ann}_A(M)=0$）使 $xM\subseteq M$。最后一条的证明用 Cayley–Hamilton 型行列式技巧：在有限生成模 $M$ 上写下 $x$ 的作用矩阵，得到 $x$ 满足的特征多项式，其系数落在 $A$ 中。

例如 $\sqrt2$ 在 $\mathbb Z$ 上整（$T^2-2=0$），$\frac{1+\sqrt5}{2}$ 在 $\mathbb Z$ 上整（$T^2-T-1=0$），而 $1/2$ 在 $\mathbb Z$ 上不整：若 $a_n/2^n+\cdots+a_0=0$，乘以 $2^n$ 后模 $2$ 得 $a_0\equiv0$，继续可得整系数多项式恒为零，矛盾。一般地，整系数首一多项式的根称为代数整数；若 $A$ 是整环，$B$ 是其分式域中的元素，则 $x$ 在 $A$ 上整当且仅当 $x$ 是代数整数。

### 2. 整元构成子环；传递性

**定理**：设 $A\subseteq B$，则在 $A$ 上整的元素全体构成 $B$ 的子环，记作 $\overline A$ 或 $B_{\mathrm{int}}$。若 $x,y$ 整，则 $A[x,y]$ 是有限生成 $A$-模：先 $A[x]$ 有限生成，再 $A[x][y]$ 是有限生成 $A[x]$-模，复合得有限生成 $A$-模；$x\pm y$ 与 $xy$ 属于 $A[x,y]$，因而也整。

由此立即得到：若 $A\subseteq B$，$B$ 在 $A$ 上整，且 $C$ 在 $B$ 上整，则 $C$ 在 $A$ 上整（整扩张的**传递性**）。证明同样用"有限生成模的复合"：$C$ 有限生成作为 $B$-模，$B$ 有限生成作为 $A$-模，则 $C$ 有限生成作为 $A$-模。传递性在构造整闭包时很重要：$\overline{\overline A}=\overline A$。

**整闭**：若 $A$ 是整环且其在 $\operatorname{Frac}A$ 中的整闭包就是 $A$ 本身，称 $A$ 整闭。例子：$\mathbb Z$ 在 $\mathbb Q$ 中整闭（有理代数整数都是整数）；任何唯一分解整环都是整闭的。反例：$\mathbb Z[\sqrt5]$ 在 $\mathbb Q(\sqrt5)$ 中不是整闭的，因为 $\omega=\frac{1+\sqrt5}{2}$ 满足 $T^2-T-1=0$ 却在 $\mathbb Z[\sqrt5]$ 之外；$k[t^2,t^3]\subseteq k[t]$ 也不整闭。注意 $\mathbb Z\subseteq\mathbb Z[\sqrt5]$ 是整扩张（$\sqrt5$ 在 $\mathbb Z$ 上整），但 $\mathbb Z[\sqrt5]$ 不整闭，这说明整扩张不保持整闭性。

### 3. 上、不可比与下降定理

设 $A\subseteq B$ 整，$\mathfrak p\subseteq A$ 是素理想。记 $B_{\mathfrak p}$ 为局部化。有以下三条谱上的定理。

**上升定理（lying over）**：存在 $B$ 的素理想 $\mathfrak q$ 使 $\mathfrak q\cap A=\mathfrak p$。证明：局部化后只需处理 $A$ 为局部、$\mathfrak p$ 为极大理想的情形；此时 $\mathfrak pB\ne B$（否则 $1\in\mathfrak pB$，用 $B$ 在 $A$ 上整可推出 $1\in\mathfrak p$ 的矛盾），取 $\mathfrak pB$ 的极大理想 $\mathfrak m$，则 $\mathfrak m\cap A$ 是包含 $\mathfrak p$ 的真理想，因而等于 $\mathfrak p$。

**不可比定理（incomparability）**：若 $\mathfrak q_1\subsetneq\mathfrak q_2$ 是 $B$ 的素理想，则 $\mathfrak q_1\cap A\subsetneq\mathfrak q_2\cap A$。等价地，$\operatorname{Spec}B\to\operatorname{Spec}A$ 的纤维的维数为 $0$（纤维中的素理想都是极大的）。证明：整扩张对商环仍是整扩张，且 $\mathfrak q_1\cap A=\mathfrak q_2\cap A=\mathfrak p$ 时，$B/\mathfrak p B$ 中位于 $\mathfrak q_1$ 与 $\mathfrak q_2$ 之间的链会给出整扩张中"整环里两个素理想相等"的矛盾（整扩张的整环中，若 $0\subsetneq\mathfrak q$，则由整元满足首一多项式的最小次数论证，$\mathfrak q\cap A\ne0$）。

**下降定理（going down）**：若 $A\subseteq B$ 是整扩张，$A$ 是整环且**整闭**，$\mathfrak q\subseteq B$ 是素理想，$\mathfrak p\subseteq\mathfrak q\cap A$ 是素理想，则存在 $B$ 的素理想 $\mathfrak q'\subseteq\mathfrak q$ 使 $\mathfrak q'\cap A=\mathfrak p$。这里"整闭"是关键假设，不能随意去掉：证明中要把 $\mathfrak q\cap A$ 处的局部情形归约到 $A_{\mathfrak q\cap A}$ 的整闭性，再在每个 $\mathfrak p$ 上方找素理想。对一般的整扩张（$A$ 不整闭）结论可能失败；而 $A\subseteq A[x]$ 这类非整扩张也不适合套用该定理。

### 4. 整扩张保持维数

由不可比定理与上升定理可得：若 $A\subseteq B$ 是整扩张，则
$$\dim B=\dim A.$$
证明：$\dim B\le\dim A$ 来自不可比：$B$ 的素理想链 $\mathfrak q_0\subsetneq\cdots\subsetneq\mathfrak q_n$ 收缩到 $A$ 中得到长度相同的链（不可比保证严格性），所以 $\dim B\le\dim A$。$\dim A\le\dim B$ 来自上升（lying over）：对 $A$ 的素理想链 $\mathfrak p_0\subsetneq\cdots\subsetneq\mathfrak p_n$ 逐层地找 $\mathfrak q_0$，再用上升定理逐层找 $\mathfrak q_{i+1}$（并利用不可比保证 $\mathfrak q_i\subsetneq\mathfrak q_{i+1}$），得到 $B$ 中长度 $n$ 的链。

这个结论对几何直觉很自然：整扩张不改变空间的维数；它只是把点"竖直地"铺在旧空间的点上。有限群作用对应的环扩张 $A\subset A^G$ 也是整的，而 $A^G$ 的维数等于 $A$ 的维数。一个常用推论：若 $A$ 是 Noether 环且 $A\subseteq B$ 是有限（即有限生成模）的整扩张，则 $B$ 也是 Noether 环——作为有限生成 $A$-模，$B$ 是 Noether 模。

### 5. Noether 正规化引理与 Zariski 引理

Noether 正规化引理（见 Noether 环一节）说：若 $k$ 是域、$A$ 是有限生成 $k$-代数且为整环，则存在代数无关的 $x_1,\dots,x_d\in A$ 使 $A$ 在 $k[x_1,\dots,x_d]$ 上整（$d=\operatorname{tr.deg}_k\operatorname{Frac}A$）。结合"整扩张保持维数"与"多项式环的维数是变量个数"，立刻得到
$$\dim A=\operatorname{tr.deg}_k\operatorname{Frac}A.$$
这正是代数几何中"有限生成代数的维数"的基本定义方式。

Zariski 引理给出了另一个方向的有限性：若 $k$ 是域、$A$ 是有限生成 $k$-代数，且 $A$ 是域，则 $A$ 是 $k$ 上的有限代数扩张。它是零点定理与弱零点定理的代数版本，说明"有限生成整环若是域则整扩张于基域"，配合正规化引理可以刻画极大理想与代数闭包的关系。

## 关键推导与直觉

### 整元为什么等价于"有限生成模"

设 $x$ 整，满足 $x^n+a_{n-1}x^{n-1}+\cdots+a_0=0$，则 $A[x]$ 由 $1,x,\dots,x^{n-1}$ 生成作为 $A$-模（高次幂可反复用关系式约化）。反过来，若 $A[x]$ 是有限生成 $A$-模，设生成元 $g_1,\dots,g_m$，则 $xg_i$ 是它们的 $A$-线性组合，写成矩阵 $M$，$(xI-M)$ 在有限生成模上零化，取行列式或 Cayley–Hamilton 得 $x$ 满足一个首一多项式。直观上，"整"就是"这个元素不能'无限地'产生新东西，作为一个模它是有限的"。

### 上升定理的局部化技巧

整定理最关键的技术是"局部化把 $\mathfrak p$ 变成唯一的极大理想，于是只要在局部环中工作"。lying over 的证明正是如此：处理 $A$ 为局部环、$\mathfrak p$ 为极大理想的情形，此时 $1-\mathfrak p B$ 中的元素都是……不，正确说法是：若 $1\in\mathfrak p B$，写 $1=\sum a_ib_i$，它给出了 $B$ 在 $A$ 上整的某种消去论证（利用有限模的 Nakayama 型引理），矛盾；所以 $\mathfrak p B$ 是真理想，取极大理想即可。局部化不会破坏整性：$B_{\mathfrak p}$ 在 $A_{\mathfrak p}$ 上整，且 $A_{\mathfrak p}$ 是局部环。

### 不可比定理的"首一多项式最小次数"论证

在整扩张 $A\subseteq B$ 中，不可比定理说的是：$B$ 中不同的素理想收缩到 $A$ 中不同。要证明它，可把问题化归到整环情形：若 $\mathfrak q_1\subsetneq\mathfrak q_2$ 而 $\mathfrak q_1\cap A=\mathfrak q_2\cap A=\mathfrak p$，令 $\bar A=A/\mathfrak p\subseteq\bar B=B/\mathfrak q_1$，则 $\bar B$ 是 $\bar A$ 上的整扩张整环，且 $\bar B$ 中有一个非零素理想（$\mathfrak q_2/\mathfrak q_1$）收缩到 $0$。于是只需证明：**整扩张的整环中，非零素理想在基环上的收缩非零**。取 $0\ne b$ 落在该素理想中，$b$ 在 $A$ 上整，选它在 $A$ 上满足的、次数最低的首一多项式 $f$，利用 $f$ 的常数项（它属于素理想，因为 $b^n$ 属于该素理想且中间项系数在基环中）与素性即可导出矛盾。这类"最小次数"论证在整扩张理论中反复出现。

## 常见误区

- 误区：$A\subseteq B$ 整意味着 $B$ 是有限生成 $A$-模。 → 正解：整只要求每个元素分别有限生成；有限模是更强的条件。例如 $\overline{\mathbb Z}$ 在 $\mathbb Z$ 上整，但不是有限生成 $\mathbb Z$-模。
- 误区：整扩张 $A\subseteq B$ 中，$B$ 的素理想总收缩到不同的素理想。 → 正解：正确方向是"$B$ 中不同的素理想收缩到 $A$ 中不同"（不可比），但不保证不同的素理想有不同收缩；一个素理想上方可以有多个素理想，例如 $\mathbb Z\subseteq\mathbb Z[i]$ 中 $(5)$ 上方有 $(2+i)$ 和 $(2-i)$。
- 误区：整扩张不必整闭时下降定理仍成立。 → 正解：下降定理需要 $A$ 是整闭整环；整扩张本身不足以保证。
- 误区：整闭性在整扩张下保持。 → 正解：$\mathbb Z\subseteq\mathbb Z[\sqrt5]$ 是整扩张，$\mathbb Z$ 整闭而 $\mathbb Z[\sqrt5]$ 不整闭；$\mathbb Z\subseteq\mathbb Z[\sqrt{-5}]$ 则同时破坏了唯一分解性。
- 误区：$\mathbb Z[\sqrt5]$ 是整闭的。 → 正解：其整闭包是 $\mathbb Z[(1+\sqrt5)/2]$，后者是 $\mathbb Q(\sqrt5)$ 中更大的整环。

## 自查问题

1. 证明 $x$ 在 $A$ 上整当且仅当 $A[x]$ 是有限生成 $A$-模，并说明整元集合为何构成子环。
2. 叙述上升定理与不可比定理，并用它们证明整扩张保持维数。
3. 为什么下降定理需要 $A$ 整闭？请举一个说明差异的例子或说明思路。
4. 证明 $\mathbb Z[\sqrt5]$ 不是整闭的，并写出它的整闭包。
5. 利用 Noether 正规化引理说明有限生成 $k$-代数的维数等于其分式域的超越次数。

（答案与解析见对应习题：`math/commutative-algebra/integral-dependence#1` 等。）
