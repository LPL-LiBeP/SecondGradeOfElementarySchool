---
id: math/algebraic-number-theory/local-fields
title: p 进数与局部域
subject: math
course: 代数数论
courseSlug: algebraic-number-theory
order: 6
difficulty: 5
prerequisites: [math/algebraic-number-theory/dedekind-domains]
related: []
tags: [p进数, 局部域, Hensel引理, 赋值]
---

# p 进数与局部域

## 定位

整体数域中的理想分解、分歧与判别式，都可以在"一个素数附近"被局部化看清楚。完成这一局部化得到的就是 $\mathbb{Q}_p$ 及其有限扩张——$p$-进局部域。它们既有完备性（可做分析、可用 Hensel 引理逼近求解），又保留整环 $\mathbb{Z}_p$ 及其素理想分解（离散赋值环）的代数结构。本节点建立 $p$-进数、赋值、Hensel 引理与局部域的基本框架，并把整体判别式、分歧指数、剩余次数与局部不同对应起来，为局部-整体原理（如 Hasse–Minkowski 定理）铺路。

## 知识清单

- $p$-进赋值 $v_p$、绝对值 $|x|_p$ 与超度量不等式
- $\mathbb{Q}_p$ 的完备化定义；$\mathbb{Z}_p$ 的逆极限与 $p$-进展开
- Ostrowski 定理：$\mathbb{Q}$ 上非平凡绝对值的分类
- $\mathbb{Z}_p$ 是完备离散赋值环（DVR），剩余域 $\mathbb{F}_p$
- Hensel 引理（简单根形式与一般形式）
- 局部域的定义：完备离散赋值域且剩余域有限；$\mathbb{Q}_p$ 的有限扩张
- 赋值的唯一延拓、整数环 $\mathcal{O}_L$、极大理想 $\mathfrak p_L=(\pi_L)$、剩余域 $\mathbb{F}_{p^f}$
- 分歧指数 $e=v_L(p)$、剩余次数 $f=[k_L:\mathbb{F}_p]$ 与 $ef=n$
- 非分歧扩张与完全分歧扩张；Eisenstein 多项式与 Newton 多边形
- 局部不同与判别式；整体-局部对应 $v_p(d_K)=\sum_{\mathfrak p\mid p}f_{\mathfrak p}v_{\mathfrak p}(\mathfrak D)$
- $p$-进指数、对数与局部-整体原理（简要）

## 核心内容

### $p$-进赋值与 $\mathbb{Q}_p$

对 $x\in\mathbb{Q}^\times$ 定义 $v_p(x)=$ 分解 $x$ 后 $p$ 的指数（$v_p(p)=1$），并令 $v_p(0)=+\infty$。它满足
$$v_p(xy)=v_p(x)+v_p(y),\qquad v_p(x+y)\ge\min\{v_p(x),v_p(y)\}.$$
$p$-进绝对值定义为 $|x|_p=p^{-v_p(x)}$（$|0|_p=0$），它满足**超度量不等式**
$$|x+y|_p\le\max\{|x|_p,|y|_p\},$$
特别地，若 $|x|_p\ne|y|_p$ 则 $|x+y|_p=|x|_p\wedge|y|_p$ 中较大者（等腰三角形）。$\mathbb{Q}_p$ 是 $\mathbb{Q}$ 关于 $|\cdot|_p$ 的完备化，$\mathbb{Z}_p=\{x\in\mathbb{Q}_p:|x|_p\le1\}=\{v_p(x)\ge0\}$ 是整环，且 $\mathbb{Z}_p/p^n\mathbb{Z}_p\cong\mathbb{Z}/p^n\mathbb{Z}$，故
$$\mathbb{Z}_p\cong\varprojlim_n\mathbb{Z}/p^n\mathbb{Z},\qquad \mathbb{Q}_p=\operatorname{Frac}\mathbb{Z}_p.$$
每个 $x\in\mathbb{Z}_p$ 有唯一的 $p$-进展开
$$x=\sum_{n=0}^{\infty}a_np^n,\qquad a_n\in\{0,1,\dots,p-1\},$$
其中级数按 $|\cdot|_p$ 收敛。$\mathbb{Z}_p$ 是紧的、不可数的，包含 $\mathbb{Z}$ 但不等于 $\mathbb{Z}$；例如 $\sum_{n\ge0}p^n=\frac{1}{1-p}\in\mathbb{Z}_p$ 一般不是整数。

**Ostrowski 定理**：$\mathbb{Q}$ 上每个非平凡绝对值的等价类恰为通常绝对值 $|\cdot|_\infty$ 或某个 $p$-进绝对值 $|\cdot|_p$。因此 $\mathbb{Q}$ 的完备化只有 $\mathbb{R}$ 与各 $\mathbb{Q}_p$，它们是研究有理数算术的全部"局部视角"。

