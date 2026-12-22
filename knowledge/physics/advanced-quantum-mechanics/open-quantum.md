---
id: physics/advanced-quantum-mechanics/open-quantum
title: 密度矩阵与开放量子系统
subject: physics
course: 高等量子力学
courseSlug: advanced-quantum-mechanics
order: 6
difficulty: 5
prerequisites: [physics/quantum-mechanics/perturbation]
related: []
tags: [密度矩阵, 开放系统, Lindblad方程, 退相干]
---

# 密度矩阵与开放量子系统

## 定位

纯态矢量不足以描述统计混合、子系统或无意的测量。密度矩阵把“量子叠加”与“经典概率混合”放进同一个凸集；开放量子系统则研究与环境耦合后子系统的非幺正演化。由此得到主方程（Lindblad）、退相干与耗散、量子轨迹等，是量子信息、量子光学、统计物理和非平衡动力学的公共基础。

## 知识清单

- 密度矩阵的定义、性质与纯态判据
- 混态与叠加的区别：布洛赫球与凸组合
- 约化密度矩阵与迹；纯化的概念
- 复合系统、Schmidt 分解与纠缠判据
- 量子信道的 CPTP 映射与 Kraus/Kraus–Choi 表示
- 开放系统的建立：系统-环境总 Hamiltonian 与 Born–Markov–RWA 近似
- Lindblad 主方程（GKLS 定理）
- 振幅阻尼、相位阻尼、退相位与热弛豫解
- $T_1$、$T_2$ 与退相干时间的关系；纯退相
- 量子测量与 $POVM$；Zeno 效应
- 量子跳跃/轨迹与随机薛定谔方程
- 退相干、经典极限与林德布拉德热化

## 核心内容

### 1. 密度矩阵与纯/混态

对系综 $\{|\psi_k\rangle,p_k\}$（$\sum_kp_k=1$），定义密度算符

$$
\rho=\sum_kp_k|\psi_k\rangle\langle\psi_k|,\qquad
{\rm Tr}\,\rho=1,\qquad
\rho=\rho^\dagger\succeq0 .
$$

任意算符 $A$ 的期望为 $\langle A\rangle={\rm Tr}(\rho A)$。纯态 $\rho=|\psi\rangle\langle\psi|$ 满足 $\rho^2=\rho$，${\rm Tr}\,\rho^2=1$；混态为凸组合且 $0<{\rm Tr}\,\rho^2<1$。归一化一般取 ${\rm Tr}\rho=1$，但允许不归一化（未归一化的密度矩阵）时须小心期望值的归一化。对两能级系统

$$
\rho=\frac12(1+\mathbf r\cdot\boldsymbol\sigma),\qquad |\mathbf r|\le1,
$$

$|\mathbf r|=1$ 是纯态（Bloch 球面），$|\mathbf r|<1$ 是混态； Bloch 球的半径大小正是“混合度”。注意不同的统计混合可以给出相同的 $\rho$，密度矩阵不唯一决定制备方式；但所有可观测期望值由 $\rho$ 完全确定，这就是它在理论上充分的理由。

### 2. 复合系统与约化密度矩阵

两个子系统 A、B 的态为 $|\psi\rangle_{AB}=\sum_{i,j}c_{ij}|i\rangle_A|j\rangle_B$。对 B 取部分迹得到 A 的约化密度矩阵

$$
\rho_A={\rm Tr}_B\left(|\psi\rangle\langle\psi|\right),
\qquad
\langle A\rangle={\rm Tr}_A(\rho_A A).
$$

约化后的 $\rho_A$ 可含混态成分：即使总态纯，子系统也可能是混态。Schmidt 分解为 $|\psi\rangle=\sum_k\sqrt{p_k}|u_k\rangle_A|v_k\rangle_B$；$p_k$ 为约化矩阵的非零本征值。若 Schmidt 数 $>1$，则 $S_{AB}$ 与 $S_A$、$S_B$ 不等（熵是“关联”给出来的），两体纯态的纠缠熵 $S_A=S_B$；判断纠缠的必要条件是 $\rho_{AB}\neq\rho_A\otimes\rho_B$（充分条件需进一步检验，例如对两体系统用 Peres–Horodecki 判据：部分转置非负是没纠缠的必要条件，对 $2\times2$ 和 $2\times3$ 也是充分条件）。测得的联合概率为 $p(a,b)={\rm Tr}(\rho_{AB}M_a\otimes M_b)$，这是 Bell 不等式与量子非局域性的出发点。

