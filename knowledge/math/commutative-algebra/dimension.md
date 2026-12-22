---
id: math/commutative-algebra/dimension
title: 维数理论
subject: math
course: 交换代数
courseSlug: commutative-algebra
order: 5
difficulty: 5
prerequisites: [math/commutative-algebra/noetherian-artinian]
related: []
tags: [Krull维数, 高度, 主理想定理, 正则局部环, Hilbert函数]
---

# 维数理论

## 定位

交换代数的"维数"就是素理想链的长度，称为 Krull 维数。它把几何上"参数的个数"与代数上"极大理想的最小生成元个数"统一起来：Noether 正规化给出 $\dim k[x_1,\dots,x_n]=n$，主理想定理给出维数的上界，正则局部环给出下界的精确性，Hilbert–Samuel 理论把维数读成渐近多项式的次数。本节点是 Noether 环、整扩张之后的综合应用，也是代数几何与同调代数（整体维数、深度）的入口。

## 知识清单

- Krull 维数 $\dim R$、高度 $\operatorname{ht}\mathfrak p=\dim R_{\mathfrak p}$、余维数
- 基本例子：域、$\mathbb Z$、$k[x_1,\dots,x_n]$、零维环
- 链条件与维数的刻画：$\dim R=\sup_{\mathfrak m}\dim R_{\mathfrak m}$
- 主理想定理与对生成元数的推广
- 整数扩张保持维数；Noether 正规化 $\dim A=\operatorname{tr.deg}_k\operatorname{Frac}A$
- Hilbert 函数与 Hilbert–Samuel 理论（长度的多项式增长）
- 嵌入维数与正则局部环；参数系
- Hilbert 零点定理与极大理想
- 完备化与维数；$\dim R[x]=\dim R+1$（Noether 情形）

## 核心内容

### 1. Krull 维数的定义

环 $R$ 的 **Krull 维数**定义为素理想严格链的最大长度：
$$\dim R=\sup\{n:\mathfrak p_0\subsetneq\mathfrak p_1\subsetneq\cdots\subsetneq\mathfrak p_n,\ \mathfrak p_i\in\operatorname{Spec}R\}.$$
若链的长度无界，规定 $\dim R=\infty$。维数为 $0$ 等价于每个素理想都是极大理想；等价于 $\operatorname{Spec}R$ 中每一点都是闭点。域的维数是 $0$；$\mathbb Z$ 的素理想链只有 $(0)\subsetneq(p)$，故 $\dim\mathbb Z=1$；$k[x_1,\dots,x_n]$ 的维数是 $n$；$k[[x]]$ 维数 $1$；$\mathbb Z/p^n\mathbb Z$ 维数 $0$（素理想只有 $(p)$）；$k[x,y]/(xy)$ 极小素理想是 $(x)$ 与 $(y)$，链为 $(x)\subsetneq(x,y)$，维数 $1$；$k[x,y]/(x^2,xy)$ 的素理想是 $(x)$ 与 $(x,y)$，维数 $1$。

对素理想 $\mathfrak p$ 定义**高度**
$$\operatorname{ht}\mathfrak p=\dim R_{\mathfrak p}=\sup\{n:\mathfrak p_0\subsetneq\cdots\subsetneq\mathfrak p_n=\mathfrak p\}.$$
它是"$\mathfrak p$ 上方链"的最大长度。一般有 $\operatorname{ht}\mathfrak p+\dim R/\mathfrak p\le\dim R$，在好的情形（如有限生成代数、完备局部环等）等号成立。对任意环有
$$\dim R=\sup_{\mathfrak m\ \text{极大}}\dim R_{\mathfrak m}=\sup_{\mathfrak m\ \text{极大}}\operatorname{ht}\mathfrak m.$$

### 2. 主理想定理与上界

**Krull 主理想定理**：设 $R$ 是 Noether 环，$x\in R$ 不是单位，则 $(x)$ 的每个极小素理想 $\mathfrak p$ 都满足 $\operatorname{ht}\mathfrak p\le1$。

