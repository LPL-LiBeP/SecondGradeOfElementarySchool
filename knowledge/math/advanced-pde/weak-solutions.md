---
id: math/advanced-pde/weak-solutions
title: 弱解与变分形式
subject: math
course: 偏微分方程 II
courseSlug: advanced-pde
order: 2
difficulty: 5
prerequisites: [math/advanced-pde/sobolev-spaces, math/pde/laplace-equation]
related: []
tags: [弱解, 变分形式, Lax-Milgram, 存在唯一性]
---

# 弱解与变分形式

## 定位

在 Sobolev 空间的语言下，把二阶椭圆方程 $-\operatorname{div}(A\nabla u)+cu=f$ 的古典求解转化为 Hilbert 空间中的线性方程。本节建立变分形式、证明 Lax–Milgram 定理与能量估计，说明弱解何时、在何种意义下存在唯一，并区分本质边界条件与自然边界条件。这是后续椭圆正则性与抛物方程的基础。

## 知识清单

- 散度型椭圆算子与双线性形式
- 弱解的定义与检验函数空间
- 强制性与连续性；Lax–Milgram 定理
- Galerkin 逼近与存在性证明思路
- 能量估计与先验界
- 对称情形的变分原理与极小化
- 本质边界条件与自然边界条件
- 非强制情形：Fredholm 理论与平移
- 弱解与古典解的关系

## 核心内容

### 1. 模型问题与变分形式

设 $\Omega\subset\mathbb R^n$ 为有界 Lipschitz 区域，$A=(a^{ij}(x))$ 为可测系数矩阵，满足一致椭圆性
$$
\lambda|\xi|^2\le \sum_{i,j}a^{ij}\xi_i\xi_j\le \Lambda|\xi|^2,\qquad \lambda>0,
$$
$c\in L^\infty(\Omega)$，$f\in L^2(\Omega)$，$g$ 为边界数据。考虑
$$
Lu:=-\partial_j\big(a^{ij}\partial_i u\big)+cu=f\ \text{于 }\Omega,\qquad u=g\ \text{于 }\partial\Omega .
$$
取 $g$ 的某个提升 $u_g\in H^1(\Omega)$（例如把 $g$ 延拓到内部），令 $u=u_g+w$，$w\in H^1_0(\Omega)$。把方程乘以 $\varphi\in H^1_0(\Omega)$ 并在 $\Omega$ 上积分，分部积分（或按弱导数定义）得
$$
B(u,\varphi):=\int_\Omega\big(a^{ij}\partial_i u\,\partial_j\varphi+cu\varphi\big)\,dx=\int_\Omega f\varphi\,dx=:l(\varphi).
$$
等价地，$w$ 满足 $B(w,\varphi)=l(\varphi)-B(u_g,\varphi)$ 对一切 $\varphi\in H^1_0$。于是**弱解**指满足上述等式、且 $u-g\in H^1_0(\Omega)$ 的 $u\in H^1(\Omega)$。边界条件 $u=g$ 通过"差在 $H^1_0$ 中"来理解，即按迹 $\gamma u=\gamma g$；它不进入检验函数空间。

### 2. 连续性与强制性

由 $A$ 的有界性与 $c\in L^\infty$，有
$$
|B(u,v)|\le C\|u\|_{H^1}\|v\|_{H^1},
$$
即 $B$ 在 $H^1_0$ 上连续。若 $c\ge0$，则
$$
B(u,u)=\int_\Omega a^{ij}\partial_i u\,\partial_j u+c u^2\ge \lambda\int_\Omega|\nabla u|^2.
$$
用 Poincaré 不等式 $\|u\|_{L^2}\le C_P\|\nabla u\|_{L^2}$，得到强制性
$$
B(u,u)\ge \alpha\|u\|_{H^1}^2,\qquad \alpha=\frac{\lambda}{1+C_P^2}.
$$
若 $c$ 可以为负，只要 $c$ 的负部足够小（$\|c^-\|_\infty$ 小于 $L$ 的 Poincaré 型"第一特征值"的倒数），强制性的思路相同；若 $c$ 很负，则 $B$ 可能不强制，需要另行处理。

### 3. Lax–Milgram 定理

**定理（Lax–Milgram）**：设 $H$ 是实 Hilbert 空间，$B:H\times H\to\mathbb R$ 为双线性形式，$l:H\to\mathbb R$ 有界线性泛函。若存在 $\alpha>0$ 使
$$
B(v,v)\ge\alpha\|v\|_H^2\qquad(\forall v\in H),
$$
则存在唯一的 $u\in H$ 使
$$
B(u,\varphi)=l(\varphi)\qquad(\forall\varphi\in H).
$$
并且 $\|u\|_H\le \alpha^{-1}\|l\|_{H^*}$。

