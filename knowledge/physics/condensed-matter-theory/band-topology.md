---
id: physics/condensed-matter-theory/band-topology
title: 能带理论与拓扑不变量
subject: physics
course: 凝聚态理论
courseSlug: condensed-matter-theory
order: 2
difficulty: 5
prerequisites: [physics/solid-state-physics/band-theory]
related: []
tags: [能带理论, 拓扑不变量, Berry相位, 拓扑绝缘体]
---

# 能带理论与拓扑不变量

## 定位

能带理论给出了绝缘体的占据态与金属的费米面，但同一组能带还可以按波函数在整个布里渊区（BZ）上的"整体扭结"区分成不同的拓扑相。本节点引入 Berry 相位、Berry 曲率与 Chern 数，讨论 SSH 模型中的 Zak 相位与极化、Chern 绝缘体的量子霍尔电导、以及时间反演对称性保护的 $\mathbb Z_2$ 拓扑绝缘体。核心结论是：只要体态能隙不关闭且定义对称性不被破坏，这些整数/$\mathbb Z_2$ 不变量不能连续改变；体态的拓扑差异会在边界上以受保护的边界态体现——这就是体–边对应（bulk–boundary correspondence）。

## 知识清单

- Bloch 波函数、规范自由与 Berry 联络/曲率
- 一维 Zak 相位、现代极化理论与 Thouless 泵
- SSH 模型的绕数与边界零能态
- 二维 Chern 数、TKNN 公式与手征边缘态
- 时间反演不变的 $\mathbb Z_2$ 拓扑绝缘体与螺旋边缘态
- 反演对称体系的 Fu–Kane 宇称公式
- 三维拓扑绝缘体的强/弱指标与 Dirac 表面态
- 能带反转的适用条件与常见误判
- 外尔（Weyl）半金属的 Berry 磁单极与费米弧（拓展）

## 核心内容

### 1 Bloch 波函数与 Berry 几何

在周期势中，单粒子本征态为 $|\psi_n(\mathbf k)\rangle=e^{i\mathbf k\cdot\mathbf r}|u_n(\mathbf k)\rangle$，其中 $|u_n(\mathbf k)\rangle$ 是周期部分，$\mathbf k$ 在 BZ 中。哈密顿量 $H(\mathbf k)=e^{-i\mathbf k\cdot\mathbf r}He^{i\mathbf k\cdot\mathbf r}$，满足 $H(\mathbf k)|u_n(\mathbf k)\rangle=E_n(\mathbf k)|u_n(\mathbf k)\rangle$。

单带 Berry 联络与 Berry 曲率为
$$
\mathbf A_n(\mathbf k)=i\langle u_n(\mathbf k)|\nabla_{\mathbf k}u_n(\mathbf k)\rangle,
$$
$$
\Omega_{n,ij}(\mathbf k)
=\partial_{k_i}A_{n,j}-\partial_{k_j}A_{n,i}
=i\left(\langle\partial_i u_n|\partial_j u_n\rangle
-\langle\partial_j u_n|\partial_i u_n\rangle\right).
$$
$\mathbf A_n$ 在规范变换 $|u_n\rangle\to e^{i\chi(\mathbf k)}|u_n\rangle$ 下变为 $\mathbf A_n-\nabla\chi$，故沿闭合路径的 Berry 相位 $\gamma_n=\oint\mathbf A_n\cdot d\mathbf k\pmod{2\pi}$ 是规范不变的；而局域的 $\Omega_n$ 本身是规范不变的。若只对一个占据带求和，总曲率在能隙不关闭、占据带在 BZ 上可光滑选定规范时为闭 2-形式，其积分为 $2\pi$ 的整数。若带简并（如 Kramers 简并），需对简并子空间用非阿贝尔 Berry 联络；下文仅在单带或已分开的占据子空间叙述。

### 2 一维：Zak 相位、极化与 SSH

