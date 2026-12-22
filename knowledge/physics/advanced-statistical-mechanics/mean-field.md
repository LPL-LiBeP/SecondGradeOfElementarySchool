---
id: physics/advanced-statistical-mechanics/mean-field
title: 平均场与临界现象
subject: physics
course: 高等统计物理
courseSlug: advanced-statistical-mechanics
order: 3
difficulty: 5
prerequisites: [physics/statistical-mechanics/phase-transitions-critical]
related: []
tags: [平均场理论, 临界指数, 标度律, Landau理论]
---

# 平均场与临界现象

## 定位

在热力学与统计物理的相变节点中，Landau 理论已经给出平均场临界指数；本节点进一步回答三个问题：平均场作为一种**变分近似**为什么具有普适形式；它何时给出严格结果（无限程模型、临界维度以上）；以及为什么在低维时会被涨落破坏。Ginzburg 判据、上临界维度与超标度关系在这里被放在同一框架下理解，为重整化群节点做准备。

## 知识清单

- 平均场的变分表述与 Gibbs–Bogoliubov 不等式
- Ising/曲线的自洽方程与 Curie–Weiss 模型
- 平均场临界指数：$\alpha,\beta,\gamma,\delta,\nu,\eta$
- Landau–Ginzburg 梯度项与关联长度
- Ginzburg 判据、Ginzburg 数与上临界维度 $d_c=4$
- 标度假设、标度关系与超标度关系的成立范围
- 普适性、无限程模型的严格性、连续对称性与 Mermin–Wagner 定理
- 平均场何时定性正确、何时定量失效

## 核心内容

### 1. 平均场是变分近似

对 Ising 模型
$$
H=-J\sum_{\langle ij\rangle}s_is_j-h\sum_i s_i,\qquad s_i=\pm1,\quad J>0,
$$
设配位数为 $z$。把每个自旋感受到的邻居场替换成其平均场 $Jz\,m$，并加上外场 $h$，得到有效单粒子哈密顿量
$$
H_0=-h_{\rm eff}\sum_i s_i,\qquad h_{\rm eff}=Jzm+h.
$$
Gibbs–Bogoliubov 变分原理给出
$$
F\le F_0+\langle H-H_0\rangle_0
= -Nk_BT\ln\!\left[2\cosh(\beta h_{\rm eff})\right]+\frac{NJz}{2}m^2 .
$$
这里 $F_0$ 是有效非相互作用系统的自由能，试验态取乘积态，$m=\langle s_i\rangle_0$。对 $m$ 极小化得自洽方程
$$
m=\tanh\!\big[\beta(Jzm+h)\big].
$$
自洽方程中的 $\beta Jzm$ 来自"周围 $z$ 个邻居的平均自旋"，而 $m$ 本身又是解；变分意义是"在所有乘积态中选取自由能最低的态"。乘积态假设忽略了不同格点自旋之间的关联，因此 $F_{\rm MF}\ge F_{\rm exact}$；它是一阶自洽近似，不是精确的统计求和。

### 2. Curie–Weiss 模型：平均场何时严格

考虑无限程（Kac 型）Ising 模型
$$
H=-\frac{J}{2N}\sum_{i,j}s_is_j-h\sum_i s_i
=-N\frac{J}{2}m^2-Nhm,
$$
其中 $m=N^{-1}\sum_i s_i$。固定 $m$ 的组态数为 $\Omega(m)\approx e^{Ns(m)}$（多项式修正），二元熵
$$
s(m)=-\frac{1+m}{2}\ln\frac{1+m}{2}-\frac{1-m}{2}\ln\frac{1-m}{2}.
$$
配分函数写成对 $m$ 的积分，热力学极限由鞍点控制：
$$
f(m)=-kT\,s(m)-\frac{J}{2}m^2-hm,
$$
$$
\frac{\partial f}{\partial m}=kT\,\operatorname{artanh}m-Jm-h=0
\;\Longrightarrow\;
m=\tanh[\beta(Jm+h)].
$$
对 $J>0$ 这就是铁磁自洽方程。这里没有"忽略关联"：在无限程模型中每个自旋与宏观多个自旋耦合，$m$ 的自涨落被 $1/N$ 压制；乘积态变分与鞍点给出相同的主导自由能，故平均场指数在热力学极限下严格成立。对短程、有限配位数晶格，平均场只是近似；两者共享同一套自洽结构，但严格性不同。

### 3. 临界指数

记 $T_c=J/k_B$、$t=(T-T_c)/T_c$。在 $h=0$ 附近展开自洽方程：
$$
m\simeq\frac{m}{1+t}-\frac13\left(\frac{m}{1+t}\right)^3+\cdots .
$$
- $t>0$：仅有 $m=0$，线性化给出 $\chi=\partial m/\partial h=\beta/(1-T_c/T)\propto |t|^{-1}$，故 $\gamma=1$。
- $t<0$：非零解满足 $m^2\simeq -3t$，故 $m\propto|t|^{1/2}$，$\beta=1/2$。
- $t=0$：$m\simeq \tanh(m+\beta h)$，展开得 $h\simeq m^3/(3\beta)$，故 $m\propto h^{1/3}$，$\delta=3$。
- 比热：$f_s\propto t^2$（$t<0$），二阶导有限，故 $\alpha=0$，但 $C_V$ 有有限跳变。
- 关联：在 Landau–Ginzburg 自由能中加入梯度项（见下），得到 $\xi\propto|t|^{-1/2}$，故 $\nu=1/2$；平均场中 $G(r)\sim r^{-(d-2)}$，故 $\eta=0$。

