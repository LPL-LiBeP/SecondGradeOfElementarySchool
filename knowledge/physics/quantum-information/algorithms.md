---
id: physics/quantum-information/algorithms
title: 量子算法
subject: physics
course: 量子信息与量子计算
courseSlug: quantum-information
order: 3
difficulty: 4
prerequisites: [physics/quantum-information/gates]
related: []
tags: [Deutsch-Jozsa, Shor算法, Grover算法, 量子加速]
---

# 量子算法

## 定位

有了量子比特、量子门与测量，下一步是理解哪些计算问题可被量子线路加速、为什么加速。本节以 Deutsch–Jozsa、Simon、Shor、Grover 与量子相位估计为主线，区分查询复杂度与门复杂度，说明量子傅里叶变换（QFT）与相位回踢的作用，并讨论量子模拟与线性系统算法的前提。它也强调边界：量子计算并不自动解决 NP 完全问题，速度提升既可能是指数级，也可能只是二次，读出的限制往往决定算法是否真正有用。

## 知识清单

- 计算问题、BQP 与查询复杂度
- 相位回踢与 Deutsch–Jozsa 算法
- Bernstein–Vazirani 与 Simon 算法
- 量子傅里叶变换与相位估计；Shor 阶寻找
- Grover 搜索、振幅放大与查询下界
- 哈密顿量模拟、线性系统算法与读出问题
- 变分算法、采样与 NISQ 图景
- 量子加速的来源与局限

## 核心内容

### 1. 计算模型、复杂度与查询模型

经典确定性计算类 P、概率多项式时间 BPP 与量子有界错误多项式时间 BQP 是讨论“能做什么”的框架。BQP 中的算法须在多项式门数内、以至少 $2/3$ 的正确概率给出答案。已知 $P\subseteq BPP\subseteq BQP\subseteq PSPACE$；一般相信 BQP 与 NP 不可比，但未证明。因此“量子计算机可解 NP 完全问题”并非已知事实，多数 NP 完全问题的量子算法只给出 Grover 型平方根加速，而非多项式。

算法分析还常用**查询模型**（黑箱模型）：可调用一个已知函数的酉算符 $O_f|x\rangle|y\rangle=|x\rangle|y\oplus f(x)\rangle$，不计其内部实现，只数调用次数。查询下界是信息论下界；若某问题在查询模型中需要指数次调用，而量子只需多项式，则即使把实现算进去，经典黑箱算法也无法竞争；但这不自动排除实际问题的经典算法（实际问题可能利用结构，黑箱模型不允许）。

### 2. 相位回踢与 Deutsch–Jozsa

**相位回踢（phase kickback）**是量子算法最基本的“杠杆”：若目标比特处于 $U$ 的本征态 $|\psi\rangle$，$U|\psi\rangle=e^{i\varphi}|\psi\rangle$，则受控 $U$ 使

$$
(\alpha|0\rangle+\beta|1\rangle)|\psi\rangle
\ \longmapsto\
(\alpha|0\rangle+\beta e^{i\varphi}|1\rangle)|\psi\rangle.
$$

本征相位被“踢回”控制比特，而目标态没有被测量破坏或改变。特别地，取 $U=X$、$|\psi\rangle=|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$ 时，$X|-\rangle=-|-\rangle$，控制比特获得 $-1$ 的相位。更一般地，若把 $U$ 替换为 $e^{2\pi i\phi}$ 的本征相位，控制比特会获得 $e^{2\pi i\phi}$ 的相位，这正是相位估计能够读取本征值的机制。

Deutsch–Jozsa 问题：$f:\{0,1\}^n\to\{0,1\}$ 承诺为常数或平衡（恰有一半输入输出 1）。经典确定性算法最坏需 $2^{n-1}+1$ 次查询；量子线路只需一次。步骤：初始化 $|0\rangle^{\otimes n}|1\rangle$；对全部 n+1 比特施加 H，辅助比特变 $|-\rangle$；调用 $O_f$，由相位回踢得

$$
\frac{1}{\sqrt{2^n}}\sum_{x\in\{0,1\}^n}(-1)^{f(x)}|x\rangle\,|-\rangle.
$$

再对前 n 比特施加 H。若 $f$ 恒定，态为 $\pm|0\rangle^{\otimes n}$；若 $f$ 平衡，则 $|\sum_x(-1)^{f(x)}|^2$ 的幅度中 $x=0$ 处为零，H 变换后 $|0\rangle$ 的概率为零。测量全零即判为常数，否则（在无噪声下）平衡。核心不是“一次查询得到所有函数值”，而是用 Hadamard 干涉把 $f$ 的全局性质（恒常还是平衡）编码进一个基态的幅度。Bernstein–Vazirani 进一步用一次查询恢复 $f(x)=a\cdot x$ 的隐藏串 $a$。

