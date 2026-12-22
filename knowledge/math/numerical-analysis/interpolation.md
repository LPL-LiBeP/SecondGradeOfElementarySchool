---
id: math/numerical-analysis/interpolation
title: 插值与逼近
subject: math
course: 数值分析
courseSlug: numerical-analysis
order: 2
difficulty: 2
prerequisites: [math/numerical-analysis/errors, math/analysis/derivative]
related: []
tags: [Lagrange插值, Newton插值, 样条, 最佳逼近]
---

# 插值与逼近

## 定位

插值是用简单函数（多为多项式或分段多项式）精确通过给定数据点；逼近是在某种范数下整体最优地接近目标函数。它们回答"只知道有限个数据点时如何还原一个函数"，是数值积分（对插值多项式积分）、数值微分、常微分方程数值解与函数表计算的基础。本节点承接误差与稳定性、导数，使用多项式空间与线性代数工具；它的余项公式将直接用于数值积分节点。

## 知识清单

- 插值问题的提法；多项式插值的存在唯一性与 Vandermonde 矩阵
- Lagrange 插值基函数与插值余项
- Newton 插值、差商与差商表
- 等距节点的 Runge 现象
- Hermite 插值与重节点差商
- 分段低次插值（分段线性、分段三次 Hermite）
- 三次样条插值、边界条件与三对角方程
- 最小二乘逼近与正交多项式
- 最佳一致逼近、Chebyshev 多项式与交错点组定理

## 核心内容

### 插值问题与存在唯一性

给定 $n+1$ 个互异节点 $x_0,\dots,x_n$ 及函数值 $y_i=f(x_i)$，求 $p\in\mathcal P_n$ 使 $p(x_i)=y_i$。设 $p=\sum_{j=0}^n c_jx^j$，系数矩阵为 Vandermonde 矩阵 $V_{ij}=x_i^{\,j}$，其行列式为
$$\det V=\prod_{0\le i<j\le n}(x_j-x_i)\ne0,$$
故插值多项式存在且唯一。直接解这个线性方程组在 $n$ 稍大时就严重病态，因此实际计算使用 Lagrange 或 Newton 基。

### Lagrange 插值与余项

令
$$l_k(x)=\prod_{j\ne k}\frac{x-x_j}{x_k-x_j},\qquad k=0,1,\dots,n.$$
则 $l_k(x_j)=\delta_{kj}$，且 $\sum_k l_k(x)\equiv1$。插值多项式为
$$p_n(x)=\sum_{k=0}^n y_k l_k(x).$$
Lagrange 形式结构对称、便于理论分析，但增加一个节点时全部基函数都要重算。

**余项定理**：设 $f\in C^{n+1}[a,b]$，节点互异，则对任意 $x\in[a,b]$ 存在 $\xi\in(a,b)$（依赖 $x$）使
$$R_n(x)=f(x)-p_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\,\omega_{n+1}(x),\qquad \omega_{n+1}(x)=\prod_{i=0}^n(x-x_i).$$
若再有 $|f^{(n+1)}(x)|\le M_{n+1}$，则
$$|R_n(x)|\le\frac{M_{n+1}}{(n+1)!}|\omega_{n+1}(x)|.$$
注意 $\xi$ 不能固定，也不能把余项误写成"某个固定的导数值乘 $\omega$"。

### Newton 插值与差商

差商递推定义为
$$f[x_i]=f(x_i),\qquad f[x_i,\dots,x_{i+k}]=\frac{f[x_{i+1},\dots,x_{i+k}]-f[x_i,\dots,x_{i+k-1}]}{x_{i+k}-x_i}.$$
差商与节点次序无关，且当 $f\in C^k$ 时 $f[x_0,\dots,x_k]=\frac{f^{(k)}(\eta)}{k!}$（$\eta$ 在节点所张区间内）。若节点等距、步长为 $h$，则
$$f[x_0,\dots,x_k]=\frac{\Delta^k f_0}{k!\,h^k}.$$
Newton 插值公式为
$$p_n(x)=f[x_0]+\sum_{k=1}^n f[x_0,\dots,x_k]\prod_{j=0}^{k-1}(x-x_j).$$
其核心优势是**节点可逐个增加**：新增 $x_{n+1}$ 时只需在差商表末尾补一项，前面的项不变。差商表按对角线递推，计算量 $O(n^2)$；余项仍为 $\frac{f^{(n+1)}(\xi)}{(n+1)!}\omega_{n+1}(x)$。

### Runge 现象与分段插值

