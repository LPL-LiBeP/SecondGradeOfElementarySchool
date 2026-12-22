---
id: math/algebraic-geometry/sheaf-cohomology
title: 凝聚层与上同调
subject: math
course: 代数几何
courseSlug: algebraic-geometry
order: 4
difficulty: 5
prerequisites: [math/algebraic-geometry/schemes]
related: []
tags: [层, 上同调, 凝聚层, Čech上同调]
---

# 凝聚层与上同调

## 定位

整体截面函子只左正合，其"不正合"的程度由层上同调度量。本节点建立导出函子形式的 $H^i(X,\mathcal F)$，证明仿射概形上拟凝聚层的高阶上同调消失（Serre 消失），并用 Čech 复形计算射影空间上的上同调。它是之后除子、线丛、Riemann–Roch 与曲面理论的计算引擎。

## 知识清单

- 层与茎；正合性可在茎上检验
- 整体截面函子的左正合性
- 导出函子与 $H^i(X,\mathcal F)=R^i\Gamma(X,\mathcal F)$
- 内射层与松弛层（flasque sheaf）的无高阶上同调
- 拟凝聚层、凝聚层；仿射情形与模的等价
- 仿射情形 Serre 消失定理
- Čech 上同调与 Leray 定理
- 长正合列；理想层与闭子概形
- $\mathbb P^n$ 上 $O(d)$ 的上同调
- 恰当态射下上同调的有限维性

## 核心内容

### 1. 层与整体截面

设 $X$ 为环空间，$\mathcal F$ 为 $O_X$-模层。层正合当且仅当在每个茎处正合。整体截面函子 $\Gamma(X,-)$ 是左正合的：若
$$
0\to\mathcal F\to\mathcal G\to\mathcal H\to0
$$
是层正合列，则
$$
0\to\Gamma(X,\mathcal F)\to\Gamma(X,\mathcal G)\to\Gamma(X,\mathcal H)
$$
正合，但最后一个映射未必满射。典型的失效例子在 $\mathbb P^1$ 上：由常值截面在一点处消失得到
$$
0\to O_{\mathbb P^1}(-2)\xrightarrow{\cdot s}O_{\mathbb P^1}(-1)\to O_p\to0,
$$
其中 $s$ 是 $O(1)$ 的一个在 $p$ 处有单零点的截面。取整体截面得 $0\to0\to0\to k$，而 $H^1$ 项补上这个缺口：边界映射 $k\to H^1(\mathbb P^1,O(-2))$ 是同构。这说明"局部能解、整体不能解"正是上同调所记录的障碍。

### 2. 导出函子定义

取 $\mathcal F$ 的内射分解 $0\to\mathcal F\to\mathcal I^0\to\mathcal I^1\to\cdots$，定义
$$
H^i(X,\mathcal F):=R^i\Gamma(X,\mathcal F)=H^i\big(\Gamma(X,\mathcal I^\bullet)\big).
$$
这是与内射分解选择无关的导出函子；短正合列给出长正合列
$$
\cdots\to H^i(X,\mathcal F)\to H^i(X,\mathcal G)\to H^i(X,\mathcal H)\to H^{i+1}(X,\mathcal F)\to\cdots,
$$
且 $H^0(X,\mathcal F)=\Gamma(X,\mathcal F)$。内射层与松弛层（限制映射满射的层）都没有高阶上同调，这使得"用一列无高阶上同调的层替换 $\mathcal F$"成为计算的基本技巧（维数移项）。例如 $\mathbb P^n$ 上可用仿射开覆盖的 Čech 复形。

### 3. 拟凝聚层与凝聚层

称 $X$ 上的 $O_X$-模层 $\mathcal F$ 拟凝聚，若逐张仿射图 $\operatorname{Spec}A$ 上 $\mathcal F|_{U}\cong\widetilde M$，其中 $\widetilde M$ 是由 $A$-模 $M$ 诱导的层（其截面在 $D(f)$ 上为 $M_f$）。基本定理是：函子 $M\mapsto\widetilde M$ 给出
$$
\mathrm{Mod}_A\ \simeq\ \mathrm{QCoh}(\operatorname{Spec}A)
$$
的范畴等价，截面函子对应恒等函子。换言之，仿射概形上的拟凝聚层就是模的"几何外衣"。若 $A$ Noether 环，则有限生成模对应凝聚层；更一般地，在 Noether 概形上，拟凝聚且有限型即凝聚。层 $\mathcal F$ 称为凝聚层，若局部有限表现且任意映射 $O_X^n\to\mathcal F$ 的核有限生成；在 Noether 情形这些条件与"局部由有限生成模给出"等价。

### 4. 仿射情形的 Serre 消失

