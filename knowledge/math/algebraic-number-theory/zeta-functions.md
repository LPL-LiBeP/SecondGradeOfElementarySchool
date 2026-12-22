---
id: math/algebraic-number-theory/zeta-functions
title: Dedekind ζ 函数
subject: math
course: 代数数论
courseSlug: algebraic-number-theory
order: 5
difficulty: 5
prerequisites: [math/algebraic-number-theory/dedekind-domains]
related: []
tags: [ζ函数, Euler积, 解析类数公式, L函数]
---

# Dedekind ζ 函数

## 定位

前面用几何方法证明了理想类群有限，并定义了单位群与正则子。把二者精确联系起来的工具是 Dedekind $\zeta$ 函数：它的 Euler 乘积编码素理想分解，它在 $s=1$ 的留数同时含有类数 $h_K$、正则子 $R_K$、单位根数 $w_K$ 与判别式 $d_K$，这就是解析类数公式。对二次域，$\zeta_K$ 分解为 Riemann $\zeta$ 与 Dirichlet $L$ 函数之积，从而把类数计算化为 $L(1,\chi)$ 的计算；函数方程与 $s=0$ 处的零点阶数则揭示了签名 $(r_1,r_2)$ 的解析痕迹。

## 知识清单

- Dedekind $\zeta$ 函数 $\zeta_K(s)=\sum_{\mathfrak a\ne0}N(\mathfrak a)^{-s}$ 的定义与收敛性
- Euler 乘积 $\zeta_K(s)=\prod_{\mathfrak p}(1-N(\mathfrak p)^{-s})^{-1}$
- 极点、解析延拓与函数方程（完备 $\zeta$ 函数 $\Lambda_K$）
- 解析类数公式：$\operatorname{Res}_{s=1}\zeta_K(s)=\dfrac{2^{r_1}(2\pi)^{r_2}h_KR_K}{w_K\sqrt{|d_K|}}$
- 二次域分解 $\zeta_K(s)=\zeta(s)L(s,\chi_D)$ 与 $L(1,\chi_D)$
- $s=0$ 的零点阶 $r_1+r_2-1$ 与首项系数 $-h_KR_K/w_K$
- Dirichlet $L$ 函数的 Euler 乘积、特殊值 $L(1,\chi)$、$L(0,\chi)$
- 例子：$\mathbb{Q}$、$\mathbb{Q}(i)$、$\mathbb{Q}(\sqrt{-3})$、$\mathbb{Q}(\sqrt5)$、$\mathbb{Q}(\zeta_5)$
- 类数公式的几何来源：理想格的体积、类群与单位的计数

## 核心内容

### 定义与 Euler 乘积

数域 $K$ 的 **Dedekind $\zeta$ 函数**为
$$\zeta_K(s)=\sum_{\mathfrak a\ne0}\frac{1}{N(\mathfrak a)^s},$$
其中求和遍历 $\mathcal{O}_K$ 的所有非零整理想。由于范数为 $m$ 的整理想只有有限多个（它们由满足 $p^f\le m$ 的素理想组合而成），级数在 $\operatorname{Re}s>1$ 绝对收敛，并可由唯一理想分解得到 **Euler 乘积**
$$\zeta_K(s)=\prod_{\mathfrak p}\left(1-N(\mathfrak p)^{-s}\right)^{-1},$$
乘积遍历非零素理想。

求和中**不能**换成对元素 $\alpha$ 求和：元素与主理想之间差一个单位，$\mathcal{O}_K^\times$ 无限时会导致重复与发散。正是"理想唯一分解"给了 $\zeta_K$ 乘性的 Euler 乘积，这也说明 Dedekind $\zeta$ 函数是理想算术的解析化身。

### 解析延拓与函数方程

$\zeta_K(s)$ 可亚纯延拓到全复平面，仅在 $s=1$ 有简单极点，其他处全纯。定义完备 $\zeta$ 函数
$$\Lambda_K(s)=|d_K|^{s/2}\pi^{-ns/2}\Gamma\!\left(\frac{s}{2}\right)^{r_1}\Gamma(s)^{r_2}\zeta_K(s),$$
则 $\Lambda_K(s)=\Lambda_K(1-s)$（函数方程）。这个对称性是 Poisson 求和与 $\theta$ 函数变换的直接结果；$\Gamma$ 因子与 $2\pi$ 出现在类数公式中并非偶然，而是来自 Minkowski 嵌入下实、复坐标的不同体积与积分因子。

