---
id: math/algebraic-topology/cohomology
title: 上同调与 Poincaré 对偶
subject: math
course: 代数拓扑
courseSlug: algebraic-topology
order: 4
difficulty: 5
prerequisites: [math/algebraic-topology/homology]
related: []
tags: [上同调, 杯积, Poincare对偶, 同伦群]
---

# 上同调与 Poincaré 对偶

## 定位

同调群用链的边界做代数；上同调则对偶地处理余链，因映射反变而多了**杯积**乘法，成为环结构；对闭可定向流形，**Poincaré 对偶**又把 $H^k$ 与 $H_{n-k}$ 联系起来。因此上同调不只是同调的线性对偶：环结构能区分同调群相同而拓扑不同的空间，Poincaré 对偶则揭示定向流形的几何对称性。本节点在奇异同调基础上定义上同调，计算典型例子，介绍杯积、Poincaré 对偶，并回到高维同伦群，比较同调与同伦的信息差异。

## 知识清单

- 奇异余链复形与上同调 $H^n(X;G)$
- 泛系数定理：$H^n$ 与 $\operatorname{Hom}(H_n,G)$、$\operatorname{Ext}(H_{n-1},G)$ 的关系
- 反变性：$f^*$；上同调的同伦不变性
- 例子：球面、环面、射影空间的整系数与域系数上同调
- 杯积 $\alpha\cup\beta$；分次交换性、结合性、自然性、单位元
- 上同调环的例子：$H^*(S^n)$、$H^*(T^2)$、$H^*(\mathbb{R}P^n;\mathbb{F}_2)$
- Poincaré 对偶（可定向闭流形）；非可定向情形的 $\mathbb{Z}/2$ 版本
- 相交形式与 Betti 数对称性
- Mayer–Vietoris 上同调序列与 Künneth 定理（简述）
- 高阶同伦群 $\pi_n$ 的定义与基本性质；同调与同伦的比较

## 核心内容

### 余链与上同调

对任意系数群 $G$，定义奇异余链复形 $C^n(X;G)=\operatorname{Hom}(C_n(X;\mathbb{Z}),G)$，上边缘算子为
$$\delta^n:C^n(X;G)\to C^{n+1}(X;G),\qquad (\delta\varphi)(c)=\varphi(\partial c).$$
由于 $\partial^2=0$，得 $\delta^2=0$，从而可定义
$$H^n(X;G)=\frac{\ker\delta^n}{\operatorname{im}\delta^{n-1}}.$$
$k$-上同调类可理解为"$\varphi(c)$ 对闭链 $c$ 求值"，它衡量的是 $n$-维洞上的函数；若 $\varphi$ 是上边缘，则它来自低一维，在闭链上可约掉，故平凡。上同调对映射 $f:X\to Y$ 反变：由链映射 $f_\#$ 取对偶得余链映射 $f^\#$，诱导
$$f^*:H^n(Y;G)\to H^n(X;G).$$
同伦的映射诱导相同的 $f^*$，同伦等价诱导同构；上同调同样是同伦不变量，且 $H^*(\bigsqcup_\alpha X_\alpha)\cong\prod_\alpha H^*$（注意是直积，因余链分布在每个分支上）。

**泛系数定理**（上同调形式）：对每个 $n$，有分裂短正合列
$$0\to\operatorname{Ext}\big(H_{n-1}(X;\mathbb{Z}),G\big)\to H^n(X;G)\to\operatorname{Hom}\big(H_n(X;\mathbb{Z}),G\big)\to0.$$
它说明 $H^n$ 分两部分：来自 $H_n$ 的对偶 $\operatorname{Hom}$，以及来自 $H_{n-1}$ 的挠元"移位"出的 $\operatorname{Ext}$。这解释了为何同调与上同调作为群并非逐项相同：$\mathbb{R}P^2$ 的 $H_2=0$，而 $H^2(\mathbb{R}P^2;\mathbb{Z})=\operatorname{Ext}(\mathbb{Z}/2,\mathbb{Z})\cong\mathbb{Z}/2$，后者来自 $H_1$ 的挠元。当然，对域系数（如 $\mathbb{Q}$、$\mathbb{F}_p$），$\operatorname{Ext}$ 项消失，有
$$H^n(X;K)\cong\operatorname{Hom}_K\big(H_n(X;K),K\big),$$
但此时同调本身也丢掉了 $p$-挠（对 $\mathbb{Q}$）或对 $\mathbb{Z}$ 系数的 torsion（对 $\mathbb{F}_2$）。

