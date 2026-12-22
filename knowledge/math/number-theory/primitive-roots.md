---
id: math/number-theory/primitive-roots
title: 原根与指标
subject: math
course: 初等数论
courseSlug: number-theory
order: 4
difficulty: 3
prerequisites: [math/number-theory/quadratic-residues]
related: []
tags: [原根, 离散对数, 指标, 高次同余]
---

# 原根与指标

## 定位

Euler 定理保证 $a^{\varphi(m)}\equiv1\pmod m$，但使幂等于 $1$ 的最小指数可能远小于 $\varphi(m)$。本节点研究这个最小指数（阶），找出能让所有单位都表示为 $g^k$ 的"生成元"——原根，并把乘法化为加法（指标/离散对数）。这样，高次同余方程被化归为一次同余方程，二次剩余的 Legendre 符号也获得"指标奇偶性"的解释；同时，离散对数问题是 Diffie–Hellman 等密码体制的困难性基础。下一节点不定方程中的许多方法都以本节点的阶与原根结构为工具。

## 知识清单

- 模 $m$ 的阶的定义、存在条件与基本性质
- 阶的计算方法
- 原根的定义与存在性定理（$2,4,p^\alpha,2p^\alpha$）
- 原根的个数 $\varphi(\varphi(m))$
- 原根判定定理
- 指标（离散对数）及其运算性质
- 高次同余方程 $x^n\equiv a\pmod m$ 的判定与求解
- 离散对数问题与 Bull–Shanks 步骤复杂度

## 核心内容

### 1. 阶

设 $m\ge2$，$(a,m)=1$。由 Euler 定理，存在正整数 $k$ 使 $a^k\equiv1\pmod m$。称最小的这样的 $k$ 为 $a$ 模 $m$ 的**阶**，记作 $\operatorname{ord}_m(a)$。若 $(a,m)>1$，则 $a^k\equiv1\pmod m$ 不可能成立，故只对单位定义阶。

基本性质：

1. $\operatorname{ord}_m(a)\mid\varphi(m)$；
2. $a^k\equiv1\pmod m\iff \operatorname{ord}_m(a)\mid k$；特别地 $a^u\equiv a^v\pmod m\iff u\equiv v\pmod{\operatorname{ord}_m(a)}$；
3. $\operatorname{ord}_m(a^k)=\dfrac{\operatorname{ord}_m(a)}{\gcd(\operatorname{ord}_m(a),k)}$；
4. 在阶为 $N$ 的循环群中，阶恰好为 $d$（$d\mid N$）的元素有 $\varphi(d)$ 个。

计算 $\operatorname{ord}_m(a)$：先分解 $\varphi(m)=\prod q_i^{e_i}$，令 $r=\varphi(m)$，对每个素因子 $q_i$ 反复检验 $a^{r/q_i}\equiv1\pmod m$，若成立就令 $r\leftarrow r/q_i$，直到不能再除；最终的 $r$ 即阶。其正确性来自性质 2：$r$ 始终是 $\varphi(m)$ 的倍数且 $a^r\equiv1$，不能除去某个 $q_i$ 意味着 $q_i$ 的必要指数已保留。

### 2. 原根的存在性与个数

若 $(g,m)=1$ 且 $\operatorname{ord}_m(g)=\varphi(m)$，则称 $g$ 为模 $m$ 的**原根**。此时 $g^0,g^1,\dots,g^{\varphi(m)-1}$ 遍历所有模 $m$ 的单位，即 $(\mathbb Z/m\mathbb Z)^\times$ 是循环群。

**定理**（原根存在性）：$m\ge2$ 时模 $m$ 原根存在，当且仅当
$$
m=2,\ 4,\ p^\alpha,\ 2p^\alpha,
$$
其中 $p$ 为奇素数，$\alpha\ge1$。

**原根个数**：当模 $m$ 的原根存在时，原根恰好有 $\varphi(\varphi(m))$ 个。因为循环群中生成元个数等于 $\varphi$ 在其阶上的取值。

原根并非对所有模都存在。例如 $m=8$ 时单位 $1,3,5,7$ 都满足 $a^2\equiv1\pmod8$，而 $\varphi(8)=4$，没有阶为 $4$ 的元素；$m=15$ 时 $(\mathbb Z/15\mathbb Z)^\times\cong C_2\times C_4$，也不是循环群。

### 3. 原根的判定与提升

**判定定理**：设 $g$ 与 $m$ 互素。$g$ 是模 $m$ 的原根当且仅当对 $\varphi(m)$ 的每个素因子 $q$，
$$
g^{\varphi(m)/q}\not\equiv1\pmod m.
$$

必要性显然：若 $g$ 是原根，则 $\operatorname{ord}(g)=\varphi(m)$，而 $\varphi(m)/q<\varphi(m)$。充分性：若 $\operatorname{ord}(g)=d<\varphi(m)$，则 $d\mid\varphi(m)$ 且 $\varphi(m)/d>1$ 有素因子 $q$。于是 $d\mid\varphi(m)/q$，由阶的性质得 $g^{\varphi(m)/q}\equiv1$，与条件矛盾。