**定理（Serre）**：若 $X=\operatorname{Spec}A$ 为仿射概形，$\mathcal F$ 为拟凝聚层，则
$$
H^i(X,\mathcal F)=0\qquad(i>0).
$$
直观上，仿射没有"拓扑障碍"：在等价 $\mathrm{QCoh}(X)\simeq\mathrm{Mod}_A$ 下，截面函子就是恒等函子，它是正合的，因此没有右导出函子。严格证明可用覆盖与 Čech 复形：取由 $f_1,\dots,f_r\in A$ 生成单位理想所对应的主开覆盖 $D(f_i)$；对任意模 $M$ 的 Čech 复形 $0\to M\to\prod_i M_{f_i}\to\prod_{i<j}M_{f_if_j}\to\cdots$ 是正合的（这是局部化序列的正合性，可先对 $r$ 归纳、再用 $(f,g)=A$ 的情形）。对分离概形，仿射开覆盖的 Čech 上同调等于层上同调（Leray 定理），故 $i>0$ 时为零。注意：$H^1$ 的消失并不推出截面函子本身在仿射上对所有层都正合，而是对拟凝聚层正合。

### 5. Čech 上同调与 Leray 定理

对开覆盖 $\mathcal U=\{U_i\}$，定义
$$
C^p(\mathcal U,\mathcal F)=\prod_{i_0<\cdots<i_p}\mathcal F(U_{i_0}\cap\cdots\cap U_{i_p}),
$$
微分由交错和与限制映射给出。其第 $i$ 个上同调记为 $\check H^i(\mathcal U,\mathcal F)$。若覆盖中任意有限交都是仿射的（例如仿射概形的开覆盖可由主开集取），且 $\mathcal F$ 拟凝聚，则交叠上无高阶上同调，Leray 定理说明
$$
\check H^i(\mathcal U,\mathcal F)\cong H^i(X,\mathcal F).
$$
"仿射 + 拟凝聚"是比一般层强得多的条件：它让 $i>0$ 的局部项全部消失，把整体障碍压缩到 Čech 复形的高阶部分。

### 6. $\mathbb P^n$ 上 $O(d)$ 的上同调

设 $S=k[x_0,\dots,x_n]$，$\mathbb P^n=\operatorname{Proj}S$，$O(d)$ 为 $d$ 次可逆层。结论为
$$
H^0(\mathbb P^n,O(d))=\begin{cases}S_d,&d\ge0,\\0,&d<0,\end{cases}
\qquad
H^i(\mathbb P^n,O(d))=0\quad(0<i<n,\ \forall d),
$$
以及
$$
H^n(\mathbb P^n,O(d))=0\quad(d\ge -n),\qquad
\dim H^n(\mathbb P^n,O(d))=\binom{-d-1}{n}\quad(d\le -n-1),
\]
且 $H^n(\mathbb P^n,O(d))\cong H^0(\mathbb P^n,O(-d-n-1))^\vee$（Serre 对偶的特例）。特别地，对 $\mathbb P^n$ 有 $H^i=0$（$i>n$）。取 $n=1$ 时即 $H^1(\mathbb P^1,O(d))=0$ 对 $d\ge-1$，而 $d\le-2$ 时为 $k$ 的 $-d-1$ 维空间。

### 7. 长正合列与理想层

闭子概形序列
$$
0\to\mathcal I_Z\to O_X\to O_Z\to0
$$
给出长正合列，是计算具体上同调的基本工具。例如超平面 $H\subset\mathbb P^n$ 的理想层为 $O(-1)$，于是
$$
0\to O(-1)\to O\to O_H\to0,
$$
再结合 $O_H\cong O_{\mathbb P^{n-1}}$ 的结构层与 $O(d)|_H$ 的关系，可递推求出限制层与对偶层的上同调。若 $Z$ 是层 $O_X$ 被理想层截断，$H^i(X,O_Z)$ 的计算常用于曲线、曲面以及 Hilbert 多项式。

### 8. 有限维性与 Euler 示性数

当 $X$ 在域 $k$ 上恰当、$\mathcal F$ 凝聚时，各 $H^i(X,\mathcal F)$ 是有限维 $k$-向量空间，且仅有有限多个 $i$ 非零。定义 Euler 示性数
$$
\chi(X,\mathcal F)=\sum_i(-1)^i\dim_k H^i(X,\mathcal F).
$$
对短正合列有可加性 $\chi(\mathcal F)=\chi(\mathcal G)+\chi(\mathcal H)$。对 $\mathbb P^n$，$\chi(\mathbb P^n,O(d))=\binom{d+n}{n}$（当 $d\ge -n$；公式对所有 $d$ 按二项式系数多项式延拓）。Euler 示性数是后面 Riemann–Roch 定理与 Hilbert 多项式的核心对象。

