---
id: math/lie-groups/compact-groups
title: 紧李群及其表示
subject: math
course: 李群与李代数
courseSlug: lie-groups
order: 6
difficulty: 5
prerequisites: [math/lie-groups/representation-basics]
related: []
tags: [紧李群, 极大环面, Peter-Weyl, Weyl特征公式]
---

# 紧李群及其表示

## 定位

紧李群是李群理论中"最接近有限群"的部分：没有无穷远、有有限不变测度，因而可以在群上做平均、做傅里叶分析。紧性使得：每个有限维表示都可以酉化并完全可约，不可约表示的矩阵系数张成平方可积函数的正交分解（Peter–Weyl），所有不可约表示都有限维并由最高权分类（Weyl 特征公式与维数公式）。本节点把这些结论串起来，并说明它们如何同时推广有限群的傅里叶分析（Peter–Weyl）与复半单李代数的最高权理论（Borel–Weil）。典型例子是圆周 $S^1$（傅里叶级数）、$SU(2)$（$S^3$ 上的球谐函数）与 $SO(3)$。

## 知识清单

- 紧李群、Haar 测度；紧连通交换李群是环面 $T^r$
- 连通紧李群的结构：有限中心扩张 $T^r\times G_1\times\cdots\times G_s$，单连通紧单群列表
- 极大环面、共轭定理；每个元素共轭到极大环面中；Weyl 群 $W=N_G(T)/T$
- 积分公式：Weyl 积分公式、Weyl 分母
- 有限维表示的酉化与完全可约性；不可约表示都有限维
- 特征标与矩阵系数；Schur 正交关系；特征标是类函数空间的正交基
- Peter–Weyl 定理：$L^2(G)\cong\widehat\bigoplus_{\pi\in\widehat G}\operatorname{End}(V_\pi)$
- 不可约表示的参数化：dominant integral 最高权 $\lambda$（单连通时 $\lambda\in P^+$，一般取 $X^*(T)$ 中的 dominant integral 权）
- Weyl 特征公式、Weyl 维数公式；$SU(2)$ 的显式特征标
- Borel–Weil 定理（陈述）；Peter–Weyl 与有限群傅里叶分析的类比
- $\pi_1(G)$、$Z(G)$ 与格 $Q\subset X^*(T)\subset P$ 的关系

## 核心内容

### 1. 定义、Haar 测度与结构

**紧李群**是紧致光滑流形且群运算光滑的群。例子：有限群、环面 $T^r=(S^1)^r$、$O(n),SO(n),U(n),SU(n)$、紧辛群 $Sp(n)$（$n\times n$ 四元数酉矩阵）、例外紧群 $G_2,F_4,E_6,E_7,E_8$；离散群也是紧李群（有限时）。

紧群上存在唯一的左、右不变概率测度，即 **Haar 测度** $\mu$（Lebesgue 测度在圆周上的推广）。由于紧性，左右 Haar 测度相同（群是 unimodular 的），且对连续函数可做平均：$\int_G f(xg)\,dx=\int_G f(gx)\,dx=\int_G f(g)\,dg$，$\int_G1\,dg=1$。这是紧群表示论的一切"好性质"的来源。连通紧交换李群同构于某个环面 $T^r$；紧性把"单参数子群"变成了闭合的圆周。

结构上：连通紧李群 $G$ 的万有覆盖 $\widetilde G$ 是紧的且同构于
$$\widetilde G\cong T^r\times G_1\times\cdots\times G_s,$$
其中 $G_j$ 是单连通紧单群；$G\cong\widetilde G/\Gamma$，$\Gamma$ 是落在中心的有限子群。单连通紧单群与复单李代数的类型一一对应：
$$A_n:SU(n+1),\quad B_n:\operatorname{Spin}(2n+1),\quad C_n:Sp(n),\quad D_n:\operatorname{Spin}(2n),$$
以及例外的 $G_2,F_4,E_6,E_7,E_8$（维数 $14,52,78,133,248$）。$\operatorname{Spin}(n)\to SO(n)$ 是二重覆盖。

### 2. 极大环面与 Weyl 群

