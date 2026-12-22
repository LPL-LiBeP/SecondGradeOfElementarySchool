---
id: physics/quantum-optics/open-optical-systems
title: 开放量子光学系统
subject: physics
course: 量子光学
courseSlug: quantum-optics
order: 5
difficulty: 5
prerequisites: [physics/quantum-optics/quantized-field]
related: []
tags: [开放系统, 主方程, 耗散, 输入输出理论]
---

# 开放量子光学系统

## 定位

真实的腔、原子或量子比特总与外部电磁真空、热辐射、探测装置等无限多自由度耦合；它们的能量会离开、相位会被随机化、测量会改变状态。刻画这类系统不必把环境全纳入波函数，而是追踪系统的约化密度算符。量子光学提供一套具体而可计算的框架：Born–Markov 近似下的 Lindblad 主方程、输入–输出关系、噪声量子数，以及量子轨迹。腔 QED 的“$\kappa$ 与 $\gamma$”、相干态的损耗、压缩态为何难做都只有在这一框架下才能定量说明。

## 知识清单

- 开放系统、环境、约化密度算符与纠缠丢失
- Born–Markov 近似与 Lindblad/Gorini–Kossakowski–Sudarshan–Lindblad（GKSL）形式
- 振幅衰减、相位退相干、热浴与林德布拉德耗散子的物理
- 相关时间、记忆效应、非马尔可夫性的来源与边界
- 输入–输出关系与分束器描述；真空噪声与散粒噪声
- 海森堡–朗之万方程、噪声算符、量子回归定理
- 量子轨迹：计数 unraveling、零温/热光浴的跳跃条件
- 退相干、$T_1,T_2$、压缩/纠缠在损耗下的衰减
- 微腔 Purcell 效应与热化；测量驱动腔的稳态与线宽

## 核心内容

### 1. 约化密度算符与 Lindblad 主方程

设系统 $S$ 与环境 $E$ 的总态为 $\rho_{SE}$。系统算子 $O$ 的期望为 $\langle O\rangle=\operatorname{Tr}_S[O\,\rho_S]$，其中 $\rho_S=\operatorname{Tr}_E\rho_{SE}$。由于 $H_{SE}$ 会把信息从系统转移到环境，$\rho_S$ 一般不再是纯态，且其演化不是封闭的薛定谔演化；但若环境自由度迅速“忘记”过去、耦合足够弱，系统的演化可近似为**没有记忆**的完全正、迹保持、时间齐次（Markov 半群）映射，连续时间生成元为

$$
\dot\rho=-i[H,\rho]+\sum_j\gamma_j\mathcal D[L_j]\rho,
\qquad
\mathcal D[L]\rho=L\rho L^\dagger-\frac12\{L^\dagger L,\rho\}.
$$

这是 GKSL（也称 Lindblad）形式。$\gamma_j\ge0$ 是速率，$L_j$ 是无量纲（或带适当量纲）的 jump 算符。迹保持由 $\operatorname{Tr}(L\rho L^\dagger)=\operatorname{Tr}(L^\dagger L\rho)$ 保证；完全 positivity 对应对所有可能的初始态与环境关联保持正密度矩阵。注意主方程中的 $H$ 往往还要包括由环境耦合产生的 Lamb 位移/AC Stark 项：弱耦合主导的经典场与原子相互作用有相似形式，但环境诱导的“频率重正化”应明确追溯到虚消耗，不能把任意加进 $H$ 的项都当作动力学噪声。

光学中最常见的是：腔模光子泄漏
$$
\kappa\mathcal D[a]\rho,\qquad \kappa=\text{光子数衰减率},
$$
即 $\langle n\rangle(t)$ 无驱动时按 $e^{-\kappa t}$ 衰减（若用场振幅，则 $a\sim e^{-\kappa t/2}$）；二能级原子向零温真空的自发辐射 $\gamma\mathcal D[\sigma_-]$，上能级布居衰减 $e^{-\gamma t}$。热环境温度 $T$ 对应平均占据 $n_{\rm th}=(e^{\hbar\omega/k_BT}-1)^{-1}$，二能级与光腔吸收/发射过程用
$$
\gamma(n_{\rm th}+1)\mathcal D[\sigma_-]+\gamma n_{\rm th}\mathcal D[\sigma_+],
\qquad
\kappa(n_{\rm th}+1)\mathcal D[a]+\kappa n_{\rm th}\mathcal D[a^\dagger].
$$
这里认为热环境处于相干/热混合，而不是一个纯态；$\langle a^\dagger a\rangle$ 在无驱动时趋向 $n_{\rm th}$。有限温度也给出热涨落的微弱反聚束涂抹。