### 典型计算

- **球面**：$H^0(S^n;\mathbb{Z})=\mathbb{Z}$，$H^n(S^n;\mathbb{Z})=\mathbb{Z}$（$n\ge1$），其余为 $0$；$H^n(S^n;G)\cong G$。例如 $H^2(S^2;\mathbb{Z})=\mathbb{Z}$，$H^1(S^2;\mathbb{Z})=0$。
- **环面**：$H^0=\mathbb{Z}$，$H^1=\mathbb{Z}^2$，$H^2=\mathbb{Z}$；与同调一致，因为各群自由（$\operatorname{Ext}$ 项为零）。
- **$\mathbb{R}P^2$**：整系数时 $H^0=\mathbb{Z}$，$H^1=0$，$H^2=\mathbb{Z}/2$。验证：$H^1=\operatorname{Hom}(\mathbb{Z}/2,\mathbb{Z})\oplus\operatorname{Ext}(H_0,\mathbb{Z})=0\oplus0$；$H^2=\operatorname{Hom}(0,\mathbb{Z})\oplus\operatorname{Ext}(\mathbb{Z}/2,\mathbb{Z})=\mathbb{Z}/2$。取 $\mathbb{F}_2$ 系数时 $H^0=H^1=H^2=\mathbb{F}_2$。
- **$\mathbb{R}P^n$（$n\ge2$）**：整系数 $H^0=\mathbb{Z}$，$H^1=0$；对偶数 $2\le k\le n-1$ 有 $H^k=\mathbb{Z}/2$，对奇数 $k<n$ 有 $H^k=0$；顶端 $H^n$ 在 $n$ 为奇数时为 $\mathbb{Z}$（可定向），$n$ 为偶数时为 $\mathbb{Z}/2$。取 $\mathbb{F}_2$ 系数时 $H^k(\mathbb{R}P^n;\mathbb{F}_2)\cong\mathbb{F}_2$ 对所有 $0\le k\le n$。

### 杯积与上同调环

杯积是上同调特有的乘法：对 $\alpha\in C^p(X;R)$、$\beta\in C^q(X;R)$（$R$ 为交换环），定义
$$(\alpha\cup\beta)(\sigma)=\alpha\big(\sigma|_{[v_0,\dots,v_p]}\big)\cdot\beta\big(\sigma|_{[v_p,\dots,v_{p+q}]}\big),$$
其中 $\sigma$ 为 $(p+q)$-单形，右端是系数环中的乘法；前 $p+1$ 个顶点与后 $q+1$ 个顶点共享 $v_p$。它诱导杯积
$$\smile:H^p(X;R)\times H^q(X;R)\to H^{p+q}(X;R),$$
满足：

- **结合性** $(\alpha\cup\beta)\cup\gamma=\alpha\cup(\beta\cup\gamma)$，**单位元** $1\in H^0$（常值函数类）；
- **分次交换性**：$\alpha\cup\beta=(-1)^{pq}\beta\cup\alpha$（对奇数阶类交换时反号）；
- **自然性** $f^*(\alpha\cup\beta)=f^*\alpha\cup f^*\beta$；
- 对 $H^0(X;R)$，杯积是 $H^0$ 中元素与上同调类的标量乘法；若 $X$ 道路连通，$H^0(X;R)\cong R$。

因此 $H^*(X;R)=\bigoplus_n H^n(X;R)$ 成为一个分次交换环。分次交换性对奇数阶类给出 $\alpha\cup\alpha=-\alpha\cup\alpha$，故 $2\alpha^2=0$；在 $\mathbb{Z}$ 系数下奇数阶类的平方是 $2$-挠（未必为零），而在 $\mathbb{Z}/2$ 或 $\mathbb{Q}$ 系数下则分别可能非零或必为零。

