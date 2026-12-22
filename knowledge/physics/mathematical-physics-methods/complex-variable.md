---
id: physics/mathematical-physics-methods/complex-variable
title: 复变函数方法概要
subject: physics
course: 数学物理方法
courseSlug: mathematical-physics-methods
order: 1
difficulty: 3
prerequisites: [math/complex-analysis/residues]
related: []
tags: [复变函数, 留数, 围道积分, 物理应用]
---

# 复变函数方法概要

## 定位

数学物理方法中的复变函数不是分析课的重复，而是一套处理定积分、级数展开、微分方程与物理场的技术：解析函数的刚性（可导即无穷次可导、积分只依赖端点）把许多实轴上的难题变成留数与奇点的计算。本节点汇总解析函数、Cauchy 定理与积分公式、Laurent 展开、留数定理及其典型积分技术，并指出它们在二维静电场、流体和色散关系中的应用。

## 知识清单

- 复数的几何表示、区域、连通性与简单闭曲线
- 解析函数、Cauchy–Riemann 方程、实部与虚部的调和性、保角映射
- 复积分、Cauchy 定理与 Cauchy 积分公式、高阶导数公式
- 幂级数、Taylor 展开、Laurent 展开、收敛圆/圆环
- 孤立奇点：可去、极点、本性奇点；零点的阶与辐角原理
- 留数、留数定理、无穷远点的留数
- 实积分的围道方法：有理函数、三角函数、Fourier 型积分与 Jordan 引理
- 多值函数、支点与支割线、围道绕过奇点；分数幂积分
- 物理应用：二维调和问题、保角变换、Kramers–Kronig 关系、路径积分中的围道变形

## 核心内容

### 1. 解析函数与 Cauchy–Riemann 方程

函数 $f(z)=u(x,y)+iv(x,y)$ 在点 $z_0=x_0+iy_0$ 解析，指它在 $z_0$ 的某个邻域内处处复可导。沿实轴与虚轴求导并对 $h$ 的方向取极限，得到

$$
\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\qquad
\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}.
$$

这是可导的必要条件，也是充分条件（若 $u,v$ 的偏导连续且在邻域内满足）。解析函数的实部与虚部都是调和函数：$\nabla^2u=0$、$\nabla^2v=0$，且 $v$ 是 $u$ 的共轭调和函数。反过来，单连通区域内的调和函数一定是某个解析函数的实部；这为二维静电、热传导和无旋流动提供了复分析方法。若 $f'(z)\ne0$，映射 $w=f(z)$ 局部保角，把无穷小圆弧的夹角和长度比例保持；它不保持曲线长度，缩放因子为 $|f'(z)|$。例如 $w=z^2$ 把第一象限映到上半平面，$w=\frac{z-a}{z+a}$ 把 $a$ 变到 0 并调整边界，这些是求解二维场的有力工具。

### 2. 复积分与 Cauchy 定理

设 $f$ 在单连通区域 $D$ 内解析，$C$ 是 $D$ 内的一条分段光滑简单闭曲线，则

$$
\oint_C f(z)\,dz=0.
$$

证明可用 Green 公式把 $f$ 的实虚部化为偏导积分，也可把围道内区域剖分为小方格，利用每格边界积分相消后内部积分随网格变细趋于零。若 $f$ 在 $D$ 内解析、曲线 $C$ 内取 $z_0$，则 Cauchy 积分公式

$$
f(z_0)=\frac{1}{2\pi i}\oint_C\frac{f(z)}{z-z_0}\,dz
$$

把边界值与内部值联系起来：将 $\frac{f(z)}{z-z_0}$ 写成 $f(z_0)\frac{1}{z-z_0}+\frac{f(z)-f(z_0)}{z-z_0}$，第一项的围道积分是 $2\pi i f(z_0)$，第二项连续且有界，当围道缩到 $z_0$ 时积分为零。进一步对参数求导可得高阶导数公式

