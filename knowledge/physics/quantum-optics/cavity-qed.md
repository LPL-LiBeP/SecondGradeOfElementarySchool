---
id: physics/quantum-optics/cavity-qed
title: 腔量子电动力学
subject: physics
course: 量子光学
courseSlug: quantum-optics
order: 3
difficulty: 5
prerequisites: [physics/quantum-optics/quantized-field]
related: []
tags: [腔QED, Jaynes-Cummings, 强耦合, 光子阻塞]
---

# 腔量子电动力学

## 定位

自由空间中原子与连续模式耦合，辐射会迅速被不可逆地耗散掉。若把电磁场限制在高品质因子、小体积的谐振腔中，单光子耦合 $g$ 可与腔衰减 $\kappa$、原子衰减 $\gamma$ 相比，系统进入强耦合；此时“激发在原子与腔内场之间来回交换”是相干的薛定谔动力学，而不是简单的自发辐射。腔 QED 是研究光–物质相互作用可逆性、光子数分辨、单光子发射与量子逻辑的理想平台，也是电路 QED 和离子、超导、半导体量子点等固态平台相互衔接的通用理论框架。

## 知识清单

- 单模腔场与二能级原子的电偶极哈密顿量、旋转波近似
- Jaynes–Cummings 模型、激发数守恒与缀饰态
- 真空 Rabi 分裂与光子数依赖的 $\sqrt{n+1}$ 能级结构
- 强耦合判据、协同参数 $C$、Purcell 增强与有效微腔近似
- 色散区的交流 Stark 位移、腔频移与量子非破坏读取
- 光子阻塞：常规（Kerr 非谐性）与非常规（JCM 非谐性）机制
- 系统的耗散、单光子源品质因子与输出场收集

## 核心内容

### 1. 模型、近似与作用量

考虑一个只支持单一相关腔模的二能级原子（基态 $|g\rangle$、激发态 $|e\rangle$、跃迁频率 $\omega_a$），腔模频率 $\omega_c$、光子数衰减率 $\kappa$，原子自发辐射到腔以外模式的速率 $\gamma$。在电偶极近似与旋转波近似（RWA）下，

$$
H_{\rm JC}/\hbar=\omega_c a^\dagger a+\frac{\omega_a}{2}\sigma_z
+g(\sigma_+a+\sigma_-a^\dagger).
$$

这里 $a|n\rangle=\sqrt n|n-1\rangle$，$\sigma_+=|e\rangle\langle g|$。通常已把原子基态能量设为零，写出 $\sigma_z=|e\rangle\langle e|-|g\rangle\langle g|$ 时需相应加常数 $\hbar\omega_a/2$；两式只差一个与态无关的零点平移。RWA 只保留 $|e,n\rangle\leftrightarrow|g,n+1\rangle$ 的共振交换：在相互作用绘景中 $\sigma_+a$ 以 $e^{i\Delta t}$ 振荡、$\sigma_+a^\dagger$ 以 $e^{i(\omega_a+\omega_c)t}$ 振荡，后者的相位不积累，因此在 $|g|\ll \omega_a+\omega_c$ 时被平均掉。这是弱到中等耦合下的近似，不是严格定理；当 $g$ 与 $\omega$ 可比时，虚过程与多光子效应不可忽略，需要保留反向旋转项甚至整个偶极哈密顿量。

在弱驱动下，原子的上能级自发辐射由 Fermi 黄金规则给出；把真空场当作零温、白噪声电磁浴、取 Markov 近似，得到 Lindblad 衰减项 $\gamma\mathcal D[\sigma_-]$ 与腔光子泄漏 $\kappa\mathcal D[a]$。因此 $g$、$\kappa$、$\gamma$ 三个量级决定物理图像：$g\gg\kappa,\gamma$ 为强耦合，$g\ll\kappa$ 时腔模可绝热消去，原子的自发辐射被 Purcell 效应增强或抑制。

### 2. Jaynes–Cummings 能谱与缀饰态

