---
id: physics/quantum-optics/quantized-field
title: 光场的量子化
subject: physics
course: 量子光学
courseSlug: quantum-optics
order: 1
difficulty: 4
prerequisites: [physics/optics/laser-quantum-optics]
related: []
tags: [光场量子化, 光子, 产生湮灭算符, 电磁场模式]
---

# 光场的量子化

## 定位

“光由能量 $\hbar\omega$ 的光子组成”只是起点。要把干涉、光子统计、真空涨落和光与物质相互作用写成自洽理论，必须从 Maxwell 场出发，把每个电磁场模式量子化为谐振子。本节点建立自由光场的模式展开、Fock 空间、场算符涨落和电偶极耦合，是后续相干态、压缩态、腔 QED 与开放系统的共同基础。

## 知识清单

- Coulomb 规范、横场条件与平面波模式的正交归一
- 单模哈密顿量、产生/湮灭算符及其对易关系
- Fock 态、光子数、能量、动量与真空零点能
- 电场算符的正负频分解；真空涨落与数态涨落
- 单模正交分量及不确定关系
- $g^{(1)}$、$g^{(2)}$ 与数态、相干态、热态的统计
- 电偶极耦合、Rabi 耦合常数与自发辐射的真空起源
- 模式的离散化与连续极限；规范选择和物理自由度

## 核心内容

### 1. 横场模式与谐振子

无源区域取 Coulomb 规范 $\nabla\cdot\mathbf A=0$，标势可取为零，于是 $\mathbf E=-\partial_t\mathbf A$、$\mathbf B=\nabla\times\mathbf A$。在体积 $V$ 的箱中取周期边界，横场可展开为两个偏振 $\lambda=1,2$ 的平面波模式 $(\mathbf k,\lambda)$，$\mathbf k\cdot\boldsymbol\varepsilon_{\mathbf k\lambda}=0$，$\omega_k=c|\mathbf k|$：

$$
\mathbf A(\mathbf r,t)=\sum_{\mathbf k,\lambda}\sqrt{\frac{\hbar}{2\epsilon_0 V\omega_k}}
\left[\boldsymbol\varepsilon_{\mathbf k\lambda}a_{\mathbf k\lambda}
e^{i(\mathbf k\cdot\mathbf r-\omega_k t)}
+\boldsymbol\varepsilon_{\mathbf k\lambda}^*a^\dagger_{\mathbf k\lambda}
e^{-i(\mathbf k\cdot\mathbf r-\omega_k t)}\right].
$$

每个模式满足 $[a_{\mathbf k\lambda},a^\dagger_{\mathbf k'\lambda'}]=\delta_{\mathbf k\mathbf k'}\delta_{\lambda\lambda'}$，其余对易子为零。把展开代入
$H=\frac12\int_V(\epsilon_0\mathbf E^2+\mathbf B^2/\mu_0)\,dV$，模式间交叉项因正交性消失，得到

$$
H=\sum_{\mathbf k,\lambda}\hbar\omega_k\left(a^\dagger_{\mathbf k\lambda}a_{\mathbf k\lambda}+\frac12\right),
\qquad
\mathbf P=\sum_{\mathbf k,\lambda}\hbar\mathbf k\,a^\dagger_{\mathbf k\lambda}a_{\mathbf k\lambda}.
$$

所以每个模式是独立谐振子；$\hbar\omega_k$ 不是强加的“光子假说”，而是场能量二次型在正则量子化后的能级间距。规范固定后只剩两个独立横向偏振，对应无质量光子的螺旋度 $\pm\hbar$；$A^0$ 和纵场不是独立动力学自由度，Coulomb 瞬时项描述静态电荷而不是传播光子。

### 2. 数态与电场的真空涨落

定义 $|n\rangle=(a^\dagger)^n|0\rangle/\sqrt{n!}$，则 $a^\dagger a|n\rangle=n|n\rangle$，$H|n\rangle=\hbar\omega_k(n+\tfrac12)|n\rangle$。多模数态为各模直积。正规序把产生算符移到湮灭算符左边，即 $:H:=\sum_{\mathbf k\lambda}\hbar\omega_k a^\dagger_{\mathbf k\lambda}a_{\mathbf k\lambda}$，等价于减去发散的真空零点能；绝对能量零点的选取本身无法在平坦时空中观测，但带边界条件依赖的 Casimir 能可以测量。

电场只保留横场：