### $\mathbb{Z}_p$ 的结构

$\mathbb{Z}_p$ 是离散赋值环：

- 非零理想恰为 $p^n\mathbb{Z}_p$（$n\ge0$），故是主理想整环且维数为 $1$；
- 单位群 $\mathbb{Z}_p^\times=\{x:v_p(x)=0\}=\mathbb{Z}_p\setminus p\mathbb{Z}_p$；
- 剩余域 $\mathbb{Z}_p/p\mathbb{Z}_p\cong\mathbb{F}_p$；
- $p$ 是极大理想的生成元（素元），每个非零元可唯一写成 $p^nu$（$n\ge0$，$u\in\mathbb{Z}_p^\times$）。

与通常整数不同，$\mathbb{Z}_p$ 中的"大小"由 $v_p$ 决定，而非 Archimedes 序：$p^n$ 在 $p$-进意义下越来越小。$p$-进数不能定义与加法相容的序，因为 $1+1+\cdots+1$（$p$ 个）会"变小"。

### Hensel 引理

**简单根形式**：设 $f\in\mathbb{Z}_p[x]$，$a\in\mathbb{Z}_p$ 满足 $f(a)\equiv0\pmod p$ 且 $f'(a)\not\equiv0\pmod p$。则存在唯一的 $\alpha\in\mathbb{Z}_p$ 使 $f(\alpha)=0$ 且 $\alpha\equiv a\pmod p$。

