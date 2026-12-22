---
id: physics/quantum-field-theory/free-fields
title: 自由场量子化
subject: physics
course: 量子场论
courseSlug: quantum-field-theory
order: 1
difficulty: 5
prerequisites: [physics/advanced-quantum-mechanics/second-quantization]
related: []
tags: [自由场, 场量子化, 传播子, 正则量子化]
---

# 自由场量子化

## 定位

自由场是没有相互作用、但已包含全部相对论运动学与统计信息的基本理论：标量场给出中性/复标量粒子，Dirac 场给出自旋 $1/2$ 的费米子与反粒子，Maxwell 场给出光子。把这些经典拉氏量作正则量子化，得到模式展开、产生/湮灭算符、Fock 空间与传播子，是后续相互作用场论的微扰展开与 Feynman 规则的出发点。本节点以 $\hbar=c=1$、度规 $\eta_{\mu\nu}={\rm diag}(+1,-1,-1,-1)$ 为准，$\partial_\mu=\partial/\partial x^\mu$，$p\cdot x=p^0t-\mathbf p\cdot\mathbf x$。

## 知识清单

- 标量场的拉氏量、Euler–Lagrange 方程与 Klein–Gordon 方程
- 正则动量、等时对易关系与模式展开
- 产生/湮灭算符代数、Fock 空间、粒子能量与动量
- 复标量场：粒子/反粒子、守恒流与 $U(1)$ 对称性
- Dirac 场的反对易量子化、自旋统计、Dirac 传播子
- 电磁场的规范固定、横向光子与库仑规范
- 场的因果性：类空对易性与微观因果
- 时间排序传播子：Feynman 传播子、其次序与 $i\epsilon$ 处方
- 真空能与正规序；粒子谱与 Källén–Lehmann 表示的雏形
- 自由场的 Green 函数与 LSZ 约化的接口

## 核心内容

### 1. 实标量场与 Klein–Gordon 方程

取拉氏量

$$
\mathcal L=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2,
$$

Euler–Lagrange 方程给出 $(\Box+m^2)\phi=0$，$\Box=\partial_t^2-\nabla^2$。正则动量 $\pi=\partial\mathcal L/\partial\dot\phi=\dot\phi$。对能量-动量张量

$$
T^{\mu\nu}=\partial^\mu\phi\partial^\nu\phi-\eta^{\mu\nu}\mathcal L
$$

的 $T^{00}$ 积分给出正定能量 $H=\frac12\int d^3x(\pi^2+(\nabla\phi)^2+m^2\phi^2)$（经正规序后）。注意正定能量是选择 $\mathcal L$ 符号的关键；若动能项取反号，能量无下界。对复标量场 $\mathcal L=\partial_\mu\phi^*\partial^\mu\phi-m^2|\phi|^2$，有守恒流 $j^\mu=i(\phi^*\partial^\mu\phi-\phi\partial^\mu\phi^*)$，对应整体 $U(1)$ 对称，因此复场描述带相反电荷的一对共轭粒子，其荷可由 $j^0$ 积分给出。

### 2. 模式展开与产生/湮灭算符

在箱归一化（体积 $V$）下，平面波展开

$$
\phi(\mathbf x,t)=\frac{1}{\sqrt V}\sum_{\mathbf p}\frac{1}{\sqrt{2\omega_{\mathbf p}}}
\left(a_{\mathbf p}e^{-i\omega_{\mathbf p}t+i\mathbf p\cdot\mathbf x}
+a_{\mathbf p}^\dagger e^{i\omega_{\mathbf p}t-i\mathbf p\cdot\mathbf x}\right),
\qquad \omega_{\mathbf p}=\sqrt{\mathbf p^2+m^2}.
$$

系数中 $1/\sqrt{2\omega}$ 是相对论归一化。等时正则对易关系 $[\phi(t,\mathbf x),\pi(t,\mathbf y)]=i\delta^3(\mathbf x-\mathbf y)$ 等价于

$$
[a_{\mathbf p},a_{\mathbf q}^\dagger]=(2\pi)^3\delta^3(\mathbf p-\mathbf q),\qquad [a_{\mathbf p},a_{\mathbf q}]=0 ,
$$

