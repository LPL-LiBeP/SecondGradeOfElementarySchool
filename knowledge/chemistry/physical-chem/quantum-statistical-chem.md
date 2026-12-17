---
id: chemistry/physical-chem/quantum-statistical-chem
title: 量子化学与统计热力学基础
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 10
difficulty: 4
prerequisites: [chemistry/physical-chem/thermo-second, math/probability/probability-space]
related: [chemistry/inorganic/molecular-structure]
tags: [量子化学, 分子轨道, 配分函数, 统计热力学]
---

# 量子化学与统计热力学基础

## 定位

从微观角度解释宏观热力学量与化学反应性：量子化学给出分子能级与波函数，统计热力学把分子能级分布与 $U$、$S$、$G$、$K$ 联系起来。它是理解化学键、光谱、速率理论指前因子和反应平衡的微观基础，连接物理化学与结构化学。

## 知识清单

- 量子力学基本假设；波粒二象性；不确定原理；薛定谔方程
- 一维势箱、氢原子结构与量子数
- Born-Oppenheimer 近似；变分法、微扰法
- 分子轨道理论（LCAO-MO）、Hückel 近似、价键与杂化
- 统计热力学：微观状态、分布、等概率假设
- 玻尔兹曼分布与配分函数 $q$
- 平动、转动、振动、电子配分函数；零点能
- 热力学函数与配分函数的关系
- 平衡常数与配分函数；量子统计简介

## 核心内容

### 量子力学基础与势箱模型

微观粒子具有波粒二象性：$E=h\nu$，$p=h/\lambda$；不确定原理 $\Delta x\,\Delta p\ge \hbar/2$。定态由波函数 $\psi$ 描述，$|\psi|^2$ 为概率密度，满足定态薛定谔方程 $\hat H\psi=E\psi$。一维势箱（长度 $L$，箱内 $V=0$，边界 $\psi(0)=\psi(L)=0$）：

$$E_n=\frac{n^2h^2}{8mL^2},\qquad \psi_n=\sqrt{\frac2L}\sin\frac{n\pi x}{L},\qquad n=1,2,\dots$$

能量量子化来自边界条件；能级间隔随 $L$、$m$ 增大而减小，宏观物体量子化不明显。氢原子（$Z=1$）能级 $E_n=-13.6\ \mathrm{eV}/n^2$，由 $n$、$l$、$m_l$、$m_s$ 四个量子数描述。

### 近似方法与分子轨道

**Born-Oppenheimer 近似**：原子核质量比电子大三个数量级以上，可将电子运动与核运动分离，先解固定核构型下的电子方程得到势能面，再处理核运动。**变分法**（变分原理）：对任意试探波函数均有

$$\frac{\langle\psi|\hat H|\psi\rangle}{\langle\psi|\psi\rangle}\ge E_0,$$

调整参数使能量最低即得近似基态。**微扰法**将哈密顿量分为 $\hat H_0+\hat H'$，逐级求修正。

**分子轨道理论**（MO）：把分子轨道写成原子轨道的线性组合 $\psi=\sum_i c_i\phi_i$，由变分法得久期方程求系数与能量。$\mathrm{H_2^+}$ 中成键轨道能量低于原子轨道、反键轨道高于原子轨道；键级

$$\text{键级}=\frac{n_{\text{成键}}-n_{\text{反键}}}{2}.$$

**Hückel 近似**用于共轭 $\pi$ 电子体系：只考虑相邻碳的 $\beta$ 与各碳的 $\alpha$，得能级并填入 $\pi$ 电子，解释苯的稳定性、共轭多烯的紫外吸收与反应活性。**价键理论**强调电子配对与杂化轨道（$sp^3$、$sp^2$、$sp$），与 MO 理论互相补充；电子排布遵循能量最低、泡利不相容与洪特规则。

### 统计热力学基础

