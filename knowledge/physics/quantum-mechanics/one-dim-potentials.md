---
id: physics/quantum-mechanics/one-dim-potentials
title: 一维势问题
subject: physics
course: 量子力学
courseSlug: quantum-mechanics
order: 3
difficulty: 3
prerequisites: [physics/quantum-mechanics/wave-function]
related: []
tags: [无限深势阱, 谐振子, 势垒穿透, 束缚态]
---

# 一维势问题

## 定位

一维定态问题是量子力学中最基本、最可解的模型集合：无限深势阱展示能量量子化与零点能，有限深势阱展示束缚态与连续谱的过渡，简谐振子给出等间距能谱与升降算符方法，势垒穿透揭示量子隧穿。它们既是方法论训练场，也是后续近似方法与三维问题的参照。

## 知识清单

- 一维定态问题的一般步骤与匹配条件
- 无限深方势阱：能级、波函数与零点能
- 有限深方势阱与束缚态
- 简谐振子：升降算符、能级与波函数
- 势垒穿透与透射系数
- δ 势阱与 δ 势垒（补充模型）
- 束缚态与散射态的边界条件

## 核心内容

### 1. 一维定态问题的一般方法

定态方程为

$$
-\frac{\hbar^2}{2m}\frac{d^2\phi}{dx^2}+V(x)\phi=E\phi.
$$

在 $V$ 分段常数的区域，通解是 $e^{\pm ikx}$（$E>V$）或 $e^{\pm\kappa x}$（$E<V$），其中

$$
k=\frac{\sqrt{2m(E-V)}}{\hbar},\qquad
\kappa=\frac{\sqrt{2m(V-E)}}{\hbar}.
$$

匹配条件：在势能有限的间断点，$\phi$ 与 $\phi'$ 都连续；在势能无穷大的跃变处，$\phi=0$，而 $\phi'$ 可以不连续。束缚态要求 $\phi(\pm\infty)=0$ 且 $E$ 离散；散射态 $E$ 连续，在无穷远是入射波与出射波的叠加。若 $V(-x)=V(x)$，本征函数可取确定宇称，这能大幅简化匹配条件。

### 2. 无限深方势阱

取势阱 $V=0$（$0<x<L$），$V=\infty$（其他区域）。边界条件 $\phi(0)=\phi(L)=0$。方程的解为

$$
\phi_n(x)=\sqrt{\frac2L}\sin\frac{n\pi x}{L},\qquad
E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},\qquad n=1,2,\dots
$$

每个能级非简并，$\phi_n$ 有 $n-1$ 个内部节点。基态能量 $E_1>0$，称为零点能，来自束缚与不确定性：阱宽 $L$ 限制粒子位置，使动量不确定度至少 $\sim\hbar/L$，动能不能为零。若 $L\to\infty$，能级间隔趋于零，回到经典连续谱；若 $L\to0$，零点能发散，说明无限深势阱是理想化模型。

### 3. 有限深方势阱

取宽 $2a$、深 $V_0$ 的对称势阱。束缚态满足 $0<E<V_0$。阱内 $\phi$ 为正弦/余弦，阱外为指数衰减 $e^{-\kappa|x|}$。由宇称分两支，匹配得超越方程：

$$
k\tan(ka)=\kappa\quad(\text{偶}),\qquad
-k\cot(ka)=\kappa\quad(\text{奇}),
$$

其中 $k=\sqrt{2mE}/\hbar$、$\kappa=\sqrt{2m(V_0-E)}/\hbar$。一维对称势阱至少存在一个束缚态（偶宇称）。束缚态数目有限，量级由 $\sqrt{2mV_0}a/\hbar$ 决定；势阱越浅、越窄，束缚态越少，唯一束缚态越接近阱顶，波函数向阱外延展越远。与无限深势阱不同，能级不随 $n^2$ 精确增长。

### 4. 简谐振子

势能 $V=\frac12m\omega^2x^2$。定义升降算符

$$
\hat a=\sqrt{\frac{m\omega}{2\hbar}}\left(\hat x+\frac{i}{m\omega}\hat p\right),
\qquad
[\hat a,\hat a^\dagger]=1,
$$