对 $f(x)=1/(1+x^2)$ 在 $[-5,5]$ 上用等距节点作高次插值，内点误差尚可，但端点附近误差随次数增大而发散，称为 Runge 现象。原因不是"多项式不能逼近光滑函数"，而是等距节点的 $\max|\omega_{n+1}|$ 增长很快，高阶导数的增长速度被 $\omega$ 与 $(n+1)!$ 竞争后失去控制。补救办法有三类：改用分段低次插值或样条；改用 Chebyshev 节点；改用最佳一致逼近。

分段线性插值在每个子区间用直线连接，误差估计（$f\in C^2$）为
$$|R(x)|\le\frac{M_2}{8}h^2,\qquad h=\max_i(x_{i+1}-x_i),$$
只保证整体连续。分段三次 Hermite 插值在每个节点同时匹配函数值与导数，误差为 $O(h^4)$，整体 $C^1$，但不能自动保证二阶光滑。

### Hermite 插值与三次样条

Hermite 插值可看作"重节点"情形：在节点 $x_i$ 给定 $y_i,y_i',\dots,y_i^{(m_i-1)}$，把 $x_i$ 重复 $m_i$ 次，用重节点差商 $f[x_i,x_i]=f'(x_i)$、$f[x_i,x_i,x_i]=f''(x_i)/2$ 等构造，次数不超过 $\sum m_i-1$，余项为
$$R(x)=\frac{f^{(N+1)}(\xi)}{(N+1)!}\prod_{i=0}^n(x-x_i)^{m_i},\qquad N+1=\sum_{i=0}^n m_i .$$
三次样条 $S$ 在每个子区间上是三次多项式，整体属于 $C^2$，并满足 $S(x_i)=y_i$。设 $h_i=x_{i+1}-x_i$，$M_i=S''(x_i)$。利用一阶导数在内部节点的连续性可得三对角方程
$$\mu_iM_{i-1}+2M_i+\lambda_iM_{i+1}=d_i,\qquad i=1,\dots,n-1,$$
其中
$$\mu_i=\frac{h_{i-1}}{h_{i-1}+h_i},\quad \lambda_i=1-\mu_i,\quad d_i=\frac{6}{h_{i-1}+h_i}\left(\frac{y_{i+1}-y_i}{h_i}-\frac{y_i-y_{i-1}}{h_{i-1}}\right).$$
自由度计数：$n$ 个三次多项式共 $4n$ 个系数；插值条件 $n+1$ 个，内部 $C^2$ 条件 $3(n-1)$ 个，合计 $4n-2$，还差两个，故必须补两个边界条件。常用自然样条 $M_0=M_n=0$；固支样条给定 $S'(x_0),S'(x_n)$；周期样条要求端点直到二阶导数周期。系数矩阵严格对角占优（对角元 2，非对角元和为 1），唯一可解，可用追赶法 $O(n)$ 求解。误差估计：若 $f\in C^4$，
$$|f(x)-S(x)|\le\frac{5}{384}M_4h^4 .$$
样条只要求解线性方程组，不需要知道 $f$ 的高阶导数，因此比高次全局插值更实用。

### 最小二乘逼近

数据带误差或数据量大于待定系数个数时，不要求插值过点，而在离散最小二乘意义下极小化
$$\sum_{i=0}^n\left(p(x_i)-y_i\right)^2,\qquad p\in\mathcal P_m,\ m<n.$$
设 $p=\sum_{j=0}^m c_jx^j$，令偏导为零得正规方程
$$Gc=b,\qquad G_{jk}=\sum_{i=0}^n x_i^{\,j+k},\quad b_j=\sum_{i=0}^n y_i x_i^{\,j}.$$
$G$ 是 Gram 矩阵，但基函数取 $1,x,\dots,x^m$ 时它病态（与 Hilbert 矩阵同型），宜先用 Gram–Schmidt 构造离散正交多项式作基。连续情形在外积空间 $L^2_w[a,b]$ 中极小化 $\int_a^b w(x)|f(x)-p(x)|^2\,\mathrm dx$，若基函数 $\varphi_k$ 两两正交，则
$$c_k=\frac{\langle f,\varphi_k\rangle}{\langle\varphi_k,\varphi_k\rangle},\qquad \langle u,v\rangle=\int_a^b w(x)u(x)v(x)\,\mathrm dx .$$
区间 $[-1,1]$ 上的 Legendre 多项式是权 $w\equiv1$ 的正交多项式。

### 最佳一致逼近与 Chebyshev 多项式

