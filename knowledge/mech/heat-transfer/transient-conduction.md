---
id: mech/heat-transfer/transient-conduction
title: 非稳态导热
subject: mech
course: 传热学
courseSlug: heat-transfer
order: 3
difficulty: 3
prerequisites: [mech/heat-transfer/steady-conduction]
related: []
tags: [集总参数, 毕渥数, 傅里叶数, 半无限大物体, 周期性导热]
---

# 非稳态导热

## 定位

实际加热、冷却、热处理、建筑围护结构温度变化都伴随温度随时间的改变。非稳态导热研究温度场如何由初始状态过渡到新的稳态，核心问题是“物体温度跟随外界变化的快慢由什么控制、内部温度差有多大”。集总参数法、一维平板/圆柱/球的分析解和半无限大物体模型是三类基本工具。

## 知识清单

- 非稳态导热的基本特点与傅里叶数 $Fo$ 的意义
- 毕渥数 $Bi$ 的定义与物理意义；集总参数法及适用条件
- 时间常数与集总参数法的应用（热电偶、淬火、电子器件）
- 一维平板、无限长圆柱、球的无量纲分析解（分离变量、超越方程）
- 正规状况阶段与 Heisler 图/近似公式
- 半无限大物体的导热：误差函数解、渗透深度
- 周期性导热：温度波衰减与相位滞后
- 集总参数法与一维解的选用判据

## 核心内容

### 非稳态导热的特点与无量纲数

非稳态导热过程中物体内部温度随时间变化，能量方程保留时间项：

$$\frac{\partial T}{\partial\tau}=a\nabla^2T+\frac{\Phi}{\rho c}.$$

按温度变化的发展，过程分三个阶段：初始阶段表面温度迅速变化、温度变化由边界向内部传播（受热后或冷却后的一段时间）；随后进入“正规状况”阶段，不同位置的温度按比例随时间衰减或上升，温度分布的相对形状基本不变；最后趋近新的稳态（或周期性稳态）。若边界条件不随时间变化且物体有限，温度单调趋近稳态；若边界周期变化，长期后进入周期稳态。

两个关键无量纲数决定问题：

$$Bi=\frac{hL_c}{\lambda},\qquad Fo=\frac{a\tau}{L_c^2}.$$

$Bi$ 是“内部导热热阻 $L_c/(\lambda A)$”与“表面换热热阻 $1/(hA)$”之比（或说内部温度梯度与外部温差的相对大小），$L_c$ 为特征长度；$Fo$ 是已过时间与热扩散特征时间之比，也称傅里叶数，是无量纲时间。注意 $Bi$ 和 $Nu$ 形式相似但含义不同：$Bi$ 中 $\lambda$ 是固体导热系数，$Nu$ 中 $\lambda$ 是流体导热系数，$Bi$ 描述固体内部导热阻力与表面对流阻力的比，$Nu$ 描述流体边界层内的对流与导热。

### 集总参数法

当 $Bi\ll1$ 时，物体内部导热热阻远小于表面对流热阻，物体内部温度梯度可以忽略，可近似用单一温度 $T(\tau)$ 描述（空间均匀）。这就是集总参数法（lumped capacitance method）。对表面积为 $A_s$、体积 $V$、密度 $\rho$、比热 $c$ 的物体，与温度为 $T_\infty$、$h$ 的流体换热：

$$\rho cV\frac{\mathrm dT}{\mathrm d\tau}=-hA_s(T-T_\infty).$$

令过余温度 $\theta=T-T_\infty$，$\theta_0=T_0-T_\infty$，积分得

$$\frac{\theta}{\theta_0}=\exp\left(-\frac{hA_s}{\rho cV}\tau\right)=\exp\left(-\frac{\tau}{\tau_t}\right),$$

时间常数

$$\tau_t=\frac{\rho cV}{hA_s}=\frac{\rho cL_c}{h}, \qquad L_c=\frac{V}{A_s}.$$

