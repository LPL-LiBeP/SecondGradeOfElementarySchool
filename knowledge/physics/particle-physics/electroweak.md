---
id: physics/particle-physics/electroweak
title: 电弱理论
subject: physics
course: 粒子物理
courseSlug: particle-physics
order: 3
difficulty: 5
prerequisites: [physics/particle-physics/standard-model]
related: []
tags: [电弱统一, Higgs机制, 弱相互作用, 规范群]
---

# 电弱理论

## 定位

标准模型的前半部分把强作用与电弱作用分开；本节点专门拆解电弱部分：$SU(2)_L\times U(1)_Y$ 的规范结构、Higgs 机制如何使 $W,Z$ 获得质量而光子保持无质量、弱混合角与费米常数的关系，以及中性流和 Higgs 耦合的实验检验。它承接上一节点的“标准模型总览”，为下一节点 QCD 与候选新物理（中微子质量、超对称）铺路。电弱理论是第一个被实验以极高精度检验的规范理论，因此也是理解“有效场论、对称性破缺、精密检验”最好的案例。

## 知识清单

- 破缺前 $SU(2)_L\times U(1)_Y$ 的规范场与 Higgs 双态
- 协变导数、规范场质量项、混合角
- $W^\pm$、$Z$ 与光子的混合；质量关系
- Fermi 常数 $G_F$ 与 $v=246\,\mathrm{GeV}$
- 带电流与中性流；$W,Z$ 的手征耦合
- Higgs 玻色子及其与规范玻色子、费米子的耦合
- $\rho$ 参数、custodial 对称性
- 电弱精密检验：LEP/SLC、$W$ 质量、有效弱混合角
- 规范玻色子自相互作用；无树图 $Z\gamma\gamma$ 等
- WW 散射的幺正性与 Higgs 的角色
- 电弱理论的成功、局限与开放问题

## 核心内容

### 1. 破缺前：四个无质量规范玻色子

电弱部分的规范群是 $SU(2)_L\times U(1)_Y$，耦合常数分别记为 $g,g'$。破缺前的规范场是 $W^1_\mu,W^2_\mu,W^3_\mu$（$SU(2)_L$ 伴随表示，质量为零）与 $B_\mu$（$U(1)_Y$ 规范场，质量为零）。费米子左手双态按 $SU(2)_L$ 变换、左右手场都带超荷 $Y$；Higgs 双态 $H=(H^+,H^0)^T$ 有 $Y=1/2$，是唯一承担电弱对称性破缺的标量。协变导数

$$
D_\mu=\partial_\mu-ig\frac{\tau^i}{2}W^i_\mu-ig'YB_\mu
$$

作用在双态上；$W^i$ 与 $B$ 都没有质量项，因为显式质量项破坏规范不变性。此时光子、$W,Z$ 都还不存在，物理态是四个无质量规范玻色子，费米子也都没有质量（Yukawa 耦合存在但质量来自 Higgs 真空期望；此处“都无质量”是在对称相中：规范不变的手征费米子不能有质量项）。

### 2. Higgs 势与对称性破缺

Higgs 势与真空结构为

$$
V(H)=-\mu^2H^\dagger H+\lambda(H^\dagger H)^2,\qquad
\lambda>0,\quad\mu^2>0,
$$

最小值 $H^\dagger H=\mu^2/(2\lambda)\equiv v^2/2$。取真空

$$
\langle H\rangle=\begin{pmatrix}0\\ v/\sqrt2\end{pmatrix}.
$$

三个生成元被真空打破：$SU(2)_L\times U(1)_Y$ 的四个生成元中，只有 $Q=T_3+Y$ 的组合保持真空不变，$Q\langle H\rangle=0$。因此

$$
SU(2)_L\times U(1)_Y\longrightarrow U(1)_{\rm em}.
$$

