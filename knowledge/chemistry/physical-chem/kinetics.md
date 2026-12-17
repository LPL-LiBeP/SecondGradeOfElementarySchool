---
id: chemistry/physical-chem/kinetics
title: 化学动力学
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 8
difficulty: 3
prerequisites: [chemistry/physical-chem/thermo-first, math/analysis/derivative]
related: [math/analysis/derivative]
tags: [反应速率, 速率方程, 活化能, Arrhenius方程]
---

# 化学动力学

## 定位

热力学只回答"能否发生、进行到何种程度"，动力学回答"多快、经过什么步骤"。本章建立速率方程、反应级数、Arrhenius 方程与复杂反应的近似处理方法，是催化、电极过程与生化反应分析的基础。

## 知识清单

- 反应速率定义；速率方程；反应级数与反应分子数
- 基元反应与质量作用定律
- 零级、一级、二级反应的积分式与半衰期
- 速率方程测定：微分法、积分法、半衰期法、隔离法
- Arrhenius 方程与活化能
- 复杂反应：可逆、平行、连续、链反应
- 稳态近似与平衡近似
- 碰撞理论；过渡态理论；活化熵与活化焓
- 快速反应、扩散控制（定性）

## 核心内容

### 速率方程与级数

对闭口体系中 $a\mathrm A+b\mathrm B\rightarrow$ 产物，以消耗或生成速率表示时需除以计量系数：

$$v=\frac{1}{\nu_B}\frac{\mathrm dc_B}{\mathrm dt},$$

常用 $v=-\dfrac{1}{a}\dfrac{\mathrm dc_A}{\mathrm dt}$。经验速率方程常写成 $v=k c_A^\alpha c_B^\beta\cdots$，总反应级数 $n=\alpha+\beta+\cdots$；级数由实验测定，可以是零、分数甚至负数。$k$ 为速率常数，与温度、催化剂有关而与浓度无关，单位随级数变化。**反应分子数**只对基元反应有意义，是参与基元步骤的粒子数，为 1、2，极少数为 3。**质量作用定律**仅直接适用于基元反应：速率与各反应物浓度按其化学计量数的幂次乘积成正比；非基元反应必须由机理推导。

### 具有简单级数的反应

| 级数 | 微分式 | 积分式 | 半衰期 | 线性关系 |
|---|---|---|---|---|
| 0 | $-\mathrm dc/\mathrm dt=k$ | $c=c_0-kt$ | $t_{1/2}=c_0/(2k)$ | $c$ 对 $t$ |
| 1 | $-\mathrm dc/\mathrm dt=kc$ | $\ln(c_0/c)=kt$ | $t_{1/2}=\ln2/k$ | $\ln c$ 对 $t$ |
| 2 | $-\mathrm dc/\mathrm dt=kc^2$ | $1/c-1/c_0=kt$ | $t_{1/2}=1/(kc_0)$ | $1/c$ 对 $t$ |

一级反应半衰期与初始浓度无关；零级半衰期与 $c_0$ 成正比，二级与 $c_0$ 成反比——据此可由不同 $c_0$ 下的 $t_{1/2}$ 判级数。对 $a\mathrm A+b\mathrm B$ 的二级反应，若 $a\ne b$，积分式不同，需用积分法或隔离法。测定级数常用：积分法（试探各阶是否线性）、微分法（用 $\lg v$ 对 $\lg c$ 斜率）、半衰期法、初始速率法（隔离一种反应物）。

### 温度与活化能

大多数反应的速率常数随温度升高而增大，经验式 **Arrhenius 方程**

$$k=A\mathrm e^{-E_a/(RT)},\qquad \ln k=\ln A-\frac{E_a}{RT},$$

$A$ 为指前因子，$E_a$ 为活化能。由两温度数据：

$$\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac1{T_1}-\frac1{T_2}\right).$$

活化能定义 $E_a=RT^2\dfrac{\mathrm d\ln k}{\mathrm dT}$。$E_a$ 越大，速率对温度越敏感；不同温度区间若 $E_a$ 有变化，说明反应机理或控速步骤改变。基元反应 $E_a$ 为真实活化能，复合反应得到的是表观活化能，常是各基元步骤的组合。

### 复杂反应与近似

- **可逆（对峙）反应**：$v=k_+c_A-k_-c_B$；平衡时 $k_+/k_-=K$，与热力学一致。
- **平行反应**：$v=v_1+v_2$，产物比等于速率常数之比（同一级数时）。
- **连续反应** $\mathrm A\xrightarrow{k_1}\mathrm B\xrightarrow{k_2}\mathrm C$：中间体浓度先增后减；控速步决定产物分布。
- **稳态近似（SSA）**：对高活性中间体假设 $\dfrac{\mathrm dB}{\mathrm dt}\approx0$，如 $\mathrm A\rightleftharpoons\mathrm B$、$\mathrm B\to\mathrm C$ 且 $[B]$ 很小时，$[B]_{\mathrm{ss}}=\dfrac{k_1[A]}{k_{-1}+k_2}$。
- **平衡近似**：某前置步骤快速达到平衡，后续慢步骤控速。
- **链反应**：引发、增长、终止；自由基链反应可自发加速（爆炸）。
- **快速反应**：弛豫法、停流法等，用于研究极快平衡。

