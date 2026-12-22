---
id: physics/condensed-matter-theory/collective-excitations
title: 元激发与集体模式
subject: physics
course: 凝聚态理论
courseSlug: condensed-matter-theory
order: 3
difficulty: 5
prerequisites: [physics/solid-state-physics/lattice-vibrations]
related: []
tags: [元激发, 声子, 等离激元, 集体模式]
---

# 元激发与集体模式

## 定位

单电子图像描述费米面附近的准粒子；但存在相互作用或连续对称性自发破缺时，大量自由度会相干运动，形成声子、等离激元、磁振子等**集体模式**。本节点从谐波展开、对称性和线性响应函数出发，统一理解这些近似稳定的玻色型元激发：它们如何获得色散、何时无能隙、如何衰减与探测。这是电子气 RPA、磁性、超导和多体响应函数的共同桥梁。

## 知识清单

- 谐波展开、简正模量子化与响应函数极点；准粒子与元激发的区别
- 声子：声学/光学支、Debye 比热、非谐性、Kohn 异常
- 等离激元：RPA、三维与二维色散、Landau 阻尼
- 磁振子：Heisenberg 模型、Holstein–Primakoff、铁磁/反铁磁、Mermin–Wagner 定理
- 激子、极化激元、极化子
- 超流氦的声子–旋子谱、Bogoliubov 声子与 Landau 临界速度
- 自发对称破缺、Goldstone 模、Higgs/振幅模、Anderson–Higgs 机制与 Leggett 模
- 元激发的寿命、衰变通道及中子、光学、EELS、ARPES 等探测手段

## 核心内容

### 1 谐波展开与元激发

若低能自由度可写作偏离平衡的坐标 $q_i$，在基态附近展开作用量并保留二次项：
$$
H\simeq E_0+\sum_{\mathbf q}\left[\frac{\Pi_{\mathbf q}\Pi_{-\mathbf q}}{2M}
+\frac12M\omega_{\mathbf q}^2q_{\mathbf q}q_{-\mathbf q}\right]
=E_0+\sum_{\mathbf q}\hbar\omega_{\mathbf q}\left(b_{\mathbf q}^\dagger b_{\mathbf q}+\frac12\right).
$$
二次型给出独立的简正模；量子化后每个模的能量量子称为元激发。高阶项让模之间散射，所以元激发通常不是严格本征态，而是响应函数中一个有限寿命的极点。线性响应 $\chi_{AB}(\mathbf q,\omega)$ 的极点给出激发能量和阻尼；谱函数 $A=-\frac1\pi\operatorname{Im}G^R$ 则区分相干准粒子峰与连续谱。连续对称性自发破缺时，序参量的相位方向给出无能隙的 Goldstone 模；振幅方向一般是有能隙的 Higgs 类模。若模与规范场耦合，Goldstone 自由度可被规范场吸收，即 Anderson–Higgs 机制。

### 2 声子

一维单原子链（格距 $a$、力常数 $K$、质量 $m$）满足 $m\ddot u_n=K(u_{n+1}+u_{n-1}-2u_n)$，设 $u_n\propto e^{i(qna-\omega t)}$：
$$
\omega(q)=2\sqrt{\frac Km}\left|\sin\frac{qa}{2}\right|,
\qquad q\to0:\ \omega\simeq v_s|q|,\quad v_s=a\sqrt{\frac Km}.
$$
线性色散来自连续平移对称性：长波时相邻原子位移差小，形变能 $\propto(\partial_xu)^2$。三维每个原胞有 $r$ 个原子时，有 3 支声学支和 $3r-3$ 支光学支；光学支在 $q\to0$ 可有有限频率。低温比热由声学声子主导，Debye 模型给出
$$
C_V\simeq Nk_B\frac{12\pi^4}{5}\left(\frac{T}{\Theta_D}\right)^3
\quad(T\ll\Theta_D),\qquad T\gg\Theta_D:\ C_V\to3Nk_B.
$$
非谐性带来热膨胀、有限声子寿命和热导。电子–声子耦合可使声子软化；在 $q\approx2k_F$ 处的 Kohn 异常以及一维 Peierls 不稳定性，都是声子与费米面几何耦合的结果。

### 3 等离激元

均匀电子气相对正电荷背景的纵向位移产生回复电场，长波下所有电子近似同相运动。流体方程或 RPA 的 $\varepsilon_L(q,\omega)=0$ 给出
$$
\omega_p^2=\frac{ne^2}{\varepsilon_0m}\quad(\mathrm{SI}),\qquad
\omega_p^2=\frac{4\pi ne^2}{m}\quad(\mathrm{Gaussian}),
$$
以及小 $q$ 修正 $\omega^2\simeq\omega_p^2+\frac35v_F^2q^2$。$\omega_p$ 与 $q$ 无关，是因为长波回复力由集体电荷密度决定，而不是单个电子的惯性。二维电子气的裸库仑作用 $v_q=2\pi e^2/q$ 使长波等离激元 $\omega\propto\sqrt q$；放到栅极后短程屏蔽可把它变为声学型 $\propto q$。等离激元位于单粒子–空穴连续谱之外时尖锐，进入连续谱后可通过 Landau 阻尼衰变；EELS 和光学谱可探测它。

