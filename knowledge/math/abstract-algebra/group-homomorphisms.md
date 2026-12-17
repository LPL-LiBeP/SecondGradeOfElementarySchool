---
id: math/abstract-algebra/group-homomorphisms
title: 群同态与群作用
subject: math
course: 抽象代数
courseSlug: abstract-algebra
order: 4
difficulty: 3
prerequisites: [math/abstract-algebra/normal-subgroups-quotient]
related: []
tags: [群同态, 群作用, Sylow定理, Burnside引理]
---

# 群同态与群作用

## 定位

同态是群之间保持运算的映射，它让我们能把一个群"映入"另一个群，并借助同态基本定理识别结构。群作用是本节的核心：它让抽象群"动起来"，作用于集合上，从而给出轨道-稳定子定理、Burnside 引理、Cayley 定理与 Sylow 定理的证明。本节点是群论结构与计数应用的概览。

## 知识清单

- 同态的定义、基本性质（保持单位元与逆元、阶的关系）
- 单同态、满同态、同构；自同构群
- 核与像；同态基本定理（回顾）
- 群作用：定义与例子
- 轨道与稳定子；轨道-稳定子定理
- Burnside 引理与计数应用
- Cayley 定理（作用视角）
- 共轭作用与类方程
- Sylow 定理（存在、共轭、计数）及其应用

## 核心内容

### 1. 同态与同构

映射 $\varphi:G\to H$ 称为**群同态**，若 $\varphi(ab)=\varphi(a)\varphi(b)$ 对一切 $a,b\in G$。由此立刻得：$\varphi(e_G)=e_H$（因为 $\varphi(e)=\varphi(e)^2$ 且 $H$ 中可消去，或 $\varphi(e)=\varphi(ee)=\varphi(e)^2$）；$\varphi(a^{-1})=\varphi(a)^{-1}$；$\varphi(a^n)=\varphi(a)^n$ 对一切 $n\in\mathbb{Z}$。且 $\varphi(a)$ 的阶整除 $a$ 的阶：$o(a)=k\Rightarrow\varphi(a)^k=e$。但 $o(\varphi(a))$ 不一定等于 $o(a)$（同态可能"缩阶"）。

$\ker\varphi=\{g\in G:\varphi(g)=e_H\}$ 是正规子群，$\operatorname{Im}\varphi$ 是 $H$ 的子群；$\varphi$ 单射 $\iff\ker\varphi=\{e\}$；同构是双射同态，其逆也是同态。$G$ 到自身的同构称为自同构，全体构成 $\operatorname{Aut}(G)$；内自同构 $g\mapsto aga^{-1}$ 是重要的一类，其全体 $\operatorname{Inn}(G)$ 正规于 $\operatorname{Aut}(G)$。

### 2. 群作用

群 $G$ 在集合 $X$ 上的**作用**是映射 $G\times X\to X$，$(g,x)\mapsto g\cdot x$，满足

$$
e\cdot x=x,\qquad (gh)\cdot x=g\cdot(h\cdot x).
$$

等价地，$G\to\operatorname{Sym}(X)$ 的一个同态（把 $g$ 送到置换 $x\mapsto g\cdot x$）。例子：$G$ 在自身上的左乘作用 $g\cdot x=gx$；共轭作用 $g\cdot x=gxg^{-1}$（$X=G$）；$D_n$ 在正 $n$ 边形的顶点集上作用；$S_n$ 在 $\{1,\dots,n\}$ 上作用；$GL_n$ 在非零向量上作用。

对 $x\in X$：**轨道** $G\cdot x=\{g\cdot x:g\in G\}$；**稳定子** $G_x=\{g\in G:g\cdot x=x\}$，它是 $G$ 的子群。$X$ 是若干互不相交轨道的并。**轨道-稳定子定理**：

$$
|G\cdot x|=[G:G_x],\qquad |G|=|G\cdot x|\cdot|G_x|.
$$

证明：映射 $gG_x\mapsto g\cdot x$ 给出左陪集集合到轨道的双射；良定义因 $gG_x=hG_x\iff h^{-1}g\in G_x\iff g\cdot x=h\cdot x$；满射显然；单射反推。这是有限群计数最常用的工具。

### 3. Burnside 引理与计数

设有限群 $G$ 作用在有限集 $X$ 上，$X^g=\{x\in X:g\cdot x=x\}$ 为 $g$ 的不动点集。则轨道个数为

$$
|X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|.
$$

证明：按 $(g,x)$ 满足 $g\cdot x=x$ 双重计数：一方面 $\sum_g|X^g|$；另一方面对每个 $x$，$|G_x|$ 个 $g$ 固定它，故总和 $=\sum_x|G_x|=\sum_{\text{轨道}}|G\cdot x|\cdot|G_x|=\sum_{\text{轨道}}|G|=|G|\cdot(\text{轨道数})$。两边除以 $|G|$ 即得。

应用：项链染色计数（旋转群作用在颜色分配上）；一个 $n$ 色珠子的 $n$-珠项链在循环旋转下的不同样式数等，用 Burnside 逐个数旋转的不动点数。这避免了直接对对称性作复杂分类。

### 4. 共轭与类方程

共轭作用 $g\cdot x=gxg^{-1}$ 的轨道称为**共轭类**，稳定子是中心化子 $C_G(x)=\{g:gx=xg\}$。于是共轭类大小 $[G:C_G(x)]$，且 $x\in Z(G)\iff$ 共轭类大小为 $1$。把 $G$ 分成共轭类，得到**类方程**

