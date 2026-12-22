---
id: math/lie-groups/root-systems
title: 根系与 Cartan 子代数
subject: math
course: 李群与李代数
courseSlug: lie-groups
order: 5
difficulty: 5
prerequisites: [math/lie-groups/representation-basics]
related: []
tags: [根空间分解, Cartan子代数, 根系, Weyl群]
---

# 根系与 Cartan 子代数

## 定位

前面用"最高权"讨论表示时，权是作用在 Cartan 子代数上的线性泛函；本节点解释这些线性泛函从哪里来、满足什么公理。对复半单李代数，取极大的交换半单元子代数（Cartan 子代数）$\mathfrak h$，使 $\mathfrak g$ 按 $\mathfrak h$ 的特征值分解；非零特征值组成一个有限反射群作用的向量组，即根系 $\Phi$。根系把 $\mathfrak g$ 的全部结构压缩成一张有限组合数据（Cartan 矩阵或 Dynkin 图），从而实现半单李代数的完全分类。它是前一节最高权理论的地基，也是紧李群理论中极大环面、Weyl 群与 Weyl 特征公式的直接来源。

## 知识清单

- Cartan 子代数的定义、共轭性与秩；$\mathfrak g$ 关于 $\mathfrak h$ 的根空间分解
- 根、根空间 $\mathfrak g_\alpha$、根的重数；$[\mathfrak g_\alpha,\mathfrak g_\beta]\subset\mathfrak g_{\alpha+\beta}$
- Killing 型在 $\mathfrak h$ 上的限制与根的配对；Coroot $\alpha^\vee$、$\mathfrak{sl}_2$ 三元组
- 根系公理：反射保持、整性条件、根串引理
- 正根、单根、根的高度、根格 $Q$、权格 $P$、基本权 $\omega_i$、Weyl 向量 $\rho$
- Weyl 群、Weyl 群在根上的作用、Weyl 腔、$\mathfrak{sl}_n$ 的 Weyl 群为 $S_n$
- Cartan 矩阵、Dynkin 图；对称可对称化、有限型分类 $A_n,B_n,C_n,D_n,E_6,E_7,E_8,F_4,G_2$
- Serre 关系与"Cartan 矩阵唯一决定复半单李代数"；$\mathfrak{sl}_n$、$\mathfrak{so}_{2n+1}$、$\mathfrak{sp}_{2n}$、$\mathfrak{so}_{2n}$ 的根系
- $\mathfrak g\cong\mathfrak n_-\oplus\mathfrak h\oplus\mathfrak n_+$ 与 Borel 子代数
- 最高权与整性：$\lambda$ 在权格 $P$ 中、dominant 条件 $\langle\lambda,\alpha_i^\vee\rangle\ge0$；$\rho=\frac12\sum_{\alpha>0}\alpha$ 满足 $\langle\rho,\alpha_i^\vee\rangle=1$

## 核心内容

### 1. Cartan 子代数与根空间分解

设 $\mathfrak g$ 是复半单李代数。**Cartan 子代数** $\mathfrak h$ 是极大交换子代数，且其每个元素在 $\operatorname{ad}$ 下都是半单的（$\operatorname{ad}_H$ 可对角化）；等价地，$\mathfrak h$ 是极大交换的"对角"子代数。对复半单 $\mathfrak g$，任意两个 Cartan 子代数在 $\operatorname{Int}(\mathfrak g)$（由 $e^{\operatorname{ad}X}$ 生成的内自同构群）下共轭，其维数 $\ell$ 称为 $\mathfrak g$ 的**秩**。

因为 $\mathfrak h$ 是交换的，$\{\operatorname{ad}_H:H\in\mathfrak h\}$ 可同时对角化，于是
$$\mathfrak g=\mathfrak h\oplus\bigoplus_{\alpha\in\Phi}\mathfrak g_\alpha,\qquad \mathfrak g_\alpha=\{X\in\mathfrak g:[H,X]=\alpha(H)X\ \forall H\in\mathfrak h\}.$$
$\Phi\subset\mathfrak h^*\setminus\{0\}$ 称为**根系**（root system），其元素称为根；$\mathfrak g_\alpha\ne0$ 的维数称为根的重数。对复半单李代数，每个根空间 $\mathfrak g_\alpha$ 都是一维的。零权空间是 $\mathfrak g_0=C_{\mathfrak g}(\mathfrak h)=\mathfrak h$（Cartan 自正规化）。

