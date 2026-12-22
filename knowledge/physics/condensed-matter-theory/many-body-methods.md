---
id: physics/condensed-matter-theory/many-body-methods
title: 多体理论与方法
subject: physics
course: 凝聚态理论
courseSlug: condensed-matter-theory
order: 6
difficulty: 5
prerequisites: [physics/condensed-matter-theory/electron-gas]
related: []
tags: [多体理论, Green函数, 微扰论, 有效场论]
---

# 多体理论与方法

## 定位

凝聚态体系含 $10^{23}$ 量级的相互作用粒子，直接求解多体波函数不可行。多体理论选取低能有效自由度（准粒子、序参量、集体模），用 Green 函数和响应函数编码关联，再通过受控近似计算可观测量的关联。本节点统一前面用到的二次量子化、Wick 定理、Dyson 方程、路径积分、有限温形式和数值方法，并说明每种方法的适用域与失效方式。

## 知识清单

- 二次量子化、场算符、二次型与四费米子相互作用
- Green 函数、谱函数、Lehmann 表示、求和规则与线性响应
- Matsubara 虚时/频率、解析延拓
- Wick 定理、Feynman 图、Dyson 方程、自能、骨架展开
- Luttinger–Ward 泛函、Baym–Kadanoff 守恒近似、Ward 恒等式
- Hartree–Fock、RPA、GW、Hedin 方程与顶点修正
- 路径积分、Hubbard–Stratonovich 分解、鞍点与高斯涨落
- 有效场论、Landau 费米液体、Luttinger 定理与一维 Luttinger 液体
- 量子蒙特卡洛与符号问题、DMRG/MPS/PEPS、VMC
- 重正化群、Wilson–Fisher、Hertz–Millis 与量子临界
- DMFT、团簇扩展、DFT+DMFT、DFT 的 KS 能隙问题

## 核心内容

### 1 二次量子化、Green 函数与谱