### 4 磁振子

对铁磁 Heisenberg 模型 $H=-J\sum_{\langle ij\rangle}\mathbf S_i\cdot\mathbf S_j$（$J>0$），取全极化基态，并用 Holstein–Primakoff 近似
$$
S_i^z=S-a_i^\dagger a_i,\qquad S_i^+\simeq\sqrt{2S}\,a_i,\qquad S_i^-\simeq\sqrt{2S}\,a_i^\dagger .
$$
保留二次项并傅里叶变换，得到
$$
H\simeq E_0+\sum_{\mathbf q}\hbar\omega_{\mathbf q}b_{\mathbf q}^\dagger b_{\mathbf q},\qquad
\hbar\omega_{\mathbf q}=JSz(1-\gamma_{\mathbf q}),\quad
\gamma_{\mathbf q}=\frac1z\sum_{\boldsymbol\delta}e^{i\mathbf q\cdot\boldsymbol\delta}.
$$
近邻超立方格上 $\gamma_{\mathbf q}\simeq1-q^2/(2d)$，故 $\hbar\omega_{\mathbf q}\simeq Dq^2$：铁磁磁振子有**二次**色散，却仍是无能隙的 Goldstone 模，原因是铁磁序参量的动力学含 Berry 相位的一阶时间导数。反铁磁体的两子格反平行，线性自旋波给出两支简并的线性色散 $\omega\propto q$。各向异性使 $q=0$ 能隙打开；低温磁振子比热为铁磁 $T^{3/2}$、反铁磁 $T^2$。短程各向同性二维 Heisenberg 磁体在 $T>0$ 没有自发长程序（Mermin–Wagner）；实际二维磁体能有序，通常是因为磁各向异性把连续对称性降低为离散对称性。

### 5 激子、极化激元与极化子

**激子**是半导体或绝缘体中受屏蔽 Coulomb 吸引束缚的电子–空穴对。Wannier–Mott 激子的半径远大于晶格常数，其三维基态结合能（Gaussian 单位）为
$$
E_{\rm exc}=-\frac{\mu e^4}{2\hbar^2\epsilon^2},\qquad E_n=\frac{E_{\rm exc}}{n^2},
$$
其中 $\mu$ 是约化质量，$\epsilon$ 是介电常数。Frenkel 激子则局域在一个原胞附近，结合能更大。激子可在带隙以下产生吸收峰；密度升高时屏蔽增强，可出现激子解离的 Mott 转变。

**极化激元**是光与物质激发强耦合的杂化本征模。两模近似
$$
H/\hbar=\omega_c a^\dagger a+\omega_x b^\dagger b+g(a^\dagger b+ab^\dagger),
\qquad
\omega_\pm=\frac{\omega_c+\omega_x}{2}\pm\sqrt{g^2+\left(\frac{\omega_c-\omega_x}{2}\right)^2},
$$
共振时出现 Rabi 劈裂 $2g$。微腔中的激子–光子极化激元既是光也是物质激发，非线性与色散使其可发生玻色凝聚；离子晶体中光子–光学声子耦合形成声子极化激元。

**极化子**则是电子/空穴拖带极性晶格畸变形成的准粒子。弱耦合时修饰增加有效质量（大极化子），强耦合时电子可局域在格点附近（小极化子），输运变为跳跃，并可能与双极化子、Mott 绝缘相等现象相连。它与激子的区别在于：激子是电子–空穴束缚对，极化子涉及背景晶格。

### 6 超流氦、Goldstone 与 Higgs

液 $^4$He 的低能激发谱可用中子散射测量：小动量处是声子型 $\epsilon\simeq cp$，有限动量处有旋子极小 $\Delta$，参数化为
$$
\epsilon(p)\simeq\Delta+\frac{(p-p_0)^2}{2\mu_r}.
$$
旋子不是单个氦原子，而是强关联玻色液体的集体密度激发。Landau 超流判据：若 $v<\min_p\epsilon(p)/p$，则产生准粒子在能量上不利，超流无耗散；液氦的临界速度由旋子极小附近的谱决定。弱相互作用 BEC 的 Bogoliubov 谱为
$$
\epsilon(p)=\sqrt{\frac{p^2}{2m}\left(\frac{p^2}{2m}+2gn\right)},
$$
小 $p$ 线性（声速 $c=\sqrt{gn/m}$），大 $p$ 趋于自由粒子；理想接触相互作用没有旋子，长程或特殊相互作用才可能产生旋子极小。

带电超导体中，序参量相位模与电磁规范场耦合，不再作为独立无隙模存在：规范场获得质量（Meissner 效应），相关电荷密度振荡表现为有能隙的等离激元；中性超流中相位模则是 Bogoliubov–Anderson 声子。振幅涨落构成 Higgs 类模，能量大致在 $2\Delta$ 附近，通常与粒子–空穴连续谱耦合而变宽；多带超导体中带间相对相位还可形成有能隙的 Leggett 模。