Killing 型 $K$ 在 $\mathfrak g$ 上非退化、在 $\mathfrak h$ 上非退化，并且 $\mathfrak h$ 与 $K$ 正交于每个根空间。因此对 $\alpha\in\mathfrak h^*$ 有唯一的 $H_\alpha\in\mathfrak h$ 使 $K(H,H_\alpha)=\alpha(H)$；对每个根 $\alpha$ 可以选 $e_\alpha\in\mathfrak g_\alpha$、$f_\alpha\in\mathfrak g_{-\alpha}$ 使
$$h_\alpha=[e_\alpha,f_\alpha]\in\mathfrak h,\qquad \alpha(h_\alpha)=2,\qquad [h_\alpha,e_\alpha]=2e_\alpha,\ [h_\alpha,f_\alpha]=-2f_\alpha.$$
于是 $\{e_\alpha,f_\alpha,h_\alpha\}\cong\mathfrak{sl}_2$。称 $\alpha^\vee:=2H_\alpha/K(H_\alpha,H_\alpha)\in\mathfrak h$ 为**余根**（coroot）；若在 $\mathfrak h^*$ 上记内积 $\langle\alpha,\beta\rangle:=K(H_\alpha,H_\beta)$，则 $\alpha^\vee$ 也记作 $2\alpha/\langle\alpha,\alpha\rangle$，并满足 $\langle\beta,\alpha^\vee\rangle=\beta(\alpha^\vee)=2\langle\alpha,\beta\rangle/\langle\alpha,\alpha\rangle$。注意 $\alpha^\vee$ 作为向量不必是根。

根空间乘法关系：
$$[\mathfrak g_\alpha,\mathfrak g_\beta]\subset\mathfrak g_{\alpha+\beta},\qquad [H,\mathfrak g_\alpha]\subset\mathfrak g_\alpha.$$
若 $\alpha+\beta\in\Phi$，则进一步有 $[\mathfrak g_\alpha,\mathfrak g_\beta]=\mathfrak g_{\alpha+\beta}$。

### 2. 根系公理与根串

从分解得到的 $\Phi$ 满足以下**根系公理**（$E$ 为 $\mathfrak h^*$ 上的实内积空间）：
1. $\Phi$ 是 $E$ 中有限的非零向量集，张成 $E$（$E=\operatorname{span}_{\mathbb R}\Phi$）；
2. 对每个 $\alpha\in\Phi$，反射 $s_\alpha(\beta)=\beta-\langle\beta,\alpha^\vee\rangle\alpha$ 满足 $s_\alpha(\Phi)=\Phi$；
3. 对一切 $\alpha,\beta\in\Phi$，$\langle\beta,\alpha^\vee\rangle\in\mathbb Z$。

**根串引理**：若 $\alpha,\beta\in\Phi$，则存在整数 $p,q\ge0$ 使
$$\beta-p\alpha,\ \dots,\ \beta+q\alpha$$
是包含 $\beta$ 的 $\alpha$-根串中全体根，并且 $p-q=\langle\beta,\alpha^\vee\rangle$。特别地 $\beta-\langle\beta,\alpha^\vee\rangle\alpha\in\Phi$。证明：$\bigoplus_{k\in\mathbb Z}\mathfrak g_{\beta+k\alpha}$ 在 $\mathfrak{sl}_2$-三元组 $(e_\alpha,f_\alpha,h_\alpha)$ 下稳定，权值为 $\beta(h_\alpha)+2k$；有限维 $\mathfrak{sl}_2$-模的权关于零对称且为整数，于是得整性与对称性（详见"关键推导"）。

由根系生成 $\mathfrak g$：若 $\Phi$ 张成 $\mathfrak h^*$，则 $\{e_\alpha,f_\alpha,h_\alpha:\alpha\in\Phi\}$ 生成 $\mathfrak g$，这是 $\mathfrak g$ 半单且 $\mathfrak h$ 极大的结果。

### 3. 正根、单根、权格与基本权

在 $E$ 中取一个不在任何 $s_\alpha$ 反射超平面上的向量 $t$，称 $\alpha\in\Phi$ 为**正根**（$\alpha>0$），若 $\langle\alpha,t\rangle>0$；否则为负根。全体正根记 $\Phi^+$，负根为 $\Phi^-=-\Phi^+$。正根中不能写成两个正根之和的那些称为**单根**，记 $\Delta=\{\alpha_1,\dots,\alpha_\ell\}$。单根构成 $\mathfrak h^*$ 的一组基，每个根是单根的整系数线性组合，且系数全非负（正根）或全非正（负根），即 $\Phi\subset Q:=\bigoplus_{i=1}^\ell\mathbb Z\alpha_i$。

