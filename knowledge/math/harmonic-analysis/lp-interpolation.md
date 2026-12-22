---
id: math/harmonic-analysis/lp-interpolation
title: 卷积与 $L^p$ 插值
subject: math
course: 调和分析
courseSlug: harmonic-analysis
order: 2
difficulty: 4
prerequisites: [math/harmonic-analysis/fourier-transform, math/real-analysis/lp-spaces]
related: []
tags: [Young不等式, Minkowski, Marcinkiewicz插值, Hardy-Littlewood]
---

# 卷积与 $L^p$ 插值

## 定位

Fourier 变换在 $L^2$ 上由 Plancherel 给出完美理论；要处理 $L^p$（$p\ne2$）的卷积、极大函数与算子，需要三类工具：卷积的 Young 不等式、Hardy–Littlewood 极大函数，以及复/实插值定理（Riesz–Thorin 与 Marcinkiewicz）。本节点给出这些工具的定义、证明思路与典型应用，特别是“先证两个端点估计，再插值得到中间 $L^p$”这一调和分析的标准工作方式。

## 知识清单

- $L^p$ 空间的基本嵌入与弱 $L^p$ 空间
- 卷积的 Young 不等式
- Minkowski 积分不等式与近似恒等
- Hardy–Littlewood 极大函数的定义
- 极大函数的弱 $(1,1)$ 型与强 $(p,p)$ 型估计
- Riesz–Thorin（复）插值定理
- Marcinkiewicz（实）插值定理
- 复插值与实插值的空间刻画
- 应用：Hausdorff–Young、Hilbert 变换与 Sobolev 估计

## 核心内容

### 1. $L^p$ 空间、分布函数与弱型

设 $(X,\mu)$ 为测度空间，$1\le p<\infty$，$\|f\|_p=(\int_X|f|^p d\mu)^{1/p}$；$p=\infty$ 用本性上确界。**Chebyshev 不等式**：对 $\lambda>0$，
$$\lambda^p\mu\{|f|>\lambda\}\le\|f\|_p^p.$$
因此 $L^p\subset L^{p,\infty}$，其中**弱 $L^p$** 空间定义为
$$\|f\|_{p,\infty}=\sup_{\lambda>0}\lambda\,\mu\{|f|>\lambda\}^{1/p},$$
它满足拟三角不等式（$p>1$ 时是 Banach 空间，$p=1$ 时为弱 $L^1$）。分布函数 $\lambda\mapsto\mu\{|f|>\lambda\}$ 是层饼公式
$$\|f\|_p^p=p\int_0^\infty\lambda^{p-1}\mu\{|f|>\lambda\}\,d\lambda$$
的基础。对有限测度空间，$p<q\Rightarrow L^q\subset L^p$ 且 $\|f\|_p\le\mu(X)^{1/p-1/q}\|f\|_q$。

**Minkowski 积分不等式**：对可测 $F:X\times Y\to\mathbb K$，$1\le p\le\infty$，
$$\Big\|\int_YF(\cdot,y)\,dy\Big\|_{L^p(X)}\le\int_Y\|F(\cdot,y)\|_{L^p(X)}\,dy.$$
对 $p=1$ 是 Fubini/Tonelli；$p=\infty$ 显然；$1<p<\infty$ 可对 $|F|=|F|^{1/p}|F|^{1-1/p}$ 用 Hölder 或把积分写成 Riemann 和的极限，再用 $L^p$ 范数的三角不等式取极限。它表明 $L^p$ 范数对“加性平均”是可控的，是证明卷积估计的基本不等式。

### 2. Young 不等式与近似恒等

**Young 不等式**：设 $1\le p,q,r\le\infty$，$\frac1p+\frac1q=1+\frac1r$。则对 $f\in L^p(\mathbb R^n)$、$g\in L^q(\mathbb R^n)$，
$$\|f*g\|_r\le\|f\|_p\|g\|_q.$$
证明（$1<p,q<\infty$ 且 $r<\infty$）：由 $1/r'=1/p+1/q-1$，写
$$|f(y)g(x-y)|=\big(|f(y)|^p|g(x-y)|^q\big)^{1/r}|f(y)|^{1-p/r}|g(x-y)|^{1-q/r},$$
对 $y$ 用三函数 Hölder（指数 $r,\frac{pr}{r-p},\frac{qr}{r-q}$，其倒数之和为 $1$），得到
$$|f*g(x)|\le\|f\|_p^{1-p/r}\|g\|_q^{1-q/r}\Big(\int|f(y)|^p|g(x-y)|^qdy\Big)^{1/r};$$
再对 $x$ 取 $L^r$ 范数并用 Fubini 得 $\||f|^p*|g|^q\|_1^{1/r}=\|f\|_p^{p/r}\|g\|_q^{q/r}$，合并即得。端点情形由极限或直接估计得到，例如 $p=q=1$ 时 $\|f*g\|_1\le\|f\|_1\|g\|_1$；$p=1$、$r=q$ 时 $\|f*g\|_q\le\|f\|_1\|g\|_q$（Minkowski）；$1/p+1/q=1$ 即 $r=\infty$ 时 $\|f*g\|_\infty\le\|f\|_p\|g\|_q$（Hölder）。