证明用 Newton 迭代 $a_{n+1}=a_n-\dfrac{f(a_n)}{f'(a_n)}$。由 $f'(a)\not\equiv0\pmod p$，$f'(a_n)$ 始终是单位；Taylor 展开给出
$$v_p(f(a_{n+1}))\ge2v_p(f(a_n))-v_p(f'(a_n)),$$
估值逐次至少翻倍，故 $\{a_n\}$ 是 Cauchy 列并收敛到所求根，唯一性由估值估计得到。

**一般形式**：若 $|f(a)|_p<|f'(a)|_p^2$，则 $f$ 在 $a$ 附近有唯一根；更一般地，若 $v_p(f(a))>2v_p(f'(a))$，同样可迭代求解。条件是必要的：$f(x)=x^2-p$ 在 $a=0$ 处满足 $f(0)\equiv0\pmod p$，但 $f'(0)=0$ 不是单位，而 $\sqrt p\notin\mathbb{Q}_p$（它是分歧扩张的生成元），说明"简单根"条件不可随意丢弃。

Hensel 引理的意义在于：模 $p$ 的解可以"提升"为 $\mathbb{Z}_p$ 中的精确解，只要导数不为零。这使 $p$-进数可以像实数一样做隐函数/反函数定理式的局部求解。例如 $x^2+1$ 在 $\mathbb{Q}_p$ 中有根当且仅当 $p\equiv1\pmod4$（$p=2$ 需另外判断），就是 Hensel 的应用。

### 局部域与赋值延拓

**局部域**（非 Archimedes 意义下）指完备的离散赋值域且剩余域有限；等价地，它同构于 $\mathbb{Q}_p$ 的有限扩张或 $\mathbb{F}_p((t))$ 的有限扩张。设 $L/\mathbb{Q}_p$ 为有限扩张，$n=[L:\mathbb{Q}_p]$。$v_p$ 唯一延拓为 $L$ 上的离散赋值 $v_L$，归一化使 $v_L(L^\times)=\mathbb{Z}$。定义

- $\mathcal{O}_L=\{x:v_L(x)\ge0\}$，极大理想 $\mathfrak p_L=\{v_L(x)>0\}=(\pi_L)$，$\pi_L$ 称为素元/一致化子；
- 剩余域 $k_L=\mathcal{O}_L/\mathfrak p_L\cong\mathbb{F}_{p^f}$，$f=[k_L:\mathbb{F}_p]$ 为剩余次数；
- $e=v_L(p)$ 为分歧指数；对 $\mathbb{Q}_p$ 上的 $p$，$v_p(p)=1$，故 $v_L(p)=e$。

有基本等式
$$ef=n.$$
它来自 $\mathbb{F}_p$-维数计数：$\mathcal{O}_L/p\mathcal{O}_L$ 维数 $n$，而 $p\mathcal{O}_L=\mathfrak p_L^e$，其过滤商 $\mathfrak p_L^i/\mathfrak p_L^{i+1}\cong k_L$，共 $e$ 层，每层 $\mathbb{F}_p$-维数 $f$。局部域同样有 Dedekind 整环结构（不过只剩一个非零素理想 $\mathfrak p_L$），因此"素理想唯一分解"在局部变成"理想恰为 $\pi_L^k$"。

**非分歧与完全分歧**：$e=1$ 时称 $L/\mathbb{Q}_p$ 非分歧（unramified），此时 $p$ 仍生成 $\mathfrak p_L$（唯一素理想），$f=n$；$f=1$（即 $e=n$）时称完全分歧（totally ramified），此时 $\mathfrak p_L=(p)$。介于两者之间的是一般分歧扩张。

### 非分歧扩张与完全分歧扩张

**非分歧扩张**：对每个 $f\ge1$，$\mathbb{Q}_p$ 有唯一的 $f$ 次非分歧扩张，它是循环 Galois 扩张，Frobenius 为 $x\mapsto x^p$；可由添加 $p^f-1$ 阶单位根得到（Teichmüller 提升），剩余域扩张为 $\mathbb{F}_{p^f}/\mathbb{F}_p$。非分歧扩张的例子：$\mathbb{Q}_p(i)$ 在 $p\equiv3\pmod4$ 时为二次非分歧扩张；$p\equiv1\pmod4$ 时 $i\in\mathbb{Q}_p$，该多项式分裂；$p=2$ 时 $\mathbb{Q}_2(i)$ 分歧。

**Eisenstein 多项式**：若 $f\in\mathbb{Z}_p[x]$ 满足 $f\equiv x^n\pmod p$、常数项恰好被 $p$ 整除一次，则 $f$ 不可约，$L=\mathbb{Q}_p(\alpha)$ 完全分歧（$e=n,f=1$），且 $\alpha$ 是素元。例如 $x^2-p$ 给出二次完全分歧扩张，$p$ 被 $\alpha$ 的平方"吸收"。判断分歧时，Newton 多边形给出统一的几何图像：$f(x)=x^n-p$ 的 Newton 多边形是从 $(0,1)$ 到 $(n,0)$ 的线段，斜率 $-1/n$ 说明所有根的 $v_p$ 都是 $1/n$，从而 $e=n$。

**$p$-进指数与对数**：$\exp(x)=\sum_{n\ge0}x^n/n!$ 在 $v_p(x)>\frac{1}{p-1}$ 时收敛；$\log(1+x)$ 在 $|x|_p<1$ 时收敛。对奇素数 $p$，$\exp:p\mathbb{Z}_p\to1+p\mathbb{Z}_p$ 与 $\log:1+p\mathbb{Z}_p\to p\mathbb{Z}_p$ 互逆；对 $p=2$ 则需用 $4\mathbb{Z}_2$ 与 $1+4\mathbb{Z}_2$。这些同构把乘法问题化为加法问题，是 $p$-进分析的基本工具。

### 局部不同与整体判别式

对有限扩张 $L/\mathbb{Q}_p$，定义逆不同
$$\mathfrak D_{L/\mathbb{Q}_p}^{-1}=\{x\in L:\operatorname{Tr}_{L/\mathbb{Q}_p}(x\mathcal{O}_L)\subseteq\mathbb{Z}_p\},$$
其逆 $\mathfrak D_{L/\mathbb{Q}_p}$ 为微分理想（different），形式为 $\mathfrak p_L^{d}$；指数 $d=v_L(\mathfrak D)$ 满足
$$d\ge e-1,$$
且当 $p\nmid e$（驯分歧）时 $d=e-1$，当 $p\mid e$（野分歧）时 $d>e-1$。例：$L=\mathbb{Q}_p(\sqrt p)$，$x^2-p$ 的导数为 $2\sqrt p$；$p$ 为奇素数时 $v_L(2\sqrt p)=1=e-1$（驯），$p=2$ 时 $v_L(2\sqrt2)=3>1$（野）。

与整体对应：设 $K$ 为数域，$p$ 为素数，则
$$v_p(d_K)=\sum_{\mathfrak P\mid p} f_{\mathfrak P}\,v_{\mathfrak P}(\mathfrak D_{K/\mathbb{Q}}).$$
即整体判别式的 $p$-进指数，等于所有位于 $p$ 之上的局部不同指数乘各自剩余次数之和。特别地 $p$ 在 $K$ 中分歧（某个 $e_{\mathfrak P}>1$）当且仅当 $v_p(d_K)>0$，这又把前面的判别式判据还原到局部。

### 局部-整体原理

局部域的价值在于把整体问题拆成各处的局部问题。对二次型，**Hasse–Minkowski 定理**断言：$\mathbb{Q}$ 上一个二次型在 $\mathbb{Q}$ 上各向同性，当且仅当它在每个完备化 $\mathbb{Q}_v$（$v=\infty,2,3,\dots$）上都各向同性。这给出了"局部处处可解 $\Rightarrow$ 整体可解"的典范例子。更高次数的方程一般不成立（如 Selmer 曲线 $3X^3+4Y^3+5Z^3=0$ 处处局部可解但无有理点），这正是局部-整体障碍（Brauer–Manin 障碍）的来源。

## 关键推导与直觉

**1. 完备化与赋值。** 把 $\mathbb{Q}$ 按 $|\cdot|_p$ 完备化，相当于允许"分母任意的 $p$ 的幂而分子固定"的极限，最后得到 $\sum a_np^n$ 的形式级数。超度量不等式使"三角形两边中较长者等于第三边"，因此级数收敛由通项趋于 $0$ 即可保证（这与实数不同），并且每个 $p$-进数的绝对值只能取离散集合 $\{p^{-k}:k\in\mathbb{Z}\}\cup\{0\}$。这些性质使 $\mathbb{Z}_p$ 既有拓扑（完备、紧）又有代数（DVR）双重结构。

**2. Hensel 迭代为何能无限进行。** 关键恒等式是 $f(a+h)=f(a)+f'(a)h+O(h^2)$，取 $h=-f(a)/f'(a)$ 后 $f(a+h)$ 的 $p$-进估值至少是 $f(a)$ 估值的两倍。由于 $v_p$ 取整数值，估值翻倍后趋于 $+\infty$，迭代列是 Cauchy 列；由完备性得极限，再由连续性得 $f(\alpha)=0$。若 $f'(a)$ 不是单位，除法无法保证估值上升，迭代可能失败，这正是"简单根"条件的来源。

**3. 局部 $e,f,n$ 的计数。** $\mathcal{O}_L/p\mathcal{O}_L$ 作为 $\mathbb{F}_p$-向量空间维数等于 $[L:\mathbb{Q}_p]=n$；而 $p\mathcal{O}_L=\mathfrak p_L^e$，$\mathcal{O}_L/\mathfrak p_L^e$ 的 $e$ 层过滤每层都是 $k_L$，故维数 $=e f$。于是 $ef=n$。同一计数在整体情形给出 $\sum e_if_i=n$，两者是同一线性代数结构在局部与整体的表现。

## 常见误区

- **误区：$\mathbb{Z}_p$ 是有限集或与 $\mathbb{Z}/p^n$ 类似。** → 正解：$\mathbb{Z}_p$ 有连续统多个元素，是紧的无穷集；$\mathbb{Z}/p^n\mathbb{Z}$ 只是它的有限商，$\mathbb{Z}_p\cong\varprojlim\mathbb{Z}/p^n$。
- **误区：$p$-进数可以像实数一样比较大小、定义序。** → 正解：$|\cdot|_p$ 不满足 Archimedes 公理，$\mathbb{Q}_p$ 不可序；"$p$-进大"指 $v_p$ 小，而非数值大。
- **误区：Hensel 引理只需要 $f(a)\equiv0\pmod p$。** → 正解：还需要 $f'(a)\not\equiv0\pmod p$（或更一般的估值条件）；否则如 $x^2-p$ 在 $a=0$ 处无法提升。
- **误区：$\mathbb{Q}_p$ 上的非分歧扩张只有 $\mathbb{Q}_p$ 自身。** → 正解：对每个 $f\ge1$ 都有唯一的 $f$ 次非分歧扩张，它们由单位根/Teichmüller 提升给出；"非分歧"不是"平凡"。
- **误区：$p$ 在局部扩张中一定保持为素元。** → 正解：只有当 $e=1$（非分歧）时 $v_L(p)=1$、$p$ 才是素元；完全分歧时 $v_L(p)=n$，$p$ 是素元的 $n$ 次幂。
- **误区：局部不同指数总是 $e-1$。** → 正解：仅在驯分歧（$p\nmid e$）时成立；野分歧时严格更大，例如 $\mathbb{Q}_2(\sqrt2)/\mathbb{Q}_2$ 的不同指数为 $3$。

## 自查问题

1. 为什么 $\mathbb{Q}$ 上的非平凡绝对值只有通常绝对值与 $p$-进绝对值？$\mathbb{Q}_p$ 完备化后保留了什么？ （习题 #1）
2. $\mathbb{Z}_p$ 的每个非零理想为何形如 $(p^n)$？这与 Dedekind 整环/离散赋值环有何关系？（习题 #3）
3. Hensel 引理中 $f'(a)\not\equiv0\pmod p$ 起什么作用？去掉它会出现什么反例？（习题 #4）
4. 对 $L/\mathbb{Q}_p$，$e,f,n$ 如何由 $\mathcal{O}_L/p\mathcal{O}_L$ 的过滤计算出来？ $ef=n$ 为什么成立？（习题 #6）
5. 局部不同指数与整体判别式怎样通过 $v_p(d_K)=\sum f_{\mathfrak P}v_{\mathfrak P}(\mathfrak D)$ 对应？野分歧为何使指数变大？（习题 #8）
