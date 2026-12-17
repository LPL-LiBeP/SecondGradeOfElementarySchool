---
id: chemistry/physical-chem/solution-thermo
title: 多组分系统与溶液热力学
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 3
difficulty: 3
prerequisites: [chemistry/physical-chem/thermo-second]
related: []
tags: [偏摩尔量, 化学势, 活度, 稀溶液]
---

# 多组分系统与溶液热力学

## 定位

前两章讨论组成固定的体系；实际体系多是多组分且组成可变。本章引入偏摩尔量与化学势，给出描述溶液、相平衡和化学平衡的统一语言；理想溶液、稀溶液、活度与依数性是后续相图和平衡计算的基础。

## 知识清单

- 组成表示法：摩尔分数、质量摩尔浓度、物质的量浓度、质量分数、体积分数
- 偏摩尔量的定义与性质；Gibbs-Duhem 方程
- 化学势的定义、基本方程与平衡条件
- 理想气体化学势；真实气体的逸度与逸度系数
- 拉乌尔定律、亨利定律、理想溶液与理想稀溶液
- 活度、活度系数与标准态约定
- 混合热力学函数 $\Delta_{\text{mix}}G$、$\Delta_{\text{mix}}S$、$\Delta_{\text{mix}}H$、$\Delta_{\text{mix}}V$
- 稀溶液的依数性：蒸气压下降、沸点升高、凝固点降低、渗透压
- 分配定律与萃取

## 核心内容

### 组成表示

- 摩尔分数 $x_B=n_B/\sum n$，$\sum x_B=1$；
- 质量摩尔浓度 $b_B=n_B/m_A$（$m_A$ 为溶剂质量，单位 $\mathrm{kg}$）；
- 物质的量浓度 $c_B=n_B/V$；
- 质量分数 $w_B=m_B/\sum m$；体积分数 $\varphi_B=V_B^*/\sum V^*$（各纯组分体积之比）。

对稀水溶液，$b\approx c$（因 $\rho\approx 1\ \mathrm{kg\cdot L^{-1}}$）。

### 偏摩尔量与化学势

广度性质 $Z$ 随组成变化，定义偏摩尔量

$$Z_B=\left(\frac{\partial Z}{\partial n_B}\right)_{T,p,n_{C\ne B}},$$

则 $Z=\sum_B n_B Z_B$。偏摩尔量本身是强度性质且随组成变化，只有纯物质时等于摩尔量。同一 $T,p$ 下各偏摩尔量不独立，满足 Gibbs-Duhem 方程

$$\sum_B n_B\,\mathrm dZ_B=0,$$

二元系写作 $x_A\,\mathrm dZ_A+x_B\,\mathrm dZ_B=0$。

化学势定义为偏摩尔 Gibbs 能量

$$\mu_B=\left(\frac{\partial G}{\partial n_B}\right)_{T,p,n_{C\ne B}}
=\left(\frac{\partial U}{\partial n_B}\right)_{S,V}
=\left(\frac{\partial F}{\partial n_B}\right)_{T,V},$$

多组分体系的基本方程为

$$\mathrm dG=-S\mathrm dT+V\mathrm dp+\sum_B\mu_B\,\mathrm dn_B.$$

由此：相同 $T,p$ 下，两相平衡时 $\mu_B^\alpha=\mu_B^\beta$；化学反应平衡时 $\sum_B\nu_B\mu_B=0$；等温等压不做非体积功时，自发过程沿化学势降低方向进行。

### 气体与溶液的化学势

纯理想气体 $\mu=\mu^\circ(T)+RT\ln(p/p^\circ)$；混合理想气体中 $\mu_B=\mu_B^\circ(T)+RT\ln(p_B/p^\circ)$。真实气体用逸度 $f$ 代替压力：$\mu_B=\mu_B^\circ(T)+RT\ln(f_B/p^\circ)$，$f_B=\phi_B p_B$，$\phi_B$ 为逸度系数，低压下 $\phi_B\to 1$。

