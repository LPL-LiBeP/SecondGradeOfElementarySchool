---
id: physics/electrodynamics/field-lagrangian
title: 经典场论与电磁场拉格朗日量
subject: physics
course: 电动力学
courseSlug: electrodynamics
order: 7
difficulty: 5
prerequisites: [physics/electrodynamics/relativity-em, physics/theoretical-mechanics/lagrangian-mechanics]
related: []
tags: [经典场论, 电磁场拉格朗日量, 规范不变性, Noether定理]
---

# 经典场论与电磁场拉格朗日量

## 定位

把拉格朗日力学的变分原理推广到连续场，写出电磁场（及与带电物质耦合）的作用量，从对称性导出守恒律与规范结构。它是粒子物理标准模型、规范场论与格点场论的概念起点，也是理解“为什么 Maxwell 方程是这样”的框架。

## 知识清单

- 连续场的作用量、拉格朗日密度与场方程（Euler–Lagrange 场方程）
- 电磁场规范不变性 $A^\mu\to A^\mu+\partial^\mu\chi$
- 自由电磁场的拉格朗日密度 $-\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}$（自然单位制约定）
- 与物质耦合 $\mathcal L_{\rm int}=-j^\mu A_\mu$；带电标量场、Dirac 场（提及）
- Noether 定理：能量–动量张量、电荷守恒
- 能量密度、Poynting 矢量与 Maxwell 应力张量
- 规范场论起点：$U(1)$ 局部规范、场强 $F=dA$；Abelian 情形
- 质量项与 Proca 拉格朗日（规范不变性禁止光子质量项）
- 与量子场论的联系（场的量子化、光子）

## 核心内容

### 1. 场论变分原理

把力学中的 $q_i(t)$ 换成连续场 $\phi(x)$，作用量

$$
S[\phi]=\int\mathcal L(\phi,\partial_\mu\phi)\,d^4x,
$$

其中 $\mathcal L$ 为**拉格朗日密度**。固定边界、取变分得**场方程**

$$
\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}
-\frac{\partial\mathcal L}{\partial\phi}=0.
$$

例如自由标量场 $\mathcal L=\frac12(\partial_\mu\phi\partial^\mu\phi-m^2\phi^2)$ 给出 Klein–Gordon 方程 $(\Box+m^2)\phi=0$。场论把“一个自由度”变为“每点一个自由度”，因此场方程是连续无穷变量的方程，而守恒律表现为局域守恒流。

### 2. 电磁场规范不变性

四维势 $A^\mu=(\phi/c,\mathbf A)$ 的定义具有规范自由度：

$$
A^\mu\to A^\mu+\partial^\mu\chi,\qquad
F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu
$$

在变换下不变（$F_{\mu\nu}$ 本身不是规范不变势，但场张量是）。因此电磁场的拉格朗日量只能依赖 $F_{\mu\nu}$，不能依赖 $\mathbf A$ 本身。这个要求几乎唯一确定自由场形式：

$$
\mathcal L_{\rm em}=-\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}
=\frac{\varepsilon_0}{2}\left(E^2-c^2B^2\right).
$$

（不同单位制下系数不同，这里采用 SI 的 $F^{\mu\nu}$ 定义；自然单位制 $c=\mu_0=\varepsilon_0=1$ 下为 $-\frac14F_{\mu\nu}F^{\mu\nu}$。）由它对 $A$ 变分即得无源 Maxwell 方程：$\partial_\mu F^{\mu\nu}=0$。由于 $\mathcal L_{\rm em}$ 不含速度以外的“势”，规范不变性直接禁止质量项。

### 3. 与物质耦合

自由粒子（电荷 $q$、质量 $m$）的作用量

$$
S_{\rm matter}=\int\left(-mc^2\sqrt{1-\frac{v^2}{c^2}}\right)dt
$$

在加入电磁场后取最小耦合

$$
S_{\rm int}=-q\int A_\mu dx^\mu
=\int\left(q\mathbf A\cdot\mathbf v-q\phi\right)dt,
\qquad
\mathcal L_{\rm int}=\mathbf J\cdot\mathbf A-\rho\phi
=-j^\mu A_\mu.
$$

