---
id: math/algebraic-number-theory/minkowski-geometry
title: Minkowski 理论、类群与单位群
subject: math
course: 代数数论
courseSlug: algebraic-number-theory
order: 4
difficulty: 5
prerequisites: [math/algebraic-number-theory/number-fields, math/algebraic-number-theory/dedekind-domains]
related: []
tags: [Minkowski界, 类数, 单位群, Dirichlet单位定理]
---

# Minkowski 理论、类群与单位群

## 定位

理想类群 $\operatorname{Cl}(K)$ 的有限性、单位群 $\mathcal{O}_K^\times$ 的结构，是代数数论两大基本结论。它们都不能只靠代数推导，而要把 $K$ 经嵌入放进欧氏空间，用格与凸体做几何论证——这就是 Minkowski 理论。本节先用 Minkowski 凸体定理给出类群的 Minkowski 界，从而证明类数有限并给出计算类群的算法；再用对数嵌入证明 Dirichlet 单位定理并定义正则子（regulator）；最后把两者与下节的解析类数公式对接。

## 知识清单

- Minkowski 嵌入 $\sigma:K\hookrightarrow\mathbb{R}^{r_1}\times\mathbb{C}^{r_2}$ 与格
- 理想格的协体积 $2^{-r_2}N(\mathfrak a)\sqrt{|d_K|}$
- Minkowski 凸体定理
- Minkowski 界 $M_K=\left(\frac{4}{\pi}\right)^{r_2}\frac{n!}{n^n}\sqrt{|d_K|}$
- 类群有限性；每个理想类含范数 $\le M_K$ 的整理想
- 判别式下界 $|d_K|\ge\left(\frac{\pi}{4}\right)^{2r_2}\frac{n^{2n}}{(n!)^2}$ 及其推论
- 单位群 $\mathcal{O}_K^\times$ 的结构、Dirichlet 单位定理、秩 $r_1+r_2-1$
- 单位根群 $\mu_K$、正则子 $R_K$；类数公式中 $hR$ 的乘积
- 例子：$\mathbb{Q}(\sqrt{-5})$、$\mathbb{Q}(\sqrt{-1})$、$\mathbb{Q}(\sqrt2)$、$\mathbb{Q}(\sqrt5)$

## 核心内容

### Minkowski 嵌入与格

对每个实嵌入取坐标，对每个复嵌入对取一个代表并视为复坐标，得到
$$\sigma:K\longrightarrow\mathbb{R}^{r_1}\times\mathbb{C}^{r_2}\cong\mathbb{R}^n,\qquad x\longmapsto\bigl(\sigma_1(x),\dots,\sigma_{r_1}(x),\tau_1(x),\dots,\tau_{r_2}(x)\bigr).$$
这里 $\mathbb{C}$ 上的体积按 $2\,dx\,dy$ 计算（每个复坐标占两个实维度）。$\sigma$ 是加群同构，把 $\mathcal{O}_K$ 的整数基送成 $\mathbb{R}^n$ 中的格。

设 $\mathfrak a$ 为非零整理想，则 $\sigma(\mathfrak a)$ 也是格。其协体积为
$$\operatorname{covol}\bigl(\sigma(\mathfrak a)\bigr)=2^{-r_2}N(\mathfrak a)\sqrt{|d_K|}.$$
当 $\mathfrak a=\mathcal{O}_K$ 时得 $2^{-r_2}\sqrt{|d_K|}$，与"判别式是体积平方"的直觉一致；一般理想按指数 $N(\mathfrak a)$ 放大。这个公式是把"理想范数"翻译成"格密度"的桥梁。

### 凸体定理

**Minkowski 凸体定理**：设 $\Lambda\subset\mathbb{R}^n$ 为格，$X\subset\mathbb{R}^n$ 为关于原点中心对称的可测凸集。若
$$\operatorname{vol}(X)>2^n\det(\Lambda),$$
则 $X$ 含非零格点。证明用 Blichfeldt 的思想：把 $X/2$ 平移到基本区域中，由体积大于 $\det(\Lambda)$ 得两点重合，其差即为非零格点，并由凸性与对称性落入 $X$。

