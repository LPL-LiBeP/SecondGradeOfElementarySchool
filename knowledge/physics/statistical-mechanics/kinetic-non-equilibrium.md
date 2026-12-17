---
id: physics/statistical-mechanics/kinetic-non-equilibrium
title: 非平衡统计初步
subject: physics
course: 热力学与统计物理
courseSlug: statistical-mechanics
order: 8
difficulty: 5
prerequisites: [physics/statistical-mechanics/quantum-statistics]
related: []
tags: [输运方程, 玻尔兹曼方程, 细致平衡, 近平衡]
---

# 非平衡统计初步

## 定位

前面节点讨论平衡态。本节点建立描述输运、弛豫与不可逆过程的基本语言：分布函数与 Boltzmann 输运方程、H 定理与分子混沌、弛豫时间近似下的输运系数、线性响应与涨落–耗散定理，以及局域平衡与 Onsager 倒易关系；同时说明近平衡理论的适用边界。

## 知识清单

- 单粒子分布函数与局域平衡、Knudsen 数
- Boltzmann 输运方程及碰撞项
- 分子混沌（Stosszahlansatz）与适用条件
- H 定理、Maxwell–Boltzmann 平衡解
- 细致平衡与微观可逆性
- 弛豫时间近似与电导、热导、黏度
- 线性响应、Kubo 公式
- 涨落–耗散定理
- 熵产生、Onsager 倒易关系与远平衡展望

## 核心内容

### 1. 分布函数与局域平衡

对稀薄气体定义单粒子分布函数 $f(\mathbf r,\mathbf p,t)$，使 $dN=f\,d^3r\,d^3p$ 为相空间元内的平均粒子数。其矩给出 $n=\int f\,d^3p$ 与平均速度 $\mathbf u=\frac1n\int\mathbf v f\,d^3p$。非平衡统计分宏观输运、动理学与微观动力学三个层次，本节点以动理学为主。

近平衡输运依靠局域平衡：把系统分成宏观小、微观大的子区域，每块内部近似平衡，有缓慢变化的 $T(\mathbf r,t)$、$\mu(\mathbf r,t)$、$\mathbf u(\mathbf r,t)$。成立条件是碰撞时间远短于宏观演化时间，平均自由程 $\ell$ 远小于系统尺度 $L$，即 Knudsen 数 $\mathrm{Kn}=\ell/L\ll1$。

### 2. Boltzmann 输运方程

在外力 $\mathbf F$ 下

$$
\frac{\partial f}{\partial t}+\mathbf v\cdot\nabla_{\mathbf r}f+\mathbf F\cdot\nabla_{\mathbf p}f=\left(\frac{\partial f}{\partial t}\right)_{\rm coll},\qquad \mathbf v=\frac{\mathbf p}{m}.
$$

左边是相空间漂流项。对二体弹性碰撞的稀薄气体，碰撞项为

$$
\left(\frac{\partial f}{\partial t}\right)_{\rm coll}
=\int d^3p_2\int d\Omega\,|\mathbf v-\mathbf v_2|\frac{d\sigma}{d\Omega}
\left[f'f_2'-ff_2\right],
$$

其中带撇为碰撞后动量，$d\sigma/d\Omega$ 为微分散射截面。关键假设有三：稀薄（只保留二体碰撞）；分子混沌（碰撞前 $f_{12}\approx f f_2$，两粒子无关联）；外力与势场光滑、碰撞间做经典运动。因此 Boltzmann 方程并非普适精确：稠密液体、强关联电子体系和低温量子气体需要更一般的动理学或量子输运理论，而稀薄气体、等离子体、半导体输运是它的典型应用。乘以 $1,\mathbf p,p^2/2m$ 积分可得连续、动量和能量方程；Chapman–Enskog 展开可导出流体力学方程与输运系数。

### 3. H 定理与不可逆性

定义 $H(t)=\int f\ln f\,d^3r\,d^3p$（与负熵相差常数）。对空间均匀、无外力气体，在分子混沌下

$$
\frac{dH}{dt}=\frac14\int d^3p_1d^3p_2d\Omega\,
|\mathbf v_1-\mathbf v_2|\frac{d\sigma}{d\Omega}
\left(f'f_2'-ff_2\right)\ln\frac{ff_2}{f'f_2'}\le0,
$$

因为 $(x-y)\ln(y/x)\le0$。故 $H$ 单调不增，即 H 定理。等号条件为每对碰撞 $f'f_2'=ff_2$；取对数知 $\ln f$ 是碰撞不变量（质量、动量、能量的线性组合），于是 $f$ 为 Maxwell–Boltzmann 分布，H 在平衡时取极小。

