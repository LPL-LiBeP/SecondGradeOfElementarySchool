---
id: math/advanced-pde/elliptic-regularity
title: 椭圆方程的正则性
subject: math
course: 偏微分方程 II
courseSlug: advanced-pde
order: 3
difficulty: 5
prerequisites: [math/advanced-pde/weak-solutions]
related: []
tags: [椭圆正则性, Schauder估计, 能量估计, Harnack不等式]
---

# 椭圆方程的正则性

## 定位

弱解的存在唯一性（Lax–Milgram、能量方法）之后，自然要问：这个弱解实际上有多光滑？本节点用 Schauder 估计与 Sobolev 提升回答内正则性，用 De Giorgi–Nash–Moser 理论与 Harnack 不等式处理仅可测系数。它是抛物正则性、非线性方程先验估计与病态系数反例的共同基础。

## 知识清单

- 散度型一致椭圆算子与弱解的正则性提法
- Hölder 空间 $C^{k,\alpha}$ 与 Hölder 半范数
- 内 Schauder 估计（$C^{2,\alpha}$ 与高阶版本）
- 冻结系数法、差商法与插值
- Sobolev 正则性：$L^2$ 右端得到 $H^2$，逐步提升到 $H^k$
- 边界正则性与边界数据的作用
- 可测系数下的 De Giorgi–Nash–Moser 定理
- Harnack 不等式与强最大值原理
- 非散度型方程与 Calderón–Zygmund 理论
- 反例与正则性假设的尖锐性

## 核心内容

### 1. 模型问题与正则性提法

设 $\Omega\subset\mathbb R^n$ 为有界区域，$L$ 为散度型一致椭圆算子
$$
Lu=-\partial_j\big(a^{ij}(x)\partial_i u\big)+c(x)u=f,
$$
其中 $a^{ij}=a^{ji}$，且存在 $\lambda,\Lambda>0$ 使
$$
\lambda|\xi|^2\le a^{ij}(x)\xi_i\xi_j\le\Lambda|\xi|^2 .
$$
弱解 $u\in H^1(\Omega)$ 满足变分等式
$$
B(u,\varphi):=\int_\Omega\big(a^{ij}\partial_i u\,\partial_j\varphi+c u\varphi\big)=\int_\Omega f\varphi
\qquad(\forall\varphi\in H^1_0(\Omega)).
$$
正则性问题：给定 $a^{ij},c,f$ 的正则性，$u$ 能否在内部（或到边界）属于更高阶的空间？直观上，椭圆性让算子"损失二阶可导"，因此右端每多一阶正则性，解可多二阶；而系数的正则性同样参与其中，不能只看 $f$。

### 2. Hölder 空间

对 $k\in\mathbb Z_{\ge0}$、$0<\alpha<1$，定义
$$
[u]_{C^{k,\alpha}(\Omega)}=\sup_{x\neq y\in\Omega}\frac{|D^\beta u(x)-D^\beta u(y)|}{|x-y|^\alpha}
\quad(|\beta|=k),
$$
并令 $\|u\|_{C^{k,\alpha}}=\sum_{|\beta|\le k}\|D^\beta u\|_{C^0}+[u]_{C^{k,\alpha}}$。分子分母同尺度起变化说明 $1/|x-y|^\alpha$ 是无量纲的，因此指数 $\alpha$ 不能随意提高到 $1$（否则成为 Lipschitz 类）。

### 3. 内 Schauder 估计

**Schauder 估计（k=0 情形）**：设 $a^{ij},c,f\in C^{0,\alpha}(\Omega)$，$u$ 为弱解，则 $u\in C^{2,\alpha}_{\mathrm{loc}}(\Omega)$，且对任意 $U\Subset\Omega$ 有
$$
\|u\|_{C^{2,\alpha}(U)}\le C\Big(\|u\|_{C^0(\Omega)}+\|f\|_{C^{0,\alpha}(\Omega)}\Big),
$$
其中 $C=C(n,\lambda,\Lambda,\alpha,\|a\|_{C^{0,\alpha}},\|c\|_{C^{0,\alpha}},\operatorname{dist}(U,\partial\Omega))$。**高阶版本**：若 $a^{ij},c,f\in C^{k,\alpha}(\Omega)$，则 $u\in C^{k+2,\alpha}_{\mathrm{loc}}(\Omega)$，且有相应估计
$$
\|u\|_{C^{k+2,\alpha}(U)}\le C_k\Big(\|u\|_{C^0(\Omega)}+\|f\|_{C^{k,\alpha}(\Omega)}\Big).
$$
这里 $C^0$ 界可用 Moser 的 $L^\infty$ 估计替代；若 $c\ge0$，可直接由能量估计与嵌入得到。证明要点：先对常系数模型 $a^{ij}\partial_{ij}v=f$ 用 Newton 势的位势估计得到 $C^{2,\alpha}$ 估计（奇异积分核 $|x|^{-n}$ 与 Hölder 函数的卷积），再对一般系数冻结在一点，把 $(L_x-L_{x_0})u$ 当作小扰动，用插值/压缩映射把 $C^{2,\alpha}$ 控制迭代出来，最后对 $k$ 用归纳（每一轮把"系数与右端多一阶 Hölder 正则"换"解多两阶"）。

