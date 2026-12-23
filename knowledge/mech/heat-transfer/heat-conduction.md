---
id: mech/heat-transfer/heat-conduction
title: 导热理论基础
subject: mech
course: 传热学
courseSlug: heat-transfer
order: 1
difficulty: 2
prerequisites: [mech/engineering-thermodynamics/thermodynamic-laws]
related: []
tags: [傅里叶定律, 导热微分方程, 热扩散率, 导热系数, 稳态导热]
---

# 导热理论基础

## 定位

导热是三种基本传热方式中唯一不依赖宏观物质流动的一种，是固体内部以及静止流体中的主要传热方式。本节点从傅里叶定律出发建立导热微分方程与定解条件，回答“温度场如何分布、热流由什么决定”，是后续稳态导热、非稳态导热和对流换热的共同基础。

## 知识清单

- 导热的基本概念与傅里叶定律（一维、三维矢量形式及适用条件）
- 导热系数 $\lambda$ 的物理意义、数量级、影响因素与温度依赖
- 导热微分方程的推导（能量守恒 + 傅里叶定律）、常物性形式与各坐标系形式
- 热扩散率 $a$ 的物理意义与量纲
- 定解条件：初始条件、三类边界条件与界面条件
- 稳态导热与热阻概念的引出

## 核心内容

### 导热与傅里叶定律

导热（thermal conduction）是物体各部分之间无宏观相对位移时，依靠分子、原子或自由电子等微观粒子的热运动传递热量的过程。在连续介质假设下，热流密度矢量与温度梯度成正比、方向相反：

$$\vec q=-\lambda\nabla T,\qquad q_x=-\lambda\frac{\mathrm dT}{\mathrm dx}.$$

其中 $q$ 的单位是 $\mathrm{W/m^2}$，$\lambda$ 是导热系数（thermal conductivity），单位 $\mathrm{W/(m\cdot K)}$。负号表示热流从高温指向低温，即与温度梯度反向。一维时通过面积 $A$ 的热流量 $Q=qA$。傅里叶定律是实验总结出的本构关系，要求介质连续（特征尺度远大于分子平均自由程）、局部处于热力学平衡，且不涉及宏观对流和辐射；各向异性材料中 $\lambda$ 是二阶张量，此时 $\vec q=-\boldsymbol{\lambda}\nabla T$。

导热系数反映物质导热能力的强弱。常温下金属的 $\lambda$ 约为 $10$–$400\ \mathrm{W/(m\cdot K)}$，水约为 $0.6$，空气约为 $0.026$，多孔保温材料约为 $0.02$–$0.05$。金属靠自由电子和晶格振动共同导热，自由电子使 $\lambda$ 很高；合金中无序结构散射电子，$\lambda$ 明显低于纯金属；非金属固体主要靠晶格振动；气体靠分子碰撞，$\lambda$ 很小；多孔材料因孔隙内气体导热差而成为良好绝热材料，但受潮后水的 $\lambda$ 远大于空气，保温性能会大幅下降。工程上 $\lambda$ 随温度变化可用 $\lambda=\lambda_0(1+bT)$ 在有限温区内近似；金属的 $\lambda$ 通常随温度升高而减小，气体则增大，具体方向依材料而定，应以物性表为准。

### 导热微分方程

在物体内取边长为 $\mathrm dx,\mathrm dy,\mathrm dz$ 的控制体，设单位体积内热源强度为 $\Phi$（$\mathrm{W/m^3}$，如焦耳热、化学反应热或核热）。能量守恒为

$$\rho c\frac{\partial T}{\partial \tau}
=-\nabla\cdot\vec q+\Phi,$$

将傅里叶定律代入得

$$\rho c\frac{\partial T}{\partial \tau}
=\nabla\cdot(\lambda\nabla T)+\Phi.$$

这是变导热系数的一般导热微分方程。若 $\lambda$ 为常数（或取工作温区的平均值），定义热扩散率 $a=\lambda/(\rho c)$，则

$$\frac{\partial T}{\partial \tau}
=a\nabla^2T+\frac{\Phi}{\rho c},\qquad
a=\frac{\lambda}{\rho c}.$$

