---
id: physics/quantum-information/qubits
title: 量子比特与叠加纠缠
subject: physics
course: 量子信息与量子计算
courseSlug: quantum-information
order: 1
difficulty: 3
prerequisites: [physics/quantum-mechanics/operators]
related: []
tags: [量子比特, 叠加, 纠缠, 密度矩阵]
---

# 量子比特与叠加纠缠

## 定位

经典比特只有 0 或 1；量子比特是一个二维复 Hilbert 空间中的单位向量，其相位、叠加与纠缠没有经典对应。本节给出量子信息的基本对象：纯态与 Bloch 球、多比特张量积、纠缠、密度矩阵与测量，讨论不可克隆与 Bell 非定域性，并说明为何“量子并行”不能直接读出指数多条路径。它是量子门、算法与纠错的共同基础。

## 知识清单

- 量子比特、计算基与 Bloch 球
- 叠加、相对相位与量子测量
- 多比特张量积与纠缠；Schmidt 分解
- 混合态、密度矩阵、约化密度矩阵与熵
- CPTP 映射与基本噪声模型
- 不可克隆定理与量子信息的基本限制
- Bell 不等式、非定域性与量子通信资源
- 物理量子比特与退相干时间

## 核心内容

### 1. 量子比特与 Bloch 球

单量子比特的纯态为

$$
|\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\qquad
|\alpha|^2+|\beta|^2=1,\quad \alpha,\beta\in\mathbb C.
$$

整体相位 $e^{i\gamma}$ 不改变任何测量概率，因此物理状态是复射影直线 $\mathbb{CP}^1$，可参数化为

$$
|\psi(\theta,\phi)\rangle=
\cos\frac\theta2|0\rangle+e^{i\phi}\sin\frac\theta2|1\rangle,
\qquad 0\le\theta\le\pi,\ 0\le\phi<2\pi.
$$

对应的 Bloch 球为 $\theta$ 极角、$\phi$ 方位角，自旋向上 $|0\rangle$ 在北极、向下 $|1\rangle$ 在南极。叠加态 $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ 与 $|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$ 在赤道上，二者相差的不是整体相位，而是相对相位 $\phi=\pi$，因而是正交的、可被 $X$ 基测量区分的不同态。Bloch 球表面每一点都是纯态；球内点对应混合态（见第 3 小节）。

需要注意：$|0\rangle$ 与 $|1\rangle$ 是同一组基下的两种结果，但一个量子比特并不“同时是 0 和 1”。真正可观测的是在所选测量基下各结果的概率与干涉条纹；若只说“叠加”而不指定基和测量，只是未操作化的描述。

### 2. 多比特、张量积与纠缠

$n$ 个量子比特的量子态属于 $(\mathbb C^2)^{\otimes n}$，计算基写作 $|x\rangle$，$x\in\{0,1\}^n$：

$$
|\psi\rangle=\sum_{x\in\{0,1\}^n}\alpha_x|x\rangle,
\qquad \sum_x|\alpha_x|^2=1.
$$

它有 $2^n$ 个复振幅。若 $\alpha_x=\prod_{j=1}^n\alpha_{x_j}$，则是乘积态；否则是纠缠态。两比特的 Bell 态

$$
|\Phi^+\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}
$$

不能写成 $|\psi_1\rangle|\psi_2\rangle$：测量第一个比特得 0 或 1，第二个立即关联。一般两体纯态可作 Schmidt 分解

$$
|\psi\rangle=\sum_{i=1}^{d}\sqrt{p_i}\,|u_i\rangle|v_i\rangle,
\qquad p_i\ge0,\ \sum_ip_i=1,
$$

约化密度矩阵的本征值就是 $p_i$。若只有一项，态为乘积态；若多于一项，则纠缠。Schmidt 系数个数（Schmidt 秩）与约化熵 $\sum_i-p_i\log_2p_i$ 是纯态两体纠缠的自然度量。纠缠对基矢选择不变（在局域幺正下），是比“叠加”更强的资源。

### 3. 密度矩阵与混合态

若系统以概率 $p_i$ 处于 $|\psi_i\rangle$（系综），密度矩阵为

$$
\rho=\sum_i p_i|\psi_i\rangle\langle\psi_i|,
\qquad \operatorname{Tr}\rho=1,\quad \rho=\rho^\dagger\ge0.
$$

