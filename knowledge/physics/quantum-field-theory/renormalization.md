---
id: physics/quantum-field-theory/renormalization
title: 正则化与重整化
subject: physics
course: 量子场论
courseSlug: quantum-field-theory
order: 5
difficulty: 5
prerequisites: [physics/quantum-field-theory/feynman-rules]
related: []
tags: [正则化, 重整化, 跑动耦合, 反常维度]
---

# 正则化与重整化

## 定位

圈图积分常出现紫外发散：动量 $k\to\infty$ 时积分不收敛。正则化把发散参数化（如维度 $d=4-2\epsilon$），重整化则把一个无穷大的裸参数换成有限的重整化参数，用抵消项吸收发散，并指定物理量在某一能标/方案下的值。由此得到耦合随能标跑动、质量获得反常维度、以及“可重整化”的判据。可重整化不是“没有无穷大”，而是“所有无穷大能被有限个参数吸收，因而理论有预言力”；有效场论则进一步把非可重整算符按能标压低处理。

## 知识清单

- 发散的来源与幂计数（superficial degree of divergence）
- 正则化：动量截断、Pauli–Villars、维度正则化与 $\overline{\rm MS}$
- 抵消项、裸量与重整化量的定义
- 重整化条件（on-shell、MS、$\overline{\rm MS}$）与方案依赖
- $\phi^4$ 的单圈自能与重合顶点；$\beta$ 函数
- QED 的 $\beta$ 函数与 $\alpha(\mu)$ 的跑动（接续 QED 节点）
- 质量与场的反常维度
- Callan–Symanzik 方程与跑动
- 非可重整算符与有效场论、Fermi 理论
- 红外与紫外发散的区分
- 幂次计数与“可重整性”作为低能有效性判据

## 核心内容

### 1. 发散与幂计数

对一圈动量积分 $\int d^4k/(k^2)^n$，紫外行为由 $k^{4-2n}$ 决定：$n=1$ 二次发散、$n=2$ 对数发散、$n>2$ 收敛。这个“表面幂次”由每个圈加 $\int d^4k$、每条内线减 $k^{-2}$（费米子 $k^{-1}$、导数顶点 $k^+$）决定：

$$
D=4L-2I_B-I_F+\sum_v d_v,
$$

$L$ 为圈数，$I_{B,F}$ 为内线数，$d_v$ 为顶点上导数的个数。若 $D\ge0$，该图表面上是发散的（也可能因对称性相消或 $D<0$ 的收敛）。$D$ 不随微扰阶增长的那个理论是可重整的；增长则需越来越多的反项，只能当有效理论。重正化后的结构依赖“哪些算符被生成”。

用 $[\phi]=\frac{d-2}{2}$ 的场量纲，四维时 $[\phi]=1$、$[\lambda]=4-d$。$\phi^4$ 耦合在 $d=4$ 维是边际的、在 $d<4$ 是相关的，因此四维 $\phi^4$ 可重整；$d>4$ 时 $\lambda$ 变为负质量维、理论不可重整。费米子 $[\psi]=\frac{d-1}{2}$，四维 $[\psi]=3/2$，所以 $\bar\psi\psi$ 质量项与 Yukawa 耦合都有正的质量维；QED 与标准模型中的规范耦合、Yukawa 耦合在四维恰好边际/可重整。引力耦合 $G_N$ 有负质量维，是四维不可重整的有效理论。

### 2. 正则化与维度正则化

按正则化方式：

- **动量截断**：限制 $|k|<\Lambda$，发散为 $\ln\Lambda$ 等；破坏规范不变性与泊松/平移对称性，需仔细恢复。
- **Pauli–Villars**：给传播子减去由重粒子（质量 $M$）调节的项，使大动量行为变好；$M\to\infty$ 时留下有限结果；文献上正负号的“鬼”粒子可用于规范理论但破坏规范。
- **维度正则化**（'t Hooft–Veltman）：把时空解析延拓到 $d=4-2\epsilon$ 维，保持规范与 Lorentz 对称（旋转协变），对散度的处理统一为 $1/\epsilon$ 极点。引入能标 $\mu$ 使耦合保持无量纲，例如把 $\lambda$ 替换为 $\mu^{2\epsilon}\lambda$，使得 $\lambda$ 无量纲（四维原为无量纲）。一圈积分给出

