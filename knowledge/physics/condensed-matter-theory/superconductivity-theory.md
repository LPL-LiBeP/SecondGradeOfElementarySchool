---
id: physics/condensed-matter-theory/superconductivity-theory
title: 超导理论
subject: physics
course: 凝聚态理论
courseSlug: condensed-matter-theory
order: 5
difficulty: 5
prerequisites: [physics/solid-state-physics/magnetism-superconductivity]
related: []
tags: [超导, BCS理论, 能隙, Ginzburg-Landau]
---

# 超导理论

## 定位

超导是带电费米子系统的宏观量子相干态：电荷 $2e$ 的 Cooper 对凝聚，给出零电阻、Meissner 效应、能隙、磁通量子化和 Josephson 效应。本节点以“配对—凝聚—相位刚度”为主线：先建立 London 和 Ginzburg–Landau（GL）唯象理论，再推 BCS 微观理论，最后讨论 BCS–BEC 渡越、非常规配对与材料前沿。它连接电子–声子耦合、磁性涨落、元激发，也是理解超流与冷原子费米气体的桥梁。

## 知识清单

- 超导基本现象：零电阻、Meissner 效应、临界场、能隙、磁通量子化
- London 方程、穿透深度与 GL 序参量、相干长度、第一/第二类超导体
- 磁通涡旋、Abrikosov 晶格、$H_{c1}$/$H_{c2}$ 与钉扎
- Cooper 不稳定性、BCS 能隙方程、$T_c$、凝聚能与准粒子谱
- Bogoliubov 准粒子、隧穿谱、比热跳变与相干峰
- Josephson 效应、Ambegaokar–Baratoff 关系与 SQUID
- Anderson–Higgs 机制、超流密度与相位模
- BCS–BEC 渡越、赝能隙与冷原子费米气体
- 非常规配对：d-wave、$s_\pm$、p-wave/手性、拓扑超导候选
- 配对机制：声子、自旋涨落、Kohn–Luttinger；铜氧化物、铁基、MgB$_2$、重费米子与氢化物

## 核心内容

### 1 宏观标志：不只是“电阻为零”

超导有两项独立电磁特征：**零电阻**（直流电阻率在 $T_c$ 以下消失，持续电流在实验时间尺度内不衰减）与 **Meissner–Ochsenfeld 效应**（恒定弱磁场被排出体内，$B=0$，仅穿透层保留磁场；是主动排斥，而非冻结原有磁通）。London 方程为
$$
\mathbf j_s=-\frac{n_s e^2}{m}\mathbf A,\qquad
\nabla\times\mathbf j_s=-\frac{n_s e^2}{m}\mathbf B,
$$
其中 $n_s$ 是超流电子浓度、$m$ 是电子质量（配对与有效质量约定随教材不同）。与 Maxwell 方程联立得 $B$ 按 $\lambda_L=\sqrt{m/(\mu_0n_se^2)}$ 指数衰减；穿透层中的屏蔽电流维持体内 $B=0$。超过临界场后，第一类超导体整体失超，第二类进入混合态。

磁通以磁通量子为单位：
$$
\Phi_0=\frac{h}{2e}\approx2.07\times10^{-15}\,\mathrm{Wb}.
$$
分母中的 $2e$ 来自 Cooper 对电荷；$h/e$ 是正常金属环的特征。零电阻本身不唯一证明超导：理想导体也可零电阻，但不会主动排磁；Meissner 效应、磁通量子化、宏观相干与能隙共同识别超导态。

低温 s-wave 超导体电子比热受能隙指数抑制，$C_{es}\propto e^{-\Delta/(k_BT)}$；在 $T_c$ 处出现比热跃变（弱耦合 BCS 为 $\Delta C/(\gamma T_c)\approx1.43$，$\gamma$ 是正常态 Sommerfeld 系数）。隧穿谱或 ARPES 显示费米能附近单粒子激发谱打开 $2\Delta$ 能隙，能隙反映配对振幅，而非单个电子能级。

### 2 London、GL 与类型 I/II