任意 $2\times2$ 密度矩阵可唯一写成

$$
\rho=\frac12\left(I+\mathbf r\cdot\boldsymbol\sigma\right),
\qquad |\mathbf r|\le1,\quad \boldsymbol\sigma=(\sigma_x,\sigma_y,\sigma_z).
$$

$|\mathbf r|=1$ 是纯态（Bloch 球面），$|\mathbf r|<1$ 是混合态，球心 $I/2$ 是完全混合。纯态判据为 $\operatorname{Tr}\rho^2=1$，混合态则 $<1$。密度矩阵把“量子叠加”与“经典统计不确定性”统一表述：同一个 $\rho$ 可由不同系综分解产生，所有可观测统计只依赖 $\rho$。量子熵（von Neumann 熵）定义为

$$
S(\rho)=-\operatorname{Tr}(\rho\log_2\rho),
$$

纯态 $S=0$，完全混合比特 $S=1$。它是“混合程度”而非“信息量”的直接同义词。

对复合系统 $AB$，约化密度矩阵由偏迹给出：$\rho_A=\operatorname{Tr}_B\rho_{AB}$。例：$|\Phi^+\rangle$ 的 $\rho_{AB}=|\Phi^+\rangle\langle\Phi^+|$ 是纯态，但

$$
\rho_A=\operatorname{Tr}_B|\Phi^+\rangle\langle\Phi^+|
=\frac12(|0\rangle\langle0|+|1\rangle\langle1|)=\frac I2
$$

是完全混合的。这说明“熵”是相对于观察者所能访问的子系统的；全局纯态可以局域混合。纠缠熵 $S(\rho_A)$ 对纯态两体系统是对称的。

### 4. 测量、不确定性与不可区分性

封闭系统的演化是保持内积的线性幺正变换 $|\psi\rangle\mapsto U|\psi\rangle$；测量是另外的操作。投影测量由正交投影算符 $\{P_m\}$（$P_mP_{m'}=\delta_{mm'}P_m$，$\sum_mP_m=I$）描述：

$$
p(m)=\langle\psi|P_m|\psi\rangle=\operatorname{Tr}(\rho P_m),
$$

测量后态为 $P_m|\psi\rangle/\sqrt{p(m)}$。更一般地，POVM 用正算符 $M_m$（满足 $\sum_mM_m=I$）描述结果概率 $\operatorname{Tr}(\rho M_m)$；$M_m=E_m^\dagger E_m$ 对应 Kraus 算符 $E_m$。测量基不同，概率与后态就不同；期望值 $\langle A\rangle=\operatorname{Tr}(\rho A)$。Robertson 不确定关系

$$
\Delta A\,\Delta B\ge\frac12|\langle[A,B]\rangle|
$$

对两个非对易观测量成立，其根源是非对易性，而不仅是仪器粗糙或“看坏了”。但对易观测量可以联合测量；单次测量只给出一个结果，重复测量需对相同制备的多个拷贝进行。量子态层析、量子过程层析都需要多个拷贝与许多测量设置，这也是量子态不可被单次复制的操作性体现。

两个纯态的不可区分程度用保真度 $|\langle\phi|\psi\rangle|^2$；更一般有保真度 $F(\rho,\sigma)$ 与迹距离。若 $\rho,\sigma$ 的支撑正交，则一次测量即可无歧义区分；否则不存在确定性区分。Helstrom 测量给出最小错误概率，且一次测量不能提取 $\rho$ 的全部信息。

### 5. 不可克隆与量子信息限制

不可克隆定理：不存在能对任意未知 $|\psi\rangle$ 与另一起始态 $|0\rangle$ 实现 $|\psi\rangle|0\rangle\mapsto|\psi\rangle|\psi\rangle$ 的幺正操作。证明只需内积守恒：若对 $|\psi\rangle$ 与 $|\phi\rangle$ 都成立，则

$$
\langle\psi|\phi\rangle
=\langle\psi|\phi\rangle^2
\quad\Rightarrow\quad
\langle\psi|\phi\rangle\in\{0,1\}.
$$

即只能克隆一组正交态（它们可被经典地区分），不能克隆任意未知叠加态。物理上也无法用“先测量再制备”绕过：测量只能给出一个基下的结果，且会扰动未知相干性。不可克隆保证了量子密钥分发中的窃听必然留下痕迹（与测量扰动结合），也说明经典信道不能直接把量子态传走。