$$
\int\frac{d^dk}{(2\pi)^d}\frac{1}{(k^2-\Delta)^2}
=\frac{i}{(4\pi)^{d/2}}\Gamma(\epsilon)\Delta^{-\epsilon}
=\frac{i}{(4\pi)^2}\frac{1}{\epsilon}
\left[1-\gamma_E+\ln(4\pi)-\ln\Delta+\cdots\right]+O(\epsilon).
$$

其中 $\gamma_E$ 为 Euler 常数。$\overline{\rm MS}$ 方案吸收掉 $1/\epsilon+\ln(4\pi)-\gamma_E$ 的组合；MS 只吸收 $1/\epsilon$。常见约定就是 $\overline{\rm MS}$。

### 3. 抵消项与重整化条件

拉氏量写成裸量 $\phi_0,\ m_0,\lambda_0$ 的形式：

$$
\mathcal L=\frac12(\partial\phi_0)^2-\frac12m_0^2\phi_0^2-\frac{\lambda_0}{4!}\phi_0^4,
$$

并定义重整化场/参数和抵消项

$$
\phi_0=Z_\phi^{1/2}\phi,\quad
m_0^2=Z_m m^2,\quad
\lambda_0=Z_\lambda\lambda,
\qquad
\mathcal L=\mathcal L_{\rm ren}(\phi,m,\lambda)+\delta\mathcal L .
$$

选取重整化方案：例如 on-shell 方案把物理粒子的极点质量与壳上顶点固定为观测值；$\overline{\rm MS}$ 方案则规定重整化常数只含多项式 $1/\bar\epsilon$ 部分（无有限部分，$m,\lambda,\phi$ 的定义由 $\overline{\rm MS}$ 固定）。不同的 $Z$ 有限部分给出不同的方案，相应参数数值不同；但物理振幅作为整体不依赖方案。一个完整计算应固定方案与能标，并在同一方案中比较。

在 $\phi^4$ 中，单圈自能与四点顶点的发散分别由 $\delta m^2$（质量反项）和 $\delta\lambda$（顶点反项）吸收；波函数重整化 $Z_\phi$ 在单圈为 1（修正从更高圈开始出现）。因此单圈只需 $\delta\mathcal L=\frac12\delta m^2\phi^2+\frac{\delta\lambda}{4!}\phi^4$ 吸收。而自能图 $-\frac{\lambda}{2}\int d^4k/(k^2-m^2)$ 的导数是有限的质量重定义；在 on-shell 方案中用物理质量固定。

### 4. $\beta$ 函数与跑动：$\phi^4$ 与 QED

定义 $\beta_\lambda=\mu\frac{d\lambda}{d\mu}$。$\phi^4$ 的一圈结果为

$$
\beta_\lambda=\frac{3\lambda^2}{16\pi^2}+O(\lambda^3).
$$

（对 $\mathcal L_{\rm int}=-\frac{\lambda}{4!}\phi^4$，这是标准结果；含义是在固定场/质量之下，随能标升高耦合变强。）解为

$$
\lambda(\mu)=\frac{\lambda(\mu_0)}
{1-\dfrac{3\lambda(\mu_0)}{16\pi^2}\ln(\mu/\mu_0)} .
$$

当能标升到 $\Lambda_{\rm L}=\mu_0\exp\!\left(\dfrac{16\pi^2}{3\lambda(\mu_0)}\right)$ 时 $\lambda(\mu)$ 变强、发散，出现 **Landau 极点**。它并不真意味着 $\phi^4$ 在高能必有强耦合：作为有效场论，把 $\lambda\phi^4$ 只看作低能有效描述，截断在 $\Lambda_{\rm L}$ 以下即可；若要求四维标量场论在高能基本，则需非平庸的紫外不动点（渐近安全，非微扰问题）。这一例子说明“微扰论外推的发散”限定了有效理论的自洽能区。

QED 中（一轻费米子）：

$$
\beta_\alpha=\mu\frac{d\alpha}{d\mu}=\frac{2\alpha^2}{3\pi}+O(\alpha^3)
\qquad\Rightarrow\qquad
\alpha(\mu)=\frac{\alpha(\mu_0)}{1-\frac{2\alpha(\mu_0)}{3\pi}\ln(\mu/\mu_0)},
$$