证明要点：局部化到 $\mathfrak p$，只需证明 Noether 局部环 $A=R_{\mathfrak p}$ 的极大理想 $\mathfrak m=\mathfrak pA$ 是 $(x)$ 的极小素理想时 $\dim A\le1$。反设存在素理想 $0\subsetneq\mathfrak q\subsetneq\mathfrak m$。由 $\mathfrak m$ 在 $(x)$ 上极小，$\mathfrak m$ 是 $(x)$ 的根，故 $\mathfrak m$ 中每个元素在模 $(x)$ 下幂零；取 $y\in\mathfrak m\setminus\mathfrak q$，则 $y^n\in(x)$，反复利用这一关系可造出越来越大的理想或越来越长的严格升链，与 Noether 性矛盾。这是 Atiyah–Macdonald 标准证明的轮廓；关键在于 Noether 性保证"取根"与理想升链条件，从而把局部环限制在维数 $\le1$。

由此得到：若 $R$ 是 Noether 环且 $\mathfrak a=(a_1,\dots,a_n)$，则 $\mathfrak a$ 的每个极小素理想高度 $\le n$。归纳证明：对 $n$ 归纳，取 $\mathfrak p$ 为 $\mathfrak a$ 的极小素理想，对 $a_1$ 用主理想定理取 $a_1\in\mathfrak q\subseteq\mathfrak p$ 的极小素理想，然后在 $R/\mathfrak q$ 中考察剩余生成元。特别地，Noether 局部环 $(R,\mathfrak m)$ 的嵌入维数
$$\operatorname{edim}R=\dim_{R/\mathfrak m}\mathfrak m/\mathfrak m^2$$
满足 $\dim R\le\operatorname{edim}R$：因为 $\mathfrak m$ 由 $\operatorname{edim}R$ 个元素生成，其极小素理想只有 $\mathfrak m$，高度 $\dim R\le\operatorname{edim}R$。

**参数系**：Noether 局部环 $(R,\mathfrak m)$ 的维数为 $d$，则存在 $x_1,\dots,x_d\in\mathfrak m$，使 $(x_1,\dots,x_d)$ 为 $\mathfrak m$-准素理想（radical 为 $\mathfrak m$）。由上面的定理任何 $\mathfrak m$-准素理想至少需要 $d$ 个生成元，所以 $d$ 是所需生成元的最小可能个数。

### 3. 正则局部环

Noether 局部环 $(R,\mathfrak m)$ 称为**正则局部环**，若
$$\dim R=\dim_{R/\mathfrak m}\mathfrak m/\mathfrak m^2=:\operatorname{edim}R.$$
否则称奇点。正则局部环是整环，并且在局部化下仍是正则的；正则局部环是唯一分解整环（Matsumura 的定理）。例子：域上的局部化 $k[x_1,\dots,x_n]_{(x_1,\dots,x_n)}$ 的极大理想由 $x_1,\dots,x_n$ 生成，维数 $n$，故正则；$\mathbb Z_{(p)}$ 的极大理想由 $p$ 生成，维数 $1$，正则；幂级数环 $k[[x_1,\dots,x_n]]$ 正则。

非正则例子：$k[[t^2,t^3]]$（即 $k[[x,y]]/(y^2-x^3)$）的维数是 $1$，但极大理想 $(x,y)$ 需要两个生成元，$\dim\mathfrak m/\mathfrak m^2=2$，故不正则；节点 $k[x,y]/(y^2-x^3)$ 在原点的局部环正是此例。正则局部环的完备化仍是正则的；当 $R$ 含域（等特征情形）时 Cohen 结构定理给出 $\widehat R\cong k[[x_1,\dots,x_n]]$，所以"正则"可以由形式幂级数环来检验。

### 4. 整扩张与正规化

**定理**：若 $R\subseteq S$ 是整扩张，则 $\dim S=\dim R$。证明：$R$ 的素理想链由上升定理可提升到 $S$ 中同长度的链，由不可比定理保证严格性；反过来 $S$ 的链收缩到 $R$ 仍是链。由此立即得到：若 $k$ 是域，$A$ 是有限生成整环 $k$-代数，$d=\operatorname{tr.deg}_k\operatorname{Frac}A$，由 Noether 正规化引理 $A$ 在多项式环 $k[x_1,\dots,x_d]$ 上整，于是
$$\dim A=\dim k[x_1,\dots,x_d]=d=\operatorname{tr.deg}_k\operatorname{Frac}A.$$
这给出有限生成 $k$-代数维数的算法：算分式域的超越次数。