固定总激发数 $N_{\rm ex}=a^\dagger a+|e\rangle\langle e|$ 时，$H_{\rm JC}$ 只耦合 $|e,n\rangle$ 与 $|g,n+1\rangle$。以这两个态为基，忽略共同零点能，矩阵为

$$
H_N=\hbar\begin{pmatrix}
\Delta & g\sqrt{n+1}\\
g\sqrt{n+1} & 0
\end{pmatrix},\qquad \Delta=\omega_a-\omega_c.
$$

本征值

$$
E_{n,\pm}/\hbar=\omega_c\left(n+\frac12\right)
+\frac{\Delta}{2}\pm\frac12\sqrt{\Delta^2+4g^2(n+1)}.
$$

共振 $\Delta=0$ 时 $E_{n,\pm}/\hbar=\omega_c(n+\tfrac12)\pm g\sqrt{n+1}$，相应的缀饰态（dressed states）为

$$
|n,+\rangle=\frac{|e,n\rangle+|g,n+1\rangle}{\sqrt2},\qquad
|n,-\rangle=\frac{|e,n\rangle-|g,n+1\rangle}{\sqrt2}.
$$

$g$ 是单光子 Rabi 频率，$n=0$ 时两个态的劈裂称为真空 Rabi 分裂，大小为 $2\hbar g$。它不需要外部光子：即使腔内只有真空，$|e,0\rangle$ 与 $|g,1\rangle$ 也可相干叠加；这正是前面“真空涨落导致自发辐射”在封闭可逆系统中的对应物。

JCM 的能谱不是谐性的：相邻梯级的间距随 $n$ 改变，因而不可能只用一个“腔光子”频率同时共振所有激发。强耦合下，首次看到的是真空 Rabi 双峰；每个峰又对应一个缀饰跃迁，当驱动功率提高时谱线分裂成由 $\sqrt{n+1}$ 决定的更多峰，直接证明腔内光子数的分立性。注意原子阶梯 $|e,n\rangle\leftrightarrow|g,n\rangle$ 和腔阶梯 $|e,n\rangle\leftrightarrow|e,n+1\rangle$ 的跃迁谱都受这一缀饰结构修正；不能把观测到的“单峰变双峰”仅解释为经典 AC Stark 分裂。

### 3. 强耦合、协同参数与 Purcell 效应

判断可逆性要比较相干交换速率和不可逆衰减。若取 $\kappa,\gamma$ 为光子数（布居）衰减率，则强耦合的常用条件是 $g\gg\kappa,\gamma$（严格边界还依赖两个衰减率和失谐；不同文献把 $\kappa,\gamma$ 定义为振幅衰减率或谱线半高宽时，不等式前会出现 2、4 等因子，必须统一约定）。通过增加腔的品质因子、减小有效模式体积提高 $g$，或提高腔的开放端口收集效率，可以有效进入强耦合。

弱耦合 $g\ll\kappa$ 且原子与腔模失谐 $\Delta=\omega_a-\omega_c$ 时，腔模可绝热消去，原子向腔光子通道的衰减速率约为

$$
\Gamma_{\rm P}=\frac{g^2\kappa}{\Delta^2+(\kappa/2)^2},
\qquad
\frac{\Gamma_{\rm P}}{\gamma_0}=\frac{4g^2}{\kappa\gamma_0}
\quad(\Delta=0),
$$

其中 $\gamma_0$ 是原子的自由空间衰减率。第二式给出增强倍数，也是微腔 Purcell 效应的一个形式；$\Delta$ 较大时速率按 $g^2\kappa/\Delta^2$ 下降。增强的本质不是“腔增加了真空能量”，而是特定频率、特定位置、特定偏振的场态密度被改变，使偶极矩阵元与场零点涨落的乘积变大。若原子不在模式波腹、偶极方向与场偏振正交，或腔共振远离原子跃迁，增强就会大打折扣。

协同参数常用 $C=g^2/(\kappa\gamma)$（若干定义写作 $4g^2/(\kappa\gamma)$，差异来自 $\kappa,\gamma$ 是振幅还是光子数衰减率）。$C\gg1$ 说明合作辐射过程强于单个耗散通道，是光与物质可逆耦合以及量子网络节点的核心指标。强耦合与“高 $Q$”并不等同：高品质因数但模式体积过大、原子位置不佳，仍可能只在弱耦合区。