**根格** $Q=\bigoplus\mathbb Z\alpha_i$；**权格**
$$P=\{\lambda\in\mathfrak h^*:\langle\lambda,\alpha_i^\vee\rangle\in\mathbb Z\quad\forall i\}.$$
基本权 $\omega_1,\dots,\omega_\ell\in\mathfrak h^*$ 由 $\langle\omega_i,\alpha_j^\vee\rangle=\delta_{ij}$ 定义，它们构成 $P$ 的一组 $\mathbb Z$-基。显然 $Q\subset P$。若 $\lambda=\sum_i n_i\omega_i$，则 $\lambda$ 称为 dominant integral，若所有 $n_i\in\mathbb Z_{\ge0}$；等价于 $\langle\lambda,\alpha_i^\vee\rangle\in\mathbb Z_{\ge0}$。有限维不可约表示 $L(\lambda)$ 同构类与 dominant integral $\lambda$ 一一对应。

**Weyl 向量** $\rho:=\frac12\sum_{\alpha\in\Phi^+}\alpha$。因为 $s_i$ 置换 $\Phi^+\setminus\{\alpha_i\}$ 而 $s_i(\alpha_i)=-\alpha_i$，可得 $s_i(\rho)=\rho-\alpha_i$，即 $\langle\rho,\alpha_i^\vee\rangle=1$，故 $\rho=\sum_i\omega_i\in P^+$。它在 Weyl 维数公式、Casimir 特征值与 Weyl 特征公式中到处出现。

### 4. Weyl 群

**Weyl 群** $W$ 是由所有反射 $s_\alpha$（$\alpha\in\Phi$）生成的 $\operatorname{GL}(E)$ 的子群。由于 $W$ 忠实地置换有限集 $\Phi$，$W$ 是有限群。它保持 $\langle\cdot,\cdot\rangle$。反射超平面 $H_\alpha=\{\lambda:\langle\lambda,\alpha^\vee\rangle=0\}$ 把 $E$ 分成若干开区域（Weyl 腔），$W$ 在腔上简单传递；包含 $t$ 的腔称为基本 Weyl 腔，
$$C=\{\lambda\in E:\langle\lambda,\alpha_i^\vee\rangle>0,\ i=1,\dots,\ell\}.$$
每条 $W$ 轨道恰有一个基本腔中的点。基本 Weyl 腔的闭包中落在 $P$ 里的点就是 dominant integral 权。

对根格上反射的公式是 $\beta\mapsto\beta-\langle\beta,\alpha^\vee\rangle\alpha$。若在 $\mathfrak h$ 上作用，则 $s_\alpha$ 由 $s_\alpha(H)=H-\alpha(H)\alpha^\vee$ 给出。例子：
- $A_{n-1}$（$\mathfrak g=\mathfrak{sl}_n$）：$W\cong S_n$，作用在 $\{(x_1,\dots,x_n):\sum x_i=0\}$ 上置换坐标；
- $B_n,C_n$：$W\cong(\mathbb Z/2)^n\rtimes S_n$，即坐标的置换与符号改变；
- $D_n$：$W\cong(\mathbb Z/2)^{n-1}\rtimes S_n$，坐标符号改变为偶数个。

实数域上的复化关系给出紧群版本：若 $G$ 是紧连通且 $T$ 是极大环面，则 $N_G(T)/T\cong W$，这是"Weyl 群同时是群论对象"的桥梁。

### 5. Cartan 矩阵与 Dynkin 图

固定单根排序 $\alpha_1,\dots,\alpha_\ell$，定义整数矩阵
$$A=(a_{ij})_{1\le i,j\le\ell},\qquad a_{ij}:=\langle\alpha_j,\alpha_i^\vee\rangle=\frac{2\langle\alpha_i,\alpha_j\rangle}{\langle\alpha_i,\alpha_i\rangle}.$$
它满足：$a_{ii}=2$；$i\ne j$ 时 $a_{ij}\le0$，且 $a_{ij}=0\Leftrightarrow a_{ji}=0$；$A$ 可对角化到正定对称矩阵（$D A$ 对称正定，$D$ 为某个正对角矩阵）。由 $\Phi$ 有限且张成 $E$，正定型在 $E$ 上存在，故的确正定；这组条件正是**有限型广义 Cartan 矩阵**。