纯化定理：任意混态 $\rho_A$ 都可写为某个更大纯态 $|\Psi\rangle_{AB}$ 的约化，且不同的纯化由环境上的等距变换联系。这个简单但重要的观察是“环境”概念与开放系统理论的基础：一切混态都可以被理解为纯态的一部分。

### 3. 量子信道与 CPTP 映射

子系统演化由完全正、迹保持（CPTP）的线性映射 $\mathcal E$ 给出：

$$
\mathcal E(\rho)=\sum_iK_i\rho K_i^\dagger,\qquad \sum_iK_i^\dagger K_i=1
$$

（Kraus 表示）。完全正性要求 $(\mathcal E\otimes\mathbb 1)(\rho)\succeq0$ 对任意辅助系统成立，比单纯“保正”更强；Kraus 算符的个数可超过系统维数，但线性独立的 $K_i$ 至多 $d^2$ 个。Stinespring 扩张把 $\mathcal E$ 实现为 $\mathcal E(\rho)={\rm Tr}_E(U(\rho\otimes|0\rangle\langle0|)U^\dagger)$。Choi 矩阵 $J_{\mathcal E}=(\mathcal E\otimes\mathbb1)(|\Omega\rangle\langle\Omega|)$ 完全刻画信道（$\Omega$ 为最大纠缠态）。常用的信道例子：

- 退相位（dephasing）：$K_0=\sqrt{1-p}\,I,\ K_1=\sqrt p\,\sigma_z$；
- 振幅阻尼（amplitude damping）：$K_0=\begin{pmatrix}1&0\\0&\sqrt{1-\gamma}\end{pmatrix},\ K_1=\begin{pmatrix}0&\sqrt\gamma\\0&0\end{pmatrix}$，描述 $|1\rangle\to|0\rangle$ 的自发辐射（$\gamma=1-e^{-\Gamma t}$）；
- 比特翻转：$K_0=\sqrt{1-p}I,\ K_1=\sqrt p\,\sigma_x$；
- 完全退极化：$\mathcal E(\rho)=(1-p)\rho+p\,\mathbb1/d$。

CPTP 的结构决定了“量子操作”的可行范围；例如不可实现超光速通信、不可复制未知量子态（No-cloning）都与此相关。对幺正演化本身取 $K_1=U$ 即可。

### 4. 从系统-环境到 Lindblad 方程

开放系统由总 Hamiltonian 分解：

$$
H_{\rm tot}=H_S\otimes1_E+1_S\otimes H_E+H_I,\qquad
H_I=\sum_\alpha S_\alpha\otimes E_\alpha .
$$

取 Born（弱耦合，环境近似不受影响）、Markov（环境关联时间 $\tau_E$ 远小于系统弛豫时间，记忆遗忘）、RWA（旋转波近似，只留慢变项）后，系统的约化密度矩阵满足 GKLS/Lindblad 方程（$\hbar=1$）：

$$
\frac{d\rho}{dt}=-i[H_S,\rho]
+\sum_k\gamma_k\left(L_k\rho L_k^\dagger-\frac12\{L_k^\dagger L_k,\rho\}\right),
\qquad \gamma_k\ge0 .
$$

$L_k$ 为跳跃（Lindblad）算符；GKLS 定理保证这是使演化完全正且迹保持的最一般生成元形式；$\gamma_k\ge0$ 是“非负耗散率”。第一项是幺正演化，其余项描述环境导致的信息丢失与耗散。注意 Lindblad 方程是时间局域、生成元不显含时间的 Markov 半群近似；强耦合、非 Markov（记忆）或低温环境需要 Redfield、HEOM、NEGF 等更一般方法，不要把它当成普适严格结果。

### 5. 典型例：振幅阻尼、相位阻尼与 $T_1,T_2$

**振幅阻尼**（二能级，$\gamma=\Gamma$）：Lindblad 跳跃 $L=\sqrt\Gamma\,\sigma_-$。Bloch 分量解为

$$
\langle\sigma_z\rangle(t)=\langle\sigma_z\rangle(0)e^{-\Gamma t}+\langle\sigma_z\rangle_{\rm eq}(1-e^{-\Gamma t}),
\quad
\langle\sigma_\pm\rangle(t)=\langle\sigma_\pm\rangle(0)e^{-\Gamma t/2},
$$

若只有自发辐射、无热激发，$\rho_{ee}=\rho_{ee}(0)e^{-\Gamma t}$，$\rho_{gg}=1-\rho_{ee}$。这里 $\rho_{eg}$ 的衰减率是 $\Gamma/2$，而 $\rho_{ee}$ 的衰减率是 $\Gamma$：对角弛豫时间 $T_1=1/\Gamma$，相位相干时间 $T_2=2T_1$（对纯自发辐射）。加上纯退相（$L=\sqrt{\gamma_\phi}\sigma_z/2$）后

