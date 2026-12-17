---
id: physics/statistical-mechanics/phase-equilibrium
title: 相平衡与临界现象
subject: physics
course: 热力学与统计物理
courseSlug: statistical-mechanics
order: 3
difficulty: 4
prerequisites: [physics/statistical-mechanics/thermo-potentials]
related: [chemistry/physical-chem/phase-equilibrium]
tags: [相平衡, 克劳修斯-克拉珀龙方程, 临界点]
---

# 相平衡与临界现象

## 定位

多相共存是热力学最直观的现象：冰-水、液-气、气-液-超临界。相平衡条件由化学势相等给出，相律限制自由度，Clausius–Clapeyron 方程给出相界斜率，van der Waals 方程与 Maxwell 构造展示气-液转变是连续与不连续的交界。它把热力学势、稳定性与统计模型联系起来，是后续临界现象与标度律的入口。

## 知识清单

- 相、组分与相平衡条件
- Gibbs 相律
- 一级相变与二级相变的热力学特征
- Clausius–Clapeyron 方程与蒸气压
- van der Waals 方程、临界点与对应态原理
- Maxwell 等面积构造与两相共存
- 临界指数与临界涨落概览
- 液-气、固-液、固-气相图

## 核心内容

### 1. 相平衡条件与相律

平衡时各相温度相同、压强相同，化学势相等：

$$
T^{(\alpha)}=T^{(\beta)},\quad
p^{(\alpha)}=p^{(\beta)},\quad
\mu^{(\alpha)}(T,p)=\mu^{(\beta)}(T,p).
$$

对 $P$ 个相、$C$ 个组分，Gibbs 相律为

$$
F=C-P+2,
$$

$F$ 为自由度（可独立改变的强度变量数）。对单组分 $P=1$：$F=2$，可在 $p-T$ 图上占一个区域；$P=2$：$F=1$，为一条曲线；$P=3$：$F=0$，为三相点的一个点。相律来自：强度变量总数为 $2+P(C-1)$（$T,p$ 加各相 $C-1$ 个摩尔分数），平衡条件（各组分在相邻两相化学势相等）给出 $(P-1)C$ 个独立关系，相减得 $C-P+2$。

### 2. 一级与二级相变

一级相变：两相自由能一阶导数不相等，熵、体积发生跳变，有相变潜热 $L$。例如冰融化吸热、水沸腾吸热；相界两侧的 $C_p$ 等出现有限或无穷的异常。两相共存线上可以连续调节相比例，两相在图中共存（相界限）。

二级相变：自由能一阶导数连续，二阶导数不连续；无潜热，但热容、压缩率等响应函数出现异常。Ehrenfest 分类按自由能导数的跳变阶数区分。现代观点更强调“相变是自由能非解析性”：一级相变是两相自由能交叉，二阶相变为连续相变（临界点），序参量连续趋于零；存在标度行为而不一定有跳跃。二级相变常见于铁磁-顺磁、超导-正常、液氦超流。

### 3. Clausius–Clapeyron 方程

沿两相共存线 $\mu_\alpha(T,p)=\mu_\beta(T,p)$。取微分并利用 $d\mu=-sdT+vdp$（$s,v$ 为每粒子的熵和体积），得

$$
\frac{dp}{dT}=\frac{s_\beta-s_\alpha}{v_\beta-v_\alpha}
=\frac{L}{T(v_\beta-v_\alpha)}
=\frac{L}{T\Delta v},
$$

其中 $L=T\Delta s$ 是相变潜热。对液-气转变，气相体积远大于液相，忽略 $v_l$ 且视蒸气为理想气体：

$$
\frac{dp}{dT}\approx\frac{Lp}{RT^2}
\implies
\ln p\approx-\frac{L}{RT}+\text{常数},
$$

即蒸气压随温度指数上升，积分形式即为 Clausius–Clapeyron 蒸气压近似。对冰-水，$v_{\rm 水}>v_{\rm 冰}$ 分母为负，且 $L>0$，故 $dp/dT<0$：压强升高使冰的熔点降低（这也是滑冰时压强对融点影响的经典讨论背景，但实际摩擦生热更重要）。

### 4. van der Waals 方程与临界点

真实气体状态方程近似为

$$
\left(p+\frac{a}{V_m^2}\right)(V_m-b)=RT,
$$

$a$ 来自分子间吸引，$b$ 来自排斥体积。等温线在低温下呈 S 形，出现 $(\partial p/\partial V_m)_T>0$ 的不稳定段；临界点是拐点：

$$
\left(\frac{\partial p}{\partial V_m}\right)_T=0,\qquad
\left(\frac{\partial^2 p}{\partial V_m^2}\right)_T=0.
$$

解得临界参数