由 $A$ 在 $\mathbb Z^2$ 上定义的图即 **Dynkin 图**：顶点为单根；$i\ne j$ 之间连 $|a_{ij}a_{ji}|$ 条边（$0,1,2,3$ 条），当 $|a_{ij}a_{ji}|>1$ 时在重边上画箭头指向较长根，即用 $a_{ij}$ 指示方向。有限型连通 Dynkin 图只有以下九类：

| 图 | 复半单李代数 | $\dim$ | 正根数 |
|---|---|---|---|
| $A_n\ (n\ge1)$ | $\mathfrak{sl}_{n+1}(\mathbb C)$ | $n(n+2)$ | $n(n+1)/2$ |
| $B_n\ (n\ge2)$ | $\mathfrak{so}_{2n+1}(\mathbb C)$ | $n(2n+1)$ | $n^2$ |
| $C_n\ (n\ge3)$ | $\mathfrak{sp}_{2n}(\mathbb C)$ | $n(2n+1)$ | $n^2$ |
| $D_n\ (n\ge4)$ | $\mathfrak{so}_{2n}(\mathbb C)$ | $n(2n-1)$ | $n(n-1)$ |
| $E_6$ | 单李代数 $\mathfrak e_6$ | $78$ | $36$ |
| $E_7$ | 单李代数 $\mathfrak e_7$ | $133$ | $63$ |
| $E_8$ | 单李代数 $\mathfrak e_8$ | $248$ | $120$ |
| $F_4$ | 单李代数 $\mathfrak f_4$ | $52$ | $24$ |
| $G_2$ | 单李代数 $\mathfrak g_2$ | $14$ | $6$ |

$A,D,E$ 的图是单边（simply-laced）树状图；$B,C,F$ 含一个二重边；$G_2$ 有三重边。维数公式 $\dim\mathfrak g=\ell+|\Phi|= \ell+2|\Phi^+|$。

具体根系的实现（$e_i$ 为欧氏空间标准正交基）：
- $A_n$：$\Phi=\{\pm(e_i-e_j):1\le i<j\le n+1\}\subset\{(x_1,\dots,x_{n+1}):\sum x_i=0\}$；单根 $\alpha_i=e_i-e_{i+1}$。
- $B_n$：$\Phi=\{\pm e_i\}\cup\{\pm e_i\pm e_j:i<j\}$；单根 $e_1-e_2,\dots,e_{n-1}-e_n,e_n$。
- $C_n$：$\Phi=\{\pm2e_i\}\cup\{\pm e_i\pm e_j:i<j\}$；单根 $e_1-e_2,\dots,e_{n-1}-e_n,2e_n$。
- $D_n$：$\Phi=\{\pm e_i\pm e_j:i<j\}$；单根 $e_1-e_2,\dots,e_{n-1}-e_n,e_{n-1}+e_n$。

对 $A_1$：$\Phi=\{\alpha,-\alpha\}$，$A=(2)$，$W=\mathbb Z/2$；对 $A_2$：$\Phi=\{\pm(e_1-e_2),\pm(e_2-e_3),\pm(e_1-e_3)\}$，$A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$，$W=S_3$。

**结构定理**：复半单李代数由它的 Cartan 矩阵（等价地 Dynkin 图连同定向）在同构意义下唯一决定；更具体地，任意有限型 Cartan 矩阵 $A$ 定义的生成元 $e_i,f_i,h_i$（$i=1,\dots,\ell$）连同 **Serre 关系** 构成一个有限维半单李代数。Serre 关系为
$$[h_i,h_j]=0,\quad [h_i,e_j]=a_{ij}e_j,\quad [h_i,f_j]=-a_{ij}f_j,\quad [e_i,f_j]=\delta_{ij}h_i,$$
$$(\operatorname{ad}e_i)^{1-a_{ij}}e_j=0,\qquad(\operatorname{ad}f_i)^{1-a_{ij}}f_j=0\qquad(i\ne j).$$
因此分类半单复李代数归结为组合地分类有限型 Dynkin 图（连通图即单李代数）。

### 6. 与 Borel 子代数、最高权理论的关系