$$
\frac{1}{T_2}=\frac{1}{2T_1}+\frac{1}{T_\phi},\qquad T_\phi=2/\gamma_\phi ,
$$

这正是核磁共振/超导比特中 $T_2\le2T_1$ 的来源。若热激发不能忽略，则 $T_1^{-1}=W_\uparrow+W_\downarrow$，$T_2^{-1}=\frac12(W_\uparrow+W_\downarrow)+T_\phi^{-1}$，且 $W_\uparrow/W_\downarrow=e^{-\hbar\omega/k_BT}$（KMS 细致平衡）。**相位阻尼**是只衰减 $\rho_{01}$ 不改变布居数（纯退相）的情形，与振幅阻尼不同：前者不耗散能量，后者同时改变能量。

### 6. 退相干、经典极限与量子轨迹

若哈密顿量为 $H=H_S+H_E+V$ 且耦合 $V$ 使环境态依赖于系统状态，则 off-diagonal 的相干项以环境“哪条路径”信息而衰减：振幅 $\rho_{ij}$ 被因子 $\langle E_j|E_i\rangle$ 抑制。一般地，当环境大且外界可区分不同 $S$ 态时，相干时间可能指数短；这是宏观物体呈现经典性质的机制之一（指针基的选择性：$H_I$ 使某组 $S$ 本征基免于进一步纠缠的 $\delta$-basis）。注意“退相干”不是“测量”本身，也不等于“波函数坍缩”：在封闭的总系统里演化仍幺正，纯总态变为纠缠态，局部 $\rho_S$ 变为混态，无信息真正消失。

量子轨迹（unraveling）：Lindblad 方程可视为噪声平均后的 master equation，对应随机薛定谔方程

$$
d|\psi\rangle=\left[-iH_{\rm eff}-\frac12\sum_k\gamma_k\left(L_k^\dagger L_k-\langle L_k^\dagger L_k\rangle\right)\right]|\psi\rangle d\xi
+\text{量子跳跃项},
$$

其中 $H_{\rm eff}=H_S-\frac i2\sum_k\gamma_kL_k^\dagger L_k$ 非厄米；跳跃对应探测到“量子”进入环境的时刻，跳跃之间演化非幺正、范数衰减，条件态归一化后得到纯态轨迹。这一图像既用于数值模拟（量子跳跃法），也给出“量子轨迹 vs. 热平均”的直观：单次实验记录一条轨迹，统计平均满足 Lindblad。量子测量由 $POVM$ 元素 $E_a$（$E_a\ge0$、$\sum E_a=1$，一般非正交、多于维数）描述，概率 $p_a={\rm Tr}(\rho E_a)$；连续监测的强测量极限可出现量子 Zeno 效应（频繁测量使演化冻结），这也是“测量反作用”。

## 关键推导与直觉

### 为什么需要密度矩阵：部分迹的例子

取 Bell 态 $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$。对 B 取部分迹：

$$
\rho_A=\frac12(|0\rangle\langle0|+|1\rangle\langle1|)=\frac12I .
$$

虽然总态纯且确定，A 单独测量时结果是完全混合的；任何对 A 的操作都不能违背由 $\rho_A$ 给出的统计。这比“系综”解释更强：局部约化密度矩阵包含了 A 的全部可观测信息。此外 $\rho\neq\rho^2$ 表示混态，但“混态”不必来自无知（系综）；它可来自与环境纠缠，二者在局部观测上不可区分。对两体纯态，${\rm Tr}\,\rho_A^2=1$ 当且仅当乘积态（Schmidt 数 1）。

### 振幅阻尼的推导与 $T_2=2T_1$

Lindblad 方程中，取 $H_S=0$、$L=\sqrt\Gamma\,\sigma_-$（$\sigma_-=|0\rangle\langle1|$）。对密度矩阵：

- 对角：$\dot\rho_{11}=-\Gamma\rho_{11}$，$\dot\rho_{00}=+\Gamma\rho_{11}$，所以 $\rho_{11}(t)=e^{-\Gamma t}\rho_{11}(0)$；
- 非对角：$\dot\rho_{01}=-\frac\Gamma2\rho_{01}$（由 $-\frac12\{L^\dagger L,\rho\}$ 的 $\rho_{01}$ 项贡献 $\Gamma/2$），故 $\rho_{01}(t)=e^{-\Gamma t/2}\rho_{01}(0)$。

