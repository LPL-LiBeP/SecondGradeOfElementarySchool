---
id: physics/quantum-field-theory/nonabelian-gauge
title: 非阿贝尔规范场
subject: physics
course: 量子场论
courseSlug: quantum-field-theory
order: 6
difficulty: 5
prerequisites: [physics/quantum-field-theory/qed]
related: []
tags: [非阿贝尔规范场, Yang-Mills, 色荷, 渐近自由]
---

# 非阿贝尔规范场

## 定位

把局域规范对称性从 $U(1)$ 推广到非阿贝尔群 $SU(N)$，规范场会自带相互作用：三个与四个规范玻色子顶点、鬼场、非平庸真空结构。由此出现的负 $\beta$ 函数给出渐近自由，使高能散射可用微扰 QCD 计算，而低能禁闭与手征对称性自发破缺则需非微扰语言。非阿贝尔规范场是粒子物理标准模型的骨架（$SU(3)_c\times SU(2)_L\times U(1)_Y$），也是现代场论、格点与有效场论的中心对象。

## 知识清单

- 非阿贝尔局域规范变换与协变导数、场强 $F_{\mu\nu}^a$
- Yang–Mills 拉氏量；规范场自相互作用（3/4 点顶点）
- Faddeev–Popov 量子化与鬼场；BRST 对称性与 Ward/ST 恒等式
- 结构的群论因子 $f^{abc},T^a$、Casimir 与迹归一化
- 树级轻子-夸克散射：色因子与 $q\bar q\to gg$ 等
- 单圈 $\beta$ 函数：$b_0=\frac{11}{3}C_2(G)-\frac{4}{3}T_F n_f$，渐近自由
- 跑动耦合与 $\Lambda_{\rm QCD}$；能标依赖与“维数 transmutation”
- 禁闭、弦张力与 Wilson 圈的面积律；格点规范理论
- 手征对称性破缺、Goldstone 玻色子与有效场论；手征反常与 $\eta'$
- 与电弱理论、Higgs 机制、大统一的关系（展望）

## 核心内容

### 1. 从 $U(1)$ 到 $SU(N)$：协变导数与场强

设场 $\psi$ 属于 $SU(N)$ 的 $N$ 维表示（如夸克的色三重态），局域规范变换

$$
\psi(x)\to U(x)\psi(x)=e^{i\alpha^a(x)T^a}\psi(x),
\qquad [T^a,T^b]=if^{abc}T^c,
\quad {\rm Tr}(T^aT^b)=T_F\delta^{ab},
$$

生成元 $T^a$ 取基本表示（$T_F=\frac12$、${\rm Tr}$ 对颜色求和）。为保持协变，引入 $N\times N$ 矩阵规范场 $A\mu=A_\mu^aT^a$，定义

$$
D_\mu=\partial_\mu+igA_\mu,
\qquad A_\mu\to U A_\mu U^{-1}+\frac{i}{g}(\partial_\mu U)U^{-1}.
$$

由此得到规范协变的场强

$$
F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu+ig[A_\mu,A_\nu]
=F_{\mu\nu}^aT^a,
\qquad
F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu
-gf^{abc}A^b_\mu A^c_\nu .
$$

注意 $F$ 中多出的对易子项是 $\propto g$ 的 A–A-A 自相互作用，它使 $F^2$ 除动能与 A–A–A 顶点外还产生四点顶点。规范变换的矩阵形式保证 $(D_\mu\psi)\to U D_\mu\psi$。在 $U(1)$ 情形 $f^{abc}=0$，自相互作用消失，回到 QED；非阿贝尔性正是自耦合的根源。

### 2. Yang–Mills 拉氏量、顶点与 Faddeev–Popov 量子化

$$
\mathcal L_{\rm YM}=-\frac14F^a_{\mu\nu}F^{a,\mu\nu}
+\bar\psi(i\gamma^\mu D_\mu-m)\psi+\mathcal L_{\rm gf+ghost}.
$$

