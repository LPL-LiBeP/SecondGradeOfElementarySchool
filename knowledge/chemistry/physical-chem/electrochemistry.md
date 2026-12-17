---
id: chemistry/physical-chem/electrochemistry
title: 电化学
subject: chemistry
course: 物理化学
courseSlug: physical-chem
order: 6
difficulty: 3
prerequisites: [chemistry/physical-chem/thermo-second, chemistry/inorganic/redox]
related: []
tags: [电化学, 电极电势, 能斯特方程, 电池]
---

# 电化学

## 定位

把氧化还原反应的电能转化与热力学、平衡联系起来：电解质溶液的电导，可逆电池、电极电势、Nernst 方程与电化学热力学；它是无机氧化还原判断、电解工业、化学电源和金属腐蚀防护的理论支柱，也为电极动力学埋下伏笔。

## 知识清单

- 电解质溶液：电导、电导率、摩尔电导率、Kohlrausch 定律
- 离子迁移数；离子强度；Debye-Hückel 极限公式
- 可逆电池与电极类型；电池符号
- 电池电动势与 $\Delta_rG$、$\Delta_rS$、$\Delta_rH$ 的关系
- Nernst 方程与标准电极电势
- 浓差电池与液接电势
- 电极极化、超电势与电解产物顺序
- 化学电源与金属腐蚀（定性）

## 核心内容

### 电解质溶液的电导

电导 $G=1/R$；电导率 $\kappa=G\,l/A$（单位 $\mathrm{S\cdot m^{-1}}$）；摩尔电导率 $\Lambda_{\mathrm m}=\kappa/c$（$c$ 用 $\mathrm{mol\cdot m^{-3}}$）。弱电解质随稀释解离度增大，$\Lambda_{\mathrm m}$ 升高；强电解质在稀溶液中呈线性关系。

**Kohlrausch 离子独立运动定律**：无限稀释时

$$\Lambda_{\mathrm m}^\infty=\sum_B\nu_B\lambda_B^\infty,$$

离子彼此独立运动。由此对弱电解质：$\alpha=\Lambda_{\mathrm m}/\Lambda_{\mathrm m}^\infty$，并由 $\alpha$ 求 $K_a$。电导测定可用于检验水纯度、测难溶盐溶解度（由 $\kappa$ 与 $\Lambda_{\mathrm m}^\infty$）、电导滴定等。

**离子迁移数** $t_i=I_i/I$，$\sum t_i=1$；与离子迁移率、所带电荷及浓度有关。**离子强度**

$$I=\frac12\sum_B b_B z_B^2,$$

表征离子间静电作用强弱。Debye-Hückel 极限公式（稀强电解质，25 °C 水溶液）

$$\lg\gamma_i=-A z_i^2\sqrt{I},\qquad A\approx0.509\ (\mathrm{mol\cdot kg^{-1}})^{-1/2},$$

平均活度系数 $\gamma_\pm=(\gamma_+^{\nu_+}\gamma_-^{\nu_-})^{1/\nu}$，与浓度无关（在极限公式适用范围内仅依赖 $I$ 与电荷数）。

### 可逆电池与电池符号

**可逆电池**要求：电极反应可逆、电池充放电能量转化可逆（无热耗散）、无副反应。电池符号：左边为负极（放电时发生氧化），右边为正极（放电时发生还原），单竖线表示相界面，双竖线表示盐桥，须注明状态与活度/分压。例如

$$(-)\ \mathrm{Zn|Zn^{2+}(a_1)\Vert Cu^{2+}(a_2)|Cu}\ (+).$$

放电时负极氧化、正极还原，电子由负极经外电路流向正极；电极电势用**还原电势**，标准氢电极（SHE）在任意温度下 $E^\circ=0$，规定 $a(\mathrm{H^+})=1$、$p(\mathrm{H_2})=p^\circ$。电池电动势

$$E=E_{\text{右}}-E_{\text{左}}=E_+ - E_-,$$

$\Delta_rG=-nFE$；标准态 $\Delta_rG^\circ=-nFE^\circ$。

### 电化学热力学

由 $\Delta_rG=-nFE$ 及 $\Delta_rS=-(\partial\Delta_rG/\partial T)_p$、$\Delta_rH=\Delta_rG+T\Delta_rS$：

$$\Delta_rG=-nFE,\qquad
\Delta_rS=nF\left(\frac{\partial E}{\partial T}\right)_p,\qquad
\Delta_rH=-nFE+nFT\left(\frac{\partial E}{\partial T}\right)_p.$$

可逆电池反应热 $Q_{\mathrm{rev}}=T\Delta_rS$；电动势温度系数 $\left(\partial E/\partial T\right)_p$ 可正可负。由 $\Delta_rG^\circ=-RT\ln K^\circ$ 得

$$\ln K^\circ=\frac{nFE^\circ}{RT}\quad\Longrightarrow\quad
\lg K^\circ=\frac{nE^\circ}{0.05916\ \mathrm V}\ (25\ ^\circ\mathrm C).$$

可逆电池做功的最大值等于 $-nFE$，体现了第二定律的效率限制。

### Nernst 方程

对还原半反应 $\mathrm{Ox}+n\mathrm e^-\rightarrow\mathrm{Red}$：

$$E=E^\circ-\frac{RT}{nF}\ln\frac{a_{\mathrm{Red}}}{a_{\mathrm{Ox}}}
=E^\circ-\frac{0.05916}{n}\lg\frac{a_{\mathrm{Red}}}{a_{\mathrm{Ox}}}\ (25\ ^\circ\mathrm C).$$

