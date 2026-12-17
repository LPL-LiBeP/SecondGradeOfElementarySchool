---
id: chemistry/physical-chem/thermo-second
title: 热力学第二定律与熵
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 2
difficulty: 3
prerequisites: [chemistry/physical-chem/thermo-first]
related: [physics/thermology/second-law]
tags: [热力学第二定律, 熵变, 吉布斯函数, 热力学第三定律]
---

# 热力学第二定律与熵

## 定位

第一定律只保证能量守恒，不能判断过程能否自发、进行到哪里停止。第二定律引入熵与吉布斯函数，给出"方向与限度"的判据；它是化学平衡、相平衡、电化学和统计热力学的共同根基。

## 知识清单

- 自发过程与第二定律的两种经典表述
- 卡诺循环与卡诺定理；热机效率
- 熵的定义、克劳修斯不等式与熵判据
- 理想气体、相变、变温、混合过程的熵变计算
- Helmholtz 自由能与 Gibbs 自由能；各条件下的判据
- 热力学基本方程与 Maxwell 关系
- 热力学第三定律、标准摩尔熵与化学反应熵变
- 克拉佩龙方程与克劳修斯-克拉佩龙方程

## 核心内容

### 自发过程与第二定律

自发过程具有方向性和限度，且其逆过程不能自动发生。第二定律的经典表述：

- **Clausius 表述**：热不能自动地、不引起其他变化地从低温物体传到高温物体。
- **Kelvin 表述**：不可能从单一热源吸热使之完全变为功而不引起其他变化。

两种表述等价，都否定了第二类永动机。

### 卡诺循环、热机与热温商

卡诺热机在高温 $T_h$、低温 $T_c$ 两个热源间可逆工作，效率

$$\eta=\frac{-W}{Q_h}=\frac{Q_h+Q_c}{Q_h}=1-\frac{T_c}{T_h}.$$

**卡诺定理**：工作于同温热源之间的所有热机，可逆热机效率最高；效率只与两热源温度有关，与工作物质无关。由此推得：任意可逆循环的热温商之和为零，任意不可逆循环小于零：

$$\oint\frac{\delta Q_{\text{rev}}}{T}=0,\qquad \oint\frac{\delta Q}{T}\le 0.$$

### 熵与熵判据

可逆过程中 $\delta Q_{\text{rev}}/T$ 是全微分，定义熵

$$\mathrm dS=\frac{\delta Q_{\text{rev}}}{T},\qquad \Delta S=\int\frac{\delta Q_{\text{rev}}}{T}.$$

熵是状态函数。对任一过程，克劳修斯不等式 $\mathrm dS\ge \delta Q/T_{\text{amb}}$（可逆取等，不可逆取大于）。对隔离体系 $\delta Q=0$，于是

$$\Delta S_{\text{iso}}\ge 0,$$

这是最根本的自发判据：隔离体系中只有熵增的过程才能自发，熵不变时可逆，熵减不可能。非隔离体系须把体系与环境合起来算：

$$\Delta S_{\text{iso}}=\Delta S_{\text{sys}}+\Delta S_{\text{amb}},\qquad \Delta S_{\text{amb}}=-\frac{Q_{\text{sys}}}{T_{\text{amb}}},$$

其中 $Q_{\text{sys}}$ 是实际过程的热，不是可逆热。

从统计角度看，熵是微观状态数的对数（Boltzmann 关系 $S=k\ln\Omega$），微观状态数越多、体系越"可及"越分散，熵越大；这一图像在统计热力学章节会由配分函数严格化。但在热力学层面，熵是严格定义的状态函数，不需要借助"混乱"这一含混说法来使用。实际判断过程方向时，可按如下顺序操作：先明确体系和环境，再算 $\Delta S_{\text{sys}}$（用状态函数性质设计可逆路径），接着算 $\Delta S_{\text{amb}}$（用实际过程的热），最后判 $\Delta S_{\text{iso}}$ 的符号；若过程等温等压且不做非体积功，直接算 $\Delta G$ 更简洁。

### 熵变的计算