### 3. Simon 算法与周期、阶的量子求法

Simon 问题：给定 $f:\{0,1\}^n\to\{0,1\}^n$，承诺存在非零 $s$ 使 $f(x)=f(y)\iff y=x\oplus s$，求 $s$。经典算法在查询模型中最坏需要指数次（随机算法也需约 $2^{n/2}$ 量级），而量子线路只用 $O(n)$ 次查询与量子傅里叶部分：对两个寄存器调用 $O_f$ 制备

$$
\frac{1}{\sqrt{2^n}}\sum_x|x\rangle|f(x)\rangle
=\frac{1}{\sqrt2}\left(|x\rangle+|x\oplus s\rangle\right)|f(x)\rangle
\ \text{（对每个 }f(x)\text{ 分组）}.
$$

测量第二寄存器后，第一寄存器成为 $(|x\rangle+|x\oplus s\rangle)/\sqrt2$。对第一寄存器施加 H 并测量，得到满足 $y\cdot s=0\pmod2$ 的 $y$，概率均匀。重复 $O(n)$ 次得到 $n-1$ 个独立线性约束，用经典线性代数解出 $s$。这里 QFT/Hadamard 的作用是把周期 $s$ 的信息转为可读的宇称约束。

Shor 算法把整数分解 $N=pq$ 化为确定乘法群中元素 $a$ 的阶 $r$：最小正整数 $r$ 使 $a^r\equiv1\pmod N$。量子部分给定 $r$ 可分解：若 $r$ 为偶数且 $a^{r/2}\not\equiv-1\pmod N$，则 $\gcd(a^{r/2}\pm1,N)$ 给出非平凡因子。步骤为：

1. 均匀采样 $a$，检查 $\gcd(a,N)=1$；用经典欧几里得算法。
2. 制备周期性态 $\frac{1}{\sqrt{2^m}}\sum_{x=0}^{2^m-1}|x\rangle|a^x\bmod N\rangle$（周期 $r$），对第一寄存器作 QFT 或等价地用量子相位估计估计模乘算符的本征相位 $\phi=s/r$；从测量得到的近似相位用连分数展开求出分母 $r$。
3. 检验 $r$，由上述公式求因子；失败则重试。

Shor 的查询/门复杂度是 $\mathrm{poly}(\log N)$，这是指数级改进（相对于已知最优经典因式分解算法）。但“多项式”并不意味着小常数：需制备模幂运算的相干线路、稳定量子比特与纠错，物理资源开销巨大。它直接威胁 RSA 与离散对数类公钥密码，也促使后量子密码（PQC）成为标准；对称密码如 AES 受 Grover 影响是密钥长度减半型的二次加速，而非多项式击破。

### 4. 量子傅里叶变换与相位估计

$N=2^m$ 维的量子傅里叶变换定义为

$$
\operatorname{QFT}|x\rangle=\frac{1}{\sqrt N}\sum_{y=0}^{N-1}
e^{2\pi ixy/N}|y\rangle.
$$

对 $|0\ldots0\rangle$，QFT 产生均匀叠加；它把输入相位编码成输出基矢，或把输入基矢转为相位梯度。QFT 不能直接加速“对经典数组求傅里叶变换”：量子输入是 $2^m$ 个振幅，一次 QFT 虽只需 $O(m^2)$ 门，但若要把结果全部读成经典数，仍需指数次测量与态制备。它的威力只在后续测量与问题时结构配合时才显现（如 Shor、相位估计）。

**量子相位估计（QPE）**：给定 $U$ 与 $U|\psi\rangle=e^{2\pi i\phi}|\psi\rangle$，用 $m$ 个辅助比特制备 $\frac{1}{\sqrt{2^m}}\sum_{j=0}^{2^m-1}|j\rangle|\psi\rangle$，依序施加受控 $U^{2^j}$ 并作用逆 QFT。在线路末尾测量，以高概率得到 $\phi$ 的 $m$ 位二进制近似。误差分析：若 $m$ 位不足以精确表示 $\phi$，得到最接近 $\phi$ 的整数相位概率至少 $4/\pi^2$；增加辅助比特或以适当分布提高成功率。QPE 是许多算法的子程序：Shor 用其求阶，量子模拟用它求能谱与实时演化，迭代相位估计可减少辅助比特开销。

### 5. Grover 搜索与振幅放大