**例子**：

- $H^*(S^n;R)\cong R[\alpha]/(\alpha^2)$，$\deg\alpha=n$（$n\ge1$）：仅有一个正阶生成元，平方落在 $H^{2n}(S^n)=0$，故为零。
- $H^*(T^2;\mathbb{Z})\cong\Lambda_{\mathbb{Z}}(a,b)$，$\deg a=\deg b=1$：$a^2=b^2=0$，$ab$ 是 $H^2$ 的生成元。注意 $H^1(T^2)=\mathbb{Z}^2$ 的两个基的杯积给出拓扑上的相交数 $1$，这比单纯的 Betti 数携带更多信息。
- $H^*(\mathbb{R}P^n;\mathbb{F}_2)\cong\mathbb{F}_2[\alpha]/(\alpha^{n+1})$，$\deg\alpha=1$：$H^k(\mathbb{R}P^n;\mathbb{F}_2)$ 由 $\alpha^k$ 生成（$0\le k\le n$），这是有限阶自由 $\mathbb{F}_2$-代数。若取 $\mathbb{Z}$ 系数，正阶类由于上述分次交换性无法有非零平方，且 $H^1=0$，故环结构退化，说明"选系数"至关重要。

### Poincaré 对偶

设 $M$ 是闭（紧致、无边界）连通 $n$-维流形，可定向。则存在基本类 $[M]\in H_n(M;\mathbb{Z})$，且帽积给出同构
$$\cdot\cap[M]:H^k(M;\mathbb{Z})\xrightarrow{\ \cong\ }H_{n-k}(M;\mathbb{Z})\qquad(0\le k\le n).$$
等价地，杯积配对
$$H^k(M;\mathbb{Z})\times H^{n-k}(M;\mathbb{Z})\to\mathbb{Z},\qquad(\alpha,\beta)\mapsto\langle\alpha\cup\beta,[M]\rangle$$
非退化。它带来若干推论：$b_k=b_{n-k}$；$H^k(M;\mathbb{Z})$ 与 $H_{n-k}$ 的维数/挠结构匹配（更精确地，$H^k\cong H_{n-k}$ 当 $M$ 可定向且这些群自由时，或由 UCT 需注意 torsion linking）；闭可定向流形的最顶端 $H^n(M;\mathbb{Z})=\mathbb{Z}$。

**非可定向情形**：整系数 Poincaré 对偶失败（例如 $\mathbb{R}P^2$ 无基本类，$H^2=\mathbb{Z}/2$ 而 $H_0=\mathbb{Z}$）；但若改用 $\mathbb{Z}/2$ 系数，则总有
$$H^k(M;\mathbb{Z}/2)\xrightarrow{\ \cong\ }H_{n-k}(M;\mathbb{Z}/2)$$
（或使用定向局部系）。$\mathbb{R}P^2$ 的 $\mathbb{F}_2$ 上同调在 $0,1,2$ 阶各为 $\mathbb{F}_2$，与 $H_0,H_1,H_2$ 的 $\mathbb{F}_2$-维数一致，正是这一版本的体现。注意 $\mathbb{R}P^2$ 的整系数 $H^1=0$ 而 $H_1=\mathbb{Z}/2$，所以"系数要一致"是对偶成立的前提。

对于偶数维 $n=2m$，Poincaré 对偶给出中间维的**相交形式** $H^m(M;\mathbb{Z})\times H^m(M;\mathbb{Z})\to\mathbb{Z}$；它的对称性与正负号由维数模 $4$ 决定，是流形分类（如四维流形）中的重要不变量。对环面 $T^2$，$H^1$ 上的相交形式由 $a\cup b$ 给出，矩阵为 $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$，非退化且斜对称，体现环面是二维可定向流形。

### 上同调的 Mayer–Vietoris 与 Künneth

