---
id: physics/plasma-physics/fluid-mhd
title: 等离子体流体与 MHD
subject: physics
course: 等离子体物理
courseSlug: plasma-physics
order: 3
difficulty: 4
prerequisites: [physics/plasma-physics/single-particle]
related: []
tags: [磁流体力学, 磁压, 磁张力, 平衡]
---

# 等离子体流体与 MHD

## 定位

单粒子轨道把外场当作给定背景，但真实的等离子体与磁场相互决定。磁流体力学（MHD）把电子和离子合并成一种导电流体，联立流体力学方程与 Maxwell 方程，描述低频、大尺度的集体运动。它是讨论太阳风、日冕物质抛射、聚变装置的宏观平衡与宏观不稳定性、星际介质与吸积盘发电机的基本语言；其“磁冻结”定理还是理解磁重联为何需要非理想效应的前提。

## 知识清单

- 从动理学到流体的闭合与 MHD 假设
- 单流体连续性、动量与能量方程
- 广义欧姆定律与电阻 MHD
- 理想 MHD 与磁感应方程
- 磁通冻结定理与磁雷诺数
- 磁压力、磁张力与 Maxwell 应力
- MHD 波：声波、阿尔芬波、快慢磁声波
- MHD 平衡、$\beta$ 与适用边界

## 核心内容

### 1. 从动理学到单流体模型

完整描述需要各组分分布函数 $f_s(\mathbf x,\mathbf v,t)$ 满足 Vlasov–Maxwell 方程。若对速度取零阶、一阶矩，可得到密度连续方程与流体动量方程，但会出现热压张量等更高阶矩；必须用状态方程闭合。最简单是理想气体等熵闭合 $p\propto\rho^\gamma$。MHD 进一步假定：

1. 特征频率远低于离子回旋频率与碰撞频率，$\omega\ll\omega_{ci}$；
2. 特征长度远大于离子回旋半径与德拜长度，$L\gg\rho_i,\lambda_D$；
3. 非相对论流速与波速，准电中性，忽略位移电流；
4. 电子与离子质量差异在单流体一级近似中不显含，但电阻、Hall 与电子压强需要双流体或动理学保留。

因此 MHD 不是“把等离子体当普通导电流体”那么简单：它是在时空尺度分离下的单流体闭合，丢失了回旋共振、朗道阻尼、有限 Larmor 半径与电子惯性等重要效应。当这些效应重要时，要用双流体、Hall MHD 或动理学。

### 2. 单流体方程

质量密度 $\rho=\sum_sn_sm_s$，质心速度 $\mathbf v=\sum_s\rho_s\mathbf v_s/\rho$，总压强 $p=\sum_sn_skT_s$。单流体方程包括：

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\mathbf v)=0,
$$

$$
\rho\left(\frac{\partial\mathbf v}{\partial t}+\mathbf v\cdot\nabla\mathbf v\right)
=\mathbf J\times\mathbf B-\nabla p+\rho\mathbf g,
$$

$$
\mathbf J=\frac1{\mu_0}\nabla\times\mathbf B,\qquad
\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},\qquad
\nabla\cdot\mathbf B=0.
$$

能量方程（绝热、无热流）为

$$
\frac{d}{dt}\left(\frac{p}{\rho^\gamma}\right)=0
\quad\text{或}\quad
\frac{\partial}{\partial t}\left(\frac{p}{\gamma-1}+\frac12\rho v^2+\frac{B^2}{2\mu_0}\right)
+\nabla\cdot\left[\left(\frac{\gamma p}{\gamma-1}+\frac12\rho v^2\right)\mathbf v+\frac{\mathbf E\times\mathbf B}{\mu_0}\right]=0.
$$

$\gamma$ 为绝热指数（单原子理想气体 $\gamma=5/3$）。方程中缺少耗散项时，总能量、动量、质量与磁通量都守恒。注意 $\mathbf J$ 由安培定律给出，不是 MHD 的独立变量；由于准中性，$\nabla\cdot\mathbf J=0$ 自动要求电流闭合。电流的物理来源在不同尺度不同：单粒子图中是漂移与磁化电流，动理学中还包括各向异性压强与碰撞。

### 3. 广义欧姆定律与电阻 MHD

把电子运动方程除以 $n_ee$，可把电场写成（电子电荷 $-e$）

