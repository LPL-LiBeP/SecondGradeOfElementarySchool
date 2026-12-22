---
id: math/lie-groups/lie-groups
title: 李群与左不变向量场
subject: math
course: 李群与李代数
courseSlug: lie-groups
order: 1
difficulty: 4
prerequisites: [math/manifolds/smooth-manifolds]
related: []
tags: [李群, 左不变向量场, 李群同态, 单位元切空间]
---

# 李群与左不变向量场

## 定位

李群是"既有群结构又有光滑流形结构，且两者相容"的数学对象，它把对称性（群）与局部线性化（切空间、向量场）统一在一起。全课程的主线是：李群的局部信息完全编码在单位元切空间 $\mathfrak g=T_eG$ 上，而左不变向量场把 $\mathfrak g$ 搬遍整个群，并在其上定义一个李括号。本节点建立李群、李代数、指数映射与同态的基本语言，为后续李代数的结构理论、表示论与紧群调和分析打地基。

## 知识清单

- 李群的定义：光滑流形 + 群结构，乘法与取逆光滑
- 典型例子：$\mathbb R^n$、$S^1$、$GL_n(\mathbb R)$、$GL_n(\mathbb C)$、$SL_n$、$O(n)$、$SO(n)$、$U(n)$、$SU(n)$、Heisenberg 群
- 左不变向量场；取值映射 $\mathfrak g\to\$ 左不变向量场（$X\mapsto X^L$）是线性同构
- $\mathfrak g=T_eG$ 上的李括号；$\mathfrak g$ 是有限维实李代数
- 矩阵群的李代数：$\mathfrak{gl}_n$、$\mathfrak{sl}_n$、$\mathfrak{o}(n)$、$\mathfrak{u}(n)$、$\mathfrak{su}(n)$、Heisenberg 代数的括号矩阵
- 李群同态与它的微分 $d\phi_e:\mathfrak g\to\mathfrak h$（李代数同态）
- 伴随表示 $\operatorname{Ad}:G\to GL(\mathfrak g)$，$\operatorname{ad}:\mathfrak g\to\operatorname{End}\mathfrak g$，$\operatorname{ad}_X(Y)=[X,Y]$
- 单参数子群、指数映射的初步定义
- 连通分支 $G^\circ$、覆盖同态、Lie 第三定理（陈述）
- 闭子群定理（Cartan）

## 核心内容

### 1. 定义与基本例子

**李群**是一个光滑流形 $G$ 赋予群结构，使乘法 $m:G\times G\to G$、取逆 $i:G\to G$ 都是光滑映射。这里"光滑"指流形意义下 $C^\infty$。等价地，只需乘法光滑，取逆自动光滑（由隐函数定理）。

例子：