证明的核心是 Riesz 表示：对每个 $u$ 存在唯一的 $Tu\in H$ 使 $B(u,\varphi)=\langle Tu,\varphi\rangle$，对每个 $l$ 存在唯一的 $w\in H$ 使 $l(\varphi)=\langle w,\varphi\rangle$。于是方程变为 $Tu=w$。连续性给出 $\|T\|\le C$；强制性给出 $\|Tu\|\ge\alpha\|u\|$，故 $T$ 单射且值域闭；若 $w\perp \operatorname{Ran}T$，则 $0=\langle w,Tu\rangle=B(u,w)$ 对一切 $u$成立，取 $u=w$ 得 $\alpha\|w\|^2\le B(w,w)=0$，故 $w=0$。于是 $T$ 满射且其逆有界，$u=T^{-1}w$。整个证明只用投影定理，不依赖维数，也不需要 $B$ 对称。

### 4. Galerkin 逼近（存在性的构造性证明）

取 $H^1_0$ 的有限维子空间 $V_m$ 且 $\bigcup_m V_m$ 在 $H^1_0$ 中稠密。在 $V_m$ 上解有限维方程 $B(u_m,\varphi)=l(\varphi)$ 对一切 $\varphi\in V_m$；由于 $B$ 在 $V_m$ 上强制且有限维，可解且唯一。由强制性
$$
\alpha\|u_m\|_{H^1}^2\le B(u_m,u_m)=l(u_m)\le \|l\|_{H^*}\|u_m\|_{H^1},
$$
得先验界 $\|u_m\|_{H^1}\le\alpha^{-1}\|l\|_{H^*}$。Hilbert 空间弱紧性给出子列 $u_{m_k}\rightharpoonup u$；固定有限维 $V_j$ 中的 $\varphi$，对 $k$ 充分大（$V_j\subset V_{m_k}$）有 $B(u_{m_k},\varphi)=l(\varphi)$，令 $k\to\infty$ 并利用弱收敛与 $B$ 的连续性得 $B(u,\varphi)=l(\varphi)$；最后因 $\bigcup_j V_j$ 稠密，对任意 $\varphi\in H^1_0$ 成立。唯一性由强制性：两解之差 $u$ 满足 $B(u,\varphi)=0$，取 $\varphi=u$ 得 $u=0$。

### 5. 能量估计

在上述存在唯一性证明里，取 $\varphi=u$ 得
$$
\alpha\|u\|_{H^1}^2\le B(u,u)=l(u)\le\|f\|_{L^2}\|u\|_{L^2}\le\|f\|_{L^2}\|u\|_{H^1},
$$
故 $\|u\|_{H^1}\le C\|f\|_{L^2}$。这就是**能量估计**：解连续依赖数据，且常数只依赖 $\Omega,\lambda,\Lambda$ 与系数界。对数据 $g$、$f$ 的一般情形，把提升的贡献单独计入，可得 $\|u\|_{H^1}\le C(\|f\|_{L^2}+\|g\|_{H^{1/2}(\partial\Omega)})$。

### 6. 对称情形与变分原理

若 $B$ 对称（即 $a^{ij}=a^{ji}$），则 $B(u,u)\ge\alpha\|u\|^2$ 说明 $u\mapsto \frac12B(u,u)-l(u)$ 是凸泛函。方程 $B(u,\varphi)=l(\varphi)$ 恰是其 Euler–Lagrange 方程（一阶变分），故弱解唯一极小化该泛函。对 Dirichlet 能量
$$
J(v)=\frac12\int_\Omega|\nabla v|^2\,dx-\int_\Omega fv\,dx,
$$
极小化给出的即 $-\Delta u=f$。这一视角使存在性可由闭凸集投影或直接方法得到，是变分法的起点。

### 7. 边界条件：本质与自然

在分部积分中，若只要求 $\varphi\in H^1(\Omega)$ 而非 $H^1_0$，边界项 $\int_{\partial\Omega}(A\nabla u\cdot\nu)\varphi$ 会保留下来，要求它为零便得到**自然边界条件** $A\nabla u\cdot\nu=0$。因此：Dirichlet 条件 $u=g$ 是**本质边界条件**，必须写进函数空间（$u-g\in H^1_0$）；Neumann 条件则通过弱形式自动满足。若边界上给的是 $A\nabla u\cdot\nu=g_N$，则右端需加 $\int_{\partial\Omega}g_N\varphi$（要求 $g_N$ 有合适的迹正则性）。

### 8. 非强制情形

