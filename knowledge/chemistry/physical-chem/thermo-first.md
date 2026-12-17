---
id: chemistry/physical-chem/thermo-first
title: 热力学第一定律与热化学
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 1
difficulty: 2
prerequisites: [physics/thermology/first-law]
related: []
tags: [热力学第一定律, 焓, 热化学, 盖斯定律]
---

# 热力学第一定律与热化学

## 定位

热力学第一定律是化学热力学的能量记账基础：它把大学物理中的功、热与能量守恒改写成适合化学反应的 $\Delta U$、$\Delta H$ 计算。本节点承接物理热学，又为第二定律、化学平衡、相平衡和电化学中的自由能计算提供焓、热容与热化学数据。

## 知识清单

- 体系与环境；状态函数与过程量；广度性质与强度性质
- 热力学第一定律；体积功与非体积功；可逆过程的含义
- 恒容热、恒压热与焓 $H=U+pV$
- 热容 $C_V$、$C_p$；理想气体的 $\Delta U$、$\Delta H$ 及 $C_p-C_V=nR$
- 理想气体等温、绝热、可逆与不可逆过程的 $Q$、$W$、$\Delta U$、$\Delta H$
- 相变热、反应进度与反应热
- 标准摩尔生成焓、燃烧焓、盖斯定律、基尔霍夫方程
- 弹式量热计与 $\Delta U$、$\Delta H$ 的换算

## 核心内容

### 体系、状态与过程

- **体系（system）**是被划出来研究的对象，**环境（surroundings）**是体系以外与体系发生相互作用的部分；两者合称宇宙。与外界无物质和能量交换的称隔离体系（孤立体系）。
- **状态函数**（如 $U$、$H$、$S$、$G$、$p$、$V$、$T$）的数值只取决于体系当前状态，变化量只与始末态有关，沿任一闭合路径的积分为零：$\oint \mathrm{d}Z=0$。**过程量**（$Q$、$W$）与路径有关，不能写成 $\Delta Q$、$\Delta W$。
- 广度性质与物质的量成正比（$V$、$U$、$H$、$S$、$G$），强度性质与物质的量无关（$T$、$p$、密度）；两个广度性质之比是强度性质。
- 常见过程：等温、等容、等压、绝热、循环。**可逆过程**是推动力无限小、每一步都无限接近平衡、可沿原路复原的理想化过程；膨胀时体系对外做的功最大。

### 第一定律与体积功

热力学第一定律即能量守恒，常用形式为

$$\Delta U = Q + W,$$

其中 $Q$ 为环境传给体系的热，$W$ 为环境对体系做的功。只考虑体积功时

$$W=-\int_{V_1}^{V_2}p_{\text{ext}}\,\mathrm{d}V,$$

有非体积功时另加 $W'$。符号约定必须与教材一致，本书取"环境对体系做功为正"。

- 恒容且 $W'=0$：$Q_V=\Delta U$；
- 恒压且 $W'=0$：$Q_p=\Delta H$；
- 理想气体向真空自由膨胀：$p_{\text{ext}}=0$，$W=0$；若绝热，则 $Q=0$，$\Delta U=0$，$\Delta T=0$。

### 焓与热容

焓定义为状态函数 $H=U+pV$。对恒压、只做体积功的过程

$$\Delta H=\Delta U+p\Delta V=Q_p.$$

对有气体参与的反应，$\Delta H=\Delta U+\Delta n_g RT$，其中 $\Delta n_g$ 是气体计量系数变化；凝聚相反应 $\Delta n_g=0$，可近似取 $\Delta H\approx\Delta U$。

热容定义：$C_V=(\partial U/\partial T)_V$，$C_p=(\partial H/\partial T)_p$，摩尔热容记 $C_{V,\mathrm m}$、$C_{p,\mathrm m}$。理想气体的 $U$、$H$ 只是温度的函数（焦耳实验），且

$$C_{p,\mathrm m}-C_{V,\mathrm m}=R.$$

单原子理想气体 $C_{V,\mathrm m}=\tfrac{3}{2}R$，常温双原子理想气体近似 $C_{V,\mathrm m}=\tfrac{5}{2}R$。

### 理想气体的典型过程

- 等温可逆：$\Delta U=\Delta H=0$，$Q=-W=nRT\ln(V_2/V_1)=nRT\ln(p_1/p_2)$。
- 绝热可逆：$Q=0$，$\Delta U=W=nC_{V,\mathrm m}(T_2-T_1)$，且满足泊松方程

$$pV^{\gamma}=\text{const},\qquad TV^{\gamma-1}=\text{const},\qquad T^{\gamma}p^{1-\gamma}=\text{const},$$

其中 $\gamma=C_{p,\mathrm m}/C_{V,\mathrm m}$。
- 绝热不可逆（恒外压 $p_{\text{ext}}$ 膨胀）：$W=-p_{\text{ext}}(V_2-V_1)=\Delta U=nC_{V,\mathrm m}(T_2-T_1)$，再与状态方程联立解出 $T_2$。
- 可逆相变：等温等压，$\Delta_{\text{phase}}H=Q_p$，$\Delta_{\text{phase}}U=\Delta_{\text{phase}}H-p\Delta V$。

### 热化学

