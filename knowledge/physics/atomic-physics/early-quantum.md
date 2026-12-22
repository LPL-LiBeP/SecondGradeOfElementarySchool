---
id: physics/atomic-physics/early-quantum
title: 早期量子论与黑体辐射
subject: physics
course: 原子物理学
courseSlug: atomic-physics
order: 1
difficulty: 2
prerequisites: [physics/electromagnetism/maxwell-equations, math/analysis/derivative]
related: []
tags: [黑体辐射, Planck假设, 光电效应, 量子]
---

# 早期量子论与黑体辐射

## 定位

十九世纪末，经典物理在黑体辐射、光电效应和原子光谱上接连失效。本节点从"能量为何必须量子化"讲起：先用黑体辐射引出 Planck 常量 $h$ 与量子假设，再通过光电效应和 Compton 散射确认光的粒子性，最后引入 de Broglie 物质波，为玻尔模型和量子力学奠基。

## 知识清单

- 黑体辐射、单色辐出度与能量密度
- Stefan–Boltzmann 定律与 Wien 位移定律
- Rayleigh–Jeans 公式与"紫外灾难"
- Planck 量子假设与 Planck 辐射公式
- 光电效应、遏止电压与 Einstein 方程
- Compton 散射与光子动量
- de Broglie 物质波与波粒二象性

## 核心内容

### 1. 黑体辐射与两条经验定律

黑体能完全吸收各种波长的入射辐射，空腔上的小孔可近似黑体。达到热平衡时，辐射场的谱分布只由温度 $T$ 决定。用 $M_\lambda(T)$ 表示单位面积、单位波长间隔的辐射功率（光谱辐出度），总辐出度

$$
M(T)=\int_0^\infty M_\lambda(T)\,d\lambda=\sigma T^4,\qquad \sigma=5.670\times10^{-8}\ \mathrm{W\,m^{-2}K^{-4}},
$$

这是 Stefan–Boltzmann 定律（对黑体成立，非黑体需乘发射率 $\varepsilon\le1$）。谱分布的峰值满足

$$
\lambda_{\max}T=b=2.898\times10^{-3}\ \mathrm{m\cdot K},
$$

即 Wien 位移定律：温度升高，峰值移向短波。太阳表面可近似 $5800$ K 的黑体，$\lambda_{\max}\approx500$ nm，恰在可见光波段；这也是恒星颜色与温度相关的定量依据。

### 2. Rayleigh–Jeans 公式与紫外灾难

把空腔中的电磁场分解为驻波，单位体积内频率在 $\nu\sim\nu+d\nu$ 的模数为 $8\pi\nu^2d\nu/c^3$。经典能量均分定理给每个模式平均能量 $k_BT$，于是

$$
u_\nu^{\mathrm{RJ}}(\nu,T)=\frac{8\pi\nu^2}{c^3}k_BT.
$$

它在低频与实验一致，但随 $\nu^2$ 无界增长，积分 $\int_0^\infty u_\nu d\nu$ 发散。"紫外灾难"的根源是经典物理允许电磁振子吸收任意小份额的能量；要解决它，必须放弃能量连续交换的假设。

### 3. Planck 量子假设与辐射公式

Planck 假设：频率为 $\nu$ 的谐振子能量只能取 $E_n=nh\nu$（$n=0,1,2,\dots$），与电磁场交换能量也只能以 $h\nu$ 为单元，其中 $h=6.626\times10^{-34}$ J·s 为 Planck 常量。用配分函数求平均能量：

$$
\langle E\rangle=\frac{\sum_n nh\nu e^{-nh\nu/k_BT}}{\sum_n e^{-nh\nu/k_BT}}=\frac{h\nu}{e^{h\nu/k_BT}-1}.
$$

代入模密度得

$$
u_\nu(\nu,T)=\frac{8\pi h\nu^3}{c^3}\frac{1}{e^{h\nu/k_BT}-1}.
$$

总能量密度 $u=aT^4$，$a=8\pi^5k_B^4/(15h^3c^3)=7.566\times10^{-16}$ J·m$^{-3}$·K$^{-4}$，且 $M=(c/4)u=\sigma T^4$。当 $h\nu\ll k_BT$ 时展开指数即回到 Rayleigh–Jeans 公式；当 $h\nu\gg k_BT$ 时分母中的 1 可忽略，得到 Wien 分布。量子假设让高频模式被指数压低，从而消除发散。

### 4. 光电效应

实验现象：单色光照射金属，若频率超过截止频率 $\nu_c$，立刻有光电子逸出；增大光强只增加光电子数，不改变最大初动能；改变频率则最大初动能随之改变；存在遏止电压 $U_s$，满足 $eU_s=E_{k,\max}$。

Einstein 的光量子解释：光由能量 $h\nu$ 的光子组成，一个光子被金属中的一个电子整体吸收，能量守恒给出

$$
h\nu=W+E_{k,\max}=W+eU_s,
$$

$W$ 为逸出功。于是截止频率 $\nu_c=W/h$，截止波长 $\lambda_c=hc/W$。$U_s$ 与 $\nu$ 成直线关系，斜率 $h/e\approx4.136\times10^{-15}$ V·s，这是测量普朗克常量最直接的方法之一。实验还表明响应时间小于 $10^{-9}$ s，说明能量不是靠长时间累积，而是单个光子的整体吸收。

### 5. Compton 散射与光子动量

X 射线被近自由电子散射后，除原波长成分外还出现波长变长的成分，移动量随散射角增大。设入射、散射光子波长为 $\lambda,\lambda'$，散射角为 $\theta$，由能量守恒与动量守恒（电子按相对论处理）可得