$$
\mathbf E^{(+)}(\mathbf r,t)=i\sum_{\mathbf k,\lambda}
\sqrt{\frac{\hbar\omega_k}{2\epsilon_0V}}\,\boldsymbol\varepsilon_{\mathbf k\lambda}
a_{\mathbf k\lambda}e^{i(\mathbf k\cdot\mathbf r-\omega_k t)},
\qquad
\mathbf E=\mathbf E^{(+)}+\mathbf E^{(-)},\quad
\mathbf E^{(-)}=(\mathbf E^{(+)})^\dagger.
$$

注意 $E^{(+)}$ 与 $E^{(-)}$ 都不是厄米算符，二者互为伴随。对单模、沿偏振方向的电场分量，在 $|n\rangle$ 中

$$
\langle E\rangle=0,\qquad
\langle(\Delta E)^2\rangle=\langle E^2\rangle
=\frac{\hbar\omega}{2\epsilon_0V}(2n+1).
$$

$n=0$ 时 $\langle E^2\rangle$ 仍为 $\hbar\omega/(2\epsilon_0V)$，这是真空涨落；$|1\rangle$ 的电场方差是真空的三倍。不要把“光子数确定”误认为“场没有噪声”：数态的相位完全不定，而其正交分量噪声反而大于真空。

定义无量纲正交分量
$X=(a+a^\dagger)/2$、$P=(a-a^\dagger)/(2i)$，则 $[X,P]=i/2$，真空的 $\Delta X=\Delta P=1/2$；数态 $|n\rangle$ 的方差为 $(2n+1)/4$，不取最小不确定积。

### 3. 光子统计：数态、热态与相干态

单模二阶相干函数定义为

$$
g^{(2)}(0)=\frac{\langle a^\dagger a^\dagger a a\rangle}
{\langle a^\dagger a\rangle^2}.
$$

对 $|n\rangle$，$a^\dagger a^\dagger a a$ 的本征值是 $n(n-1)$，故 $g^{(2)}(0)=1-\tfrac1n$（$n\ge1$）；$|1\rangle$ 给出 $g^{(2)}(0)=0$，即反聚束。对相干态 $g^{(2)}(0)=1$，泊松统计。对单模热态，密度算符为
$\rho_{\rm th}=(1-e^{-\beta\hbar\omega})\sum_n e^{-n\beta\hbar\omega}|n\rangle\langle n|$，平均光子数
$\bar n=1/(e^{\beta\hbar\omega}-1)$，分布为玻色–爱因斯坦分布，光子数方差 $\bar n(\bar n+1)$，并且 $g^{(2)}(0)=2$，呈现热聚束。多模热光会因模式数稀释聚束，不能把 $g^{(2)}(0)=2$ 无条件外推到所有热光。

一阶相干函数 $g^{(1)}(\mathbf r,t;\mathbf r',t')$ 由 $\langle \mathbf E^{(-)}(\mathbf r,t)\mathbf E^{(+)}(\mathbf r',t')\rangle$ 归一化定义，描述场振幅的相位关联、干涉条纹与相干时间；$g^{(2)}$ 由强度关联描述，是 HBT 与单光子源判据的对象。两者的定义域和物理意义不同。

### 4. 光与物质的电偶极耦合

一个二能级原子（跃迁频率 $\omega_a$、偶极矩阵元 $\mathbf d_{eg}$）在单模腔场中，电偶极相互作用为 $H_{\rm int}=-\hat{\mathbf d}\cdot\mathbf E$。只有频率接近 $\omega_a$ 的场分量与原子跃迁在长时间内显著积累相位；保留这一项即旋转波近似（RWA），得到

$$
H_{\rm int}^{\rm RWA}=\hbar g\,(\sigma_+ a+\sigma_-a^\dagger),\qquad
g=\frac{\mathbf d_{eg}\cdot\boldsymbol\varepsilon}{\hbar}
\sqrt{\frac{\hbar\omega_c}{2\epsilon_0V_{\rm eff}}}.
$$

$g$ 称为单光子耦合强度：把场归一化为一个光子的量子化电场所对应的 Rabi 频率。它与模式体积的平方根成反比，因此微腔、电路 QED 谐振腔和纳米光子结构能够把 $g$ 做得很强；反过来，在普通自由空间模式中 $V$ 很大，单模 $g$ 很小。经典强激光则给出 Rabi 频率 $\Omega=\mathbf d_{eg}\cdot\mathbf E_0/\hbar$。这里的模式体积 $V_{\rm eff}$ 是场在偶极位置的归一化有效体积，不是几何体积的随意近似。