这个定理是"体积足够大就能装下格点"的精确化，后续所有界的常数都来自对所取凸体体积的计算。

### 类群有限性与 Minkowski 界

**Minkowski 界**：每个理想类 $c\in\operatorname{Cl}(K)$ 都含有一个整理想 $\mathfrak b$，满足
$$N(\mathfrak b)\le M_K:=\left(\frac{4}{\pi}\right)^{r_2}\frac{n!}{n^n}\sqrt{|d_K|}.$$
证明要点：取整理想 $\mathfrak a$ 代表 $c^{-1}$；对格 $\sigma(\mathfrak a)$ 取适当的中心对称凸体（例如 $\sum|\text{实坐标}|+2\sum|\text{复坐标}|<t$ 型的体，或球），调 $t$ 使其体积略大于 $2^n\operatorname{covol}(\sigma(\mathfrak a))=2^{n-r_2}N(\mathfrak a)\sqrt{|d_K|}$。定理给出非零 $\alpha\in\mathfrak a$ 使 $|N(\alpha)|$ 小于某个界；由 $\alpha\in\mathfrak a$ 知 $(\alpha)\subseteq\mathfrak a$，于是 $(\alpha)=\mathfrak a\mathfrak b$ 对某整理想 $\mathfrak b$，且
$$N(\mathfrak b)=\frac{|N(\alpha)|}{N(\mathfrak a)}\le M_K.$$
类 $[\mathfrak b]=[\mathfrak a]^{-1}=c$，即 $\mathfrak b$ 正是 $c$ 的代表，结论成立。常数 $\left(\frac4\pi\right)^{r_2}\frac{n!}{n^n}\sqrt{|d_K|}$ 正是把凸体体积与 $N(\alpha)/N(\mathfrak a)$ 的比例消去后得到的。

**推论**：类群有限。因为范数 $\le M_K$ 的整理想只有有限多个（每个素因子的范数 $\le M_K$，而范数为 $p^f$，故只有有限多个候选），它们生成所有类。

### 判别式下界

由 $M_K\ge1$（每个类，特别是主类，存在范数 $\le M_K$ 的整理想，而最小者为 $1$）得
$$|d_K|\ge\left(\frac{\pi}{4}\right)^{2r_2}\frac{n^{2n}}{(n!)^2}.$$
对 $n\ge2$ 右边严格大于 $1$，故 $|d_K|>1$。推论：不存在非平凡的 $\mathbb{Q}$ 扩张在所有素数处不分歧（否则 $d_K$ 不被任何素数整除，即 $d_K=1$，矛盾）。此外，Hermite 定理说给定 $|d_K|$ 上界时只有有限多个数域，这为类数表和数据库提供了理论基础。

### Dirichlet 单位定理

**定理**：对次数为 $n$、签名为 $(r_1,r_2)$ 的数域，
$$\mathcal{O}_K^\times\cong\mu_K\times\mathbb{Z}^{r_1+r_2-1},$$
其中 $\mu_K$ 是 $K$ 中单位根组成的有限循环群。秩 $r:=r_1+r_2-1$ 称为单位秩。这个公式说明：全实二次域的单位群为 $\{\pm1\}\times\mathbb{Z}$（无穷多个单位），虚二次域只有有限个单位（因为秩为 $0$）。