对好的开覆盖或 CW 子复形分解，上同调有与同调反向的 Mayer–Vietoris 正合列：
$$\cdots\to H^{n-1}(A\cap B)\xrightarrow{\delta}H^n(X)\to H^n(A)\oplus H^n(B)\to H^n(A\cap B)\to\cdots,$$
注意箭头方向反变；证明由余链层面的短正合列取上同调得到。**Künneth 定理**（对域系数或有限生成的适当情形）给出上同调环的乘积公式
$$H^*(X\times Y;K)\cong H^*(X;K)\otimes_K H^*(Y;K)$$
（作为分次环），整系数情形还有 $\operatorname{Tor}$ 修正项。用它能立即得到 $H^*(T^n;\mathbb{Z})\cong\Lambda_{\mathbb{Z}}(e_1,\dots,e_n)$，以及 $H^*(T^2)$ 的环结构。

### 高阶同伦群与比较

固定基点 $x_0$，定义第 $n$ 个同伦群
$$\pi_n(X,x_0)=\big\{[(S^n,*)\to(X,x_0)]\big\},$$
运算由球面的 pinch 拼合诱导。$\pi_1$ 即基本群；$n\ge2$ 时 $\pi_n$ 为 Abel 群。基本事实：$\pi_n(S^n)=\mathbb{Z}$（由 Hurewicz 定理，$n\ge1$）；$\pi_n(S^m)=0$（$n<m$）；$\pi_3(S^2)=\mathbb{Z}$（Hopf 纤维化），而 $\pi_n(S^2)$ 对 $n\ge3$ 并不平凡，且有复杂结构。Hurewicz 定理：若 $X$ 道路连通且单连通，则第一个非零同伦群同构于第一个非零同调群（例如 $\pi_2(S^2)\cong H_2(S^2)=\mathbb{Z}$）；但高阶同伦一般不与同调对应，计算也远为困难。

同调与同伦的核心差别：同伦群记录所有维数的"球面探测"，同调只保留 Abel 化的、链复形可计算的阴影。前面已见 $F_2$ 与 $\mathbb{Z}^2$ 有相同 $H_1$；类似地，同调群相同不意味着弱同伦等价。**Whitehead 定理**则指出：对连通 CW 复形，弱同伦等价（所有 $\pi_n$ 同构）推出同伦等价，但同调同构远不足以推出这一点。因此同伦群与同调群是互补的工具：前者信息更细但难以计算，后者计算便利但信息较粗。

## 关键推导与直觉

**1. 为什么 $H^n$ 比 $\operatorname{Hom}(H_n,G)$ 多一个 $\operatorname{Ext}$。** 把闭链 $Z_n$ 嵌入链群 $C_n$，由短正合列
$$0\to Z_n\to C_n\to B_{n-1}\to0$$
取 $\operatorname{Hom}(-,G)$ 得长正合列，其中出现 $\operatorname{Ext}(B_{n-1},G)$；再利用 $B_{n-1}\subseteq Z_{n-1}$ 与同调 $H_{n-1}$ 的关系，可把 $\operatorname{Ext}$ 项改写为 $\operatorname{Ext}(H_{n-1},G)$。这解释了两个来源：$H^n$ 的"对偶部分"数的是 $n$-洞上的线性函数，而 $\operatorname{Ext}$ 部分数的是 $(n-1)$-洞的挠性如何通过系数的 $\operatorname{Ext}$ 表现（如 $\mathbb{Z}/2$ 的 $\operatorname{Ext}(-, \mathbb{Z})=\mathbb{Z}/2$）。因此整系数上同调可以比整系数同调"多出"挠元，且出现在高一维。

**2. 杯积的几何直觉与分次交换性。** 杯积 $\alpha\cup\beta$ 的几何意义是"先看前 $p$ 个面、再看后 $q$ 个面"；交换 $\alpha$ 与 $\beta$ 需要重排单形顶点，重 $(p+q)$ 个顶点使 $(p,q)$ 块与 $(q,p)$ 块互换，产生符号 $(-1)^{pq}$。因此偶数阶类的杯积对称，奇数阶类反对称：$\alpha^2=-\alpha^2$ 对奇数阶 $\alpha$ 成立。例子 $\mathbb{R}P^2$ 在 $\mathbb{Z}$ 系数下正阶类全为零，在 $\mathbb{F}_2$ 系数下 $a^2\ne0$，原因正是符号 $2=0$ 使"别扭的反对称"不再迫使平方为零。

