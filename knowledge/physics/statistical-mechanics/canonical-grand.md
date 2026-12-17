---
id: physics/statistical-mechanics/canonical-grand
title: 正则系综与巨正则系综
subject: physics
course: 热力学与统计物理
courseSlug: statistical-mechanics
order: 5
difficulty: 4
prerequisites: [physics/statistical-mechanics/statistical-foundations]
related: [math/probability/probability-space]
tags: [正则系综, 巨正则系综, 配分函数, 涨落]
---

# 正则系综与巨正则系综

## 定位

微正则系综把能量、体积、粒子数全部固定，但真实的实验体系几乎总是与热库或粒子源接触。本节点先引入只固定 $T,V,N$ 的正则系综，再引入同时允许粒子数涨落的巨正则系综，推导配分函数与热力学量的统计表达式，并用涨落公式解释为什么宏观世界里能量、粒子数看起来是确定的。它是微正则系综与量子统计、相变理论之间的桥梁，也是“用配分函数求热力学”的基本功。

## 知识清单

- 正则系综的构造与 Boltzmann 因子
- 正则配分函数 $Z$ 与 Helmholtz 自由能 $F=-k_BT\ln Z$
- 内能、压强、熵、热容的统计公式
- 能量涨落与 $C_V$ 的关系
- 独立子系统的配分函数分解与理想气体
- 经典配分函数、相空间测度与 $1/N!$
- 能量均分定理及其适用条件
- 巨正则系综、巨配分函数与巨势
- 粒子数涨落与压缩率
- 从巨正则到各能级平均占据数
- 系综等价性及其成立条件

## 核心内容

### 1. 正则系综的构造

考虑系统 $S$ 与温度恒为 $T$ 的大热库 $R$ 接触，复合系统 $S+R$ 孤立，总能量 $E_{\rm tot}$ 固定。若 $S$ 处于能量为 $E_i$ 的微观态，热库的能量就是 $E_{\rm tot}-E_i$，其微观态数为 $\Omega_R(E_{\rm tot}-E_i)$。由 $S_R=k_B\ln\Omega_R$ 及热库的定义 $\partial S_R/\partial E=1/T$，把热库熵在 $E_i=0$ 附近展开：

$$
S_R(E_{\rm tot}-E_i)\approx S_R(E_{\rm tot})-\frac{E_i}{T}+O(E_i^2).
$$

于是系统处于微观态 $i$ 的概率正比于热库的微观态数：

$$
p_i\propto \Omega_R(E_{\rm tot}-E_i)\propto e^{-\beta E_i},
\qquad \beta=\frac{1}{k_BT}.
$$

归一化后得到正则分布

$$
p_i=\frac{e^{-\beta E_i}}{Z},\qquad
Z=\sum_i e^{-\beta E_i},
$$

其中 $Z(T,V,N)$ 称为正则配分函数。量子情形对微观态求和；经典情形把相空间积分与正确的测度结合起来。核心点是权重只依赖系统自身的能量，而 $\beta$ 由热库温度决定。

### 2. 配分函数与热力学量

由 $p_i$ 可写出熵

$$
S=-k_B\sum_i p_i\ln p_i
=k_B\ln Z+\frac{U}{T}
=k_B(\ln Z+\beta U),
$$

其中 $U=\langle E\rangle$。结合 $F=U-TS$，立即得到

$$
F=-k_BT\ln Z.
$$

其他量由对 $Z$ 求导得到：

$$
U=-\left(\frac{\partial\ln Z}{\partial\beta}\right)_{V,N}
=k_BT^2\left(\frac{\partial\ln Z}{\partial T}\right)_{V,N},
$$

$$
p=-\left(\frac{\partial F}{\partial V}\right)_{T,N}
=k_BT\left(\frac{\partial\ln Z}{\partial V}\right)_{T,N},
\qquad
S=k_B(\ln Z+\beta U).
$$

