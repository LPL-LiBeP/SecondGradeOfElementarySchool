---
id: math/number-theory/quadratic-residues
title: 二次剩余与 Legendre 符号
subject: math
course: 初等数论
courseSlug: number-theory
order: 3
difficulty: 3
prerequisites: [math/number-theory/congruences]
related: []
tags: [二次剩余, Legendre符号, 二次互反律, Jacobi符号]
---

# 二次剩余与 Legendre 符号

## 定位

同余方程中最基本的一类是二次同余 $x^2\equiv a\pmod p$。判断它是否有解、有多少解，并快速计算答案，是数论从"线性"走向"非线性"的第一步。Legendre 符号把"是否有解"压缩成 $\pm1$，Euler 判别法给出计算方法，二次互反律则把模数从大素数换小，形成可实际执行的计算流程；Jacobi 符号进一步把手算过程组织成算法。下一节点原根与指标将以原根为工具解决更一般的幂同余。

## 知识清单

- 二次剩余与二次非剩余的定义
- 模素数平方剩余的数量与分布
- Legendre 符号的定义与基本性质
- Euler 判别法
- 二次互反律与补充律 $(-1/p)$、$(2/p)$
- Gauss 引理
- 二次同余方程的求解（$p\equiv3\pmod4$ 的直接公式）
- 模素数幂与一般模的二次同余
- Jacobi 符号及其与 Legendre 符号的区别

## 核心内容

### 1. 二次剩余与 Legendre 符号

设 $p$ 为奇素数，$p\nmid a$。若存在整数 $x$ 使 $x^2\equiv a\pmod p$，则称 $a$ 为模 $p$ 的**二次剩余**；否则称为**二次非剩余**。定义 Legendre 符号

$$
\Big(\frac ap\Big)=
\begin{cases}
1, & a\text{ 是模 }p\text{ 的二次剩余},\\
-1, & a\text{ 是模 }p\text{ 的二次非剩余},\\
0, & p\mid a.
\end{cases}
$$

在模 $p$ 的非零剩余类中，平方映射 $x\mapsto x^2$ 是二对一的：$x$ 与 $-x$ 给出同一平方，且 $x\ne -x$（$p$ 为奇素数）。因此非零平方剩余恰好有 $(p-1)/2$ 个，其余 $(p-1)/2$ 个是非剩余；若把 $0$ 也算作平方，则模 $p$ 共有 $(p+1)/2$ 个平方。

### 2. Euler 判别法

**定理**：对奇素数 $p$ 与整数 $a$，

$$
\Big(\frac ap\Big)\equiv a^{(p-1)/2}\pmod p.
$$

证明要点：若 $p\mid a$，两边模 $p$ 都为 $0$。若 $p\nmid a$，由费马小定理 $a^{p-1}\equiv1$，故 $a^{(p-1)/2}\equiv\pm1$。另一方面，$a$ 是二次剩余当且仅当存在 $x$ 使 $x^2\equiv a$，此时

$$
a^{(p-1)/2}\equiv x^{p-1}\equiv1\pmod p.
$$

多项式 $X^{(p-1)/2}-1$ 在域 $\mathbb F_p$ 中至多有 $(p-1)/2$ 个根，而 $(p-1)/2$ 个二次剩余都是它的根，因此其余 $(p-1)/2$ 个非剩余必满足 $a^{(p-1)/2}\equiv-1$。这就证明了判别法。另一种证明可用原根（见下一节点）：非剩余在循环群 $\mathbb F_p^\times$ 中的指数为奇数。

### 3. 基本性质与二次互反律

由 Euler 判别法立即可得：

- **可乘性**：$\big(\frac{ab}p\big)=\big(\frac ap\big)\big(\frac bp\big)$，从而 $\big(\frac{a^2}p\big)=1$（$p\nmid a$）；
- **只依赖余数**：$a\equiv b\pmod p\Rightarrow\big(\frac ap\big)=\big(\frac bp\big)$；
- **补充律**：
$$
\Big(\frac{-1}p\Big)=(-1)^{(p-1)/2},\qquad
\Big(\frac 2p\Big)=(-1)^{(p^2-1)/8}.
$$
即 $\big(\frac{-1}p\big)=1\iff p\equiv1\pmod4$；$\big(\frac2p\big)=1\iff p\equiv\pm1\pmod8$。

**二次互反律**：设 $p,q$ 为不同的奇素数，则

$$
\Big(\frac pq\Big)\Big(\frac qp\Big)=(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}.
$$