若 $c$ 很负，$B$ 不强制，例如 $-\Delta u=\lambda u$。此时 $L$ 的核非平凡当且仅当 $\lambda$ 是 Dirichlet 特征值；一般改用 **Fredholm 二择一**：$B$ 连续且满足"Gårding 型"估计 $B(u,u)\ge\alpha\|u\|^2-\beta\|u\|^2_{L^2}$ 时，$Lu=f$ 的弱解存在唯一当且仅当齐次方程只有零解；否则需右端满足与核的相容性条件。平移技巧：若 $B$ 不强制，可先证 $B_\mu(u,v)=B(u,v)+\mu(u,v)$ 对充分大的 $\mu$ 强制，再用紧集上的 Fredholm 理论回到 $\mu=0$。

## 关键推导与直觉

### 1. 强制性的物理含义

$B(u,u)$ 就是能量：$B(u,u)=\int(a^{ij}\partial_i u\partial_j u+cu^2)$。强制性 $B(u,u)\ge\alpha\|u\|^2$ 说的是"边界为零时能量控制整个 $H^1$ 范数"——如果函数既不付出梯度能量又不付费（$c<0$ 太大），能量就压不住它，方程可能失去解的唯一性（特征值现象）。所以强制性与"无零模"是同一件事的两种说法。

### 2. 为什么只取 $H^1_0$ 做检验函数

$\varphi\in H^1_0$ 意味着 $\varphi$ 在边界为零，分部积分的边界项消失，弱形式只含体积分。Dirichlet 数据 $g$ 不能出现在检验函数里，只能放到解的函数空间 $u-g\in H^1_0$ 中。反过来，如果想让 Neumann 边界自然出现，检验函数要放宽到 $H^1$，此时边界项被保留下来并被令为零。检验函数的选择直接决定哪些边界条件必须外加、哪些是自然产生。

### 3. Lax–Milgram 中"对称性"为何不必要

Riesz 表示只保证 $B(u,\cdot)$ 在 $H$ 中有代表 $Tu$。强制性保证 $T$ 单射、像闭，再利用"若 $w$ 正交于像，则取 $u=w$ 得矛盾"得到满射。整个过程只用内积的投影性质，没有把 $T$ 当成自伴算子。所以 $B$ 可不对称，如对流项 $\int b\cdot\nabla u\,v$ 也可纳入（只要 $B$ 强制，例如 $u_t$ 型对流方程）。

## 常见误区

- **误区：弱解一定古典解，因而可以逐点验证方程。** → 正解：弱解只满足积分恒等式。例如 $f\in L^2$ 时，$-\Delta u=f$ 的弱解仅保证 $u\in H^1_0$；要得到 $H^2$ 或古典解还需系数与数据的进一步正则性。
- **误区：Dirichlet 数据可以直接作为"检验函数 $\varphi\in H^1$"的取值条件。** → 正解：数据 $g$ 通过 $u-g\in H^1_0$ 进入解空间；检验函数仍取 $H^1_0$。若误把 $g$ 放入检验函数空间，弱形式会多出无法控制的边界项。
- **误区：Lax–Milgram 要求 $B$ 对称。** → 正解：对称只用于变分原理（解是极小值点）。存在唯一性只需要连续性与强制性；不对称的 $B$ 同样可以应用 Lax–Milgram。
- **误区：只要 $B$ 连续，方程就一定有唯一解。** → 正解：连续性只保证算子有界；还要强制性（或 Fredholm 二择一的条件）。$-\Delta u=\lambda u$ 在 $\lambda$ 为特征值时无解或不唯一。
- **误区：Neumann 条件也要像 Dirichlet 那样写进函数空间。** → 正解：若取 $H^1$ 型检验函数并使用 $A\nabla u\cdot\nu=0$ 的弱形式，Neumann 条件是自然边界条件，自动出现在方程中；它不限制函数空间。
- **误区：$B(u,u)=\int |\nabla u|^2$ 与 $\|u\|_{H^1}$ 等价不需要任何条件。** → 正解：需要 $u\in H^1_0$ 且 $\Omega$ 有界（或宽度有限）才能用 Poincaré：$L^2$ 部分由梯度控制。对一般 $H^1$ 函数，$u\equiv1$ 使 $B(u,u)=0$ 而 $\|u\|_{H^1}>0$。

## 自查问题

1. 写出 $-\operatorname{div}(A\nabla u)+cu=f$、$u=g$ 的变分形式，说明为什么取 $H^1_0$ 作为检验函数空间。
2. 叙述 Lax–Milgram 定理并证明；说明哪一步用到了强制性，哪一步用到了连续性。
3. 证明 $c\ge0$ 时 $B$ 强制，写出 $\alpha$ 的表达式。
4. 对称情形为什么弱解等于泛函 $J$ 的极小值点？非对称情形呢？
5. Neumann 条件为什么是自然边界条件？在弱形式中如何处理 $A\nabla u\cdot\nu=g_N$？

（答案与解析见对应习题：`math/advanced-pde/weak-solutions#1` 等。）