- 加法群 $\mathbb R^n$ 与圆周 $S^1=\{z\in\mathbb C:|z|=1\}$；环面 $T^n=S^1\times\cdots\times S^1$；离散群（$0$ 维流形）是李群，但离散群太"小"看不到什么李结构。
- 一般线性群 $GL_n(\mathbb R)$ 与 $GL_n(\mathbb C)$：非奇异矩阵的开子流形，乘法与求逆是矩阵运算。$GL_n(\mathbb R)$ 不连通，有两个分支 $\det>0$ 与 $\det<0$。
- $SL_n(\mathbb R)$、$SL_n(\mathbb C)$ 由 $\det=1$ 给出；$O(n)$、$SO(n)$ 由 $A^TA=I$ 定义（$O(n)$ 不连通，$SO(n)=\{\det=1\}$ 连通）；$U(n)$、$SU(n)$ 由 $A^*A=I$ 及 $\det=1$ 定义。它们都是闭子群，因而是嵌入子流形。
- Heisenberg 群
$$H=\left\{\begin{pmatrix}1&a&c\\0&1&b\\0&0&1\end{pmatrix}:a,b,c\in\mathbb R\right\},$$
乘法由 $(a,b,c)(a',b',c')=(a+a',\,b+b',\,c+c'+ab')$ 给出，是一个连通非交换李群。

### 2. 左不变向量场

对 $g\in G$，左平移 $L_g:G\to G$，$h\mapsto gh$ 是微分同胚。向量场 $X$ 称为**左不变**的，若对一切 $g$ 有 $(L_g)_*X=X$，即 $X_{gh}=(L_g)_*X_h$。左不变向量场由它在 $e$ 处的值 $X_e\in T_eG$ 唯一决定：
$$X^L_g=(L_g)_*X,\qquad X\in\mathfrak g:=T_eG.$$
于是 $\mathfrak g\to\{\text{左不变向量场}\}$，$X\mapsto X^L$ 是线性同构。$\mathfrak g$ 的维数等于 $\dim G$；李群是可平行化的，左不变向量场给出整体标架。

左不变向量场的流是整体定义的，且流从 $e$ 出发给出**单参数子群** $\gamma_X:\mathbb R\to G$（$\gamma_{s+t}=\gamma_s\gamma_t$）。这一事实来自左不变向量场常在：$X^L$ 的流 $\Phi_t$ 满足 $\Phi_t(g)=g\gamma_X(t)$，由常微分方程的局部解通过左平移延拓到整个 $G\times\mathbb R$。这保证了下面的指数映射对一切 $X\in\mathfrak g$ 都有定义。

### 3. 括号与李代数

光滑流形上的向量场关于交换子 $[X,Y]$ 构成实李代数。若 $X,Y$ 左不变，则 $[X,Y]$ 也左不变：对任意微分同胚 $L_g$ 有 $(L_g)_*[X,Y]=[(L_g)_*X,(L_g)_*Y]=[X,Y]$。因此 $\mathfrak g=T_eG$ 上得到括号
$$[X,Y]:=[X^L,Y^L]_e,$$
它满足双线性、反对称 $[X,X]=0$ 与 Jacobi 恒等式，使 $\mathfrak g$ 成为**李代数**（Lie algebra）。$\mathfrak g$ 称为 $G$ 的李代数，记 $\operatorname{Lie}(G)$。

对矩阵群，李括号就是矩阵交换子 $[A,B]=AB-BA$，因为左不变向量场对应右乘矩阵 $A$，而流 $\Phi_t(g)=g e^{tA}$ 的无穷小生成元正是 $A$。具体地：
$$\mathfrak{gl}_n(\mathbb R)=M_n(\mathbb R),\quad \mathfrak{gl}_n(\mathbb C)=M_n(\mathbb C),$$
$$\mathfrak{sl}_n(\mathbb R)=\{A\in M_n(\mathbb R):\operatorname{tr}A=0\},$$
$$\mathfrak{o}(n)=\{A\in M_n(\mathbb R):A^T+A=0\},\qquad \mathfrak{u}(n)=\{A\in M_n(\mathbb C):A^*+A=0\},$$
$$\mathfrak{su}(n)=\{A\in\mathfrak{u}(n):\operatorname{tr}A=0\}.$$
例如 $A\in\mathfrak{o}(n)$ 是反对称矩阵，$\mathfrak{su}(2)$ 是迹为零的反埃尔米特矩阵，三对 Pauli 矩阵给出 $\mathfrak{su}(2)$ 的一组基，并与 $\mathfrak{so}(3)$ 同构。Heisenberg 群对应的李代数由 $x,y,z$ 张成，$[x,y]=z$，其余括号为零。

### 4. 李群同态、伴随表示与微分

李群同态 $\phi:G\to H$ 是群同态且光滑。它的微分在单位元给出线性映射
$$d\phi_e:\mathfrak g\to\mathfrak h,$$
它是李代数同态：$d\phi_e([X,Y])=[d\phi_eX,d\phi_eY]$，因为微分同胚推送向量场与交换子相容。

- 对连通 $G$，$d\phi_e$ 完全决定 $\phi$：$\phi\circ\exp_G=\exp_H\circ d\phi_e$，而连通的 $G$ 由 $\exp$ 的局部像生成。
- 核 $\ker\phi$ 是闭子群，其李代数为 $\ker d\phi_e$；像是子群，其李代数为 $\operatorname{im}d\phi_e$。闭子群定理（Cartan）：李群的闭子群是嵌入李子群，其李代数由 $\mathfrak h=\{X\in\mathfrak g:\exp(tX)\in H\ \forall t\}$ 给出。
- 伴随表示 $\operatorname{Ad}:G\to GL(\mathfrak g)$ 定义为 $\operatorname{Ad}_g=(c_g)_*$，其中 $c_g(h)=ghg^{-1}$。它是光滑群同态；其微分 $\operatorname{ad}=d\operatorname{Ad}_e:\mathfrak g\to\mathfrak{gl}(\mathfrak g)$ 满足
$$\operatorname{ad}_X(Y)=[X,Y].$$
对矩阵群 $\operatorname{Ad}_g(Y)=gYg^{-1}$，$\operatorname{ad}_X(Y)=XY-YX$。Jacobi 恒等式等价于 $\operatorname{ad}:\mathfrak g\to\mathfrak{gl}(\mathfrak g)$ 是李代数同态。

### 5. 连通性、覆盖与 Lie 第三定理

$G$ 的单位元连通分支 $G^\circ$ 是开的、正规的闭子群；商 $G/G^\circ=\pi_0(G)$ 是离散群。李代数只"看得见"$G^\circ$ 的局部信息：若 $G$ 与 $\tilde G$ 是连通的、$\tilde G$ 单连通，且 $\tilde G\to G$ 是覆盖同态，则李代数同构。反过来，**Lie 第三定理**：每个有限维实李代数 $\mathfrak g$ 都同构于某个单连通李群的李代数，而且这个单连通李群在同构意义下唯一；从单连通 $G$ 出发的李群同态与李代数同态一一对应。

典型例子：$\mathbb R\to S^1$，$t\mapsto e^{2\pi it}$ 是覆盖同态（李代数都是 $\mathbb R$）；$\mathbb R\to S^1$，$t\mapsto e^{it}$ 只是同态不覆盖（核 $2\pi\mathbb Z$）；$SU(2)\to SO(3)$ 是二重覆盖，李代数 $\mathfrak{su}(2)\cong\mathfrak{so}(3)$；$GL_n(\mathbb C)$ 的极大紧子群为 $U(n)$、$GL_n(\mathbb R)$ 的极大紧子群为 $O(n)$。

## 关键推导与直觉

### 左不变向量场为什么对括号封闭

$L_g$ 是微分同胚，而李括号在两个微分同胚相关（pushforward）的向量场之间自然成立：$F_*[X,Y]=[F_*X,F_*Y]$。若 $X,Y$ 左不变，则 $(L_g)_*[X,Y]=[(L_g)_*X,(L_g)_*Y]=[X,Y]$，所以 $[X,Y]$ 也左不变。由此，全体左不变向量场是"向量场李代数"的子代数，且与 $\mathfrak g$ 同构。这就是李代数凭空从流形上出现的机制：群作用把一点处的无穷小信息无歧义地传播到了整个群。

### 为什么同态由单位元微分决定

设 $\phi:G\to H$ 是李群同态。对任意 $X\in\mathfrak g$，曲线 $t\mapsto\exp_G(tX)$ 是一参数子群，$\phi$ 把它送到 $\phi(\exp_G(tX))$，这也是一参数子群，其切向量在 $0$ 处为 $d\phi_e(X)$，由一参数子群的唯一性它等于 $\exp_H(t\,d\phi_eX)$。故 $\phi\circ\exp_G=\exp_H\circ d\phi_e$。当 $G$ 连通时，$\exp_G$ 的原像是 $G$ 的生成元集（由流形上的指数映射在单位元附近是局部微分同胚），所以 $d\phi_e$ 决定 $\phi$ 在开邻域上的值，进而由连通性决定整体。若 $G$ 不连通，还需要在每个分支上额外指定信息。

### $\operatorname{ad}$ 与 $\operatorname{Ad}$ 的关系

对矩阵群，取 $X,Y\in\mathfrak g$，计算 $e^{tX}Ye^{-tX}=Y+t[X,Y]+\frac{t^2}{2}[X,[X,Y]]+\cdots$，对 $t$ 在 $0$ 求导得 $\operatorname{ad}_X(Y)=[X,Y]$。这说明 $\operatorname{ad}_X$ 是伴随表示的一阶项：$\operatorname{Ad}_{\exp X}=e^{\operatorname{ad}_X}$。于是"群的共轭作用"和"李括号"是同一件事的两极：前者是有限的对称性，后者是其无穷小化。

## 常见误区

- 误区：李群一定是矩阵群。 → 正解：每个有限维李群都局部同构于矩阵群（Ado 定理更一般地是说李代数有忠实有限维表示），但并非每个李群都能整体实现为某个 $\mathbb R^N$ 上矩阵群的闭子群；例如 $SL_2(\mathbb R)$ 的万有覆盖就不是线性李群。
- 误区：$\exp:\mathfrak g\to G$ 总是满射。 → 正解：指数映射只保证在单位元附近是局部微分同胚；对非紧李群可以不满（例如 $SL_2(\mathbb R)$ 中 $\operatorname{diag}(-2,-1/2)$ 不在指数像中），对非连通群也一般不满。
- 误区：李代数相同就推出李群相同或同构。 → 正解：李代数只决定单连通李群；$S^1$ 与 $\mathbb R$ 李代数相同但不同构；$SU(2)$ 与 $SO(3)$ 李代数相同但不同构（$SU(2)$ 单连通，$SO(3)$ 的 $\pi_1=\mathbb Z/2$）。
- 误区：$\mathbb R$ 与 $S^1$ 同构。 → 正解：$\mathbb R$ 单连通，$S^1$ 有非平凡回路；李群同构必然是微分同胚，而 $\mathbb R\not\cong S^1$。
- 误区：$O(n)$ 是连通的。 → 正解：$O(n)$ 有行列式 $\pm1$ 两个分支；$SO(n)$ 才是单位分支（对 $n\ge1$）。
- 误区：闭子群定理对所有子群成立。 → 正解：子群必须是闭的（或至少是嵌入子流形）才有李群结构；稠密的一参数子群（如 $S^1$ 中无理斜率的一维子群）是子群但不是闭的、不是李子群。

## 自查问题

1. 写出李群的定义，并验证 $GL_n(\mathbb R)$、$SU(n)$、Heisenberg 群都是李群；分别写出它们的李代数。
2. 说明左不变向量场与 $\mathfrak g=T_eG$ 的对应，并证明 $[X,Y]$ 左不变当且仅当 $X,Y$ 左不变（至少证明一个方向）。
3. 为什么连通李群之间的同态由 $d\phi_e$ 唯一决定？用 $\phi\circ\exp_G=\exp_H\circ d\phi_e$ 说明。
4. 计算 $\operatorname{Ad}$ 与 $\operatorname{ad}$ 对 $GL_n(\mathbb R)$ 的显式表达式，并解释为什么 $\operatorname{ad}_X(Y)=[X,Y]$。
5. 举出两个李代数同构但李群不同构的例子，并说明"单连通"在 Lie 第三定理中的必要性。

（答案与解析见对应习题：`math/lie-groups/lie-groups#1` 等。）
