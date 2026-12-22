---
id: physics/mathematical-physics-methods/integral-transforms
title: 积分变换法
subject: physics
course: 数学物理方法
courseSlug: mathematical-physics-methods
order: 5
difficulty: 4
prerequisites: [physics/mathematical-physics-methods/odes-pdes]
related: []
tags: [Fourier变换, Laplace变换, 卷积定理, 初值问题]
---

# 积分变换法

## 定位

积分变换把函数从一个变量空间映到另一个变量空间（频率、复频率、动量），使微分运算变成乘代数因子、卷积变成乘法，从而把常微分方程或偏微分方程化为代数方程。Fourier 变换适合定义在全实轴、平移不变的问题；Laplace 变换只对 $t\ge0$ 定义，天然处理初值问题和因果系统，并且能通过围道反演处理极点与支割线。本节点总结两种变换的定义、性质、反演和典型应用，并指出与 Green 函数、本征展开的关系。

## 知识清单

- Fourier 级数到 Fourier 变换的极限；常见约定与 Parseval 定理
- Fourier 变换的性质：平移、微分、卷积、高斯函数、分布
- Fourier 反演、不确定性原理、能量谱
- 用 Fourier 变换解常系数线性 ODE 与 PDE（热方程、波动、Laplace/Poisson）
- Laplace 变换定义、收敛域、基本变换表与性质
- 卷积定理、初值定理、终值定理
- Laplace 反演：Bromwich 积分、留数、卷积
- 用 Laplace 变换解 ODE 初值问题与带时间导数的 PDE（半无限区域）
- 传递函数、冲激响应、因果性；其他积分变换（Z、Mellin、Hankel）的适用场景

## 核心内容

### 1. Fourier 变换：定义、约定与基本性质

对 $f\in L^1(\mathbb R)$（或按分布理解），取约定

$$
\hat f(k)=\int_{-\infty}^{\infty}f(x)\,e^{-ikx}\,dx,\qquad
f(x)=\frac{1}{2\pi}\int_{-\infty}^{\infty}\hat f(k)\,e^{ikx}\,dk.
$$

约定不唯一：有的书把 $1/\sqrt{2\pi}$ 分到正反变换、有的用 $e^{-2\pi ikx}$；做具体问题和查表时必须先固定约定，否则 $2\pi$ 因子和 $\delta$ 的系数会错。在分布意义下，$\int e^{ikx}dx=2\pi\delta(k)$，$\int e^{ikx}dk=2\pi\delta(x)$。基本性质：平移 $f(x-a)\leftrightarrow e^{-ika}\hat f(k)$；微分 $f'(x)\leftrightarrow ik\hat f(k)$（在分布意义下成立，边界项在 $L^1$ 导数情形下需 $f\to0$）；尺度 $f(ax)\leftrightarrow \hat f(k/a)/|a|$；乘积 $fg\leftrightarrow\frac{1}{2\pi}\hat f*\hat g$；卷积 $(f*g)(x)=\int f(x-y)g(y)dy\leftrightarrow \hat f(k)\hat g(k)$。Parseval/Plancherel：$\int|f|^2dx=\frac{1}{2\pi}\int|\hat f|^2dk$（按本约定），或一般 $\int f g^*dx=\frac{1}{2\pi}\int\hat f\hat g^*dk$。若 $f$ 为实函数，则 $\hat f(-k)=\hat f(k)^*$。

高斯是最常用例子：$\int e^{-ax^2-ikx}dx=\sqrt{\pi/a}\,e^{-k^2/(4a)}$（$a>0$），所以 $e^{-x^2}$ 的 Fourier 变换仍是高斯。这也是"热核"和不确定性原理的原型：$f$ 在空间窄（$a$ 大）则频谱宽；一般 $\Delta x\,\Delta k\ge\frac12$。分布例子：$\mathcal F[1]=2\pi\delta(k)$，$\mathcal F[\theta(x)]=\pi\delta(k)+\operatorname{PV}\frac{1}{ik}$，$\mathcal F[\operatorname{sgn}x]=2/(ik)$，$\mathcal F[1/x]=-i\pi\operatorname{sgn}k$（主值）。三维 Coulomb 势 $\mathcal F[1/r]=4\pi/k^2$，对应静电场的高斯定律；$\mathcal F[\nabla]=i\mathbf k$ 把散度变成代数乘积。

### 2. Fourier 变换解 PDE 与 Green 函数

