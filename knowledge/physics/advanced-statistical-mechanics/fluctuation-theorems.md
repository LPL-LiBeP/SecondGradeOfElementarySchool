---
id: physics/advanced-statistical-mechanics/fluctuation-theorems
title: 涨落定理与随机热力学
subject: physics
course: 高等统计物理
courseSlug: advanced-statistical-mechanics
order: 6
difficulty: 5
prerequisites: [physics/advanced-statistical-mechanics/nonequilibrium]
related: []
tags: [涨落定理, 随机热力学, 熵产生, Jarzynski等式]
---

# 涨落定理与随机热力学

## 定位

非平衡统计力学节点给出了 Boltzmann 方程、线性响应与 H 定理，但热力学第二定律在那里是一个平均陈述。本节点把讨论推进到**有限时间、有限系统、单条随机轨迹**的层次：随机热力学为过程定义功、热与熵产生，涨落定理（Jarzynski 等式、Crooks 关系、熵产生涨落定理）则精确刻画了这些量的完整概率分布。它们是"平均耗散 ≥ 0"的精细版本：第二定律仍成立，但不再逐轨迹成立；负熵产生的轨迹存在，只是指数稀有。Jarzynski 等式还给出了从非平衡功分布提取平衡自由能差的方法。

## 知识清单

- 随机热力学的过程定义：功、热、系统与热库熵变
- 局部细致平衡与轨迹熵产生
- Jarzynski 等式及推导
- Crooks 涨落定理与细致涨落定理
- 积分涨落定理与第二定律的关系
- 长时间极限：大偏差形式、Gaussian 涨落与涨落耗散
- 量子功的两次投影测量（TPM）与量子 Jarzynski 等式
- 信息热力学与热力学不确定性关系（简介）

## 核心内容

### 1 随机热力学的基本对象

考虑一个由参数 $\lambda(t)$ 驱动的系统，$t\in[0,\tau]$，初态为温度 $T$ 的 Gibbs 态 $p_0(z)=e^{-\beta H_{\lambda(0)}(z)}/Z_0$。对一条微观轨道 $z(t)$，外界对系统做功
$$
W[z]=\int_0^\tau dt\,\frac{\partial H_{\lambda(t)}(z(t))}{\partial t},
$$
系统内能变化 $\Delta E=H_{\lambda(\tau)}(z_\tau)-H_{\lambda(0)}(z_0)$，热流进系统 $Q=\Delta E-W$。对孤立、绝热的 Hamiltonian 驱动，$Q=0$，$W=\Delta E$；若系统与温度为 $T$ 的热库接触，则热交换在局部细致平衡中体现。定义平衡自由能差
$$
\Delta F=F_{\lambda(\tau)}-F_{\lambda(0)}
=-\beta^{-1}\ln\frac{Z_\tau}{Z_0}.
$$
在弱耦合、初始平衡、终态平衡的标准设定下，系统加环境的总熵变（以 $k_B$ 为单位）为
$$
\Sigma_{\rm tot}[z]=\beta\big(W[z]-\Delta F\big).
$$
更一般地，对随机轨迹集合，若 $P_F[\Gamma]$ 是正向协议下一条轨迹的概率，$P_R[\tilde\Gamma]$ 是时间反演协议下反演轨迹的概率，则**局部细致平衡**可表述为轨迹水平的关系
$$
\frac{P_F[\Gamma]}{P_R[\tilde\Gamma]}=e^{\Sigma[\Gamma]},
$$
其中 $\Sigma[\Gamma]$ 是沿该轨迹的总熵产生，包含系统熵变与环境熵变。这个关系比"宏观第二定律"强得多：它逐条轨迹地把正向/反向概率之比与熵产生联系起来。环境必须足够大且处于平衡，才能把"热库吸放热"视为与轨迹细节无关的温度项。

### 2 Jarzynski 等式

**经典哈密顿（孤立）情形。** 系统初态为 Gibbs 态，作相空间点变换 $z_0\mapsto z_\tau$。Hamiltonian 流保持相空间体积（Liouville 定理），故
$$
\left\langle e^{-\beta W}\right\rangle_0
=\int dz_0\,\frac{e^{-\beta H_0(z_0)}}{Z_0}\,
e^{-\beta[H_\tau(z_\tau)-H_0(z_0)]}
=\frac{1}{Z_0}\int dz_\tau\,e^{-\beta H_\tau(z_\tau)}
=\frac{Z_\tau}{Z_0}
=e^{-\beta\Delta F}.
$$
关键是：初态权重里的 $e^{-\beta H_0}$ 与功因子里的 $e^{+\beta H_0}$ 抵消，而末态因 Liouville 定理回到 $e^{-\beta H_\tau}$。初态平衡与末态的功劳都不可少；过程中间完全可以远离平衡，终态也不必是平衡态（$Z_\tau$ 只是末态 Hamilton 的配分函数）。

