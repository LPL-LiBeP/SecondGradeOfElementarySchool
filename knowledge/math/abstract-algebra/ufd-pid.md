---
id: math/abstract-algebra/ufd-pid
title: 整环、唯一分解整环与主理想整环
subject: math
course: 抽象代数
courseSlug: abstract-algebra
order: 6
difficulty: 4
prerequisites: [math/abstract-algebra/rings-ideals]
related: []
tags: [整环, UFD, PID, 欧氏环, 不可约元]
---

# 整环、唯一分解整环与主理想整环

## 定位

整数的唯一分解定理可以推广到哪些环？不可约元与素元何时一致？主理想整环为什么自动有唯一分解？本节点建立"欧氏环 $\Rightarrow$ 主理想整环 $\Rightarrow$ 唯一分解整环"的层次，并用 $\mathbb{Z}$、$F[x]$、$\mathbb{Z}[i]$、$\mathbb{Z}[x]$、$\mathbb{Z}[\sqrt{-5}]$ 等例子刻画边界。它是域扩张、代数数论与多项式可约性判定的基础。

## 知识清单

- 整环中的整除、单位、相伴
- 不可约元与素元；二者的关系
- 唯一分解整环（UFD）的定义与基本性质
- 主理想整环（PID）的定义
- 欧氏环（ED）的定义与例子
- 欧氏环 $\Rightarrow$ PID $\Rightarrow$ UFD 的证明链
- PID 中不可约元与素元一致；UFD 的等价刻画
- 高斯引理与 $\mathbb{Z}[x]$、$F[x]$ 的分解性质
- 反例：$\mathbb{Z}[x]$ 是 UFD 不是 PID；$\mathbb{Z}[\sqrt{-5}]$ 不是 UFD
- 因子分解与理想分解的联系

## 核心内容

### 1. 整除、单位与相伴

设 $R$ 为整环。$a\mid b$ 指存在 $c\in R$ 使 $b=ac$。$u\in R$ 称为**单位**，若存在 $v$ 使 $uv=1$；整除 $1$ 的元素就是单位。$a,b$ **相伴**（记 $a\sim b$），若 $a=ub$，$u$ 为单位。相伴的两个元素互相整除，反之在整环中互相整除必相伴（若 $a=ub$、$b=va$，则 $uv=1$，单边可逆即双边可逆）。

非零非单位的元素 $p$ 称为**不可约元**，若 $p=ab$ 必 $a$ 或 $b$ 为单位。称 $p$ **素元**，若 $p\mid ab\Rightarrow p\mid a$ 或 $p\mid b$。在整环中素元一定不可约：若 $p=ab$ 且 $a,b$ 均非单位，则 $p\mid ab$ 但 $p\nmid a$ 且 $p\nmid b$（若 $p\mid a$，设 $a=pc$，则 $p=pcb$，消去 $p$ 得 $cb=1$，$b$ 为单位，矛盾）。反之不可约不一定素（下例）。

**反例**：$R=\mathbb{Z}[\sqrt{-5}]=\{a+b\sqrt{-5}:a,b\in\mathbb{Z}\}$。$2$ 不可约（若 $2=\alpha\beta$，取范数 $N(a+b\sqrt{-5})=a^2+5b^2$，则 $N(\alpha)N(\beta)=4$，而 $N(\alpha)=2$ 无整数解，故分解必有一个范数为 $1$ 即单位），但 $2\mid(1+\sqrt{-5})(1-\sqrt{-5})=6$，而 $2\nmid1\pm\sqrt{-5}$（商不在环中），所以 $2$ 不素。这说明"不可约 $\Rightarrow$ 素"需要额外条件。

### 2. 唯一分解整环（UFD）

整环 $R$ 称为 **UFD**，若每个非零非单位元素都可写成有限个不可约元之积，且分解在"不计次序、不计单位因子"的意义下唯一：若

$$
a=p_1p_2\cdots p_m=q_1q_2\cdots q_n
$$

（$p_i,q_j$ 不可约），则 $m=n$，且适当重排后 $q_i\sim p_i$ 对一切 $i$。$\mathbb{Z}$、$F[x]$（$F$ 为域）是 UFD。

在 UFD 中，不可约元与素元一致。证明：设 $p$ 不可约且 $p\mid ab$，写 $ab=pc$；把 $a,b,c$ 分解为不可约元乘积并比较两边分解，$p$ 必与 $a$ 或 $b$ 的某个不可约因子相伴，故 $p\mid a$ 或 $p\mid b$。

### 3. 主理想整环（PID）

