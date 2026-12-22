---
id: physics/advanced-quantum-mechanics/second-quantization
title: 二次量子化
subject: physics
course: 高等量子力学
courseSlug: advanced-quantum-mechanics
order: 3
difficulty: 5
prerequisites: [physics/quantum-mechanics/identical-particles]
related: []
tags: [二次量子化, 产生湮灭算符, Fock空间, 场算符]
---

# 二次量子化

## 定位

多粒子系统的波函数必须满足交换对称性，粒子数还可能变化。二次量子化把单粒子波函数升格为场算符，用产生/湮灭算符在 Fock 空间上重写任意多体态与算符：统计性被编码进对易（反对易）关系，粒子数成为算符。它是多体物理（凝聚态、原子核、量子化学）与量子场论的共同语言，也是 Feynman 图组合规则的基础。

## 知识清单

- 全同粒子的对称化与反对称化波函数
- Fock 空间、真空、粒子数表象与占据数
- 玻色子/费米子的产生湮灭算符及 CCR/CAR
- 场算符 $\hat\psi(\mathbf x)$ 与粒子数密度
- 单体算符的二次量子化
- 两体相互作用与矩阵元
- 正规序与 Wick 定理
- 自旋统计定理与相对论场论的联系
- 典型应用：凝聚态多体、Hartree–Fock、配对、Jordan–Wigner

## 核心内容

### 1. Fock 空间与产生湮灭算符

选定单粒子基 $\{|i\rangle\}$（可以是位置、动量、自旋-轨道等。下文用 $\hbar=1$ 并略写算符 hat）。多粒子态用占据数 $|n_1,n_2,\dots\rangle$ 标记：玻色子 $n_i=0,1,2,\dots$；费米子 $n_i=0,1$。真空 $|0\rangle$ 满足 $a_i|0\rangle=0$。定义

$$
\text{玻色：}\ [a_i,a_j^\dagger]=\delta_{ij},\quad [a_i,a_j]=0,
$$
$$
\text{费米：}\ \{a_i,a_j^\dagger\}=\delta_{ij},\quad \{a_i,a_j\}=0 .
$$

其余对易（反对易）组合为零。由这些关系可推出

$$
|n_1n_2\cdots\rangle=\prod_i\frac{(a_i^\dagger)^{n_i}}{\sqrt{n_i!}}|0\rangle
$$

（玻色子；费米子 $n_i=0,1$ 且因子为 1）。玻色子 $a_i^\dagger|n_i\rangle=\sqrt{n_i+1}|n_i+1\rangle$，因而允许任意多粒子占据同一模式；费米子 $a_i^\dagger|n_i\rangle$ 在 $n_i=1$ 时为零，即 Pauli 不相容。粒子数算符 $N_i=a_i^\dagger a_i$、总粒子数 $N=\sum_iN_i$、总能量等都可以在这一表象中表示。

### 2. 场算符与位置表象

给定单粒子基函数 $\varphi_i(\mathbf x)$，定义场算符

$$
\hat\psi(\mathbf x)=\sum_i\varphi_i(\mathbf x)\,a_i,\qquad
\hat\psi^\dagger(\mathbf x)=\sum_i\varphi_i^*(\mathbf x)\,a_i^\dagger .
$$

它们满足

$$
[\hat\psi(\mathbf x),\hat\psi^\dagger(\mathbf y)]_{\mp}=\delta^3(\mathbf x-\mathbf y),
$$

其中 $-$ 为玻色子（对易）、$+$ 为费米子（反对易）。于是 $\hat\psi^\dagger(\mathbf x)|0\rangle$ 是在 $\mathbf x$ 产生一个粒子的态；$\hat\psi(\mathbf x)$ 是湮灭算符；不是“概率幅”。数密度算符

$$
\hat\rho(\mathbf x)=\hat\psi^\dagger(\mathbf x)\hat\psi(\mathbf x),
$$

总粒子数 $N=\int d^3x\,\hat\rho(\mathbf x)$。第一量子化中的任意多体波函数 $\Psi(\mathbf x_1,\dots,\mathbf x_N)$ 只是 Fock 矢量在 $N$ 粒子扇区的坐标表象，场算符的引入使不同 $N$ 的扇区可以统一处理。

### 3. 单体算符的二次量子化

设 $h$ 是单粒子算符（动能、外势等），矩阵元 $h_{ij}=\langle i|h|j\rangle$。其多体形式为

$$
\hat H_1=\sum_i h_{ii}a_i^\dagger a_i+\sum_{i\ne j}h_{ij}a_i^\dagger a_j
=\sum_{ij}a_i^\dagger h_{ij}a_j .
$$

