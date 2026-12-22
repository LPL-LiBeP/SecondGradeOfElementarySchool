---
id: physics/atomic-physics/zeeman
title: 磁场中的原子与塞曼效应
subject: physics
course: 原子物理学
courseSlug: atomic-physics
order: 4
difficulty: 3
prerequisites: [physics/atomic-physics/fine-structure]
related: []
tags: [塞曼效应, 磁矩, 反常塞曼, g因子]
---

# 磁场中的原子与塞曼效应

## 定位

原子处于外磁场中时，原本简并的磁子能级发生分裂，光谱线随之分裂，这就是 Zeeman 效应。它直接揭示了磁矩的存在与空间取向量子化，历史上为电子自旋假设提供了关键证据。本节点把精细结构中的 $g_J$ 因子、角动量耦合与弱场/强场两种极限联系起来，并说明 Zeeman 效应在测量原子磁矩与磁场中的应用。

## 知识清单

- 磁矩与角动量耦合、Landé $g_J$ 因子
- 弱磁场中的能级分裂 $\Delta E=g_J\mu_Bm_JB$
- Zeeman 跃迁选择定则与 $\pi$、$\sigma$ 偏振
- 正常 Zeeman 效应与反常 Zeeman 效应
- 强磁场极限：Paschen–Back 效应
- Zeeman 谱线的强度与裂距规律
- 核磁共振与电子顺磁共振中的磁分裂（概念联系）

## 核心内容

### 1. 原子的有效磁矩

电子轨道磁矩与自旋磁矩分别与 $\mathbf L$、$\mathbf S$ 反向，其比值不同（$g_L=1$，$g_s\approx2$），因此总磁矩 $\boldsymbol\mu=\boldsymbol\mu_L+\boldsymbol\mu_S$ 一般不与总角动量 $\mathbf J$ 平行。$\mathbf L,\mathbf S$ 绕 $\mathbf J$ 快速进动，$\mathbf J$ 又绕外场缓慢进动。在弱场极限，只有磁矩在 $\mathbf J$ 方向的投影大小有确定值：

$$
\mu_J=-\boldsymbol\mu\cdot\frac{\mathbf J}{J}
=g_J\sqrt{J(J+1)}\,\mu_B,
$$

其中 Landé 因子

$$
g_J=1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}.
$$

于是 $z$ 分量 $\mu_z=-g_J\mu_Bm_J$，能量微扰 $H'=-\boldsymbol\mu\cdot\mathbf B=g_J\mu_Bm_JB$。能级移动

$$
\Delta E=g_J\mu_Bm_JB,\qquad m_J=-J,-J+1,\dots,J,
$$

即在弱场中一个 $J$ 能级分裂成 $2J+1$ 个等间距子能级，裂距 $g_J\mu_BB$。

### 2. 正常与反常 Zeeman 效应

**正常 Zeeman 效应**：若总自旋 $S=0$，则 $g_J=1$（如 $^1P\to{}^1S$，Cd 的 643.8 nm 线），只由轨道磁矩贡献。初末能级各按 $m_L$ 分裂，跃迁 $\Delta m_L=0,\pm1$。若忽略初末态裂距差异，一条谱线分裂为三条：中心 $\pi$ 线频率不变、偏振平行于场；两侧 $\sigma$ 线频移 $\pm\mu_BB/h$、偏振垂直于场。这就是经典 Lorentz 理论预言的"正常"图样。

**反常 Zeeman 效应**：自旋不为零时 $g_J\neq1$，上下能级 $g_J$ 不同，分裂的条数与间距不再简单等距，呈多重线，且不符合经典理论。例如 Na D1 线（$^2S_{1/2}\leftrightarrow{}^2P_{1/2}$）在弱场中，上能级 $g_J=2/3$、下能级 $g_J=2$，分裂成四条（两条 π、两条 σ）；D2 线（$^2P_{3/2}\to{}^2S_{1/2}$）分裂成六条。这种"反常"恰恰是自旋与 $g_s\ne1$ 的直接证据。