**量子 TPM 情形。** 初态 $\rho_0=\sum_np_n^0|n,0\rangle\langle n,0|$，末态 Hamilton 本征态 $|m,\tau\rangle$。两次投影测量给出功 $W=E_m^\tau-E_n^0$，分布为
$$
P_F(W)=\sum_{n,m}p_n^0
\left|\langle m,\tau|U|n,0\rangle\right|^2
\delta\big(W-E_m^\tau+E_n^0\big).
$$
若初态为 Gibbs 态，则
$$
\left\langle e^{-\beta W}\right\rangle_{\rm TPM}
=\frac1{Z_0}\sum_{n,m}
e^{-\beta E_n^0}
\left|\langle m,\tau|U|n,0\rangle\right|^2
e^{-\beta(E_m^\tau-E_n^0)}
=\frac1{Z_0}\sum_m e^{-\beta E_m^\tau}
=\frac{Z_\tau}{Z_0}.
$$
用了 $\sum_n|\langle m,\tau|U|n,0\rangle|^2=1$。因此
$$
\boxed{\left\langle e^{-\beta W}\right\rangle=e^{-\beta\Delta F}}
$$
（经典或量子 TPM；对开放系统，需在弱耦合与适当 Markov/细致平衡条件下成立）。由 Jensen 不等式，
$$
\left\langle e^{-\beta W_d}\right\rangle=1,\qquad
W_d=W-\Delta F
\quad\Longrightarrow\quad
\langle W\rangle\ge\Delta F .
$$
自由能差 $\Delta F$ 是末态与初态 Hamilton 的平衡自由能差，不是非平衡末态的自由能；Jarzynski 等式也不需要终态重新平衡。但是，指数平均对稀有事件敏感：$\langle e^{-\beta W_d}\rangle$ 中 $W_d<0$ 的轨迹虽然稀有，其指数权重却很大。因此，用有限样本估计 $e^{-\beta\Delta F}$ 需要足够的统计量。

### 3 Crooks 涨落定理

考虑正向协议 $\lambda(t)$ 与时间反演协议 $\tilde\lambda(t)=\lambda(\tau-t)$。正向从 $\lambda(0)$ 的 Gibbs 态出发；反向从 $\lambda(\tau)$ 的 Gibbs 态出发，并以时间反演的方式驱动。对满足局部细致平衡的动力学（或 TPM + 微观可逆性），有路径级关系
$$
\frac{P_F[\Gamma]}{P_R[\tilde\Gamma]}=e^{\beta(W[\Gamma]-\Delta F)}.
$$
对 $W$ 积分即 Crooks 涨落定理：
$$
\boxed{\frac{P_F(W)}{P_R(-W)}
=e^{\beta(W-\Delta F)}}
$$
等价地，对耗散功 $W_d=W-\Delta F$：
$$
\frac{P_F(W_d)}{P_R(-W_d)}=e^{\beta W_d}.
$$
这个关系比 Jarzynski 等式更强：它给出了完整分布的形状。对 $W_d$ 积分并使用 $P_R$ 归一化，就回到 Jarzynski 等式
$$
\left\langle e^{-\beta W_d}\right\rangle_F
=\int dW_d\,P_R(-W_d)=1.
$$
反过来，仅凭指数平均无法确定 $P_F$ 与 $P_R$ 的关系。由 Crooks 关系也可推出平均值 $\langle W_d\rangle_F\ge0$（对 $W_d$ 的正部做积分比较可得）。

**熵产生涨落定理。** 若定义 $\Sigma=\ln(P_F[\Gamma]/P_R[\tilde\Gamma])$，则
$$
\frac{P_F(\Sigma)}{P_R(-\Sigma)}=e^{\Sigma},\qquad
\left\langle e^{-\Sigma}\right\rangle=1,
\qquad\langle\Sigma\rangle\ge0.
$$
这就是积分涨落定理；Jarzynski 等式是它在 $\Sigma=\beta(W-\Delta F)$ 时的特例。注意：正向与反向协议都必须在各自初态平衡下取样；对驱动的稳态系统，稳态熵产生涨落定理需要另外的条件（如局部细致平衡或要求对关联函数满足 FT），不能无条件套用上面的 $P_R$ 形式。