证明用对数嵌入
$$\lambda:\mathcal{O}_K^\times\longrightarrow\mathbb{R}^{r_1+r_2},\qquad x\longmapsto\bigl(\log|\sigma_1(x)|,\dots,\log|\sigma_{r_1}(x)|,\ 2\log|\tau_1(x)|,\dots,2\log|\tau_{r_2}(x)|\bigr),$$
其中 $\sigma_i$ 为实嵌入，$\tau_j$ 为复嵌入对中取定的代表。由 $\prod_i|\sigma_i(x)|\cdot\prod_j|\tau_j(x)|^2=|N(x)|=1$ 知像落在超平面 $\sum=0$ 中，维数至多 $r_1+r_2-1$。核恰为所有 $|\sigma(x)|=1$ 的单位，即单位根，是有限群。关键步骤是用 Minkowski 凸体定理证明像在超平面中是**离散的格**，且秩恰为 $r_1+r_2-1$：前者保证核有限，后者需要构造足够多的独立单位（可借助理想类群有限性与内积的最小化/乘积论证，或直接用 Dirichlet 的逼近论证）。

**正则子**：取单位 $u_1,\dots,u_r$ 使 $\lambda(u_i)$ 构成超平面中的格基；删去坐标中的任意一行，所得 $r\times r$ 行列式的绝对值
$$R_K=\left|\det\bigl(c_i\log|\sigma_i(u_j)|\bigr)_{1\le i,j\le r}\right|,\qquad c_i=\begin{cases}1,&\sigma_i\text{ 实},\\2,&\sigma_i\text{ 复}\end{cases}$$
与基的选取无关，称为 $K$ 的正则子。约定：秩为 $0$（如 $\mathbb{Q}$ 与虚二次域）时 $R_K=1$。这套复嵌入带 $2$ 的约定与下节解析类数公式中的 $(2\pi)^{r_2}$ 因子相配套，换用 $\log$ 不带 $2$ 的约定时正则子会相差 $2^{r_2}$，公式也要相应修正。

### 典型例子

- **$\mathbb{Q}$**：$n=1,r_1=1,r_2=0$，秩 $0$，单位 $\{\pm1\}$，$w=2$，$R=1$。
- **$\mathbb{Q}(i)$**：$n=2,r_1=0,r_2=1$，秩 $0$，单位群 $\mu_4=\{\pm1,\pm i\}$，$w=4$，$R=1$，$h=1$。
- **$\mathbb{Q}(\sqrt{-3})$**：$w=6$，$h=1$，秩 $0$。
- **$\mathbb{Q}(\sqrt2)$**：$n=2,r_1=2,r_2=0$，秩 $1$，基本单位 $1+\sqrt2$（范数 $-1$），$R=\log(1+\sqrt2)$。
- **$\mathbb{Q}(\sqrt5)$**：$h=1$，基本单位 $\frac{1+\sqrt5}{2}$，$R=\log\frac{1+\sqrt5}{2}$。
- **$\mathbb{Q}(\sqrt{-5})$**：$M_K=\left(\frac4\pi\right)\cdot\frac{2!}{2^2}\cdot\sqrt{20}=\frac{4\sqrt5}{\pi}\approx2.85$；范数 $\le2.85$ 的素理想只有 $\mathfrak p_2=(2,1+\sqrt{-5})$（范数 $2$），它非主且平方为主，故 $h_K=2$。

### 计算类群的一般步骤

1. 由 $d_K$ 与 $(r_1,r_2)$ 算出 $M_K$；
2. 列出不超过 $M_K$ 的素数 $p$，并用 Dedekind–Kummer 或 Dedekind 判别法求出其上的素理想及其范数；
3. 对每个出现在类生成元中的素理想 $\mathfrak p$，判断是否主（解范数方程 $|N(\alpha)|=N(\mathfrak p)$）；
4. 若都主则 $h_K=1$；否则寻找理想间的关系（如 $\mathfrak p^m=(\alpha)$），确定类群的阶与结构。

上界 $M_K$ 的用处在于把"无限多个理想"截断为有限个素理想，从而类群可计算。

## 关键推导与直觉

