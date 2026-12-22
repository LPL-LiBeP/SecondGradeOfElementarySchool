---
id: physics/advanced-quantum-mechanics/dirac-equation
title: Dirac 方程与相对论性量子力学
subject: physics
course: 高等量子力学
courseSlug: advanced-quantum-mechanics
order: 4
difficulty: 5
prerequisites: [physics/quantum-mechanics/operators]
related: []
tags: [Dirac方程, 自旋, 相对论量子力学, 正电子]
---

# Dirac 方程与相对论性量子力学

## 定位

相对论能量-动量关系是 $E^2=p^2c^2+m^2c^4$。把它按第一量子化规则搬到方程里会遇到 Klein–Gordon 方程的负概率问题；Dirac 于 1928 年通过“对时间一阶、对空间也一阶”的线性化，构造出 $4\times4$ 矩阵方程，自动得到自旋 $1/2$ 与 $g=2$，并预言反粒子。它在非相对论极限还原为 Pauli 方程，带有自旋-轨道耦合与 Darwin 项；其负能解经二次量子化成为正电子，是通向相对论量子场论（见“自由场量子化”“QED”）的桥头堡。

## 知识清单

- 相对论波方程的动机与 Klein–Gordon 方程的问题
- Dirac 方程的构造：$\alpha,\beta$ 矩阵与 $\gamma$ 矩阵代数
- 协变形式、手征表示与 Majorana 表示
- 概率流守恒 $j^\mu=\bar\psi\gamma^\mu\psi\geq0$
- 自由平面波解：正能/负能、Dirac 旋量与完备关系
- 非相对论极限：Pauli 方程、Thomas 进动与 $g=2$、Darwin 项
- 中心势的 Dirac 能级与精细结构（氢原子）
- 电荷共轭与正电子（Dirac 海 → 场论解释）
- 相对论性量子力学的局限与量子场论的必要性

## 核心内容

### 1. 从 Klein–Gordon 到 Dirac

Klein–Gordon 方程是 $(\Box+m^2c^2/\hbar^2)\phi=0$，等价于能量关系 $E^2=p^2c^2+m^2c^4$。它的密度 $\rho=\frac{i\hbar}{2mc^2}(\phi^*\partial_t\phi-\phi\partial_t\phi^*)$ 不是正定的，不能作为单粒子概率密度；且有负能解。Dirac 的想法是找一阶方程

$$
i\hbar\frac{\partial\psi}{\partial t}=H\psi,\qquad H=c\,\boldsymbol\alpha\cdot\mathbf p+\beta mc^2,
$$

要求每个解也满足 $H^2=c^2p^2+m^2c^4$。这要求

$$
\alpha_i\alpha_j+\alpha_j\alpha_i=2\delta_{ij},\qquad
\alpha_i\beta+\beta\alpha_i=0,\qquad \beta^2=1 .
$$

系数不能是数，必须是至少 $4\times4$ 的矩阵。可以写成块形式

$$
\boldsymbol\alpha=\begin{pmatrix}0&\boldsymbol\sigma\\ \boldsymbol\sigma&0\end{pmatrix},
\qquad
\beta=\begin{pmatrix}1&0\\0&-1\end{pmatrix},
$$

其中 $\boldsymbol\sigma$ 是 Pauli 矩阵。由 $\gamma^0=\beta$、$\gamma^i=\beta\alpha_i$ 定义 Dirac 矩阵，则 $\{\gamma^\mu,\gamma^\nu\}=2\eta^{\mu\nu}$，方程协变地写成

$$
(i\hbar\gamma^\mu\partial_\mu-mc)\psi=0\qquad(\text{自然单位 }i\not\!\partial\,\psi=m\psi).
$$

常用表示有两种：手征（Weyl）表示 $\gamma^0=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，$\gamma^i=\begin{pmatrix}0&\sigma^i\\-\sigma^i&0\end{pmatrix}$，块对角化 $(\not\!p-m)$ 可看清两分量手征场；Dirac 表示即上面的 $\alpha,\beta$ 块形式，便于取非相对论极限。电荷共轭与 Majorana 条件的存在依赖时空维度与 $C$ 矩阵的具体性质。

### 2. 概率流守恒

四分量旋量 $\psi$ 的 Hermite 共轭记为 $\psi^\dagger$，Dirac 伴随 $\bar\psi=\psi^\dagger\gamma^0$。由方程及其共轭可得

