---
id: physics/statistical-mechanics/thermo-laws
title: 热力学定律回顾与基本方程
subject: physics
course: 热力学与统计物理
courseSlug: statistical-mechanics
order: 1
difficulty: 3
prerequisites: [physics/thermology/first-law, physics/thermology/second-law]
related: []
tags: [热力学基本方程, 内能, 熵, 吉布斯-杜亥姆方程]
---

# 热力学定律回顾与基本方程

## 定位

热力学与统计物理从热力学定律出发建立宏观描述，再用微观统计解释这些定律。本节点把三条定律写成可用的微分形式，引入基本方程 $dU=TdS-pdV+\mu dN$、广延量与强度量、Euler 关系与 Gibbs–Duhem 关系，并说明热容、绝热过程与熵的判据。它是后续引入热力学势、相平衡与统计系综的出发点，也连接热学课程中由实验总结出的定律。

## 知识清单

- 热力学第零定律与温度
- 热力学第一定律与内能、做功、传热
- 热力学第二定律与熵、可逆过程
- 热力学第三定律与基态熵
- 基本方程 $dU=TdS-pdV+\mu dN$
- 广延量、强度量与同次性
- Euler 关系与 Gibbs–Duhem 关系
- 热容、绝热过程与理想气体
- 最大熵原理与平衡判据

## 核心内容

### 1. 第零定律与温度

第零定律：若 A 与 B 热平衡、B 与 C 热平衡，则 A 与 C 也热平衡。它保证存在一个与系统无关的态函数——温度 $T$，且热平衡的相互间温度相等。热力学温度取绝对温标，$T=0$ 不可通过有限过程达到（第三定律的推论）。温度是强度量，没有可加性；其微观意义来自统计分布，将在正则系综中由 $\beta=1/(k_BT)$ 给出。

### 2. 第一定律与内能

能量守恒写成

$$
dU=\delta Q+\delta W,
$$

其中 $\delta Q$ 是传入的热量，$\delta W$ 是外界对系统做的功。对可逆过程，$\delta Q=TdS$、$\delta W=-pdV$（体积功，仅考虑 $pV$ 功）。因此第一定律与可逆过程的条件合并给出内能微分：

$$
dU=TdS-pdV.
$$

若粒子数可变，还需加上化学功 $\mu dN$：

$$
dU=TdS-pdV+\mu dN.
$$

若有多组分，$\mu dN$ 应替换为 $\sum_i\mu_i dN_i$。内能 $U$ 是广延量，$T,p,\mu$ 是强度量。$dU$ 是全微分，故在 $(S,V,N)$ 独立变量下

$$
T=\left(\frac{\partial U}{\partial S}\right)_{V,N},\quad
-p=\left(\frac{\partial U}{\partial V}\right)_{S,N},\quad
\mu=\left(\frac{\partial U}{\partial N}\right)_{S,V}.
$$

注意各偏导必须固定其余变量，不能把第二定律带来的关系与第一定律混在一起；$T,p,\mu$ 本身又可作为温度、压强与化学势的定义。

### 3. 第二定律与熵

第二定律的 Clausius 表述（热量不能自发从低温传到高温）与 Kelvin 表述（不可能从单一热源吸热全部用来做功而不产生其他影响）等价。它引入熵 $S$：对可逆过程

$$
dS=\frac{\delta Q_{\rm rev}}{T},
$$

对不可逆过程

$$
dS>\frac{\delta Q}{T},
\qquad
\Delta S_{\rm 孤立}\ge0.
$$

即孤立系统的熵永不减少，等号对应可逆过程。熵是状态函数、广延量；它给出不可逆的方向。第三定律（Nernst 表述）：在 $T\to0$ 时，任何处于热平衡的系统熵趋于常数，通常取 $S(0)=0$（对理想晶体）；也可表述为 $T\to0$ 时等温过程的熵变趋于零。它保证绝对零度不可有限达到，并对低温比热给出限制。

### 4. 广延量、同次性与 Euler 关系

若把所有广延量 $U,S,V,N_i$ 同时放大 $\lambda$ 倍，系统内能也放大 $\lambda$ 倍，且强度量 $T,p,\mu$ 不变：

$$
U(\lambda S,\lambda V,\lambda N_i)=\lambda U(S,V,N_i).
$$

对 $\lambda$ 求导并令 $\lambda=1$，得 Euler 关系

$$
U=TS-pV+\sum_i\mu_iN_i.
$$

对上式取微分：

$$
dU=TdS+SdT-pdV-Vdp+\sum_i(\mu_idN_i+N_id\mu_i).
$$

与基本方程 $dU=TdS-pdV+\sum_i\mu_idN_i$ 相减，得 Gibbs–Duhem 关系

$$
SdT-Vdp+\sum_iN_id\mu_i=0.
$$

它说明强度量 $(T,p,\mu_i)$ 之间并不独立：对单组分，$dp$ 由 $dT$ 与 $d\mu$ 决定。因此自由度比变量数少一个，这是相平衡与相律推导的出发点。

