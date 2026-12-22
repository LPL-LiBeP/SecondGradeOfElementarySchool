---
id: math/commutative-algebra/localization
title: 局部化与局部环
subject: math
course: 交换代数
courseSlug: commutative-algebra
order: 2
difficulty: 4
prerequisites: [math/commutative-algebra/modules]
related: []
tags: [局部化, 局部环, 素理想, 概形预备]
---

# 局部化与局部环

## 定位

局部化是交换代数中"只保留在某个乘法集上可逆的信息"的技术：它把环 $R$ 在乘法集 $S$ 处倒过来，得到 $S^{-1}R$，是构造分式域、局部环 $R_{\mathfrak p}$ 与局部化模的统一工具。它把"在一点附近"的代数信息与整体信息联系起来，是概形理论中开集与茎的结构基础。本节点位于模与张量积之后，为 Noether 性、整扩张与维数理论提供局部化的方法。

## 知识清单

- 乘法集与局部化 $S^{-1}R$ 的构造、等价关系
- 局部化的泛性质
- 例子：$R_f$、$R_{\mathfrak p}$、分式域
- 局部化中的理想与素理想；$\operatorname{Spec}S^{-1}R$ 与 $\operatorname{Spec}R$ 的对应
- 局部环与剩余域；$R_{\mathfrak p}$ 是局部环
- 局部化模 $S^{-1}M\cong S^{-1}R\otimes_R M$ 与正合性
- 由局部化判定零模、单射、满射与平坦性
- 局部化与 Nakayama 引理

## 核心内容

### 1. 乘法集与局部化的构造

设 $S\subseteq R$ 是乘法集：$1\in S$，且 $s,t\in S\Rightarrow st\in S$。在 $R\times S$ 上定义
$$(a,s)\sim(b,t)\iff \exists u\in S,\ u(at-bs)=0.$$
可以验证这是等价关系。记 $(a,s)$ 的类为 $a/s$，并定义
$$\frac{a}{s}+\frac{b}{t}=\frac{at+bs}{st},\qquad \frac{a}{s}\cdot\frac{b}{t}=\frac{ab}{st}.$$
良定义性正是需要条件 $u(at-bs)=0$ 的原因：若不这样定义，当 $S$ 含零因子时分式会依赖表示。所得环记作 $S^{-1}R$，有自然同态 $\iota:R\to S^{-1}R$，$r\mapsto r/1$；其核为
$$\ker\iota=\{r\in R:\exists s\in S,\ sr=0\}.$$
特别地，当 $S$ 不含零因子（例如 $R$ 是整环且 $0\notin S$）时 $\iota$ 是单射。

三个基本例子：$R$ 为整环、$S=R\setminus\{0\}$ 时得到分式域 $\operatorname{Frac}R$；对 $f\in R$ 取 $S=\{1,f,f^2,\dots\}$ 得到 $R_f$；对素理想 $\mathfrak p$ 取 $S=R\setminus\mathfrak p$ 得到 $R_{\mathfrak p}$。例如
$$\mathbb Z_{(p)}=\{a/b:\gcd(b,p)=1\}$$
是局部环，分子可以含 $p$；而 $\mathbb Z[1/p]$ 是整环却不是局部环。还要注意 $S$ 可以含零因子，此时 $S^{-1}R$ 甚至可能是零环（如 $0\in S$），所以讨论非零局部化时通常假定 $0\notin S$。

### 2. 泛性质

设 $f:R\to T$ 是环同态，且对一切 $s\in S$，$f(s)$ 在 $T$ 中可逆。则存在唯一环同态 $\bar f:S^{-1}R\to T$ 使
$$\bar f(a/s)=f(a)f(s)^{-1},\qquad \bar f\circ\iota=f.$$
这就是局部化的泛性质：$S^{-1}R$ 是"强行使 $S$ 中元素都可逆"的普遍构造。例如
$$R_f\cong R[t]/(ft-1),$$
因为 $ft-1=0$ 正好使 $f$ 可逆，而任何使 $f$ 可逆的 $R$-代数都从 $R[t]$ 唯一地接收这个商。

### 3. 局部化中的理想与素理想

