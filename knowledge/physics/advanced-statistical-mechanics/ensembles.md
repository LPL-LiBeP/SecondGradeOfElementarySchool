---
id: physics/advanced-statistical-mechanics/ensembles
title: 系综理论复习
subject: physics
course: 高等统计物理
courseSlug: advanced-statistical-mechanics
order: 1
difficulty: 4
prerequisites: [physics/statistical-mechanics/statistical-foundations]
related: []
tags: [系综, 微正则系综, 正则系综, 巨正则系综]
---

# 系综理论复习

## 定位

本节点复习统计物理的出发点：为什么宏观平衡态可以用相空间上的概率分布描述，以及微正则、正则、巨正则三种系综如何由不同约束得到并彼此等价。它是后续量子系综、平均场、非平衡与涨落定理的公共语言；重点是条件、极限与涨落的层次，而不只是背公式。

## 知识清单

- 相空间、Liouville 定理与遍历假设
- 微正则系综与 Boltzmann 熵
- 正则系综、配分函数与 Helmholtz 自由能
- 巨正则系综、巨势与粒子数涨落
- 系综等价性及其成立条件
- 能量、粒子数与响应函数的涨落关系
- 经典极限、Gibbs 因子与热力学极限

## 核心内容

### 1. 相空间与 Liouville 定理

对 $N$ 个粒子的哈密顿系统，相空间点记为 $X=(q,p)$。概率密度 $\rho(X,t)$ 满足 Liouville 方程
$$
\partial_t\rho+\{\rho,H\}=0,
$$
等价地 $\partial_t\rho=\{H,\rho\}$。哈密顿流保相体积，因此 $\rho$ 沿轨道不变，演化是幺正的。平衡态要求 $\partial_t\rho=0$，最一般的解是 $H$ 的函数，$\rho=f(H)$。这说明平衡分布可以在等能面上取常数，但它不必由"均匀覆盖"这一几何图像自动得到。

遍历假设（ergodic hypothesis）进一步断言：对典型初条件，单条轨道在等能面上花费的时间比例等于该区域的相体积比例，因而时间平均可替换为微正则平均。它是对动力学的一个假设，不是统计力学的逻辑推论：可积系统有额外运动积分，轨迹被限制在低维环面上，便不遍历。真实凝聚态系统往往近似热化，但孤立量子系统的热化还需要处理本征态热化假设（ETH）等更细致的问题。

### 2. 微正则系综

孤立系统有固定 $E,N,V$。微正则分布取等能壳上的均匀分布，
$$
\rho_{\rm mc}=\frac{1}{\Omega(E)}\delta(E-H),\qquad
\Omega(E)=\int \frac{d^{3N}q\,d^{3N}p}{h^{3N}N!}\,\delta(E-H).
$$
离散量子情形把 $\Omega$ 换成能量在 $[E,E+\Delta E]$ 内的态数。定义
$$
S(E,V,N)=k_B\ln\Omega(E),\qquad
\frac1T=\left(\frac{\partial S}{\partial E}\right)_{V,N}.
$$
这里 $h^{3N}N!$ 的约定使相空间体积无量纲，并避免全同粒子重复计数（Gibbs 佯谬）。熵取对数，是因为独立子系统组合时 $\Omega=\Omega_1\Omega_2$，只有对数才能可加；温度的定义则保证两个子系统交换能量时熵极大给出热平衡。

### 3. 正则系综

