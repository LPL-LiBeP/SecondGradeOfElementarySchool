---
id: math/algebraic-geometry/divisors
title: 除子与线丛
subject: math
course: 代数几何
courseSlug: algebraic-geometry
order: 5
difficulty: 4
prerequisites: [math/algebraic-geometry/schemes]
related: []
tags: [除子, 线丛, Picard群, 相交数]
---

# 除子与线丛

## 定位

余维一的子簇在几何上常是"割出来的超曲面"，在代数上是"局部由一个方程定义"。除子把这两面统一起来：Weil 除子记录分支与系数，Cartier 除子记录局部方程，线丛记录转移函数。取商得到 Picard 群后，相交数、Riemann–Roch 与曲面分类都有了代数计算的入口。

## 知识清单

- Weil 除子、有效除子与主除子
- 类群 $\mathrm{Cl}(X)=\mathrm{Div}(X)/\mathrm{Prin}(X)$
- Cartier 除子：局部方程与转移函数
- Cartier 除子群与主 Cartier 除子
- 线丛（可逆层）与 Cartier 除子的对应；$O_X(D)$
- Picard 群 $\mathrm{Pic}(X)$ 与 $\mathrm{Pic}(X)\cong H^1(X,O_X^\times)$
- 正则/光滑情形 Weil 与 Cartier 一致
- 曲线上的次数与主除子次数为零
- 相交数与典范除子
- 例子：$\mathbb P^n$、椭圆曲线、仿射空间

## 核心内容

### 1. Weil 除子与类群

设 $X$ 为不可约、正规（例如光滑代数簇）。对余维一闭子簇 $V$（素除子），其局部环 $O_{X,V}$ 是离散赋值环，赋值记为 $v_V:K(X)^\times\to\mathbb Z$，其中 $K(X)$ 为函数域。一个 Weil 除子形如
$$
D=\sum_V n_V[V],\qquad n_V\in\mathbb Z,
$$
且只有有限多个 $n_V\neq0$。若所有 $n_V\ge0$，称 $D$ 有效（effective）。对有理函数 $f\in K(X)^\times$，定义主除子
$$
\operatorname{div}(f)=\sum_V v_V(f)[V].
$$
主除子构成 $\mathrm{Div}(X)$ 的子群 $\mathrm{Prin}(X)$，商
$$
\mathrm{Cl}(X)=\mathrm{Div}(X)/\mathrm{Prin}(X)
$$
称为类群。若 $X$ 光滑（或局部阶乘），每个 Weil 除子局部是主除子，此时 $\mathrm{Cl}(X)$ 与下面的 $\mathrm{Pic}(X)$ 同构。

在完备曲线 $C$ 上，有效除子的次数定义为
$$
\deg\Big(\sum n_P[P]\Big)=\sum_P n_P[κ(P):k],
$$
代数闭域上即系数之和。**主除子的次数为零**：$\deg\operatorname{div}(f)=0$。因此次数诱导出映射 $\deg:\mathrm{Cl}(C)\to\mathbb Z$；在 $\mathbb P^1$ 上它是同构。

### 2. Cartier 除子

Cartier 除子用局部方程描述：给定开覆盖 $\{U_i\}$ 与有理函数 $f_i\in K(X)^\times$，满足
$$
\frac{f_i}{f_j}\in O_X(U_i\cap U_j)^\times\qquad(\forall i,j),
$$
将数据 $\{(U_i,f_i)\}$ 模去"在 $U_i$ 上相差可逆元"的等价关系，得到一个 Cartier 除子。若可取 $f_i\in O_X(U_i)$ 且都是非零因子，则称除子有效。两个 Cartier 除子相加即局部方程相乘。每个 Cartier 除子都在任意 $U_i$ 上给出方程 $f_i=0$，其零点集是余维一子集；在正规情形可以对应到 Weil 除子
$$
D=\sum_V v_V(f_i)[V],
$$
其中 $V\cap U_i\neq\varnothing$。由条件 $f_i/f_j$ 可逆，该定义与 $i$ 无关。

### 3. 线丛与可逆层

$X$ 上的线丛即秩一局部自由层 $L$，等价地由转移函数 $g_{ij}\in O_X(U_i\cap U_j)^\times$ 在交叠上满足上循环条件
$$
g_{ij}g_{jk}g_{ki}=1
$$
给出。线丛的同构类在张量积下构成群 $\mathrm{Pic}(X)$，逆元为 $L^{-1}=L^\vee$。

