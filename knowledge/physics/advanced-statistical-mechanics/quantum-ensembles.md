---
id: physics/advanced-statistical-mechanics/quantum-ensembles
title: 量子系综与密度矩阵
subject: physics
course: 高等统计物理
courseSlug: advanced-statistical-mechanics
order: 2
difficulty: 4
prerequisites: [physics/statistical-mechanics/quantum-statistics]
related: []
tags: [量子统计, 密度矩阵, Bose-Einstein, Fermi-Dirac]
---

# 量子系综与密度矩阵

## 定位

量子统计不能只用"能级上的 Boltzmann 权重"：全同粒子的交换对称性、叠加相干与纠缠都必须由希尔伯特空间上的算符描述。本节点用密度算符统一处理纯态与混合态，写出量子正则/巨正则系综，再在占据数表象中导出玻色—爱因斯坦（Bose–Einstein, BE）与费米—狄拉克（Fermi–Dirac, FD）分布。它把经典系综、量子测量与多体统计连接起来，也为超导、费米液体等后续节点提供工具。

## 知识清单

- 纯态、混合态与密度算符 $\rho$ 的定义与性质
- 约化密度矩阵、纠缠熵与 von Neumann 熵
- 量子微正则、正则、巨正则系综及其配分函数
- 占据数表象、产生/湮灭算符与全同粒子统计
- 理想玻色与费米气体的巨配分函数、平均占据数
- 玻色—爱因斯坦凝聚（BEC）的粒子数与化学势条件
- 经典极限、热德布罗意波长与 Gibbs 因子
- 有限温度下的能量与粒子数涨落

## 核心内容

### 1. 密度算符与混合态

若系统以概率 $p_i$ 处于归一化纯态 $|\psi_i\rangle$，定义
$$
\rho=\sum_i p_i|\psi_i\rangle\langle\psi_i|,\qquad p_i\ge0,\quad\sum_i p_i=1.
$$
它满足 $\rho^\dagger=\rho$、$\rho\ge0$、$\operatorname{Tr}\rho=1$；纯态当且仅当 $\rho^2=\rho$（等价于 $\operatorname{Tr}\rho^2=1$）。任意可观测量的平均值是
$$
\langle A\rangle=\operatorname{Tr}(\rho A).
$$
封闭系统作幺正演化 $U$ 时 $\rho\to U\rho U^\dagger$；对时间取二阶导得多体（或单粒子）von Neumann 方程
$$
i\hbar\,\partial_t\rho=[H,\rho].
$$
注意 $\rho$ 的非对角元携带不同基矢之间的相干；在能量本征基下热平衡 $\rho$ 对角，但在别的基下通常仍有非对角元。密度算符描述的是"制备系综"的统计内容，不能简单读作"我们不知道系统实际是哪一个纯态"；纠缠系统的约化态就可能是混合态，尽管整体是纯态。

### 2. von Neumann 熵与约化密度矩阵

定义
$$
S_{\rm vN}=-k_B\operatorname{Tr}(\rho\ln\rho)
=-k_B\sum_i\lambda_i\ln\lambda_i,
$$
其中 $\lambda_i$ 是 $\rho$ 的本征值。纯态 $S=0$，$d$ 维最大混合态 $S=k_B\ln d$；$S$ 在幺正演化下不变、在凸组合下呈凹性，可作为量子统计熵。对复合系统 $AB$，子系统态由偏迹
$$
\rho_A=\operatorname{Tr}_B\rho_{AB}
$$
定义。$A$ 与 $B$ 纠缠时 $\rho_A$ 是混合态；$S_{\rm vN}(\rho_A)$ 是纠缠熵。一般有次可加性 $S_{AB}\le S_A+S_B$、Araki–Lieb 三角不等式 $|S_A-S_B|\le S_{AB}$。平衡态的 $S_{\rm vN}$ 在其自身密度矩阵下与热力学熵一致，但"约化态的纠缠熵"与"整个系统的热力学熵"是不同概念，不能混用。

### 3. 量子系综

