---
id: math/advanced-pde/sobolev-spaces
title: Sobolev 空间与嵌入定理
subject: math
course: 偏微分方程 II
courseSlug: advanced-pde
order: 1
difficulty: 5
prerequisites: [math/real-analysis/lp-spaces]
related: []
tags: [Sobolev空间, 弱导数, Sobolev嵌入, 紧嵌入]
---

# Sobolev 空间与嵌入定理

## 定位

这是偏微分方程 II 的起点。古典解要求函数连续可微，但能量法从 $L^2$ 数据出发只能得到"平方可积的导数"。本节引入弱导数与 Sobolev 空间，把解放进完备的 Banach／Hilbert 空间，并给出嵌入定理与紧嵌入定理。后面的弱解存在性、椭圆正则性和抛物方程都要反复调用这里的语言。

## 知识清单

- 弱导数的定义、唯一性与例子
- Sobolev 空间 $W^{k,p}$、$H^k$ 的范数、完备性与自反性
- $W^{1,p}_0$、光滑逼近与延拓定理
- Poincaré 不等式
- 迹定理（trace theorem）
- Sobolev 嵌入：$p<n$、$p=n$、$p>n$ 三种情形
- Morrey 不等式
- Rellich–Kondrachov 紧嵌入
- 临界指数处紧性的丧失

## 核心内容

### 1. 弱导数

设 $\Omega\subset\mathbb R^n$ 为开集。若 $u,v\in L^1_{\mathrm{loc}}(\Omega)$ 且对一切 $\varphi\in C_c^\infty(\Omega)$ 有
$$
\int_\Omega u\,\partial^\alpha\varphi\,dx=(-1)^{|\alpha|}\int_\Omega v\,\varphi\,dx,
$$
则称 $v$ 是 $u$ 的 $\alpha$ 阶**弱导数**，记 $v=\partial^\alpha u$。定义只是把分部积分搬到检验函数上：古典情形取 $\varphi$ 逼近有紧支集的截断即可验证。若 $w$ 是另一个弱导数，令 $h=v-w$，则 $\int_\Omega h\varphi=0$ 对一切 $\varphi\in C_c^\infty$ 成立；由变分法基本引理 $h=0$ a.e.，故弱导数在 a.e. 意义下唯一。

光滑函数时弱导数与古典导数一致。反例：$u(x)=|x|\in W^{1,2}((-1,1))$，其弱导数为 $\operatorname{sgn}x$，但再求一次导会得到 $2\delta_0$，不是函数，所以 $|x|\notin H^2$。这说明弱导数允许"一阶导数有跳跃"，但二阶导数会留下分布。另一个典型例子是 $u(x)=\log|x|\in L^2(B_2(0))$：其形式梯度为 $x/|x|^2$，而 $\int_{B_2}|x|^{-2}\,dx=+\infty$，故 $\log|x|\notin H^1$——仅仅 $u\in L^2$ 且"看起来可导"并不够。

弱导数还满足乘积法则与链式法则：若 $u\in W^{1,p}\cap L^\infty$、$\eta\in C^1(\mathbb R)$ 有有界导数，则 $\partial_i(\eta(u))=\eta'(u)\partial_i u$ a.e.。

### 2. Sobolev 空间与基本性质

对 $k\in\mathbb N$、$1\le p\le\infty$，定义
$$
W^{k,p}(\Omega)=\left\{u\in L^p(\Omega):\ \partial^\alpha u\in L^p(\Omega)\ \text{对一切 }|\alpha|\le k\right\},
$$
配范数
$$
\|u\|_{W^{k,p}}=\Big(\sum_{|\alpha|\le k}\|\partial^\alpha u\|_{L^p}^p\Big)^{1/p}\quad(p<\infty).
$$
$H^k(\Omega)=W^{k,2}(\Omega)$ 是 Hilbert 空间，内积为 $\sum_{|\alpha|\le k}\int_\Omega \partial^\alpha u\,\partial^\alpha \bar v$。空间完备：若 $\{u_m\}$ 在 $W^{k,p}$ 中 Cauchy，则每个 $\partial^\alpha u_m$ 在 $L^p$ 中收敛到某个 $u_\alpha$；在弱导数定义的积分式中令 $m\to\infty$ 即知 $u_\alpha$ 正是 $u$ 的 $\alpha$ 阶弱导数。因此 $W^{k,p}$ 是 Banach 空间，$1<p<\infty$ 时自反。

**逼近与延拓**：在 Lipschitz 边界（或一般延拓域）上，$C^\infty(\bar\Omega)$ 在 $W^{k,p}(\Omega)$ 中稠密；对一般开集仍有 $C^\infty(\Omega)\cap W^{k,p}(\Omega)$ 稠密（Meyers–Serrin 型结果）。记 $W^{1,p}_0(\Omega)$ 为 $C_c^\infty(\Omega)$ 在 $W^{1,p}$ 中的闭包。对 $p=2$ 也写作 $H^1_0$。注意 $H^1_0(\Omega)$ 只是 $H^1(\Omega)$ 的闭子空间，二者在 $\Omega$ 有界时并不相等：$u\equiv1\in H^1$ 但不在 $H^1_0$ 中。

