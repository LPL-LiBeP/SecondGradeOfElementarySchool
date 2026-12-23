---
id: ee/electromagnetic-fields/plane-waves
title: 平面电磁波与介质界面
subject: ee
course: 电磁场与电磁波
courseSlug: electromagnetic-fields
order: 5
difficulty: 4
prerequisites: [ee/electromagnetic-fields/time-varying-fields]
related: [physics/optics/polarization]
tags: [平面波, 极化, 反射, 折射, 趋肤深度]
---

# 平面电磁波与介质界面

## 定位

均匀平面波是麦克斯韦方程组在无源均匀介质中最简单的解，也是天线远场、波导局部场和光学传播的共同模型。本节点研究无损与有耗介质中的传播常数、波阻抗、极化和界面反射；工程上用于解释介质损耗、良导体屏蔽、减反结构、偏振与全反射器件。重点是写清“无限大、均匀、线性、各向同性”等适用条件。

## 知识清单

- 无损介质中的均匀平面波、亥姆霍兹方程、波速与波长
- 有耗介质中的复传播常数、复波阻抗
- 良导体近似、趋肤深度、表面电阻
- 线极化、圆极化、椭圆极化与旋向约定
- 正入射的反射系数、透射系数、功率反射率
- 斜入射、斯涅尔定律、TE/TM 波、布儒斯特角、全反射
- 阻抗匹配与工程应用

## 核心内容

### 无损介质中的均匀平面波

考察无源、无限大、均匀、线性、各向同性且无损的介质。均匀平面波指等相位面为平面，且在同一等相位面上 $\mathbf E$、$\mathbf H$ 的方向和大小都相同。取时间因子 $e^{j\omega t}$，沿 $+z$ 传播的波可写成
$$\mathbf E=\hat{\mathbf x}E_0e^{-j\beta z},\qquad
\mathbf H=\hat{\mathbf y}\frac{E_0}{\eta}e^{-j\beta z},$$
其中
$$\beta=\omega\sqrt{\mu\varepsilon},\qquad
v_p=\frac{\omega}{\beta}=\frac1{\sqrt{\mu\varepsilon}},\qquad
\eta=\sqrt{\frac{\mu}{\varepsilon}}.$$
实数 $\eta$ 是媒质的波阻抗，无损介质中 $\mathbf E$ 与 $\mathbf H$ 同相；$E/H=\eta$。$\mathbf E\perp\mathbf H\perp\hat{\mathbf z}$，且 $\mathbf E\times\mathbf H$ 指向传播方向。真空中 $c=1/\sqrt{\mu_0\varepsilon_0}\approx2.998\times10^8$ m/s，$\eta_0=\sqrt{\mu_0/\varepsilon_0}\approx376.7\ \Omega$。非磁性介质近似有 $\eta=\eta_0/\sqrt{\varepsilon_r}$，$v_p=c/\sqrt{\varepsilon_r}$，波长 $\lambda=2\pi/\beta=v_p/f$ 随介质变短。

若 $E_0$ 为实数，时域形式为
$$\mathbf E=\hat{\mathbf x}E_0\cos(\omega t-\beta z),\qquad
\mathbf H=\hat{\mathbf y}\frac{E_0}{\eta}\cos(\omega t-\beta z).$$
用峰值相量时，平均功率密度为
$$\mathbf S_{\rm av}=\hat{\mathbf z}\frac{E_0^2}{2\eta},$$
平均电场能量密度和磁场能量密度各为 $\frac14\varepsilon E_0^2$、$\frac14\mu H_0^2$，二者相等，总平均能量密度为 $\frac12\varepsilon E_0^2$。于是 $\mathbf S_{\rm av}=v_p w_{\rm av}$。相速度描述等相位面的移动，不一定是信号或能量的速度；在无色散的简单无损介质中群速度 $v_g=d\omega/d\beta$ 与 $v_p$ 相等，在波导和色散介质中两者可以不同。

### 有耗介质、良导体与趋肤深度

若介质有电导率 $\sigma$，在 $e^{j\omega t}$ 约定下定义复介电常数
$$\varepsilon_c=\varepsilon-\frac{j\sigma}{\omega},$$
亥姆霍兹方程中的传播常数为
$$\gamma=\alpha+j\beta=\sqrt{j\omega\mu(\sigma+j\omega\varepsilon)},\qquad
\eta_c=\sqrt{\frac{j\omega\mu}{\sigma+j\omega\varepsilon}}.$$
沿 $+z$ 传播的场为 $e^{-\gamma z}=e^{-\alpha z}e^{-j\beta z}$：$\alpha$ 是衰减常数（单位 Np/m），$\beta$ 是相位常数（rad/m），相速度为 $\omega/\beta$。