（有限体积时 $\delta$ 换成 Kronecker 符号；这里用的是动量标度 $a^\dagger|\mathbf p\rangle\propto|\mathbf p\rangle$ 的相对论归一化）。由此得到 Fock 空间：真空 $a_{\mathbf p}|0\rangle=0$，$|\mathbf p\rangle=a_{\mathbf p}^\dagger|0\rangle$ 是能量 $\omega_{\mathbf p}$、动量 $\mathbf p$ 的单粒子态。自由 Hamiltonian 对角化为

$$
H=\int\frac{d^3p}{(2\pi)^3}\,\omega_{\mathbf p}\,
a_{\mathbf p}^\dagger a_{\mathbf p}+\text{零点能},
\qquad
\mathbf P=\int\frac{d^3p}{(2\pi)^3}\,\mathbf p\,
a_{\mathbf p}^\dagger a_{\mathbf p}.
$$

真空能 $\frac12\sum\omega$ 在正规序后为 0（正规序以 $a|0\rangle=0$ 为基准）；其绝对值是否可取为 0，在引力中是个非平凡问题。模式 $e^{-ipx}$ 的系数 $a$ 被解释为湮灭粒子（因为其时间因子是正频 $e^{-i\omega t}$），$a^\dagger$ 产生粒子；“正频–正能”的对应保证场算符不产生负能量态。

### 3. 复标量场与荷的量子化

复场可分解为两个实场 $\phi=(\phi_1+i\phi_2)/\sqrt2$，或写成

$$
\phi=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2\omega_{\mathbf p}}}
\left(a_{\mathbf p}e^{-ipx}+b_{\mathbf p}^\dagger e^{ipx}\right),
\qquad
\phi^\dagger=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2\omega_{\mathbf p}}}
\left(a_{\mathbf p}^\dagger e^{ipx}+b_{\mathbf p}e^{-ipx}\right).
$$

$a$ 湮灭“粒子”，$b^\dagger$ 产生“反粒子”，质量同为 $m$。$U(1)$ 变换 $\phi\to e^{i\alpha}\phi$ 使 $a$ 与 $b$ 带相反 Noether 荷：$Q=\int d^3x\,j^0=\int\frac{d^3p}{(2\pi)^3}(a_{\mathbf p}^\dagger a_{\mathbf p}-b_{\mathbf p}^\dagger b_{\mathbf p})$。这解释了为什么复场含有粒子-反粒子两套模式，而实场 $\phi=\phi^\dagger$ 的粒子是自己的反粒子（如中性 π 介子）。荷守恒与 $U(1)$ 对称性直接相关；若加上显式破坏该对称的项（如 Majorana 质量项），粒子数/荷可以改变，这在中微子物理中被实验检验。

### 4. Dirac 场的量子化：反对易与自旋统计

Dirac 场有两种显著不同的量子化方式，只有反对易给出能量正定且满足自旋统计的物理结果。以

$$
\mathcal L_D=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi
$$

的平面波展开（自旋标记 $s=1,2$）为

$$
\psi(x)=\int\frac{d^3p}{(2\pi)^3\sqrt{2\omega_p}}\sum_s
\left[u_s(p)a_{\mathbf p,s}e^{-ipx}+v_s(p)b_{\mathbf p,s}^\dagger e^{ipx}\right],
$$

$$
\bar\psi(x)=\int\frac{d^3p}{(2\pi)^3\sqrt{2\omega_p}}\sum_s
\left[\bar u_s(p)a_{\mathbf p,s}^\dagger e^{ipx}+\bar v_s(p)b_{\mathbf p,s}e^{-ipx}\right].
$$

量子化条件为等时反对易 $\{\psi_\alpha(t,\mathbf x),\psi_\beta^\dagger(t,\mathbf y)\}=\delta^3(\mathbf x-\mathbf y)\delta_{\alpha\beta}$，等价于 $\{a_{\mathbf p,s},a_{\mathbf q,r}^\dagger\}=(2\pi)^3\delta^3(\mathbf p-\mathbf q)\delta_{sr}$ 等。范数用 $u^\dagger u=2\omega_p$（相对论归一化），自旋求和

$$
\sum_s u_s(p)\bar u_s(p)=\not\!p+m,\qquad \sum_s v_s(p)\bar v_s(p)=\not\!p-m .
$$

