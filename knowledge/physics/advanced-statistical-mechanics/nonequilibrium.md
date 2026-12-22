---
id: physics/advanced-statistical-mechanics/nonequilibrium
title: 非平衡统计力学
subject: physics
course: 高等统计物理
courseSlug: advanced-statistical-mechanics
order: 5
difficulty: 5
prerequisites: [physics/statistical-mechanics/kinetic-non-equilibrium]
related: []
tags: [非平衡统计, Boltzmann方程, 输运, H定理]
---

# 非平衡统计力学

## 定位

平衡系综给出热力学量，但输运、弛豫和不可逆性必须处理**概率分布的动力学**。本节点把微观可逆的 Liouville 方程经过粗粒化，连接到 Boltzmann 方程、H 定理与流体力学，再推进到线性响应、Onsager 关系和随机动力学。它是从"平衡态求和"走向"时间演化与耗散"的桥梁，也为涨落定理提供"不可逆性从何而来"的背景。

## 知识清单

- 刘维尔方程、可逆性、粗粒化与宏观不可逆
- BBGKY 层级与分子混沌假设
- Boltzmann 方程、碰撞积分与碰撞不变量
- H 定理、Maxwell–Boltzmann 平衡分布、Loschmidt 与 Poincaré 疑难
- 流体力学极限、Chapman–Enskog、Navier–Stokes 与输运系数
- 线性响应、Kubo 公式、Green–Kubo 关系
- Onsager 倒易关系、熵产生、Onsager–Casimir 对称性
- 主方程、细致平衡、相对熵与混合
- Langevin 方程、Fokker–Planck 方程、涨落耗散定理
- 开放量子系统与 Lindblad 主方程（简介）

## 核心内容

### 1 微观可逆性与粗粒化

经典 $N$ 粒子分布 $\rho_N(\Gamma,t)$ 满足 Liouville 方程
$$
\frac{\partial\rho_N}{\partial t}=\{H,\rho_N\},\qquad
\frac{d\rho_N}{dt}=0\quad(\text{沿 Hamiltonian 轨道}).
$$
若初始为微正则系综，$\rho_N$ 在相空间轨道上保持常数，精细-grained Gibbs 熵 $S_G=-k_B\int\rho_N\ln\rho_N$ 不随时间变化。因此不可逆性不能来自 Hamiltonian 层面的"熵增"；它来自观测者只追踪少数宏观变量、把不可控的微观关联丢掉。Boltzmann 的 $H$ 函数正是一个粗粒化熵，其减小（即粗粒化熵增加）依赖于分子混沌：碰撞前两粒子的速度分布可近似分解为单粒子分布的乘积。Loschmidt 指出每个轨道都有时间反演轨道，但对应"反演后的速度分布"在宏观上极不可能；Poincaré 回复时间对宏观系统随 $N$ 指数增长。两者并不推翻 H 定理，而是说明它的统计性。

### 2 BBGKY 层级与 Boltzmann 方程