对常系数线性算子 $P(\partial_x)$，方程 $P(\partial_x)u=f$ 在变换后为 $P(ik)\hat u=\hat f$，所以 $\hat u=\hat f/P(ik)$，需要指定边界/辐射条件来选择解。对热方程 $u_t=D u_{xx}$，$x\in\mathbb R$，初值 $u(x,0)=g(x)$：$\hat u(k,t)=e^{-Dk^2t}\hat g(k)$，因此

$$
u(x,t)=\int G(x-y,t)g(y)\,dy,\qquad
G(x,t)=\frac1{\sqrt{4\pi Dt}}e^{-x^2/(4Dt)}.
$$

这里 $G$ 是热方程初值问题的 Green（热核）函数；它的 Fourier 变换为 $e^{-Dk^2t}$，是热半群。对波动方程 $u_{tt}=c^2u_{xx}$，Fourier 后 $\hat u_{tt}=-c^2k^2\hat u$，得 $\hat u=A(k)\cos ckt+B(k)\sin ckt$，反演给出 d'Alembert 解 $u=f(x-ct)+g(x+ct)$。Laplace/Poisson 方程 $-\nabla^2u=f$ 在三维中 Fourier 解得 $\hat u=4\pi\hat f/k^2$，而 $\mathcal F^{-1}[1/k^2]=1/(4\pi r)$，故 $u=G*f$，$G=1/(4\pi r)$。这正是"用代数求逆算子"的观点：在 Fourier 空间 $\nabla^2$ 是对角化的。

二维空间中，时谐或定态问题的 Fourier 反演会遇到 $\int e^{ikx}/(k^2+m^2)dk$ 的围道积分；利用留数得 $\frac{1}{2m}e^{-m|x|}$，其中 $m$ 的符号由衰减条件决定。重根、分支点（如 Helmholtz 的 $k=\pm\omega/c$）和出射辐射边界在 Fourier 反演里变成如何选取围道的 prescription（$k\to k+i0^+$）。这些选择在物理上编码因果性：推迟而不是超前解。

### 3. Laplace 变换与初值问题

