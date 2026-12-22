---
id: physics/quantum-information/gates
title: 量子门与量子电路
subject: physics
course: 量子信息与量子计算
courseSlug: quantum-information
order: 2
difficulty: 3
prerequisites: [physics/quantum-information/qubits]
related: []
tags: [量子门, 量子电路, 通用门, 测量]
---

# 量子门与量子电路

## 定位

量子比特的抽象态若不演化就无从计算。量子门是单位时间内作用在指定比特上的幺正变换，量子电路是按时间顺序排列的门、辅助比特与测量。本节讨论单比特门的 Bloch 旋转、基本 Pauli 门、受控门如何产生纠缠、通用门集与 Clifford+T，以及测量与经典前馈在电路中的地位。它把量子信息原理变成可执行的线路模型，为算法与纠错做铺垫。

## 知识清单

- 量子门是幺正算符；单比特门的矩阵与 Bloch 旋转
- Pauli 门、Hadamard、相位门 $S$、$T$ 与旋转门
- 受控门、CNOT、CZ、SWAP、Toffoli
- 任意单比特门的分解与两级旋转
- 电路模型、并行深度、辅助比特与测量
- 通用门集：Clifford 门与非 Clifford 门
- Clifford+T 的通用性、Solovay–Kitaev 与资源计数
- 物理门的实现：Rabi 驱动、保真度与噪声

## 核心内容

### 1. 量子门与幺正矩阵

$n$ 比特系统的封闭演化由 $2^n\times2^n$ 幺正矩阵 $U$（$U^\dagger U=I$）描述，态变换为 $|\psi\rangle\mapsto U|\psi\rangle$。幺正性保证概率守恒与内积不变。单比特门满足 $U\in U(2)$；整体相位 $e^{i\alpha}$ 不改变单比特的可观测效应，故可等价地看成 $SU(2)$ 中元素。任意 $U\in SU(2)$ 可写为

$$
U=\exp\!\left(-i\frac{\theta}{2}\mathbf n\cdot\boldsymbol\sigma\right)
=\cos\frac{\theta}{2}I-i\sin\frac{\theta}{2}\,\mathbf n\cdot\boldsymbol\sigma,
$$

其中 $\mathbf n$ 为单位实向量，$\boldsymbol\sigma=(\sigma_x,\sigma_y,\sigma_z)$ 是 Pauli 矩阵。这表示 Bloch 球绕轴 $\mathbf n$ 旋转角 $\theta$。例如

$$
R_z(\theta)=\begin{pmatrix}e^{-i\theta/2}&0\\0&e^{i\theta/2}\end{pmatrix},\qquad
R_x(\theta)=\cos\frac{\theta}{2}I-i\sin\frac{\theta}{2}\,X.
$$

Pauli 矩阵对应 $\theta=\pi$ 的旋转（只差整体相位）：$X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$、$Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$、$Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$，满足 $X^2=Y^2=Z^2=I$、$XY=iZ$ 及反对易关系。Pauli 门在 $Z$ 基下分别对应比特翻转（$X$）、相位翻转（$Z$）与两者结合（$Y$）。

Hadamard 门

$$
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
=\frac1{\sqrt2}(X+Z)
$$

把 $|0\rangle\mapsto|+\rangle$、$|1\rangle\mapsto|-\rangle$，并且 $H^2=I$、$HXH=Z$、$HZH=X$。它把两个基互换，不是“随机翻转”。

相位门

$$
S=\begin{pmatrix}1&0\\0&i\end{pmatrix},\qquad
T=\begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix},
$$

满足 $S=T^2$、$T^4=Z$（忽略整体相位）；$T$ 只差整体相位等于 $R_z(\pi/4)$。全局相位虽不可观测，却会在受控门中变为相对相位，因此 $T$ 在通用量子计算中不可省略。

### 2. 多比特门与受控操作

受控门由条件幺正给出：$C(U)|0\rangle|\phi\rangle=|0\rangle|\phi\rangle$，$C(U)|1\rangle|\phi\rangle=|1\rangle U|\phi\rangle$。最常用的是 CNOT（controlled-$X$），以第一比特为控制、第二比特为目标：