- **反应进度** $\xi$：$\mathrm dn_B=\nu_B\,\mathrm d\xi$，产物 $\nu_B>0$、反应物 $\nu_B<0$。反应热与方程式书写及计量系数对应，写法不同数值不同。
- **标准态**：只规定压力 $p^\circ=100\ \mathrm{kPa}$ 和各物质的指定相态，不规定温度（通常引用 $298.15\ \mathrm K$ 的数据）。
- **标准摩尔生成焓** $\Delta_f H^\circ_{\mathrm m}$：由参考态稳定单质生成 $1\ \mathrm{mol}$ 物质的标准焓变，稳定单质的 $\Delta_f H^\circ_{\mathrm m}=0$。
- **标准摩尔反应焓**：
$$\Delta_r H^\circ_{\mathrm m}=\sum_B \nu_B\,\Delta_f H^\circ_{\mathrm m}(B)=-\sum_B \nu_B\,\Delta_c H^\circ_{\mathrm m}(B),$$
    用燃烧焓时注意完全氧化产物为 $\mathrm{CO_2(g)}$、$\mathrm{H_2O(l)}$。
- **盖斯定律**：反应焓变只取决于始末态，与途径无关；设计已知反应加和即可求算目标反应。
- **基尔霍夫方程**：
$$\Delta_r H(T_2)=\Delta_r H(T_1)+\int_{T_1}^{T_2}\Delta_r C_{p,\mathrm m}\,\mathrm dT,$$
    温度区间不大时可取 $\Delta_r C_{p,\mathrm m}$ 为常数作线性近似。
- 弹式量热计测得的是恒容热 $\Delta U$，需用 $\Delta H=\Delta U+\Delta n_g RT$ 换算成 $\Delta H$。
- 常用数据来源：标准摩尔生成焓、燃烧焓、键焓（键能）与热容表。键焓只能给出粗略估算，因为它把不同分子中同种化学键的平均键能加和，忽略了分子环境差异；精确计算应以生成焓或燃烧焓数据为准。对离子反应，水合离子生成焓以 $\mathrm{H^+}$ 为零的惯例为准，不能把单种离子的绝对焓当作可观测量。

## 关键推导与直觉

1. **为什么恒压热等于焓变。** 恒压、只做体积功时
   $$Q_p=\Delta U-W=\Delta U+p\Delta V=\Delta(U+pV)=\Delta H.$$
   引入焓的目的就是把"恒压下的热"也变成始末态之差，从而能像状态函数一样直接用热化学数据做加减。一旦有非体积功，$Q_p=\Delta H-W'$，等式失效。
2. **绝热可逆方程 $pV^\gamma=\text{const}$ 的来源。** $Q=0$ 时 $\mathrm dU=\delta W=-p\,\mathrm dV$，对理想气体 $nC_{V,\mathrm m}\,\mathrm dT=-(nRT/V)\,\mathrm dV$，分离变量得
   $$\frac{\mathrm dT}{T}=-\frac{R}{C_{V,\mathrm m}}\frac{\mathrm dV}{V}.$$
   由 $R/C_{V,\mathrm m}=\gamma-1$ 积分即得 $TV^{\gamma-1}=\text{const}$。注意前提是"理想气体 + 绝热 + 可逆"，三者缺一不可。
3. **盖斯定律的直觉。** 焓是状态函数，沿闭合回路 $\Delta H=0$，所以从同一始态到同一终态的任意两条路径焓变相等。把目标反应拆成"反应物回到单质 + 单质生成产物"的路径，就得到生成焓加和公式。

## 常见误区

- 误区：$Q$、$W$ 是状态函数，可以写成 $\Delta Q$、$\Delta W$。→ 正解：$Q$、$W$ 是路径依赖的过程量，只有 $Q$、$W$ 本身，没有"状态变化量"；$\Delta U$、$\Delta H$ 才是状态函数差。
- 误区：$\Delta H$ 在任何过程都等于恒压热。→ 正解：只有恒压且不做非体积功时 $Q_p=\Delta H$；有电功、表面功时 $Q_p=\Delta H-W'$。
- 误区：标准态就是 $298.15\ \mathrm K$。→ 正解：标准态只规定 $p^\circ=100\ \mathrm{kPa}$ 与相态，温度必须另行指明；$298.15\ \mathrm K$ 只是热力学数据表的常用温度。
- 误区：任何绝热膨胀都能用 $pV^\gamma=\text{const}$。→ 正解：该式仅适用于绝热可逆；绝热不可逆（如恒外压膨胀）必须用 $\Delta U=W$ 与体积功表达式联立求解。
- 误区：$\Delta H$ 与 $\Delta U$ 可直接互换。→ 正解：$\Delta H=\Delta U+\Delta(pV)$；理想气体 $\Delta H=\Delta U+\Delta n_g RT$，有气体且 $\Delta n_g\ne 0$ 时必须换算。

## 自查问题

1. 恒压热为什么等于焓变？有非体积功时这个关系如何修正？——见习题 thermo-first#1、#2。
2. 从同一初态出发做绝热膨胀，可逆与不可逆两种过程的终温哪个高？为什么？——见习题 thermo-first#3。
3. 弹式量热计测的是 $\Delta U$ 还是 $\Delta H$？如何换算到反应焓？——见习题 thermo-first#4。
4. 如何用标准生成焓或燃烧焓求目标反应的 $\Delta_r H^\circ_{\mathrm m}$？符号上易错在哪里？——见习题 thermo-first#5。
