---
id: mech/fluid-mechanics/kinematics-continuity
title: 流体运动学与连续性方程
subject: mech
course: 流体力学
courseSlug: fluid-mechanics
order: 2
difficulty: 3
prerequisites: [mech/fluid-mechanics/fluid-properties-statics, math/analysis/multiple-integral]
related: []
tags: [流线, 迹线, 连续性方程, 流函数, 雷诺输运]
---

# 流体运动学与连续性方程

## 定位

运动学研究流体如何运动，而不追问“为什么会这样运动”（后者属于动力学）。本节点建立拉格朗日与欧拉两种描述、流线—迹线—脉线的区别，并由质量守恒推出连续性方程，引入流函数、速度势和雷诺输运定理。这些语言是伯努利方程、动量方程、边界层和可压缩流的共同基础。

## 知识清单

- 拉格朗日描述与欧拉描述，定常与非定常流动；
- 迹线、流线、脉线的定义与关系，流线微分方程；
- 流管、流束、过流断面、流量与断面平均流速；
- 连续性方程的微分形式与积分形式，一维定常流动的连续性方程；
- 流速的随体导数（物质导数）与加速度分解；
- 雷诺输运定理及系统与控制体的关系；
- 流函数的存在条件、定义与性质；
- 速度势、无旋流动与涡量，势流与有旋流的区别。

## 核心内容

### 流动的描述方法与流动分类

**拉格朗日方法**跟踪每个流体质点，以初始位置 $\boldsymbol a$ 和时间 $t$ 为自变量写出质点位置 $\boldsymbol r=\boldsymbol r(\boldsymbol a,t)$，着眼于“质点去了哪里”。**欧拉方法**盯着空间点，以位置 $\boldsymbol x$ 和时间 $t$ 描述速度场 $\boldsymbol v(\boldsymbol x,t)$、压强场 $p(\boldsymbol x,t)$，着眼于“此刻此处的流动状态”。工程流体力学多用欧拉描述，因为测量常在某固定位置进行，而流场方程也更容易写成场的形式。

若流场各物理量不显含时间，即 $\partial \boldsymbol v/\partial t=\boldsymbol 0$，称为定常流动；否则为非定常流动。定常不等于均匀：管径收缩段中各点速度不同，但只要不随时间变，仍是定常。速度只依赖一个空间坐标的流动叫一元（一维）流动，依赖两个坐标的叫二元流动。按空间变化剧烈程度还可分流为缓变流与急变流；按黏性是否可忽略分理想流体流动与黏性流体流动；按是否考虑压缩性分可压缩与不可压缩流动。

加速度不能简单写成 $\partial\boldsymbol v/\partial t$。跟随一个流体质点求导得到**随体导数**

$$\frac{\mathrm D}{\mathrm D t}=\frac{\partial}{\partial t}+(\boldsymbol v\cdot\nabla),$$

因此加速度 $\boldsymbol a=\partial\boldsymbol v/\partial t+(\boldsymbol v\cdot\nabla)\boldsymbol v$。第一项是当地加速度，来自流场随时间的非定常变化；第二项是迁移加速度，来自流体质点在非均匀速度场中位置改变。即使定常流动，只要流线弯曲或过流面积变化，质点仍有迁移加速度。

### 迹线、流线与脉线

**迹线**是同一个流体质点在连续时间内的空间轨迹，满足 $\mathrm d\boldsymbol x/\mathrm d t=\boldsymbol v(\boldsymbol x,t)$。**流线**是某一给定时刻的曲线，曲线上各点切线方向与该点速度方向一致，满足

$$\frac{\mathrm d x}{u}=\frac{\mathrm d y}{v}=\frac{\mathrm d z}{w}.$$

流线是“瞬时快照”，画流线时把时间冻结。流线一般不能相交，因为同一点在同一时刻只能有一个速度方向；只有在速度为零的驻点或奇点处才可能多条流线汇交。**脉线**（烟线）是连续经过同一空间点的一串质点在同一时刻连成的线，实验中用滴管持续点滴示踪剂形成的线就是脉线。

在定常流动中，流线形状不随时间改变，每个质点沿流线运动，故流线、迹线、脉线三者重合；非定常时三者一般不同，不能混用。由流线围成的管状曲面叫流管，流体不能穿过流管壁面，流管内的流动称为流束；垂直于流线的断面称为过流断面。通过过流断面的体积流量为 $Q=\int_A v\,\mathrm dA$，平均流速 $V=Q/A$。

### 连续性方程

质量守恒对流体运动的数学表达。取固定于空间的微小六面体控制体，其内部质量变化率等于净流入质量；令体积趋于零，得微分形式的连续性方程

$$\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\boldsymbol v)=0,$$