量子微正则系综在能量壳层内取等概率，$\rho_{\rm mc}=\delta(E-H)/\Omega(E)$（对离散能级是投影算符归一化），$S=k_B\ln g(E)$。量子正则系综是
$$
\rho_{\rm can}=\frac{e^{-\beta H}}{Z},\qquad
Z=\operatorname{Tr}e^{-\beta H},\qquad
F=-k_BT\ln Z,
$$
而量子巨正则系综为
$$
\rho_{\rm gc}=\frac{e^{-\beta(H-\mu\hat N)}}{\Xi},\qquad
\Xi=\operatorname{Tr}e^{-\beta(H-\mu\hat N)},\qquad
\Omega_G=-k_BT\ln\Xi.
$$
这里默认 $H$ 与 $\hat N$ 不对易时也可以写成统一的算符形式，但若考虑固定粒子数的物理情形通常取 $[H,\hat N]=0$。若用配分函数求熵，仍可用 $S=-\partial F/\partial T$（正则）或相应 Legendre 变换；能量涨落仍满足 $\operatorname{Var}(E)=k_BT^2C_V$。

重要的概念是：正则系综可以由"在固定 $\langle H\rangle$ 下使 $S_{\rm vN}$ 最大"变分得到。取约束 $\operatorname{Tr}\rho=1$、$\operatorname{Tr}(\rho H)=E$，拉格朗日乘子给出
$$
\rho=\frac{e^{-\beta H}}{\operatorname{Tr}e^{-\beta H}}.
$$
因此 Gibbs 态不是假设，而是"给定平均能量时信息量最大（熵最大）"的量子态；它也是与热库弱耦合时的稳态。温度趋于零时，若基态唯一，$\rho$ 趋于基态投影算符，$S\to0$，符合热力学第三定律；若基态简并，则极限是简并子空间上的等概率混合态。

### 4. 二次量子化与 Fock 空间

