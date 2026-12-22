---
id: physics/cosmology/cosmological-perturbations
title: 宇宙学扰动
subject: physics
course: 宇宙学
courseSlug: cosmology
order: 4
difficulty: 5
prerequisites: [physics/cosmology/homogeneous-universe, physics/cosmology/thermal-history]
related: []
tags: [宇宙学扰动, 标量扰动, 张量扰动, 功率谱]
---

# 宇宙学扰动

## 定位

均匀各向同性的 FLRW 宇宙没有任何结构。星系、星系团以及 CMB 的 $10^{-5}$ 温度涨落都来自早期宇宙的小扰动。本节点在线性近似下建立广义相对论扰动理论，追踪扰动从视界外到物质主导、从原初曲率扰动 $\zeta$ 到今天的物质功率谱 $P(k)$，并说明 CMB 声学峰、物质转移函数和 BAO 如何把早期条件与晚期结构联系起来。这是结构形成、暗物质和暴胀检验的共同语言。

## 知识清单

- 均匀背景上的扰动：密度对比 $\delta$、速度场与规范变换
- 标量—矢量—张量（SVT）分解；Bardeen 势 $\Phi,\Psi$
- 原初曲率扰动 $\zeta$、绝热与等曲率条件
- 线性化 Einstein 方程、连续性、Euler 与 Poisson 方程
- 亚视界增长方程；物质、辐射、$\Lambda$ 主导时的解
- 超视界守恒量与物质期 $\Phi=(3/5)\zeta$
- 辐射—物质相等：转移函数 $T(k)$、转折尺度 $k_{\rm eq}$
- 原初功率谱 $P_\zeta(k)$、$n_s$ 与 $A_s$
- 重子—光子流体声学振荡、Silk 阻尼与 BAO
- 物质功率谱、$\sigma_8$、增长因子、星系偏置与红移空间畸变
- 线性理论的失效、球对称塌缩与数值模拟

## 核心内容

### 1. 扰动变量、规范与分解

在均匀背景上写

$$
\rho(\eta,\mathbf x)=\bar\rho(\eta)[1+\delta(\eta,\mathbf x)],
$$

取共形时间 $\eta$，$d\eta=dt/a$。密度对比 $\delta(\eta,\mathbf x)$ 是 $\mathbf x$ 的函数；$\bar\delta=0$ 表示只取不均一部分。Fourier 模 $\delta_k$ 满足 $\delta(\mathbf x)=\int d^3k/(2\pi)^3\,\delta_ke^{i\mathbf k\cdot\mathbf x}$。对速度场 $\mathbf v$（物理或共动速度，需说明约定）可以分解为标量势的梯度、无散矢量和张量部分；在无奇异源的线性宇宙学中，矢量模（涡旋）随 $a^{-1}$ 衰减，张量模是引力波，**结构增长由标量模主导**。暴胀产生的张量模幅度由 $r$ 参数化，但不及标量模对物质结构的直接影响。

选择有实际意义的是规范不变或规范固定后的变量。在共形 Newton 规范下，标量度规可写为

$$
ds^2=a^2(\eta)\left[-(1+2\Psi)\,d\eta^2+(1-2\Phi)\,\delta_{ij}dx^idx^j\right].
$$

$\Phi$ 与 $\Psi$ 是 Bardeen 势，分别描述空间曲率扰动和 Newton 势；在没有各向异性应力（如自由辐射的早期除外）时 $\Phi=\Psi$。在均匀密度切片上定义的曲率扰动 $\zeta$ 是超视界尺度上最有用的变量，因为对绝热扰动它在超视界极限下守恒：

$$
\zeta\simeq\frac{5+3w}{3(1+w)}\Phi
\quad\text{（超视界、绝热、$k\ll aH$）}.
$$