$$
\operatorname{CNOT}_{1\to2}|a,b\rangle=|a,a\oplus b\rangle.
$$

它把 $|10\rangle\leftrightarrow|11\rangle$，保持另外两个基态。CNOT 不是局域门，能把乘积态变成纠缠态：

$$
\operatorname{CNOT}_{1\to2}(H\otimes I)|00\rangle
=\frac{|00\rangle+|11\rangle}{\sqrt2}.
$$

Hadamard 制造叠加，CNOT 把两个比特的相位与布居关联起来，二者配合即使 $|00\rangle$ 变成 Bell 态。注意 CNOT 作用在一般叠加态上并不复制它：$(a|0\rangle+b|1\rangle)$ 会与目标比特纠缠，而只有计算基态 $|0\rangle$ 或 $|1\rangle$ 被“经典地复制”。

受控 $Z$ 门 $\operatorname{CZ}=\operatorname{diag}(1,1,1,-1)$ 与 CNOT 只差目标比特上的 H：

$$
\operatorname{CNOT}_{1\to2}=(I\otimes H)\operatorname{CZ}(I\otimes H).
$$

SWAP 交换两个比特，可由三个 CNOT 实现：$\operatorname{SWAP}=\operatorname{CNOT}_{1\to2}\operatorname{CNOT}_{2\to1}\operatorname{CNOT}_{1\to2}$。Toffoli（CCNOT）是双控非门，$|a,b,c\rangle\mapsto|a,b,c\oplus ab\rangle$；它是经典可逆计算与量子纠错中逻辑操作的祖先。受控任意幺正 $C(U)$ 在分解时也常用。

### 3. 任意单比特门与两级分解

任意 $U\in SU(2)$ 可写成三个欧拉旋转

$$
U=e^{i\alpha}R_z(\beta)R_y(\gamma)R_z(\delta),
$$

因而任意单比特门都可分解成 $R_z$、$R_y$ 与整体相位。若只用 $\{H,T\}$，可生成 $SU(2)$ 中的稠密子群；但精确实现任意旋转通常需要无穷多门，实际只能以有限序列逼近到给定误差 $\varepsilon$。Clifford 门（$H,S$ 与 CNOT、Pauli 等构成）单独并不 universal：任意 Clifford 线路可在经典计算机上由稳定子形式（stabilizer formalism）多项式时间模拟。这是因为 Clifford 门把 Pauli 群映射到 Pauli 群，稳定子态只含 $O(n^2)$ 参数，不能产生通用量子优势。加入 $T$ 后得到 Clifford+T，才可逼近任意 $SU(2)$。

两比特门的情形更丰富：$U(4)$ 中存在纠缠门（如 CNOT、CZ、iSWAP）与乘积门。一般两比特门可用若干 CNOT 与单比特门实现；在 CNOT 帮助下，单比特门与 CNOT 构成 universal gate set。若仅有单比特门与纯经典通信，则无法从乘积态制造纠缠（LOCC 不增纠缠）；纠缠门是必要的。

### 4. 量子电路模型

电路由按时间片排列的门组成。横向表示不同比特上可并行执行的门，深度为层数，总门数为所有门之和。一个 $n$ 比特、深度 $d$ 的线路至多涉及 $d$ 轮并行门；若每个门只作用于常数个比特，则门数为 $O(dn)$。电路末端通常以计算基投影测量读出；也可在中间测量并根据经典结果做前馈（feed-forward）的条件门。辅助比特（ancilla）可被制备到 $|0\rangle$ 并在纠错、相位估计或进位运算中使用；它们必须在最后归还到干净态（uncompute）才能复用。

电路模型与绝热量子计算、测量型和编译模型在计算能力上等价（在适当容错与资源开销下），但具体门计数与深度差异巨大。算法分析一般先算逻辑门数与深度，再计入纠错开销；门计数不能简单换成运行时，因为物理并行、连接与测量延迟都由平台决定。

### 5. Clifford 门、通用性与资源

通用门集（universal gate set）是一组有限门，其生成的群在 $n$ 比特幺正群中稠密：任意 $U$ 和任意 $\varepsilon>0$，存在有限长度线路使算符范数误差小于 $\varepsilon$。典型选择：

