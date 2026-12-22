---
id: physics/quantum-field-theory/qed
title: 量子电动力学与规范原理
subject: physics
course: 量子场论
courseSlug: quantum-field-theory
order: 4
difficulty: 5
prerequisites: [physics/quantum-field-theory/feynman-rules, physics/electrodynamics/field-lagrangian]
related: []
tags: [QED, 规范原理, 局域规范不变性, 费米子]
---

# 量子电动力学与规范原理

## 定位

量子电动力学（QED）是电磁相互作用与带电轻子的相对论量子场论，也是人类检验得最精确的物理理论之一。其结构由局域 $U(1)$ 规范原理几乎唯一确定：要求 $\psi(x)$ 在 $x$ 依赖的相变换下不变，必须引入规范场 $A_\mu$ 并以协变导数耦合，其量子就是质量为零、自旋 1 的光子；费米子与光子的顶点由相同耦合 $e$ 统一。QED 的所有基本过程可以按 Feynman 规则逐阶计算，并用重整化吸收紫外发散。它同时是电弱统一与非阿贝尔规范理论的模板。

## 知识清单

- 局域 $U(1)$ 规范对称性：协变导数、$F_{\mu\nu}$、场强
- QED 拉氏量：Dirac + Maxwell + 相互作用 + 规范固定
- 光子传播子、费米子传播子与费米子-光子顶点
- $e^-e^+\to e^-e^+$（Møller/Bhabha）与 $e^-e^+\to\mu^-\mu^+$ 的树级振幅
- 散射截面的迹技术与运动学
- 自能、真空极化与顶点修正
- Ward–Takahashi 恒等式与规范参数的无关性
- 电子反常磁矩 $a_e$ 与 Lamb 位移
- 红外发散与 Bloch–Nordsieck、KLN 定理
- 重整化与跑动 $\alpha$（详见“正则化与重整化”节点）
- 手征反常与 $\pi^0\to\gamma\gamma$
- 电弱统一与 QED 作为低能有效理论的定位

## 核心内容

### 1. 局域 U(1) 规范原理

带电费米子的自由拉氏量 $\mathcal L_0=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi$ 在整体相变换 $\psi\to e^{-ie\alpha}\psi$ 下不变；Noether 荷就是总电荷。若让 $\alpha(x)$ 依赖时空点，$\partial_\mu\psi$ 的变换会多出一项 $ie(\partial_\mu\alpha)\psi$，不是协变的。为此引入规范场 $A_\mu$，定义协变导数

$$
D_\mu=\partial_\mu+ieA_\mu ,
$$

并要求 $A_\mu\to A_\mu-\frac1e\partial_\mu\alpha$，使 $D_\mu\psi$ 与 $\psi$ 同样变换。于是

$$
\mathcal L_{\rm QED}=\bar\psi(i\gamma^\mu D_\mu-m)\psi
-\frac14F_{\mu\nu}F^{\mu\nu},
\qquad F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu .
$$

（上式第一项的展开为 $\bar\psi(i\gamma^\mu\partial_\mu-m)\psi-e\bar\psi\gamma^\mu\psi A_\mu$；符号约定随 $e$ 定义可整体调整。）这一构造有三条直接推论：

1. **光子无质量**：局域不变性和 Lorentz 协变所允许的唯一不含导数、维数 $\le4$ 的场强组合是 $-\frac14F^2$；质量项 $\frac12m_\gamma^2A_\mu A^\mu$ 破坏 $U(1)$ 规范不变性，因此在没有 Higgs 机制的 QED 中光子严格无质量（实验给出 $m_\gamma<10^{-18}\,\mathrm{eV}$ 量级）。
2. **电荷普适、耦合最小**：协变导数中只有一个 $e$，同一费米子在动能项和相互作用顶点中使用同一个耦合（这是 Ward 恒等式与电荷普适的来源）。
3. **自旋耦合自动出现**：矢流 $\bar\psi\gamma^\mu\psi$ 与 $A_\mu$ 的耦合在非相对论极限给出 $g=2$ 的磁矩结构（Dirac 方程一节已讨论），辐射修正给出 $g=2(1+a_e)$。