展开为 $\partial\rho/\partial t+\partial(\rho u)/\partial x+\partial(\rho v)/\partial y+\partial(\rho w)/\partial z=0$。利用物质导数也可写成

$$\frac{\mathrm D\rho}{\mathrm D t}+\rho\,\nabla\cdot\boldsymbol v=0.$$

它说明：跟随流体微团时，密度的相对变化率与体积的相对膨胀率 $\nabla\cdot\boldsymbol v$ 之和为零。不可压缩流体 $\rho=\text{const}$（均质）时化为

$$\nabla\cdot\boldsymbol v=\frac{\partial u}{\partial x}+\frac{\partial v}{\partial y}+\frac{\partial w}{\partial z}=0.$$

注意不可压缩不等于不可压实，工程上也常把低速气体按不可压缩处理，因为密度变化远小于 5% 时可忽略，而不是因为气体没有压缩性。

若流动是一维定常的，取两过流断面 $A_1$、$A_2$，则

$$\rho_1 V_1 A_1=\rho_2 V_2 A_2=\dot m,$$

不可压缩时 $V_1A_1=V_2A_2$。这一形式要求断面上的密度和速度均匀，或已是按面积平均的量，并且流动定常、无支流汇入或流出。变截面管道中的加速与减速，正是连续性方程与不可压缩性结合的必然结果。

### 雷诺输运定理

动力学定律（质量、动量、能量）通常先对“确定的物质系统”成立，而工程分析常取固定的控制体。**雷诺输运定理**把系统内广延量的变化率换成控制体形式。对固定不动的控制体 $CV$，广延量 $\varPhi_{\text{总}}=\int_{\text{sys}}\rho\phi\,\mathrm dV$ 有

$$\frac{\mathrm d}{\mathrm d t}\int_{\text{sys}}\rho\phi\,\mathrm dV=\frac{\partial}{\partial t}\int_{CV}\rho\phi\,\mathrm dV+\oint_{CS}\rho\phi\,\boldsymbol v\cdot\boldsymbol n\,\mathrm dA.$$

右边第一项是控制体内该量的当地变化率，第二项是穿过控制面净流出的通量（$\boldsymbol n$ 为外法向）。若控制体运动，通量中要换成相对速度 $\boldsymbol v-\boldsymbol v_b$。取 $\phi=1$ 得质量守恒积分式；取 $\phi=\boldsymbol v$ 得动量方程；取 $\phi=e$（比内能）并加入热与功项得能量方程。RTT 的意义在于：系统与控制体在 $t$ 瞬时占据同一区域，但之后系统会流出控制体，因此必须计入对流项，否则会漏掉“带走的量”。

### 流函数、速度势与涡量

对不可压缩平面流动，连续性方程 $\partial u/\partial x+\partial v/\partial y=0$ 是 $\psi$ 存在的充要条件。定义**流函数** $\psi(x,y,t)$ 使

$$u=\frac{\partial\psi}{\partial y},\qquad v=-\frac{\partial\psi}{\partial x}.$$

代入即自动满足连续方程。流函数的性质：沿流线 $\mathrm d\psi=u\,\mathrm d y-v\,\mathrm d x=0$，故 $\psi=\text{const}$ 就是流线；两条流线 $\psi_1$、$\psi_2$ 之间单位厚度流量为 $|\psi_2-\psi_1|$（按符号判断方向）；$\psi$ 的极值点或鞍点对应驻点。不可压缩与定常不是流函数存在的必要条件——对可压缩平面流动也可定义带密度的流函数，但课程中常用的简单形式 $\psi$ 要求不可压、平面。

若流动无旋，即涡量 $\boldsymbol\omega=\nabla\times\boldsymbol v=\boldsymbol 0$，则存在**速度势** $\varphi$，使 $\boldsymbol v=\nabla\varphi$，即 $u=\partial\varphi/\partial x$、$v=\partial\varphi/\partial y$。无旋条件 $\partial v/\partial x-\partial u/\partial y=0$ 保证了积分与路径无关。把速度势代入不可压连续方程又得 Laplace 方程 $\nabla^2\varphi=0$，这类流动称为势流。速度势只存在于无旋流动；流函数只要求不可压平面，二者可以同时存在（不可压平面势流），此时 $\nabla^2\psi=0$，等势线与流线正交。

**涡量**刻画流体微团的旋转速率：$\omega_z=\partial v/\partial x-\partial u/\partial y$（平面情形），三维时 $\boldsymbol\omega=\nabla\times\boldsymbol v$。有旋与否看涡量是否为零，不看流线是否弯曲：弯曲的势流（如绕点涡外的流动）可以无旋，而一条直的剪切流 $u=ky$ 虽有平行流线却 $\omega_z=-k\ne0$，是有旋的。极坐标下，流函数满足 $v_r=\frac1r\partial\psi/\partial\theta$、$v_\theta=-\partial\psi/\partial r$，速度势满足 $v_r=\partial\varphi/\partial r$、$v_\theta=\frac1r\partial\varphi/\partial\theta$，可用来处理源汇、点涡等平面势流。

