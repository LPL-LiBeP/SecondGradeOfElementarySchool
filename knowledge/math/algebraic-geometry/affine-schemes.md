---
id: math/algebraic-geometry/affine-schemes
title: 仿射概形
subject: math
course: 代数几何
courseSlug: algebraic-geometry
order: 2
difficulty: 5
prerequisites: [math/algebraic-geometry/varieties, math/commutative-algebra/localization]
related: []
tags: [仿射概形, 结构层, 光谱, 茎]
---

# 仿射概形

## 定位

在簇与坐标环的字典之上，把"点"从极大理想放宽到所有素理想，并用局部化定义结构层，从而得到能记录重数、泛点与局部信息的仿射概形。它是整门课程的概念支点：一般概形由仿射概形粘合而成，而"环的反范畴等价于仿射概形"把几何问题系统翻译成交换代数问题。

## 知识清单

- 素理想谱 $\operatorname{Spec}A$ 与 Zariski 拓扑
- 基本开集 $D(f)$ 及其构成拓扑基
- 结构层 $O_{\operatorname{Spec}A}$：$D(f)\mapsto A_f$、茎 $A_{\mathfrak p}$、剩余域 $\kappa(\mathfrak p)$
- 仿射概形与环的反变等价；全局截面
- 闭点、泛点、既约性、整性
- 局部化与素理想的对应
- 典型例子：$\operatorname{Spec}\mathbb Z$、$\operatorname{Spec}k[x]$、$\operatorname{Spec}k[x]/(x^2)$、$\operatorname{Spec}k[x,y]/(xy)$
- 仿射概形的闭子概形与理想
- 函子观点：$X(B)=\operatorname{Hom}(\operatorname{Spec}B,X)$

## 核心内容

### 1. 素理想谱与 Zariski 拓扑

设 $A$ 为交换幺环。定义
$$
\operatorname{Spec}A=\{\mathfrak p\subset A:\mathfrak p\ \text{是素理想}\}.
$$
对理想 $I\subseteq A$，令 $V(I)=\{\mathfrak p\supseteq I\}$，以这些集合为闭集定义 Zariski 拓扑。于是 $\varnothing=V(A)$、$\operatorname{Spec}A=V(0)$，$V(I)\cup V(J)=V(IJ)$，$\bigcap_\alpha V(I_\alpha)=V(\sum_\alpha I_\alpha)$。对 $f\in A$，令
$$
D(f)=\operatorname{Spec}A\setminus V(f)=\{\mathfrak p:f\notin\mathfrak p\}.
$$
$D(f)$ 是开集且构成拓扑基：任意开集 $U$ 的补集为 $V(I)$，则 $U=\bigcup_{f\in I}D(f)$。这一等式直接来自 $\mathfrak p\notin V(I)\iff I\nsubseteq\mathfrak p\iff\exists f\in I,\ f\notin\mathfrak p$。

点 $\mathfrak p$ 与素理想一一对应。若 $\mathfrak p\subseteq\mathfrak q$，则 $\mathfrak q\in\overline{\{\mathfrak p\}}$；特别地，在整环中 $(0)$ 的闭包是整个谱，称为泛点。极大理想对应闭点。环的幂零根 $\sqrt{0}=\bigcap_{\mathfrak p}\mathfrak p$，这正是谱上所有"函数值"为零的元素集合。

### 2. 结构层

在基本开集上定义
$$
O_{\operatorname{Spec}A}(D(f))=A_f,
$$
其中 $A_f=A[1/f]$ 为局部化。由于 $D(f)\cap D(g)=D(fg)$ 且 $A_{fg}\cong(A_f)_g$，这些截面及限制映射满足层公理，从而粘成结构层 $O_{\operatorname{Spec}A}$。其关键性质是：