设 $G$ 连通紧。**极大环面** $T$ 是极大的连通交换紧子群，因此 $T\cong T^r$，$r$ 称为 $G$ 的秩。所有极大环面共轭；每个 $g\in G$ 都共轭到 $T$ 中某个元素（对 $SU(n)$ 就是酉矩阵可酉对角化）。故共轭类由 $T/W$ 参数化，其中
$$W:=N_G(T)/T$$
称为 **Weyl 群**，是有限群，它在 $T$ 上的作用由 $n$ 对 $T$ 的共轭给出，与复李代数的 Weyl 群一致。用乘法记号写 $T$ 的元素，$G$ 的根系 $R(G,T)$ 由伴随表示 $\operatorname{Ad}|_T$ 的非零权（特征）组成，是 $t=\operatorname{Lie}T$ 的对偶中的根系；单根、正根、Cartan 矩阵等均如前。

对紧连通半单 $G$ 有格链
$$Q\subset X^*(T)\subset P,$$
其中 $X^*(T)=\operatorname{Hom}(T,U(1))$ 是 $T$ 的特征格，$P$ 是权格，$Q$ 是根格。若 $G$ 单连通，则 $X^*(T)=P$；若 $G$ 半单伴随（中心平凡），则 $X^*(T)=Q$。于是单连通紧群的中心为 $P/Q$（有限群）；对半单 $G$ 还有 $\pi_1(G)\cong P/X^*(T)$，而对一般紧连通群中心为 $Z(G)\cong\operatorname{Hom}(X^*(T)/Q,U(1))$。例如 $SU(2)$：$P/Q\cong\mathbb Z/2$ 是中心，$\pi_1=0$；$SO(3)$：$X^*(T)=Q$，$\pi_1\cong\mathbb Z/2$，中心平凡。

**Weyl 积分公式**：对连续类函数 $f$（在共轭下不变），取 $G,T$ 上归一化的 Haar 概率测度，则
$$\int_G f(g)\,dg=\frac1{|W|}\int_T f(t)\,|\Delta(t)|^2\,dt,\qquad \Delta(t)=\prod_{\alpha>0}\bigl(t^{\alpha/2}-t^{-\alpha/2}\bigr),$$
这里 $t^\alpha$ 表示特征 $\alpha$ 在 $t$ 处的值；等价地 $|\Delta(t)|^2=\prod_{\alpha>0}|1-t^\alpha|^2$。乘积只取正根。这个公式将群上的积分降为秩维环面上的积分，是多变量 Fourier 分析中 Jacobian 的来源。

### 3. 表示：酉化、完全可约、有限维

紧性给出：设 $\pi:G\to GL(V)$ 是有限维连续表示，任取内积并在 $G$ 上平均，
$$(v,w)_G:=\int_G(\pi(g)v,\pi(g)w)\,dg,$$
它是 $G$-不变的。故有限维表示都可看成酉表示；于是任一不变子空间的正交补也不变，有限维表示**完全可约**。此外，紧群的每个不可约连续表示都是**有限维**的（Peter–Weyl 的推论；例如由矩阵系数的 Stone–Weierstrass 逼近可推出）。

**Schur 引理与正交关系**：不可约表示的自同态只有标量（复情形）。设 $\pi,\sigma$ 不可约酉表示，矩阵系数 $\pi_{ij}(g)$ 关于归一化 Haar 测度满足
$$\int_G\pi_{ij}(g)\,\overline{\sigma_{kl}(g)}\,dg=\delta_{\pi\sigma}\frac{\delta_{ik}\delta_{jl}}{\dim\pi}.$$
因此特征标 $\chi_\pi(g)=\operatorname{tr}\pi(g)$ 满足
$$\langle\chi_\pi,\chi_\sigma\rangle_{L^2(G)}=\delta_{\pi\sigma}.$$
特征标是类函数，且 $\{\chi_\pi\}_{\pi\in\widehat G}$ 构成 $L^2(G)$ 中类函数子空间 $L^2(G)^G$ 的一组正交基（$G$ 的不可约表示的同构类集合记 $\widehat G$）。

### 4. Peter–Weyl 定理

**定理（Peter–Weyl）**：设 $G$ 紧，$\widehat G$ 为不可约酉表示同构类全体。则
$$L^2(G)\cong\widehat\bigoplus_{\pi\in\widehat G}\operatorname{End}(V_\pi)$$
作为 $G\times G$（左、右正则作用）的酉表示；$\operatorname{End}(V_\pi)\cong V_\pi\otimes V_\pi^*$ 通过 $(g_1,g_2)\cdot A=\pi(g_1)A\pi(g_2)^{-1}$ 作用。等价地，全体矩阵系数 $\{\sqrt{d_\pi}\,\pi_{ij}\}$ 是 $L^2(G)$ 的标准正交基，且在 $C(G)$ 中稠密（Stone–Weierstrass）。在类函数上，Peter–Weyl 退化为 $\{\chi_\pi\}$ 是正交基；对中心函数 $f$ 有 $f=\sum_\pi \langle f,\chi_\pi\rangle\chi_\pi$。Plancherel 公式为 $\|f\|_2^2=\sum_\pi d_\pi\operatorname{tr}(\hat f(\pi)^*\hat f(\pi))$，其中 $\hat f(\pi)=\int_G f(g)\pi(g)^{-1}dg$。对有限群，这恰是有限群 Fourier 反演；对 $S^1$，它就是 Fourier 级数 $L^2(S^1)=\widehat\bigoplus_{n\in\mathbb Z}\mathbb C e^{2\pi in\theta}$。

