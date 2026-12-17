---
id: physics/theoretical-mechanics/canonical-transformations
title: 正则变换与泊松括号
subject: physics
course: 理论力学
courseSlug: theoretical-mechanics
order: 5
difficulty: 4
prerequisites: [physics/theoretical-mechanics/hamilton-equations]
related: []
tags: [正则变换, 生成函数, 泊松括号, 刘维尔定理]
---

# 正则变换与泊松括号

## 定位

研究相空间中的坐标变换：哪些变换保持正则方程的形式不变，以及如何借助生成函数把哈密顿量化简。泊松括号给出正则方程与守恒量的统一代数表述，是通向哈密顿–雅可比理论、统计力学与量子力学的关键一步。

## 知识清单

- 正则变换的定义与判别条件（辛条件）
- 生成函数 $F_1(q,Q,t)$、$F_2(q,P,t)$、$F_3(p,Q,t)$、$F_4(p,P,t)$
- 无穷小正则变换
- 泊松括号的定义、性质与运动方程
- 泊松括号与守恒量、泊松定理
- 正则不变量（相空间体积）与 Liouville 定理
- 作用量–角变量简介

## 核心内容

### 1. 正则变换的定义与辛条件

变换

$$
Q_i=Q_i(q,p,t),\qquad P_i=P_i(q,p,t)
$$

称为**正则变换**（canonical transformation），若在新变量下运动方程仍保持正则形式

$$
\dot Q_i=\frac{\partial K}{\partial P_i},\qquad
\dot P_i=-\frac{\partial K}{\partial Q_i},
$$

其中 $K=H+\partial F/\partial t$（$F$ 为生成函数的时间偏导项，见下）。等价判据是**辛条件**：

$$
\sum_i(dQ_i\wedge dP_i)=\sum_i(dq_i\wedge dp_i),
$$

或用基本泊松括号表示：

$$
\{Q_i,Q_j\}=0,\quad \{P_i,P_j\}=0,\quad \{Q_i,P_j\}=\delta_{ij}.
$$

满足 $\{Q_i,P_j\}=\delta_{ij}$ 的称为**正则变量**；坐标变换 $q\to Q$ 单独不一定是正则变换时，需要同时变换动量。正则变换的 Jacobi 行列式（相空间体积元之比）为 $\pm1$，即变换保持相空间体积。

### 2. 生成函数

正则变换可由一个母函数生成，常用四类：

| 生成函数 | 自变量 | 变换关系 |
|---|---|---|
| $F_1(q,Q,t)$ | $(q,Q)$ | $p_i=\partial F_1/\partial q_i,\ P_i=-\partial F_1/\partial Q_i$ |
| $F_2(q,P,t)$ | $(q,P)$ | $p_i=\partial F_2/\partial q_i,\ Q_i=\partial F_2/\partial P_i$ |
| $F_3(p,Q,t)$ | $(p,Q)$ | $q_i=-\partial F_3/\partial p_i,\ P_i=-\partial F_3/\partial Q_i$ |
| $F_4(p,P,t)$ | $(p,P)$ | $q_i=-\partial F_4/\partial p_i,\ Q_i=\partial F_4/\partial P_i$ |

其中 $F_2=F_1+\sum Q_iP_i$、$F_3=F_1-\sum q_ip_i$、$F_4=F_1+\sum Q_iP_i-\sum q_ip_i$（相差全微分）。正则条件要求 $\partial^2F/\partial q\partial P$ 等混合偏导非奇异才能显式解出新老变量。若生成函数显含时间，新哈密顿量为

$$
K=H+\frac{\partial F}{\partial t}.
$$

选择不同的 $F$ 可以化简 $H$：例如对平面谐振子可取 $F_1=\frac12m\omega q^2\cot Q$ 把 $H$ 变成 $K=\omega P$，此时 $Q$ 为循环坐标，运动立即解出。

### 3. 无穷小正则变换

取生成函数

$$
F_2=\sum_i q_iP_i+\varepsilon G(q,P)
$$

（$\varepsilon$ 小），则

$$
Q_i=q_i+\varepsilon\frac{\partial G}{\partial P_i}\approx q_i+\varepsilon\frac{\partial G}{\partial p_i},
\qquad
P_i=p_i-\varepsilon\frac{\partial G}{\partial q_i}.
$$

生成的无穷小变换由**生成元** $G$ 决定：$\delta q_i=\varepsilon\partial G/\partial p_i$、$\delta p_i=-\varepsilon\partial G/\partial q_i$。这与泊松括号作用的共轭形式一致：对任意 $f(q,p)$，

$$
\delta f=\varepsilon\{f,G\}.
$$

### 4. 泊松括号

定义

$$
\{f,g\}_{q,p}=\sum_i\left(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\right).
$$

性质：反对称性 $\{f,g\}=-\{g,f\}$、线性、Leibniz 律 $\{fg,h\}=f\{g,h\}+\{f,h\}g$、Jacobi 恒等式

