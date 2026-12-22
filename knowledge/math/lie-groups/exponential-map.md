---
id: math/lie-groups/exponential-map
title: 指数映射与 BCH 公式
subject: math
course: 李群与李代数
courseSlug: lie-groups
order: 3
difficulty: 4
prerequisites: [math/lie-groups/lie-groups, math/lie-groups/lie-algebras]
related: []
tags: [指数映射, BCH公式, 局部同构, 伴随表示]
---

# 指数映射与 BCH 公式

## 定位

指数映射 $\exp:\mathfrak g\to G$ 是"把无穷小信息积分成群元素"的通道：它把线性空间 $\mathfrak g$ 中过原点的直线变成 $G$ 中的单参数子群，并且是单位元附近的局部微分同胚。因此李代数的局部结构为什么能决定李群的局部结构，答案就在 $\exp$；而群乘法在指数坐标下偏离向量加法的首个修正项 $\frac12[X,Y]$，说明李括号正是"非交换性的无穷小度量"。BCH（Baker–Campbell–Hausdorff）公式把这一事实展开成精确的局部公式，是"局部李群由李代数唯一决定"的核心技术工具，也是构造覆盖群、证明 Lie 第三定理的起点。

## 知识清单

- 指数映射定义：$\exp(X)=\gamma_X(1)$，$\gamma_X$ 为左不变向量场 $X^L$ 过 $e$ 的积分曲线
- 矩阵群中的 $\exp(X)=\sum_{n\ge0}X^n/n!$；$\exp(tX)$ 是单参数子群
- 基本性质：光滑；$d\exp_0=\mathrm{id}$；$\exp((s+t)X)=\exp(sX)\exp(tX)$
- 自然性：对李群同态 $\phi$，$\phi(\exp_G X)=\exp_H(d\phi_eX)$
- 与伴随的关系：$\operatorname{Ad}(\exp X)=e^{\operatorname{ad}_X}$，矩阵群中 $e^XYe^{-X}=e^{\operatorname{ad}_X}Y$
- $d\exp_X$ 的公式与退化条件
- 指数映射不一定单射、也不一定满射；例子 $SO(3)$、$SL_2(\mathbb R)$
- BCH 公式：$\exp X\exp Y=\exp Z$，$Z=X+Y+\frac12[X,Y]+\frac1{12}[X,[X,Y]]+\frac1{12}[Y,[Y,X]]+\cdots$
- 特例：$[X,Y]=0$ 时 $Z=X+Y$；二步幂零（如 Heisenberg）时 $Z=X+Y+\frac12[X,Y]$
- 局部群律：在 $\exp$ 的坐标下 $(X,Y)\mapsto Z(X,Y)=X+Y+\cdots$，故局部同构于李代数

## 核心内容

### 1. 定义与矩阵情形

对 $X\in\mathfrak g$，左不变向量场 $X^L$ 是整体定义的，它的流过 $e$ 给出单参数子群 $\gamma_X:\mathbb R\to G$，即 $\gamma_X(s+t)=\gamma_X(s)\gamma_X(t)$、$\gamma_X'(0)=X$。定义
$$\exp(X):=\gamma_X(1).$$
流与左平移交换，故 $\gamma_X(t)=\exp(tX)$。等价地说，$\exp(tX)$ 是初值问题 $\dot g(t)=g(t)X$（矩阵群）或左不变场流的解。$\exp$ 是光滑映射 $\mathfrak g\to G$。

对矩阵群 $G\subset GL_n$，左右不变向量场都与右乘 $X$ 对应，此时 $\gamma_X(t)=e^{tX}$（收敛的矩阵指数级数），因此
$$\exp(X)=\sum_{n=0}^{\infty}\frac{X^n}{n!},\qquad \exp(X+Y)\text{ 与 }\exp(X)\exp(Y)\text{ 不一定相等}.$$
对 $\mathbb R$ 加法群 $\exp(t)=t$（在 $\mathfrak g=\mathbb R$ 上恒等）；对 $S^1$，取 $\mathfrak g=T_1S^1=i\mathbb R$ 时 $\exp(z)=e^z$，若用 $\mathbb R$ 参数化 $\mathfrak g$（即把 $t\in\mathbb R$ 对应到 $2\pi i t\in i\mathbb R$），则 $\exp(t)=e^{2\pi it}$；对 $GL_n$ 是矩阵指数。

### 2. 基本性质与自然性

