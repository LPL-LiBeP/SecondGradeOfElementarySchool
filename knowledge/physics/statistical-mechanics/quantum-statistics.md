---
id: physics/statistical-mechanics/quantum-statistics
title: 量子统计：玻色与费米分布
subject: physics
course: 热力学与统计物理
courseSlug: statistical-mechanics
order: 6
difficulty: 4
prerequisites: [physics/statistical-mechanics/canonical-grand, physics/quantum-mechanics/identical-particles]
related: []
tags: [Bose-Einstein分布, Fermi-Dirac分布, 简并压]
---

# 量子统计：玻色与费米分布

## 定位

经典 Maxwell–Boltzmann 统计把粒子当作可分辨的，在低温、高密度或轻粒子体系（如金属电子气、光子气体、液氦）中彻底失效。本节点把全同粒子的不可分辨性纳入统计，从巨正则系综导出玻色–爱因斯坦（Bose–Einstein）与费米–狄拉克（Fermi–Dirac）分布，处理态密度、费米能、简并压、黑体辐射与玻色–爱因斯坦凝聚。它连接量子力学中的多体对称性与热力学，是理解金属、辐射、超流和致密天体的基础。

## 知识清单

- 全同粒子不可分辨性与量子态计数
- 占据数表示与泡利不相容原理
- 玻色–爱因斯坦分布与费米–狄拉克分布
- 经典极限与量子退化判据
- 态密度公式
- 黑体辐射：普朗克谱、维恩位移、斯特藩–玻尔兹曼定律
- 光子与声子的化学势为零
- 金属自由电子气：费米能、电子热容、简并压
- 玻色–爱因斯坦凝聚
- 量子统计与经典统计的衔接

## 核心内容

### 1. 全同粒子与占据数

量子力学中全同粒子不可分辨。对无相互作用粒子，多体态可以用单粒子能级 $\varepsilon_i$ 的占据数 $\{n_i\}$ 描述，总能量与总粒子数为

$$
E=\sum_i n_i\varepsilon_i,\qquad N=\sum_i n_i.
$$

- 费米子：每个单粒子态最多一个粒子（泡利不相容原理），$n_i=0,1$；
- 玻色子：任意多个粒子可占据同一单粒子态，$n_i=0,1,2,\dots$。

经典统计将粒子可分辨，状态的计数不同，因而只在高温度、低密度极限下与量子结果一致。需要强调，占据数描述适用于“单粒子态”基，相互作用存在时需要更一般的多体理论；本节点只讨论理想量子气体。

### 2. 由巨正则导出分布

粒子数在量子统计中通常不固定（与粒子源接触），用巨正则系综最方便。巨配分函数按占据数求和并因子化：

$$
\Xi=\sum_{\{n_i\}}\exp\!\left[-\beta\sum_i n_i(\varepsilon_i-\mu)\right]
=\prod_i\Xi_i.
$$

对费米子：

$$
\Xi_i=\sum_{n_i=0}^1 e^{-\beta n_i(\varepsilon_i-\mu)}
=1+e^{-\beta(\varepsilon_i-\mu)},
$$

$$
\ln\Xi_i=\ln\left(1+e^{-\beta(\varepsilon_i-\mu)}\right).
$$

对玻色子（须 $\varepsilon_i>\mu$，否则求和发散）：

$$
\Xi_i=\sum_{n_i=0}^{\infty}e^{-\beta n_i(\varepsilon_i-\mu)}
=\frac{1}{1-e^{-\beta(\varepsilon_i-\mu)}}.
$$

平均占据数由 $\langle n_i\rangle=\frac1\beta\frac{\partial\ln\Xi_i}{\partial\mu}$ 给出：

$$
\boxed{\;\langle n_i\rangle_{\rm F}
=\frac{1}{e^{\beta(\varepsilon_i-\mu)}+1}\;}
\qquad
\boxed{\;\langle n_i\rangle_{\rm B}
=\frac{1}{e^{\beta(\varepsilon_i-\mu)}-1}\;}
$$

