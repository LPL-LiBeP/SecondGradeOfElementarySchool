---
id: chemistry/analytical/complex-redox-precipitation-titration
title: 配位、氧化还原与沉淀滴定
subject: chemistry
course: 分析化学
courseSlug: analytical
order: 3
difficulty: 3
prerequisites: [chemistry/analytical/acid-base-titration, chemistry/inorganic/redox]
related: [chemistry/inorganic/coordination]
tags: [配位滴定, 氧化还原滴定, 沉淀滴定, EDTA]
---

# 配位、氧化还原与沉淀滴定

## 定位

这是容量分析中除酸碱滴定外的三大平衡类型。配位滴定以 EDTA 与金属离子的螯合平衡为核心，氧化还原滴定以能斯特方程和电子转移条件为核心，沉淀滴定以溶度积与分步沉淀为核心。它们共享"定量反应 + 指示终点"的滴定框架，但必须针对各自平衡设计条件（酸度、配体、介质、指示剂），是前面平衡理论与后续电化学、重量分析的连接点。

## 知识清单

- EDTA 配位滴定：螯合稳定常数、酸效应与配位效应、条件稳定常数
- 配位滴定最低 pH、允许滴定判据、金属指示剂
- 掩蔽、解蔽与滴定方式（直接、返滴定、置换、间接）
- 氧化还原滴定：条件电极电势、滴定曲线与突跃、指示剂
- 高锰酸钾法、重铬酸钾法、碘量法、铈量法、溴酸钾法
- 沉淀滴定：Mohr 法、Volhard 法、Fajans 法及各自适用条件
- 各方法应用实例与干扰

## 核心内容

### 配位滴定与 EDTA

EDTA（乙二胺四乙酸，$\mathrm{H_4Y}$，常用二钠盐 $\mathrm{Na_2H_2Y}$）是六齿配体，能与绝大多数金属离子形成 1:1 水溶性螯合物：

$$\mathrm{M^{n+}+Y^{4-}\rightleftharpoons MY^{n-4}},\qquad K_{MY}=\frac{[\mathrm{MY}]}{[\mathrm{M^{n+}}][\mathrm{Y^{4-}}]}$$

稳定常数差异很大（如 $\mathrm{Fe^{3+}}$ 约 $10^{25}$，$\mathrm{Ca^{2+}}$ 约 $10^{10.7}$）。实际滴定中 $\mathrm{Y^{4-}}$ 会与 $\mathrm{H^+}$ 结合，金属离子会与 $\mathrm{OH^-}$ 或其他配体结合，产生副反应：

$$\alpha_{Y(H)}=\frac{[\mathrm{Y'}]}{[\mathrm{Y^{4-}}]},\qquad \alpha_{M}=\frac{[\mathrm{M'}]}{[\mathrm{M^{n+}}]}$$