对电池反应 $0=\sum\nu_B B$：

$$E=E^\circ-\frac{0.05916}{n}\lg Q,$$

$Q$ 为电池反应的活度商，$n$ 为电池反应电子数。若涉及 $\mathrm{H^+}$、$\mathrm{OH^-}$，介质的 pH 要写入能斯特表达式（如 $\mathrm{MnO_4^-/Mn^{2+}}$ 电对的电势随 $[\mathrm{H^+}]^8$ 变化）。**浓差电池**由两相同电极而浓度不同构成，如 $E=\dfrac{RT}{nF}\ln\dfrac{a_{\text{浓}}}{a_{\text{稀}}}$（对阳离子可逆电极）；液接电势由两溶液界面上离子迁移数不同造成，可用盐桥（高浓度 KCl）尽量减小。

### 极化与超电势

电解时电极电势偏离平衡电势的现象称**极化**，分浓差极化与电化学极化。**超电势** $\eta=|E_{\text{实际}}-E_{\text{平衡}}|$，随电流密度增大而增大；粗略定量有 Tafel 关系 $\eta=a+b\lg j$（详见动力学章节）。电解时：
- 阴极上，实际析出电势较高（更易被还原）的对优先析出；
- 阳极上，实际析出电势较低（更易被氧化）的对优先析出；

必须计入超电势后判断，如中性溶液中 $\mathrm{OH^-}$ 放氧有较大超电势，使得某些条件下氯离子先析出。法拉第定律 $Q=zFn$（$n$ 为透过电量的电子物质的量），决定析出量与电量关系。

### 应用（定性）

化学电源包括一次电池（锌锰、碱性锌锰）、二次电池（铅酸、锂离子）、燃料电池；能量效率与理论电动势、极化有关。金属腐蚀有析氢腐蚀（酸性介质）与吸氧腐蚀（中性、弱碱性或薄液膜）；防护方法有牺牲阳极阴极保护、外加电流阴极保护、钝化与涂层。电极过程的应用还包括电镀、电解精炼、电化学传感器与 pH 电极（玻璃电极）等。

## 关键推导与直觉

1. **$\Delta_rG=-nFE$ 的由来。** 可逆电池在等温等压下，非体积功只有电功，$\Delta_rG=W'_{\max}$（$W'$ 为环境对体系做的非体积功）；可逆放电时体系对外做电功，$nF$ 的电子流过电动势 $E$ 对外做功 $nFE$，故环境做的电功 $W'_{\max}=-nFE$，即 $\Delta_rG=-nFE$。由此 $E>0$ 对应 $\Delta_rG<0$（自发），电池才能对外供电；$E^\circ>0$ 对应 $K^\circ>1$。
2. **Nernst 方程与化学势。** 电池反应自由能 $\Delta_rG=\Delta_rG^\circ+RT\ln Q$，两边除以 $-nF$ 即得 $E=E^\circ-\dfrac{RT}{nF}\ln Q$。所以 Nernst 方程只是化学等温式的电化学改写；电势差 $\Delta G$ 与浓度商的对数成线性，这就是"能斯特斜率" $0.05916/n\ \mathrm V$ 的来源。
3. **温度系数与反应熵、热。** 由 $\Delta_rG(T)=-nFE(T)$ 对 $T$ 求导得 $\Delta_rS=nF(\partial E/\partial T)_p$。若 $\partial E/\partial T>0$，电池的 $\Delta_rS>0$，可逆放电时从环境吸热（$Q_{\mathrm{rev}}=T\Delta_rS>0$），故在电功之外还吸收热量；若温度系数为负则放热。这一结论只对可逆电池成立，实际电池因不可逆损耗发热更多。

## 常见误区

- 误区：$E^\circ$ 越大，电对的氧化态氧化性一定越强，且不受介质影响。→ 正解：$E^\circ$ 是标准态（活度均为 1）下的还原电势，实际氧化性由 $E$ 与浓度、pH 决定；含氧酸根的电势强烈依赖酸度。
- 误区：电极电势是广延量，随方程式系数改变。→ 正解：电极电势（$\Delta G$ 除以 $nF$）是强度性质，与计量系数无关；$n$ 与 $\Delta G$ 按同倍数变化。
- 误区：$\Delta_rS=nF(\partial E/\partial T)_p$ 对实际电池也成立。→ 正解：该式用于可逆电池，实际电池有极化与电阻损耗，放出热量不能用此式计算。
- 误区：Nernst 方程中反应商用浓度或分压直接代入，不考虑标准态和活度。→ 正解：严格应用活度（或逸度）除以标准态，且电子数 $n$ 要与电池反应计量一致。
- 误区：中和反应、沉淀反应的平衡常数不能由电动势求。→ 正解：任何可设计成电池的氧化还原/非氧化还原反应（如沉淀反应通过难溶盐电对）都可由 $E^\circ$ 求 $\Delta G^\circ$、$K^\circ$ 或溶度积。

## 自查问题

1. 如何由电池符号写出电极反应、电池反应并确定 $n$？$\Delta_rG$ 与 $E$ 的符号如何对应？——见习题 electrochemistry#1。
2. 电动势的温度系数为正说明电池哪几个热力学量各自是什么符号？——见习题 electrochemistry#4。
3. 浓差电池的电动势由什么决定？液接电势为何可以用盐桥减小？——见习题 electrochemistry#2。
4. 电解时析出顺序为什么不能只比较 $E^\circ$？超电势起什么作用？——见习题 electrochemistry#5。
5. 如何用电动势求溶液的 pH 或难溶盐的溶度积？——见习题 electrochemistry#3。