Zeeman 跃迁的偏振由 $\Delta m_J$ 决定：$\Delta m_J=0$ 时，电偶极沿 $z$，对应 $\pi$ 线（沿垂直场方向观察可见，沿场方向观察不到）；$\Delta m_J=\pm1$ 对应圆偏振 $\sigma^\pm$（沿场方向观察为左右旋圆偏振；垂直场方向观察为线偏振）。如果只沿某一方向观测，某些成分会缺失，判读谱线时必须说明几何。

### 3. 强场极限：Paschen–Back 效应

外场强到塞曼分裂远大于精细结构分裂时，$\mathbf L$ 与 $\mathbf S$ 不再耦合成 $\mathbf J$，而是各自绕 $\mathbf B$ 进动。此时好量子数是 $m_L,m_S$，能级移动为

$$
\Delta E=\mu_BB(m_L+2m_S),
$$

$J$ 不再是好量子数，谱线图样趋于正常三条，但线之间出现由精细结构决定的多重结构。从弱场到强场，$\mathbf J$ 进动逐渐失效，这就是 Zeeman 图样向 Paschen–Back 图样的连续过渡；中间场强须对角化 $H_{so}+H_Z$，没有简单的解析公式。

### 4. 应用：测量 $g$ 因子与磁场

由 Zeeman 分裂可反推 $g_J$：测出频率裂距 $\Delta\nu=g_J\mu_BB/h$；若 $B$ 已知则得 $g_J$，若 $g_J$ 已知则得 $B$，$\mu_B/h=13.996$ GHz/T。对宏观样品，电子顺磁共振（EPR/ESR）测的是未成对电子的 $g_s$：$h\nu=g_s\mu_BB$，常用 $S=1/2$ 的有机自由基或过渡金属离子；对核磁共振则用核磁子，共振频率小三个量级。Zeeman 效应也解释了太阳黑子磁场导致的谱线分裂（塞曼裂距可测出几千高斯的磁场），以及冷原子磁光阱中的磁分裂。

### 5. 与精细结构的关系

在弱场中，先按 $LS$ 耦合得到精细结构能级 ${}^{2S+1}L_J$，再叠加 Zeeman 位移。因为 $\Delta E_Z\propto B$，而精细结构分裂固定，弱场的判据是 $g_J\mu_BB\ll\Delta E_{FS}$。对氢 $2p$，$\Delta E_{FS}\approx4.5\times10^{-5}$ eV，故 $B\ll0.8$ T；Na D 双线分裂约 $2.1$ meV，弱场范围更宽（$B\ll30$ T）。这也说明为什么强场下不能用 $g_J$ 公式而必须改用 $m_L,m_S$ 标记。

## 关键推导与直觉

### $g_J$ 的矢量投影

$\mathbf L,\mathbf S$ 绕 $\mathbf J$ 进动，只有平行于 $\mathbf J$ 的分量在时间平均后保留。取 $\boldsymbol\mu_\parallel=(\boldsymbol\mu\cdot\mathbf J)\mathbf J/J^2$，再用 $(\boldsymbol\mu\cdot\mathbf J)=-(\mu_B/\hbar)(\mathbf L+g_s\mathbf S)\cdot\mathbf J$。利用 $\mathbf L\cdot\mathbf J=[J^2+L^2-S^2]/2$、$\mathbf S\cdot\mathbf J=[J^2+S^2-L^2]/2$，取 $g_s=2$，得 $\mu_J$ 的投影系数正是 $g_J$。由于 $g_s$ 略大于 2，精确的 $g_J$ 公式要把 $g_s=2.002319$ 代入，但通常在光谱中取 2 已足够。

### 谱线裂距的表达式

初态 $(E_i,g_i,m_i)$、末态 $(E_f,g_f,m_f)$，光子频率

