---
id: chemistry/quantum-chemistry/hartree-fock
title: Hartree-Fock 方法
subject: chemistry
course: 量子化学
courseSlug: quantum-chemistry
order: 2
difficulty: 5
prerequisites: [chemistry/quantum-chemistry/born-oppenheimer]
related: []
tags: [Hartree-Fock, 自洽场, Slater行列式, 基组]
---

# Hartree-Fock 方法

## 定位

Hartree–Fock（HF）是量子化学中第一个可系统求解多电子体系的近似方法：它用一个 Slater 行列式满足泡利原理，用变分原理确定轨道，再通过自洽场迭代求解。HF 不是“足够精确”的终点，而是电子相关方法（CI、MP2、耦合簇）的参考态与密度泛函理论的对照基准。理解 HF 的“平均场 + 交换”结构，才能理解它为什么能描述大部分电子结构、又为什么在相关能、键解离和激发态上失效。

## 知识清单

- 多电子哈密顿量、自旋轨道与 Slater 行列式
- 反对称性、Pauli 原理与交换积分
- HF 能量表达式：单电子项、库仑项、交换项
- 变分原理与 Fock 方程
- 自洽场（SCF）迭代与收敛
- Roothaan–Hall 方程与基组表示
- HF 极限、基组误差与计算成本
- Brillouin 定理与 Koopmans 定理
- RHF、UHF、ROHF 与开壳层体系
- 电子相关能、尺寸一致性、解离失败与自旋污染

## 核心内容

### 从多电子波函数到 Slater 行列式

在 BO 近似下、固定核构型后，$N$ 电子哈密顿量为

$$
\hat H=\sum_{i=1}^N \hat h(i)+\sum_{i<j}\frac{1}{r_{ij}}+\hat V_{NN},
\qquad
\hat h(i)=-\frac12\nabla_i^2-\sum_A\frac{Z_A}{r_{iA}}.
$$

精确波函数必须反对称。HF 用单个 Slater 行列式

$$
\Phi(\mathbf x_1,\dots,\mathbf x_N)
=\frac{1}{\sqrt{N!}}
\det\bigl[\phi_i(\mathbf x_j)\bigr],
$$

其中 $\mathbf x=(\mathbf r,\sigma)$ 是空间–自旋坐标，$\phi_i$ 是正交归一的单电子自旋轨道。行列式交换任意两行变号，自动满足 Pauli 原理。把 $\Phi$ 代入能量期望值，利用行列式的展开性质可得

$$
E_{\mathrm{HF}}
=\sum_i\langle i|\hat h|i\rangle
+\frac12\sum_{ij}
\left[\langle ij|ij\rangle-\langle ij|ji\rangle\right],
$$

这里采用化学家记号，例如

$$
\langle ij|ij\rangle
=\iint \phi_i^*(1)\phi_j^*(2)\frac{1}{r_{12}}\phi_i(1)\phi_j(2)\,d1\,d2
$$

是库仑积分；$\langle ij|ji\rangle$ 是交换积分。交换项来自行列式的反对称性，只存在于自旋相同的电子之间，并且 $i=j$ 时库仑与交换精确抵消——同一电子不与自身相互作用。需要注意：这并不等于HF 包含了全部电子相关；它只包含由反对称性带来的“费米相关”。

### 变分原理与 Fock 方程

在 Slater 行列式族内对轨道作变分，要求 $\Phi$ 归一且轨道正交，得到 Fock 算符与正则 HF 方程：

$$
\hat F=\hat h+\sum_j\bigl(\hat J_j-\hat K_j\bigr),
\qquad
\hat F\phi_i=\varepsilon_i\phi_i .
$$

库仑算符 $\hat J_j$ 是 $j$ 轨道电子密度产生的平均势；交换算符 $\hat K_j$ 是反对称性带来的非局域势。$\hat F$ 依赖所有占据轨道，因而方程必须迭代：猜一组轨道 → 构造密度与 Fock 算符 → 对角化得到新轨道 → 反复直到轨道/能量自洽，即 SCF。SCF 的收敛与初始猜测、占据、对称性及混合算法（如 DIIS）有关；可能存在多个 SCF 解，需检查轨道能量排序、稳定性与物理合理性。