$\alpha$ 随能标增长，与真空极化的符号一致：$\alpha(M_Z)\simeq1/128.9$（相对于 $\alpha(0)\simeq1/137.036$ 增大），$\alpha^{(5)}_{\overline{\rm MS}}(M_Z)\simeq1/127.95$。$\beta_e=e^3/(12\pi^2)$ 等价的。对包含多代费米子或标量，$\beta$ 函数系数要加上相应贡献；非阿贝尔规范场与规范玻色子自相互作用给出负贡献，这正是“渐近自由”（见非阿贝尔规范场节点）的来源。$\beta$ 系数的正负与大小来自自旋-统计和场的自相互作用，具体计算靠一圈 Feynman 图与反项。

### 5. 质量反常维度与场重整化

重整化质量与耦合跑动的同时，场本身的规范（基准定义）也跑动。常定义质量反常维度

$$
\gamma_m=\mu\frac{d\ln m}{d\mu}
=-\frac12\mu\frac{d\ln Z_{m}}{d\mu}\quad\text{（按 }m_0^2=Z_m m^2\text{ 的约定）},
$$

$\phi^4$ 单圈 $\gamma_m>0$（质量随能标按 $\mu^{\gamma_m}$ 跑动），具体系数依赖约定；物理上它意味着质量参数不是标度无关的，这与迹反常、$\beta$ 函数紧密联系。场的反常维度 $\gamma_\phi=\frac12(\mu\,d\ln Z_\phi/d\mu)$ 会进入波函数重整化与两点函数的标度行为；$\gamma_\phi$ 与 $\gamma_m$ 不是独立的物理观测量，而是方案依赖的，但它们的组合（如 $\beta$ 的零点上的临界指数）有方案无关的物理意义。

与质量跑动相联系的是迹的量子反常：经典上无质量的 $\phi^4$ 理论能量-动量张量的迹 $T^\mu{}_\mu$ 正比于 $m^2\phi^2$，而重整化后还需加上与 $\beta_\lambda$ 相关的项，“迹反常”使重正化群流与引力耦合、暴涨谱指数等相联系（此处仅提概念）。

### 6. Callan–Symanzik 方程

裸参数不依赖 $\mu$：$\mu\frac{d}{d\mu}\lambda_0=0$ 等，这给出一组重正化群方程。对 $n$ 点 1PI 顶点 $\Gamma^{(n)}(\{p_i\};\mu,\lambda,m)$，Callan–Symanzik 方程形式为

$$
\left[\mu\frac{\partial}{\partial\mu}
+\beta_\lambda(\lambda)\frac{\partial}{\partial\lambda}
-n\gamma_\phi(\lambda)\right]\Gamma^{(n)}
=O(m^2/\mu^2\text{ 质量项}) .
$$

在高能 $p_i\gg m$（近似手征/无质量极限）中右端可忽略，于是 $\Gamma^{(n)}$ 的 $p$ 依赖由 $\beta$ 与 $\gamma_\phi$ 确定：大动量行为对应 $\lambda(\mu)$ 的跑动；单粒子外线每一条得到 $Z_\phi^{1/2}$ 的因子（$\gamma_\phi$）。这就是“耦合的跑动 + 反常维度”在两点/四点函数的预言。上述方程说明 $\Gamma$ 的形状由少数函数控制；解它可以把任意能标的振幅从某一参考能标推过去（重整化群改进微扰论），并避免大对数 $\ln(p/\mu)$ 破坏微扰收敛。

### 7. 红外与紫外的区分

- **紫外发散**（$k\to\infty$）：对应短距离自由度，被重整化吸收，可预言；与低能有效理论的 Wilson 系数匹配。
- **红外发散**（$k\to0$）：对应长程/软自由度（软光子、软胶子，无质量粒子），在 QED 中由 Bloch–Nordsieck/KLN 与软轫致辐射合并，或在 QCD 中由红外安全观测量（喷注）定义。二者在维数正则化中都表现为 $1/\epsilon$ 极点，但 $\epsilon<0$ 与 $\epsilon>0$ 的符号约定不同，物理意义与处理不同，切勿混同。
- **共线发散**同样属红外；无质量场会导致 $\ln m$ 大对数，可用碎裂函数/部分子分布函数吸收（因子化）。

### 8. 可重整性、有效场论与低能先验

