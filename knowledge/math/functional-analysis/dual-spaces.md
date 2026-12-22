---
id: math/functional-analysis/dual-spaces
title: 对偶空间与 Hahn–Banach 定理
subject: math
course: 泛函分析
courseSlug: functional-analysis
order: 5
difficulty: 4
prerequisites: [math/functional-analysis/bounded-operators]
related: []
tags: [对偶空间, Hahn-Banach, 弱拓扑, 自反空间]
---

# 对偶空间与 Hahn–Banach 定理

## 定位

前几节用范数直接控制空间；对偶理论改为用“探针”$X^*$（一切有界线性泛函）观察 $X$。Hahn–Banach 定理保证泛函能延拓、能把点与闭子空间分离；由此得到对偶空间的丰富性、弱拓扑与弱*拓扑，并区分“范数收敛”与“逐点收敛”。Banach–Alaoglu 定理与自反性又把紧致性带回无穷维，是变分法与偏微分方程弱解理论的基础。

## 知识清单

- 对偶空间 $X^*$ 的定义、完备性
- Hahn–Banach 延拓定理（实、复形式）
- Hahn–Banach 的几何形式与分离定理
- 由延拓定理得到的推论：$X^*$ 分离点、闭包的对偶刻画
- 典型对偶：$(\ell^p)^*\cong\ell^q$，$(L^p)^*\cong L^q$（$1\le p<\infty$），$C(K)^*$ 是测度
- 弱拓扑、弱*拓扑、收敛比较
- Banach–Alaoglu 定理与 Goldstine 定理
- 自反空间与一致凸空间

## 核心内容

### 1. 对偶空间

对赋范空间 $X$，记 $X^*=B(X,\mathbb K)$，即一切有界线性泛函 $f:X\to\mathbb K$ 之集，赋范数
$$\|f\|_*=\sup_{\|x\|\le1}|f(x)|.$$
由 $B(X,Y)$ 的完备性结论，$Y=\mathbb K$ 完备，故 $X^*$ 总是 Banach 空间。对 $x\in X$，令 $Jx\in X^{**}$，$(Jx)(f)=f(x)$；则 $\|Jx\|=\|x\|$（用 Hahn–Banach 取 $f$ 使 $f(x)=\|x\|$），$J:X\to X^{**}$ 是等距线性映射，称为**典范嵌入**。

记 $X^*$ 的对偶为 $X^{**}$，称 $X$ **自反**，若 $J$ 是满射。有 $\ell^p$ 自反（$1<p<\infty$）、Hilbert 空间自反；$\ell^1$、$c_0$、$C[0,1]$、$L^1[0,1]$ 不自反。自反空间是 Banach 空间（等距同构于 Banach 空间的双对偶）。

### 2. Hahn–Banach 延拓定理

**实形式**：设 $X$ 是实线性空间，$p:X\to\mathbb R$ 满足次线性 $p(x+y)\le p(x)+p(y)$、正齐次 $p(\lambda x)=\lambda p(x)$（$\lambda\ge0$）；$M\subset X$ 是线性子空间，$f:M\to\mathbb R$ 线性且 $f(m)\le p(m)$。则存在线性延拓 $\tilde f:X\to\mathbb R$ 使 $\tilde f|_M=f$ 且 $\tilde f(x)\le p(x)$ 对一切 $x\in X$。证明用 Zorn 引理：只要 $M\ne X$，取 $x_0\notin M$，逐个决定 $f(x_0)$ 使不等式成立，其可行区间由
$$\sup_{m\in M}\bigl(f(m)-p(m-x_0)\bigr)\le f(x_0)\le\inf_{n\in M}\bigl(p(n+x_0)-f(n)\bigr)$$
确定；超平面上的延拓取极大元，极大元必定义在整个 $X$ 上。

**复形式**：设 $X$ 是复线性空间，$p$ 是实值半范数，$f:M\to\mathbb C$ 是复线性且 $|f(m)|\le p(m)$。则存在复线性延拓 $\tilde f$ 使 $|\tilde f(x)|\le p(x)$。证明：令 $u=\operatorname{Re}f$，对 $u$ 用实形式得 $U$，定义 $\tilde f(x)=U(x)-iU(ix)$；可通过旋转相位证明 $|\tilde f|\le p$。

**标准推论**：设 $M\subset X$ 是子空间，$f\in M^*$，则存在 $\tilde f\in X^*$ 使 $\tilde f|_M=f$ 且 $\|\tilde f\|=\|f\|$。证明取 $p(x)=\|f\|\|x\|$。注意延拓保持范数，这是 Hahn–Banach 强于“任意延拓”的关键。