以格点 Hubbard 模型为例：
$$
H=-t\sum_{\langle ij\rangle,\sigma}(c_{i\sigma}^\dagger c_{j\sigma}+\text{h.c.})
+U\sum_i n_{i\uparrow}n_{i\downarrow}
-\mu\sum_{i,\sigma}n_{i\sigma},
$$
其中 $\{c_{i\sigma},c_{j\sigma'}^\dagger\}=\delta_{ij}\delta_{\sigma\sigma'}$，$n=c^\dagger c$。无相互作用时，二次型可精确对角化为 $H_0=\sum_{\mathbf k\sigma}\xi_{\mathbf k}c_{\mathbf k\sigma}^\dagger c_{\mathbf k\sigma}$；相互作用是四次项，会把不同粒子数的组态混合起来，一般不能只保留单个 Slater 行列式。二次量子化自动包含了费米统计和粒子数可变性。

单粒子 Green 函数定义为
$$
G_{\alpha\beta}(\mathbf r,\tau;\mathbf r',\tau')
=-\left\langle T_\tau\,\psi_\alpha(\mathbf r,\tau)\psi_\beta^\dagger(\mathbf r',\tau')\right\rangle .
$$
平移不变时变换到 $(\mathbf k,i\omega_n)$；推迟 Green 函数满足
$$
G^R_{\mathbf k}(\omega)
=\frac{1}{\omega-\xi_{\mathbf k}-\Sigma^R(\mathbf k,\omega)}.
$$
谱函数采用约定 $A(\mathbf k,\omega)=-2\,\operatorname{Im}G^R(\mathbf k,\omega)\ge0$，且 $\int d\omega\,A/(2\pi)=1$；无相互作用时 $A=2\pi\delta(\omega-\xi_k)$。有相互作用时，
$$
A(\mathbf k,\omega)\simeq2\pi Z_{\mathbf k}\delta(\omega-\varepsilon_{\mathbf k})+A_{\rm inc},
\qquad
Z=\left[1-\left.\partial_\omega\operatorname{Re}\Sigma^R\right|_{\varepsilon_{\mathbf k}}\right]^{-1}\le1.
$$
$Z$ 是准粒子残余权重；$1-Z$ 的谱权重进入非相干背景。$G^R$ 的极点实部给准粒子色散、虚部给衰减率。线性响应由 Kubo 公式把输运系数写成关联函数的积分；$\chi''$ 与耗散由涨落–耗散定理联系，$f$-sum 等求和规则来自守恒律与对易子，是检验近似的约束。

### 2 Wick 定理、Feynman 图与 Dyson 方程

Wick 定理只对二次型（高斯）作用量精确成立：任意场算符时序乘积等于所有两两收缩之和，费米子置换带负号。对相互作用系统，展开 $e^{-S_{\rm int}}$ 后逐项对高斯积分求期望，即可把微扰项画成 Feynman 图：传播子对应 $G_0$，四费米相互作用对应四点顶点，内线动量和频率积分，并乘对称因子和符号。该展开对 $T=0$ 和 $T>0$ 都可进行；对超导可在 Nambu 空间同时包含正常与反常 Green 函数。

全部连通图按自能重求和给出 Dyson 方程：
$$
G=G_0+G_0\Sigma G
\quad\Longleftrightarrow\quad
G^{-1}=G_0^{-1}-\Sigma.
$$
$\Sigma$ 是单粒子不可约（1PI）自能。由某个 Luttinger–Ward 泛函 $\Phi[G]$ 定义
$$
\Sigma=\frac{\delta\Phi[G]}{\delta G},
\qquad
\Omega=\Phi-\operatorname{Tr}(G_0^{-1}G)+\operatorname{Tr}\ln(-G),
$$
对该泛函取驻值得自洽 Dyson 方程。Baym–Kadanoff 说明：从同一 $\Phi$ 泛函出发生成的近似自洽满足粒子数、动量、能量守恒和相应 Ward 恒等式；但守恒并不保证精确，错误的截断仍可能给错临界指数和激发谱。

常见近似：

- **Hartree–Fock**：保留直接 Hartree 项与交换 Fock 项，对均匀电子气给出负的交换能；它不含动态屏蔽和相关能。对 Mott 问题，HF 的能隙常来自长程序/交换劈裂且过大，并非正确的 Mott 关联能隙。
- **RPA**：无限重复粒子–空穴气泡图，$\chi=\chi_0/(1-v_q\chi_0)$（符号约定略），给出屏蔽、等离激元、电荷/自旋密度波；它是弱耦合长波极限的可控理论，但在强关联和近磁性失稳处不够。
- **GW**：在 Hedin 方程中取三点顶点近似为裸顶点 $\Gamma\simeq1$，有 $\Sigma=iGW$，$W$ 为屏蔽库仑作用。它对许多 $sp$ 金属/半导体的准粒子能带描述较好，但 G$_0$W$_0$ 依赖起点，强关联和多体激子效应需顶点修正；光学带隙还需 BSE 处理激子。



### 3 路径积分、Hubbard–Stratonovich 与有效场论

费米子路径积分用 Grassmann 相干态：
$$
Z=\int\mathcal D[\bar\psi,\psi]\,e^{-S[\bar\psi,\psi]},
\qquad
S=\int_0^\beta d\tau\left[
\sum_i\bar\psi_i(\partial_\tau-\mu)\psi_i
+\sum_{\langle ij\rangle}t_{ij}\bar\psi_i\psi_j
+U\sum_i\bar n_{i\uparrow}\bar n_{i\downarrow}
\right].
$$
对四次项可引入 Hubbard–Stratonovich 辅助场（电荷、自旋或配对通道）线性化。辅助场的鞍点给 Hartree–Fock、BCS 或 Stoner 平均场；零阶高斯涨落对应 RPA；进一步可做大 $N$ 展开或团簇展开。鞍点只是近似：Mott 绝缘体的很多关键物理来自强动力学涨落，单一鞍点不能可靠抓住；对吸引配对体系，超导鞍点则会给出 BCS 解。

**有效场论（EFT）**：只关心远低于高能标度 $\Lambda$ 的物理时，写下满足对称性的低能场与算符，并按 $q/\Lambda$、$\omega/\Lambda$ 展开。Landau 费米液体的低能作用量可写为
$$
S=\int dt\,d^dx\left[\psi^\dagger\left(i\partial_t+\mu+\frac{\nabla^2}{2m}\right)\psi
+\sum_{\text{channels}}g_\alpha(\psi^\dagger\psi)^2+\cdots\right],
$$
四费米项按同向、反向自旋及动量转移分类。Fermi 面附近的 Pauli 阻塞限制末态相空间：对 $d>1$，散射率 $\tau^{-1}\propto\omega^2$（二维可带对数修正），低能时 $\tau^{-1}\ll\omega$，准粒子衰减远慢于能量。有限 $Z$ 和 Landau 参数 $F_l^{s/a}$ 编码这些边际相互作用；Fermi 液体给出 $C_V\propto T$、常数 Pauli 磁化率与 $\omega^2$ 寿命。Luttinger 定理在 Fermi 液体假设下把费米面体积与密度联系：
$$
n=2\int_{\text{occupied}}\frac{d^d k}{(2\pi)^d},
$$
即每自旋费米面所围动量体积由密度决定；Mott 绝缘体没有 Fermi 面，前提不成立。该定理是多体守恒与拓扑性的结果，并非微扰展开。

一维的 Fermi 面退化为 $\pm k_F$ 两点，低能粒子–空穴激发集中在 $q\approx0$ 与 $2k_F$，相互作用不被相空间压低而全是边际的。玻色化把低能理论改写为自旋和电荷两个玻色场，得到 **Luttinger 液体**：自旋–电荷分离，单粒子 Green 函数按幂律衰减，谱函数没有准粒子 $\delta$ 峰。自旋 $S=1/2$ Heisenberg 链的 spinon 连续谱就是这一行为的磁学版本。

### 4 有限温、Matsubara 与量子蒙特卡洛

有限温欧几里得路径积分中虚时紧致化为 $0\le\tau\le\beta=1/T$，费米子反周期、玻色子周期。傅里叶变换后， Matsubara 频率为
$$
\omega_n=\frac{(2n+1)\pi}{\beta}\quad(\text{费米子}),\qquad
\nu_n=\frac{2n\pi}{\beta}\quad(\text{玻色子}),\qquad
k_B=\hbar=1.
$$
$G(i\omega_n)$ 的松原函数没有直接的物理谱；需解析延拓 $i\omega_n\to\omega+i0^+$ 才能得到 $A(\omega)$。数值上这是不适定反问题，通常需最大熵等方法，且噪声会被放大；因此 QMC 动力学谱比静态热力学量难算得多。

对相互作用做 Hubbard–Stratonovich 后，费米子积分给出 $\det(\partial_\tau-H_0-V_{\rm aux})$，辅助场用 Monte Carlo 采样。**费米子符号问题**：行列式一般为复或带负号，按 $|\det|$ 采样时符号平均导致信噪比指数衰减。特殊对称性可使之无符号或减轻，例如半填充、粒子–空穴对称的某些 Hubbard 模型，无阻挫的某些量子自旋模型，以及特定的吸引配对情形；是否无符号取决于模型、格点、费米子味数与测量通道，不能外推。无符号问题的 QMC 可作为严格基准（误差只来自统计、离散化和有限尺寸），但多数强关联费米子模型在低温/热力学极限无法用普通 QMC 可靠计算。辅助场 QMC 常需固定节点或相位约束，系统误差需独立评估。

### 5 强关联数值、嵌入方法与 DFT

**动力学平均场理论（DMFT）** 在 $d\to\infty$（跳跃 $t$ 按适当配位数缩放）时为精确：非局域自能图被 $1/z$ 抑制，单粒子自能只有频率依赖，
$$
\Sigma(\mathbf k,i\omega_n)\to\Sigma(i\omega_n),\qquad
G_{\rm loc}(i\omega_n)=\frac1{N_k}\sum_{\mathbf k}
\frac1{i\omega_n-\epsilon_{\mathbf k}-\Sigma(i\omega_n)}.
$$
晶格问题等价于单个 Anderson 杂质在自洽浴中，浴函数由 $G_{\rm imp}=G_{\rm loc}$ 更新。杂质可用 NRG、CT-INT、CT-HYB 等求解。DMFT 保留全频率自能，能描述局域动力学关联、Mott 转变、准粒子权重演化和局域磁矩；它不是“静态平均场”。局限是忽略空间涨落：单格点 DMFT 不能描述 d-wave 配对、SDW 的有序动量结构、向列序和量子临界等非局域关联。团簇 DMFT/DCA、D$\Gamma$A、对偶费米子可恢复部分非局域图，代价很高。DFT+DMFT 将第一性原理能带作为 $G_0$ 并对强关联 $d/f$ 轨道做 DMFT 修正，必须处理双计数、赝势、基组和杂质求解器误差。

**张量网络与 DMRG**：一维有能隙基态的纠缠面积律使矩阵乘积态（MPS）可用有限键维 $\chi$ 高效表示；DMRG 变分优化 MPS，可得到一维能隙/临界系统的基态、低激发和动力学。VMC 用 Jastrow/Gutzwiller/神经量子态等变分波函数估计能量。二维 PEPS 的收缩代价随宽度指数增长，精度受限于可承担的 $\chi$；二维 DMRG 对有限宽条带很有用，但不能以“张量网络”宣称任意二维强关联都可高效精确求解。

**密度泛函理论（DFT）** 以基态密度为基本变量；Hohenberg–Kohn/Levy 的约束搜索论证了精确泛函的存在，Kohn–Sham 构造把问题化为无相互作用辅助粒子。实际使用 LDA/GGA/杂化等近似交换相关泛函；Kohn–Sham 能隙不是准粒子或光学带隙（带隙问题），强关联 $d/f$ 体系常需 DFT+$U$、杂化泛函或 DFT+DMFT。DFT 是基态密度方法，准粒子谱需 GW 等方法，光学响应需 BSE/TDDFT 等后续处理，不能把 KS 能级当作精确多体谱。

### 6 重正化群：低能有效理论的普适性

Wilson RG 把高能/短程自由度逐层积分掉，并对动量、场和作用量做重标度，得到只含低能模的有效作用量。耦合常数随能标跑动；固定点处耦合停止跑动，偏离固定点的算符分为相关、边际和无关。临界现象只由少数相关/边际算符控制，因此不同微观模型可以有相同普适类和标度指数。Wilson–Fisher 固定点修正了 $\phi^4$ 理论的 Gaussian 平均场行为，给出三维 Ising 的标度指数；$\epsilon=4-d$ 展开是其定量计算途径之一。

金属中的 Hertz–Millis 理论把序参量耦合到电子–空穴连续谱，积分电子后得到带 Landau 阻尼的序参量作用量，从而讨论量子临界标度；但 $d+z$ 低于相应上临界维数时，非平庸固定点、非费米液体和非常规标度需更细致分析，实际量子临界可能出现局域临界、向列与其他退化，属于开放领域。对 Fermi 液体，四费米相互作用在树级是边际的，但相空间使散射率 $\omega^2$ 压制，准粒子仍是稳定不动点；一维边际相互作用必须重求和为 Luttinger 液体。近藤问题的 RG 流从弱耦合自由磁矩流向强耦合屏蔽形成的费米液体，NRG 是其实空间离散化数值实现。EFT 和 RG 不只是“扔掉高能”，而是识别低能相关自由度、组织展开并控制误差的框架。

## 关键推导与直觉

**（1）Dyson 方程与 1PI 自能。** 两点函数可展开为所有连通图 $G=G_0+$ 修正。按“最后一条可切断的内线”分解，单粒子不可约部分记为 $\Sigma$。把外线修正重新求和得
$$
G=G_0+G_0\Sigma G+\cdots
\quad\Longrightarrow\quad
G^{-1}=G_0^{-1}-\Sigma.
$$
关键在于 $\Sigma$ 不含外线自能插入，否则重复计数；骨架展开用完整 $G$ 作内线而不重复计算外线修正。由 $\Phi[G]$ 取 $\delta\Phi/\delta G$ 会自动得到正确的拓扑组合，这是 Luttinger–Ward 构造和 Baym–Kadanoff 守恒近似的基础。直觉：相互作用不是一次加完，而是被无限次不可约自能插入所重整化。

**（2）费米液体为何稳定，一维为何不同。** 在 $d>1$ 的 Fermi 面上，能量–动量守恒与 Pauli 阻塞限制粒子–空穴末态相空间，使准粒子散射率 $\tau^{-1}\propto\omega^2$。因此 $\omega\to0$ 时 $\tau^{-1}\ll\omega$，极点尖锐，$Z$ 有限；低 $T$ 只热激发 $|\omega|\lesssim T$ 的准粒子，故 $C_V\propto T$、Pauli 磁化率近常数。$d=1$ 的 Fermi “面”只有 $\pm k_F$ 两点，小动量转移和 $2k_F$ 散射占据整个低能区，边际相互作用不能被相空间压低，顶点与集体涨落必须重求和；结果是自旋–电荷分离的 Luttinger 液体，单粒子谱无准粒子峰。

**（3）无限维下 DMFT 为何精确。** 当 $d\to\infty$ 且跳跃按配位数缩放以保持有限带宽时，连接不同格点的自能图至少被 $1/z$ 压低，故 $\Sigma_{ij}\to\delta_{ij}\Sigma(i\omega)$。于是格点对角 Green 函数
$$
G_{\rm loc}(i\omega_n)=\frac1{N_k}\sum_{\mathbf k}\frac1{i\omega_n-\epsilon_{\mathbf k}-\Sigma(i\omega_n)}
$$
只由局域自能决定，晶格问题映射为单杂质 Anderson 模型加自洽条件 $G_{\rm imp}=G_{\rm loc}$。$G_0^{-1}=G_{\rm imp}^{-1}+\Sigma$ 决定杂质浴。DMFT 的“平均场”体现在空间上是局域的，但保留了完整的频率依赖。

## 常见误区

- 误区：Wick 定理对任意相互作用系统都精确成立。 → 正解：它只对高斯作用量精确；相互作用时须展开 $e^{-S_{\rm int}}$ 后逐项求高斯平均，级数可能是渐近或发散的。
- 误区：Hartree–Fock 包含全部交换，因而是 Mott 绝缘体的正确平均场。 → 正解：HF 只含静态 Hartree/Fock 项，没有动态屏蔽与相关；它的能隙常来自长程序/交换劈裂且过大，不能等同于 Mott 关联能隙。
- 误区：GW 是精确准粒子理论，GW 带隙等于光学带隙。 → 正解：GW 忽略或近似三点顶点，结果依赖起点与自洽方式；光学带隙还含电子–空穴激子效应，需 BSE。
- 误区：DMFT 是忽略时间的静态平均场。 → 正解：DMFT 保留全频率自能，是动力学平均场；但它只在 $d\to\infty$（适当标度）严格，且单格点版本漏掉非局域关联。
- 误区：QMC 符号问题只是数值技巧，可以随意解决所有费米子模型。 → 正解：一般费米子符号问题导致信噪比指数下降，是根本障碍；无符号模型的结论不能未经论证外推。

## 自查问题

1. 写出单粒子 Green 函数和谱函数，说明 $Z$、$A$ 的归一化与 ARPES 的关系；为什么准粒子峰宽度给出寿命？
2. 由 Wick 定理画出 Hartree、Fock、RPA 与 GW 的代表图；Dyson 方程中自能为何必须取 1PI？$\Phi$ 泛函与守恒近似有何关系？
3. 路径积分中的 Hubbard–Stratonovich 分解如何导出平均场和 RPA？为什么 Mott 物理不能只由一个鞍点抓住？EFT 如何论证 Fermi 液体的 $\omega^2$ 寿命与 Luttinger 定理？一维为何不同？
4. 写出松原频率与解析延拓；说明 QMC 符号问题的来源、无符号的可能条件，以及 DMRG/MPS 的纠缠依据和局限。
5. DMFT 的局域自能近似、自洽条件和杂质模型是什么？它的成功与遗漏分别是什么？RG 中相关/边际/无关算符、Wilson–Fisher 与 Hertz–Millis 各说明什么？

（答案与解析见 `physics/condensed-matter-theory/many-body-methods#1` 至 `#5`。）