例如自由粒子 $h=-\nabla^2/2m$ 或 $h=p^2/2m$，加上外势 $V(\mathbf x)$。单粒子基中的矩阵元让 $H_1$ 在 Fock 空间中作用于任意粒子数扇区。若取动量本征基，$\hat H_1=\sum_{\mathbf k,\sigma}\varepsilon_{\mathbf k}\,a^\dagger_{\mathbf k\sigma}a_{\mathbf k\sigma}$，立刻得到自由费米气体或玻色气体的能谱结构。

### 4. 两体相互作用

对两体势 $V(\mathbf x-\mathbf y)$，定义

$$
V_{ijkl}=\int d^3x\,d^3y\,\varphi_i^*(\mathbf x)\varphi_j^*(\mathbf y)V(\mathbf x-\mathbf y)\varphi_k(\mathbf x)\varphi_l(\mathbf y),
$$

则

$$
\hat H_{\rm int}=\frac12\sum_{ijkl}V_{ijkl}\,
a_i^\dagger a_j^\dagger a_l a_k .
$$

这里 $\frac12$ 来自把两个粒子作为不可区分对计数两次。费米子的算符次序（$a_i^\dagger a_j^\dagger a_l a_k$）已经包含了交换反对称性，计算矩阵元时必须保留由此产生的 $-1$ 符号。对接触势 $V=g\delta^3(\mathbf x-\mathbf y)$，在坐标表象中

$$
\hat H_{\rm int}=\frac{g}{2}\int d^3x\,
\hat\psi^\dagger(\mathbf x)\hat\psi^\dagger(\mathbf x)
\hat\psi(\mathbf x)\hat\psi(\mathbf x),
$$

对费米子它自动为零（同点两费米子密度为零），对玻色子它正是冷原子 BEC 中常用的接触相互作用。

### 5. 正规序与 Wick 定理

把产生算符移到湮灭算符左边（费米子交换时带负号）的操作称为正规序，记作 $:\cdots:$。正规序的真空期望为零。自由场的真空期望 $\langle0|\hat\psi(\mathbf x)\hat\psi^\dagger(\mathbf y)|0\rangle$ 不为零，但可写成正规序项加收缩（contraction）$C(\mathbf x-\mathbf y)$。Wick 定理说：自由场的时间排序乘积等于所有完全收缩与正规序项之和；对真空期望，只剩所有完全配对，例如

$$
\langle0|T\,\hat\psi(x_1)\hat\psi(x_2)\hat\psi(x_3)\hat\psi(x_4)|0\rangle
\propto G(x_1-x_2)G(x_3-x_4)
+G(x_1-x_3)G(x_2-x_4)+G(x_1-x_4)G(x_2-x_3),
$$

费米子各项带交换符号。$G$ 是自由传播子。这套组合学正是费曼图的来源：每条内线是一次收缩，每个相互作用顶点来自 $\hat H_{\rm int}$。

### 6. 为什么“二次”：从波函数到场

第一量子化的波函数 $\psi(\mathbf x)$ 是概率幅，满足薛定谔方程，粒子数固定为 1；二次量子化把 $\psi(\mathbf x)$ 换成算符 $\hat\psi(\mathbf x)$，薛定谔方程变成海森堡方程

$$
i\partial_t\hat\psi=[\hat\psi,\hat H],
$$

对玻色子它就是经典场的运动方程（如 Gross–Pitaevskii 方程的量子对应），对费米子则含反对易。名称是历史性的：它并非再做一次“波函数平方”，而是对场做一次重新量子化；数学上相当于把粒子数可变的多体 Fock 空间放在中心位置。相对论量子场论中，自旋统计定理进一步把“整数自旋用对易、半整数自旋用反对易”与洛伦兹协变、正能 спектр 和微观因果性联系起来；非相对论多体理论中则可根据需要分别构造玻色型或费米型场，反对易关系仍是费米统计的正确表达。

### 7. 典型应用

- 自由费米气体：填满动量空间直到 Fermi 动量，$N/V=k_F^3/(3\pi^2)$（自旋 1/2），$E/N=(3/5)E_F$。
- BEC 与超流：$N$ 个无相互作用玻色子占据同一单粒子态，宏观占据数导致序参量 $\langle\hat\psi\rangle\ne0$。
- Hartree–Fock 与配对：费米气基态用 Slater 行列式（占据数表象）表示；BCS 配对用 $a^\dagger_{\mathbf k\uparrow}a^\dagger_{-\mathbf k\downarrow}$ 构造。
- 自旋与费米子：一维 Jordan–Wigner 变换用非局域弦算符把自旋 $1/2$ 链映射为无自旋费米子，展示“局域自旋激发”的统计可转变。
- 量子场论：$\hat\psi$ 的时间排序关联函数即传播子，Wick 定理直接把微扰展开变成 Feynman 图。

## 关键推导与直觉

### 为什么费米子必须反对易