一维绝缘体的 Zak 相位 $\gamma_{\rm Zak}=\int_{-\pi}^{\pi}A_n(k)\,dk\pmod{2\pi}$。电子极化（每单位长度）在现代极化理论中为
$$
P_x=-\frac{e}{2\pi}\gamma_{\rm Zak}\pmod{e}
$$
（电荷符号约定随电子电荷定义；物理上是极化差）。一般一维绝缘体的 $P$ 只在模 $e$ 下定义；但在反演对称（或手征对称）的晶体中，极化可被量子化为 $0$ 或 $e/2$（模 $e$）。

**SSH 模型**是最小例子：一维两子格链，原胞内跃迁 $v$、原胞间跃迁 $w$：
$$
H(k)=\big(v+w\cos k\big)\sigma_x+w\sin k\,\sigma_y
\equiv \mathbf d(k)\cdot\boldsymbol\sigma,\qquad
d_z=0.
$$
它有手征对称性 $\sigma_zH(k)\sigma_z=-H(k)$。当 $|v|=|w|$ 时在 $k=0$ 或 $k=\pi$ 处能隙关闭（$\mathbf d=0$），发生拓扑相变；$v=w$ 是平凡–非平凡相变点，$v=-w$ 是另一相变点。对 $|v|>w$，$\mathbf d(k)$ 的圆不包围原点，绕数为 $0$；对 $|v|<w$，圆包围原点，绕数为 $1$（符号取决于路径方向），对应 Zak 相位差 $\pi$、极化差 $e/2$。开链的 $|v|<w$ 相在两端各出现一个指数局域的零能边界态（有限链中两者杂化而分裂为 $\pm\epsilon$）；$|v|>w$ 相没有这样的边界态。**这说明拓扑相不能只凭能量 $E(k)$ 判断，必须看本征态在 $k$ 空间中的整体绕结。**

如把一维参数 $k$ 换成绝热循环参数 $t$（Thouless 泵），对 $(k,t)$ 上一个-cycle 的 Berry 曲率积分就是 Chern 数：每循环泵送整数个电子到电极，极化改变 $e\,C$。这为"拓扑不变量 → 可观测电流"提供了又一实例。

### 3 二维 Chern 绝缘体

对二维绝缘体的第 $n$ 条孤立占据带，
$$
C_n=\frac{1}{2\pi}\int_{\rm BZ}d^2k\,\Omega_{n,xy}(\mathbf k)\in\mathbb Z .
$$
它等于映射 $\mathbf k\mapsto|u_n(\mathbf k)\rangle$ 的缠绕数/映射度。对两能带模型 $H(\mathbf k)=\mathbf d(\mathbf k)\cdot\boldsymbol\sigma$，在占据带非简并时
$$
\Omega_{xy}=\frac12\hat{\mathbf d}\cdot
(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}),
$$
因此 $C$ 是 $\hat{\mathbf d}:T^2\to S^2$ 的映射度。需 $d=0$ 处有能隙（无简并）。Chern 数非零的绝缘体称为 Chern 绝缘体；它在零外磁场下也可存在（Haldane 模型：蜂窝晶格次近邻复跃迁破坏时间反演，但每原胞净磁通为零）。Haldane 模型在参数区 $C=\pm1$，有两个相变点由能隙关闭分开。

**TKNN 公式**给出二维绝缘体的静态霍尔电导：
$$
\sigma_{xy}=\frac{e^2}{h}\sum_{n\in\mathrm{occ}}C_n .
$$
这就是整数量子霍尔电导的能带论表述：霍尔电导由占据带的 Chern 数决定，因而是严格量子化的，且对保持能隙的弱无序、形变不敏感。需要强调：该公式针对非相互作用、能隙不关闭的能带绝缘体；相互作用体系中霍尔电导的量子化仍可由规范不变性与能隙论证，但"占据带 Chern 数"本身不再是完整定义。