### 4. 色散区、量子非破坏读取与光子阻塞

当 $|\Delta|\gg g\sqrt{n+1}$ 时，用二阶微扰/Schrieffer–Wolff 消去激发交换，得到色散哈密顿量

$$
H_{\rm disp}/\hbar\simeq
\left(\omega_c+\frac{g^2}{\Delta}\sigma_z\right)a^\dagger a
+\frac{\omega_a}{2}\sigma_z
+\frac{g^2}{\Delta}\sigma_z
\quad(\text{略去常数}).
$$

等价地，腔频移取决于原子处于 $|g\rangle$ 还是 $|e\rangle$：$\chi=g^2/\Delta$ 为色散位移。它使“腔透射峰的位置”携带原子状态信息；反过来，用腔的色散频移也可以量子非破坏地测量光子数，因为不同 $n$ 给出的频移为 $n\chi$。实验中常把量子比特编码在 $|g\rangle,|e\rangle$，通过探测弱腔场实现高保真度读取（qubit readout）；多光子腔态则可用依次的色散位移做光子数分辨。色散近似要求 $|\Delta|\gg g$，并且相干时间应长于测量所需时间；强驱动可能使量子比特被拉离计算空间，产生测量反作用。

在强耦合下，JCM 本身的非线性会让腔内光子不能随意增加。若从基态共振驱动单光子跃迁（频率对准第一缀饰劈裂），一个光子的场态$|e,0\rangle+|g,1\rangle$ 可被共振激发；要再加一个光子，需要跃迁到 $n=1$ 的能级，其共振频率相对第一梯级失谐约 $g(\sqrt2-1)$（取决于具体缀饰跃迁与驱动方式）。当 $g\gg\kappa$ 时这个失谐远大于线宽，双光子吸收被压制，单光子发射占优：这就是非常规光子阻塞（unconventional photon blockade）的 JCM 机制，常用于单光子源。另一种常规方式是让腔本身具有强 Kerr 非线性：相邻两光子能级差为 $U\gg\kappa$，单光子透明而双光子阻塞；破坏性量子干涉也可在弱非线性下诱发非常规阻塞。判定标准是输出强度关联 $g^{(2)}(0)\ll1$，且需在所需亮度下保持；单光子源同时要关注收集效率、纯度与不可区分性。

## 关键推导与直觉

### 用交换项解出缀饰态

在 $\Delta=0$、固定 $n$ 的子空间中，忽略公共能量后的矩阵为 $\hbar g\sqrt{n+1}\sigma_x$，其本征矢是 $\sigma_x$ 的 $\pm1$ 本征矢 $(1,\pm1)^T/\sqrt2$，本征值为 $\pm\hbar g\sqrt{n+1}$。$n=0$ 时“裸态”$|e,0\rangle$ 与 $|g,1\rangle$ 的简并被 $g$ 解除，两个缀饰态跃迁到基态的能量差即真空 Rabi 分裂 $2\hbar g$。这里 $\sqrt{n+1}$ 的增强来自玻色子的 $a^\dagger|n\rangle=\sqrt{n+1}|n+1\rangle$；它是受激辐射的量子起源，但真空 $n=0$ 仍保留 $\sqrt1$ 的耦合。

### 为什么失谐时色散位移是 $g^2/\Delta$

以 $|e,n\rangle$、$|g,n+1\rangle$ 为基，矩阵 $\begin{pmatrix}\Delta & g\sqrt{n+1}\\g\sqrt{n+1}&0\end{pmatrix}$ 在 $|\Delta|\gg g\sqrt{n+1}$ 下做二阶微扰：$|g,n+1\rangle$ 经交换作用获得能量修正 $-(g\sqrt{n+1})^2/\Delta$，其 $n$ 依赖是 $-g^2 n/\Delta$；$|e,n\rangle$ 也有对应修正。等价地由精确本征值展开

