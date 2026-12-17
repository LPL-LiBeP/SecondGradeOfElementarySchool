---
id: chemistry/physical-chem/chemical-equilibrium
title: 化学平衡
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 4
difficulty: 3
prerequisites: [chemistry/physical-chem/thermo-second]
related: [chemistry/physical-chem/solution-thermo]
tags: [化学平衡, 平衡常数, 范特霍夫方程, 反应进度]
---

# 化学平衡

## 定位

用化学势与吉布斯能定量刻画可逆反应的方向与限度：标准平衡常数、范特霍夫等温式、温度依赖与平衡组成计算。它是无机、分析中酸碱、沉淀、配位平衡，以及化工合成条件选择的热力学依据。

## 知识清单

- 反应进度与化学反应的吉布斯能判据
- 标准平衡常数 $K^\circ$ 与 $\Delta_rG^\circ$ 的关系
- 范特霍夫等温式 $\Delta_rG=\Delta_rG^\circ+RT\ln Q$ 与方向判据
- 平衡常数的不同表达式及换算（$K_p$、$K_c$、$K_x$）
- 温度对 $K^\circ$ 的影响：van't Hoff 方程
- 压力、惰性气体、浓度对平衡移动的影响
- 平衡组成计算：转化率、解离度、ICE 表
- 非理想体系的活度与逸度处理
- 多重平衡与耦合反应

## 核心内容

### 反应进度、方向与限度

化学反应计量式写作 $0=\sum_B\nu_B B$（产物 $\nu_B>0$，反应物 $\nu_B<0$），反应进度 $\xi$ 满足 $\mathrm dn_B=\nu_B\,\mathrm d\xi$。在等温等压不做非体积功时

$$\mathrm dG=\sum_B\mu_B\,\mathrm dn_B=\left(\sum_B\nu_B\mu_B\right)\mathrm d\xi.$$

- $\sum_B\nu_B\mu_B<0$：$\mathrm dG<0$，正向自发；
- $\sum_B\nu_B\mu_B=0$：平衡；
- $\sum_B\nu_B\mu_B>0$：正向非自发，逆向自发。

这就是化学平衡的热力学条件。

### 标准平衡常数与范特霍夫等温式

对理想气体反应 $0=\sum_B\nu_B B(g)$，用 $\mu_B=\mu_B^\circ(T)+RT\ln(p_B/p^\circ)$ 展开：

$$\Delta_rG=\Delta_rG^\circ(T)+RT\ln\prod_B\left(\frac{p_B}{p^\circ}\right)^{\nu_B}=\Delta_rG^\circ+RT\ln Q.$$

平衡时 $\Delta_rG=0$，令 $Q=K^\circ$，得

$$\Delta_rG^\circ(T)=-RT\ln K^\circ,\qquad
K^\circ=\prod_B\left(\frac{p_B}{p^\circ}\right)^{\nu_B}_{\text{eq}}=\exp\!\left(-\frac{\Delta_rG^\circ}{RT}\right).$$

$K^\circ$ 无量纲，只与温度有关。判据为：$Q<K^\circ$ 正向；$Q>K^\circ$ 逆向；$Q=K^\circ$ 平衡。计算 $\Delta_rG^\circ$ 用

$$\Delta_rG^\circ_{\mathrm m}=\sum_B\nu_B\Delta_fG^\circ_{\mathrm m}(B)=\Delta_rH^\circ_{\mathrm m}-T\Delta_rS^\circ_{\mathrm m}.$$

对真实体系，$K^\circ$ 同样由活度定义，只是实验测得平衡组成后需先换算成活度再代入；没有活度数据时常用浓度或分压近似，这样得到的"平衡常数"不再是严格的标准平衡常数，数值会随条件变化，使用时要说明近似。

### 平衡常数的几种写法

设 $\Delta\nu=\sum_B\nu_B$（只计气体）：

$$K^\circ=K_p\,(p^\circ)^{-\Delta\nu}=K_c\left(\frac{RT}{p^\circ}\right)^{\Delta\nu}=K_x\left(\frac{p}{p^\circ}\right)^{\Delta\nu},$$

其中 $K_p=\prod p_B^{\nu_B}$、$K_c=\prod c_B^{\nu_B}$、$K_x=\prod x_B^{\nu_B}$。只有 $\Delta\nu\ne 0$ 时这些量才依赖压力或单位，$K^\circ$ 本身始终无量纲且只依赖温度。

### 温度对平衡的影响

由 $\Delta_rG^\circ=\Delta_rH^\circ-T\Delta_rS^\circ$ 对温度求导并代入 $\ln K^\circ=-\Delta_rG^\circ/(RT)$，得

$$\frac{\mathrm d\ln K^\circ}{\mathrm dT}=\frac{\Delta_rH^\circ}{RT^2}.$$

吸热反应 $\Delta_rH^\circ>0$，$K^\circ$ 随温度升高而增大；放热反应相反。温度区间不大时视 $\Delta_rH^\circ$ 为常数，积分得

$$\ln\frac{K^\circ_2}{K^\circ_1}=-\frac{\Delta_rH^\circ}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right).$$

注意 $\Delta_rH^\circ$ 本身随温度变化，精确计算需先由基尔霍夫方程修正。若 $\Delta_rH^\circ$、$\Delta_rS^\circ$ 在该温度区间内变化不大，可近似取为常数，由 $\Delta_rG^\circ(T)\approx\Delta_rH^\circ(298.15\ \mathrm K)-T\Delta_rS^\circ(298.15\ \mathrm K)$ 估算 $K^\circ(T)$，再代入 $\ln K^\circ=-\Delta_rG^\circ/(RT)$；这是估算高温反应平衡的常用捷径，但当反应涉及相变、解离或 $\Delta_rC_p$ 很大时误差显著，须用热容数据积分校正。

