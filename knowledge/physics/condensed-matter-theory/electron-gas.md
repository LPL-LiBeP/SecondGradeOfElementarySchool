---
id: physics/condensed-matter-theory/electron-gas
title: 电子气与费米液体
subject: physics
course: 凝聚态理论
courseSlug: condensed-matter-theory
order: 1
difficulty: 5
prerequisites: [physics/solid-state-physics/free-electrons, physics/statistical-mechanics/quantum-statistics]
related: []
tags: [电子气, 费米液体, 准粒子, Landau理论]
---

# 电子气与费米液体

## 定位

固体物理中的自由电子模型给出了能带、费米面与费米能；但真实金属中存在长程 Coulomb 相互作用，而且电子之间会碰撞、交换与关联。本节点先以均匀电子气（jellium）为原型讨论相互作用的效应：交换能、屏蔽、等离激元与 RPA；再进入 Landau 费米液体理论，回答"为什么强相互作用金属的低能物理仍可由少量近费米面自由度描述"，以及有效质量、比热、自旋磁化率等如何被相互作用重整化。它是理解磁性、超导与多体方法的起点。

## 知识清单

- 零温理想费米气体：费米波矢、费米能、态密度、费米速度
- Sommerfeld 展开与低温比热、Pauli 顺磁性
- 均匀电子气：Coulomb 相互作用、Hartree–Fock 交换能、关联能
- 屏蔽：Thomas–Fermi 与 Lindhard 介电函数、RPA
- 等离激元与 Landau 阻尼（ plasmon，RPA 极点）
- Landau 准粒子与 Fermi 液体图像
- Landau 参数、有效质量、压缩率、自旋磁化率、Wilson 比
- 准粒子寿命与 Fermi 液体失效（低维、量子临界、Mott 等）

## 核心内容

### 1 零温理想费米气体

在体积 $V$ 中，自由电子能量 $\varepsilon_{\mathbf k}=\hbar^2k^2/2m$，每个 $\mathbf k$ 态可容纳两种自旋。$T=0$ 时电子占据所有 $|\mathbf k|\le k_F$ 的态：
$$
N=2\cdot\frac{V}{(2\pi)^3}\frac{4\pi}{3}k_F^3
\;\Longrightarrow\;
k_F=(3\pi^2n)^{1/3},\qquad
E_F=\frac{\hbar^2k_F^2}{2m},
$$
$n=N/V$，$v_F=\hbar k_F/m$。每个粒子的平均动能 $3E_F/5$，所以零温压强来自 Pauli 排斥而不是热运动。态密度（含自旋）为
$$
D(E)=\frac{V}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt E,\qquad
D(E_F)=\frac{3N}{2E_F}=\frac{mk_F}{\pi^2\hbar^2}V .
$$
$D(E_F)$ 的量纲是"每单位能量的态数"，它直接控制热容、Pauli 磁化率与屏蔽。仅有 $E_F$ 附近厚度约 $k_BT$ 的能量壳层能被热激发，而这部分电子占的比例约 $k_BT/E_F$；因此电子热容量远小于经典能均分给出的 $3Nk_B/2$，并且是线性的。理想气体 $T\ll T_F$ 时，Sommerfeld 展开给出
$$
C_V=\frac{\pi^2}{3}D(E_F)k_B^2T\equiv\gamma T,
\qquad
\chi_P=\mu_B^2D(E_F),
$$
其中 $\chi_P$ 是 Pauli 自旋磁化率（$\mu_B=e\hbar/2m$）。在 $T=0$ 附近，化学势也随温度移动：$\mu=E_F[1-\frac{\pi^2}{12}(k_BT/E_F)^2+\cdots]$。热容与 Pauli 顺磁都正比于 $D(E_F)$；这解释了为什么简单金属的电子比热系数和磁化率实验值都与 $D(E_F)$ 的量级一致。Sommerfeld 展开要求 $k_BT\ll E_F$ 且 $D(E)$ 在 $E_F$ 附近光滑、无范霍夫奇点。

### 2 均匀电子气中的 Coulomb 相互作用

