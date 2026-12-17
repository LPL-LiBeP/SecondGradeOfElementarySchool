---
id: physics/electromagnetism/magnetic-field
title: 稳恒磁场与安培定律
subject: physics
course: 电磁学
courseSlug: electromagnetism
order: 5
difficulty: 3
prerequisites: [physics/electromagnetism/current-circuits, physics/mechanics/momentum]
related: []
tags: [磁场, 毕奥-萨伐尔定律, 安培环路定理, 洛伦兹力]
---

# 稳恒磁场与安培定律

## 定位

电荷运动产生磁场，磁场又对运动电荷施力。本节点与静电场部分平行建立"源—场—力"的框架：毕奥—萨伐尔定律给出稳恒电流的磁场，安培环路定理给出对称情形下的快捷计算，洛伦兹力与安培力描述磁场对运动电荷与载流导线的作用。它是电磁感应与麦克斯韦方程组的直接基础。

## 知识清单

- 磁感应强度 $\mathbf B$、磁感线与磁场高斯定理
- 毕奥—萨伐尔定律
- 典型电流的磁场：直导线、圆环、螺线管
- 安培环路定理及其应用
- 洛伦兹力与带电粒子在匀强磁场中的运动
- 安培力与平行载流导线间的相互作用
- 磁矩、磁力矩与磁力做功
- 霍尔效应

## 核心内容

### 1. 磁感应强度与磁场的高斯定理

磁场用磁感应强度 $\mathbf B$ 描述，单位特斯拉 $\mathrm T$（$1\,\mathrm T=1\,\mathrm{N/(A\cdot m)}$）。不同于电场线起止于电荷，磁感线是闭合曲线，没有"磁荷"作为源或汇，因而

$$
\oint_S\mathbf B\cdot\mathrm d\mathbf S=0
\quad(\text{磁场高斯定理}),
$$

微分形式 $\nabla\cdot\mathbf B=0$，说明磁场是无源场。磁通量 $\Phi=\int\mathbf B\cdot\mathrm d\mathbf S$，单位韦伯 $\mathrm{Wb}=\mathrm{T\cdot m^2}$。磁感线密处磁场强，其切线方向即 $\mathbf B$ 的方向；在磁体外部由 N 极指向 S 极，内部由 S 极指向 N 极，形成闭合回路。

### 2. 毕奥—萨伐尔定律

一段电流元 $I\,\mathrm d\mathbf l$ 在真空中到场点 $\mathbf r$ 处产生的磁场为

$$
\mathrm d\mathbf B=\frac{\mu_0}{4\pi}\frac{I\,\mathrm d\mathbf l\times\hat{\mathbf r}}{r^2},
\qquad
\mu_0\approx4\pi\times10^{-7}\ \mathrm{T\cdot m/A},
$$

$\mu_0$ 为真空磁导率，$\hat{\mathbf r}$ 由电流元指向场点。整个电流分布的磁场由各电流元叠加，即 $\mathbf B=\int\mathrm d\mathbf B$。该定律与库仑定律地位类似，是计算任意稳恒电流磁场的基本工具。

典型结果：

- 无限长直导线：$B=\dfrac{\mu_0I}{2\pi a}$（$a$ 为到导线的距离），磁感线为以导线为轴的同心圆，绕向由右手螺旋定则确定；
- 圆环电流圆心处：$B=\dfrac{\mu_0I}{2R}$；
- 圆环轴线上距圆心 $x$ 处：$B=\dfrac{\mu_0IR^2}{2(R^2+x^2)^{3/2}}$，方向沿轴，$x\gg R$ 时退化为磁偶极子场；
- 无限长密绕螺线管内部：$B=\mu_0 nI$（$n=N/L$ 为单位长度匝数），端口处约为内部的一半；
- 环形螺线管内部：$B=\dfrac{\mu_0NI}{2\pi r}$（$r$ 为到环中心的距离）。

### 3. 安培环路定理

真空中稳恒磁场沿任意闭合回路的线积分，等于回路所包围的电流代数和乘以 $\mu_0$：