则 $\hat H=\hbar\omega\left(\hat a^\dagger\hat a+\frac12\right)$。利用 $\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2$ 可直接验证。能级为

$$
E_n=\left(n+\frac12\right)\hbar\omega,\qquad n=0,1,2,\dots
$$

能级等间距、相邻间隔 $\hbar\omega$，零点能为 $\frac12\hbar\omega$。基态 $\phi_0(x)\propto e^{-m\omega x^2/(2\hbar)}$，激发态为 Hermite 多项式乘高斯。经典谐振子概率在转折点附近最大，而量子基态概率在中心最大，体现两种描述的差异。

### 5. 势垒穿透

矩形势垒高 $V_0$、宽 $a$，入射粒子能量 $0<E<V_0$。在三个区域写出解并匹配，得透射系数

$$
T\approx\frac{16E(V_0-E)}{V_0^2}e^{-2\kappa a},
\qquad \kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}.
$$

主导因子是指数 $e^{-2\kappa a}$：势垒越宽、越高（或粒子越重），透射越弱；但 $T>0$，即使 $E<V_0$ 也能穿透。隧穿过程能量守恒，入射与透射粒子具有相同的 $E$，并不违反能量守恒；它解释 α 衰变、扫描隧道显微镜与部分化学反应。$E>V_0$ 时仍存在反射，且在势垒宽度满足共振条件时 $T=1$，这是波动性的干涉效应。

## 关键推导与直觉

### 为什么势阱中会出现零点能

无限深势阱中若 $E=0$，方程化为 $\phi''=0$，通解 $\phi=Ax+B$。边界条件 $\phi(0)=\phi(L)=0$ 迫使 $A=B=0$，即 $\phi\equiv0$，无法归一化，故 $E=0$ 不是允许态。最低允许解为 $n=1$。从不确定性看，粒子被限制在宽度 $L$ 内，$\Delta p\gtrsim\hbar/L$，于是 $E\gtrsim\hbar^2/(2mL^2)$，与 $n=1$ 的量级一致；阱越窄，零点能越高。

### 为什么谐振子能级等间距

由 $[\hat H,\hat a^\dagger]=\hbar\omega\hat a^\dagger$、$[\hat H,\hat a]=\hbar\omega\hat a$，$\hat a^\dagger$ 把能量升高 $\hbar\omega$，$\hat a$ 降低。而 $\hat H$ 有下界（$\hat a^\dagger\hat a$ 的本征值非负），所以必须存在被 $\hat a$ 湮灭的最低态：$\hat a|0\rangle=0$，对应 $E_0=\frac12\hbar\omega$。由基态反复作用 $\hat a^\dagger$ 得到 $E_n=(n+\frac12)\hbar\omega$。能谱等间距是系统具有二次型势（频率不依赖能量）的结果，也与经典振子频率相同。

## 常见误区

- 误区：无限深势阱中粒子能量可以为零。 → 正解：那会使波函数恒为零，无法满足归一化；最低允许能量 $E_1>0$。
- 误区：无限深势阱边界处波函数导数也连续。 → 正解：边界处势能无穷大跃变，$\phi=0$，但 $\phi'$ 不需要连续。
- 误区：$E<V_0$ 时粒子不能进入势垒或穿不过去。 → 正解：势垒内波函数指数衰减但不为零，$T>0$；这是量子隧穿。
- 误区：谐振子基态能量为零。 → 正解：基态能量为 $\frac12\hbar\omega$，来自坐标与动量的不对易性。
- 误区：有限深势阱的束缚态数可以无限多。 → 正解：束缚态数有限；势阱越浅、越窄，束缚态越少。

## 自查问题

1. 推导无限深势阱的能级，并解释零点能的来源。
2. 有限深势阱的边界匹配条件与无限深势阱有何不同？
3. 用升降算符说明谐振子能谱为何等间距。
4. 写出矩形势垒的透射系数，并指出主导的指数依赖。
5. 束缚态与散射态的边界条件各是什么？

（答案与解析见对应习题：`physics/quantum-mechanics/one-dim-potentials#1` 等。）