规范不变性还可以推广到两个费米子代，每代独立耦合；QED 的电荷流 $\bar\psi\gamma^\mu\psi$ 是轻子数/电荷守恒流。若要求局域规范群非阿贝尔（如 $SU(2)\times U(1)$），就需要 non-Abelian 场与自发对称破缺赋予 $W,Z$ 质量，那属于电弱理论；在低能 $E\ll M_W$ 下，QED 是完整电弱理论的低能有效描述。

### 2. 量子化的光子与 QED 费曼规则

取 Feynman–'t Hooft 规范（$\xi=1$）时，光子传播子为 $-i\eta_{\mu\nu}/(k^2+i\epsilon)$；一般 $R_\xi$ 规范中

$$
D_{\mu\nu}(k)=\frac{-i}{k^2+i\epsilon}\left[\eta_{\mu\nu}-(1-\xi)\frac{k_\mu k_\nu}{k^2+i\epsilon}\right].
$$

费米子传播子为 $i(\not\!p+m)/(p^2-m^2+i\epsilon)$。QED 的 Feynman 规则（在振幅 $i\mathcal M$ 中）：

- 顶点 $e\gamma^\mu$ 处带 $-ie\gamma^\mu$（若 $\mathcal L_{\rm int}=-e\bar\psi\gamma^\mu\psi A_\mu$ 则为 $-ie\gamma^\mu$；按约定符号一致即可）；
- 每个顶点 $(-ie\gamma^\mu)$，光子和费米子内线如上，外线乘各自的旋量/极化矢量；
- 每条闭合费米子环乘 $(-1)$，每一条含相同费米子数的费米子线有一个总的符号约定，外费米子反对易序；
- 光子外线：极化矢量 $\epsilon_\mu$（横向，壳上 $k^2=0$，$k\cdot\epsilon=0$）；
- 动量守恒在每个顶点；未定型内动量积分 $\int\frac{d^4k}{(2\pi)^4}$；相同末态对称因子。

物理振幅必须满足 Ward 恒等式：把某个外光子极化 $\epsilon_\mu(k)$ 换成 $k_\mu$，振幅为零（或在壳外等于费米子传播子的差）。因此结果与 $\xi$ 无关，非物理的纵向/时间模式在物理过程中抵消，光子只贡献两个横向偏振。这个恒等式来自最小耦合的 $U(1)$ 局域规范不变性（Ward–Takahashi 恒等式是其在量子层面的表述）。

### 3. 树级过程：Bhabha 与 Møller

$e^-e^+\to e^-e^+$（Bhabha）在树级由 $s$ 道光子湮灭与 $t$ 道光子交换两张图组成（末态全同 $e^-e^+$ 的 $u$ 道与 $t$ 道相关，但在 Bhabha 中 $u$ 道是“交换末态”导致的另一张图，通常记为 $u$ 道），$e^-e^-\to e^-e^-$（Møller）是 $t$ 与 $u$ 两图。以非极化 $e^-e^+\to\mu^-\mu^+$（树级单图）为例，高能极限 $s\gg m_e^2,m_\mu^2$：

$$
\frac{d\sigma}{d\Omega}=\frac{\alpha^2}{4s}
\left(1+\cos^2\theta\right),
\qquad
\sigma=\frac{4\pi\alpha^2}{3s},
\qquad \alpha=\frac{e^2}{4\pi}\simeq\frac1{137}.
$$

这里已对初末态自旋平均/求和；$\alpha=e^2/(4\pi)$ 是精细结构常数。数值上 $\sigma(\text{nb})\simeq\frac{4\pi\alpha^2}{3s[\mathrm{GeV}^2]}\times(0.3894\times10^6)$。这些标准结果来自 $|\mathcal M|^2=2e^4(t^2+u^2)/s^2$ 的迹计算与 $t=-s/2(1-\cos\theta)$ 等运动学；注意 $s$ 道光子传播子给出 $1/s^2$ 的标度。

$e^+e^-\to e^+e^-$ 则包含 $s$ 道（湮灭再产生对）与 $t$ 道（散射）两振幅的相干求和，出现 $\sim1/\theta^4$ 的前向 Rutherford 峰；由于振幅干涉（含交叉项的 $1/st$）而不仅是两截面的和，高能做实验时用小角度/大角度分别提取。这一“$s-t$ 干涉”是判断规范耦合结构（如 Z 交换的存在）的实验入口；现代 $e^+e^-$ 对撞机的高精度测量正是检验电弱理论的重要手段。