因 $F^a$ 含 $gA^2$，展开后含四规范子顶点 $\propto g^2$、三规范子顶点 $\propto g$ 与 $g^2$（动量因子）。规范场和费米子通过 $D_\mu$ 最小耦合，耦合常数统一由 $g$（或 $\alpha_s=g^2/4\pi$）给出。由于 $\partial\cdot A$ 的规范固定与规范场零点模，路径积分必须用 Faddeev–Popov 措施：在协变 $R_\xi$ 规范中

$$
\mathcal L_{\rm gf}=-\frac{1}{2\xi}(\partial^\mu A_\mu^a)^2
+\bar c^a\left(-\partial^\mu D_\mu^{ab}\right)c^b,
$$

鬼场 $c$ 是标量反对易场，只出现在内线上（虚粒子，非物理），用于抵消非物理极化的贡献；物理谱仍是无质量的 $N^2-1$ 个横向规范玻色子（在有自发破缺时获得质量，见后）。鬼场与规范-鬼顶点的存在使相关 Ward 恒等式推广为 Slavnov–Taylor 恒等式；它是 Ward–Takahashi 恒等式的非阿贝尔版本，保证 $S$ 矩阵与 $\xi$ 无关且纵向模式不贡献物理振幅。BRST 对称性是这些恒等式的代数核心，也是“规范固定不改变物理”的严格表述。

在纯 Yang–Mills 树级，三胶子顶点（动量 $p,q,r$，颜色 $a,b,c$）的 Feynman 规则为

$$
gf^{abc}\left[(p-q)_\lambda\eta_{\mu\nu}
+(q-r)_\mu\eta_{\nu\lambda}
+(r-p)_\nu\eta_{\mu\lambda}\right],
$$

在 $gg\to gg$ 的振幅中 $s,t,u$ 三道的和再与四点顶点（$g^2$）组合后满足 Ward 恒等式；与 QED 不同，纯胶子过程在树级已可发生。由于胶子无质量且自耦合，QCD 的场论计算比 QED 复杂、胶子极点（红外）与色因子（群论）具体得多。

### 3. 群论因子与色

常见恒等式：${\rm Tr}(T^aT^b)=T_F\delta^{ab}$，基本表示 $C_F=\frac{N^2-1}{2N}$（$SU(3)$：$C_F=4/3$），伴随表示 $C_2(G)=N$（$SU(3)$：$C_2=3$），$T_F=\frac12$（QCD 中 $n_f$ 个夸克味）。胶子传播子对颜色求和给 $\delta^{ab}$，闭合色圈给 $N$。未极化的 $q\bar q\to gg$ 截面在树级正比于 $\alpha_s^2$，并含颜色与自旋组合因子；与 $e^+e^-\to\gamma\gamma$ 相比，QCD 中初态色平均给 $1/3$、末态胶子相同的 $1/2$ 等因子。夸克-胶子顶点 $\bar\psi\gamma^\mu T^a\psi g$ 的色流与软胶子辐射的“色相干”是喷注物理的基础。对 $SU(N)$ 不同的表示，单圈 $\beta$ 中的 $C_2(G)$ 与 $T_R n_f$ 的系数不同。另一个常用恒等式是 $T^a_{ij}T^a_{kl}=\frac12\left(\delta_{il}\delta_{jk}-\frac1N\delta_{ij}\delta_{kl}\right)$（$SU(N)$ 基本表示），它把色流的两端“配对”，常用于计算树级与单圈的颜色因子；色单态投影用 $F$-系数与 $d$-系数，闭色圈给因子 $N$。

### 4. $\beta$ 函数与渐近自由

在 $\overline{\rm MS}$ 方案中，耦合 $g$ 的单圈跑动为

$$
\beta(g)\equiv\mu\frac{dg}{d\mu}
=-\frac{g^3}{16\pi^2}\,b_0+O(g^5),
\qquad
b_0=\frac{11}{3}C_2(G)-\frac{4}{3}T_F n_f .
$$