整环 $R$ 称为 **PID**，若每个理想都是主理想：对任意理想 $I$ 存在 $a$ 使 $I=(a)$。$\mathbb{Z}$ 是 PID（理想 $n\mathbb{Z}$）；域 $F$ 上 $F[x]$ 是 PID（由带余除法或最大公因式）；$\mathbb{Z}[x]$ 不是 PID：理想 $(2,x)$ 若为主理想 $(p)$，则 $p$ 需整除 $2$ 与 $x$，只能是单位，于是 $(p)=R$，但 $\mathbb{Z}[x]/(2,x)\cong\mathbb{F}_2$ 非零，矛盾。

PID 的性质：若 $(a)$ 是极大/素理想，则 $a$ 不可约/素；反过来在 PID 中不可约元 $p$ 生成极大理想，因为 $(p)$ 与 $(q)$ 之间若有更大理想 $(a)$，取 $(a)+(p)=(d)$，由 max 性得 $d$ 与 $p$ 或 $p$ 与... 可用整除性论证 $d$ 为单位或与 $p$ 相伴。PID 中最大公因式总存在，Bézout 等式 $ua+vb=d$ 也总存在（$d$ 生成理想 $(a,b)$）。

### 4. 欧氏环（ED）

整环 $R$ 称为**欧氏环**，若存在函数（范数）$\delta:R\setminus\{0\}\to\mathbb{Z}_{\ge0}$，使对任意 $a,b\in R$，$b\ne0$，存在 $q,r\in R$ 满足

$$
a=bq+r,\qquad r=0\ \text{或}\ \delta(r)<\delta(b).
$$

$\mathbb{Z}$（$\delta=|\cdot|$）是 ED；$F[x]$（$\delta=\deg$）是 ED；$\mathbb{Z}[i]$（$\delta=N(a+bi)=a^2+b^2$，高斯整数环）是 ED，带余除法用复数除法取最近整数坐标；$\mathbb{Z}[\omega]$（$\omega=\mathrm{e}^{2\pi i/3}$）也是 ED（艾森斯坦整数环）。注意 $\mathbb{Z}[\sqrt{-5}]$ 不是 ED，甚至不是 UFD。

### 5. 层次定理：ED $\Rightarrow$ PID $\Rightarrow$ UFD

**定理**：欧氏环 $\Rightarrow$ 主理想整环 $\Rightarrow$ 唯一分解整环。

**ED $\Rightarrow$ PID**：取理想 $I\ne0$，在 $I\setminus\{0\}$ 中取 $\delta$ 最小的 $b$。对任意 $a\in I$，作带余除法 $a=bq+r$，$r=0$ 或 $\delta(r)<\delta(b)$；但 $r=a-bq\in I$，由 $b$ 的选择，若 $r\ne0$ 会与 $\delta$ 最小矛盾，故 $r=0$，$a\in(b)$，$I=(b)$。

**PID $\Rightarrow$ UFD**：先证不可约 $\Rightarrow$ 素（用 $(a,b)$ 为 PID 中主理想）。再证分解存在性：若某个非零非单位元 $a$ 不能分解，则不断写 $a=a_1b_1$ 得升链 $(a)\subsetneq(a_1)\subsetneq\cdots$。PID 中升链稳定（对链并取生成元，因为理想并仍为理想，是主理想 $(c)$，$c$ 属于链中某项），得矛盾，故分解存在。唯一性由"不可约即素"逐个比较因子得到。

所以 $\mathbb{Z}$、$F[x]$、$\mathbb{Z}[i]$ 都是 UFD。但 $\mathbb{Z}[x]$ 是 UFD（由 $\mathbb{Z}$ 是 UFD 加高斯引理），却不是 PID，所以两个层级之间的逆命题不成立。

### 6. 高斯引理与 $\mathbb{Z}[x]$

称 $f\in\mathbb{Z}[x]$ 为**本原多项式**，若其系数的最大公因数为 $1$。**高斯引理**：本原多项式之积仍本原（用素数模 $p$ 的考虑：若乘积被 $p$ 整除所有系数，则 $f,g$ 之一被 $p$ 整除所有系数）。推论：$f\in\mathbb{Z}[x]$ 在 $\mathbb{Q}[x]$ 中可约 $\iff$ 它在 $\mathbb{Z}[x]$ 中可约成两个次数更低的正次数整系数多项式。若 $R$ 是 UFD，则 $R[x]$ 是 UFD（高斯引理的一般形式）；因此 $\mathbb{Z}[x]$ 是 UFD，而 $\mathbb{Z}[\sqrt{-5}]$ 不是 UFD——后者不是"$R[x]$ 型"的环。

