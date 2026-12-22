---
id: math/harmonic-analysis/singular-integrals
title: 奇异积分与 Hilbert 变换
subject: math
course: 调和分析
courseSlug: harmonic-analysis
order: 3
difficulty: 5
prerequisites: [math/harmonic-analysis/lp-interpolation]
related: []
tags: [Hilbert变换, Calderón-Zygmund, 极大函数, Littlewood-Paley]
---

# 奇异积分与 Hilbert 变换

## 定位

卷积型算子 $f\mapsto K*f$ 若核 $K$ 可积，则 $L^p$ 有界性由 Young 不等式直接得到；若 $K$ 在原点有 $|x|^{-n}$ 型奇性，Young 失效，但“均值消失”的振荡结构使其仍能在 $L^p$（$1<p<\infty$）上有界。Hilbert 变换是最典型的一维例子；Calderón–Zygmund 理论把它推广到高维 Riesz 变换、奇异积分算子，并解释了为什么“弱 $(1,1)$ + $L^2$ + 核的正则性”足以给出全部 $L^p$ 估计。Littlewood–Paley 理论则把 $L^p$ 范数刻画为各频率块平方和的范数，是处理这些算子的频率分解语言。

## 知识清单

- Hilbert 变换的定义、主值意义与 Fourier 乘子
- Hilbert 变换的 $L^2$ 理论：$\|Hf\|_2=\|f\|_2$、$H^2=-I$、$H^*=-H$
- Hilbert 变换的 $L^p$ 有界性（$1<p<\infty$）与弱 $(1,1)$ 型
- Riesz 变换及其乘子
- Calderón–Zygmund 分解
- Calderón–Zygmund 奇异积分算子的定义、弱 $(1,1)$ 型与 $L^p$ 有界性
- 极大函数与向量值奇异积分
- Littlewood–Paley 分解与平方函数
- Hardy 空间 $H^1$、BMO 与 $H^1$–BMO 对偶

## 核心内容

### 1. Hilbert 变换的定义与乘子

对 $f\in C_c^\infty(\mathbb R)$（或适当函数类），定义截断 Hilbert 变换
$$H_\varepsilon f(x)=\frac1\pi\int_{|x-y|>\varepsilon}\frac{f(y)}{x-y}\,dy=\frac1\pi\int_{|y|>\varepsilon}\frac{f(x-y)}{y}\,dy,$$
若 $H_\varepsilon f$ 在 $L^p$ 中收敛，则称 $Hf$ 为 **Hilbert 变换**。上面的积分在 $y=0$ 处不是 Lebesgue 绝对收敛的；主值意义是
$$Hf(x)=\frac1\pi\,\mathrm{p.v.}\int_{\mathbb R}\frac{f(x-y)}{y}\,dy.$$
在 $C_c^\infty$ 上，$\hat Hf(\xi)=-i\,\operatorname{sgn}(\xi)\hat f(\xi)$（本节点沿用 $\hat f(\xi)=\int f(x)e^{-2\pi ix\xi}dx$）。核对可分两步：首先 $\operatorname{p.v.}\int e^{-2\pi iy\xi}\frac{dy}{y}=-i\pi\operatorname{sgn}\xi$（求导与积分号下的求和，利用 $\int_0^\infty\sin(2\pi y\xi)/y\,dy=\frac\pi2\operatorname{sgn}\xi$），再对卷积公式作限制。由 Plancherel 立即得到
$$\|Hf\|_2=\|f\|_2\qquad(f\in L^2(\mathbb R)),$$
因为 $|-i\operatorname{sgn}\xi|=1$；同时 $\widehat{Hf}$ 定义了一个有界乘子，因此 $H$ 可以延拓为 $L^2$ 上的有界算子（且 $H$ 是等距、$H^*=-H$、$H^2=-I$，验证乘子即可）。注意 $H$ 不是强 $(1,1)$ 或 $L^\infty\to L^\infty$ 有界的：$H\mathbf 1_{[-1,1]}(x)=\frac1\pi\log\Big|\frac{x+1}{x-1}\Big|$ 在 $x=\pm1$ 附近有对数奇性，不在 $L^\infty$ 也不在 $L^1$（局部）；但它属于 $BMO$。

**Hilbert 变换是奇异积分的原型**：核 $K(x)=\frac1{\pi x}$ 满足 $|K(x)|\le C|x|^{-1}$，并在 $\mathbb R\setminus\{0\}$ 上光滑且 $\int_{|x|>1}K(x)dx=0$（对称主值意义下“均值为零”）。正是这个奇性阶数（与维数匹配）与均值消失，使它既“不绝对可积”，又能通过抵消振荡在 $L^p$ 上有界。

