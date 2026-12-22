---
id: physics/plasma-physics/single-particle
title: 单粒子运动与磁镜
subject: physics
course: 等离子体物理
courseSlug: plasma-physics
order: 2
difficulty: 4
prerequisites: [physics/plasma-physics/basics]
related: []
tags: [回旋运动, 磁镜, 漂移, 绝热不变量]
---

# 单粒子运动与磁镜

## 定位

等离子体的完整描述需要自洽场、碰撞与多体关联；但在许多问题中，先追踪一个带电粒子在外加电磁场中的运动，就能建立磁场约束、漂移、磁镜、辐射带与磁化等离子体输运的物理图像。本节讨论洛伦兹力、回旋运动、导心近似、各类漂移与磁矩绝热不变量，是后续流体 MHD 与波–粒子相互作用的微观基础。

## 知识清单

- 洛伦兹力、正则动量与规范
- 均匀磁场中的回旋运动与回旋频率
- 导心近似与一般力漂移
- $\nabla B$ 漂移与曲率漂移
- 电漂移、极化漂移与重力漂移
- 磁矩的绝热不变性与磁镜
- 磁场中能量的守恒、相对论修正与辐射

## 核心内容

### 1. 洛伦兹力与正则动量

单个电荷 $q$、速度 $\mathbf v$ 的粒子满足

$$
\frac{d\mathbf p}{dt}=q(\mathbf E+\mathbf v\times\mathbf B),\qquad
\mathbf p=\gamma m\mathbf v,\quad \gamma=\frac{1}{\sqrt{1-v^2/c^2}}.
$$

磁场力永远垂直于速度，故磁场不做功；粒子的能量只在有电场时才改变。非相对论极限下 $\mathbf p=m\mathbf v$。完整地描述运动需引入标势 $\phi$ 与矢势 $\mathbf A$（$\mathbf E=-\nabla\phi-\partial_t\mathbf A$，$\mathbf B=\nabla\times\mathbf A$）。拉格朗日量 $L=-mc^2/\gamma-q\phi+q\mathbf v\cdot\mathbf A$ 给出正则动量

$$
\mathbf P=\frac{\partial L}{\partial\mathbf v}=\mathbf p+q\mathbf A.
$$

$P_i$ 与规范有关，而动能动量 $\mathbf p$ 是规范不变的。非均匀磁场中，$\mathbf A$ 的空间变化决定了漂移运动；只写 $m\dot{\mathbf v}=q\mathbf v\times\mathbf B$ 而不追踪位置依赖的 $\mathbf A$，会漏掉梯度与曲率漂移。若系统具有沿某方向的平移或轴对称性，对应的正则动量分量守恒，这是求轨道与磁面约束的出发点。

### 2. 均匀磁场中的回旋运动

取 $\mathbf B=B\hat z$，无电场。把速度分解为 $v_\parallel=v_z$ 与 $\mathbf v_\perp$，则

$$
m\dot v_z=0,\qquad
\dot{\mathbf v}_\perp=\frac{q}{m}\mathbf v_\perp\times\mathbf B.
$$

垂直运动是圆周运动，角频率（回旋频率）为

$$
\omega_c=\frac{qB}{m},\qquad
\rho=\frac{v_\perp}{|\omega_c|}=\frac{mv_\perp}{|q|B}.
$$

$\omega_c$ 带电荷符号：正电荷绕 $\mathbf B$ 沿右手方向回旋，负电荷相反。回旋半径又称 Larmor 半径。注意 $\omega_c$ 与粒子速率无关（非相对论），而 $\rho$ 与 $v_\perp$ 成正比。回旋中心（导向中心）在一阶近似下不动；速度 $\mathbf v=\mathbf v_{gc}+\mathbf v_\perp$。相对论时 $\omega_c=|q|B/(\gamma m)$，$\rho=p_\perp/(|q|B)$，并且 $\gamma$ 守恒。回旋频率与第 1 节的等离子体频率不同：前者描述单粒子轨道，后者描述自洽电荷密度振荡。