Cartier 除子给线丛的方式是：对局部方程 $f_i$ 定义
$$
O_X(D)\big|_{U_i}=O_X\big|_{U_i}\cdot f_i^{-1},
$$
其转移函数为 $f_i/f_j\in O_X(U_i\cap U_j)^\times$。反过来，若 $L$ 可逆且带有非零有理截面 $s$，则 $\operatorname{div}(s)$ 是 Cartier 除子。由这些对应得到群同构
$$
\mathrm{Pic}(X)\cong \mathrm{Div}_{\mathrm{Ca}}(X)/\mathrm{Prin}(X).
$$
并且对任意 $D$，
$$
O_X(D_1)\cong O_X(D_2)\iff D_1-D_2\in\mathrm{Prin}(X).
$$
用层上同调也能看出这一点：由短正合列 $0\to O_X^\times\to K_X^\times\to K_X^\times/O_X^\times\to0$ 取长正合列，主除子对应 $K(X)^\times$ 的像，而 $K_X^\times$ 在不可约情形是松弛层（无高阶上同调），于是
$$
\mathrm{Pic}(X)\cong H^1(X,O_X^\times).
$$

### 4. Weil 与 Cartier 的比较

对不可约正规概形，Cartier 除子通过取局部方程对应的 Weil 除子嵌入 Weil 除子群，其像是"局部主"的 Weil 除子。若 $X$ 正则（光滑），则局部环 $O_{X,V}$ 都是正则局部环从而为唯一分解整环，每个 Weil 除子局部主，于是
$$
\mathrm{Cl}(X)\xrightarrow{\sim}\mathrm{Pic}(X).
$$
反之在奇异正规概形上可能不等：例如二次锥面 $\operatorname{Spec}k[x,y,z]/(xy-z^2)$ 是正规的，但其类群非平凡，存在不是 Cartier 的 Weil 除子。这一差别正是"除子"/"线丛"两种语言在奇点处必须区分的原因。

### 5. 例子

- **$\mathbb P^n_k$**：由于光滑，$\mathrm{Pic}(\mathbb P^n)\cong\mathbb Z$，由超平面除子 $H$ 的同构类 $O(1)$ 生成；任何除子类的次数可定义为与 $H^{n-1}$ 的相交数，仿射情形也可直接检验所有除子与某个 $O(d)$ 同构。
- **$\mathbb P^1_k$**：$\mathrm{Pic}\cong\mathbb Z$，次数映射是同构；$O(d)$ 由 $[0]-[\infty]$ 的 $d$ 倍给出。
- **椭圆曲线 $E$**：对光滑射影曲线 $E$（亏格 $1$），有 $\mathrm{Pic}(E)\cong\mathbb Z\oplus \mathrm{Pic}^0(E)$，且通过 $P\mapsto O(P-P_0)$ 有 $\mathrm{Pic}^0(E)\cong E(k)$。这说明"次数相同"远不足以确定除子类：$\mathrm{Pic}^0$ 是一维的连续族。
- **仿射空间 $\mathbb A^n_k$**：$k[x_1,\dots,x_n]$ 是唯一分解整环，且正则，故 $\mathrm{Cl}=0$，从而所有线丛平凡。
- **$\operatorname{Spec}\mathbb Z$**：PID，类群为 $0$，对应算术上的唯一分解。

### 6. 相交数

设 $X$ 为光滑射影曲面。对除子 $D,E$，相交数 $D\cdot E$ 可定义为
$$
D\cdot E=\deg\big(O_X(D)\big|_E\big),
$$
也可通过"移动"使 $D$ 与 $E$ 处于一般位置后数交点数。它具有对称性、双线性，并且若 $D$ 与 $E$ 有效且无公共分支，则 $D\cdot E\ge0$。利用 Euler 示性数可写成对任意除子都适用的形式
$$
D\cdot E=\chi(O_X)-\chi(O_X(-D))-\chi(O_X(-E))+\chi(O_X(-D-E)).
$$
设 $K_X$ 为典范除子（由微分形式除子定义）。对光滑曲线 $C\subset X$，有**伴随公式**
$$
(K_X+C)\cdot C=2g(C)-2.
$$
例子：$\mathbb P^2$ 上 $K=-3H$、$H^2=1$；$\mathbb P^1\times\mathbb P^1$ 上设两条及物线 $H_1,H_2$，则 $H_1\cdot H_2=1$、$H_1^2=H_2^2=0$、$K=-2H_1-2H_2$；把光滑曲面 $X$ 在一点爆破得 $\pi:\widetilde X\to X$，例外曲线 $E\cong\mathbb P^1$ 满足 $E^2=-1$，且
$$
K_{\widetilde X}=\pi^*K_X+E,\qquad K_{\widetilde X}\cdot E=-1.
$$

### 7. 线性系与 Riemann–Roch 预览