由 Peter–Weyl，正则表示的每个不可约分量 $V_\pi$ 出现 $\dim V_\pi$ 次，且所有不可约表示自动有限维；这解释了为什么紧群的表示论是"离散的 Fourier 分析"。

### 5. 不可约表示的分类与 Weyl 特征公式

设 $G$ 连通紧，极大环面 $T$，根系如上。有限维不可约表示的分类与复半单李代数一致：
$$V_\lambda\ \longleftrightarrow\ \lambda\in X^*(T)\ \text{为 dominant integral},\quad\text{即 }\langle\lambda,\alpha_i^\vee\rangle\in\mathbb Z_{\ge0}\ \forall i,$$
其中 $\lambda$ 是相对 $T$ 的最高权；若 $G$ 单连通则 $X^*(T)=P$，故 $\lambda\in P^+$。最高权向量被 $\mathfrak n_+$（即正根空间）杀死，被 $T$ 按 $\lambda$ 作用，被 $\mathfrak n_-$ 生成全空间，与复系数 Lie 代数的分类完全平行；但这里得到的是紧群的整表示，而不仅是 $\mathfrak g$ 的有限维表示。

**Weyl 特征公式**：在 $T$ 上，特征标（特征）为
$$\chi_\lambda(t)=\frac{\sum_{w\in W}(-1)^{\ell(w)}\,t^{\,w(\lambda+\rho)}}{\sum_{w\in W}(-1)^{\ell(w)}\,t^{\,w\rho}},\qquad t\in T,$$
其中 $t^\mu$ 表示 $t$ 按权 $\mu$ 的特征值（对单连通 $G$ 即 $e^{i\mu(\theta)}$），$W$ 为有限 Weyl 群，$\ell(w)$ 为长度（最简反射分解中的反射个数），$\rho=\frac12\sum_{\alpha>0}\alpha$。分母是 **Weyl 分母**：$t^\rho\prod_{\alpha>0}(1-t^{-\alpha})=\sum_w(-1)^{\ell(w)}t^{w\rho}$；公式对正则元直接成立，对奇异元取极限。

**Weyl 维数公式**：令 $\lambda+\rho$ 与 $\rho$ 按同一内积配对，
$$\dim V_\lambda=\prod_{\alpha>0}\frac{\langle\lambda+\rho,\alpha\rangle}{\langle\rho,\alpha\rangle}.$$
等价地，它是分母与分子在 $t\to1$ 时的比值。$\lambda=0$ 时给出 $\dim=1$（平凡表示）。

例（$SU(2)$）：$T=\{\operatorname{diag}(e^{i\theta},e^{-i\theta})\}$，$W=\mathbb Z/2$，正根 $\alpha$ 在 $T$ 上取值 $e^{2i\theta}$，$\rho=\alpha/2$。对最高权 $\lambda=m\omega$（$m\in\mathbb Z_{\ge0}$，$\omega=\alpha/2$），Weyl 特征公式给出
$$\chi_m(\theta)=\frac{\sin((m+1)\theta)}{\sin\theta},$$
维数 $\dim V_m=m+1$；$V_m\cong\operatorname{Sym}^m(\mathbb C^2)$。$\theta\to0$ 时 $\chi_m\to m+1$，恰是维数；$\chi_m(\theta)$ 是 $\theta$ 的偶函数，它们构成类函数空间的一组正交基。对 $SU(3)$，有效最高权为 $a\omega_1+b\omega_2$（$a,b\ge0$），维数 $\frac12(a+1)(b+1)(a+b+2)$，标准表示对应 $(1,0)$，对偶对应 $(0,1)$，伴随表示对应 $(1,1)$。

### 6. 几何与结构补充