由变分原理，在给定基组内 HF 能量是精确能量的上界：

$$
E_{\mathrm{HF}}\ge E_{\mathrm{exact}}.
$$

HF 极限是基组趋于完备时的 HF 能量，仍高于精确的非相对论 BO 能量。差值就是相关能 $E_{\mathrm{corr}}=E_{\mathrm{exact}}-E_{\mathrm{HF}}<0$。HF 能量对体系大小是广延的（尺寸广延），但基组不完备、截断与对称性约束会带来额外误差。

### 基组与 Roothaan–Hall 方程

把分子轨道展开为原子中心基函数：

$$
\phi_i(\mathbf r)=\sum_{\mu=1}^{K}C_{\mu i}\chi_\mu(\mathbf r).
$$

代入 HF 方程得到

$$
\mathbf F\mathbf C=\mathbf S\mathbf C\boldsymbol\varepsilon,
$$

其中 $S_{\mu\nu}=\langle\chi_\mu|\chi_\nu\rangle$ 是重叠矩阵，$\mathbf F$ 是 Fock 矩阵在基函数下的表示。$K$ 为基函数数目，Fock 矩阵构建中双电子积分的形式为 $K^4$，因此 HF 的计算量约 $\mathcal O(K^4)$。基组过小会使能量与性质系统性偏离；常见基组的最小基、劈裂价基、极化与弥散函数的选择见“密度泛函与基组”节点。HF 对阴离子和弱相互作用需要足够的弥散与极化函数，否则结果不可靠。

### Brillouin 定理与 Koopmans 定理

**Brillouin 定理**：在正则 HF 轨道下，HF 基态与任一单激发行列式之间的哈密顿矩阵元为零：

$$
\langle\Phi_0|\hat H|\Phi_i^a\rangle=0.
$$

其原因是 SCF 轨道已使能量对单激发变分稳定。推论是：单激发在 HF 水平对基态没有一阶改进，相关能的第一步来自双激发（CISD 的关键是 doubles；MP2 也只有 doubles）。Brillouin 定理还说明“HF 轨道 + 只加单激发”不能改善基态能量。

**Koopmans 定理**：在冻结轨道近似下，第 $i$ 个占据轨道的能量负值近似等于第 $i$ 个电离能，即 $\mathrm{IP}_i\approx -\varepsilon_i$。它忽略了电离后轨道弛豫与电子相关，因此数值上只是近似；对虚拟轨道，$- \varepsilon_a$ 与电子亲和能的对应更差，因为阴离子常发生显著弛豫甚至束缚态消失。不要把 Koopmans 定理当作精确关系，更不能直接用它判断所有电离通道的次序而不做自洽检查。

### 开壳层、解离与相关

**RHF** 强制每对电子占据同一个空间轨道，适合闭壳层基态；**UHF** 允许 $\alpha$、$\beta$ 轨道不同，能描述自由基与解离；**ROHF** 约束成对电子共享空间轨道，是两者之间的折中。UHF 波函数不再是纯自旋态，会混入更高自旋分量，产生自旋污染；计算后应检查 $\langle \hat S^2\rangle$ 与 $S(S+1)$ 的偏差。

以 $\mathrm{H_2}$ 解离为例：RHF 的波函数把两个电子都放在同一个成键轨道中，展开后包含 $50\%$ 共价项与 $50\%$ 离子项；当核间距趋于无穷时，离子项能量不衰减，RHF 能量远高于两个氢原子的能量。这是静态相关的典型表现。UHF 通过让 $\alpha$、$\beta$ 轨道分别局域在两个原子上，可以得到正确的解离能，但此时波函数不是纯自旋单重态，出现自旋污染；并且 UHF 仍缺少动态相关，键长/频率与反应能垒需要相关方法修正。