被打破的三个生成元对应三个 Goldstone 玻色子：$\pi^\pm,\pi^0$。在 Higgs 机制中，$W^\pm$、$Z$ “吃掉”这些 Goldstone，从而获得第三（纵向）极化自由度；剩下的一个径向激发是物理 Higgs 玻色子 $h$，$m_h=\sqrt{2\lambda}\,v\simeq125\,\mathrm{GeV}$。注意破缺不是“把对称性破坏掉”：规范相互作用仍由 $SU(2)_L\times U(1)_Y$ 的耦合形式决定，只是真空只保持 $U(1)_{\rm em}$，低能看到的相互作用按这个剩余对称性组织。数自由度可以核对 Higgs 机制的“吃”过程：破缺前无质量规范玻色子各 2 个极化，共 8，Goldstone 3 个标量，Higgs 1 个，总 12；破缺后 $W^\pm,Z$ 各有 3 个，光子 2 个，Higgs 1 个，共 12。$W,Z$ 各从 2 个变 3 个，恰好多出 3 个，与 Goldstone 数一致，光子保持 2 个。

### 3. 规范玻色子的质量与混合

$(D_\mu H)^\dagger D^\mu H$ 在真空附近产生质量项。带电组合

$$
W^\pm_\mu=\frac{W^1_\mu\mp iW^2_\mu}{\sqrt2}
$$

获得

$$
M_W^2=\frac{g^2v^2}{4},\qquad M_W=\frac{gv}{2}.
$$

中性组合的自质量矩阵为

$$
\mathcal L_{\rm mass}\supset \frac{v^2}{8}\left[g^2(W^3)^2+g'^2B^2-2gg'W^3B\right].
$$

将 $(W^3,B)$ 正交对角化，定义弱混合角