一个两费米子态 $a_1^\dagger a_2^\dagger|0\rangle$ 必须与交换后的 $a_2^\dagger a_1^\dagger|0\rangle$ 只差 $-1$（反对称）。若取 $\{a_i^\dagger,a_j^\dagger\}=0$，立刻有 $a_i^\dagger a_i^\dagger=0$，两个费米子不能占据同一模式；因此“反对易”就是“Pauli 原理 + 交换对称性”的算符化。玻色子态对称，用对易关系，$a_i^\dagger a_i^\dagger\ne0$ 允许任意占据。反对易关系还决定了 $n_i$ 只能取 0 或 1：$N_i^2=a_i^\dagger a_ia_i^\dagger a_i=a_i^\dagger(1-a_i^\dagger a_i)a_i=N_i$（费米），本征值只能 0、1。这些不是“符号约定”而是 Fock 空间结构的全部内容。

### 两体项为什么有 $\frac12$ 且写成 $a_i^\dagger a_j^\dagger a_la_k$

从多体矩阵元出发：$V=\frac12\sum_{i\ne j}v(\mathbf x_i-\mathbf x_j)$。单粒子基矩阵元把 $v$ 写成四个产生/湮灭算符；在对称（反对称）波函数中求和把 $i\ne j$ 的对配成 $(i,j)$ 与 $(j,i)$，恰好是 $\frac12$。因为 $V(\mathbf x-\mathbf y)$ 与 $\mathbf x\leftrightarrow\mathbf y$ 对称，$V_{ijkl}=V_{jikl}$（对费米子需相应符号）。坐标表象中 $\frac{g}{2}\int\hat\psi^\dagger\hat\psi^\dagger\hat\psi\hat\psi$ 的算符次序 $a_i^\dagger a_j^\dagger a_l a_k$（湮灭右算符先作用）确保作用在 Fock 态上时先湮灭 $k,l$ 再产生 $i,j$，与 $V_{ijkl}$ 的定义一致；次序若写反，费米子的符号与统计子空间都会错。

### 为什么二次量子化的 $H$ 自动包含统计

以接触相互作用为例，$\hat\psi^\dagger(\mathbf x)\hat\psi^\dagger(\mathbf x)$ 对费米子是零：因为 $\hat\psi$ 是费米型场，交换两个产生算符产生负号，于是同一位置产生两个相同态为零。对玻色子它不为零且给出 $N(N-1)$ 的增强。可见泡利原理不是后加的“规则”，而是场算符反对易性的代数后果。自由费米气体的枚举（每个动量模式最多一个人，按能量从低到高填）也由同一代数给出，不需要另外假定。

## 常见误区

- 误区：二次量子化就是把波函数平方。 → 正解：是把单粒子波函数升格为场算符，允许粒子数可变，态空间变为 Fock 空间。
- 误区：玻色对易关系与费米反对易关系只是人为约定，用哪一种都可以。 → 正解：它们由多体态的交换对称性决定；对易关系下允许的双占据在任何物理上错，等价于把费米子当玻色子。
- 误区：费米子的负号可以随手忽略。 → 正解：反对易导致多体矩阵元和微扰展开中的符号（费米子环的 $-1$、交换项）；忽略会得到错误的关联系数与能谱。
- 误区：$\hat\psi(\mathbf x)$ 就是单粒子波函数，$|\hat\psi|^2$ 是概率密度。 → 正解：$\hat\psi$ 是算符，$\hat\psi^\dagger\hat\psi$ 是数密度算符；单粒子波函数只是它在一个粒子扇区的矩阵元。
- 误区：二次量子化只适用于相对论量子场论。 → 正解：非相对论多体物理同样使用，而且最常用；相对论情形还要额外处理反粒子、正能要求与自旋统计。
- 误区：正规序只是把算符重新排列，没有物理。 → 正解：正规序以无相互作用真空为基准，消除真空零点收缩并定义物理能量/传播子；其真空能与真正的真空能（如引力中的 cosmological constant）不是一回事。

## 自查问题

1. 从交换对称性出发，说明玻色子与费米子的产生湮灭算符应满足对易还是反对易关系，并验证费米子 $n_i\in\{0,1\}$。
2. 写出单粒子 Hamilton 量的二次量子化形式，并说明矩阵元 $h_{ij}$ 的物理含义。
3. 两体相互作用项中 $\frac12$、算符次序 $a_i^\dagger a_j^\dagger a_la_k$ 与费米子符号各从哪里来？
4. 计算 $N$ 个玻色子在同一模式时 $\frac{U}{2}\hat a^\dagger\hat a^\dagger\hat a\hat a$ 的期望值，并与费米子比较。
5. 用 Wick 定理说明自由四阶关联函数如何被两两配对，与费曼图有什么关系？

（答案与解析见对应习题：`physics/advanced-quantum-mechanics/second-quantization#1` 等。）
