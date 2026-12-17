---
id: physics/electromagnetism/maxwell-equations
title: 麦克斯韦方程组与电磁波
subject: physics
course: 电磁学
courseSlug: electromagnetism
order: 8
difficulty: 4
prerequisites: [physics/electromagnetism/electromagnetic-induction, physics/electromagnetism/conductors-dielectrics]
related: [math/analysis/line-surface-integral, math/analysis/multivariable-differential]
tags: [麦克斯韦方程组, 位移电流, 电磁波, 坡印廷矢量]
---

# 麦克斯韦方程组与电磁波

## 定位

这是电磁学的总结与升华：麦克斯韦在法拉第电磁感应定律中加入"位移电流"假设，把电场与磁场统一为相互激发、彼此耦合的方程组，并预言以光速传播的电磁波。本节点给出方程组的积分与微分形式、位移电流的物理来源、电磁波的产生与传播规律、坡印廷矢量与辐射压，并说明电磁波谱。它是相对论电动力学和量子光学之前的经典电磁学顶峰。

## 知识清单

- 位移电流与全电流定律
- 麦克斯韦方程组（积分形式与微分形式）
- 电磁波的存在性：由方程组导出波动方程
- 平面电磁波的性质与真空中的光速
- 电磁波的能量：坡印廷矢量、能量密度
- 电磁波的动量与辐射压
- 电磁波谱与光速测量要点

## 核心内容

### 1. 位移电流与全电流定律

对恒定电流，安培环路定理 $\oint\mathbf B\cdot\mathrm d\mathbf l=\mu_0I$ 成立。但把它用于电容器充电回路，取穿过导线间某一面的回路时，面外有传导电流，面内却没有——矛盾。麦克斯韦引入位移电流密度

$$
\mathbf J_d=\varepsilon_0\frac{\partial\mathbf E}{\partial t},
$$

对电容器（真空）有 $J_dA=\varepsilon_0\,\mathrm dE/\mathrm dt=\mathrm d(\varepsilon_0EA)/\mathrm dt=\mathrm dD/\mathrm dt$；有介质时 $\mathbf J_d=\partial\mathbf D/\partial t$。在电容器中，传导电流进入极板，位移电流在两板之间"接续"过去，两者大小相等，使全电流 $\mathbf J+\mathbf J_d$ 处处连续：

$$
\oint_L\mathbf B\cdot\mathrm d\mathbf l
=\mu_0\left(I+\varepsilon_0\frac{\mathrm d\Phi_E}{\mathrm dt}\right)
=\mu_0I+\mu_0\varepsilon_0\frac{\mathrm d\Phi_E}{\mathrm dt}.
$$

（一般介质中把 $\varepsilon_0$ 换成 $\varepsilon$。）位移电流的物理意义不是"电荷在运动"，而是**变化的电场等效于电流**，能激发磁场；$I_d$ 与传导电流在激发磁场方面等效。

### 2. 麦克斯韦方程组

积分形式：

$$
\oint\mathbf D\cdot\mathrm d\mathbf S=Q_f, \qquad
\oint\mathbf B\cdot\mathrm d\mathbf S=0,
$$

$$
\oint\mathbf E\cdot\mathrm d\mathbf l=-\frac{\mathrm d}{\mathrm dt}\int\mathbf B\cdot\mathrm d\mathbf S,
\qquad
\oint\mathbf H\cdot\mathrm d\mathbf l=I_f+\frac{\mathrm d}{\mathrm dt}\int\mathbf D\cdot\mathrm d\mathbf S .
$$

微分形式（线性各向同性静止介质中 $\mathbf D=\varepsilon\mathbf E$，$\mathbf B=\mu\mathbf H$）：

$$
\nabla\cdot\mathbf D=\rho_f,\qquad
\nabla\cdot\mathbf B=0,
$$

$$
\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},
\qquad
\nabla\times\mathbf H=\mathbf J_f+\frac{\partial\mathbf D}{\partial t}.
$$

四项各有所司：第一个方程是高斯定理（电场有源，源是自由电荷）；第二个是磁通连续（不存在磁单极）；第三个是法拉第电磁感应定律（变化的磁场激发涡旋电场）；第四个是安培-麦克斯韦定律（传导电流与变化的电场都激发磁场）。前两个是"约束方程"，后两个是"演化方程"。真空无源（$\rho=0$，$\mathbf J=0$）时，变化的电场产生磁场、变化的磁场产生电场，二者相互激发、脱离电荷独立传播，这就是电磁波的由来。

### 3. 平面电磁波