HF 的另一个用途是作为密度泛函理论中精确交换项的参照：HF 交换是 100% 的精确交换，且自相互作用严格抵消；DFT 的近似交换相关泛函则会出现自相互作用误差。两者比较有助于理解“交换”和“相关”的不同来源。

## 关键推导与直觉

1. **为什么能量里出现“库仑减交换”**：反对称波函数要求同自旋电子波函数符号反转；在计算 $\langle\Phi|\hat H|\Phi\rangle$ 时，直接项给出经典库仑排斥，交换项的符号为负，且只作用于同自旋电子。这种“交换孔”使同自旋电子在空间上避免靠近，但异自旋电子之间仍只有平均排斥，缺少瞬时的 Coulomb 相关。
2. **Fock 方程从变分而来**：在约束 $\langle\phi_i|\phi_j\rangle=\delta_{ij}$ 下对 $E_{\mathrm{HF}}$ 变分，引入 Lagrange 乘子 $\varepsilon_i$，利用行列式能量对轨道的泛函导数得到 $\hat F\phi_i=\varepsilon_i\phi_i$。Fock 算符依赖占据轨道，所以它是非线性本征值问题，需要自洽迭代；Brillouin 定理也可由变分驻点条件直接读出。
3. **Koopmans 定理为何只是近似**：从 $N$ 电子 HF 轨道能量中“拿走一个电子”只改了占据数，却保持其余轨道不变；真实电离后剩余轨道会弛豫，并需要相关能。弛豫使电离能降低、相关能改变，两者部分抵消；对价层电离通常有数 eV 误差，对芯层/内价层或强相关体系误差更大。

## 常见误区

- **误区：HF 包含了全部电子交换与相关。** → 正解：HF 只包含由反对称性产生的交换（费米相关），缺少瞬时 Coulomb 相关；相关能是 HF 与精确能量之差。
- **误区：HF 能量可以低于精确能量，所以 HF 不可靠。** → 正解：在 BO 非相对论、固定基组下，HF 是变分上界，能量高于或等于精确值；基组误差、相对论与 BO 误差需分别处理。
- **误区：Koopmans 定理是严格的电离能关系。** → 正解：它假设冻结轨道，忽略轨道弛豫与相关；价层电离能常有数 eV 偏差，虚拟轨道与电子亲和能的对应更不可靠。
- **误区：RHF 能正确描述键解离。** → 正解：RHF 强迫电子成对占据同一空间轨道，解离出离子项，能量错误；需要 UHF、CASSCF 等处理静态相关，并检查自旋污染。
- **误区：UHF 总是比 RHF 更好、更“高精度”。** → 正解：UHF 允许自旋极化，能量更低，但波函数可能是不同自旋态的混合；自旋污染和对称性破缺会使能量、自旋密度与性质失真，必要时应做投影或使用 ROHF/CASSCF。
- **误区：基组足够大时 HF 就是精确解。** → 正解：HF 极限仍只是平均场极限，缺少动态相关；基组增大只消除基组误差，不消除方法误差。

## 自查问题

1. 写出 Slater 行列式与 HF 能量表达式，说明库仑积分、交换积分的来源，以及为什么 $i=j$ 时二者相消。
2. 从变分原理说明 Fock 方程为什么是非线性自洽方程；Brillouin 定理对 CI 与 MP2 的激发结构有什么启示？
3. 比较 RHF、UHF、ROHF 对开壳层与解离体系的适用性；什么是自旋污染，如何检查？
4. 为什么 RHF 的 $\mathrm{H_2}$ 解离能量错误？用共价/离子项解释，并说明 UHF 的改进与代价。
5. HF 的计算量为什么随基函数数目按 $K^4$ 增长？在给定基组内 HF 能量与精确能量是什么关系？

（习题见 `exercises/chemistry/quantum-chemistry.json` 中本节点条目。）