$$
V_{m,c}=3b,\qquad p_c=\frac{a}{27b^2},\qquad T_c=\frac{8a}{27Rb}.
$$

与实验相比，定义 $p_r=p/p_c$、$V_r=V_m/V_{m,c}$、$T_r=T/T_c$，van der Waals 方程化为不含 $a,b$ 的对应态形式

$$
\left(p_r+\frac{3}{V_r^2}\right)\left(V_r-\frac13\right)=\frac83T_r,
$$

即对应态原理：满足同一对比状态方程的物质在对比坐标下有相同的热力学性质。临界点处压缩因子 $Z_c=p_cV_{m,c}/(RT_c)=3/8$，而真实气体约为 0.25~0.3，说明 van der Waals 是定性模型，但对应态原理对很多流体成功，具有普适意义。

### 5. Maxwell 等面积构造与两相共存

在 $T<T_c$ 的等温线上，均匀流体在亚稳区外出现不稳定段；实际达到平衡时，体系会相分离为液、气两相，共存压强 $p_*(T)$ 由 Maxwell 等面积构造确定：

$$
\int_{V_l}^{V_g}\left[p_*(T)-p(V_m,T)\right]dV_m=0,
$$

即水平共存线在 $p-V$ 图上把等温线的上下部分面积相抵。该条件可由 $G$ 相等推出（$p$ 相等时两相化学势相等等价于 $\psi$ 相等，积分条件即等面积）。两相区内质点可以在两相间分配，体积是两相体积的平均，$F$ 不是严格凸的（实际上是直线段）。van der Waals 方案因此给出液-气转变的完整热力学图像，并与下面统计模型的相变相衔接。

### 6. 临界现象与临界指数简介

接近临界点时，序参量（如液-气密度差、磁化强度）与响应函数出现幂律行为，如

$$
\rho_l-\rho_g\propto(-t)^\beta,\quad
\chi\propto|t|^{-\gamma},\quad
\xi\propto|t|^{-\nu},
$$

其中 $t=(T-T_c)/T_c$。平均场（van der Waals）给出 $\beta=1/2$、$\gamma=1$，而临界指数与微观细节无关、只依赖对称性与空间维度，体现普适性。这将在相变与临界现象节点系统展开。临界点附近关联长度发散，平均场失效，需要重整化群。

## 关键推导与直觉

### 为什么相平衡要求化学势相等

把粒子从 $\alpha$ 相移到 $\beta$ 相，总粒子数不变。若 $\mu_\beta<\mu_\alpha$，把粒子移过去可降低自由能，过程会自发继续；只有 $\mu_\beta=\mu_\alpha$ 才无净驱动力。这与“温度相等时热量净流为零、压强相等时体积功净变零”是同一逻辑：不同宏观流的驱动力共轭于某个强度量的差。相平衡线的方程由此而来，$d\mu=-sdT+vdp$ 又给出斜率。

### 为什么临界点处等温线出现拐点

压强对体积的导数 $-(\partial p/\partial V)_T$ 正比于等温压缩率的倒数；稳定性要求它为正。当 $(\partial p/\partial V)_T=0$ 时压缩率发散（临界点），曲线由降转升（$\partial p/\partial V>0$ 的区间）对应力学不稳定。临界点正是稳定区与不稳定区分界（spinodal）的汇合点，因此两个导数同时为零；van der Waals 方程正好产生这样一个点，并给出临界参数和对应态原理。

## 常见误区

- 误区：相平衡就是温度相等。 → 正解：还需压强相等与各组分化学势相等；仅温度相等远不足以保证平衡。
- 误区：两级相变都一定有潜热。 → 正解：一级相变有潜热，二级相变没有；两者由自由能导数是否连续区分。
- 误区：Clausius–Clapeyron 方程对任意相变都给出相同形式。 → 正解：该方程适用于两相共存的一级相变；需知道相变潜热与体积差，二级相变处潜热为零无法直接使用。
- 误区：van der Waals 等温线的负斜率段对应真实平衡态。 → 正解：那是力学不稳定区，需用 Maxwell 构造得到两相共存；S 形曲线的亚稳段对应过冷/过热。
- 误区：临界指数依赖具体物质。 → 正解：临界指数只依赖空间维度与序参量对称性等普适类，不依赖微观细节；平均场指数只在特定情况下适用。

## 自查问题

1. 由 Gibbs 相律求单组分体系三相共存时的自由度。
2. 写出 Clausius–Clapeyron 方程并解释冰-水线斜率为负的原因。
3. 如何由 van der Waals 方程得到临界参数与对应态方程？
4. 说明 Maxwell 等面积构造与化学势相等条件的关系。
5. 一级相变与二级相变的响应函数各有什么特征？

（答案与解析见对应习题：`physics/statistical-mechanics/phase-equilibrium#1` 等。）