在临界温度附近，用复序参量 $\psi$（$|\psi|^2$ 与凝聚密度相关）写 GL 自由能：
$$
F=\int d^3r\left[
\alpha|\psi|^2+\frac{\beta}{2}|\psi|^4
+\frac1{2m^*}\left|\left(-i\hbar\nabla-2e\mathbf A\right)\psi\right|^2
+\frac{\mathbf B^2}{2\mu_0}\right],
\qquad
\alpha=a(T-T_c),\ \beta>0.
$$
零场均匀极小给出 $T<T_c$ 时 $|\psi|^2=-\alpha/\beta\propto T_c-T$，并定义
$$
\xi_{\rm GL}^2=\frac{\hbar^2}{2m^*|\alpha|},\qquad
\lambda_{\rm GL}^2=\frac{m^*}{\mu_0(q^*)^2|\psi|^2},\qquad
\kappa=\frac{\lambda}{\xi},\quad q^*=2e.
$$
$\xi$ 是序参量显著变化的空间尺度（相干长度），$\lambda$ 是磁穿透深度。$\kappa<1/\sqrt2$ 为第一类：磁场在热力学临界场以下完全排出，超过即整体失超；$\kappa>1/\sqrt2$ 为第二类：$H_{c1}<H<H_{c2}$ 时磁通以量子化涡旋进入，形成 Abrikosov 晶格。上临界场为
$$
H_{c2}=\frac{\Phi_0}{2\pi\xi^2}.
$$
涡旋核心（尺度约 $\xi$）为正常态，周围环绕超流，每个涡旋携带一个 $\Phi_0$。混合态中磁场部分穿透、局部仍有屏蔽，但宏观磁化不是完全抗磁，不能说第二类超导体“没有 Meissner 效应”。低于 $H_{c1}$ 时仍可完全排磁，但准确边界依赖退磁因子和几何。

超流电流密度由相位刚度和规范不变组合给出：
$$
\mathbf j_s\propto|\psi|^2\left(\nabla\theta-\frac{q^*}{\hbar}\mathbf A\right).
$$
将 $\psi=|\psi|e^{i\theta}$ 代入 GL 方程，沿闭合路径积分相位得相位绕数为 $2\pi n$；在厚样品深处 $\mathbf j_s\to0$ 时，磁通和 London 电流项一起构成通量子化：
$$
\oint\mathbf A\cdot d\mathbf l=n\Phi_0,\qquad n\in\mathbb Z.
$$
在有限穿透深度下应使用包含电流项的 London 通量；核心尺寸、穿透深度与样品几何决定了涡旋的详细结构。超流电流须钉扎在缺陷、第二相或人工微结构上，才能承受高临界电流；磁通流动会耗散，故“零电阻”只在电流低于临界电流且无磁通流动时成立。

### 3 BCS：Cooper 不稳定性与能隙方程

考虑费米面附近的电子对：若存在任意弱的净吸引、且配对满足相应时间反演/动量条件，总动量为零、相反自旋的一对电子可形成能量低于费米面的束缚态。Cooper 简化中，相对动量在壳层 $\hbar\omega_D$ 内，向不同 $\mathbf k$ 的散射矩阵元为 $-V<0$。对 s-wave 常数吸引，
$$
1=V\sum_{\mathbf k}\frac{1}{2\epsilon_{\mathbf k}-E},\qquad E<0.
$$
把求和换成费米面附近积分，出现 $\int d\xi/(2\xi+|E|)$ 的对数发散，因此任意小 $V>0$ 都给出配对；
$$
E_{\rm pair}=-2\hbar\omega_D e^{-2/[N(0)V]},\qquad
\Delta\equiv\frac{|E_{\rm pair}|}{2}=2\hbar\omega_D e^{-1/[N(0)V]}.
$$
这里 $N(0)$ 为**每自旋、每体积**费米面态密度，$\Delta$ 是半能隙，打破一个 Cooper 对需要 $2\Delta$。指数因子 $e^{-1/(NV)}$ 的来源是：仅壳层 $\hbar\omega_D$ 内的电子能参与相干叠加，而 $T_c\ll\omega_D$；临界温度因此对有效吸引强度极敏感，简单金属的 $T_c$ 通常较低。