**体–边对应**：在 Chern 数从 $C_{\rm in}$ 到 $C_{\rm out}$ 的界面上，必有 $|C_{\rm in}-C_{\rm out}|$ 条手征边缘模穿过体隙；真空（或平凡绝缘体）$C=0$，故 $C$ 绝缘体有 $|C|$ 条单向传播的边缘态。以 $C=1$ 为例，边缘态只在一边传播（手征），没有反向传播的伙伴，因此不能被非磁性杂质背散射，霍尔电导在存在弱无序时保持量子化。若多条手征模，边缘电导为 $|C|e^2/h$；边界态色散必须连接价带与导带，否则体隙中的谱流无法闭合。

### 4 时间反演不变的 $\mathbb Z_2$ 拓扑绝缘体

对自旋-$1/2$ 电子，时间反演算符满足 $\mathcal T^2=-1$，且 $\mathcal T H(\mathbf k)\mathcal T^{-1}=H(-\mathbf k)$。Kramers 定理保证在 TRIM（$\mathbf k=-\mathbf k\pmod{\mathbf G}$）处每个能级至少二重简并。对二维 TR 不变绝缘体，所有占据带的 Chern 数之和为零，但仍存在一个 $\mathbb Z_2$ 不变量 $\nu\in\{0,1\}$。$\nu=1$ 称为量子自旋霍尔（QSH）相：边界上出现奇数对螺旋边缘态——两支自旋相反、传播方向相反的边缘模（helical edge）。时间反演把 $\mathbf k\to-\mathbf k$ 且自旋翻转，因此这两支被 TR 配对；非磁性弹性杂质不能在 $k$ 与 $-k$ 之间背散射而不翻转自旋，所以低能下受到保护。注意"受保护"不等于"任何扰动都不打开能隙"：磁性杂质/磁序破坏 TR 后，边缘态可以打开能隙（在无其他对称性保护时）；但由 TR 保护的 $2k_F$ 背散射被禁止。

$\mathbb Z_2$ 的物理含义：在 2D BZ 的四个 TRIM，用占据态的 Berry 联络的 TR 变换性质定义 $(-1)^\nu=\prod_{i=1}^{4}\delta_i$。若体系有中心反演对称性，Fu–Kane 公式把 $\delta_i$ 化为占据态的宇称：
$$
\delta_i=\prod_{\text{每个 Kramers 对取一个占据态}}\xi_n(\mathbf k_i),\qquad
(-1)^\nu=\prod_{i=1}^{4}\delta_i,
$$
其中 $\xi_n=\pm1$ 是反演本征值，$\mathbf k_i$ 为 4 个 TRIM。因此只从能带的宇称也可读出 $\mathbb Z_2$；但需要使用全部占据带的数据，且反演对称性必须成立。带反转本身（某两个带在 TRIM 处交换顺序）只是导致拓扑相变的可能机制，并不自动等于 $\nu=1$。

在三维，TR 不变绝缘体的分类由四个 $\mathbb Z_2$ 指标 $(\nu_0;\nu_1,\nu_2,\nu_3)$ 描述：强指标 $\nu_0$ 由全部 8 个 TRIM 的宇称数据决定，$\nu_0=1$ 是弱/强三维拓扑绝缘体中的**强拓扑绝缘体**，表面有奇数个（通常一个）Dirac 锥；弱指标取决于晶格平移的选取，$\nu_0=0$ 但有的弱指标非零的热力学相可以看成层状二维 QSH 的堆叠，其表面不是单 Dirac 锥，也不受三维体–边对应的单锥保护。三维强 TI 的单个表面 Dirac 锥在 TRIM 受 TR 保护，不能靠保持 TR 的局域单粒子质量项打开能隙；磁性掺杂、磁近邻效应破坏 TR 后可打开表面能隙。强 TI 的表面态可由 ARPES 直接观测到 Dirac cone，其自旋织构由自旋–动量锁定描述。

### 5 对称性、稳定性与常见边界