理想气体物质的量为 $n$ 时，从 $(T_1,V_1,p_1)$ 到 $(T_2,V_2,p_2)$：

$$\Delta S=nC_{V,\mathrm m}\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}
=nC_{p,\mathrm m}\ln\frac{T_2}{T_1}-nR\ln\frac{p_2}{p_1}.$$

特例：恒温 $\Delta S=nR\ln(V_2/V_1)=-nR\ln(p_2/p_1)$；恒容 $\Delta S=nC_{V,\mathrm m}\ln(T_2/T_1)$；恒压 $\Delta S=nC_{p,\mathrm m}\ln(T_2/T_1)$。

可逆相变在相变温度下 $\Delta S=\Delta_{\text{phase}}H/T_{\text{phase}}$；不可逆相变（如过冷水凝固）必须设计可逆路径分段计算。理想混合的熵变 $\Delta_{\text{mix}}S=-R\sum_B n_B\ln x_B>0$。

### 自由能与判据

等温条件下定义 Helmholtz 自由能 $F=U-TS$，等温等压条件下定义 Gibbs 自由能 $G=H-TS=U+pV-TS$。由克劳修斯不等式可导得两种判据（详见推导节）：

- 等温、等容、$W'=0$：$\Delta F\le 0$（可逆取等，不可逆取小于，下同），即自发过程使 $F$ 减小；
- 等温、等压、$W'=0$：$\Delta G\le 0$，这是化学中最常用的判据；
- 等温可逆过程中，$-W_{\text{rev}}=-\Delta F$，即体系对外做的最大功等于 $F$ 的减少。

注意 $\Delta G$ 判据要求"等温等压且不做非体积功"，条件不满足时不能直接套用。

### 热力学基本方程与 Maxwell 关系

可逆、只做体积功、组成不变时，四个基本方程

$$\begin{aligned}
\mathrm dU&=T\mathrm dS-p\mathrm dV,\\
\mathrm dH&=T\mathrm dS+V\mathrm dp,\\
\mathrm dF&=-S\mathrm dT-p\mathrm dV,\\
\mathrm dG&=-S\mathrm dT+V\mathrm dp.
\end{aligned}$$

由全微分条件得 Maxwell 关系，例如

$$\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial p}{\partial T}\right)_V,\qquad
\left(\frac{\partial S}{\partial p}\right)_T=-\left(\frac{\partial V}{\partial T}\right)_p,$$

以及 $\left(\partial G/\partial T\right)_p=-S$、$\left(\partial G/\partial p\right)_T=V$。Gibbs-Helmholtz 方程 $\left[\partial(G/T)/\partial T\right]_p=-H/T^2$ 用于由已知 $\Delta G(T_1)$ 求另一温度的 $\Delta G$。

### 第三定律与化学反应的熵变

**热力学第三定律**（Planck 表述）：$0\ \mathrm K$ 时任何完整晶体的熵为零，$S(0\ \mathrm K)=0$。由此得到规定熵与标准摩尔熵 $S^\circ_{\mathrm m}(T)$，可由热容与相变数据积分求得

$$S(T)=\int_0^T\frac{C_p}{T}\,\mathrm dT+\sum_{\text{相变}}\frac{\Delta_{\text{trs}}H}{T_{\text{trs}}}.$$

标准反应熵变 $\Delta_r S^\circ_{\mathrm m}=\sum_B\nu_B S^\circ_{\mathrm m}(B)$，标准反应吉布斯能变

$$\Delta_r G^\circ_{\mathrm m}=\Delta_r H^\circ_{\mathrm m}-T\Delta_r S^\circ_{\mathrm m}.$$

### 相变的克拉佩龙方程

两相平衡时 $\mu^\alpha=\mu^\beta$，沿平衡线微分可得

$$\frac{\mathrm dp}{\mathrm dT}=\frac{\Delta_{\text{phase}}H}{T\Delta_{\text{phase}}V}.$$

液-气平衡中若蒸气视为理想气体、液体体积相对忽略，则得克劳修斯-克拉佩龙方程

