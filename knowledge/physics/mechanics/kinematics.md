---
id: physics/mechanics/kinematics
title: 质点运动学
subject: physics
course: 力学
courseSlug: mechanics
order: 1
difficulty: 2
prerequisites: [math/analysis/derivative]
related: [math/analysis/definite-integral, math/analysis/derivative]
tags: [运动学, 位移, 速度, 加速度, 曲线运动]
---

# 质点运动学

## 定位

质点运动学研究"如何描述运动"：它用位置矢量、速度和加速度刻画质点随时间的变化，回答运动的几何与时空描述问题，而不追问运动的原因（那是牛顿定律的任务）。导数提供瞬时速度与加速度，积分则从加速度反求速度与轨迹；因此它是整门力学课程以及后续振动、波动、刚体转动的语言基础。

## 知识清单

- 参考系、坐标系与质点模型
- 位置矢量、位移与路程
- 速度与加速度：平均量与瞬时量、直角坐标分量式
- 曲线运动的切向加速度与法向加速度
- 抛体运动与圆周运动（角量描述）
- 相对运动与速度合成
- 运动学积分关系与匀变速直线运动公式

## 核心内容

### 1. 参考系、质点与位置矢量

运动是相对的，描述运动必须先选定参考系；在参考系上建立坐标系后，质点的位置用位置矢量（位矢）$\mathbf r$ 表示。当物体的大小和形状对问题可忽略时，可用只有质量的点——质点——代替物体，这是质点运动学的前提。位置矢量在直角坐标系中写成

$$\mathbf r = x\mathbf i + y\mathbf j + z\mathbf k,\qquad r = |\mathbf r| = \sqrt{x^2+y^2+z^2},$$

$\mathbf r$ 的单位是米（m），它与原点的选取有关；下文讨论的位移与轨迹则与原点的选取无关（位移只问"从哪到哪"）。

### 2. 位移、路程与速度

位移是位置矢量的变化 $\Delta\mathbf r = \mathbf r(t+\Delta t)-\mathbf r(t)$，路程 $\Delta s$ 是质点实际经过的轨迹长度。一般情况下 $|\Delta\mathbf r|\le \Delta s$，只有质点沿直线单向运动时取等号；在 $\Delta t\to0$ 的极限下 $|\mathrm d\mathbf r|=\mathrm ds$。

速度定义：平均速度 $\bar{\mathbf v}=\Delta\mathbf r/\Delta t$（矢量），平均速率 $\bar v=\Delta s/\Delta t$（标量）；瞬时速度

$$\mathbf v=\frac{\mathrm d\mathbf r}{\mathrm dt},\qquad v=|\mathbf v|=\frac{\mathrm ds}{\mathrm dt}\ (\text{速率}),$$

$\mathbf v$ 的方向沿轨迹切线，指向运动前进方向，单位 $\mathrm{m/s}$。加速度

$$\mathbf a=\frac{\mathrm d\mathbf v}{\mathrm dt}=\frac{\mathrm d^2\mathbf r}{\mathrm dt^2},$$

单位 $\mathrm{m/s^2}$。直角坐标下常写成分量式

$$v_x=\frac{\mathrm dx}{\mathrm dt},\quad a_x=\frac{\mathrm dv_x}{\mathrm dt}=\frac{\mathrm d^2 x}{\mathrm dt^2},$$

$y,z$ 分量同理。加速度同时反映速度大小的变化与速度方向的变化，因此 $\mathbf a$ 一般不与 $\mathbf v$ 共线。

### 3. 曲线运动：切向与法向加速度

用自然坐标系（沿切线的单位矢量 $\hat{\boldsymbol\tau}$ 与指向曲线凹侧的法向单位矢量 $\hat{\mathbf n}$）把加速度分解：

$$\mathbf a=a_t\hat{\boldsymbol\tau}+a_n\hat{\mathbf n},\qquad a_t=\frac{\mathrm dv}{\mathrm dt},\qquad a_n=\frac{v^2}{\rho},$$

其中 $\rho$ 是轨迹在该点的曲率半径。$a_t$ 改变速率大小，$a_n$ 改变速度方向。圆周运动中 $\rho=R$，记角位置 $\theta$、角速度 $\omega=\mathrm d\theta/\mathrm dt$、角加速度 $\alpha=\mathrm d\omega/\mathrm dt$，则

$$v=\omega R,\qquad a_t=R\alpha,\qquad a_n=\frac{v^2}{R}=\omega^2R.$$

### 4. 抛体运动

忽略空气阻力时，抛体运动可分解为水平方向的匀速运动与竖直方向的匀变速运动，两分量相互独立（仅在重力加速度 $g$ 为常量、且不涉及转动时成立）。设初速度 $v_0$ 与水平方向夹角 $\theta_0$，初始位置在原点：