### 7 寿命与探测

元激发只有在末态相空间允许时才会衰变。声子因非谐性可分裂或散射；磁振子可衰变为多磁振子或磁振子–电子对；等离激元可进入电子–空穴连续谱；激子可离化或与声子散射。有限寿命表现为响应函数复极点 $\omega_{\rm pole}=\omega_0-i\gamma/2$，谱线半宽给出 $\gamma$。中子散射适合动量分辨的声子、磁振子；光学/Raman 对声子、磁振子、Higgs 类特征敏感；EELS 长于探测等离激元及带间跃迁；ARPES 测单粒子谱。强关联体系中连续谱可能占主导，“良好元激发”应理解为低能有效描述。

## 关键推导与直觉

**（1）声子为何线性且无隙。** 一维链运动方程给出 $\omega=2\sqrt{K/m}|\sin(qa/2)|$，故 $q\to0$ 时 $\omega\to v_sq$。物理上，$q=0$ 的均匀平移 $u_n=\text{常数}$ 不改变任何键长，势能为零；长波声子只让相邻位移缓慢变化，形变能正比于 $(\partial_xu)^2$，所以 $\omega^2\propto q^2$。

**（2）铁磁自旋波为何是 $q^2$。** 将 $S^z=S-n$、$S^+\simeq\sqrt{2S}a$ 代入，二次项为
$$
H^{(2)}=JS\sum_{\langle ij\rangle}\left(n_i+n_j-a_i^\dagger a_j-a_j^\dagger a_i\right)
=JS\sum_{\mathbf q}z(1-\gamma_{\mathbf q})a_{\mathbf q}^\dagger a_{\mathbf q}.
$$
展开 $\gamma_{\mathbf q}$，$z(1-\gamma_{\mathbf q})\propto q^2$；$q=0$ 的整体转动不耗能。铁磁体序参量 $\mathbf M$ 的 Berry 相位使它的一阶时间导数进入作用量，反铁磁体没有这样的线性时间导数，故前者 $\omega\propto q^2$、后者 $\omega\propto q$。

**（3）等离激元是纵向介电函数的零点。** RPA 中 $\varepsilon_L=1-v_q\chi_0$。长波时连续性方程与 $f$-sum 给出 $\chi_0\simeq nq^2/(m\omega^2)$，于是
$$
\varepsilon_L\simeq1-\frac{4\pi e^2}{q^2}\frac{nq^2}{m\omega^2}
=1-\frac{\omega_p^2}{\omega^2},\qquad
\varepsilon_L=0\Rightarrow\omega=\omega_p.
$$
这里 $\chi_0$ 描述电子气的惯性，$v_q$ 提供回复力，$\varepsilon_L=0$ 正是无外场时自持密度振荡的条件。等离激元的有限频率来自长程库仑回复力，而不是一个独立的“质量”参数。

## 常见误区

- 误区：元激发一定是哈密顿量的严格本征态。 → 正解：它是低能有效理论中的相干极点，可因非线性耦合而衰变；谱线宽度就是寿命的体现。
- 误区：无隙的 Goldstone 模都线性色散。 → 正解：铁磁磁振子 $\omega\propto q^2$；色散阶数取决于序参量的对称性和 Berry 相位，不能只凭“无隙”判断。
- 误区：等离激元只在金属中存在且总是 $\omega\propto q$。 → 正解：三维长波等离激元有有限 $\omega_p$；二维裸库仑给出 $\sqrt q$，栅极屏蔽后可声学型。掺杂半导体与二维电子气也有等离激元。
- 误区：激子的能量就是带隙，极化子就是激子。 → 正解：激子能量低于带隙，具有类氢能级；极化子是电子/空穴拖带晶格畸变，涉及声子而非空穴束缚。
- 误区：带电超导体中相位模仍是独立 Goldstone 模，或振幅模就是相位模。 → 正解：规范耦合使相位模被吸收、规范场获质量；中性和带电体系的低能相位谱不同，Higgs 类模是振幅方向。

## 自查问题

1. 声子的线性声学支和 Goldstone 定理有什么联系？非谐性为何给声子有限寿命？
2. 由 $\varepsilon_L=0$ 推出三维等离激元频率；二维电子气与有栅极时的长波色散何以不同？
3. 推导铁磁链的 $\hbar\omega_{\mathbf q}=JSz(1-\gamma_{\mathbf q})$，解释铁磁与反铁磁自旋波色散的差别。
4. 激子、极化激元、极化子分别涉及哪些自由度？如何用实验区分？旋子与 Bogoliubov 声子又有何区别？
5. 超导体中相位模、Higgs 类振幅模和 Leggett 模的物理区别是什么？为什么带电超导体没有独立的无能隙相位模？

（答案与解析见 `physics/condensed-matter-theory/collective-excitations#1` 至 `#5`。）