jellium 模型把电子看作均匀负电荷背景中的量子气体，Hamiltonian 为
$$
H=\sum_{i=1}^N\frac{\mathbf p_i^2}{2m}
+\frac12\sum_{i\ne j}\frac{e^2}{|\mathbf r_i-\mathbf r_j|}
-\text{背景 charged } + \cdots .
$$
以平均密度定义 Bohr 半径 $a_0=\hbar^2/(me^2)$ 与无量纲密度参数 $r_s=a/a_0$，其中 $(4\pi/3)a^3=n^{-1}$；高密度对应 $r_s\ll1$，相互作用弱，低密度对应 $r_s\gg1$，电子可形成 Wigner 晶体。Hartree 项是均匀背景的静电自能（在 jellium 中互相抵消/可重整化为零），第一次非平凡修正来自 Fock 交换能：
$$
E_x/N=-\frac{3e^2k_F}{4\pi}\quad(\text{Gaussian units}),
$$
即交换能密度 $\propto-n^{4/3}$。它降低能量、使自旋平行排列略受偏好，是 Stoner 铁磁性的交换来源之一。超出 Hartree–Fock 的剩余部分称为关联能；在低密度下电子避免彼此靠近，关联能显著；RPA 在高密度极限给出关联能的主导项（Gell-Mann–Brueckner）。本节点不推导关联能的完整展开，只强调：**交换是 Pauli 原理与 Coulomb 结合的结果，关联是超越平均场 Hartree–Fock 的动态电子–电子回避**。

### 3 屏蔽与介电响应

考虑外加弱正电荷 $Ze$。无相互作用电子气对其势能 $V_{\rm ext}$ 响应，诱导密度涨落 $\delta n(\mathbf q,\omega)=\chi_0(\mathbf q,\omega)(-e V_{\rm ext})$；由 Poisson 方程，总势满足
$$
V_{\rm tot}=\frac{v_q}{\varepsilon(\mathbf q,\omega)}V_{\rm ext},\qquad
v_q=\frac{4\pi e^2}{q^2},
\qquad
\varepsilon=1-v_q\chi_0 .
$$
符号约定取决于 $\chi_0$ 的定义，但物理结果是 $\varepsilon\simeq1+k_{\rm TF}^2/q^2$（静态长波）。Thomas–Fermi 近似用 $q=0$ 的静态极化率 $\chi_0(0)=D(E_F)$，得到
$$
k_{\rm TF}^2=4\pi e^2D(E_F)\quad(\text{Gaussian}),
\qquad
V_{\rm TF}(r)=\frac{Ze}{r}e^{-k_{\rm TF}r}.
$$
三维自由电子气中 $k_{\rm TF}^2=4k_F/(\pi a_0)$。屏蔽使长程 Coulomb 势变成指数衰减的短程 Yukawa 势；在 $q\ll k_{\rm TF}$ 之外，$\varepsilon$ 需用 Lindhard 函数而不是 Thomas–Fermi。Lindhard 函数在 $q=2k_F$ 处有非解析 Kohn 异常，可使声子色散出现 Kohn 异常，是电子–声子耦合的重要特征。RPA（随机相位近似）对电子气进行部分求和（环图），给出动态介电函数
$$
\varepsilon_{\rm RPA}(\mathbf q,\omega)
=1-\frac{4\pi e^2}{q^2}\chi_0(\mathbf q,\omega).
$$
RPA 在 $r_s\ll1$ 定量可靠；在中等 $r_s$ 仍给出正确的长波行为与等离激元；低密度则失效。

RPA 零点对应集体电荷振荡：
$$
\omega_p^2=\frac{4\pi ne^2}{m}\quad(\text{Gaussian}),
\qquad
\omega(q)\simeq\omega_p+\frac{3v_F^2q^2}{10\omega_p}
\quad(q\to0).
$$
等离激元是纵向集体模式；其色散在低 $q$ 近似平坦、带正 $q^2$ 修正。当其色散进入粒子–空穴连续谱（$q$ 较大或参数合适）时，等离激元以 Landau 阻尼消耗能量；Landau 阻尼不是碰撞阻尼，而是宏观模式与单粒子激发的共振。二维电子气的等离激元色散不同（$\omega_p(q)\propto\sqrt q$），三维以上述行为为主。

### 4 Landau 准粒子与费米液体

真实相互作用体系不能用单电子能级描述；Landau 提出：如果低能激发可以从自由费米气体绝热地接通相互作用得到，那么低能谱具有与费米气体相同的一一对应——**准粒子**。准粒子是"电子加周围极化云"的复合对象，具有电荷 $-e$、自旋 $1/2$、动量 $\mathbf k$，在费米面附近寿命足够长；但准粒子的谱权重 $Z<1$，剩下的谱权重在非相干背景中。其色散在 $k_F$ 附近线性化为 $\varepsilon^*_{\mathbf k}\simeq\mu+v_F^*(k-k_F)$，有效质量 $m^*$ 一般不等于裸质量。费米面体积由 Luttinger 定理决定（在通常是自由电子值的 $n$ 守恒），相互作用可以改变态密度、有效质量和 Landau 参数，但不改变由粒子数决定的 $k_F$（无拓扑变化时）。

