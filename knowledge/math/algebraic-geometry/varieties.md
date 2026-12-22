---
id: math/algebraic-geometry/varieties
title: 代数簇与 Hilbert 零点定理
subject: math
course: 代数几何
courseSlug: algebraic-geometry
order: 1
difficulty: 4
prerequisites: [math/abstract-algebra/rings-ideals]
related: []
tags: [代数簇, Hilbert零点定理, Zariski拓扑, 射影簇]
---

# 代数簇与 Hilbert 零点定理

## 定位

代数几何的起点：把多项式方程组的公共零点看成几何对象，用交换代数的理想语言描述它。本节点建立仿射代数簇、坐标环与 Hilbert 零点定理组成的"字典"，并引入射影簇，为后面用概形统一处理重数、无穷远点与非既约情形做准备。

## 知识清单

- 仿射空间 $\mathbb A^n_k$ 与 Zariski 拓扑
- 代数集 $V(I)$、消失理想 $I(X)$ 及两者的反序关系
- Hilbert 基定理、Noether 拓扑空间与不可约分支分解
- 弱与强 Hilbert 零点定理；根理想
- 坐标环 $k[X]$ 与仿射簇的范畴反等价
- 维数、极大理想与闭点
- 射影空间 $\mathbb P^n_k$、齐次理想与射影簇
- 射影簇的仿射图；射影零点定理
- 簇间态射的初步概念

## 核心内容

### 1. 仿射空间与 Zariski 拓扑

设 $k$ 为域，$\mathbb A^n_k=k^n$。对理想 $I\subseteq k[x_1,\dots,x_n]$，令
$$
V(I)=\{a\in k^n:\ f(a)=0\ \text{对一切}\ f\in I\}.
$$
对子集 $S\subseteq\mathbb A^n_k$，令 $I(S)=\{f\in k[x_1,\dots,x_n]:f|_S=0\}$。显然 $I\subseteq J\Rightarrow V(J)\subseteq V(I)$，$S\subseteq T\Rightarrow I(T)\subseteq I(S)$，且 $I\subseteq I(V(I))$、$V\subseteq V(I(V))$。

以全体代数集为闭集定义 Zariski 拓扑。它确实构成拓扑：$\mathbb A^n_k=V(0)$、$\varnothing=V(1)$；任意交 $\bigcap_\alpha V(I_\alpha)=V\big(\sum_\alpha I_\alpha\big)$；有限并 $V(I)\cup V(J)=V(IJ)$。关键在于 $V(IJ)=V(I)\cup V(J)$，因为 $fg$ 处处为零当且仅当 $f$ 或 $g$ 在一处为零。

### 2. Hilbert 基定理与不可约分解

**Hilbert 基定理**：$k$ 为 Noether 环时 $k[x_1,\dots,x_n]$ 是 Noether 环（每个理想有限生成，等价地理想升链稳定）。由此 $\mathbb A^n_k$ 的闭集满足降链条件，称为 Noether 拓扑空间。于是 $\mathbb A^n_k$ 的任一闭集可写成有限个不可约闭集的并，且按包含关系去重后唯一，这些不可约分支的公共部分为空。这一分解只依赖拓扑，不依赖具体方程，是"先看几何再回到代数"的典型例子。

### 3. Hilbert 零点定理

设 $k$ 代数闭。

- **弱零点定理**：若 $I\subsetneq k[x_1,\dots,x_n]$ 是真理想，则 $V(I)\neq\varnothing$。等价说法：$k[x_1,\dots,x_n]$ 的极大理想恰为 $(x_1-a_1,\dots,x_n-a_n)$，$a_i\in k$。
- **强零点定理**：对任意理想 $I$，
$$
I(V(I))=\sqrt{I}:=\{f\in k[x]:\exists m\ge 1,\ f^m\in I\}.
$$

弱形式说明"方程组有解"等价于"没有常数 $1$ 落在理想里"；强形式说明几何对象只记得理想的根，$V(I)=V(\sqrt{I})$。这也解释了为何原点处的"双点" $V(x^2)$ 与 $V(x)$ 作为集合相同，差别要靠重数或概形来记录。

