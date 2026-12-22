---
id: math/algebraic-geometry/curves-surfaces
title: 代数曲线与曲面初步
subject: math
course: 代数几何
courseSlug: algebraic-geometry
order: 6
difficulty: 5
prerequisites: [math/algebraic-geometry/sheaf-cohomology, math/algebraic-geometry/divisors]
related: []
tags: [代数曲线, Riemann-Roch, 曲面, 相交理论]
---

# 代数曲线与曲面初步

## 定位

把前面的概形、层上同调与除子线丛理论落到一维和二维的具体对象上：用 Riemann–Roch 与 Serre 对偶计算曲线上的函数空间与亏格，用 Hurwitz 公式研究有限覆盖，用相交理论与典范除子初步处理曲面。这是从一般理论走向几何计算与分类的第一站。

## 知识清单

- 光滑射影曲线与函数域的对应
- 曲线的亏格与典范除子
- Riemann–Roch 定理、Riemann 不等式与 Serre 对偶
- 有限覆盖的分歧与 Hurwitz 公式
- 椭圆曲线与群结构（简要）
- 光滑射影曲面的相交配对
- 伴随公式与典范除子
- 爆破与典范除子的变换
- 有理曲面、直纹曲面、K3 曲面与一般型（分类概览）
- 算例：$\mathbb P^1$、$\mathbb P^2$、$\mathbb P^1\times\mathbb P^1$ 与平面曲线

## 核心内容

### 1. 曲线与函数域

设 $k$ 为代数闭域，$C$ 为连通的光滑射影曲线。其函数域 $K(C)$ 是 $k$ 上超越次数为 $1$ 的有限生成扩域；反之，任意这样的函数域都有唯一的光滑射影模型，使 $K(C)=K$。因此光滑射影曲线与"一维函数域"在反变意义下等价。这一事实使得研究曲线可以完全翻译成域扩张与赋值的问题。

曲线上每个闭点 $P$ 对应一个素除子，局部环 $O_{C,P}$ 是离散赋值环。亏格定义为
$$
g=h^1(C,O_C)=\dim_k H^1(C,O_C)=\dim_k H^0(C,K_C),
$$
其中 $K_C$ 是典范除子。由 Hurwitz 公式或直接计算：$g(\mathbb P^1)=0$；光滑平面曲线 $C\subset\mathbb P^2$ 若次数为 $d$，则 $g=(d-1)(d-2)/2$。

### 2. Riemann–Roch 与 Serre 对偶

对光滑射影曲线 $C$ 及任意除子 $D$，令 $\ell(D)=\dim_k H^0(C,O_C(D))=h^0(D)$。**Riemann–Roch 定理**：
$$
h^0(D)-h^0(K_C-D)=\deg D+1-g.
$$
特别地，$\deg K_C=2g-2$、$h^0(K_C)=g$；若 $\deg D\ge 2g-1$，则 $h^0(D)=\deg D+1-g$。其证明是标准步骤：由 Serre 对偶
$$
H^1(C,L)\cong H^0(C,K_C\otimes L^{-1})^\vee,
$$
以及 Euler 示性数公式 $\chi(C,L)=\deg L+1-g$，两式相减即得。这里 $h^0(K-D)=h^1(D)$。

由此可立即得到几个基本事实：$g=0$ 时 $K$ 的次数为 $-2$，故对任意除子 $D$ 有 $h^0(D)=\deg D+1$；特别地，取次数 $1$ 的有效除子给出 $C\cong\mathbb P^1$。$g=1$ 时 $K_C$ 次数为 $0$ 且 $h^0(K_C)=1$，于是 $K_C$ 主，且对 $\deg D>0$ 有 $h^0(D)=\deg D$。

### 3. 覆盖与 Hurwitz 公式