**推论**：

- 对 $x\ne0$，存在 $f\in X^*$ 使 $\|f\|=1$、$f(x)=\|x\|$，故 $\|x\|=\sup_{\|f\|\le1}|f(x)|$；$X^*$ 分离点。
- $x=0\iff f(x)=0$ 对所有 $f\in X^*$。
- $\overline M=\bigcap_{\varepsilon>0}\{x:|f(x)|\le\varepsilon\ \forall f\in X^*,\ f|_M=0\}=\{x:f(x)=0\ \forall f\in M^\perp\}$，即闭子空间由其零化子完全确定。因此 $M$ 稠密 $\iff$ 对一切 $f\in X^*$，$f|_M=0\Rightarrow f=0$。

### 3. 几何形式与分离定理

**Hahn–Banach 几何形式**：设 $A$ 是实赋范空间的非空凸开集，$B$ 是非空凸集且 $A\cap B=\varnothing$，则存在 $f\in X^*$ 与常数 $c$ 使
$$f(a)<c\le f(b)\qquad(\forall a\in A,\ b\in B).$$
若 $A,B$ 是闭凸集、$B$ 紧致且不相交，则可得严格分离 $f(a)\le c_1<c_2\le f(b)$（$A$ 凸不必开，用其间某个开球做吸收集）。证明的核心是用 Minkowski 泛函：在 $X\times\mathbb R$ 中取含 $A\times\{1\}$ 的凸锥，用代数形式延拓后再用 $p$ 控制，得到支撑超平面。几何形式是“凸集 = 半空间交”的无穷维版本，也是凸优化中分离定理与对偶问题的来源。

### 4. 典型对偶空间

- $(\ell^p)^*\cong\ell^q$（$1\le p<\infty$，$\tfrac1p+\tfrac1q=1$），$f(x)=\sum x_ny_n$，$y\in\ell^q$，$\|f\|=\|y\|_q$。证明用 Hölder 不等式得范数上界，取 $x_n=\operatorname{sgn}(y_n)|y_n|^{q-1}$ 得等号。$(\ell^1)^*\cong\ell^\infty$，$(\ell^\infty)^*$ 严格大于 $\ell^1$（含 Banach 极限等）。
- $(L^p(\mu))^*\cong L^q(\mu)$（$1\le p<\infty$，$\sigma$-有限）；$p=\infty$ 时 $(L^\infty)^*$ 严格大于 $L^1$（除非有限维等特殊情形）。$L^2$ 自对偶：Riesz 表示。$c_0^*\cong\ell^1$，$\ell^1$ 的共轭为 $\ell^\infty$。
- $C(K)^*$（$K$ 紧致 Hausdorff）是 $K$ 上正则带符号 Borel 测度空间（Riesz–Markov–Kakutani 表示定理），$\|\mu\|=|\mu|(K)$。有限维 $\mathbb R^n$ 的对偶是 $\mathbb R^n$。
- 对偶公理：$X^*$ 的弱*拓扑是使所有 $x\in X$（作为 $X^*$ 上的函数 $f\mapsto f(x)$）连续的最弱拓扑；$X$ 的弱拓扑是使所有 $f\in X^*$ 连续的最弱拓扑。弱收敛记 $x_n\rightharpoonup x$（即 $f(x_n)\to f(x)$ 对每个 $f\in X^*$）；弱*收敛记 $f_n\overset{*}{\rightharpoonup}f$（即 $f_n(x)\to f(x)$ 对每个 $x\in X$）。

### 5. 弱拓扑与弱*拓扑

**性质**：