$$
\partial_\mu j^\mu=0,\qquad j^\mu=c\,\bar\psi\gamma^\mu\psi,
\qquad j^0=c\,\psi^\dagger\psi\ge0 .
$$

于是 $j^0/c=|\psi|^2$ 是正定概率密度，这满足了 Klein–Gordon 所缺的要求。守恒的成立依赖 $\gamma^\mu$ 的 Hermiticity 关系 $\gamma^{\mu\dagger}=\gamma^0\gamma^\mu\gamma^0$。它同时提示：粒子的“流”由四分量旋量的双线性式给出，负能解若按单粒子解释会带来问题，必须重新解释为反粒子。

### 3. 平面波解与旋量完备性

自由方程的解取 $\psi=u(p)e^{-ip_\mu x^\mu/\hbar}$ 与 $\psi=v(p)e^{+ip_\mu x^\mu/\hbar}$，其中 $p^0=+\sqrt{E_p^2}/c$，$E_p=\sqrt{\mathbf p^2c^2+m^2c^4}$。于是

$$
(\not\!p-mc)u(p)=0,\qquad (\not\!p+mc)v(p)=0 .
$$

在 $e^+e^-$ 等过程中常用旋量完备关系

$$
\sum_s u_s(p)\bar u_s(p)=\not\!p+mc,\qquad
\sum_s v_s(p)\bar v_s(p)=\not\!p-mc
$$

（$\hbar=c=1$ 时 $\not\!p=\gamma^\mu p_\mu$、$p^2=m^2$）。Dirac 旋量有 4 个独立分量：两个正能自旋态（自旋在静止系有 $\pm1/2$，可用 $\sigma\cdot\hat p$ 的本征值标记螺旋度）和两个负能态。正能投影算符

$$
P_+(p)=\frac{\not\!p+m}{2m},\qquad P_-(p)=\frac{-\not\!p+m}{2m}
$$

满足 $P_\pm^2=P_\pm$、$P_+P_-=0$、$P_++P_-=1$。重子数与电荷流 $j^\mu$ 对负能解与正能解的符号不同，这使“负能态空穴”被解释为带正电的反粒子（正电子）。

### 4. 非相对论极限：Pauli 方程与 $g=2$

把 $\psi$ 写成上下两个两分量旋量，取 $\psi=e^{-imc^2t/\hbar}(\phi,\chi)$，并在外电磁势 $A^\mu$ 中作最小耦合 $\mathbf p\to\mathbf p-q\mathbf A$。在低能极限，下分量被下式决定：

$$
\chi\simeq\frac{\boldsymbol\sigma\cdot(\mathbf p-q\mathbf A)}{2mc}\phi ,
$$

消去 $\chi$ 并保留到 $v^2/c^2$ 阶，得 Pauli 方程

$$
i\hbar\partial_t\phi=\left[\frac{(\mathbf p-q\mathbf A)^2}{2m}-\frac{q\hbar}{2m}\boldsymbol\sigma\cdot\mathbf B
+q\hbar\phi_{\rm el}+\text{其他项}\right]\phi .
$$

最后一项是电势，磁矩项可写成 $-\boldsymbol\mu\cdot\mathbf B$，于是 $\boldsymbol\mu=g\frac{q}{2m}\mathbf S$，而 Dirac 方程给出 $g=2$（$S=\hbar\sigma/2$）。这并非额外输入：相对论不变性加上线性化已经把自旋与磁矩耦合固定。展开中还出现自旋-轨道项

$$
H_{\rm so}=\frac{q\hbar}{4m^2c^2}\boldsymbol\sigma\cdot(\mathbf E\times\mathbf p),
$$

它在中心势 $\mathbf E=-\nabla\phi_{\rm el}$ 下就是 $\propto\mathbf L\cdot\mathbf S$ 的耦合（因子来自 Thomas 进动修正），以及 Darwin 项 $-\frac{\hbar^2}{8m^2c^2}\nabla^2\phi_{\rm el}$，后者只对 $s$ 波有贡献。量子电动力学修正把这修成 $g=2(1+a)$，$a$ 是小量（见 QED 节）。

### 5. 氢原子精细结构与能级