### 压力、惰性气体与浓度的影响

- 等温改变总压：$K^\circ$ 不变，但分压或 $x_B$ 改变使 $Q$ 变化，平衡向气体物质的量减小的方向移动（$\Delta\nu<0$ 时加压有利）。
- 等温等容加入惰性气体：各反应物、产物分压不变，平衡不移动。
- 等温等压加入惰性气体：相当于稀释，平衡向气体物质的量增大的方向移动（$\Delta\nu>0$ 时有利）。
- 恒温恒容增大某组分浓度，按 $Q$ 的变化判断，不能只凭"勒夏特列"口诀。

勒夏特列原理（平衡受扰动时向减弱扰动的方向移动）是便于记忆的经验概括，定量判断务必回到 $Q$ 与 $K^\circ$ 的比较。

### 平衡组成计算

设反应 $a\mathrm A+b\mathrm B\rightleftharpoons c\mathrm C+d\mathrm D$，初始物质的量 $n_{A0},n_{B0}$，反应进度 $\xi$，则 $n_B=n_{B0}+\nu_B\xi$。转化率 $\alpha=\dfrac{\Delta n_{A}}{n_{A0}}$，解离度同理。用 ICE（初始—变化—平衡）表列各量，代入 $K^\circ$ 表达式解方程；气体用分压 $p_B=(n_B/n_{\text{tot}})p$，溶液用相对浓度或活度。若 $\Delta\nu=0$，平衡与压力无关。

### 非理想体系与多重平衡

真实气体用逸度 $f_B$、溶液用活度 $a_B$ 替换压力或浓度：

$$K^\circ=\prod_B a_B^{\nu_B},$$

但 $K^\circ$ 与 $\Delta_rG^\circ$ 的对应关系不变，仍只依赖温度。对有多个反应的体系，每个独立反应各自满足平衡条件，共用同一组化学势；耦合反应的热力学量可加，平衡常数相乘（或相除，取决于线性组合方向），注意不能把不独立反应的平衡常数再当作独立变量。

## 关键推导与直觉

1. **为什么平衡常数由 $\Delta_rG^\circ$ 唯一确定。** 等温等压下 $\Delta_rG=\Delta_rG^\circ+RT\ln Q$，平衡条件是 $\Delta_rG=0$。温度一定时 $\Delta_rG^\circ$ 是常数，于是 $Q$ 只能取唯一值 $K^\circ=\exp(-\Delta_rG^\circ/RT)$。这说明平衡常数不是"浓度商的一个巧合值"，而是标准态下产物与反应物自由能差的指数。
2. **温度影响的方向。** 由 $\ln K^\circ=-\Delta_rH^\circ/(RT)+\Delta_rS^\circ/R$。吸热时 $\Delta_rH^\circ>0$，$1/T$ 减小（升温）使 $-\Delta_rH^\circ/(RT)$ 变负得少，$\ln K^\circ$ 增大；放热时反之。这与"升温向吸热方向移动"一致，但该结论只说方向，定量变化由 van't Hoff 方程给出。
3. **等温等压加惰气为何能移动平衡。** 总压固定，加入惰气使总物质的量增大，各组分摩尔分数变小、分压降低，相当于减压；若 $\Delta\nu>0$（正向气体数增多），$Q$ 减小，故正向移动。等容时各分压不变，故不移动。

## 常见误区

- 误区：平衡常数随浓度、压力、催化剂改变。→ 正解：$K^\circ$ 只与温度（及所选标准态）有关；改变浓度和总压只改变 $Q$，使平衡移动但 $K^\circ$ 数值不变；催化剂不改变任何平衡量。
- 误区：$\Delta_rG^\circ<0$ 意味着反应一定能进行到底。→ 正解：$\Delta_rG^\circ$ 只决定 $K^\circ$ 的大小与标准态下的方向；实际方向由 $\Delta_rG=\Delta_rG^\circ+RT\ln Q$ 决定，$K^\circ$ 很大也不排除因 $Q$ 很小而逆向。
- 误区：$K_p$ 与 $K_c$ 数值相同。→ 正解：$K^\circ=K_c(RT/p^\circ)^{\Delta\nu}$，仅当 $\Delta\nu=0$ 或特定单位下数值才巧合相等。
- 误区：催化剂能提高平衡转化率。→ 正解：催化剂同时加快正逆反应，缩短到达平衡的时间，不改变 $K^\circ$ 与平衡组成。
- 误区：升温总是使正向反应加快且转化率提高。→ 正解：升温一定加快速率，但平衡移动由 $\Delta_rH^\circ$ 符号决定，放热反应升温反而降低平衡转化率。

## 自查问题

1. 平衡条件 $\sum\nu_B\mu_B=0$ 是怎样由 $\Delta_rG$ 推出的？由此如何得到 $K^\circ$ 与 $\Delta_rG^\circ$ 的关系？——见习题 chemical-equilibrium#1。
2. 改变总压或加入惰性气体时，$K^\circ$、$Q$ 与平衡组成各如何变化？——见习题 chemical-equilibrium#2。
3. 如何由 $\Delta_rH^\circ$、$\Delta_rS^\circ$ 估算某温度下的 $K^\circ$？适用范围是什么？——见习题 chemical-equilibrium#4。
4. 已知转化率求平衡常数时，ICE 表与 $\Delta\nu$ 怎样配合使用？——见习题 chemical-equilibrium#3。
5. 多重平衡中，哪些平衡常数可以独立选取？耦合反应的 $\Delta G^\circ$ 与 $K$ 如何组合？——见习题 chemical-equilibrium#5。