$$
\tan\theta_W=\frac{g'}{g},\quad s_W\equiv\sin\theta_W,\quad c_W\equiv\cos\theta_W,
$$

并定义 $Z_\mu=c_W W^3_\mu-s_W B_\mu$、$A_\mu=s_W W^3_\mu+c_W B_\mu$，得到

$$
M_Z^2=\frac{(g^2+g'^2)v^2}{4}=\frac{M_W^2}{c_W^2},\qquad M_A=0.
$$

大质量组合之一无质量，对应未被破缺的 $U(1)_{\rm em}$；其耦合常数为

$$
e=g s_W=g' c_W,\qquad
s_W^2=\frac{g'^2}{g^2+g'^2}.
$$

因此 $W,Z$ 与光子由同一组 $g,g',v$ 描述；若用实验的 $e$、$s_W^2$、$G_F$ 重参数化，可预言 $M_W,M_Z$。数值上 $M_W\simeq80.377\,\mathrm{GeV}$，$M_Z\simeq91.1876\,\mathrm{GeV}$；在壳方案下

$$
s_W^2\big|_{\rm on\text{-}shell}=1-\frac{M_W^2}{M_Z^2}\simeq0.223 .
$$

而 $\overline{\mathrm{MS}}$ 方案下的有效弱混合角 $\hat s_W^2\simeq0.231$，与前者差在辐射修正与方案依赖。这一点很重要：弱混合角不是直接测量量，而是由选取的重整化方案定义；实验比较时必须使用同一方案，不能把不同方案下的 $\sin^2\theta_W$ 混用。在树图级 $M_W=M_Z c_W$；圈修正给出 $\rho$ 参数与 $\Delta r$ 修正，从而把 $M_W$ 与 $G_F$、$\alpha$、$M_Z$ 及顶夸克、Higgs 质量联系，成为精密电弱检验的核心。

Fermi 常数关系：把低能带电流的四费米子有效理论振幅与 $W$ 交换匹配，在树图级

$$
\frac{G_F}{\sqrt2}=\frac{g^2}{8M_W^2}=\frac{1}{2v^2},\qquad
v=(\sqrt2G_F)^{-1/2}\simeq246\,\mathrm{GeV}.
$$

$G_F\simeq1.1663788\times10^{-5}\,\mathrm{GeV}^{-2}$ 来自 μ 子寿命等低能测量；因此 $v$ 是“实验输入”的组合，真正的新物理检验在于 $M_W,M_Z$ 与 $G_F$ 三者的关系是否自洽。Higgs 场 Vacuum 期望值 $v$ 不是“作用力的强度”，而是弱作用短程性的能量标度：$W$ 的 Compton 波长 $1/M_W\sim2.5\times10^{-3}\,\mathrm{pm}$，远小于质子尺度。

### 4. 弱带电流与中性流

破缺后 $W^\pm$ 的耦合为

$$
\mathcal L_{\rm CC}=\frac{g}{\sqrt2}
\left(W^+_\mu J^{+\mu}+\text{h.c.}\right),
$$

对轻子与夸克

$$
J^{+\mu}=\bar\nu_L\gamma^\mu e_L+
\bar u_L\gamma^\mu (V_{\rm CKM}d_L)+\cdots
$$

（对每代求和；中微子质量在最小模型中被忽略）。只有左手双态耦合，所以是 V−A；$W$ 的质量使作用短程，低能下压成 Fermi 的四费米子相互作用。$W^\pm$ 不带电，只能耦合电荷相差 1 的同一双态；由于 $V_{\rm CKM}$ 非对角，夸克跨代可混；轻子由于无中微子混合（最小模型），是味对角的。

中性流由 $Z$ 与光子各自携带：

$$
\mathcal L_{\rm NC}\supset
\frac{g}{c_W}Z_\mu\sum_f\bar f\gamma^\mu
\left(g_L^f P_L+g_R^fP_R\right)f
+eA_\mu\sum_f Q_f\bar f\gamma^\mu f ,
$$

其中

$$
g_L^f=T_3^f-Q_f s_W^2,\qquad g_R^f=-Q_f s_W^2,
\qquad P_L=\frac{1-\gamma^5}{2},\ P_R=\frac{1+\gamma^5}{2}.
$$

对 $\nu$：$g_L=1/2,\ g_R=0$；对带电轻子 $e$：$g_L=-1/2+s_W^2,\ g_R=s_W^2$；对夸克 $u$：$g_L=1/2-(2/3)s_W^2,\ g_R=-(2/3)s_W^2$；$d$：$g_L=-1/2+(1/3)s_W^2,\ g_R=(1/3)s_W^2$。$g_L\neq g_R$ 表明 $Z$ 交换也破坏宇称（弱中性流）；LEP 与 SLC 通过极化 $e^+e^-$ 散射测量左右不对称性 $A_f$ 精确确定 $s_W^2$。中性流在味基下对角，无树图 FCNC；CKM 只出现在带电流，这是 GIM 机制的规范理论基础。1973 年 Gargamelle 气泡室首次观测到中微子中性流反应，成为电弱统一理论的关键证据；1983 年 UA1/UA2 在 CERN $Sp\bar pS$ 发现 $W^\pm,Z$，1984 年获得 Nobel 奖（Rubia、van der Meer）与 1979 年的理论 Nobel 形成链条。

### 5. Higgs 耦合与“为什么需要 Higgs”

若没有 Higgs，带质量 $W,Z$ 的规范理论中 longitudinally polarized 的 $W_LW_L$ 散射振幅随能量增长（$\propto E^2/(v^2)$），在 TeV 以上会破坏微扰幺正性，最终需强耦合新物理。 Higgs 的 $s$-channel 与 $t$-channel 交换会抵消这一增长。更具体地，在树图级，$W_LW_L\to W_LW_L$ 的高能振幅中 $E^2$ 项在无 Higgs 时不为零；一个约 $125\,\mathrm{GeV}$ 的 Higgs 恰好把最危险的 $E^2$ 项消掉，使振幅保持有界。这就是 Higgs 机制在动力学上“必需”的理由之一：不仅是给质量，而且保证弱作用在大约 $1\,\mathrm{TeV}$ 以上是可微扰计算的（有效场论意义上的幺正化）。实验上在 2012 年发现 Higgs 之前的精密拟合就已偏好轻 Higgs（$\lesssim 150\,\mathrm{GeV}$，受间接数据），与随后 discovery 一致。

Higgs 与规范玻色子的树图耦合完全由质量确定：

$$
\mathcal L_{hVV}\supset \frac{h}{v}\left(2M_W^2W^+_\mu W^{-\mu}+M_Z^2Z_\mu Z^\mu\right),
$$

与费米子耦合 $y_f=m_f/v$（同味、标量流）。因此 Higgs 的衰变宽度与产生截面在给定 $m_h$ 后由已知参数确定，而非任意；2012 后 LHC 测得的 $h\to\gamma\gamma,ZZ^*,WW^*,b\bar b,\tau\tau$ 等信号强度总体与标准模型相符，是检验 Higgs 是否为“标准模型 Higgs”的关键。注意 $h\gamma\gamma$ 与 $hgg$ 没有树图耦合（光子与胶子无直接质量），由顶夸克/ $W$ 圈（$gg$ 另加底夸克）产生，因此对额外重粒子敏感。

### 6. 规范自相互作用与精密检验

$SU(2)_L$ 的非阿贝尔性预言规范玻色子自相互作用：三玻色子顶点 $WW\gamma$、$WWZ$，四玻色子顶点 $WW\gamma\gamma$、$WWZZ$、$WWZ\gamma$。中性三规范顶点 $Z\gamma\gamma$、$ZZ\gamma$、$ZZZ$ 在树图级不存在（$ZZZ$ 由 $SU(2)$ 的 $f^{abc}$ 与 $Z$ 的 $W^3$ 分量给出？需注意：$Z$ 与 $A$ 是 $W^3,B$ 的混合，$ZZZ$ 含 $W^3W^3W^3$ 项吗？非阿贝尔三项顶点是 $f^{abc}W^aW^bW^c$，对 $SU(2)$ 全反对称，两个相同 $W^3$ 的组合为零；$ZZZ$ 与 $Z\gamma\gamma$ 树图为零。$WWZ$ 和 $WW\gamma$ 非零）。反常中性三重规范耦合（aTGC）在 smEFT 中是维度 6 算符，LHC 与 LEP 给出限制，未发现偏差。精密检验的关键量包括：$Z$ 极点截面与不对称性、$M_W$、$M_Z$、$G_F$、有效 $\sin^2\theta_W$、顶夸克与 Higgs 质量；它们限制了 $S,T,U$ 等斜参数与新物理能标。$\rho$ 参数在树图对任意个数 Higgs 双态的值为 $\rho=M_W^2/(M_Z^2c_W^2)=\sum_i[T_i(T_i+1)-Y_i^2]v_i^2/\sum_i2Y_i^2v_i^2$；对仅一个 $T=1/2,Y=\pm1/2$ 双态的 SM，$\rho=1$。实验 $\rho\simeq1.000$ 量级；此式说明了为什么 Higgs 表示必须是双态（而非更大表示或额外双态），以及“custodial symmetry”如何保护 $\rho$ 接近 1。 

电弱精密拟合（LEP/SLC 的 $Z$ 极点数据 + $m_t$ + $m_h$）预言 $M_W$ 约为 $80.36\,\mathrm{GeV}$；直接测量的 $M_W$ 与这一预言的符合曾是 SM 的重要成功。近年 CDF II（2022）给出的 $M_W$ 较高，与 LEP 组合及 SM 拟合有张力；ATLAS 与 LHCb 的后续测量与 SM 一致，LHC 与 FCC-ee 将提高精度，以确认 $M_W$ 是否真的偏离。这类“张力”应谨慎对待：它可能来自实验系统误差、统计涨落，或新物理（如额外 Higgs 双态、修正 $T$ 参数）；目前不能作为新物理的确定证据，但它是电弱检验的前沿。

### 7. 局限与开放问题

电弱理论的最小版本不含中微子质量（需 Dirac 质量或 Majorana 有效算符，后者需高能新物理，见下节），不能解释 Higgs 质量为何远小于普朗克能标（等级问题：标量质量对 UV 截断二次敏感），也不含暗物质的候选。强 CP 问题（QCD $\theta$ 项）虽属强作用，但与电弱真空结构、轴子暗物质相关。电弱重子生成需要超出 CKM 的 CP 破坏，且标准模型电弱相变不是强一阶，这促成“轻子生成”等机制。电弱能标（$v$）与普朗克能标差 $10^{16}$ 量级，这个等级差异在 SM 中未被解释。Higgs 本身是否复合、是否存在更基本的标量（如超对称伙伴、额外 Higgs）是 LHC 与新物理研究的核心。所有这些都提示：电弱理论是成功的**有效场论**，在 $v$ 附近的精确检验中表现出色，但不应被当作终极理论。

## 关键推导与直觉

### 用 Higgs 动能项读出质量

把 $H=(0,(v+h)/\sqrt2)$ 代入 $D_\mu H$；用 $W^\pm=(W^1\mp iW^2)/\sqrt2$ 重写，得到

$$
(D_\mu H)^\dagger D^\mu H\supset
\frac{g^2v^2}{8}\left[(W^1)^2+(W^2)^2\right]
+\frac{v^2}{8}(\partial_\mu h)^2
+\frac{v^2(g^2+g'^2)}{8}Z^2 .
$$

第一项中 $W^1W^1+W^2W^2=2W^+W^-$，故 $M_W^2=g^2v^2/4$；$Z$ 的质量项由 $(gW^3-g'B)^2$ 的混合矩阵得到；无质量组合 $A$ 的系数为零。注意 $h$ 的动能项有 $v^2/8(\partial h)^2$，重新归一化 $h$ 的场可得标准动能；这说明 $h$ 不是 Goldstone，而是径向激发。这些系数全部由 $g,g',v$ 给出，没有新参数，是电弱理论最有预言力的部分。

### 为什么 $G_F$ 与 $v$ 是同一个标度

在低能 $E\ll M_W$ 时，把 $W$ 积分掉：带电流的有效四费米子振幅来自 $W$ 交换。对 μ 衰变 $(\bar\nu_\mu\gamma^\mu P_L\mu)(\bar e\gamma_\mu P_L\nu_e)$ 的系数为

$$
\mathcal L_{\rm eff}=-\frac{4G_F}{\sqrt2}
(\bar\nu_\mu\gamma^\mu P_L\mu)(\bar e\gamma_\mu P_L\nu_e).
$$

而 $W$ 交换给 $-\frac{g^2}{2M_W^2}(...)$（耦合 $g/\sqrt2$ 的平方乘 $1/M_W^2$）。同系数比较得 $G_F/\sqrt2=g^2/(8M_W^2)=1/(2v^2)$。μ 子寿命（$G_F$ 的最精确来源之一）因此成为 Higgs 真空期望值的测量；这也解释了为什么弱作用在低能这么弱：不是 $g$ 小（$g\approx0.65$，比电磁耦合 $e\approx0.30$ 大），而是 $M_W$ 大，使得 $W$ 交换被 $1/M_W^2$ 压低。将 $W$ 换成光子，电磁交换只被 $1/q^2$ 压低、不被质量压低，所以低能电磁作用比弱作用“看起来”强得多；这与“电弱统一”没有矛盾，只是不同质量尺度下的表现。

### 中性流的左右不对称：Z 如何检验弱混合角

$Z$ 与费米子的耦合 $g_L=T_3-Qs_W^2$、$g_R=-Qs_W^2$。对正负电子对撞，$Z$ 交换的截面含 $(\lvert g_L\rvert^2+\lvert g_R\rvert^2)$ 与 $(g_L^2-g_R^2)$ 等项；用纵向极化的电子束（或测量末态不对称性）可以分离 $A_f$。LEP 测得的 $A_e,A_\mu,A_\tau,A_b,A_c$ 与 $s_W^2$ 的依赖关系在 SM 预言下高度一致，把 $s_W^2$ 确定到千分之几的精度，并把新物理贡献限制在 $S,T$ 参数的很小范围内。这种“精确测量中性流的耦合差”比直接测量 $M_W$ 更敏感于 Higgs 圈与顶夸克圈，是电弱检验的重要窗口。

## 常见误区

- 误区：电弱统一意味着 $g=g'$ 或 $e$ 与 $g$ 在某个能标相等。 → 正解：电弱统一指 $SU(2)_L\times U(1)_Y$ 是同一个规范结构；$g,g'$ 是不同的耦合，$e=gg'/\sqrt{g^2+g'^2}$。它们在大统一能标可能趋近，但那是 GUT 的假设，不是电弱统一的定义。
- 误区：Higgs 只给 W、Z 质量，与费米子无关。 → 正解：Higgs 破缺电弱对称性后，Yukawa 耦合给出费米子质量；$h$ 与规范玻色子、费米子的耦合均由质量决定。没有 Higgs 机制，带质量的 $W$ 也无法在可重整化理论中一致存在。
- 误区：光子的无质量由 $U(1)_Y$ 的 $B$ 场保证。 → 正解：光子是 $W^3$ 与 $B$ 的组合 $A=s_W W^3+c_W B$；它的无质量来自破缺后剩余 $U(1)_{\rm em}$ 对应的 $Q=T_3+Y$ 未被破坏，而不是 $B$ 本身的 $U(1)_Y$ 完整守恒。
- 误区：$M_W/M_Z=\cos\theta_W$ 对所有定义都精确成立。 → 正解：只树图级成立；圈图修正使其变成 $M_W^2/(M_Z^2c_W^2)=\rho$，而 $\rho$ 与顶夸克、Higgs 质量及新物理有关。比较时还要区分在壳与 $\overline{\mathrm{MS}}$ 方案。
- 误区：弱作用比电磁作用弱是因为耦合常数 $g$ 更小。 → 正解：$g\approx0.65>e\approx0.30$；低能弱作用弱是因为 $W,Z$ 质量大导致的传播子压制 $Q^2/M_W^2$。到 $E\sim M_W$ 时两者强度可比。
- 误区：$Z$ 交换是纯轴矢量或纯矢量，所以电弱中性流不破坏宇称。 → 正解：$Z$ 有矢量与轴矢量两种耦合；$g_L\neq g_R$ 使中性流破坏宇称。只有光子是纯矢量。LEP/SLC 的极化不对称性正是这一点的精确检验。
- 误区：中性流中夸克可以树图换味（如 $b\to sZ$）。 → 正解：$Z$ 耦合在味基对角，FCNC 只出现在圈图并被 GIM 压低；带电流 $W$ 才有 CKM 混合。
- 误区：Higgs 的耦合可以任意调整，所以“发现 Higgs”没有预言力。 → 正解：Higgs 与 $W,Z$ 的耦合被 $g$ 与 $v$ 完全固定，与费米子由 $m_f/v$ 固定；已测信号的总体与 SM 相符，这本身就是检验。额外 Higgs 会改变耦合关系，可在精密测量中显现。

## 自查问题

1. 写出 $W^\pm,Z,A$ 的混合公式，并从 Higgs 动能项推出 $M_W,M_Z$ 与 $e=g s_W$。
2. 由 $G_F$ 推导 $v$，并解释为何低能弱作用远弱于电磁作用。
3. 写出 $Z$ 与中微子、电子的耦合 $g_L,g_R$，说明哪些观测可以测出 $\sin^2\theta_W$。
4. 说明 $\rho$ 参数的定义与树图值；它为什么对 Higgs 表示敏感？
5. 为什么需要 Higgs 才能保持 $W_LW_L$ 散射的微扰幺正性？请给出能标估计。
6. 列出电弱理论成功检验与至少三个未解决问题。

（答案与解析见对应习题：`physics/particle-physics/electroweak#1` 等。）