系统与温度为 $T$ 的大热库接触，$T,V,N$ 固定。把总系统视为微正则，对小系统的能量 $E$ 展开热库熵 $S_R(E_{\rm tot}-E)$，保留一阶得概率 $\propto e^{-\beta E}$，于是
$$
p_i=\frac{e^{-\beta E_i}}{Z},\qquad
Z=\operatorname{Tr}e^{-\beta H}
=\int\frac{d^{3N}q\,d^{3N}p}{h^{3N}N!}e^{-\beta H}.
$$
自由能与各热力学量由
$$
F=-k_BT\ln Z,\qquad
U=-\frac{\partial\ln Z}{\partial\beta},\qquad
p=k_BT\left(\frac{\partial\ln Z}{\partial V}\right)_T,\qquad
S=-\left(\frac{\partial F}{\partial T}\right)_V
$$
得到。Boltzmann 因子的来源是"热库态数随能量指数增长"；正因为热库很大，指数的一阶展开就足够精确。对无相互作用粒子，$Z=Z_1^N/N!$（经典）或 $Z=\prod_k(1+e^{-\beta\varepsilon_k})$（费米子）等，这体现了配分函数因子化的威力。

### 4. 巨正则系综

系统与热库和粒子库接触，$T,V,\mu$ 固定，允许粒子数涨落：
$$
p_{N,i}=\frac{e^{-\beta(E_{N,i}-\mu N)}}{\Xi},\qquad
\Xi=\sum_{N=0}^{\infty}e^{\beta\mu N}Z_N
=\operatorname{Tr}e^{-\beta(H-\mu\hat N)}.
$$
巨势与平均粒子数为
$$
\Omega_G=-k_BT\ln\Xi=-pV,\qquad
\langle N\rangle=\frac{1}{\beta}\frac{\partial\ln\Xi}{\partial\mu}
=z\frac{\partial\ln\Xi}{\partial z},
$$
其中 $z=e^{\beta\mu}$ 为逸度。正则系综与巨正则系综通过 Legendre 变换相联系：固定 $\langle N\rangle$ 相当于对 $\mu$ 作鞍点消除。这个系综对计算量子气体尤其方便，因为不必先固定 $N$：理想费米或玻色气体的 $\ln\Xi$ 都是单粒子能级贡献的求和。

### 5. 系综等价性

在热力学极限（$N,V\to\infty$，$N/V$ 固定）且相互作用短程、稳定的系统中，三种系综给出相同的热力学量与状态方程。理由是广延量集中在均值附近：$\operatorname{Var}(E)\sim N$，相对涨落 $O(N^{-1/2})$；巨正则的粒子数相对涨落也是 $O(N^{-1/2})$。用鞍点近似，微正则熵的 Legendre 变换与正则配分函数的指数渐近一致。然而等价性有边界：小系统、长程相互作用（如自引力系统）或有额外约束时的相变，可能使微正则与正则不等价；有限系统中"相变"也会被抹平为平滑过渡。不要把等价性当作对任何有限系统的精确恒等式。

### 6. 涨落—响应关系

由 $Z$ 对 $\beta$ 求导可得正则系综能量涨落
$$
\operatorname{Var}(E)=k_BT^2C_V.
$$
巨正则系综由 $\mu$ 求导可得
$$
\operatorname{Var}(N)=k_BT\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T,V}.
$$
它们是静态涨落—响应关系的例子：一个响应函数（$C_V$、压缩率）由相应量的方差决定。把 $P(E)\propto\Omega(E)e^{-\beta E}$ 在鞍点展开，得到能量分布近似高斯，宽度 $\sqrt{k_BT^2C_V}$；当系统变大，分布越来越集中于最可几能量，而这个最可几能量又趋于平均能量。熵的二阶导为负（$C_V>0$）正是这个极大值稳定的条件。

### 7. 常用计算策略与经典极限

求热力学量的标准路线是：(i) 写出单粒子能谱或状态方程；(ii) 计算 $Z_1$ 或态密度；(iii) 做粒子数求和或积分；(iv) 在热力学极限用鞍点/积分近似；(v) 再由导数得到 $U,C_V,p,S$。经典理想气体给出
$$
Z_N=\frac{1}{N!}\left(\frac{V}{\lambda_T^3}\right)^N,\qquad
\lambda_T=\frac{h}{\sqrt{2\pi m k_BT}},
$$
其熵为 Sackur–Tetrode 公式。$\lambda_T$ 是热德布罗意波长；当 $n\lambda_T^3\ll1$ 时粒子不可分辨的量子效应弱，经典描述自洽；当 $n\lambda_T^3\gtrsim1$ 时必须用量子统计，这正通向下一节点。