$S^{-1}R$ 的理想与 $R$ 中"与 $S$ 不交"的理想之间有对应：把理想 $\mathfrak a$ 送到扩张 $S^{-1}\mathfrak a$，把理想 $\mathfrak b$ 送到收缩 $\iota^{-1}\mathfrak b$。这个对应在素理想层面是双射：
$$\{\text{素理想 }\mathfrak q\subseteq S^{-1}R\}\ \longleftrightarrow\ \{\text{素理想 }\mathfrak p\subseteq R:\mathfrak p\cap S=\varnothing\},\qquad \mathfrak q=\mathfrak pS^{-1}R.$$
而且 $\mathfrak q\cap R=\mathfrak p$。因此
$$\operatorname{Spec}(S^{-1}R)\cong\{\mathfrak p\in\operatorname{Spec}R:\mathfrak p\cap S=\varnothing\}$$
作为拓扑空间（右端取子空间拓扑）。特别地，$R_f$ 的素理想是那些不含 $f$ 的素理想，即主开集 $D(f)$；$R_{\mathfrak p}$ 的素理想对应满足 $\mathfrak q\subseteq\mathfrak p$ 的素理想 $\mathfrak q$，所以 $R_{\mathfrak p}$ 是局部环，其唯一极大理想是 $\mathfrak pR_{\mathfrak p}$，剩余域为
$$\kappa(\mathfrak p)=R_{\mathfrak p}/\mathfrak pR_{\mathfrak p}\cong\operatorname{Frac}(R/\mathfrak p).$$

### 4. 局部化模与正合性

对 $R$-模 $M$，同样用等价关系在 $M\times S$ 上定义 $S^{-1}M$，其元素记为 $m/s$；$S^{-1}M$ 是 $S^{-1}R$-模，并且有自然同构
$$S^{-1}M\cong S^{-1}R\otimes_R M,\qquad (a/s)\otimes m\longmapsto am/s.$$
这里的关键事实是：**局部化是正合函子**。若
$$0\longrightarrow M'\longrightarrow M\longrightarrow M''\longrightarrow 0$$
是 $R$-模短正合列，则局部化后仍正合。等价地，$S^{-1}R$ 是平坦 $R$-模。证明要点：$S^{-1}M$ 中 $m/s=0$ 当且仅当存在 $t\in S$ 使 $tm=0$；由此核与像在局部化后仍分别等于局部化的核与像。

一个常用的推论是零模的局部判定：
$$M=0\iff M_{\mathfrak p}=0\ \text{对一切素理想 }\mathfrak p
\iff M_{\mathfrak m}=0\ \text{对一切极大理想 }\mathfrak m.$$
事实上，若 $M\ne0$，取 $0\ne m\in M$，其零化子 $\operatorname{Ann}(m)$ 是真理想，含于某极大理想 $\mathfrak m$；若 $M_{\mathfrak m}=0$，则存在 $s\notin\mathfrak m$ 使 $sm=0$，与 $\operatorname{Ann}(m)\subseteq\mathfrak m$ 矛盾。进一步，模同态 $u:M\to N$ 的单性、满性、正合性都可以逐极大理想检验：$\ker u$、$\operatorname{coker}u$ 的局部化为零即可。类似的"局部性质"还有：$M$ 平坦当且仅当每个 $M_{\mathfrak m}$ 平坦。

### 5. 局部环

环 $R$ 称为**局部环**（local ring），如果它有唯一的极大理想。等价地：非单位元全体构成一个理想；或对每个 $x\in R$，$x$ 与 $1-x$ 至少有一个是单位。在 $R_{\mathfrak p}$ 中，元素 $a/s$ 是单位当且仅当 $a\notin\mathfrak p$：若 $a\notin\mathfrak p$ 则 $s/a\in R_{\mathfrak p}$；反之若 $a\in\mathfrak p$，则 $a/s\in\mathfrak pR_{\mathfrak p}$，而极大理想中的元素不是单位。于是
$$(R_{\mathfrak p})^\times=(R_{\mathfrak p}\setminus\mathfrak pR_{\mathfrak p}),\qquad \mathfrak pR_{\mathfrak p}=\{a/s:a\in\mathfrak p\}.$$
域是局部环（极大理想为 $0$）；$k[x]_{(x)}$、$\mathbb Z_{(p)}$、形式幂级数环 $k[[x]]$ 都是局部环；两个非零环的直积不是局部环。局部环上最常用的工具是 Nakayama 引理：若 $(R,\mathfrak m)$ 局部、$M$ 有限生成，则 $M=0\iff M=\mathfrak mM$。

## 关键推导与直觉

### 为什么 $R_f$ 对应开集 $D(f)$