拓扑相的判据是"在保持能隙与定义对称性的连续形变下，占据子空间不能变的等价类"：Chern 类由整数 $C$ 标记；TR 情形由 $\mathbb Z_2$（2D）或 $\mathbb Z_2^4$（3D TR 绝缘体）标记；有晶体对称性时还能出现由对称性指标或更精细的不变量标记的"对称性保护拓扑相"（例如高阶拓扑相、拓扑晶体绝缘体）。只要体隙不关闭且对称性保持，不变量不变；两个不同拓扑相的界面必须存在能隙闭合或受保护的界面模。**体态能隙是拓扑保护的前提**：若体隙关闭（如加外力使 $C$ 改变），边界模可以打开能隙，拓扑保护消失；无序若强到使体态迁移率边进入费米能，同样破坏绝缘体描述。无序能否改变不变量还需保持能隙与对称性，例如非磁性无序不能改变 TR 绝缘体的 $\mathbb Z_2$（在局域化不导致体隙关闭的意义下），但可以改变 Chern 绝缘体在强无序下的霍尔平台（例如到达反常霍尔绝缘体–Anderson 绝缘体转变时需要非微扰处理）。

**外尔半金属**（拓展）：三维中 $H=\hbar v\,(\mathbf k-\mathbf k_0)\cdot\boldsymbol\sigma$ 的两带节点叫 Weyl 点。Berry 曲率在节点附近为磁单极型 $\boldsymbol\Omega\propto \pm(\mathbf k-\mathbf k_0)/|\mathbf k-\mathbf k_0|^3$，穿过包围节点的球面通量为 $\pm2\pi$（Chern 荷 $\pm1$，符号取决于手性）。Weyl 节点是能带简并点，不是绝缘体；其表面出现连接相反手性节点投影的费米弧（Fermi arc）。这展示了"Berry 曲率源汇—体边界—表面态"的关系，是理解拓扑半金属的基础。

## 关键推导与直觉

**（1）Chern 数的映射度。** 两带 $H=\mathbf d\cdot\boldsymbol\sigma$，占据带是 $|\mathbf d|$ 不简并的 $-|\mathbf d|$ 本征态。直接计算 Berry 曲率得到 $\Omega_{xy}=\frac12\hat{\mathbf d}\cdot(\partial_x\hat{\mathbf d}\times\partial_y\hat{\mathbf d})$，其积分是 $\hat{\mathbf d}$ 把 BZ 映到单位球面的带符号面积除以 $2\pi$，也即映射度。因此 $C$ 是整数；当 $\mathbf d$ 在 BZ 上可连续变形到常向量（不经过 $\mathbf d=0$）时 $C$ 不变。若 $\mathbf d$ 的构型还允许一个均匀的三维参数为质量，则它是 $\pi_3(S^2)$ 的缠绕数；在 2D 中通过"直接看映射覆盖球面几次"来理解最直观。

**（2）SSH 边界态。** 对 $|v|<w$ 的开链，存在手征对称性 $\sigma_zH\sigma_z=-H$，因此非零能级成对 $\pm E$ 出现；若存在零能态，它可被选为 $\sigma_z$ 本征态并局域在边界。Bulk–boundary 的另一种推导：考虑从 $w<v$（平凡）到 $v<w$（非平凡）的界面，SSH 绕数改变 1，界面处必须有一个零模（Jackiw–Rebbi 型）。拓扑相中的极化 $P=e/2$ 与边界态密度通过积分电荷/边缘电荷相关；在热力学极限下每端有 $1/2$ 电荷的前景（严格说需要离子背景与电荷中性化约定），而有限链的两个边缘态杂化时总电荷按 $\pm$ 分配。这解释了为什么极化是现代极化的"量子化"版本：它不是一个任意局域量，而是对占据态整体波函数的拓扑读数。