## 关键推导与直觉

**（1）从微正则到正则。** 设热库态数为 $\Omega_R(E_{\rm tot}-E)$，总能量固定。令 $S_R=k_B\ln\Omega_R$，把 $S_R$ 在 $E$ 附近展开：
$$
\ln\Omega_R(E_{\rm tot}-E)\simeq \ln\Omega_R(E_{\rm tot})-\frac{E}{k_BT}+\cdots,
$$
这里用了 $1/T=\partial S_R/\partial E$。故 $p(E)\propto e^{-\beta E}$。指数项的系数是热库的温度，这就是 Boltzmann 因子的来源，也说明正则分布依赖于小系统与热库的弱耦合以及热库的宏观性。

**（2）为什么 $C_V>0$ 与稳定平衡一致。** 两个接触的子系统总熵 $S=S_1(E_1)+S_2(E-E_1)$ 的极值给出 $T_1=T_2$；二阶导数
$$
\frac{\partial^2 S}{\partial E_1^2}
=-\frac{1}{C_{V,1}T_1^2}-\frac{1}{C_{V,2}T_2^2}<0,
$$
故为熵极大。能量偏离平衡时熵减小，热流便把它拉回。$C_V$ 与能量方差成正比，也就是"热容越大，能量分布越宽"。

**（3）配分函数因子化的意义。** 无相互作用系统中每个独立自由度给出一个因子，$\ln Z$ 成为各因子对数之和，因而广延量自动可加。相互作用破坏因子化，通常需要平均场、微扰或数值方法。这是统计物理"从单粒子谱到多体热力学"的核心桥梁。

## 常见误区

- 误区：系综平均必然等于单条轨道的时间平均。 → 正解：这需要遍历性假设。可积系统或玻璃态系统的动力学可能不遍历；系综平均是对假定的平衡分布求平均。
- 误区：有限系统也严格满足三种系综等价。 → 正解：等价性在热力学极限下对短程稳定系统成立；有限系统的涨落、长程相互作用与约束可导致系综不等价。
- 误区：Boltzmann 因子适用于任意系统。 → 正解：它描述与宏观热库弱耦合、温度 $T$ 固定的小系统；强耦合、非马尔可夫或非平衡情形需要更一般的约化描述。
- 误区：相空间体积中的 $h^{3N}N!$ 只是数学约定，没有物理意义。 → 正解：它使相空间计数无量纲并与量子态计数对应；$N!$ 是全同粒子不可分辨性的体现，解决 Gibbs 佯谬与 Sackur–Tetrode 熵的广延性。
- 误区：$C_V$ 只是热力学导数，与微观涨落无关。 → 正解：在正则系综中 $\operatorname{Var}(E)=k_BT^2C_V$，热容刻画了能量涨落的方差。

## 自查问题

1. 从 Liouville 定理和热库展开出发，说明 Boltzmann 因子为什么会出现，并指出正则系综的关键条件。
2. 写出微正则、正则、巨正则分布，并解释 $S=k_B\ln\Omega$ 与 $Z$、$\Xi$ 的关系。
3. 利用 $\ln Z$ 求能量方差，证明 $\operatorname{Var}(E)=k_BT^2C_V$；说明这个结果如何体现热稳定性。
4. 系综等价性在什么条件下成立？举出一个可能破坏它的例子。
5. 理想气体的 $n\lambda_T^3$ 在什么范围时经典统计成立？低温下它为什么必然失败？

（答案与解析见对应习题：`physics/advanced-statistical-mechanics/ensembles#1` 等。）