### 4. Sobolev 提升与差商法

若 $a^{ij}$ 光滑（或 Lipschitz，即 $a^{ij}\in W^{1,\infty}$）、$c$ 有界、$f\in L^2$，则弱解 $u\in H^2_{\mathrm{loc}}$，并满足
$$
\|u\|_{H^2(U)}\le C\Big(\|f\|_{L^2(\Omega)}+\|u\|_{L^2(\Omega)}\Big).
$$
证明用 **Nirenberg 差商法**：取截断 $\eta\in C_c^\infty(\Omega)$ 与双向差商 $D_h^k$、$D_{-h}^k$。把 $D_{-h}^k(\eta^2D_h^k u)$ 代入变分等式，利用系数平移的对称性，椭圆性项给出 $\|D_h^k\nabla u\|_{L^2}$ 的控制，低阶项与交换子由能量估计控制，令 $h\to0$ 即得 $D^2u\in L^2$。由此还可走 Sobolev 嵌入 $H^2\hookrightarrow C^{0,\gamma}$（$\gamma<\min(1,2-n/2)$）与**自举（bootstrap）**：若 $f\in H^k$，逐次提升到 $H^{k+2}$；若 $a^{ij}\in C^\infty$、$f\in C^\infty$，则 $u\in C^\infty_{\mathrm{loc}}(\Omega)$。注意差商法退到 $H^2$；要得到 $C^{2,\alpha}$ 仍须用 Schauder 的位势论证，两者不是简单的包含关系。

### 5. 边界正则性

对 Dirichlet 问题（例如 $u=0$ 于 $\partial\Omega$），若 $\partial\Omega\in C^{2,\alpha}$、$a^{ij},c,f\in C^{0,\alpha}(\bar\Omega)$，则 $u\in C^{2,\alpha}(\bar\Omega)$。类似地，若 $\partial\Omega\in C^{k+2,\alpha}$ 且数据相应正则，则 $u\in C^{k+2,\alpha}(\bar\Omega)$。边界的作用不可忽略：即使 $f,\Omega$ 光滑，内部正则性也不能自动升级为边界正则性（若不假设边界光滑）；边界数据还必须满足相容性条件。另一方面，分片光滑区域上的角点（如 Lipschitz 多边形）处解可出现奇性（如 $r^{\pi/\theta}\sin(\pi\theta/\alpha)$ 型角点奇异），这解释了为何要求 $\partial\Omega$ 光滑。

### 6. 可测系数：De Giorgi–Nash–Moser

若 $a^{ij}$ 仅可测、有界且一致椭圆（无任何连续性假设），那么弱解不再能期望 $C^1$ 或 $H^2$；但仍有：
- **De Giorgi–Nash–Moser 定理**：存在 $\alpha=\alpha(n,\lambda,\Lambda)\in(0,1)$，使弱解 $u\in C^{0,\alpha}_{\mathrm{loc}}(\Omega)$。
- **Harnack 不等式**：若 $u\ge0$ 为 $Lu=0$ 在 $B_{2R}$ 上的非负弱解，则
  $$
  \sup_{B_R}u\le C\inf_{B_R}u,
  $$
  $C$ 仅依赖 $n,\lambda,\Lambda$（及 $R$、低阶项适当条件）。
- 由此推出**强最大值原理**：非负解若在内部一点为零，则恒为零；也可得 $L^\infty$ 先验估计。

证明用 Moser 迭代：取检验函数 $\varphi=u|u|^{p-2}$、$\varphi=u_+^{\beta}$ 等，得到逆 Hölder 估计与 $L^p$ 范数控制；De Giorgi 用截断 $u_k=\max(u-k,0)$ 证明振荡衰减，从而 Hölder 连续性。指数 $\alpha$ 是"最优"的，一般不显式。

### 7. 非散度型方程

若方程为 $a^{ij}D_{ij}u=f$（不写成散度形式），则方程本身"看到"二阶导数。经典 Calderón–Zygmund 理论断言：常系数（或一致连续/VMO 系数）下，$f\in L^p$ 推出 $D^2u\in L^p$（$1<p<\infty$）；但 $p=1$ 或 $p=\infty$ 一般不成立，需要 $f\in C^\alpha$ 才有 $D^2u\in C^\alpha$。这解释了 Schauder 类与 $L^p$ 类是两套不同的工具。Verzini 等近年推广到 VMO 系数；系数正则性假设仍可再弱化。