统计热力学用大量粒子的微观状态统计解释宏观性质。**微观状态**是粒子在每个量子态上的具体分布；**宏观状态**是若干微观状态的集合。基本假设：对孤立体系，各微观状态等概率出现。

粒子按能级分布 $n_i$（简并度 $g_i$，能级 $\varepsilon_i$）的微观状态数

$$W=N!\prod_i\frac{g_i^{n_i}}{n_i!}.$$

在 $\sum n_i=N$、$\sum n_i\varepsilon_i=U$ 的约束下使 $\ln W$ 极大，得**玻尔兹曼分布**

$$n_i=\frac{N}{q}g_i\mathrm e^{-\varepsilon_i/(kT)},\qquad
q=\sum_i g_i\mathrm e^{-\varepsilon_i/(kT)}.$$

$q$ 称为**分子配分函数**，是所有可及量子态的玻尔兹曼权重之和；温度越高可及态越多，$q$ 越大。能量零点通常取基态（或零点能），各运动配分函数相乘：

$$q=q_t\,q_r\,q_v\,q_e,$$

这是独立粒子近似（分子间相互作用可忽略、能量可分解）的结果。对 $N$ 个不可分辨粒子，需用 $q^N/N!$ 修正（同核分子的转动对称数 $\sigma$ 也需计入）。

### 各运动配分函数

- 平动（质量 $m$，体积 $V$）：
  $$q_t=\left(\frac{2\pi mkT}{h^2}\right)^{3/2}V;$$
  特征温度极小，常温下平动量子化不明显。
- 转动（线性分子，转动惯量 $I$，对称数 $\sigma$）：
  $$q_r=\frac{T}{\sigma\theta_r},\qquad \theta_r=\frac{h^2}{8\pi^2Ik};$$
  非线性分子 $q_r=\dfrac{\sqrt\pi}{\sigma}\dfrac{T^{3/2}}{(\theta_A\theta_B\theta_C)^{1/2}}$。
- 振动（频率 $\nu$）：
  $$q_v=\frac{1}{1-\mathrm e^{-\theta_v/T}},\qquad \theta_v=\frac{h\nu}{k};$$
  零点能 $E_0=\tfrac12h\nu$；高温极限 $q_v\approx T/\theta_v$。
- 电子：通常只计基态简并度 $q_e\approx g_0$，激发态能量高、贡献可忽略（少数开壳层体系例外）。

### 热力学函数与配分函数

对 $N$ 个独立粒子组成的体系（不可分辨，总配分函数 $Q=q^N/N!$），由 $F=-kT\ln Q$ 及基本关系可得

$$U=NkT^2\left(\frac{\partial\ln q}{\partial T}\right)_V\quad(\text{加零点能}),$$

$$S=Nk\left(\ln\frac{q}{N}+1\right)+\frac{U}{T},$$

$$F=-NkT\left(\ln\frac qN+1\right)\ (\text{忽略 }kT\ln N!\text{ 以外的修正}),$$

理想气体 $pV=NkT$，$H=U+NkT$，$G=F+NkT$。这样，只要知道 $q(T,V)$ 就能算出全部热力学函数，统计热力学把宏观测量与分子能级、光谱数据直接联系起来。

**化学平衡常数**由反应物与产物的配分函数及零点能差给出：

$$K^\circ\propto\prod_B q_B^{\nu_B}\exp\!\left(-\frac{\Delta\varepsilon_0}{kT}\right),$$

其中需按标准态体积与浓度因子处理，零点能 $\varepsilon_0$ 差决定主要能量；$q$ 中的平动、转动、振动贡献决定熵与指前因子。用光谱数据求 $q$ 再算 $K$，是统计热力学的重要应用。

**量子统计**：对费米子（电子、质子）服从 Fermi-Dirac 统计，对玻色子（光子、${}^4\mathrm{He}$）服从 Bose-Einstein 统计；当温度高、密度低（$n\lambda^3\ll1$）时两者都趋于经典玻尔兹曼统计。化学中的绝大多数体系可用经典统计（吉布斯分布）处理；金属电子热容、超流等需用量子统计解释。