换言之，若 $p,q$ 中至少一个 $\equiv1\pmod4$，则 $\big(\frac pq\big)=\big(\frac qp\big)$；若两者都 $\equiv3\pmod4$，则两者异号。互反律连同补充律使 Legendre 符号可以在对数时间内手算：不断把"大素数模小素数"翻转为"小素数模大素数"，并约去平方因子。

### 4. Gauss 引理

**引理**：设 $p$ 为奇素数，$p\nmid a$。对 $j=1,2,\dots,(p-1)/2$，把 $aj$ 模 $p$ 的最小非负余数记为 $r_j$，令 $N$ 为满足 $r_j>p/2$ 的 $j$ 的个数，则

$$
\Big(\frac ap\Big)=(-1)^N.
$$

证明思路：$aj\equiv r_j$，若 $r_j>p/2$ 就换成 $r_j-p$（其绝对值小于 $p/2$ 但取负号）；$\pm r_j$ 恰是 $1,\dots,(p-1)/2$ 的一个排列，乘积比较符号得 $a^{(p-1)/2}\equiv(-1)^N$，再用 Euler 判别法。

用 Gauss 引理可证补充律。以 $\big(\frac2p\big)$ 为例，取 $a=2$，$r_j=2j$ 在 $1\le j\le(p-1)/2$ 中取值；$2j>p/2\iff j>p/4$。按 $p\bmod 8$ 的四种情形数出 $N$ 的奇偶性，分别得 $p\equiv\pm1\pmod8$ 时 $N$ 偶、$p\equiv\pm3\pmod8$ 时 $N$ 奇，即 $\big(\frac2p\big)=(-1)^{(p^2-1)/8}$。

### 5. 解二次同余

当 $\big(\frac ap\big)=1$ 时，$x^2\equiv a\pmod p$ 恰有两个模 $p$ 解 $x\equiv\pm x_0$。求一个解的方法：

- 若 $p\equiv3\pmod4$，可直接取
$$
x_0\equiv a^{(p+1)/4}\pmod p,
$$
因为平方后 $x_0^2\equiv a^{(p+1)/2}=a\cdot a^{(p-1)/2}\equiv a$；
- 若 $p\equiv1\pmod4$，可用 Tonelli–Shanks 算法，或借助原根与指标表。

对模素数幂 $p^\alpha$：设 $p\nmid a$，则 $x^2\equiv a\pmod{p^\alpha}$ 有解当且仅当 $\big(\frac ap\big)=1$，且此时恰有 $2$ 个解（解可逐次提升：由模 $p^k$ 的解提升到模 $p^{k+1}$）。对 $2^\alpha$：若 $a$ 为奇数，则 $x^2\equiv a\pmod{2^\alpha}$ 有解当且仅当 $a\equiv1\pmod8$（$\alpha\ge3$），此时有 $4$ 个解；$\alpha=2$ 时有解当且仅当 $a\equiv1\pmod4$，有 $2$ 个解。一般模 $m$ 用中国剩余定理把各素数幂的解组合起来。

### 6. Jacobi 符号

对奇正整数 $n>1$，设 $n=\prod_i p_i^{\alpha_i}$ 为素因子分解，定义

$$
\Big(\frac an\Big)=\prod_i\Big(\frac a{p_i}\Big)^{\alpha_i},\qquad \Big(\frac a1\Big)=1.
$$

它保留 Legendre 符号的许多形式性质：关于分子可乘、关于分母可乘、只依赖 $a\bmod n$，并且满足互反律

$$
\Big(\frac an\Big)\Big(\frac na\Big)=(-1)^{\frac{a-1}{2}\cdot\frac{n-1}{2}}
$$

（$a,n$ 为互素的奇正整数，且下标分母一般取正奇数），以及补充律 $\big(\frac{-1}n\big)=(-1)^{(n-1)/2}$、$\big(\frac2n\big)=(-1)^{(n^2-1)/8}$。因此 Jacobi 符号可用于快速判断"若 Legendre 为 $-1$ 则一定非剩余"，并简化计算。

但必须注意：Jacobi 符号不是"是否有解"的判别器。当 $n$ 为合数时，

- $\big(\frac an\big)=-1$ 能推出 $a$ 不是模 $n$ 的平方；
- $\big(\frac an\big)=1$ 不能推出 $a$ 是模 $n$ 的平方。

例如 $\big(\frac2{15}\big)=\big(\frac23\big)\big(\frac25\big)=(-1)(-1)=1$，但 $2$ 不是模 $15$ 的平方（$x^2\bmod15$ 只取 $0,1,4,6,9,10$）。Euler 判别法也不能推广到合数分母：$\big(\frac2{15}\big)=1$，但 $2^{7}=128\equiv8\not\equiv1\pmod{15}$。判断模 $n$ 是否有解必须先分解 $n$，逐素数幂检验。