### 5. 热容、理想气体与热力学过程

定容热容 $C_V=(\partial U/\partial T)_V$，定压热容 $C_p=(\partial H/\partial T)_p$。对理想气体 $U=U(T)$、$pV=nRT$，有

$$
C_p-C_V=nR,
\qquad
C_V=\frac{\nu}{2}nR,
$$

其中 $\nu$ 为分子自由度（单原子 $\nu=3$、双原子常温 $\nu\approx5$、计入振动 $\nu\approx7$；能量均分在下一章由正则系综给出）。绝热可逆过程满足

$$
pV^\gamma=\text{常量},\qquad
TV^{\gamma-1}=\text{常量},
\qquad
\gamma=\frac{C_p}{C_V},
$$

对理想气体单原子 $\gamma=5/3$。热容关系 $C_p-C_V=nR$ 来自 $H=U+pV$：$C_p=C_V+[(\partial U/\partial V)_T+p](\partial V/\partial T)_p$，对理想气体交叉项为零。

### 6. 最大熵原理与平衡判据

孤立系统平衡态对应熵最大。若约束是总能量 $U$ 与总体积 $V$ 固定，两子系统交换能量与体积，一阶条件给出 $T_1=T_2$、$p_1=p_2$（当然还要求粒子数分配时 $\mu_1=\mu_2$）；二阶条件给出稳定性要求 $C_V>0$、压缩率 $\kappa_T>0$。对孤立系统，任何自发变化使 $S$ 增大直到平衡，这就是宏观不可逆的时间方向。由最大熵可在给定约束下导出整组态的分布——这将在微正则系综中严格化，因此“最大熵原理”连接宏观热力学与统计物理。

## 关键推导与直觉

### 为什么 $dU=TdS-pdV$ 同时含第一定律和第二定律

第一定律给出 $dU=\delta Q+\delta W$。对可逆过程，热力学第二定律给出 $\delta Q=TdS$，体积功给出 $\delta W=-pdV$。代换即可。这里的 $TdS$ 来自可逆过程的定义：可逆过程交换热量的熵变与外界的熵变相等；不可逆时 $TdS$ 与 $\delta Q$ 不等，故 $TdS\ge\delta Q$，内能变化不能写成 $TdS$ 对不可逆过程。若直接用不可逆过程替换会出错。微分形式的 $T,p,\mu$ 偏导是在 $S,V,N$ 独立时定义的，若选取其他独立变量（如 $T,V,N$）需用 Legendre 变换（见下一个节点）。

### 为什么 $U$ 是一阶齐次的、且 Euler 关系成立

把系统复制 $\lambda$ 份（$\lambda$ 为实数），能量、熵、体积、粒子数都线性缩放，而温度与压强由状态决定不变。这是广延量定义的核心。可加性不是近似，而是大数极限下忽略表面效应的理想化；表面效应在有限、极小系统中会破坏精确的线性，但宏观热力学中取极限后成立。对 $U$ 的齐次性求导即可得 Euler 关系，它同时表明“能量 $=$ 热学部分 $TS$ 加力学部分 $-pV$ 加化学部分 $\sum\mu_iN_i$”，这是理解吉布斯自由能 $G=\sum\mu_iN_i$ 的起点。

## 常见误区

- 误区：$dU=TdS-pdV$ 适用于一切过程。 → 正解：它由可逆过程得到，用于态函数之间的关系，可计算任意过程前后的状态变化，但过程中的 $\delta Q$ 与 $TdS$ 本身只在可逆时相等。
- 误区：熵是表示“混乱程度”的直观量，因此可直接计算。 → 正解：熵是态函数，须由 $dS=\delta Q_{\rm rev}/T$ 或统计公式 $S=k_B\ln\Omega$ 计算；“混乱”只是直观图像。
- 误区：$U=TS-pV+\mu N$ 对所有系统都成立为 $U=TS-pV$。 → 正解：有粒子交换或开放系统时须保留 $\mu N$；对固定 $N$ 的封闭系统，常用 $U=TS-pV+\mu N$ 并不等于 $TS-pV$，化学势项不可随意删除。
- 误区：$C_p-C_V$ 恒等于 $nR$ 对所有物质。 → 正解：$C_p-C_V=TV\alpha^2/\kappa_T$，只有理想气体才化简为 $nR$。
- 误区：绝热过程就是等熵过程。 → 正解：只有绝热且可逆的过程才等熵；绝热不可逆（如自由膨胀）熵增加。

## 自查问题

1. 由第一定律与第二定律推出 $dU=TdS-pdV+\mu dN$。
2. 写出 Euler 关系与 Gibbs–Duhem 关系，并说明各自的条件与意义。
3. 为什么 $C_p-C_V$ 对理想气体等于 $nR$？对一般物质呢？
4. 绝热可逆的理想气体满足什么关系？如何得到？
5. 用最大熵原理说明孤立系统的平衡条件与稳定性条件。

（答案与解析见对应习题：`physics/statistical-mechanics/thermo-laws#1` 等。）
