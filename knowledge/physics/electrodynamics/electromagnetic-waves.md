---
id: physics/electrodynamics/electromagnetic-waves
title: 电磁波的传播
subject: physics
course: 电动力学
courseSlug: electrodynamics
order: 4
difficulty: 4
prerequisites: [physics/electrodynamics/vector-calculus, physics/electromagnetism/maxwell-equations]
related: [physics/optics/interference, math/complex-analysis/residues]
tags: [电磁波, 波动方程, 色散, 波导]
---

# 电磁波的传播

## 定位

麦克斯韦方程组在无源区域的解：电磁波。它把时变电场与磁场自持耦合，导出光速、能量流与辐射压，并处理介质中的折射、色散、波导与边界问题。它上承静电/静磁边值，下接辐射、相对论与光学。

## 知识清单

- 真空与介质中的 Maxwell 方程组；本构关系与色散介质
- 波动方程的推导；光速与 $c=1/\sqrt{\mu_0\varepsilon_0}$
- 平面电磁波：横波性、$\mathbf E,\mathbf B,\mathbf k$ 关系、偏振
- 能量密度与 Poynting 矢量；动量密度与辐射压
- 介质界面上的反射与折射；Fresnel 公式、全反射、Brewster 角
- 导体中的波：趋肤效应；等离子体色散与电磁波截止
- 波导与谐振腔：TE/TM 模、截止频率、$E_{mn}$ 模
- 规范与波动方程（Lorenz 规范、推迟解）

## 核心内容

### 1. 真空中的电磁波与光速

无源、无耗介质（$\rho=0$、$\mathbf J=0$）中，由 Maxwell 方程

$$
\nabla\cdot\mathbf E=0,\quad \nabla\cdot\mathbf B=0,\quad
\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},\quad
\nabla\times\mathbf B=\mu\varepsilon\frac{\partial\mathbf E}{\partial t}
$$

取旋度并用 $\nabla\times(\nabla\times\mathbf E)=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E$，得

$$
\nabla^2\mathbf E-\mu\varepsilon\frac{\partial^2\mathbf E}{\partial t^2}=0,\qquad
\nabla^2\mathbf B-\mu\varepsilon\frac{\partial^2\mathbf B}{\partial t^2}=0.
$$

这是以速度

$$
v=\frac{1}{\sqrt{\mu\varepsilon}}
$$

传播的波动方程；真空中 $v=c=1/\sqrt{\mu_0\varepsilon_0}$。$c$ 的数值由静电与静磁常数确定，这一“同一性”提示电磁学与光学本质相同，也为狭义相对论埋下伏笔。

### 2. 平面电磁波

取平面波 $\mathbf E=\mathbf E_0e^{i(\mathbf k\cdot\mathbf r-\omega t)}$（取实部为物理解），代入得 $\omega=kv=kc$。由 $\nabla\cdot\mathbf E=0$ 得 $\mathbf k\cdot\mathbf E=0$，由 Faraday 定律得

$$
\mathbf B=\frac{1}{\omega}\mathbf k\times\mathbf E=\frac1v\hat{\mathbf k}\times\mathbf E.
$$

三个矢量 $\hat{\mathbf k},\mathbf E,\mathbf B$ 两两垂直且构成右手系，$\mathbf E$、$\mathbf B$ 同相位、模之比 $E/B=v$。平面波是**横波**；偏振指 $\mathbf E$ 在垂直传播方向平面内的取向，可分解为两个独立偏振（线偏振、圆/椭圆偏振）。在真空中为无色散（$v=c$），在介质中 $\varepsilon(\omega)$ 带来**色散**，相速度 $v_p=\omega/k$ 与群速度 $v_g=d\omega/dk$ 不等。

### 3. 能量、动量与辐射压

平均能量密度（时谐场）

$$
\langle u\rangle=\frac12\varepsilon E_0^2
$$

（对单色平面波，$\mathbf E$、$\mathbf B$ 能量各占一半，注意取峰值 $E_0$ 时）；**Poynting 矢量**

$$
\mathbf S=\frac{1}{\mu}\mathbf E\times\mathbf B
$$

给出单位面积能流；平面波 $S=vu$，方向沿传播方向。对单色波，时间平均

$$
\langle\mathbf S\rangle=\frac12\,\text{Re}\,\mathbf E\times\mathbf H^*.
$$

