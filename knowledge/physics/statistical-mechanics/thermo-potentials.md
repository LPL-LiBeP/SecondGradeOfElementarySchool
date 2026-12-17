---
id: physics/statistical-mechanics/thermo-potentials
title: 热力学势、平衡判据与稳定性
subject: physics
course: 热力学与统计物理
courseSlug: statistical-mechanics
order: 2
difficulty: 4
prerequisites: [physics/statistical-mechanics/thermo-laws]
related: []
tags: [焓, 自由能, 吉布斯函数, 平衡判据]
---

# 热力学势、平衡判据与稳定性

## 定位

内能的自然变量是 $(S,V,N)$；实验中常固定的是 $(T,V,N)$ 或 $(T,p,N)$。Legendre 变换给出焓 $H$、Helmholtz 自由能 $F$、Gibbs 自由能 $G$ 与巨势 $\Omega$，它们分别是不同约束下的热力学势，平衡判据与稳定性条件都归结为相应势的极小。Maxwell 关系把可测量联系起来，Gibbs–Helmholtz 方程连接不同势。这一节点是热力学统计物理的“坐标变换”工具，也是相平衡与统计系综的桥梁。

## 知识清单

- Legendre 变换与热力学势的选择
- 焓 $H$、Helmholtz 自由能 $F$、Gibbs 自由能 $G$、巨势 $\Omega$
- 各势的自然变量与微分形式
- Maxwell 关系
- Gibbs–Helmholtz 方程
- 平衡判据：孤立系统 $S$ 最大、等温等容 $F$ 最小、等温等压 $G$ 最小、开放系统 $\Omega$ 最小
- 稳定性条件 $C_V>0$、$\kappa_T>0$
- 热容与内能、熵的偏导关系
- 热力学势作为状态函数在相变与响应中的应用

## 核心内容

### 1. Legendre 变换

内能的自然变量是 $(S,V,N)$。若想以 $T$ 替代 $S$，作 Legendre 变换

$$
F=U-TS.
$$

则 $dF=dU-TdS-SdT=-SdT-pdV+\mu dN$，$F$ 的自然变量是 $(T,V,N)$。类似地：

$$
H=U+pV,\qquad dH=TdS+Vdp+\mu dN;
$$
$$
G=U-TS+pV=H-TS,\qquad dG=-SdT+Vdp+\mu dN;
$$
$$
\Omega=U-TS-\mu N,\qquad d\Omega=-SdT-pdV-Nd\mu.
$$

最后由 Euler 关系 $U=TS-pV+\mu N$，得

$$
G=\mu N,\qquad \Omega=-pV\qquad(\text{单组分}).
$$

对多组分，$G=\sum_i\mu_iN_i$，$\Omega=-pV$。各势中的符号与自然变量要一一对应：自然变量是那些“被替换成相应强度量”的量。若误用 $dF=-SdT-pdV$ 而忽略 $\mu dN$，会在开放系统或粒子数可变时出错。

### 2. Maxwell 关系

各势是态函数，其微分的交叉偏导相等。由 $dF=-SdT-pdV$ 得

$$
\left(\frac{\partial S}{\partial V}\right)_T
=\left(\frac{\partial p}{\partial T}\right)_V.
$$

由 $dG=-SdT+Vdp$ 得

$$
-\left(\frac{\partial S}{\partial p}\right)_T
=\left(\frac{\partial V}{\partial T}\right)_p.
$$

由 $dH=TdS+Vdp$ 得

$$
\left(\frac{\partial T}{\partial p}\right)_S
=\left(\frac{\partial V}{\partial S}\right)_p.
$$

由 $dU=TdS-pdV$ 得

$$
\left(\frac{\partial T}{\partial V}\right)_S
=-\left(\frac{\partial p}{\partial S}\right)_V.
$$

这些关系把难的偏导（如熵随体积的变化）换成易测的偏导（热膨胀系数、等温压缩率等）。若含 $\mu$ 的项，相应得到 $\partial S/\partial N$、$\partial\mu/\partial T$ 等的 Maxwell 关系，这时要注意固定其他变量。

### 3. Gibbs–Helmholtz 方程

由 $G=H-TS$、$S=-(\partial G/\partial T)_p$，得

$$
H=G-T\left(\frac{\partial G}{\partial T}\right)_p
=-T^2\left(\frac{\partial (G/T)}{\partial T}\right)_p,
\qquad
S=-\left(\frac{\partial G}{\partial T}\right)_p.
$$

等价地

$$
\frac{\partial(G/T)}{\partial T}
=-\frac{H}{T^2},
$$

以及

$$
\frac{\partial(F/T)}{\partial T}
=-\frac{U}{T^2}.
$$

它们用于由自由能求焓、熵与内能，也是从配分函数求热力学量的标准桥梁（$F=-k_BT\ln Z$）。

### 4. 平衡判据

不同约束对应不同的热力学势取极小（或极大）：

- 孤立系统（$U,V,N$ 固定）：熵 $S$ 极大，等价于 $U(S,V,N)$ 在给定 $S,V,N$ 下最小。
- 等温等容（$T,V,N$ 固定）：Helmholtz 自由能 $F$ 极小。
- 等温等压（$T,p,N$ 固定）：Gibbs 自由能 $G$ 极小。
- 开放系统（$T,V,\mu$ 固定）：巨势 $\Omega$ 极小。