由函数方程可得 $s=0$ 处 $\zeta_K$ 的零点阶：$\Lambda_K$ 在 $s=1$ 的简单极点对称到 $s=0$ 的简单极点，而 $\Gamma(s/2)^{r_1}\Gamma(s)^{r_2}$ 在 $s=0$ 有 $r_1+r_2$ 阶极点，所以 $\zeta_K(s)$ 在 $s=0$ 有 $r_1+r_2-1$ 阶零点：
$$\zeta_K(s)\sim -\frac{h_KR_K}{w_K}\,s^{r_1+r_2-1}\qquad(s\to0).$$
例如 $\mathbb{Q}$ 的 $r_1+r_2-1=0$，$\zeta(0)=-1/2$，而 $hR/w=1/2$，吻合。虚二次域 $r_1+r_2-1=0$，$\zeta_K(0)=-h_K/w_K$；全实二次域 $r_1+r_2-1=1$，$\zeta_K(0)=0$ 且 $\zeta_K'(0)=-h_KR_K/2$。

### 解析类数公式

**定理（解析类数公式）**：
$$\operatorname{Res}_{s=1}\zeta_K(s)=\frac{2^{r_1}(2\pi)^{r_2}h_KR_K}{w_K\sqrt{|d_K|}}.$$
这里 $R_K$ 采用上节约定（复嵌入取 $2\log$）；$w_K=|\mu_K|$ 是单位根个数。这个公式的几何意义可拆开理解：

- $h_K$ 计数理想类，即"有多少个格需要求和"；
- $R_K$ 是单位格的基本区域体积，即理想类内的单位冗余；
- $w_K$ 是单位格中单位根的稳定子大小；
- $\sqrt{|d_K|}$ 与 $2^{r_1}(2\pi)^{r_2}$ 来自 $\mathcal{O}_K$ 与各理想格在 Minkowski 空间中的协体积以及积分体积。

因此 $s=1$ 的留数把类群、单位群、判别式三样数据打包进一个解析量；反之，若能计算 $\zeta_K$ 的留数，就能得到 $h_KR_K$。由于 $R_K$ 可由单位（基本单位）算出，类数 $h_K$ 也就可计算。

### 二次域的因子分解

设 $K=\mathbb{Q}(\sqrt D)$，$D$ 为基本判别式，$\chi_D$ 为对应的 Kronecker 特征（模 $|D|$ 的实特征）。则
$$\zeta_K(s)=\zeta(s)L(s,\chi_D),$$
其中 $L(s,\chi)=\sum_{n\ge1}\chi(n)n^{-s}$ 为 Dirichlet $L$ 函数。验证只需比较 $p$ 处的 Euler 因子：

- 若 $p$ 分裂，$N(\mathfrak p)=p$ 出现两次，$\zeta_K$ 的 $p$-因子为 $(1-p^{-s})^{-2}$；
- 若 $p$ 惰性，$N(\mathfrak p)=p^2$，因子为 $(1-p^{-2s})^{-1}$；
- 若 $p$ 分歧，$N(\mathfrak p)=p$，因子为 $(1-p^{-s})^{-1}$；
- 而 $\zeta(s)L(s,\chi_D)$ 的 $p$-因子为 $(1-p^{-s})^{-1}(1-\chi_D(p)p^{-s})^{-1}$，三类情形正好分别对上 $\chi_D(p)=1,-1,0$。

取 $s=1$ 留数：$\zeta(s)$ 留数为 $1$，故 $\operatorname{Res}\zeta_K=L(1,\chi_D)$。结合类数公式：

- **虚二次**（$r_1=0,r_2=1$）：$L(1,\chi_D)=\dfrac{2\pi h_K}{w_K\sqrt{|D|}}$，即 $h_K=\dfrac{w_K\sqrt{|D|}}{2\pi}L(1,\chi_D)$；
- **实二次**（$r_1=2,r_2=0$，$w=2$）：$L(1,\chi_D)=\dfrac{2h_KR_K}{\sqrt D}$，即 $h_KR_K=\dfrac{\sqrt D}{2}L(1,\chi_D)$。

