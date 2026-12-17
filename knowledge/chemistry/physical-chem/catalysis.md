---
id: chemistry/physical-chem/catalysis
title: 催化与动力学理论
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 9
difficulty: 4
prerequisites: [chemistry/physical-chem/kinetics]
related: []
tags: [催化, 催化剂, 过渡态理论, 碰撞理论]
---

# 催化与动力学理论

## 定位

在速率方程与速率理论的基础上，讨论催化剂如何改变反应路径、降低活化能而不改变平衡；涵盖均相、多相与酶催化，以及碰撞理论、过渡态理论对活化能的微观解释。它是合成氨、石油裂化、汽车尾气处理等实际过程的理论基础。

## 知识清单

- 催化作用的基本特征；活性、选择性、稳定性
- 均相催化：酸碱催化、配位催化
- 多相催化：吸附—表面反应—脱附；活性中心
- 表面反应速率方程（Langmuir-Hinshelwood）
- 扩散与传质限制；表观活化能
- 酶催化与米氏方程；抑制作用类型
- 催化剂的组成、载体、助剂、中毒与再生
- 碰撞理论、过渡态理论与活化熵的回顾

## 核心内容

### 催化剂与催化作用

**催化剂**能显著改变反应速率而自身在反应前后数量与化学性质不变。其基本特征：

- 参与反应、提供新的反应途径，降低活化能，从而加快达到平衡的速率；
- 不改变反应的 $\Delta_rG$、平衡常数与平衡组成；正逆反应同等加快（改变的是同一个 $K$）；
- 只能加快热力学上允许（$\Delta_rG<0$）的反应，不能使热力学禁阻的反应发生；
- 具有**选择性**：同一反应物在不同催化剂上可生成不同产物（如乙醇脱水或脱氢）；
- 失活（中毒、烧结、积炭）后可通过再生部分恢复。

催化性能用活性（单位时间、单位质量或表面积上反应物的转化量）、选择性（目标产物量/已转化反应物量）和稳定性（寿命）衡量。

### 均相催化

催化剂与反应物同处一相（气相或液相）。**酸碱催化**：广义酸碱均可催化，如酯水解、羟醛缩合；速率常数与酸（碱）强度的关系可由 Brønsted 催化方程描述：$\lg k=\alpha\lg K_a+\text{const}$。机理为质子转移，活化能低。**配位催化**：过渡金属配合物作催化剂（烯烃加氢、聚合、羰基合成等），通过配位不饱和中心发生的氧化加成、迁移插入、$\beta$-消除等基元步骤循环；具有条件温和、选择性高的特点。

### 多相催化

催化剂与反应物不同相，反应在固体表面进行，一般步骤为：

$$\text{扩散到表面}\to\text{吸附}\to\text{表面反应}\to\text{脱附}\to\text{产物扩散离开}.$$

**活性中心**是表面高活性部位（台阶、棱、缺陷、配位不饱和原子）；活性与比表面积、孔结构、晶面有关。若 A 按 Langmuir 吸附、表面单分子反应为控速步：

$$r=k\theta_A=\frac{kK_Ap_A}{1+K_Ap_A},$$

低压时 $r\approx kK_Ap_A$（一级），高压时 $r\to k$（零级，表面被饱和）。若两种反应物都需吸附并竞争表面，双分子 Langmuir-Hinshelwood 速率式为

$$r=\frac{kK_AK_Bp_Ap_B}{(1+K_Ap_A+K_Bp_B)^2}.$$

**扩散影响**：外扩散（气流到外表面）与内扩散（孔道内）；扩散控速时表观活化能约为真实活化能的一半（内扩散）或更小，且速率受流速、粒度影响。本征动力学需在消除扩散影响（提高流速、减小粒径、控制温度梯度）后测量。

**中毒**：毒物（如含硫、砷化合物、CO）强吸附占据活性中心，可逆或不可逆失活；再生烧焦或还原。**载体**分散活性组分、提供表面与导热；**助剂**提高活性或稳定性。

### 酶催化与米氏方程

酶是生物催化剂，具有高效率、高选择性、温和条件的特点。其动力学可用 Michaelis-Menten 机理描述：$\mathrm E+\mathrm S\rightleftharpoons\mathrm{ES}\to\mathrm E+\mathrm P$。对 ES 应用稳态近似：

$$v=\frac{V_{\max}[\mathrm S]}{K_{\mathrm m}+[\mathrm S]},\qquad V_{\max}=k_{\mathrm{cat}}[\mathrm E]_0,\qquad
K_{\mathrm m}=\frac{k_{-1}+k_2}{k_1}.$$

- $[\mathrm S]\ll K_{\mathrm m}$ 时 $v\approx \frac{V_{\max}}{K_{\mathrm m}}[\mathrm S]$，一级；
- $[\mathrm S]\gg K_{\mathrm m}$ 时 $v\approx V_{\max}$，零级（饱和）；
- $K_{\mathrm m}$ 是反应速率达到 $\tfrac12V_{\max}$ 时的底物浓度，反映酶与底物的亲和力（$K_{\mathrm m}$ 小则亲和力大）；$k_{\mathrm{cat}}$ 称转换数。

**抑制类型**（Lineweaver-Burk 双倒数作图区分）：
- 竞争性抑制：抑制剂与底物竞争活性中心，$V_{\max}$ 不变、$K_{\mathrm m}$ 增大；
- 非竞争性抑制：与酶及 ES 均可结合，$K_{\mathrm m}$ 不变、$V_{\max}$ 降低；
- 反竞争性抑制：只与 ES 结合，$K_{\mathrm m}$ 与 $V_{\max}$ 均降低。