$$
\Delta\lambda=\lambda'-\lambda=\frac{h}{m_ec}(1-\cos\theta)=\lambda_C(1-\cos\theta),
$$

$\lambda_C=h/(m_ec)=2.426\times10^{-12}$ m 为 Compton 波长。最大移动 $2\lambda_C$ 出现在背散射 $\theta=\pi$。经典电磁理论只能给出同频率散射，无法解释波长移动；定量符合证实光子有动量 $p=h/\lambda$。推导中需保留电子的相对论能量 $E_e=\sqrt{p_e^2c^2+m_e^2c^4}$，因为反冲电子速度可达 $0.1c$ 量级。

### 6. de Broglie 物质波

de Broglie 提出：不仅光，任何粒子都有波粒二象性，物质波的波长与频率为

$$
\lambda=\frac{h}{p},\qquad \nu=\frac{E}{h}.
$$

非相对论自由粒子 $E=p^2/(2m)$，能量零点可任意选取；对光子 $E=pc$，两式一致。电子经电压 $U$ 加速后 $p=\sqrt{2m_eeU}$，故

$$
\lambda=\frac{h}{\sqrt{2m_eeU}}\approx\frac{1.226\ \mathrm{nm}}{\sqrt{U/\mathrm{V}}},
$$

100 V 加速的电子波长约 0.123 nm，与晶体原子间距同量级，因此可用晶体衍射验证。1927 年 Davisson–Germer 实验正是如此证实了电子波的存在。

## 关键推导与直觉

### Wien 位移律来自 Planck 公式

对 $u_\lambda=u_\nu c/\lambda^2$，记 $x=hc/(\lambda k_BT)$，黑体谱的形状为 $\lambda^{-5}/(e^x-1)$。令 $\partial u_\lambda/\partial\lambda=0$，得 $5(e^x-1)=xe^x$，数值解 $x=4.965$，于是

$$
\lambda_{\max}T=\frac{hc}{xk_B}=2.898\times10^{-3}\ \mathrm{m\cdot K}.
$$

可见 Wien 位移律不是额外假设，而是 Planck 分布极值条件的必然结果；$x$ 的数值来自一个超越方程，并无简单的闭式解。

### 为什么光电子能量只随频率改变

按光子图像，一个电子一次性吸收一个能量为 $h\nu$ 的光子，提取它至少需要支付逸出功 $W$，剩余部分成为初动能。频率升高使每个"能量包"变大，最大初动能线性增大；在 $\nu$ 固定时增强光强只能增加光子数，从而提高光电子数（饱和光电流），却无法提高单个光子的能量。这与经典波动论"振幅大则电子获能多"的预言相反，是判定光量子的关键。

### 由守恒律推出 Compton 移动

能量守恒：$hc/\lambda+m_ec^2=hc/\lambda'+\sqrt{p_e^2c^2+m_e^2c^4}$；动量守恒按矢量分解：$h/\lambda=h(\cos\theta)/\lambda'+p_e\cos\phi$，$0=h\sin\theta/\lambda'-p_e\sin\phi$。消去 $p_e,\phi$ 并利用 $1-\cos\theta=2\sin^2(\theta/2)$，就得到 $\Delta\lambda=\lambda_C(1-\cos\theta)$。移动量只依赖散射角和电子质量，与入射波长无关，这一点正是判断"粒子碰撞"而非"经典散射"的核心特征。

## 常见误区

- 误区：光强越大，光电子的最大初动能越大。 → 正解：$E_{k,\max}=h\nu-W$ 只由频率与材料决定；光强增大只增加光电子数目，使饱和光电流增大。
- 误区：只要照射时间足够长或光强足够大，低于截止频率的光也能产生光电效应。 → 正解：电子只能整体吸收一个光子的能量，$h\nu<W$ 时无论强度、时间都不行。
- 误区：Compton 波长移动与入射波长成正比。 → 正解：$\Delta\lambda$ 只由散射角和 $\lambda_C$ 决定，与入射波长无关；入射波长越短，相对移动越大，越容易观测。
- 误区：黑体看起来是黑色的，或黑体只在可见光波段辐射。 → 正解：黑体是理想吸收体，其辐射谱覆盖全波段并由温度决定；温度足够高时可发出很亮的光。
- 误区：Rayleigh–Jeans 公式的问题只是数值算小了。 → 正解：它在高频发散且预言的总辐射功率无穷大，是能量均分与连续能量交换假设导致的根本失效。
- 误区：$\lambda=h/p$ 中 $p$ 总可写成 $mv$。 → 正解：对高速粒子要用相对论动量 $p=\gamma mv$，如高能电子。

## 自查问题

1. 由 Planck 公式如何分别取高频与低频极限，得到 Wien 分布与 Rayleigh–Jeans 公式？为什么后者会发散？
2. 在光电效应实验中画 $U_s$–$\nu$ 图：斜率与截距各是什么？如何由两种波长的测量消去接触电势差？
3. 用能量和动量守恒推导 Compton 位移公式，并解释为什么它是光子粒子性的证据。
4. de Broglie 关系如何解释 100 V 加速电子的衍射可能性？为什么这个实验对"电子是粒子"提出了挑战？
5. 黑体谱的峰值为什么随温度升高移向短波？用 Wien 位移律估算 300 K 与 6000 K 黑体的峰值波长。

（答案与解析见习题 `physics/atomic-physics/early-quantum#1` 等。）
