---
id: physics/quantum-optics/photon-entanglement
title: 光子关联与纠缠
subject: physics
course: 量子光学
courseSlug: quantum-optics
order: 4
difficulty: 5
prerequisites: [physics/quantum-optics/coherent-states]
related: []
tags: [光子关联, 纠缠, Hong-Ou-Mandel, Bell不等式]
---

# 光子关联与纠缠

## 定位

量子光学的许多实验之所以不能用经典光解释，不是因为“光强很弱”，而是因为光子之间的关联不能用任何经典随机过程的联合概率分布刻画。单光子反聚束、HOM 双光子干涉、偏振纠缠、Bell 不等式 violations 分别对应不同的关联层级。本节点从可分态与纠缠的定义出发，推导双光子干涉与偏振纠缠，建立可观测判据（$g^{(2)}$、可见度、纠缠度、Bell 参数），并说明后选择、多光子对和探测效率如何影响结论。理解这些限制是正确解读“光子纠缠实验”的关键。

## 知识清单

- 可分态、纠缠态、纯态的 Schmidt 分解与纠缠熵
- 混合态纠缠：部分转置判据、negativity、concurrence
- 光子量子比特的编码（偏振、双轨、Fock）与双光子 Bell 态
- 参量下转换的双光子产生、双模压缩真空与光子对统计
- 宣布式单光子：反聚束、$g^{(2)}(0)$、多光子对污染
- 分束器的双光子变换与 Hong–Ou–Mandel 干涉
- 偏振纠缠的产生：不可区分路径、时空重叠与后选择
- Bell/CHSH 不等式、Tsirelson 界、实验漏洞
- EPR 关联、纠缠交换与纠缠度量的基本含义

## 核心内容

### 1. 可分与纠缠的判据

两体纯态 $|\psi\rangle=\sum_{ij}c_{ij}|i\rangle_A|j\rangle_B$ 可做 Schmidt 分解 $|\psi\rangle=\sum_k\sqrt{\lambda_k}|u_k\rangle_A|v_k\rangle_B$，其中 $\lambda_k\ge0$、$\sum\lambda_k=1$，$\{|u_k\rangle\}$、$\{|v_k\rangle\}$ 分别是两方各自的局域正交基。$\lambda_k$ 就是约化密度算符 $\rho_A=\operatorname{Tr}_B|\psi\rangle\langle\psi|$ 的本征值。纯态可分当且仅当只有一项（秩一）；否则纠缠，其纠缠熵

$$
S(\rho_A)=-\sum_k\lambda_k\ln\lambda_k.
$$

对两比特态，可写为 $\alpha|00\rangle+\beta|11\rangle$（适当局域基下）的纯态，纠缠熵只依赖 $|\alpha|^2$，达到 $1$ 当且仅当 $\alpha=\beta=1/\sqrt2$。混合态的纠缠不能只看“是否出现在某个基下”；若 $\rho=\sum_k p_k\rho_k^A\otimes\rho_k^B$，它是可分的：经典关联（如一枚硬币决定两方都取 0 或都取 1）没有纠缠，尽管两侧完全相关。

对两比特混合态，部分转置（PT）判据给出简单可算的判别：若 $\rho$ 可分，则 $\rho^{T_A}$（仅对 A 的矩阵指标转置）半正定；反之对 $2\times2$ 系统，$ \rho^{T_A}\ge0$ 是充分且必要的可分判据（对 $2\times3$ 可分性变得复杂）。定义 negativity

$$
N(\rho)=\frac{\|\rho^{T_A}\|_1-1}{2},
$$

其中 $\|\cdot\|_1$ 为迹范数；若 $\rho^{T_A}$ 有负本征值 $\lambda_i<0$，则 $N=\sum_i|\lambda_i|>0$。对 Werner 态
$\rho_W=p|\Psi^-\rangle\langle\Psi^-|+(1-p)I/4$，$|\Psi^-\rangle=(|01\rangle-|10\rangle)/\sqrt2$，部分转置最小本征值为 $(1-3p)/4$，因此 $p>1/3$ 时纠缠；纠缠随白噪声混合而存在临界阈值，说明纠缠不是“越纯越好”的简单判据。纯态两比特 concurrence 为 $C=2|\alpha\beta|=2\sqrt{\det\rho_A}$；混合态可由 Wachter 公式或 Wootters 公式计算，$0\le C\le1$。

### 2. 光子产生与宣布式单光子

