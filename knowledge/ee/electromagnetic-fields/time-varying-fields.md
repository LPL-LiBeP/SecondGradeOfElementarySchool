---
id: ee/electromagnetic-fields/time-varying-fields
title: 时变电磁场与麦克斯韦方程组
subject: ee
course: 电磁场与电磁波
courseSlug: electromagnetic-fields
order: 4
difficulty: 4
prerequisites: [ee/electromagnetic-fields/electrostatic-fields, ee/electromagnetic-fields/steady-magnetic-fields, physics/electromagnetism/electromagnetic-induction]
related: [physics/electrodynamics/electromagnetic-waves]
tags: [法拉第定律, 位移电流, 麦克斯韦方程, 坡印廷矢量, 波动方程]
---

# 时变电磁场与麦克斯韦方程组

## 定位

时变电磁场把静电场、恒定磁场和电磁感应统一为麦克斯韦方程组。本节点关心四件事：变化的磁场怎样产生感应电场，位移电流为什么不可少，电磁能量怎样在空间中流动，以及什么时候可以退回准静态模型。它是电路理论通向平面波、传输线和天线的桥梁；与物理专业相比，更强调功率流、边界条件与工程近似。

## 知识清单

- 法拉第电磁感应定律与感应电场的旋度
- 位移电流、安培—麦克斯韦定律、电荷守恒
- 麦克斯韦方程组（积分与微分形式）、本构关系
- 波动方程、电磁势、洛伦兹规范与推迟势
- 坡印廷矢量、坡印廷定理、电磁能量密度
- 时变场边界条件与理想导体近似
- 准静态近似、趋肤效应、集总电路模型的适用条件

## 核心内容

### 法拉第定律与感应电场

对固定回路 $C$ 和以它为边界的曲面 $S$，法拉第定律的积分形式为
$$\oint_C\mathbf E\cdot d\mathbf l=-\frac{d}{dt}\int_S\mathbf B\cdot d\mathbf S,$$
微分形式为
$$\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}.$$
感应电场的场线是围绕变化磁通的闭合曲线，因此它不是保守场，不能只用单值标量位描述。负号体现楞次定律：感应电场的方向阻碍磁通的变化。若回路本身在运动，总电动势中还会包含动生部分 $\oint(\mathbf v\times\mathbf B)\cdot d\mathbf l$；上式默认回路静止。

### 位移电流与安培—麦克斯韦定律

恒定磁场的安培环路定律 $\oint\mathbf H\cdot d\mathbf l=\int\mathbf J\cdot d\mathbf S$ 对时变场不再自洽：对其微分形式 $\nabla\times\mathbf H=\mathbf J$ 取散度会得到 $\nabla\cdot\mathbf J=0$，而电荷守恒要求
$$\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}=0.$$
为使安培定律与电荷守恒相容，引入位移电流密度
$$\mathbf J_d=\frac{\partial\mathbf D}{\partial t},\qquad
\nabla\times\mathbf H=\mathbf J+\frac{\partial\mathbf D}{\partial t}.$$
这样 $(\mathbf J+\partial\mathbf D/\partial t)$ 的散度为零，代表连续的“总电流”。位移电流不是电荷的定向移动，但变化的电位移与传导电流一样能产生磁场；在充电电容器的极板间，它把电路中的电流“接续”起来。

### 麦克斯韦方程组与本构关系

在宏观介质中，把自由电荷、自由电流记为 $\rho,\mathbf J$，束缚效应计入 $\mathbf D,\mathbf H$，则
$$\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},\qquad
\nabla\times\mathbf H=\mathbf J+\frac{\partial\mathbf D}{\partial t},$$
$$\nabla\cdot\mathbf D=\rho,\qquad \nabla\cdot\mathbf B=0.$$
它们分别对应法拉第定律、安培—麦克斯韦定律、高斯定律和磁通连续性。积分形式对应把旋度换成环流、散度换成通量，并保留相应的通量时间导数。

对线性、各向同性、静止的简单介质，本构关系为
$$\mathbf D=\varepsilon\mathbf E,\qquad \mathbf B=\mu\mathbf H,\qquad \mathbf J=\sigma\mathbf E.$$
其中 $\sigma\mathbf E$ 是传导电流部分，实际总自由电流还可以包含外加的激励电流。若介质有色散，$\varepsilon,\mu$ 随频率变化；各向异性时它们是张量。磁场方程中的 $\mathbf J$ 是自由电流密度，不是包含位移电流的总电流。

### 波动方程、电磁势与推迟势

在无源（$\rho=0$、$\mathbf J=0$）、均匀、线性、各向同性且无耗的介质中，对法拉第定律取旋度并利用安培—麦克斯韦定律和 $\nabla\cdot\mathbf E=0$，得
$$\nabla^2\mathbf E-\mu\varepsilon\frac{\partial^2\mathbf E}{\partial t^2}=0,$$
$\mathbf H$ 满足同型方程。这说明电场和磁场可以互相激发、以有限速度传播；真空中 $c=1/\sqrt{\mu_0\varepsilon_0}$。波动方程的推导要求介质参数不随空间位置变化，且没有自由电荷与传导损耗。