### 3. 导心近似与一般力漂移

当场在一个回旋周期与回旋半径内变化很小时，可以把快速回旋平均掉，只追踪导向中心。若粒子上有缓慢变化的外力 $\mathbf F$（重力、电场力、梯度带来的等效力），把 $\mathbf v=\mathbf v_E+\mathbf v_d$ 代入并平均后，得到

$$
\mathbf v_F=\frac{\mathbf F\times\mathbf B}{qB^2}.
$$

推导要点：垂直方向的力使回旋轨道发生一侧加速、另一侧减速，平均后导心横向移动；漂移方向垂直于 $\mathbf F$ 与 $\mathbf B$，且正负电荷漂移方向相反。对静电场 $\mathbf F=q\mathbf E$，正负电荷的漂移方向相同：

$$
\mathbf v_E=\frac{\mathbf E\times\mathbf B}{B^2}.
$$

$\mathbf v_E$ 与电荷、质量、能量都无关，所以它直接带动整个等离子体；这也是磁化等离子体中的 $\mathbf E\times\mathbf B$ 极向流与输运机制。重力漂移为 $\mathbf v_g=m\mathbf g\times\mathbf B/(qB^2)$，与质量/电荷成正比，正负电荷方向相反，产生电荷分离与漂移电流。若 $\mathbf E$ 随时间慢变，粒子为跟随变化的 $\mathbf v_E$ 还要调整速度，产生极化漂移

$$
\mathbf v_p=\frac{m}{qB^2}\frac{d\mathbf E_\perp}{dt}.
$$

它对低频时变场重要，对离子明显大于电子。若场在平行方向不均匀，平行方向的运动还要加 $m\dot v_\parallel=qE_\parallel-\mu\,\partial B/\partial s$。

### 4. 梯度漂移与曲率漂移

磁场不均匀时，回旋轨道内外两侧的场强不同，导致回旋半径不同，积分一周后导心发生净位移。设 $\mu=mv_\perp^2/(2B)$，则梯度漂移为

$$
\mathbf v_{\nabla B}=
\frac{mv_\perp^2}{2qB^2}\,\mathbf B\times\nabla B
=\frac{\mu}{qB^2}\,\mathbf B\times\nabla B.
$$

其方向由 $\mathbf B\times\nabla B$ 决定，正负电荷相反，故产生宏观漂移电流。直观上，回旋轨道在弱场一侧较“鼓”，每一步多出的位移累积成漂移。若磁场方向弯曲，粒子沿弯曲磁力线运动时有向心加速度，等效惯性力又产生曲率漂移。定义曲率矢量 $\boldsymbol\kappa=(\hat b\cdot\nabla)\hat b$（指向曲率中心，$\hat b=\mathbf B/B$），有

$$
\mathbf v_\kappa=\frac{mv_\parallel^2}{qB}\,\hat b\times\boldsymbol\kappa,
\qquad
\hat b\times\boldsymbol\kappa
=\frac{\mathbf B\times(\mathbf B\cdot\nabla)\mathbf B}{B^3}.
$$

两者常合并写成

$$
\mathbf v_{\nabla B}+\mathbf v_\kappa=
\frac{1}{qB}\,\hat b\times\left(\mu\nabla B+mv_\parallel^2\boldsymbol\kappa\right).
$$

在电流为零、无等离子体压力的真空磁场（$\nabla\times\mathbf B=0$）中，两项可合并成 $\propto(v_\parallel^2+\frac12v_\perp^2)$ 的曲率形式；在一般等离子体中，压强梯度还带来抗磁流，需与导心漂移区分。弯曲磁场对另一侧粒子是向心加速，故漂移方向与正负电荷有关，正负电荷分离会驱动电荷分离与不稳定性。