### 4. 坐标环与反等价

对仿射代数簇 $X=V(I)$（此处 $I$ 可取根理想），坐标环
$$
k[X]=k[x_1,\dots,x_n]/I(X).
$$
它是有限生成且约化的 $k$-代数。反之，若 $A=k[x_1,\dots,x_n]/J$ 约化（即 $J$ 为根理想），则 $J=I(V(J))$，从而 $A\cong k[V(J)]$。可以把仿射代数簇视为有限生成约化 $k$-代数这一代数的"反向"范畴：$X\mapsto k[X]$ 是反变等价，态射 $X\to Y$ 对应 $k$-代数同态 $k[Y]\to k[X]$。

### 5. 不可约性、维数与闭点

簇 $X$ 不可约，指若 $X=X_1\cup X_2$ 为闭子集之并，则 $X=X_1$ 或 $X=X_2$。等价地，$I(X)$ 是素理想。对不可约簇 $X$，函数域 $k(X)=\mathrm{Frac}(k[X])$，其维数 $\dim X$ 定义为 $k(X)/k$ 的超越次数；也等于极限为 $X$ 的不可约闭子簇链的最大长度。例如 $\dim\mathbb A^n_k=n$，超曲面 $\dim=n-1$。有限生成约化 $k$-代数中，$X(k)=\mathrm{Hom}_{k\text{-alg}}(k[X],k)$ 对应极大理想，即闭点；$k$ 代数闭时不可约仿射簇的闭点集在 Zariski 拓扑中稠密。

### 6. 射影空间与射影簇

令 $\mathbb P^n_k=(k^{n+1}\setminus\{0\})/k^\times$，点记作 $[x_0:\cdots:x_n]$。给定齐次理想 $I\subseteq k[x_0,\dots,x_n]$，定义
$$
V_+(I)=\{[a_0:\cdots:a_n]\in\mathbb P^n_k:\ f(a)=0\ \forall f\in I\}.
$$
这些集合给出 $\mathbb P^n_k$ 的 Zariski 闭集。齐次零点定理（需排除无关理想 $(x_0,\dots,x_n)$）断言 $I$ 是齐次理想时 $I(V_+(I))=\sqrt{I}$（在 $V_+(I)\neq\varnothing$ 时）。仿射图 $U_i=\{x_i\neq0\}\cong\mathbb A^n_k$，坐标 $x_j/x_i$；$\mathbb P^n_k$ 由 $n+1$ 个仿射空间沿超平面粘合而成。齐次化与去齐次化是仿射簇与射影簇之间互相转换的基本操作。

### 7. 态射与函数

在仿射簇上，正则函数就是坐标环中元素；态射 $f:X\to Y$ 对应代数同态 $k[Y]\to k[X]$。在射影情形，态射局部用同次数的齐次多项式表示，但须整体拼成态射。一个重要的例子是 Frobenius（特征 $p$ 时）与嵌入。理性函数对应于函数域中的元素，它们只在某个稠密开集上有定义。

### 8. 典型例子与维数事实

- $\mathbb A^n_k$：坐标环 $k[x_1,\dots,x_n]$，维数 $n$。单点 $\{(a_1,\dots,a_n)\}$ 的理想为 $(x_1-a_1,\dots,x_n-a_n)$，是极大理想。
- 超曲面：$X=V(f)$，$f$ 为非零多项式，则每个不可约分支维数为 $n-1$（Krull 主理想定理）。例如抛物线 $V(y-x^2)\subset\mathbb A^2$ 同构于 $\mathbb A^1$，坐标环 $k[t]$。
- 结点曲线 $V(x^2-y^2(1+y))$ 在原点有两条分支，不可约分支分别为 $x=\pm y\sqrt{1+y}$ 的局部形式；它在原点不光滑，说明"不可约"与"光滑"是两个独立概念。
- 射影空间 $\mathbb P^n_k$：每张仿射图 $U_i\cong\mathbb A^n_k$，坐标环分别为 $k[\frac{x_0}{x_i},\dots,\widehat{\frac{x_i}{x_i}},\dots,\frac{x_n}{x_i}]$，维数 $n$。
- 直线 $\mathbb P^1_k$ 由两个 $\mathbb A^1_k$ 沿 $u=1/t$ 粘合，这一"两片粘合"模型是后面概形粘合构造的原型。
- 维数的不可加性：若 $X$ 是仿射簇，$U\subseteq X$ 为非空开集，则 $\dim U=\dim X$；而把 $X$ 拆成不交的闭子簇后维数可以跳跃。这提醒我们维数是在不可约闭集链上度量的局部量。

