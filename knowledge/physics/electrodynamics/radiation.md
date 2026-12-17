---
id: physics/electrodynamics/radiation
title: 电磁辐射
subject: physics
course: 电动力学
courseSlug: electrodynamics
order: 5
difficulty: 4
prerequisites: [physics/electrodynamics/electromagnetic-waves]
related: []
tags: [电磁辐射, 推迟势, 偶极辐射, 辐射阻尼]
---

# 电磁辐射

## 定位

从“给定源求场”走向“加速电荷产生的时变场如何向外辐射能量”。推迟势与偶极近似给出辐射功率、角分布与阻尼，是天线、加速器同步辐射、原子光谱线宽与量子电动力学修正的经典基础。

## 知识清单

- 推迟势与 Lorenz 规范；波动方程的格林函数解
- 推迟势的多极展开区：近区/波区
- 电偶极辐射：场、角分布、总功率、辐射电阻
- 磁偶极与电四极辐射（量级比较）
- 任意运动电荷的 Liénard–Wiechert 势与 Larmor 公式
- 辐射阻尼与 Abraham–Lorentz 方程；经典电子半径
- 散射：Thomson 散射、瑞利散射（定性）
- 天线与辐射电阻的应用

## 核心内容

### 1. 推迟势与格林函数

在 Lorenz 规范 $\nabla\cdot\mathbf A+\frac{1}{c^2}\frac{\partial\phi}{\partial t}=0$ 下，矢势与标势满足

$$
\nabla^2\phi-\frac{1}{c^2}\frac{\partial^2\phi}{\partial t^2}=-\frac{\rho}{\varepsilon_0},\qquad
\nabla^2\mathbf A-\frac{1}{c^2}\frac{\partial^2\mathbf A}{\partial t^2}=-\mu_0\mathbf J.
$$

用自由空间格林函数解波动方程，得到**推迟势**