**1. Minkowski 界的常数从哪来。** 取凸体 $X$ 的体积略大于 $2^n\operatorname{covol}(\mathfrak a)=2^{n-r_2}N(\mathfrak a)\sqrt{|d_K|}$，得到一个非零 $\alpha\in\mathfrak a$，其所有共轭的绝对值被 $X$ 的尺度控制，从而 $|N(\alpha)|$ 被"体积的 $1/n$ 次方"控制。把 $N(\alpha)$ 的上界除以 $N(\mathfrak a)$ 并优化凸体形状，就得到 $\left(\frac4\pi\right)^{r_2}\frac{n!}{n^n}\sqrt{|d_K|}$。直观上：判别式越大，整格越稀疏，就需要越大的范数才能找到代表。

**2. 单位定理为什么秩是 $r_1+r_2-1$。** 每个实嵌入给出一个绝对值，每个复嵌入对给出一个绝对值（平方后计），共 $r_1+r_2$ 个；但由于 $|N(x)|=1$，这些对数的和恒为 $0$，只剩 $r_1+r_2-1$ 个独立方向。单位映射的像是一个离散格，故单位群模掉单位根后是 $\mathbb{Z}^{r_1+r_2-1}$。这就是"实二次域有无穷多解 Pell 方程的单位，而虚二次域单位有限"的结构性原因。

**3. 判别式下界与 $h$ 的关系。** 单位定理给出秩，而类群有限性来自 Minkowski 界；两者在解析类数公式中相乘成 $h_K R_K$。因此只靠几何可得到 $h$ 有限，要真正计算 $h$ 还需范数方程或解析方法。几何与解析的分工是：几何管"有限性"，解析管"精确值"。

## 常见误区

- **误区：每个理想类都有整理想代表，且其范数 $\le M_K$，所以 $h_K$ 只由 $\le M_K$ 的素数决定。** → 正解：结论正确，但代表理想的素因子范数 $\le M_K$；注意 $M_K$ 依赖 $d_K$，不是固定常数，且只有检查完所有 $\le M_K$ 的素数后才能定论。
- **误区：单位群的秩是 $r_1+r_2$。** → 正解：由范数条件降一维，秩为 $r_1+r_2-1$；只有全虚域时 $r_2\ge1$，秩 $=r_2-1$（$n=2$ 时 $0$）。
- **误区：秩为 $0$ 时正则子 $R_K=0$。** → 正解：约定 $R_K=1$。这样类数公式对虚二次域（如 $\mathbb{Q}(i)$）才能给出正数。
- **误区：$h_K=1$ 的虚二次域只有有限小判别式，所以只需验证 $d_K$ 小的情形。** → 正解：Heegner 定理说 $h=1$ 的虚二次域恰有九个（$d_K=-3,-4,-7,-8,-11,-19,-43,-67,-163$），这是深刻结果而非 Minkowski 界的直接推论。
- **误区：Minkowski 界证明了类群有限，也就给出了类数公式。** → 正解：有限性只需几何；精确的 $h$ 或 $hR$ 需要解析类数公式（Dedekind $\zeta$ 函数在 $s=1$ 的留数），二者不可混为一谈。

## 自查问题

1. 理想格的协体积为什么是 $2^{-r_2}N(\mathfrak a)\sqrt{|d_K|}$？复嵌入的因子 $2^{-\!r_2}$ 从何而来？（习题 #2）
2. 怎样从 $\mathfrak a$ 中找 $\alpha$ 并得到 $N(\mathfrak b)\le M_K$ 的整理想 $\mathfrak b$？（习题 #4）
3. 为什么 $\mathbb{Q}(\sqrt{-5})$ 的类数是 $2$？请完整走一遍 Minkowski 界的计算。（习题 #6）
4. Dirichlet 单位定理的秩为什么是 $r_1+r_2-1$？对数嵌入的核是什么？（习题 #7）
5. 正则子 $R_K$ 的定义与约定是什么？为什么秩为 $0$ 时取 $R_K=1$？（习题 #8）