为什么真空也会导致自发辐射？把连续的自由空间模式视为浴，处于上能级的原子可向真空态 $|0\rangle$ 发射一个光子并跃迁到基态；即使没有热光子，$E^{(-)}$ 中的产生算符也能作用于真空。这就是后面开放系统与主方程中“真空浴导致衰减”的微观来源。

## 关键推导与直觉

### 场能为何是一组谐振子

单个模式的正则坐标取 $Q$、共轭动量 $\Pi$，场的电能对应 $\Pi^2/(2\epsilon_0V)$，磁能对应 $\epsilon_0\omega^2VQ^2/2$，模式哈密顿量因而是动能加势能的标准谐振子形式。定义 $a\propto(\omega Q+i\Pi)$ 后，$H=\hbar\omega(a^\dagger a+\tfrac12)$。$\tfrac12$ 来自 $[Q,\Pi]=i\hbar$ 所要求的零点能，不可能通过“把算符重新排一下”让真空的物理涨落也消失；正规序只把能量零点移走。

### 数态电场方差与热聚束

对 $|n\rangle$，$E^{(+)}$ 和 $E^{(-)}$ 的相位因子使 $\langle a\rangle=\langle a^2\rangle=0$，剩下 $\langle E^2\rangle=E_0^2(\langle a^\dagger a\rangle+\langle aa^\dagger\rangle)$，其中 $E_0=\sqrt{\hbar\omega/(2\epsilon_0V)}$，故 $\langle E^2\rangle=E_0^2(2n+1)$。它说明数态没有确定的场相位，但有更大的电场涨落。热态的做法是对 $n$ 做几何加权：$\langle n\rangle=\bar n$，$\langle n(n-1)\rangle=2\bar n^2$，所以 $g^{(2)}(0)=2$；涨落来自经典的强度起伏，不是经典热光的“光子互相吸引”。

## 常见误区

- **误区：单模场处于数态 $|0\rangle$ 时电场算符恒为零，所以真空没有任何物理效应。** → 正解：$\langle E\rangle=0$ 只表示均值消失；真空的电场方差非零，它导致自发辐射、Lamb 位移和 Casimir 吸引等效应。正规序只移去零点能量，不会使场算符的真空涨落归零。
- **误区：$E^{(+)}$ 是厄米算符，代表物理电场。** → 正解：物理电场是 $E^{(+)}+E^{(-)}$，两个部分互为伴随；把 $E^{(+)}$ 单独视为可观测场会得到复数和错误的正规序关联。
- **误区：不同平面波模式只是同一束光的数学分解，模式体积没有物理意义。** → 正解：箱中的横场模式是正交归一自由度，每个模式有独立的 $a_{\mathbf k\lambda}$；归一化因子 $\propto V^{-1/2}$ 直接进入真空涨落与 $g$。在连续极限中模式求和变为态密度积分，并需另加归一化约定。
- **误区：热光的 $g^{(2)}(0)=2$ 表示光子之间存在吸引或配对。** → 正解：这是热态光子数分布比泊松分布更宽的统计聚束，来自强度涨落的经典关联；单模热态的光子仍然是没有相互作用的自由玻色子。
- **误区：光子数态是单光子源，所以其 $g^{(2)}$ 一定为零。** → 正解：只有 $|1\rangle$ 的 $g^{(2)}(0)=0$；$|n\rangle$ 的 $g^{(2)}(0)=1-\tfrac1n$，$n$ 大时趋近 1。$g^{(2)}(0)=0$ 是单光子占据模式的判据，不能把所有 Fock 态混同。
## 自查问题

1. 为什么单个平面波模式能用一个谐振子的哈密顿量描述？零点能的 $\tfrac12$ 从哪里来，正规序改变了什么、没有改变什么？
2. 写出单模电场算符 $E^{(+)}$ 的表达式，并解释为什么在光子数态中 $\langle E\rangle=0$ 却有非零方差；$n=1$ 的方差是真空的多少倍？
3. 如何用 $g^{(2)}(0)$ 区分单模数态、相干态与热态？为什么 $g^{(2)}(0)<1$ 是经典光无法解释的？
4. 电偶极耦合常数 $g$ 与模式体积有什么关系？在共振强耦合腔中，为什么即使没有外部光子也需要保留真空场？
5. “光子是局域的粒子”与模式量子化的图像有哪些矛盾？单光子态在什么意义上是一个模式的激发？

（参考答案与解析见本节点习题 #1–#5。）