无序数据库搜索：有 $N$ 个元素，目标元素集 $\mathcal M$ 大小 $M$，黑箱给出成员判定。经典平均需 $O(N/M)$ 次查询；Grover 算法需 $O(\sqrt{N/M})$ 次，且此查询下界在量子查询模型中是最优的。做法：初始为均匀态 $|s\rangle=\frac1{\sqrt N}\sum_x|x\rangle$。每轮：

1. **Oracle**：对标记态乘 $-1$，不标记态不变；
2. **扩散算符**：关于 $|s\rangle$ 反射，$D=2|s\rangle\langle s|-I$。

令 $|\alpha\rangle$ 为未标记子空间均匀态，$|\beta\rangle$ 为标记子空间均匀态，并设 $\sin\theta=\sqrt{M/N}$，则 $|s\rangle=\cos\theta|\alpha\rangle+\sin\theta|\beta\rangle$。Oracle 使 $|\beta\rangle\to-|\beta\rangle$，扩散算符反射关于 $|s\rangle$，复合是二维平面中的旋转 $2\theta$。经过 $k$ 轮，标记幅度为 $\sin((2k+1)\theta)$；取 $k\approx\frac{\pi}{4}\sqrt{N/M}$ 即可把概率推到接近 1。实际需注意精确的 $\theta$、非 $2$ 的幂的 $N$ 与多个标记态；精确最优轮数由 $\arcsin$ 决定，多做过轮会使概率下降。

Grover 常被喻为“量子搜索”，但数据库必须提供量子可访问的 oracle；对实际数据库，构造 oracle 与读出可能是瓶颈。振幅放大把任何成功概率为 $p$ 的量子子程序放大到接近 1，只需 $O(1/\sqrt p)$ 次调用，是更一般的框架。它也是证明“量子只能给无结构搜索平方根加速”的典型例子。

### 6. 哈密顿量模拟、HHL 与读出问题

**哈密顿量模拟**：给定稀疏局域哈密顿量 $H$，目标是以高精度实现 $e^{-iHt}|\psi\rangle$。直接对角化需指数资源；Trotter 公式

$$
e^{-i(H_1+\cdots+H_L)t}
=\lim_{k\to\infty}\left(e^{-iH_1t/k}\cdots e^{-iH_Lt/k}\right)^k
$$

给出可执行线路，误差随 $k$ 与对易子范数决定。以 $p$ 次 Trotter 步实现精度 $\varepsilon$，门数依赖 $t$、$\|H\|$、$\varepsilon$ 与项数；高阶展开可改进缩放。量子模拟被认为是量子计算最有希望的应用之一（化学、材料、核物理）；它对输入态制备、时间长度与测量有所要求，精确模拟仍需纠错。

**HHL 线性系统算法**：给定稀疏 Hermitian $A$ 与态 $|b\rangle$，目标是制备 $|x\rangle\propto A^{-1}|b\rangle$。HHL 通过量子相位估计与受控旋转实现 $\sum_j\beta_j|\lambda_j\rangle|x_j\rangle$，在条件数 $\kappa$、精度 $\varepsilon$、稀疏度 $s$ 下复杂度大致为 $O(s^2\kappa^2/\varepsilon)$ 的量子线路与量子随机存取内存（QRAM）假设，对 $n$ 位系统维度为 $N=2^n$ 时关于 $\log N$ 多项式。但输出是量子态，提取 $x$ 的全部经典分量需指数次测量；只有当需要的是某些全局性质（如内积、线性观测的期望）时加速才有用。条件数大、矩阵非 Hermitian（可归约）、态制备与 QRAM 的物理成本都是实际瓶颈，不能把 HHL 当作“任意线性方程组求解器”。

### 7. 变分算法、采样与量子优势的边界

NISQ 时代常用含参线路加经典优化：变分量子本征求解（VQE）用浅线路近似基态能量，需测量哈密顿量各项的期望值并优化参数；量子近似优化算法（QAOA）以交替的代价与混合层给出组合优化启发式。它们的优势尚无普适证明，面临“贫瘠高原”、噪声、测量开销与经典模拟竞争等困难。采样型算法（如玻色采样、随机线路采样）展示的是“输出分布难以经典模拟”的计算优越性证据，但这不等同于解决实际问题或通用容错量子计算。

量子加速的来源可归纳为：对问题结构的相干操纵（相位回踢、QFT、振幅放大）、多量子比特纠缠与干涉实现经典概率分布无法模拟的演化、以及以量子态作为输入输出的特定任务。并非“量子计算在每个问题上都更快”；对于许多线性代数与优化问题，量子下界与经典最强算法之间仍无显著分离。理解这些边界，与研究具体算法同样重要。

## 关键推导与直觉

### Deutsch–Jozsa 的干涉为什么只看“是否为常数”

第一步后（辅助为 $|-\rangle$，调用后）：