原子级联、量子点、NV 色心等二能级辐射是常见的单光子源：一次激发最多辐射一个光子。判据是二阶相干函数 $g^{(2)}(\tau)=\langle a^\dagger(0)a^\dagger(\tau)a(\tau)a(0)\rangle/\langle a^\dagger a\rangle^2$；理想单光子 $g^{(2)}(0)=0$，热光 $2$，相干态 $1$。HBT 实验中，50:50 分束器后的两个探测器在零延迟符合消失，即反聚束；但 $g^{(2)}(0)$ 小并不自动保证光子不可区分——光子可能有不同时间波形、频率、偏振，因而无法在干涉中全同。

参量下转换（SPDC）更常用于产生光子对。泵浦光子 $\omega_p,\mathbf k_p$ 在二阶非线性晶体中转化为信号光 $\omega_s,\mathbf k_s$ 与闲频光 $\omega_i,\mathbf k_i$，在简化条件下
$\omega_p\simeq\omega_s+\omega_i$、$\mathbf k_p\simeq\mathbf k_s+\mathbf k_i$（相位匹配），能量和动量由晶体的色散与准相位匹配条件决定。单模近似下的双模压缩真空为

$$
|\mathrm{TMSV}\rangle=\sqrt{1-\lambda^2}\sum_{n=0}^{\infty}\lambda^n|n\rangle_s|n\rangle_i,
$$

其中 $0\le\lambda<1$，平均光子对数 $\langle n\rangle=\lambda^2/(1-\lambda^2)$，每个模式都是热态，$g^{(2)}_s(0)=g^{(2)}_i(0)=2$，但 $n_s-n_i\equiv0$。因此在自相关上 SPDC 两个输出都像“热光”，并不反聚束；它们靠跨模式光子数强关联和相干的双光子分量产生非经典性。高阶项对应多光子对，会成为宣布式单光子源的污染。

从 TMSV 用阈值探测器在闲频端“click”宣布信号端：条件态为 $\rho_s\propto\sum_{n\ge1}\lambda^{2n}|n\rangle\langle n|$，当 $\lambda\ll1$ 时近似 $|1\rangle$，但若探测器不能分辨光子数，高于 1 对的事件也满足 click，导致 $g^{(2)}(0)\approx2\lambda^2$ 随 $\lambda$ 变小而降低，同时宣布率按 $\lambda^2$ 下降。更一般地，若有意用抑制多对的实验条件（例如低泵浦、窄带滤波或预探测），$g^{(2)}(0)$ 可以很小；用高泵浦提高亮度则多对污染加重。光子数分辨探测器和高纯度 SPDC 源正是为了在“宣布率—纯度—不可区分性”之间权衡。注意：$g^{(2)}(0)<1$ 是反聚束/亚泊松统计的必要条件之一，但并不是在所有情况下充分保证宣布式源输出严格单光子纯态；还要对 multipair 做模型修正。

### 3. 分束器与 HOM 双光子干涉

理想 50:50 分束器 $a^\dagger\to(c^\dagger+d^\dagger)/\sqrt2$，$b^\dagger\to(c^\dagger-d^\dagger)/\sqrt2$，$a,b$ 为输入、$c,d$ 为输出。输入 $|1\rangle_a|1\rangle_b$：

$$
|1,1\rangle_{a,b}\to\frac12(a^\dagger+b^\dagger)(a^\dagger-b^\dagger)|0\rangle
=\frac{1}{\sqrt2}\bigl(|2,0\rangle_{c,d}-|0,2\rangle_{c,d}\bigr).
$$

输出两项分别是两个光子都进入同一端口；符合计数 $|1,1\rangle_{c,d}$ 的振幅精确抵消。这就是 Hong–Ou–Mandel 效应：两个全同玻色子在 50:50 分束器上“聚束”。若光子可区分（偏振正交、到达时间不同导致波包重叠小、频率、空间模式不同），则两个输入产生的是不同的正交模，交叉项不抵消，输出符合计数恢复。对两光子态，在分束器上观察到符合概率 $P_{\rm coinc}=(1-\mathcal V)/2$（$\mathcal V=1$ 为全同），归一化可见度 $\mathcal V=1-2P_{\rm coinc}$，分别对应完全可区分 $\mathcal V=0$（$P=1/2$）与完全不可区分 $\mathcal V=1$（$P=0$）。这里“可区分”是模式/态的不可区分性，不是路径长度是否相同。

HOM 干涉是测量光子全同性与退相干的有力工具，也是光学量子计算中双比特门、玻色采样、纠缠交换的基础。注意分束器变换中光子聚束的符号来自 $\mathbf u\leftrightarrow\mathbf v$ 的置换对称性；若输入是 Fock 态 $|1,1\rangle$，输出不会有 $|1,1\rangle$ 项。若输入是相干态或热光，二阶关联经典干涉也可出现类似的 HOM 谷，因此必须结合单光子性/多光子关联来判定量子效应，不能只凭一个 HOM dip 断言输入是“单个纠缠光子对”。