定容热容也可以写成涨落的形式：

$$
C_V=\left(\frac{\partial U}{\partial T}\right)_V
=\frac{\langle(\Delta E)^2\rangle}{k_BT^2},
\qquad \Delta E=E-\langle E\rangle.
$$

这里用到了 $\partial U/\partial\beta=-\langle(\Delta E)^2\rangle$。该式说明正则系综中能量的方差由 $C_V$ 控制，是联系“涨落”与“响应”的第一个例子。

### 3. 配分函数的分解、经典极限与理想气体

若系统由互不作用的子系统组成，能量可加，配分函数相乘：

$$
Z=Z_1Z_2\cdots,\qquad F=F_1+F_2+\cdots.
$$

因此 $\ln Z$ 是广延量，$F$ 可加。对 $N$ 个独立粒子：

- 若粒子可分辨，$Z_N=z^N$；
- 若粒子全同且处于经典极限，$Z_N=\frac{z^N}{N!}$。

单个粒子的经典配分函数为

$$
z=\frac{1}{h^3}\int d^3q\,d^3p\,e^{-\beta H_1},
$$

三维自由粒子给出 $z=V/\lambda^3$，其中热 de Broglie 波长为

$$
\lambda=\frac{h}{\sqrt{2\pi mk_BT}}.
$$

全同粒子的正确计数是

$$
Z_N=\frac{1}{h^{3N}N!}\int d^{3N}q\,d^{3N}p\,e^{-\beta H}.
$$

$h^{-3N}$ 使相空间计数与量子态数一致，$1/N!$ 来自全同粒子的不可分辨性，二者缺一都会使熵不满足广延性（Gibbs 佯谬）。对理想气体，由 Stirling 公式得

$$
\ln Z_N\approx N\ln\frac{V}{N\lambda^3}+N,
$$

从而

$$
U=\frac32Nk_BT,\qquad pV=Nk_BT,
$$

$$
S=Nk_B\left[\ln\frac{V}{N\lambda^3}+\frac52\right].
$$

最后一个式子（Sackur–Tetrode 公式）显式地体现了 $h$ 与 $N!$ 的作用。

### 4. 能量均分定理

经典 Hamiltonian 若可写成若干独立二次项的平方和，例如 $H=\sum_\alpha a_\alpha q_\alpha^2+\sum_\alpha b_\alpha p_\alpha^2$，则正则平均中每一对共轭变量贡献 $\frac12k_BT$ 到能量：

$$
\left\langle a_\alpha q_\alpha^2\right\rangle
=\left\langle b_\alpha p_\alpha^2\right\rangle=\frac12k_BT.
$$

因此单原子理想气体内能为 $\frac32Nk_BT$，二维谐振子平均能量为 $k_BT$（动能与势能各 $\frac12k_BT$）。但能均分只对**经典、二次型**自由度成立：若 $\hbar\omega\gg k_BT$，量子谐振子最低激发被指数压低，该自由度被“冻结”，热容趋于零。这正是固体低温热容偏离经典值 $3Nk_B$、双原子分子振动在室温不参与的原因。

### 5. 巨正则系综

现在让系统同时与温度为 $T$、化学势为 $\mu$ 的热库和粒子源接触，能量与粒子数都可交换。巨配分函数定义为

$$
\Xi(T,V,\mu)
=\sum_{N=0}^{\infty}\sum_i e^{-\beta(E_i(N)-\mu N)}
=\sum_{N=0}^{\infty}e^{\beta\mu N}Z_N.
$$

定义巨势

$$
\Omega=-k_BT\ln\Xi.
$$

对宏观均匀系统，由 Euler 关系 $U=TS-pV+\mu N$ 得

$$
\Omega=U-TS-\mu N=-pV.
$$

平均粒子数与粒子数涨落为

$$
\langle N\rangle
=k_BT\left(\frac{\partial\ln\Xi}{\partial\mu}\right)_{T,V}
=-\left(\frac{\partial\Omega}{\partial\mu}\right)_{T,V},
$$