动量密度 $\mathbf g=\mathbf S/c^2$（普适地 $\mathbf g=\varepsilon_0\mathbf E\times\mathbf B$），**辐射压** $P_{\rm rad}=\langle S\rangle/c$（完全吸收面）或 $2\langle S\rangle/c$（理想反射面）。这解释了彗尾、太阳帆与激光光镊的物理基础。

### 4. 界面反射与折射

单色平面波从介质 1 斜入射到平面界面，界面上相位匹配给出反射定律 $\theta_r=\theta_i$ 与 Snell 定律 $n_1\sin\theta_i=n_2\sin\theta_t$（$n=\sqrt{\mu\varepsilon/\mu_0\varepsilon_0}$，非磁介质 $n=\sqrt{\varepsilon_r}$）。振幅系数由切向 $\mathbf E,\mathbf H$ 连续解出，**Fresnel 公式**（$\mathbf E$ 垂直入射面，即 s 偏振）：

$$
r_s=\frac{n_1\cos\theta_i-n_2\cos\theta_t}{n_1\cos\theta_i+n_2\cos\theta_t},\qquad
t_s=\frac{2n_1\cos\theta_i}{n_1\cos\theta_i+n_2\cos\theta_t},
$$

对 p 偏振（$\mathbf E$ 在入射面内）：

$$
r_p=\frac{n_2\cos\theta_i-n_1\cos\theta_t}{n_2\cos\theta_i+n_1\cos\theta_t},\qquad
t_p=\frac{2n_1\cos\theta_i}{n_2\cos\theta_i+n_1\cos\theta_t}.
$$

$r_p=0$ 的角度为 **Brewster 角** $\tan\theta_B=n_2/n_1$；当 $n_1>n_2$ 且 $\theta_i>\theta_c=\arcsin(n_2/n_1)$ 发生**全反射**（$|r|=1$，存在隐失波透入介质 2、能量沿表面传播）。全反射时 Fresnel 系数为复数，相位跳变由 $\tan$ 关系描述，是光纤与全反射棱镜的基础。

### 5. 导体与色散介质

良导体中 $\nabla\times\mathbf H=\sigma\mathbf E-i\omega\varepsilon\mathbf E\approx\sigma\mathbf E$（低频/良导体），导出复波数

$$
k^2=\mu\varepsilon\omega^2+i\mu\sigma\omega,
$$

取 $\mathbf k=(\alpha+i\beta)\hat{\mathbf z}$，振幅随深度按 $e^{-\beta z}$ 衰减，**趋肤深度** $\delta=1/\beta=\sqrt{2/(\mu\sigma\omega)}$（良导体近似）。频率越高穿透越浅，故屏蔽高频用薄金属箔即可。

等离子体（冷、无碰撞）中自由电子对 $\mathbf E$ 的响应给出

$$
\omega_p^2=\frac{ne^2}{\varepsilon_0 m_e},\qquad
k^2=\frac{\omega^2-\omega_p^2}{c^2}.
$$

$\omega<\omega_p$ 时 $k$ 为虚数，电磁波不能传播（**截止**）；$\omega>\omega_p$ 时恢复传播，但色散；群速度 $v_g=c\sqrt{1-\omega_p^2/\omega^2}<c$。电离层对无线电波的反射正源于此，这是长波用于远程通信的原因。

### 6. 波导与谐振腔

矩形金属波导（内壁理想导体，横截面 $a\times b$）中，以金属壁切向 $\mathbf E=0$、法向 $\mathbf B=0$ 为边界，麦克斯韦方程分为 TE 与 TM 族。对 $z$ 方向传播的波取 $e^{i(k_zz-\omega t)}$，分离变量后得到截止频率

$$
\omega_{mn}=c\sqrt{\left(\frac{m\pi}{a}\right)^2+\left(\frac{n\pi}{b}\right)^2},
$$

TE 模的主模为 $TE_{10}$：$f_{c}=\frac{c}{2a}$；传播条件 $\omega>\omega_{c,mn}$。TE 模的 $z$ 向波数 $k_z=\sqrt{\omega^2/c^2-(\pi m/a)^2-(\pi n/b)^2}$，色散为 $\omega^2=c^2k_z^2+\omega_{mn}^2$，群速度 $v_g=c^2/v_p<c$。金属壁电流与表面电阻产生衰减 $\alpha\propto\omega^{3/2}$（随频率升高而增大）。谐振腔由封闭导体构成，本征模由 $\mathbf E\times\mathbf n=0$、$\mathbf B\cdot\mathbf n=0$ 定出分立频模，如矩形腔 $\omega=\pi c\sqrt{(m/a)^2+(n/b)^2+(p/d)^2}$。

