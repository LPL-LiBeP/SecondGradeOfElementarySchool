---
id: math/lie-groups/lie-algebras
title: 李代数及其理想
subject: math
course: 李群与李代数
courseSlug: lie-groups
order: 2
difficulty: 4
prerequisites: [math/lie-groups/lie-groups]
related: []
tags: [李代数, 李括号, 理想, 可解与半单]
---

# 李代数及其理想

## 定位

李代数把李群的无穷小结构提炼为线性代数：一个有限维向量空间配上反对称、满足 Jacobi 恒等式的双线性括号。本节点建立理想、商、同态、中心、伴随表示这些基本工具，并引入可解、幂零、根基、半单等结构概念与 Engel、Lie、Cartan 三大判据。它们回答本课程的核心问题：一个李代数何时能拆成可解部分与半单部分，以及半单李代数为什么是值得分类的对象。后续的半单分类（Cartan 子代数、根系）与表示论都以此为前提。

## 知识清单

- 李代数的定义（双线性、反对称、Jacobi）与例子：交换、矩阵、Heisenberg、上三角
- 子代数、理想、中心、导代数 $[\mathfrak g,\mathfrak g]$、单李代数
- 商李代数、李代数同态、同构定理
- 伴随表示 $\operatorname{ad}$、内导子；$\ker\operatorname{ad}=Z(\mathfrak g)$
- 表示与模的等价描述
- 导列与降中心列；可解、幂零；可解/幂零的封闭性质
- 根基 $\operatorname{rad}\mathfrak g$、幂零根基、半单、Levi 分解
- Engel 定理与 Lie 定理
- Killing 型与 Cartan 判据

## 核心内容

### 1. 定义与第一批例子

域 $k$ 上（本课程默认 $k=\mathbb R$ 或 $\mathbb C$，特征 $0$）的**李代数**是有限维向量空间 $\mathfrak g$ 配上双线性映射 $[\cdot,\cdot]:\mathfrak g\times\mathfrak g\to\mathfrak g$，满足

