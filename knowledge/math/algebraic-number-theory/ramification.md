---
id: math/algebraic-number-theory/ramification
title: 判别式与分歧
subject: math
course: 代数数论
courseSlug: algebraic-number-theory
order: 3
difficulty: 5
prerequisites: [math/algebraic-number-theory/dedekind-domains]
related: []
tags: [判别式, 分歧, 惯性群, 分歧指数]
---

# 判别式与分歧

## 定位

素数在扩域中可以保持素、分裂成多个素因子，或"黏连"成带重数的因子，最后一种情形称为分歧。分歧是数域算术最微妙的部分：它决定哪些素数"退化"，也控制不同理想、判别式与局部域理论。本节点先给出分歧的判别式判据，再引入不同理想（different），然后在 Galois 情形下用分解群与惯性群精细描述分歧的结构，最后用 Dedekind–Kummer、Eisenstein 多项式与二次域公式把理论落到计算。

## 知识清单

- 分歧指数 $e_i$；$p$ 分歧的定义
- 判别式判据：$p$ 在 $K$ 中分歧 $\iff p\mid d_K$
- 不同理想 $\mathfrak D_{K/\mathbb{Q}}$、逆不同与 $d_K=N(\mathfrak D)$
- 单生成情形 $\mathfrak D=(f'(\alpha))$ 与多项式判别式的关系
- Dedekind 判别法及"指数整除"时的陷阱
- 判别式的塔公式
- Galois 扩张中的分解群 $D$、惯性群 $I$、Frobenius 与 $e,f,g$
- 二次域的显式分裂/分歧判据（Kronecker 符号）
- Eisenstein 多项式、Newton 多边形与完全分歧
- 驯分歧与野分歧；局部不同指数 $v_{\mathfrak p}(\mathfrak D)\ge e-1$

## 核心内容

### 分歧与判别式判据

设 $p\mathcal{O}_K=\prod_{i=1}^{g}\mathfrak p_i^{e_i}$。若某个 $e_i>1$，称 $p$ 在 $K$ 中**分歧**（ramified）；否则称 $p$ 不分歧。基本定理是：

$$\boxed{\ p\text{ 在 }K\text{ 中分歧}\iff p\mid d_K\ }$$

其中 $d_K$ 是字段判别式。证明的关键是把迹配对模 $p$：$p\nmid d_K$ 等价于 $\operatorname{Tr}(xy)$ 在 $\mathcal{O}_K/p\mathcal{O}_K$ 上仍非退化；而 $\mathcal{O}_K/p\mathcal{O}_K$ 由各 $\mathcal{O}_K/\mathfrak p_i^{e_i}$ 直积构成。当 $e_i>1$ 时这些局部因子含非零幂零元，迹配对退化；反之所有 $e_i=1$ 时，$\mathcal{O}_K/p\mathcal{O}_K$ 是有限域的乘积，迹配对非退化。因此"判别式被 $p$ 整除"精确对应"某个 $e_i>1$"。

由于 $\operatorname{disc}(f_\alpha)=[\mathcal{O}_K:\mathbb{Z}[\alpha]]^2d_K$，若 $p\mid\operatorname{disc}(f_\alpha)$ 但 $p\nmid[\mathcal{O}_K:\mathbb{Z}[\alpha]]$，则 $p$ 确实分歧；若 $p$ 整除指数，则多项式判别式可能"多出"因子，不能直接判断分歧。典型陷阱是 $\mathbb{Q}(\sqrt5)$ 与 $p=2$：$x^2-5\bmod2=(x-1)^2$ 看似发分歧，但 $d_K=5$，故 $2$ 不分歧，实际上 $2$ 惰性。

### 不同理想

$\mathcal{O}_K$ 的**逆不同**（inverse different）定义为
$$\mathfrak D_{K/\mathbb{Q}}^{-1}=\{x\in K:\operatorname{Tr}_{K/\mathbb{Q}}(x\,\mathcal{O}_K)\subseteq\mathbb{Z}\}.$$
它是包含 $\mathcal{O}_K$ 的分式理想；其逆
$$\mathfrak D_{K/\mathbb{Q}}=(\mathfrak D_{K/\mathbb{Q}}^{-1})^{-1}$$
是 $\mathcal{O}_K$ 的整理想，称为 **different**（不同理想）。由迹配对与判别式的定义可得
$$d_K=N_{K/\mathbb{Q}}(\mathfrak D_{K/\mathbb{Q}}).$$

当 $K=\mathbb{Q}(\alpha)$ 且 $\mathcal{O}_K=\mathbb{Z}[\alpha]$ 时，
$$\mathfrak D_{K/\mathbb{Q}}=(f_\alpha'(\alpha)),\qquad d_K=\operatorname{disc}(f_\alpha).$$
此时不同理想由极小多项式的导数生成，这也解释了判别式与"导数"之间的联系方式。

在素理想 $\mathfrak p$ 处记 $v_{\mathfrak p}(\mathfrak D)$ 为不同指数，则一般有
$$v_{\mathfrak p}(\mathfrak D)\ge e_{\mathfrak p}-1,$$
等号成立当且仅当 $\mathfrak p$ 是**驯分歧**的（tame），即 $p\nmid e_{\mathfrak p}$；若 $p\mid e_{\mathfrak p}$ 则称为**野分歧**（wild）。驯分歧时不同指数只由分歧指数决定；野分歧会额外增加，这是局部域理论中更精细结构（高阶分歧群）出现的原因。

### Dedekind 判别法与指数

若 $\mathcal{O}_K=\mathbb{Z}[\theta]$，Dedekind–Kummer 定理直接把 $f_\theta$ 模 $p$ 的分解翻译为 $p$ 的素分解，其结论对 $p\nmid[\mathcal{O}_K:\mathbb{Z}[\theta]]$ 有效。当 $p$ 整除指数时，模 $p$ 的重因子可能来自整基"不够大，而非真正的分歧"，需要使用 Dedekind 判别法：写 $\bar f=\prod\bar g_i^{e_i}$，取首一提升 $g_i$，并考察 $\bar h=\prod\bar g_i^{e_i-1}$ 与 $(\bar f-\prod g_i^{e_i})/p\bmod p$ 的公因子；公因子的结构给出修正后的 $e_i,f_i$ 与指数信息。掌握这个修正的动机是：$\mathbb{Z}[\theta]$ 与 $\mathcal{O}_K$ 之间的商有 $p$-挠，它会在模 $p$ 上制造虚假的重根。

### 判别式的塔公式

对有限扩张塔 $\mathbb{Q}\subseteq K\subseteq L$，不同理想满足传递公式
$$\mathfrak D_{L/\mathbb{Q}}=\mathfrak D_{K/\mathbb{Q}}\mathcal{O}_L\cdot\mathfrak D_{L/K},$$
从而判别式满足
$$d_L=d_K^{[L:K]}\,N_{K/\mathbb{Q}}\bigl(N_{L/K}(\mathfrak D_{L/K})\bigr).$$
写作相对判别式 $\mathfrak d_{L/K}=N_{L/K}(\mathfrak D_{L/K})$，即 $d_L=d_K^{[L:K]}N_{K/\mathbb{Q}}(\mathfrak d_{L/K})$。这个公式的直觉是：$L/\mathbb{Q}$ 的分歧由"$K/\mathbb{Q}$ 的分歧（拉回 $L$）"加上"$L/K$ 的相对分歧"共同贡献；若 $L/K$ 不分歧，则 $d_L=d_K^{[L:K]}$。

### Galois 情形：分解群与惯性群

设 $L/K$ 为有限 Galois 扩张，$G=\operatorname{Gal}(L/K)$，$\mathfrak P$ 是 $L$ 中位于 $\mathfrak p$ 之上的素理想。

- **分解群** $D_{\mathfrak P}=\{\sigma\in G:\sigma(\mathfrak P)=\mathfrak P\}$；
- **惯性群** $I_{\mathfrak P}=\{\sigma\in D_{\mathfrak P}:\sigma(x)\equiv x\pmod{\mathfrak P}\ \forall x\in\mathcal{O}_L\}$。

有正合列
$$1\to I_{\mathfrak P}\to D_{\mathfrak P}\to\operatorname{Gal}(\kappa(\mathfrak P)/\kappa(\mathfrak p))\to1,$$
其中 $\kappa$ 为剩余域。于是
$$e_{\mathfrak P}=|I_{\mathfrak P}|,\qquad f_{\mathfrak P}=|D_{\mathfrak P}|/|I_{\mathfrak P}|,\qquad g=\frac{|G|}{ef}.$$
对 $K=\mathbb{Q}$，$|G|=n$。若 $p$ 不分歧（$I=1$），则 $D_{\mathfrak P}\cong\operatorname{Gal}(\kappa(\mathfrak P)/\mathbb{F}_p)$ 是循环群，由 **Frobenius 元** $\operatorname{Frob}_p$ 生成，作用为 $x\mapsto x^p$。此时：

- $p$ 完全分裂 $\iff \operatorname{Frob}_p=1$（即 $f=1$，$D=1$）；
- $p$ 惰性 $\iff \operatorname{Frob}_p$ 生成整个 $G$（$D=G$，$f=n$）；
- 中间情况由 Frobenius 的阶数与生成的循环子群描述。

存在分歧时，$I\ne1$ 记录"黏连"的部分，$D/I$ 仍由 Frobenius 控制剩余域的作用。Chebotarev 密度定理进一步说：$G$ 的每个共轭类都对应无穷多不分歧素数；这是把群论信息翻译为素数分布的桥梁。

### 二次域的显式判据

设 $K=\mathbb{Q}(\sqrt d)$，$D=d_K$ 为基本判别式，$\chi_D(p)=\bigl(\frac{D}{p}\bigr)$（Kronecker 符号，$p\mid D$ 时取 $0$）。则对素数 $p$：

- $p\mid D$：$p$ 在 $K$ 中分歧；
- $p\nmid D$ 且 $\chi_D(p)=1$：$p$ 分裂；
- $p\nmid D$ 且 $\chi_D(p)=-1$：$p$ 惰性。

例如 $K=\mathbb{Q}(\sqrt5)$，$D=5$：$p=2$ 时 $\bigl(\frac52\bigr)=-1$，$2$ 惰性；$p=11$ 时 $\bigl(\frac5{11}\bigr)=\bigl(\frac{11}5\bigr)=\bigl(\frac15\bigr)=1$，$11$ 分裂。又如 $K=\mathbb{Q}(i)$，$D=-4$：$2$ 分歧，$p\equiv1\pmod4$ 分裂，$p\equiv3\pmod4$ 惰性。这些判据也可由 Dedekind–Kummer 与二次互反律直接验证。

### Eisenstein 多项式与完全分歧

设 $f\in\mathbb{Z}_p[x]$ 是 $p$-Eisenstein 多项式：$f\equiv x^n\pmod p$，所有 $i<n$ 的系数被 $p$ 整除，常数项不被 $p^2$ 整除。则 $f$ 不可约，且 $K_f=\mathbb{Q}_p(\alpha)$ 中 $p$ 完全分歧：$e=n,f=1$。从 Newton 多边形看，$f$ 的 Newton 多边形只有从 $(0,1)$ 到 $(n,0)$ 的一条线段，所有根的 $p$-进赋值都是 $1/n$，故 $v_{\mathfrak P}(p)=n$，即 $e=n$。典型例子是 $x^2-2$（$p=2$）、$x^3-3$（$p=3$）以及 $\Phi_p(x+1)$ 在 $p$ 处（如 $p=3$ 时为 $x^2+3x+3$）。注意 $\Phi_p(x)$ 本身在 $p$ 处不是 Eisenstein 多项式（常数项为 $1$），需先作平移。以 $K=\mathbb{Q}(\zeta_p)$ 为例，把生成元改取 $\zeta_p-1$ 后 $\Phi_p(x+1)$ 是 $p$-Eisenstein 多项式，故 $p$ 完全分歧、$e=p-1$；而 $d_K=(-1)^{(p-1)/2}p^{p-2}$ 只含素因子 $p$，正好与"只有 $p$ 分歧"的判别式判据吻合，这也从另一侧验证了分歧与判别式之间的对应。

## 关键推导与直觉

**1. 判别式为何能判定分歧。** $d_K$ 是整数基下迹配对矩阵的行列式；$p\nmid d_K$ 意味着迹配对模 $p$ 仍非退化，这等价于 $\mathcal{O}_K/p\mathcal{O}_K$ 是有限域的直积（每个局部因子约化为域），即所有 $e_i=1$。若 $e_i>1$，局部环 $\mathcal{O}_K/\mathfrak p_i^{e_i}$ 含幂零元，迹配对必退化，故 $p\mid d_K$。这条推理把"行列式是否被 $p$ 整除"变成了"商环是否约化"的局部性质。

**2. 不同指数与判别式的关系。** 逆不同的定义是最"对偶"的写法：$\operatorname{Tr}(x\mathcal{O}_K)\subseteq\mathbb{Z}$。取对偶的再对偶得到整理想 $\mathfrak D$，其范数为 $d_K$。在单生成情形，$\mathcal{O}_K$ 的迹对偶恰好由 $\frac1{f'(\alpha)}\mathcal{O}_K$ 给出，因此 $\mathfrak D=(f'(\alpha))$，范数就是 $|N(f'(\alpha))|=\operatorname{disc}(f)$。若 $\mathcal{O}_K$ 不是单生成，$\mathfrak D$ 仍存在，但无法仅由多项式导数读出。

**3. Frobenius 的算术意义。** 取不分歧素数 $\mathfrak p$，Frobenius 在剩余域上做 $x\mapsto x^p$。它把"分解类型"压缩成 $G$ 中一个元素的阶：阶为 $1$ 即完全分裂，阶为 $f$ 给出残差次数，而 $D$ 的大小决定 $g$。因为 $D/I$ 总是循环，Galois 扩张中的惰性部分可以按剩余域的次数逐层读取，这也是 Chebotarev 定理的出发点。

## 常见误区

- **误区：$p\mid\operatorname{disc}(f_\alpha)$ 就一定在 $K$ 中分歧。** → 正解：还要看 $p$ 是否整除 $[\mathcal{O}_K:\mathbb{Z}[\alpha]]$；若整除，可能是整基指数带来的虚假重根。$\mathbb{Q}(\sqrt5)$ 与 $p=2$ 是标准反例。
- **误区：不同理想与判别式是同一个东西。** → 正解：$\mathfrak D$ 是 $\mathcal{O}_K$ 的理想，判别式是它的范数 $d_K=N(\mathfrak D)$；把前者与数混淆会丢失局部信息（不同指数）。
- **误区：惯性群等于分解群。** → 正解：$I\subseteq D$，商 $D/I$ 是剩余域 Galois 群，循环；$|D|=ef$、$|I|=e$。只有在完全分歧时 $D=I$。
- **误区：所有分歧都是驯分歧。** → 正解：$p\mid e_{\mathfrak p}$ 时是野分歧，例如 $\mathbb{Q}_p(\zeta_{p^2})/\mathbb{Q}_p$ 的 $e=p(p-1)$ 被 $p$ 整除；此时不同指数严格大于 $e-1$。
- **误区：$p$ 分歧 iff 某个 $p$ 阶子群存在。** → 正解：判别 $p$ 分歧看的是 $e_i>1$（等价于 $p\mid d_K$），与 $G$ 中元素阶数没有直接等同关系；但对 Galois 扩张，$p$ 分歧 iff 惯性群 $I\ne1$。

## 自查问题

1. 为什么 $p$ 分歧当且仅当 $p\mid d_K$？迹配对在其中做了什么？（习题 #2）
2. 逆不同的定义为什么写成 $\operatorname{Tr}(x\mathcal{O}_K)\subseteq\mathbb{Z}$？它与 $\mathfrak D=(f'(\alpha))$ 如何对上？（习题 #4）
3. 塔公式 $d_L=d_K^{[L:K]}N_{K/\mathbb{Q}}(\mathfrak d_{L/K})$ 中两个因子分别对应什么分歧？（习题 #5）
4. 在 Galois 扩张中，$e,f,g$ 与分解群、惯性群的大小如何换算？Frobenius 的阶有何意义？（习题 #6）
5. 什么时候 $p$ 在 $\mathbb{Q}(\sqrt d)$ 中分裂、惰性、分歧？请用 Kronecker 符号统一表述。（习题 #7）