$$\frac{\mathrm d\ln p}{\mathrm dT}=\frac{\Delta_{\text{vap}}H}{RT^2},\qquad
\ln\frac{p_2}{p_1}=-\frac{\Delta_{\text{vap}}H}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right).$$

## 关键推导与直觉

1. **熵的定义与卡诺循环。** 可逆卡诺循环有 $Q_h/T_h+Q_c/T_c=0$；把任意可逆循环分割成许多小卡诺循环，求和后得 $\oint\delta Q_{\text{rev}}/T=0$，说明 $\delta Q_{\text{rev}}/T$ 与路径无关、是全微分，于是可定义状态函数 $S$，其微分 $\mathrm dS=\delta Q_{\text{rev}}/T$。不可逆过程的热温商小于熵变。
2. **自由能判据的来源。** 由第二定律 $\mathrm dS_{\text{sys}}\ge \delta Q/T$；恒温下 $\delta Q=\mathrm dU-\delta W=\mathrm dU+p\,\mathrm dV-\delta W'$，代入整理得 $\mathrm dF\le -S\,\mathrm dT-p\,\mathrm dV+\delta W'$。在恒温恒容 $W'=0$ 时 $\mathrm dF\le 0$；再用 $G=F+pV$ 得恒温恒压 $W'=0$ 时 $\mathrm dG\le 0$。直观上 $G=H-TS$ 是焓（能量降低）与熵（混乱增加）的竞争：低温时焓项主导，高温时熵项主导。
3. **等温膨胀的熵增。** 理想气体等温可逆膨胀 $\Delta S=nR\ln(V_2/V_1)>0$，吸热 $Q_{\text{rev}}=T\Delta S$。改为向真空自由膨胀：$\Delta S_{\text{sys}}$ 仍等于 $nR\ln(V_2/V_1)$（熵是状态函数），但 $Q=0$、$\Delta S_{\text{amb}}=0$，故 $\Delta S_{\text{iso}}>0$，自发；虽不可逆，熵增反而更大，因为省掉了环境熵减。

## 常见误区

- 误区：熵就是"混乱度"，所以只会增大。→ 正解：熵是状态函数，体系冷却、压缩时 $\Delta S_{\text{sys}}$ 可以小于零；"只增"只针对隔离体系的总熵，且可逆时不变。
- 误区：只要 $\Delta S_{\text{sys}}>0$ 过程就自发。→ 正解：必须看 $\Delta S_{\text{iso}}=\Delta S_{\text{sys}}+\Delta S_{\text{amb}}\ge 0$；恒温恒压不做非体积功时用 $\Delta G\le 0$ 判断。
- 误区：可逆相变的 $\Delta S=\Delta H/T$ 可直接用于不可逆相变。→ 正解：过冷水凝固等不可逆过程必须设计可逆路径（升温、可逆熔化/凝固、降温）分段求 $\Delta S$。
- 误区：$\Delta G\le 0$ 判据无条件成立。→ 正解：要求等温等压且 $W'=0$；等温等容用 $\Delta F\le 0$，其他条件下需具体分析。
- 误区：环境熵变中的 $Q$ 用可逆热。→ 正解：$\Delta S_{\text{amb}}=-Q_{\text{sys}}/T_{\text{amb}}$ 中的 $Q_{\text{sys}}$ 是实际过程热；不可逆时它不等于 $T\Delta S_{\text{sys}}$。

## 自查问题

1. 为什么熵判据必须针对隔离体系？把体系与环境合并后，总熵变如何计算？——见习题 thermo-second#1。
2. 理想气体等温自由膨胀是自发的，为什么其 $\Delta S_{\text{sys}}$ 反而比可逆膨胀更大？——见习题 thermo-second#3。
3. $\Delta G\le 0$ 判据的适用条件是什么？有非体积功时应如何修改？——见习题 thermo-second#2。
4. 如何由 Maxwell 关系推出 $\left(\partial S/\partial V\right)_T=\left(\partial p/\partial T\right)_V$？——见习题 thermo-second#5。
5. 不可逆相变的熵变为什么必须设计可逆路径？——见习题 thermo-second#4。
