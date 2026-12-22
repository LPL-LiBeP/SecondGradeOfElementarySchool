---
id: math/algebraic-geometry/schemes
title: 概形与态射
subject: math
course: 代数几何
courseSlug: algebraic-geometry
order: 3
difficulty: 5
prerequisites: [math/algebraic-geometry/affine-schemes]
related: []
tags: [概形, 粘合, 纤维积, 分离态射]
---

# 概形与态射

## 定位

把仿射概形沿开集粘合起来得到一般概形，并定义局部环空间之间的态射、纤维积与分离性。这样就能在统一框架中处理射影空间、曲线与非分离例子，也使得"方程组的解空间""带重数的点""无穷远点"都成为同一个几何范畴的对象。

## 知识清单

- 局部环空间及其态射的局部性条件
- 概形的定义；粘合引理（Glueing Lemma）
- 概形态射与环同态的对应；到仿射目标的态射
- 射影空间与 Proj 构造
- 纤维积与基变换；仿射情形的张量积公式
- 闭浸入、开浸入与闭子概形
- 分离态射；对角态射
- 恰当态射与射影态射
- 典型例子：$\mathbb P^n$、双原点仿射直线（非分离）、$\operatorname{Spec}k[x,y]/(xy)$

## 核心内容

### 1. 局部环空间