由不可克隆与线性性还导出量子信息的若干限制：未知量子态不能被删除、不能被广播到多个输出而保持所有局域态不变；$n$ 个量子比特尽管含 $2^n$ 个振幅，但可访问的经典信息受 Holevo 界限制，不能当作 $n$ 位经典数据直接“读指数多条路径”。Holevo 界说通过发送平均态 $\rho$ 的 $n$ 个量子比特，最多可可靠传递 $S(\rho)$（通常 $\le n$）个经典比特；它依赖具体传输的态。量子态的“连续性”与测量读出有限性是量子计算难度与优势的共同来源。

### 6. 纠缠、Bell 非定域性与量子通信

Bell 态 $|\Phi^+\rangle$ 的相关性违反 Bell 不等式。对两个粒子分别测 $A_0,A_1$ 与 $B_0,B_1$（取 $\pm1$），局域隐变量理论满足

$$
|S|\le2,\qquad S=\langle A_0B_0\rangle+\langle A_0B_1\rangle+\langle A_1B_0\rangle-\langle A_1B_1\rangle.
$$

量子力学中，适当选取测量方向可从 $|\Phi^+\rangle$ 得到 $|S|=2\sqrt2$（Tsirelson 界），与实验的 Bell 检验一致，排除了局域实在论描述。必须强调：纠缠不传递超光速信号，因为任一方单独看到的都是 $I/2$ 的随机结果，关联只在 Alice 与 Bob 比对结果后才显现——即“无信号条件”。因此违背 Bell 不等式并不与相对论因果性冲突。

纠缠是可量化、可操作的资源：量子隐形传态用预先共享的 Bell 态与 2 位经典通信，把未知量子态从 Alice 送到 Bob（Bob 的恢复幺正依赖经典比特）；超密编码用 1 个量子比特 + 共享纠缠传递 2 位经典信息（需量子信道）。两者都说明必须同时计入经典通信与纠缠消耗，不能把纠缠当作“无限带宽”。纠缠单配性（monogamy）：若两比特最大纠缠，它们与第三方的关联受限。

### 7. 物理量子比特与退相干

物理量子比特不是抽象标签，而是某个真实系统的两个正交能级或模式：离子内态、超导电路能级、光子偏振路径、中性原子自旋、半导体自旋或电子自旋等。实现量子计算的基本要求常概括为 DiVincenzo 判据：可扩展的量子比特系统；能可靠初始化；相干时间远长于门时间；有通用量子门集；有能读出的量子比特；另需飞行量子比特在节点间传输与可靠存储。不同平台的连接方式、频率与温度条件差别很大。

环境耦合导致退相干。若只考虑振幅阻尼，激发态布居按 $T_1$ 衰减（能级弛豫）；相位相干按 $T_2$ 衰减（$T_2\le2T_1$）。$T_2^*$ 是 Ramsey 自由进动实验中包含低频噪声的退相干时间，通过回波可部分延长到 $T_2$；$T_1$、$T_2$ 随平台、材料、偏置与频率变化极大。腔量子电动力学/电路量子电动力学、离子阱与光学的门保真度与读出保真度受到不同噪声限制。退相干不是“测量导致的塌缩”的简单同义语，但它确实说明：要在无纠错条件下完成长电路，需要相干时间与门数目满足严格标度。

## 关键推导与直觉

### Bloch 球参数化与纯态判据

任意纯态 $\alpha|0\rangle+\beta|1\rangle$，令 $\alpha=\cos(\theta/2)$、$\beta=e^{i\phi}\sin(\theta/2)$。计算

$$
\rho=|\psi\rangle\langle\psi|=
\frac12\begin{pmatrix}1+\cos\theta & e^{-i\phi}\sin\theta\\ e^{i\phi}\sin\theta & 1-\cos\theta\end{pmatrix}
=\frac12(I+\sin\theta\cos\phi\,\sigma_x+\sin\theta\sin\phi\,\sigma_y+\cos\theta\,\sigma_z).
$$