对 $SU(3)$ 的伴随表示 $C_2(G)=N=3$、基本表示费米子 $T_F=\tfrac12$，于是 $b_0=11-\frac23n_f$，$\beta(g)=-\frac{g^3}{16\pi^2}\left(11-\frac23n_f\right)$。当 $b_0>0$（$n_f<16.5$，实际 QCD 的 $n_f=6$ 给出 $b_0=7$）时 $\beta<0$：耦合随能标升高而减小，这就是**渐近自由**。QED 的 $\beta>0$（光子不带电荷、无自耦合，费米子圈贡献正号），跑动方向相反。

改用 $\alpha_s=g^2/4\pi$，由 $\beta$ 的定义立得

$$
\mu\frac{d\alpha_s}{d\mu}=-\frac{b_0}{2\pi}\alpha_s^2
\quad\Longrightarrow\quad
\alpha_s(\mu)=\frac{2\pi}{b_0\ln(\mu/\Lambda_{\rm QCD})},
$$

其中 $\Lambda_{\rm QCD}$ 是积分常数（这里把 $n_f$ 固定、只保留单圈）。数值上 $\alpha_s(M_Z)\simeq0.118$，$\Lambda_{\rm QCD}$ 约为 $200$–$300\,\mathrm{MeV}$ 量级且依赖 $n_f$ 与方案。物理意义：在 $\mu\sim\Lambda_{\rm QCD}$ 时 $\alpha_s$ 达到 $O(1)$，微扰 QCD 失效，非微扰效应主导强子质量尺度。经典 Yang–Mills 拉氏量没有质量参数，是量子跑动从无量纲耦合“生出”了质量标度，故称量纲 transmutation（维数 transmutation）。$\alpha_s$ 在 $\tau$ 质量、$M_Z$ 与高能散射处的测量与跑动公式一致；高能 $g\to0$ 时硬过程（如 $e^+e^-\to$ hadrons 的 $R$ 比、喷注）可微扰计算，低能则需格点或有效理论。更高圈修正与 $n_f$ 阈值使跑动在跨过夸克质量时“分片”，但 $n_f=6$ 的 QCD 在实验能区始终处于渐近自由一侧。

### 5. 禁闭、Wilson 圈与弦张力

QCD 的观测自由度是色单态强子，夸克禁闭在低能。静态夸克-反夸克对的势 $V(r)$ 在大距离线性增长 $V\simeq\sigma r+\cdots$，弦张力 $\sigma\sim(420\,\mathrm{MeV})^2$。规范理论用 Wilson 圈检验禁闭：

$$
W(C)={\rm Tr}\,P\exp\left(ig\oint_C A_\mu dx^\mu\right)
\sim e^{-\beta V(r)}\ \ \text{随面积}\ e^{-\sigma A}
\quad\Longleftrightarrow\quad V(r)\sim\sigma r .
$$

面积律（而不是周长律）标志禁闭，可用于格点 QCD 的数值证据（同时给出弦张力与胶球谱）。微扰 QCD 下 $W$ 是周长律，禁闭是非微扰现象；在 $SU(N)$ 理论，$N\to\infty$ 的大 $N$ 极限、AdS/QCD 与全息模型等给出理解禁闭的途径（但非直接证明）。手征对称性的自发破缺（见下）与禁闭是强相互作用的两个非微扰特征，其能标均 $\sim\Lambda_{\rm QCD}$。

一个重要的非微扰结构是 θ 真空：$\mathcal L_\theta=\theta\frac{g^2}{32\pi^2}F\tilde F$ 是拓扑项，$\theta$ 取某值后理论具有不同真空；强 CP 问题中实验上 θ 非常小（$|\theta|<10^{-10}$ 量级），这涉及 P、CP 破坏的极端精细调节（Axion 等解决）。非阿贝尔规范场的真空是“θ 扇区 + 瞬子”结构，这影响手征反常、$\eta'$ 质量与禁闭-手征动力学；经典拉氏量不能解释这些。