溶液中统一写成

$$\mu_B=\mu_B^\circ(T)+RT\ln a_B,$$

$a_B$ 为活度（无量纲）。理想溶液 $a_B=x_B$；理想稀溶液的溶剂 $a_A=x_A$，溶质若以 $b$ 为基准则 $a_B=\gamma_B\,b_B/b^\circ$。

### 拉乌尔定律、亨利定律与理想溶液

- **拉乌尔定律（Raoult）**：理想溶液中任意组分或稀溶液的溶剂，其蒸气压 $p_A=p_A^* x_A$，$p_A^*$ 为同温度纯溶剂的饱和蒸气压。
- **亨利定律（Henry）**：稀溶液中挥发性溶质 $p_B=k_x x_B$（也可写成 $k_b b_B$ 或 $k_c c_B$）；比例系数 $k$ 与溶剂、溶质、温度有关，一般不等于 $p_B^*$。
- **理想溶液**的微观条件是各组分分子间作用力相同、混合前后无体积变化和热效应；全组成范围服从拉乌尔定律。**理想稀溶液**指溶剂服从拉乌尔、溶质服从亨利的稀溶液。
- 实际溶液蒸气压偏离拉乌尔定律：高于为**正偏差**，低于为**负偏差**；偏差大时出现恒沸物。

### 活度、活度系数与标准态

活度系数 $\gamma_B$ 表示实际溶液对理想行为的偏离：$a_B=\gamma_B x_B$ 等。标准态是"活度为 1 的状态"，不同基准配套不同标准态：

- 拉乌尔标准态：以纯液体为标准态，$x_B=1$ 且 $\gamma_B\to 1$；适用于溶剂或全组成范围内用摩尔分数表示的组分。
- 亨利标准态：以无限稀释（$x_B\to 1$ 的假想态）为标准态，$\gamma_B\to 1$；适用于稀溶液中的溶质。

不同标准态的 $\mu_B^\circ$ 与活度数值不同，不可混用。真实溶液中 $\Delta_{\text{mix}}H\ne 0$，引入超额函数 $G^{\mathrm E}=G-G^{\text{id}}$。

### 混合热力学

对理想溶液（恒温恒压）：

$$\Delta_{\text{mix}}G=nRT\sum_B x_B\ln x_B<0,$$

$$\Delta_{\text{mix}}S=-nR\sum_B x_B\ln x_B>0,$$

$$\Delta_{\text{mix}}H=0,\qquad \Delta_{\text{mix}}V=0.$$

可见理想混合是纯熵驱动的自发过程。非理想溶液 $\Delta_{\text{mix}}H\ne 0$，可由多余焓表征。

### 稀溶液的依数性

前提：不挥发性溶质、稀溶液、理想稀溶液，且只与溶质粒子数目有关，与溶质种类无关。

- 蒸气压下降：$\Delta p=p_A^*x_B$（符合拉乌尔定律）；
- 沸点升高：$\Delta T_b=K_b b_B$，$K_b=\dfrac{RT_b^{*2}M_A}{\Delta_{\text{vap}}H_{\mathrm m,A}}$；
- 凝固点降低：$\Delta T_f=K_f b_B$，$K_f=\dfrac{RT_f^{*2}M_A}{\Delta_{\text{fus}}H_{\mathrm m,A}}$；
- 渗透压：$\Pi V=n_B RT$，即 $\Pi=c_B RT$（van't Hoff 公式）。

电解质在溶液中解离，粒子数增加，需乘修正因子 $i$（稀溶液近似等于解离出的离子数），并进一步用活度系数修正。依数性常用来测摩尔质量（凝固点降低法、渗透压法）和解释反渗透、融雪剂、植物吸水等。

### 分配定律

稀溶质在两不互溶溶剂间的平衡满足 $c_B^\alpha/c_B^\beta=K_D$（温度一定）。多次少量萃取比一次大量萃取效率高。

## 关键推导与直觉