$$
h\nu=h\nu_0+(g_fm_f-g_im_i)\mu_BB,
$$

记偏移量 $g_fm_f-g_im_i$（初态为较低能级，按吸收跃迁理解）。例如正常 Zeeman（$g_i=g_f=1$）$\Delta m=0$ 给 $0$，$\Delta m=\pm1$ 给 $\pm1$，即等间距三线。Na D2 中 $g_i=2$（$^2S_{1/2}$），$g_f=4/3$（$^2P_{3/2}$），可枚举 $m_i=\pm1/2$、$m_f=-3/2,-1/2,1/2,3/2$，按选择定则得到两条 π（$m_i=m_f$ 但 $g_f\ne g_i$，频率有位移）和四条 σ，共六条；这解释了反常 Zeeman 的"反常"只是 $g$ 因子不同。

### 为什么强场回归正常三条

强场下 $\Delta E=\mu_BB(m_L+2m_S)$，选择定则 $\Delta m_L=0,\pm1$、$\Delta m_S=0$（电偶极不作用于自旋）。频率位移

$$
\Delta\nu=\frac{\mu_BB}{h}(\Delta m_L+2\Delta m_S),
$$

$\Delta m_S=0$，故只出现 $\Delta m_L=0,\pm1$ 三种位移 $\pm\mu_BB/h,0$，即正常三条；精细结构只把每条再分裂成多重，这正是 Paschen–Back 图样的结构。

## 常见误区

- 误区：$\boldsymbol\mu$ 与 $\mathbf J$ 同向，所以 $\mu_J=g_J\mu_BJ$。 → 正解：电子磁矩与角动量反向；由于 $g_L\ne g_s$，$\boldsymbol\mu$ 与 $\mathbf J$ 并不严格共线。弱场中取的是投影大小 $\mu_J=g_J\sqrt{J(J+1)}\mu_B$，而不是 $g_J\mu_BJ$。
- 误区：反常 Zeeman 效应说明电子自旋不存在或经典理论错了。 → 正解：反常图样正是自旋与 $g_s\approx2$ 的体现；角动量耦合与 $g_J$ 公式能定量解释它。经典理论只适用于 $S=0$ 的正常效应。
- 误区：Zeeman 分裂的条数等于 $2J+1$ 乘以 2。 → 正解：能级分裂为 $2J+1$ 个，但跃迁受 $\Delta m_J=0,\pm1$ 限制，谱线条数要由初末 $J$ 与 $g$ 值按选择定则枚举，并不简单。
- 误区：磁场越强，谱线分裂越接近 $g_J\mu_BB$ 公式。 → 正解：弱场才用 $g_J$ 公式；强场下 $J$ 不再是好量子数，须改用 $m_L+2m_S$。
- 误区：沿磁场方向观测时能看到全部 π 与 σ 线。 → 正解：沿场方向观测时 $\pi$（$\Delta m=0$，电偶极沿场）不辐射，只看到 $\sigma$ 圆偏振；垂直方向才看到 π 线。
- 误区：原子磁矩完全由电子轨道运动贡献。 → 正解：电子自旋磁矩（$g_s\approx2$）与轨道磁矩（$g_L=1$）都贡献；多数原子的基态磁矩主要由自旋决定。

## 自查问题

1. 推导 $g_J$ 表达式，并计算 $^2P_{1/2}$、$^2P_{3/2}$、$^2S_{1/2}$ 的 $g_J$。
2. 在弱磁场中，Na D1 与 D2 各分裂为几条？写出允许的 $\Delta m_J$ 与偏振。
3. 正常 Zeeman 效应为什么恰好是三条等间距线？它对应什么条件？
4. 从弱场过渡到强场时，哪些量子数仍是好量子数？$g_J$ 公式为何失效？
5. 已知某谱线在 $B=1$ T 下裂距为 14 GHz，求有效 $g$ 因子。

（答案与解析见习题 `physics/atomic-physics/zeeman#1` 等。）
