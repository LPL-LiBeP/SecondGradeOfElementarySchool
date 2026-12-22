---
id: physics/advanced-quantum-mechanics/path-integral
title: 路径积分
subject: physics
course: 高等量子力学
courseSlug: advanced-quantum-mechanics
order: 2
difficulty: 4
prerequisites: [physics/quantum-mechanics/wave-function]
related: []
tags: [路径积分, 传播子, 作用量, 半经典近似]
---

# 路径积分

## 定位

路径积分是量子力学的第三种等价表述：它把传播子写成对“所有路径”的泛函积分，每条路径以 $e^{iS/\hbar}$ 贡献相位。它把薛定谔方程、最小作用量原理和统计物理的配分函数统一起来，也是半经典近似、瞬子隧穿、量子场论中泛函积分与 Feynman 图的直接入口。

## 知识清单

- 传播子与时间切片构造
- 路径积分的定义与测度问题
- 自由粒子传播子的高斯计算
- 欧氏转动与统计力学类比
- 定态/虚时传播子与基态能量
- 稳相近似、鞍点与 van Vleck 行列式
- 半经典传播子、Maslov 相位与焦散
- 拓扑项、Aharonov–Bohm 效应与路径绕数
- 源的引入与通往量子场论的接口

## 核心内容

### 1. 传播子与时间切片

一维粒子的传播子是

$$
K(x_f,t_f;x_i,t_i)=\langle x_f|e^{-iH(t_f-t_i)/\hbar}|x_i\rangle,\qquad t_f>t_i.
$$

把时间区间等分为 $N$ 段 $\varepsilon=(t_f-t_i)/N$，在每一时刻插入坐标完备关系，得到

$$
K=\lim_{N\to\infty}\int\prod_{k=1}^{N-1}dx_k\prod_{j=0}^{N-1}
\langle x_{j+1}|e^{-i\varepsilon H/\hbar}|x_j\rangle .
$$

对短时段用 Trotter 乘积并插入动量完备关系，$\langle x_{j+1}|e^{-i\varepsilon H/\hbar}|x_j\rangle$ 在高斯积分后正比于 $\exp\{i\varepsilon L/\hbar\}$，于是

$$
K(x_f,t_f;x_i,t_i)=\int\mathcal D x\;
\exp\!\left(\frac{i}{\hbar}\int_{t_i}^{t_f}dt\,L(x,\dot x)\right),
\qquad L=\frac12m\dot x^2-V(x).
$$

这里的“积分”是时间切片定义的重整化极限，不是普通测度：每条路径的权重为 $e^{iS/\hbar}$，归一化随切片方式固定；典型路径并不光滑，而是 Hölder 指数约 $1/2$ 的连续折线。对 $t_f<t_i$ 传播子由解析延拓定义，且 $K(x_f,t_f;x_i,t_i)^*=K(x_i,t_i;x_f,t_f)$。传播子满足薛定谔方程、初值条件 $\lim_{t\to0^+}K=\delta(x_f-x_i)$ 以及合成律

$$
K(x_f,t_f;x_i,t_i)=\int dx\,K(x_f,t_f;x,t)K(x,t;x_i,t_i).
$$

把传播子在能量本征基中展开得 $K=\sum_n\phi_n(x_f)\phi_n^*(x_i)e^{-iE_nt/\hbar}$，这是路径积分与谱分解的联系。

### 2. 自由粒子与高斯积分

自由粒子 $L=\frac12m\dot x^2$。路径积分的被积函数是作用量的指数，而作用量是路径的二次泛函；对高斯泛函积分，鞍点附近的涨落给出与路径无关的行列式因子。结果是精确的：

$$
K_0(x_f,t;x_i,0)=\left(\frac{m}{2\pi i\hbar t}\right)^{1/2}
\exp\left[\frac{im(x_f-x_i)^2}{2\hbar t}\right]
=\left(\frac{m}{2\pi i\hbar t}\right)^{1/2}e^{iS_{\rm cl}/\hbar}.
$$

其中 $S_{\rm cl}=\frac12m\frac{(x_f-x_i)^2}{t}$ 正是经典自由粒子的作用量。高斯积分 $\int_{-\infty}^{\infty}e^{iax^2}dx=\sqrt{i\pi/a}$ 给出 $e^{i\pi/4}$ 的相位；若对每个时间片做同样的高斯积分并整理归一化，便得到上式。对一般二次型作用量（自由粒子、谐振子）高斯积分都是精确的；对非线性势才需要微扰或半经典展开。

### 3. 欧氏转动与配分函数

把时间作 Wick 转动 $t=-i\tau$（$\tau$ 为实），$e^{iS/\hbar}\to e^{-S_E/\hbar}$，其中

$$
S_E=\int d\tau\left[\frac12m\left(\frac{dx}{d\tau}\right)^2+V(x)\right].
$$

于是传播子变成 $\langle x_f|e^{-H\tau/\hbar}|x_i\rangle=\int\mathcal D x\,e^{-S_E/\hbar}$。欧氏路径积分的权重是正实数（对实作用量），形式上和统计力学的 Boltzmann 权重一致。取 $x_f=x_i=x$ 并对 $x$ 积分，得