## 关键推导与直觉

1. **玻尔兹曼分布与配分函数的来源。** 在等概率假设下，给定分布 $\{n_i\}$ 对应的微观状态数 $W=N!\prod g_i^{n_i}/n_i!$。用 Stirling 公式求 $\ln W$ 的极大值，在粒子数守恒与能量守恒的约束下用拉格朗日乘子法，得 $n_i\propto g_i\mathrm e^{-\varepsilon_i/(kT)}$；归一化系数即 $q$。因此 $q$ 是归一化因子，也是"有效可及态数目"；$n_i/N$ 是粒子处于能级 $i$ 的概率。
2. **一维势箱的量子化。** 由 $-\dfrac{\hbar^2}{2m}\dfrac{\mathrm d^2\psi}{\mathrm d x^2}=E\psi$，结合边界条件 $\psi(0)=\psi(L)=0$，只有 $n\pi/L$ 的波矢允许，得 $E_n=n^2h^2/(8mL^2)$。这与驻波条件 $L=n\lambda/2$ 一致：能级间隔 $\propto 1/L^2$，因此电子在分子尺度显著量子化，而宏观尺度几乎连续。共轭多烯的吸收光谱常用"势箱中的电子"模型作粗略估计。
3. **由 $q$ 导出热力学函数。** 体系总配分函数 $Q$ 给出 $F=-kT\ln Q$；由 $\mathrm dF=-S\mathrm dT-p\mathrm dV$ 得 $S=-(\partial F/\partial T)_V=k(\ln Q+T\partial\ln Q/\partial T)$，再由 $U=F+TS=kT^2(\partial\ln Q/\partial T)_V$。可见 $U$ 由 $q$ 的温度导数得到、$S$ 由 $\ln q$ 得到，熵的"混乱度"含义即"可及微观状态数的对数"。

## 常见误区

- 误区：量子化只对电子重要，平动和转动可当连续。→ 正解：平动在宏观容器中能级极密、常温近似经典；转动能级间隔可与 $kT$ 相比（轻分子尤为明显），振动更明显；配分函数的量子修正决定热容与熵。
- 误区：零点能可忽略。→ 正解：振动零点能 $\tfrac12h\nu$ 影响能量零点、同位素效应与活化能；只有高温或重原子极限才近似忽略。
- 误区：配分函数包含所有能级的绝对能量。→ 正解：通常能量零点设在基态或零点能，不同零点约定下 $q$、$\varepsilon_0$ 的数值不同，但物理结果一致；混用不同约定会算错平衡常数。
- 误区：独立粒子近似普遍成立。→ 正解：只对分子间相互作用可忽略的体系（理想气体、稀溶液近似）成立；实际气体、液体、固体需引入构型积分或相互作用项。
- 误区：统计热力学只处理平衡态。→ 正解：平衡统计给出 $U$、$S$、$K$ 等；动力学中的过渡态理论、碰撞理论同样建立在统计分布基础上，非平衡过程需非平衡统计方法。

## 自查问题

1. 如何由微观状态数与等概率假设推出玻尔兹曼分布？配分函数在其中起什么作用？——见习题 quantum-statistical-chem#1。
2. 一维势箱的能级如何随长度和质量变化？共轭多烯的"势箱模型"说明了什么？——见习题 quantum-statistical-chem#3。
3. 分子配分函数如何分解？零点能在 $q$ 与热力学函数中如何处理？——见习题 quantum-statistical-chem#2。
4. 如何由配分函数求 $U$、$S$、$F$？它们与宏观热力学量如何对应？——见习题 quantum-statistical-chem#4。
5. 分子轨道理论中键级如何计算？$\mathrm{H_2}$、$\mathrm{He_2}$ 的键级与稳定性如何比较？——见习题 quantum-statistical-chem#5。