低损耗（$\sigma\ll\omega\varepsilon$）时，近似有
$$\alpha\approx\frac{\sigma}{2}\sqrt{\frac{\mu}{\varepsilon}},\qquad
\beta\approx\omega\sqrt{\mu\varepsilon},\qquad
\eta_c\approx\sqrt{\frac{\mu}{\varepsilon}}.$$
此时场近似同相，衰减缓慢。良导体（$\sigma\gg\omega\varepsilon$）时
$$\gamma\approx(1+j)\sqrt{\frac{\omega\mu\sigma}{2}},\qquad
\alpha\approx\beta\approx\sqrt{\frac{\omega\mu\sigma}{2}},$$
$$\delta=\frac1\alpha=\sqrt{\frac{2}{\omega\mu\sigma}},\qquad
\eta_c\approx\frac{1+j}{\sigma\delta}.$$
$\delta$ 称为趋肤深度：场振幅从表面向内衰减到 $1/e$ 的深度，功率密度则按 $e^{-2z/\delta}$ 衰减。铜在 1 MHz 时 $\delta\approx0.066$ mm。$\eta_c$ 有 $45^\circ$ 相角，说明良导体中 $\mathbf E$ 与 $\mathbf H$ 不再同相，$\mathbf H$ 滞后 $\mathbf E$ 约 $45^\circ$。工程上定义表面电阻 $R_s=1/(\sigma\delta)$；频率升高时 $\delta$ 减小、$R_s$ 增大，高频电流集中在表面，交流电阻升高。良介质与良导体的判据是 $\sigma/(\omega\varepsilon)$ 远小于或远大于 1，而不是只看 $\sigma$ 的绝对值。

### 平面波的极化

固定观察点 $z$，均匀平面波的一般横向电场为
$$E_x=E_{x0}\cos(\omega t+\varphi_x),\qquad
E_y=E_{y0}\cos(\omega t+\varphi_y).$$
令 $\Delta\varphi=\varphi_y-\varphi_x$。当 $\Delta\varphi=0$ 或 $\pi$ 时，电场矢量沿固定直线振动，称为线极化；当 $E_{x0}=E_{y0}$ 且 $\Delta\varphi=\pm\pi/2$ 时，矢量端点画圆，称为圆极化；其余情形一般为椭圆极化。圆极化可看成两个幅度相等、相位差 $90^\circ$ 的线极化波的叠加，椭圆极化则是两个正交分量幅度和相位都一般的叠加。线极化的方向可以是任意角度，不一定沿 $x$ 或 $y$。

旋向必须连同观察方向和相位约定一起说明。采用本文的 $e^{j\omega t}$ 约定、波沿 $+z$ 传播，若 $\Delta\varphi=+\pi/2$，固定 $z$ 处 $\mathbf E$ 从 $+x$ 向 $-y$ 旋转；在 $+z$ 端迎着来波观察（从 $+z$ 一侧看向原点）时为顺时针，从 $-z$ 端沿传播方向观察则相反。不同教材对“右旋／左旋”的观察方向约定可能相反，答题时应注明所采用的定义，不要只写“右旋”而省略约定。极化在工程上关系到天线对准：理想情况下圆极化天线接收线极化波约有 3 dB 的极化失配，正交线极化天线之间则接收不到理想信号；卫星通信常用圆极化，以减少接收天线姿态变化和 Faraday 旋转引起的失配。

### 正入射与阻抗匹配

设 $z<0$ 为介质 1，$z>0$ 为介质 2，波由介质 1 正入射。入射场为
$$\mathbf E_i=\hat{\mathbf x}E_ie^{-j\beta_1 z},\qquad
\mathbf H_i=\hat{\mathbf y}\frac{E_i}{\eta_1}e^{-j\beta_1 z},$$
反射波沿 $-z$、透射波沿 $+z$。由界面上切向 $\mathbf E$、切向 $\mathbf H$ 连续，得
$$\Gamma=\frac{\eta_2-\eta_1}{\eta_2+\eta_1},\qquad
\tau=1+\Gamma=\frac{2\eta_2}{\eta_2+\eta_1},$$
其中 $\Gamma$ 是反射电场与入射电场之比，$\tau$ 是透射电场与入射电场之比。功率反射率和透射率为
$$R=|\Gamma|^2,\qquad
T=\frac{4\eta_1\eta_2}{(\eta_1+\eta_2)^2}=1-R,$$
最后一个等式要求两边介质均无耗且为实数波阻抗。若介质 2 是理想导体，$\eta_2=0$，则 $\Gamma=-1$、$\tau=0$：切向电场被完全抵消，表面磁场为入射场的两倍，表面电流不为零。若 $\eta_2=\eta_1$，则 $\Gamma=0$，界面看起来“透明”，这正是阻抗匹配的思想。