**Poincaré 不等式**：若 $\Omega$ 有界（更一般地，至少在一个方向宽度有限），则存在 $C>0$ 使
$$
\|u\|_{L^p}\le C\|\nabla u\|_{L^p},\qquad u\in W^{1,p}_0(\Omega).
$$
直观上，函数在边界"钉死为零"，内部值由导数的累积给出。对一般 $u\in W^{1,p}$，则需改为 $\|u-\bar u\|_{L^p}\le C\|\nabla u\|_{L^p}$，其中 $\bar u$ 是平均值。证明可用一维积分：沿坐标轴把 $u$ 写成导数的积分，再用 Hölder 与 Fubini；对 $W^{1,p}_0$ 先对光滑紧支函数证明再逼近。

**迹定理**：对边界 $C^1$ 的 $\Omega$ 与 $1\le p\le\infty$，存在连续线性映射（迹）
$$
\gamma:W^{1,p}(\Omega)\to L^q(\partial\Omega),\qquad
\|u\|_{L^q(\partial\Omega)}\le C\|u\|_{W^{1,p}(\Omega)},
$$
其中 $q\le\dfrac{(n-1)p}{n-p}$（$p<n$）；更精细的结论是 $\gamma$ 映入 Besov 空间 $W^{1-1/p,p}(\partial\Omega)$。把 $\gamma u=0$ 作为 $u$ 在边界取零的准确含义：$H^1_0(\Omega)=\{u\in H^1:\gamma u=0\}$。**迹不是逐点取值**——$W^{1,p}$ 函数在边界上本身没有定义，只有"边界值的平均意义"。

### 3. Sobolev 嵌入定理

**定理（Sobolev 嵌入）**：设 $\Omega\subset\mathbb R^n$ 为开集，$1\le p<n$，则
$$
W^{1,p}(\Omega)\hookrightarrow L^{p^*}(\Omega),\qquad
p^*=\frac{np}{n-p},\qquad
\|u\|_{L^{p^*}}\le C\|u\|_{W^{1,p}},
$$
即 $1/p^*=1/p-1/n$。若 $p>n$，则 $W^{1,p}(\Omega)\hookrightarrow C^{0,1-n/p}(\Omega)$（在好边界或局部意义下），即每个 $W^{1,p}$ 函数有 Hölder 连续的代表，指数 $1-n/p$。当 $p=n$ 时，$W^{1,n}\hookrightarrow L^q$ 对每个 $q<\infty$ 成立，但**不**嵌入 $L^\infty$：奇点 $u(x)=\log\log(1/|x|)$ 在 $B_1\subset\mathbb R^n$ 中属于 $W^{1,n}$ 却无界（其梯度为 $1/(|x|\log(1/|x|))$，$n$ 次方可积）。这里的 $p^*$ 称为临界 Sobolev 指数。

$p>n$ 的证明核心是 Morrey 不等式：
$$
|u(x)-u(y)|\le C\,|x-y|^{1-n/p}\|\nabla u\|_{L^p},
\qquad u\in C_c^\infty(\Omega),
$$
思路是沿线段积分 $\nabla u$，在球 $B_{2r}$ 上估计 $|u-\bar u_{B}|$，取 $p$ 的共轭指数后由 $p>n$ 使积分收敛。延拓到 $W^{1,p}$ 需 $\Omega$ 为延拓域（如 Lipschitz 边界）。

### 4. 紧嵌入：Rellich–Kondrachov 定理

**定理**：设 $\Omega$ 有界且边界适当（如 Lipschitz），$1\le p<n$。则
$$
W^{1,p}_0(\Omega)\hookrightarrow\hookrightarrow L^q(\Omega),\qquad q<p^*.
$$
$p>n$ 时 $W^{1,p}_0(\Omega)\hookrightarrow\hookrightarrow C^0(\bar\Omega)$；$p=n$ 时紧嵌入到任意 $L^q$（$q<\infty$）。但**临界**情形 $W^{1,p}_0(\Omega)\not\hookrightarrow\hookrightarrow L^{p^*}(\Omega)$：取集中在一点的缩放序列（或平移序列）可见，$W^{1,p}$ 范数一致有界而 $L^{p^*}$ 中不收敛。紧嵌入证明用 Kolmogorov–Riesz 紧性判据：有界集在平移下一致逼近于自身（$p>1$ 由 $u(\cdot+h)-u$ 的 $L^p$ 范数估计），再靠 $W^{1,p}_0$ 在边界附近一致小控制"逃逸到边界"的部分。注意 q 必须严格小于 $p^*$：这是 $L^q$ 的单位球不再弱紧的边界。