**Borel–Weil 定理**（陈述）：复化 $G_{\mathbb C}$ 及其 Borel 子群 $B$，旗流形 $G_{\mathbb C}/B\cong G/T$；对 dominant integral $\lambda$，在旗流形上构造线丛 $\mathcal L_\lambda$，则 $H^0(G_{\mathbb C}/B,\mathcal L_\lambda)\cong V_\lambda$ 是 $G$ 的不可约表示。这把紧群的表示实现为复几何对象上的全纯截面，也解释了 Weyl 特征公式与 Atiyah–Bott 局部化公式的联系。

**与李代数的关系**：连通紧群的有限维表示与复化李代数 $\mathfrak g_{\mathbb C}$ 的有限维表示一一对应（限制到 $\mathfrak g$ 及复线性延拓），因此上一节的最高权分类、Casimir 与完全可约性可直接借用；区别在于紧群多出一个"整格"条件：$V_\lambda$ 下落到 $G$（而不只是单连通覆盖）当且仅当 $\lambda$ 正好是 $T$ 的特征，即 $\lambda\in X^*(T)$。例如 $SO(3)$ 的表示必须是 $SU(2)$ 的偶最高权表示（$m$ 为偶数），因为 $SO(3)$ 的 $X^*(T)=Q$、$P/Q\cong\mathbb Z/2$。

## 关键推导与直觉

### 为什么紧群表示完全可约

任取 $GL(V)$ 的一个内积，定义 $(v,w)_G=\int_G(\pi(g)v,\pi(g)w)\,dg$。对固定的 $h\in G$，由 Haar 测度的右不变性（换元 $g\mapsto gh$）得 $(\pi(h)v,\pi(h)w)_G=(v,w)_G$，所以 $\pi$ 是酉的。若 $W\subset V$ 是 $\pi$-不变子空间，则 $W^\perp$ 也是 $\pi$-不变的（酉算子保持正交），于是 $V=W\oplus W^\perp$；对维数归纳立刻得到完全可约。这与有限群"平均"证明 Maschke 定理逐字相同：紧群的 Haar 测度就是有限群上"除以 $|G|$ 求和"的连续版本。对复半单李代数的 Weyl 酉技巧，本质上是把表示限制到紧实形式后做这件事。

### Weyl 分母为什么是交替和

Weyl 分母 $\Delta(t)=t^\rho\prod_{\alpha>0}(1-t^{-\alpha})$。每个 $s_i$ 把 $\rho$ 变成 $\rho-\alpha_i$，并置换其余正根，于是 $s_i(\Delta)=-\Delta$；故 $\Delta$ 在 $W$ 作用下按符号表示 $\chi_{\mathrm{sgn}}(w)=(-1)^{\ell(w)}$ 变换。另一方面 $f(t)=\sum_{w\in W}(-1)^{\ell(w)}t^{w\rho}$ 也按符号变换且与 $\Delta$ 有相同的最低权项 $t^\rho$，二者在有限群上恒等（这是 Weyl 分母恒等式）。由此，对任意 dominant integral $\lambda$，$\sum_w(-1)^{\ell(w)}t^{w(\lambda+\rho)}$ 也是交替函数，可被 $\Delta$ 整除；其商 $\chi_\lambda$ 就是不可约特征标。Weyl 维数公式则是令 $t=\exp(i\varepsilon H)$、$\varepsilon\to0$，用 $\sin x\sim x$ 展开分子分母所得。

### $SU(2)$ 的显式形式为什么是 $\sin((m+1)\theta)/\sin\theta$

$SU(2)$ 的最高权 $m$ 的不可约表示有维数 $m+1$，$T$ 上权重为 $m,m-2,\dots,-m$，故特征标按定义就是
$$\chi_m(\theta)=\sum_{k=0}^{m}e^{i(m-2k)\theta}=\frac{e^{i(m+1)\theta}-e^{-i(m+1)\theta}}{e^{i\theta}-e^{-i\theta}}=\frac{\sin((m+1)\theta)}{\sin\theta}.$$
这里用到等比数列求和；或者直接用 Weyl 特征公式：$W=\mathbb Z/2$ 作用为 $\theta\mapsto-\theta$，$\rho$ 对应的指数为 $1$，分子分母相减即可。当 $\theta\to0$，$\chi_m\to m+1=\dim V_m$；当 $m$ 为偶数时 $V_m$ 下落到 $SO(3)$：$-I\in SU(2)$ 在 $V_m$ 上作用为 $(-1)^m$，故 $m$ 为偶数时 $V_m$ 的核包含 $\{\pm I\}$，从而因子化为 $SO(3)=SU(2)/\{\pm I\}$ 的表示，对应整数自旋。

