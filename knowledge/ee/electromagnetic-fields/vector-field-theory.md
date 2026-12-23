---
id: ee/electromagnetic-fields/vector-field-theory
title: 矢量分析与场论基础
subject: ee
course: 电磁场与电磁波
courseSlug: electromagnetic-fields
order: 1
difficulty: 2
prerequisites: [math/analysis/multiple-integral]
related: [physics/electrodynamics/vector-calculus]
tags: [梯度, 散度, 旋度, 高斯定理, 斯托克斯定理]
---

# 矢量分析与场论基础

## 定位

电磁场是空间和时间的矢量函数。本节点建立后续静电场、恒定磁场和时变场共用的语言：用梯度、散度、旋度描述“变化、源与涡”，用高斯定理和斯托克斯定理把局部方程与整体通量、环流联系起来。工科学习的重点是会计算、会判断场是否保守、能读懂场的图像。

## 知识清单

- 标量场与矢量场，等值面、场线、方向导数
- 梯度、散度、旋度与拉普拉斯算符
- 线积分、面积分、体积分；通量与环流
- 高斯散度定理、斯托克斯定理、格林恒等式
- 保守场与标量势；无散场与矢量势；亥姆霍兹定理
- 柱坐标中的梯度表达式、常用向量恒等式
- 场的工程含义：源—场关系、叠加与边界

## 核心内容

### 场、通量与环流

标量场 $\varphi(\mathbf r)$ 每点给一个数，如电位；矢量场 $\mathbf A(\mathbf r)$ 每点给一个矢量，如电场。等值面是 $\varphi=\text{const}$ 的曲面；场线处处与矢量相切，其疏密表示通量密度的大小。若把 $\mathbf A$ 看成某种“流”，穿过曲面 $S$ 的净流量就是通量
$$\Phi=\int_S \mathbf A\cdot d\mathbf S,$$
沿有向曲线 $C$ 的累积就是环流 $\Gamma=\int_C \mathbf A\cdot d\mathbf l$。这里 $d\mathbf S=\hat{\mathbf n}\,dS$；闭合曲面的 $\hat{\mathbf n}$ 恒取外法向，闭合曲线的方向由右手法则与曲面法向配套。

### 梯度、散度与旋度

方向导数 $\dfrac{\partial\varphi}{\partial l}=\nabla\varphi\cdot\hat{\mathbf l}$ 表明：$\nabla\varphi$ 是使方向导数取最大值的矢量，方向指向 $\varphi$ 增大最快处，模等于该最大值。因此 $\nabla\varphi$ 垂直于等值面。对矢量场，散度和旋度分别定义为单位体积的净通量和单位面积的环流：
$$\nabla\cdot\mathbf A=\lim_{\Delta V\to0}\frac{\oint_S\mathbf A\cdot d\mathbf S}{\Delta V},\qquad
(\nabla\times\mathbf A)\cdot\hat{\mathbf n}=\lim_{\Delta S\to0}\frac{\oint_C\mathbf A\cdot d\mathbf l}{\Delta S},$$
其中 $C$ 是张成 $\Delta S$ 的边界，方向与 $\hat{\mathbf n}$ 右手配套。散度是标量，衡量“点源”强弱；旋度是矢量，衡量“涡旋”的轴与强弱。直角坐标下
$$\nabla\cdot\mathbf A=\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z},$$
$$\nabla\times\mathbf A=\begin{vmatrix}\hat{\mathbf x}&\hat{\mathbf y}&\hat{\mathbf z}\\[2pt]\partial_x&\partial_y&\partial_z\\A_x&A_y&A_z\end{vmatrix}.$$
在柱坐标和球坐标中，散度、旋度含坐标因子，单位矢量也随位置变化，不能照搬直角坐标的“逐项偏导再点乘”形式。例如柱坐标下
$$\nabla\varphi=\hat{\boldsymbol\rho}\frac{\partial\varphi}{\partial\rho}+\hat{\boldsymbol\phi}\frac{1}{\rho}\frac{\partial\varphi}{\partial\phi}+\hat{\mathbf z}\frac{\partial\varphi}{\partial z}.$$

### 三个积分定理

设 $S$ 为分片光滑曲面，$C$ 为其边界，方向与法向 $\hat{\mathbf n}$ 右手配套，则斯托克斯定理为
$$\oint_C \mathbf A\cdot d\mathbf l=\int_S(\nabla\times\mathbf A)\cdot d\mathbf S.$$
设 $V$ 的闭合边界 $S$ 分片光滑，取外法向，则高斯散度定理为
$$\oint_S \mathbf A\cdot d\mathbf S=\int_V\nabla\cdot\mathbf A\,dV.$$
对标量场 $\varphi,\psi$，若在区域内足够光滑，则有格林第一恒等式
$$\int_V\left(\varphi\nabla^2\psi+\nabla\varphi\cdot\nabla\psi\right)dV=\oint_S\varphi\frac{\partial\psi}{\partial n}dS,$$
其中 $\partial\psi/\partial n=\nabla\psi\cdot\hat{\mathbf n}$。交换 $\varphi,\psi$ 后相减，得格林第二恒等式。以上定理都要求函数在区域内足够光滑；遇到点电荷等奇点，应挖去奇点或使用广义函数。