例如空气向 $\varepsilon_r=4$、非磁性的无损介质正入射时，$\eta_2=\eta_0/2$，于是 $\Gamma=-1/3$、$\tau=2/3$、$R=1/9$、$T=8/9$，反射波电场与入射波反相；介质 1 中的驻波比 ${\rm VSWR}=(1+|\Gamma|)/(1-|\Gamma|)=2$。在介质表面镀一层厚度为四分之一设计波长的匹配层，取 $\eta_2=\sqrt{\eta_1\eta_3}$（两侧为介质 1、3），理论上可在该频率实现正入射零反射；这层结构是窄带的，偏离设计频率或入射角后反射会增大。工程上的减反膜、天线罩和阻抗变换器都利用这一“让波阻抗连续过渡”的思想。

### 斜入射、布儒斯特角与全反射

入射面由入射波矢与界面法线张成。相位沿界面必须匹配，因此对非磁性、无损介质有斯涅尔定律
$$n_1\sin\theta_i=n_2\sin\theta_t,\qquad n=\sqrt{\varepsilon_r},$$
其中 $\theta_i,\theta_t$ 从法线量起。更一般地，$k_1\sin\theta_i=k_2\sin\theta_t$，$k=\omega\sqrt{\mu\varepsilon}$。按电场相对入射面的方向，分 TE（电场垂直于入射面，也称 s 偏振）和 TM（电场平行于入射面，也称 p 偏振）。由切向 $\mathbf E$、切向 $\mathbf H$ 连续，用波阻抗表示反射系数为
$$\Gamma_{\perp}=\frac{\eta_2\cos\theta_i-\eta_1\cos\theta_t}{\eta_2\cos\theta_i+\eta_1\cos\theta_t},$$
$$\Gamma_{\parallel}=\frac{\eta_2\cos\theta_t-\eta_1\cos\theta_i}{\eta_2\cos\theta_t+\eta_1\cos\theta_i}.$$
这里 $\Gamma_\parallel$ 按界面切向电场定义；若教材对 p 偏振的反射波单位矢量取相反方向，其符号会相反，但功率反射率和布儒斯特条件不变。无耗时 $R=|\Gamma|^2$，两侧总功率满足 $T=1-R$（注意斜入射时透射光束截面变化，能量守恒仍成立）。

对非磁性（$\mu_1=\mu_2$）、无损介质，TM 波在
$$\theta_B=\arctan\frac{n_2}{n_1}$$
时 $\Gamma_\parallel=0$，这个角称为布儒斯特角。此时 TM 反射波消失，反射光只含 TE 分量；若入射光非偏振，反射光变成部分偏振乃至全偏振。TE 波在实数入射角下不存在这样的布儒斯特角（除 $n_1=n_2$ 的平凡情形）。因此“布儒斯特角下没有反射”只对特定偏振成立，不能误认为所有入射波都无反射。

若波从光密介质射向光疏介质（$n_1>n_2$），当
$$\sin\theta_c=\frac{n_2}{n_1}$$
时 $\theta_t=90^\circ$，这是临界角；当 $\theta_i>\theta_c$ 时发生全反射，$|\Gamma|=1$，没有沿法向传播的实波矢。此时第二介质中仍有沿界面传播、沿法向指数衰减的倏逝场，只是没有平均法向能流；全反射并非“第二介质完全没有场”。光纤导光和介质波导正是利用这一机制，全反射条件还要求两侧介质无耗，否则能量会逐渐被吸收。

### 工程含义

界面反射的本质是波阻抗失配，而不仅是“介电常数不同”：高介电常数介质的 $\eta$ 较低，与空气的失配通常更大，反射更强。减反和透波设计要在工作频率上通过层厚、折射率和层数实现阻抗过渡，带宽受层厚和材料色散限制。良导体对电磁波既有表面反射又有内部衰减，屏蔽效能由反射与吸收两部分组成；高频屏蔽不能只用体电导率估算，必须考虑趋肤深度。极化则决定了接收天线的对准方式和抗旋转能力，圆极化与线极化之间的失配是链路预算中的固定损耗项。