BCS 约化平均场哈密顿量为
$$
H=\sum_{\mathbf k,\sigma}\xi_{\mathbf k}c_{\mathbf k\sigma}^\dagger c_{\mathbf k\sigma}
-V\sum_{\mathbf k,\mathbf k'}c_{\mathbf k\uparrow}^\dagger c_{-\mathbf k\downarrow}^\dagger
c_{-\mathbf k'\downarrow}c_{\mathbf k'\uparrow}.
$$
取实能隙 $\Delta=V\sum_{\mathbf k}\langle c_{-\mathbf k\downarrow}c_{\mathbf k\uparrow}\rangle$，对角化后
$$
E_{\mathbf k}=\sqrt{\xi_{\mathbf k}^2+\Delta^2},\qquad
u_{\mathbf k}^2=\frac12\left(1+\frac{\xi_{\mathbf k}}{E_{\mathbf k}}\right),\qquad
v_{\mathbf k}^2=\frac12\left(1-\frac{\xi_{\mathbf k}}{E_{\mathbf k}}\right).
$$
自洽能隙方程为
$$
\frac1{N(0)V}
=\int_{-\hbar\omega_D}^{\hbar\omega_D}\frac{d\xi}{2\sqrt{\xi^2+\Delta^2}}
\tanh\frac{\sqrt{\xi^2+\Delta^2}}{2k_BT}.
$$
$T=0$ 时 tanh 为 1；$T=T_c$ 时 $\Delta\to0$，线性化得
$$
k_BT_c\simeq1.13\,\hbar\omega_D\,e^{-1/[N(0)V]},\qquad
\frac{2\Delta(0)}{k_BT_c}\simeq3.52
\quad(\text{弱耦合 s-wave}).
$$
$T_c$ 正比于声子能标，给出同位素效应 $T_c\propto M^{-1/2}$；实际指数可偏离 $1/2$，特别在强耦合和非常规体系中。零温凝聚能（相对正常态）为
$$
E_{\rm cond}=-\frac12N(0)\Delta^2,\qquad
\frac{\Delta C}{\gamma T_c}=\frac{12}{7\zeta(3)}\approx1.43.
$$
超导态准粒子态密度为
$$
N_s(E)=N(0)\frac{|E|}{\sqrt{E^2-\Delta^2}}\quad(|E|>\Delta),
$$
能隙内为零，在 gap edge 有相干峰；STM/隧穿中实际谱形受展宽、各向异性与界面隧穿矩阵元影响。Bogoliubov 准粒子是电子–空穴线性叠加。常规弱耦合 Cooper 对的空间尺度 $\xi_0\sim\hbar v_F/(\pi\Delta)$ 远大于平均粒子间距，波函数高度重叠；超导是相位相干的凝聚态，不是稀薄的双原子分子气体。

声子机制来自电子–声子延迟吸引：离子响应慢于电子，有效相互作用在费米面附近为吸引， Coulomb 排斥因屏蔽与推迟而减弱（Coulomb 赝势 $\mu^*$）。故 Al 等简单金属可有很小的净吸引并成为 s-wave 超导。若配对通道为 d-wave 等，相互作用矩阵元有动量依赖，s-wave 指数公式和 $3.52$ 不能直接套用。

### 4 电动力学、Higgs 与 Josephson 效应

带电超导体的相位模与电磁规范场耦合，Goldstone 自由度被规范场吸收（Anderson–Higgs 机制）：规范场获得质量，Meissner 效应是磁通被排斥的宏观表现；中性超流中则保留线性、无隙的 Bogoliubov–Anderson 相位声子。超导体中的 Higgs 类振幅模大致位于 $2\Delta$ 附近，通常与粒子–空穴连续谱耦合而展宽；多带超导体中带间相对相位可形成有能隙的 Leggett 模。高温超导体中相位/密度模也可能与其它功能模杂化，需由谱学和模型共同判别。

两块超导体通过薄绝缘层耦合时，相位差 $\varphi=\theta_1-\theta_2$ 是低能自由度。GL 或隧穿计算给出 Josephson 关系：
$$
I=I_c\sin\varphi,\qquad
\frac{d\varphi}{dt}=\frac{2e}{\hbar}V,
\qquad
f=\frac{2eV}{h}\simeq483.6\,\mathrm{MHz/\mu V}.
$$
零电压下有直流临界超电流；恒定电压产生交流电流。弱耦合 BCS 隧道结满足 Ambegaokar–Baratoff 关系
$$
I_cR_n=\frac{\pi\Delta(T)}{2e}\tanh\frac{\Delta(T)}{2k_BT}
\overset{T=0}{\longrightarrow}\frac{\pi\Delta(0)}{2e},
$$
其中 $R_n$ 为正常态结电阻。DC SQUID 将两个并联 Josephson 结放在超导环中，利用相位干涉使临界电流随环内磁通以 $\Phi_0$ 为周期振荡，是极高灵敏度的磁通/磁场传感器。

### 5 BCS–BEC 渡越与强耦合

用单通道 s-wave 吸引从弱到强调节：弱吸引的 BCS 侧 $\Delta\ll E_F$，Cooper 对重叠严重；强吸引的 BEC 侧费米子先结合成紧束缚分子，再凝聚。Leggett 的 BCS–BEC 平均场理论给出化学势从 $E_F$ 连续降到负值（BEC 深侧 $\mu\simeq-E_b/2$，$E_b$ 为双原子分子束缚能），表明两端由连续渡越连接，并非两种毫不相干的现象。冷原子 $^6$Li/$^{40}$K 经 Feshbach 共振实现该渡越；幺正极限（散射长度发散）的配对尺度与粒子间距同量级，没有小参数，是强关联多体问题。

高温超导体，尤其欠掺杂铜氧化物，在 $T>T_c$ 的正常态可见**赝能隙**：费米能附近已有部分谱权重抑制或短程配对关联，但零电阻和宏观相干直到 $T_c$ 才出现。BCS 平均场中配对能标和相位相干能标同量级；强关联体系中二者可以分离，因此“有能隙”不等于“有超导”。赝能隙的微观起源尚无统一结论，短程配对、电荷/自旋序与 Mott 物理都是候选。

### 6 非常规配对、机制与材料

常规 BCS 的 s-wave 能隙无节点、自旋单态、保持时间反演。非常规超导体的典型例子有：

- **d-wave**：$\Delta_{\mathbf k}=\Delta_0(\cos k_x-\cos k_y)$，沿 $k_x=\pm k_y$ 有节点线，低能准粒子激发呈幂律，故低温比热 $\propto T^2$、穿透深度随 $T$ 线性/幂律变化。铜氧化物（如 La$_{2-x}$Sr$_x$CuO$_4$、YBa$_2$Cu$_3$O$_{7-\delta}$）的相位敏感实验与谱学支持 $d_{x^2-y^2}$ 配对。其机制常归于与反铁磁相关的自旋涨落：短程排斥抑制小动量转移配对，但在大动量转移通道可给有效吸引；完整理论仍是开放问题。
- **$s_\pm$**：铁基超导体多个费米面口袋上的能隙符号相反，可由自旋涨落介导。相位敏感测量和杂质散射可探测符号变化。
- **p-wave、手性与拓扑候选**：自旋三重态、节点或手性能隙；候选包括某些重费米子、Sr$_2$RuO$_4$（配对对称性仍有争议）、拓扑超导异质结/纳米线中的 Majorana 零模候选。能隙函数与低能边界/拓扑激发是研究前沿；“非常规”不等于“已经证明拓扑”。
- **多带与强耦合**：MgB$_2$ 的 $T_c\approx39\,\mathrm{K}$，是声子介导的多能隙 s-wave 超导，说明 BCS 机制可作用于多带；高压富氢化合物报告了 200 K 量级以上的 $T_c$，但所需压力极高，机制主要仍与电子–声子强耦合有关。

配对机制也不限于声子。纯排斥库仑气可通过屏蔽与高阶交换效应在非零角动量通道产生有效吸引——**Kohn–Luttinger 机制**，它不需要声子，但通常给出极低 $T_c$。自旋涨落是排斥型通道，d-wave 等非常规配对使电子避开有效排斥的小角度散射，从而获得有效吸引。铜氧化物的正常态从欠掺杂的赝能隙/奇异金属，演变到过掺杂的 Fermi 液体；反铁磁与超导相邻，尚无统一微观理论，但 d-wave 配对对称性已有大量实验支持。判别具体材料需综合能隙对称性、同位素效应、压力/掺杂演化、自旋共振、声子谱和输运性质；“$T_c$ 高”本身不能证明某种机制。

## 关键推导与直觉

**（1）BCS 能隙方程与 $2\Delta/k_BT_c$。** 准粒子能量 $E_k=\sqrt{\xi_k^2+\Delta^2}$，自洽条件
$$
\Delta=V\sum_{\mathbf k}\langle c_{-\mathbf k\downarrow}c_{\mathbf k\uparrow}\rangle
=V\sum_{\mathbf k}\frac{\Delta}{2E_k}\tanh\frac{E_k}{2k_BT}.
$$
关键步骤是反常平均 $\langle c_{-\mathbf k\downarrow}c_{\mathbf k\uparrow}\rangle\propto u_kv_k$，而 $2u_kv_k=\Delta/E_k$。把求和换成 $N(0)\int d\xi$ 得能隙方程。$T=0$ 的积分给 $\Delta(0)=2\hbar\omega_D e^{-1/(NV)}$；$T_c$ 处线性化积分给 $k_BT_c=1.13\hbar\omega_D e^{-1/(NV)}$，故比值 $3.52$。对角化后的线性化方程中，能量分母和热因子给出对数 $\ln(2e^\gamma\hbar\omega_D/\pi k_BT_c)$，其中 $\gamma$ 为 Euler 常数。直觉是：配对所需的对数相空间由 $\hbar\omega_D$ 截断，而温度以 $k_BT$ 抹平能隙边缘，两者平衡决定 $T_c$。

**（2）$H_{c2}$ 与 $\xi$ 的关系。** 第二类超导体的涡旋核心半径由 GL 相干长度决定：核心内序参量受抑，超出 $\xi$ 才恢复到体值。每个涡旋大致占面积 $\pi\xi^2$，磁通为 $\Phi_0$；当外场增大到涡旋核心重叠、序参量无法在空间上恢复时，超导失稳，GL 线性化给出
$$
H_{c2}=\frac{\Phi_0}{2\pi\xi^2}.
$$
短相干长度意味着可在更短尺度恢复序参量，因此可承受更高 $H_{c2}$；但高 $H_{c2}$ 的材料通常 $T_c$ 较低、载流子浓度或相干性受抑，实际应用需同时满足 $T_c$、$H_{c2}$、$J_c$ 与成本。

**（3）Josephson 电压–频率关系。** S–I–S 结中相位差 $\varphi$ 的自由能为 $E_J(1-\cos\varphi)$，电流 $I=I_c\sin\varphi$。电荷 $2e$ 的凝聚体在电压 $V$ 下相位按 $U(1)$ 变换演化，$\hbar\,d\varphi/dt=2eV$，故 $f=2eV/h$。若误用单电子电荷 $e$，频率会差两倍；“$2e$”是 Cooper 对电荷的直接检验。DC SQUID 则利用 $\varphi$ 受环路磁通调制，使临界电流呈 $\Phi_0$ 周期振荡。

## 常见误区

- 误区：零电阻就是超导。 → 正解：理想导体也可零电阻，但没有 Meissner 排斥、磁通量子化和能隙；超导是宏观量子相干态，需综合判据。
- 误区：Meissner 效应就是“磁通冻结在导体内”。 → 正解：Meissner 是主动排磁；理想导体只是保持原有磁通。第二类超导体在 $H_{c1}<H<H_{c2}$ 中磁通以涡旋部分穿透，仍是超导混合态。
- 误区：Cooper 对是紧束缚双原子分子。 → 正解：常规弱耦合 BCS 中配对尺度远大于粒子间距，大量对重叠；BCS 与 BEC 是同一渡越的两端，不是两种粒子。
- 误区：$2\Delta/k_BT_c=3.52$ 对所有超导体成立。 → 正解：这是弱耦合、单带、s-wave BCS 的结果；强耦合、多带、d-wave、p-wave 有不同能隙结构和比值。
- 误区：高温超导的 $T_c$ 就是配对能标，赝能隙与超导无关。 → 正解：欠掺杂铜氧化物中赝能隙能标高于 $T_c$，可能关联短程配对或其它序；$T_c$ 还受相位刚度与超流密度限制，微观机制仍有争议。

## 自查问题

1. 区分零电阻与超导，说明 Meissner 效应、磁通量子化 $\Phi_0=h/2e$ 与能隙各证明了什么。
2. 从 GL 自由能定义 $\xi$、$\lambda$ 与 $\kappa$，说明第一/第二类超导体差别；为何 $H_{c2}=\Phi_0/(2\pi\xi^2)$？
3. 从 Cooper 问题和 BCS 平均场推导 $T=0$ 能隙方程，解释 $e^{-1/(NV)}$ 的来源，以及 $2\Delta/k_BT_c=3.52$ 依赖哪些假设。
4. 解释 BCS 准粒子态密度、隧穿谱与低温比热；d-wave 节点如何改变低温行为？为什么说超导是宏观相位相干？
5. 写出 BCS–BEC 渡越中化学势与配对尺度的变化；解释赝能隙、非常规配对和 Kohn–Luttinger 机制，并说明材料判别需要哪些实验证据。

（答案与解析见 `physics/condensed-matter-theory/superconductivity-theory#1` 至 `#5`。）