### 速率理论

**碰撞理论**：分子必须能量足够（$\ge E_c$）且取向合适才能成为有效碰撞。由 Maxwell-Boltzmann 分布得有效碰撞分数 $\mathrm e^{-E_c/(RT)}$，

$$k=PZ\mathrm e^{-E_c/(RT)},$$

$Z$ 为单位时间、单位体积的碰撞数，$P$ 为概率因子（方位因子）。该理论能解释温度依赖，但 $P$ 取值缺乏预测能力，对复杂分子限制在 $10^{-9}\sim1$ 不等。

**过渡态理论（Eyring）**：反应物与活化络合物（过渡态）之间保持准平衡，沿反应坐标越过势能面鞍点即生成产物。设活化络合物分解频率 $k_BT/h$：

$$k=\frac{k_BT}{h}\exp\!\left(-\frac{\Delta G^\ddagger}{RT}\right)
=\frac{k_BT}{h}\exp\!\left(\frac{\Delta S^\ddagger}{R}\right)\exp\!\left(-\frac{\Delta H^\ddagger}{RT}\right),$$

其中 $\Delta G^\ddagger$、$\Delta H^\ddagger$、$\Delta S^\ddagger$ 为活化吉布斯能、焓、熵。比较 Arrhenius 式，$E_a$ 与 $\Delta H^\ddagger$ 近似相差 $RT$，$A$ 与 $\exp(\Delta S^\ddagger/R)$ 相关；结构刚性化、取向要求高使 $\Delta S^\ddagger<0$，$A$ 变小，碰撞理论中的 $P$ 因子也小。

## 关键推导与直觉

1. **一级反应积分与半衰期。** $-\mathrm dc/\mathrm dt=kc$ 分离变量 $\mathrm dc/c=-k\,\mathrm dt$，从 $c_0$ 到 $c$ 积分得 $\ln(c_0/c)=kt$，故 $c=c_0\mathrm e^{-kt}$。令 $c=c_0/2$ 得 $t_{1/2}=\ln2/k$，与 $c_0$ 无关；这正是放射性衰变、一级水解等呈指数衰减的本质。"每秒衰减固定比例"是一级反应的特征。
2. **Arrhenius 的物理图像。** 反应物需越过活化能垒方能生成产物；温度升高使具备 $\ge E_a$ 能量的分子比例 $\mathrm e^{-E_a/(RT)}$ 指数增加，故跨过能垒的速率指数增长。取对数得 $\ln k$ 对 $1/T$ 为直线，斜率为 $-E_a/R$；由两温度数据即可求 $E_a$。温度每升高 $10\ \mathrm K$，常温附近 $k$ 常增大 $2\sim4$ 倍。
3. **稳态近似导速率方程。** 以 $\mathrm A\rightleftharpoons\mathrm B$（$k_1,k_{-1}$）、$\mathrm B\to\mathrm C$（$k_2$）为例：$\dfrac{\mathrm dB}{\mathrm dt}=k_1A-(k_{-1}+k_2)B\approx0$，得 $B_{\mathrm{ss}}=\dfrac{k_1A}{k_{-1}+k_2}$，代回 $\dfrac{\mathrm dC}{\mathrm dt}=k_2B=\dfrac{k_1k_2}{k_{-1}+k_2}A$。若 $k_2\ll k_{-1}$，则 $k_{\mathrm{app}}=\dfrac{k_1}{k_{-1}}k_2=K_1k_2$，对应平衡近似（第一步快速平衡、第二步控速）；若 $k_2\gg k_{-1}$，则 $k_{\mathrm{app}}=k_1$，第一步控速。稳态假设要求中间体浓度很低、寿命短。

## 常见误区

- 误区：反应级数就是方程式中的计量系数。→ 正解：级数由实验速率方程确定；只有基元反应才按计量系数写质量作用定律；非基元反应的级数可为分数或与计量系数无关。
- 误区：活化能越大反应越难发生。→ 正解：$E_a$ 越大，同一温度下速率常数越小、对温度越敏感；但反应快慢还取决于指前因子 $A$，二者需同时考虑。
- 误区：升温一定使平衡转化率提高。→ 正解：升温一定加快速率，但平衡移动取决于 $\Delta_rH$ 的符号；放热反应升温反而降低平衡转化率。
- 误区：稳态近似可用于任何中间体。→ 正解：只适用于高活性、低浓度、变化速率远小于生成的中间体；稳定中间体或反应极快时失效，需用平衡近似或数值解。
- 误区：一级反应速率常数与浓度无关，所以反应速率也与浓度无关。→ 正解：$k$ 与浓度无关，但 $v=kc$ 随浓度线性变化；只有零级反应速率才与浓度无关。

## 自查问题

1. 如何由半衰期随初始浓度的变化判断零级、一级、二级反应？——见习题 kinetics#2。
2. 一级与二级反应的积分式与半衰期如何推导？单位各是什么？——见习题 kinetics#3。
3. Arrhenius 方程中的活化能物理意义是什么？如何由两温度下的速率常数求 $E_a$？——见习题 kinetics#4。
4. 用稳态近似处理连续反应时，控速步骤由哪些条件判断？——见习题 kinetics#5。
5. 碰撞理论与过渡态理论如何解释指前因子和活化熵？——见习题 kinetics#1。