全同粒子的波函数在粒子交换下分别对称（玻色）或反对称（费米）。二次量子化把这些对称性自动放进代数结构。对单粒子基 $\{|k\rangle\}$，引入产生、湮灭算符：
$$
[a_k,a_l^\dagger]=\delta_{kl}\quad(\text{玻色}),\qquad
\{a_k,a_l^\dagger\}=\delta_{kl}\quad(\text{费米}),
$$
其余对易/反对易关系为零。Fock 空间的基是占据数态
$$
|n_1,n_2,\dots\rangle,\qquad n_k=a_k^\dagger a_k,
$$
玻色子 $n_k=0,1,2,\dots$，费米子 $n_k=0,1$（Pauli 不相容）。场算符
$$
\psi_\sigma(\mathbf r)=\sum_k\varphi_k(\mathbf r)a_{k\sigma}
$$
满足 $\{\psi_\sigma(\mathbf r),\psi_{\sigma'}^\dagger(\mathbf r')\}=\delta_{\sigma\sigma'}\delta(\mathbf r-\mathbf r')$（费米情形），从而任意多体哈密顿量可直接写出：
$$
H=\sum_\sigma\int d^3r\,
\psi_\sigma^\dagger(\mathbf r)\left[-\frac{\hbar^2\nabla^2}{2m}+V_{\rm ext}\right]\psi_\sigma(\mathbf r)
+\frac12\sum_{\sigma\sigma'}\int d^3r\,d^3r'\,
\psi_\sigma^\dagger(\mathbf r)\psi_{\sigma'}^\dagger(\mathbf r')
V(\mathbf r-\mathbf r')\psi_{\sigma'}(\mathbf r')\psi_\sigma(\mathbf r).
$$
这套语言使粒子数可以变化（自然匹配巨正则系综），并把交换对称性变成简单的代数规则；超导、磁性等节点的序参量都建立在这上面。

### 5. 理想量子气体的巨配分函数

设单粒子能级为 $\varepsilon_k$，化学势为 $\mu$。对每个能级求和几何级数：
$$
\ln\Xi_{\rm BE}=-\sum_k\ln\!\left(1-ze^{-\beta\varepsilon_k}\right),
\qquad z=e^{\beta\mu}<e^{\beta\varepsilon_0},
$$
$$
\ln\Xi_{\rm FD}=+\sum_k\ln\!\left(1+ze^{-\beta\varepsilon_k}\right).
$$
平均占据数由 $-\partial\ln\Xi/\partial(\beta\varepsilon_k)$ 或 $z\partial\ln\Xi/\partial z$ 的逐能级版本得到：
$$
\langle n_k\rangle_{\rm BE}=\frac{ze^{-\beta\varepsilon_k}}{1-ze^{-\beta\varepsilon_k}},\qquad
\langle n_k\rangle_{\rm FD}=\frac{ze^{-\beta\varepsilon_k}}{1+ze^{-\beta\varepsilon_k}}.
$$
粒子数与能量为 $N=\sum_k\langle n_k\rangle$、$U=\sum_k\varepsilon_k\langle n_k\rangle$。玻色情形要求 $\mu\le\varepsilon_0$，否则基态及以上占据数发散；费米情形 $\mu$ 可正可负，低温下 $\mu$ 接近费米能。注意"占据数公式"本身只是理想气体的结果；相互作用系统中占据数不是好量子数，需用格林函数描述。

### 6. 从量子到经典；为何需要 $1/N!$

当 $z e^{-\beta\varepsilon_k}\ll1$ 对所有能级成立时，两种统计都退化为
$$
\langle n_k\rangle\simeq e^{\beta(\mu-\varepsilon_k)},
$$
即 Boltzmann 分布。此时 $\ln\Xi\simeq z\sum_k e^{-\beta\varepsilon_k}=zZ_1$，粒子数服从泊松分布。对 $N$ 个不可分辨粒子，固定 $N$ 的配分函数是
$$
Z_N\simeq\frac{1}{N!}Z_1^N,
$$
$1/N!$ 正是全同性的组合因子：在量子多体配分函数中它不是额外补上的，而是对称化/反对称化波函数计数在经典极限的残留。热德布罗意波长
$$
\lambda_T=\frac{h}{\sqrt{2\pi m k_BT}}
$$
决定简并度：$n\lambda_T^3\ll1$ 时经典；$n\lambda_T^3\gtrsim1$ 时交换效应重要。经典理想气体熵若漏掉 $N!$，会得到不广延、违反 Gibbs 佯谬的表达式。

### 7. 玻色凝聚与费米海

对无相互作用的三维玻色气体（自旋零），总粒子数密度可写为
$$
n=\frac1{\lambda_T^3}g_{3/2}(z)+\frac{1}{V}\frac{z}{1-z},
$$
其中 $g_\nu(z)=\sum_{l=1}^\infty z^l/l^\nu$。第一项来自激发态，第二项是基态 $k=0$ 的宏观占据。对 $z\to1$，激发态只能容纳
$$
n_c=\frac{\zeta(3/2)}{\lambda_T^3},
$$
其中 $\zeta(3/2)\approx2.612$。若 $n>n_c$，多余粒子必须进入基态；凝聚在 $T_c$ 满足 $n\lambda_{T_c}^3=\zeta(3/2)$ 时出现。物理图像是：温度降低使热波长增大，当波长与粒子间距相当时，占据单个低能态的宏观相干幅度成为有利。二维均匀玻色气体在有限温度不存在严格 BEC（激发态红外行为使其粒子数发散）；一维也如此，需要相互作用/囚禁/准凝聚等不同情形。强相互作用、低维体系里"凝聚"和"超流"不能简单等同。

对费米子，Pauli 原理使每个能级最多被一个自旋占据，$T=0$ 时填满费米球，$E_F=\hbar^2k_F^2/(2m)$，$k_F=(3\pi^2n)^{1/3}$（自旋 $1/2$）。低温热容 $C_V\propto T$，只有 Fermi 面附近 $k_BT$ 厚壳层被热激发；这与玻色凝聚的宏观占据形成鲜明对照。交换对称性的符号也导致玻色子聚束、费米子反聚束的两体关联；这是量子统计的直接后果。

### 8. 涨落

在量子巨正则系综中
$$
\operatorname{Var}(N)=k_BT\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T,V},
$$
与经典结果形式相同，但量子压缩率中包含了交换与关联贡献。理想费米气体在 $T=0$ 的基态是固定 $N$ 的纯态；若改用巨正则系综，$N$ 的涨落由化学势处态密度的尖锐结构决定，热力学极限下相对涨落仍消失。$T=0$ 时熵为零（非简并基态）要求量子统计，而经典 Sackur–Tetrode 熵在该区间变为负值，这本身就是经典统计失效的信号。

## 关键推导与直觉

**（1）为何正则系综是指数形式。** 用变分法最大熵：$\delta[S_{\rm vN}-k_B\beta\operatorname{Tr}(\rho H)-k_B\alpha\operatorname{Tr}\rho]=0$，对 $\rho$ 变分得 $\ln\rho+1+\alpha+\beta H=0$，即 $\rho\propto e^{-\beta H}$。这解释了为什么是 Boltzmann 因子而不是别的分布，也说明 $\beta$ 是温度的拉格朗日乘子。该推导的适用条件是只固定平均能量、没有其他宏观约束。

**（2）占据数公式与 BEC 的粒子数瓶颈。** $\ln\Xi$ 是每个能级的独立项之和，逐项求导即得 $\langle n_k\rangle$；对玻色子，若 $\mu$ 试图超过 $\varepsilon_0$，$\langle n_0\rangle$ 发散。因此 $\mu$ 必须停在 $\varepsilon_0$ 以下，随着 $T$ 降低，激发态粒子数被上限 $\zeta(3/2)(k_BT/\hbar\omega)^3$ 卡住，剩余粒子只能进入基态。这不是"公式失效"，而是热力学极限下巨正则系综给出的宏观占据，即 BEC。

**（3）交换对称性如何变成"$+$ 与 $-$"。** 对每个能级，若粒子是不可分辨的玻色子，占据可为任意整数，对 $z e^{-\beta\varepsilon}$ 作几何级数求和得 $-\ln(1-x)$；费米子占据只能为 $0$ 或 $1$，只有一个因子 $1+x$。分母中的符号差异正是"聚束"与"排斥"的代数来源，也对应经典的 Bose 增强与 Pauli 阻塞。

## 常见误区

- 误区：密度矩阵的非对角元没有可观测意义。 → 正解：非对角元描述不同基矢间的相干，影响 $\operatorname{Tr}(\rho A)$ 与干涉；在能量本征基下热平衡态对角，但在其他基下通常有非零非对角元。
- 误区：温度为零时量子态一定是纯态。 → 正解：若基态简并，$T\to0$ 的极限是简并子空间上的等概率混合态，$S=k_B\ln g$；只有非简并基态才是纯态。
- 误区：理想气体的熵可以直接用 $Z_N=Z_1^N$。 → 正解：全同粒子必须除以 $N!$（量子统计在经典极限自动给出此因子），否则熵不广延，产生 Gibbs 佯谬。
- 误区：任何维度、任何相互作用下玻色气体都会在有限温度发生 BEC。 → 正解：三维均匀理想玻色气体在 $T_c$ 发生凝聚；二维均匀理想玻色气体在有限温度无严格 BEC，一维也没有；相互作用、囚禁、低维和准凝聚需借助 Berezinskii–Kosterlitz–Thouless（BKT）等不同概念分析。
- 误区：BEC 就是"很多经典粒子堆在最低能级"。 → 正解：BEC 是宏观数量的粒子占据同一量子态形成的相干量子态；粒子有确定能量和动量 $\mathbf k=0$ 的宏观占据，并伴随相位刚度和超流等集体性质（理想气体本身无相互作用，但其统计特征仍由量子态描述）。

## 自查问题

1. 写出密度算符的定义与三条基本性质，并说明纯态的判据。它和"制备概率的混合"有何区别？
2. 从最大熵原理或热库论证出发，说明为什么量子正则系综的权重是 $e^{-\beta H}$。
3. 在 Fock 空间写出理想玻色子的 $\ln\Xi$，推导 $\langle n_k\rangle$，并说明化学势为什么不能超过 $\varepsilon_0$。
4. 用 $n\lambda_T^3$ 解释经典极限；为什么二维均匀理想玻色气体在有限温度没有严格 BEC？
5. 量子巨正则系综中 $\operatorname{Var}(N)$ 与哪个热力学响应有关？它与经典结果形式上是否相同？

（答案与解析见对应习题：`physics/advanced-statistical-mechanics/quantum-ensembles#1` 等。）