## 关键推导与直觉

**（1）Euler 判别法为什么成立。** 本质是有限域乘法群 $\mathbb F_p^\times$ 的循环结构：映射 $x\mapsto x^{(p-1)/2}$ 把平方元送到 $1$、非平方元送到 $-1$。也可以从"平方剩余恰好是半群中的偶次幂"理解：$\mathbb F_p^\times$ 的生成元 $g$ 的偶次幂都是平方，奇次幂都不是。多项式的根计数证明则不需要预先知道原根的存在性：$a$ 是平方 $\Rightarrow x^2-a=0$ 有根 $\Rightarrow$ 由费马定理 $a^{(p-1)/2}=1$，而多项式 $X^{(p-1)/2}-1$ 的根数恰好等于剩余数量。

**（2）Legendre 符号的乘法性来自指数加法。** 由 Euler 判别法，
$$
\Big(\frac{ab}p\Big)\equiv (ab)^{(p-1)/2}=a^{(p-1)/2}b^{(p-1)/2}\equiv\Big(\frac ap\Big)\Big(\frac bp\Big)\pmod p,
$$
两边都取值于 $\{\pm1\}$，模 $p$ 同余即相等。这条推导把"判断乘积是否为平方"化归为"分别判断再相乘"，是二次剩余计算的基础。

**（3）二次互反律的直观。** Gauss 引理把 $\big(\frac ap\big)$ 化为一个符号计数；对两个素数 $p,q$ 分别应用 Gauss 引理并把计数区域看作 $p\times q$ 矩形中的格点，两条计数路径（先看模 $p$ 再看模 $q$）之差只由边界上的格点数决定，而这恰好由 $p,q$ 模 $4$ 的余数控制，得到 $(-1)^{\frac{p-1}{2}\frac{q-1}{2}}$。这种"两个对称计数互相转换"的结构解释了互反律为什么成立，也解释了为什么它对两个奇素数才对称。

## 常见误区

- **误区**：$\big(\frac ap\big)=1$ 表示 $a$ 是某个整数的平方。→ **正解**：只表示 $a$ 是模 $p$ 的平方剩余，即存在整数 $x$ 使 $x^2\equiv a\pmod p$；例如 $\big(\frac27\big)=1$（因 $3^2\equiv2\pmod7$），但 $2$ 不是整数的平方。
- **误区**：Euler 判别法对任意模数成立，可以写成 $\big(\frac an\big)\equiv a^{(n-1)/2}\pmod n$。→ **正解**：Euler 判别法要求 $p$ 为奇素数的模；合数分母时该同余一般不成立，Jacobi 符号也不满足它。
- **误区**：Jacobi 符号等于 $1$ 就能推出有平方解。→ **正解**：$\big(\frac2{15}\big)=1$，但 $2$ 不是模 $15$ 的平方；Jacobi 为 $-1$ 才能断定非剩余，判断有解必须逐素数幂检查。
- **误区**：补充律记成 $\big(\frac2p\big)=1\iff p\equiv1\pmod8$。→ **正解**：应为 $p\equiv\pm1\pmod8$；$p\equiv7\pmod8$ 时也有 $\big(\frac2p\big)=1$。
- **误区**：二次互反律可直接用于 $p=q$ 或偶素数。→ **正解**：互反律要求 $p,q$ 为不同奇素数；$p=q$ 时 $\big(\frac pq\big)=0$（分母不整除分子），必须单独处理。
- **误区**：$\big(\frac{-1}p\big)=1$ 对任何奇素数成立。→ **正解**：$p\equiv1\pmod4$ 时为 $1$，$p\equiv3\pmod4$ 时为 $-1$。
- **误区**：非零平方剩余有 $(p-1)$ 个。→ **正解**：非零平方剩余有 $(p-1)/2$ 个；把 $0$ 算入后共 $(p+1)/2$ 个。

## 自查问题

1. 证明模奇素数 $p$ 的非零平方剩余恰有 $(p-1)/2$ 个，并说明平方剩余个数与 Legendre 符号取值的关系。
2. 叙述并证明 Euler 判别法；为什么它不能推广到合数模？
3. 写出补充律 $(-1/p)$、$(2/p)$ 及二次互反律的表达式，并说明如何用它们计算 $\big(\frac a p\big)$。
4. 叙述 Gauss 引理，并用它推导 $\big(\frac2p\big)$。
5. $x^2\equiv a\pmod p$ 何时有解？$p\equiv3\pmod4$ 时如何写出一个解？Jacobi 符号为何不能直接判定模合数的二次剩余？（见本节点习题 #1–#8）