- 茎 $O_{\operatorname{Spec}A,\mathfrak p}\cong A_{\mathfrak p}$，即在素理想处的局部化；
- 剩余域 $\kappa(\mathfrak p)=A_{\mathfrak p}/\mathfrak pA_{\mathfrak p}\cong\operatorname{Frac}(A/\mathfrak p)$；
- 对仿射概形 $X=\operatorname{Spec}A$，全局截面 $\Gamma(X,O_X)\cong A$。

因此环 $A$ 可以看作仿射概形的"函数环"，而点 $\mathfrak p$ 携带的不是一个值，而是一个局部环和一个剩余域。

### 3. 反变等价与函子观点

称环空间 $(X,O_X)$ 为仿射概形，如果它与某个 $(\operatorname{Spec}A,O_{\operatorname{Spec}A})$ 同构。函子 $\operatorname{Spec}$ 给出范畴反等价
$$
\mathrm{Rings}^{\mathrm{op}}\ \xrightarrow{\ \sim\ }\ \mathrm{AffSch}.
$$
更具体地，对环同态 $\varphi:A\to B$，映射 $\mathfrak p\mapsto\varphi^{-1}(\mathfrak p)$ 给出 $\operatorname{Spec}B\to\operatorname{Spec}A$，并且 $\varphi^{-1}(D(f))=D(\varphi(f))$。反过来，任意仿射概形态射 $X=\operatorname{Spec}B\to Y=\operatorname{Spec}A$ 都由环同态 $\varphi:A\to B$ 给出，即由全局截面之间的同态决定。由此得到函子观点
$$
X(B):=\operatorname{Hom}_{\mathrm{Sch}}(\operatorname{Spec}B,X)\cong\operatorname{Hom}_{\mathrm{Ring}}(A,B)
$$
（当 $X=\operatorname{Spec}A$）。这说明"仿射概形的点"等价于"环 $A$ 在测试环 $B$ 中的取值"，在定义一般概形后仍作为工作语言。

### 4. 泛点、闭点与非既约性

在 $\operatorname{Spec}A$ 中，闭点恰为极大理想；其余素理想是"非闭的泛点"，对应不可约闭子集。$\operatorname{Spec}A$ 既约当且仅当 $A$ 没有非零幂零元；$\operatorname{Spec}A$ 整当且仅当 $A$ 是整环。泛点与闭点的关系是概形区别于经典簇的核心：簇只保留闭点，而概形保留所有素理想。

### 5. 若干典型例子

- $\operatorname{Spec}\mathbb Z$：素理想为 $(0)$ 与 $(p)$（$p$ 素数）。$(0)$ 是泛点，$(p)$ 是闭点；拓扑中闭集 $V((n))$ 是整除 $n$ 的素理想之集（再加上不含 $(0)$ 的限制），刻画了整数被素数整除的方式。
- $\operatorname{Spec}k[x]$（$k$ 代数闭）：除泛点 $(0)$ 外，闭点 $(x-a)$ 一一对应 $a\in k$，泛点的闭包是整条直线。
- $\operatorname{Spec}k[x]/(x^2)$：只有一个素理想 $(x)$，却带有幂零元 $x$；作为拓扑空间是单点，但结构层记录了"一阶无穷小"信息，这是经典簇无法表达的。
- $\operatorname{Spec}k[x,y]/(xy)$：素理想有 $(0)$（泛点）、$(x)$ 与 $(y)$（两条分支的泛点）、以及 $(x,y)$（交点）。局部环在 $(x,y)$ 处不是整环，几何上两条坐标轴在原点相交。
- $\operatorname{Spec}k[x]/(f)$ 对应把 $f$ 的零点（含重数与无穷远信息之外的局部信息）保留下来。

### 6. 闭子概形

对理想 $I\subseteq A$，闭嵌入 $\operatorname{Spec}(A/I)\hookrightarrow\operatorname{Spec}A$ 是到闭子集 $V(I)$ 的同构。与经典簇不同，仿射概形的闭子概形与 $A$ 的所有理想一一对应（而不是与根理想对应）：理想 $I$ 与其根给出同一个闭子集，但结构层不同，因而重数信息被保留。开子概形则对应开子集配以限制结构层。

