---
id: ee/electromagnetic-fields/steady-magnetic-fields
title: 恒定磁场与磁路
subject: ee
course: 电磁场与电磁波
courseSlug: electromagnetic-fields
order: 3
difficulty: 3
prerequisites: [ee/electromagnetic-fields/vector-field-theory, physics/electromagnetism/magnetic-field]
related: [ee/electric-machinery/magnetic-circuits-windings]
tags: [安培环路定律, 毕奥-萨伐尔定律, 磁矢势, 电感, 磁路]
---

# 恒定磁场与磁路

## 定位

恒定电流或永磁体产生的磁场不随时间变化。本节点从毕奥—萨伐尔定律、安培环路定律和磁通连续性出发，建立 $\mathbf B$、$\mathbf H$ 的分工，并导出磁矢势、电感与磁路模型。它是电机、变压器磁路和电感设计的场论基础；磁路是特定近似下的集总模型，不是独立的新定律。

## 知识清单

- 电流密度、电流连续性与恒定条件
- 毕奥—萨伐尔定律、安培环路定律、磁通连续性
- 磁化强度 $\mathbf M$、磁场强度 $\mathbf H$、磁导率
- 磁矢势与规范；界面边界条件
- 典型磁场：长直导线、同轴线、螺线管、环形线圈
- 自感、互感与磁场能量
- 磁路欧姆定律、气隙、漏磁、边缘效应与磁饱和

## 核心内容

### 恒定电流与基本方程