直角坐标下 $\nabla^2T=\partial^2T/\partial x^2+\partial^2T/\partial y^2+\partial^2T/\partial z^2$；圆柱坐标（轴对称）下

$$\nabla^2T=\frac1r\frac{\partial}{\partial r}\left(r\frac{\partial T}{\partial r}\right)
+\frac{\partial^2T}{\partial z^2},$$

对完整圆柱坐标还需加上 $(1/r^2)\partial^2T/\partial\varphi^2$。常物性、稳态且无内热源时方程退化为拉普拉斯方程 $\nabla^2T=0$，温度分布由边界条件唯一决定；一维稳态时温度是线性函数。若 $\lambda$ 随温度变化，可引入 Kirchhoff 变量 $u=\int_{T_0}^{T}\lambda(T')\,\mathrm dT'$，在稳态无内热源时 $\nabla^2u=0$，从而把变系数问题化成常系数问题。

### 热扩散率

$a=\lambda/(\rho c)$ 单位 $\mathrm{m^2/s}$，其中 $\rho c$ 是单位体积热容（$\mathrm{J/(m^3\cdot K)}$）。$a$ 不是“导热能力”，而是“温度扰动在材料内扩散的快慢”：分子是导热项 $\lambda$，分母是蓄热项 $\rho c$。$a$ 大的材料（如铜约 $1.1\times10^{-4}\ \mathrm{m^2/s}$，钢约 $1.2\times10^{-5}\ \mathrm{m^2/s}$）内部温度容易趋于均匀，对温度变化的响应时间尺度为 $\tau\sim L^2/a$，其中 $L$ 是特征尺寸。相反，保温材料 $\lambda$ 小且 $\rho c$ 也小，但 $a$ 仍小，温度扰动传播慢，适合隔热。稳态导热只涉及 $\lambda$；涉及时间的过程必须同时看 $\lambda$ 与 $\rho c$，这是 $a$ 的意义。

### 导热系数与变物性处理

当 $\lambda$ 随温度变化时，一维稳态无内热源的平壁导热热流密度为

$$q''=\frac1\delta\int_{T_2}^{T_1}\lambda(T)\,\mathrm dT.$$

若 $\lambda=\lambda_0(1+bT)$，上式给出 $q''=\lambda_0\left[1+\frac b2(T_1+T_2)\right](T_1-T_2)/\delta$，恰好等于用算术平均温度处的 $\lambda$ 计算的结果；因此在温和温区内用平均温度查物性通常足够精确。圆筒壁变物性时不能随意取一个 $\lambda$ 直接套公式；对线性 $\lambda(T)$，用算术平均温度处的 $\lambda$ 仍是精确的，一般情形需按 $\int\lambda\,\mathrm dT$ 推广或分段计算，温差很大时应查表或数值求解。

### 定解条件

导热微分方程是偏微分方程，需要初始条件与边界条件才能确定温度场。

- **初始条件**：给出 $\tau=0$ 时的温度分布，常为均匀 $T(x,y,z,0)=T_0$。
- **第一类边界条件（Dirichlet）**：给出边界温度 $T|_{\mathrm w}=T_{\mathrm w}(\tau)$。
- **第二类边界条件（Neumann）**：给出边界热流密度，$-\lambda\partial T/\partial n|_{\mathrm w}=q_{\mathrm w}$，其中 $n$ 为外法线；绝热边界为 $q_{\mathrm w}=0$，即 $\partial T/\partial n=0$，对称面也属于此类。
- **第三类边界条件（Robin）**：边界与温度为 $T_f$、表面传热系数为 $h$ 的流体对流，$-\lambda\partial T/\partial n|_{\mathrm w}=h(T_{\mathrm w}-T_f)$。$h$ 和 $T_f$ 是已知的，壁温未知；工程中若外侧还有辐射，可用线性化的辐射表面传热系数并入 $h$。
- **第四类（界面）条件**：两固体理想接触时界面两侧温度连续 $\left.T\right|_1=\left.T\right|_2$ 且热流连续 $\lambda_1\partial T/\partial n|_1=\lambda_2\partial T/\partial n|_2$；实际接触面有接触热阻时温度会发生跳跃。

边界条件不能重复给定太多，否则问题超定；也不能给得不足，否则解不唯一。求解前应先判断哪些边界是已知温度、哪些是已知热流、哪些是对流，并注意 $h$ 与 $T_f$ 的对应关系。

## 关键推导与直觉

1. **导热微分方程来自能量守恒。** 对微元控制体，能量变化率等于净导入的热量加上内热源：$(\rho c\,\mathrm dV)(\partial T/\partial\tau)=\left[q_x-(q_x+\partial q_x/\partial x\,\mathrm dx)\right]\mathrm dy\mathrm dz+\Phi\,\mathrm dV$。整理得 $\rho c\,\partial T/\partial\tau=-\partial q_x/\partial x+\Phi$，代入 $q_x=-\lambda\partial T/\partial x$ 即得方程。这里控制体固定、没有宏观流动也没有做功项；若有相变潜热或电热，应把相应能量率归入 $\Phi$ 或用界面条件处理。
2. **热阻的直觉。** 一维稳态无内热源平壁：$q''$ 沿厚度不变，温度线性分布；积分傅里叶定律得 $q''=\lambda(T_1-T_2)/\delta$，热流量 $Q=\Delta T/R$，$R=\delta/(\lambda A)$。这与欧姆定律形式相同：温差是“势”，热流是“流”，热阻串联则总温差相加。对多层平壁，$\sum R_i$ 相加，各层温差与该层热阻成正比；温度分布折线的斜率与 $\lambda$ 成反比。这个热阻类比是后续肋片、圆筒壁与换热器分析的共同语言。
3. **$a$ 与 $\lambda$ 的区别。** 比较同样厚度的铜板与不锈钢板：铜的 $\lambda$ 约为不锈钢的若干倍，但 $\rho c$ 也不同，工程比较非稳态传播时应比较 $a$。$a$ 大意味着内部温度更快均匀、表面温度更容易跟随外界变化；$a$ 小意味着中心温度滞后明显，这对热处理、淬火、建筑围护结构都是关键。注意特征时间 $L^2/a$ 只是量级估计，精确系数取决于边界条件。

## 常见误区

- **误区：热流方向与温度梯度方向相同。** → 正解：傅里叶定律带负号，热流由高温指向低温，与温度梯度反向；一维时若 $T$ 随 $x$ 增大，则 $q_x<0$。
- **误区：$\lambda$ 越大，非稳态温度变化一定越快。** → 正解：非稳态的快慢由 $a=\lambda/(\rho c)$ 决定；还要看物体的蓄热能力，隔热材料往往 $\lambda$ 小且 $a$ 也小。
- **误区：导热微分方程中热源项直接写成 $\Phi$。** → 正解：能量方程中 $\Phi$ 是单位体积热源（$\mathrm{W/m^3}$），除以 $\rho c$（$\mathrm{J/(m^3\cdot K)}$）后才是 $\mathrm{K/s}$；量纲检查是最简单的验算。
- **误区：绝热边界属于第三类边界条件。** → 正解：绝热是第二类边界条件中 $q_{\mathrm w}=0$ 的特例，即 $\partial T/\partial n=0$；第三类必须有对流换热系数 $h$ 与流体温度 $T_f$。
- **误区：有表面温差时必须用变物性，且平均温度法一定不能用。** → 正解：变物性一般用 Kirchhoff 积分或数值求解；但对线性 $\lambda(T)$ 的一维稳态平壁，用算术平均温度处的 $\lambda$ 恰好等价于积分结果。

## 自查问题

1. 傅里叶定律中负号的物理含义是什么？一维平壁热流方向如何判断？（见 heat-conduction#1）
2. 导热微分方程中 $\Phi$ 与 $a$ 各代表什么？各项量纲是否一致？（见 heat-conduction#2）
3. 三类边界条件的数学形式与物理含义是什么？绝热边界属于哪一类？（见 heat-conduction#3）
4. 变导热系数的一维平壁热流如何计算？平均温度处取值为何有时恰好精确？（见 heat-conduction#4）
5. 铜与不锈钢的非稳态温度响应为何不能只用 $\lambda$ 比较？（见 heat-conduction#5）