### 速率理论回顾

**碰撞理论**：$k=PZ\mathrm e^{-E_c/(RT)}$，$Z$ 为碰撞频率，$P$ 为方位因子；模型简单但对复杂分子 $P$ 变化很大，不能从结构预测。

**过渡态理论**：$k=\dfrac{k_BT}{h}\mathrm e^{-\Delta G^\ddagger/(RT)}=\dfrac{k_BT}{h}\mathrm e^{\Delta S^\ddagger/R}\mathrm e^{-\Delta H^\ddagger/(RT)}$。活化络合物假定为准平衡态，沿反应坐标越过鞍点。$\Delta S^\ddagger$ 对应有序化程度：$\Delta S^\ddagger<0$（分子刚性增加、取向要求高）使指前因子降低；这与碰撞理论的 $P$ 因子在物理上对应。对气相单分子反应，$k\approx \mathrm e\cdot k_BT/h\,\mathrm e^{\Delta S^\ddagger/R}\mathrm e^{-E_a/(RT)}$，指前因子约 $10^{13}\ \mathrm{s^{-1}}$ 量级。

催化作用既可降低 $\Delta H^\ddagger$（改变机理），也可通过 $\Delta S^\ddagger$ 影响指前因子，但不改变反应物与产物的 $\Delta_rG$。对酶：$k_{\mathrm{cat}}=k_BT/h\,\mathrm e^{-\Delta G^\ddagger/(RT)}$（近似），催化效率常以 $k_{\mathrm{cat}}/K_{\mathrm m}$ 衡量，其上限受扩散控制（约 $10^8\sim10^9\ \mathrm{mol^{-1}\cdot L\cdot s^{-1}}$）。

## 关键推导与直觉

1. **催化剂为何不改平衡。** 催化剂同时使正、逆反应的活化能降低相同数值，速率常数同比例增大：$k_+/k_-$ 不变，$K^\circ$ 不变；平衡只由始末态的 $\Delta_rG^\circ$ 决定，与路径无关。热力学上 $\Delta_rG^\circ=-RT\ln K^\circ$ 不含活化能，这是"催化剂只能改变速度、不能改变限度"的根本原因。
2. **Langmuir-Hinshelwood 速率方程的极限。** $r=k\theta_A$，$\theta_A=\dfrac{K_Ap_A}{1+K_Ap_A}$。低压 $K_Ap_A\ll1$ 时表面对 A 是空的，$r\propto p_A$，一级；高压 $K_Ap_A\gg1$ 时表面几乎全被 A 覆盖，$r\to k$，为零级；若再考虑双分子竞争吸附，分母平方，出现速率极大值（低压随 $p$ 升、高压因竞争而下降），可用来说明不同机理。
3. **米氏方程的极限行为。** 稳态下 $\mathrm d[ES]/\mathrm dt=k_1[\mathrm E][\mathrm S]-(k_{-1}+k_2)[\mathrm ES]\approx0$，结合 $[\mathrm E]_0=[\mathrm E]+[\mathrm ES]$ 得 $v=\dfrac{k_2[\mathrm E]_0[\mathrm S]}{K_{\mathrm m}+[\mathrm S]}$。低底物时大部分酶游离，$v\propto[\mathrm S]$（一级）；高底物时全部酶被饱和，$v=V_{\max}$（零级）。双倒数图 $\dfrac1v=\dfrac{K_{\mathrm m}}{V_{\max}}\dfrac1{[\mathrm S]}+\dfrac1{V_{\max}}$ 是区分抑制类型的工具。

## 常见误区

- 误区：催化剂能提高平衡转化率或改变平衡常数。→ 正解：催化剂同等加快正逆反应，只缩短达平衡时间；$K^\circ$ 与平衡组成不变。
- 误区：催化剂能使 $\Delta_rG>0$ 的反应进行。→ 正解：催化剂只能加速热力学允许的反应，不能改变化学平衡；$\Delta_rG>0$ 的反应必须耦合其他自发反应（如 ATP 水解）。
- 误区：加催化剂一定使活化能降低到同一数值。→ 正解：不同催化剂给出不同机理与不同活化能；降低的是反应途径的能垒，通常使 $\Delta H^\ddagger$ 降低，也可能影响 $\Delta S^\ddagger$。
- 误区：米氏常数 $K_{\mathrm m}$ 就是酶与底物的解离常数。→ 正解：只有 $k_2\ll k_{-1}$ 时 $K_{\mathrm m}\approx K_s=k_{-1}/k_1$；一般 $K_{\mathrm m}=(k_{-1}+k_2)/k_1$ 是"达到半最大速率时的底物浓度"。
- 误区：多相催化测得的活化能一定是本征活化能。→ 正解：有内扩散限制时表观活化能约为本征值的一半，外扩散还可能掩盖温度影响；必须先排除传递过程影响。

## 自查问题

1. 为什么催化剂不能改变平衡常数，却能使反应尽快达到平衡？——见习题 catalysis#1。
2. 均相酸碱催化与多相催化在机理与动力学特征上有何不同？——见习题 catalysis#2。
3. 如何由米氏方程求 $K_{\mathrm m}$ 与 $V_{\max}$？不同抑制类型的双倒数图如何区分？——见习题 catalysis#3。
4. Langmuir-Hinshelwood 速率式在低压和高压下分别呈现几级？——见习题 catalysis#4。
5. 过渡态理论中的活化熵如何解释指前因子的大小？碰撞理论的 $P$ 因子与它有何联系？——见习题 catalysis#5。