若为经典 Maxwell–Boltzmann 分布，则 $\langle n_i\rangle_{\rm MB}=e^{-\beta(\varepsilon_i-\mu)}$。三者的差别集中在那一个 $\pm1$：$+1$ 代表泡利排斥，$-1$ 代表玻色统计的“增强”。当 $e^{\beta(\varepsilon_i-\mu)}\gg1$ 时，$\pm1$ 可忽略，三者趋向一致。

### 3. 经典极限与量子退化判据

把 $\langle n_i\rangle$ 远小于 1 的要求写成宏观量的形式。对三维自由粒子，热 de Broglie 波长 $\lambda=h/\sqrt{2\pi mk_BT}$；在“热波长”尺度上，每个自旋简并度对应的相空间格点体积为 $\lambda^3/g_s$。若

$$
n\lambda^3\ll g_s,
$$

则每个单粒子态的占据数远小于 1，MB 分布适用，称为经典极限或非退化极限；反之 $n\lambda^3\gtrsim g_s$ 时系统处于量子退化状态。该判据说明为什么高温、低密度、重粒子更经典；也是为什么金属中的价电子（高密度、轻质量）在室温下仍强烈退化——它们已经被“冻结”在费米海中。

### 4. 态密度与费米能

对体积 $V$ 中的三维自由粒子，计及自旋简并度 $g_s=2s+1$，动量空间中的态密度为

$$
g(\varepsilon)\,d\varepsilon
=g_s\frac{V}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\varepsilon^{1/2}\,d\varepsilon.
$$

它由 $k$ 空间中壳层体积 $4\pi k^2dk$ 除以单态体积 $(2\pi/L)^3$ 并利用 $\varepsilon=\hbar^2k^2/(2m)$ 得到；等价地写成 $g_s 2\pi V(2m)^{3/2}\varepsilon^{1/2}/h^3$。

对 Fermi 气体取 $T=0$：粒子填满最低能级直到费米能 $\varepsilon_F$，占据数在费米面处从 1 跳为 0：

$$
N=\int_0^{\varepsilon_F}g(\varepsilon)\,d\varepsilon
=\frac{g_sV}{6\pi^2}\left(\frac{2m\varepsilon_F}{\hbar^2}\right)^{3/2}.
$$

对自旋 $1/2$（$g_s=2$），粒子数密度 $n=N/V$ 决定费米波矢

$$
k_F=(3\pi^2n)^{1/3},\qquad
\varepsilon_F=\frac{\hbar^2 k_F^2}{2m}
=\frac{\hbar^2(3\pi^2n)^{2/3}}{2m}.
$$

定义费米温度 $T_F=\varepsilon_F/k_B$。对典型金属 $n\sim10^{29}\ {\rm m}^{-3}$，$T_F\sim10^4$–$10^5\ {\rm K}$，室温远低于它。$T=0$ 时总内能

$$
U=\int_0^{\varepsilon_F}\varepsilon\,g(\varepsilon)d\varepsilon
=\frac35N\varepsilon_F,
$$

从而电子气的简并压强（非相对论、三维）

$$
P=\frac{2}{3}\frac{U}{V}=\frac25 n\varepsilon_F.
$$

它来自泡利不相容导致的“零点动能”，与温度无关，是白矮星、中子星支撑的物理基础之一。

### 5. 电子热容与简并

温度升高时，只有费米面附近宽度约 $k_BT$ 的电子能被激发；深处的电子由于泡利原理无法跃迁到已被占据的态。于是电子热容呈线性温度依赖：

$$
C_V^{\rm el}\approx\frac{\pi^2}{2}Nk_B\frac{T}{T_F}.
$$