以 $F$ 为例，在 $T,V,N$ 固定下，任意态变到平衡态使 $F$ 不增；平衡时为极小。$G$ 判据对恒温恒压过程同样如此。这些判据由 Legendre 变换与最大功原理推出：在给定约束下系统能做的最小/最大功由相应势差给出。例如恒温恒压过程的非体积功最大值是 $-\Delta G$。

### 5. 稳定性条件

热力学稳定性要求平衡点为极小，二阶变分非负。对单组分体系，通常归结为

$$
C_V>0,\qquad
\kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T>0.
$$

即等容吸热时温度升高、等温压缩时体积减小（压强升高）。第二条件也可写成 $(\partial p/\partial V)_T<0$，这是力学稳定性的表现；当体系出现 $(\partial p/\partial V)_T>0$ 的区域时，均匀态不稳定，会发生相分离。van der Waals 等温线在低温下出现负压缩率区，正是需要 Maxwell 构造（气液两相共存）的信号。$C_V>0$ 还与 $F$ 关于 $T$ 的凹性（$(\partial^2F/\partial T^2)_V=-C_V/T<0$）一致。

### 6. 热力学势与响应函数

常用响应关系：

$$
C_V=T\left(\frac{\partial S}{\partial T}\right)_V,
\qquad
C_p=T\left(\frac{\partial S}{\partial T}\right)_p,
$$
$$
\alpha=\frac1V\left(\frac{\partial V}{\partial T}\right)_p,
\qquad
\kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T,
$$
$$
C_p-C_V=\frac{TV\alpha^2}{\kappa_T}.
$$

最后一式说明 $C_p\ge C_V$（因 $\alpha^2/\kappa_T\ge0$），且对理想气体化为 $nR$（$\alpha=1/T$、$\kappa_T=1/p$、$V=nRT/p$）。$F$、$G$ 的全微分形式也直接给出 $S$ 与 $p$ 的偏导：$S=-(\partial F/\partial T)_V$、$p=-(\partial F/\partial V)_T$；这些在统计物理中由配分函数求热力学量时反复使用。

## 关键推导与直觉

### 为什么 Legendre 变换后的势仍能决定平衡

内能是 $S,V,N$ 的函数；若实验固定 $T$ 而非 $S$，最方便的变量是 $T$。Legendre 变换 $F=U-TS$ 把“用 $S$ 换 $T$”：$dF=-SdT-pdV$，此时 $F$ 对自然变量 $(T,V)$ 的驻值对应约束 $(T,V)$ 下的平衡。这是“约束变分时引入乘子”的热力学版本：温度作为拉格朗日乘子加上去，$F$ 就是相应的约束势。类似地，$G=F+pV$ 把体积换成压强，$H=U+pV$ 把体积换成压强而保留 $S$，$\Omega=F-\mu N$ 把 $N$ 换成 $\mu$。理解了这一对应，就不会把各势的变量与判据搞混。

### 为什么稳定性要求 $C_V>0$ 与 $\kappa_T>0$

对孤立系统，将 $S$ 在平衡附近作二阶展开，要求二阶变分为负（极大）；对能量固定、分成两部分交换热量的情形，$S$ 的二阶变分等于 $-\frac{C_V}{2T^2}(\delta T_1)^2$ 的形式，故稳定性要求 $C_V>0$。类似地，允许体积涨落时，二阶项与 $(\partial p/\partial V)_T$ 相关，要求 $\kappa_T>0$。若违反，微小的均匀涨落会自发放大，系统将失稳分离为两相（例如 van der Waals 气的负斜率段）。这是热力学相分离的判据来源，也说明为什么 Spinodal 线内的状态不能实现。

## 常见误区

- 误区：所有过程都应使 $F$ 或 $G$ 减小。 → 正解：只有相应约束保持不变时（等温等容 $F$、等温等压 $G$）才如此；一般过程应看 $S$ 或 $U$ 的变化。
- 误区：$G=\mu N$ 对永远成立。 → 正解：对单组分均匀体系成立（由 Euler 关系）；多组分时为 $\sum\mu_iN_i$；对非均匀或界面效应不可忽略的有限系统要谨慎。
- 误区：Maxwell 关系可任意固定变量。 → 正解：每个 Maxwell 关系都源自特定势的自然变量，偏导要固定正确的变量，例如 $(\partial S/\partial V)_T=(\partial p/\partial T)_V$。
- 误区：$C_p$ 总大于 $C_V$ 是因为“膨胀要对外做功”。 → 正解：一般 $C_p-C_V=TV\alpha^2/\kappa_T\ge0$ 是普遍关系；等压过程确实需额外热做膨胀功，但大小由 $\alpha$、$\kappa_T$ 决定。
- 误区：稳定平衡只要求一阶导数为零。 → 正解：还要求二阶变分非负，即 $C_V>0$、$\kappa_T>0$；一阶条件只是驻值。

## 自查问题

1. 对 $H,F,G,\Omega$ 分别写出定义、自然变量与微分形式。
2. 由 $F$ 导出 Maxwell 关系 $(\partial S/\partial V)_T=(\partial p/\partial T)_V$。
3. 说明 $G/T$ 对 $T$ 的偏导与 $H$ 的关系。
4. 写出不同约束下的平衡判据，并解释 $F$ 与 $G$ 的判据为何不同。
5. 由稳定性条件说明 van der Waals 等温线负斜率区的意义。

（答案与解析见对应习题：`physics/statistical-mechanics/thermo-potentials#1` 等。）