在 $\operatorname{Spec}A$ 中，局部化 $A_f$ 给出主开集 $D(f)$ 的坐标环，环映射 $A\to A_f$ 对应开浸入 $\operatorname{Spec}A_f\to\operatorname{Spec}A$；而商映射 $A\to A/I$ 对应闭浸入 $V(I)\hookrightarrow\operatorname{Spec}A$。也就是说，几何上的"取开集"与"取闭子集"在代数侧分别变成"局部化"与"取商"，这是仿射概形把几何操作翻译成环论语言的基本词典。一般概形正是把若干仿射开集按这套词典粘合起来的对象。

## 关键推导与直觉

**为什么点要用素理想而不是极大理想？** 一方面，环 $k[x,y]/(xy)$ 中 $(x)$ 不是极大理想，但它标记了一条不可约分支；若只用闭点，就看不见"分支的泛点"，也无法表达一个函数在"整条曲线上的消失"。另一方面，素理想处可以做局部化 $A_{\mathfrak p}$，这个局部环正好是几何上"在点处附近"的函数环：闭点给出可除尽函数的局部环，泛点给出函数域。于是"点"同时携带位置、局部环、剩余域三层信息，这是概形统一处理各种几何情形的原因。

**为什么结构层取 $A_f$？** 直观上 $D(f)$ 是在 $f\neq0$ 的地方，局部化 $A_f$ 就是把 $f$ 变为可逆元。若只看基本开集，环的运算与限制映射完全由局部化的泛性质决定；粘合公理正好对应 $D(f)\cap D(g)=D(fg)$ 与 $(A_f)_g\cong A_{fg}$。这也解释了为什么全局截面恢复出 $A$：全空间上没有可逆化任何元素，只有 $A$ 本身。

**函子观点的直觉**：$A\to B$ 把 $A$ 的函数"拉回"为 $B$-值函数，等价于把 $B$-点送进 $X$。这一观点把"解方程组"变成"环同态"，也使后续纤维积 $X\times_S Y$ 在仿射情形有公式 $\operatorname{Spec}(A\otimes_C B)$。

## 常见误区

- **误区：$\operatorname{Spec}A$ 的点就是极大理想。** → 正解：是所有素理想；极大理想只是闭点。整环中的 $(0)$ 是泛点，不能忽略，否则分支、维数与局部化都无从谈起。
- **误区：仿射概形就是仿射簇。** → 正解：仿射簇需要 $k$ 代数闭、坐标环有限生成且约化；仿射概形可以是任意环的谱，允许幂零元（如 $k[x]/(x^2)$），也允许非有限生成的环（如 $\mathbb Z$）。
- **误区：基本开集 $D(f)$ 是闭集。** → 正解：它是开集，是拓扑基；闭集是 $V(I)$。
- **误区：结构层在任意开集上都由局部化给出。** → 正解：基本开集上是 $A_f$，一般开集需要把基本开集上的截面按兼容条件粘起来，并没有统一的 $A_f$ 公式。
- **误区：所有素理想都是闭点。** → 正解：只有极大理想是闭点；$(0)$ 在整环中的闭包是整谱。

## 自查问题

1. 为什么素理想谱要取全体素理想，而不只是极大理想？泛点在几何上代表什么？（对应习题 1、5）
2. $D(f)$ 与 $A_f$ 如何配合给出结构层，为什么这组数据满足层公理？（对应习题 3）
3. $\operatorname{Spec}k[x]/(x^2)$ 与 $\operatorname{Spec}k$ 的拓扑相同，为何它们作为概形不同？（对应习题 4、8）
4. 仿射概形与环的反变等价由什么函子实现，函子观点 $X(B)=\operatorname{Hom}(A,B)$ 如何表述？（对应习题 2、6）
5. 为什么闭子概形与全部理想对应，而不是只与根理想对应？（对应习题 7）