如果理论含无穷多个负质量维耦合（如引力、Fermi 四费米子相互作用 $G_F$），圈图发散会要求每阶引入新的局域反项。但这并不意味着理论无用：在能量 $E\ll\Lambda$ 下，这些算符的效应按 $(E/\Lambda)^{\dim-4}$ 压低，有限个低维算符已足够高精度。于是 Fermi 理论（$\Lambda\sim G_F^{-1/2}\sim300\,\mathrm{GeV}$）在 $m_\mu$ 能标是极好的描述，但高能需电弱理论；而“可重整性”在二十世纪曾是选择理论的基本原则，现在理解为“自动被低能有效理论默认保留的部分”。有效场论匹配：高能理论积掉重自由度得到低能 Wilson 系数；两个理论在匹配能标处连续，低能理论中跑动由 $\beta$ 决定；不同能标的 $\alpha$、质量与算符系数据此联系起来。这一框架贯穿 QED、标准模型、手征微扰论与量子引力低能近似。

## 关键推导与直觉

### 为什么 $\phi^4$ 的 $\beta$ 函数是正的 $3\lambda^2/(16\pi^2)$

一圈的 $s$ 道顶点修正（四点顶点交换一条内线）对 $4$ 点 1PI 函数的贡献是

$$
\Gamma^{(4)}_{\rm 1loop}(s,t,u)\supset
\frac{(-i\lambda)^2}{2}\int\frac{d^4k}{(2\pi)^4}
\left[\frac{i}{(k+p)^2-m^2+i\epsilon}\frac{i}{(k-p)^2-m^2+i\epsilon}
+\text{ }t,u\text{ 道}\right]
$$

（$1/2$ 为对称因子）。$s$ 道发散为 $\sim\frac{\lambda^2}{2}\frac{i}{16\pi^2}\ln\Lambda$（经过 $F$ 参数化与 $\ln$ 的系数），三点道合计给出 $\propto3\lambda^2/(16\pi^2)$ 的 $\bar\epsilon^{-1}$ 极点。要求抵消项精确消掉该极点，而 $\lambda_0=\mu^{2\epsilon}(\lambda+\frac{3\lambda^2}{16\pi^2}\frac1{\bar\epsilon}+\cdots)$ 中把 $\mu^{-2\epsilon}=e^{-\epsilon\ln\mu^2}$ 展开，得到 $\mu\frac{d\lambda}{d\mu}=\frac{3\lambda^2}{16\pi^2}$。符号为正：耦合随能标升高而变强，直观图像是“高阶图的短距离贡献累积”，在一个由低能观测量定义的 $\lambda$ 之上，高能处有效耦合更大。$3$ 来自 $s,t,u$ 三道的组合与顶点对称因子。

### 为什么 $1/\epsilon$ 与 $\ln\mu$ 搭档出现

以 $\int d^4k/(k^2-\Delta)^2$ 的维数正则化为例，在 $d=4-2\epsilon$ 下其结果是 $\Gamma(\epsilon)\Delta^{-\epsilon}$ 的极点。$\Delta$ 依赖 $\mu$ 与能量/质量，而 $1/\epsilon$ 项是常数；为了使裸参数与 $\mu$ 无关，反项必须包含 $\ln(\mu^2/\cdots)$，即“抵消项 + 耦合的跑动”联合保证了 $\mu$ 无关。更具体地，$\lambda_0=\mu^{2\epsilon}(\lambda+\delta\lambda)$，$\mu\frac{d\lambda_0}{d\mu}=0$ 给 $\beta$ 函数；$\delta\lambda$ 的 $1/\epsilon$ 极点越“硬”（发散的图越多），$\beta$ 的系数越大。这就是“重正化群 = 用抵消项的结构反推耦合跑动”的实用算法。$\overline{\rm MS}$ 只吸收 $1/\epsilon$ 加上与 $\ln4\pi-\gamma_E$ 相伴的组合，使 $\mu$ 的物理意义更清楚。

### 为什么 $\alpha$ 随能标升高（与屏蔽直觉一致）