$$
\langle(\Delta N)^2\rangle
=k_BT\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T,V}.
$$

若用等温压缩率 $\kappa_T=-\frac1V(\partial V/\partial p)_T$ 与粒子数密度 $n=N/V$，热力学给出 $(\partial n/\partial\mu)_T=n^2\kappa_T$，于是

$$
\langle(\Delta N)^2\rangle
=k_BT\,n^2\kappa_T V,
\qquad
\frac{\sqrt{\langle(\Delta N)^2\rangle}}{\langle N\rangle}
\sim\frac{1}{\sqrt{N}}.
$$

微观态权重的完整形式是 $p_i\propto e^{-\beta(E_i-\mu N)}$，注意 $N$ 不再固定。

### 6. 从巨正则到各能级的平均占据数

若单粒子能级 $\varepsilon_i$ 之间没有相互作用，占据数 $\{n_i\}$ 描述系统状态，巨配分函数分解为 $\Xi=\prod_i\Xi_i$，其中

$$
\Xi_i=\sum_{n_i}e^{-\beta n_i(\varepsilon_i-\mu)}.
$$

对费米子，每个能级只能占据 $n_i=0$ 或 $1$ 个粒子：

$$
\Xi_i=1+e^{-\beta(\varepsilon_i-\mu)}
\;\Longrightarrow\;
\langle n_i\rangle=\frac{1}{\beta}\frac{\partial\ln\Xi_i}{\partial\mu}
=\frac{1}{e^{\beta(\varepsilon_i-\mu)}+1}.
$$

对玻色子，$n_i=0,1,2,\dots$ 且须 $\varepsilon_i>\mu$：

$$
\Xi_i=\frac{1}{1-e^{-\beta(\varepsilon_i-\mu)}}
\;\Longrightarrow\;
\langle n_i\rangle=\frac{1}{e^{\beta(\varepsilon_i-\mu)}-1}.
$$

当 $e^{\beta(\varepsilon_i-\mu)}\gg1$（等价于平均占据数远小于 1）时，两式都退化为经典 Maxwell–Boltzmann 分布 $\langle n_i\rangle\approx e^{-\beta(\varepsilon_i-\mu)}$。这一步把下一节点的量子统计与经典统计统一起来：$+1$ 来自泡利不相容，$-1$ 来自玻色子的可重复占据。

### 7. 系综等价性

三个系综通过 Legendre 变换相联系：微正则熵 $S(U,V,N)$ 决定能量；正则 $F(T,V,N)=U-TS$；巨正则 $\Omega(T,V,\mu)=F-\mu N=-pV$。在热力学极限（$N,V\to\infty$ 且 $N/V$ 固定）下，相对涨落 $\sim1/\sqrt N$ 趋于零，能量与粒子数实际上“确定”，不同系综给出相同的热力学量；上限由相应势的 Legendre 变换给出。

系综等价成立通常需要：（1）热力学极限；（2）短程相互作用，使熵与能量具有可加性。有限小系统（如单个分子、纳米团簇）中不同系综的涨落不同，微正则与正则热容甚至可以不同；长程相互作用（引力自引力系统）也可能破坏可加性与等价性。此时必须根据实际边界条件选对系综。

## 关键推导与直觉

### 为什么权重是 $e^{-\beta E}$

热库的微观态数随能量指数变化，$\Omega_R\propto e^{S_R/k_B}$。把能量 $E$ 从热库转移给系统，热库能量减少 $E$，其熵的变化为 $\Delta S_R=-E/T$，微观态数的相对变化就是 $e^{-E/(k_BT)}$。所以系统处于能量 $E$ 状态的“机会”按指数压低。这里的指数形式来自熵的广延性，不是任意选择；温度的本质是 $\partial S_R/\partial E$ 决定的斜率。这也解释了为什么正则分布中的 $T$ 必须取热库温度，而不能把系统自身能量再乘一个系数。