由此，辐射期 $\Phi=\frac{2}{3}\zeta$，物质期 $\Phi=\frac{3}{5}\zeta$。规范选择（同步规范、共形 Newton 规范、均匀密度规范）会改变 $\delta$、$\Phi$ 等量的数值；物理观测对应规范不变量，不能把不同规范下的 $\delta$ 直接比较。

**绝热扰动**指所有成分的密度扰动按相同比例变化，即 $\delta\rho_i/\dot{\bar\rho}_i$ 相同（或 $\delta_i/(1+w_i)$ 相等），也就是各成分的熵扰动为零。这是单场暴胀的自然预言，CMB 把等曲率贡献限制在百分数以下。对单成分，绝热条件还保证每个超视界区域都可视为膨胀率略有不同的均匀局部 FLRW 小块，因此曲率扰动 $\zeta$ 守恒。### 2. 线性化方程

在亚视界、非相对论物质主导、忽略压力与各向异性应力时，线性化的连续性、Euler 与 Poisson 方程分别为

$$
\dot\delta=-\frac1a\nabla\cdot\mathbf v,
\qquad
\dot{\mathbf v}+H\mathbf v=-\frac1a\nabla\Psi,
\qquad
\frac{1}{a^2}\nabla^2\Psi=4\pi G\bar\rho\,\delta.
$$

对个别 Fourier 模（物理波数 $k/a$；下文用共动 $k$）：

$$
\ddot\delta+2H\dot\delta=4\pi G\bar\rho\,\delta.
$$

$2H\dot\delta$ 是 Hubble 摩擦，$4\pi G\bar\rho\delta$ 是自引力驱动。消去速度后也可得到增长方程；对含压力的成分，Euler 方程多出 $(1/\rho a)\nabla\delta p$ 项；对辐射则得到声学振荡方程。

- **物质主导**（$\bar\rho\propto a^{-3}$，$H=2/(3t)$）：$\delta\propto a$ 为增长模，$\delta\propto a^{-3/2}$ 为衰减模。增长模正是“引力失稳”：初始微小的过密区在自引力下相对于均匀背景越聚越密。今天宇宙学尺度上的 $\delta\ll1$ 的模仍线性演化；在 $8h^{-1}\,\mathrm{Mpc}$ 尺度 $\sigma_8\simeq0.8$，已接近线性边界，需非线性修正。
- **辐射主导**（$H=1/(2t)$）：对 CDM，增长方程给 $\delta$ 增长极慢，近似 $\propto\ln a$（另一种常用说法为 $D\propto\ln a$）；对重子—光子流体则有声学振荡。因此，在辐射时代进入视界的扰动被“压制”，而超视界或晚进入的扰动保留更多振幅——这是功率谱转折的物理来源。
- **暗能量主导**：$H$ 变化使摩擦项相对增强，增长率 $f$ 下降；$\Lambda$ 主导以后线性 $D(a)$ 基本停止增长（趋于常数），结构增长变慢，但已束缚的暗物质晕不再被加速膨胀撕开。

对宇宙学尺度，定义与 $a$ 无关的增长因子 $D(a)$ 和增长率

$$
f(a)\equiv\frac{d\ln D}{d\ln a},\qquad
f(a)\simeq[\Omega_m(a)]^{0.55}
$$

（Linder 近似，适用于 $w$ 接近 $-1$ 的平直模型；EdS 时 $f=1$）。测量 $f$ 可检验广义相对论和暗能量；低红移星系巡天常用 $f\sigma_8$ 作为组合观测量。

### 3. 从原初曲率扰动到转移函数

暴胀给出原初曲率扰动功率谱

$$
\mathcal P_\zeta(k)=A_s\left(\frac{k}{k_*}\right)^{n_s-1},
\qquad
A_s\simeq2.1\times10^{-9},\ n_s\simeq0.965
$$

在 $k_*=0.05\,\mathrm{Mpc^{-1}}$。在超视界，$\zeta$ 守恒；对绝热扰动，物质密度扰动与 $\zeta$ 的关系在物质期由 $\Phi=(3/5)\zeta$ 及 Poisson 方程确定：$\delta_m$ 在视界重新进入后按增长因子增长。