$$
|G|=|Z(G)|+\sum_{[x]\ne\{x\}}[G:C_G(x)].
$$

由此可得：有限 $p$-群的中心非平凡（右端除 $|Z(G)|$ 外每项被 $p$ 整除，故 $|Z(G)|$ 被 $p$ 整除，至少为 $p$）；$p^2$ 阶群阿贝尔（中心非平凡，若中心阶 $p$，则商群循环从而 $G$ 阿贝尔，矛盾除非中心为整个群，必要时用"$G/Z(G)$ 循环 $\Rightarrow G$ 阿贝尔"）。这是"群作用推出结构"的典型范例。

### 5. Sylow 定理

设 $|G|=p^a m$，$p$ 为素数且 $p\nmid m$。称阶为 $p^a$ 的子群为 Sylow $p$-子群。

- **存在性**：Sylow $p$-子群存在（每个有限群都有）。
- **共轭性**：$G$ 的所有 Sylow $p$-子群两两共轭。
- **计数**：Sylow $p$-子群的个数 $n_p$ 满足 $n_p\mid m$ 且 $n_p\equiv1\pmod p$。

证明思路：存在性用归纳与中心/商群；计数通过 $G$ 在 Sylow 子群集合上的共轭作用与固定点分析（$p\nmid$ 与 $n_p\equiv1$ 的约束）。这三条定理是有限群结构分类最有力的工具：例如阶 $15$ 的群循环（$n_3\mid5$、$n_3\equiv1\pmod3\Rightarrow n_3=1$；$n_5\mid3$、$n_5\equiv1\pmod5\Rightarrow n_5=1$；两者都正规且交平凡，交乘积为直积，再用 $3\nmid 5-1$ 得循环）。再如 $|G|=pq$（$p<q$ 素数），若 $p\nmid q-1$ 则 $G$ 循环。

## 关键推导与直觉

### 轨道-稳定子为什么成立

一个元素 $x$ 的轨道是"所有能到达的像"。两个群元素 $g,h$ 把 $x$ 送到同一个像，当且仅当 $h^{-1}g$ 固定 $x$，即 $g,h$ 属于同一个左陪集 $G_x$。所以轨道与陪集一一对应，轨道大小就是稳定子的指数。直观上，稳定子越大，能到达的不同像越少。

### 作用与同态的对偶观点

群作用就是从 $G$ 到对称群 $\operatorname{Sym}(X)$ 的同态。这个视角把"研究群"化为"研究置换表示"。Cayley 定理就是取 $X=G$、作用为左乘，此时同态是单射，$G$ 嵌入 $\operatorname{Sym}(G)\cong S_{|G|}$。有限群的任何一个作用，都可视作把 $G$ 表示成置换群，从而用表示论工具分析。Sylow 定理的证明也正用到了在 Sylow 子群集合上的共轭作用。

### 类方程为什么能推中心非平凡

除中心元素外，每个共轭类大小 $[G:C_G(x)]$ 是 $p$ 的倍数（因为 $p$-群中真子群的指数被 $p$ 整除）。所以 $|G|$ 与"非中心部分的贡献"都被 $p$ 整除，从而 $|Z(G)|$ 被 $p$ 整除，$Z(G)$ 非平凡。这个"用轨道大小奇偶/整除性推断中心"的方法在有限群论里非常常见。

## 常见误区

- **误区：同态保持元素的阶，即 $o(\varphi(a))=o(a)$。** → 正解：只有 $o(\varphi(a))\mid o(a)$；例如 $\mathbb{Z}\to\mathbb{Z}/n\mathbb{Z}$ 把 $1$ 映为 $\bar1$，阶从 $\infty$ 降为 $n$。
- **误区：同态的像总是正规子群。** → 正解：核总是正规，像只是子群，在目标群中不必正规。
- **误区：群作用的稳定子是正规子群。** → 正解：稳定子只是一般的子群；$G$ 在 $X$ 上的核（作用核）$=\{g:g\cdot x=x\ \forall x\}$ 才是正规的（同态核）。
- **误区：轨道大小就是 $|G|$。** → 正解：$|G\cdot x|=[G:G_x]\le|G|$，只有作用自由（稳定子平凡）时才等于 $|G|$。
- **误区：Sylow 定理说 $|G|$ 的每个因子都有子群。** → 正解：它只保证素数幂阶（最大素数幂因子）子群存在，并刻画其个数；一般因子不一定对应子群（如 $A_4$ 无 $6$ 阶子群）。
- **误区：$n_p\equiv1\pmod p$ 与 $n_p\mid m$ 能推出 $n_p=1$。** → 正解：还需具体算；例如 $|G|=12$ 时 $n_3\mid4$ 且 $n_3\equiv1\pmod3$ 可取 $n_3=4$。能否为 $1$ 要结合群的其他信息。

## 自查问题

1. 证明同态保持单位元与逆元，并证明 $o(\varphi(a))\mid o(a)$。
2. 用轨道-稳定子定理计算 $S_4$ 中某个置换的共轭类大小。
3. 用 Burnside 引理计算正三角形的三种颜色顶点染色的等价类数（旋转允许）。
4. 证明有限 $p$-群的中心非平凡，并由此证明 $p^2$ 阶群阿贝尔。
5. 用 Sylow 定理证明阶为 $15$ 的群必为循环群，并讨论阶为 $12$ 的群的情形。

（答案与解析见对应习题：`math/abstract-algebra/group-homomorphisms#1` 等。）