它在室温只有经典值 $\frac32Nk_B$ 的百分之一量级。更严格的推导来自 Sommerfeld 展开：$C_V=\frac{\pi^2}{3}g(\varepsilon_F)k_B^2T$，而 $g(\varepsilon_F)=\frac{3N}{2\varepsilon_F}$，代入即得上式。这解释了两个长期困惑：为什么金属电子对比热贡献很小，以及为什么低温热容中电子项 $C\propto T$ 可以与晶格声子项 $C\propto T^3$ 分离。

### 6. 光子气体与普朗克公式

光子无质量、自旋 1、有两个偏振态，且光子数不守恒：器壁可以发射和吸收光子。对固定 $T,V$ 的辐射场，粒子数 $N$ 不是独立约束，平衡时对 $N$ 变分给出化学势 $\mu=0$。频率记 $\omega$，态密度（含两个偏振）为

$$
g(\omega)\,d\omega=\frac{V\omega^2}{\pi^2c^3}\,d\omega.
$$

按玻色分布 $\langle n\rangle=1/(e^{\beta\hbar\omega}-1)$，单位体积、单位频率的能量密度为

$$
u(\omega)\,d\omega
=\frac{\hbar\omega^3}{\pi^2c^3}\frac{1}{e^{\beta\hbar\omega}-1}\,d\omega,
$$

这就是普朗克黑体辐射谱。积分得总能量密度

$$
\frac UV=\frac{\pi^2(k_BT)^4}{15(\hbar c)^3},
$$

由能流关系 $j=\frac c4\frac UV=\sigma T^4$ 得斯特藩–玻尔兹曼定律，$\sigma=\pi^2k_B^4/(60\hbar^3c^2)$。谱峰满足 $\hbar\omega_{\max}\approx2.821\,k_BT$，对应维恩位移定律 $\lambda_{\max}T\approx2.898\times10^{-3}\ {\rm m\cdot K}$。低温（$\hbar\omega\gg k_BT$）时谱按 $e^{-\beta\hbar\omega}$ 指数压低，经典 Rayleigh–Jeans 公式则给出紫外发散，普朗克公式正是通过量子化解决这一“紫外灾难”。

晶格振动的量子化准粒子——声子也是玻色子，且声子数不守恒，故 $\mu=0$。Debye 模型在低温给出 $C\propto T^3$，高温回到 Dulong–Petit 的 $3Nk_B$（每原子三个振动自由度）；Einstein 模型给出单一频率下的指数抑制，能正确描述高温极限与低温下降趋势。

### 7. 玻色–爱因斯坦凝聚

对粒子数守恒的玻色气体，基态 $\varepsilon_0=0$，化学势须满足 $\mu<0$。激发态最多能容纳的粒子数为

$$
N_{\rm ex}=\frac{V}{\lambda^3}\zeta(3/2),
$$

其中 $\zeta$ 为 Riemann zeta 函数。当总密度 $n=N/V$ 超过这个上限，富余粒子只能宏观占据基态，形成玻色–爱因斯坦凝聚（Bose–Einstein condensate, BEC）。临界温度

$$
T_c=\frac{2\pi\hbar^2}{m k_B}\left(\frac{n}{\zeta(3/2)}\right)^{2/3},
$$

凝聚分数为

$$
\frac{N_0}{N}=1-\left(\frac{T}{T_c}\right)^{3/2}\qquad(T<T_c).
$$

理想气体 BEC 是**动量空间**中单一量子态的宏观占据，不是粒子在实空间“挤在一起”；有相互作用时（如液氦超流、冷原子气体）实空间密度分布与激发谱会被改变，但“宏观占据单一量子态”仍是核心。注意均匀二维理想玻色气体在 $T>0$ 没有 BEC（态密度导致红外发散），而在三维或有外势囚禁时可以。

## 关键推导与直觉

### 为什么只差一个 $\pm1$