定义 $s$ 体约化分布
$$
f_s^{(s)}=\int d\Gamma_{s+1}\cdots d\Gamma_N\,\rho_N,
$$
Liouville 方程给出 BBGKY 层级：$f^{(1)}$ 的演化含 $f^{(2)}$，$f^{(2)}$ 含 $f^{(3)}$，依此类推，并不闭合。Boltzmann 方程是稀薄气体极限下的闭合近似：碰撞持续时间远小于平均自由时间，只保留二体碰撞，且碰撞前分子位置/速度不关联（**分子混沌**），碰撞后关联被丢回背景。经典形式为
$$
\left(\frac{\partial}{\partial t}+\mathbf v\cdot\nabla_{\mathbf r}
+\mathbf F\cdot\nabla_{\mathbf p}\right)f
=\left(\frac{\partial f}{\partial t}\right)_{\rm coll},
$$
$$
\left(\frac{\partial f}{\partial t}\right)_{\rm coll}
=\int d^3p_1\,d\Omega\,|\mathbf v-\mathbf v_1|
\frac{d\sigma}{d\Omega}
\left[f'f_1'-ff_1\right].
$$
其中 $f=f(\mathbf r,\mathbf p,t)$，$d\sigma/d\Omega$ 为二体微分散射截面，末态量用撇标出，且散射满足能量与动量守恒。对量子气体，若同一格位占据数不可忽略，末态需加入 Pauli 阻塞或 Bose 增强因子 $(1\mp f')$，得到 Uehling–Uhlenbeck 方程；本节点以经典 Boltzmann 为主。

### 3 H 定理与平衡分布

令
$$
H_{\rm B}=\int d^3p\,f(\mathbf r,\mathbf p)\ln f(\mathbf r,\mathbf p)\ge 0
$$
（严格说还需按体积作差以处理归一化；用 $f\ln(f/C)$ 更规范）。利用碰撞前后动量、能量守恒以及碰撞截面满足细致平衡的对称性，可得
$$
\frac{dH_{\rm B}}{dt}
=-\frac14\int d\Gamma\,d\Gamma_1\,|\mathbf v-\mathbf v_1|
\big[f'f_1'-ff_1\big]
\ln\frac{f'f_1'}{ff_1}
\le 0.
$$
这里用了 $(x-y)(\ln x-\ln y)\ge0$。等号仅在 $f'f_1'=ff_1$ 时成立，即
$$
\ln f'+\ln f_1'=\ln f+\ln f_1
\;\Longrightarrow\;
f_0(\mathbf p)=C\exp\!\left[-\beta\frac{(\mathbf p-m\mathbf u)^2}{2m}\right],
$$
这正是局部 Maxwell–Boltzmann 分布。碰撞不变量只有 $1$、$\mathbf p$、$\mathbf p^2/(2m)$，分别对应粒子数、动量和能量守恒；宏观平衡由 $\beta$ 与 $\mathbf u$ 的全局值确定。若 $f=f_0$，碰撞项为零；反之，若碰撞项为零且在连通区域，可推出 $f=f_0$。因此 Boltzmann 方程的长期解是局域平衡；耗散由碰撞项中"正比于熵产生"的项控制。

### 4 流体力学极限与 Chapman–Enskog

把 $f$ 按 Knudsen 数（平均自由程与宏观长度之比）展开：
$$
f=f^{(0)}+\epsilon f^{(1)}+\epsilon^2 f^{(2)}+\cdots ,
$$
零阶 $f^{(0)}$ 是局部 Maxwell–Boltzmann 分布，其密度 $n$、速度 $\mathbf u$、温度 $T$ 随位置和时间变化；碰撞项在一阶给出修正 $f^{(1)}\propto-\tau\,(\partial_t+\mathbf v\cdot\nabla)f^{(0)}$ 的源项，$\tau$ 为碰撞时间。对碰撞不变量 $1,\mathbf p,\mathbf p^2/2m$ 积分，碰撞项消失，得到质量、动量、能量三个宏观守恒律。若只保留零阶，得到 Euler 方程；保留一阶，得到 Navier–Stokes 方程：
$$
\partial_t\rho+\nabla\cdot(\rho\mathbf u)=0,
$$
$$
\rho\left(\partial_t\mathbf u+\mathbf u\cdot\nabla\mathbf u\right)
=-\nabla p+\eta\nabla^2\mathbf u+\left(\zeta+\frac{\eta}{3}\right)\nabla(\nabla\cdot\mathbf u),
$$
其中 $\eta$ 为剪切粘度、$\zeta$ 为体粘度；能量方程中含热导率 $\kappa$。输运系数是碰撞项的微观输运截面在 $\tau$ 尺度上的平均。最简单的 BGK 近似 $C[f]\approx-(f-f_0)/\tau$ 便把 $f^{(1)}$ 直接写为 $-\tau(\cdots)$，可得到 $\eta\sim nk_BT\tau$、$\kappa\sim nk_BT\tau/m$（数量级与量纲理解）。对稀薄气体，$\eta$ 原则上正比于 $T^{1/2}$（截面近似不变时），而非"温度越高越粘"。

对扩散，Fick 定律 $\mathbf J_D=-D\nabla n$；由 Chapman–Enskog 或 Green–Kubo 可得 $D$ 与速度自关联的关系。热传导、粘度和扩散在近平衡区域可由 Onsager 理论统一描述。

### 5 线性响应与 Green–Kubo

对平衡系统施加弱时变场，微扰 $H'(t)=-F(t)B$（经典）；到一阶，响应由平衡关联函数给出：
$$
\delta\langle A(t)\rangle
=\beta\int_{-\infty}^{t}dt'\,F(t')\,
\frac{d}{dt'}\langle A(t)B(t')\rangle_0.
$$
更一般地，响应函数为推迟关联函数（量子情形为 $\frac{i}{\hbar}\theta(t-t')\langle[A(t),B(t')]\rangle_0$）。把外部力取为局部热力学力，便可得到输运的 Green–Kubo 关系：
$$
D=\frac13\int_0^\infty dt\,\langle\mathbf v(t)\cdot\mathbf v(0)\rangle_0,
$$
$$
\eta=\frac{V}{k_BT}\int_0^\infty dt\,\langle\sigma_{xy}(0)\sigma_{xy}(t)\rangle_0,
$$
$$
\kappa=\frac{V}{k_BT^2}\int_0^\infty dt\,\langle J_x(0)J_x(t)\rangle_0,
$$
$$
\sigma_{\rm el}=\frac{V}{k_BT}\int_0^\infty dt\,\langle j_x(0)j_x(t)\rangle_0 .
$$
这里 $\sigma_{xy}$ 是应力张量分量，$J_x$ 是热流，$j_x$ 是电流；关联都取平衡系综。其物理意义是：**耗散**（零频响应函数的虚部，或弛豫时间）与**平衡涨落**由同一组微观动力学决定；涨落越大、关联时间越长，输运系数越大。对 Langevin 方程 $\gamma\dot x=-U'(x)+\xi(t)$，噪声关联 $\langle\xi(t)\xi(t')\rangle=2\gamma k_BT\delta(t-t')$ 正是这一联系的最简单体现（涨落耗散定理）。

Onsager 把这概括为：近平衡时 $J_i=\sum_jL_{ij}X_j$，其中 $X_j$ 为热力学力（如 $\nabla(1/T)$、$-\nabla(\mu/T)$、$\nabla\times$ 等）；熵产生
$$
\dot S_{\rm prod}/V=\sum_iJ_iX_i\ge0,
$$
故对称部分 $L_{ij}+L_{ji}$ 半正定；若变量在时间反演下的奇偶性为 $\epsilon_i=\pm1$，微观可逆性给出 Onsager–Casimir 关系
$$
L_{ij}(\mathbf B)=\epsilon_i\epsilon_jL_{ji}(-\mathbf B).
$$
无磁场时通常写成 $L_{ij}=L_{ji}$（能量/粒子流等偶变量）；热电交叉系数（Seebeck 与 Peltier）因此相等。这些关系只在该线性区域、平衡附近成立。

### 6 主方程与 Markov 动力学

对一组离散宏观态的概率 $P_n(t)$，在 Markov 近似下
$$
\frac{dP_n}{dt}=\sum_m\left[W_{n\leftarrow m}P_m-W_{m\leftarrow n}P_n\right].
$$
若 $W_{n\leftarrow m}P_m^{\rm eq}=W_{m\leftarrow n}P_n^{\rm eq}$（细致平衡），则 $P^{\rm eq}$ 为稳态。相对熵 $D(P\|P^{\rm eq})=\sum_nP_n\ln(P_n/P_n^{\rm eq})\ge0$ 满足
$$
\frac{dD}{dt}
=-\frac12\sum_{mn}
\left(W_{n\leftarrow m}P_m-W_{m\leftarrow n}P_n\right)
\ln\frac{W_{n\leftarrow m}P_m}{W_{m\leftarrow n}P_n}\le0,
$$
等号当且仅当细致平衡。因此闭合系统在 Markov 假设下趋向唯一平衡；收敛速度由转移矩阵的谱隙控制。若系统被外部驱动（离子泵、温度梯度、光场）或与多个不平衡热库耦合，稳态可以存在净循环流、不满足细致平衡；这就是非平衡稳态（NESS），其熵产生可正且不必为零。开放量子系统在弱耦合、Born–Markov、久期近似下由 Lindblad 主方程描述：
$$
\dot\rho=-\frac{i}{\hbar}[H,\rho]
+\sum_k\left(L_k\rho L_k^\dagger
-\frac12\{L_k^\dagger L_k,\rho\}\right),
$$
其中 $L_k$ 为跳跃算符；它的结构保证迹和正性，并在适当条件下给出平衡 Gibbs 态。

### 7 Langevin 与 Fokker–Planck

过阻尼 Brown 粒子在势 $U(x)$ 中满足
$$
\gamma\dot x=-U'(x)+\xi(t),\qquad
\langle\xi(t)\xi(t')\rangle=2\gamma k_BT\delta(t-t').
$$
取平均后是确定性的漂移；涨落由白噪声给出。对应 Fokker–Planck 方程
$$
\partial_tP=\frac{1}{\gamma}\partial_x
\left[U'(x)P+k_BT\,\partial_xP\right],
$$
其稳态 $P_{\rm st}\propto e^{-U/k_BT}$，与正则系综一致。更一般地，$m\ddot x=-U'(x)-\gamma\dot x+\xi(t)$；在惯性区与过阻尼区之间有交叉时间 $m/\gamma$。白噪声是 $\gamma$ 与噪声关联满足 FDT 的理想化；真实浴有有限关联时间，需要广义 Langevin 方程（含记忆核）与广义 FDT。Langevin 方程只给出轨迹的随机描述，而 Fokker–Planck 方程给出概率密度的确定性演化；二者等价（Itô/Stratonovich 约定需与物理来源一致）。对多自由度、非势驱动和驱动系统，体系的熵产生与热库熵变都必须计入总熵；这引出下一节点的随机热力学与涨落定理。

## 关键推导与直觉

**（1）H 定理的符号从何而来。** 碰撞项让两个入射态以相同总能量、总动量分成末态，细致平衡保证正向与反向过程速率由同一个 $|M|^2$ 控制。令 $x=ff_1$、$y=f'f_1'$，则碰撞改变分布使 $\ln f$ 的加权平均降低，因为 $(x-y)(\ln x-\ln y)\ge0$。所以 H 函数单调下降。其几何直觉是：碰撞把概率分布"抹平"到给定能量、动量约束下熵最大的 Maxwell–Boltzmann 分布；这一平滑方向就是时间箭头。注意这是**粗粒化**的箭头：单条 Liouville 轨道可逆，且它的 Gibbs 熵不变。

**（2）Green–Kubo 的量纲与 Drude 极限。** 对无相互作用电子气，速度关联为 $\langle v_x(t)v_x(0)\rangle=v_{\rm th}^2e^{-t/\tau}$，$\frac13\langle\mathbf v^2\rangle=\frac{k_BT}{m}$。于是
$$
D=\frac13\int_0^\infty dt\,\langle\mathbf v(t)\cdot\mathbf v(0)\rangle
=\frac{k_BT}{m}\tau ,
\qquad
\mu_{\rm mob}=\frac{D}{k_BT}=\frac{\tau}{m},
$$
即 Drude 迁移率；扩散系数等于 $k_BT$ 乘迁移率，这是 Einstein 关系。输运系数正比于关联时间，是"耗散源于弛豫"的定量表述。

**（3）主方程的 H 定理。** 利用 $W_{n\leftarrow m}P_m^{\rm eq}=W_{m\leftarrow n}P_n^{\rm eq}$，把 $\frac{dD}{dt}$ 写成两两对称的和，每对贡献 $-(x-y)\ln(x/y)\le0$。当且仅当每个可及的 $m\to n$ 通量等于其逆通量时为零。若有净循环（多个态之间 $W_{12}P_1=W_{23}P_2=W_{31}P_3$ 但不满足细致平衡），相对熵不再必须单调；因此在开放/驱动 Markov 系统中，热力学第二定律要包括环境熵。

## 常见误区

- 误区：Hamiltonian 动力学可逆，所以不可能有不可逆的宏观演化。 → 正解：Liouville 方程确实可逆，细粒度 Gibbs 熵守恒；不可逆来自粗粒化与分子混沌，H 定理描述的是粗粒化熵。Loschmidt 反演态存在但极不可能，Poincaré 回归时间极长。
- 误区：Boltzmann 方程对任意密度气体都精确。 → 正解：它依赖稀薄、短程、二体碰撞与分子混沌；稠密气体/液体/电子气需动理学修正、Boltzmann–Uehling–Uhlenbeck 或量子输运。
- 误区：H 定理说明系统趋向唯一平衡，所以所有稳态都满足细致平衡。 → 正解：孤立的各态历经 Markov 系统趋于平衡并满足细致平衡；开放或驱动系统可处于 NESS，有净流与正熵产生。
- 误区：线性响应只适用于特别弱的扰动，因此没有实际意义。 → 正解：只要外场/梯度足够小，一阶响应通用；平衡关联函数决定所有一阶输运系数，这正是 Green–Kubo 的用途。远离平衡时需非线性响应或涨落定理。
- 误区：Langevin 噪声可以任意选取，只要平均为零。 → 正解：在平衡中噪声幅值与摩擦系数由涨落耗散定理固定；否则稳态不是正则分布。

## 自查问题

1. 从 Liouville 方程和 BBGKY 层级说明 Boltzmann 方程在哪些近似下成立。
2. 写出 Boltzmann 碰撞积分，证明 H 定理并说明等号成立的条件。
4. Green–Kubo 关系如何把输运系数与平衡关联函数联系起来？用它导出 Drude/Einstein 关系。
5. 陈述并解释 Onsager–Casimir 倒易关系及其成立条件。
7. 写出过阻尼 Langevin 方程和对应的 Fokker–Planck 方程，验证其稳态是 Boltzmann 分布。

（答案与解析见 `physics/advanced-statistical-mechanics/nonequilibrium#1` 至 `#5`。）