## 关键推导与直觉

### 1. 临界指数是量纲分析的产物

若 $u\in W^{1,p}(\mathbb R^n)$，令 $u_\lambda(x)=u(\lambda x)$。则
$$
\|\nabla u_\lambda\|_{L^p}=\lambda^{1-n/p}\|\nabla u\|_{L^p},\qquad
\|u_\lambda\|_{L^q}=\lambda^{-n/q}\|u\|_{L^q}.
$$
要使嵌入的范数不等式在缩放后"形式不变"，两边指数必须相等：$1-n/p=-n/q$，即 $1/q=1/p-1/n$，这正是 $q=p^*$。因此 Sobolev 指数不是凑出来的，而是唯一能匹配 $W^{1,p}$ 范数缩放的幂次；也正因为缩放在 $p^*$ 处恰好平衡，临界嵌入才不紧——质量可以集中到一点而不被 $L^{p^*}$ 范数惩罚。

### 2. 为什么需要弱导数而不是古典导数

能量估计只需测试函数 $\varphi\in C_c^\infty$，而导数的能量 $\int|\nabla u|^2$ 是 $L^2$ 量。把"导数"定义为分部积分的结果后，只要 $u$ 的 $L^p$ 范数和 $L^p$ 导数都有界，空间就完备。否则，取光滑函数逼近一个分段光滑的角点函数，古典导数不收敛，而弱导数方法可以把极限保留下来。弱导数的唯一性、逼近性与嵌入定理一起，保证变分问题在 Sobolev 空间里"有极限可拿"。

### 3. 紧嵌入为什么要"丢掉临界指数"

有界序列在 $W^{1,p}$ 中不弱紧（$W^{1,p}$ 自反，弱紧的是整个空间），因为 $W^{1,2}$ 的弱紧性在 $L^{p^*}$ 中只有弱收敛；而弱收敛不被非线性项控制。紧嵌入到 $L^q$（$q<p^*$）来自 Riesz–Schauder 型的"吸收"：用 Hölder 把 $L^q$ 范数夹在 $L^1$、$L^{p^*}$ 与平移估计之间。$q=p^*$ 时没有可吸收的余量，故紧性丢失。这是变分法里"紧性缺失"问题的根源。

## 常见误区

- **误区：$u\in W^{1,p}$ 一定有连续的代表。** → 正解：只有 $p>n$ 才嵌入到连续函数空间；$p\le n$ 时 Sobolev 函数可以有奇点，$p=n$ 时甚至可以无界，例如 $\log\log(1/|x|)$。
- **误区：$W^{1,p}_0(\Omega)=W^{1,p}(\Omega)$。** → 正解：$\Omega$ 有界时 $W^{1,p}_0$ 是余维无穷的闭子空间；$u\equiv1$ 属于 $W^{1,p}$ 但不属于 $W^{1,p}_0$。只有边界上迹为零的函数才属于 $W^{1,p}_0$。
- **误区：Sobolev 嵌入在临界指数 $p^*$ 处也是紧的。** → 正解：临界指数处紧性丢失；当 $q<p^*$ 时才紧。这是变分法临界问题困难的根源。
- **误区：$W^{1,p}$ 函数在边界上的值就是它的逐点极限。** → 正解：$W^{1,p}$ 函数没有逐点边界值，迹是连续线性映射给出的边界值；$\gamma u$ 甚至只是 $L^q$ 或 Besov 意义的函数。
- **误区：只要 $u\in L^2$ 且"导数的表达式属于 $L^2$"，就自动属于 $H^1$。** → 正解：还要验证导数的表达式确实是弱导数；$\log|x|$ 的梯度表达式 $x/|x|^2$ 不在 $L^2$ 中，所以它本来就不属于 $H^1$。
- **误区：Poincaré 不等式对任意 $W^{1,p}$ 函数成立。** → 正解：对 $W^{1,p}_0$ 成立；对一般 $W^{1,p}$ 函数，常数函数会使左端为正、右端为零，故只能对 $u-\bar u$ 成立。

## 自查问题

1. 写出弱导数的定义并证明其 a.e. 唯一性；说明 $|x|$ 属于 $H^1$ 但不属于 $H^2$。
2. 叙述 $p<n$、$p=n$、$p>n$ 三种情形的 Sobolev 嵌入，并用缩放解释临界指数 $p^*$。
3. 叙述 Rellich–Kondrachov 定理，说明为什么 $q<p^*$ 时紧、$q=p^*$ 时不紧。
4. 迹定理说的是什么？为什么 $H^1_0(\Omega)$ 不能简单地定义为"在边界上为零的函数"？
5. Poincaré 不等式对 $W^{1,p}$ 的一般函数为何不成立？需要怎样修正？

（答案与解析见对应习题：`math/advanced-pde/sobolev-spaces#1` 等。）