实际宇宙学中，一个今天处于尺度 $k$ 的模，在它“进入视界”即 $k=aH$ 时，若当时是辐射主导，则其增长被辐射压和胀缩稀释压低；若进入时已是物质主导，则按 $\delta\propto a$ 增长到今天的 $D(a)$。于是定义转移函数（transfer function）

$$
T(k)=\frac{\delta_m(k,a)}{\delta_m^{\rm unperturbed}(k,a)}
$$

（把只有不受抑制增长时的值归一化），并在平直宇宙中写出

$$
\mathcal P_m(k,z)=A_m\,k^{n_s}\,T^2(k)\,D^2(z),
$$

其中 $A_m$ 由 $\sigma_8$ 或 CMB 定标；$D(z)$ 是增长因子。对纯 CDM 模型，$T(k)$ 在小 $k$ 时趋于 1，在大 $k$ 时近似按 $k^{-2}\ln k$ 衰减（不同拟合式略有差异）。转折尺度

$$
k_{\rm eq}=a_{\rm eq}H_{\rm eq}/c\simeq0.010\,\mathrm{Mpc^{-1}}
\quad(\text{对应 }z_{\rm eq}\simeq3400),
$$

即视界在物质—辐射相等时的尺度：$k\ll k_{\rm eq}$ 的模进入视界晚，基本不受辐射期压制；$k\gg k_{\rm eq}$ 的模在辐射期进入并受压制。转折对应的共动尺度约 $600\,\mathrm{Mpc}$，它把 CMB 测得的原初谱与低红移星系巡天测得的 $P(k)$ 连接起来。**转移函数不是原初功率谱**：$n_s$ 描述原初 $k$ 依赖，$T(k)$ 描述从原初到今天的“演化过滤”，二者共同决定今天看到的星系功率谱。

中性氢和星系巡天测得的 $P(k)$ 在线性区形状与 CMB 外推一致，但振幅与尺度依赖受非线性、星系偏置、重子反馈等影响；$\sigma_8$ 由

$$
\sigma_8^2=\int d\ln k\,\frac{k^3P_m(k,z)}{2\pi^2}W^2(kR),
\qquad R=8\,h^{-1}\mathrm{Mpc}
$$

定义，对 $P_m(k)$ 进行顶帽窗平均。Planck 的 CMB 与低红移弱透镜/团簇测得的 $\sigma_8$ 存在约 $2$–$3\sigma$ 的差异（“$S_8$ 张力”），可能来自重子反馈、中微子质量、测量系统误差或新物理，目前尚无定论。

### 4. 重子—光子流体、声学峰与 BAO

复合前电子通过 Thomson 散射把光子与质子、氦核紧密耦合，形成重子—光子流体。其连续性方程给出的声速为

$$
c_s^2=\frac{\partial p}{\partial\rho}
=\frac{c^2}{3\left(1+R\right)},
\qquad R\equiv\frac{3\bar\rho_b}{4\bar\rho_\gamma}.
$$

重子惯性使 $c_s$ 低于相对论性流体的 $c/\sqrt3$。在自引力的压缩与光子压力的回复之间，亚视界尺度上的重子—光子密度扰动做声学振荡：每个模在视界进入后以相位 $\int c_s k\,d\eta$ 演化，在最后散射时冻结。最后散射时传播的声程为声视界

$$
r_s(\eta)=\int_{\eta_{\rm i}}^{\eta}c_s(\eta')\,d\eta'
=\int_{z}^{\infty}\frac{c_s\,dz'}{H(z')},
$$