**提升**：若 $g$ 是模奇素数 $p$ 的原根，则 $g$ 与 $g+p$ 中至少有一个是模 $p^2$ 的原根（事实上当 $g^{p-1}\not\equiv1\pmod{p^2}$ 时 $g$ 已是；否则 $g+p$ 是）。一旦 $h$ 是模 $p^2$ 的原根，则 $h$ 也是所有 $p^\alpha$（$\alpha\ge2$）的原根：此时 $h^{p-1}=1+pu$ 且 $p\nmid u$，由二项式展开 $h^{p^{k-1}(p-1)}\equiv1+p^ku\not\equiv1\pmod{p^{k+1}}$，取 $k=\alpha-1$ 知阶含因子 $p^{\alpha-1}$；又因 $h$ 模 $p$ 为原根，阶含因子 $p-1$。两者互素，阶被 $p^{\alpha-1}(p-1)=\varphi(p^\alpha)$ 整除，故等于它。对 $2p^\alpha$：取模 $p^\alpha$ 的奇原根（若原根为偶数则加 $p^\alpha$），由 $(2,p^\alpha)=1$ 及奇数模 $2$ 的阶为 $1$，它在模 $2p^\alpha$ 下的阶仍为 $\varphi(p^\alpha)=\varphi(2p^\alpha)$。

### 4. 指标与离散对数

设模 $m$ 存在原根 $g$。对任意单位 $a$，存在唯一的 $r\bmod\varphi(m)$ 使
$$
a\equiv g^r\pmod m,
$$
称 $r$ 为 $a$（关于 $g$）的**指标**，记作 $\operatorname{ind}_g(a)$ 或 $\log_g a$。由定义立即得到

$$
\operatorname{ind}_g(ab)\equiv \operatorname{ind}_g(a)+\operatorname{ind}_g(b)\pmod{\varphi(m)},\qquad
\operatorname{ind}_g(a^k)\equiv k\operatorname{ind}_g(a)\pmod{\varphi(m)}.
$$

指标把模 $m$ 的单位乘法翻译成模 $\varphi(m)$ 的加法。若需要反复计算，可先列出 $g^0,g^1,\dots$ 的指标表。对 $m=p$ 奇素数，$g$ 是模 $p$ 的原根时 $\big(\frac gp\big)=-1$，且 $g^{(p-1)/2}\equiv-1$。由于 $a=g^r$，

$$
\Big(\frac ap\Big)=(-1)^r=\begin{cases}1,&r\text{ 为偶数},\\-1,&r\text{ 为奇数},\end{cases}
$$

即二次剩余恰好是 $g$ 的偶次幂，非零平方类有 $(p-1)/2$ 个，与非剩余类平分。

**离散对数问题**（DLP）：给定 $g,y$ 为循环群中的元素，求 $r$ 使 $g^r=y$。小群用指标表；一般用**小步大步**（Baby-step Giant-step）：取 $n=\lceil\sqrt N\rceil$，算 $g^j$（$0\le j<n$）建表，再算 $y(g^{-n})^i$（$0\le i<n$）造表查表，时间与空间均为 $O(\sqrt N)$。若 $N$ 的素因子都不大，Pohlig–Hellman 可进一步降至各个素数幂分量。

### 5. 高次同余方程

设模 $m$ 有原根 $g$，$(a,m)=1$，$N=\varphi(m)$。解
$$
x^n\equiv a\pmod m.
$$
写 $x\equiv g^y$，$a\equiv g^b$（$b=\operatorname{ind}_g(a)$），则方程等价于一次同余方程
$$
n y\equiv b\pmod N.
$$
其有解当且仅当
$$
d=\gcd(n,N)\mid b,
$$
此时解数为 $d$（模 $N$，从而给出 $d$ 个 $x$ 模 $m$）。条件 $d\mid b$ 也可以写成 $a^{N/d}\equiv1\pmod m$。特别地，对奇素数 $p$，$x^n\equiv a\pmod p$（$p\nmid a$）有解当且仅当
$$
a^{(p-1)/d}\equiv1\pmod p,\qquad d=\gcd(n,p-1),
$$
此时恰有 $d$ 个解。取 $n=2$ 时 $d=2$，条件恰好是 $a^{(p-1)/2}\equiv1\pmod p$，回到二次剩余的 Euler 判别法。

### 6. 应用

- **Diffie–Hellman 密钥交换**：公开素数 $p$ 与原根 $g$，甲选 $a$，发 $g^a$；乙选 $b$，发 $g^b$；双方得到 $g^{ab}$。窃听者要由 $g^a,g^b$ 求 $g^{ab}$，核心障碍是离散对数问题。
- **原根作为伪随机生成的周期**：若用 $g^k\bmod p$ 作序列，原根的周期达到 $p-1$，非原根则提前循环。
- **算法复杂性提醒**：$O(\sqrt N)$ 对 $N\approx p$ 仍是指数级于输入位数，因而 $p$ 需取足够大；但若 $p-1$ 光滑，Pohlig–Hellman 会显著降低安全性，故密码学中常选 $p$ 使 $p-1$ 含大素因子。

