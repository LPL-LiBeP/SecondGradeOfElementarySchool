---
id: math/number-theory/congruences
title: 同余与剩余系
subject: math
course: 初等数论
courseSlug: number-theory
order: 2
difficulty: 2
prerequisites: [math/number-theory/divisibility]
related: []
tags: [同余, 中国剩余定理, 完全剩余系, 欧拉函数]
---

# 同余与剩余系

## 定位

同余把"整除"改写为一种等价关系，使我们可以像做等式运算一样处理余数，同时保留模的信息。它是数论的计算引擎：欧拉定理、费马小定理、线性同余与一次同余组都建立于此，也为后面的二次剩余、原根和 RSA 等应用提供语言。读者应熟练掌握辗转相除法与算术基本定理。

## 知识清单

- 同余的定义、等价关系与运算性质
- 剩余类与完全剩余系
- 简化剩余系与欧拉函数 $\varphi(m)$
- 欧拉定理与费马小定理
- 模逆元与扩展欧几里得算法
- 线性同余方程 $ax\equiv b\pmod m$ 的解
- 中国剩余定理（CRT）及其证明
- Wilson 定理
- 同余在整除判定与末位数字计算中的应用

## 核心内容

### 1. 同余的定义与运算

设 $m$ 为正整数。若 $m\mid(a-b)$，则称 $a$ 与 $b$ 模 $m$ 同余，记 $a\equiv b\pmod m$；否则记 $a\not\equiv b\pmod m$。等价地说，$a,b$ 除以 $m$ 的余数相同。由定义立即得到：

- 同余是等价关系（自反、对称、传递）；
- 若 $a\equiv b$，$c\equiv d\pmod m$，则 $a\pm c\equiv b\pm d$，$ac\equiv bd\pmod m$，$a^n\equiv b^n\pmod m$（$n\ge1$）；
- $a\equiv b\pmod m\iff a+km\equiv b\pmod m$ 对任意整数 $k$ 成立；
- 若 $d>0$ 且 $d\mid m$，则 $a\equiv b\pmod m\Rightarrow a\equiv b\pmod d$。

**消去律**：$ac\equiv bc\pmod m$ 当且仅当 $a\equiv b\pmod{m/\gcd(c,m)}$。因此当 $\gcd(c,m)=1$ 时才可以两边同时约去 $c$；否则模数要缩小 $\gcd(c,m)$。这是同余运算与普通等式最容易混淆之处。

**模逆元**：若 $\gcd(a,m)=1$，则存在唯一的 $a^{-1}\pmod m$ 使 $aa^{-1}\equiv1\pmod m$，可用扩展欧几里得算法由 $ua+vm=1$ 取 $u$ 得到。一般地 $a$ 在模 $m$ 下可逆 $\iff\gcd(a,m)=1$。

### 2. 剩余系与欧拉函数

模 $m$ 的剩余类把整数分成 $m$ 个等价类；每个类取一个代表，得到 $m$ 个整数。若这 $m$ 个整数模 $m$ 两两不同余，则称它们为一个**完全剩余系**（完全剩余系简称完系），典型代表是 $0,1,\dots,m-1$。有性质：若 $\gcd(k,m)=1$，$a_1,\dots,a_m$ 是完系，则 $ka_1+b,\dots,ka_m+b$ 仍是完系，因为 $ka_i+b\equiv ka_j+b\Rightarrow m\mid k(a_i-a_j)\Rightarrow m\mid(a_i-a_j)$。

在与 $m$ 互素的剩余类中，每类取一个代表，得到 **简化剩余系**，其个数记作 $\varphi(m)$，称为欧拉函数。也就是说 $\varphi(m)$ 是 $1\le a\le m$ 中与 $m$ 互素的整数个数。基本公式：

$$
\varphi(m)=m\prod_{p\mid m}\Big(1-\frac1p\Big),
$$

其中乘积遍历 $m$ 的所有不同素因子；若 $\gcd(m,n)=1$，则 $\varphi(mn)=\varphi(m)\varphi(n)$。特别地，若 $p$ 为素数，则 $\varphi(p)=p-1$、$\varphi(p^\alpha)=p^{\alpha-1}(p-1)$。还有 $\sum_{d\mid m}\varphi(d)=m$。

### 3. 欧拉定理与费马小定理

**欧拉定理**：若 $\gcd(a,m)=1$，则

$$
a^{\varphi(m)}\equiv1\pmod m.
$$

