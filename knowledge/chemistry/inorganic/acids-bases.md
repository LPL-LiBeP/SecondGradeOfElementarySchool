---
id: chemistry/inorganic/acids-bases
title: 酸碱理论与沉淀溶解平衡
subject: chemistry
course: 无机化学
courseSlug: inorganic
order: 4
difficulty: 2
prerequisites: [chemistry/inorganic/atomic-structure]
related: []
tags: [酸碱理论, 电离平衡, 溶度积, 缓冲溶液]
---

# 酸碱理论与沉淀溶解平衡

## 定位

本节是溶液化学的核心：用水溶液中的质子转移与难溶盐溶解—沉淀平衡，把无机反应从"方程式"变成可定量计算、可预测方向的体系。它为氧化还原（能斯特方程中的 $H^+$、配合物稳定常数中的质子化竞争）和元素化学中的溶解性规律提供工具。

## 知识清单

- 酸碱理论：Arrhenius、Brønsted–Lowry 质子理论、Lewis 电子理论
- 水的自电离、$K_w$、pH 与 pOH
- 弱酸弱碱的电离平衡、$K_a$/$K_b$、共轭酸碱对；酸碱强弱与结构（含氧酸、氢化物）
- 一元/二元弱酸、两性物质近似计算
- 缓冲溶液与 Henderson–Hasselbalch 方程、缓冲容量、缓冲范围
- 盐类水解（强/弱酸碱组合）与溶液酸碱性判断
- 溶度积 $K_{sp}$、溶解度 $s$ 及其换算、同离子效应、分步沉淀、沉淀转化
- 酸碱指示剂与滴定终点（定性了解）、分布分数（定性）

## 核心内容

### 酸碱理论

- **Arrhenius 理论**：酸在水溶液中电离出 $\mathrm{H^+}$，碱电离出 $\mathrm{OH^-}$。局限：仅限水溶液、只解释电离，无法解释 $\mathrm{NH_3}$ 等无 $\mathrm{OH^-}$ 的碱。
- **Brønsted–Lowry 质子理论**（酸碱质子理论）：酸是质子给体，碱是质子受体；共轭酸碱对：$\mathrm{HA}\rightleftharpoons \mathrm{H^+}+\mathrm{A^-}$。酸越强，其共轭碱越弱，$K_a(\mathrm{HA})\cdot K_b(\mathrm{A^-})=K_w$。可跨溶剂，解释两性物质（$\mathrm{H_2O}$、$\mathrm{HCO_3^-}$、$\mathrm{HPO_4^{2-}}$）。
- **Lewis 酸碱理论**：酸是电子对受体，碱是电子对给体；产物为加合物。它能解释 $\mathrm{BF_3}+\mathrm{NH_3}\to \mathrm{F_3B\cdot NH_3}$、金属离子作 Lewis 酸、配位键的形成，是配位化学的语言。

### 水的自电离与 pH

$$ \mathrm{H_2O}\rightleftharpoons \mathrm{H^+}+\mathrm{OH^-},\qquad K_w=[\mathrm{H^+}][\mathrm{OH^-}]=1.0\times10^{-14}\ (25^\circ\mathrm{C}) $$

$$ \mathrm{pH} = -\lg a(\mathrm{H^+}) \approx -\lg[\mathrm{H^+}],\qquad \mathrm{pH}+\mathrm{pOH}=14 $$

$K_w$ 随温度升高而增大，故中性水在高温下 pH 小于 7，但仍为中性。强酸/强碱溶液中按完全电离计，但浓度极高时必须考虑活度。

### 弱酸弱碱平衡与近似计算

对一元弱酸 $\mathrm{HA}$，设电离度为 $\alpha$、初浓度 $c$：

$$ K_a=\frac{[\mathrm{H^+}][\mathrm{A^-}]}{[\mathrm{HA}]}\approx \frac{c\alpha^2}{1-\alpha},\qquad \alpha\approx\sqrt{\frac{K_a}{c}} $$