最佳一致逼近在最大范数 $\|g\|_\infty=\max_{[a,b]}|g|$ 下极小化 $\|f-p\|_\infty$。Chebyshev 多项式由 $T_n(\cos\theta)=\cos n\theta$ 定义，满足
$$T_0=1,\quad T_1=x,\quad T_{n+1}=2xT_n-T_{n-1}.$$
$T_n$ 在 $[-1,1]$ 上有 $n$ 个根 $x_k=\cos\frac{(2k-1)\pi}{2n}$，$n+1$ 个极值点 $\cos\frac{k\pi}{n}$，且 $|T_n(x)|\le1$。首一 Chebyshev 多项式 $2^{1-n}T_n$ 在 $[-1,1]$ 上具有最小最大范数 $2^{1-n}$。以 Chebyshev 根作插值节点，节点的 $\omega_n$ 最大模不超过 $2^{1-n}$，能有效抑制 Runge 现象。

最佳一致逼近的特征刻画是**交错点组定理**：$p\in\mathcal P_n$ 是 $f\in C[a,b]$ 的最佳一致逼近，当且仅当误差 $f-p$ 在至少 $n+2$ 个依次排列的点上取到 $+\|f-p\|_\infty$、$-\|f-p\|_\infty$ 交替的值。该逼近存在且唯一（Haar 条件保证）。例如 $x^{n+1}$ 在 $[-1,1]$ 上的 $n$ 次最佳一致逼近可由 $T_{n+1}$ 得到，因为 $x^{n+1}-2^{-n}T_{n+1}(x)$ 是次数不超过 $n$ 的多项式，误差最大值为 $2^{-n}$。

## 关键推导与直觉

**1. 余项公式的证明。** 固定非节点 $x$，构造辅助函数
$$g(t)=f(t)-p_n(t)-K\omega_{n+1}(t),\qquad K=\frac{f(x)-p_n(x)}{\omega_{n+1}(x)}.$$
则 $g$ 在 $x$ 及 $n+1$ 个节点处共 $n+2$ 个零点。反复用 Rolle 定理，$g^{(n+1)}$ 至少有一个零点 $\xi$，而 $p_n^{(n+1)}\equiv0$、$\omega_{n+1}^{(n+1)}\equiv(n+1)!$，故 $0=f^{(n+1)}(\xi)-K(n+1)!$，即得余项。直觉上，插值多项式在节点处与函数"重逢"，误差被节点多项式 $\omega$ 与函数的 $(n+1)$ 阶变化率夹住。

**2. 差商与 Newton 公式的递推。** $p_n(x)=p_{n-1}(x)+(f[x_0,\dots,x_n])\prod_{j=0}^{n-1}(x-x_j)$：新项在旧节点处为零，不破坏已有插值条件，而在 $x_n$ 处由差商定义恰好补上函数值。这解释了差商表为什么能逐行向下扩展。

**3. 样条三对角方程的来源。** 对每个子区间写出三次样条用 $M_i$ 表示的 Hermite 形式，利用 $S'$ 在内节点左右相等，使一阶导数连续条件转化为 $M_i$ 的三对角方程。也可从"线性方程组优先选对角占优"的角度看：样条方程天然严格对角占优，因而数值稳定、易解。

## 常见误区

- 插值节点越多、次数越高越好 → Runge 现象说明等距高次插值会发散，应使用分段低次、样条或 Chebyshev 节点。
- 插值多项式与逼近多项式混为一谈 → 插值要求精确过点；最小二乘与最佳一致逼近只要求某种范数下误差小，不一定过点。
- 差商就是导数 → 仅在 $f\in C^n$ 时有 $f[x_0,\dots,x_n]=f^{(n)}(\eta)/n!$，只是某中间点的导数除以阶乘，不是节点处导数的简单平均。
- Hermite 插值不必考虑重节点 → 重节点差商须用导数极限定义，否则系数无法确定。
- 三次样条天然唯一 → 系数自由度比条件多 2，缺边界条件时解不唯一；自然边界不是可有可无。
- 最小二乘法方程直接用单项式基求解 → 基函数选得不好会使 Gram 矩阵病态，应先做正交化。
- Chebyshev 节点使插值余项较小，但这不等于得到最佳一致逼近 → 两者目标不同；最佳一致逼近由交错点组刻画。

## 自查问题

1. 为什么 $n+1$ 个互异节点的 $n$ 次插值多项式唯一？Vandermonde 行列式起什么作用？（见习题 `interpolation#1`）
2. 如何用 Rolle 定理导出 Lagrange 余项？余项中的 $\xi$ 为什么依赖于 $x$？（见 `interpolation#7`）
3. 差商与导数、差分的关系是什么？Newton 插值为何便于逐个增加节点？（见 `interpolation#3`）
4. Runge 现象说明"次数越高越好"错在哪里？有哪些补救措施？（见 `interpolation#5`、`interpolation#8`）
5. 三次样条为什么还需要两个边界条件？自然样条与固支样条有何区别？（见 `interpolation#6`）