证明：设 $r_1,\dots,r_{\varphi(m)}$ 是模 $m$ 的一个简化剩余系。由于 $\gcd(a,m)=1$，$ar_1,\dots,ar_{\varphi(m)}$ 仍两两不同余且都与 $m$ 互素，因此也是简化剩余系，从而集合相同（按模 $m$ 意义）。于是

$$
\prod_{i=1}^{\varphi(m)} ar_i\equiv\prod_{i=1}^{\varphi(m)}r_i\pmod m.
$$

每个 $r_i$ 可逆，两边约去 $\prod r_i$ 得 $a^{\varphi(m)}\equiv1\pmod m$。

**费马小定理**：设 $p$ 为素数。若 $p\nmid a$，则

$$
a^{p-1}\equiv1\pmod p.
$$

任意整数 $a$ 都有 $a^p\equiv a\pmod p$。前者是欧拉定理在 $m=p$ 时的特例（$\varphi(p)=p-1$）；后者由前者在 $p\nmid a$ 时乘 $a$ 得到，$p\mid a$ 时两边都为 $0$。

### 4. 线性同余方程

方程 $ax\equiv b\pmod m$ 有解当且仅当

$$
g=\gcd(a,m)\mid b.
$$

有解时，模 $m$ 下恰有 $g$ 个解。推导：$ax\equiv b\pmod m\iff ax-b=my$，即线性不定方程 $ax-my=b$，它能解恰由 $\gcd(a,m)\mid b$ 保证。若 $g\mid b$，令 $a'=a/g,\ b'=b/g,\ m'=m/g$，则原同余等价于