- $\exp(0)=e$，$\exp(tX)=\gamma_X(t)$，$\exp((s+t)X)=\exp(sX)\exp(tX)$。
- 若 $[X,Y]=0$，则 $\exp(X)\exp(Y)=\exp(X+Y)$：此时 $X,Y$ 生成的李代数交换，局部上指数映射群同态。反之，若对一切 $s,t$ 有 $\exp(sX)\exp(tY)=\exp(sY)\exp(tX)$，则 $[X,Y]=0$；但对单个 $X,Y$ 的交换不必推出，见误区。
- 自然性：若 $\phi:G\to H$ 是李群同态，则 $\phi\circ\exp_G=\exp_H\circ d\phi_e$。证明：两边作为 $t$ 的函数都过 $e$，且在 $0$ 处切向量都是 $d\phi_eX$，而积分曲线唯一。
- $\operatorname{Ad}\circ\exp_G=\exp_{GL(\mathfrak g)}\circ\operatorname{ad}$ 是上一条的特殊情形（$\operatorname{Ad}$ 是 $G\to GL(\mathfrak g)$ 的同态）：$\operatorname{Ad}(\exp X)=e^{\operatorname{ad}_X}$。矩阵群中即 $e^XYe^{-X}=Y+[X,Y]+\frac{1}{2!}[X,[X,Y]]+\cdots$。
- $d\exp_0=\mathrm{id}$：$\frac{d}{dt}\big|_{t=0}\exp(tX)=X$。由反函数定理，存在 $0$ 的邻域 $U\subset\mathfrak g$ 与 $e$ 的邻域 $V\subset G$，使 $\exp:U\to V$ 是微分同胚。因此连通李群局部上同胚于 $\mathbb R^N$，且每个 $e$ 附近的元素都可唯一写成 $\exp X$。

### 3. $d\exp_X$ 的公式

在 $X$ 处，$\exp$ 的微分满足
$$d\exp_X=(L_{\exp X})_*\circ\frac{1-e^{-\operatorname{ad}_X}}{\operatorname{ad}_X},\qquad \frac{1-e^{-z}}{z}=\sum_{m=0}^\infty\frac{(-z)^m}{(m+1)!}.$$
矩阵群中即 $d\exp_X(Y)=e^X\int_0^1 e^{-tX}Ye^{tX}\,dt$。于是 $d\exp_X$ 退化（不可逆）当且仅当 $\operatorname{ad}_X$ 有非零特征值属于 $2\pi i\mathbb Z$。特别地 $d\exp_X$ 除了 $X=0$ 附近之外并不等于恒等或左平移，它会在"绕了一圈"的地方退化；这解释了为什么 $\exp$ 可以不是局部微分同胚，以及为什么 $SO(3)$ 中绕轴转角 $2\pi$ 的点是奇点。证明思路：对 $Z(t)=e^{X+tY}e^{-X-tY}$ 求导并解线性方程，或对 $X+tY$ 的矩阵指数作量纲分析，得积分式。

### 4. 非单射与非满射

$\exp$ 一般只是局部微分同胚。

- $SO(3)$：$\exp:\mathfrak{so}(3)\to SO(3)$ 是满射（每个旋转由转轴与转角给出，转角可取 $[0,\pi]$），但不单射：绕任意轴旋转角 $2\pi$ 是恒等，故 $\exp(2\pi A)=I$ 对单位轴 $A$ 成立。事实上 $\exp(X)=I$ 当且仅当 $X$ 是转 $2\pi$ 的整数倍——在 $\mathfrak{so}(3)\cong\mathbb R^3$ 中即 $\|X\|\in2\pi\mathbb Z$。这里 $\pi_1(SO(3))=\mathbb Z/2$。
- $SL_2(\mathbb R)$：$\exp:\mathfrak{sl}_2(\mathbb R)\to SL_2(\mathbb R)$ 不是满射。例如 $A=\operatorname{diag}(-2,-\tfrac12)\in SL_2(\mathbb R)$ 不在指数像中：若 $e^X=A$，则 $X$ 与 $A$ 交换，$X$ 必为对角矩阵 $\operatorname{diag}(a,b)$（$A$ 有互异实特征值），于是 $e^a=-2$ 无实数解。它也不是单射：$\exp(0)=\exp(2\pi J)=I$，其中 $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$（按上述矩阵指数，$J^2=-I$，$e^{2\pi J}=I$）。
- 另一方面，若 $G$ 单连通幂零（例如 Heisenberg 群），则 $\exp:\mathfrak g\to G$ 是整体微分同胚（甚至整体有效）；紧群上 $\exp$ 也未必单射，但常是满射（紧连通时 $\exp$ 满射）。这里的核心教训是：$\exp$ 是否单射、满射是整体问题，不能从 $d\exp_0=\mathrm{id}$ 推出。

### 5. BCH 公式