于是拉格朗日密度

$$
\mathcal L=-\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}
-j^\mu A_\mu,
$$

给出 Maxwell 方程 $\partial_\mu F^{\mu\nu}=\mu_0 j^\nu$ 与 Lorentz 力方程。注意 $A_\mu j^\mu$ 本身在 $\chi$ 变换下改变 $\partial_\mu(\chi j^\mu)$，但利用 $\partial_\mu j^\mu=0$ 与全导数项，作用量不变；这一“需要电荷守恒来保持规范不变”的结构极为深刻，也是规范理论中 Ward 恒等式的雏形。

对 Dirac 场，$\mathcal L=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi$ 的最小耦合 $\partial_\mu\to\partial_\mu+iqA_\mu$ 产生同样形式。这解释了“局部 $U(1)$ 规范不变性$\Rightarrow$ 必须存在光子场”的逻辑：若要求 $\psi$ 的相位可以在每点独立改变，$\partial_\mu$ 必须配一个变换后的联络 $A_\mu$。

### 4. Noether 定理与守恒流

若作用量在连续变换 $\phi\to\phi+\epsilon\,\delta\phi$ 下不变，则有局域守恒流 $j^\mu$ 满足 $\partial_\mu j^\mu=0$。对 $U(1)$ 相位对称性，Noether 流就是电荷电流；对时空平移对称性，对应的流是能量–动量张量 $T^{\mu\nu}$，守恒方程 $\partial_\mu T^{\mu\nu}=0$ 给出能量与动量守恒。电磁场的正则能量–动量张量