### 4. 电子反常磁矩与顶点修正

对 Dirac 场的树级 $g=2$，电子磁矩 $\boldsymbol\mu=g\frac{e}{2m_e}\mathbf S$（$g$ 按 QED 中带电轻子的约定）。辐射修正（顶点图）给出

$$
a_e\equiv\frac{g_e-2}{2}
=\frac{\alpha}{2\pi}+C_2\left(\frac{\alpha}{\pi}\right)^2+C_3\left(\frac{\alpha}{\pi}\right)^3+\cdots,
$$

其中 Schwinger 的一圈结果是 $\frac{\alpha}{2\pi}\simeq1.1614\times10^{-3}$，于是 $g_e\simeq2.00232$；更高阶系数被逐阶计算（α⁴ 阶及以后），加上强子真空极化与弱贡献后，目前的实验精度达到 $10^{-12}$ 量级，与 QED 预言高度一致，是物理学中被检验得最精确的理论之一（μ子 $g-2$ 的强子贡献理论值存在不同计算之间的小分歧，仍是活跃的检验领域）。顶点修正还带来 Lamb 位移：氢的 $2S_{1/2}$ 与 $2P_{1/2}$ 在 Dirac 理论中简并，自能与真空极化使二者分开约 $1058\,\mathrm{MHz}$（$2S_{1/2}$ 被抬高）。这些是“微扰 QED 的圈修正”可观测的证据。

### 5. 真空极化、跑动耦合与 $\alpha$ 的能标依赖

单圈光子真空极化（费米子圈）给出

$$
i\Pi_{\mu\nu}(q)=(q_\mu q_\nu-q^2\eta_{\mu\nu})i\Pi(q^2),
$$

$$
\hat\Pi(q^2-i\epsilon)=\frac{e^2}{2\pi^2}\int_0^1dx\,x(1-x)
\ln\left[\frac{m_f^2-x(1-x)(q^2-i\epsilon)}{m_f^2}\right].
$$

在 $q^2\gg m_f^2$ 时 $\Pi(q^2)\simeq\frac{\alpha}{3\pi}\ln(q^2/m_f^2)$；重整化后的有效 $\alpha$ 随能标增长：

$$
\alpha(Q)=\frac{\alpha(m_e)}{1-\frac{\alpha}{3\pi}\ln(Q^2/m_e^2)+\cdots}.
$$

更高能标要跨过各费米子质量阈值，重费米子“脱耦”。代表性数值：$\alpha(m_Z)\simeq1/128.9$（$Z$ 极附近，约 128.9）；$\alpha(0)\simeq1/137.036$；而通过 $\tau$ 衰变等测量在 $M_Z$ 下的有效值常用 $\alpha^{(5)}(M_Z)\simeq1/127.95$ 一类（不同道/方案略有差异）；在 $\tau$ 质量能标约 $\alpha(m_\tau)\approx1/133$。这些数值是重整化跑动耦合的实验验证，也说明为什么在不同能区使用 $\alpha$ 时要注明能量。

### 6. 红外发散与 Bloch–Nordsieck

当外费米子发射软光子时，按阶展开的截面出现红外发散；另一方面虚光子的圈图也出现红外发散（来自 $k\to0$ 的积分），但两者符号相反，必须合在一起考虑（Bloch–Nordsieck 定理）。因为理想实验无法区分能量低于探测器分辨的软光子，必须包含初/末带电粒子的软轫致辐射，得到的可观测截面才有限。KLN 定理进一步说明：对足够“包容”的求和，初态与末态的红外发散均抵消。这一“红外安全”要求对定义 QED 的可观测量、喷注算法与 QCD 中的部分子 shower 都至关重要。质量 $m_e$ 作为红外调节：含质量分母的 $\ln(s/m_e^2)$ 给出大的对数，需重求和（如结构函数方法）；当 $m_e\to0$，仅某些包容观测量有限。

### 7. 紫外发散、重整化与有效理论定位