有源问题可用电磁势处理：
$$\mathbf B=\nabla\times\mathbf A,\qquad
\mathbf E=-\nabla\varphi-\frac{\partial\mathbf A}{\partial t}.$$
时变情况下 $\mathbf E$ 除了由电荷产生的无旋部分外，还有 $-\partial\mathbf A/\partial t$ 这一有旋部分。取洛伦兹规范
$$\nabla\cdot\mathbf A+\mu\varepsilon\frac{\partial\varphi}{\partial t}=0,$$
在均匀无限介质中可得
$$\nabla^2\mathbf A-\mu\varepsilon\frac{\partial^2\mathbf A}{\partial t^2}=-\mu\mathbf J,\qquad
\nabla^2\varphi-\mu\varepsilon\frac{\partial^2\varphi}{\partial t^2}=-\frac{\rho}{\varepsilon}.$$
其解为推迟势
$$\varphi(\mathbf r,t)=\frac{1}{4\pi\varepsilon}\int_V
\frac{\rho(\mathbf r',t-R/v)}{R}\,dV',\qquad
\mathbf A(\mathbf r,t)=\frac{\mu}{4\pi}\int_V
\frac{\mathbf J(\mathbf r',t-R/v)}{R}\,dV',$$
其中 $R=|\mathbf r-\mathbf r'|$，$v=1/\sqrt{\mu\varepsilon}$。场在时刻 $t$ 由源在较早时刻 $t-R/v$ 的状态决定，延迟时间是距离除以波速；这正是“电磁作用以有限速度传播”的定量表达。

### 坡印廷定理与功率流

定义坡印廷矢量
$$\mathbf S=\mathbf E\times\mathbf H,$$
它表示单位时间内穿过单位面积的电磁能量流（方向为能量流动方向）。利用矢量恒等式
$$\nabla\cdot(\mathbf E\times\mathbf H)
=\mathbf H\cdot(\nabla\times\mathbf E)-\mathbf E\cdot(\nabla\times\mathbf H)$$
并代入麦克斯韦方程，可得
$$\frac{\partial}{\partial t}\left(\frac12\varepsilon E^2+\frac12\mu H^2\right)
+\nabla\cdot\mathbf S+\sigma E^2+\mathbf E\cdot\mathbf J_s=0,$$
其中已取简单线性介质、$\mathbf J=\sigma\mathbf E+\mathbf J_s$。对体积 $V$ 积分，体积分项分别是储能增加率、焦耳损耗和源对场所做的功率；面积分是经边界的净流出功率。这要求在推导中使用线性的、非色散的本构关系；强色散介质的储能表达式需另行处理。

工程中常用时间平均值。若采用 $e^{j\omega t}$ 约定、场用峰值相量表示，则
$$\mathbf S_{\rm av}=\frac12\operatorname{Re}(\mathbf E\times\mathbf H^*).$$
若用有效值相量，则去掉 $\frac12$。坡印廷矢量是局部能量流密度的描述，可以在不改变闭合面积分的前提下加上无散项，因此局部取值并不唯一；但通过闭合面的总功率具有明确物理意义。电路中的“能量沿导线流动”是一种集总图像；在电磁场图像中，能量主要在导体周围的空间中传播，理想导体内部没有净能流。

### 时变场的边界条件

设 $\hat{\mathbf n}$ 由介质 1 指向介质 2，边界上自由面电荷密度为 $\rho_s$、自由面电流密度为 $\mathbf K_s$。将麦克斯韦方程用于跨界面的小扁盒和小环路，令厚度或宽度趋于零，可得到
$$\hat{\mathbf n}\times(\mathbf E_2-\mathbf E_1)=0,\qquad
\hat{\mathbf n}\cdot(\mathbf D_2-\mathbf D_1)=\rho_s,$$
$$\hat{\mathbf n}\times(\mathbf H_2-\mathbf H_1)=\mathbf K_s,\qquad
\hat{\mathbf n}\cdot(\mathbf B_2-\mathbf B_1)=0.$$
这些条件对时变场仍成立，但要求场在界面上有界，且允许 $\rho_s,\mathbf K_s$ 随时间变化。对理想导体，取由导体指向外部的法向 $\hat{\mathbf n}$，内部 $\mathbf E=\mathbf H=0$，于是表面外侧满足
$$\hat{\mathbf n}\times\mathbf E=0,\qquad
\hat{\mathbf n}\cdot\mathbf B=0,\qquad
\hat{\mathbf n}\times\mathbf H=\mathbf K_s,\qquad
\hat{\mathbf n}\cdot\mathbf D=\rho_s.$$
注意理想导体表面允许有法向电场和切向磁场，不要误以为所有场分量都为零。实际良导体用理想导体近似时，误差与趋肤深度相对几何尺寸的大小有关。

### 准静态近似与趋肤效应

当结构尺寸 $l$ 远小于工作波长 $\lambda$ 时，传播延迟可以忽略，场近似由同一时刻的源决定；这就是准静态（quasi-static）近似，也是集总参数电路理论的基础。进一步可分成两类：当磁感应效应可忽略、电场能量主导时，用“电准静态”模型，$\nabla\times\mathbf E\approx0$，可沿用静电场方程；当位移电流相对传导电流可忽略、磁场能量主导时，用“磁准静态”模型，$\nabla\times\mathbf H\approx\mathbf J$，用于电感、涡流和趋肤效应。判断“哪一种主导”要看结构和工作频率，仅凭“低频”二字并不总能决定。

判断位移电流是否重要，可比较 $\sigma/(\omega\varepsilon)$：良导体在低频时 $\sigma\gg\omega\varepsilon$，传导电流占优；良介质或真空则相反，但具体结构仍要看磁场或电场哪种能量主导。对良导体，场在导体中的扩散方程给出衰减常数
$$\alpha\approx\sqrt{\frac{\omega\mu\sigma}{2}},\qquad
\delta=\frac1\alpha=\sqrt{\frac{2}{\omega\mu\sigma}},$$
$\delta$ 是趋肤深度：场和电流密度从表面向内按 $e^{-z/\delta}$ 衰减。频率越高、电导率和磁导率越大，$\delta$ 越小；铜在 50 Hz 时 $\delta\approx9.3$ mm，在 1 MHz 时约为 0.066 mm。由此高频电流挤在导体表面，交流电阻上升，内部电感下降；当 $\delta$ 远小于导体尺寸时，可用理想导体边界条件加表面阻抗修正来近似。

## 关键推导与直觉

1. **位移电流的必要性**：电容器充电时，极板间的传导电流为零，但极板间电场在增强。若没有 $\partial\mathbf D/\partial t$ 项，穿过不同曲面的电流会不相等，安培定律自相矛盾，电荷守恒也被破坏。加入位移电流后，极板间的变化电场与导线中的传导电流共同构成连续的总电流，并在极板间产生磁场。
2. **坡印廷定理是一条能量账簿**：用矢量恒等式把 $\nabla\cdot(\mathbf E\times\mathbf H)$ 换成两个旋度项，再用麦克斯韦方程把旋度换成场的时间导数和电流；得到的是“流出边界的功率 + 储能的增加率 + 焦耳损耗 = 电源提供的功率”。这解释了为什么能量流方向由 $\mathbf E\times\mathbf H$ 决定，即使导体中电子只沿导线缓慢漂移。
3. **从场到电路**：时变场的完整解包含相位差和辐射，只有 $l\ll\lambda$ 时才能把一段导体看成同一时刻的电压、电流集中的元件。随着频率升高，传输线效应、趋肤效应和辐射逐渐显著；这也是为什么射频电路不能盲目套用直流电路的基尔霍夫定律。

## 常见误区

- 感应电动势产生的电场仍是无旋的、可以用单个标量电位表示 → 正解：感应电场满足 $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$，是有旋场；时变场的总电场应写成 $-\nabla\varphi-\partial\mathbf A/\partial t$。
- 位移电流就是电荷的运动 → 正解：位移电流密度是 $\partial\mathbf D/\partial t$，不伴随净电荷输运，但能产生磁场并保持总电流连续。
- 麦克斯韦方程中的 $\mathbf J$ 包含位移电流和传导电流 → 正解：$\nabla\times\mathbf H=\mathbf J+\partial\mathbf D/\partial t$ 中的 $\mathbf J$ 是自由传导电流（还可包括外加激励电流），位移电流已单独写出；这是宏观介质形式的约定。
- 时变场中理想导体表面所有场都为零 → 正解：理想导体内部场为零，但表面外侧可以有法向电场（由表面电荷产生）和切向磁场（由表面电流产生）；只有切向 $E$ 与法向 $B$ 为零。
- 只要频率低就可以用准静态模型，与结构尺寸无关 → 正解：尺寸远小于波长是集总／准静态近似的必要条件；此外还要区分电准静态与磁准静态，判断哪种能量或电流机制主导。

## 自查问题

1. 位移电流是电荷的定向移动吗？平行板电容器充电时，极板间的位移电流怎样与引线中的传导电流相衔接？（对应本节点习题 1）
2. 已知电容器电压随时间变化，如何由 $i=C\,\mathrm dv/\mathrm dt$ 求引线电流，并说明极板间位移电流的方向和大小？（对应本节点习题 2）
3. 穿过平面闭合回路的均匀磁场随时间变化时，怎样由法拉第定律求感应电动势、电流大小和方向？楞次定律如何确定感应磁场的方向？（对应本节点习题 3）
4. 从良导体复传播常数出发，如何推导趋肤深度以及 50 Hz 铜的 $\delta$？为什么高频时交流电阻增大？（对应本节点习题 4）
5. 轴向电流均匀分布的电阻器，其侧面坡印廷矢量方向如何？怎样证明流入导体的电磁功率等于焦耳热？（对应本节点习题 5）