这两个公式是计算小判别式类数最常用的解析工具；几何方法给有限性，这里给数值。

### 例子

- $\mathbb{Q}$：$\zeta_{\mathbb{Q}}=\zeta(s)$，$r_1=1$，$h_{\mathbb{Q}}=1$，$R_{\mathbb{Q}}=1$，$w_{\mathbb{Q}}=2$，故留数 $1=\dfrac{2\cdot1}{2\cdot1}$，与 $\operatorname{Res}_{s=1}\zeta(s)=1$ 相符。
- $\mathbb{Q}(i)$：$D=-4$，$\chi_{-4}$ 为模 $4$ 的奇特征，$L(1,\chi_{-4})=\pi/4$。代入 $\dfrac{2\pi}{4\cdot2}=\dfrac{\pi}{4}$ 与留数吻合，故 $h=1$。此时 $\zeta_K(s)=\zeta(s)L(s,\chi_{-4})$，且 $\zeta_K(0)=-1/4$。
- $\mathbb{Q}(\sqrt{-3})$：$D=-3$，$w=6$，$L(1,\chi_{-3})=\dfrac{\pi}{3\sqrt3}$，于是 $\dfrac{2\pi}{6\sqrt3}=\dfrac{\pi}{3\sqrt3}$，$h=1$，$\zeta_K(0)=-1/6$。
- $\mathbb{Q}(\sqrt5)$：$D=5$，$h=1$，$R=\log\frac{1+\sqrt5}{2}$，故 $L(1,\chi_5)=\dfrac{2R}{\sqrt5}=\dfrac{2\log\frac{1+\sqrt5}{2}}{\sqrt5}$。
- $\mathbb{Q}(\zeta_5)$：$\operatorname{Gal}\cong(\mathbb{Z}/5)^\times$ 为循环群，四个特征给出
$$\zeta_{\mathbb{Q}(\zeta_5)}(s)=\zeta(s)L(s,\chi_2)L(s,\chi)L(s,\bar\chi),$$
其中 $\chi_2$ 是二次特征、$\chi$ 是四阶特征；$h=1$，$w=10$，$R=2\log\frac{1+\sqrt5}{2}$，可逐项核对留数。

### Dirichlet $L$ 函数

对模 $q$ 的 Dirichlet 特征 $\chi$，$L(s,\chi)=\sum_{n\ge1}\chi(n)n^{-s}=\prod_{p\nmid q}(1-\chi(p)p^{-s})^{-1}$（$\chi$ 非主时全纯且 $L(1,\chi)\ne0$；主特征时 $L(s,\chi_0)$ 在 $s=1$ 有简单极点）。当 $\chi=\chi_D$ 是二次特征时，$L(1,\chi_D)$ 的具体值正是上述类数公式的另一面；而 $L(0,\chi_D)$ 在 $D>0$ 时为 $0$，在 $D<0$ 时非零，这与 $\zeta_K$ 在 $0$ 处的零点阶 $r_1+r_2-1$ 完全一致。

### 数值计算与交叉校验

在实际计算中，虚二次域的类数可直接用
$$h_K=\frac{w_K\sqrt{|D|}}{2\pi}L(1,\chi_D)$$
得到，但需先数值求 $L(1,\chi_D)$；$|D|$ 较大时，也可用 Minkowski 界列出范数不超过 $M_K$ 的素理想并逐个验证主性。实二次域则需先求基本单位（常用 Pell 方程的连分数解法），算出 $R_K$，再由
$$h_KR_K=\frac{\sqrt D}{2}L(1,\chi_D)$$
解出 $h_K$。两种方法应互相校验：几何给出的界保证有限性，解析给出数值；若结果不一致，常见原因是 $R_K$ 的约定（复嵌入是否带 $2$）或 $w_K$ 取值有误。对 $\mathbb{Q}(\sqrt5)$，$h=1$ 与 $R=\log\phi$ 代入后可反解出 $L(1,\chi_5)=2\log\phi/\sqrt5\approx0.4304$，这正是数值计算 $L$ 级数时的核对点。

## 关键推导与直觉