### 6. 手征对称性、Goldstone 与前子有效理论

在 $n_f$ 个无质量夸克极限，QCD 拉氏量具有 $SU(n_f)_L\times SU(n_f)_R$ 手征对称。真空与夸克凝聚 $\langle\bar q q\rangle$ 破坏它为对角 $SU(n_f)_V$；Goldstone 定理给 $n_f^2-1$ 个无质量赝标量 Goldstone 玻色子，它们就是 π、K、η（实际因夸克质量 $m_q\neq0$ 而成为赝 Goldstone，质量 $m_\pi^2\propto m_q$，Gell-Mann–Oakes–Renner 关系）。低能有效理论是手征微扰论：用场 $U=e^{i\pi/f_\pi}$ 的非线性 sigma 模型描述赝 Goldstone 的相互作用，按 $p^2/\Lambda_\chi^2$ 展开；$f_\pi\sim93\,\mathrm{MeV}$。手征对称性还被量子反常破坏为 $U(n_f)_L\times U(n_f)_R\to SU(n_f)_L\times U(n_f)_R$；轴矢流 $U(1)_A$ 的反常使 $\eta'$ 获得 $O(N_c)$ 量级的质量（$Witten–Veneziano 机制），从另一角度显示真空的拓扑结构。

对 $N_f$ 夸克与规范群 $SU(N)$，手征对称破缺的 Goldstone 谱与规范相互作用的“自旋-统计”不矛盾：$\pi$ 等是色单态、自旋 0 的复合态。电弱理论中的 Higgs 可以类比为“被规范化的 Goldstone 模式”：自发破缺把 Goldstone 玻色子“吃掉”成为 $W,Z$ 的纵向极化分量；QCD 的强子物理电弱修正（如 π 的 β 衰变）也可用该有效理论计算。

### 7. 规范理论的自洽性与量子化：鬼场与 BRST

Faddeev–Popov 行列式的 Grassmann 表示给出鬼场。胶子传播子（协变规范）为

$$
D_{\mu\nu}^{ab}(k)=\frac{-i\delta^{ab}}{k^2+i\epsilon}
\left[\eta_{\mu\nu}-(1-\xi)\frac{k_\mu k_\nu}{k^2+i\epsilon}\right].
$$

鬼场传播子 $i/(k^2+i\epsilon)\delta^{ab}$；鬼场-胶子顶点的动量与 $f^{abc}$ 因子来自 $\bar c\partial D c$ 的展开。尽管鬼场是非物理的，BRST 对称性保证它们在壳上振幅中抵消非物理模式，使物理态满足 $Q_{\rm BRST}|\psi\rangle=0$。三胶子与四胶子顶点的系数与动量结构，以及“所有耦合由同一 g 给出”是规范原理的约束（相对于允许独立耦合的一般粒子理论，YM 具有很强的预言力）。

在非阿贝尔规范理论中还可以加入 $\theta$ 项、允许更高维规范不变算符（如 $F^3/M^2$）作为有效修正。它们不能由可重整性排除，却被观测压低；这体现了“低能有效理论”的眼光：非阿贝尔规范场的低维结构只允许有限可重整算符。

### 8. 与电弱统一、大统一的关系

