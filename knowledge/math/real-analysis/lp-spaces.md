---
id: math/real-analysis/lp-spaces
title: $L^p$ 空间
subject: math
course: 实变函数
courseSlug: real-analysis
order: 6
difficulty: 4
prerequisites: [math/real-analysis/convergence-theorems]
related: []
tags: [Lp空间, Hölder不等式, Minkowski不等式, 完备性]
---

# $L^p$ 空间

## 定位

Lebesgue 积分不仅给出面积，还给出衡量函数"大小"的尺度。$L^p$ 空间把 $p$ 次幂可积的函数放在一起，赋予范数，是泛函分析、偏微分方程与概率论的基本工作空间。本节在收敛定理之后建立 $L^p$ 与 $L^\infty$ 的定义、Hölder 与 Minkowski 不等式以及完备性（Riesz–Fischer 定理），其完备性证明正是单调收敛定理与控制收敛定理的典型应用。

## 知识清单

- $L^p$ 与 $L^\infty$ 的定义、范数与几乎处处相等的识别
- Young 不等式、Hölder 不等式及其等号条件
- Minkowski 不等式
- $L^p$ 是 Banach 空间（Riesz–Fischer 定理）
- 简单函数与连续紧支集函数的稠密性
- $L^2$ 的内积与 Hilbert 空间结构
- 有限测度与无限测度下 $L^p$ 的包含关系
- $L^p$ 收敛与几乎处处收敛、依测度收敛的关系

## 核心内容

### 1. 定义与范数

设 $1\le p<\infty$，$E$ 可测。对可测函数 $f$，定义
$$
\|f\|_p=\left(\int_E|f|^p\,d\mu\right)^{1/p},\qquad
L^p(E,\mu)=\left\{f\ \text{可测}:\|f\|_p<\infty\right\}.
$$
对 $p=\infty$，定义**本性上确界**
$$
\|f\|_\infty=\operatorname{ess\,sup}_E|f|
=\inf\{M\ge0:|f(x)|\le M\ \text{a.e.}\},\qquad
L^\infty=\{f:\|f\|_\infty<\infty\}.
$$
$L^p$ 中的元素严格说是"几乎处处相等的可测函数的等价类"。若不取等价类，则 $\|f\|_p=0$ 只能推出 $f=0$ a.e. 而非处处为零，范数的正定性会失效。以下默认采用等价类观点，并仍用"函数"称呼其元素。

对 $p\ge1$，$\|\cdot\|_p$ 满足齐次性与三角不等式（后者即 Minkowski 不等式），$x\mapsto\|x\|_p$ 是范数。$p<1$ 时三角不等式一般失效：在 $[0,1]$ 上取 $f=\mathbf 1_{[0,1/2]}$、$g=\mathbf 1_{[1/2,1]}$，则
$$
\|f+g\|_p=1,\qquad \|f\|_p+\|g\|_p=2^{\,1-1/p}<1,
$$
故 $p\ge1$ 是必要的。

### 2. Hölder 与 Minkowski 不等式

**Young 不等式**：设 $1<p,q<\infty$ 且 $\frac1p+\frac1q=1$，则对 $a,b\ge0$，
$$
ab\le\frac{a^p}{p}+\frac{b^q}{q},
$$
等号当且仅当 $a^p=b^q$。证明只需对 $t=b^{q/p}$ 考察 $\ln$ 的凹性，或直接用凸函数 $t\ln t$；也可用微积分：固定 $b$，对 $a$ 求导易得最大值。

**Hölder 不等式**：设 $1\le p,q\le\infty$，$\frac1p+\frac1q=1$。若 $f\in L^p$、$g\in L^q$，则 $fg\in L^1$，且
$$
\|fg\|_1=\int_E|fg|\,d\mu\le\|f\|_p\|g\|_q.
$$
证明（$1<p,q<\infty$）：若 $\|f\|_p=0$ 或 $\|g\|_q=0$ 则结论平凡。否则令 $\tilde f=f/\|f\|_p$、$\tilde g=g/\|g\|_q$，对 $a=|\tilde f|$、$b=|\tilde g|$ 用 Young 不等式，
$$
|\tilde f\tilde g|\le\frac{|\tilde f|^p}{p}+\frac{|\tilde g|^q}{q}.
$$
积分得 $\int|\tilde f\tilde g|\le\frac1p+\frac1q=1$，即 $\|fg\|_1\le\|f\|_p\|g\|_q$。端点情形 $p=1,q=\infty$ 由 $|g|\le\|g\|_\infty$ a.e. 直接得到。等号成立当且仅当 $|f|^p/\|f\|_p^p=|g|^q/\|g\|_q^q$ a.e. 且 $fg\ge0$ a.e.。

