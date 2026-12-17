---
id: physics/electrodynamics/magnetostatic-bv
title: 静磁边值问题与磁矢势
subject: physics
course: 电动力学
courseSlug: electrodynamics
order: 3
difficulty: 4
prerequisites: [physics/electrodynamics/vector-calculus, physics/electromagnetism/magnetic-field]
related: []
tags: [磁矢势, 静磁边值, 磁偶极子]
---

# 静磁边值问题与磁矢势

## 定位

静磁场的势方法与静电边值问题的对应：用磁矢势 $\mathbf A$（或磁标势）把 $\nabla\cdot\mathbf B=0$ 与 $\nabla\times\mathbf B=\mu_0\mathbf J$ 化为泊松方程，处理磁介质边界、磁偶极与磁多极。它是理解“规范”与超导（Meissner 效应）的门口。

## 知识清单

- 静磁方程与磁矢势的引入、库仑规范
- 磁矢势的泊松方程与积分表示
- 磁标势、磁荷极值情形与使用条件
- 磁介质中的 $\mathbf H$ 与边界条件
- 磁偶极子与磁多极展开
- 镜像法（超导体/μ→∞ 介质）与典型边值问题
- 磁能、电感与静磁场能量密度
- 规范变换与矢势的非唯一性

## 核心内容

### 1. 静磁方程与矢势

静磁场满足

$$
\nabla\cdot\mathbf B=0,\qquad \nabla\times\mathbf B=\mu_0\mathbf J.
$$

由 $\nabla\cdot\mathbf B=0$，可引入**磁矢势** $\mathbf A$ 使 $\mathbf B=\nabla\times\mathbf A$。$\mathbf A$ 不唯一：作规范变换 $\mathbf A\to\mathbf A+\nabla\chi$ 不改变 $\mathbf B$。常选**库仑规范** $\nabla\cdot\mathbf A=0$，此时

$$
\nabla^2\mathbf A=-\mu_0\mathbf J
$$

（利用 $\nabla\times\nabla\times\mathbf A=\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A$）。无界空间解为