对 $X,Y\in\mathfrak g$，当 $\|X\|,\|Y\|$ 足够小时，存在唯一的 $Z=Z(X,Y)\in\mathfrak g$（也在 $0$ 附近）使
$$\exp(X)\exp(Y)=\exp(Z).$$
$Z$ 由嵌套交换子组成的收敛级数给出，前几项为
$$Z=X+Y+\frac12[X,Y]+\frac1{12}[X,[X,Y]]+\frac1{12}[Y,[Y,X]]-\frac1{24}[Y,[X,[X,Y]]]+\cdots$$
（下标约定 $\exp X\exp Y$；高次项都是括号的线性组合且次数 $\ge4$，没有自由李代数之外的项；不同文献的符号与项序约定略有差异，前三项与四阶项要按约定核对）。要点：

- 若 $[X,Y]=0$，则 $Z=X+Y$，级数截断；
- 若 $\mathfrak g$ 二步幂零（$[\mathfrak g,[\mathfrak g,\mathfrak g]]=0$），如 Heisenberg 代数，则 $Z=X+Y+\frac12[X,Y]$ **精确成立**；
- 一般情形不能只用前三项；BCH 没有简单的封闭形式，但系数由李括号唯一决定并且是有理数；
- 收敛性：级数在 $X,Y$ 的某个邻域内绝对收敛（取相容的矩阵范数），邻域大小与 $\mathfrak g$ 的结构有关。

由 BCH，可在 $\exp$ 的坐标卡上定义局部群律
$$X*Y:=Z(X,Y)=X+Y+\frac12[X,Y]+\cdots,$$
它满足结合律、单位元 $0$、逆元 $-X+\cdots$。这个局部群律完全由 $\mathfrak g$ 决定，因而**局部李群与其李代数一一对应**：若 $\mathfrak g,\mathfrak h$ 同构，则对应的单连通李群局部同构；$\mathfrak g$ 上的李代数同态恰是局部群同态在单位元的微分。

## 关键推导与直觉

### 为什么 $[X,Y]$ 是群乘法偏离交换的"一阶项"

考察群交换子
$$\exp(tX)\exp(sY)\exp(-tX)\exp(-sY).$$
对小的 $t,s$，把 BCH 用两次：先得 $\exp(tX)\exp(sY)=\exp(tX+sY+\frac12ts[X,Y]+\cdots)$，再与 $\exp(-tX-sY+\frac12ts[X,Y]+\cdots)$ 相乘，一阶项抵消，$ts$ 项给出 $\exp(ts[X,Y]+\cdots)$。于是
$$\frac{\partial^2}{\partial s\,\partial t}\Big|_{0,0}\exp(tX)\exp(sY)\exp(-tX)\exp(-sY)=\text{单位元处向量 }[X,Y].$$
也就是说，李括号就是"群交换子除以 $st$ 后取极限"所得的无穷小。这解释了为什么 $[X,Y]=0$ 时 $\exp X,\exp Y$ 交换，以及 BCH 中首个修正项是 $\frac12[X,Y]$：指数坐标下交换性的偏差，其主部正是括号。

### 为什么 $d\exp_0=\mathrm{id}$ 而 $d\exp_X$ 不是

$t\mapsto\exp(tX)$ 的导数在 $t=0$ 为 $X$，故 $d\exp_0$ 是恒等。对一般 $X$，用矩阵群来算：
$$e^{-X}\frac{d}{dt}\Big|_{0}e^{X+tY}=\int_0^1 e^{-sX}Ye^{sX}\,ds=\frac{1-e^{-\operatorname{ad}_X}}{\operatorname{ad}_X}Y.$$
这一步把矩阵指数展成 $s$ 的积分，再用 $e^{-sX}Ye^{sX}=e^{-s\operatorname{ad}_X}Y$。由 $\operatorname{ad}_X$ 的特征值 $\lambda$ 可知 $d\exp_X$ 在该特征空间的系数为 $(1-e^{-\lambda})/\lambda$，只有当 $\lambda\in2\pi i\mathbb Z\setminus\{0\}$ 时为零。这正是"映射 $X\mapsto\exp X$ 在绕一圈处失去局部可逆性"的解析根源，也说明微分在 $X=0$ 之外不再等于简单的左平移。

### 为什么 BCH 只出现括号