所以相干衰减率是 $\Gamma/2$，布居衰减率是 $\Gamma$，$T_2=2T_1$。若再加纯退相 $L_\phi=\sqrt{\gamma_\phi}\,\sigma_z/2$：$\{L_\phi^\dagger L_\phi,\rho\}=2(\gamma_\phi/4)\rho$，对 $\rho_{01}$ 给出额外 $\gamma_\phi/2$ 衰减，总 $T_2^{-1}=\Gamma/2+\gamma_\phi/2$。这一结构解释了实验上 $T_2<T_1$ 的情形（还有热噪声等）。

### CPTP 与“为什么不是任意正的线性映射”

如果只要求映保正矩阵到正矩阵，而不管与辅助系统的纠缠，则 $\mathcal E\otimes\mathbb 1$ 可能不保正；在开放系统里，系统可以被辅助系统纠缠后再演化（时间反序等），会出现负本征值，违背概率解释。Kraus 形式通过显式“环境-系统幺正演化 + 环境迹”保证了完全正性；反过来 Choi 矩阵半正定等价于 Kraus 表示。因此“完全正性”是量子信道的基本公理，物理上对应“可耦合任意环境后的概率仍非负”。

### 为什么退相干时间可远短于耗散时间

若环境只“看”系统态而基本不带走能量（如纯退相），则 $\rho_{01}$ 在 $\sim1/T_\phi$ 内衰减，而 $\rho_{11}$ 几乎不变。用无相互作用的散射模型算：电子与气体原子碰撞引起相干因子 $\langle e^{i(k-k')\cdot(b_i-b_j)}\rangle$，只对 off-diagonal 起作用；对两个不同位置态，路径信息让相干项指数衰减，而各自的布居基本不变。气体密度越大、温度越高，退相干率越大；宏观物体的干涉被环境迅速瓦解，这解释了为什么很难观察到宏观的 Schrödinger 猫，也说明“退相干是环境的有效经典化，不需要引入新的动力学”。

## 常见误区

- 误区：混态与叠加是同一回事，只是概率不同。 → 正解：纯叠加有相干项（非对角元）可干涉，统计混合没有确定的相位；同一个 $\rho$ 可以对应纯叠加（若纯）或不同系综（若混）。
- 误区：$\rho$ 由态矢量唯一决定，或 ${\rm Tr}\,\rho^2=1$ 也可是混态。 → 正解：纯态判据是 $\rho=|\psi\rangle\langle\psi|$ 且 $\rho^2=\rho$；混态 ${\rm Tr}\,\rho^2<1$。相同混合 $\rho$ 可有不同制备。
- 误区：对纯总态，子系统也是纯态。 → 正解：纠缠时约化 $\rho_A$ 是混态；Schmidt 数 $>1$ 时子系混合。
- 误区：开放系统的演化是幺正的。 → 正解：总系统幺正，子系统约化演化一般非幺正但 CPTP；由环境导致的“信息丢失”是系统+环境走向纠缠，不是总信息丢失。
- 误区：$T_2$ 总等于 $2T_1$。 → 正解：只有纯自发辐射、无额外纯退相时成立；一般 $T_2^{-1}=\frac1{2T_1}+T_\phi^{-1}$，故 $T_2\le2T_1$；实验中 $T_2\ll T_1$ 常见。
- 误区：Lindblad 方程是精确的、适用于任意强耦合或低温系统。 → 正解：它是弱耦合、Markov、可能加 RWA 后的有效方程；强耦合、非 Markov、批处理需更一般方法。
- 误区：退相干就是波函数坍缩。 → 正解：线性幺正演化的环境纠缠导致表观混态；坍缩是测量公设或有效描述，二者概念不同。

## 自查问题

1. 给出 $\rho$ 的定义与三个性质；如何用 Bloch 球区分纯态与混态？为什么相同的 $\rho$ 可来自不同系综？
2. 对 Bell 态求 $\rho_A$，说明子系统的混合性来源；Schmidt 分解与熵如何刻画纠缠？
3. 写出 Kraus 表示与 Lindblad 主方程；为什么 CPTP 比“保正”要求更强？
4. 求振幅阻尼主方程的 $\rho_{11}(t)$ 与 $\rho_{01}(t)$，说明 $T_1,T_2$ 的来源；有纯退相时如何修正？
5. 解释测量问题中 POVM 与量子轨迹（unraveling）的关系；“退相干”为什么不需要引入非线性？

（答案与解析见对应习题：`physics/advanced-quantum-mechanics/open-quantum#1` 等。）