$\tau$ 时刻的相对过余温度只取决于 $\tau/\tau_t$；时间常数越小，温度响应越快。当 $\tau=3\tau_t$ 时剩约 5%，$\tau=5\tau_t$ 时剩约 0.7%。同一物体形状，$\tau_t$ 与 $h$ 成反比：风冷时 $h$ 小，冷却慢。热电偶测温要减小时间常数应减小结点直径、提高 $h$、选用导热良好但热容小的材料；但 $h$ 大使 $Bi$ 增大，需检验集总假设。

适用条件：工程上一般要求 $Bi=h(V/A_s)/\lambda<0.1$，此时内部导热热阻相对表面对流热阻足够小，集总近似的误差可接受。此处特征长度取 $V/A_s$：厚度 $2\delta$ 的无限大平板 $L_c=\delta$，半径 $R$ 的圆柱 $L_c=R/2$，半径 $R$ 的球 $L_c=R/3$。需要注意，$Bi<0.1$ 并非“内部温差不超过外温差的 5%”：以平板准稳态为例，中心与表面的温差约是表面与流体温差的 $Bi$ 倍，$Bi=0.1$ 时约为 10%；判断精度时可用一维分析解校核。若 $Bi$ 不满足 0.1，不能用单温度；$0.1<Bi<10$ 或更大时须考虑内部导热，采用一维分析解或数值方法；$Bi$ 很大（$>100$）时表面温度几乎等于流体温度（第一类边界条件）。

### 一维平板、圆柱、球的分析解

以厚度 $2\delta$ 的无限大平板为例，初始均匀 $T_i$，两侧对流 $h$、流体 $T_\infty$，对称冷却。取 $x$ 从中心算起，定义无量纲过余温度 $\theta=(T-T_\infty)/(T_i-T_\infty)$，方程

$$\frac{\partial\theta}{\partial Fo}=\frac{\partial^2\theta}{\partial\xi^2},\qquad \xi=x/\delta,$$

初始 $\theta(\xi,0)=1$，中心对称 $\partial\theta/\partial\xi|_{0}=0$，边界 $-\partial\theta/\partial\xi|_{1}=Bi\,\theta(1,Fo)$（这里 $Bi=h\delta/\lambda$）。用分离变量法 $\theta=X(\xi)\Gamma(Fo)$ 得 $X''+\mu^2X=0$，$X=A\cos(\mu\xi)$（对称取余弦），边界条件化为超越方程

$$\mu\tan\mu=Bi,$$

$\mu_n$ 为一系列正根。解为

$$\theta(\xi,Fo)=\sum_{n=1}^{\infty}C_n\mathrm e^{-\mu_n^2Fo}\cos(\mu_n\xi),\qquad
C_n=\frac{2\sin\mu_n}{\mu_n+\sin\mu_n\cos\mu_n}.$$

当 $Fo$ 较大（工程上常取 $Fo>0.2$）时，级数中 $n\ge2$ 的项因 $\mu_n^2Fo$ 大而衰减殆尽，只剩第一项，即正规状况阶段：各处温度按同一指数规律衰减，比例由基波决定，物体内部相对温度分布形状固定；此时 $\ln\theta$ 对 $Fo$ 为直线，斜率 $-\mu_1^2$。无限长圆柱与球的解形式类似，特征方程分别为 $\mu J_1(\mu)/J_0(\mu)=Bi$（圆柱）和 $1-\mu\cot\mu=Bi$（球）；系数表与 Heisler 图用于查取中心温度、表面温度与平均温度。工程上还常把正规状况解写成 $\ln\theta=A-BFo$ 的直线形式，由查表或图确定 $A,B$，二者与 $\mu_1$ 及初始分布有关。

总换热量由能量守恒求得。物体内能变化等于累计换热量。对平板，若已知平均温度 $\bar\theta$，则