**近似恒等**：取 $\varphi\in L^1$ 且 $\int\varphi=1$，令 $\varphi_\varepsilon(x)=\varepsilon^{-n}\varphi(x/\varepsilon)$。则对 $f\in L^p$（$1\le p<\infty$），
$$\|f*\varphi_\varepsilon-f\|_p\to0\qquad(\varepsilon\to0),$$
且 $\|f*\varphi_\varepsilon\|_p\le\|\varphi\|_1\|f\|_p$。证明：$\|f*\varphi_\varepsilon-f\|_p=\|\int(f(\cdot-\varepsilon y)-f)\varphi(y)dy\|_p\le\int\|f(\cdot-\varepsilon y)-f\|_p|\varphi(y)|dy\to0$（用 $L^p$ 中平移连续性与控制收敛）。这说明 $C_c^\infty$ 在 $L^p$（$1\le p<\infty$）中稠密，也是卷积型算子“平均化”的严格对照。

### 3. Hardy–Littlewood 极大函数

对 $f\in L^1_{\mathrm{loc}}(\mathbb R^n)$，定义
$$(Mf)(x)=\sup_{r>0}\frac1{|B(x,r)|}\int_{B(x,r)}|f(y)|\,dy.$$
$M$ 是次线性算子（$M(f+g)\le Mf+Mg$，$M(\lambda f)=|\lambda|Mf$），并且对 $1\le p\le\infty$ 有弱/强有界性：

- **弱 $(1,1)$ 型**：存在 $C_n>0$（可用立方体覆盖常数 $3^n$ 或 $5^n$ 给出）使
  $$\mu\{Mf>\lambda\}\le\frac{C_n}{\lambda}\|f\|_1\qquad(\lambda>0,\ f\in L^1).$$
  证明用 Vitali 覆盖引理：对开集 $E_\lambda=\{Mf>\lambda\}$，每点 $x\in E_\lambda$ 有球 $B_x$ 使平均大于 $\lambda$；这些球覆盖 $E_\lambda$，取互不相交的子族以 $3$ 倍球（或 $5$ 倍）覆盖原并集，则
  $$\mu(E_\lambda)\le\sum_k|B_k^*|\le3^n\sum_k|B_k|\le\frac{3^n}{\lambda}\int|f|\,dy.$$
- **强 $(p,p)$ 型**：对 $1<p<\infty$，存在 $C_{n,p}$ 使
  $$\|Mf\|_p\le C_{n,p}\|f\|_p\qquad(f\in L^p(\mathbb R^n)),$$
  且常数可按 $C_n'p/(p-1)$ 选取。$p=\infty$ 时 $\|Mf\|_\infty\le\|f\|_\infty$。由 $L^\infty$ 的平凡估计与弱 $(1,1)$ 型，用 Marcinkiewicz 插值或直接层饼积分即得强 $(p,p)$ 估计；$p\to1$ 时常数发散，这与弱 $(1,1)$ 是端点估计相符。

**应用**：Lebesgue 微分定理：$f\in L^1_{\mathrm{loc}}$ 时，$(f)(x)=\lim_{r\to0}\frac1{|B(x,r)|}\int_{B(x,r)}f$ 几乎处处成立。证法：对 $f\in C_c$ 用连续性；对一般 $f$ 用 $L^1$ 逼近与极大函数弱型估计控制坏集。极大函数还给出 $f*\varphi_\varepsilon$ 几乎处处收敛、Stein 型点态估计与 Calderón–Zygmund 分解的入口。

### 4. Riesz–Thorin 复插值定理