### 5. 磁矩与磁镜

把回旋运动看作磁偶极子，磁矩大小为

$$
\mu=\frac{mv_\perp^2}{2B}=\frac{W_\perp}{B}.
$$

若磁场在时间上慢变且空间变化尺度远大于 $\rho$，$\mu$ 是绝热不变量（第一绝热不变量）。其物理来源是回旋运动的作用量 $J=\oint p_\perp\,dl=2\pi m v_\perp^2/\omega_c$ 守恒，而 $J\propto\mu$。一个便于记忆的推导：粒子沿磁力线进入更强磁场时，若 $\mu$ 守恒，$v_\perp^2=2\mu B/m$ 增大；总动能不变（静磁场不做功），于是 $v_\parallel$ 减小，粒子被“反射”。磁镜力为

$$
F_\parallel=-\mu\frac{\partial B}{\partial s}.
$$

设磁镜中部场为 $B_0$、喉部最大场为 $B_m$。粒子在喉部 $v_\parallel=0$ 的条件为 $W_\perp=W$，即 $W\sin^2\theta_0=B_0W/B_m$。因此

$$
\sin^2\theta_0=\frac{B_0}{B_m}=\frac1R,
$$

其中 $R=B_m/B_0$ 为镜比，$\theta_0$ 是中部的投掷角。$\theta_0<\theta_c$ 的粒子在中部 $v_\perp$ 太小，会从喉部逃逸；这就是**损失锥**。例如 $R=4$ 时 $\sin^2\theta_c=1/4$，损失锥半角为 $30^\circ$，约一半的投掷角分布落在锥内（按 $\sin^2$ 加权）。磁镜不仅可以约束，电子回旋共振加热、回旋辐射与磁泵也都依赖 $\mu$ 的绝热行为；梯度太陡或场变化太快时 $\mu$ 会被破坏。

### 6. 相对论修正、同步辐射与漂移面

在高能电子、脉冲星与辐射带中，粒子速度接近 $c$。此时回旋频率降低为 $\omega_c=|q|B/(\gamma m)$，半径 $\rho=p_\perp/(|q|B)$ 随动量增大。回旋加速使带电粒子发射同步辐射，功率量级

$$
P_{\mathrm{syn}}=\frac{q^4B^2\gamma^2\beta_\perp^2}{6\pi\varepsilon_0m^2c^3}
=\frac43\sigma_Tc\frac{B^2}{2\mu_0}\gamma^2\beta_\perp^2
\quad(\text{电子}),
$$

其中 $\sigma_T=6.65\times10^{-29}\ \mathrm{m^2}$。辐射带走垂直动能，使高能电子迅速冷却并倾向于沿磁场排列。同步辐射虽是小效应，却决定了泵源、脉冲星风云与太阳射电暴的辐射机制。均匀磁场中导心静止；在非均匀场中，除了漂移，还存在由 $\nabla B$ 产生的弹跳运动等。轴对称磁场具有守恒的正则角动量 $P_\phi=mRv_\phi+q\psi$（$\psi$ 为极向磁通），它约束粒子在磁面上的漂移，是环形装置新经典输运的理论起点。

## 关键推导与直觉

### 回旋频率与回旋半径从何而来

匀速圆周运动向心加速度 $v_\perp^2/\rho$ 必须由洛伦兹力 $|q|v_\perp B$ 提供：$mv_\perp^2/\rho=|q|v_\perp B$，于是 $\rho=mv_\perp/(|q|B)$，$\omega_c=v_\perp/\rho=|q|B/m$。这说明 $\rho$ 是“热速度除以回旋频率”的尺度，$\rho\propto\sqrt{T}/B$。磁场越强，回旋越紧凑；粒子越热，轨道越大。这个尺度决定磁约束密度上限：若 $\rho$ 接近装置尺寸，磁场就难以约束。

### 梯度漂移的符号与来源