完全线性系 $|D|=\mathbb P H^0(X,O_X(D))$ 参数化所有与 $D$ 线性等价的除子；$h^0(D)=\dim H^0(X,O_X(D))$。对光滑射影曲线 $C$（亏格 $g$），Riemann–Roch 定理给出
$$
h^0(D)-h^0(K_C-D)=\deg D+1-g.
$$
这把"除子类"、函数空间维数与几何亏格联系起来，是下一节点曲线的核心工具。除子的语言使这些公式的理解与计算都有明确的代数意义：例如 $g=0$ 时 $h^0(D)=\deg D+1$ 对 $\deg D\ge0$ 成立，而 $g=1$ 时 $h^0(D)=\deg D$（$\deg D>0$）且 $h^0(O)=1$。

## 关键推导与直觉

**从转移函数到除子**：线丛 $L$ 的转移函数 $g_{ij}$ 描述的是局部生成元 $e_i$ 之间如何换算：$e_i=g_{ij}e_j$。取一个有理截面 $s$，局部写作 $s=h_i e_i$，则 $h_i=g_{ij}h_j$。除子的局部方程 $f_i=h_i^{-1}$ 于是满足 $f_i/f_j=h_j/h_i=g_{ij}^{-1}\in O^\times$，正是 Cartier 条件。若 $s$ 是整体非零正则截面，则 $\operatorname{div}(s)$ 有效；若 $s=1$ 作为"标准"有理截面，则 $O(D)$ 的转移函数正是 $f_i/f_j$。这一推导解释了为什么 Line bundle 类与除子类两个商相等：主除子对应整体平凡的转移函数。

**主除子次数为什么为零**：把 $f\in K(C)^\times$ 看成有理映射 $C\to\mathbb P^1$。除子 $\operatorname{div}(f)=f^{-1}(0)-f^{-1}(\infty)$（按重数计），在完备曲线上 $\deg f^{-1}(0)=\deg f^{-1}(\infty)=\deg f$，故次数差为零。这个观点也说明"极点的个数"必须与"零点的个数"相等，是完备性的直接后果。

**局部与全局**：Weil 除子只看每个余维一分支处的赋值（局部），Cartier 除子要求局部方程能在开覆盖上拼起来（整体），线丛则记录拼合时差的可逆元（上同调）。三者层层递进，把"有多少个零点/极点"提升为"函数空间维数"与"相交数"的几何量。

## 常见误区

- **误区：每个除子都是主除子。** → 正解：$\mathbb P^1$ 上次数映射 $\mathrm{Pic}\to\mathbb Z$ 就是同构而非零；椭圆曲线上 $\mathrm{Pic}^0(E)\cong E(k)$ 非平凡。主除子次数为零但不等于全部零次除子。
- **误区：Weil 除子与 Cartier 除子在所有情形都相同。** → 正解：只在正则（更一般局部阶乘）情形一致；正规奇点处的类群可能比 Picard 群大。
- **误区：$O(D_1)\cong O(D_2)$ 当且仅当 $D_1=D_2$。** → 正解：当且仅当 $D_1-D_2$ 是主除子；线性等价类才是线丛同构类。
- **误区：次数就能决定曲线上的线丛/除子。** → 正解：亏格 $g\ge1$ 时同一次数有不同类，$\mathrm{Pic}^0$ 非平凡；需借助 Abel–Jacobi 映射等进一步区分。
- **误区：任何除子在完备曲线上都可以有任意次数。** → 正解：$O(D)$ 的次数可以是任意整数，但主除子次数必为零；有效除子次数非负。
- **误区：相交数只对有效除子才有定义。** → 正解：相交数对任意除子由双线性与 Euler 示性数公式定义，可为负；有效且无公共分支时非负。

## 自查问题

1. Cartier 除子的局部方程、转移函数与线丛的局部生成元之间如何互相转换？（对应习题 3、4）
2. 为什么主除子的次数为零？这如何与 $\mathbb P^1$ 的 $\mathrm{Pic}\cong\mathbb Z$ 相容？（对应习题 5、6）
3. 为什么正则情形 $\mathrm{Cl}(X)\cong\mathrm{Pic}(X)$，而奇异正规情形可能不成立？（对应习题 1、2）
4. 如何从短正合列 $0\to O_X^\times\to K_X^\times\to K_X^\times/O_X^\times\to0$ 得到 $\mathrm{Pic}(X)\cong H^1(X,O_X^\times)$？（对应习题 7）
5. 伴随公式 $(K_X+C)\cdot C=2g(C)-2$ 与爆破公式如何配合计算典范除子？（对应习题 8）