$$
\frac{\Delta}{2}\pm\frac12\sqrt{\Delta^2+4g^2(n+1)}
\simeq \frac{\Delta}{2}\pm\left(\frac{\Delta}{2}+\frac{g^2(n+1)}{\Delta}\right),
$$

其中“+”取 $\Delta>0$ 的 $|g\rangle$ 支，能量修正与第一式一致（具体整体平移取决于 $\Delta$ 符号）。由于位移正比于 $n$，色散耦合线性地探测腔光子数；又因原子态不同时位移符号相反，它同时实现量子比特读取。$1/\Delta$ 的压制解释了为什么要“大失谐、弱耦合测量”：必要信息获得的同时，减少真实激发交换与自发辐射。

### 单光子阻塞的能量图像

把缀饰跃迁频率标记为 $\omega_{n,\pm}$。相邻跃迁一般不等间距，因此一台单色激光若恰好共振 $|g,0\rangle\to|-,1\rangle$ 的跃迁，就只驱动一次吸收；第二吸收对应不同 $\sqrt2$ 因子，失谐 $\sim g$。条件 $g\gg\kappa$ 让失谐相对线宽足够大。若只把腔当作经典 Kerr 介质，则这个非谐性就是“一个光子占据腔后，第二个光子看到的折射率不同”，但 JCM 图像给出的是原子饱和/缀饰态跃迁的量子效应，两者在实验可观测性上可相互印证而不应混为一谈。

## 常见误区

- **误区：强耦合就是腔内光子数很多，场强很大。** → 正解：强耦合 $g\gg\kappa,\gamma$ 是每单光子耦合相对于耗散的比较，真空 Rabi 分裂发生在平均光子数 $n=0$ 附近；它可以在极弱驱动甚至无驱动下由真空场实现。
- **误区：RWA 后的 Jaynes–Cummings 模型对任意强耦合都严格成立。** → 正解：RWA 忽略反向旋转项，依赖 $g\ll\omega_a+\omega_c$；超强耦合中必须考虑反向旋转与多光子过程，不能把 JCM 当严格模型。
- **误区：只要有一个高品质因子腔，原子必然 Purcell 增强。** → 正解：还需空间重叠（波腹）、偏振/偶极取向匹配及频率共振；$g\propto\sqrt{\omega/(\epsilon_0V_{\rm eff})}$，$V_{\rm eff}$ 和 $Q$ 的乘积决定耦合强度。高 $Q$ 但体积大或失谐远，未必有效。
- **误区：色散区里原子–腔没有相互作用，所以谱线不移动。** → 正解：色散区只有虚激发，不交换真实光子，但有 AC Stark 位移和腔–原子互致频移，表现为 $g^2/\Delta$；可忽略的是布居转移，不是相互作用本身。
- **误区：单光子阻塞只要“非线性很强”就够，与腔衰减无关。** → 正解：非谐性失谐必须大于相关线宽，即需要 $g\gg\kappa$（或 Kerr $U\gg\kappa$）；若线宽更宽，两光子能级差被淹没，反聚束消失。还要区分常规（Kerr）与非常规（JCM/干涉）机制。
## 自查问题

1. 写出单模腔与二能级原子的 Jaynes–Cummings 哈密顿量，说明哪一项被 RWA 保留、哪一项被丢弃，以及 RWA 的适用条件。
2. 解出共振时固定激发数 $n$ 的子空间本征值，说明真空 Rabi 分裂为何是 $2\hbar g$、为何随光子数出现 $\sqrt{n+1}$。
3. 强耦合、协同参数 $C$ 与 Purcell 效应各自回答什么问题？为什么 $C$ 的定义可能相差因子 4？
4. 在 $|\Delta|\gg g$ 时推导腔频移或原子频移 $\propto g^2/\Delta$，并说明它如何用于量子非破坏读取。
5. 用缀饰态能级解释非常规光子阻塞；它与 Kerr 非线性的光子阻塞在物理机制上有什么不同？

（参考答案与解析见本节点习题 #1–#5。）