在本地坐标中令 $\mathbf B=B\hat z$、$\nabla B$ 沿 $+\hat x$ 方向，则 $\mathbf B\times\nabla B$ 沿 $+\hat y$。正电荷的漂移沿 $+\hat y$，负电荷沿 $-\hat y$。为什么正负电荷会分开？因为回旋方向相反、同一梯度在各自轨道上造成的“外鼓”方向相反。用回旋平均计算时，把 $\mathbf B(\mathbf r)=\mathbf B(\mathbf R)+\rho\cdot\nabla\mathbf B$ 代入洛伦兹力并沿回旋一周平均，交叉项给出净漂移 $\mathbf v_{\nabla B}=\frac{\mu}{qB^2}\mathbf B\times\nabla B$。这个推导说明漂移是回旋平均后的残余，不是某一瞬间的加速度。

### 磁矩为什么守恒，磁镜为什么有损失锥

绝热条件要求 $\omega_c^{-1}\partial_t\ln B\ll1$ 且 $\rho\,|\nabla B|/B\ll1$。由法拉第定律，磁场增强时感生电场沿回旋方向做正功，使 $W_\perp$ 随 $B$ 增大；更直接地，回旋的相位作用量 $J$ 守恒，故 $\mu=W_\perp/B$ 守恒。将 $W_\perp=\mu B$ 与 $W_\perp+W_\parallel=W$ 联立，$v_\parallel$ 随 $B$ 增大而减小；当 $W_\perp=W$ 时反弹。若初始投掷角太小，$W_\perp/W=\sin^2\theta_0$ 不足以在中部以外的场中达到 $W$，粒子来不及反射就穿过喉部；损失锥的判据由此而来。磁镜比越大，损失锥越窄，约束越好，但镜场过强也给工程带来高场线圈与稳定性的代价。

## 常见误区

- 误区：磁场对带电粒子做功，所以磁镜能加速粒子。 → 正解：静磁场力始终垂直速度，不做功；磁镜只是把平行动能转化为垂直动能再转化回来。若有净能量变化，必有感生电场、时变磁场、波或辐射参与。
- 误区：$E\times B$ 漂移和 $\nabla B$ 漂移都是正负电荷反向、都会形成电流。 → 正解：$E\times B$ 漂移与电荷符号、质量无关，正负一起漂，不产生净电荷分离漂移电流；$\nabla B$ 与曲率漂移则随电荷变号，产生漂移电流。
- 误区：$\nabla B$ 漂移就是流体中的抗磁漂移。 → 正解：抗磁流来自压强梯度与回旋磁化（$\nabla p\times\mathbf B/B^2$），在均匀磁场中也可存在；单粒子导心的 $\nabla B$ 漂移在均匀场中为零。两者与磁化电流共同组成完整电流，不能重复相加或混为一谈。
- 误区：只要磁场足够强，任何粒子都能被约束。 → 正解：还要求损失锥之外、场缓慢变化、磁矩绝热；高能粒子 $\rho$ 大且同步辐射强，端部与漂移也可能导致损失。
- 误区：磁矩是粒子的内禀性质，像自旋磁矩一样不变。 → 正解：这里 $\mu$ 是回旋轨道磁矩，是慢变场中的绝热不变量；强梯度、高频波或碰撞会使其改变。

## 自查问题

1. 由洛伦兹力推导均匀磁场中的回旋频率与回旋半径；相对论情形如何修改？
2. 写出导心的一般力漂移公式，并说明电漂移与重力漂移为何有本质区别。
3. $\nabla B$ 漂移与曲率漂移的物理来源是什么？它们的符号和大小如何？
4. 证明磁镜的损失锥判据 $\sin^2\theta_0=B_0/B_m$，并解释镜比的作用。
5. 磁矩为什么被称为绝热不变量？在什么情况下失效？

（答案与解析见习题 `physics/plasma-physics/single-particle#1` 等。）