取 $p=q=2$ 得 **Cauchy–Schwarz 不等式** $\int_E|fg|\le\|f\|_2\|g\|_2$。它恰好是 $L^2$ 上内积
$$
\langle f,g\rangle=\int_E f\bar g\,d\mu
$$
的 Cauchy–Schwarz 不等式；$L^2$ 因此是内积空间。

**Minkowski 不等式**：设 $1\le p\le\infty$，$f,g\in L^p$，则
$$
\|f+g\|_p\le\|f\|_p+\|g\|_p.
$$
证明（$1<p<\infty$）：由 $|f+g|^p\le|f+g|^{p-1}|f|+|f+g|^{p-1}|g|$。令 $q=\frac{p}{p-1}$，则 $|f+g|^{p-1}\in L^q$ 且 $\bigl\||f+g|^{p-1}\bigr\|_q=\|f+g\|_p^{p-1}$。对右端两项分别用 Hölder，
$$
\|f+g\|_p^p\le\|f+g\|_p^{p-1}\bigl(\|f\|_p+\|g\|_p\bigr),
$$
若 $\|f+g\|_p>0$ 则约去 $\|f+g\|_p^{p-1}$ 即得结论；若为零则平凡。$p=1,\infty$ 直接验证。

### 3. 完备性：Riesz–Fischer 定理

**定理** 对 $1\le p\le\infty$，$L^p(E,\mu)$ 是 Banach 空间。

证明（$1\le p<\infty$）：设 $\{f_n\}$ 是 $L^p$ 中的 Cauchy 列。取子列 $\{f_{n_k}\}$ 使
$$
\|f_{n_{k+1}}-f_{n_k}\|_p<2^{-k},\qquad k=1,2,\dots
$$
令
$$
g(x)=\sum_{k=1}^\infty|f_{n_{k+1}}(x)-f_{n_k}(x)|.
$$
对部分和用 Minkowski 不等式，得 $\bigl\|\sum_{k=1}^N|f_{n_{k+1}}-f_{n_k}|\bigr\|_p\le\sum_{k=1}^N2^{-k}<1$；再由单调收敛定理，$\|g\|_p\le1<\infty$，故 $g<\infty$ a.e.。于是级数 $\sum_k(f_{n_{k+1}}-f_{n_k})$ 几乎处处绝对收敛，$f_{n_k}$ 几乎处处收敛于某个可测函数 $f$，且 $|f|\le|f_{n_1}|+g$，故 $f\in L^p$。

又 $|f_{n_k}-f|^p\le\bigl(2(|f_{n_1}|+g)\bigr)^p\in L^1$，由控制收敛定理（序列 $|f_{n_k}-f|^p\to0$ a.e.）得 $\|f_{n_k}-f\|_p\to0$。最后，原 Cauchy 列也收敛于 $f$：任给 $\varepsilon>0$，取 $N$ 使 $n,m\ge N$ 时 $\|f_n-f_m\|_p<\varepsilon$，固定 $n\ge N$ 并令 $m=n_k\to\infty$，由三角不等式得 $\|f_n-f\|_p\le\varepsilon$。$p=\infty$ 的情形由"在零测集外一致收敛"的完备性论证类似得到。完备性保证 $L^p$ 中的极限仍在 $L^p$ 内，这是把它当作泛函分析空间的基本前提。

### 4. 稠密性与 $L^2$