### 保守场、势与亥姆霍兹定理

在单连通区域内，若 $\nabla\times\mathbf A=0$，则任意闭合回路的环流为零，线积分与路径无关，可写成 $\mathbf A=\nabla\phi$（电学中也常把势定义成 $\mathbf A=-\nabla\phi$）。这里“单连通”不能省略：在一个有孔区域中，点处旋度为零并不保证绕孔的环流为零。若 $\nabla\cdot\mathbf B=0$，则存在矢量势 $\mathbf A$ 使 $\mathbf B=\nabla\times\mathbf A$，且 $\mathbf A$ 可相差一个梯度（规范自由）。

亥姆霍兹定理指出：在无穷远衰减的条件下，矢量场由它的散度、旋度及边界条件共同确定。这解释了为什么麦克斯韦方程组（旋度、散度方程）加上边界条件和初始条件可以确定电磁场。常用恒等式有
$$\nabla\times(\nabla\varphi)=0,\qquad \nabla\cdot(\nabla\times\mathbf A)=0,$$
$$\nabla\cdot(\nabla\varphi)=\nabla^2\varphi,\qquad
\nabla\times(\nabla\times\mathbf A)=\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A.$$
点电荷电场 $\mathbf E=q\hat{\mathbf r}/(4\pi\varepsilon_0r^2)$ 在 $r\ne0$ 处散度、旋度均为零，但包围原点的球面通量却是 $q/\varepsilon_0$；源被奇点集中了。

## 关键推导与直觉

1. **散度定理的“小盒”图像**：把区域切成许多小方块，相邻方块公共面上的通量方向相反、互相抵消，只剩外表面的通量。于是“边界总通量”等于“内部各点源强之和”，散度就是单位体积的源密度的极限。
2. **斯托克斯定理的“小环”图像**：把曲面分成小片，内部公共边被相邻小环反向走过而抵消，剩下的正是外边界环流。旋度因此是单位面积的环流密度，法拉第定律中感应电动势与磁通变化率的联系就来自这里。
3. **势与场线**：保守场的场线在同一势差下走“最陡”的路径，等势面与场线处处垂直；梯度指向势升高方向，而静电场 $\mathbf E=-\nabla\varphi$ 指向势降低方向。场线越密的地方，单位面积通量越大，场越强。

## 常见误区

- 把 $\nabla\cdot\mathbf A$ 当作矢量 → 正解：散度是标量，旋度才是矢量；点乘得到标量，叉乘得到矢量。
- 无散场必然无旋、或旋度为零必然散度为零 → 正解：两者相互独立。点电荷电场在源外既无散又无旋；通有恒定电流的导体内部，磁场既无散又有旋，$\nabla\times\mathbf B=\mu_0\mathbf J$。
- 只要 $\nabla\times\mathbf A=0$ 就一定有单值标量势 → 正解：还需要区域单连通。例如去除了 $z$ 轴的区域内 $\mathbf H=I\hat{\boldsymbol\phi}/(2\pi\rho)$ 处处旋度为零，但绕 $z$ 轴的环流为 $I$。
- 梯度指向势降低最快的方向 → 正解：梯度指向势升高最快方向；电场才取负梯度，指向电位降低方向。
- 高斯定理能对任何带电体直接求出电场大小 → 正解：高斯定理对任何闭合面都成立，但只有电荷和介质分布具有合适对称性、能把场提到积分号外时，才能方便地“由通量反求场”。

## 自查问题

1. 梯度、散度、旋度各是标量还是矢量？给定一个矢量场，如何判断它的散度是否为零、能否引入标量势？（对应本节点习题 1）
2. 点电荷电场在原点以外散度为零，为什么包围原点的球面通量不为零？如何用广义函数改写？（对应本节点习题 2）
3. 高斯定理和斯托克斯定理的微元叠加图景，如何体现“边界—内部”关系？（对应本节点习题 3）
4. 去掉 $z$ 轴的区域中，为什么 $\nabla\times\mathbf H=\mathbf 0$ 却不存在单值标量势？区域条件起了什么作用？（对应本节点习题 4）
5. 格林第一恒等式的推导条件是什么？它怎样推出齐次狄利克雷边值问题解的唯一性？（对应本节点习题 5）