### 4. 偏振纠缠与 Bell 不等式

偏振量子比特：$|0\rangle\equiv|H\rangle$、$|1\rangle\equiv|V\rangle$。四个正交最大纠缠 Bell 基为

$$
|\Phi^\pm\rangle=\frac{|HH\rangle\pm|VV\rangle}{\sqrt2},\qquad
|\Psi^\pm\rangle=\frac{|HV\rangle\pm|VH\rangle}{\sqrt2}.
$$

它们构成两比特空间的正交完备基。对 $|\Phi^+\rangle$，两方沿同一角度测量总相关 $E(\theta_A,\theta_B)=\cos2(\theta_A-\theta_B)$，沿垂直方向反相关；任一方的约化态为 $I/2$，所以**不能**从局域测量读出确定偏振，这并不与“有确定关联”矛盾：关联是关于联合统计的，而不是单个光子的属性。若系统是经典混合 $(|HH\rangle\langle HH|+|VV\rangle\langle VV|)/2$，联合测量会得到 $E(\theta_A,\theta_B)=\cos2\phi$ 但干涉实验中相位扫描不会出现非经典突破；Bell 检验需要叠加项的相干性。

得到此类偏振纠缠的典型方案：先由 SPDC 产生时间–能量/动量关联的光子对；例如 II 型 SPDC 的交叉锥中，信号与闲频分别走不同偏振，但沿两条交叉路径产生的“谁取 H、谁取 V”两种历史不可区分时，后选择给出 $|HV\rangle+e^{i\phi}|VH\rangle$ 的叠加（具体符号、相位随晶体切割、走离补偿与光学元件而变化）。若只产生一路偏振对而没有不可区分的两条产生历史，得到的可能是可分混合。由于 H 与 V 在双折射介质中的群速度不同，需要补偿走离（walk-off）；泵浦带宽、晶体长度、收集角、频谱滤波决定时间/频率模式重叠；若未补偿，路径可区分性使 off-diagonal 相干项被擦除，态退化为混合。因此“产生了光子对”与“产生了高质量偏振纠缠”不是同一件事，后选择在 Bell 实验中还带来公平采样问题。

CHSH 检验取两方各两个测量设置 $a,a'$、$b,b'$，每方输出 $\pm1$。定义

$$
S=E(a,b)-E(a,b')+E(a',b)+E(a',b'),
\qquad
E(x,y)=P(++)+P(--)-P(+-)-P(-+).
$$

任何局域实在论模型满足 $|S|\le2$；量子力学的 Tsirelson 界为 $2\sqrt2$。对 $|\Phi^+\rangle$，选 $a=0$、$a'=\pi/4$、$b=-\pi/8$、$b'=3\pi/8$，可得 $S=2\sqrt2$。实验上要得到 $S>2$ 并声称无漏洞检验，须关闭检测效率漏洞（探测效率足够高或采用无探测效率假设的方案）、定域性漏洞（两端事件空间类分离且设置独立）、自由选择漏洞以及符合计数后选择的公平性；仅凭有限统计和 $S$ 超过 2 还不足以排除所有漏洞。若态有退相干，设相干项乘 $\eta$，上述设置下 $S=2\sqrt2\eta$，因此 Bell 违反要求可见度 $\eta>1/\sqrt2$。

纠缠交换：先产生两对纠缠 1–2 与 3–4，再对光子 2、3 做联合 Bell 测量并宣布结果，条件态投影到 1–4 的 Bell 态。1 与 4 从未直接相互作用，却获得纠缠；这是量子中继的基本原语。它依赖 Bell 测量的分辨、多对自发产生与后选择；如果 Bell 测量不能区分全部四个 Bell 态，只能做部分分辨时效率会降低。纠缠的“非局域”在于联合关联与投影不能由局域隐变量产生，不是超光速通信：单方约化态不因另一方测量而改变。

## 关键推导与直觉

### HOM 零符合的振幅抵消

从 $(a^\dagger+b^\dagger)(a^\dagger-b^\dagger)=a^{\dagger2}-b^{\dagger2}$ 可直接看出“一道进入 c 的两光子”和“一道进入 d 的两光子”振幅等大反号。若两个光子可区分，输入产生算符应带正交内标，交叉项 $c^\dagger d^\dagger$ 前的系数取决于重叠 $M=\langle\phi_1|\phi_2\rangle$；可以验证 $P_{\rm coinc}=(1-M^2)/2$，即在 50:50 分束器上全同全不可区分时符合为零，完全不重叠时 $1/2$。这里的关键不是“光子互相排斥”，而是不可区分路径的振幅干涉。