设 $\pi:C'\to C$ 是光滑射影曲线之间的有限可分态射，次数 $d=[K(C'):K(C)]$。在点 $P\in C'$ 处的分歧指数为 $e_P$，分歧除子
$$
R=\sum_{P\in C'}(e_P-1)[P].
$$
**Hurwitz 公式**：
$$
2g(C')-2=d\big(2g(C)-2\big)+\deg R.
$$
它来自典范除子的拉回关系 $K_{C'}\sim\pi^*K_C+R$。典型应用：$C'$ 到 $\mathbb P^1$ 的 $d$ 次覆盖的总分歧度为 $2d-2$；超椭圆曲线是 $\mathbb P^1$ 的二重覆盖，若在 $2g+2$ 个点分歧，代入 $\deg R=2g+2$ 恰得 $g(C')=g$。

### 4. 椭圆曲线

亏格 $1$ 的光滑射影曲线称为椭圆曲线。固定一个闭点 $O$，映射
$$
P\longmapsto O(P-O)\pmod{\mathrm{Prin}}
$$
给出 $E(k)$ 与 $\mathrm{Pic}^0(E)$ 的同构。通过这个同构，线丛的张量积对应点的加法，于是 $E(k)$ 成为交换群；代数闭域上它可以写成 Weierstrass 方程
$$
y^2=x^3+ax+b
$$
（特征 $\neq2,3$ 时），且判别式 $\Delta\neq0$。椭圆曲线的 $j$-不变量分类了其同构类（在代数闭域上）。

### 5. 曲面上的相交理论

设 $X$ 为光滑射影曲面。光滑性保证 Weil 除子与 Cartier 除子一致，$\mathrm{Div}(X)$ 上定义对称双线性相交配对
$$
(D,E)\longmapsto D\cdot E,
$$
几何上可把 $D,E$ 移动至无公共分支后数交点，代数上可用 Euler 示性数定义：
$$
D\cdot E=\chi(O_X)-\chi(O_X(-D))-\chi(O_X(-E))+\chi(O_X(-D-E)).
$$
主除子与任意除子的交数为零，故该配对下降为 $\mathrm{Pic}(X)$ 上的配对（在数值等价意义下）。对光滑曲线 $C\subset X$，**伴随公式**为
$$
(K_X+C)\cdot C=2g(C)-2.
$$
在 $\mathbb P^2$ 上 $K=-3H$、$H^2=1$，于是光滑 $d$ 次曲线的亏格由
$$
(-3H+dH)\cdot dH=d(d-3)=2g-2
$$
给出 $g=(d-1)(d-2)/2$，与前面一致。在 $\mathbb P^1\times\mathbb P^1$ 上，设 $H_1,H_2$ 为两个方向的纤维/截线，则
$$
H_1\cdot H_2=1,\quad H_1^2=H_2^2=0,\quad K=-2H_1-2H_2.
$$

### 6. 爆破与典范除子

在光滑曲面 $X$ 的一点 $p$ 爆破，得 $\pi:\widetilde X\to X$，例外曲线 $E\cong\mathbb P^1$ 满足
$$
E^2=-1,\qquad K_{\widetilde X}=\pi^*K_X+E,\qquad K_{\widetilde X}\cdot E=-1.
$$
爆破不改变函数域，因而不改变双有理类，但改变了 Picard 群与典范除子。例如 $\mathbb P^2$ 在一点爆破得到 Hirzebruch 曲面 $\mathbb F_1$，其 $K^2=8$。

### 7. 曲面分类概览

光滑射影曲面按典范除子 $K_X$ 的丰度（Kodaira 维数）大致分层：

- **有理曲面**：双有理于 $\mathbb P^2$，极小模型为 $\mathbb P^2$ 与 Hirzebruch 曲面 $\mathbb F_n$（$n\neq1$），满足 $\chi(O_X)=1$。Hirzebruch 曲面 $\mathbb F_n$ 的 Picard 群由负截面 $C_0$ 与纤维 $f$ 生成，$C_0^2=-n$、$f^2=0$、$C_0\cdot f=1$，且 $K=-2C_0-(n+2)f$。
- **直纹曲面**：双有理于 $C\times\mathbb P^1$（$C$ 为曲线）。
- **K3 曲面**：$K=0$、$q=h^1(O)=0$、$p_g=1$，是 Calabi–Yau 二维的情形。
- **Enriques 曲面**：$K$ 非零但 $2K\sim0$、$p_g=q=0$。
- **阿贝尔曲面**：$K=0$、$q=2$，如椭圆曲线的积。
- **一般型曲面**：$K$ 丰沛，Kodaira 维数为 $2$。

这些分类的完整证明远超本节点范围，但方向是明确的：通过 $K_X$ 的相交数与丰度把无穷多种曲面归入有限层次。Noether 公式
$$
\chi(O_X)=\frac{K_X^2+\chi_{\mathrm{top}}(X)}{12}
$$
把解析、拓扑与相交信息联系起来（例如 $\mathbb P^2$：$(9+3)/12=1$；$\mathbb P^1\times\mathbb P^1$：$(8+4)/12=1$）。

曲面理论中，典范除子 $K_X$ 的正负刻画了双有理几何的基本类型：$K_X$ 反丰沛（如 $\mathbb P^2$ 及其吹起）对应有理曲面与直纹曲面，Kodaira 维数为 $-\infty$；$K_X$ 数值平凡或为挠元对应 K3、Enriques、阿贝尔与双椭圆曲面，Kodaira 维数为 $0$；$K_X$ 丰沛则对应一般型曲面。光滑曲面间的双有理态射可分解为若干次爆破与收缩，$K^2$ 以及典范类的变换在这些操作下有明确公式，这正是曲面分类得以系统进行的技术基础。

## 关键推导与直觉

**Riemann–Roch 的推导**：由 $\chi(L)=h^0(L)-h^1(L)$ 与 Serre 对偶 $h^1(L)=h^0(K\otimes L^{-1})$ 得
$$
h^0(L)-h^0(K\otimes L^{-1})=\chi(L).
$$
而曲线上的 Euler 示性数满足 $\chi(L)=\deg L+1-g$，因为 $\chi(O_C)=1-g$、$\chi(L)-\chi(O_C)=\deg L$（可用除子 $D$ 与短正合列 $0\to L\to L(D)\to L(D)|_D\to0$ 归纳得到）。于是公式成立。这一推导也解释了为什么 $h^0(K-D)$ 会出现：它就是 $h^1(D)$，即"整体截面对偶障碍"的维数。

**覆盖与分歧的直觉**：把 $\pi:C'\to C$ 看成由 $d$ 张"曲面片"叠成的分支覆盖，$\deg R$ 就是总的分歧量。Hurwitz 公式说：底曲线的拓扑复杂度乘以 $d$，再加上分歧带来的额外复杂度，等于覆盖曲线的复杂度。对二重覆盖，$\deg R$ 就是分支点数，这给出超椭圆曲线亏格的标准算法。

**伴随公式的几何意义**：在 $\mathbb P^2$ 上，光滑 $d$ 次曲线 $C$ 满足 $K_{\mathbb P^2}+C=(-3+d)H$，限制到 $C$ 上次数为 $d(d-3)$，等于 $2g-2$。这说明曲线自身的典范丛等于背景曲面的典范丛加上法丛，亏格由"背景几何 + 如何嵌入"共同决定。

## 常见误区

- **误区：Riemann–Roch 对任意射影簇都成立。** → 正解：这是曲线上的公式；高维推广是 Hirzebruch–Riemann–Roch（用 Todd 类与陈特征），两者形式与内容都不同。
- **误区：亏格 $0$ 的光滑射影曲线都是 $\mathbb P^1$。** → 正解：代数闭域上成立；非代数闭域上一条无有理点的圆锥曲线（如 $x^2+y^2+z^2=0$ 在 $\mathbb Q$ 上）亏格为 $0$ 但不一定同构于 $\mathbb P^1$。
- **误区：光滑平面 $d$ 次曲线的亏格一律为 $(d-1)(d-2)/2$。** → 正解：仅对光滑曲线成立；奇点会降低几何亏格。
- **误区：K3 曲面就是"$K=3$"。** → 正解：K3 指 $K=0$、$q=0$、$p_g=1$；数字 $3$ 来自复维数，与 $K$ 的次数无关。
- **误区：爆破改变曲面的双有理类或函数域。** → 正解：爆破是双有理变换，函数域不变；但它改变 Picard 群、$K_X$ 与相交数。
- **误区：曲面上 $K_X\cdot C$ 只用 $g(C)$ 就能确定。** → 正解：伴随公式是 $(K_X+C)\cdot C=2g-2$，还需要 $C^2$ 或嵌入方式；$K_X\cdot C$ 本身不是 $g$ 的函数。

## 自查问题

1. 由 Serre 对偶与 $\chi(L)=\deg L+1-g$ 如何推出 Riemann–Roch 定理？各部分分别对应哪些上同调群？（对应习题 1、2、3）
2. 如何用 Hurwitz 公式计算二重覆盖的亏格？分支点的个数如何决定 $g$？（对应习题 4、5）
3. 伴随公式如何推出光滑平面 $d$ 次曲线的亏格公式？（对应习题 6）
4. Hirzebruch 曲面 $\mathbb F_n$ 的相交数与典范除子满足什么公式？（对应习题 7）
5. 爆破一处时 $K$ 与例外曲线的相交数如何变化？为什么 $E^2=-1$？（对应习题 8）