对 $f(t)$ 定义 $\bar f(s)=\int_0^\infty f(t)e^{-st}dt$，称其收敛的 $s$ 集合为收敛域（通常是一个右半平面 $\operatorname{Re}s>\sigma$）。基本变换：$1\leftrightarrow1/s$、$t^n\leftrightarrow n!/s^{n+1}$、$e^{at}\leftrightarrow1/(s-a)$、$\sin\omega t\leftrightarrow\omega/(s^2+\omega^2)$、$\cos\omega t\leftrightarrow s/(s^2+\omega^2)$、$\sqrt t\leftrightarrow \frac12\sqrt{\pi}/s^{3/2}$（即 $t^{-1/2}\leftrightarrow\sqrt{\pi/s}$）、$\delta(t-a)\leftrightarrow e^{-as}$。微分性质：$\mathcal L[f']=s\bar f-f(0)$，$\mathcal L[f'']=s^2\bar f-sf(0)-f'(0)$。这些初始项正是 Laplace 变换适合初值问题的原因：它把导数变成 $s$ 的乘法并自动把初值装入代数方程。积分性质 $\mathcal L[\int_0^tf]=\bar f/s$；时移 $\mathcal L[f(t-a)\theta(t-a)]=e^{-as}\bar f(s)$；频移 $\mathcal L[e^{at}f]= \bar f(s-a)$；衰减定理。

卷积 $(f*g)(t)=\int_0^t f(t-\tau)g(\tau)d\tau$ 的 Laplace 变换为 $\bar f(s)\bar g(s)$；因此线性系统的零状态响应是冲激响应与输入的卷积。常系数 ODE 的初值问题用 Laplace 变换化为代数方程，例如 $y''+2y'+y=e^{-t}$，$y(0)=y'(0)=0$：$(s+1)^2\bar y=1/(s+1)$，故 $\bar y=1/(s+1)^3$，反演 $y=\frac12t^2e^{-t}$。若初值非零，初始项产生 $s$ 的多项式；分解部分分式后用表或留数反演，若分母含参数（如 $s^2+a^2$ 与 $e^{-bs}$ 的乘积）则先卷积或移位。

反演公式（Bromwich）：

$$
f(t)=\frac1{2\pi i}\int_{\gamma-i\infty}^{\gamma+i\infty}\bar f(s)e^{st}\,ds
=\sum_{\text{极点}}\operatorname{Res}\left[\bar f(s)e^{st}\right]
+\text{（绕支割线的积分）},
$$

$\gamma$ 取收敛域内、所有奇点右侧。对 $t>0$ 把围道左移：有理函数只含孤立极点，得到留数之和；根号、对数会产生支割线，沿割线的不连续量积分给出非指数衰减项（如 $e^{-a\sqrt{s}}$ 的反演给出误差函数）。必须检查大圆弧上的积分消失（在收敛域左侧 Jordan 引理适用时）。初值定理 $\lim_{t\to0^+}f(t)=\lim_{s\to\infty}s\bar f(s)$、终值定理 $\lim_{t\to\infty}f(t)=\lim_{s\to0}s\bar f(s)$（用于稳定、终值存在的函数）可用于检查结果。

### 4. Laplace 变换解偏微分方程

对半无限长棒的热传导 $u_t=D u_{xx}$，$x>0$，$u(0,t)=u_0$，$u(x,0)=0$。对 $t$ 作 Laplace 变换（$U(x,s)=\int_0^\infty u e^{-st}dt$）得 $sU=D U_{xx}$，解为 $U=A e^{-\sqrt{s/D}\,x}+B e^{+\sqrt{s/D}\,x}$；有界性要求 $B=0$，边界 $U(0,s)=u_0/s$，所以 $U=\frac{u_0}{s}e^{-x\sqrt{s/D}}$。反演用到 $\mathcal L^{-1}[e^{-a\sqrt s}/s]=\operatorname{erfc}(a/(2\sqrt t))$，于是

$$
u(x,t)=u_0\,\operatorname{erfc}\!\left(\frac{x}{2\sqrt{Dt}}\right),
\qquad \operatorname{erfc}(z)=\frac{2}{\sqrt\pi}\int_z^\infty e^{-y^2}dy.
$$

它显示热扰动在任意短时间都以指数小（而非严格为零）的概率传到任意远处，体现扩散方程不是有限传播速度的方程；穿透深度 $\sqrt{Dt}$ 随时间增长。对于有限长棒、非齐次边界、随时间变化的边界温度，用 Laplace 或 Green 函数叠加均可：$\bar u$ 中会出现 $\sinh$ 型解。

Laplace 变换也处理时间分数阶、黏弹性本构等含记忆的方程（变换后出现 $s^\alpha$），以及电路瞬态、阻尼振动。对含 $x$ 和 $t$ 的变系数问题，若系数是常数，Laplace 只消去时间导数，留下的常微分方程仍可用分离变量/特殊函数处理。需要强调的是：对时间变量用 Fourier 变换要求函数在整个 $t\in\mathbb R$ 上定义并通常需要衰减；对初值问题提 $t<0$ 无意义时，Laplace 变换更自然。因果响应函数 $h(t)$（$t<0$ 时为零）的 Fourier 变换 $H(\omega)=\int_0^\infty h(t)e^{i\omega t}dt$ 与 Laplace 变换关系是解析延拓 $s=-i\omega$（取决于符号约定），因果性等价于 $H$ 在复频率上半平面解析。

### 5. 抽样、卷积与物理意义

在 $L^2$ 意义下 Plancherel 定理保证 Fourier 变换是酉映射（带 $1/\sqrt{2\pi}$ 归一化时）；每个 Fourier 模态是平移不变算子的本征函数，任意解就是这些模态的叠加。这提供了"为什么"：卷积定理、导数乘 $ik$、传递函数、卷积积分，都是同一件事——在频域对角化平移不变算子，与矩阵的本征基展开同源。

频域图像给出不确定性原理 $\Delta x\Delta k\ge1/2$：若把 $\hat f$ 限制在窄频带，$f$ 必然是宽的；超分辨率测量必须用更多的数据或先验，不能凭空超越这一约束。频域中的极点对应时间上的振荡/衰减模态；实轴极点对应无衰减的共振；上半平面极点对应增长模式（不稳定），在因果系统里应不存在。Fourier 变换的支点产生代数衰减（如 $t^{-3/2}$），区别于极点的指数衰减。以这为背景，可以读谱分析、滤波、逆问题和散射的频域方法。

其他变换各有所长：$Z$ 变换是离散序列的 Laplace 类似物，处理差分方程与数字滤波；Hankel 变换处理轴对称的径向问题（$\mathcal H_0$ 与 $J_0$ 核），把 $\partial_r^2+\frac1r\partial_r$ 对角化；Mellin 变换 $\int_0^\infty x^{s-1}f(x)dx$ 处理幂律与 $ax$ 尺度卷积，对数函数与素数分布中常用。它们都共享同一条原则：选使微分算子的作用变成乘法的基，然后做反演。

## 关键推导与直觉

**热核的推导。** 对 $u_t=D u_{xx}$ 作 Fourier 变换：$\partial_t\hat u=-Dk^2\hat u$，故 $\hat u(k,t)=\hat g(k)e^{-Dk^2t}$。由 $e^{-Dk^2t}$ 的逆变换是高斯 $\frac1{\sqrt{4\pi Dt}}e^{-x^2/(4Dt)}$，再用卷积定理，$u=G*g$。把初始温度想象成一连串点源的叠加：每一地点在 $t$ 时刻对距离 $x$ 的贡献由该高斯权重给出；权重对 $x$ 的积分恒为 1，体现能量守恒；方差 $2Dt$ 线性增长，体现扩散。这里 Fourier 变换的乘法（热核乘积）对应物理上"先短时间再长时间等于总时间"的半群性质 $G_{t+s}=G_t*G_s$。这是"为什么"热方程的解具有 Markov 半群结构。

**Laplace 变换把初值转成代数的原因。** 分部积分给出

$$
\int_0^\infty f'(t)e^{-st}dt=[f(t)e^{-st}]_0^\infty+s\int_0^\infty f(t)e^{-st}dt
=s\bar f(s)-f(0).
$$

边界 $t=0$ 项出现，这正承载了初始条件；高阶导变成 $s^n\bar f-\sum_{j=0}^{n-1}s^{n-1-j}f^{(j)}(0)$。对 $t\ge0$ 的因果信号，$e^{-st}$ 的衰减因子使积分在右半平面收敛；把 $\bar f(s)$ 向右移围道求反演就是用复分析把代数解变回时间函数。极点 $s_0$ 给出 $e^{s_0t}$ 的指数模态；若 $\bar f$ 有平方根支点（如 $\sqrt s$），反演给出 $t^{-3/2}$ 型扩散尾（或 $\operatorname{erfc}$），这是非指数松弛的标志。

**卷积为什么是乘积。** 直接换元：$\int_0^\infty e^{-st}\int_0^t f(t-\tau)g(\tau)d\tau dt=\int_0^\infty g(\tau)e^{-s\tau}d\tau\int_0^\infty f(u)e^{-su}du$。对 Fourier 变换同理。这说明线性时不变系统的输出是输入的卷积，因此"频率响应"是冲激响应的 Fourier 变换；在波和电路问题中，频域的乘法就是时域的卷积，用哪个域取决于边界条件是否简单。卷积的数值代价 $O(N^2)$，而 FFT 把离散卷积降到 $O(N\log N)$，这是谱方法与信号处理的重要算法基础。

## 常见误区

- **Fourier 变换约定中的 $2\pi$ 可以忽略** → 系数、$\delta$ 因子与 Parseval 公式都依赖约定；$e^{-ikx}$ 和 $e^{2\pi i kx}$ 混用会算出错误的常量。
- **Laplace 变换适用于任意 $t\in\mathbb R$ 的函数** → 定义域是 $t\ge0$；单向性使初值被编码，但对稳态问题或双边信号应改用 Fourier 变换；还需要一个收敛域及反演围道的选择。
- **Fourier 逆变换可直接对任意复数极点取留数** → 收敛/因果要求决定闭合方向；热方程的因子 $e^{-Dk^2t}$ 对实波数不是指数衰减而是高斯衰减，对复 $k$ 才选择性衰减。
- **卷积定理在任何上下界下都成立** → 需要函数可积/分布意义并正确设置积分区间；单向卷积的下限 $0$ 与双边卷积的 $-\infty$ 不同，因果系统用 unilateral Laplace 时需要 $t<0$ 为零。
- **Laplace 反演的支割线项可以省略** → 含 $\sqrt s$、$\ln s$ 的函数没有有限个极点，支割线贡献可能主导长时间行为，例如扩散的长尾；只取极点和会漏项。
- **不确定关系是仪器误差** → 它是 Fourier 变换的数学性质 $\Delta x\Delta k\ge1/2$，与测量误差无关；只有用窄带信号才能得到窄频谱，代价是空间/时间展宽。

## 自查问题

1. 按 $\hat f(k)=\int f(x)e^{-ikx}dx$ 的约定，$f'$ 和卷积的 Fourier 变换分别是什么？（见习题 #1）
2. 解 $u_t=Du_{xx}$、$u(x,0)=g(x)$，如何得到热核并对任意初值写出解？（见习题 #2）
3. 用 Laplace 变换解 $y'+ay=\delta(t)$，$y(0^-)=0$，并讨论 $a$ 的符号与稳定性。（见习题 #3）
4. 半无限棒边界温度阶跃的热传导解为什么用 $\operatorname{erfc}$？它的长时间极限是什么？（见习题 #4）
5. Laplace 变换的收敛域如何决定 Bromwich 围道的位置？极点与支点分别给什么时间行为？（见习题 #5）