### 为什么能量涨落由 $C_V$ 控制

由 $Z=\sum e^{-\beta E}$，对 $\beta$ 求一阶、二阶导数有 $U=-\partial_\beta\ln Z$、$\langle E^2\rangle=\partial_\beta^2Z/Z$，整理得 $\langle(\Delta E)^2\rangle=-\partial U/\partial\beta=k_BT^2C_V$。因此只要 $C_V>0$，能量分布就有宽度；对于 $N$ 个粒子，$U\sim N$、$C_V\sim N$，相对涨落为 $\sqrt{k_BT^2C_V}/U\sim1/\sqrt N$。宏观系统 $N\sim10^{23}$，涨落微乎其微，正则系综与“能量固定”的微正则系综描述同一热力学状态——这正是系综等价性的涨落图像。反之，小系统中能量涨落可观测，正则与微正则不能混用。

### 为什么需要 $1/N!$ 与 $h^{3N}$

经典相空间积分本身把粒子当成可分辨的。交换两个全同粒子不产生新的物理态，若仍按 $z^N$ 计数就会多算 $N!$ 倍，导致混合熵多出 $Nk_B\ln2$，即 Gibbs 佯谬；同时熵不再与粒子数成正比。除以 $N!$ 后，$\ln N!\approx N\ln N-N$，使 $\ln Z$ 中 $N\ln V$ 变为 $N\ln(V/N)$，熵获得正确的广延性。$h^{3N}$ 则是为了使相空间体积以“每 $h^3$ 一个量子态”计数，从而与量子力学及热 de Broglie 波长一致。两者共同保证经典统计是量子统计的正确极限。

## 常见误区

- 误区：正则系综中系统的能量严格等于某个定值。 → 正解：正则系综只固定 $T,V,N$，能量 $E_i$ 按 $e^{-\beta E_i}$ 分布，只有平均能量 $U$ 确定；固定能量的是微正则系综。
- 误区：$F=-k_BT\ln Z$ 就是系统的平均能量。 → 正解：$F=U-TS$ 是 Helmholtz 自由能；$U=-\partial\ln Z/\partial\beta$。把 $F$ 与 $U$ 混淆会漏掉 $TS$ 项。
- 误区：经典配分函数直接除以 $N!$ 是可有可无的修正。 → 正解：$1/N!$ 是全同粒子不可分辨性的要求；不除会得到 Gibbs 佯谬，熵也不具广延性。量子统计中 $1/N!$ 自然包含在对称化/反对称化中。
- 误区：能均分定理适用于所有自由度、所有温度。 → 正解：它是经典极限的结论；当 $\hbar\omega\gg k_BT$ 时量子自由度被冻结，热容趋于零。
- 误区：系综等价性对任何系统都精确成立。 → 正解：需热力学极限与短程相互作用；小系统、长程相互作用或强约束下系综可以不等价。

## 自查问题

1. 如何由“系统与热库接触”的最可几原理推出正则分布 $p_i\propto e^{-\beta E_i}$？热库的熵和温度在其中起什么作用？
2. 已知 $Z(T,V,N)$，分别如何求 $F$、$U$、$p$、$S$ 与 $C_V$？特别注意每个偏导固定哪些变量。
3. 证明 $\langle(\Delta E)^2\rangle=k_BT^2C_V$，并由此估计宏观系统能量相对涨落的量级。
4. 写出巨配分函数 $\Xi$ 与正则配分函数 $Z_N$ 的关系，如何求 $\langle N\rangle$ 与粒子数涨落？
5. 为什么经典理想气体的配分函数必须取 $\frac{z^N}{N!}$，而相空间要除 $h^{3N}$？不这样做会出什么问题？

（答案与解析见对应习题：`physics/statistical-mechanics/canonical-grand#1` 等。）