环空间是拓扑空间 $X$ 配以环层 $O_X$。若每个茎 $O_{X,x}$ 都是局部环，称其为局部环空间。其态射 $(f,f^\#):(X,O_X)\to(Y,O_Y)$ 由连续映射 $f:X\to Y$ 与层同态 $f^\#:O_Y\to f_*O_X$（等价地 $f^{-1}O_Y\to O_X$）组成，并要求在每个 $x\in X$ 处，茎上的同态
$$
f^\#_x:O_{Y,f(x)}\to O_{X,x}
$$
把极大理想 $\mathfrak m_{Y,f(x)}$ 映入 $\mathfrak m_{X,x}$，从而诱导剩余域的同态 $\kappa(f(x))\to\kappa(x)$。这个"局部性"条件不可省略：它保证态射在点上的取值与闭点、纤维的几何意义相容，也保证了仿射情形"环同态与概形态射相互对应"。

### 2. 概形与粘合引理

一个局部环空间 $X$ 称为概形，如果每一点都有开邻域 $U$ 使得 $(U,O_X|_U)\cong(\operatorname{Spec}A,O_{\operatorname{Spec}A})$。等价地说，$X$ 有一个由仿射开集组成的开覆盖。

**粘合引理**：给定若干概形 $U_i$，对每对 $i,j$ 给出开子集 $U_{ij}\subseteq U_i$ 与同构 $\varphi_{ij}:U_{ij}\xrightarrow{\sim}U_{ji}$，满足 $\varphi_{ii}=\mathrm{id}$、$\varphi_{ji}=\varphi_{ij}^{-1}$、以及在 $U_{ij}\cap U_{ik}$ 上的上循环条件 $\varphi_{ik}=\varphi_{jk}\circ\varphi_{ij}$。则存在概形 $X$ 与开覆盖 $X=\bigcup_i U_i'$，使各 $U_i'\cong U_i$ 且交叠上的粘合与 $\varphi_{ij}$ 一致。同样的数据也可用来粘合层。这个引理是按局部数据构造整体对象的唯一工具。

### 3. 典型构造与例子

- **射影空间**：$\mathbb P^n_k$ 可用 $n+1$ 个仿射图 $U_i\cong\mathbb A^n_k$ 粘合；$U_i=\{x_i\neq0\}$，坐标为 $x_j/x_i$。例如 $\mathbb P^1$ 由两个 $\mathbb A^1$（坐标 $t$ 与 $s$）沿 $t=1/s$ 粘合。射影空间不是仿射的（$n\ge1$），这说明"局部仿射"确实是必要的描述。
- **双原点仿射直线**：取两个 $\mathbb A^1_k$ 副本，沿着 $\mathbb A^1_k\setminus\{0\}$ 用恒等映射粘合。得到的概形是合法的，但它有两个不同的原点，且不能被分离开；这是非分离概型的标准例子。
- **$\operatorname{Spec}k[x,y]/(xy)$**：仿射概形，闭纤维在原点处非既约/非整，体现两分支相交。
- **Proj 构造**：设 $S=\bigoplus_{d\ge0}S_d$ 为有限生成分次环。令 $\operatorname{Proj}S$ 为所有不含无关理想 $S_+=\bigoplus_{d>0}S_d$ 的齐次素理想之集，配以 Zariski 拓扑和由齐次局部化给出的结构层。对 $f\in S_+$ 齐次，基本开集 $D_+(f)$ 是仿射的，等
  $$
  D_+(f)\cong\operatorname{Spec}S_{(f)},\qquad S_{(f)}=(S_f)_0.
  $$
  于是 $\operatorname{Proj}S$ 是概形；$\mathbb P^n_k=\operatorname{Proj}k[x_0,\dots,x_n]$。

### 4. 态射与环同态

若 $Y=\operatorname{Spec}A$ 是仿射概形，则对任意概形 $X$ 有自然双射
$$
\operatorname{Hom}_{\mathrm{Sch}}(X,\operatorname{Spec}A)\cong\operatorname{Hom}_{\mathrm{Ring}}(A,\Gamma(X,O_X)).
$$
因此到仿射目标的态射由整体截面上的环同态完全决定。反过来，仿射概形之间的态射与环同态反方向一一对应，这一事实是后面定义纤维积、闭子概形与上同调的工作基础。

### 5. 纤维积与基变换

概形范畴有纤维积 $X\times_S Y$。其泛性质是：对任意 $T$，给出 $T\to X$ 与 $T\to Y$ 使它们在 $S$ 上相容，即等价于给出 $T\to X\times_S Y$。仿射情形有招牌公式
$$
\operatorname{Spec}A\times_{\operatorname{Spec}C}\operatorname{Spec}B
\cong\operatorname{Spec}(A\otimes_C B).
$$
证明可直接由泛性质与 $\Gamma$ 在仿射概形上恢复环得到：$\operatorname{Hom}(A\otimes_C B,R)$ 恰是相容的环同态对 $(A\to R,\ B\to R)$。一般情形由仿射开覆盖与粘合引理构造，并用张量积公式验证交叠相容。给定 $s\in S$，纤维 $X_s=X\times_S\operatorname{Spec}\kappa(s)$ 是基变换的特例，用来研究"点上的方程"。基变换保持整、既约、有限型、平坦、分离、恰当等性质。

### 6. 闭浸入、开浸入与闭子概形

开浸入是开子集配以限制层。闭浸入 $i:Z\hookrightarrow X$ 局部形如 $\operatorname{Spec}(A/I)\hookrightarrow\operatorname{Spec}A$。闭子概形与 $O_X$ 的拟凝聚理想层 $\mathcal I$ 一一对应，其结构层为 $O_X/\mathcal I$。注意 $\mathcal I$ 与它的根层给出同一个闭子集，但给出不同的闭子概形。这一区别是"簇"升级为"概形"的核心收益：重数、幂零结构得以保留。

### 7. 分离与恰当

对 $S$-概形 $X$，对角态射 $\Delta_{X/S}:X\to X\times_S X$。若 $\Delta_{X/S}$ 是闭浸入，称 $X$ 在 $S$ 上分离。这是 Hausdorff 性的代数类比：在拓扑空间中 Hausdorff 当且仅当对角线闭；在概形中"对角线为闭浸入"比"闭子集"更强，因为这里既有集合意义也有结构层意义。仿射概形都分离（因为 $A\otimes A\to A$ 的核给出对角闭浸入），$\mathbb P^n_S$ 也分离；双原点直线不分离。

态射称恰当（proper），若它有限型、分离且泛闭（universally closed）。由赋值判据或射影态射的泛闭性，$\mathbb P^n_S\to S$ 恰当。在代数闭域上，有限型、分离的概形常被当作"代数簇的概形版本"，但要注意它仍可能非既约或带其他结构。

### 8. 函子与点

对 $S$-概形 $X$，记 $X(T)=\operatorname{Hom}_S(T,X)$，称为 $T$-值点。Yoneda 引理保证态射 $X\to Y$ 由对所有 $T$ 的映射 $X(T)\to Y(T)$ 决定。这样，求"方程组的解"就是计算函子 $T\mapsto X(T)$；在仿射情形这正是 $\operatorname{Hom}_{\mathrm{Ring}}(A,\Gamma(T))$，在后续还能把模空间、参数空间统一理解为可表函子。

## 关键推导与直觉

**粘合得到 $\mathbb P^1$**：取 $U_0=\operatorname{Spec}k[t]$、$U_1=\operatorname{Spec}k[s]$，沿 $D(t)\cong\operatorname{Spec}k[t,t^{-1}]$ 与 $D(s)\cong\operatorname{Spec}k[s,s^{-1}]$ 通过 $t\mapsto s^{-1}$ 粘合。上循环条件自动满足，于是得到一条射影直线；两个"无穷远点数"由粘合补齐。这个例子说明粘合引理不是抽象摆设，而是构造具体几何对象的标准方法。

**为什么纤维积在仿射时就是张量积？** 用函子观点：$T$-点到左边是相容的 $A$-值与 $B$-值函数，即环同态对 $(A\to\Gamma(T),B\to\Gamma(T))$ 在 $C$ 上一致；由张量积的泛性质，这等价于一个环同态 $A\otimes_C B\to\Gamma(T)$，也就是 $T$-点到右边的映射。Yoneda 引理把这个自然同构提升为概形同构。这个推导说明了"几何的积"与"代数的张量积"是同一件事的两面。

**分离性的直觉**：拓扑空间中，$X$ 分离意味着任意两个不同点能被不交开邻域分开；代数上它等价于对角线是闭浸入。双原点直线之所以不分离，是因为两个原点在一般化后属于同一个"稠密黏连"的结构，对角线无法闭合。分离条件保证了纤维积上的点由各分量数据唯一确定。

## 常见误区

- **误区：概形态射就是环空间的态射。** → 正解：还必须在每点处满足局部性条件 $f^\#(\mathfrak m_{f(x)})\subseteq\mathfrak m_x$，否则可能把闭点映到非闭点，也无法在剩余域上诱导映射。
- **误区：每个概形都是分离的。** → 正解：双原点仿射直线是反例；仿射概形分离，但粘合可能破坏分离性。
- **误区：纤维积只在仿射情形有张量积公式，因此一般情形无定义。** → 正解：一般情形由仿射开覆盖和粘合引理构造，张量积公式用于验证局部兼容性；纤维积总存在。
- **误区：$\operatorname{Proj}S$ 就是 $\operatorname{Spec}$ 分次环中次数 0 部分。** → 正解：$\operatorname{Proj}$ 是逐点取齐次素理想、并在每张仿射图 $D_+(f)$ 上取局部化，不是 $\operatorname{Spec}S_0$。
- **误区：闭子概形只由闭子集决定。** → 正解：还要由理想层决定；$\mathcal I$ 与 $\sqrt{\mathcal I}$ 给出相同闭子集但不同结构层，重数信息正是靠理想层保留的。

## 自查问题

1. 为什么仿射概形之间态射与环同态反向对应，而到仿射目标的态射由整体截面决定？（对应习题 1、2）
2. 如何用两个仿射图的粘合构造 $\mathbb P^1$？图与图之间的转移映射需满足什么条件？（对应习题 3、6）
3. 双原点仿射直线为什么是概形却不是分离概形？对角态射在何处失败？（对应习题 7）
4. 仿射情形的纤维积为什么是张量积谱？一般的纤维积如何构造？（对应习题 4、8）
5. Proj 构造中 $D_+(f)\cong\operatorname{Spec}S_{(f)}$ 的作用是什么？（对应习题 5）