$$
\mathbf E+\mathbf v\times\mathbf B
=\eta\mathbf J
+\frac1{en_e}\mathbf J\times\mathbf B
-\frac1{en_e}\nabla p_e
+\frac{m_e}{e^2n_e}\frac{\partial\mathbf J}{\partial t}.
$$

各项依次为电阻（$\eta=1/\sigma$，$\sigma$ 为电导率）、Hall 项、电子压强梯度项、电子惯性项。每一项对应一种破坏“磁冻结”的机制。MHD 的一级近似取 $\eta\to0$、并忽略右边后三项，得到**理想 MHD 欧姆定律**

$$
\mathbf E+\mathbf v\times\mathbf B=0.
$$

电阻 MHD 保留 $\eta\mathbf J$，在电流片厚度接近有效电阻尺度（如 Sweet–Parker 薄层）时起关键作用。理想 MHD 的电阻为零却仍可存在耗散性的激波；激波中的耗散发生在极薄层，由真实非理想物理提供，理想 MHD 只给出跳跃条件。

### 4. 磁感应方程与磁冻结

把理想或电阻欧姆定律代入 Faraday 定律，并用安培定律消去 $\mathbf J$，得

$$
\frac{\partial\mathbf B}{\partial t}
=\nabla\times(\mathbf v\times\mathbf B)
+\eta_m\nabla^2\mathbf B,
\qquad
\eta_m=\frac1{\mu_0\sigma}.
$$

第一项是磁场的对流（与流体一起运动），第二项是扩散（欧姆耗散）。二者之比由磁 Reynolds 数（电阻磁雷诺数）

$$
R_m=\frac{LV}{\eta_m}=\mu_0\sigma LV
$$

衡量。实验室汞、托卡马克与太阳对流层的 $R_m$ 都远大于 1；只有极薄电流片、小尺度湍流区或电阻率被反常增大的区域，扩散项才局部重要。$R_m\ll1$ 时磁场扩散衰减，如地质发电机之外的某些缓慢衰减星体磁场。

对随流体运动的闭合物质回线 $C(t)$，其磁通量为

$$
\Phi=\int_S\mathbf B\cdot d\mathbf S.
$$

Faraday 定律与理想欧姆定律给出

$$
\frac{d\Phi}{dt}=-\oint_{C(t)}(\mathbf E+\mathbf v\times\mathbf B)\cdot d\mathbf l=0.
$$

这就是**磁冻结定理**：理想 MHD 中穿过任意物质回路的磁通守恒，磁力线随流体一起运动，原来的磁力线不能断裂、交叉或重新连接。它解释了为何太阳内部发电机产生的磁场能被太阳风带到行星际空间，形成磁化等离子体的“磁泡”结构；也说明若观测到磁重联，理想 MHD 必定在局部失效。

### 5. 磁压力与磁张力

用矢量恒等式展开洛伦兹力：

$$
\mathbf J\times\mathbf B
=\frac1{\mu_0}(\nabla\times\mathbf B)\times\mathbf B
=\underbrace{-\nabla\frac{B^2}{2\mu_0}}_{\text{磁压力}}
+\underbrace{\frac1{\mu_0}(\mathbf B\cdot\nabla)\mathbf B}_{\text{磁张力}}.
$$

把后项进一步分解为沿磁力线方向的梯度与曲率项：

$$
\frac1{\mu_0}(\mathbf B\cdot\nabla)\mathbf B
=\nabla_\parallel\!\left(\frac{B^2}{2\mu_0}\right)
+\frac{B^2}{\mu_0}\boldsymbol\kappa,
\qquad
\boldsymbol\kappa=(\hat b\cdot\nabla)\hat b.
$$

因此垂直于磁力线方向，磁场提供磁压力 $p_B=B^2/(2\mu_0)$，把磁力线向弱场区推；沿磁力线方向，磁力线像绷紧的弦，张力为 $B^2/(\mu_0)$，弯曲时指向曲率中心的张力密度为 $B^2\kappa/\mu_0$。MHD 动量方程也可写成守恒型

$$
\frac{\partial(\rho\mathbf v)}{\partial t}
+\nabla\cdot\left[\rho\mathbf v\mathbf v
+\left(p+\frac{B^2}{2\mu_0}\right)\mathbf I
-\frac{\mathbf B\mathbf B}{\mu_0}\right]=\rho\mathbf g.
$$

