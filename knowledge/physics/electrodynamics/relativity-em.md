---
id: physics/electrodynamics/relativity-em
title: 狭义相对论与相对论电动力学
subject: physics
course: 电动力学
courseSlug: electrodynamics
order: 6
difficulty: 5
prerequisites: [physics/electrodynamics/vector-calculus, physics/electromagnetism/maxwell-equations]
related: []
tags: [狭义相对论, 洛伦兹变换, 四维矢量, 相对论电磁学]
---

# 狭义相对论与相对论电动力学

## 定位

麦克斯韦方程组本身就隐含狭义相对论：真空光速对所有惯性系相同，因此需重新定义时间与空间。本节点用四维矢量和张量把电动力学写成协变形式，统一电场与磁场、能量与动量，并讨论相对论粒子的运动与辐射。

## 知识清单

- 狭义相对论两条基本假设；Lorentz 变换与时空结构
- 四维矢量、度规、标量积；四维速度、四维动量
- 协变形式的 Maxwell 方程组与四维势
- 电磁场张量 $F^{\mu\nu}$、对偶张量；场变换公式
- 场的不变量 $E^2-c^2B^2$ 与 $\mathbf E\cdot\mathbf B$
- 相对论粒子动力学：能量动量关系；在电磁场中的运动
- 相对论多普勒效应、光行差；不变量与相对论性辐射
- 与经典极限的衔接（$v\ll c$）

## 核心内容

### 1. 基本假设与 Lorentz 变换

狭义相对论建立在两条假设上：**相对性原理**（一切物理定律在所有惯性系形式相同）与**光速不变原理**（真空光速 $c$ 与光源运动无关）。由此推得惯性系之间的变换为 Lorentz 变换（沿 $x$ 方向相对速度 $v$）：

$$
ct'=\gamma(ct-\beta x),\qquad x'=\gamma(x-\beta ct),\qquad y'=y,\ z'=z,
$$

$\beta=v/c$，$\gamma=1/\sqrt{1-\beta^2}$。变换保持时空间隔不变：

$$
ds^2=c^2dt^2-dx^2-dy^2-dz^2.
$$

时间膨胀 $\Delta t=\gamma\Delta\tau$、长度收缩 $L=L_0/\gamma$、同时性的相对性都是这一结构的结果。速度合成满足

$$
u'_\parallel=\frac{u_\parallel-v}{1-u_\parallel v/c^2},\quad
u'_\perp=\frac{u_\perp}{\gamma(1-u_\parallel v/c^2)},
$$

保证 $u\le c$ 不被破坏。当 $v\ll c$ 时退回 Galileo 变换。

### 2. 四维矢量与张量

把时间与空间统一为四维坐标 $x^\mu=(ct,\mathbf r)$。**四维速度** $U^\mu=\gamma(c,\mathbf u)=dx^\mu/d\tau$（$\tau$ 为固有时），满足 $U^\mu U_\mu=c^2$（取 $+---$ 号差）。四维动量

$$
p^\mu=(E/c,\mathbf p),\qquad
p^\mu p_\mu=\frac{E^2}{c^2}-p^2=m^2c^2,
$$

给出能量–动量关系

$$
E^2=p^2c^2+m^2c^4,\qquad E=\gamma mc^2,\quad \mathbf p=\gamma m\mathbf u.
$$

静能 $mc^2$ 与动能 $\gamma mc^2-mc^2$ 的区分是相对论的关键。任意两个四矢量的标量积 $a_\mu b^\mu=a^0b^0-\mathbf a\cdot\mathbf b$ 是 Lorentz 标量，为寻找协变形式提供指南：凡物理定律都应写成四维张量方程。

### 3. 协变 Maxwell 方程组

四维势 $A^\mu=(\phi/c,\mathbf A)$，定义**电磁场张量**

$$
F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu=
\begin{pmatrix}
0&-E_x/c&-E_y/c&-E_z/c\\
E_x/c&0&-B_z&B_y\\
E_y/c&B_z&0&-B_x\\
E_z/c&-B_y&B_x&0
\end{pmatrix}.
$$

麦克斯韦方程组合为两个协变方程：