$$x=v_0\cos\theta_0\,t,\qquad y=v_0\sin\theta_0\,t-\frac12 gt^2.$$

消去 $t$ 得轨迹 $y=x\tan\theta_0-\dfrac{g x^2}{2v_0^2\cos^2\theta_0}$，是一条抛物线；最大高度 $H=\dfrac{v_0^2\sin^2\theta_0}{2g}$，射程（回到同一高度时）$R=\dfrac{v_0^2\sin2\theta_0}{g}$。

### 5. 相对运动

同一质点相对不同参考系的速度满足伽利略速度合成：

$$\mathbf v_{A/C}=\mathbf v_{A/B}+\mathbf v_{B/C},$$

这里 $\mathbf v_{A/C}$ 是 A 相对 C 的速度。当两参考系之间以恒定速度作相对平动（惯性系之间）且速度远小于光速时，可以直接作矢量相加；一般变速参考系还需加上相应修正（见牛顿定律中非惯性系）。

### 6. 运动学量的积分关系

由加速度求运动，需对时间积分：

$$\mathbf v(t)=\mathbf v(t_0)+\int_{t_0}^{t}\mathbf a(t')\,\mathrm dt',\qquad \mathbf r(t)=\mathbf r(t_0)+\int_{t_0}^{t}\mathbf v(t')\,\mathrm dt'.$$

当加速度不随时间变化（$\mathbf a$ 为常矢量）时，以上积分化为匀变速公式 $v=v_0+at$、$x=x_0+v_0t+\frac12at^2$、$v^2=v_0^2+2a(x-x_0)$；这些都是匀加速特例，不可用于变加速运动。对变力或变加速情形，必须回到积分形式。

## 关键推导与直觉

**法向加速度 $v^2/\rho$ 从何而来。** 在 $\Delta t$ 内速度变化 $\Delta\mathbf v=\mathbf v(t+\Delta t)-\mathbf v(t)$。把它分成沿切线的分量 $\Delta v\,\hat{\boldsymbol\tau}$ 和垂直切线的转向分量 $v\,\Delta\hat{\boldsymbol\tau}$：前者除以 $\Delta t$ 得 $a_t$；后者由两个长度均为 $v$ 的矢量夹角为 $\Delta\theta$，大小为 $v\Delta\theta$，除以 $\Delta t$ 得 $v\,\mathrm d\theta/\mathrm dt$。由弧长 $\mathrm ds=\rho\,\mathrm d\theta$ 及 $v=\mathrm ds/\mathrm dt$，得 $\mathrm d\theta/\mathrm dt=v/\rho$，于是 $a_n=v^2/\rho$。直觉上：速率越大、弯越急（$\rho$ 越小），越需要大的法向加速度来"拽住"质点。

**为什么平均速度的大小不等于平均速率。** 走过弯曲路径时，位移的模 $|\Delta\mathbf r|$ 小于走过的弧长 $\Delta s$。例如绕半圈圆周，平均速度大小为 $2R/\Delta t$，而平均速率为 $\pi R/\Delta t$，二者不同。

**抛体运动的独立性。** 水平与竖直分量满足各自的运动方程，因为竖直方向的力只改变竖直速度，不"干扰"水平速度。这一分解之所以成立，是因为加速度是矢量，分量之间互不牵扯。

## 常见误区

- **误区：位移的大小就是路程。** → 正解：位移是矢量，表示位置变化；路程是标量，表示轨迹长度，一般 $|\Delta\mathbf r|<\Delta s$，只有单向直线运动二者才相等。
- **误区：速度为零时加速度必为零。** → 正解：二者相互独立。竖直上抛到最高点时 $v=0$，但 $a=g\ne0$；简谐振动在最大位移处也如此。
- **误区：加速度方向总与速度方向相同。** → 正解：加速时二者同向，减速时反向；曲线运动中加速度指向轨迹凹侧，与速度成一定夹角。
- **误区：任意变加速运动都能用 $v^2-v_0^2=2ax$。** → 正解：该式只在匀变速（$a$ 恒定）时成立；变加速运动必须用积分或动能定理处理。
- **误区：把平均速度大小与平均速率混为一谈。** → 正解：平均速度是位移除以时间（矢量），平均速率是路程除以时间（标量），二者一般不相等。

## 自查问题

1. 在什么条件下位移的大小等于路程？请举出反例说明一般情形下二者不等。
2. 一质点做匀速圆周运动，它的加速度是否为零？请说明加速度的方向并写出其大小。
3. 抛体运动中，最高点处的速度和加速度各是什么方向？此时加速度为零吗？
4. 已知质点沿 $x$ 轴运动且 $a=-kv$（$k>0$），速度会不会在某有限时刻变为零？应当如何求解？
5. 相对运动的伽利略速度合成需要什么条件？为什么低速时可以直接叠加？

（答案与解析见对应习题：`physics/mechanics/kinematics#1` 等。）