$$Q= \rho cV(T_i-\bar T)=\rho cV(T_i-T_\infty)(1-\bar\theta).$$

当 $Fo>0.2$ 时，$\bar\theta=B_1\mathrm e^{-\mu_1^2Fo}$。若 $Fo$ 很小，一维解需要取多项，手工不便；此时可用半无限大物体近似处理近表面区域，或直接用集总参数（若 $Bi$ 很小）。

### 半无限大物体

若物体在 $x$ 方向尺寸远大于热渗透深度，或所考察的时间很短，可把 $x\ge0$ 的半无限大区域作为模型。表面温度突然变为 $T_s$（第一类边界），初始 $T_i$，无内热源，常物性：

$$\frac{\partial^2T}{\partial x^2}=\frac1a\frac{\partial T}{\partial\tau},\qquad
T(x,0)=T_i,\quad T(0,\tau)=T_s,\quad T(\infty,\tau)=T_i.$$

解为

$$\frac{T(x,\tau)-T_s}{T_i-T_s}=\operatorname{erf}\left(\frac{x}{2\sqrt{a\tau}}\right),$$

热流密度

$$q''(0,\tau)=\frac{\lambda(T_s-T_i)}{\sqrt{\pi a\tau}}=\frac{T_s-T_i}{\sqrt{\pi\tau/(\lambda\rho c)}},$$

单位面积累计换热量 $Q''=2\lambda(T_s-T_i)\sqrt{\tau/(\pi a)}$。其中 $\operatorname{erf}(\eta)=\frac{2}{\sqrt\pi}\int_0^\eta \mathrm e^{-u^2}\mathrm du$，满足 $\operatorname{erf}(0)=0$、$\operatorname{erf}(\infty)=1$。由于 $\eta=x/(2\sqrt{a\tau})$，温度只依赖组合 $\eta$；$\eta\approx2$ 时 erf 已达约 0.995，所以热渗透深度可按 $x_p\approx4\sqrt{a\tau}$ 估计。热流随 $\tau^{-1/2}$ 衰减、表面温度梯度在开始时为无穷大，这是理想阶跃边界的数学结果，实际边界变化有有限速率。

第三类边界（表面对流 $h$、$T_\infty$）也有封闭解，涉及误差函数补函数，但不再只是 $\operatorname{erf}$，还需一个对流参数 $h\sqrt{a\tau}/\lambda$。工程上表面温度未知时，常用“对流边界下限”作近似校核，或查表。

### 周期性导热

当表面温度按周期 $\tau_p$ 简谐变化，如半无限大物体表面温度 $T_s=T_m+\Delta T\cos(2\pi\tau/\tau_p)$，长期后内部温度也为同周期简谐变化但振幅衰减、相位滞后：

$$T(x,\tau)=T_m+\Delta T\exp\left(-x\sqrt{\frac{\omega}{2a}}\right)
\cos\left(\omega\tau-x\sqrt{\frac{\omega}{2a}}\right),\qquad \omega=\frac{2\pi}{\tau_p}.$$

振幅按指数衰减，衰减常数 $\sqrt{\omega/(2a)}=\sqrt{\pi/(a\tau_p)}$；相位滞后 $\Delta\varphi=x\sqrt{\omega/(2a)}$。定义热渗透深度 $\delta_t=\sqrt{a\tau_p/\pi}$（振幅衰减到 $1/\mathrm e$ 的深度），它揭示了为何日周期温度波只影响土壤浅层（a 约为 $10^{-6}$ 数量级），年周期则影响数米深度。建筑外墙、地面温度、周期性热负荷都适用该模型。此时由于温度波未传到足够深处，可视为半无限大，不必要求物体几何上无限大。

## 关键推导与直觉