$$
\{H,T,\operatorname{CNOT}\},\qquad
\{H,\operatorname{Toffoli}\}\ \text{（经辅助与编码）},\qquad
\{\text{任意单比特旋转},\operatorname{CNOT}\}.
$$

Solovay–Kitaev 定理说明：若一组门能足够好地逼近若干个不具有共同不变子空间的旋转，则任意门的逼近词长约为 $O(\log^c(1/\varepsilon))$（典型 $c\approx3$ 的多项式开销）；实际合成还需数值搜索，常数可以很大。非 Clifford 资源（如 $T$ 门、魔法态）与纠缠、测量一样，是通用性的关键；仅由 Clifford 生成的稳定子电路不能通用。容错量子计算常用横向 Clifford 门，而 $T$ 门通常需要魔法态蒸馏与阶梯式合成，因此 $T$ 计数是资源估算的核心指标之一。

“通用”不等于“精确”。连续旋转参数不可数，而有限长度门序列可数，故总有无法精确表示的旋转；物理上允许有限误差，算法在容错阈值内可接受近似。数值合成（例如 Ross–Selinger）就是在这种权衡下寻找短序列。

### 6. 量子门的物理实现

在二能级系统上，外场哈密顿量在旋转波近似下可写成

$$
H(t)=\frac{\hbar\Omega(t)}{2}\begin{pmatrix}
0&e^{-i\phi(t)}\\ e^{i\phi(t)}&0
\end{pmatrix}
+\frac{\hbar\Delta(t)}{2}Z.
$$

$\Omega$ 为 Rabi 频率，$\Delta$ 为失谐，$\phi$ 为驱动相位。演化 $\exp(-i\int H\,dt/\hbar)$ 产生绕 Bloch 球某轴的旋转；脉冲面积 $\Omega t$ 决定转角，脉冲相位决定旋转轴。单比特门即由脉冲序列实现；两比特门依赖介导相互作用的真实物理耦合，例如超导电路的电容/电感耦合、离子阱的库仑力与激光寻址、中性原子的里德堡阻塞、光子的线性光学与测量。具体机制决定可用门集、速度、串扰与连接拓扑。

门并非完美：控制场噪声、退相干、串扰与泄漏会带来错误。平均门错误率可由随机基准测试（randomized benchmarking）估计，过程层析给出更完整的通道信息；但在大系统中，标杆需在同时操作下进行，因为串扰与泄漏不会被单门基准完全暴露。通用门集的意义在于：只要物理错误率低于纠错阈值且错误模型满足条件，就能用纠错把逻辑错误压低；但具体阈值取决于码、噪声偏置和解码器。

## 关键推导与直觉

### Hadamard 加 CNOT 为什么产生最大纠缠

$(H\otimes I)|00\rangle=(|0\rangle+|1\rangle)|0\rangle/\sqrt2=(|00\rangle+|10\rangle)/\sqrt2$。CNOT 对第二比特按第一比特的值异或，于是 $|00\rangle\to|00\rangle$、$|10\rangle\to|11\rangle$，得 $(|00\rangle+|11\rangle)/\sqrt2$。对第一比特作 $Z$ 测量：若记 $|0\rangle,|1\rangle$ 为 $Z$ 基，测量前两比特没有经典相关（乘积态），CNOT 后才产生相关。CNOT 并不“复制”，因为目标比特初态为 $|0\rangle$，输出的第一比特与第二比特的联合态只是使二者在 $Z$ 基下完全相关；若把目标换成任意叠加态，一般不会得到两份相同态（与不可克隆一致）。

### 任意单比特幺正都是 Bloch 旋转

在 Bloch 球表示下，$\rho=\frac12(I+\mathbf r\cdot\boldsymbol\sigma)$。对 $U=\exp(-i\theta\mathbf n\cdot\boldsymbol\sigma/2)$，用 Pauli 的对易关系或直接展开可验证

$$
U(\mathbf r\cdot\boldsymbol\sigma)U^\dagger
=\mathbf r'\cdot\boldsymbol\sigma,
$$