复合时（更准确是 baryon drag 时刻）$r_d\simeq147\,\mathrm{Mpc}$（comoving），对应的共动尺度约 $100\,h^{-1}\,\mathrm{Mpc}$。在最后散射面上，角尺度 $\theta_s\simeq r_s/D_A(z_*)$ 约为 $1^\circ$，因此 CMB 温度谱出现特征峰：第一压缩峰 $\ell\approx220$，相邻峰间隔 $\Delta\ell\approx300$（精确的声学尺度 $\ell_A=\pi D_M/r_s\approx302$）。峰高对重子密度、物质密度、再电离和阻尼敏感；高 $\ell$ 部分被光子有限平均自由程造成的 Silk 阻尼和引力透镜抹平。

复合后光子退耦，重子—光子流体的声学振荡留下“残余壳层”：重子两点相关在 $r_d\simeq147\,\mathrm{Mpc}$ 处有一个小鼓包，即重子声学振荡（BAO）。暗物质无压，不参与声学振荡，但重子随后落入暗物质势阱，把声学印记带到总物质分布。BAO 在星系两点相关中约 $100\,h^{-1}\,\mathrm{Mpc}$ 处出现，可作为不需要星等定标的共动标准尺，测量 $D_M(z)$ 与 $H(z)$，限制暗能量和曲率。### 5. 从线性扰动到结构：功率谱统计

观测的宇宙密度场是随机的，理论上只能预言统计量。定义两点相关函数

$$
\xi(r)=\langle\delta(\mathbf x)\delta(\mathbf x+\mathbf r)\rangle,
$$

其 Fourier 变换为功率谱

$$
P(k)=\int d^3r\,e^{-i\mathbf k\cdot\mathbf r}\xi(r),
\qquad
\langle\delta_{\mathbf k}\delta_{\mathbf k'}\rangle=(2\pi)^3\delta_D(\mathbf k+\mathbf k')P(k).
$$

无量纲功率谱为 $\Delta^2(k)=k^3P(k)/(2\pi^2)$，表示每对数 $k$ 区间内扰动方差；$\Delta^2\sim10^{-9}$ 的原初值到 $8h^{-1}\,\mathrm{Mpc}$ 处的 $\Delta^2\sim0.65$（因 $\sigma_8\simeq0.8$）展示了约 $10^9$ 的增长率。近高斯原初场由 $P(k)$ 完整描述；三点函数/双谱可测非高斯性，单场慢滚暴胀预言的局域 $f_{\rm NL}$ 远小于 1。

星系的分布不是暗物质分布的直接再现。对线性尺度，$\delta_g=b\,\delta_m$，故 $P_g=b^2P_m$；$b$ 可随星系光度、颜色和红移演化，且存在随机偏置与非线性偏置。红移由宇宙膨胀和本动速度叠加，星系巡眼中的红移空间功率谱在平面平行、线性、确定性偏置近似下为 Kaiser 公式

$$
P_s(k,\mu)=(b+f\mu^2)^2P_m(k),
$$

其中 $\mu=\hat{\mathbf k}\cdot\hat{\mathbf r}$，$f=d\ln D/d\ln a$。这个各向异性的单极—四极结构测量 $f$，再结合星系偏置的独立性可与几何距离一起约束引力理论（Alcock–Paczyński 效应）。在非线性尺度上，$P_s$ 还有 Fingers-of-God 效应、星系成团和速度弥散导致的阻尼。

### 6. 线性理论的尽头：球对称塌缩与数值模拟

线性方程在 $\delta\lesssim1$ 时有效；小尺度今天 $\delta\gg1$，线性理论给出 $\delta<-1$ 等非物理值。最简单的非线性模型是球对称顶帽过密区：在其内部，Friedmann 方程与壳层定理给出 $\delta$ 的演化方程

$$
\ddot\delta+2H\dot\delta-\frac{4}{3}\frac{\dot\delta^2}{1+\delta}
=4\pi G\bar\rho\,\delta(1+\delta)
$$

（EdS 中；非线性的 $(1+\delta)$ 因子在 $\delta\ll1$ 时回到线性增长方程）。过密区先随膨胀减速、达到最大半径（turn-around）、再坍缩；EdS 中线性外推的临界值