$$
|\psi_1\rangle=\frac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}|x\rangle.
$$

再施加 $H^{\otimes n}$，并计算 $|0\rangle^{\otimes n}$ 的幅度：

$$
\langle0^{\otimes n}|\psi_1\rangle
=\frac1{2^n}\sum_x(-1)^{f(x)}.
$$

若 $f$ 恒定，这个和是 $\pm1$，幅值平方为 1；若 $f$ 平衡，正负各半，和为零。因此一次实验测到全零就是对“常数”的确定性见证；若测到其他串则必是平衡。注意量子算法不是同时查询了两个函数值，而是通过相位回踢与 Hadamard 干涉得到函数的全局宇称，而经典查询模型必须用足够多点值排除“平衡”的可能。

### Grover 的二维几何与最优轮数

两个标记维度上的旋转：$|s\rangle$ 与 $|\alpha\rangle$ 夹角 $\theta$（$\sin\theta=\sqrt{M/N}$）。Oracle 是相对于 $|\alpha\rangle$ 轴的反射，扩散 $D$ 是相对于 $|s\rangle$ 的反射；两个夹角为 $\theta$ 的反射复合为旋转 $2\theta$。初始 |s> 指向$|\alpha\rangle$ 转 $\theta$；$k$ 轮后转 $2k\theta$，相对 $|\alpha\rangle$ 的角度为 $(2k+1)\theta$。故标记概率 $\sin^2((2k+1)\theta)$。要最大化它，取 $(2k+1)\theta\approx\pi/2$，得 $k\approx\pi/(4\theta)-\frac12\approx\frac\pi4\sqrt{N/M}$。这个推导同时说明为什么不能无限迭代：过轮 $2\theta$ 会越过目标，概率下降。下界来自对抗法：每次 oracle 查询至多使目标子空间幅度线性增长，达到振幅 $1/\sqrt N$ 至少需 $O(\sqrt N)$ 次。

### 从 Shor 到连分数

QPE 给出的是相位 $\phi=s/r$ 的 $m$ 位近似，且 $s$ 与 $r$ 互素时 $\phi$ 的小数表示以 $r$ 为分母。因 $2^m\ge r^2$（取足够大），得到的近似 $\tilde\phi$ 满足 $|\tilde\phi-s/r|<1/(2r^2)$；由连分数定理，$s/r$ 必出现在 $\tilde\phi$ 的连分数展开的某个渐近分数中。遍历候选分母并检验 $a^r\bmod N=1$ 即可。若 $s$ 与 $r$ 不互素，得到的不是最小阶，但用多个 $s$ 取最小公倍数通常可在常数次尝试内成功。这个步骤说明：量子部分负责“并行计算周期”，经典部分负责“从相位恢复周期”，两者缺一不可。

## 常见误区

- 误区：量子计算机一次门操作同时计算所有输入，因此能直接读出所有答案。 → 正解：演化保持相干叠加，测量只给一个样本；只有设计干涉使目标结果被放大、其余被抵消，且通过重复测量统计，算法才有用。
- 误区：Grover 搜索是指数加速，能把无序搜索从 $O(N)$ 降到 $O(\log N)$。 → 正解：Grover 是平方根加速 $O(\sqrt N)$，且在 oracle 查询模型中是最优的；它不能解决 NP 完全问题的指数难度。
- 误区：QFT 可以指数加速经典快速傅里叶变换，所以任何信号处理都更快。 → 正解：QFT 作用于量子振幅，从经典数据制备量子态与读出结果一般需指数代价；它只能作为相位估计等算法的子程序提供加速。
- 误区：量子算法一定是指数加速。 → 正解：Grover 仅为二次加速；HHL、量子模拟的加速有条件（稀疏性、条件数、QRAM、态制备、输出性质）。实际资源与经典竞争须逐案评估。
- 误区：BQP 包含全部 NP，或量子计算可解 NP 完全问题。 → 正解：BQP 与 NP 的关系未证明；多数 NP 完全问题没有已知多项式量子算法。

## 自查问题

1. 什么是相位回踢？用它完整推导 Deutsch–Jozsa 算法的一步线路。
2. QFT 的定义是什么？为什么 QFT 本身不等于对经典数据做指数加速的 FFT？
3. QPE 如何把本征相位读到辅助比特上？需要哪些资源，精度如何保证？
4. Shor 算法如何把整数分解化为求阶？量子部分与经典部分各自做了什么？
5. Grover 算法的几何图像是什么？为什么轮数必须是 $O(\sqrt{N/M})$ 且不能无限增加？

（答案与解析见习题 `physics/quantum-information/algorithms#1` 等。）