$\operatorname{Spec}R$ 的元素是素理想。$R_f$ 的素理想恰为不含 $f$ 的素理想，因为局部化把 $f$ 变成单位，而单位不属于任何真理想。集合 $\{f\notin\mathfrak p\}=D(f)$ 正是 Zariski 拓扑的基本开集。因此"在 $f$ 处局部化"就是把环限制到开集 $D(f)$ 上；$R_{\mathfrak p}$ 只看到含于 $\mathfrak p$ 的素理想，是"在点 $\mathfrak p$ 的附近"的信息。这个几何图像解释了为什么许多性质可以逐点检验，也解释了下面"零模可由局部化判定"的现象。

### 局部化为什么正合

设 $0\to M'\to M\to M''\to0$ 正合。右正合性来自 $S^{-1}R$ 的平坦性（稍后说明）；左正合性可直接验证：若 $m'\in M'$ 在 $M$ 中为零，则本来就是零，故 $S^{-1}M'\to S^{-1}M$ 单。中间的 $\ker=\operatorname{im}$ 也逐元素成立：$m/s$ 在 $S^{-1}M''$ 中为零当且仅当存在 $t\in S$ 使 $tm$ 落入 $\operatorname{im}(M'\to M)$，而这恰好意味着 $m/s$ 属于 $S^{-1}M'$ 在 $S^{-1}M$ 中的像。或者更统一地：$S^{-1}M$ 可看作 $M$ 的滤过余极限，而滤过余极限是正合的。

### 为什么局部化保持平坦性、且 $S^{-1}R$ 平坦

$S^{-1}R$ 平坦的一个直接证明：对任意单射 $M'\hookrightarrow M$，局部化后仍单（如上）；这正是平坦模的定义（对任意 $N$，$-\otimes_R N$ 保持单射；而 $S^{-1}R\otimes_RN\cong S^{-1}N$）。直观上，局部化不会"丢失"元素之间的线性关系，只会把某些元素变成零（被 $S$ 中元素杀死）或变成单位，因而不会制造新的核。

## 常见误区

- 误区：局部化 $S^{-1}R$ 是 $R$ 的商环。 → 正解：局部化一般是 $R$ 的分式式扩张，当 $S$ 不含零因子时自然映射是单射；$\mathbb Z_{(p)}$ 是单射像，不是 $\mathbb Z$ 的商环。
- 误区：$R_{\mathfrak p}$ 中的元素分母不含 $\mathfrak p$，所以分子也必须不含 $\mathfrak p$。 → 正解：分子任意，只有分母须落在 $R\setminus\mathfrak p$。例如 $p/1\in\mathbb Z_{(p)}$ 属于极大理想，不是单位。
- 误区：素理想在局部化下总是一一对应。 → 正解：只对应那些与 $S$ 不交的素理想；含 $f$ 的素理想在 $R_f$ 中消失了。
- 误区：$S^{-1}M=0$ 等价于 $M=0$。 → 正解：只要求每个 $m\in M$ 被某个 $s\in S$ 杀死。例如 $S=\{1,p,p^2,\dots\}$、$M=\mathbb Z/p\mathbb Z$，则 $S^{-1}M=0$ 但 $M\ne0$。
- 误区：局部环就是有唯一极大理想的整环。 → 正解：局部环可以是 $k[x]/(x^2)$ 这类有幂零元的环，也可以不是整环。局部性只约束极大理想，不约束零因子。

## 自查问题

1. 写出 $S^{-1}R$ 的构造，并说明为什么等价关系里必须出现"存在 $u\in S$ 使 $u(at-bs)=0$"而不是直接要求 $at=bs$。
2. 描述 $\operatorname{Spec}\mathbb Z_{(p)}$ 与 $\operatorname{Spec}\mathbb Z[1/p]$ 分别对应 $\operatorname{Spec}\mathbb Z$ 的哪些素理想，并指出各自的极大理想。
3. 证明 $S^{-1}M=0$ 当且仅当每个 $m\in M$ 都被某个 $s\in S$ 杀死；并用它证明 $M=0$ 当且仅当所有 $M_{\mathfrak m}=0$。
4. 为什么 $R_{\mathfrak p}$ 是局部环？它的极大理想与剩余域分别是什么？
5. 举一个局部环不是整环的例子，并说明它为什么是局部环。

（答案与解析见对应习题：`math/commutative-algebra/localization#1` 等。）