$$
\delta_c\simeq1.686
$$

对应坍缩时刻。$\Lambda$CDM 中 $\delta_c$ 略低（约 1.675），且随红移和 $\Omega_m$ 缓变。塌缩后的暗物质晕并非球对称。三维无碰撞 $N$ 体模拟显示，小尺度结构是细丝、片层、空洞与团块组成的“宇宙网”，暗物质晕的密度剖面近似 $\rho(r)=\rho_s/[(r/r_s)(1+r/r_s)^2]$。Press–Schechter 用线性场中超过 $\delta_c$ 的稀有高斯峰估计塌缩质量函数的指数尾；更精细的处理需要椭圆塌缩、并合树、流体模拟与重子反馈。

## 关键推导与直觉

### 增长方程与 $f\simeq\Omega_m^{0.55}$ 的来源

连续性（$\dot\delta=-a^{-1}\nabla\cdot\mathbf v$）对时间求导，代入 Euler（$\dot{\mathbf v}+H\mathbf v=-a^{-1}\nabla\Psi$）与 Poisson（$a^{-2}\nabla^2\Psi=4\pi G\bar\rho\delta$），并只保留 $\delta$ 项，即得

$$
\ddot\delta+2H\dot\delta=4\pi G\bar\rho\,\delta.
$$

令 $D(a)$ 为增长因子，$\delta\propto D(a)$，将 $\dot D=aH\,D'$ 代入可得 $D$ 的方程。物质主导时 $\bar\rho\propto a^{-3}$、$H\propto a^{-3/2}$，直接验证 $D\propto a$ 与 $D\propto a^{-3/2}$ 都是解；只有增长模随引力增长。到 $\Lambda$ 主导，$\Omega_m(a)$ 下降，物理上“引力源变弱、Hubble 摩擦相对变强”，故 $f$ 由 $1$ 下降到约 $0.5$；Linder 拟合 $f\simeq\Omega_m(a)^\gamma$，$\gamma\simeq0.55$ 是观测上测增长率的常用参数化。这个近似不是从第一性原理得到的严格公式，而是对 $w\simeq-1$ 模型的高精度拟合；检验 $\gamma$ 是否偏离 $0.55$ 是用增长历史检验修改引力的途径之一。

### 原初扰动在物质期如何从 $\zeta$ 得到 $\Phi=(3/5)\zeta$？

在物质主导、超视界、绝热条件下，连续性和 Einstein 方程给出曲率扰动 $\zeta$ 和 Newton 势 $\Phi$ 的关系。用 $w=0$：$\zeta\simeq\frac{5}{3}\Phi$（一般公式 $\zeta=\frac{5+3w}{3+3w}\Phi$，$w=0$ 时 $=\frac53\Phi$）。这一关系来自“局部膨胀率”与“空间曲率”的匹配：超视界时无法用因果物理改变 $\zeta$，而 Poisson 方程把 $\Phi$ 与 $\delta$ 联系起来。现代处理中更常用均匀密度规范下的 $\zeta$：它在热时代进入视界后转为 $\Phi$ 的振荡和物质期增长，最后在复合后由 $\Phi$ 的常值势阱吸引重子。由 $\Phi$ 与 $\delta_m$ 的 Poisson 关系（$k^2\Phi\sim4\pi Ga^2\bar\rho_m\delta_m$）可看出：今天线性尺度上的密度扰动振幅 $\sim10^{-5}\times$ 增长因子；观测到的 $\sigma_8\simeq0.8$ 是 $10^9$ 倍放大的结果。

### 为什么转移函数有转折？