对中心库仑势，Dirac 方程可精确求解（Dirac–Coulomb 问题），其能级（除 Lamb 位移等 QED 修正外）依赖 $n$ 与 $j$：

$$
E_{nj}=\frac{mc^2}{\sqrt{1+\dfrac{\alpha^2}{\left(n-\delta\right)^2}}},
\qquad
\delta=j+\tfrac12-\sqrt{\left(j+\tfrac12\right)^2-\alpha^2},
$$

其中 $\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}\approx1/137$。展开到 $\alpha^4$ 阶：

$$
E_{nj}\simeq-\frac{mc^2\alpha^2}{2n^2}
-\frac{mc^2\alpha^4}{2n^4}\left(\frac{n}{j+\frac12}-\frac34\right)+O(\alpha^6).
$$

第二项给出精细结构：例如 $2P_{1/2}$ 与 $2P_{3/2}$ 劈裂、$2S_{1/2}$ 与 $2P_{1/2}$ 在 Dirac 理论中恰好简并（这一“意外简并”只有 Lamb 位移才打破）。$j=1/2$ 与 $j=3/2$ 的差对应经典的自旋-轨道能与相对论动能修正；具体数值尺度 $\Delta E\sim mc^2\alpha^4/32\approx4.5\times10^{-5}\,\mathrm{eV}$，即约 $10.9\,\mathrm{GHz}$ 的光子。注意能级还含反粒子贡献与负能态结构：Dirac 方程若只当单粒子理论，负能态会导致“能量无下界”的困难。

### 6. 负能解、正电子与从单粒子到场论

Dirac 最初用“Dirac 海”图像：真空是全部负能态被填满，激发一个负能电子到正能态留下空穴，空穴表现为带相反电荷、正质量的粒子——正电子（Anderson，1932）。现代观点是：Dirac 方程是相对论量子场的经典运动方程（或单粒子方程），对其二次量子化后，正能解对应粒子、负能解在反粒子算符的重新定义下对应正能的反粒子；真空是所有正能粒子算符为零的态。这一“重新解释”避免了无限海与单粒子负能态：

$$
\psi(x)=\int\frac{d^3p}{(2\pi)^{3/2}}\frac{1}{\sqrt{2E_p}}
\sum_s\left[u_s(p)a_s(\mathbf p)e^{-ip\cdot x}+v_s(p)b_s^\dagger(\mathbf p)e^{+ip\cdot x}\right],
$$

$a$ 湮灭粒子（电子）、$b^\dagger$ 产生反粒子（正电子），费米型反对易关系保证正确统计。反粒子质量等于粒子，电荷相反；电荷共轭把粒子与反粒子互换。

关于 Majorana 情形：若费米子不带电荷（或质量项中相位合适），可满足 $\psi=\psi^c$ 的中性 Majorana 场，这是可能的；带电费米子（如电子）不能是 Majorana。中微子是否为 Majorana 仍是实验问题（无中微子双 beta 衰变），不要把它当成既定事实。

### 7. 相对论性单粒子理论的边界

能量 $E\ge mc^2$，形成能量为 $2mc^2$ 的粒子-反粒子对在能动量守恒下允许；因此“单粒子”概念只在 $E$ 远低于对产生阈值时成立。相对论性量子力学因此不是最终理论：必须使用多粒子 Fock 空间与量子场论；Dirac 方程只是自由电子场的一次量子化方程，其传播子与顶点由 QED 的 Feynman 规则给出。高能时的特征尺度还有 Compton 波长 $\hbar/mc$ 与 Zitterbewegung 的 $\sim\lambda_C$ 振幅（对电子约 $3.9\times10^{-13}\,\mathrm{m}$），这些都是“位置算符不再可对易”的体现。

## 关键推导与直觉

### 为什么需要 $4\times4$ 矩阵与 $\gamma$ 代数

要求 $H^2=c^2\mathbf p^2+m^2c^4$ 对任意 $\mathbf p$ 成立，需要 $\alpha_i\alpha_j+\alpha_j\alpha_i=2\delta_{ij}$、$\alpha_i\beta+\beta\alpha_i=0$、$\beta^2=1$。取迹：$2\mathrm{Tr}\,\alpha_i^2=N$，而 $\alpha_i\alpha_i=1$，故 $N$ 为偶数。最小 $2\times2$ 不可能（只有三个 Pauli 矩阵且 $\beta$ 须与三个都反对易，2×2 中不存在这样的非标量矩阵），最小是 $4\times4$。这个推导说明 $4$ 分量旋量是线性化＋相对论色散的必然结果，而不是“天外飞来的”自旋。$\gamma$ 代数则是把 $\alpha,\beta$ 重整为协变的形式，便于洛伦兹变换与迹计算。