## 关键推导与直觉

**（1）阶的"除法检验"为什么正确。** 设 $N=\varphi(m)$，$d=\operatorname{ord}(g)$。因为 $d\mid N$，可写 $d=\prod q_i^{\beta_i}$、$N=\prod q_i^{e_i}$。若 $\beta_i<e_i$，则 $d\mid N/q_i$，于是 $g^{N/q_i}\equiv1$；反之，若 $g^{N/q_i}\equiv1$，则 $d\mid N/q_i$，即 $\beta_i\le e_i-1$。所以反复检验 $g^{N/q_i}$ 是否等于 $1$，就能把每个素因子的指数精确降到 $\beta_i$。

**（2）模素数原根存在性的证明框架。** 设 $p-1=\prod p_i^{e_i}$。多项式 $X^{(p-1)/p_i}-1$ 的次数小于 $p-1$，在域 $\mathbb F_p$ 中根数至多 $(p-1)/p_i$，所以存在 $a_i$ 使 $a_i^{(p-1)/p_i}\not\equiv1$。于是 $a_i$ 的阶被 $p_i^{e_i}$ 整除：若 $p_i^{e_i}\nmid \operatorname{ord}(a_i)$，则 $\operatorname{ord}(a_i)\mid(p-1)/p_i$，矛盾。把 $a_i$ 适当取幂得到阶恰好为 $p_i^{e_i}$ 的元素 $b_i$；各 $b_i$ 的阶两两互素，乘积的阶为 $\prod p_i^{e_i}=p-1$。这个论证只用到乘法群有限与多项式根数，因而对任意有限域的乘法群也成立。

**（3）指标化归的直观。** 原根 $g$ 把循环群 $(\mathbb Z/m\mathbb Z)^\times$ 同构到加法群 $\mathbb Z/\varphi(m)\mathbb Z$：乘法 $ab\mapsto r+s$，乘方 $a^k\mapsto kr$。因此二次剩余的判定变成"指标是否为偶数"，高次方程 $x^n=a$ 的可解性变成"$ny=b$ 是否有解"，核心条件就是 $d\mid b$。离散对数则是这个同构的逆映射，逆映射的计算困难正是密码学安全性的来源。

## 常见误区

- **误区**：对任意 $a$ 与 $m$ 都有 $\operatorname{ord}_m(a)$。→ **正解**：只有 $(a,m)=1$ 时幂才会回到 $1$；若 $(a,m)>1$，$a^k$ 永远被 $m$ 的非平凡因子整除，不可能 $\equiv1\pmod m$。
- **误区**：$a$ 的阶就是 $\varphi(m)$。→ **正解**：阶是 $\varphi(m)$ 的某个约数，只有原根才达到 $\varphi(m)$；例如模 $11$ 时 $3^5\equiv1$，阶为 $5$ 而不是 $10$。
- **误区**：每个模 $m$ 都有原根，且原根个数为 $\varphi(\varphi(m))$。→ **正解**：只有 $2,4,p^\alpha,2p^\alpha$ 有原根；例如 $m=8,15$ 都没有，$\varphi(\varphi(8))=2$ 只是形式计算，不能当个数。
- **误区**：原根判定只需检验 $g^{\varphi(m)/2}\not\equiv1$。→ **正解**：必须对 $\varphi(m)$ 的**所有**素因子 $q$ 检验 $g^{\varphi(m)/q}\not\equiv1$；只检验一个素因子无法排除阶缺其他素因子的情形。
- **误区**：$g$ 是模 $p$ 的原根就一定是模 $p^2$ 的原根。→ **正解**：不一定；若 $g^{p-1}\equiv1\pmod{p^2}$，要换用 $g+p$ 再检验，提升后的原根才保证对更高次幂仍为原根。
- **误区**：$x^n\equiv a\pmod m$ 只要 $d\mid b$ 就有解，解数恒为 $N/d$。→ **正解**：解数是 $d=\gcd(n,N)$（有解时），不是 $N/d$；$N/d$ 是"$n$ 次幂的取值个数"，两者恰成对偶。
- **误区**：离散对数总能用多项式时间"公式"算出。→ **正解**：一般群中 DLP 是计算困难问题，已知通用算法如 BSGS 为 $O(\sqrt N)$；仅当群阶光滑或特殊结构时才高效。

## 自查问题

1. 写出阶的四条基本性质并证明其中"阶整除 $\varphi(m)$"与"阶的除法计算法"的根据。
2. 叙述模 $m$ 原根存在的充要条件与原根个数；为什么模 $8$ 没有原根？
3. 证明原根判定定理；说明 $g$ 是模 $p$ 的原根但未必是模 $p^2$ 的原根时应如何处理。
4. 叙述指标的定义与乘法、乘方性质，并解释二次剩余与指标奇偶性的关系。
5. 如何判断 $x^n\equiv a\pmod p$ 是否有解、有几个解？解数为何是 $\gcd(n,p-1)$？小步大步算法的复杂度是多少？（见本节点习题 #1–#8）