$$
\partial_\mu F^{\mu\nu}=\mu_0 j^\nu,\qquad
\partial_\mu \tilde F^{\mu\nu}=0,
$$

其中 $j^\nu=(c\rho,\mathbf J)$ 为四维电流，$\tilde F^{\mu\nu}=\frac12\varepsilon^{\mu\nu\rho\sigma}F_{\rho\sigma}$ 为对偶张量（第二式即 Bianchi 恒等式，等价于 $\nabla\cdot\mathbf B=0$ 与 Faraday 定律）。电荷守恒 $\partial_\mu j^\mu=0$ 即连续性方程 $\partial\rho/\partial t+\nabla\cdot\mathbf J=0$。在 Lorenz 规范 $\partial_\mu A^\mu=0$ 下，四维势满足波动方程

$$
\Box A^\mu=\mu_0 j^\mu,\qquad
\Box=\frac{1}{c^2}\partial_t^2-\nabla^2,
$$

其解为四维推迟势 $A^\mu(x)=\frac{\mu_0}{4\pi}\int\frac{j^\mu(x',t-R/c)}{R}dV'$。可见全部静电、静磁、波动、辐射规律都是同一个四维方程的不同侧面。

### 4. 场的变换与不变量

电磁场张量在 Lorentz 变换下线性变换。沿 $x$ 方向以速度 $v$ 变换时：

$$
E'_x=E_x,\quad E'_y=\gamma(E_y-vB_z),\quad E'_z=\gamma(E_z+vB_y),
$$

$$
B'_x=B_x,\quad B'_y=\gamma\left(B_y+\frac{v}{c^2}E_z\right),\quad
B'_z=\gamma\left(B_z-\frac{v}{c^2}E_y\right).
$$

也就是说，**不同惯性系中的“电场”与“磁场”会互相转化**：一个参考系中纯静电场，在运动的参考系中会伴随磁场。这解释了两者本是同一物体的不同投影。

场有两个独立的不变量

$$
F^{\mu\nu}F_{\mu\nu}=2\left(B^2-\frac{E^2}{c^2}\right),\qquad
\epsilon^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma}\propto\mathbf E\cdot\mathbf B,
$$

故 $E^2-c^2B^2$ 与 $\mathbf E\cdot\mathbf B$ 的符号/是否为零在 Lorentz 变换下不变。据此可分类场：纯电场型（$E^2>c^2B^2$ 且 $\mathbf E\cdot\mathbf B=0$）总可找到系使其只有电场；纯磁场型（$c^2B^2>E^2$ 且 $\mathbf E\cdot\mathbf B=0$）总可只有磁场。若 $\mathbf E\cdot\mathbf B\ne0$，则 $E\perp B$ 与 $E>cB$ 不能同时满足，无法消去任一者。

### 5. 相对论粒子在电磁场中的运动

四维运动方程 $dp^\mu/d\tau=qF^{\mu\nu}U_\nu$ 的分量形式为

$$
\frac{d}{dt}(\gamma m\mathbf u)=q(\mathbf E+\mathbf u\times\mathbf B),
$$

即 Lorentz 力在相对论下的正确形式（质量取静止质量，动量用 $\gamma m\mathbf u$）。磁场不做功，能量变化只来自电场：

$$
\frac{d(\gamma mc^2)}{dt}=q\mathbf E\cdot\mathbf u.
$$

重要应用：回旋运动频率 $\omega_c=qB/(\gamma m)$ 随 $\gamma$ 降低；同步辐射功率 $\propto\gamma^4$；相对论性 Doppler 效应 $\nu'=\nu\gamma(1-\beta\cos\theta)$。四维形式的协变性保证了计算在任意惯系中一致，也表明经典力学需要修改——此即“相对论电动力学”的物理动机。

### 6. 相对论因果性

Lorentz 变换保持类时/类空间隔的区分，从而保持因果顺序：在任意惯性系中，类时连接的事件先后顺序不变。这是狭义相对论对“超光速信号”的严格限制。辐射的推迟势（而非瞬时势）正是这一因果性在电动力学中的体现：场不能瞬间传播，只能以光速影响别处。

## 关键推导与直觉

### 为什么电场和磁场是同一个张量的分量

在 $F^{\mu\nu}$ 中，$E_i$ 与 $B_i$ 被放进同一个反对称矩阵，其意义是：电磁场的本质是四维势的旋度（外微分）。磁场是“空间−空间”分量、电场是“时间−空间”分量；在 Lorentz 变换下，时间与空间混合，于是 $E$ 与 $B$ 也混合。这一图像下“磁力是运动电荷被 Lorentz 收缩后的电力的相对论效应”就有精确含义：在电子静止系中纯磁场力消失，只剩电场力，回到同一物理结果。

### 为什么 $E^2-c^2B^2$ 是不变量

它来自 $F_{\mu\nu}F^{\mu\nu}$ 的缩并，Lorentz 变换矩阵 $\Lambda^\mu{}_\nu$ 满足 $\Lambda^{\mathsf T}\eta\Lambda=\eta$，故缩并是标量。不变量给出场的“分类”：$E>cB$ 的场可通过 boost 变成纯电场（例如点电荷的静电场）；$cB>E$ 的场可化为纯磁场（如理想螺线管）。若两者相等且 $\mathbf E\perp\mathbf B$，则为平面波——所有惯性系中都是平面波，因为平面波没有特殊的“静止系”。

### 为什么 $E=mc^2$ 是动能公式的推广

$E=\gamma mc^2$ 在 $v\ll c$ 时展开为 $mc^2+\frac12mv^2+\cdots$。$mc^2$ 是“静止时仍存在的能量”，与质量互化（核反应中的质量亏损 $E=\Delta mc^2$）。$E^2=p^2c^2+m^2c^4$ 对光子（$m=0$）给出 $E=pc$，正是电磁波的能流与动量关系。

## 常见误区

- **误区：质量随速度增大 $m=\gamma m_0$，所以 $E=\gamma mc^2$ 是“质量变大”。** → 正解：现代约定质量是静止质量（不随速度变），$E$ 与 $p$ 的增大来自 $\gamma$ 因子；把 $\gamma m$ 称为“动质量”只是旧约定，易引起混淆。
- **误区：磁场只对运动电荷有作用，所以磁场是“相对论效应”且本质不独立。** → 正解：磁场是场的空间部分，在不同参考系下与电场互相混合；在某一参考系中确有纯粹磁场（如平面波或运动电荷的横向场），但两者都是同一张量的内容，而非“虚拟的”。
- **误区：$E^2-c^2B^2$ 与 $E\cdot B$ 在任何情况下都是零。** → 正解：它们分别对平面波为零（对平面波 $E=cB$ 且 $E\perp B$），对一般场不为零，且它们的数值随参考系不变。
- **误区：Lorentz 变换对所有事件同时有效，同时性是绝对的。** → 正解：不同惯性系对“同时”的判断不同（同时性的相对性）；Lorentz 变换混合时间与空间，但保持因果顺序。
- **误区：$F^{\mu\nu}F_{\mu\nu}$ 是洛伦兹不变量，所以任意场都可通过 Lorentz 变换化为纯电场。** → 正解：只有 $\mathbf E\cdot\mathbf B=0$ 且 $E^2>c^2B^2$ 才能化为纯电场；若 $\mathbf E\cdot\mathbf B\ne0$ 或 $cB>E$，做不到。
- **误区：Maxwell 方程在垂直于运动方向的分量也不变。** → 正解：只有沿 boost 方向的 $E_\parallel$、$B_\parallel$ 不变；横向分量与另一个场耦合，变换公式中含 $\gamma$。

## 自查问题

1. 由两条基本假设导出 Lorentz 变换，并说明时空间隔不变性的含义。
2. 如何由四维势构造电磁场张量？写出协变 Maxwell 方程组的两个方程及其物理内容。
3. 写出 $E$、$B$ 的 Lorentz 变换公式，举一个“纯电场变成含磁场”的例子。
4. 场的不变量是什么？如何用它们判断一个场能否通过参考系变换变成纯电场或纯磁场？
5. 写出相对论粒子的运动方程，说明为何磁场不做功、回旋频率随能量如何变化。
6. 为什么说推迟势体现了狭义相对论的因果性？