电弱理论用 $SU(2)_L\times U(1)_Y$ 局域对称，通过 Higgs 场获得真空期望值 $v\simeq246\,\mathrm{GeV}$，破缺为 $U(1)_{\rm em}$。$W^\pm$ 质量 $M_W=\frac12gv\simeq80.4\,\mathrm{GeV}$，$Z$ 质量 $M_Z=\sqrt{g^2+g'^2}\,v/2\simeq91.2\,\mathrm{GeV}$，光子无质量。QCD 是 $SU(3)_c$ 部分，不破缺；标准模型总规范群 $SU(3)_c\times SU(2)_L\times U(1)_Y$。大统一猜测 $SU(5)$、$SO(10)$ 等把三者嵌入一个群，带来质子衰变与耦合统一预言（目前未观测到质子衰变，给出大统一能标下限）；弦论/引力统一仍是未解决问题。它们都从“非阿贝尔局域对称性 + 表示论 + 自发破缺”这一框架出发，但不要把大统一当作已验证事实；超对称等扩展也非标准模型必需部分。

## 关键推导与直觉

### 为什么是 $11-\frac{2}{3}n_f$：三种贡献

单圈 $\beta$ 函数的系数来自所有能跑在圈里的场：

- 胶子自相互作用（非阿贝尔三/四点顶点与鬼场）给出 $+\frac{11}{3}C_2(G)$ 的正项（渐近自由方向，使 $\beta$ 的括号为正、$\beta<0$）；
- 每个 Dirac 夸克味给出 $-\frac{4}{3}T_F$ 的负贡献（屏蔽，类似 QED）；
- 标量场若存在，贡献 $-\frac13T_S$。

对 $SU(3)$、$T_F=\frac12$，得到括号 $11-\frac{2}{3}n_f$（对 $n_f=6$，$11-4=7>0$）。物理直觉：胶子携带色荷并自耦合，杨-米尔斯真空的“反屏蔽”比费米子对的屏蔽强；当色数或费米子味不太多时，高能探针看到更小的有效耦合。这是 QCD 能同时具有“高能弱耦合 + 低能强耦合”的关键，也是 QED 与 QCD 最根本的差别之一。若进一步考虑更一般的规范理论（如带额外标量），需把各粒子贡献相加；把 $n_f$ 加得太多会出现正 $\beta$（如 $n_f\ge17$ 的 QCD 成为红外自由），说明“渐近自由”不是任意理论都有，而是自旋-统计与群表示的定量平衡。

### 为什么 $F_{\mu\nu}$ 中的对易子项是“必须的”

从 $D_\mu=\partial_\mu+igA_\mu$ 出发，$[D_\mu,D_\nu]\psi=igF_{\mu\nu}\psi$ 要求

$$
D_\mu D_\nu\psi-D_\nu D_\mu\psi
=ig(\partial_\mu A_\nu-\partial_\nu A_\mu+ig[A_\mu,A_\nu])\psi,
$$

于是 $F_{\mu\nu}$ 必须含 $ig[A_\mu,A_\nu]$ 才是协变的；没有这一项，$[D_\mu,D_\nu]$ 不再是乘以场的算符，规范不变性被破坏。同理，单一质量项 $\frac12m^2A^2$ 在 $A\to UAU^{-1}+\frac ig(\partial U)U^{-1}$ 下不不变，故非阿贝尔规范子在未破缺情形无质量。$F^2$ 的展开含有（动量）三顶点与四顶点，是 $F$ 的非线性结构的直接后果。这一推导说明“自相互作用”不是额外假设，而是非阿贝尔局域对称强制的。

### 渐近自由如何用一圈图“直观计算”

$\beta$ 系数来自三类一圈图：真空极化图（胶子圈与鬼圈）、三胶子顶点图、夸克圈。胶子与鬼的贡献使反屏蔽，夸克圈使屏蔽（带相反符号），每类给出对应的群论因子（$C_2(G)$ 与 $T_F$）；把各类图相加（并计入鬼圈与场强重整化）就得到 $\beta(g)=-\frac{g^3}{16\pi^2}\left(\frac{11}{3}C_2(G)-\frac{4}{3}T_F n_f\right)$，对 $N=3$、$T_F=\frac12$ 即 $-g^3(11-\frac23n_f)/(16\pi^2)$。这个“直接数图”的计算是 QCD 可重整性检验的一部分：所有 $1/\epsilon$ 极点必须被规范不变的抵消项吸收（包括胶子场与鬼场重整化），并且 Ward/ST 恒等式约束各 $Z$ 之间的关系。如果只做一部分而不保持规范不变，会得到错误的 $\beta$ 函数——这再次说明正则化必须保持对称性（维度正则化）。

## 常见误区

- 误区：非阿贝尔规范场只是把 QED 的 $U(1)$ 换成 $SU(N)$，结构基本一样。 → 正解：自相互作用（三/四胶子顶点）、鬼场与非线性的 $F$ 使理论结构根本不同：胶子自身携带色荷，产生渐近自由、禁闭与胶球；QED 没有这些。
- 误区：胶子的三顶点与四顶点是另一种独立耦合，需单独测量。 → 正解：它们都由同一个 $g$ 与群结构 $f^{abc}$、$T^a$ 决定，由规范不变性联系；QCD 的“耦合统一”在此体现（不同于一般有效理论的独立系数）。
- 误区：渐近自由意味着所有耦合都随能量减小。 → 正解：QCD 的 $\alpha_s$ 随能标升高减小；QED 的 $\alpha$ 随能标升高增大；电弱耦合在标准模型下也有各自的跑动方向。渐近自由是特定非阿贝尔理论的性质，非普遍规律。
- 误区：鬼场是真实的“负概率”粒子。 → 正解：鬼场是 Faddeev–Popov 规范固定的人工产物、非物理；它只在内线出现，最终振幅中与纵向规范模式抵消；物理谱只有横向胶子与物质粒子。
- 误区：“禁闭”已由 Yang–Mills 拉氏量微扰证明。 → 正解：禁闭是非微扰现象；解析证明仍未完成，目前主要靠格点 QCD 数值证据与有效模型/全息图像，以及对观测强子谱的检验。
- 误区：手征对称破缺是因为 $SU(N)_A$ 反常。 → 正解：手征对称的自发破缺由 QCD 真空/夸克凝聚引起（Goldstone 机制），$SU(N)_A$ 反常只破坏 $U(1)_A$ 部分并影响 $\eta'$ 等；两者机制不同，不可混为一谈。
- 误区：$\Lambda_{\rm QCD}$ 是经典拉氏量中出现的质量参数。 → 正解：经典 Yang–Mills 拉氏量没有质量参数；$\Lambda$ 由维数 transmutation 从量子跑动产生（定义依赖方案与 $n_f$），是理解强子质量尺度的关键。
- 误区：$n_f$ 越多越渐近自由。 → 正解：费米子屏蔽使 $b_0$ 减小；$n_f$ 超过阈值 $n_f^{AF}=\frac{11N}{4T_F}$（$SU(3)$ 约 16.5）时括号变负，失去渐近自由（如 $n_f\ge17$ 时 QCD 红外自由）。QCD 的 6 味处于渐近自由区。
- 误区：非阿贝尔理论必然禁闭。 → 正解：禁闭依赖表示与物质内容；带足够多味的理论可红外自由，处于共形窗口的理论有非平庸红外不动点；超对称/Maximal 等理论行为各异。不要把“QCD 的禁闭”无条件推广到任意规范理论。

## 自查问题

1. 由 $D_\mu=\partial_\mu+igA_\mu$ 推导 $F_{\mu\nu}$ 的矩阵表达式，说明 $[A_\mu,A_\nu]$ 项为何不可省、三/四规范子顶点来自哪里。
2. 写出 QCD 的一圈 $\beta$ 函数（$\beta_0=11-\frac23n_f$ 的形式）并解释各贡献的符号与物理意义；为何 QED 与之相反？
3. 什么是渐近自由？$\alpha_s(\mu)$ 如何随能标跑动？$\Lambda_{\rm QCD}$ 如何由量纲 transmutation 产生？
4. 解释 Faddeev–Popov 鬼场与 BRST 对称性在非阿贝尔理论量子化中的角色；物理谱是什么？
5. Wilson 圈的面积律与禁闭的关系是什么？举出格点 QCD 的一个证据。
6. 手征对称性如何自发破缺？Goldstone 玻色子对应哪些粒子；$U(1)_A$ 反常与 $\eta'$ 的关系？

（答案与解析见对应习题：`physics/quantum-field-theory/nonabelian-gauge#1` 等。）