$$
Z(\beta)=\mathrm{Tr}\,e^{-\beta H}=\int dx\,K_E(x,\hbar\beta;x,0),
$$

即配分函数是在虚时间方向周期为 $\hbar\beta$、空间方向周期的路径积分。$T=0$（$\beta\to\infty$）时 $Z\sim e^{-\beta E_0}$，传播子按 $\exp[-(E_0-E_{\rm in})\tau/\hbar]$ 衰减，可提取基态能量与基态波函数。这个对应使路径积分成为有限温度场论、格点场论与量子统计的基础；实时动力学则对应 Minkowski 路径积分，非平衡问题需 Keldysh 闭合时间轮廓。

### 4. 稳相近似与 van Vleck 行列式

$\hbar\to0$ 时 $e^{iS/\hbar}$ 的相位迅速振荡，除满足 $\delta S=0$ 的经典路径外，各路径的贡献相互抵消。设端点固定，在经典路径 $x_{\rm cl}$ 附近展开

$$
S[x_{\rm cl}+\eta]=S_{\rm cl}+\frac12\int\!\!\int\eta(t)\,
\frac{\delta^2S}{\delta x(t)\delta x(t')}\,\eta(t')\,dt\,dt'+O(\eta^3),
$$

一次项因经典方程为零。余下的高斯积分给出涨落行列式的平方根。在 $d$ 维中，半经典传播子为

$$
K_{\rm sc}(x_f,t_f;x_i,t_i)\simeq
\left(\frac{1}{2\pi i\hbar}\right)^{d/2}
\left|\det\left(-\frac{\partial^2S_{\rm cl}}{\partial x_i\partial x_f}\right)\right|^{1/2}
e^{iS_{\rm cl}/\hbar-i\pi\nu/2}.
$$

$d=1$ 时 $\partial^2S_{\rm cl}/\partial x_f\partial x_i=-m/t$（自由粒子），正好还原 $K_0$。$\nu$ 是 Maslov 指数：经典轨道经过共轭点（焦散）时行列式变号，每一处带来 $-i$ 相位。这个相位修正虽小，却是半经典波函数在折射、聚焦处保持正确相位的关键。稳相法还告诉我们：若有多条经典路径连接同一对端点，它们的相位 $e^{iS_{\rm cl}/\hbar}$ 相互干涉，这正是干涉与隧穿的统一图像（隧穿对应虚时间作用量的鞍点）。

### 5. 源、关联函数与量子场论接口

引入外源 $J(t)$：

$$
Z[J]=\int\mathcal D x\;\exp\left\{\frac{i}{\hbar}\left(S[x]+\int dt\,J(t)x(t)\right)\right\}.
$$

对 $J$ 求泛函导数把插入 $x(t)$ 的算符带入积分：

$$
\langle x(t_1)\cdots x(t_n)\rangle
=\left(\frac{\hbar}{i}\right)^n
\frac{1}{Z[0]}\frac{\delta^n Z[J]}{\delta J(t_1)\cdots\delta J(t_n)}\Bigg|_{J=0}.
$$

自由理论是高斯型的，$Z_0[J]=Z_0[0]\exp[-\frac{1}{2\hbar}\int J(t)\Delta_F(t-t')J(t')]$，两点函数正是时间排序的 Feynman 传播子；四阶及更高阶关联函数按 Wick 定理写成所有成对收缩之和。把坐标 $x(t)$ 换成场 $\phi(x^\mu)$，作用量换成四维场论作用量，就得到量子场论的路径积分；连通图由 $W=-i\hbar\ln Z$ 生成，单粒子不可约顶点由 Legendre 变换后的有效作用量生成（见量子场论“路径积分与生成泛函”节点）。

### 6. 拓扑项与 Aharonov–Bohm

路径相位不仅依赖作用量的局部表达式，还可能依赖路径的拓扑类。考虑半径为 $R$ 的环上、环中心穿过磁通 $\Phi$ 的带电粒子。选取无奇异性的规范势，角变量 $\theta$ 的拉氏量为

$$
L=\frac12mR^2\dot\theta^2+\frac{q\Phi}{2\pi}\dot\theta .
$$

第二项是总时间导数，经典运动方程不变，但在路径积分中它沿路径积分只依赖绕数 $n\in\mathbb Z$：

$$
\frac{q\Phi}{2\pi}\oint d\theta=q\Phi n .
$$

不同绕数的路径获得相对相位 $e^{iq\Phi n/\hbar}$，从而产生干涉。这里出现的是全场规范不变量 $\Phi$，而不是被限制在任何局部区域的势；粒子从未进入磁场区域，依然感受到它。把总相位吸收到边界条件中，可得角动量正则量子化 $p_\theta=n\hbar$、能谱

$$
E_n=\frac{\hbar^2}{2mR^2}\left(n-\frac{q\Phi}{2\pi\hbar}\right)^2
=\frac{\hbar^2}{2mR^2}\left(n-\frac{\Phi}{\Phi_0}\right)^2,\qquad \Phi_0=\frac{h}{q},
$$

这与 $E_n$ 随 $\Phi$ 周期为 $\Phi_0$ 的 AB 效应一致。更一般地，量子场论中的 $\theta$ 项、瞬子与 Berry 相位都是“作用量为总导数但在非单连通构型空间或拓扑非平凡扇区中不可忽略”的例子。

## 关键推导与直觉

### 从时间切片到“路径求和”

从 $K=\langle x_f|e^{-iHt/\hbar}|x_i\rangle$ 出发，把时间切成 $N$ 段并用完备关系插入 $N-1$ 个坐标。每段短时演化中，动能部分在动量表象是相位 $e^{-i\varepsilon p^2/(2m\hbar)}$，势能是相位 $e^{-i\varepsilon V/\hbar}$。对动量积分做高斯积分给出 $\sqrt{m/(2\pi i\hbar\varepsilon)}\,e^{im(x_{j+1}-x_j)^2/(2\hbar\varepsilon)}$，把各段的乘起来，指数上的总和就是离散化的作用量 $\sum\varepsilon L$。取极限即得连续路径积分。关键点有三：① 每一时刻都插入完备性，等价于对路径“求和”；② 高斯归一化因子随 $N$ 发散但乘积有限；③ $\hbar\to0$ 时相位振荡导致只有 $\delta S=0$ 的路径附近有相干贡献。

### 自由粒子的路径积分为什么精确

作用量是路径的二次型，$S[x_{\rm cl}+\eta]=S_{\rm cl}+\frac12\int\eta\,\delta^2S\,\eta$ 且一次项为零。设 $x_{\rm cl}(t)=x_i+\frac{t}{T}(x_f-x_i)$，则 $S_{\rm cl}=m(x_f-x_i)^2/(2T)$。涨落 $\eta$ 满足两端为零的边界条件；其高斯积分与端点无关，只是一个与 $T$ 有关的常数。归一化由 $T\to0$ 时的 $\delta(x_f-x_i)$ 条件确定，最后必须得到 $K_0=(m/(2\pi i\hbar T))^{1/2}e^{iS_{\rm cl}/\hbar}$。这也说明“量子路径求和”中真正有物理意义的是相对于经典路径的相位差与涨落行列式，而非某个具体的路径形状。

### 为什么 $T=0$ 的虚时路径积分给出基态

$\langle x_f|e^{-H\tau/\hbar}|x_i\rangle=\sum_n\phi_n(x_f)\phi_n^*(x_i)e^{-E_n\tau/\hbar}$。$\tau\to\infty$ 时最低的 $E_0$ 项指数上衰减最慢，其余项相对被压低；取初始、末态相同并对 $x$ 积分，得 $e^{-E_0\tau/\hbar}\sum_n|\phi_n(x)|^2$ 乘以同样因子，因此 $\ln K_E\sim -E_0\tau/\hbar$。量子力学中“基态”在路径积分里就是虚时间无穷远处的鞍点/边界条件，这也是格点计算用大虚时间投影提取基态的原理。

## 常见误区

- 误区：路径积分就是“每条路径等概率相加”，像经典随机游走。 → 正解：权重是相位 $e^{iS/\hbar}$，是相干叠加，不是正概率；只有欧氏转动后才是正权重的“求和”。
- 误区：路径积分只对自由粒子成立，势能项无法处理。 → 正解：$e^{-i\int Vdt/\hbar}$ 可直接作为势能权重乘进去；对一般势只是不能精确求积，可用微扰、半经典或数值方法。
- 误区：路径积分中的路径与经典轨迹一样光滑。 → 正解：典型的量子路径是处处不可微的连续路径（Hölder 指数约 $1/2$）；测度不是通常的 Lebesgue 测度，需要时间切片或其它正规化定义。
- 误区：$e^{iS/\hbar}$ 中的 $S$ 取在“真实路径”上。 → 正解：路径积分对所有路径求和；只有 $\hbar\to0$ 时驻相条件才把贡献集中在 $\delta S=0$ 的经典解上。
- 误区：总导数项对路径积分没有影响。 → 正解：只有在单连通运动空间且绕数固定时才是平凡相位；在环、磁通、瞬子等构型中，总导数项给出依赖绕数的拓扑相位（如 AB 效应）。
- 误区：欧氏路径积分与实时路径积分可以不加区分地互换。 → 正解：二者由 Wick 转动解析联系，收敛性、极点与阈值结构不同；有限温度实时动力学需要 Keldysh 等实时形式，不能只靠欧氏结果直接读出。

## 自查问题

1. 从时间切片出发，说明路径积分中 $e^{iS/\hbar}$ 和高斯归一化因子各自从哪里来。
2. 写出自由粒子传播子，并解释它与经典作用量的关系；为什么它是精确的？
3. 欧氏转动如何把量子传播子与统计配分函数联系起来？如何从大虚时间极限提取基态能量？
4. 半经典传播子中 van Vleck 行列式与 Maslov 相位各起什么作用？
5. 环上带电粒子与磁通耦合时，作用量中的 $\dot\theta$ 项为什么不能被随意丢弃？它如何改变能谱？

（答案与解析见对应习题：`physics/advanced-quantum-mechanics/path-integral#1` 等。）