**3. Poincaré 对偶的几何图像。** 在 $n$-维可定向流形中，两个闭链（或闭子流形）的相交数可由杯积与基本类配对计算。帽积 $\alpha\cap[M]$ 把 $k$ 维"上同调对象"转成 $(n-k)$ 维"同调对象"，几何上是取"横截相交的余维 $k$ 子流形"；交集的"对偶闭链"给出 $H_{n-k}$ 的元素。例如环面中两个坐标圆的相交数为 $1$，对应 $a\cup b$ 与 $[T^2]$ 配对为 $1$，因此 $H^1$ 上的相交形式非退化；而若流形不可定向，局部方向无法一致，整系数下一个"整体基本类"不存在，只能模 $2$ 计数，于是得到 $\mathbb{Z}/2$ 版本。

## 常见误区

- **误区：上同调就是 $H^n\cong\operatorname{Hom}(H_n,G)$。** → 正解：还要 $\operatorname{Ext}(H_{n-1},G)$ 项；$\mathbb{R}P^2$ 有 $H_2=0$ 但 $H^2(\mathbb{R}P^2;\mathbb{Z})=\mathbb{Z}/2$。
- **误区：上同调是协变的。** → 正解：$f^*-$ 反变；$f:X\to Y$ 给出 $f^*:H^n(Y)\to H^n(X)$。
- **误区：杯积交换，故奇数阶类平方非零。** → 正解：分次交换给出 $\alpha\cup\beta=(-1)^{pq}\beta\cup\alpha$；奇数阶类有 $2\alpha^2=0$，在整系数下平方为 $2$-挠，在 $\mathbb{F}_2$ 下可能非零。
- **误区：同调群与上同调群永远同构。** → 正解：仅当各 $H_n$ 自由或去丢 $\operatorname{Ext}$ 项时（如域系数或自由系数）它们才可对应；整系数下维数相同但挠出现在相邻维，如 $\mathbb{R}P^2$ 的 $H_1=\mathbb{Z}/2$ 而 $H^2=\mathbb{Z}/2$。
- **误区：Poincaré 对偶对任何闭流形都以整系数成立。** → 正解：需可定向；非可定向时须用 $\mathbb{Z}/2$ 系数或定向局部系，$\mathbb{R}P^2$ 即反例。
- **误区：同调同构就足以推出同伦等价。** → 正解：同调不检测非交换同伦信息；弱同伦等价需所有 $\pi_n$ 同构（Whitehead 定理），同调同构远弱。$F_2$ 与 $\mathbb{Z}^2$ 的 $H_1$ 相同只是最简例子。
- **误区：高阶同伦群可由同调确定。** → 正解：Hurewicz 只在第一个非零同伦/同调处给出同构（单连通情形）；$\pi_3(S^2)=\mathbb{Z}$ 而 $H_3(S^2)=0$，说明高阶同伦有独立的信息。

## 自查问题

1. 为什么 $H^n$ 需要 $\operatorname{Ext}$ 修正项？以 $\mathbb{R}P^2$ 的 $H^2(\mathbb{Z})=\mathbb{Z}/2$ 说明。（习题 #2）
2. 杯积的分次交换性如何从单形顶点排列得到？奇数阶类平方为何在整系数下成为 $2$-挠？（习题 #3、#4）
3. $H^*(T^2;\mathbb{Z})$ 与 $H^*(\mathbb{R}P^2;\mathbb{F}_2)$ 的环结构分别是什么？它们怎样反映几何？（习题 #5、#6）
4. Poincaré 对偶要求什么条件？在非可定向情形如何修正？对 $T^2$ 的相交形式是什么？（习题 #7）
5. 同伦群与同调群在信息量与可计算性上有何差别？Hurewicz 定理与 Whitehead 定理分别说明什么？（习题 #8）