### 4 长时间极限与第二定律的统计本性

对长时间 $\tau$ 的 NESS，定义平均熵产生率 $\sigma=\langle\Sigma\rangle/\tau$。大偏差原理写下
$$
P(\Sigma)\sim e^{-\tau I(\Sigma/\tau)}
$$
（$k_B=1$）。若时间反演下统计性质交换且 $P_R$ 对应同一稳态，则 Crooks 关系给出 $\tau\to\infty$ 的 **Gallavotti–Cohen 对称性**
$$
I(-\sigma)-I(\sigma)=\sigma .
$$
在平均附近，涨落近似 Gaussian。由上式可验证
$$
P(\Sigma)\sim
\exp\!\left[-\frac{(\Sigma-\langle\Sigma\rangle)^2}
{4\langle\Sigma\rangle}\right],\qquad
\operatorname{Var}(\Sigma)\simeq 2\langle\Sigma\rangle
\quad(\tau\to\infty),
$$
即熵产生的方差为其均值的两倍。这在线性不可逆热力学中就是涨落耗散定理的一种形式；高阶累积量则偏离 Gaussian。第二定律 $\langle\Sigma\rangle\ge0$ 从此不再逐轨迹成立：有限 $\tau$ 时存在 $\Sigma<0$ 的轨迹，但 Crooks 关系说，其反向轨迹的概率以 $e^{-|\Sigma|}$ 压低，因此宏观长时间下不可见。非平衡涨落定理并没有推翻第二定律，而是量化了"第二定律在单轨迹层面如何失效"。

### 5 量子功的测量定义与边界