当 $c/K_a\ge 500$ 时可用近似公式 $[\mathrm{H^+}]\approx\sqrt{K_a c}$；否则需解二次方程。二元弱酸（如 $\mathrm{H_2S}$、$\mathrm{H_2CO_3}$、$\mathrm{H_3PO_4}$）通常 $K_{a1}\gg K_{a2}$，计算 $[\mathrm{H^+}]$ 时一般只考虑第一步，但计算第二步酸根浓度时可用 $[\mathrm{A^{2-}}]\approx K_{a2}$（在只有二元酸本身时）。两性物质（如 $\mathrm{NaHCO_3}$、$\mathrm{NH_4HCO_3}$）近似 $[\mathrm{H^+}]\approx\sqrt{K_{a1}K_{a2}}$（对两性酸式盐）。

酸碱性结构规律：含氧酸 $(\mathrm{HO})_m\mathrm{XO}_n$ 中非羟基氧数越多、中心原子电负性越大，酸性越强（如 $\mathrm{HClO}<\mathrm{HClO_2}<\mathrm{HClO_3}<\mathrm{HClO_4}$，$\mathrm{H_3PO_4}<\mathrm{H_2SO_4}<\mathrm{HClO_4}$ 同周期）；同主族氢化物 $\mathrm{HF}<\mathrm{HCl}<\mathrm{HBr}<\mathrm{HI}$ 酸性增强（键强减弱主导，与熔沸点影响氢键不同）。

### 缓冲溶液

由弱酸及其共轭碱（或弱碱及其共轭酸）组成：

$$ \mathrm{pH}=\mathrm{p}K_a+\lg\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} $$

当 $[\mathrm{A^-}]/[\mathrm{HA}]=1$ 时 $\mathrm{pH}=\mathrm{p}K_a$；有效缓冲范围约 $\mathrm{p}K_a\pm1$。加入少量强酸/强碱时，共轭对通过质子转移"吸收"外来的 $\mathrm{H^+}$/$\mathrm{OH^-}$，pH 变化较小；缓冲容量在成分比接近 1:1 且总浓度大时最大。稀释不改变缓冲比，故 pH 基本不变（但强酸强碱的 pH 会变）。

### 盐类水解

- 强酸强碱盐不水解（中性）；弱酸强碱盐显碱性（$\mathrm{CH_3COONa}$）；强酸弱碱盐显酸性（$\mathrm{NH_4Cl}$）；弱酸弱碱盐看 $K_a$ 与 $K_b$ 的相对大小：$K_a>K_b$ 显酸性，反之显碱性（如 $\mathrm{CH_3COONH_4}$ 接近中性）。
- 水解常数：$K_h = K_w/K_a$（弱酸根）或 $K_w/K_b$（弱碱阳离子）；"越弱越水解"。
- 盐的酸碱性由阳、阴离子与 $K_w$ 的比较共同决定，不能只看"强碱弱酸盐"就忽略阳离子本身是否水解。

### 溶度积与沉淀溶解平衡

难溶电解质 $\mathrm{A_mB_n}(s)\rightleftharpoons m\mathrm{A^{n+}}+n\mathrm{B^{m-}}$：

$$ K_{sp}=[\mathrm{A^{n+}}]^m[\mathrm{B^{m-}}]^n,\qquad \Delta G^\circ=-RT\ln K_{sp} $$

- 溶解度 $s$ 与 $K_{sp}$：如 $\mathrm{AgCl}$：$K_{sp}=s^2$；$\mathrm{Ag_2CrO_4}$：$K_{sp}=(2s)^2s=4s^3$；$\mathrm{Al(OH)_3}$：$K_{sp}=s(3s)^3=27s^4$。**不同化学计量式不能直接用 $K_{sp}$ 比溶解度大小。**
- 溶度积规则：$Q>K_{sp}$ 沉淀析出；$Q=K_{sp}$ 平衡；$Q<K_{sp}$ 不饱和。判断沉淀生成、溶解与转化。
- 同离子效应：加入含共同离子的强电解质，平衡左移、溶解度降低；盐效应使溶解度略增（活度降低）。
- 分步沉淀：混合离子与沉淀剂反应时，开始沉淀所需沉淀剂浓度越小者先沉淀；可借助调节 pH 或加入配位剂实现选择性沉淀/溶解。
- 沉淀转化：由较难溶（$K_{sp}$ 小）转化为更难溶一般容易，反之需高浓度或配位辅助（如 $\mathrm{AgCl}\to\mathrm{AgBr}\to\mathrm{AgI}$ 容易，逆向需 $\mathrm{I^-}$ 被去除或配位）。
- 配位与两性溶解：$\mathrm{AgCl}$ 溶于氨水（形成 $\mathrm{[Ag(NH_3)_2]^+}$），$\mathrm{Al(OH)_3}$ 溶于强碱（$\mathrm{[Al(OH)_4]^-}$），体现沉淀—配位平衡的耦合。