因此 Bloch 向量 $\mathbf r=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta)$ 长度为 1。混合态的凸组合会把 $\mathbf r$ 拉入球内，$\operatorname{Tr}\rho^2=(1+|\mathbf r|^2)/2$，于是 $\operatorname{Tr}\rho^2=1\iff|\mathbf r|=1$。这个几何图像很值钱：单比特的纯态、混合度与测量期望都能在球面上读出；“$\theta$ 与 $\phi$ 连续”并不意味着能从这个量子比特中读出任意多经典信息。

### 不可克隆定理的线性性证明

设存在幺正 $U$ 克隆任意态：$U|\psi\rangle|0\rangle=|\psi\rangle|\psi\rangle$ 且 $U|\phi\rangle|0\rangle=|\phi\rangle|\phi\rangle$。幺正保持内积：

$$
\langle\psi|\phi\rangle
=\langle\psi|\phi\rangle\cdot\langle0|0\rangle
=\langle\psi|\psi\rangle\,\langle\phi|\phi\rangle
=|\langle\psi|\phi\rangle|^2.
$$

非负实数 $x=|\langle\psi|\phi\rangle|$ 满足 $x=x^2$，故 $x=0$ 或 $1$。非正交态（$0<x<1$）也不可能被克隆。这个证明只用了线性性与内积结构，不依赖测量细节。更强地，即使允许测量与后处理，也不能同时得到多个完全相同的未知纯态拷贝。纠缠为何不能通信？设共享 $|\Phi^+\rangle$，Alice 只做局域操作并测量，其约化态仍是 $I/2$；Bob 的边缘概率不变，因而无信号。

### Bell 关联与约化熵

$|\Phi^+\rangle$ 的约化密度矩阵 $\rho_A=I/2$，$S(\rho_A)=1$ 比特，这是最大两体纠缠。若测量 $A_z\otimes B_z$，结果 00 与 11 各半；若测 $A_x$，$|\Phi^+\rangle$ 在 $X$ 基下是 $|++\rangle+|--\rangle$ 型关联，同样完全相关。两组互补基的完全关联无法用任何局域隐变量解释：变量要同时预先决定 $z$ 与 $x$ 测量结果会违反不确定性/非对易性。Bell 不等式把这一“无法预先赋确定值”变成可实验检验的不等式；$2\sqrt2$ 与 $2$ 的差距即纠缠的“非经典强度”。

## 常见误区

- 误区：量子比特“同时是 0 和 1”，所以一次测量能读出两个值。 → 正解：叠加态在各基下给出概率幅；单次测量只得到一个结果。叠加可在适当基下表现为确定态，关键在于测量基。
- 误区：整体相位与相对相位一样，都不可观测。 → 正解：整体相位不可观测；相对相位决定 $X/Y$ 基测量与干涉，是物理上可观测的。例如 $|+\rangle$ 与 $|-\rangle$ 是正交态。
- 误区：纠缠能实现超光速通信。 → 正解：局域测量结果各自完全随机，联合关联只在经典比对中显现；无信号条件保证不能以纠缠传信，隐形传态还需 2 位经典通信。
- 误区：密度矩阵总是表示“不知道系统实际处于哪个纯态”，只是经典无知。 → 正解：约化密度矩阵的混合性可来自与环境纠缠（全局纯态）；即使知道全局态，子系统仍可是混合的。反过来，同一 $\rho$ 可有不同系综分解，无法从中读出“真实”系综。
- 误区：$T_2$ 一定等于 $2T_1$，相干时间只由能量弛豫决定。 → 正解：纯退相位过程可使 $T_2\ll2T_1$；$T_2^*$ 还包括低频噪声，回波可延长到 $T_2$。

## 自查问题

1. 为什么单量子比特纯态可用 Bloch 球面上的点表示？球内点代表什么？验证 $\operatorname{Tr}\rho^2=1$ 对纯态成立。
2. 写出两比特一般纯态，说明乘积态与纠缠态的判据；对 $|\Phi^+\rangle$ 求约化密度矩阵与纠缠熵。
3. 证明不可克隆定理，并说明它与“未知态不能删除/广播”的联系。
4. 密度矩阵与纯态系综是什么关系？为什么同一 $\rho$ 可有不同分解？
5. 投影测量与 POVM 有何区别？期望值、不确定关系与测量基的关系是什么？

（答案与解析见习题 `physics/quantum-information/qubits#1` 等。）