总结为表：

| 量 | 平均场值 |
| --- | --- |
| $\alpha$ | $0$（有限跳变） |
| $\beta$ | $1/2$ |
| $\gamma$ | $1$ |
| $\delta$ | $3$ |
| $\nu$ | $1/2$ |
| $\eta$ | $0$ |

这些指数与空间维数无关，这一"维数无关性"本身就是一个需要 RG 解释的特征。

### 4. Landau–Ginzburg 自由能与关联长度

对慢变序参量场 $m(\mathbf r)$，临界点附近的自由能为
$$
F[m]=\int d^dr\left[\frac{c}{2}(\nabla m)^2+a\,t\,m^2+b\,m^4-hm\right],
\qquad c,a,b>0.
$$
设 $t>0$，二次项主导。对梯度项作高斯近似，傅里叶空间关联函数
$$
G(\mathbf q)=\frac{k_BT}{c q^2+2at},
$$
对应实空间 $G(r)\propto e^{-r/\xi}/r^{d-2}$（$d>2$），其中
$$
\xi=\sqrt{\frac{c}{2at}}\propto |t|^{-1/2}.
$$
$t<0$ 时 $m_0^2=a|t|/(2b)$，自由能的奇异部分 $f_s=-a^2t^2/(4b)$，给出比热有限跳变。梯度项的意义在于：把序参量空间涨落的能量代价与"关联一个区域需要多大尺寸"联系起来；当 $t\to0$，恢复长度与关联长度同步发散，这正是临界乳光与临界慢化的根源。

### 5. Ginzburg 判据与上临界维度

平均场自洽要求"在关联体积内，序参量的涨落远小于其平均值"。取关联体积 $V_\xi\sim\xi^d$，其粗粒化磁化方差约为
$$
\langle(\delta m)^2\rangle_\xi\sim\frac{k_BT\,\chi}{V_\xi}
\sim\frac{k_BT}{2at}\,\xi^{-d},
$$
其中用了平均场 $\chi=(2at)^{-1}$。在 $t<0$ 一侧与 $m_0^2=a|t|/(2b)$ 比较：
$$
R\equiv\frac{\langle(\delta m)^2\rangle_\xi}{m_0^2}
\sim \mathrm{Gi}\,|t|^{(d-4)/2},
$$
其中 $\mathrm{Gi}$ 是无量纲的 Ginzburg 数，依赖 $c,a,b,k_BT_c$ 等微观参数。结论是：

- $d>4$：$|t|\to0$ 时 $R\to0$，平均场渐近自洽；
- $d<4$：$R\to\infty$，涨落必改变临界指数；
- $d=4$：出现对数修正，是边缘维度。

这就是 $\phi^4$ 型理论的上临界维度 $d_c=4$。它的直观含义是：维度越低，关联体积中可独立涨落的模式越多，平均场的"平滑"假设越容易被破坏。若 $\mathrm{Gi}\ll1$（如许多常规超导体），平均场的适用温区可以非常宽，但最靠近 $T_c$ 的渐近临界区仍由涨落控制；$\mathrm{Gi}$ 的大小决定交叉（crossover）的位置，而不是改变 $d_c$ 本身。

### 6. 标度关系与超标度

在 $d<4$ 的临界区，奇异自由能密度满足标度形式
$$
f_s(t,h)=|t|^{2-\alpha}\Phi\!\left(\frac{h}{|t|^{\beta\delta}}\right).
$$
对 $h$ 求导并比较 $h=0$ 处的 $m\propto|t|^\beta$、$\chi\propto|t|^{-\gamma}$，可得到
$$
\alpha+2\beta+\gamma=2,\qquad
\gamma=\beta(\delta-1).
$$
由关联长度是唯一宏观尺度，还可写出 Fisher 关系 $\gamma=\nu(2-\eta)$。如果进一步假设自由能密度的奇异部分只由 $\xi$ 决定，即 $f_s\sim\xi^{-d}$，便得到 Josephson 超标度关系
$$
2-\alpha=d\nu.
$$
平均场指数满足前三个关系（代入 $\alpha=0,\beta=1/2,\gamma=1$ 可得 $2=2$），但不满足超标度：平均场给出 $2=d/2$ 只在 $d=4$ 时成立。原因是 $d>4$ 时四次耦合 $b$ 在 RG 意义下无关（$y_b=4-d<0$），却以奇异的方式进入临界方程；它是"危险无关变量"，使自由能的标度不再由 $\xi^{-d}$ 控制，而由 $\xi^{-4}$ 控制。因此在 $d>4$，超标度被破坏，而平均场指数仍正确。在 $d<4$，真正的临界指数满足超标度，但不再是平均场值。