取 $\mathfrak n_+=\bigoplus_{\alpha>0}\mathfrak g_\alpha$、$\mathfrak n_-=\bigoplus_{\alpha<0}\mathfrak g_\alpha$，则 $\mathfrak n_\pm$ 是幂零子代数，$\mathfrak b=\mathfrak h\oplus\mathfrak n_+$ 是 Borel 子代数，且
$$\mathfrak g=\mathfrak n_-\oplus\mathfrak h\oplus\mathfrak n_+.$$
在最高权模中 $\mathfrak n_+\cdot v=0$、$Hv=\lambda(H)v$；因此 $\lambda$ 必须是 $\mathfrak h^*$ 上的整线性泛函（$\lambda\in P$）才能有有限的权分解，而有限维不可约性要求 $\lambda$ dominant integral。这样根系、权格、最高权三套语言在此汇合：根定义算符与权格的整性，Weyl 群用反射把任意权移到 dominant 腔，$\rho$ 提供移动不变量。

## 关键推导与直觉

### 根串为什么整数（$\mathfrak{sl}_2$ 论证）

固定 $\alpha\in\Phi$，取 $\mathfrak{sl}_2$-三元组 $(e_\alpha,f_\alpha,h_\alpha)$。对任意 $\beta\in\Phi$，令 $V_\beta=\bigoplus_{k\in\mathbb Z}\mathfrak g_{\beta+k\alpha}$。由于 $[h_\alpha,\mathfrak g_{\beta+k\alpha}]=(\beta(h_\alpha)+2k)\mathfrak g_{\beta+k\alpha}$、$e_\alpha$ 把 $k$ 增 $1$、$f_\alpha$ 把 $k$ 减 $1$，$V_\beta$ 是有限维 $\mathfrak{sl}_2$-模。有限维 $\mathfrak{sl}_2$-模的 $h_\alpha$-权都是整数、并且在 $k\mapsto$ 权值反射下对称；权值形式为 $\beta(h_\alpha)+2k$。由整数性得 $\beta(h_\alpha)=\langle\beta,\alpha^\vee\rangle\in\mathbb Z$；由对称性，最大权与最小权之和为 $0$，故若最小指标为 $-p$、最大为 $q$，则 $(\beta(h_\alpha)-2p)+(\beta(h_\alpha)+2q)=0$，即 $p-q=\beta(h_\alpha)$。又 $\beta+q\alpha$ 是权最高，其 $e_\alpha$ 像为零，故不会再有 $\beta+(q+1)\alpha$ 的根空间；$\beta-p\alpha$ 类似。这就证明了根串引理，并看出反射 $s_\alpha(\beta)=\beta-\langle\beta,\alpha^\vee\rangle\alpha=\beta-(p-q)\alpha=\beta+q\alpha-p\alpha$——恰是根串的"另一端"——仍为根。根系的抽象公理正是这段 $\mathfrak{sl}_2$ 论证的几何提取。

### 为什么根系决定李代数

一方面，从 $\mathfrak g$ 出发得到 $(\mathfrak h,\Phi)$；另一方面，$\Phi$ 给出 $\ell$、单根与 Cartan 矩阵，Serre 定理说由 Cartan 矩阵构造的 $\mathfrak g(A)$ 是有限维半单且以 $A$ 为 Cartan 矩阵。两者维数相同（都是 $\ell+|\Phi|$），且构造中的 $\mathfrak h$、根向量实现相同的伴随作用，故同构。再由单根反射的几何，有限型 Cartan 矩阵只有 $A,B,C,D,E,F,G$ 的 Dynkin 图。几何直觉是：根系的反射结构像"晶格上的有限镜面群"，一旦给定镜面夹角（由 Cartan 矩阵的整数决定），所有根和整个李代数的换位关系就被迫出来；这正是所谓"李代数的刚性"。

### 为什么 $\rho$ 满足 $\langle\rho,\alpha_i^\vee\rangle=1$

记 $s_i=s_{\alpha_i}$。由于 $\alpha_i$ 是单根，$s_i$ 把 $\alpha_i$ 送到 $-\alpha_i$；对其余正根，$s_i$ 只是置换它们（单根分解中 $\alpha_i$ 的系数只能出现在一个正根里，且若该系数用完则该正根与其余组合仍为正根）。于是
$$s_i(\rho)=\rho-\frac12\alpha_i-\frac12\alpha_i=\rho-\alpha_i,$$
而另一方面 $s_i(\rho)=\rho-\langle\rho,\alpha_i^\vee\rangle\alpha_i$，比较系数得 $\langle\rho,\alpha_i^\vee\rangle=1$。这就是 Weyl 维数公式中 $\lambda+\rho$ 出现的原因：加上 $\rho$ 后"把最高权的墙平移开"，使公式在 $\lambda=0$ 时以 $\rho$ 为基准给出 1；同时也解释了 Casimir 特征值 $\langle\lambda,\lambda+2\rho\rangle$ 中 $2\rho$ 的来源。