设 $(X,\mu)$、$(Y,\nu)$ 是测度空间，$T$ 是次线性算子（$|T(f+g)|\le|Tf|+|Tg|$，$|T(\lambda f)|=|\lambda||Tf|$）。设 $1\le p_0,p_1,q_0,q_1\le\infty$，$p_0\ne p_1$、$q_0\ne q_1$，且
$$\|Tf\|_{q_0}\le M_0\|f\|_{p_0},\qquad \|Tf\|_{q_1}\le M_1\|f\|_{p_1}.$$
对 $0<\theta<1$，令
$$\frac1p=\frac{1-\theta}{p_0}+\frac{\theta}{p_1},\qquad \frac1q=\frac{1-\theta}{q_0}+\frac{\theta}{q_1}.$$
则
$$\|Tf\|_q\le M_0^{1-\theta}M_1^\theta\|f\|_p.$$
这是**复插值**的“两端有界推中间有界”。证明核心是 Hadamard 三线定理：把 $f$ 写为简单函数有限和，对带参数 $z$ 的函数
$$F(z)=\int_Y (Tf_z)(y)g_z(y)d\nu(y),\quad f_z=|f|^{\frac{p(1-z)}{p_0}+\frac{pz}{p_1}}\operatorname{sgn}f,\quad g_z=|g|^{\frac{q(1-z)}{q_0}+\frac{qz}{q_1}}\operatorname{sgn}g,$$
对 $z$ 在带 $0\le\operatorname{Re}z\le1$ 上全纯（有限和），在两条边界线上用两个端点估计控制 $|F(it)|$ 与 $|F(1+it)|$，再用 Hadamard 三线定理控制 $F(\theta)$；最后对简单函数 $g$ 取上确界得结论。该证明显示“复插值”利用解析结构，因而端点可以是任意 $(p,q)$ 对；其代价是证明技术性较强。典型应用：Hausdorff–Young 不等式（由 $p=1$ 的 $L^1\to L^\infty$ 与 $p=2$ 的 Plancherel 插值得到 $1\le p\le2$）；由 $L^2$ 有界与弱 $(1,1)$ 通过实插值得到 Hilbert 变换、Riesz 变换在 $1<p<\infty$ 的有界性；Stein 插值处理多线性算子。

**复/实插值空间**：在标准（$\sigma$-有限）测度空间上，复插值空间 $[L^{p_0},L^{p_1}]_\theta=L^p$，其中 $1/p=(1-\theta)/p_0+\theta/p_1$（$1\le p_0,p_1\le\infty$）；实插值空间 $(L^{p_0},L^{p_1})_{\theta,q}$ 也有明确的 $L^p$ 刻画（K-方法/Calderón 法），并且弱 $L^p$ 是实插值的端点空间。这些空间刻画解释了为什么 Marcinkiewicz 插值处理“弱端点”、Riesz–Thorin 处理“强端点”。

### 5. Marcinkiewicz 实插值定理

设 $T$ 是次线性算子，$1\le p_0<p_1\le\infty$，$1\le q_0,q_1\le\infty$，$q_0\ne q_1$，且 $p_j\le q_j$（$j=0,1$）。若 $T$ 同时是弱 $(p_0,q_0)$ 型与弱 $(p_1,q_1)$ 型，即
$$\|Tf\|_{q_j,\infty}\le C_j\|f\|_{p_j}\qquad(j=0,1),$$
则对 $0<\theta<1$，令 $1/p=(1-\theta)/p_0+\theta/p_1$、$1/q=(1-\theta)/q_0+\theta/q_1$，有
$$\|Tf\|_q\le C\|f\|_p,\qquad C=C(\theta,p_0,p_1,q_0,q_1,C_0,C_1).$$
特别地，若 $T$ 是弱 $(1,1)$ 型与强 $(p_1,p_1)$ 型（或弱 $(p_1,p_1)$ 型），则 $T$ 对一切 $1<p<p_1$ 强 $(p,p)$ 型。证明思想：把 $f$ 分解为“大值部分”$f_0=f\mathbf 1_{\{|f|>\alpha\}}$ 与“小值部分”$f_1=f-f_0$，对 $Tf_0$ 用低端弱型估计、对 $Tf_1$ 用高端估计，再对水平集 $\{|Tf|>\lambda\}$ 的测度作层饼积分；选择 $\alpha$ 为 $\lambda$ 的幂次使两部分积分收敛，得到 $\|Tf\|_q^q\le C\|f\|_p^q$。该证明是“端点弱型 + 分布函数 + 层饼”的标准三件套；与 Riesz–Thorin 相比，它不需要解析结构，但通常要求 $p_j\le q_j$（对角或次对角）。