### 2. Markov 近似的适用边界与频率依赖

从 $H_{SE}=\sum_\mu A_\mu\otimes B_\mu$ 出发，在相互作用绘景对环境影响展开到二阶（Born 近似），并取环境关联 $C_{\mu\nu}(t-t')=\langle B_\mu(t)B_\nu(t')\rangle$ 在时间尺度 $\tau_B$ 内迅速衰减，做旋波（secular）近似后，得到仅依赖系统当前 $\rho(t)$ 的方程，速率为 $C$ 的傅里叶变换在系统跃迁频率处的值：
$$
\gamma(\omega)=\int_{-\infty}^{\infty}d\tau\,e^{i\omega\tau}\langle B(\tau)B(0)\rangle.
$$
它正是“费米黄金规则”的开放系统版本。$T_1$ 和共振荧光线宽由这些谱密度决定，而不仅是“二能级有两条能级”。若环境有长记忆（例如高 $Q$ 机械振子、结构化光子晶体带边、超导线路中的 $1/f$ 噪声），$\rho_S$ 的演化会依赖更早的状态，必须用非马尔可夫主方程、层次方程、少模环境或工艺级低频噪声模型；简单 Lindblad 可能给出错误的长时间稳态。

在微波/光学腔中，外部链路既是可以读取信息的输出，也是输入的真空涨落来源。对腔外场取连续模 $a_{\rm in}(t)$，满足 $[a_{\rm in}(t),a_{\rm in}^\dagger(t')]=\delta(t-t')$、$\langle a_{\rm in}\rangle=0$ 的真空（或相干/压缩输入）。在两端口的输入–输出约定下

$$
a_{\rm out}(t)=a_{\rm in}(t)+\sqrt\kappa\,a(t),
$$

符号与端口相位依具体约定，但物理内容是：输出场是输入场与腔漏出的相干叠加；若 $\kappa$ 是光子数衰减率且只有一个损耗端口，则能量守恒要求该式，不能额外乘 $\sqrt{2\kappa}$ 或漏掉真空项。若腔有两个对称端口，输出为 $a_{\rm out,j}=a_{\rm in,j}+\sqrt{\kappa_j}a$，积分 $\sum_j\kappa_j=\kappa$；若一个端口是探测口、另一个是损耗，则必须把未收集端口当作丢失的输出，不能只归一化探测口来“修正”效率。真空项不是可选的噪声装饰，它 ensures $[a_{\rm out}(t),a_{\rm out}^\dagger(t')]=\delta(t-t')$；没有它，腔会把真空“吃掉”，违背正则对易关系。

对无内腔驱动的线性腔，频域解得
$a(\omega)=-\frac{\sqrt\kappa\,a_{\rm in}(\omega)}{i(\omega-\omega_c)+\kappa/2}$，$a_{\rm out}(\omega)=\frac{i(\omega-\omega_c)-\kappa/2}{i(\omega-\omega_c)+\kappa/2}a_{\rm in}(\omega)$。幅反射率模为 1，只是相位随频率变化，说明空腔（即使有损耗到探测端）在单端口情况下只是延迟线并把输入真空返回；损耗到别的端口时才是真正丢失。这一“nothing but vacuum”结果是检验输入–输出符号和约定的好例子。

### 3. 海森堡–朗之万与量子回归

单模光腔与热库耦合的朗之万方程（相互作用/旋转绘景中）为

$$
\dot a=-\left(i\omega_c+\frac{\kappa}{2}\right)a+\sqrt\kappa\,a_{\rm in}(t)+\dots,
$$

其中 $\dots$ 包括相干驱动与非线性耦合；噪声算符 $\sqrt\kappa a_{\rm in}$ 的关联 $\langle a_{\rm in}(t)a_{\rm in}^\dagger(t')\rangle=(n_{\rm th}+1)\delta(t-t')$、$\langle a_{\rm in}^\dagger(t)a_{\rm in}(t')\rangle=n_{\rm th}\delta(t-t')$。解出 $a(t)$ 后取正规序即可算强度的涨落；而 $\langle a(t_1)a^\dagger(t_2)\rangle$（$t_1>t_2$）可由量子回归定理求：把 $a(t_1)$ 看作一个系统算符 $A$，$\langle A(t_1)B(t_2)\rangle$ 用 $A$ 在两时刻间的系统演化计算，$B$ 留在 $t_2$ 的密度矩阵中。这解释了为什么二阶相关函数可从主方程线性算符演化获得，而不必追踪环境完整历史。它要求 Markov 近似与（通常）时间均匀性。

压缩态经过损耗效率 $\eta$ 后，输出等于 $\sqrt\eta$ 的压缩真空与 $\sqrt{1-\eta}$ 的真空在分束器混合，结果仍是高斯态，但正交方差变为 $\eta e^{-2r}/4+(1-\eta)/4$。对常用 $X$ 分量的 dB 压缩度随 $\eta\to0$ 必须回到 0 dB；若 $\eta$ 低，即使无限提高输入压缩（$r\to\infty$）也只能得到 $\ge(1-\eta)/4$。同理，纠缠态的可见度与 Bell 参数随损耗下降，纠缠可能有限时间突然消失（entanglement sudden death 在特定非 Markov 环境可发生，不能假定衰减必为指数且永不为零）。对两体纯/混合态，局域损耗一般对应 $\eta$ 的退相干因子或分束器模型，具体保真度取决于编码；不能只用“链路损耗 dB”一个数代替对编码的 channel 建模。

### 4. 量子轨迹与退相干

Lindblad 方程描述**不读取**环境时的系综平均；若对输出场做理想计数，每条实验记录对应一条随机量子轨迹。以光子计数 unraveling 为例，未探测到光子的条件态按“无跳跃”有效非厄米哈密顿量演化为

$$
H_{\rm eff}=H-\frac{i\hbar}{2}\sum_j L_j^\dagger L_j,
\qquad
|\psi(t+dt)\rangle\propto\left(I-i\tfrac{H_{\rm eff}dt}{\hbar}\right)|\psi(t)\rangle,
$$

探测到一个光子则跳到 $L_j|\psi\rangle/\sqrt{\langle L_j^\dagger L_j\rangle}$；对所有轨迹取条件平均、对探测结果按概率加权，才恢复 Lindblad 主方程。未观测记录的系综态与有记录的纯态轨迹不同；驱动腔的相干态在 photocounting 轨迹中会“某时刻少一个光子”，并不是在平均态相干态中丢了相干性。对输出做平衡零拍则对应另一种 unraveling，其条件态是滤波后的扩散过程；改变观测方式不改变平均态，却改变我们对“退相干何时发生”的条件描述。

纯退相干（pure dephasing）作用为 $\mathcal D[\sigma_z]$，其速率记 $\gamma_\phi$。对二能级零温热浴振幅阻尼 $\gamma\mathcal D[\sigma_-]$：
$$
\rho_{ee}(t)=\rho_{ee}(0)e^{-\gamma t},\qquad
\rho_{eg}(t)=\rho_{eg}(0)e^{-(\gamma/2+\gamma_\phi)t}.
$$
因此能量弛豫时间 $T_1=1/\gamma$，相干时间 $1/T_2=\gamma/2+\gamma_\phi$，无纯退相干时 $T_2=2T_1$。这常被误记为 $T_2=T_1$；差异来自相干项由两个态振幅而非布居衰减给出。实际量子比特还有 $1/f$ 磁场、电荷噪声造成的非指数退相干，单指数 $T_2$ 只是有用参数化，并非所有噪声的精确描述。速度比较不能简单把主方程中的 $\gamma$ 与“线宽”相加：线宽通常为角频率半高全宽，与速率、衰减时间有 $2\pi$ 和因子 2 的差别。

## 关键推导与直觉

### Lindblad 项为什么长成“跳跃减半反作用”

从系统–环境耦合、Born 近似和 secular 近似出发，耗散项来自环境关联积分；GKSL 形式中 $\mathcal D[L]$ 的 $L\rho L^\dagger$ 把系统从某个态带到另一个态，$-L^\dagger L\rho/2$ 与 $-\rho L^\dagger L/2$ 是对应的“存活概率”回收项。对单模真空衰减 $L=\sqrt\kappa a$，在光子数 $|n\rangle$ 上 $a|n\rangle=\sqrt n|n-1\rangle$，布居方程 $\dot p_n=-\kappa n p_n+\kappa(n+1)p_{n+1}$，与 $n(t)$ 按 $e^{-\kappa t}$ 衰减一致。若去掉反作用项，只留 $a\rho a^\dagger$，迹不守恒且会把态不停地“丢光子”直到真空却没有归一化；两项必须配合。

### 从主方程看相干与压缩的衰减

对 $\dot\rho=\kappa\mathcal D[a]\rho$，在相干态 $|\alpha\rangle$ 上可直接验证 $|\alpha(t)\rangle=|\alpha e^{-\kappa t/2}\rangle$ 是解（相位由 $H$ 给出），所以相干态在零温热损耗下保持纯相干态、只缩小振幅；其光子数均值 $\propto |\alpha|^2e^{-\kappa t}$，不是指数衰减。相反，压缩真空不是相干态，损耗时 $\operatorname{Var}X$ 向真空值 1/4 插值，这可由朗之万方程或主方程的协方差矩阵一阶微分方程组求得。由于不同态对同一通道的反应不同，不能仅凭 $\langle n\rangle$ 的衰减率推断压缩度或纠缠度。

### 输入–输出是因果性与正则性的约束

设腔的 Heisenberg 方程为 $\dot a=-(i\omega_c+\kappa/2)a-\sqrt\kappa a_{\rm in}$，则无驱动解为 $a(t)=a(t_0)e^{-(i\omega_c+\kappa/2)(t-t_0)}-\sqrt\kappa\int_{t_0}^{t}dt'\,e^{-(i\omega_c+\kappa/2)(t-t')}a_{\rm in}(t')$；把输出定义为从端口离开的场，需满足在无腔时 $a_{\rm out}=a_{\rm in}$，得 $a_{\rm out}=a_{\rm in}+\sqrt\kappa a$。在频域可验证 $[a_{\rm out}(\omega),a_{\rm out}^\dagger(\omega')]=\delta(\omega-\omega')$，这正是真空输入 $\sqrt\kappa a_{\rm in}$ 存在的必要性。压缩输入从某端口代入时，$a_{\rm out}$ 的真空/压缩噪声经腔滤波后仍满足正确对易关系；若光源输入与腔损耗端不匹配，部分压缩被真空替代，等效于前节的 $\eta$。

## 常见误区

- **误区：密度算符混了，所以系统必然与某处真正“混合”了；纯态不可能有耗散。** → 正解：$\rho_S$ 的混合度来自我们放弃环境关联后的粗粒化；全局 $SE$ 态仍可纯，且不同环境初态可给出同一 $\rho_S$。耗散与退相干是约化描述，不是逻辑上“原理上可以不必平均”的观测记录。
- **误区：在零温下没有光子，所以 $\mathcal D[a]$ 项为零或应删掉。** → 正解：真空输入噪声的关联 $\langle a_{\rm in}a_{\rm in}^\dagger\rangle=\delta$ 使 $\mathcal D[a]$ 仍存在；自发辐射和腔光子泄漏正是真空涨落驱动的。正规序会让真空的平均光子数为零，但不让耗散速率消失。
- **误区：热噪声只把腔布居加到 $n_{\rm th}$，不会改变相干时间。** → 正解：热光子的吸收/发射除影响布居外，还给出额外退相干与跃迁；二能级中上升项 $\mathcal D[\sigma_+]$ 与衰减项共同决定稳态，热浴下 $T_2$ 通常短于 $2T_1$。在腔情形，热占据改变线宽与涨落相关性质。
- **误区：Lindblad 方程从主方程读出的 $T_2$ 就是直接读取 $T_1$ 的 $1/e$ 衰减，因而总满足 $T_2=T_1$。** → 正解：$T_1$ 是布居衰减，$T_2$ 是相干项衰减，在没有纯退相干时 $T_2=2T_1$；有纯退相干时更短。比较文献时还要核对 $\kappa,\gamma$ 是幅度衰减率、光子数衰减率还是 FWHM。
- **误区：开放系统只能有指数衰减，并且纠缠损耗曲线是单调指数。** → 正解：Born–Markov 近似才给出指数型半群；强耦合/结构化环境可产生非马尔可夫振荡、信息回流、纠缠突然死亡和复活。指数衰减是近似，不是量子力学的一般定理。
## 自查问题

1. 从总系统–环境态出发写出约化密度算符，说明为什么仅知道 $\rho_S$ 就不能用封闭系统的薛定谔方程演化；Lindblad 形式如何保证迹保持与正性？
2. 写出光腔的 Lindblad 主方程和零温热浴下的关联函数，解释 $L=\sqrt\kappa a$ 的每一项物理意义，以及 $\kappa$ 为何是光子数而非振幅衰减率。
3. 对二能级零温振幅阻尼推导 $\rho_{ee}(t)$ 与 $\rho_{eg}(t)$，说明无纯退相干时 $T_2=2T_1$ 的来源与适用条件。
4. 写出输入–输出关系，说明真空输入项为何不能省略；空腔（单端口）对真空输入的输出是什么，压缩光经损耗腔后如何变化？
5. 比较无观测主方程与 photon-counting 量子轨迹：为什么同一条 “no-click” 记录给出的条件态通常不是混合态，而系综平均恢复 Lindblad 方程？

（参考答案与解析见本节点习题 #1–#5。）