H 定理不违反微观可逆性：Hamilton 方程时间反演对称，而 H 定理证明使用了分子混沌，相当于截断碰撞关联、做粗粒化。少数粒子存在熵减轨迹，但在大数极限下概率指数小；Loschmidt 与 Zermelo 佯谬正指向这一点，涨落定理（如 Jarzynski 等式 $\langle e^{-\beta W}\rangle=e^{-\beta\Delta F}$）则在统计意义上修正第二定律。

### 4. 细致平衡与微观可逆性

离散态系统中，细致平衡指每对态之间的双向概率流相抵：

$$
W_{i\to j}p_j^{\rm eq}=W_{j\to i}p_i^{\rm eq}.
$$

它比稳态 $\sum_j(W_{j\to i}p_j-W_{i\to j}p_i)=0$ 更强：稳态允许持续循环流，细致平衡则没有净循环流，且保证平衡态唯一。细致平衡可看作微观可逆性（$t\to-t,\mathbf p\to-\mathbf p$ 对称）在平衡系综中的后果；Onsager 倒易关系是它在近平衡线性响应中的推论。

### 5. 弛豫时间近似与输运系数

取碰撞项近似

$$
\left(\frac{\partial f}{\partial t}\right)_{\rm coll}\approx-\frac{f-f_0}{\tau},
$$

其中 $f_0$ 为局域平衡分布，$\tau$ 为弛豫时间，碰撞使分布以时间常数 $\tau$ 趋近 $f_0$。

**电导。** 均匀电场中电子受外力 $\mathbf F=-e\mathbf E$，稳态下 $\mathbf F\cdot\nabla_{\mathbf p}f_0=-(f-f_0)/\tau$。由 $f_0\propto e^{-\beta p^2/2m}$ 得 $\nabla_{\mathbf p}f_0=-\beta\mathbf v f_0$，故 $f-f_0=e\beta\tau\mathbf E\cdot\mathbf v f_0$，电流 $\mathbf j=-e\int\mathbf v(f-f_0)d^3p=(ne^2\tau/m)\mathbf E$，即

$$
\sigma=\frac{ne^2\tau}{m}.
$$

**热导与黏度。** 量级估计给出 $\kappa\approx\frac13c_v\bar v\ell$、$\eta\approx\frac13nm\bar v\ell$，其中 $\ell=\bar v\tau$ 为平均自由程；硬球气体 $\ell=1/(\sqrt2 n\sigma_c)$。精确系数由 Chapman–Enskog 展开确定。

**Einstein 关系。** 电荷 $q$ 的粒子漂移速度 $\mathbf v=\mu\mathbf E$，扩散流 $-D\nabla n$。平衡时 $n\mu\mathbf E=D\nabla n$；由 $n\propto e^{-q\varphi/(k_BT)}$、$\mathbf E=-\nabla\varphi$ 得 $\nabla n=(q/(k_BT))n\mathbf E$，所以

$$
D=\frac{\mu k_BT}{q},\qquad \sigma=\frac{ne^2D}{k_BT}.
$$

### 6. 线性响应与涨落–耗散定理