**1. Euler 乘积为什么必须用理想。** 若对元素求和 $\sum_{\alpha\in\mathcal{O}_K\setminus0}N(\alpha)^{-s}$，每个主理想会被其所有单位重复计数，且无限单位群使级数发散。改用理想后，唯一分解给出 $\zeta_K$ 的 Euler 乘积，每个素理想贡献一个几何级数 $(1-N(\mathfrak p)^{-s})^{-1}$。这正是"用理想修复元素唯一分解失败"在解析层面的体现。

**2. 类数公式的几何来源。** 将所有非零整理想按理想类分组，每组选一个代表 $\mathfrak a_i$，则 $\sum_{[\mathfrak a]}N(\mathfrak a)^{-s}$ 可写为各 $\mathfrak a_i$ 的贡献之和。每一类内的理想在 Minkowski 空间中是格，基本区域体积含 $N(\mathfrak a_i)\sqrt{|d_K|}$ 与 $2^{r_2}$ 因子；单位群把格商掉，商的基本区域体积是 $R_K$；而 $\Gamma$ 积分给出 $2^{r_1}(2\pi)^{r_2}$ 与 $w_K$。将这些因子相乘并在 $s=1$ 取留数，就得到公式中的各项。理解每条因子的来源，比记住公式更重要。

**3. 二次域公式如何"对上号"。** $\zeta_K=\zeta L(\chi_D)$ 可由 Euler 因子的三种情形直接验证。取留数时 $\operatorname{Res}\zeta=1$，故 $\operatorname{Res}\zeta_K=L(1,\chi_D)$；再与几何公式比系数即可解出 $h$（虚二次）或 $hR$（实二次）。这也说明"用 $\zeta$ 反推类数"为何可行：几何给了关系的形状，Euler 乘积给了 $L(1,\chi_D)$ 的解析表达。

## 常见误区

- **误区：$\zeta_K(1)$ 收敛，所以可以直接代入 $s=1$ 求和。** → 正解：$\zeta_K$ 在 $s=1$ 有简单极点，级数只对 $\operatorname{Re}s>1$ 收敛；有意义的是其留数 $\operatorname{Res}_{s=1}\zeta_K$，不是函数值。
- **误区：Euler 乘积中的乘积遍历元素。** → 正解：遍历素理想。元素求和会因单位重复而发散，正是理想分解保证 Euler 乘积。
- **误区：类数公式里 $w_K$ 可以取 $2$ 而忽略特殊单位根。** → 正解：$w_K=|\mu_K|$，$\mathbb{Q}(i)$ 为 $4$，$\mathbb{Q}(\sqrt{-3})$ 为 $6$，直接影响 $h$ 的数值。
- **误区：$\zeta_K$ 在 $s=0$ 总取非零值。** → 正解：零点阶为 $r_1+r_2-1$，全实二次域 $r_1=2$ 时 $\zeta_K(0)=0$，需取一阶导数系数 $-hR/w$；虚二次域才直接取 $\zeta_K(0)=-h/w$。
- **误区：$\zeta_K(s)$ 自身满足 $\zeta_K(s)=\zeta_K(1-s)$。** → 正解：需乘上 $|d_K|^{s/2}\pi^{-ns/2}\Gamma(s/2)^{r_1}\Gamma(s)^{r_2}$ 后才得到函数方程；原始 $\zeta_K$ 不具此对称性。
- **误区：$L(1,\chi)$ 可能为 $0$。** → 正解：对非主特征 $L(1,\chi)\ne0$，这正是类数公式中 $h\ge1$ 的解析体现；$L(1,\chi)$ 在 $0$ 附近的零点属于偶特征在 $s=0$ 的情形，不要混淆两个位置。

## 自查问题

1. 为什么 $\zeta_K$ 的 Euler 乘积要对素理想求积，而不能对元素求和？（习题 #2）
2. 类数公式中 $h_K,R_K,w_K,d_K$ 各自来自哪一几何/算术对象？（习题 #4）
3. 怎样由 Euler 因子的三种情形验证 $\zeta_K=\zeta L(\chi_D)$？（习题 #5）
4. 为什么全实二次域 $\zeta_K(0)=0$，而虚二次域 $\zeta_K(0)\ne0$？零点阶由什么决定？（习题 #6）
5. 用 $\mathbb{Q}(i)$ 的数据核对解析类数公式，$L(1,\chi_{-4})$ 应为多少？（习题 #8）