- 对 $1\le p<\infty$，简单函数在 $L^p$ 中稠密。证明：先对 $|f|$ 用截断 $|f|\mathbf 1_{\{|f|\le n\}}$，再用水平分层得到简单函数；误差由 $|f|^p$ 可积及控制收敛定理趋于 $0$。
- 在 $\mathbb R^n$ 上，连续紧支集函数 $C_c(\mathbb R^n)$ 在 $L^p$ 中稠密（$1\le p<\infty$），但在 $L^\infty$ 中不稠密（例如常值函数 $1$ 与紧支集函数的本性上确界距离为 $1$）。
- $L^2$ 是 Hilbert 空间：内积 $\langle f,g\rangle=\int_E f\bar g\,d\mu$ 完备，满足 Cauchy–Schwarz 不等式与平行四边形律 $\|f+g\|_2^2+\|f-g\|_2^2=2\|f\|_2^2+2\|g\|_2^2$；$L^2$ 中的最佳逼近、正交投影和 Fourier 展开都依赖这一几何结构。

### 5. 空间之间的包含关系

- **有限测度**：若 $\mu(X)<\infty$ 且 $1\le p_1<p_2\le\infty$，则 $L^{p_2}\subset L^{p_1}$。事实上对 $p_2<\infty$，
$$
\|f\|_{p_1}\le\mu(X)^{\frac1{p_1}-\frac1{p_2}}\|f\|_{p_2}.
$$
证明由 Hölder（取 $r=p_2/p_1$ 与其共轭指数）即可。例如在 $(0,1)$ 上 $x^{-1/2}\in L^1$ 但 $x^{-1/2}\notin L^2$，说明当 $p$ 变小时空间确实变大。
- **无限测度**：一般没有包含关系。在 $(1,\infty)$ 上，$x^{-3/4}\in L^2$ 但 $x^{-3/4}\notin L^1$；而 $x^{-1}\in L^1$ 但 $x^{-1}\notin L^2$。
- **序列空间**：若 $1\le p<q\le\infty$，则 $\ell^p\subset\ell^q$，即 $p$ 越大空间越小，方向与有限测度空间相反。
- 注意"可测"并不保证属于任何 $L^p$：$f(x)=1/x$ 在 $(0,1)$ 上可测，但对每个 $p\ge1$ 都有 $\int_0^1x^{-p}dx=+\infty$。

### 6. 收敛方式

- **$L^p$ 收敛 $\Rightarrow$ 依测度收敛**（$1\le p<\infty$）：对 $\eta>0$，由 Chebyshev 不等式，
$$
\mu(\{|f_n-f|\ge\eta\})\le\frac1{\eta^p}\int|f_n-f|^p\,d\mu\to0.
$$
这对任意测度空间都成立。
- **依测度收敛 $\not\Rightarrow L^p$ 收敛**，**a.e. 收敛 $\not\Rightarrow L^p$ 收敛**：在 $(0,1)$ 上取
$$
f_n=n^{1/p}\mathbf 1_{(0,1/n)}.
$$
则对每个 $x\in(0,1)$，当 $n>1/x$ 时 $f_n(x)=0$，故 $f_n\to0$ 处处成立（除端点外），且 $\mu(\{|f_n|\ge\eta\})\to0$；但 $\|f_n\|_p=1$ 对一切 $n$ 成立，故不 $L^p$ 收敛。
- **控制收敛**：若 $f_n\to f$ a.e. 且 $|f_n|\le g\in L^p$，则由 DCT 得 $\|f_n-f\|_p\to0$。更一般地，在有限测度空间上，$f_n\to f$ a.e. 且 $\{f_n\}$ 一致可积（在 $L^p$ 意义下）可推出 $L^p$ 收敛。
- 有限测度下 a.e. 收敛与 $L^p$ 一致有界仍不足以保证 $L^p$ 收敛：上面的 $f_n$ 就满足 $\sup_n\|f_n\|_p=1$ 且 $f_n\to0$ a.e.，但 $\|f_n\|_p=1$。

## 关键推导与直觉

### 1. Hölder 的来源与等号

Hölder 不等式是 Young 不等式"归一化后积分"的产物。Young 不等式来自凸性：$ab$ 被 $a^p/p$ 与 $b^q/q$ 的加权和压住。归一化 $a=|f|/\|f\|_p$、$b=|g|/\|g\|_q$ 使右端积分恰为 $1/p+1/q=1$。等号要求两处都取等：$|f|^p$ 与 $|g|^q$ 成正比，且 $f,g$ 同号，几何上就是"$|f|$ 的形状与 $|g|$ 的共轭形状匹配"。$L^2$ 时它退化为 Cauchy–Schwarz，这是 $L^2$ 几何的起点。