**应用**：不动点/极大函数 $M$ 的强 $(p,p)$ 估计正是弱 $(1,1)$ 与 $L^\infty$ 强有界通过 Marcinkiewicz（或对 $M$ 直接用层饼）得到；在欧氏空间上 Sobolev 嵌入 $W^{1,p}\hookrightarrow L^{p^*}$（$1\le p<n$，$1/p^*=1/p-1/n$）、分数次积分（Hardy–Littlewood–Sobolev 不等式）以及向量值极大不等式常由插值加上实变变量方法得到。无穷测度时 $L^p$ 嵌入需谨慎：$L^{p_1}\subset L^{p_2}$ 仅当 $p_1\ge p_2$ 且测度有限，或额外有衰减；插值定理本身对 $p\le q$ 的设定在标准测度空间上成立。

### 6. 插值的应用与边界

1. **Hausdorff–Young**：Fourier 变换在 $L^1\to L^\infty$ 范数为 $1$，在 $L^2\to L^2$ 范数为 $1$（Plancherel），由 Riesz–Thorin（$p_0=1,q_0=\infty$；$p_1=q_1=2$）得 $1\le p\le2$ 时 $\|\hat f\|_{p'}\le\|f\|_p$。
2. **Hilbert 变换** $Hf$ 由 $L^2$ 有界（Plancherel 与乘子 $i\operatorname{sgn}\xi$）与弱 $(1,1)$ 型（共振分解/Calderón–Zygmund 分解）通过 Marcinkiewicz 得 $1<p<\infty$ 有界性；这是下一节点奇异积分的核心。
3. **极大函数与点态收敛**：$f\in L^p$（$1<p<\infty$）时，由 $Mf\in L^p$ 可推出平均的几乎处处收敛；$p=1$ 时弱型足够给出型 $L^1$ 极限的“几乎处处”结论，但不能给 $Mf\in L^1$。
4. **边界**：Riesz–Thorin 要求两个端点的 $p$ 不同；Marcinkiewicz 的 $p_j\le q_j$ 条件、弱型定义中的常数依赖 $p$ 等都不能随意去掉。例如 $M$ 不在 $L^1$ 上有界（$Mf\notin L^1$ 一般），$1/p+1/q=1+1/r$ 的 Young 指标也必须在 $1\le r\le\infty$ 的范围内理解。

## 关键推导与直觉

### 1. Young 不等式的指标含义

$\frac1p+\frac1q=1+\frac1r$ 可改写为 $\frac1r=\frac1p+\frac1q-1$。当 $p=q=2$ 时 $r=2$；当 $p=1$ 时 $r=q$；当 $p=q=1$ 时 $r=1$；当 $1/p+1/q=1$ 时 $r=\infty$。也就是说：Hölder 是“边界情形”，而对 $1/p+1/q>1$ 时卷积改善可积性，这是“平均化”的定量表现。Young 不等式的最重要特例是 $\|f*\varphi_\varepsilon\|_p\le\|\varphi\|_1\|f\|_p$，它与 $\|f*\varphi_\varepsilon-f\|_p\to0$ 一起说明近似恒等是 $L^p$ 的一致有界逼近。

### 2. 极大函数为何只能弱 $(1,1)$

取 $f=\mathbf 1_{B(0,1)}$。则 $Mf(x)\gtrsim|x|^{-n}$（$|x|\to\infty$），从而 $\int Mf=\infty$，所以 $M$ 在 $L^1$ 上不是强型。但弱 $(1,1)$ 估计 $\mu\{Mf>\lambda\}\le C/\lambda$ 仍成立：$Mf>\lambda$ 的点被 $\lambda^{-1}f$ 的可积性控制。这个例子说明弱型估计是端点 $p=1$ 处的“正确替代”；它虽不控制积分，却足以做层饼与逼近论证。

### 3. 插值定理的共同结构

Riesz–Thorin 与 Marcinkiewicz 都把“两个端点的 $L^p$ 控制”升级为“中间 $L^p$ 的控制”，只是“中间”的构造与假设不同：前者通过复参数 $z$ 让 $L^p$ 范数随 $\operatorname{Re}z$ 线性变化，利用最大模原理；后者在实数上把函数按大小截断，用分布函数的层饼积分。两者都要求端点指标不同（否则需要额外的极限论证），且都给出 $L^p\to L^q$ 的范数上界由端点范数几何插值得到。在实际问题中，先证 $L^2$（容易的 Fourier 乘子）与 $L^1$（最难的弱型，靠空间分解），再插值到 $L^p$，是最常见的路径。

### 4. 为什么“弱型 + 强型”足够

证明 Marcinkiewicz 时，把 $f$ 拆成 $f\mathbf 1_{\{|f|>\alpha\}}$ 与 $f\mathbf 1_{\{|f|\le\alpha\}}$，分别用弱 $(p_0,q_0)$ 与强 $(p_1,q_1)$（或弱）估计，对 $\{|Tf|>\lambda\}$ 的测度积分。选择 $\alpha$ 依赖于 $\lambda$（通常 $\alpha=\lambda^{1/(q_1/p_1?)}$ 的幂），使两个贡献都能由 $\|f\|_p$ 控制。这个“截断—分块—层饼”的论证也适用于 Calderón–Zygmund 算子，是调和分析“为什么先证明弱型估计”的直接回答。

## 常见误区

- **误区：$L^p$ 范数在 $p$ 增大时总变小。** → 正解：仅在有限测度空间上 $L^q\subset L^p$（$q>p$）；对 $\mathbb R^n$ 与无限测度，$L^p$ 之间一般无包含关系（如 $f(x)=|x|^{-n/p}(\log)^{-1}$ 型函数可属于一个而不属于另一个）。需要结合衰减或增长条件。
- **误区：$Mf$ 对所有 $f\in L^1$ 有 $\|Mf\|_1\le C\|f\|_1$。** → 正解：$M$ 不是强 $(1,1)$ 型；对 $f=\mathbf 1_B$ 有 $Mf\gtrsim|x|^{-n}$，不可积。正确结论是弱 $(1,1)$，并由它插值得到 $1<p<\infty$ 的强 $(p,p)$ 型。
- **误区：Young 不等式对任意 $p,q,r$ 都成立。** → 正解：必须满足 $\frac1p+\frac1q=1+\frac1r$ 且 $1\le p,q,r\le\infty$；例如 $p=q=1$ 时不能取 $r=2$（取 $f,g\in L^1$ 时卷积一般不在 $L^2$，需要额外条件如 $f,g\in L^{4/3}$ 等）。
- **误区：Marcinkiewicz 插值对任意 $p_0,p_1$ 与 $q_0,q_1$ 都成立。** → 正解：需 $p_0<p_1$、$q_0\ne q_1$、通常还要求 $p_j\le q_j$（或熟悉更一般条件）；且 $p,q$ 必须按线性插值公式从端点得到，不是任意中间指标都自动成立。端点 $p=1$ 的弱型要单独证。
- **误区：Riesz–Thorin 对非线性算子也成立。** → 正解：要求 $T$ 是次线性/线性的；一般非线性不能插值。
- **误区：$L^p$ 中的插值只用 Riesz–Thorin。** → 正解：复插值给出 $1\le p\le\infty$ 的 $L^p$ 空间刻画，实插值/K 方法能处理弱型端点与更一般空间；Marcinkiewicz 刻画的是弱端点情形，两者不可互相替代。
- **误区：Young 不等式的 $r=\infty$ 情形是 $\frac1p+\frac1q=1$；此时 $r$ 越大越好？** → 正解：由 $\frac1r=\frac1p+\frac1q-1$，$\frac1p+\frac1q=1$ 给 $r=\infty$（Hölder）；$\frac1p+\frac1q>1$ 给有限 $r<\infty$。$r=\infty$ 时只是“有界”而非可积性改善。
- **误区：$\|f*\varphi_\varepsilon-f\|_p\to0$ 对 $p=\infty$ 成立。** → 正解：一般只对 $1\le p<\infty$ 成立（需要平移连续性/紧支撑函数逼近）；$p=\infty$ 需一致连续等额外条件。
- **误区：弱 $L^p$ 空间是 Banach 空间，范数就是 $\|f\|_{p,\infty}$。** → 正解：$\|\cdot\|_{p,\infty}$ 只满足拟三角不等式；$p>1$ 时可用等价范数化成 Banach 空间（弱 $L^p$ 是 Banach），$p=1$ 时是拟 Banach；它比 $L^p$ 大（$L^p\subset L^{p,\infty}$ 严格）。

## 自查问题

1. 陈述并证明卷积的 Young 不等式；说明指标 $\frac1p+\frac1q=1+\frac1r$ 的意义与端点情形。
2. 证明近似恒等 $\|f*\varphi_\varepsilon-f\|_p\to0$（$1\le p<\infty$）；说明 $p=\infty$ 时为何需要额外假设。
3. 定义 Hardy–Littlewood 极大函数，证明弱 $(1,1)$ 估计；为什么它不是强 $(1,1)$ 型？
4. 叙述 Riesz–Thorin 与 Marcinkiewicz 插值定理；比较二者的假设与证明思路。
5. 用插值定理证明 $1\le p\le2$ 的 Hausdorff–Young 不等式，并说明如何由此得到 Hilbert 变换在 $L^p$（$1<p<\infty$）上的有界性。

（答案与解析见对应习题 `math/harmonic-analysis/lp-interpolation#1` 等。）