括号中最后一项是负的沿场应力，正是张力。这个形式在数值 MHD（守恒型有限体积/Godunov 法）与激波跳跃条件中尤其方便。

### 6. MHD 波

在均匀静止背景 $\mathbf B_0=B_0\hat z$ 上作线性扰动，假设理想 MHD、绝热。声波由连续性、动量与 $p\rho^{-\gamma}=\text{const}$ 得到

$$
\omega^2=c_s^2k^2,\qquad
c_s=\sqrt{\frac{\gamma p}{\rho}}.
$$

阿尔芬波是横向、不可压缩、沿磁力线传播的磁张力波。线性化感应方程与动量方程可得

$$
\omega^2=v_A^2k_\parallel^2=v_A^2k^2\cos^2\theta,
\qquad
v_A=\frac{B_0}{\sqrt{\mu_0\rho}}.
$$

$v_A$ 为阿尔芬速度，$\theta$ 为波矢 $\mathbf k$ 与 $\mathbf B_0$ 的夹角。波的群速度沿磁力线，大小恒为 $v_A$；磁场弯曲像弦的振动，惯性由等离子体质量提供，故 $v_A\propto B/\sqrt\rho$。例如日冕 $B=10^{-3}\ \mathrm T$、$n=10^{15}\ \mathrm{m^{-3}}$（质子为主）时 $v_A$ 约 $7\times10^5\ \mathrm{m/s}$；托卡马克 $B=5\ \mathrm T$、$n=10^{20}\ \mathrm{m^{-3}}$ 时 $v_A$ 约 $3.5\times10^6\ \mathrm{m/s}$。

进一步考虑可压缩运动，得到快、慢磁声波：

$$
c_{f,s}^2=\frac12\left[c_s^2+v_A^2
\pm\sqrt{(c_s^2+v_A^2)^2-4c_s^2v_A^2\cos^2\theta}\right].
$$

垂直传播（$\theta=90^\circ$）时，快模速度为 $\sqrt{c_s^2+v_A^2}$，慢模速度趋于零，不再传播；平行传播时，快慢模分别退化为声波与阿尔芬波（或交换角色）。这三种波是 MHD 的双曲特征速度，决定激波结构与数值格式的 CFL 条件。实际等离子体还有电子回旋、离子回旋、动理学阿尔芬波等 MHD 之外的模式；当 $k\rho_i\gtrsim1$，MHD 波包会与粒子退耦并出现朗道阻尼/回旋阻尼。

### 7. 平衡、$\beta$ 与失效边界

静止平衡要求

$$
\nabla p=\mathbf J\times\mathbf B.
$$

取旋度可发现沿磁场方向 $p$ 与总磁场（或磁通函数）的关系；若 $p$ 为常数，则是无作用力场 $\mathbf J\times\mathbf B=0$，即 $\nabla\times\mathbf B=\lambda\mathbf B$ 的无力场，$\lambda$ 为常数。托卡马克、太阳日冕环与磁通量绳常用这类近似；一般有压强梯度时需 Grad–Shafranov 方程求轴对称磁面。平衡还须满足稳定性，压强梯度与曲率可驱动交换模、气球模，电流梯度可驱动撕裂模。

等离子体 $\beta$ 的定义见《等离子体基本性质》。在 MHD 中，$\beta$ 小表示磁压力主导，磁场对压强扰动响应“刚性”（快磁声速趋于 $v_A$）；$\beta$ 大表示热压主导，磁声速趋于 $c_s$，磁场被流体牵拉。恒星内部与惯性约束聚变内爆是高 $\beta$ 的；托卡马克与日冕是低 $\beta$ 的。MHD 的失效边界包括：剪切阿尔芬波频率接近粒子回旋频率、离子回旋半径与波长可比、需要电阻或 Hall 效应的薄电流片、以及热流与粘滞各向异性重要的碰撞稀少系统。在无碰撞空间等离子体中，MHD 仍常用于大尺度，但局域耗散必须由动理学处理。

## 关键推导与直觉

### 磁冻结：从 Faraday 定律到磁通守恒

对随流体以速度 $\mathbf v$ 运动的物质回线，磁通变化率由“局地变化”与“边界扫过磁通”组成。积分型 Faraday 定律加上边界运动项给出

$$
\frac{d\Phi}{dt}=-\oint_C(\mathbf E+\mathbf v\times\mathbf B)\cdot d\mathbf l.
$$