条件稳定常数 $K'_{MY}=K_{MY}/(\alpha_{Y(H)}\alpha_{M})$。为使终点误差约 0.1%，需 $c_{sp}K'_{MY}\ge 10^{6}$（即 $\lg(cK')\ge 6$）。酸度升高时 $\alpha_{Y(H)}$ 增大、$K'$ 减小，故每种金属存在可滴定的最低 pH；同时 pH 过高会使金属离子水解/沉淀，故有 pH 上限——这就是"酸效应曲线"给出的滴定 pH 窗口。例如用 EDTA 滴定 $\mathrm{Ca^{2+}}$（$\lg K=10.69$）一般需 pH 10 左右（氨性缓冲，同时用 EBT 指示）。

金属指示剂（如铬黑 T（EBT）、二甲酚橙（XO）、PAN）本身是与金属生成有色配合物的弱酸/弱碱。滴定时先形成 $\mathrm{MIn}$，终点时 EDTA 夺取金属：

$$\mathrm{MIn+Y^{4-}\to MY^{n-4}+In}$$

要求 $K'_{MY}$ 足够大于 $K'_{\mathrm{MIn}}$（通常差 2 个数量级以上）、$\mathrm{MIn}$ 易溶于水、变色敏锐。常见问题是"封闭"（指示剂与金属结合过牢或生成难溶物，终点颜色不褪；可用掩蔽、返滴定或分离解决）与"僵化"（置换缓慢、终点拖尾）。

滴定方式按对象选择：
- **直接滴定**：$\mathrm{Ca^{2+}}$、$\mathrm{Mg^{2+}}$、$\mathrm{Zn^{2+}}$、$\mathrm{Bi^{3+}}$ 等。
- **返滴定**：$\mathrm{Al^{3+}}$ 与 EDTA 反应慢且易封闭，加入过量 EDTA 并加热，再用 $\mathrm{Zn^{2+}}$ 或 $\mathrm{Pb^{2+}}$ 标准液回滴。
- **置换滴定**：利用配位平衡的替换关系，使待测物定量置换出可被滴定的金属离子。
- **间接滴定**：如 $\mathrm{PO_4^{3-}}$ 先沉淀为 $\mathrm{MgNH_4PO_4}$，再以 EDTA 滴定生成的 $\mathrm{Mg^{2+}}$。
- **掩蔽与解蔽**：配位掩蔽（$\mathrm{F^-}$ 掩蔽 $\mathrm{Fe^{3+}}$、$\mathrm{Al^{3+}}$；$\mathrm{CN^-}$ 掩蔽 $\mathrm{Cu^{2+}}$、$\mathrm{Zn^{2+}}$、$\mathrm{Ni^{2+}}$ 等），也可用沉淀掩蔽、氧化还原掩蔽；解蔽则把被掩蔽的离子释放出来（如甲醛解蔽 $\mathrm{Zn(CN)_4^{2-}}$）。掩蔽剂会改变 $\alpha_M$，须保证待测离子仍可被滴定。

### 氧化还原滴定

条件电极电势 $\varphi^{\theta'}$ 已把离子强度、配位、沉淀等副反应并入浓度项，能斯特方程写作

$$\varphi=\varphi^{\theta'}+\frac{0.0592}{n}\lg\frac{[\mathrm{Ox}]}{[\mathrm{Red}]}\quad(25^\circ\mathrm{C})$$

滴定反应完全程度由两电对条件电势差决定：$\lg K=\frac{n\Delta\varphi^{\theta'}}{0.0592}$。对 1:1 电子转移，$\Delta\varphi^{\theta'}\ge0.4\ \mathrm{V}$ 才能使终点误差小于 0.1%。滴定曲线在计量点前由被滴定物电对决定、计量点后由滴定剂电对决定；对称电对（计量系数相等）时计量点电势约为两条件电势的平均，非对称时不能简单平均。突跃大小由 $\Delta\varphi^{\theta'}$ 与浓度决定。

指示剂：氧化还原指示剂（如二苯胺磺酸钠、次甲基蓝），变色范围约在 $\varphi^{\theta'}\pm\frac{0.0592}{n}\ \mathrm{V}$；自身指示剂（$\mathrm{KMnO_4}$ 的紫红色）；专属指示剂（淀粉与 $\mathrm{I_2}$ 生成蓝色配合物）。

- **高锰酸钾法**：$\mathrm{MnO_4^-}$ 在强酸性中被还原为 $\mathrm{Mn^{2+}}$（5e），弱酸性/中性中生成 $\mathrm{MnO_2}$，强碱性中生成 $\mathrm{MnO_4^{2-}}$。强酸性介质用 $\mathrm{H_2SO_4}$，不用 $\mathrm{HCl}$（$\mathrm{Cl^-}$ 被氧化）或 $\mathrm{HNO_3}$（氧化性）。$\mathrm{KMnO_4}$ 不够稳定，需用 $\mathrm{Na_2C_2O_4}$ 标定；自身指示剂。测 $\mathrm{Fe^{2+}}$、$\mathrm{H_2O_2}$，以及间接测 $\mathrm{Ca^{2+}}$（先沉淀为 $\mathrm{CaC_2O_4}$，溶解后滴定 $\mathrm{C_2O_4^{2-}}$）。
- **重铬酸钾法**：$\mathrm{Cr_2O_7^{2-}}+14\mathrm{H^+}+6\mathrm{e}\to2\mathrm{Cr^{3+}}+7\mathrm{H_2O}$。$\mathrm{K_2Cr_2O_7}$ 可直接配制基准液，指示剂二苯胺磺酸钠（常加 $\mathrm{H_3PO_4}$ 配位 $\mathrm{Fe^{3+}}$、降低其电势并消除黄色干扰）；测 $\mathrm{Fe^{2+}}$、化学需氧量（COD，重铬酸钾氧化后以硫酸亚铁铵回滴）。
- **碘量法**：$\mathrm{I_2+2e\rightleftharpoons2I^-}$，$\varphi^{\theta'}=0.535\ \mathrm{V}$。直接碘量法用 $\mathrm{I_2}$ 滴定还原性物质（$\mathrm{SO_3^{2-}}$、$\mathrm{Sn^{2+}}$、$\mathrm{As(III)}$），淀粉指示剂，终点蓝色出现；间接碘量法用过量 $\mathrm{I^-}$ 被氧化性物质氧化成 $\mathrm{I_2}$，再用 $\mathrm{Na_2S_2O_3}$ 滴定（测 $\mathrm{Cu^{2+}}$、$\mathrm{Cr_2O_7^{2-}}$、$\mathrm{H_2O_2}$），或用过量 $\mathrm{I_2}$ 氧化还原性物后回滴（如维生素 C）。须控制介质为中性或弱酸性：碱性下 $\mathrm{I_2}$ 歧化，强酸下 $\mathrm{S_2O_3^{2-}}$ 分解；淀粉指示剂应在近终点加入（防止被碘沉淀吸附）；避光操作。$\mathrm{Na_2S_2O_3}$ 须用 $\mathrm{K_2Cr_2O_7}$ 或 $\mathrm{KIO_3}$ 标定。
- **铈量法**：$\mathrm{Ce^{4+}}$ 稳定、只发生 1e 转移，可在强酸性介质中直接滴定，无诱导反应。
- **溴酸钾法**：$\mathrm{BrO_3^-+5Br^-+6H^+\to3Br_2+3H_2O}$，生成的 $\mathrm{Br_2}$ 用于滴定酚类等（过量 $\mathrm{Br_2}$ 以碘量法回滴）。

### 沉淀滴定

以生成难溶盐的沉淀反应为基础的滴定，要求沉淀组成恒定、溶解度小、反应快、有指示终点的方法。三大银量法：

- **Mohr 法（直接滴定）**：用 $\mathrm{AgNO_3}$ 滴定 $\mathrm{Cl^-}$（或 $\mathrm{Br^-}$），$\mathrm{K_2CrO_4}$ 为指示剂，终点出现砖红色 $\mathrm{Ag_2CrO_4}$ 沉淀。须在中性或弱碱性（pH 约 6.5~10.5）：酸性中 $\mathrm{CrO_4^{2-}}$ 质子化，碱性中生成 $\mathrm{Ag_2O}$。需控制指示剂浓度，使 $\mathrm{Ag_2CrO_4}$ 恰在计量点附近开始沉淀：计量点时 $[\mathrm{Ag^+}]\approx\sqrt{K_{sp}(\mathrm{AgCl})}\approx1.3\times10^{-5}$，要 $[\mathrm{Ag^+}]^2[\mathrm{CrO_4^{2-}}]\approx K_{sp}(\mathrm{Ag_2CrO_4})\approx1\times10^{-12}$，则 $[\mathrm{CrO_4^{2-}}]$ 需约 $6\times10^{-3}$ mol/L；指示剂过多则终点提前、结果偏低，过少则终点拖后。不能测 $\mathrm{I^-}$、$\mathrm{SCN^-}$（吸附/沉淀转化），大量 $\mathrm{NH_4^+}$ 需除去（配位 $\mathrm{Ag^+}$）。
- **Volhard 法（返滴定）**：加过量 $\mathrm{AgNO_3}$ 沉淀 $\mathrm{Cl^-}$ 等，剩余 $\mathrm{Ag^+}$ 用 KSCN 标准液回滴，$\mathrm{Fe^{3+}}$ 为指示剂，终点出现血红色 $\mathrm{FeSCN^{2+}}$。在酸性介质（$\mathrm{HNO_3}$）中操作，避免 $\mathrm{Fe^{3+}}$ 水解与指示剂失效。测 $\mathrm{Cl^-}$ 时 $\mathrm{AgCl}$ 沉淀会与 $\mathrm{SCN^-}$ 反应（$\mathrm{AgCl+SCN^-\to AgSCN+Cl^-}$），使回滴终点延后、结果偏低，故需过滤沉淀或加入硝基苯/邻苯二甲酸二丁酯包裹 $\mathrm{AgCl}$；测 $\mathrm{Br^-}$、$\mathrm{I^-}$ 时因 $\mathrm{AgBr}$、$\mathrm{AgI}$ 比 $\mathrm{AgSCN}$ 更难溶，转化不明显，但需注意吸附。可直接测 $\mathrm{Ag^+}$。
- **Fajans 法（吸附指示剂）**：用荧光黄、二氯荧光黄、曙红等吸附指示剂，胶体 $\mathrm{AgX}$ 在计量点前后表面电荷改变，吸附指示剂阴离子后变色。需保持适当酸度（使指示剂以阴离子形式存在，如荧光黄 pH 7~10、曙红可用至酸性）、避光（防 $\mathrm{AgX}$ 分解）、加糊精或明胶保护胶体、避免大量电解质使胶体聚沉。可测 $\mathrm{Cl^-}$、$\mathrm{Br^-}$、$\mathrm{I^-}$、$\mathrm{SCN^-}$ 及 $\mathrm{Ag^+}$。

## 关键推导与直觉

1. **条件稳定常数把"环境"装进常数**：EDTA 的 $K$ 很大，但若 pH 低，$\mathrm{Y^{4-}}$ 几乎全被质子化，$\alpha_{Y(H)}$ 可达 $10^{10}$ 以上，$K'$ 大幅下降。$\lg(cK')\ge6$ 的判据说明"能不能滴"取决于 $K'$ 而不是 $K$，这解释了为什么 $\mathrm{Ca^{2+}}$ 要在 pH 10 而不是酸性下滴定，也解释了酸效应曲线的意义。
2. **氧化还原突跃判据**：由 $\lg K = n\Delta\varphi^{\theta'}/0.0592$，想让反应定量（$K\ge10^6$）就要求 $\Delta\varphi^{\theta'}\ge0.4\ \mathrm{V}$（$n=1$）。电势差即"电子转移的驱动力"，差值越大，计量点附近两电对的浓度比变化越陡，突跃越大；这与酸碱滴定中"$K_a$ 大、突跃大"完全同构。
3. **Mohr 法指示剂浓度**：$\mathrm{AgCl}$ 先沉淀、$\mathrm{Ag_2CrO_4}$ 后沉淀，二者的临界 $[\mathrm{Ag^+}]$ 由各自 $K_{sp}$ 决定；要让砖红色恰在计量点附近出现，指示剂 $\mathrm{CrO_4^{2-}}$ 浓度需匹配 $\mathrm{AgCl}$ 计量点的 $[\mathrm{Ag^+}]$。指示剂加太多会"提前"变红、结果偏低；太少则终点拖后、结果偏高。

## 常见误区

- **误区：EDTA 与金属都按 1:1 反应，所以任意金属的滴定条件都一样。** → 正解：EDTA 与多数金属为 1:1，但酸效应与水解效应随金属和 pH 差异巨大，需按 $\lg(cK')\ge6$ 选择各自 pH 窗口；$\mathrm{Al^{3+}}$ 还需返滴定。
- **误区：酸度越高，EDTA 越稳定，滴定越完全。** → 正解：酸度升高使 $\mathrm{Y^{4-}}$ 质子化、$\alpha_{Y(H)}$ 增大、$K'$ 降低；酸度太低又会使金属水解。应选酸效应允许的最低 pH 以上的合适窗口。
- **误区：$\mathrm{KMnO_4}$ 可以在 $\mathrm{HCl}$ 介质中滴定 $\mathrm{Fe^{2+}}$。** → 正解：$\mathrm{Cl^-}$ 会被 $\mathrm{MnO_4^-}$ 氧化，产生正误差；应使用 $\mathrm{H_2SO_4}$ 介质。
- **误区：碘量法可在强酸或强碱中顺利进行。** → 正解：强碱中 $\mathrm{I_2}$ 歧化，强酸中 $\mathrm{Na_2S_2O_3}$ 分解；应控制为中/弱酸性。淀粉指示剂也要在近终点加入。
- **误区：Volhard 法测定 $\mathrm{Cl^-}$ 时无需处理 $\mathrm{AgCl}$ 沉淀。** → 正解：$\mathrm{AgCl}$ 能与 $\mathrm{SCN^-}$ 反应生成更难溶的 $\mathrm{AgSCN}$，使结果偏低，需过滤或加硝基苯包裹。

## 自查问题

1. 已知 $\lg K(\mathrm{CaY^{2-}})=10.69$，忽略金属副反应，按 $\lg(cK')\ge6$ 估算 $c=0.01$ mol/L 时滴定允许的最低 pH 量级（计算 $\alpha_{Y(H)}$ 的上限）。
2. 为什么 $\mathrm{Al^{3+}}$ 常用返滴定而非直接滴定？返滴定中加入过量 EDTA 后为何还要加热？
3. 碘量法测 $\mathrm{Cu^{2+}}$ 时为何要加入过量 $\mathrm{I^-}$？淀粉为何在近终点才加？
4. Volhard 法测 $\mathrm{Cl^-}$ 时，$\mathrm{AgCl}$ 与 $\mathrm{SCN^-}$ 的副反应造成什么误差？如何避免？
5. 用 Mohr 法滴定 $\mathrm{Cl^-}$ 时，若 $\mathrm{K_2CrO_4}$ 加入过多，终点提前还是拖后？为什么？

（习题见 `exercises/chemistry/analytical.json` 中本节点条目。）