1. **集总参数法与时间常数。** 能量平衡 $\rho cV\mathrm d\theta/\mathrm d\tau=-hA_s\theta$ 是一阶线性常微分方程，解为指数衰减。关键是“传热能力 $hA_s$”与“蓄热能力 $\rho cV$”的比值：$hA_s/(\rho cV)=1/\tau_t$。量纲上 $1/\tau_t$ 是 $\mathrm{s^{-1}}$。若 $h$ 大、体积小、热容小，响应快；这与 $Bi$ 条件相互制约：$h$ 增大虽缩短时间常数，却增大 $Bi$，可能使内部温差不可忽略，此时集总解不再成立。
2. **$Fo>0.2$ 后只剩第一项。** 由 $\mathrm e^{-\mu_n^2Fo}$，因 $\mu_1<\mu_2<\dots$，$n\ge2$ 项衰减快得多；当 $Fo$ 足够大，高阶项的幅值相对基波可忽略。这意味着任何初始温度分布在经过足够时间后都会“忘掉”初始细节，只保留基波形状，温度按同一比例衰减，这就是正规状况阶段。由此 $\ln\theta$-$\tau$ 成直线，工程上常用该直线斜率与截距反推 $\mu_1$ 和初始幅值。
3. **渗透深度来自相似变量 $x/\sqrt{a\tau}$。** 方程中时间与长度的组合只有 $x^2/(a\tau)$，所以解必是 $x/(2\sqrt{a\tau})$ 的函数；这意味着热扰动传播距离随 $\sqrt{\tau}$ 增长，而不是线性增长，扩散的“慢”是其本质。加热时间增加 4 倍，渗透深度只增加 2 倍。这也是半无限大假设在短时间或大尺寸物体中成立的原因。

## 常见误区

- **误区：$Bi$ 与 $Nu$ 是同一个数，只是符号不同。** → 正解：两者都是 $hL/\lambda$ 的形式，但 $Bi$ 用固体导热系数，$Nu$ 用流体导热系数；前者判断固体内部温差能否忽略，后者衡量对流换热与流体导热的相对强弱。
- **误区：物体小、$Bi$ 就一定小，可以放心用集总参数法。** → 正解：$Bi$ 取决于特征长度 $L_c$、$h$、$\lambda$ 三者，不只是尺寸。$Bi<0.1$ 是常用判据，且 $L_c$ 必须按 $V/A_s$ 定义（平板取半厚、圆柱取 $R/2$、球取 $R/3$）。
- **误区：非稳态导热中只要 $Fo$ 小就应取级数所有项。** → 正解：$Fo>0.2$ 后只需第一项；$Fo$ 小（如 $<0.2$）时高阶项不可忽略，或者该阶段热扰动尚集中在表面，可用半无限大模型。
- **误区：半无限大物体表面热流与时间成正比。** → 正解：$q''\propto\tau^{-1/2}$，随时间衰减；累计换热量 $Q''\propto\sqrt{\tau}$。原因在于穿透深度不断向内部推进，传热的热阻不断增大。
- **误区：密度和比热只影响稳态吸热量，不影响瞬态。** → 正解：非稳态由 $a=\lambda/(\rho c)$ 与 $\rho c$ 共同决定；$Fo$ 中的 $a$ 和集总时间常数中的 $\rho c$ 都表明热容显著控制温度响应速度。

## 自查问题

1. 为什么 $Bi$ 是判断能否用集总参数法的依据？$Bi<0.1$ 的含义是什么？（见 transient-conduction#1）
2. 时间常数由哪些因素决定？如何减小热电偶的响应时间而不破坏集总假设？（见 transient-conduction#2）
3. 为什么 $Fo>0.2$ 后可只保留无穷级数的第一项？正规状况阶段有什么特征？（见 transient-conduction#3）
4. 半无限大物体的温度分布为什么是相似解？渗透深度如何随 $\tau$ 变化？（见 transient-conduction#4）
5. 日周期温度波为什么只影响表土浅层？衰减常数与哪些量有关？（见 transient-conduction#5）