### 2. $L^p$ 理论：Calderón–Zygmund 型估计

**定理（Riesz 运输）**：Hilbert 变换在 $L^p(\mathbb R)$ 上对一切 $1<p<\infty$ 有界：
$$\|Hf\|_p\le C_p\|f\|_p\qquad(f\in L^p(\mathbb R));$$
它是弱 $(1,1)$ 型：$\mu\{|Hf|>\lambda\}\le\frac{C}{\lambda}\|f\|_1$；但不强 $(1,1)$ 型，也不强 $L^\infty\to L^\infty$ 型（它把 $L^\infty$ 映入 $BMO$）。$p=\infty$ 的端点由 $BMO$ 替代，$p=1$ 的端点由 $H^1$（Hardy 空间）或弱 $L^1$ 替代。证明的现代标准路线：

1. $L^2$：由 Plancherel 与乘子 $|-i\operatorname{sgn}\xi|=1$，这是最容易的端点；
2. **Calderón–Zygmund 分解**：对 $f\in L^1$、$\lambda>0$，把 $f$ 分解为 $f=g+b$，其中 $|g|\le C\lambda$（好部），而 $b=\sum_kb_k$ 支集在互不相交的方体 $Q_k$ 内，$\int_{Q_k}b_k=0$、$\sum_k|Q_k|\le\frac1\lambda\int|f|$（坏部）；由硬覆盖引理（Calderón–Zygmund 分解）可得这个分解；
3. 对 $T$ 的核 $K$ 假设 $|K(x-y)|\le C|x-y|^{-n}$ 且 $|\nabla K(x-y)|\le C|x-y|^{-n-1}$（或更弱的 Hörmander 条件），由 $L^2$ 有界性与核的“均值抵消”估计，得到**弱 $(1,1)$ 型**。关键在于坏部的均值零使 $K*b_k$ 在远离 $Q_k$ 处的积分为零，只剩微小项；然后用 $\sum|Q_k|\le C\|f\|_1/\lambda$ 对水平集测度作估计；
4. 由弱 $(1,1)$ 型与 $L^\infty$ 的平凡界（或直接由 $L^2$ + 弱 $(1,1)$ 的 Marcinkiewicz 插值）得到全部 $1<p<\infty$ 的强 $(p,p)$ 估计。

这里的“弱 $(1,1)$ + $L^2$ + 核的 Hörmander 正则性 $\Rightarrow$ 全部 $L^p$”就是 **Calderón–Zygmund 理论的核心**。注意强 $(p,p)$ 的范数依赖 $p$，当 $p\to1$ 或 $p\to\infty$ 可能发散；不能从端点 $L^1$ 或 $L^\infty$ 直接推出。

### 3. Riesz 变换与高维推广

在 $\mathbb R^n$（$n\ge2$）上定义 Riesz 变换
$$R_jf(x)=c_n\,\mathrm{p.v.}\int_{\mathbb R^n}\frac{x_j-y_j}{|x-y|^{n+1}}f(y)\,dy,\qquad c_n=\frac{\Gamma((n+1)/2)}{\pi^{(n+1)/2}}$$
（有的教材取不同符号与常数，只需保持 $\hat{R_jf}(\xi)=-i\xi_j/|\xi|\hat f(\xi)$ 这一乘子约定即可）。由乘子可见：
$$\sum_{j=1}^nR_j^2=-I,\qquad R_j^*=-R_j,\qquad R_jR_k=R_kR_j.$$
$R_j$ 是分数次微分/ Hilbert 变换在高维的对应物，在 $L^p$（$1<p<\infty$）有界且为弱 $(1,1)$ 型，证明完全类似 Calderón–Zygmund 路线。它与偏微分方程的联系是：二阶椭圆方程与调和函数边值问题可以写成 Riesz 变换；例如调和函数梯度的高阶导数由 Riesz 变换控制（Beurling–Ahlfors 变换在平面弹性中也是同类对象）。在 $\mathbb R^n$ 上，Riesz 变换的核满足奇性阶 $n$ 与球面均值为零，是“最标准”的高维奇异积分。