电流密度 $\mathbf J$ 满足 $I=\int_S\mathbf J\cdot d\mathbf S$。电荷守恒要求 $\nabla\cdot\mathbf J+\partial\rho/\partial t=0$；在恒定情形 $\nabla\cdot\mathbf J=0$，电流线不会终止或堆积。线电流 $I$ 在真空中产生的磁感应强度由毕奥—萨伐尔定律给出
$$\mathbf B(\mathbf r)=\frac{\mu_0}{4\pi}\int_C
\frac{I\,d\mathbf l'\times\hat{\mathbf R}}{R^2},\qquad
\mathbf R=\mathbf r-\mathbf r',\ R=|\mathbf R|.$$
叠加原理成立，因此可先算电流元再积分。安培环路定律和磁通连续性为
$$\oint_C\mathbf B\cdot d\mathbf l=\mu_0 I_{\rm enc},\qquad
\nabla\times\mathbf B=\mu_0\mathbf J,\qquad \nabla\cdot\mathbf B=0,$$
其中闭合回路的绕向与穿过它的电流方向按右手定则配套。

在磁介质中，取
$$\mathbf B=\mu_0(\mathbf H+\mathbf M),\qquad
\nabla\times\mathbf H=\mathbf J_{\rm free},$$
其中 $\mathbf M$ 是磁化强度，$\mathbf J_{\rm free}$ 是自由电流密度。对线性各向同性介质，$\mathbf B=\mu\mathbf H$，$\mu=\mu_0\mu_r$；非线性铁磁材料的 $\mu$ 不是常数，不能随意使用这一简式。宏观方程把磁化电流隐含在 $\mathbf H$ 中，所以说 $\mathbf H$ 的环流由自由电流决定；$\mathbf B$ 是总磁通密度，$\mathbf H$ 是辅助场，两者不能混为一谈。

### 典型磁场

由对称性和安培环路定律可得：无限长直导线外 $\mathbf B=\mu_0 I\hat{\boldsymbol\phi}/(2\pi\rho)$；若均匀电流充满半径为 $a$ 的圆导线，内部 $\mathbf B=\mu_0I\rho\hat{\boldsymbol\phi}/(2\pi a^2)$。同轴线内外导体之间，$\mathbf B=\mu_0 I\hat{\boldsymbol\phi}/(2\pi\rho)$，两导体之外（电流等量反向）近似为零。密绕长螺线管内部 $H\approx nI$、$B\approx\mu nI$，$n=N/l$；要求长度远大于直径且远离端部。环形线圈内部 $H=NI/(2\pi\rho)$，$\rho$ 自轴线上量起。两根平行长直导线单位长度受力为
$$\frac{F}{L}=\frac{\mu_0 I_1 I_2}{2\pi d},$$
电流同向时相互吸引、反向时相互排斥。需要强调：安培环路定律对任意闭合回路都成立，但要由它直接求出 $\mathbf B$ 的大小，电荷与电流分布必须具有足够对称性，或者能通过叠加使环路满足 $\mathbf B\cdot d\mathbf l$ 为常数。

### 磁矢势与界面条件

由 $\nabla\cdot\mathbf B=0$ 可引入磁矢势
$$\mathbf B=\nabla\times\mathbf A.$$
在均匀线性介质中取库仑规范 $\nabla\cdot\mathbf A=0$，有
$$\nabla^2\mathbf A=-\mu\mathbf J.$$
$\mathbf A$ 可以相差一个梯度，只有旋度有物理意义；在无电流的单连通区域内，也可以定义磁标势 $\mathbf H=-\nabla\varphi_m$。在两种介质界面上，取法矢 $\hat{\mathbf n}$ 由介质 1 指向 2，有
$$\hat{\mathbf n}\cdot(\mathbf B_2-\mathbf B_1)=0,\qquad
\hat{\mathbf n}\times(\mathbf H_2-\mathbf H_1)=\mathbf K_s,$$
其中 $\mathbf K_s$ 是自由面电流密度。没有自由面电流时，法向 $\mathbf B$ 连续、切向 $\mathbf H$ 连续。对线性各向同性介质，若分界面无自由面电流，磁场方向与法线的夹角满足
$$\frac{\tan\theta_1}{\tan\theta_2}=\frac{\mu_1}{\mu_2}.$$
高磁导率介质中的场线会偏离法线、贴近界面切向。这也解释了磁芯为什么能把磁通约束在自身内部：高 $\mu$ 材料为磁通提供低磁阻通路，界面上的场线几乎沿着磁芯走。

### 电感与磁场能量

若线圈各匝交链的磁通为 $\Phi$，匝数为 $N$，磁链为 $\Psi=N\Phi$，则
$$L=\frac{\Psi}{I}.$$
在磁场能量公式 $W_m=\frac12\int_V\mathbf B\cdot\mathbf H\,dV$ 的基础上，对线性介质可得 $W_m=\frac12LI^2$。两个线圈的总磁场能量为
$$W_m=\frac12L_1I_1^2+\frac12L_2I_2^2+MI_1I_2,$$
互感的符号取决于电流参考方向；线性介质中 $M_{12}=M_{21}$，耦合系数 $k=M/\sqrt{L_1L_2}\le1$。长螺线管 $L\approx\mu N^2A/l$；同轴线单位长外电感 $L'=\mu\ln(b/a)/(2\pi)$，均匀电流圆导线内部电感为 $\mu/(8\pi)$ 每单位长度，高频时电流趋肤，内部电感减小。工程上电感不仅与匝数有关，还取决于几何、介质与工作频率。

### 磁路与气隙

细长、均匀、磁通不泄漏的磁路中，各段满足
$$\mathbf B=\frac{\Phi}{A},\qquad \mathbf H=\frac{\Phi}{\mu A},\qquad
\mathcal F=\oint\mathbf H\cdot d\mathbf l=NI,$$
其中 $\mathcal F$ 是磁动势。对长度为 $l$、截面积为 $A$、磁导率为 $\mu$ 的均匀段，
$$\Phi=\frac{\mathcal F}{\mathcal R_m},\qquad
\mathcal R_m=\frac{l}{\mu A}.$$
这就是磁路欧姆定律；串联磁阻相加，并联磁阻按倒数和相加。它其实是安培定律、磁通连续性（磁路节点处 $\sum\Phi=0$）和材料本构关系在集总近似下的组合。

气隙的磁阻 $R_g=g/(\mu_0A_{\rm eff})$，其中 $A_{\rm eff}$ 要考虑边缘磁通的扩大；气隙越长、截面积越小，磁阻越大。若磁芯 $\mu$ 很大，磁芯内 $H$ 可忽略，磁动势主要降在气隙上，于是 $B\approx\mu_0NI/g$（忽略边缘效应且气隙远小于横向尺寸）。铁磁材料的 $B$–$H$ 曲线有饱和区，饱和后 $\mu$ 显著下降、磁阻上升，磁路不再线性，叠加原理失效。工程上常故意在磁芯中开气隙：虽然总磁阻增加、相同匝数下电感量下降，但气隙储能密度 $B^2/(2\mu_0)$ 远高于磁芯，可以提高储能能力并在大电流下抑制饱和。交流磁芯还要考虑磁滞损耗与涡流损耗，叠片铁芯可减小涡流路径。

## 关键推导与直觉

1. **为何安培环路定律有时“一步求出”磁场**：无限长导线、螺线管、环形线圈都具有平移或旋转对称性，可选一条闭合回路，使 $\mathbf H$ 沿回路切向且大小恒定，于是 $\oint\mathbf H\cdot d\mathbf l=HL$ 直接与 $NI$ 相等。对没有这种对称性的线圈，安培定律仍成立，但只能作为积分约束，实际求场要靠毕奥—萨伐尔积分或数值求解。
2. **磁路模型的来源**：把磁通连续性用于节点，把安培定律用于一条沿磁芯中心线的闭合路径，再用 $B=\mu H$ 消去 $B,H$，就得到 $\Phi=\mathcal F/\mathcal R_m$。磁路与电路形式相似，但磁通“流”无真实粒子流，磁阻来自材料响应的几何化；漏磁、边缘场和非线性磁芯都是模型近似的边界。
3. **气隙为什么重要**：同一磁通下，气隙的 $B$ 与磁芯相同，但 $H_g=B/\mu_0$ 远大于 $H_c=B/\mu$，所以气隙承担了主要的磁压降和磁场能量。这解释了带气隙电感为何能以较少磁芯体积储存更多能量，也解释了磁路计算中必须把气隙磁阻单独列出。

## 常见误区

- $\mathbf B$ 和 $\mathbf H$ 只是同一个场的两种叫法，且总有 $\mathbf B=\mu_0\mathbf H$ → 正解：真空或非磁性介质中才约化为 $\mathbf B=\mu_0\mathbf H$；一般介质中 $\mathbf B=\mu_0(\mathbf H+\mathbf M)$，线性磁介质中 $\mathbf B=\mu\mathbf H$，$\mathbf H$ 的环路由自由电流决定。
- 安培环路定律能对任何线圈直接算出 $\mathbf B$ → 正解：它是普遍的积分约束，但直接提取 $\mathbf B$ 的大小需要对称性或特殊近似；否则应使用毕奥—萨伐尔定律、矢势或数值方法。
- 磁场线从 N 极出发、终止于 S 极 → 正解：磁感线总是闭合的，不存在磁单极子；磁体表面的“磁极”只是磁感线穿出或穿入材料的部位。
- 磁路和电阻电路完全一样，可以任意串联并联并线性叠加 → 正解：磁路模型依赖无漏磁、截面积均匀、$\mu$ 为常数等近似；铁磁饱和时 $B$–$H$ 非线性，叠加失效，气隙还有边缘磁通。
- 气隙只增加磁阻、没有好处，所以磁芯应尽量闭合 → 正解：气隙虽然降低电感量，却能在给定磁动势下避免磁芯过早饱和，并把更多磁场能量储存在气隙中；在电感器与部分磁性元件中常有意设置气隙。

## 自查问题

1. $\mathbf B$、$\mathbf H$、$\mathbf M$ 有何区别与联系？为什么 $\mathbf H$ 的环流由自由电流决定，而铁磁材料中不能写成常数 $\mu$ 的简单关系？（对应本节点习题 1）
2. 无限长载流圆柱导线内部和外部的磁场如何用安培环路定律求？有限长直导线为何不能直接这样做？（对应本节点习题 2）
3. 两种磁介质界面上 $\mathbf B$ 与 $\mathbf H$ 的条件分别是什么？高 $\mu$ 材料为什么能“引导”磁通？场线折射角如何计算？（对应本节点习题 3）
4. 含气隙磁路的总磁阻怎样计算？为什么磁动势主要降在气隙上，工程上还要有意开气隙？（对应本节点习题 4）
5. 同轴电缆的内、外电感如何由磁场能量积分得到？高频时为什么内电感减小而外电感近似保留？（对应本节点习题 5）