### 从 Dirac 到 Pauli：自旋与 $g=2$ 怎么出现

把外场中的 Dirac 方程分成上下分量，$\chi\approx\frac{\sigma\cdot\pi}{2mc}\phi$。消去 $\chi$ 时分母 $(2mc)^2$ 给出 $1/c^2$ 修正；$\pi=\mathbf p-q\mathbf A$ 的平方产生 $\sigma\cdot\mathbf B$ 交叉项，其系数为 $\frac{q\hbar}{2mc}\sigma$，于是磁场耦合 $-\mu\cdot B$ 中 $\mu=g\frac{q}{2m}S$ 给出 $g=2$。如果把 $S=\sigma/2$（$\hbar=1$）与 $q$ 的符号带上，可得自旋磁矩约为一个 Bohr 磁子。这个 $g=2$ 是相对论性量子力学的“成功预言”；实验上 $g/2-1\approx1.16\times10^{-3}$，由 QED 的圈修正解释。

### 负能态为什么不是灾难

$x=0^+$ 的展开里 $e^{-ip\cdot x}$ 中 $p^0=-E_p<0$ 对应负能解。单粒子图像下它们能量无下界；从场论看，它们对应反粒子的产生算符 $b^\dagger$（时间因子 $e^{+iE_pt}$），并非“负能量粒子”。真空定义 $a|0\rangle=b|0\rangle=0$，能量是正定的。这一点是理解 Dirac 海、CPT 与传播子 $S_F$ 中正负频部分的关键。

## 常见误区

- 误区：Dirac 方程是对时间一阶、对空间二阶；或 Klein–Gordon 方程也一阶。 → 正解：Dirac 对两者都一阶，系数是矩阵；Klein–Gordon 对时间二阶、空间二阶，因此失去正定密度。
- 误区：Dirac 方程预言自旋，是把自旋“加”进去的。 → 正解：自旋是相对论 + 线性化的结果，$\boldsymbol\sigma$ 矩阵在自动出现的四分量结构里；Dirac 还自动给出 $g=2$。
- 误区：负能态就是负能量粒子，必须被排除。 → 正解：场论中它们是反粒子（正能）的来源；单粒子图像失效，需多粒子 Fock 空间。
- 误区：$2S_{1/2}$ 与 $2P_{1/2}$ 的简并是 Lamb 位移造成的。 → 正解：Dirac 理论已给出这部分简并（$j=1/2$ 的能级相同）；Lamb 位移是 QED 修正打破它。
- 误区：Dirac 方程中的 $\psi$ 与薛定谔波函数一样是概率幅，$|\psi|^2$ 总是概率。 → 正解：四分量 $\psi$ 是旋量，$j^0=\psi^\dagger\psi\ge0$ 是时间分量；其空间分量构成四维流，波动振幅在相对论下必须与反粒子/多粒子解释结合。
- 误区：$g=2$ 精确成立。 → 正解：Dirac 理论给 $g=2$，但 QED 辐射修正给出 $a_e=(g-2)/2\approx\alpha/(2\pi)+O(\alpha^2)\approx0.00116$，实验高精度验证。

## 自查问题

1. 写出 $\alpha,\beta$ 满足的代数关系，并说明为什么不能只用 $2\times2$ 矩阵；在 Dirac 表示下给出它们的块形式。
2. 写出 Dirac 方程的协变形式以及 $\gamma$ 矩阵的反对易关系；说明 $\bar\psi$ 的定义与 $j^\mu$ 的守恒。
3. 正能旋量的完备关系是什么？为什么负能解在现代场论中解释为反粒子？
4. 从 Dirac 方程取非相对论极限，说明 $g=2$ 的磁矩项、自旋-轨道耦合与 Darwin 项如何出现。
5. 氢原子精细结构能级 $E_{nj}$ 的形式是什么？说明它相对 Bohr 能级增加了哪些物理效应。

（答案与解析见对应习题：`physics/advanced-quantum-mechanics/dirac-equation#1` 等。）