真空中由无源方程组（$\varepsilon_0,\mu_0$）可导出波动方程：

$$
\nabla^2\mathbf E=\mu_0\varepsilon_0\frac{\partial^2\mathbf E}{\partial t^2},
\qquad
\nabla^2\mathbf B=\mu_0\varepsilon_0\frac{\partial^2\mathbf B}{\partial t^2}.
$$

与标准形式 $\nabla^2\mathbf E=\frac{1}{v^2}\partial^2\mathbf E/\partial t^2$ 对比，电磁波速

$$
c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\approx2.998\times10^8\ \mathrm{m/s},
$$

数值恰好等于光速，麦克斯韦由此断定光是电磁波。在介质中 $v=1/\sqrt{\varepsilon\mu}=1/\sqrt{\varepsilon_r\mu_r\mu_0\varepsilon_0}=c/(\sqrt{\varepsilon_r\mu_r})=c/n$，折射率 $n=\sqrt{\varepsilon_r\mu_r}$（非磁性介质 $n\approx\sqrt{\varepsilon_r}$）。

沿 $z$ 轴传播的平面简谐波可写为

$$
\mathbf E=E_0\hat{\mathbf x}\cos(kz-\omega t+\varphi),
\qquad
\mathbf B=B_0\hat{\mathbf y}\cos(kz-\omega t+\varphi),
$$

其中 $k=2\pi/\lambda$，$\omega=2\pi/T$，$v=\omega/k=\lambda/T$。平面电磁波的基本性质：

1. $\mathbf E$、$\mathbf B$ 与传播方向相互垂直（横波），$\mathbf E\times\mathbf B$ 指向传播方向；
2. $\mathbf E$ 与 $\mathbf B$ 同相位、同步变化；
3. 振幅关系 $E_0=cB_0$（真空），故 $E_0/B_0=v$；
4. 波速由介质性质决定。

### 4. 电磁波的能量与坡印廷矢量

电磁场能量密度

$$
w=\frac12\varepsilon_0E^2+\frac{1}{2\mu_0}B^2 .
$$

在真空中利用 $B=E/c$ 与 $1/\mu_0=\varepsilon_0c^2$，第二项 $\frac{1}{2\mu_0}B^2=\frac12\varepsilon_0E^2$，两项相等，总能量密度 $w=\varepsilon_0E^2$。单位时间、单位面积通过垂直于传播方向的能量流密度用坡印廷矢量（Poynting vector）

$$
\mathbf S=\mathbf E\times\mathbf B\big/\mu_0 .
$$

$|\mathbf S|=EB/\mu_0$，其方向即能量传播方向。对平面波 $|\mathbf S|=\varepsilon_0cE^2=cw$，正是能量以速度 $c$ 流动。简谐波的平均能流密度（波的强度）

$$
I=\bar S=\frac12\varepsilon_0cE_0^2=\frac{E_0^2}{2\mu_0c}.
$$

辐射能量还能传递动量：光压 $p=S/c$（完全吸收面）或 $2S/c$（完全反射面）。太阳辐射在地球轨道处强度约 $1.36\times10^3\ \mathrm{W/m^2}$，对应光压约 $4.5\times10^{-6}\ \mathrm{Pa}$（吸收面），微弱但对精密测量与辐射压推进有实际意义。

### 5. 电磁波谱

按频率由低到高（波长由长到短）依次为：无线电波（长波、中波、短波、微波）、红外线、可见光（约 $400\ \mathrm{nm}$ 紫到 $700\ \mathrm{nm}$ 红）、紫外线、X 射线、$\gamma$ 射线。它们都是电磁波、真空中速度均为 $c$，区别仅在于频率、波长与激发机制；可见光只占极窄一段。电磁波谱是有序的连续谱，各波段之间没有本质边界。

## 关键推导与直觉

### 为什么改变安培环路定理"恰好"用 $\partial\mathbf D/\partial t$

电容器充电时，导线中的传导电流 $I$ 使极板电荷增加 $Q=It$，板间场强 $E=Q/(\varepsilon_0A)$，于是 $\varepsilon_0\,\mathrm d\Phi_E/\mathrm dt=\varepsilon_0A\cdot\frac{1}{\varepsilon_0A}\frac{\mathrm dQ}{\mathrm dt}=I$。所以位移电流恰好等于导线电流。这不是巧合：方程必须满足电荷守恒 $\nabla\cdot\mathbf J+\partial\rho/\partial t=0$。对 $\nabla\times\mathbf B=\mu_0\mathbf J$ 取散度得 $0=\mu_0\nabla\cdot\mathbf J$，这与电荷守恒矛盾；而 $\nabla\cdot\mathbf J=-\partial\rho/\partial t$，其中 $\rho$ 与 $\mathbf D$ 的关系是 $\nabla\cdot\mathbf D=\rho$，所以把方程改为