1. **化学势是物质转移的推动力。** 等温等压、$W'=0$ 且其他量不变时，把 $\mathrm dn_B$ 的物质从 $\alpha$ 相移到 $\beta$ 相，$\mathrm dG=(\mu_B^\beta-\mu_B^\alpha)\,\mathrm dn_B$。自发要求 $\mathrm dG<0$，即 $\mu_B^\alpha>\mu_B^\beta$；平衡时两相化学势相等。所以化学势就是"物质的势能"，物质自发从高化学势流向低化学势。
2. **理想混合熵的来源。** 混合后各分子可占据的空间分数为 $x_B$，等温等压可逆地把各组分混合，得 $\Delta_{\text{mix}}S=-R\sum n_B\ln x_B>0$；同时又由 $\mu_B=\mu_B^*+RT\ln x_B$ 得 $\Delta_{\text{mix}}G=RT\sum n_B\ln x_B$。熵项与自由能项通过 $\Delta_{\text{mix}}G=\Delta_{\text{mix}}H-T\Delta_{\text{mix}}S$ 一致，说明理想混合完全由熵驱动。
3. **渗透压公式的推出。** 半透膜两侧溶剂化学势相等：纯溶剂 $p$ 下 $\mu_A^*(p)$，溶液 $p+\Pi$ 下 $\mu_A^*(p+\Pi)+RT\ln x_A$。近似 $\mu_A^*(p+\Pi)\approx\mu_A^*(p)+V_{\mathrm m,A}\Pi$，且 $-\ln x_A\approx x_B\approx n_B/n_A$，得 $V_{\mathrm m,A}\Pi=n_B RT/n_A$；因 $n_A V_{\mathrm m,A}=V$，故 $\Pi=(n_B/V)RT=c_B RT$。
4. **凝固点降低的竞争图像。** 溶剂的化学势因加入溶质而降低（$\mu_A=\mu_A^*+RT\ln x_A$）；为恢复固液化学势相等，需降低温度使固相化学势下降得更多。由 $\Delta_{\text{fus}}H/T_f^*$ 与 $\ln x_A$ 展开即得 $\Delta T_f=K_f b_B$。

## 常见误区

- 误区：偏摩尔量就是纯物质的摩尔量。→ 正解：偏摩尔量随组成变化，只有纯物质才等于摩尔量；且满足 Gibbs-Duhem 关系，不能任意指定所有组分的偏摩尔量。
- 误区：活度就是浓度。→ 正解：活度是相对于标准态的无量纲量，$a=\gamma\times$ 组成变量；必须说明基准（$x$、$b$、$c$）与标准态。
- 误区：拉乌尔定律适用于稀溶液中的溶质。→ 正解：拉乌尔定律描述溶剂（或理想溶液的任一组分）；挥发性溶质用亨利定律，且亨利常数不等于纯溶质蒸气压。
- 误区：依数性与溶质性质有关、电解质与同浓度非电解质数值相同。→ 正解：依数性只取决于粒子数；电解质需乘 $i$，高浓度时还要用活度系数。
- 误区：混合热 $\Delta_{\text{mix}}H$ 对任何溶液都为零。→ 正解：仅理想溶液如此；实际溶液有正负偏差与热效应。

## 自查问题

1. 化学势为什么可以作为相变和化学反应的判据？它与偏摩尔 Gibbs 能量有什么关系？——见习题 solution-thermo#1。
2. 拉乌尔定律与亨利定律的适用对象和标准态有什么区别？——见习题 solution-thermo#2。
3. 如何由半透膜平衡推出 $\Pi=c_BRT$？该式对电解质应如何修正？——见习题 solution-thermo#3。
4. 理想混合的 $\Delta_{\text{mix}}G$、$\Delta_{\text{mix}}S$、$\Delta_{\text{mix}}H$ 各等于多少？为什么说混合由熵驱动？——见习题 solution-thermo#4。
5. 活度系数的物理意义是什么？为什么 $\gamma$ 不能脱离标准态单独谈？——见习题 solution-thermo#5。