## 关键推导与直觉

1. **$K_a\cdot K_b=K_w$**：把共轭酸碱对的电离常数相乘，$\mathrm{H^+}$ 与 $\mathrm{OH^-}$ 的关系给出 $K_w$；因此"强酸共轭碱很弱"是定量的（如 $\mathrm{HCl}$ 的共轭碱 $\mathrm{Cl^-}$ 几乎不水解）。
2. **Henderson–Hasselbalch 的直觉**：缓冲体系中 $[\mathrm{A^-}]/[\mathrm{HA}]$ 就是 pH 相对 $\mathrm{p}K_a$ 的"刻度盘"；外加少量酸碱改变的是比值，而大量成分未反应，故 pH 几乎不变。
3. **沉淀顺序判据**：比较"开始沉淀时所需沉淀剂浓度"，而非单纯比 $K_{sp}$（要按化学计量还原）；也可用溶度积规则逐一代入 $Q$ 判断。

## 常见误区

- **误区：稀释弱酸 10 倍，pH 一定升高 1** → 正解：弱酸电离度随稀释增大，$[\mathrm{H^+}]$ 减小不到 10 倍；只有强酸且不太稀时才接近。
- **误区：$K_{sp}$ 小的物质溶解度一定小** → 正解：还需看化学计量形式；如 $\mathrm{Ag_2CrO_4}$ 的 $K_{sp}$ 与溶解度关系为 $s=(K_{sp}/4)^{1/3}$，不能与 1:1 型直接比较。
- **误区：加水稀释会使难溶盐更易沉淀** → 正解：加水稀释通常使 $Q$ 减小，沉淀溶解倾向增加；同离子效应才会降低溶解度。
- **误区：强酸弱碱盐一定显酸性与强碱弱酸盐一定显碱性** → 正解：弱酸弱碱盐要比较 $K_a$ 与 $K_b$；且极稀溶液要考虑水的电离。
- **误区：盐类水解会一直进行到底** → 正解：水解是可逆的弱平衡，受温度、浓度、酸碱度影响；加热和稀释促进水解，加酸/碱可抑制或促进。

## 自查问题

1. 用 Brønsted 理论写出 $\mathrm{H_2PO_4^-}$ 作为酸和作为碱时的共轭酸碱对，并解释它为什么具有两性。
2. 计算 0.10 mol/L 的 $\mathrm{NH_3}$ 溶液（$K_b=1.8\times10^{-5}$）的 pH，并判断近似公式适用条件。
3. 为什么 $\mathrm{CH_3COONH_4}$ 溶液近中性，而 $\mathrm{NH_4HCO_3}$ 显碱性？用 $K_a$、$K_b$ 说明。
4. $\mathrm{Mg(OH)_2}$ 的 $K_{sp}=1.8\times10^{-11}$，求其在纯水与 0.01 mol/L NaOH 中的溶解度，并说明同离子效应。
5. 某混合溶液含 $\mathrm{Cl^-}$ 与 $\mathrm{I^-}$，滴加 $\mathrm{AgNO_3}$ 时哪种先沉淀？如何通过计算判断？（提示：比较开始沉淀所需 $[\mathrm{Ag^+}]$。）

（习题见 `exercises/chemistry/inorganic.json` 中本节点条目。）