层上同调的抽象定义是：取 $\mathcal F$ 的单射分解 $0\to\mathcal F\to\mathcal I^0\to\mathcal I^1\to\cdots$，把 $H^i(X,\mathcal F)$ 定义为复形 $\Gamma(X,\mathcal I^\bullet)$ 在第 $i$ 位的上同调。这一定义便于建立导出函子的一般性质，却不便于实际计算。计算时通常依赖两类工具：仿射覆盖上的 Čech 复形（Leray 定理保证在一定条件下可用）与各种消失定理（如仿射概形上拟凝聚层的 Serre 消没）。长正合列则把短正合列中"全局截面不满"的偏差逐项编码为 $H^1,H^2,\dots$，从而把局部信息与整体障碍联系起来。

## 关键推导与直觉

**仿射消失的直觉：没有拓扑，就没有上同调。** 在 $\operatorname{Spec}A$ 上，拟凝聚层由模 $M$ 完全决定，截面就是 $M$，而模的短正合列当然保持正合；之所以还需要上同调，是因为一般层不一定拟凝聚、一般概形不一定仿射。当 $X$ 为射影空间时，$O(-1)$ 这类"负次数"层无法由整体多项式实现，$\Gamma$ 丢弃的信息恰好出现在 $H^1$ 或更高 $H^n$ 中。

**$\mathbb P^1$ 上的显式计算**。取标准覆盖 $U_0=\operatorname{Spec}k[t]$、$U_1=\operatorname{Spec}k[s]$，$s=1/t$，并令 $O(d)$ 的局部基满足 $e_1=t^d e_0$。则
$$
C^0=k[t]e_0\oplus k[s]e_1,\qquad C^1=k[t,t^{-1}]e_0.
$$
以 $e_0$ 为基准，$e_1$ 项贡献 $t^d k[t^{-1}]$，于是 $H^1$ 是
$$
k[t,t^{-1}]\big/\big(k[t]+t^d k[t^{-1}]\big).
$$
当 $d=-2$ 时，商由 $t^{-1}$ 一维生成；当 $d\le-2$ 时由 $t^{-1},\dots,t^{d+1}$ 生成，维数为 $-d-1$；当 $d\ge-1$ 时商为零。这个计算直观地显示了无穷远点的方向如何被粘合条件吃掉或保留。

**维数移项的直觉**：对短正合列，长正合列中每隔一项交错出现，因此"高一个次数"的 $H^{i+1}$ 正好补上 $H^i$ 处失去的满射性。Euler 示性数能相加，正是这种交错相消在维数上的体现。

## 常见误区

- **误区：整体截面函子总是正合。** → 正解：它只左正合；在 $\mathbb P^1$ 上 $0\to O(-2)\to O(-1)\to O_p\to0$ 的整体截面就不右正合，失效部分由 $H^1$ 补上。
- **误区：任意概形上拟凝聚层的高阶上同调都消失。** → 正解：消失只在仿射情形成立；$\mathbb P^1$ 上 $H^1(O(-2))=k$。
- **误区：任意开覆盖的 Čech 上同调都等于层上同调。** → 正解：需要覆盖的有限交对上同调无贡献（例如仿射开覆盖对拟凝聚层）；Leray 条件满足时才可直接使用。
- **误区：Noether 概形上"有限生成拟凝聚"与"凝聚"不同。** → 正解：在 Noether 概形上二者一致；非 Noether 情形必须区分有限生成与有限表现，凝聚要求核也有限生成。
- **误区：$H^i(\mathbb P^n,O(d))$ 在 $0<i<n$ 时一般非零。** → 正解：对射影空间，中间上同调在 $0<i<n$ 时对所有 $d$ 都为零，非零只出现在 $H^0$ 与 $H^n$。
- **误区：$H^1(\mathbb P^1,O(d))$ 对任意 $d$ 都为零。** → 正解：$d\ge-1$ 时为零，但 $d\le-2$ 时 $\dim H^1=-d-1$。

## 自查问题

1. 为什么整体截面函子只是左正合？请举出一个右正合性失效的具体短正合列。（对应习题 2、3）
2. 推导仿射概形上拟凝聚层高阶上同调消失时，用到了"仿射覆盖"与"拟凝聚"各自什么性质？（对应习题 1、5）
3. Čech 复形在什么条件下计算层上同调？为什么不能对任意开覆盖直接使用？（对应习题 4）
4. 利用标准覆盖显式算出 $H^1(\mathbb P^1,O(-2))$ 与 $H^1(\mathbb P^1,O(-3))$。（对应习题 6、7）
5. 仿射情形与 Noether 情形下，拟凝聚层与凝聚层分别对应什么样的模？（对应习题 8）