## 关键推导与直觉

**1. 连续方程：微团体积的膨胀率。** 取随流体运动的微小长方体，边长 $\delta x,\delta y,\delta z$。经过 $\mathrm dt$，$x$ 方向相对速度使长度变为 $\delta x(1+\partial u/\partial x\,\mathrm dt)$，三个方向乘起来，体积相对增长率就是 $\partial u/\partial x+\partial v/\partial y+\partial w/\partial z=\nabla\cdot\boldsymbol v$。质量 $\rho V$ 守恒给出 $\mathrm D(\rho V)/\mathrm Dt=0$，即 $\mathrm D\rho/\mathrm Dt+\rho\nabla\cdot\boldsymbol v=0$。所以“散度”有清楚的几何意义：单位体积流体在单位时间内的膨胀量；不可压流体的体积不能胀缩，散度必为零。

**2. 为什么流线上 $\psi$ 为常数。** $\psi$ 的全微分为 $\mathrm d\psi=\psi_x\mathrm dx+\psi_y\mathrm dy=-v\,\mathrm dx+u\,\mathrm dy$。流线的方向 $(\mathrm dx,\mathrm dy)$ 与速度 $(u,v)$ 平行，故 $u\,\mathrm dy-v\,\mathrm dx=0$，于是 $\mathrm d\psi=0$。两条流线间的流量：取连接两条流线的任意曲线，流量 $\int\boldsymbol v\cdot\boldsymbol n\,\mathrm ds=\int(u\,\mathrm dy-v\,\mathrm dx)=\int\mathrm d\psi=\psi_2-\psi_1$，与路径无关。

**3. 无旋为什么能有速度势。** 平面无旋条件 $\partial v/\partial x-\partial u/\partial y=0$ 恰好是微分形式 $u\,\mathrm dx+v\,\mathrm dy$ 为恰当微分的条件（与路径无关的条件）。于是可令它是某个标量 $\varphi$ 的全微分，$\mathrm d\varphi=u\,\mathrm dx+v\,\mathrm dy$，即 $\boldsymbol v=\nabla\varphi$。若同时不可压，则 $\nabla\cdot\nabla\varphi=\nabla^2\varphi=0$，流动问题化为求解 Laplace 方程加边界条件。流函数与速度势的等值线处处正交，因为 $\nabla\psi\cdot\nabla\varphi=(-v,u)\cdot(u,v)=0$，这给势流场的网格绘制提供了极大方便。

## 常见误区

- **误区：定常流动就是速度处处相同，流场必然均匀。** → 正解：定常只是速度不随时间变化；喷管、弯管中的速度仍随位置变化，只是迁移加速度不为零。
- **误区：非定常流动中流线和迹线仍然重合。** → 正解：只有定常时流线形状不变、质点沿流线走，三线才重合；非定常时流线是瞬时曲线，迹线是历史轨迹，一般不同。
- **误区：不可压缩就是不能压缩，所以只适用于液体。** → 正解：不可压缩是密度（或比容）在流动中近似不变的模型假设；低速气体（马赫数较低）也可按不可压缩处理，关键是密度变化是否足够小。
- **误区：有流函数就一定有速度势，反之亦然；流线弯曲就是有旋。** → 正解：流函数要求不可压平面，速度势要求无旋，条件不同；有旋与否由涡量判断，与流线弯直没有必然联系。
- **误区：连续性方程 $\rho VA=\text{const}$ 可用于任何流动。** → 正解：该式要求一维定常、过流断面均匀（或已用断面平均量）且无支流；一般情况应使用微分形式或带积分的 RTT 形式。

## 自查问题

1. 拉格朗日与欧拉描述各自以什么为自变量？为什么工程测量更常用欧拉描述？（同节点习题 #1）
2. 流线的微分方程怎样写？定常流动时流线、迹线、脉线为何重合，非定常时为什么不能混用？（同节点习题 #2）
3. 从质量守恒如何得到连续性方程？不可压缩条件为什么使方程化为 $\nabla\cdot\boldsymbol v=0$，其几何意义是什么？（同节点习题 #3）
4. 雷诺输运定理中当地变化项与通量项各代表什么？为什么不能直接把系统导数换成控制体导数？（同节点习题 #4）
5. 流函数与速度势各自的存在条件是什么？为什么二者同时存在时等值线正交？（同节点习题 #5）