反对易关系直接给出 Pauli 原理：$(a^\dagger_{\mathbf p,s})^2=0$。若改用对易，则能量为 $\int\omega(\# a^\dagger a-\#\text{负能})$ 无下界；反过来，把标量场用反对易会破坏正定能量（或在求和时出现反号）。这就是“自旋统计定理”的微扰/代数直觉版本：整数自旋用对易、半整数自旋用反对易，与洛伦兹协变、正能谱和微观因果性相容。场正则量子化中产生算符 $b^\dagger$ 对应的“负频部分”经重新定义为正能反粒子（正电子），这正是从 Dirac 海到 QFT 的转换。

### 5. 电磁场：规范与物理自由度

Maxwell 拉氏量 $\mathcal L=-\frac14F_{\mu\nu}F^{\mu\nu}$ 在 $A_\mu\to A_\mu+\partial_\mu\Lambda$ 下不变。正则量子化时 $A_0$ 没有共轭动量，说明规范是约束；必须选择规范并注意其物理后果：

- **库仑规范** $\nabla\cdot\mathbf A=0$：仅留两个横向偏振（$\epsilon_\lambda^\mu$，$\lambda=1,2$），$A^0$ 由瞬时库仑势决定；非相对论协变，但对哈密顿量显式含瞬时的库仑项。
- **协变 $R_\xi$ 规范**：加 $\mathcal L_{\rm gf}=-\frac{1}{2\xi}(\partial_\mu A^\mu)^2$，四分量都能有独立传播子 $\frac{-i}{k^2+i\epsilon}\left(\eta_{\mu\nu}-(1-\xi)\frac{k_\mu k_\nu}{k^2+i\epsilon}\right)$。光子只有两个物理偏振（非物理模式在物理振幅中抵消；Ward 恒等式保障 $S$ 矩阵与规范参数无关）。
- **轴向规范/光锥规范**：可消去非物理传播子，便于某些计算；也有非物理自由度之嫌。

量子化后的模式展开类似

$$
\mathbf A(\mathbf x,t)=\int\frac{d^3k}{(2\pi)^3\sqrt{2\omega_k}}
\sum_{\lambda=1,2}\boldsymbol\epsilon_\lambda(\mathbf k)
\left(a_{\mathbf k,\lambda}e^{-ikx}+a_{\mathbf k,\lambda}^\dagger e^{ikx}\right),
$$

$\omega_k=|\mathbf k|$，光子质量为零，产生两偏振态。光子无纵向/无标量物理极化是从规范与 Lorentz 协变中“选掉”的，不是经典 Poisson 括号的结论。光子数作为全局计数在协变规范中较微妙（规范依赖），但散射截面的物理结果不依赖规范。

### 6. 因果性与 Feynman 传播子

自由场的真空期望与传播子：

$$
\langle0|T\phi(x)\phi(y)|0\rangle=:D_F(x-y):
=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip(x-y)} .
$$

时间排序 $T$ 使 $x^0>y^0$ 时取 $\phi(x)\phi(y)$，反顺序取 $\phi(y)\phi(x)$；对费米子取带负号的排序。$i\epsilon$ 规定动量积分绕极点的路径，等价于 $t$-$x$ 因果边界条件：正频沿正向传播、负频沿反向传播，因而“正电子”等效为沿时间反方向走的粒子。显式地

$$
D_F(x-y)=\theta(x^0-y^0)\Delta^+(x-y)+\theta(y^0-x^0)\Delta^+(y-x),
$$

其中 $\Delta^+$ 是正频 Wightman 函数。从 $i\epsilon$ 还可读出 $D_F$ 是 Klein–Gordon 算符的 Green 函数：$(\Box+m^2)D_F(x)=-\text{i}$ 的 $\delta$ 型源项。类空分离时，传播子非零但**指数衰减**（$e^{-mr}$），不表示可超光速传递信息；场算符在类空分离下对易（标量）或反对易（Dirac 的 $\{\psi,\bar\psi\}$ 给出零/因果零），这种**微观因果性**使测量组合不能用来传信号。$m=0$ 时 $D_F\sim1/(4\pi^2(x^2-i\epsilon))$，仍有因果支持分析的必要。

对 Dirac 场，Feynman 传播子为

$$
S_F(x-y)=\langle0|T\psi(x)\bar\psi(y)|0\rangle
=\int\frac{d^4p}{(2\pi)^4}\frac{i(\not\!p+m)}{p^2-m^2+i\epsilon}e^{-ip(x-y)},
$$