- $x_n\to x$（范数）$\Rightarrow x_n\rightharpoonup x$；反之不然（例如在 $\ell^2$ 中标准正交基 $e_n\rightharpoonup0$ 但 $\|e_n\|=1$）。若 $x_n\rightharpoonup x$ 且 $\|x_n\|\to\|x\|$，则 $x_n\to x$（在一致凸空间中成立；一般 Banach 空间需注意）。
- 弱*拓扑比弱拓扑弱：$f_n\overset{*}{\rightharpoonup}f$ 只要求 $f_n(x)\to f(x)$ 对 $x\in X$；若把它们看成 $X^{**}$ 的元素，则需对所有 $\Phi\in X^{**}$，这等价于 $f_n\rightharpoonup f$。当 $X$ 自反时，$X^*$ 的弱拓扑与弱*拓扑一致。
- 弱拓扑下的闭凸集：弱闭 $\iff$ 范数闭（对凸集），由 Hahn–Banach 分离定理。弱拓扑下有界集与范数有界集一致（一致有界原理的推论）。
- 弱收敛的序列可以是范数有界但无范数收敛子列；在自反空间中，任意有界序列有弱收敛子列（Eberlein–Šmulian，对可分情形用 Banach–Alaoglu + 对角线）。
- **Banach–Alaoglu 定理**：$X$ 是赋范空间，则 $X^*$ 的闭单位球在弱*拓扑下紧致。证明把 $B_{X^*}$ 看成紧空间 $\prod_{x\in X}[-\|x\|,\|x\|]$ 的闭子集（Tychonoff 定理）；弱*拓扑正是乘积拓扑的限制。**Goldstine 定理**：$J(B_X)$ 在 $X^{**}$ 的弱*拓扑下稠密，等价地说 $X^{**}$ 中的弱*闭单位球是 $J(B_X)$ 的弱*闭包。
- 若 $X$ 可分，则 $B_{X^*}$ 在弱*拓扑下是可度量化紧空间（因为 $X$ 可分，可用可数稠密集中的点定义弱*拓扑，再由 Banach–Alaoglu 定理得紧致性）；这给“弱*收敛序列”的分析工具。

### 6. 自反性、一致凸性与紧致性

- $X$ 自反 $\iff X^*$ 自反（$X$ 到 $X^{**}$ 的典范映射限制为 $X^*\to X^{***}$ 的满射需验证）。
- 自反空间的有界序列弱紧：若 $X$ 自反，闭单位球在弱拓扑下紧致（Banach–Alaoglu 与 $X=X^{**}$），并且有界序列有弱收敛子列。这使变分法中极小化序列的弱紧性成为可能。
- **一致凸空间**：对任意 $\varepsilon>0$ 存在 $\delta>0$，当 $\|x\|=\|y\|=1$、$\|x-y\|\ge\varepsilon$ 时 $\|(x+y)/2\|\le1-\delta$。Hilbert 空间与 $L^p$（$1<p<\infty$）一致凸，$L^1$、$L^\infty$、$C[0,1]$ 不。一致凸 Banach 空间自反（Milman–Pettis 定理），并且弱收敛加范数收敛推出强收敛（在一致凸空间中成立）。
- **Banach–Saks 性质**：$1<p<\infty$ 时，$L^p$ 中任一弱收敛序列存在子列，使其 Cesàro 平均按范数收敛（Banach–Saks 定理）；这是弱紧性在测度/分部积分估计中的典型用法。

### 7. 自反性的判别与反例

- $1<p<\infty$ 的 $\ell^p$ 与 $L^p$ 自反；$c_0$ 的共轭是 $\ell^1$，$\ell^1$ 的共轭是 $\ell^\infty$，$c_0^{**}=\ell^\infty$ 严格大于 $c_0$，故 $c_0$ 与 $\ell^1$ 不自反。
- $C[0,1]$ 与 $L^1[0,1]$ 的共轭分别是测度空间与 $L^\infty[0,1]$，均非自反。
- **关键点**：断言 $B$ 在弱拓扑下紧需要 $X$ 自反；在 $X$ 的弱*拓扑下 $X^*$ 的闭单位球紧无条件成立。若把 $X$ 弱紧性误用于非自反空间，就会得出错误结论（例如 $\ell^1$ 的单位球不是弱紧的）。

## 关键推导与直觉

### 1. Hahn–Banach 延拓的“逐点决策”机制

设 $f$ 定义在子空间 $M$ 上、受控于半范数 $p$。对 $x_0\notin M$，要决定 $a=f(x_0)$。对任意 $m\in M$ 与 $t>0$，把 $p$ 用于 $m+tx_0$ 与 $m-tx_0$ 分别得到
$$f(m)+a\le p(m+x_0),\qquad f(m)-a\le p(m-x_0).$$
因此 $a$ 必须落在 $[f(m)-p(m-x_0),\,p(m+x_0)-f(m)]$ 内；次线性性质保证这些区间两两有交，故存在 $a$。选择 $a$ 后把 $f$ 延拓到 $M+\mathbb R x_0$。用 Zorn 引理取得极大延拓，极大延拓的定义域必为整个 $X$。这个推导显示：Hahn–Banach 不需要任何拓扑紧性，纯代数；拓扑完备性只在构造有界泛函的范数估计时起作用。

### 2. 为什么 $x_n\rightharpoonup0$ 但范数不趋零