### 偏振纠缠的相干性与可见度

对 $|\Phi\rangle=(|HH\rangle+e^{i\phi}|VV\rangle)/\sqrt2$，在 $\theta_A,\theta_B$ 的投影测量下，
$E(\theta_A,\theta_B)=\cos2(\theta_A-\theta_B)$ 当 $\phi=0$；若相位随机化或路径分辨，非对角项 $\rho_{HH,VV}$ 由 $1/2$ 降到 $\eta/2$，则对最佳 CHSH 设置 $E$ 的振幅按 $\eta$ 缩小，$S=2\sqrt2\eta$。因此“Bell 违反”直接测的是两体相干性（off-diagonal），而不是每条臂的偏振自由度；把相位噪声、走离、频率可区分性视为退相干通道，就能理解为何要求不可区分性与相位稳定。

### Bell 不等式的逻辑

若存在局域隐变量 $\lambda$（其分布 $\rho(\lambda)$）且两方测量结果只依赖各自设置与 $\lambda$，则每个 $\lambda$ 的 $B(a,a',b,b')=A(a,\lambda)[B(b,\lambda)-B(b',\lambda)]+A(a',\lambda)[B(b,\lambda)+B(b',\lambda)]$ 中两项不能同时达到绝对值 2（因为 $B(b),B(b')\in[-1,1]$），故每项 $\le2$，平均 $|S|\le2$。量子算符不对易，不同设置不能同时有确定值；对自旋/偏振算符，$(\sigma\cdot a)\otimes(\sigma\cdot b)$ 的期望值允许超过经典界的组合。Tsirelson 界 $2\sqrt2$ 可由算符 $S^2=4I- [A,A']^2\otimes[B,B']^2/4$ 或 Horodecki 判据推出，表明量子力学并未允许“任意大的非局域性”。

## 常见误区

- **误区：偏振完全相关的混合态和 Bell 态在 Bell 检验中一样。** → 正解：$(|HH\rangle\langle HH|+|VV\rangle\langle VV|)/2$ 虽有完美经典相关，却是可分的（白噪声混合的临界阈值），不能 Bell 违反；Bell 检验需要 off-diagonal 相干性及适当测量设置。
- **误区：SPDC 的单模输出 $g^{(2)}(0)=2$，因此它只是普通热光，不可能用于量子光学。** → 正解：SPDC 的每个模式是热态，但两模间光子数强关联，$|n,n\rangle$ 相干叠加产生纠缠；只测单臂强度不能看到非经典性，需测跨模式关联、HOM 或 Bell 不等式的联合统计。
- **误区：HOM 的零符合意味着两个光子在分束器上发生了某种吸引或形成了分子。** → 正解：这是两个不可区分玻色子输入的两个输出路径振幅干涉相消；完全可区分的光子在同一 50:50 分束器上仍有 50% 的符合概率。HOM 检验的是模式全同性，不是简单“亮度”。
- **误区：Bell 实验只要测得 $S>2$ 即无漏洞地证明了量子非局域性。** → 正解：还须处理探测效率、定域性/自由选择、后选择等漏洞；若公平采样假设不成立，$S$ 可能只是对探测到事件的再归一化结果。理论上需要满足全部假设，实验上应让两端事件空间类分离并关闭相关漏洞。
- **误区：用单光子反聚束即可区分单光子态与强衰减的相干态。** → 正解：高衰减相干态在 $g^{(2)}(0)\approx1$ 与 $0$ 之间并不等价于单光子；单光子 $g^{(2)}(0)=0$，反聚束是必要条件。相反，热光或 SPDC 单模 $g^{(2)}(0)=2$，却可携带非经典的两模关联。
## 自查问题

1. 给出纯两比特态的 Schmidt 分解，并说明约化态、纠缠熵与“可分的经典相关”的区别。
2. 为什么部分转置不是完全正映射？negativity 如何从 $\rho^{T_A}$ 的负本征值读出？Werner 态的纠缠阈值是什么？
3. 推导 $|1,1\rangle$ 输入 50:50 分束器后的输出，并说明 HOM 符合可见度如何随光子模式重叠变化。
4. 说明双模压缩真空的光子数关联与单模 $g^{(2)}(0)=2$ 如何共存；为什么宣布式单光子源会受多对污染？
5. 写出 CHSH 参数，说明局域隐变量为何给出 $|S|\le2$、量子力学的 Tsirelson 界是什么，以及退相干如何把 $S$ 降下来。

（参考答案与解析见本节点习题 #1–#5。）