平衡系统受微扰 $H'(t)=-AF(t)$ 时，观测量 $B$ 的响应为 $\delta\langle B(t)\rangle=\int_{-\infty}^t\chi_{BA}(t-t')F(t')dt'$。Kubo 公式给出量子响应函数

$$
\chi_{BA}(\tau)=\frac{i}{\hbar}\theta(\tau)\left\langle[A(0),B(\tau)]\right\rangle_{\rm eq}
$$

（约定可因教材而异），经典极限可换成热平均关联；耗散由虚部 $\chi''$ 描述。输运系数可写成平衡关联函数的积分，如经典电导

$$
\sigma_{ij}=\frac{1}{k_BTV}\int_0^\infty dt\,\langle J_i(0)J_j(t)\rangle_{\rm eq}.
$$

于是“非平衡耗散”与“平衡涨落”由同一关联函数联系。

**涨落–耗散定理**进一步把涨落谱与响应耗散部分联系起来。经典极限（$\hbar\omega\ll k_BT$）下

$$
S_{AA}(\omega)=\frac{2k_BT}{\omega}\chi''_{AA}(\omega)
$$

（傅里叶约定差常数因子）。其含义是：耗散越强，与之共轭的平衡噪声越强。例如电阻 $R$ 的电压噪声单边谱为 $S_V=4k_BTR$（Johnson–Nyquist 噪声）；布朗粒子的随机力满足 $\langle\xi(t)\xi(t')\rangle=2\gamma k_BT\delta(t-t')$，稳态速度分布为 Maxwell 型，扩散系数与迁移率满足 $D=\mu k_BT$。

### 7. 熵产生、Onsager 关系与理论边界

局域平衡下由热力学基本方程和连续性方程得

$$
\frac{\partial s}{\partial t}+\nabla\cdot(\mathbf J_s+s\mathbf u)=\sigma_S\ge0.
$$

纯热传导 $\mathbf J_q=-\kappa\nabla T$ 给出 $\sigma_S=\kappa(\nabla T)^2/T^2\ge0$；电流输运中 Joule 热给出 $\sigma_S=\mathbf j^2/(\sigma T)\ge0$。一般地近平衡时 $J_i=\sum_jL_{ij}X_j$，并要求 $L$ 的对称部分正定。微观可逆性下 **Onsager 倒易关系**为

$$
L_{ij}=L_{ji}
$$

（有磁场或转动时为 $L_{ij}(\mathbf B)=L_{ji}(-\mathbf B)$，即 Onsager–Casimir 关系）。它联系不同交叉输运，例如热电效应中的 Kelvin 关系 $\Pi=TS$。

近平衡理论只在扰动小、梯度小、$\mathrm{Kn}\ll1$ 的局域平衡区有效。强场、强梯度、冲击波、稀薄流动以及远离平衡的开放系统（耗散结构、化学振荡）需要非线性动理学、随机热力学、大偏差与涨落定理等工具；对这些系统，局域平衡分布不再成立，线性响应也不再适用。

## 关键推导与直觉

### H 定理的物理图像

$H=\int f\ln f$ 衡量分布的不均匀程度。碰撞把分布推向平衡，使 $H$ 减小、熵增加。证明中把碰撞项乘以 $\ln f$，利用碰撞守恒律配对后得到 $(f'f_2'-ff_2)\ln(ff_2/f'f_2')\le0$；等号恰为细致平衡，解出 Maxwell–Boltzmann 分布。需要体会：这一单调性依赖分子混沌这一统计近似，真实微观动力学可逆；H 定理是对典型宏观初态的统计陈述，不是对每条轨迹的禁令。

### FDT 的两个例子

电阻 $R$ 的电压噪声 $S_V=4k_BTR$；与电容 $C$ 并联时 $\langle V^2\rangle=k_BT/C$，即 $CV^2/2\sim k_BT/2$，是能量均分。布朗粒子受阻尼 $-\gamma v$ 与随机力 $\xi(t)$，FDT 给出 $\langle\xi(t)\xi(t')\rangle=2\gamma k_BT\delta(t-t')$，稳态 $\langle v^2\rangle=k_BT/m$，且 $D=k_BT/(m\gamma)$、$\mu=1/(m\gamma)$，满足 Einstein 关系。耗散与涨落是同一微观机制的两面。

## 常见误区

- 误区：Boltzmann 方程对所有非平衡系统都适用。 → 正解：它要求稀薄、二体碰撞、分子混沌等条件；稠密液体、强关联电子体系和低温量子气体需要更一般的动理学或量子输运理论。
- 误区：H 定理与微观可逆性矛盾。 → 正解：微观轨迹可逆且存在熵减轨迹，但分子混沌/粗粒化使 H 定理成为典型宏观演化的统计结论；涨落定理给出精确的统计修正。
- 误区：细致平衡就是稳态。 → 正解：稳态只要求 $\partial_t p_i=0$，可有持续循环流；细致平衡要求每对态双向流相抵，比稳态更强。
- 误区：线性响应和输运系数理论适用于任意强场或任意大梯度。 → 正解：它们只在近平衡、局域平衡、小扰动时成立；强场、冲击波、$\mathrm{Kn}\gtrsim1$ 及远平衡系统需非线性理论。
- 误区：FDT 意味着“耗散产生噪声”。 → 正解：平衡涨落谱与线性响应的耗散部分通过温度相联系；二者是同一微观自由度的两面，并非单向的因果生成。

## 自查问题

1. 写出 Boltzmann 输运方程及其碰撞项；说明分子混沌的含义与方程成立的条件。
2. 用 H 定理说明平衡分布为 Maxwell–Boltzmann 分布，并解释 H 定理为什么不与微观可逆性矛盾。
3. 在弛豫时间近似下推导 $\sigma=ne^2\tau/m$ 与 Einstein 关系 $D=\mu k_BT/q$；热导与黏度的量级由什么决定？
4. 什么是细致平衡？它与稳态有什么区别？Onsager 倒易关系的内容与成立条件是什么？
5. 涨落–耗散定理的核心内容是什么？用 Johnson–Nyquist 噪声或布朗运动说明；局域平衡与线性理论在什么情况下失效？

（答案与解析见对应习题：`physics/statistical-mechanics/kinetic-non-equilibrium#1` 等。）