1. 反对称：$[X,X]=0$（等价于 $[X,Y]=-[Y,X]$，当 $\operatorname{char}k\ne2$）；
2. Jacobi 恒等式：$[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0$。

注意括号**不要求结合律**；它衡量两个无穷小变换的"交换失败程度"。子代数是对括号封闭的子空间；理想是满足 $[\mathfrak g,\mathfrak I]\subset\mathfrak I$ 的子空间（自动是子代数，因为 $[\mathfrak I,\mathfrak I]\subset[\mathfrak g,\mathfrak I]$）。

例子：

- 交换李代数：$[X,Y]\equiv0$，对应交换李群 $\mathbb R^n$。
- $\mathfrak{gl}(V)=\operatorname{End}V$，$[A,B]=AB-BA$；$\mathfrak{sl}_n=\{A:\operatorname{tr}A=0\}$ 这是理想，因为 $\operatorname{tr}(AB-BA)=0$。
- 严格上三角矩阵 $\mathfrak n_n$ 幂零；上三角矩阵 $\mathfrak b_n$ 可解但不幂零。
- Heisenberg 代数 $\mathfrak h=\operatorname{span}\{x,y,z\}$，$[x,y]=z$，$[x,z]=[y,z]=0$。它的导代数 $\mathfrak h'=\mathbb Rz$ 落在中心里，$\mathfrak h''=0$。
- 对李群 $G$ 有 $\mathfrak g=T_eG$，括号来自左不变向量场；特别地 $\operatorname{Lie}(SU(n))=\mathfrak{su}(n)$。

### 2. 理想、商与同态

理想 $\mathfrak I\triangleleft\mathfrak g$ 的商空间 $\mathfrak g/\mathfrak I$ 继承括号（良定义只需 $[\mathfrak g,\mathfrak I]\subset\mathfrak I$），成为商李代数。李代数同态 $\phi:\mathfrak g\to\mathfrak h$ 是保持括号的线性映射；$\ker\phi$ 理想，$\operatorname{im}\phi$ 子代数。第一同构定理：$\mathfrak g/\ker\phi\cong\operatorname{im}\phi$。

基本理想：中心 $Z(\mathfrak g)=\{X:[X,\mathfrak g]=0\}$；导代数 $\mathfrak g'=[\mathfrak g,\mathfrak g]$（由全体 $[X,Y]$ 张成，是包含一切交换子型元素的最小理想）；$\mathfrak g/\mathfrak g'$ 总是交换的。$\mathfrak g$ 称为**单的**，若 $\dim\mathfrak g>1$ 且只有 $\{0\}$ 与 $\mathfrak g$ 两个理想。$\mathfrak{sl}_n(\mathbb C)$（$n\ge2$）是单李代数。

**伴随映射** $\operatorname{ad}:\mathfrak g\to\mathfrak{gl}(\mathfrak g)$，$\operatorname{ad}_X(Y)=[X,Y]$ 是李代数同态（Jacobi 恒等式正是这一事实），其核为 $Z(\mathfrak g)$。一个子空间 $\mathfrak I\subset\mathfrak g$ 是理想当且仅当它在所有 $\operatorname{ad}_X$ 下不变；这把"理想"翻译成"伴随表示的不变子空间"。

### 3. 表示与模

**表示**是李代数同态 $\rho:\mathfrak g\to\mathfrak{gl}(V)$；等价地，$V$ 是 $\mathfrak g$-模，作用 $X\cdot v=\rho(X)v$ 满足
$$X\cdot(Y\cdot v)-Y\cdot(X\cdot v)=[X,Y]\cdot v.$$
同态/子模/不可约/单表示按通常方式定义。最重要的例子是伴随表示 $V=\mathfrak g$，$\rho=\operatorname{ad}$。对半单李代数，伴随表示忠实（因中心为 $0$），而 $\mathfrak g$ 的伴随子模恰好是理想，因此"半单"等价于"伴随表示完全可约且无零维以外的平凡成分"。模语言在后面构造最高权模、Verma 模时会反复使用。

### 4. 可解、幂零与根基

定义**导列** $\mathfrak g^{(0)}=\mathfrak g$，$\mathfrak g^{(k+1)}=[\mathfrak g^{(k)},\mathfrak g^{(k)}]$；若某个 $\mathfrak g^{(k)}=0$，称 $\mathfrak g$ **可解**。定义**降中心列** $\mathfrak g_0=\mathfrak g$，$\mathfrak g_{k+1}=[\mathfrak g,\mathfrak g_k]$；若某个 $\mathfrak g_k=0$，称 $\mathfrak g$ **幂零**。幂零必然可解（$\mathfrak g^{(k)}\subset\mathfrak g_k$），反之不然：$\mathfrak b_n$ 可解但 $\mathfrak b_n$ 的降中心列停在 $\mathfrak n_n\ne0$。

封闭性质：子代数与同态像保持可解、幂零；可解/幂零代数的扩张未必保持（$\mathfrak b_2$ 是交换代数对交换代数的扩张但不幂零）。

**根基** $\operatorname{rad}\mathfrak g$ 是最大可解理想。它存在：两个可解理想之和仍可解，有限维下取和到最大即可；$\mathfrak g/\operatorname{rad}\mathfrak g$ 是半单的。称 $\mathfrak g$ **半单**，若 $\operatorname{rad}\mathfrak g=0$；在特征 $0$ 下等价于"没有非零可解理想"，也等价于"没有非零交换理想"。最大幂零理想称为幂零根基 $\mathfrak n$ 或 $\operatorname{nil}\mathfrak g$。**Levi 分解**（Levi–Mal'cev 定理，特征 $0$）：$\mathfrak g=\mathfrak s\ltimes\operatorname{rad}\mathfrak g$，$\mathfrak s$ 半单（Levi 因子），$\operatorname{rad}\mathfrak g$ 可解；它不一定与根基交换。半单代数结构上分解为单理想直和 $\mathfrak g=\mathfrak g_1\oplus\cdots\oplus\mathfrak g_r$，且 $\mathfrak g=[\mathfrak g,\mathfrak g]$。

### 5. Engel 定理与 Lie 定理

**Engel 定理**：若每个 $\operatorname{ad}_X$ 都是幂零线性变换，则 $\mathfrak g$ 幂零。等价陈述：若有限维 $\mathfrak g$ 有一个由幂零矩阵组成的忠实表示，则 $\mathfrak g$ 幂零。它的证明主线是"找一个被全体 $\operatorname{ad}$ 杀掉的非零向量"，对 $\mathfrak g/Z(\mathfrak g)$ 归纳。

**Lie 定理**：设 $k$ 代数闭、特征 $0$，$\mathfrak g$ 可解，$\rho:\mathfrak g\to\mathfrak{gl}(V)$ 有限维表示，则 $V$ 有公共特征向量；等价地，$\rho(\mathfrak g)$ 可同时上三角化。于是可解李代数的每个有限维不可约表示都是一维的，且 $\mathfrak g$ 存在理想链 $0=\mathfrak g_0\subset\mathfrak g_1\subset\cdots\subset\mathfrak g_n=\mathfrak g$ 使 $\dim\mathfrak g_i/\mathfrak g_{i-1}=1$。推论：$\mathfrak g$ 可解当且仅当 $\mathfrak g'$ 幂零（特征 $0$）。特征 $p$ 时 Lie 定理不成立。

### 6. Killing 型与 Cartan 判据

在有限维 $\mathfrak g$ 上定义对称双线性型
$$K(X,Y)=\operatorname{tr}(\operatorname{ad}_X\circ\operatorname{ad}_Y),$$
称为 **Killing 型**。它是伴随不变的：$K([X,Y],Z)=K(X,[Y,Z])$。

**Cartan 判据**（特征 $0$）：$\mathfrak g$ 半单当且仅当 $K$ 非退化。更一般地，$\mathfrak g$ 可解当且仅当 $K(\mathfrak g,\mathfrak g')=0$。标准证明分两步：若 $\mathfrak g$ 有非零交换理想 $\mathfrak a$，取 $X\in\mathfrak g$、$Y\in\mathfrak a$，则 $\operatorname{ad}_X\circ\operatorname{ad}_Y$ 的像落在 $\mathfrak a$ 中且在 $\mathfrak a$ 上为零，故迹为零，于是 $K(\mathfrak g,\mathfrak a)=0$，$K$ 退化；反过来，$K$ 的根 $\operatorname{rad}K=\{X:K(X,\mathfrak g)=0\}$ 是理想，且由可解判据（$K(\mathfrak g,\mathfrak g')=0$）可知它是可解理想。特征 $0$ 下非零可解理想必含非零交换理想（导列最后非零项），因此 $K$ 退化等价于存在非零交换理想，也等价于 $\mathfrak g$ 不半单。

对矩阵李代数：$K(X,Y)=2n\operatorname{tr}(XY)-2\operatorname{tr}X\,\operatorname{tr}Y$（$\mathfrak{gl}_n$），特别地 $K(X,Y)=2n\operatorname{tr}(XY)$（$\mathfrak{sl}_n$）。在 $\mathfrak{sl}_n$ 上若 $K(X,Y)=0$ 对所有 $Y$ 成立，则 $X$ 是数量矩阵，又 $\operatorname{tr}X=0$，故 $X=0$；这直接验证了 $\mathfrak{sl}_n$ 半单。

## 关键推导与直觉

### 为什么 Jacobi 恒等式与伴随同态是一回事

$\operatorname{ad}_X$ 是导子：$\operatorname{ad}_X[Y,Z]=[\operatorname{ad}_XY,Z]+[Y,\operatorname{ad}_XZ]$，这正是 Jacobi 恒等式的变形。于是 $X\mapsto\operatorname{ad}_X$ 保持括号等价于
$$[\operatorname{ad}_X,\operatorname{ad}_Y]Z=\operatorname{ad}_{[X,Y]}Z\quad\Longleftrightarrow\quad [X,[Y,Z]]-[Y,[X,Z]]=[[X,Y],Z],$$
再次展开即 Jacobi。这解释了为什么括号必须反对称且满足 Jacobi：它们正是"矩阵交换子的抽象公理"，保证每个 $X$ 给出一个导子，且全体内导子构成李代数。

### 为什么"半单"可以用 Killing 型非退化来检验

若 $\mathfrak g$ 可解，由 Lie 定理可把 $\operatorname{ad}(\mathfrak g)$ 同时上三角化，此时 $\operatorname{ad}(\mathfrak g')$ 落在严格上三角部分，因而对 $Z\in\mathfrak g'$ 都有 $\operatorname{ad}_Z$ 幂零；对任意 $X$，$\operatorname{ad}_X\circ\operatorname{ad}_Z$ 的迹为零，故 $K(\mathfrak g,\mathfrak g')=0$。反过来，若 $K(\mathfrak g,\mathfrak g')=0$，可先对 $\mathfrak g'$ 用"迹为零"的条件证明 $\mathfrak g'$ 幂零，于是 $\mathfrak g$ 可解，这就是 Cartan 可解判据。把它用于半单性：$K$ 的根 $\operatorname{rad}K=\{X:K(X,\mathfrak g)=0\}$ 是理想，且 $K(\operatorname{rad}K,(\operatorname{rad}K)')\subset K(\operatorname{rad}K,\mathfrak g)=0$，由可解判据 $\operatorname{rad}K$ 可解；当 $\mathfrak g$ 半单时它只能是零。反过来若 $K$ 非退化而 $\mathfrak g$ 有非零根基，根基的最后一个非零导项是非零交换理想 $\mathfrak a$，而 $\operatorname{ad}_X\circ\operatorname{ad}_Y$（$Y\in\mathfrak a$）的像落在 $\mathfrak a$ 中且在 $\mathfrak a$ 上为零，迹为零，于是 $\mathfrak a\subset\operatorname{rad}K=0$，矛盾。几何直觉是：Killing 型是 $\operatorname{Ad}(G)$ 不变的对称型；它的退化方向恰好对应"可以被同时三角化的可解部分"，故非退化正是半单性的无穷小判别法。注意 $K$ 限制到一般子代数上未必非退化。

### 导列与降中心列的差别

导列每一步取 $\mathfrak g^{(k)}$ 与自身的交换子，刻画"第几层还非交换"；降中心列每一步与整个 $\mathfrak g$ 交换，刻画"离中心多远"。可解只要求导列最终消失，幂零要求降中心列最终消失。$\mathfrak b_2$ 中 $E_{12}$ 不断与整个 $\mathfrak b_2$ 交换仍非零（$[E_{11},E_{12}]=E_{12}$），所以不幂零；但 $[\mathfrak b_2,\mathfrak b_2]=\mathbb RE_{12}$ 交换，所以可解。

## 常见误区

- 误区：李括号满足结合律，或 $[X,[Y,Z]]=[[X,Y],Z]$。 → 正解：一般不满足；替代物是 Jacobi 恒等式，它保证 $X\mapsto\operatorname{ad}_X$ 是李代数同态。$\mathfrak{gl}_n$ 中直接验算即知结合律失败。
- 误区：$\mathfrak g$ 交换当且仅当它是某个变换群的中心。 → 正解：交换李代数的结构很简单，但"交换"与"是中心"是两回事；$\mathbb R$ 是交换李代数，作为 $SL_2$ 的某个子代数并不落在中心。此外交换李代数可以是 $GL_n$ 中交换子群（如对角群）的李代数，对角群并不全在中心。
- 误区：幂零李代数就是由幂零矩阵组成的李代数。 → 正解：Engel 定理说二者等价（有忠实幂零矩阵表示时），但单个矩阵的"幂零"与"全体 $\operatorname{ad}_X$ 幂零"是不同层次；$\mathfrak{sl}_2$ 中 $E$ 幂零，但 $\mathfrak{sl}_2$ 不幂零，因为 $\operatorname{ad}_E$ 不幂零。
- 误区：可解代数的扩张仍可解、幂零代数的扩张仍幂零。 → 正解：可解对扩张封闭（$\mathfrak g/\mathfrak I$ 与 $\mathfrak I$ 可解推出 $\mathfrak g$ 可解），幂零对扩张**不**封闭：$\mathfrak b_2$ 是 $\mathfrak n_2$ 对一维交换代数的扩张，但 $\mathfrak b_2$ 不幂零。
- 误区：$K$ 非退化李代数必半单对任意域成立。 → 正解：Cartan 判据在特征 $0$ 下成立；正特征下 $K$ 非退化与半单不等价（Cartan 判据失效）。本课程默认特征 $0$。
- 误区：半单李代数的理想一定半单，所以任何子代数都半单。 → 正解：半单李代数的理想确实半单（且是直和因子），但其子代数可以可解，例如 $\mathfrak{sl}_2$ 中的 $\mathbb RE$ 或 $\mathfrak b_2$；非退化 Killing 型限制到子代数上也可能退化。
- 误区：$\mathfrak g'=\mathfrak g$ 就等于半单。 → 正解：这是"完美"（perfect）李代数；半单必然完美，但完美不一定半单。例如 $\mathfrak g=\mathfrak{sl}_2(\mathbb C)\ltimes V$（$V=\mathbb C^2$ 为标准表示，看作交换理想），$[V,\mathfrak g]=V$，故 $\mathfrak g'=\mathfrak g$，但 $V$ 是非零交换理想，所以 $\mathfrak g$ 不半单。半单需要根基为零。

## 自查问题

1. 写出李代数定义，验证 $\mathfrak{sl}_n$ 与 Heisenberg 代数都是李代数，并分别求导代数、中心与是否可解、是否幂零。
2. 说明理想与"伴随不变子空间"的对应，并证明 $\mathfrak g\to\mathfrak g/\mathfrak I$ 的商括号良定义。
3. 为什么可解代数的有限维不可约表示一定一维？需要用 Lie 定理的什么前提？
4. 证明幂零一定可解，并举出"可解但不幂零"的李代数例子；说明为什么可解性的"扩张封闭"不适用于幂零性。
5. 用 Killing 型直接证明 $\mathfrak{sl}_2(\mathbb C)$ 是半单的；并说明为什么 $\mathfrak b_2$ 不半单。

（答案与解析见对应习题：`math/lie-groups/lie-algebras#1` 等。）