**Calderón–Zygmund 奇异积分算子**：线性算子 $T$ 若具有核表示
$$Tf(x)=\mathrm{p.v.}\int_{\mathbb R^n}K(x,y)f(y)\,dy+q(x)f(x),$$
其中核 $K$ 在 $(x,y)$ 上光滑且满足尺寸估计 $|K(x,y)|\le C|x-y|^{-n}$、梯度估计 $|\nabla_xK|,|\nabla_yK|\le C|x-y|^{-n-1}$ 以及 $x$ 在支集外时的均值为零/积分估计（Hörmander 条件），并且 $T$ 在 $L^2$ 上有界，则称 $T$ 为 **Calderón–Zygmund 算子**。它自动是弱 $(1,1)$ 型、在 $1<p<\infty$ 上强 $(p,p)$ 有界，并且 $L^\infty\to BMO$。反过来，不是每个 $L^2$ 有界的积分算子都是 CZ 算子：$L^2$ 有界性只保证 Fourier 乘子有界，缺少核正则性就不能做局部估计。

### 4. Calderón–Zygmund 分解

**定理**：设 $f\in L^1(\mathbb R^n)$，$\lambda>0$。存在分解 $f=g+b$，其中
- $g$ 是“好部”：$|g|\le C\lambda$ 几乎处处；
- $b=\sum_kb_k$（“坏部”），每个 $b_k$ 支集在互不相交的闭方体 $Q_k$ 中，$\int_{Q_k}b_k=0$，且 $\sum_k|Q_k|\le\frac{C}{\lambda}\|f\|_1$；于是 $\|b\|_1\le2\|f\|_1$，且 $\|g\|_1\le C\|f\|_1$、$\|g\|_p^p\le C\lambda^{p-1}\|f\|_1$（$p>1$）。

构造：取覆盖 $\{|f|>\lambda\}$ 的快速上升的嵌套方体（Whitney 型分解）得到 $Q_k$；在每个 $Q_k$ 上取 $b_k=f\mathbf 1_{Q_k}-f_{Q_k}$（$f_{Q_k}$ 为 $Q_k$ 上的平均值），令 $b=\sum_kb_k$、$g=f-b$。每个 $Q_k$ 满足平均 $|f_{Q_k}|<\lambda$ 且其父方体平均 $>\lambda$，因此 $|Q_k|\le\frac1\lambda\int_{Q_k}|f|$，求和得测度估计；在 $Q_k$ 外 $g=f$，所以 $|g|\le\lambda$ 在坏方体外；在 $Q_k$ 内由平均估计得 $|g|\le2^n\lambda$（常数随维数）。该分解是“把 $L^1$ 的奇点集中在互不相交的方块上，并让每个方块的平均为零”，使坏部在算子作用下的贡献可被核的局部性与均值抵消控制。它与极大函数的 Vitali 覆盖证明同源，都依赖几何覆盖引理。

### 5. 极大函数、向量值估计与 Littlewood–Paley

**向量值奇异积分**：对一列 $f_k$，若每个 $Tf_k$ 都有估计，能否一致地估计 $\|(\sum_k|Tf_k|^2)^{1/2}\|_p$？答案对 Hilbert 变换、Riesz 变换等“有 $L^2$ 有界性”的 CZ 算子是肯定的（$1<p<\infty$）；证明通过 Calderón–Zygmund 分解加“好 $\lambda$ 不等式”或转用平方函数。这给出 H^p 理论中的 Littlewood–Paley 刻画。向量值极大不等式（Fefferman–Stein）为 $\|(\sum_k|Mf_k|^2)^{1/2}\|_p\le C_p\|(\sum_k|f_k|^2)^{1/2}\|_p$，是许多点态估计的入口。

**Littlewood–Paley 分解**：取 $\varphi\in C_c^\infty(\mathbb R^n)$ 支集在环 $\{1/2\le|\xi|\le2\}$，满足 $\sum_{j\in\mathbb Z}\varphi(2^{-j}\xi)=1$（$\xi\ne0$）。令 $\Delta_jf$ 为乘子 $\varphi(2^{-j}\xi)$ 对应的频率块（在 Fourier 侧 $(2\pi)^{-n}$ 归一化下），则
$$f=\sum_{j\in\mathbb Z}\Delta_jf\quad(\text{在适当意义下}).$$
**Littlewood–Paley 定理**：对 $1<p<\infty$，存在 $c_p,C_p>0$ 使
$$c_p\|f\|_p\le\Big\|\Big(\sum_{j\in\mathbb Z}|\Delta_jf|^2\Big)^{1/2}\Big\|_p\le C_p\|f\|_p.$$
$p=2$ 时是 Plancherel 的直接结果（各块频率支撑近似互不相交，解析几乎正交）；$p\ne2$ 的证明用到 Calderón–Zygmund 分解与“$g_\lambda^*$ 函数”的二进版本。反过来，Littlewood–Paley 理论给出 $L^p$ 的“二进频率平方函数”刻画，使乘子定理（Hörmander–Mikhlin 乘子定理）与 Sobolev 空间、Besov/Lizorkin 空间理论成为同一套语言。也提供了 Hilbert 变换 $L^p$ 有界性的另一证明：$H$ 是乘子 $-i\operatorname{sgn}\xi$，在频域块上几乎只是乘 $\pm i$，与 $L^2$ 范数等价，再用平方函数刻画。