$$
\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\frac{\partial\mathbf D}{\partial t}
$$

后，取散度得 $\mu_0(\nabla\cdot\mathbf J+\partial\rho/\partial t)=0$，电荷守恒自动满足。位移电流项是电荷守恒与高斯定理在变化情形下的必然要求。

### 波动方程的来历与"光即电磁波"

无源真空中加进两项变化率：

$$
\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},\qquad
\nabla\times\mathbf B=\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}.
$$

对第一式取旋度、代入第二式并利用 $\nabla\times\nabla\times\mathbf E=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E=-\nabla^2\mathbf E$（无源时 $\nabla\cdot\mathbf E=0$），即得 $\nabla^2\mathbf E=\mu_0\varepsilon_0\partial^2\mathbf E/\partial t^2$。这组推导的意义在于：电磁场的规律本身预言了波，且波速 $1/\sqrt{\mu_0\varepsilon_0}$ 与光速 $c$ 数值吻合——时间和空间的电磁学常数决定了光速，这促使爱因斯坦放弃绝对时空观。

### 坡印廷矢量的能量流解释

考虑一段通电流的电阻导线：导线内部 $\mathbf E$ 沿电流方向（欧姆定律），电流产生的 $\mathbf B$ 环绕导线，则 $\mathbf E\times\mathbf B$ 指向导线内部。由坡印廷定理，单位时间流入单位体积的电磁能为 $-\nabla\cdot\mathbf S-\partial w/\partial t$，对稳恒情形即 $\mathbf J\cdot\mathbf E$ 的焦耳热。这提示即使能量是"在线路上由电源传递、克服电阻做功"，其微观描述是电磁场能把能量从电源处送入导体并转化为热。坡印廷矢量把"场能"与"能流"联系起来。

## 常见误区

- **误区：位移电流是电荷的定向移动，因此也会产生焦耳热。** → 正解：位移电流是变化的电场等效成的电流，不伴随电荷移动（例如真空电容器中），在真空/理想介质中不产生焦耳热；它只在激发磁场的意义上与传导电流等效。
- **误区：麦克斯韦方程组只适用于真空。** → 正解：方程组对一般介质也成立，只是 $\mathbf D=\varepsilon\mathbf E$、$\mathbf B=\mu\mathbf H$、$\mathbf J=\sigma\mathbf E$ 等本构关系随介质改变；不同介质中波速和波阻抗不同。
- **误区：电磁波是纵波，需要介质才能传播。** → 正解：平面电磁波是横波（$\mathbf E\perp\mathbf B\perp\mathbf k$），由相互感应的电场与磁场传播，不需要机械介质，可在真空中传播。
- **误区：电磁波中 $\mathbf E$ 与 $\mathbf B$ 的相位差是 $90^\circ$，能量密度在两者间来回转换。** → 正解：真空中平面波 $\mathbf E$ 与 $\mathbf B$ 同相位振荡，电、磁能量密度同步变化，且各占能量密度的一半；总能量密度随时间变化但与磁能同增同减。
- **误区：光速 $c$ 与频率、波长无关，因此介质中也不会色散。** → 正解：真空中 $c$ 为常量；介质中折射率 $n$ 一般随频率（波长）变化，波速 $v=c/n$ 也随频率变化，这就是色散。
- **误区：光压等于光强除以光速是最普遍的结论。** → 正解：$p=I/c$ 是理想吸收面的特例；对完全反射面单位时间动量变化加倍，$p=2I/c$；一般表面需按吸收率与反射率介于两者之间。

## 自查问题

1. 什么是位移电流？它满足什么守恒关系？为什么说它是麦克斯韦方程组自洽的必要补充？
2. 写出麦克斯韦方程组的积分形式与微分形式，并指出每个方程的物理含义。
3. 由无源真空麦克斯韦方程组导出电磁波方程，并说明为什么真空光速 $c=1/\sqrt{\mu_0\varepsilon_0}$。
4. 平面电磁波有哪些基本性质？$\mathbf E$、$\mathbf B$ 与传播方向之间满足什么关系？
5. 什么是坡印廷矢量？写出平面电磁波强度与振幅的关系，并说明辐射压的量级。

（答案与解析见对应习题：`physics/electromagnetism/maxwell-equations#1` 等。）