动量空间为 $i(\not\!p+m)/(p^2-m^2+i\epsilon)$；QED 中光子传播子取 $F-M$ 规范为 $-i\eta_{\mu\nu}/(k^2+i\epsilon)$。这些传播子正是费曼规则中“内线”的因子。

### 7. 自由理论的结构：从 Fock 空间到关联函数

自由场的时间排序 $n$ 点 Green 函数由 Wick 定理完全决定：

$$
\langle0|T\phi(x_1)\cdots\phi(x_n)|0\rangle
=\sum_{\rm pairings}D_F(x_{i_1}-x_{i_2})\cdots
$$

（奇数点为 0；费米子每交换一次乘 $-1$）。这些关联函数的极点谱满足 Källén–Lehmann 表示：$\langle0|[\phi(x),\phi(y)]|0\rangle$ 由质量谱密度 $\rho(s)$ 积分给出；自由场是单质量壳 $\delta(s-m^2)$，因此谱密度是一根 $\delta$ 峰。相互作用场中单粒子仍是极点，但会有连续谱（多粒子阈值）——这是 LSZ 约化公式中把场乘上逆传播子取残数得到振幅的原因。

在路径积分语言，自由理论源泛函是

$$
Z_0[J]=\exp\!\left[-\frac12\int d^4x\,d^4y\,J(x)D_F(x-y)J(y)\right],
$$

其泛函导数给出上述 Wick 收缩；它也是下一节点“路径积分与生成泛函”的起点。最后提醒：这里的 $\phi$ 是相对论场算符（不是单粒子波函数），其 Lorentz 变换由自旋决定；场在 $t$ 与 $x$ 的是独立变量，正则对易是“等时”的，因而相对的（同时性的相对性不破坏协变）。不同规范下的光子传播子与 Fried–Yennie 规范等可由 Ward 恒等式联系。

## 关键推导与直觉

### 等时对易如何给出粒子谱

把场展开代入 $[\phi(t,\mathbf x),\pi(t,\mathbf y)]=i\delta^3(\mathbf x-\mathbf y)$。利用

$$
\int\frac{d^3p}{(2\pi)^3}e^{i\mathbf p\cdot(\mathbf x-\mathbf y)}=\delta^3(\mathbf x-\mathbf y),
$$

来自 $[a_{\mathbf p},a_{\mathbf q}^\dagger]$ 的贡献为

$$
\left(\frac{\omega_{\mathbf p}}{2\omega_{\mathbf p}}+\frac{\omega_{\mathbf p}}{2\omega_{\mathbf p}}\right)\delta^3(\mathbf x-\mathbf y)=i\delta^3(\mathbf x-\mathbf y),
$$

即由“正频/负频”各半贡献相加；模式归一化 $1/\sqrt{2\omega}$ 里的 $\omega$ 使 $[\phi,\dot\phi]$ 中的 $\omega$ 恰好抵消，结果是归一化的 $\delta$。同时 $[a_{\mathbf p},a_{\mathbf q}]=0$ 保证 $H$ 对角化。由此还可读出色散 $\omega=\sqrt{\mathbf p^2+m^2}$ 与群速度 $\mathbf v=\mathbf p/\omega<1$。

### 微观因果性为什么成立

对标量场，在 $x-y$ 类空时，$\Delta(x-y)=\langle0|[\phi(x),\phi(y)]|0\rangle=0$：不变地，由 $[\phi(a),\phi(b)]$ 的 Lorentz 不变性可知它只能依赖 $(x-y)^2$，类空区间 $<0$，且对等时为零的连续函数在类空间隔上恒为零（更一般可作 Lorentz 变换把类空间隔变为同时的类空点）。$\Delta$ 正比于

$$
\int\frac{d^3p}{(2\pi)^3\,2\omega_{\mathbf p}}
\left(e^{-ip\cdot(x-y)}-e^{ip\cdot(x-y)}\right),
$$

类空时是偶函数，两项相等且相消。费米子情况相应用反对易子的 $S$ 矩阵，$\{S(x),\bar S(y)\}=0$ 在类空分离亦为零。注意 $D_F$ 本身在类空不为零，这并不矛盾：$D_F$ 不是对易子（而是时间排序的真空期望），它编码的是“离线”的传播子而非可观测信号。传播子的指数衰减是有限质量场的关联长度 $\sim1/m$，在 QFT 的“局域性”中起重要作用；无质量场的长程尾巴正是 Coulomb 相互作用存在的场论根源。