$$
\mathbf A(\mathbf r)=\frac{\mu_0}{4\pi}\int\frac{\mathbf J(\mathbf r')}{|\mathbf r-\mathbf r'|}\,dV',
$$

静磁无散、无旋条件与静电泊松方程一一对应，因此静电的一切边界值数学工具都可借用。

### 2. 磁标势

在**无电流**区域（$\nabla\times\mathbf B=0$）可引入磁标势 $\phi_m$ 使 $\mathbf H=-\nabla\phi_m$，于是 $\nabla^2\phi_m=-(\nabla\cdot\mathbf M)$ 或对线性介质 $\nabla^2\phi_m=0$（无自由磁荷区域）。**磁标势不能用于含电流的区域**（例如载流导线附近），因为那里 $\nabla\times\mathbf H=\mathbf J\ne0$。对永磁体可以把 $\nabla\cdot\mathbf M$ 看作等效磁荷密度处理，这是“磁荷”图像的来源；在真空中并没有磁单极，它只是数学等价。

### 3. 边界条件

静磁介质界面（法向 $\hat{\mathbf n}$ 由 1 指向 2，无自由面电流、无表面磁荷）满足

$$
B_{1n}=B_{2n},\qquad H_{1t}=H_{2t},
$$

即

$$
\mathbf n\cdot(\mathbf B_2-\mathbf B_1)=0,\qquad
\mathbf n\times(\mathbf H_2-\mathbf H_1)=\mathbf K_f.
$$

对 $\mu\to\infty$ 的理想铁磁体，其内部 $\mathbf H=0$ 的近似使其表面成为等磁标势面，从而与“导体表面等势”形成类比；超导体的 Meissner 效应则给出内部 $\mathbf B=0$，边界上 $B_n=0$。

### 4. 磁偶极子与多极展开

小电流回路在远处产生**磁偶极场**

$$
\mathbf B(\mathbf r)=\frac{\mu_0}{4\pi}\frac{3(\mathbf m\cdot\hat{\mathbf r})\hat{\mathbf r}-\mathbf m}{r^3},
$$

其中 $\mathbf m=\frac12\oint\mathbf r\times\mathbf I\,dl=I\mathbf S$（平面回路，$\mathbf S$ 为面积矢量）。在磁偶极子所在处有

$$
\mathbf B_{\text{偶极}}(\mathbf r)=\frac{\mu_0}{4\pi}\nabla\times\left(\frac{\mathbf m\times\mathbf r}{r^3}\right)
=\frac{\mu_0}{4\pi}\left[\frac{3(\mathbf m\cdot\hat{\mathbf r})\hat{\mathbf r}-\mathbf m}{r^3}+\frac{8\pi}{3}\mathbf m\,\delta^{(3)}(\mathbf r)\right].
$$

后者的 $\delta$ 项表示回路内部场的“接触项”，来自 $\mathbf r=0$ 的奇性；计算包含偶极源处场或受力时不能忽略。对一般局域电流分布，远场按 $\mathbf m$、磁四极等展开，与静电多极展开对应。回顾磁矢势与磁偶极的关系：$\mathbf A_{\text{dip}}=\frac{\mu_0}{4\pi}\frac{\mathbf m\times\hat{\mathbf r}}{r^2}$。

### 5. 磁能与电感

静磁能密度 $u=\frac{1}{2\mu_0}B^2=\frac12\mathbf B\cdot\mathbf H$（线性介质），总能量

$$
W=\frac12\int\mathbf J\cdot\mathbf A\,dV,
$$

对细导线回路化为 $W=\frac12 I\oint\mathbf A\cdot d\mathbf l=\frac12L I^2$。

电感 $L=\Phi/I$、$W=\frac12LI^2$。矢势的规范非唯一性不影响 $W$：$W=\frac12\int\mathbf J\cdot\mathbf A$ 中的规范项 $\frac12\int\mathbf J\cdot\nabla\chi$ 通过分部积分（$\nabla\cdot\mathbf J=0$）为零，这体现物理量的规范不变性。

### 6. 典型边值问题与镜像

- **超导平面（理想抗磁）**：平行载流导线在超导平面上方，镜像电流方向相反（$B_n|_{S}=0$），与接地导体平面静电极像（$\phi|_S=0$）的“镜像电荷反号”类比。
- **μ→∞ 的铁磁平面**：镜像电流与原电流同向，因为要求 $H_t=0$ 等价于 $B_n$ 的镜像条件与超导相反。
- **无限长载流圆柱/空腔**：由安培环路定理与边界条件直接求解，$\mathbf B$ 在空腔内均匀（如球壳内的均匀磁场问题）。
- **磁偶极子在超导球上方**：近似为镜像磁偶极，用于磁悬浮（超导磁悬浮的经典模型）。

## 关键推导与直觉

### 为什么 $\mathbf A$ 可以取库仑规范

$\nabla\cdot\mathbf A=0$ 能否总被满足？对任意 $\mathbf A$，若令 $\mathbf A'=\mathbf A+\nabla\chi$，则 $\nabla\cdot\mathbf A'=\nabla\cdot\mathbf A+\nabla^2\chi$；取 $\chi$ 满足泊松方程 $\nabla^2\chi=-\nabla\cdot\mathbf A$，即可使 $\nabla\cdot\mathbf A'=0$。这与静电库仑势的选择完全类似，说明“规范”就是利用 $\mathbf A$ 的不唯一性来简化方程，而不改变 $\mathbf B$。库仑规范下 $\mathbf A$ 的泊松方程解与静电势解形式相同，这是后续磁偶极、磁多极展开计算的标准路径。

### 为什么磁标势在电流区失效

$\mathbf H=-\nabla\phi_m$ 会自动给出 $\nabla\times\mathbf H=0$。但安培环路定理要求绕电流的闭合回路 $\oint\mathbf H\cdot d\mathbf l=I\ne0$；若 $\mathbf H=-\nabla\phi_m$，该环量必为零，矛盾。因此磁标势只能在不含电流的单连通区域使用；要描述载流线圈的场必须用 $\mathbf A$，或把电流当作“切口”让区域变成单连通并加上跃变条件。这揭示了“拓扑与规范”的深层联系。

### 超导体与理想导体的区别

理想导体只要求 $\mathbf E=0$ 且磁通冻结在体内；超导体在 Meissner 态还要求 $\mathbf B=0$，所以外加磁场会被排出，产生表面电流并给出磁悬浮。镜像法上，超导平面对磁偶极的镜像方向与理想导体不同——这正是区分“抗磁”与“冻结磁通”的关键试验。

## 常见误区

- **误区：$\mathbf B$ 是 $\mathbf A$ 的梯度。** → 正解：$\mathbf B=\nabla\times\mathbf A$；梯度型场无旋，而静磁场无散、有旋（在电流处）。
- **误区：磁标势可像电势一样用于任何静磁问题。** → 正解：只能用于 $\mathbf J=0$ 的单连通区域；有电流时必须用 $\mathbf A$ 或处理切口。
- **误区：$\mathbf A$ 唯一确定。** → 正解：$\mathbf A$ 只确定到梯度，规范变换不影响物理场；只有加上规范条件后才在给定边界条件下确定。
- **误区：磁偶极场公式在任何处都可用，包括源处。** → 正解：在偶极所在处（回路内部）要用带 $\delta$ 项的完整表达式，否则会漏掉接触场。
- **误区：理想铁磁边界与超导边界给出相同的镜像方向。** → 正解：超导（$\mathbf B=0$，$B_n=0$）与 $\mu\to\infty$ 铁磁（$H_t=0$）边界条件不同，镜像电流方向相反。
- **误区：$\mathbf A$ 的数值大小有直接物理意义。** → 正解：$\mathbf A$ 有规范自由度，封闭回路环量 $\oint\mathbf A\cdot d\mathbf l=\Phi$ 才具有物理意义（Aharonov–Bohm 效应中 $-q\mathbf A\cdot\mathbf v$ 耦合也与动力学相关）。

## 自查问题

1. 由静磁方程引入 $\mathbf A$ 并选取库仑规范，导出 $\nabla^2\mathbf A=-\mu_0\mathbf J$。
2. 为什么磁标势不能用于载流导线附近？在什么区域可以用？
3. 写出磁感应强度与磁场强度在介质分界面上的边界条件，并说明它们的来源。
4. 求磁偶极子的矢势与磁感应强度，说明 $\delta$ 项的意义。
5. 超导平面与高磁导率平面分别满足什么边界条件？它们的镜像电流方向为何不同？
6. 证明 $\int\mathbf J\cdot\mathbf A\,dV$ 在规范变换下不变（设 $\nabla\cdot\mathbf J=0$）。
