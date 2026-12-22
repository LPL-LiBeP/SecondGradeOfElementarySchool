---
id: physics/condensed-matter-theory/magnetism-theory
title: 磁性理论
subject: physics
course: 凝聚态理论
courseSlug: condensed-matter-theory
order: 4
difficulty: 5
prerequisites: [physics/solid-state-physics/magnetism-superconductivity]
related: []
tags: [磁性, 铁磁, 反铁磁, 自旋波]
---

# 磁性理论

## 定位

磁性理论要把电子自旋与轨道、库仑交换、自旋–轨道耦合、晶格几何以及热/量子涨落放进同一个有效模型。本节点从磁矩和交换作用出发建立自旋哈密顿量，用平均场与 Landau 理论描述相变，用自旋波描述低能激发，再进入巡游磁性、阻挫与量子自旋液体。它承接电子气和元激发，也为超导配对及反铁磁涨落提供背景。

## 知识清单

- 磁矩来源：自旋、轨道、Hund 耦合、晶体场、$g$ 因子与 Zeeman 能
- 直接交换、超交换、双交换、RKKY 相互作用，以及各向异性与 DM 相互作用
- 铁磁/反铁磁/亚铁磁序参量、Curie–Weiss 定律与平均场 Landau 理论
- 自旋波、Bloch 定律、磁振子比热与 Mermin–Wagner 定理
- 巡游电子磁性、Stoner 判据、自旋密度波与自旋涨落
- 量子磁性：Haldane 能隙、阻挫、量子自旋液体
- 磁畴、退磁场与实验探测（磁化率、比热、中子散射、$\mu$SR、ARPES）

## 核心内容

### 1 磁矩与交换相互作用

电子磁矩为
$$
\boldsymbol\mu=-g\mu_B(\mathbf L+\mathbf S)/\hbar,\qquad
\mu_B=\frac{e\hbar}{2m_e}\approx0.927\times10^{-23}\,\mathrm{J/T}.
$$
自由电子的 $g\simeq2.0023$，常近似为 2。在晶体中轨道角动量常被配位场部分或完全淬灭；稀土 $4f$ 电子局域且轨道贡献较大，给出的磁矩和磁晶各向异性也较强。磁化率 $\chi=\partial M/\partial H$ 中，抗磁体 $\chi<0$，顺磁体 $\chi>0$，铁磁体在 $T<T_c$ 有自发磁化。局域磁矩的 Curie 项与费米面附近的 Pauli 项反映不同来源；$3d$ 金属 Fe、Co、Ni 的磁性带有明显巡游特征，稀土磁体则较接近局域自旋图像。

磁偶极能量约为
$$
E_{\rm dip}\sim\frac{\mu_0\mu_B^2}{4\pi a^3}\sim10^{-4}\,\mathrm{eV},
$$
远小于电子交换能（约 $0.1$–$1\,\mathrm{eV}$）。因此磁有序主要来自交换作用，偶极作用主要产生退磁能和弱各向异性；“磁体吸铁”不能只用偶极配对解释。

局域自旋的有效模型写成
$$
H=-\sum_{ij}J_{ij}\mathbf S_i\cdot\mathbf S_j
-D\sum_i(S_i^z)^2
+\sum_{ij}\mathbf D_{ij}\cdot(\mathbf S_i\times\mathbf S_j)
-g\mu_B\mathbf B\cdot\sum_i\mathbf S_i.
$$
$J_{ij}>0$ 为铁磁交换，$J_{ij}<0$ 为反铁磁交换；$D>0$ 使 $z$ 为易轴，$D<0$ 使 $xy$ 平面为易面；$\mathbf D_{ij}$ 是 DM 相互作用，需要自旋–轨道耦合且允许相应的对称性破缺，可使自旋倾斜或形成非共线结构。直接交换源于 Pauli 原理与库仑作用；Mott 绝缘体中两个半满轨道的超交换通常有利反铁磁，但正交轨道或不同填充可给铁磁（Goodenough–Kanamori 规则）。双交换出现在混合价锰氧化物中：巡游电子以动能换取向平行。金属中局域磁矩还可通过传导电子媒介，产生 RKKY 相互作用
$$
J_{\rm RKKY}(R)\propto\frac{\cos(2k_FR)}{(k_FR)^3}
\quad(\text{三维、长距离}),
$$
其符号随距离振荡。几何阻挫（三角、Kagome 格上的反铁磁）则使各键无法同时取最低能量，可能产生非共线序、宏观简并或量子自旋液体。

### 2 平均场、Curie–Weiss 与 Landau 理论