### 7. 普适性、对称性与平均场的边界

平均场指数对微观细节不敏感，只依赖于序参量的维数、对称性和相互作用程；更一般地，临界指数按普适类分组。对短程 $\phi^4$ 理论，$d>4$ 属于平均场类；$d<4$ 则流向 Wilson–Fisher 固定点（见重整化群节点）。二维 Ising 的精确解给出完全不同的指数（如 $\beta=1/8$），证明平均场在 $d<4$ 不能给出正确指数。

连续对称性还要额外小心：Mermin–Wagner 定理指出，短程、连续对称性、$d\le2$ 的体系在有限温度不存在自发对称破缺。因此平均场对二维 XY/Heisenberg 模型预言的长程序在热力学极限下不存在；二维 XY 可以有 Berezinskii–Kosterlitz–Thouless（BKT）型相变，但它是拓扑缺陷配对，不是局域序参量的自发破缺。相反，离散对称性的二维 Ising 可以有有限温相变。对长程相互作用，$d_c$ 和临界指数都会改变，平均场描述可能变好或变坏，必须重新做 Ginzburg 型分析。

## 关键推导与直觉

**（1）平均场自由能为何是 $m$ 的四次多项式。** 在 $m=0$ 附近，$s(m)$ 展开为
$$
s(m)=s(0)-\frac12m^2-\frac1{12}m^4+\cdots .
$$
温度项把二次系数变成 $kT-J$，在 $T_c=J/k_B$ 处改号；四次项系数为正，保证 $m\to\infty$ 时自由能不降到底。于是 $f\simeq a t m^2+b m^4$，临界指数由"二阶项改号、四阶项稳定"直接读出：$m^2\propto-t$ 给出 $\beta=1/2$，$h\sim m^3$ 给出 $\delta=3$。这是 Landau 理论最清晰的物理图像。

**（2）Ginzburg 判据的标度。** 把 $\langle(\delta m)^2\rangle_\xi\sim k_BT\chi/\xi^d$ 与 $m_0^2$ 比较，代入 $\chi\sim t^{-1}$、$m_0^2\sim t$、$\xi\sim t^{-1/2}$，得到 $R\sim t^{-d/2+1+1}=t^{(4-d)/2}$。因此 $d=4$ 是涨落刚好与平均场同阶的维度。这个计数来自"对称性 + 唯一尺度 $\xi$"，不依赖模型的微观细节，所以上临界维度是普适的。

**（3）为什么无限程模型精确而有限程只是近似。** 平均场把邻居的涨落丢掉，其正确性要求单个自旋对宏观平均的影响可忽略。无限程模型中 $z\sim N$，$1/z$ 远小于 $1/\sqrt N$ 的涨落；真实短程模型 $z=2d$ 有限，临界区关联体积内只有有限个独立自旋，涨落不能被压低。这就是"平均场在 $d$ 大时正确"的另一种表述。

## 常见误区

- 误区：平均场就是"忽略相互作用"。 → 正解：它把相互作用替换为自洽场，保留了有序化的物理来源；忽略的是**关联**而非相互作用本身。
- 误区：平均场临界指数对所有维度都严格成立。 → 正解：只对无限程模型以及短程 $\phi^4$ 理论的 $d>4$ 成立；$d<4$ 必须用 Wilson–Fisher 等非平均场指数，$d=2$ Ising 的 $\beta=1/8$ 是反例。
- 误区：超标度关系 $2-\alpha=d\nu$ 总是成立。 → 正解：它在通常短程体系的 $d\le d_c$ 成立；$d>d_c$ 时四次耦合是危险无关变量，超标度被破坏，平均场可满足 $\alpha+2\beta+\gamma=2$ 却不满足 $2-\alpha=d\nu$。
- 误区：平均场预言二维连续对称性模型有长程序，所以二维也可以有晶体序/磁序。 → 正解：Mermin–Wagner 定理禁止 $d\le2$ 连续对称性的真正长程序；二维 XY 的 BKT 相变是拓扑缺陷机制，不违反该定理。
- 误区：Ginzburg 数小意味着"没有临界涨落"。 → 正解：它只表示平均场成立的交叉温区宽；在 $T\to T_c$ 的渐近区，涨落总会接替平均场。

## 自查问题

1. 从 Gibbs–Bogoliubov 不等式写出 Ising 的平均场自由能，并推导自洽方程 $m=\tanh[\beta(Jzm+h)]$。
2. 为什么 Curie–Weiss 模型在热力学极限下平均场是严格的？它与短程晶格模型的区别在哪？
3. 由自洽方程推导 $\beta,\gamma,\delta$，并说明 $\nu=1/2,\eta=0$ 的来源。
4. 写出 Ginzburg 判据的论证，说明为什么上临界维度是 $d_c=4$；$\mathrm{Gi}$ 的作用是什么？
5. 平均场指数满足哪些标度关系？为什么它在 $d>4$ 不满足超标度却仍然正确？

（答案与解析见对应习题：`physics/advanced-statistical-mechanics/mean-field#1` 等。）