### 2. 用对偶理解 Minkowski

对 $1<p<\infty$，Hölder 不等式的等号情形表明
$$
\|f\|_p=\sup\left\{\int_E|f|\,g\,d\mu:\ g\ge0,\ \|g\|_q\le1\right\},\qquad\frac1p+\frac1q=1.
$$
（由 $g=|f|^{p-1}/\|f\|_p^{p-1}$ 取到上确界。）于是 Minkowski 不等式就是"对偶空间中泛函的三角不等式"：
$$
\|f+g\|_p=\sup_{\|g\|_q\le1}\int|f+h|g\le\sup\int|f|g+\sup\int|h|g.
$$
这个视角把 $L^p$ 的范数看成"与 $L^q$ 中单位球配对的最大值"，也是对偶空间 $L^q=(L^p)^*$（$1<p<\infty$）的雏形。

### 3. 完备性证明的机制

证明 $L^p$ 完备的关键是把"Cauchy"转化为"绝对收敛"：取足够快的子列，使差分的 $L^p$ 范数之可和；再用 Minkowski 与单调收敛把它变成"差分的绝对值级数属于 $L^p$"，于是该级数几乎处处收敛，子列就几乎处处收敛到某个 $L^p$ 函数。最后用控制收敛（控制函数由首项与级数和给出）保证这个几乎处处极限也是 $L^p$ 极限。整个过程与 $L^1$ 完备的证明同构，区别只在把绝对值换成 $p$ 次幂并用 Minkowski 控制级数。

## 常见误区

- **误区：对任意 $p>0$，$\|f\|_p$ 都是范数。** → 正解：只有 $p\ge1$ 时三角不等式才成立；$p<1$ 时 $f=\mathbf 1_{[0,1/2]}$、$g=\mathbf 1_{[1/2,1]}$ 给出 $\|f+g\|_p>\|f\|_p+\|g\|_p$。
- **误区：$\|f\|_p=0$ 意味着 $f\equiv0$。** → 正解：只推出 $f=0$ a.e.；$L^p$ 的元素是几乎处处相等的函数的等价类。
- **误区：Hölder 不等式对任意指数成立，只要分母相加为 $1$。** → 正解：要求 $p,q\ge1$ 且 $\frac1p+\frac1q=1$（含 $p=1,q=\infty$）；$p,q$ 不能小于 $1$，否则不仅不等式可能失败，共轭指数的对称性也被破坏。
- **误区：$L^p$ 随 $p$ 增大总是变小（或总是变大）。** → 正解：方向取决于测度是否有限。有限测度空间上 $p$ 越大空间越小；无限测度空间上没有普遍包含关系；序列空间上 $\ell^p$ 随 $p$ 增大而变大。
- **误区：$L^p$ 收敛与几乎处处收敛差不多。** → 正解：$L^p$ 收敛可推出依测度收敛和某个子列 a.e. 收敛，但不推出全列 a.e. 收敛；反过来 a.e. 收敛加 $L^p$ 一致有界也不推出 $L^p$ 收敛（$f_n=n^{1/p}\mathbf 1_{(0,1/n)}$）。
- **误区：只要函数可测，它总属于某个 $L^p$。** → 正解：$1/x$ 在 $(0,1)$ 上不属于任何 $L^p$（$p\ge1$）；可积性是实质条件。

## 自查问题

1. 写出 $L^p$ 与 $L^\infty$ 的定义与范数；说明为什么要把几乎处处相等的函数视为同一元素。
2. 证明 Young 不等式与 Hölder 不等式，并写出 $1<p<\infty$ 时等号成立的条件。
3. 证明 Minkowski 不等式；举反例说明 $p<1$ 时三角不等式失效。
4. 叙述并证明 Riesz–Fischer 定理（$1\le p<\infty$）的证明思路；完备性证明中哪里用到了单调收敛与控制收敛？
5. 在有限测度空间上证明 $L^{p_2}\subset L^{p_1}$（$p_1<p_2$）；在无限测度空间上举两个反例说明没有包含关系。
6. 比较 $L^p$ 收敛、a.e. 收敛与依测度收敛，并各举一个反例。

（答案与解析见对应习题：`math/real-analysis/lp-spaces#1` 等。）