铁磁分子场近似用 $B_{\rm eff}=B+\lambda M$ 概括其他自旋的作用。顺磁与临界区的磁化由 Brillouin 函数给出：
$$
\frac{M}{M_s}=B_J\!\left(\frac{gJ\mu_B\lambda M}{k_BT}\right),\qquad
B_J(x)=\frac{2J+1}{2J}\coth\frac{(2J+1)x}{2J}
-\frac1{2J}\coth\frac{x}{2J}.
$$
小 $x$ 时 $B_J\simeq(J+1)x/(3J)$，得到 $\chi\simeq C/(T-\Theta_C)$，$\Theta_C=g^2\mu_B^2J(J+1)\lambda/(3k_B)$。铁磁居里点 $\Theta_C=T_c>0$；反铁磁的分子场给出负的 $\Theta$，$T>T_N$ 时 $\chi\propto1/(T+\Theta_N)$（粉末平均、忽略各向异性）。低温铁磁有磁滞和剩磁，$M$ 不再与 $B$ 成线性关系。

更一般的 Landau 理论取磁化为序参量：
$$
f(M)=a(T-T_c)M^2+\frac b2M^4+\frac c3M^6-\mu_0HM.
$$
$H=0$、$T<T_c$ 时极小化得
$$
M\simeq\sqrt{\frac{a(T_c-T)}b}\propto(T_c-T)^{1/2},\qquad
\chi\propto|T-T_c|^{-1},\qquad
M(T_c)\propto H^{1/3}.
$$
平均场指数为 $\beta=1/2$、$\gamma=1$、$\delta=3$，比热只有有限跃变。三维 Heisenberg 铁磁的 $d=3<d_u=4$，临界区由涨落主导，实验指数偏离平均场（如 $\beta\approx0.36$）；Ginzburg 判据比较序参量涨落与平均场项，给出涨落不可忽略的区域。平均场在 $d\ge4$、长程相互作用或无限维极限更可靠。

沿易轴加磁场，反铁磁体可出现自旋翻转（spin-flop）：原先沿 $z$ 的两个子格转向近似垂直于场的方向，以各向异性能换取 Zeeman 能。这是序参量刚性、各向异性与磁场竞争的直接例子。

### 3 自旋波与低能激发

铁磁 Heisenberg 模型经 Holstein–Primakoff 近似给出
$$
\hbar\omega_{\mathbf q}=JSz(1-\gamma_{\mathbf q}),\qquad
\gamma_{\mathbf q}=\frac1z\sum_{\boldsymbol\delta}e^{i\mathbf q\cdot\boldsymbol\delta}.
$$
长波下 $\omega_{\mathbf q}\simeq Dq^2$。$q=0$ 模对应所有自旋同相转动，是无能隙 Goldstone 模；二次色散来自铁磁序参量的 Berry 相位动力学。反铁磁有两个反平行子格，线性自旋波给出两支简并的线性色散 $\hbar\omega_{\mathbf q}\propto|\mathbf q|$，同样是旋转对称性破缺的 Goldstone 模。单轴各向异性给磁振子开能隙；在各向同性模型中易面各向异性则会保留一个无能隙 Goldstone 模、打开另一个振幅方向的能隙。

磁振子热激发降低自发磁化：三维铁磁 $\Delta M\propto T^{3/2}$（Bloch 定律），三维反铁磁 $\Delta M\propto T^2$；对应的低温磁振子比热分别为 $T^{3/2}$、$T^3$。Mermin–Wagner 定理指出：短程、各向同性、连续对称性的二维 Heisenberg 模型在 $T>0$ 没有自发磁化，原因是低能磁振子的红外涨落破坏长程序。实际二维磁体因强易轴各向异性、长程偶极作用或其他非 Heisenberg 耦合才在有限温度有序，不能用各向同性模型否定该定理。

自旋的宏观动力学可由 Landau–Lifshitz–Gilbert 方程描述：
$$
\frac{d\mathbf M}{dt}=-\gamma\,\mathbf M\times\mathbf B_{\rm eff}
+\frac{\alpha\gamma}{M_s}\,\mathbf M\times\frac{d\mathbf M}{dt},
$$
第一项是进动，第二项是 Gilbert 阻尼。更微观的自旋波处理需要保留各向异性、DM 作用与阻尼；这些项也决定磁振子寿命和自旋输运。

### 4 巡游电子磁性：Stoner 与自旋密度波