### 为什么 Dirac 场必须反对易

从 Hamiltonian 的正定性出发：若 $b$ 型算符的共轭动量与 $b^\dagger$ 满足对易关系 $[b,b^\dagger]$，则能量中的 $-\omega b^\dagger b$ 分量无法被消除，能量无下界；换成反对易后，正规序能量

$$
H=\sum_{\mathbf p,s}\omega_{\mathbf p}
(a^\dagger_{\mathbf p,s}a_{\mathbf p,s}+b^\dagger_{\mathbf p,s}b_{\mathbf p,s})-\sum_{\mathbf p}\omega_{\mathbf p}
$$

中的负能部分被吸收进真空能，粒子数算符本身都是正定的。自旋统计的严格证明需要更仔细的公理（Pauli 定理、自旋-统计定理），但“能量有下界 + Lorentz 协变 + 局域性”已经迫使半整数自旋采用反对易。反对易还给出费米子环的 $-1$ 符号和 Pauli 原理，直接体现在多体统计和费曼图符号中。

### 复标量场为什么有两套粒子

复场的自由 Hamiltonian（正规序后）为 $H=\int\frac{d^3p}{(2\pi)^3}\omega(a^\dagger a+b^\dagger b)$。$a$ 与 $b$ 给出的两种粒子质量相同、自旋相同，但 $j^0$ 的积分中带相反符号，因此相对于 $U(1)$ 电荷相反：它们互为反粒子。若 $\phi$ 为实场 $\phi=\phi^\dagger$，则模式中 $b=a$，只有一套粒子，粒子与其反粒子相同。这说明“反粒子”不是新假设，而是复场 / 荷共轭结构的必然结果。若还允许 Majorana 质量项 $m\overline{\psi^c}\psi$，只有不带电的中性费米子才能是 Majorana；电子的带电性阻止它如此。

## 常见误区

- 误区：自由场论 = 单粒子相对论量子力学。 → 正解：自由场论已经是多粒子 Fock 空间，有场算符、产生/湮灭算符与真空，单粒子波函数只是其一个扇区。
- 误区：量子化中负频解带来负能量。 → 正解：负频解 $e^{ipx}$ 对应的 $b^\dagger$ 被解释为反粒子的产生，能量正；真空定义排除负能。
- 误区：传播子 $D_F$ 在类空分离不为零，意味着存在超光速信号。 → 正解：物理因果由对易子/反对易子保证类空为零；$D_F$ 是关联函数，不是传播信号的可测量；类空部分指数衰减。
- 误区：可以把 $a^\dagger$ 当成普通数字/概率幅。 → 正解：$a^\dagger$ 是算符，改变粒子数；粒子数与振幅由算符代数决定。
- 误区：真空中 $[a,a^\dagger]$ 的真空能可忽略，因为只是常数。 → 正解：在无引力、正规序的 QFT 中可减掉常数；但真空能是否真的可减、在引力与 Casimir 效应中会物理，不能一概而论。
- 误区：光子有三个偏振（“纵向”也可被量子化）。 → 正解：规范约束去掉两个非物理模式，只留两个横向物理偏振（在协变规范中纵向/时间模式在物理 $S$ 矩阵中抵消）。
- 误区：$D_F$ 中的 $i\epsilon$ 只是积分收敛的人为规定。 → 正解：$i\epsilon$ 对应正频/负频的正能选择、Feynman 边界条件，与反粒子/真空定义和因果律相关。

## 自查问题

1. 从标量场拉氏量出发写出模式展开与对易关系，说明 $1/\sqrt{2\omega}$ 来自何处，并验证色散关系。
2. 复标量场中粒子与反粒子的荷为何相反？$j^0$ 与 $U(1)$ 变换在 Fock 空间如何体现？
3. 为什么 Dirac 场用反对易关系？从能量正定和自旋统计的角度说明。
4. 写出标量场 Feynman 传播子并说明 $i\epsilon$ 与时间排序的含义；为何类空传播子非零不违反因果律？
5. Maxwell 场的物理自由度有多少？协变规范下非物理模式如何不影响物理结果？

（答案与解析见对应习题：`physics/quantum-field-theory/free-fields#1` 等。）