进入视界的判据为 $k=aH$。在辐射主导，$aH\propto a^{-1}$ 随 $a$ 减小，所以 $k=aH$ 的模对应共动波数 $k_{\rm enter}\sim$ 当时视界的倒数。$k\gg a_{\rm eq}H_{\rm eq}$ 的模在辐射期就已进入视界，此时总 $\bar\rho$ 由辐射主导、Hubble 摩擦强、辐射压与声学振荡使相对于物质的密度扰动无法像物质期那样 $\propto a$ 增长；进入视界后增长被压制约 $\ln$ 倍。$k\ll a_{\rm eq}H_{\rm eq}$ 的模在物质已经主导时才进入，直接获得 $\delta\propto a$ 的增长，因此 $T(k\ll k_{\rm eq})\to1$、谱较原始；$k>k_{\rm eq}$ 的谱被压低，$T(k)$ 大 $k$ 的衰减使 $P(k)$ 的斜率由 $n_s$ 变成大致 $k^{n_s-4}\ln^2k$（对无重子 CDM 拟合式的渐近行为），这在观测上表现为物质功率谱在小尺度被压制。转折尺度由相等时的视界决定，因此测量转折可以直接测量 $z_{\rm eq}$ 和 $\Omega_mh^2$；BAO 和 CMB 声学峰则叠在连续的 $P(k)$ 上的振荡/峰结构。

## 常见误区

- 误区：宇宙学扰动理论只适用于今天的小尺度；或者线性理论足够描述星系尺度。 → 正解：线性扰动理论适用于 $\delta\ll1$ 的尺度；CMB 最后散射面（$\delta\sim10^{-5}$）与最大尺度（$\gtrsim100h^{-1}\,\mathrm{Mpc}$）可线性处理；$8h^{-1}\,\mathrm{Mpc}$ 处 $\sigma_8\simeq0.8$ 已需非线性修正，星系尺度必须用球塌缩、半解析或数值模拟。
- 误区：物质期 $\delta$ 的协动振幅按 $a^3$ 增长，所以物质密度按 $a^{-3}$ 稀释后扰动快速放大。 → 正解：$\bar\rho\propto a^{-3}$ 是背景稀释；相对对比 $\delta=\rho/\bar\rho-1$ 的增长模是 $\delta\propto a$，不是 $a^3$。球塌缩只在过密区脱离膨胀后进入非线性，并非常规线性演化。
- 误区：$P(k)$ 的斜率 $n_s$ 直接从低红移星系巡天测得，就是暴胀的 $n_s$。 → 正解：星系巡天测得的是 $P_g(k)=b^2P_m(k)$，其中 $P_m(k)\propto k^{n_s}T^2(k)D^2(z)$；$T(k)$ 的转折、重子振荡、偏置和非线性扭曲都会改变形状，$n_s$ 必须在 $k$ 远小于 $k_{\rm eq}$ 的原初尺度或通过 CMB 测量，并与 $T(k)$ 和宇宙学参数联合拟合。

## 自查问题

1. 为什么在共形 Newton 规范下 $\Phi,\Psi$ 的区分对无各向异性应力情形很重要？规范变换如何影响 $\delta$ 和 $\zeta$？为什么超视界 $\zeta$ 守恒？
2. 从连续性、Euler 与 Poisson 推出物质主导线性增长方程，并给出增长与衰减解；解释 Hubble 摩擦与暗能量如何改变增长率和 $f$ 的取值。
3. 说明 $k_{\rm eq}$ 的物理意义；为什么 $T(k)$ 在 $k\ll k_{\rm eq}$ 趋于 1、在 $k\gg k_{\rm eq}$ 被压低？这与 $n_s$ 的测量有什么关系？
4. 写出重子—光子流体声速与声视界，解释 CMB 声学峰、Silk 阻尼和 BAO 的共同起源与各自观测表现。
5. 写出 $\mathcal P_m(k)$ 与 $\sigma_8$ 的定义；说明星系偏置、红移空间畸变和非线性如何使星系测量不同于原初/线性物质功率谱。

（相应练习见 `physics/cosmology/cosmological-perturbations#1` 至 `#5`。）