$$
a'x\equiv b'\pmod{m'},\qquad \gcd(a',m')=1,
$$

在模 $m'$ 下有唯一解 $x_0$。它在模 $m$ 下提升为

$$
x\equiv x_0+\frac{m}{g}t\pmod m,\qquad t=0,1,\dots,g-1,
$$

这 $g$ 个解两两不同余。用扩展欧几里得求出 $a'$ 模 $m'$ 的逆即可具体求出 $x_0$。

### 5. 中国剩余定理

**定理**：设 $m_1,\dots,m_k$ 两两互素，则同余组

$$
x\equiv a_i\pmod{m_i}\quad(i=1,\dots,k)
$$

对模 $M=m_1\cdots m_k$ 有唯一解。

**构造性证明**：令 $M_i=M/m_i$，则 $\gcd(M_i,m_i)=1$，取 $y_i$ 为 $M_i$ 模 $m_i$ 的逆，即 $M_iy_i\equiv1\pmod{m_i}$。令

$$
x\equiv\sum_{i=1}^k a_iM_iy_i\pmod M.
$$

对第 $j$ 项，当 $i\ne j$ 时 $m_j\mid M_i$，该项模 $m_j$ 为 $0$；当 $i=j$ 时 $a_jM_jy_j\equiv a_j\pmod{m_j}$。因此 $x\equiv a_j\pmod{m_j}$。

解的唯一性：若 $x,y$ 都满足，则 $m_i\mid(x-y)$ 对所有 $i$；由于 $m_i$ 两两互素，$M\mid(x-y)$，故模 $M$ 唯一。若同余组的模不两两互素，则需额外的相容条件 $a_i\equiv a_j\pmod{\gcd(m_i,m_j)}$，满足时可将模分解为素数幂后逐块处理。

例：解 $x\equiv2\pmod3$、$x\equiv3\pmod5$、$x\equiv2\pmod7$。$M=105$，$M_1=35$、$35^{-1}\equiv2\pmod3$；$M_2=21$、$21^{-1}\equiv1\pmod5$；$M_3=15$、$15^{-1}\equiv1\pmod7$。于是

$$
x\equiv 2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1=233\equiv23\pmod{105}.
$$

### 6. Wilson 定理与计算应用

**Wilson 定理**：$p$ 为素数 $\iff (p-1)!\equiv-1\pmod p$（$p>1$）。

证明（$\Rightarrow$）：对 $p$ 素数，$1,2,\dots,p-1$ 中每个元素都有模 $p$ 的逆。除了 $1$ 与 $p-1$ 外，其余元素与逆元两两配对，每对乘积 $\equiv1$，故

$$
(p-1)!\equiv1\cdot(p-1)\equiv-1\pmod p.
$$

反方向：若 $n>1$ 为合数，取 $n$ 的素因子 $q$，则 $q\le n-1$，$q\mid(n-1)!$；但 $q\mid n$，若 $(n-1)!\equiv-1\pmod n$ 则 $n\mid(n-1)!+1$，从而 $q\mid1$，矛盾。故 $n$ 必为素数。

同余还可用于求大数的末位数字（模 $10,100$）和整除判定（如模 $9,11$）；关键是先用费马/欧拉定理把指数降下来，再用快速幂计算。

## 关键推导与直觉

**（1）欧拉定理的"置换"直觉。** 乘以 $a$ 在简化剩余系上定义一个置换：$r\mapsto ar\bmod m$。置换不改变全部元素的乘积，所以 $\prod(ar_i)\equiv\prod r_i$，约去乘积即得 $a^{\varphi(m)}\equiv1$。这条思路说明：欧拉定理不是关于某个特殊数的巧合，而是"与 $m$ 互素的剩余类在乘法下构成有限群"这一事实的体现；$\varphi(m)$ 就是这个群的元素个数。

**（2）中国剩余定理的"开关"构造。** $M_iy_i$ 的性质是：它模 $m_j$ 等于 $0$（$j\ne i$），模 $m_i$ 等于 $1$。因此 $a_iM_iy_i$ 像一个只在第 $i$ 个坐标上取值为 $a_i$ 的"开关"。把 $k$ 个开关相加就同时满足所有条件。唯一性来自两两互素：若两个解之差被每个 $m_i$ 整除，就被乘积 $M$ 整除。这一构造与向量空间的基表示如出一辙。

**（3）线性同余解数的来源。** $ax\equiv b\pmod m$ 的"$g$ 个解"不是重复计算：模 $m$ 下 $x$ 与 $x+m/g$ 会给出同一个同余类变化，但它们对应不同的模 $m$ 剩余类。约化后模 $m/g$ 只有一个解，提升回模 $m$ 时多出 $g$ 个不同的代表。理解这一点可以避免"解数算错"。

## 常见误区

- **误区**：同余式两边可以像等式一样随意约去。→ **正解**：只有 $\gcd(c,m)=1$ 时才能直接约；一般 $ac\equiv bc\pmod m\Rightarrow a\equiv b\pmod{m/\gcd(c,m)}$。
- **误区**：$\varphi(m)=m-1$ 对任意 $m$ 成立。→ **正解**：只有素数才成立；一般公式为 $m\prod_{p\mid m}(1-1/p)$，例如 $\varphi(8)=4$。
- **误区**：欧拉定理对任意 $a$ 成立。→ **正解**：必须 $\gcd(a,m)=1$；费马小定理也要求 $p\nmid a$（形式 $a^p\equiv a$ 对所有 $a$ 成立）。
- **误区**：线性同余 $ax\equiv b\pmod m$ 有解时解唯一。→ **正解**：当 $g=\gcd(a,m)>1$ 且 $g\mid b$ 时有 $g$ 个模 $m$ 的解；只有 $g=1$ 时唯一。
- **误区**：中国剩余定理对任意模都适用。→ **正解**：要求模两两互素；不互素时须先检验 $a_i\equiv a_j\pmod{\gcd(m_i,m_j)}$，再合并。
- **误区**：费马小定理的逆命题成立：若 $a^{n-1}\equiv1\pmod n$ 则 $n$ 素数。→ **正解**：不成立，Carmichael 数（如 $561=3\cdot11\cdot17$）对与 $n$ 互素的 $a$ 都满足该同余却是合数。
- **误区**：完全剩余系与简化剩余系是一回事。→ **正解**：完全剩余系有 $m$ 个代表，简化剩余系只取与 $m$ 互素的 $\varphi(m)$ 个代表；后者用于乘法结构，前者用于加法覆盖。

## 自查问题

1. 证明同余的传送、四则运算性质，并写出一般消去律的条件。
2. 欧拉函数 $\varphi(m)$ 如何计算？证明 $\varphi(mn)=\varphi(m)\varphi(n)$（$\gcd(m,n)=1$）。
3. 用简化剩余系论证欧拉定理；由此推出费马小定理。
4. 线性同余 $ax\equiv b\pmod m$ 何时有解？解有几个？如何求出全部解？
5. 叙述并证明中国剩余定理，并用它求解一个具体同余组；Wilson 定理的逆为什么成立？（见本节点习题 #1–#8）