$$
\{f,\{g,h\}\}+\{g,\{h,f\}\}+\{h,\{f,g\}\}=0.
$$

基本括号为 $\{q_i,q_j\}=\{p_i,p_j\}=0$、$\{q_i,p_j\}=\delta_{ij}$。正则方程可写成

$$
\dot q_i=\{q_i,H\},\qquad \dot p_i=\{p_i,H\},
$$

对任意不显含时间的力学量

$$
\frac{df}{dt}=\{f,H\}+\frac{\partial f}{\partial t}.
$$

于是 $f$ 守恒的条件是 $\{f,H\}=0$ 且不显含时间。若 $f,g$ 均守恒，则 $\{f,g\}$ 也守恒——**泊松定理**。

### 5. Liouville 定理与作用量–角变量

相空间流速 $\mathbf v=(\dot q,\dot p)$ 的散度为

$$
\nabla\cdot\mathbf v=\sum_i\left(\frac{\partial\dot q_i}{\partial q_i}+\frac{\partial\dot p_i}{\partial p_i}\right)
=\sum_i\left(\frac{\partial^2H}{\partial q_i\partial p_i}-\frac{\partial^2H}{\partial p_i\partial q_i}\right)=0,
$$

因此相流不可压缩，相空间体积元 $d^sq\,d^sp$ 沿轨迹保持不变，这就是**Liouville 定理**。它是统计物理中相密度演化与微正则系综的理论基础。对可积系统，可用正则变换把 $(q,p)$ 变成**作用量–角变量** $(I,\theta)$，其中 $I=\frac{1}{2\pi}\oint p\,dq$ 为作用量、$\theta$ 为角变量，使 $K=K(I)$、$\dot\theta=\omega(I)$ 为常数频率。

## 关键推导与直觉

### 生成函数从哪里来

正则变换的辛条件意味着存在函数 $F$ 使 $p_i\,dq_i-P_i\,dQ_i=dF$（相差全微分）。把 $dF$ 按不同变量展开，就得到四类生成函数。$F_1$ 的自然变量是 $(q,Q)$，因此给出 $p=\partial F_1/\partial q$ 与 $P=-\partial F_1/\partial Q$；Legendre 变换换掉部分变量就得到 $F_2,F_3,F_4$。正则变换的“母函数”角色，与拉格朗日量相差全导数时的“可加函数”是同一数学结构。

### 泊松括号是正则变换的生成器

无穷小正则变换 $\delta f=\varepsilon\{f,G\}$ 说明括号测量的是 $f$ 在“由 $G$ 生成的流”下的变化率。当 $G=H$ 时，$\{f,H\}$ 正是 $f$ 的时间演化率，所以泊松括号统一了“守恒量”与“对称变换生成元”两个概念，这也正是量子力学中 $[f,H]/i\hbar$ 的经典前身。

### Liouville 定理的直观图像

相空间的一团点在哈密顿流中随体积一起流动，既不压缩也不膨胀；虽然点的形状会改变，但所围体积恒定。若系统有耗散，描述就不是哈密顿形式，此时相体积会收缩——这正是“耗散不可逆”与“哈密顿可逆”的分界。

## 常见误区

- **误区：正则变换就是任意换坐标。** → 正解：只有同时变换动量的点变换才可能保持正则形式；单换坐标 $Q=Q(q)$ 一般要配 $\dot q\to$ 动量变换才正则。
- **误区：只要写出 $Q(q,p),P(q,p)$ 满足 $\{Q_i,Q_j\}=0$ 就是正则变换。** → 正解：还必须有 $\{Q_i,P_j\}=\delta_{ij}$（及 $\{P_i,P_j\}=0$），三类条件缺一不可。
- **误区：泊松括号与作用量无关，只是计算守恒量的技巧。** → 正解：它是泊松流形上的基本代数结构，正则方程、正则变换生成元与量子对易关系都以它为核心。
- **误区：$\{f,H\}=0$ 就意味着 $f$ 守恒。** → 正解：还需 $f$ 不显含时间，否则 $\dot f=\{f,H\}+\partial f/\partial t$ 可能不为零。
- **误区：相空间轨迹会随系统收缩（耗散系统除外）。** → 正解：对哈密顿系统 $\nabla\cdot\mathbf v=0$， Liouville 定理保证相体积守恒；有耗散/摩擦时相体积收缩。

## 自查问题

1. 写出正则变换的辛条件与坐标—动量正则条件，并说明两者等价性。
2. 四类生成函数的自变量与变换关系是什么？它们之间如何互换？
3. 用 $F_2$ 生成一个无穷小正则变换，说明 $G$ 的物理意义。
4. 证明泊松括号的 Jacobi 恒等式或 Leibniz 律。
5. 如何由泊松括号与哈密顿量验证一个力学量是否守恒？举一个例子。
6. 说明 Liouville 定理的推导中 $\nabla\cdot\mathbf v=0$ 如何得到。