$\exp(tX)\exp(tY)=\exp(Z(t))=\exp(t(X+Y)+t^2W_2+t^3W_3+\cdots)$ 时，$W_k$ 都是 $X,Y$ 的 $k$ 重嵌套括号的线性组合。证明思路是对 $e^{Z(t)}=e^{tX}e^{tY}$ 求导，左乘 $e^{-Z(t)}$ 得
$$e^{-Z}\dot e^{Z}=e^{-\operatorname{ad}_Z}X+Y,\qquad\text{而}\qquad e^{-Z}\dot e^{Z}=\frac{1-e^{-\operatorname{ad}_Z}}{\operatorname{ad}_Z}\dot Z.$$
把 $Z(t)=t(X+Y)+O(t^2)$ 代入并把右端展成 $t$ 的幂级数，逐阶解出 $\dot Z(t)$，每一阶都只是把已知的括号嵌套再与 $X$ 或 $Y$ 作括号，于是 $W_k$ 是括号的线性组合。另一种视角是在自由李代数中把群算子的对易子与括号对应（通过 Poincaré–Birkhoff–Witt 定理把李代数嵌入其包络代数）。关键是：修正项不能含 $X^2$ 这类"结合乘法"的项，因为指数映射把"向量加法"对应"群乘法的一阶项"，而二阶项必须由反对称的括号来解释。

## 常见误区

- 误区：$\exp(X+Y)=\exp(X)\exp(Y)$ 对一切 $X,Y$ 成立，所以 $\exp$ 是李代数到李群的同态。 → 正解：仅当 $[X,Y]=0$ 时成立；一般要加 $\frac12[X,Y]$ 及更高括号项（BCH）。$\exp$ 作为集合映射是从加法李代数 $\mathfrak g$ 到 $G$ 的，它不是群同态；只有限制在每条直线 $t\mapsto tX$ 上才是单参数子群。即便在 $GL_n$ 中 $e^{A}e^{B}=e^{A+B}$ 也一般不成立（反例：$A=E_{12}$、$B=E_{21}$）。
- 误区：$\exp$ 是整体微分同胚。 → 正解：只保证 $0$ 附近到 $e$ 附近是局部微分同胚。$SO(3)$ 上 $\exp$ 满而不单；$SL_2(\mathbb R)$ 上 $\exp$ 既不单也不满；非连通群上还不是满射（单位分支以外的元素根本不在像中）。
- 误区：若 $\exp X$ 与 $\exp Y$ 交换，则 $[X,Y]=0$。 → 正解：对单个 $X,Y$ 不成立。在 $SU(2)$ 中取 $X=i\pi\sigma_3$、$Y=i\pi\sigma_1$，则 $\exp X=\exp Y=-I$，两者交换，但 $[X,Y]\ne0$。正确的命题是：若对所有 $s,t$ 都有 $\exp(sX)\exp(tY)=\exp(sY)\exp(tX)$，即两个单参数子群逐点交换，则 $[X,Y]=0$（对 $t,s$ 求偏导即可）。
- 误区：BCH 就是 $\exp X\exp Y=\exp(X+Y+\frac12[X,Y])$。 → 正解：该式只在二步幂零时精确；一般还要四阶及更高项。例如 $\mathfrak{sl}_2$ 中取 $X$、$Y$ 时要补上 $\frac1{12}[X,[X,Y]]+\frac1{12}[Y,[Y,X]]$ 等。另一方面，对任意有限维李代数，BCH 在 $0$ 的某个邻域内收敛，而不是仅在形式幂级数意义下成立。
- 误区：$d\exp_X$ 总是恒等映射（像 $d\exp_0$ 那样）。 → 正解：$d\exp_0=\mathrm{id}$，但一般 $d\exp_X=(L_{\exp X})_*\circ\frac{1-e^{-\operatorname{ad}_X}}{\operatorname{ad}_X}$，会在 $\operatorname{ad}_X$ 有 $2\pi i\mathbb Z\setminus\{0\}$ 特征值时退化。
- 误区：指数映射对抽象李群要用"矩阵指数"另外定义。 → 正解：抽象定义是左不变向量场的流 $\gamma_X(1)$ 或一参数子群；矩阵情形只是该定义在子群 $GL_n$ 下的自然具体化，两者一致。

## 自查问题

1. 写出 $\exp:\mathfrak g\to G$ 的定义，说明为什么 $\exp(tX)$ 对每个 $X$ 是单参数子群、为什么它是光滑的；在矩阵群中如何计算？
2. 证明 $\phi\circ\exp_G=\exp_H\circ d\phi_e$，并解释这条自然性为何说明"同态由微分决定"。
3. 为什么 $\exp$ 只在 $0$ 附近是局部微分同胚？给出 $d\exp_X$ 的公式与一个 $d\exp_X$ 退化的具体例子（如 $SO(3)$ 中绕轴转 $2\pi$ 的点）。
4. 写出 BCH 公式到三阶，并分别说明 $[X,Y]=0$ 与 Heisenberg 代数时它如何截断；BCH 中为什么只出现括号项？
5. 举出 $\exp$ 非单射、非满射的具体例子并证明；分别说明 $SO(3)$ 与 $SL_2(\mathbb R)$ 的情况。

（答案与解析见对应习题：`math/lie-groups/exponential-map#1` 等。）