QED 的一圈计算出现紫外发散：

- 真空极化：$\Pi(q^2)$ 的紫外对数发散，吸收到 $\alpha$ 的定义中；
- 电子自能：$\Sigma(p)$ 的对数发散，吸收到 $m_e$ 与场重整化 $Z_2$ 中；
- 顶点：$\Gamma^\mu$ 的紫外对数发散，吸收到 $Z_1$；Ward 恒等式保证 $Z_1=Z_2$，这使电荷重整化仅由 $\alpha$ 的重整化承担（$e_R=Z_e e$ 的一致定义）。

QED 是可重整化理论（所有 UV 发散可用有限个参数 $e,m$ 吸收），因此有预言能力。约化到重整化后的拉氏量仍含 $-\frac14F^2+\bar\psi(i\not\!D-m)\psi$ 等结构；圈修正只改变参数与产生高维算符。在低能极限，重粒子（如 $W$）脱耦，留下四费米子近似（Fermi 相互作用）等有效算符；在超高能，QED 又被电弱统一理论包含，并可能与引力统一。所谓“QED 的 Landau 极点”是单圈 β 函数对 $\alpha$ 单调增长的推断（在纯 QED 近似下），但电弱尺度后 $\alpha$ 被 $SU(2)\times U(1)$ 结构接管，不能把外推当成推论。

## 关键推导与直觉

### 为什么局域规范必须有光子且光子无质量

自由费米子拉氏量在 $x$ 依赖的相变换下多出 $ie(\partial_\mu\alpha)\bar\psi\gamma^\mu\psi$。若引入 $A_\mu$ 按 $A_\mu\to A_\mu-\frac1e\partial_\mu\alpha$ 变换，并把 $\partial_\mu$ 换成 $D_\mu=\partial_\mu+ieA_\mu$，则 $D_\mu\psi\to e^{-ie\alpha}D_\mu\psi$ 协变，相互作用恰好是 $-e\bar\psi\gamma^\mu\psi A_\mu$；$A_\mu$ 的动能项由 $F_{\mu\nu}$ 给出，且因对称性只允许 $\propto F^2$。若要给 $A_\mu$ 加质量项 $m_\gamma^2A^2/2$，它在 $A_\mu\to A_\mu-\partial_\mu\alpha/e$ 下变为 $m_\gamma^2 A^2/2-m_\gamma^2A^\mu\partial_\mu\alpha/e+\cdots$，不是规范不变的；光子质量项因此被禁止（Stueckelberg 质量需要新自由度，Higgs 机制则通过与标量凝聚耦合给 $A$ 质量而不破坏整体规范不变性）。这正是“规范不变性决定相互作用形式与光子无质量”的逻辑。

### 为什么 $g=2$ 且 $g-2$ 是圈效应