在 $T=0$，每个准粒子的能量可由 H 对分布函数的变分获得：
$$
\varepsilon_{\mathbf k}=\frac{\delta E}{\delta n_{\mathbf k}}
=\varepsilon^0_{\mathbf k}
+\sum_{\mathbf k'}f_{\mathbf k\mathbf k'}\delta n_{\mathbf k'},
$$
其中 $f$ 为相互作用函数。在费米面附近按自旋对称/反对称部分与角动量分解为 $f_l^s,f_l^a$，并定义无量纲 Landau 参数 $F_l^{s,a}=N(0)f_l^{s,a}$（$N(0)$ 为每自旋费米面态密度）。最低的几个参数有直接的实验后果：

- 有效质量：$m^*/m=1+F_1^s/3$；
- 比热：$C_V/T=(\pi^2/3)N(0)(m^*/m)$（每自旋归一化下；相对自由气体有 $m^*/m$ 增强）；
- 中性 Fermi 液体压缩率：$\kappa/\kappa_0=(m^*/m)/(1+F_0^s)$；
- 自旋磁化率：$\chi/\chi_0=(m^*/m)/(1+F_0^a)$；
- Wilson 比：$R=(\chi/\chi_0)/(C/C_0)=1/(1+F_0^a)$。

这里 $\chi_0=\mu_B^2N(0)$（总态密度或每自旋归一化需一致）、$\kappa_0$ 和 $C_0$ 为自由气体值。$F_0^a\to-1$ 时 $\chi$ 发散，对应铁磁 Stoner 不稳定性；$F_0^s\to-1$ 对应相分离/压缩率发散；$F_l^{s,a}$ 在 $l\ge2$ 变负还可能触发向向列相、分波超导等的不稳定性（Pomeranchuk）。$m^*/m$ 与 $\chi,\kappa$ 的增强并不只是"相互作用让电子变重"；Fermi 液体中的这些量是独立的重整化，受到 $F_l$ 的控制。对带电电子气，长程 Coulomb 使 $F_0^s$ 发散，"压缩率"不再由简单 Fermi 液体声速描述；等离激元才是电荷模式。通常费米液体讨论针对中性体系（如 $^3$He）或晶格中屏蔽后的准粒子；金属中的电荷模式是等离激元，$f$ 波的准粒子相互作用仍适用。

### 5 准粒子寿命与理论边界

为什么准粒子可以近似稳定？费米面附近的准粒子只有一个单粒子激发，但低能下可用的末态相空间受 Pauli 原理限制。对三体/多体散射，能量转移 $\omega$ 与温度 $T$ 给相空间因子 $\propto\omega^2+(\pi k_BT)^2$ 量级；因此
$$
\tau^{-1}\propto(\varepsilon^*_{\mathbf k}-\mu)^2+(\pi k_BT)^2
\quad(\text{通常的三维 Fermi liquid，可能带对数修正}),
$$
当 $\omega,T\to0$ 时 $\tau^{-1}\ll \omega$，准粒子是良定义的，Landau 理论在低能展开中有意义。高温或远离费米面时，$\tau^{-1}$ 与 $\omega$ 同量级，准粒子图像失效。非费米液体行为出现在：一维（Luttinger 液体，自旋–电荷分离，幂律关联）；二维量子临界点附近（例如某些重费米子、铜氧化物中的 marginal Fermi liquid）；Mott 绝缘体附近的强关联金属；以及无序/准粒子局域化等。此时费米液体参数发散或不再控制低能物理，需要新的低能理论与数值方法（见多体方法节点）。

### 6 交换、磁性与超导的竞争（简要）

均匀电子气的低密度行为不能只靠 Hartree–Fock：每粒子动能 $\propto n^{2/3}\propto r_s^{-2}$，交换能 $\propto -n^{1/3}\propto -r_s^{-1}$；密度降低（$r_s$ 增大）时动能下降更快，交换与关联的相对重要性上升，最终电子可能在 $r_s$ 很大时形成 Wigner 晶体。对真实材料，能带窄、$D(E_F)$ 大时 Stoner 判据 $U D(E_F)\gtrsim1$（$U$ 为有效 Hubbard 排斥）会驱动铁磁；能带宽度与磁有序竞争。吸引相互作用（电子–声子有效吸引、或某些关联机制）导致 BCS 配对，而 Coulomb 的交换与关联是超导的竞争效应，也可能通过自旋涨落产生非常规配对。费米液体不是"所有金属的最终理论"，而是定量描述低能准粒子的起点；其不稳定性与超出费米液体的物理需要相变/临界理论处理。

## 关键推导与直觉

**（1）为什么 $C_V\propto T$ 而不是常数。** 在 $T=0$，只有 $E_F$ 以下占据；温度 $T$ 时，深度 $E_F-k_BT$ 以下的电子因上下态都被占据而不能热激发，只有 $E_F$ 附近能量宽度 $\sim k_BT$ 的电子能激发。有效热激发电子数 $\sim D(E_F)k_BT$，每个携带能量 $\sim k_BT$，故 $C_V\sim[k_BT\cdot D(E_F)]\cdot k_B\sim D(E_F)k_B^2T$。Sommerfeld 展开的系数 $\pi^2/3$ 来自 Fermi 分布导数 $-\partial f/\partial E$ 的积分 $\pi^2/3$。这是一个"低温下只有费米面附近电子参与、且每个电子能量受 Pauli 限制"的相空间论证；也解释了为什么经典 Drude 模型中"全部电子贡献热容"是错的。

**（2）屏蔽的物理图像。** 把正电荷放进电子气，电子会重新分布以屏蔽它。线性响应中诱导电荷密度与总势泊松方程联立，产生 $\varepsilon=1+k_{\rm TF}^2/q^2$；其傅里叶逆变换是 $e^{-k_{\rm TF}r}/r$。Thomas–Fermi 用局部密度近似（局域化学势与静电势平衡）得到同一结果。屏蔽长度 $1/k_{\rm TF}$ 是 Thomas–Fermi 长度，通常为几个 Bohr 半径量级；由于 $k_{\rm TF}$ 正比于 $D(E_F)^{1/2}$，高态密度金属的屏蔽更强。动态响应中，等离激元是 $\varepsilon=0$ 的极点；在这个意义上，屏蔽与集体模是同一介电函数的不同侧面。

**（3）有效质量与 Wilson 比为何不同。** 在 Galilean 不变的 Fermi 液体中，$m^*/m=1+F_1^s/3$ 来自动量流与准粒子群速度的关系；$F_1^s$ 增强使 $m^*>m$。而 $\chi$ 与 $C$ 都含有 $m^*/m$ 因子，因此 Wilson 比 $R=1/(1+F_0^a)$ 取消了 $m^*$ 依赖，只测量自旋反对称相互作用。自由电子气 $F_0^a=0$ 给 $R=1$；$F_0^a<0$（铁磁倾向）使 $R>1$。这解释了为什么 Wilson 比可用于判断近铁磁关联：它不受有效质量增强的"干扰"。

## 常见误区

- 误区：费米能是"每个电子的能量"或"电子的平均能量"。 → 正解：$E_F$ 是 $T=0$ 时最高被占据单粒子能级；平均动能是 $3E_F/5$。
- 误区：电子气中所有电子都贡献热容和电导。 → 正解：Pauli 原理下只有费米面附近 $\sim k_BT$ 范围内的电子被热激发，故 $C_V\sim T$；输运电流由费米面附近的态承担，填充态不贡献净流。
- 误区：屏蔽使 Coulomb 相互作用"消失"，因此 Fermi 液体就是无相互作用的自由电子气。 → 正解：屏蔽只抑制长程部分；短程交换、关联、准粒子重整化仍存在，实验上 $m^*, F_0^s, F_0^a$ 可显著偏离自由值。
- 误区：Fermi 液体中准粒子是精确的 Hamiltonian 本征态。 → 正解：准粒子是有有限寿命的共振（$Z<1$），只在寿命对应的能量尺度内近似良定义；低能极限下慢慢稳定。
- 误区：Wilson 比在 Fermi 液体中总等于 1。 → 正解：只有自由电子气（$F_0^a=0$）为 1；$F_0^a<0$ 时可大于 1，接近铁磁量子临界时发散。

## 自查问题

1. 推导零温自由电子气的 $k_F$、$E_F$ 和 $D(E_F)$，并由 Sommerfeld 展开求 $C_V$。
2. 什么是交换能与关联能？为什么 Hartree 项在 jellium 中可以重整化掉？
3. 用 Thomas–Fermi 近似推导屏蔽波矢 $k_{\rm TF}$；RPA 等离激元的 $\omega_p$ 如何由 $\varepsilon=0$ 得到？
4. Landau 准粒子与裸电子有何区别？解释 $Z$、$m^*$、$\tau$ 的含义。
5. 由 Landau 参数写出 $m^*/m$、$\chi/\chi_0$、$\kappa/\kappa_0$ 和 Wilson 比，并说明各自的物理意义。

（答案与解析见 `physics/condensed-matter-theory/electron-gas#1` 至 `#5`。）