### 6. 端点空间：$H^1$、$BMO$ 与对偶

Hilbert 变换不把 $L^1$ 映入 $L^1$，但把 $H^1(\mathbb R^n)$（Hardy 空间，可用极大函数或 Riesz 变换定义）映入 $L^1$；$H^1$ 的原子分解（$L^\infty$ 原子、零均值、支集在球上）是证明这类端点估计的常用工具。对偶空间 $BMO$（有界平均振荡）是 $H^1$ 的对偶；由 $H$ 的反对称性与 $L^2$ 等距，$H:L^\infty\to BMO$ 也是典型现象。于是 $L^p$ 理论（$1<p<\infty$）在端点处分裂为两套替代：低端用 $H^1$（比 $L^1$ 小、结构更好），高端用 $BMO$（比 $L^\infty$ 大、允许对数奇性）。这把“奇异积分的最佳函数空间”问题提升为实调和分析的核心：$H^1$–$BMO$、Calderón–Zygmund 算子与 $A_p$ 权理论（Muckenhoupt 权使奇异积分在 $L^p(w)$ 有界，当且仅当 $w\in A_p$）构成现代理论的主干。本节点只要求掌握 Hilbert 变换的 $L^2$ 与 $L^p$ 估计、Riesz 变换与 CZ 分解，端点空间了解定义与作用即可。

## 关键推导与直觉

### 1. 为什么 Hilbert 变换在 $L^2$ 上是等距

$\widehat{Hf}=-i\operatorname{sgn}\xi\,\hat f$，乘子的模为 $1$。由 Plancherel：$\|Hf\|_2^2=\int|\hat f|^2=\|f\|_2^2$。这是在频域最干净的证明，也说明 $H$ 是正交反射型算子（实际上 $H^2=-I$，所以 $H$ 是复结构，$P_\pm=\frac12(I\pm iH)$ 是到正/负频率的投影）。直观上，$H$ 把每个正频率乘 $-i$、负频率乘 $i$，相当于对信号的相位旋转 $90^\circ$，不改变总能量。

### 2. 对数奇性：为什么 $H$ 不在 $L^\infty$ 或 $L^1$

$H\mathbf 1_{[-1,1]}(x)=\frac1\pi\log\big|\frac{x+1}{x-1}\big|$。在 $x\to1$ 时对数发散（可积，但不有界）；在 $|x|\to\infty$ 时 $\sim\frac{2}{\pi x}$（不属于 $L^1$）。所以端点 $p=1$ 与 $p=\infty$ 都不成立强有界性：$L^\infty$ 的直觉是“核 $1/x$ 的尾巴造成 $\log$ 型增长”，而 $L^1$ 的直觉是“$\log$ 型奇点虽可积，但整体 $\frac1x$ 的衰减不够快”。这就引出弱 $(1,1)$ 型与 $BMO$。

### 3. Calderón–Zygmund 分解的几何

把 $\{|f|>\lambda\}$ 用铺砌的方体 $Q_k$ 覆盖，取每个 $Q_k$ 上 $f$ 的平均 $f_{Q_k}$ 作为“背景”，则坏部 $b_k=f-f_{Q_k}$ 在 $Q_k$ 上均值零。核 $K$ 在 $Q_k$ 外光滑且满足梯度估计，故
$$|Tb_k(x)|\le\int_{Q_k}|K(x,y)-K(x,y_k)|\,|b_k(y)|\,dy$$
（$y_k$ 为 $Q_k$ 中心），用中值定理把 $K$ 的差估计为 $\|x-y_k\|^{-n-1}\operatorname{diam}(Q_k)$ 的倍数，再与 $\|b_k\|_1$ 一起对水平集测度积分，得到 $\sum_k|Q_k|$ 型的弱型界。好部 $g$ 有界，用 $L^2$ 可以控制 $\|Tg\|_2^2\le C\lambda\|g\|_1$，从而把“$|Tg|>\lambda/2$”的测度控制在 $C\|f\|_1/\lambda$。两部分合起来就是弱 $(1,1)$ 型。这个分解同时解释了为什么需要核的**消失条件/正则性**：没有它，$Tb_k$ 可能较大，无法从局部均值零获益。

### 4. 插值得到 $L^p$ 估计的路线