多项式环维数的另一条路径是 $k[x_1,\dots,x_n]$ 的主理想链 $(0)\subsetneq(x_1)\subsetneq(x_1,x_2)\subsetneq\cdots\subsetneq(x_1,\dots,x_n)$ 与主理想定理给出的上界 $\dim\le n$。对 Noether 环还有 $\dim R[x]=\dim R+1$：上界由对 $\operatorname{Spec}R[x]\to\operatorname{Spec}R$ 的纤维（多项式环的维数）分析得到；下界由 $0\times$ 素理想链并取 $R[x]$ 中相应链。

### 5. Hilbert 函数与 Hilbert–Samuel 理论

设 $A=\bigoplus_{n\ge0}A_n$ 是 $A_0=k$ 上有限生成的次数 $1$ 分次代数（如 $A=k[x_1,\dots,x_n]/I$），定义 Hilbert 函数
$$H_A(d)=\dim_k A_d.$$
**Hilbert–Serre 定理**：$H_A(d)$ 是 $d$ 的多项式函数（对充分大的 $d$），其次数等于 $\dim A-1$，并且 Hilbert 级数 $\sum H_A(d)t^d$ 可写成 $f(t)/(1-t)^s$ 的形式，$s=\dim A$。直观上：$d$ 次多项式的空间维数是 $\binom{d+n-1}{n-1}$，是 $d$ 的 $n-1$ 次多项式，所以 $k[x_1,\dots,x_n]$ 的维数是 $n$；取商 $A$ 只改变低次项和支配系数，不改变多项式次数，直到"被商掉的维数"由 $\dim$ 记录。

局部形式是 **Hilbert–Samuel 定理**：设 $(R,\mathfrak m)$ 是 Noether 局部环，则 $\ell_R(R/\mathfrak m^n)$ 对充分大的 $n$ 是 $n$ 的 $d$ 次多项式，其中 $d=\dim R$（首项系数与 Hilbert–Samuel 重数有关）。证明的思路是用滤过模的 Hilbert 函数与 $R/\mathfrak m$ 上 $R$ 的生成元分析。它给出的另一刻画是：$\dim R$ 是满足 $\ell(R/\mathfrak m^n)\le Cn^{d}$ 的最小 $d$，而对 $n\ll0$ 是多项式增长。这把维数从"素理想链"变成了"长度的渐近增长率"。

### 6. Hilbert 零点定理与完备化

**Hilbert 零点定理**：设 $k$ 是代数闭域，$I\subseteq k[x_1,\dots,x_n]$ 是理想，则 $I$ 的根是那些在 $I$ 的零点集上为零的多项式的集合：$I(V(I))=\sqrt I$。配合 Noether 正规化与 Zariski 引理可得：$k[x_1,\dots,x_n]$ 的极大理想恰为 $(x_1-a_1,\dots,x_n-a_n)$，对应 $\mathbb A^n_k$ 的点。由 $\dim A=\operatorname{tr.deg}$ 得到 $\dim k[x_1,\dots,x_n]=n$，与几何的仿射空间维数一致。

对 Noether 局部环，**完备化** $\widehat R$ 可视作某个形式幂级数环的商，$\widehat R$ 也是 Noether 局部环且
$$\dim\widehat R=\dim R.$$
这一结论来自 $\widehat R$ 与 $R$ 有相同的 Hilbert–Samuel 多项式（长度的渐近行为在平坦完备化下不变）；它允许在形式幂级数环中计算维数、正则性与维数。完备化也保持了"整"的信息：$R\subseteq\widehat R$ 是忠实平坦的，且 $\widehat R$ 的极小素理想与 $R$ 的极小素理想一一对应。

## 关键推导与直觉

### 为什么多项式环的维数是 $n$

两条互补的论证。几何直观：$\mathbb A^n$ 中共维 $r$ 的子簇对应高度 $r$ 的素理想，链 $(0)\subsetneq(x_1)\subsetneq\cdots\subsetneq(x_1,\dots,x_n)$ 给出下界 $n$。上界有两种：一是 Noether 正规化，把 $A=k[x_1,\dots,x_n]$ 看作它自己（无需扩张），再用主理想定理逐个变量降低维数；二是用 Hilbert 函数——$k[x_1,\dots,x_n]$ 的 $d$ 次部分维数为 $\binom{d+n-1}{n-1}$，是 $n-1$ 次多项式，由 Hilbert–Serre 定理 $\dim=n$。两种方法都与几何的"$n$ 个参数"一致。