$$
\phi(\mathbf r,t)=\frac{1}{4\pi\varepsilon_0}\int\frac{\rho(\mathbf r',t-R/c)}{R}\,dV',
\qquad
\mathbf A(\mathbf r,t)=\frac{\mu_0}{4\pi}\int\frac{\mathbf J(\mathbf r',t-R/c)}{R}\,dV',
$$

其中 $R=|\mathbf r-\mathbf r'|$。推迟时间 $t-R/c$ 体现因果关系：观察点 $t$ 时刻的场由源在较早时刻的分布决定，信息以 $c$ 传播。这一“推迟”是辐射存在的前提；若取超前解则得到反因果的入射波，需由辐射边界条件（无穷远只有出射波）排除。

### 2. 电偶极辐射

当源尺度 $d\ll\lambda$、场点 $r\gg\lambda$ 时（**波区**），展开推迟势的一阶项即得电偶极辐射。对偶极矩 $\mathbf p(t)=\int\rho\mathbf r'\,dV'$，用矢势

$$
\mathbf A(\mathbf r,t)\approx\frac{\mu_0}{4\pi r}\dot{\mathbf p}(t-r/c)
$$

（保留时间导数项；静态/库仑项不辐射）。在球坐标中取 $\mathbf p$ 沿 $z$ 轴、$\ddot{\mathbf p}=p_0\omega^2\cos\dots$，得到

$$
\mathbf B=\frac{\mu_0}{4\pi c}\frac{\ddot{\mathbf p}\times\hat{\mathbf r}}{r},\qquad
\mathbf E=c\,\mathbf B\times\hat{\mathbf r},
$$

场为横向，$\mathbf E,\mathbf B,\hat{\mathbf r}$ 右手正交。角分布

$$
\frac{dP}{d\Omega}=\frac{\mu_0\ddot{\mathbf p}^2}{16\pi^2c}\sin^2\theta
=\frac{\ddot{\mathbf p}^2}{16\pi^2\varepsilon_0 c^3}\sin^2\theta
$$

（$\theta$ 为与偶极方向夹角）。对**简谐振荡偶极** $p(t)=p_0\cos\omega t$，取时间平均得总辐射功率

$$
P=\frac{\mu_0p_0^2\omega^4}{12\pi c}
=\frac{p_0^2\omega^4}{12\pi\varepsilon_0 c^3}.
$$

特征：（1）沿偶极轴无辐射，赤道面最强；（2）$\omega^4$ 强依赖频率（瑞利散射 $\propto\omega^4$ 的经典来源）；（3）辐射功率与 $1/r^2$ 场强的能流一致。对 $\mathbf p$ 沿 $z$ 的旋转偶极可得圆偏振辐射，用于分析旋转分子/圆周运动电子的辐射。

### 3. 磁偶极与电四极辐射

对电流回路，磁偶极矩 $\mathbf m=\frac12\int\mathbf r'\times\mathbf J\,dV'$（细回路 $I\mathbf S$）。磁偶极辐射功率为

$$
P_m=\frac{\mu_0\ddot{\mathbf m}^2}{6\pi c^3}
$$

（与电动偶极形式类似但少 $\omega$ 因子结构差异），与电偶极辐射的量级比为 $(v/c)^2$（因为 $m\sim p v$ 或 $m\sim I S$），对非相对论源为高阶小量。电四极辐射同为 $(ka)^2$ 阶修正。多极展开的判据是源尺度与波长之比 $a/\lambda\ll1$；当 $a\gtrsim\lambda$（如长天线、高能粒子）偶极近似失效，需用完整推迟势。

### 4. 加速运动电荷：Larmor 公式

对点电荷 $q$ 的非相对论加速运动，总辐射功率为 **Larmor 公式**

$$
P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}.
$$

相对论推广为 Liénard 公式

$$
P=\frac{q^2}{6\pi\varepsilon_0c^3}\gamma^6\left(a^2-\frac{|\mathbf v\times\mathbf a|^2}{c^2}\right),
$$

其中 $\gamma=1/\sqrt{1-v^2/c^2}$。由此得到：$\mathbf a\parallel\mathbf v$（直线加速）时 $P\propto\gamma^6a^2$；$\mathbf a\perp\mathbf v$（同步辐射/回旋）时 $P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}\gamma^4$。这说明在圆形加速器中辐射损失随能量急剧增长，且同步辐射谱延伸到高频（$\propto\omega_c$ 的临界频率），是同步辐射光源与高能对撞机的主要限制。

非相对论情形下，圆轨道电子（回旋频率 $\omega_c$）的辐射谱为单一频率；相对论时谐波叠加成连续谱并高度指向前方，形成扫描灯般的辐射锥。

### 5. 辐射阻尼与 Abraham–Lorentz 方程

辐射带走能量，反作用于电荷，产生**辐射反应力**。非相对论、偶极近似下 Abraham–Lorentz 力为

$$
\mathbf F_{\rm rad}=\frac{q^2}{6\pi\varepsilon_0c^3}\dot{\mathbf a}
=\frac{\mu_0q^2}{6\pi c}\dot{\mathbf a}
\equiv m\tau\,\dot{\mathbf a},
$$

其中 $\tau=\frac{q^2}{6\pi\varepsilon_0mc^3}=\frac{2}{3}\frac{r_e}{c}$，$r_e=\frac{q^2}{4\pi\varepsilon_0mc^2}$ 为经典电子半径（约 $2.82\times10^{-15}\,\mathrm m$）。对简谐振荡电荷，能量损失率给出

$$
\gamma_{\rm damp}=\frac{q^2\omega^2}{6\pi\varepsilon_0mc^3}
=\frac{2}{3}\frac{r_e\omega^2}{c},
$$

即辐射阻尼线宽。该方程存在“预加速”等病态（$\dot{\mathbf a}$ 项的阶数更高），需要有效的因果处理（如 Löwdin 方程、或保留到延迟时间展开），这预示着经典电动力学在短时/短距处失效、需量子电动力学修正。

### 6. 散射与天线

**Thomson 散射**：低频入射波使自由电子受迫振荡，电偶极矩 $p\propto e^2E/m\omega^2$，辐射功率与截面为

$$
\sigma_T=\frac{8\pi}{3}r_e^2,
$$

与频率无关。**瑞利散射**发生在束缚电子（$\omega\ll\omega_0$）或小尺寸电介质颗粒，截面 $\propto\omega^4$，解释天空蓝色与红夕阳。**辐射电阻** $R_{\rm rad}=2P/I^2$：短电偶极天线 $l\ll\lambda$ 的 $R_{\rm rad}=\frac{2\pi}{3}\sqrt{\mu_0/\varepsilon_0}(l/\lambda)^2\approx80\pi^2(l/\lambda)^2\,\Omega$，半波偶极约为 $73\,\Omega$。

## 关键推导与直觉

### 为什么推迟势会产生辐射

若势只是瞬时库仑势 $\propto1/r$ 的静态型，能流密度 $|\mathbf S|\propto1/r^4$，通过 $r^2$ 球面积分得总功率 $\propto1/r^2\to0$——不会辐射。推迟势包含对时间的一阶、二阶导项，在波区产生 $\mathbf E,\mathbf B\propto1/r$ 的场，于是 $|\mathbf S|\propto1/r^2$，积分得有限功率。因此辐射场来自“加速”的信息以光速向外传播，这是推迟效应的直接物理。

### 偶极辐射的角分布为何是 $\cos\theta$ 的 $\sin^2$

偶极振荡的辐射场 $\mathbf E\propto\hat{\mathbf r}\times(\hat{\mathbf r}\times\ddot{\mathbf p})$，即 $\ddot{\mathbf p}$ 在垂直于 $\hat{\mathbf r}$ 方向的投影。沿偶极轴 $\theta=0$ 时投影为零，故无辐射；赤道面 $\theta=\pi/2$ 投影最大。能流正比于投影模平方，于是得到 $\sin^2\theta$。

### 多极展开的判据与量级

对局域源，推迟势展开的每一项对应一个多极矩：电偶极（$p$，能量最低阶）、磁偶极（$m$）与电四极（$Q$）。相对量级为 $(v/c)^2$（或 $(ka)^2$）：电偶极 \(\sim\ddot p\sim q a\omega^2\)；磁偶极 $\sim\ddot m\sim I A\omega^2\sim (v/c)p\omega^2$；四极 $\sim Q\omega^3\sim (ka)^2p\omega^2$。因此非相对论源以电偶极为主，选择定则（如宇称、角动量）来自各矩的对称性，而不是计算近似。这在原子/核跃迁的电磁多极分类中至关重要。

## 常见误区

- **误区：推迟势只是“时间滞后”的静态势，不会辐射能量。** → 正解：推迟势含时间导数项，波区场 $\propto1/r$，能流积分得有限功率；静态库仑势才不辐射。
- **误区：任意加速电荷的辐射功率都是 Larmor 公式 $q^2a^2/(6\pi\varepsilon_0c^3)$。** → 正解：该式仅适用于非相对论情形；相对论情形需 Liénard 公式，含 $\gamma$ 因子，$\mathbf a\parallel\mathbf v$ 与 $\mathbf a\perp\mathbf v$ 也不同。
- **误区：偶极辐射沿偶极轴最强。** → 正解：沿偶极轴无辐射（是电场投影为零），赤道面最强。
- **误区：磁偶极辐射与电偶极同量级。** → 正解：对非相对论源，磁偶极与电四极辐射比电偶极低 $(v/c)^2$ 阶；只有电偶极被禁戒时它们才重要。
- **误区：辐射阻尼是简单的“摩擦力”，方向与速度相反。** → 正解：Abraham–Lorentz 力正比于加加速度（$\dot{\mathbf a}$），不是与速度相反的摩擦；弱阻尼极限下对简谐运动平均后才等效为能量损失。
- **误区：Thomson 散射截面随频率增大。** → 正解：非相对论 Thomson 截面是常数 $\frac{8\pi}{3}r_e^2$；频率依赖出现在有束缚频率的瑞利区（$\omega^4$）或相对论（Klein–Nishina）区。

## 自查问题

1. 写出推迟势的表达式，说明推迟时间与辐射边界条件各自的作用。
2. 推导电偶极辐射的角分布与总功率，指出 $\omega^4$ 依赖的来源。
3. 为何加速电荷才会辐射？从 $1/r$ 场与能流积分说明。
4. 比较非相对论与相对论（平行/垂直加速）下辐射功率的差别，并解释 $\gamma$ 因子的物理来源。
5. 辐射阻尼为何带来线宽？经典电子半径在其中的角色是什么？
6. 用多极展开说明磁偶极与电四极辐射相对电偶极的量级。