过渡金属的 $3d$ 电子既有巡游性又有局域关联。Stoner 模型把 Coulomb 斥力化为有效交换场。设 $N(E_F)$ 是**每自旋、每体积**的态密度，$m=n_\uparrow-n_\downarrow$，则
$$
\chi_{\rm Stoner}=\frac{\chi_P}{1-UN(E_F)},\qquad
\chi_P=2\mu_B^2N(E_F).
$$
当 $UN(E_F)>1$ 时，均匀顺磁态失稳，出现自发自旋分裂；磁矩大小由交换能降低与动能增加的平衡决定。这解释了 Fe、Co、Ni 具有较大 $N(E_F)$ 和有效 $U$ 时易成为巡游铁磁，而 Cu 的 $N(E_F)$ 较低。Stoner 理论仍是平均场/RPA 级别：它不能准确给出 $T_c$ 和临界指数，真实 Fe 的磁矩和有效 $U$ 也带有能带重整化与自旋涨落效应；定量描述需 RPA、DMFT 或第一性原理加涨落修正。

反铁磁金属中，若 Fermi 面存在嵌套（$\varepsilon_{\mathbf k}\approx-\varepsilon_{\mathbf k+\mathbf Q}$）且相互作用足够强，自旋磁化率在有限 $\mathbf Q$ 处失稳，形成自旋密度波（SDW）：
$$
\mathbf m(\mathbf r)\propto\cos(\mathbf Q\cdot\mathbf r).
$$
Cr 等金属的 SDW 与嵌套有关。统一地看，
$$
\chi(\mathbf q,\omega)=\frac{\chi_0(\mathbf q,\omega)}{1-U\chi_0(\mathbf q,\omega)},
$$
$Q=0$ 的发散对应铁磁，有限 $Q$ 对应 SDW 或螺旋磁序。RKKY 是“局域磁矩—传导电子”的有效耦合，Stoner/SDW 是巡游电子整体的失稳，但二者都可通过自旋磁化率理解。

### 5 量子磁性、阻挫与自旋液体

一维 $S=1/2$ Heisenberg 反铁磁链的基态为单重态、无长程序；基本激发是自旋 $S=1/2$ 的 spinon，携带分数化自旋并成对出现，因而谱学上不是尖锐的 $S=1$ 磁振子峰，而是连续谱。Bethe ansatz 给出精确基态能量和自旋子色散。整数自旋链存在 Haldane 能隙（$S=1$ 链为代表），AKLT 模型是精确可解的价键固体例子，其基本激发有能隙；半整数自旋链无隙。

二维方形 $S=1/2$ Heisenberg 反铁磁在 $T=0$ 有 Néel 序，量子涨落降低磁矩，低能激发仍可用线性自旋波描述；有限温度则受 Mermin–Wagner 约束。三角、Kagome 阻挫磁体可形成 $120^\circ$ 非共线序、自旋玻璃或量子自旋液体。量子自旋液体（QSL）在 $T=0$ 没有磁长程序，具有分数化激发（如 spinon）与拓扑序；Kitaev 蜂窝模型是精确可解的 $\mathbb Z_2$ 自旋液体，其 Majorana 表示和任意子激发连接拓扑序与量子计算。真实候选材料如 RuCl$_3$ 还受非 Kitaev 耦合与各向异性影响，是否实现理想 QSL 仍有争议。不能把任何“低温磁无序”都称为 QSL：自旋玻璃、Griffiths 相、价键固体等也可能没有常规磁序，需磁化率、比热、中子散射、热导等多种探针综合判断。

### 6 磁畴、各向异性与实验

有限样品中退磁场 $H_d=-N_dM$ 使单畴态付出静磁能，形成磁畴和畴壁则可降低这部分能量，但畴壁本身有交换能与各向异性能。磁畴结构因此是能量竞争的结果，取决于尺寸、形状、各向异性与外场；畴壁内磁化方向连续变化，其宽度由交换与各向异性平衡决定。

磁晶、形状、表面/界面各向异性决定易轴、矫顽力与翻转势垒；交换偏置来自铁磁/反铁磁界面的交换耦合。自旋–轨道耦合与对称性还带来 DM 相互作用、非互易磁振子、磁振子霍尔效应以及无净磁化但有动量依赖自旋分裂的交替磁体（altermagnetism）等现象。

实验上，磁化率与磁滞回线给出相变、磁矩和各向异性；比热反映有序化与低能激发；中子衍射测磁结构，非弹性中子散射测自旋波；$\mu$SR 对局域场和自旋液体敏感；ARPES 在合适条件下测交换分裂和自旋织构。第一性原理计算常用 DFT+$U$、有效 Heisenberg 参数拟合或 DMFT，选择取决于电子是局域还是巡游。

## 关键推导与直觉