正则性的提升是层层递进的：能量法先给出 $u\in H^1$；若 $f\in L^2$ 且系数适当光滑，差商法把解提升到 $u\in H^2$；若 $f$ 与系数都属于 $C^{0,\alpha}$，Schauder 估计进一步给出 $u\in C^{2,\alpha}$。每一步都需要前一层的正则性作为输入，并且估计中的常数只依赖区域的几何、椭圆常数与系数界，而不依赖具体解。这种"先弱解、再正则"的自举（bootstrap）结构，也是非线性椭圆问题中获得古典解的典型路径。

## 关键推导与直觉

**差商法的机制**：方程只控制"二阶导数的散度"。若把解沿 $h$ 方向平移再与自身相减并除以 $h$，就得到导数的近似；散度型算子作用在差商上时，系数平移会多出交换子项。把带截断的差商作为检验函数，椭圆性给出
$$
\lambda\|D_h\nabla u\|_{L^2(B)}^2\le C\big(\|f\|_{L^2}^2+\|u\|_{L^2}^2\big)+O(h),
$$
令 $h\to0$ 即得 $\nabla u$ 有额外一阶导数，即 $D^2u\in L^2$。重复这个过程每次提升两阶，这正是"椭圆增益 2"的严格含义。

**Schauder 的冻结系数直觉**：在一点附近把 $a^{ij}(x)$ 换成 $a^{ij}(x_0)$，常系数模型的 $C^{2,\alpha}$ 估计告诉我们"解的 $C^{2,\alpha}$ 范数由 $f$ 与解本身的 $C^0$ 控制"。差 $(L_x-L_{x_0})u$ 含 $a^{ij}(x)-a^{ij}(x_0)$ 因子，若系数连续且 $u$ 已有 $C^{2,\alpha}$ 估计，则这个差相当于 $f$ 的小扰动；把"粗估计的 $C^{2,\alpha}$ 范数"代入再压缩/迭代，即可把系数连续性全部吃掉，最终得到不依赖系数连续模的 Schauder 估计。

**Harnack 不等式的几何直觉**：非负解在球内能任意小，就不能在子球内突然变大，因为椭圆方程不允许"无源头的尖峰"；这与调和函数的平均值性质一致。它不要求解可微，却给出了定量的一致控制，是 De Giorgi 理论中最具威力的结论。

## 常见误区

- **误区：弱解自动光滑。** → 正解：需要系数与右端的正则性；$a^{ij}$ 仅可测时只能保证 $C^{0,\alpha}_{\mathrm{loc}}$，不能保证 $C^1$。即使系数连续，高维下 $H^2$ 也未必成立。
- **误区：内正则性与边界正则性一样强。** → 正解：内部只需局部假设，边界还要求 $\partial\Omega$ 光滑（如 $C^{2,\alpha}$）及边界相容性；角点处会出现奇性。
- **误区：Schauder 估计就是 $H^2$ 估计的 Hölder 版本。** → 正解：两者假设与结论都不同：前者控制 $C^{2,\alpha}$ 范数（需系数 $C^{0,\alpha}$），后者控制 $H^2$ 范数（需 $f\in L^2$，系数 Lipschitz）。不能互相替代。
- **误区：De Giorgi 估计或 Harnack 不等式对任意变号解成立。** → 正解：Harnack 只对**非负**解成立，且常数依赖算子与区域；"解本身有界"也要靠最大值原理等额外条件。
- **误区：Schauder 估计中 $C^0$ 项可以去掉。** → 正解：一般不能；解可加上任意调和函数而不改变 $f$，必须用 $u$ 的低阶范数来归一化估计（或因 $c\ge0$ 用最大值原理控制）。
- **误区：$p=\infty$ 的 Calderón–Zygmund 估计也成立。** → 正解：$L^\infty$ 端点不成立，需要 $C^\alpha$ 之类的正则性；这正是 Schauder 估计存在的理由之一。

## 自查问题

1. 若 $f,a^{ij}\in C^{k,\alpha}$，为什么解只能保证 $C^{k+2,\alpha}$ 而不是 $C^{k+3,\alpha}$？椭圆增益 2 体现在哪里？（对应习题 1、2）
2. 差商法如何从方程推出 $u\in H^2_{\mathrm{loc}}$？截断与系数平移各自起什么作用？（对应习题 3、4）
3. De Giorgi–Nash–Moser 定理对系数只要求什么？为什么此时不能期望 $C^1$？（对应习题 5、6）
4. Harnack 不等式的常数依赖哪些量？它为什么蕴含强最大值原理？（对应习题 6）
5. 边界正则性为何需要 $\partial\Omega$ 的正则性？角点处会出现什么问题？（对应习题 7、8）