因此当 $\mathbf E+\mathbf v\times\mathbf B=0$ 时 $d\Phi/dt=0$。物理图像是：如果磁场相对流体滑移，滑移区的感生电场会改变穿过回线的磁通，阻碍滑移；电阻为零时这种滑移被完全禁止。反过来，磁冻结并不意味着单个磁力线是“物质实体”，它只是磁通欧拉坐标中的等值线；三维湍流中磁力线可以高度缠绕，但拓扑（通量管连接关系）在理想 MHD 下不变。

### 阿尔芬波：为什么 $v_A=B/\sqrt{\mu_0\rho}$

把磁力线看作弦，单位长度质量密度约为 $\rho$，张力为 $B^2/\mu_0$，横波速度 $v=\sqrt{T/\mu}$ 直接给出 $v_A=B/\sqrt{\mu_0\rho}$。更严格地，取 $\mathbf B_0$ 沿 $z$，扰动 $\mathbf B=(0,\delta B_y,0)$、$\mathbf v=(0,v_y,0)$，则

$$
\partial_t\delta B_y=\partial_z(v_yB_0),\qquad
\rho\partial_tv_y=\frac{B_0}{\mu_0}\partial_z\delta B_y.
$$

两式合并得

$$
\partial_t^2v_y=\frac{B_0^2}{\mu_0\rho}\partial_z^2v_y,
$$

即速度为 $v_A$、沿 $z$ 传播的行波。这个推导说明了 Alfvén 波的三个本质：横波、不可压缩、沿磁场传播；弯曲磁力线产生横向磁场分量，回复力是磁张力。

### 磁压力的来源

磁场能量密度为 $u_B=B^2/(2\mu_0)$；在静 MHD 中 $-\nabla(B^2/2\mu_0)$ 与磁张力一起给出 $\mathbf J\times\mathbf B$。从 Maxwell 应力张量看，垂直磁场方向应力是负压（即拉力），沿磁场方向也是拉力；因此磁场既“压”横向又“拉”纵向。把总力写成 −∇p_B + (B·∇)B/μ0 后，磁压力推磁力线，磁张力拉直磁力线。两者结合后，磁力线倾向于在强场区稀疏、弱场区密集，并尽量缩短长度；这一图像对解释磁约束与磁重联后的能量释放很直观。

## 常见误区

- 误区：MHD 是等离子体的严格描述，只需把带电粒子当导电流体。 → 正解：MHD 是低频大尺度（$\omega\ll\omega_{ci}$、$L\gg\rho_i,\lambda_D$）的近似；丢失了回旋共振、朗道阻尼、电子惯性、有限 Larmor 半径等。
- 误区：理想 MHD 中电阻为零，所以能量不耗散，也不会有激波加热。 → 正解：理想 MHD 可形成激波，耗散在真实系统中由薄层内的电阻、粘滞等提供；理想方程只给出跳跃关系，不描述内部结构。
- 误区：磁冻结意味着磁场永远无法改变。 → 正解：磁冻结指磁通穿过物质回路守恒；流体可拉伸、压缩、弯曲磁力线使局域 $B$ 增大或减弱。要在有限时间改变拓扑、让磁力线断裂重联，必须引入非理想效应。
- 误区：电阻磁雷诺数大就完全没有电阻效应。 → 正解：$R_m$ 大只保证整体冻结；电流片中小尺度可形成大电流密度，局域电阻与反常电阻仍能造成快速重联、加热与粒子加速。
- 误区：阿尔芬波是纵波，和声波一样靠压缩传播。 → 正解：理想不可压缩极限下是横波，沿磁力线传播，速度 $v_A=B/\sqrt{\mu_0\rho}$；有限 $\beta$ 与斜传播时可与慢/快磁声波耦合。

## 自查问题

1. MHD 成立需要哪些尺度与频率条件？为什么这些条件能允许单流体闭合？
2. 写出理想 MHD 的欧姆定律与磁感应方程，并推导磁冻结定理。
3. 磁雷诺数如何定义？磁冻结在什么情况下失效？
4. 证明洛伦兹力可分解为磁压力与磁张力，并说明其物理意义。
5. 推导阿尔芬波的色散关系，并解释 $v_A$ 的物理来源。

（答案与解析见习题 `physics/plasma-physics/fluid-mhd#1` 等。）