$$
\oint_L\mathbf B\cdot\mathrm d\mathbf l=\mu_0\sum I_{\text{内}} .
$$

电流的正负按右手螺旋关系确定：右手四指沿回路绕行方向，拇指所指方向上的电流取正。定理中的 $\mathbf B$ 是**所有**电流产生的总磁场，但环路积分只由穿过回路所围曲面的电流决定。使用它求场强同样要求对称性：场点在回路上、$\mathbf B$ 沿切向且大小恒定（或点积为零），如无限长直导线取同心圆、密绕螺线管取矩形回路、同轴电缆取同轴圆。

典型应用：无限长均匀载流圆柱（半径 $R$，电流 $I$）内部 $B=\dfrac{\mu_0Ir}{2\pi R^2}$、外部 $B=\dfrac{\mu_0I}{2\pi r}$；同轴电缆内外导体之间 $B=\dfrac{\mu_0I}{2\pi r}$、外导体以外为零；螺线管内 $B=\mu_0nI$。这些结果与毕奥—萨伐尔定律积分给出的一致，但计算简便得多。

### 4. 洛伦兹力与带电粒子运动

运动电荷在磁场中受力

$$
\mathbf F=q\mathbf v\times\mathbf B .
$$

其大小 $F=qvB\sin\theta$，方向垂直 $\mathbf v$ 与 $\mathbf B$ 所在平面；洛伦兹力永远垂直于速度，故**不做功**，只改变速度方向、不改变速率。若 $\mathbf v\parallel\mathbf B$，力为零；若 $\mathbf v\perp$ 匀强磁场，粒子做匀速圆周运动：

$$
r=\frac{mv}{qB},\qquad
T=\frac{2\pi m}{qB},
$$

周期与速度无关（这一点是回旋加速器的基础）；若 $\mathbf v$ 与 $\mathbf B$ 斜交，则分解为沿场的匀速运动与垂直场的圆周运动，合成等距螺旋线。速度选择器利用交叉的匀强电场与磁场，$qE=qvB$ 时 $v=E/B$ 的粒子直线通过，与电荷量、质量无关。

### 5. 安培力、磁矩与霍尔效应

载流导线在磁场中受力 $\mathrm d\mathbf F=I\,\mathrm d\mathbf l\times\mathbf B$；匀强磁场中长为 $L$ 的直导线受力 $F=ILB\sin\theta$。两条平行载流长直导线单位长度相互作用力

$$
\frac{F}{L}=\frac{\mu_0I_1I_2}{2\pi d},
$$

同向电流相吸、反向电流相斥（可先求一条导线的磁场，再用安培力判断）。

闭合平面线圈的磁矩 $\mathbf m=IS\hat{\mathbf n}$（$\hat{\mathbf n}$ 由右手螺旋定则确定），在匀强磁场中

$$
\boldsymbol\tau=\mathbf m\times\mathbf B,\qquad U_m=-\mathbf m\cdot\mathbf B .
$$

匀强磁场对闭合线圈的合力为零，但可有力矩使其转动，这是电动机与磁电式仪表的基础。

霍尔效应：把载流导体薄片置于垂直它的磁场中，载流子受洛伦兹力偏转，两侧积累电荷形成横向电场，稳定时 $qE_H=qvB$，霍尔电压

$$
U_H=\frac{IB}{nqd},
$$

$d$ 为沿磁场方向的厚度。霍尔电压的正负可判定载流子类型，大小可测载流子浓度。

## 关键推导与直觉

### 长直导线与圆环中心的磁场

无限长直导线可视为从 $-\infty$ 到 $+\infty$ 的直线电流，积分 $\mathrm d\mathbf B=\frac{\mu_0I}{4\pi}\frac{\mathrm dl\sin\theta}{r^2}$。几何上 $\mathrm dl\sin\theta=r\,\mathrm d\theta$ 型关系把积分化为 $\int_0^\pi\sin\theta\,\mathrm d\theta$，得到 $B=\mu_0I/(2\pi a)$。圆环中心处各电流元的 $\mathrm d\mathbf l$ 都与到场点的 $\mathbf r$ 垂直，$\mathrm d\mathbf B$ 同向，故直接积分得 $B=\frac{\mu_0I}{4\pi}\cdot\frac{2\pi R}{R^2}=\frac{\mu_0I}{2R}$。这两个计算都体现了"先看清 $\mathrm d\mathbf l\times\hat{\mathbf r}$ 的方向与对称性，再决定标量积分"的思路。