## 常见误区

- 误区：Cartan 子代数就是任意极大交换子代数。 → 正解：Cartan 子代数要求由半单元组成且自正规化（等价于极大交换半单元子代数）；在 $\mathfrak{sl}_2$ 中 $\mathbb Ce$ 是一维极大交换子代数，但 $e$ 是幂零元、$\mathbb Ce$ 不是 Cartan；真正的 Cartan 子代数由 $h$ 张成。极大交换但含幂零元的子代数不能给出根空间分解的"对角"半单元部分。
- 误区：根的重数可以大于 $1$。 → 正解：复半单李代数的每个根空间 $\mathfrak g_\alpha$ 都是一维，这是 $\mathfrak{sl}_2$ 理论的基本结论；在一般 Kac–Moody 代数中重数才可能大于 $1$。
- 误区：余根一定是根。 → 正解：$\alpha^\vee=2H_\alpha/K(H_\alpha,H_\alpha)$ 一般只是 $\mathfrak h$ 中的向量。在 $B_n$ 中短根 $e_i$ 的余根为 $2e_i$，而 $2e_i\notin\Phi_{B_n}$；在 $C_n$ 中才是根。因此"根系对偶"不等于"根的集合不变"。
- 误区：Cartan 矩阵对称。 → 正解：有限型 Cartan 矩阵一般不对称，只是可对称化；$B_n$ 中相邻单根对应的两个 Cartan 整数一个是 $-2$、另一个是 $-1$，转置对应 $C_n$。$B_n$ 与 $C_n$ 的 Dynkin 图定向相反，对应的李代数 $\mathfrak{so}_{2n+1}$ 与 $\mathfrak{sp}_{2n}$ 一般不同构（$n=2$ 例外：$B_2\cong C_2$）。
- 误区：$\rho$ 只是与根无关的记号，或者任取 $\frac12\sum_{\alpha>0}\alpha$ 都自动 dominant。 → 正解：$\rho$ 由正根集决定，依赖根系的选取，但 $(\rho,\rho)$ 等结论与正根集无关；并且 $\langle\rho,\alpha_i^\vee\rangle=1$ 对任意正根集都成立。更换正根集为 $w\Phi^+$ 时，$\rho$ 变为 $w\rho$（$w\in W$）。
- 误区：Weyl 群只在 $\mathfrak h^*$ 上作用，与群论无关。 → 正解：对紧连通 $G$（极大环面 $T$），$N_G(T)/T\cong W$；Weyl 群通过 Weyl 特征公式、外尔积分公式直接控制紧群的表示与积分。
- 误区：根系是任意有限向量集；或者单根可以任取一组根作基。 → 正解：必须满足根系公理（反射保持与整性），单根必须是正根中不能分解的那一族，使每个根都是单根的整系数组合且系数同号；任取基未必满足。
- 误区：Serre 关系只是 $[e_i,f_j]=\delta_{ij}h_i$ 与 $[h_i,e_j]=a_{ij}e_j$。 → 正解：还必须有 $(1-a_{ij})$ 次幂的 ad-杀死关系（$i\ne j$）；缺了它们，由生成元给出的代数会变成无限维（根空间自由增生）。

## 自查问题

1. 写出 Cartan 子代数的定义与根空间分解；在 $\mathfrak{sl}_2$ 与 $\mathfrak{sl}_3$ 中显式给出 $\mathfrak h$、$\Phi$ 与根空间。
2. 解释根串引理如何从有限维 $\mathfrak{sl}_2$-模理论推出整性条件与反射保根；并据此写出 $\mathfrak{sl}_2$（$A_1$）与 $\mathfrak{sl}_3$（$A_2$）的 Cartan 矩阵。
3. 由根系定义权格 $P$、根格 $Q$、基本权与 $\rho$，证明 $\langle\rho,\alpha_i^\vee\rangle=1$，并说明 $P/Q$ 在紧群理论中的意义（单连通紧群的中心；伴随群的 $\pi_1$）。
4. 叙述有限型 Dynkin 图的分类定理与主要类型对应的复单李代数及其维数，说明 $B_n$ 与 $C_n$ 的图、根系如何不同（$n=2$ 为何例外）。
5. 说明"$\Phi$ 决定 $\mathfrak g$"的证明结构（Serre 关系的作用），并解释为什么单根、Weyl 群与 Borel 子代数给出了最高权分类中整性条件的来源。

（答案与解析见对应习题：`math/lie-groups/root-systems#1` 等。）