在量子电动力学中，真空极化使有效电荷随距离增大而增大：在一个电子附近，虚 $e^+e^-$ 对把它的电荷部分屏蔽，远距离观测到的是被屏蔽的电荷（低，$\alpha(0)$）；高动量探针穿透屏蔽，看到更“裸”的电荷（大，$\alpha(m_Z)$）。数学上 $\Pi(q^2)$ 的符号使得 $\beta_\alpha>0$。而在渐近自由的非阿贝尔规范理论中，胶子的自相互作用使真空反屏蔽，$\beta$ 的系数为负，能量越高耦合越弱，这是相反的机制；它依赖自旋-统计与规范群结构。此对比是理解 QED/QCD 的“为何一个跑强一个跑弱”的物理核心。

### 为什么可重整但可非渐近自由：Landau 极点的含义

$\phi^4$ 与 QED 都有 $\beta>0$，微扰论外推到极高能时耦合增大到 $O(1)$，单圈公式失效；在更高阶，$\beta$ 函数可能被非微扰修正改变或出现紫外不动点，故“Landau 极点”不是物理上被证明的“理论末日”，而是“纯微扰低能有效描述不能在任意高能都成立”的信号。对 QED，高能处电弱统一已改变理论；对 $\phi^4$，其作为基本理论的地位受平庸性（triviality）问题质疑，而作为有效理论则完全安全。这种“用能区与描述层次”的眼光，是有效场论对重整化问题的现代解答。

## 常见误区

- 误区：重整化只是“把无穷大扔掉”的数学手法，因此理论不严谨。 → 正解：重整化把裸参数重定义为物理参数并吸收发散；可重整理论用有限个参数预言无穷多个观测量，且方案无关；一致且可检验。
- 误区：$\overline{\rm MS}$ 与 on-shell 的耦合是物理上不同的常数。 → 正解：二者只是同一物理的两种参数化，转换关系有限；物理截面必须比较同一方案下写出的振幅，不同方案数值不同但预言相同。
- 误区：$\beta$ 函数是物理可观测量，不依赖方案。 → 正解：$\beta$ 函数本身在方案重定义下会变（前两阶部分例外）；临界指数等组合才有方案无关意义。耦合跑到某能标的值应指明方案。
- 误区：正则化可以随便改，结果都一致。 → 正解：正则化须尊重对称性与幂计数；动量截断会破坏规范/平移不变性，需额外恢复，否则 β 函数与 Ward 恒等式会不一致。
- 误区：QED 是渐近自由的。 → 正解：QED 的 $\beta_\alpha>0$，耦合随能标增长（真空极化屏蔽）；渐近自由出现在非阿贝尔规范理论（如 QCD）的负 $\beta$ 系数。
- 误区：有正 β 函数的理论一定没有高能行为/不能使用。 → 正解：它们可作为低能有效理论使用，截断在 Landau 极点以下；高能需更完整理论（电弱统一，或新的非微扰结构）。
- 误区：一圈算出的 $\beta$ 系数与所有阶一样。 → 正解：$\beta$ 的前两阶（对许多理论）与方案无关，但高阶依赖耦合定义；数值上有高阶系数（如 QED 的 $C_2$ 等）需在明确方案下使用。
- 误区：$\gamma_\phi$ 或 $\gamma_m$ 是“场的物理维度改变”的直接观测。 → 正解：它们是反常维度的参数，方案依赖；只有组合成临界指数或与 $\beta$ 零点关联时才方案无关；不要把它们当作可直接测量的简单数。

## 自查问题

1. 写出四维 $\phi^4$ 的幂计数公式，并说明为什么它是可重整的；何为相关/边际/无关算符？
2. 在 $d=4-2\epsilon$ 下如何定义维度正则化？为什么引入 $\mu$？$\overline{\rm MS}$ 吸收哪些项？
3. 从抵消项 $\delta\lambda$ 与 $\mu$-无关的裸耦合导出 $\beta_\lambda=3\lambda^2/(16\pi^2)$，并解出跑动耦合；它在哪里发散？
4. QED 的 $\beta_\alpha$ 是多少？说明为何 $\alpha(m_Z)\approx1/128.9$ 与 $\alpha(0)\approx1/137$ 不同；与非阿贝尔的渐近自由对比。
5. 什么是反常维度 $\gamma_\phi,\gamma_m$？Callan–Symanzik 方程如何把 $\beta$ 与 $\gamma$ 放入同一个方程？
6. 为什么 Fermi 理论和引力是“不可重整但作为有效理论有用”？区分紫外与红外发散。

（答案与解析见对应习题：`physics/quantum-field-theory/renormalization#1` 等。）