### 主理想定理的直觉

$(x)$ 的极小素理想是 $x=0$ 这个超曲面的不可约分支。在代数闭域上，超曲面的余维是 $1$，所以每个分支的高度应为 $1$；主理想定理说这总是成立，即使在奇点或非几何情形也不会出现余维大于 $1$ 的分支。证明的关键在于 Noether 性:在局部环（极大理想是 $x$ 的根的极小素理想）中，任何非零素理想都会通过 $x$ 与"极大理想只有一步"矛盾。对一般环定理可能失败，Noether 性假设不可缺少（非 Noether 反例可参见 Krull 的经典构造，此处不展开）。

### 参数系与嵌入维数

在正则局部环 $(R,\mathfrak m)$ 中，$\operatorname{edim}R=\dim R=d$。取 $\mathfrak m/\mathfrak m^2$ 的基提升到 $x_1,\dots,x_d$，Nakayama 给出 $\mathfrak m=(x_1,\dots,x_d)$，它们就是参数系。于是"$d$ 个方程削出 $d$ 维的点"——这就是正则局部环具有代数几何意义的根本原因；若 $k$ 代数闭，$k[[x_1,\dots,x_d]]$ 是完备化，正则局部环就是"局部上看起来像光滑点"的环。非正则时 $\operatorname{edim}>\dim$，如 $k[[t^2,t^3]]$。

## 常见误区

- 误区：维数是"极大理想的最少生成元个数"。 → 正解：那只是嵌入维数 $\operatorname{edim}R$，只对正则局部环等于 $\dim R$；一般有 $\dim R\le\operatorname{edim}R$，如 $k[[t^2,t^3]]$ 的 $\dim=1$ 但 $\operatorname{edim}=2$。
- 误区：$\dim R=0$ 意味着 $R$ 是域。 → 正解：零维只说明所有素理想极大，可以有幂零元；$\mathbb Z/p^2$ 与 $k[x]/(x^2)$ 都维数 $0$，但不是域。
- 误区：$\dim R[x]=\dim R+1$ 对任意环都成立，且维数只由变量个数决定。 → 正解：$\dim R[x]=\dim R+1$ 需要对 Noether 环（或适当条件）；$\dim A=\operatorname{tr.deg}$ 也要求 $A$ 是有限生成 $k$-代数。$k[x,y]/(y^2-x^3)$ 虽然用两个变量，维数却是 $1$。
- 误区：$\dim R\le \dim S$ 只要 $R\subseteq S$。 → 正解：子环一般维数可更大或更小，需要整扩张才保持；例如域 $k\subseteq k[x]$ 维数从 $0$ 变为 $1$，而 $k[x]\subseteq k(x)$ 维数从 $1$ 变为 $0$。
- 误区：$A$ 是 Noether 环则每个链都可延拓到极大长度。 → 正解：不正确；有限维 Noether 环中的素理想链未必都是饱和的（这是"cathedral/catenary"问题），须对特定的环类（如有限生成域代数、完备局部环）才可作此断言。
- 误区：整扩张会保持正则性。 → 正解：$k[t^2,t^3]\subseteq k[t]$ 是整扩张，右边正则左边不正则。

## 自查问题

1. 写出 Krull 维数、高度的定义；证明 $\dim R=\sup_{\mathfrak m}\dim R_{\mathfrak m}$。
2. 叙述主理想定理并用它说明有限维 Noether 局部环的参数系至少需要 $\dim R$ 个元素。为什么 $k[[t^2,t^3]]$ 的嵌入维数是 $2$？
3. 证明整扩张保持维数，并说明 Noether 正规化如何给出 $\dim A=\operatorname{tr.deg}_k\operatorname{Frac}A$。
4. 用 Hilbert 函数解释 $k[x_1,\dots,x_n]$ 的维数是 $n$，并说明 Hilbert–Samuel 定理如何把维数刻画为长度的渐进多项式次数。
5. 判断：$\dim k[x,y]/(y^2-x^3)=1$，但该环在原点处的局部环不是正则局部环。正确吗？为什么？

（答案与解析见对应习题：`math/commutative-algebra/dimension#1` 等。）