Dirac 方程的 Pauli 约化中，磁场耦合来自 $\sigma\cdot B$ 交叉项，系数 $\frac{e}{2m}$，即 $g=2$。QED 顶点修正来自 $\bar u(p')\Gamma^\mu u(p)$，树级 $\Gamma^\mu=\gamma^\mu$；一圈修正由 Gordon 恒等式分解，出现 $\frac{i\sigma^{\mu\nu}q_\nu}{2m}$ 项，系数 $F_2(q^2)$。在 $q^2\to0$，$F_2(0)=a_e=\frac{\alpha}{2\pi}$，来自对 $x,y,z$ 的 Feynman 参数积分。所以“额外的磁矩”由量子化的规范场圈给出，$a_e$ 正比于 $\alpha$、$\alpha^2$…，这使 QED 的预言精度极高。Ward 恒等式还让 $F_1(0)=1$（电荷不重整化）。

### 手征反常与 $\pi^0\to\gamma\gamma$

即使经典拉氏量具有 $\gamma_5$ 手征对称性，路径积分测度在规范变换下也不不变，导致守恒流出现量子反常（Adler–Bell–Jackiw）。QED 中手征流 $j_5^\mu=\bar\psi\gamma^\mu\gamma_5\psi$ 的散度正比于 $e^2/(16\pi^2)F\tilde F$；中性 π 介子通过三角图衰变到 $\gamma\gamma$，其衰变率由 $\Gamma(\pi^0\to\gamma\gamma)=\frac{\alpha^2}{64\pi^3}\frac{m_\pi^3}{f_\pi^2}$ 给出（约为 $7.7\,\mathrm{eV}$ 量级、寿命 $\sim10^{-16}\,\mathrm{s}$），与反常计算吻合。这不仅是 QED 与手征对称性的胜利，也说明“经典对称性在量子层面可能被破坏”，是有效场论与异常匹配的核心例子。

## 常见误区

- 误区：QED 只描述电子和光子的相互作用。 → 正解：QED 是 $U(1)$ 规范理论，描述所有带电荷轻子（$e,\mu,\tau$）与光子的相互作用；通过代或电荷一致性可与电弱统一。重子（质子、中子）内部是夸克，但低能可用强子有效理论处理，不能把 QED 当作强相互作用的完整描述。
- 误区：局域 $U(1)$ 允许我们给光子加质量项而仍保持规范不变。 → 正解：直接质量项破坏 $U(1)$ 规范不变性；光子无质量是这一对称性的结论。Higgs 机制通过自发破缺给规范玻色子质量，但电弱破缺后的剩余 $U(1)_{\rm em}$ 仍使光子无质量。
- 误区：QED 的 $g=2$ 就是精确的理论结果，不需要圈图。 → 正解：树级（Dirac）给 $g=2$，但圈修正给 $a_e=(g-2)/2\simeq\alpha/(2\pi)+O(\alpha^2)\approx1.16\times10^{-3}$；实验精确验证这些修正。
- 误区：每条费米子环的符号可以随意消去或忽略。 → 正解：费米子环带 $-1$，来自反对易关系；在多图干涉（如真空极化与轻子散射）中符号决定结果，不能随意丢掉。
- 误区：用 Feynman 规范算出的振幅依赖 $\xi$，所以理论不自洽。 → 正解：对物理（壳上）振幅，Ward 恒等式保证 $\xi$ 依赖相消；$\xi$ 只是规范固定参数，不是物理量；中间结果的 $\xi$ 依赖是正常的，最终应取消。
- 误区：软光子/红外发散说明 QED 计算失败。 → 正解：是微扰展开对“不可分辨软光子”不包容导致的；把软轫致辐射与虚修正合并（Bloch–Nordsieck/KLN）后有限；QED 本身是自洽的。
- 误区：QED 的真空极化使 $\alpha$ “不再是一个常数”，所以耦合没有意义。 → 正解：耦合随能标跑动；在指定方案与能标下 $\alpha(\mu)$ 有明确意义（如 $\alpha(m_Z)\simeq1/128.9$ 与 $\alpha(0)\simeq1/137$）。物理预言必须在同一方案中比较。
- 误区：只要把 $m_\gamma$ 取很小但仍加个质量项也“差不多”。 → 正解：质量项破坏局域规范不变性，使理论失去可重整性与 Ward 恒等式（纵向模式出现非物理发散）；QED 的光子无质量不是数值巧合。

## 自查问题

1. 从局域 $U(1)$ 变换 $\psi\to e^{-ie\alpha(x)}\psi$ 推出 $D_\mu=\partial_\mu+ieA_\mu$ 与 $A_\mu$ 的变换律；为何不能加 $m_\gamma^2A_\mu A^\mu$？
2. 写出 QED 的 Feynman 规则（传播子、顶点、外线、环符号），并说明 Ward 恒等式与 $\xi$ 无关性。
3. 用迹技术推导 $e^-e^+\to\mu^-\mu^+$ 的 $d\sigma/d\Omega=\frac{\alpha^2}{4s}(1+\cos^2\theta)$，并验证总截面。
4. $a_e=(g-2)/2$ 的一圈结果是什么？它从哪个 Feynman 图与 Gordon 分解得到？
5. 解释 QED 真空极化的跑动 $\alpha(Q)$；为什么 $\alpha(m_Z)\approx1/128.9$ 与 $\alpha(0)\approx1/137$ 不同？
6. 说明红外发散的来源与 Bloch–Nordsieck/KLN 处理，为什么可观测截面必须包含软光子辐射？

（答案与解析见对应习题：`physics/quantum-field-theory/qed#1` 等。）