## 关键推导与直觉

1. **为什么平面波中 $\mathbf E$、$\mathbf H$、$\mathbf k$ 两两垂直，且 $E/H=\eta$**：把沿 $+z$ 变化的平面波代入 $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$ 和 $\nabla\times\mathbf H=\partial\mathbf D/\partial t$，旋度运算变成乘 $-j\beta$，两式联立给出 $\mathbf H=\hat{\mathbf k}\times\mathbf E/\eta$，并得到 $\beta^2=\omega^2\mu\varepsilon$。无损介质中 $\eta$ 为实数，故 $\mathbf E$ 与 $\mathbf H$ 同相，二者能量各占一半；$\mathbf E\times\mathbf H$ 指向能量流动方向。
2. **正入射为何是 $\Gamma=(\eta_2-\eta_1)/(\eta_2+\eta_1)$**：反射波沿 $-z$ 传播，其 $\mathbf H$ 相对 $\mathbf E$ 的方向与入射波相反，因此界面处切向 $\mathbf H$ 的连续性给出一个负号。正是这个负号产生了“$\eta_2<\eta_1$ 时电场反相反射”的结果。若两侧波阻抗相等，$\Gamma=0$，有限厚度的界面在电磁上“看不见”。
3. **全反射的场图像**：当 $\theta_i>\theta_c$ 时，斯涅尔定律要求 $\sin\theta_t>1$，$\cos\theta_t$ 变成负虚数，法向波矢为纯虚数，于是第二介质中的场按 $e^{-\kappa z}$ 衰减而不是传播。能量不穿过界面，故 $|\Gamma|=1$；但界面附近的倏逝场可以储存能量，也能在薄间隙存在时发生受抑全反射。

## 常见误区

- 无损介质中 $\mathbf E/\mathbf H$ 总等于 $377\ \Omega$ → 正解：$\eta=\sqrt{\mu/\varepsilon}$；$377\ \Omega$ 是真空值。非磁性介质中 $\eta=\eta_0/\sqrt{\varepsilon_r}$，波长也相应缩短。
- 有耗介质中 $\mathbf E$ 与 $\mathbf H$ 一定同相（或一定相差 $90^\circ$）→ 正解：$\eta_c$ 一般为复数；良导体中相角为 $45^\circ$，低损耗介质中近似同相，不能用一个固定相位差概括。
- 趋肤深度是场功率衰减到 $1/e$ 的深度 → 正解：$\delta$ 是场振幅衰减到 $1/e$ 的深度；功率密度按平方衰减，在 $z=\delta$ 处为表面的 $e^{-2}$。
- 布儒斯特角下任何偏振的反射都为零 → 正解：对非磁性无损介质，只有 TM（平行偏振）波在 $\theta_B=\arctan(n_2/n_1)$ 时反射为零；TE 波仍会反射。
- 全反射时第二介质中完全没有电场 → 正解：第二介质中存在沿法向指数衰减的倏逝场，只是没有平均法向能流；若把第三种介质靠近到倏逝场范围内，还可能发生能量耦合。

## 自查问题

1. 由麦克斯韦方程说明均匀平面波为何有 $\mathbf E\perp\mathbf H\perp\hat{\mathbf k}$，以及无损介质中 $\mathbf E$、$\mathbf H$ 的相位关系；平均能流如何由 $E_0$ 和 $\eta$ 表示？（对应本节点习题 1）
2. 非磁性无损介质中 $\varepsilon_r=4$、$E_0=10$ V/m、$f=100$ MHz 的平面波，如何求 $\eta$、$\beta$、$\lambda$、$H_0$ 和平均能流密度？（对应本节点习题 2）
3. 给定 $E_x$、$E_y$ 的两个相量分量，如何判断线极化、圆极化和椭圆极化？旋向还需要补充什么观察方向和相位约定？圆极化与线极化天线之间的失配约多少？（对应本节点习题 3）
4. 空气向 $\varepsilon_r=4$ 的无损非磁性介质正入射时，$\Gamma$、$\tau$、$R$、$T$ 和驻波比各是多少？为什么 $\Gamma<0$？（对应本节点习题 4）
5. 非磁性无损介质的布儒斯特角和全反射临界角分别由什么条件决定？全反射时第二介质中的场是什么样子？（对应本节点习题 5）