在量子情形，"功"不是与单个算符对应的可观测量，因为 $[H(t),H(t')]\ne0$。两次投影测量（TPM）给出一个操作上明确定义的联合分布：先在初态 Hamilton 本征基投影，再演化，再在末态本征基投影，$\Delta E$ 即"功"。上述量子 Jarzynski 等式对这种定义成立。但 TPM 忽略初态相干性（初态在能量基下对角时无影响）并破坏中间相干；对不同测量方案（如连续测量、指针耦合测量）定义的功分布一般不相等，因此不能把某一种量子功定义当作"唯一物理的功"。当系统与热浴强耦合时，系统 Hamilton 的能级及 $\Delta F$ 需用平均力 Hamilton 或换能；弱耦合、Gibbs 初态是通常成立条件。开放量子系统的涨落定理需处理热流、量子相干性与浴的细致平衡，超出本节点的经典主方程范围；量子 TPM 的 Jarzynski 与 Crooks 关系在闭合幺正驱动下是严格的。

### 6 应用与延伸

- **自由能差估计**：从非平衡拉动实验的功分布用 $\Delta F=-\beta^{-1}\ln\langle e^{-\beta W}\rangle$ 估计；由 Crooks，$P_F(W_d)=P_R(-W_d)e^{\beta W_d}$，两分布的交点直接给出 $W_d=0$，即 $\Delta F$。这比指数平均在有限样本下更稳健。
- **信息热力学**：Landauer 擦除一位信息至少耗散 $k_BT\ln2$；若把测量记录作为反馈资源，可得到广义第二定律 $\langle W_{\rm ext}\rangle-\Delta F\ge k_BT I_{\rm mutual}$ 等。其轨迹版本也由涨落定理/细致平衡导出。
- **热力学不确定性关系（TUR）**：在稳态 Markov 过程中，对时间积分的流 $J$ 有
$$
\frac{\operatorname{Var}(J)}{\langle J\rangle^2}
\ge\frac{2k_B}{\langle\Sigma\rangle}
$$
（在通常的稳态、局部细致平衡等条件下；线性响应区取等号）。它把"流的涨落"与"熵产生"联系起来：测量越精确（方差越小），所需耗散越大，是热力学资源理论的重要定量约束。
- **实验**：单分子光镊、胶体颗粒与单电子器件中已测量功分布、熵产生分布与 Crooks 对称性；在宏观尺度，负熵产生的概率被 $e^{-|\Sigma|}$ 压制，故涨落定理在宏观极限回到第二定律。

## 关键推导与直觉

**（1）Jarzynski 等式的"抵消"机制。** 经典推导只用两件事：初态是 Gibbs 态（权重 $\propto e^{-\beta H_0}$），以及 Hamiltonian 流保体积。功 $W=H_\tau-H_0$ 的因子 $e^{-\beta W}$ 恰好把初态权重里的 $e^{-\beta H_0}$ 抵消，剩下的是末态 Hamilton 的 Gibbs 权重在末态相空间上的体积分，即 $Z_\tau$。因此，无论中间多快、多远离平衡，只要初态平衡且动力学由 Hamilton 方程给出，指数平均只认初末两端的配分函数。量子 TPM 版本用"两次测量之间的幺正演化保持 Hilbert 空间维数"替代 Liouville 定理，用完备性 $\sum_n|U_{mn}|^2=1$ 完成同样的抵消。

**（2）Crooks 关系与熵产生。** 若把一条正向轨迹与其时间反演配成对，局部细致平衡说它们的概率比等于沿该对的熵产生 $e^{\Sigma}$。对给定 $W$ 的轨迹求和，正向分布 $P_F(W)$ 与反向分布 $P_R(-W)$ 之间就出现因子 $e^{\beta(W-\Delta F)}$。取 $\ln$，得到 $\ln[P_F(W)/P_R(-W)]=\beta(W-\Delta F)$。这说明"熵产生"不只是平均值，而是用来重加权两个方向概率分布的倾斜参数。当 $W_d>0$ 时正向轨迹比反向轨迹概率大；当 $W_d<0$ 时相反。指数平均 $\langle e^{-\beta W_d}\rangle=1$ 则是这一倾斜下归一化的恒等式。

**（3）为什么 Gaussian 方差是均值的两倍。** Crooks 在大偏差形式下给出 $I(-s)-I(s)=s$。若 $I$ 在均值 $\bar s=\langle\Sigma\rangle/\tau$ 附近展开 $I(s)=\frac{(s-\bar s)^2}{2v}$，代入对称性可得 $v=2\bar s$；所以长时方差为 $2\langle\Sigma\rangle$。这是"涨落的大小由耗散决定"最直接的统计表述，也是线性响应中涨落耗散定理的熵产生版本。

## 常见误区

- 误区：Jarzynski 等式说非平衡过程的平均功等于自由能差。 → 正解：是 $\langle e^{-\beta W}\rangle=e^{-\beta\Delta F}$；由 Jensen，$\langle W\rangle\ge\Delta F$，仅在准静态可逆极限取等号。
- 误区：存在 $W<\Delta F$ 的轨迹就违反第二定律。 → 正解：第二定律约束的是系综平均；单轨迹可暂时"逆流"，但概率以指数压低。Crooks 关系精确量化：$P_F(W_d)/P_R(-W_d)=e^{\beta W_d}$。
- 误区：Jarzynski 等式对任意初态和强耦合热浴都成立。 → 正解：标准形式要求初态为相应温度的 Gibbs 态，且对孤立 Hamiltonian 驱动，或在弱耦合、局部细致平衡下；非平衡初态、初末耦合不同会有边界修正项（如 Matsuda–Kubo 等扩展形式）。
- 误区：量子功唯一等于两次投影能量差，因此所有量子过程都有唯一的功分布。 → 正解：TPM 是一种操作定义；初态相干性、测量仪器与热浴耦合都会影响定义。连续测量或指针测量会给出不同分布；TPM 的结果不能不加区分地当成"真实功"。
- 误区：Jarzynski 估计中 $\Delta F$ 是驱动后系统重新平衡的自由能。 → 正解：它是初末 Hamilton 的平衡自由能差；不需要终态弛豫，且与路径无关（只要初末态相同）。

## 自查问题

1. 写出 Jarzynski 等式与 Crooks 关系，说明它们各自需要的初态、协议与动力学条件。
2. 用经典 Liouville 定理证明 Jarzynski 等式；在量子情形如何用 TPM 定义并证明？
3. 从 Crooks 关系推出 Jarzynski 等式；反过来为什么不成立？
4. 定义耗散功 $W_d=W-\Delta F$ 与轨迹熵产生，说明为什么 $\langle W\rangle\ge\Delta F$ 但单轨迹可违背。
5. 在 NESS 长时间极限下，由涨落定理推导 $I(-s)-I(s)=s$ 以及 Gaussian 近似的方差–均值关系。

（答案与解析见 `physics/advanced-statistical-mechanics/fluctuation-theorems#1` 至 `#5`。）