其中 $\mathbf r'$ 是 $\mathbf r$ 绕 $\mathbf n$ 旋转 $\theta$ 的结果。因此 $SU(2)$ 到 $SO(3)$ 是二对一覆盖：$\theta$ 与 $\theta+2\pi$ 给出相反符号的 $U$，但只差整体相位，对应同一旋转。任意单比特门都是 Bloch 球旋转，这就是“两束激光脉冲可做任何单比特逻辑”的基础。

### 三个 CNOT 为何等于 SWAP

按控制方向不同，把一个比特的量子态交换需要先让 $a$ 影响 $b$、再让 $b$ 影响 $a$、最后再让 $a$ 影响 $b$。在计算基上逐项验证：输入 $|a,b\rangle$，第一次 $|a,a\oplus b\rangle$，第二次 $|a\oplus(a\oplus b),a\oplus b\rangle=|b,a\oplus b\rangle$，第三次 $|b,b\oplus(a\oplus b)\rangle=|b,a\rangle$。线性性保证对叠加态也成立。这个恒等式说明两比特门的“方向”与组合很重要，并非任意三个门都能交换。

### Clifford 门为何可被经典模拟

Clifford 群是使 Pauli 群不变的幺正变换集合：$U P U^\dagger$ 仍是 Pauli（带相位）。在稳定子形式中，对 $|0\rangle^{\otimes n}$ 施加 Clifford 门，只需记录 $n$ 个生成元如何在 Pauli 群下变换；测量也可用经典线性代数完成。参数数目为 $O(n^2)$，所以经典模拟是多项式时间。一旦加入 $T$，Pauli 被映射为叠加类型（例如 $TXT^\dagger$ 不再是 Pauli），稳定子参数化失效，才产生通用量子计算所需的非稳定子资源。这就是“量子加速来自何处”的一个精确回答：并非“用了叠加”就够了，而是需要非 Clifford 演化与纠缠共同作用。

## 常见误区

- 误区：量子门同时对所有计算基做并行计算，所以一次门操作就能读出指数多结果。 → 正解：门是线性的相干演化，一次测量只给一个结果；只有经过干涉重构与重复采样才能获得统计，读出全部振幅需要指数多次拷贝。
- 误区：CNOT 可以复制任意未知量子态（量子“复制门”）。 → 正解：CNOT 只在计算基下复制比特值；对未知叠加态，它会纠缠而不是复制，与不可克隆定理不矛盾。
- 误区：Hadamard 门是一个经典随机数发生器。 → 正解：$H$ 是相干的幺正旋转；$H|0\rangle=(|0\rangle+|1\rangle)/\sqrt2$ 仍是一个纯态，可被 $H$ 还原；若在 $Z$ 基测量才得到等概率随机结果。
- 误区：整体相位完全没意义，所以 $T$ 可换成 $S$ 或直接忽略。 → 正解：单独一个门上的整体相位无意义；但受控操作把相位变为相对相位，$T$ 与 $S$、Clifford 门不等价，一般不可互相替代。
- 误区：通用门集必须包含连续可调的所有旋转。 → 正解：有限门集（如 $H,T,\mathrm{CNOT}$）生成稠密子群即可，任意单比特门只能以有限精度逼近；通用性和精确实现是两件事。

## 自查问题

1. 证明任意 $SU(2)$ 矩阵都可写成绕 Bloch 球某轴的旋转，并写出 $R_z(\theta)$ 与 $R_x(\theta)$ 的矩阵。
2. 写出 CNOT 的矩阵，验证 $(H\otimes I)|00\rangle$ 经 CNOT 变为 Bell 态。为什么这不算复制量子态？
3. 推导 $\operatorname{CNOT}_{1\to2}=(I\otimes H)\operatorname{CZ}(I\otimes H)$，并证明三个 CNOT 等于 SWAP。
4. 什么是通用门集？为什么 Clifford 门单独不通用？$T$ 门在资源层级中扮演什么角色？
5. 电路模型中并行门、深度与门数如何定义？测量与前馈在电路里起什么作用？

（答案与解析见习题 `physics/quantum-information/gates#1` 等。）