**（3）TR 为何禁止 $C\neq0$ 但允许 $\mathbb Z_2$。** 对 spinless $T^2=1$，$\mathbf k\to-\mathbf k$ 时 $\Omega(-\mathbf k)=-\Omega(\mathbf k)$，故 $\int_{\rm BZ}\Omega=0$，$C=0$。对 spin-$1/2$ 也有 $\mathcal T$ 把 $\Omega$ 在 $\mathbf k$ 与 $-\mathbf k$ 之间变号，总 Chern 数同样为 0。但 Kramers 简并/螺旋边缘允许一个更弱的指标：在 BZ 的四个 TRIM，占据态的 TR 配对结构可以有不同"拓扑扭结"，由 $\mathbb Z_2$ 记录。Chern 数需要复的、非 TR 的背景（或磁性）；$\mathbb Z_2$ 只需 TR，因此 QSH 相可在零磁场存在，但边缘只有螺旋对（净 Hall 电导为零，自旋霍尔电导非零/能量耗散受保护）。由 TR 保护的边界模不能打开单个质量；若有两个边模，可由 TR 允许的配对打开能隙——这就是 2D QSH 边界"奇数对"与三维 TI 表面"奇数个 Dirac 锥"的稳定性条件。

## 常见误区

- 误区：能带反转（band inversion）就一定是拓扑绝缘体。 → 正解：能带反转只是可能发生拓扑相变的机制；需要用所有占据态计算 $C$ 或 $\mathbb Z_2$（或在反演对称下用宇称公式），并由能隙是否关闭确定相变。带反转也可以给出平凡绝缘体。
- 误区：Berry 相位与 Chern 数都是规范不变的局域量。 → 正解：Berry 联络依赖规范；闭合路径 Berry 相位模 $2\pi$ 规范不变；Chern 数是 Berry 曲率的全局积分（整数），才不依赖规范。
- 误区：时间反演对称体系可以有非零总 Chern 数，因此其边缘可以有单向手征模。 → 正解：spinless 或 spinful 的 TR 都强制总 Chern 数为零（在 TR 不变能隙下），QSH 边缘是螺旋对而非单支手征模。
- 误区：$\mathbb Z_2$ 拓扑绝缘体的边缘模不能被任何杂质散射。 → 正解：非磁性、TR 保持的弹性背散射在对称性下被禁止（自旋翻转需要 TR 破缺）；磁性杂质、磁序或自旋–轨道耦合下的非磁散射可破坏保护，实际输运还受非弹性散射与温度限制。
- 误区：$\mathbb Z_2$ 是 2D 的概念，3D 只需一个同样指标；或 3D 强弱指标中所有非零都给出单个 Dirac 锥。 → 正解：3D TR 绝缘体有四个 $\mathbb Z_2$ 指标；强指标给出奇数个表面 Dirac 锥，弱指标对应层状构造、表面可有偶数个锥/可被平移对称性允许的微扰配对，不能单凭"有表面态"判断强 TI。

## 自查问题

1. 写出 Berry 联络、Berry 曲率与 Chern 数；说明哪些量规范不变、为何 Chern 数只能取整数。
2. 证明两带模型 $H=\mathbf d(k)\cdot\boldsymbol\sigma$ 的 Berry 曲率为 $\frac12\hat{\mathbf d}\cdot(\partial_x\hat{\mathbf d}\times\partial_y\hat{\mathbf d})$，并解释其映射度意义。
3. 对 SSH 模型求 $H(k)$ 的绕数，说明 $|v|<w$ 与 $|v|>w$ 两相的极化差和边界态。
4. 由 TKNN 公式说明 Chern 绝缘体的霍尔电导；体–边对应为何要求 $|C|$ 条手征边缘模？
5. 时间反演如何使总 Chern 数变为零？QSH 的 $\mathbb Z_2$ 与 Chern 数有何区别？ Fu–Kane 宇称公式如何计算它？

（答案与解析见 `physics/condensed-matter-theory/band-topology#1` 至 `#5`。）