### 7. 反例：$\mathbb{Z}[\sqrt{-5}]$

考虑 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$。取范数 $N(a+b\sqrt{-5})=a^2+5b^2$，它是乘法性的正整数，$N(x)=1$ 当且仅当 $x$ 为单位。$2,3,1\pm\sqrt{-5}$ 都不可约：若分解，因子范数分别须为 $2$（无解）、$3$（无解）、$6=2\cdot3$（因子范数 $2$ 或 $3$ 均无解）。因此 $6$ 有两种不可约分解，且因子不相伴，故 $\mathbb{Z}[\sqrt{-5}]$ 不是 UFD。这里的障碍是类数为 $2$：环中缺少足够多的因子，理想 $(2,1+\sqrt{-5})$ 不是主理想，但平方后是主理想，说明"理想分解唯一"比"元素分解唯一"更普遍（Dedekind 整环）。

## 关键推导与直觉

### 为什么 UFD 中不可约就是素

素性 $p\mid ab\Rightarrow p\mid a$ 或 $p\mid b$ 是"不可约因子不能在分解中消散"的要求。若 $p$ 不可约且 $p\mid ab$，把 $a,b$ 分解为不可约乘积，$p$ 出现在 $ab$ 的分解里；唯一分解保证 $p$ 必须与 $a$ 或 $b$ 的某个因子相伴。若没有唯一分解（如 $\mathbb{Z}[\sqrt{-5}]$），$2$ 能在 $6=(1+\sqrt{-5})(1-\sqrt{-5})$ 的两种分解中"消失"，于是不可约却不素。

### PID 为什么保证分解存在

在 PID 中，理想的升链会稳定（Noether 性），这排除了"不断分解不终止"的可能。反过来分解唯一性靠不可约即素，验证每个素因子匹配。所以 PID $\Rightarrow$ UFD 的证明是两条：链条件给出存在性，素性给出唯一性。

### 欧氏范数的作用

欧氏环的范数充当"大小"，使得每次带余除法都把"余项"变小，从而最小元生成理想、从而最大公因式可用辗转相除求得。$\mathbb{Z}$ 用绝对值、$F[x]$ 用次数、$\mathbb{Z}[i]$ 用模平方。这就是为什么欧氏环是最"好算"的环。

## 常见误区

- **误区：不可约元一定是素元。** → 正解：只在 UFD（或更弱的 GCD 域）中成立；$\mathbb{Z}[\sqrt{-5}]$ 中 $2$ 不可约但不素。
- **误区：PID 与 UFD 等价。** → 正解：PID $\Rightarrow$ UFD，反之不成立；$\mathbb{Z}[x]$ 是 UFD 不是 PID。
- **误区：所有整环都是 UFD。** → 正解：$\mathbb{Z}[\sqrt{-5}]$ 是整环但不是 UFD；整环还可能是非 Noether 的。
- **误区：欧氏环的条件只要求"存在带余除法"，不断减次数即可。** → 正解：必须存在一个取非负整数值的范数 $\delta$ 使每次余项严格变小；只有"能做除法"不够，还要有可度量的下降量。
- **误区：$\mathbb{Z}[i]$ 的范数 $a^2+b^2$ 只用来量绝对值，与分解无关。** → 正解：范数的乘法性 $N(\alpha\beta)=N(\alpha)N(\beta)$ 是判定不可约与单位的关键工具（单位恰为范数 $1$ 的元素）。
- **误区：$\mathbb{Z}[x]$ 中没有非主理想，所以它像 $\mathbb{Z}$ 一样。** → 正解：$(2,x)$ 不是主理想，$\mathbb{Z}[x]$ 从而是 UFD 但不是 PID。

## 自查问题

1. 证明在 UFD 中不可约元必为素元，并指出证明在何处用到唯一分解。
2. 证明 $\mathbb{Z}[i]$ 是欧氏环，并由此说明它是 UFD。
3. 证明 $\mathbb{Z}[x]$ 不是 PID，并说明它仍是 UFD。
4. 证明 $2,3,1+\sqrt{-5},1-\sqrt{-5}$ 在 $\mathbb{Z}[\sqrt{-5}]$ 中都不可约，从而它不是 UFD。
5. 说明 ED $\Rightarrow$ PID $\Rightarrow$ UFD 各步用到的关键条件，并各举一个"严格包含"的反例。

（答案与解析见对应习题：`math/abstract-algebra/ufd-pid#1` 等。）