**（1）Curie–Weiss 与 Landau 指数。** 由 Brillouin 函数小量展开得 $M\simeq C\lambda M/T$，故 $T_c=C\lambda$；$T>T_c$ 时 $\chi=(T/C-\lambda)^{-1}=C/(T-T_c)$。在 Landau 自由能中，$H=0$ 时极小化 $a(T-T_c)M^2+(b/2)M^4$ 得 $M^2=a(T_c-T)/b$，于是 $\beta=1/2$、$\gamma=1$；$T=T_c$ 时 $bM^3=\mu_0H$，故 $\delta=3$。这些指数满足标度关系 $\beta(\delta-1)=\gamma$。平均场忽略了序参量的空间涨落；三维体系在 $T_c$ 附近涨落增强，所以真实临界指数与平均场不同。

**（2）铁磁 $q^2$ 与反铁磁 $q$。** 铁磁 Holstein–Primakoff 二次哈密顿量为
$$
H^{(2)}=JS\sum_{\mathbf q}z(1-\gamma_{\mathbf q})a_{\mathbf q}^\dagger a_{\mathbf q}.
$$
近邻格上 $1-\gamma_{\mathbf q}\propto q^2$。$q=0$ 是全体自旋同相旋转，势能不变；自旋动力学的 $\dot{\mathbf S}\propto\mathbf S\times\mathbf B$ 含一阶时间导数，序参量的 Berry 相位使低能作用量没有相对论型 $\omega^2$ 项，因而 $\omega\propto q^2$。反铁磁的两子格反平行，Berry 项在长波抵消，子格相对进动的有效作用量是相对论型，故 $\omega\propto q$；这直接导致 Bloch $T^{3/2}$ 与反铁磁 $T^2$ 的差别。

**（3）Stoner 判据的能量竞争。** 令极化 $m=n_\uparrow-n_\downarrow$。小 $m$ 时动能增加 $\Delta E_{\rm kin}\simeq m^2/[4N(E_F)]$，交换能降低 $\Delta E_U\simeq-Um^2/4$（交换能写成 $-U\sum n_\uparrow n_\downarrow$ 并代入 $n_\uparrow+n_\downarrow=n$）。总二次系数为 $\frac14[N(E_F)^{-1}-U]$；当 $UN(E_F)>1$ 时 $m=0$ 不再稳定，出现自发自旋分裂。等价地，RPA 自旋磁化率在 $UN(E_F)=1$ 处发散。这里 $N(E_F)$ 必须是每自旋态密度；写成每自旋的总数或忘记自旋因子会误判判据。真实材料中 $U$ 被屏蔽、$N(E_F)$ 随能量与温度变化并伴随自旋涨落，故该判据只是定性起点。

## 常见误区

- 误区：铁磁性由磁偶极作用产生。 → 正解：偶极能约 $\mu\mathrm{eV}$，交换能约 $0.1$–$1\,\mathrm{eV}$；磁有序主要来自交换，偶极作用主要贡献退磁能与各向异性。
- 误区：交换作用总是铁磁的。 → 正解：半满 Mott 绝缘体的超交换通常反铁磁，正交轨道等可给铁磁；RKKY 随 $k_FR$ 振荡而改变符号；DM 作用可使自旋倾斜。
- 误区：平均场临界指数适用于所有磁性体系。 → 正解：平均场只在 $d\ge d_u$、长程作用或无限维极限可靠；三维 Heisenberg 属于非平均场普适类。
- 误区：二维材料已有长程序，所以 Mermin–Wagner 定理错误。 → 正解：定理的假设是短程、各向同性、连续自旋对称性；真实二维磁体有易轴各向异性或长程作用，前提不成立。
- 误区：自旋液体就是冷却后的普通顺磁体。 → 正解：QSL 在 $T=0$ 仍无磁长程序，具有分数化激发与量子纠缠；普通顺磁体的无序来自热涨落，冷却后常有序或冻结。

## 自查问题

1. 为什么磁有序的主导作用是交换作用而非磁偶极作用？估算两种能量尺度，并说明超交换与 RKKY 的符号为何未必为铁磁。
2. 从 Brillouin 函数推导 Curie–Weiss 定律；写出 Landau 自由能并推导平均场指数，为什么三维 Heisenberg 的指数与平均场不同？
3. 铁磁与反铁磁自旋波为何分别 $\omega\propto q^2$、$\omega\propto q$？各向异性、热涨落与 Mermin–Wagner 定理如何影响低维磁序？
4. 推导 Stoner 判据 $UN(E_F)>1$，说明 $N(E_F)$ 的定义，并讨论该平均场判据的局限。
5. 用自旋磁化率统一描述铁磁、SDW 与 RKKY；量子自旋液体与自旋玻璃、普通顺磁体如何区分？

（答案与解析见 `physics/condensed-matter-theory/magnetism-theory#1` 至 `#5`。）