在 $L^2$ 上有界与弱 $(1,1)$ 型（边界 $p=1$）之间用 Marcinkiewicz 插值（或先由 $L^2$ 与弱 $(1,1)$ 得到 $L^{p_0}$ 强型），可得到 $1<p<2$ 的强型；$p>2$ 则用 $L^2$ 与 $L^\infty$ 的平凡估计（或直接用共轭 $-T^*$ 与 $L^{p'}$ 估计）再做插值。实际证明中一般先证全部 $1<p<\infty$，再取 $p\to\infty$ 观察范数增长。注意 $p=1$ 与 $p=\infty$ 的强型一般不成立；对 Hilbert 变换，$L^p$ 范数有明确增长 $C_p\sim\max(p,p/(p-1))$（最佳常数有 Pichorides 公式，但不必记忆）。

## 常见误区

- **误区：Hilbert 变换在 $L^1$ 上有界。** → 正解：它是弱 $(1,1)$ 型；取 $f=\mathbf 1_{[-1,1]}$，$Hf$ 有对数奇点且尾部 $\sim1/x$，不属于 $L^1$。$L^1$ 上的正确替代是 $H^1$ 或弱 $L^1$。
- **误区：Hilbert 变换是 $L^\infty$ 有界算子。** → 正解：$H$ 把 $L^\infty$ 映入 $BMO$ 而非 $L^\infty$；例如 $H\mathbf 1_{[-1,1]}$ 有界性破坏。
- **误区：只要卷积核满足 $|K(x)|\le C|x|^{-n}$ 就能在 $L^p$ 有界。** → 正解：还需要均值消失/取消条件与核的正则性（Hörmander 条件），以及 $L^2$ 有界性；例如某些非零平均的 $|x|^{-n}$ 核会破坏有界性。CZ 理论中的这些条件是必需的。
- **误区：Calderón–Zygmund 分解中的坏部满足 $L^\infty$ 小。** → 正解：坏部可很大，但有消失均值与可求和的测度；好部才满足 $L^\infty$ 界 $C\lambda$。
- **误区：弱 $(1,1)$ + $L^2$ 即可推出 $L^p$ 有界且常数与 $p$ 无关。** → 正解：可以推出 $1<p<\infty$ 有界，但范数依赖 $p$，在 $p\to1,\infty$ 可能发散；端点强型一般不成立。
- **误区：Riesz 变换 $R_j$ 的乘子是 $i\xi_j/|\xi|$（符号可能因约定不同）。** → 正解：本节点约定 $\widehat{R_jf}=-i\xi_j/|\xi|\hat f$，因此 $\sum R_j^2=-I$、$R_j^*=-R_j$；使用不同 Fourier 约定时符号与常数须重新核对。
- **误区：Hilbert 变换与 Riesz 变换的差别只在维数。** → 正解：Hilbert 变换是 $n=1$ 的 Riesz 变换（差一个符号），但高维 Riesz 变换是向量值的、核为 $x_j/|x|^{n+1}$，并满足 $\sum R_j^2=-I$；它是椭圆方程与调和分析的基本算子。
- **误区：Littlewood–Paley 平方函数在全频率上的分解对每个 $L^p$ 函数都自动成立。** → 正解：通常需在模多项式或适当分布意义下处理低频；对 $f\in L^p$（$1<p<\infty$），$\Delta_jf$ 的级数在分布意义收敛，平方函数刻画成立；$p=1,\infty$ 需要 Hardy/BMO 空间版本。
- **误区：奇异积分理论只与 Fourier 乘子有关。** → 正解：乘子 $i\operatorname{sgn}\xi$ 的 $L^2$ 有界性容易，但 $L^p$ 与端点型估计必须依赖空间分解与核的正则性；这是 CZ 理论“时域/空域”一侧的核心内容。

## 自查问题

1. 写出 Hilbert 变换的主值定义与 Fourier 乘子，证明 $\|Hf\|_2=\|f\|_2$ 且 $H^2=-I$。
2. 计算 $H\mathbf 1_{[-1,1]}$，说明为什么 $H$ 不在 $L^1$ 或 $L^\infty$ 上强有界，但可以是弱 $(1,1)$ 型。
3. 叙述 Calderón–Zygmund 分解；说明好部与坏部的性质以及它们在弱 $(1,1)$ 估计中的作用。
4. 定义 Riesz 变换，验证 $\sum R_j^2=-I$；解释为什么 Riesz 变换在 $L^p$（$1<p<\infty$）上有界。
5. 陈述 Littlewood–Paley 平方函数定理；说明 $p=2$ 时为何是 Plancherel 的直接结果，以及 $p\ne2$ 时证明的思路。

（答案与解析见对应习题 `math/harmonic-analysis/singular-integrals#1` 等。）