对单能级，费米子只能 $n=0,1$，巨配分函数是两项和；玻色子能取 $n=0,1,2,\dots$，是几何级数。取对数后对 $\mu$ 求导，费米情形给出 $1/(e^x+1)$，玻色情形给出 $1/(e^x-1)$。所以 $\pm1$ 不是“相互作用修正”，而是全同粒子交换对称性的直接结果：反对称波函数禁止两个费米子同态，对称波函数允许玻色子堆叠。经典极限下 $x\gg1$，两种级数都被第一项主导，$\pm1$ 可忽略，于是回到 MB。

### 为什么费米能远高于热动能

费米动量由密度唯一决定：$k_F=(3\pi^2n)^{1/3}$。金属中 $n\sim8.5\times10^{28}\ {\rm m}^{-3}$ 给出 $k_F\sim1.36\times10^{10}\ {\rm m}^{-1}$，$\varepsilon_F\sim7\ {\rm eV}$；而室温 $k_BT\approx0.026\ {\rm eV}$，两者相差约 $270$ 倍。因此绝大多数电子被“锁”在费米面以下，热激发只能在宽度 $k_BT$ 的表面层发生。相关物理量——简并压 $P\sim\frac25n\varepsilon_F$、电子比热 $C_V\propto T/T_F$、泡利顺磁性——都体现“低温下电子气并不经典”。

### 为什么光子的 $\mu=0$、而原子的 $\mu$ 由密度定

化学势是粒子数变化的自由能代价。光子/声子数不守恒（光子可被器壁吸收或发射，声子可被晶格产生或湮灭），平衡时 $N$ 不属于独立约束，变分给出 $\mu=0$；这也可从 $\Xi$ 中令 $\mu=0$ 后仍能求和看出。反之，冷原子数守恒，化学势由 $N$ 与 $T$ 共同确定；只有当 $T<T_c$ 时 $|\mu|$ 趋于零，基态宏观占据。不要把“无质量”误当成 $\mu=0$ 的原因——有质量的声子同样 $\mu=0$，而有质量的冷原子在一般温度 $\mu\ne0$。

## 常见误区

- 误区：光子化学势为零是因为光子无质量。 → 正解：是因为光子数不守恒（发射/吸收可改变 $N$），平衡时对 $N$ 的无约束变分给出 $\mu=0$；声子同样 $\mu=0$。
- 误区：金属电子气的比热应按经典值 $\frac32Nk_B$。 → 正解：室温下 $T\ll T_F$，只有费米面附近电子参与热激发，$C_V\propto T$，远小于经典值。
- 误区：只要温度足够高，任何体系都回到经典统计。 → 正解：还需密度足够低，判据是 $n\lambda^3\ll g_s$；高密度、低温和轻粒子（如金属电子）即使温度不低也可能强退化。
- 误区：BEC 就是粒子在实空间聚成一个团。 → 正解：理想气体 BEC 是动量空间中宏观占据单一最低能态；有相互作用时实空间分布会变化，但定义核心是宏观占据单一量子态。
- 误区：泡利不相容是一种力。 → 正解：它是多体波函数反对称性对量子态的约束；简并压是这一约束在动量空间填充上的统计后果，而非基本相互作用。

## 自查问题

1. 写出费米–狄拉克与玻色–爱因斯坦分布，并从单能级的巨配分函数推导它们；说明 $\pm1$ 的来源。
2. 经典极限的判据是什么？为什么铜中的自由电子在室温下不能用 MB 分布？
3. 由三维态密度导出费米能 $\varepsilon_F$、费米温度 $T_F$ 与 $T=0$ 的简并压。
4. 光子和声子的化学势为什么为零？这与粒子数守恒的玻色气体（如冷原子）有什么区别？
5. 叙述理想玻色气体 BEC 的条件、临界温度与凝聚分数，并说明“凝聚”发生在什么空间。

（答案与解析见对应习题：`physics/statistical-mechanics/quantum-statistics#1` 等。）