## 关键推导与直觉

### 为什么电磁波必然横波且 $\mathbf E\perp\mathbf B$

无源时 $\nabla\cdot\mathbf E=0$ 在平面波下变为 $\mathbf k\cdot\mathbf E=0$，排除纵向分量；Faraday 定律 $\mathbf k\times\mathbf E=\omega\mathbf B$ 给出 $\mathbf B$ 垂直 $\mathbf E$ 与 $\mathbf k$。这样电场、磁场的空间变化互相“接力”：变化的 $\mathbf B$ 感生 $\mathbf E$，变化的 $\mathbf E$ 感生 $\mathbf B$，无需任何介质即可自持传播。这正是 Maxwell 位移电流项（$\partial\mathbf E/\partial t$）的深刻后果——没有它，方程不容许波动解。

### Poynting 定理与能流

由 $\mathbf E\cdot(\nabla\times\mathbf H)-\mathbf H\cdot(\nabla\times\mathbf E)=-\nabla\cdot(\mathbf E\times\mathbf H)$ 结合 Maxwell 方程，得

$$
-\frac{\partial}{\partial t}\left(\frac12\varepsilon E^2+\frac12\mu H^2\right)
-\nabla\cdot(\mathbf E\times\mathbf H)=\mathbf J\cdot\mathbf E.
$$

左端第一项是电磁能密度的减少，中间是流出的能流，右端是场对电流做功的功率。这一局部守恒律定义了 Poynting 矢量，也说明能量“储在场中”而非“在电荷上”。

### 全反射与隐失波

$n_1>n_2$、$\theta_i>\theta_c$ 时 $\cos\theta_t=\sqrt{1-(n_1/n_2)^2\sin^2\theta_i}$ 为虚数，$\mathbf k$ 的法向分量变为纯虚数，波在介质 2 中按 $e^{-\kappa x}$ 衰减而不传播能量——**隐失波**。能量全部被反射（$|r|=1$），但隐失场的存在可由近场探测（如受抑全反射、扫描近场光学显微镜）证实。理解“全反射仍有透入场”是避免把几何光学绝对化的关键。

## 常见误区

- **误区：电场和磁场同方向才是横波。** → 正解：$\mathbf E\perp\mathbf B\perp\mathbf k$，两者都垂直于传播方向，构成横波。
- **误区：真空中的波速与频率有关（有色散）。** → 正解：真空无色散，$v=c$ 对所有频率相同；色散源于 $\varepsilon(\omega)$ 的介质或波导的几何边界。
- **误区：Poynting 矢量给出了瞬时能流的精确位置。** → 正解：$\mathbf S$ 是能流密度，只有其散度进入能量守恒；对单色波需取时间平均，$\langle\mathbf S\rangle$ 才是稳定能流。
- **误区：全反射时介质 2 中不存在场。** → 正解：存在沿界面传播的隐失波，振幅随深度指数衰减；它不携带净法向能流，但可被近场耦合利用。
- **误区：导体表面反射系数总为 1，因此没有损耗。** → 正解：理想导体才使 $|r|=1$；实际金属有有限电导，反射时部分能量进入表面层被吸收，$|r|<1$。
- **误区：波导中相速度小于 $c$、群速度大于 $c$。** → 正解：相速度可大于 $c$，群速度总小于 $c$；能量传输按群速度，不违反相对论。
- **误区：$\mathbf E=\mathbf B$ 随时成立（SI 单位下）。** → 正解：真空中 $E=cB$，两者量纲与数值不同，仅数值关系由单位制决定。

## 自查问题

1. 从无源 Maxwell 方程推导波动方程，确定真空波速。
2. 证明平面电磁波是横波，并说明 $\mathbf E$、$\mathbf B$、$\mathbf k$ 的方向关系。
3. 由 Poynting 定理说明能量流与能量密度的关系，并计算单色平面波的平均能流。
4. 解释全反射时为何存在隐失波；Brewster 角的条件是什么？
5. 写出矩形波导的截止频率，说明 $TE_{10}$ 模为何是主模。
6. 导体中的趋肤深度与频率的关系是什么？为何高频屏蔽效果好？