### 安培环路定理为什么只管"穿过回路的电流"

把回路想象成任意形状的套索，电流是穿过套索的"通量"。由毕奥—萨伐尔定律对任意回路积分，未穿过回路的电流元与回路之间的立体角积分为零（相当于电荷在高斯面外时电通量为零），只有穿过回路的电流贡献 $\mu_0I$。因此环路定理与磁场高斯定理在数学结构上互为对偶：$\oint\mathbf B\cdot\mathrm d\mathbf l=\mu_0\sum I_{\text{内}}$ 说明电流是磁场环流的源，$\oint\mathbf B\cdot\mathrm d\mathbf S=0$ 说明没有磁荷。注意它只说明**环流**与面内电流的关系，面外电流仍可以在回路上产生非零磁场，只是其线积分贡献为零（例如长直导线旁的闭合回路若不包围该导线，$\oint\mathbf B\cdot\mathrm d\mathbf l=0$ 而各处 $B\ne0$）。

### 周期为什么与速度无关

$r=mv/(qB)$ 说明速度越大圆轨道半径越大；但周长 $2\pi r$ 也按比例增大，速度也按比例增大，绕行一周的时间 $T=2\pi r/v=2\pi m/(qB)$ 恰好抵消。这使回旋加速器可以用固定频率的电场反复加速粒子，是"半径变大而周期不变"的优美结论。

## 常见误区

- **误区：洛伦兹力能改变带电粒子的动能。** → 正解：洛伦兹力 $\mathbf F=q\mathbf v\times\mathbf B$ 始终垂直于速度，做功恒为零，只改变速度方向；动能由其他力（如电场力）改变。
- **误区：在磁场中运动的电荷一定受洛伦兹力。** → 正解：$F=qvB\sin\theta$，当 $\mathbf v\parallel\mathbf B$ 或 $\mathbf v=0$ 时力为零；电荷还必须运动，静止电荷不受磁场力。
- **误区：安培环路定理说明未包围的电流在回路上不产生磁场。** → 正解：定理只给出环流；面外电流在回路上各点的磁场一般不为零，只是其线积分贡献为零。同理，环路定理不能反过来用"环流为零"推出"处处 $B=0$"。
- **误区：安培力是独立于洛伦兹力的另一种基本力。** → 正解：安培力是导线中大量载流子所受洛伦兹力的宏观表现；但单个洛伦兹力不做功，而安培力做宏观功的过程伴随着电源/感应电动势的能量转换，两者并不矛盾。
- **误区：磁感线从 N 极出发到 S 极终止。** → 正解：在磁体外部看起来由 N 到 S，但磁感线是闭合的，在磁体内部由 S 到 N；$\oint\mathbf B\cdot\mathrm d\mathbf S=0$ 正是无"磁荷"的体现。
- **误区：平行载流导线同向电流相斥。** → 正解：同向电流相互吸引、反向电流相互排斥（可先求出第一条导线在第二条处的磁场，再用左手/叉乘判断安培力方向）。

## 自查问题

1. 用毕奥—萨伐尔定律求无限长直导线和圆环中心的磁场，并说明方向如何确定。
2. 写出安培环路定理，并说明 $\sum I_{\text{内}}$ 的符号规则与适用条件；为什么不能随意用它求有限长导线的磁场？
3. 洛伦兹力为什么不做功？带电粒子在匀强磁场中做圆周运动的半径、周期如何推导？为什么周期与速度无关？
4. 两条平行长直导线之间的相互作用力如何推导？同向与反向电流分别相吸还是相斥？
5. 什么是霍尔效应？霍尔电压的哪两个信息可以分别判定载流子类型与浓度？

（答案与解析见对应习题：`physics/electromagnetism/magnetic-field#1` 等。）