## 常见误区

- 误区：紧群的不可约表示可以是无限维的。 → 正解：紧群的每个不可约连续酉表示都有限维（Peter–Weyl），这是紧群与一般局部紧群（如 $\mathbb R$、$SL_2(\mathbb R)$ 有无限维不可约表示）的重大区别。紧致性 + Haar 平均是根本原因。
- 误区：$SO(3)$ 与 $SU(2)$ 有相同的不可约表示。 → 正解：它们只有相同的复化李代数 $\mathfrak{sl}_2$；$SU(2)$ 的 $V_m$ 对每个 $m\ge0$ 不可约，而 $V_m$ 下落到 $SO(3)$ 当且仅当 $m$ 为偶数（$-I$ 的作用为 $(-1)^m$），故 $SO(3)$ 的不可约表示对应偶数 $m$，如 $m=1$ 的标准表示不属于 $SO(3)$，$SO(3)$ 的标准三维表示对应 $m=2$。
- 误区：Peter–Weyl 说 $L^2(G)$ 等于矩阵系数张成的空间的有限维子空间。 → 正解：是 Hilbert 直和（完备化）$\widehat\bigoplus_\pi\operatorname{End}(V_\pi)$，无穷多个分量；对 $S^1$ 就是无穷 Fourier 级数。有限和构成稠密子空间而非全部。
- 误区：$\{\chi_\pi\}$ 是 $C(G)$ 的正交基或 $L^2(G)$ 的正交基。 → 正解：它们只是 $L^2(G)$ 中**类函数**空间的正交基；全空间 $L^2(G)$ 的基是全部矩阵系数 $\sqrt{d_\pi}\pi_{ij}$。Π 只在 $G$ 为交换群时二者才一致（此时不可约表示全是一维）。
- 误区：紧群的所有不可约表示都由单连通紧群的 dominant integral weights $P^+$ 分类。 → 正解：对一般连通紧群 $G$，下落到 $G$ 的是 $X^*(T)$ 中的 dominant integral 权；只有 $G$ 单连通（$X^*(T)=P$）才能用全部 $P^+$。$SO(3)$ 只允许 $m$ 偶数即为例。
- 误区：Weyl 特征公式对奇异环面元（落在某反射超平面上）不能使用。 → 正解：公式作为 $T$ 上的连续函数等式成立（或理解为取极限后成立），在奇异元处分子分母同为零，需用极限或等价多项式恒等式解释；这不影响其作为特征标的恒等关系。
- 误区：紧群的 Haar 测度可以随便选，或者左右不变测度可能不同。 → 正解：紧群 Haar 测度唯一（差常数倍）且左右不变；归一化后左右 Haar 测度相同。Weyl 积分公式中的常数 $1/|W|$ 依赖于把 $G,T$ 的 Haar 测度都归一化为概率测度。
- 误区：Weyl 积分公式对任意函数成立。 → 正解：它要求 $f$ 是类函数（共轭不变）；对一般 $f$，应先对 $f$ 在共轭类上平均再用公式，否则左侧是对 $G$ 的积分、右侧只对 $T$ 积分的等式不成立。

## 自查问题

1. 写出紧群 Haar 测度的性质，并说明紧性如何推出有限维表示可酉化、完全可约且不可约表示有限维。
2. 叙述 Peter–Weyl 定理；写出 Schur 正交关系与类函数子空间的正交基，并用 $S^1$ 与有限群说明它是 Fourier 分析的推广。
3. 设 $G$ 连通紧，$T$ 为极大环面。说明 $W=N_G(T)/T$ 有限、每个元素共轭到 $T$ 中；写出 Weyl 积分公式并解释 $|\Delta(t)|^2$ 的来源。
4. 陈述不可约表示的最高权参数化（含单连通与一般紧群的区别），写出 Weyl 特征公式与 Weyl 维数公式，并计算 $SU(2)$ 的 $\chi_m$ 与维数。
5. 解释为什么 $SO(3)$ 只有偶数 $m$ 的不可约表示；$SU(2)$ 与 $SO(3)$ 的表示论差异如何由 $X^*(T)$ 与 $P/Q$ 体现？
6. 对半单连通紧群，说明 $\pi_1(G)\cong P/X^*(T)$；对一般紧连通群说明 $Z(G)\cong\operatorname{Hom}(X^*(T)/Q,U(1))$，并在 $SU(2)$、$SO(3)$、$U(2)$ 上验证这些公式。

（答案与解析见对应习题：`math/lie-groups/compact-groups#1` 等。）