$$
f^{(n)}(z_0)=\frac{n!}{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz.
$$

由此得到三个基本事实：解析函数在定义域内无穷次可导；$|f^{(n)}(z_0)|\le n!M/R^n$（Cauchy 估计，$M$ 是圆周最大值）；有界整函数必为常数（Liouville 定理）。最大模原理说：在区域内解析且非常数的函数，其模在区域内不能达到最大值；若在闭区域连续，最大值一定在边界。它保证 Laplace 方程有界解的稳定性和二维 Dirichlet 问题的唯一性：若两解有相同边界值，其差是调和函数且边界上为零，由最大模原理差恒为零。

### 3. 级数展开与奇点

解析函数在 $|z-z_0|<R$ 内可展开为 Taylor 级数 $f(z)=\sum a_n(z-z_0)^n$，其中 $a_n=f^{(n)}(z_0)/n!$，收敛半径等于从 $z_0$ 到最近奇点的距离。更一般地，在同心圆环 $R_1<|z-z_0|<R_2$ 内唯一的 Laurent 展开

$$
f(z)=\sum_{n=-\infty}^{\infty}a_n(z-z_0)^n,\qquad
a_n=\frac{1}{2\pi i}\oint_C\frac{f(z)}{(z-z_0)^{n+1}}\,dz,
$$

其中 $C$ 为圆环内绕 $z_0$ 一周的闭曲线。负幂部分称为主要部分。若所有 $a_n=0$（$n<0$），$z_0$ 是可去奇点（如 $(\sin z)/z$）；若只有有限的 $n\ge -m$ 非零，$z_0$ 是 $m$ 阶极点；若有无穷多个负幂项，$z_0$ 是本性奇点，其附近取值稠密于复平面（Picard 定理）。例如 $e^{1/z}=1+1/z+1/(2z^2)+\cdots$ 在本性奇点处，而 $1/\sin z$ 在 $z=0$ 有一阶极点、在 $z=k\pi$ 有一阶极点。另有一个以辐角原理形式出现的结论：若 $f$ 在简单闭曲线 $C$ 上不为零且在内部解析，则 $N-P=\frac1{2\pi i}\oint_C\frac{f'}{f}dz$，$N,P$ 分别为内部零点与极点个数（按重数计）。它可用于证明代数基本定理，也是数值上数零点个数的工具。

### 4. 留数与实积分

若 $z_0$ 是 $f$ 的孤立奇点，定义 $\operatorname{Res}(f,z_0)=a_{-1}$。留数定理为：$f$ 在 $C$ 内除有限个孤立奇点外解析，则

$$
\oint_Cf(z)\,dz=2\pi i\sum_k\operatorname{Res}(f,z_k).
$$

它把积分化成奇点处的局部量。常用留数计算规则：一阶极点 $z_0$ 处 $\operatorname{Res}=\lim_{z\to z_0}(z-z_0)f(z)$；$m$ 阶极点处

$$
\operatorname{Res}(f,z_0)=\frac{1}{(m-1)!}\lim_{z\to z_0}\frac{d^{m-1}}{dz^{m-1}}\left[(z-z_0)^mf(z)\right].
$$

对有理函数 $P/Q$，若 $Q$ 在 $z_0$ 有单零点则 $\operatorname{Res}=P(z_0)/Q'(z_0)$。无穷远点的留数 $\operatorname{Res}(f,\infty)=-\operatorname{Res}(f(1/w)/w^2,0)$。若 $f$ 除有限奇点外解析，则包含所有有限奇点与无穷远的各留数之和为零。这一点常用来避免直接算无穷远点，例如 $\int_0^\infty\frac{x^{a-1}}{1+x}dx=\pi/\sin(\pi a)$（$0<a<1$）用绕负实轴割线的钥匙孔围道得到，其中支割线两侧 $z^{a-1}$ 的相位差 $e^{2\pi i(a-1)}$ 正是结果的关键。

实积分的典型套路由被积函数选围道：

- $\int_0^{2\pi}R(\cos\theta,\sin\theta)\,d\theta$：令 $z=e^{i\theta}$，$\cos\theta=\frac12(z+z^{-1})$，$\sin\theta=\frac1{2i}(z-z^{-1})$，$d\theta=dz/(iz)$，化为单位圆内留数求和。
- $\int_{-\infty}^\infty P(x)/Q(x)\,dx$（$Q$ 无实零点、次数高出至少 2）：沿上半平面大半圆闭合；弧上的积分在半径 $R\to\infty$ 时趋于零（需要分子分母次数条件），结果为 $2\pi i\sum_{\operatorname{Im}z>0}\operatorname{Res}$。
- \int_{-\infty}^\infty f(x)e^{iax}\,dx（$a>0$）：同样闭合于上半平面，但需要 Jordan 引理保证弧上的贡献趋于零：若 $f$ 在弧上一致趋于零，则 $\int_{\text{arc}}f(z)e^{iaz}dz\to0$。$a<0$ 时闭合下半平面（或对共轭取上半）。利用 $e^{iax}=\cos(ax)+i\sin(ax)$，可同时得到 $\int f(x)\cos(ax)\,dx$ 与 $\int f(x)\sin(ax)\,dx$。例如 $\int_0^\infty\frac{\cos ax}{1+x^2}dx=\frac\pi2e^{-a}$（$a>0$）。
- 实轴上有一阶极点时用缩进半圆；半圆的贡献等于 $\pi i$ 乘该极点留数（半个一周），再取主值积分。处理二阶以上极点或绕支割线时类似，只需小心围道绕行方向和相位。

### 5. 物理应用：从二维场到色散关系

**二维静电场与流体。** 无源区域的静电势 $\varphi$ 满足 $\nabla^2\varphi=0$，与复势 $w(z)=\varphi+i\psi$ 的解析性对偶：等势线 $\varphi=\text{const}$ 与电场线（流线）$\psi=\text{const}$ 正交。点电荷、偶极子、均匀场的势由 $w(z)$ 的简单函数给出。保角映射把边界几何变的区域映成简单区域，例如上半平面或单位圆盘，从而用已知公式构造解。Joukowski 映射 $w=\frac12(z+a^2/z)$ 将圆映成翼型，用来解释机翼绕流与升力（Kutta 条件）。二维中的 $\log(z-a)$ 对应线电荷或点涡，$\operatorname{Im}\log(z-a)$ 是点源的势。

**色散关系与因果性。** 物理线性响应函数 $\chi(\omega)$ 必须满足因果性：$t$ 时刻的响应只依赖此前的外场。由 $\chi(\omega)=\int_0^\infty\chi(t)e^{i\omega t}dt$ 可看出 $\chi(\omega)$ 在复频率上半平面解析（若 $e$ 项在 $t\to\infty$ 衰减）。在其上半平面大圆上积分 $\chi(\omega)/(\omega-\omega_0)$，利用解析性得

$$
\operatorname{Re}\chi(\omega)=\frac1\pi\mathcal P\int_{-\infty}^{\infty}
\frac{\operatorname{Im}\chi(\omega')}{\omega'-\omega}\,d\omega',
\qquad
\operatorname{Im}\chi(\omega)=-\frac1\pi\mathcal P\int_{-\infty}^{\infty}
\frac{\operatorname{Re}\chi(\omega')}{\omega'-\omega}\,d\omega'.
$$

这是 Kramers–Kronig 关系，符号约定（$e^{-i\omega t}$ 或 $e^{i\omega t}$）会改变虚部的符号，必须与傅里叶约定一致。它的物理内容是：实部色散由虚部吸收决定，反之亦然；静态极限给出求和规则（如 $\chi(0)=\frac2\pi\int_0^\infty \chi''(\omega')/\omega'\,d\omega'$）。同样，实轴上只有支点或极点的积分可用绕割线/围道的方法化为不连续量的积分；Fourier 变换的围道变形（如把 $t>0$ 的推迟 Green 函数写成下半平面围道）是求波动方程与量子场论传播子的标准工具。

## 关键推导与直觉

**留数定理的本质。** 对单个奇点 $z_0$，把 $f$ 的 Laurent 级数沿小圆逐项积分：$\oint (z-z_0)^n dz$ 在 $n\ne-1$ 时由原函数 $(z-z_0)^{n+1}/(n+1)$ 沿闭曲线回到同一点而给出零，只有 $n=-1$ 时 $\oint dz/(z-z_0)=2\pi i$。因此所有正幂和负幂项都积分为零，唯一留下的是 $a_{-1}$ 乘以 $2\pi i$。这就是留数定理的证明，也解释了为什么只有负一次项有特殊地位。把围道变形时，只有奇点处不能收缩，解析部分积分为零。这个图像把"算积分"变成"定位并分类奇点"，让你一眼看出哪些项根本不用展开到很多项，只需 $a_{-1}$。

**为什么 $\int_{-\infty}^{\infty}\frac{\cos x}{x^2+1}dx=\frac{\pi}{e}$。** 在上半平面只有 $z=i$ 一阶极点，留数 $\frac{e^{iz}}{z+i}\big|_{z=i}=\frac{e^{-1}}{2i}$。沿实轴与大圆弧闭合，弧上 $|e^{iz}|\le1$、$|z^2+1|\sim R^2$，弧长 $\pi R$，故弧积分 $O(1/R)\to0$；总积分 $2\pi i\cdot\frac{e^{-1}}{2i}=\frac{\pi}{e}$。由于被积函数为偶函数，$\int_{-\infty}^\infty\frac{\cos x}{x^2+1}dx=2\int_0^\infty\frac{\cos x}{x^2+1}dx$，因此 $\int_0^\infty=\pi/(2e)$。这个例子展示"实轴积分、上半平面极点 + 弧消失"的模式；关键是先确认弧在积分中趋零，而不是直接把积分忘掉。

**收敛条件的物理含义。** 幂级数/Taylor 展开的收敛域止于最近的奇点。一个函数在实轴上看起来光滑，在复平面上却可能在某个复数点有奇点，从而限制实变量的展开半径；$1/(1+x^2)$ 的 Maclaurin 级数只在 $|x|<1$ 收敛，原因就是 $z=\pm i$ 处的极点。同样，渐近展开（如大参数下）与收敛级数不是一回事：渐近级数可能对任意小的 $x$ 都不收敛，但截断到最优项能得到很高精度。复分析中识别最近奇点，是判断级数收敛半径和选择积分围道的第一直觉。

## 常见误区

- **解析函数只是实部、虚部各自可导或有连续偏导** → 必须同时满足 Cauchy–Riemann 方程；$u,v$ 分别可导不足以保证 $f$ 解析，例如 $\bar z$ 连续可导但不解析。
- **Cauchy 定理对任何闭曲线成立** → 要求 $f$ 在曲线内部及所围区域解析；环域内有洞或内部有奇点时要计入留数。
- **直接用 $\int_{-\infty}^\infty f(x)e^{iax}dx=2\pi i\sum\operatorname{Res}$ 而不检查弧** → 大圆弧贡献必须消失（如 $|f(z)|\to0$ 一致，或 Jordan 引理条件），且要选对半平面；$a$ 的符号错了会选错方向并得到错误结果。
- **$\oint dz/(z-a)$ 对任何闭合围道都是 $2\pi i$** → 只对包含 $a$ 的逆时针简单围道成立；不包含时为零，绕行方向会改变符号。
- **Kramers–Kronig 关系中的正负号是固定不变的** → 符号依赖 Fourier 变换约定；且要求线性、因果、稳定（极点在上半平面或实轴上的界限情形需额外处理），非线性系统不能直接套用。
- **留数是奇点处函数值或 Laurent 展开的第一项** → 留数是负一次项系数；一阶极点的留数要用极限或 $P/Q'$ 计算，不能代入 $f(z_0)$（那里是无穷大）。

## 自查问题

1. 解析性与 Cauchy–Riemann 方程是什么关系？为什么解析函数的实部是调和函数？（见习题 #1）
2. 为什么 $\int_{-\infty}^\infty\frac{\cos x}{x^2+1}dx=\pi/e$？闭合围道时大圆弧为何消失？（见习题 #2）
3. 一阶极点与高阶极点的留数如何计算？$e^{1/z}$ 在 $z=0$ 是什么奇点，留数是多少？（见习题 #3）
4. 多值函数积分为什么需要支割线？$z^{a-1}/(1+x)$ 的钥匙孔围道如何取出结果？（见习题 #4）
5. Kramers–Kronig 关系的物理前提是什么？实部与虚部如何互推？（见习题 #5）