这些例子将在习题中反复出现，用来检验"几何集合—理想—坐标环"三者之间的对应是否真的被理解。

## 关键推导与直觉

**弱到强的 Rabinowitsch 技巧**：设 $f\in I(V(I))$，要证 $f\in\sqrt I$。若否，把 $I$ 在局部化 $k[x_1,\dots,x_n][1/f]$ 中扩张仍是真理想；该局部化可写成有限生成代数 $k[x_1,\dots,x_n,y]/(fy-1)$，由弱零点定理有极大理想，对应一点 $a\in V(I)$ 且 $f(a)\neq0$，与 $f\in I(V(I))$ 矛盾。细节上"$I$ 在局部化后成为整个环"等价于某个 $f^m\in I$，因此"$f\notin\sqrt I$"保证扩张仍真。这一技巧把无解问题代数化，是零点定理证明的骨架。

**几何直觉①：Zariski 拓扑很粗**。$\mathbb A^1_k$ 的非空开集是补有限集，因此任意两个非空开集必相交；代数簇一般不是 Hausdorff 的。这看似病态，却正好对应"一个不可约簇不能拆成两个不交闭集"的代数事实，也为引入泛点（generic point）和概形埋下伏笔。

**几何直觉②：射影化补上"无穷远"**。仿射方程的最高次齐次部分决定无穷远处的行为。例如 $xy=1$ 的射影闭包在 $\mathbb P^2$ 中加入两个无穷远点，成为亏格 $0$ 的射影曲线；这样曲线紧化，交点计数、维数理论才有良好性质。

## 常见误区

- **误区：$V(I)=V(J)\Rightarrow I=J$。** → 正解：只能推出 $\sqrt I=\sqrt J$。例如 $V(x)=V(x^2)$，但 $(x)\neq(x^2)$；强零点定理给出的正是理想的根，而不是理想本身。
- **误区：Hilbert 零点定理对任意域都成立。** → 正解：需要对代数闭域（至少代数闭包中的讨论）。$\mathbb R[x]$ 中 $x^2+1$ 生成的真理想在 $\mathbb R$ 上没有零点；应在 $k$ 的代数闭包中找点。
- **误区：代数簇上的点都是闭点。** → 正解：对仿射簇，在 $k$ 上取值的点确为闭点，但 Zariski 拓扑并非离散；不可约簇还有"泛点"，在概形语言中它是素理想 $(0)$，而不是闭点。
- **误区：有限生成 $k$-代数都对应仿射簇。** → 正解：必须是约化的。$k[x]/(x^2)$ 作为代数不是约化环，对应的几何对象有"重数"结构，属于概形而非经典簇的范畴。
- **误区：射影零点定理对所有齐次理想都写成 $I(V_+(I))=\sqrt I$。** → 正解：要排除无关理想 $(x_0,\dots,x_n)$，因为它给出空集，而其根仍是自身。

## 自查问题

1. 为什么 $V(I)$ 只依赖 $I$ 的根，而不依赖 $I$ 本身？（对应习题 2、4）
2. 如何用 Rabinowitsch 技巧从弱零点定理推出强零点定理？（对应习题 7）
3. 仿射簇与有限生成约化 $k$-代数之间的反变等价具体由什么映射给出？（对应习题 1、8）
4. 射影簇的仿射图坐标是什么，如何用齐次性与去齐次化互相转化？（对应习题 6）
5. Zariski 拓扑的非 Hausdorff 性如何与不可约性、泛点联系起来？（对应习题 3、5）