$$
T^{\mu\nu}=\frac{1}{\mu_0}\left(F^{\mu\alpha}F^\nu{}_\alpha-\frac14\eta^{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\right)
$$

（对称化后）的时间-时间分量给出能量密度

$$
u=\frac{\varepsilon_0}{2}E^2+\frac{1}{2\mu_0}B^2,
$$

时间-空间分量给出 Poynting 矢量 $\mathbf S=\mathbf E\times\mathbf B/\mu_0$。于是前面章节的 Poynting 定理、Maxwell 应力张量都统一为 $\partial_\mu T^{\mu\nu}=0$ 的分量表述。对称化的 $T^{\mu\nu}$ 还包含电磁场的应力（对导体的辐射压），可通过空间分量 $(ij)$ 读出。

### 5. 规范对称与质量项

若给光子加质量项 $\mathcal L\supset\frac12m_\gamma^2 A_\mu A^\mu$，它在 $\chi$ 变换下变为非零项，破坏局部规范不变性；故标准模型拉格朗日量中没有光子质量项。质量若存在也只能由 Higgs 机制等动力学产生（对 W/Z 玻色子），光子保持无质量。若把 $j^\mu A_\mu$ 视为规范不变性“需要”

$$
\delta S=-\int j^\mu\partial_\mu\chi\,d^4x
=\int(\partial_\mu j^\mu)\chi\,d^4x,
$$

则 $\delta S$ 为零要求 $\partial_\mu j^\mu=0$：电荷守恒与规范不变性互相制约。同理，量子化时 Ward 恒等式保证费曼图的规范无关性。历史上 Heaviside、Lorentz 等人用四维形式整理电动力学，而完整的经典场论框架由后来的相对论量子力学与场论发展起来。

### 6. 连续场的正则量子化（简述）

把场变量看作无穷多个谐振子的集合：展开为模 $\phi=\sum_k(a_ke^{ikx}+a_k^*e^{-ikx})/\sqrt{\cdots}$，正则动量 $\pi=\partial\mathcal L/\partial\dot\phi$，量子化 $[a_k,a_{k'}^\dagger]\propto\delta_{kk'}$。电磁场的每个 $\mathbf k$、每个偏振给出光子自由度；能量 $E=\hbar\omega$。这个“模式展开 + 量子化”结构就是上一节“小振动简正模”的连续场版本，也是为什么“场”能同时描述粒子与波。

## 关键推导与直觉

### 为什么自由场需要 $F_{\mu\nu}$ 这个组合

$\partial_\mu A_\nu-\partial_\nu A_\mu$ 是 $A_\mu$ 的“旋转”，正是唯一不依赖规范选择、且在 Lorentz 变换下协变的二阶导数组合；$\mathcal L$ 取它的平方是二次型最一般（再要求 Lorentz 不变与规范不变）的形式。把 $\mathbf E,\mathbf B$ 用 $A$ 表示，就是 $\frac{\varepsilon_0}{2}(E^2-c^2B^2)$：动能项（电场）为正、磁势项为负，符号由 Lorentz 度规决定。Euler–Lagrange 方程给出 Maxwell 场方程，这一“作用量→方程”的路线使电动力学成为规范理论的模板。

### 为什么规范对称性“需要”电荷守恒

作用量中耦合项 $j^\mu A_\mu$ 在 $A_\mu\to A_\mu+\partial_\mu\chi$ 下变化为 $j^\mu\partial_\mu\chi$。若 $j^\mu$ 守恒，这一项可分部积分成全导数，作用量不变（边界项忽略）；如果不守恒，规范变换会改变物理。故电荷守恒是规范对称性自洽性的必要条件，反之 Noether 定理从全局 $U(1)$ 对称性导出它。

### Noether 流与物理量的统一

能量–动量张量的 $T^{00}$ 是能量密度、$T^{0i}$ 是能流（乘 $c$ 后即 Poynting 矢量）、$T^{ij}$ 是动量流（应力）。$\partial_\mu T^{\mu\nu}=0$ 的 $\nu=0$ 分量正是“能量密度变化率 + 能流散度 = 0”的 Poynting 定理；$\nu=i$ 分量是动量守恒，对应 Maxwell 应力张量与辐射压。把场当作物质后，能量、动量、应力都从“连续的场”中读出，这是场论的核心观念。

## 常见误区

- **误区：电磁场的拉格朗日量中可以有 $A_\mu A^\mu$ 这样的质量项，只要写好系数就行。** → 正解：质量项破坏局部规范不变性，也会使场方程出现不自然的约束；无质量光子由规范对称性保护。
- **误区：规范变换改变物理场。** → 正解：规范变换只改变 $A_\mu$，不改变 $F_{\mu\nu}$ 与可观测物理；但规范固定会影响计算与量子化方式。
- **误区：Noether 定理只给出总电荷守恒，不涉及局域性。** → 正解：连续对称性给出**局域**守恒流 $\partial_\mu j^\mu=0$，总电荷 $Q=\int j^0d^3x$ 守恒是其积分形式。
- **误区：场论中的“空间平移”与“时间平移”给出同一个守恒律。** → 正解：时间平移给出能量守恒（$T^{00}$），空间平移给出动量守恒（$T^{0i}$），转动给出角动量，都对应不同的时空对称性。
- **误区：$\mathcal L_{\rm em}=-\frac14 F^2$ 在所有单位制下都成立。** → 正解：自然单位制下如此，SI 下需带 $1/\mu_0$（并注意 $F$ 中 $E$ 除以 $c$ 的定义差异），换单位制必须统一 $F$ 的定义。
- **误区：Maxwell 应力张量只是计算力的技巧，与场论无关。** → 正解：它就是电磁场能量–动量张量的空间部分，$\partial_\mu T^{\mu\nu}=0$ 是 Noether 定理的结果，其物理是场的动量守恒。

## 自查问题

1. 写出连续场的 Euler–Lagrange 方程，并用自由标量场验证 Klein–Gordon 方程。
2. 为什么电磁场拉格朗日量只能依赖 $F_{\mu\nu}$？规范不变性如何限制其形式？
3. 写出电磁场与物质的最小耦合作用量，说明它如何给出 Maxwell 方程与 Lorentz 力。
4. 由 Noether 定理说明 $T^{\mu\nu}$ 与电荷守恒流 $j^\mu$ 的来源。
5. 质量项为何被规范对称性禁止？这与光子的无质量有什么关系？
6. 电磁场能量密度与 Poynting 矢量如何从 $T^{\mu\nu}$ 读出？