取 $\ell^2$ 的 $e_n$。对任意 $y\in\ell^2$，$\langle e_n,y\rangle\to0$（因 $\sum|y_n|^2<\infty$ 蕴含 $y_n\to0$），故 $e_n\rightharpoonup0$。但 $\|e_n\|=1$。这正说明弱拓扑不看到“方向一致”的大小，只看到每个坐标的极限；Hilbert 空间的几何提醒：弱收敛只保证沿每个有界线性泛函的投影收敛，不保证向量本身在范数下靠近。

### 3. Banach–Alaoglu 的乘积紧性图景

把 $f\in X^*$ 映成函数 $\hat f:X\to\mathbb K$，$\hat f(x)=f(x)$。$\|f\|\le1$ 等价于 $\hat f(x)\in[-\|x\|,\|x\|]$ 对一切 $x$。这个巨大的圆周/区间乘积由 Tychonoff 定理紧致；而“线性”与“有界”条件是闭条件（逐点取极限保持线性），于是闭单位球在弱*拓扑下紧。它说明：无穷维中虽然范数单位球不紧，若把“靠近”的判据放弱到对每个 $x$ 的数值收敛，紧性就回来了。

### 4. 自反性的几何含义

自反等价于闭单位球弱紧；等价于 $X^*$ 上弱*拓扑与弱拓扑一致。自反性排除了 $\ell^1$、$c_0$ 这类“太瘦”或“太大”的空间；而一致凸性给出自反性的具体来源。在偏微分方程中，能量有界序列在自反空间（如 $H^1_0$）中弱收敛，再用弱下半连续性与线性约束的弱闭性取极限，这是直接法证明存在性的核心。

## 常见误区

- **误区：Hahn–Banach 延拓总可以保持范数但只对实数空间。** → 正解：复形式同样成立但需用实部构造；延拓保持范数对一般赋范空间（实或复）成立。
- **误区：Hahn–Banach 定理可以扩展任意有界泛函到整个空间且不保持范数。** → 正解：可以延拓，而且可以保持范数 $\|\tilde f\|=\|f\|$；这是它的“等距”版本。
- **误区：$\ell^\infty$ 的共轭是 $\ell^1$。** → 正解：$(\ell^1)^*=\ell^\infty$，但 $(\ell^\infty)^*$ 严格大于 $\ell^1$；$(c_0)^*=\ell^1$。对偶空间不等于把 $p$ 换成 $q$ 总能行。
- **误区：$(L^\infty)^*\cong L^1$。** → 正解：只对 $1\le p<\infty$ 有 $(L^p)^*\cong L^q$（$\sigma$-有限时）；$L^\infty$ 的共轭大得多。
- **误区：弱收敛与强收敛等价。** → 正解：强收敛推出弱收敛，反之不然；$e_n\rightharpoonup0$ 于 $\ell^2$ 但范数不收敛。
- **误区：弱闭 = 范数闭对任意集成立。** → 正解：一般只对凸集成立；非凸集弱闭不等于范数闭，例如单位球面的弱闭包是单位球。
- **误区：Banach–Alaoglu 定理说 $X$ 的闭单位球弱*紧。** → 正解：它说的是 $X^*$ 的闭单位球弱*紧；$X$ 的闭单位球弱紧需要自反性（且一般无弱*拓扑）。
- **误区：有界序列在任意 Banach 空间中都有弱收敛子列。** → 正解：自反空间中有；$\ell^1$、$C[0,1]$ 中有界序列可以没有弱收敛子列（例如 $\ell^1$ 的 $e_n$）。
- **误区：可分赋范空间的共轭单位球弱*紧即可度量。** → 正解：可分 $X$ 时 $B_{X^*}$ 弱*紧且可度量；不可分时只需弱*紧，不必可度量。

## 自查问题

1. 叙述并证明 Hahn–Banach 延拓定理（实或复形式），说明“保持范数”版本的证明。
2. 用 Hahn–Banach 定理证明 $x=0\iff f(x)=0$ 对所有 $f\in X^*$ 成立，并给出 $M$ 稠密的对偶判别。
3. 计算 $(\ell^p)^*$ 与 $(L^p)^*$（$1\le p<\infty$），并说明为何 $(L^\infty)^*$ 不等于 $L^1$。
4. 区分弱拓扑、弱*拓扑与范数拓扑；证明 $e_n\rightharpoonup0$ 于 $\ell^2$ 但不范数收敛。
5. 叙述 Banach–Alaoglu 定理与 Goldstine 定理，并说明自反性、弱紧性与弱下半连续性在变分法中的应用。

（答案与解析见对应习题 `math/functional-analysis/dual-spaces#1` 等。）
