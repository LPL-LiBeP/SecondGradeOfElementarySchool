---
id: math/manifolds/tangent-bundles
title: 切空间与向量场
subject: math
course: 微分流形
courseSlug: manifolds
order: 2
difficulty: 4
prerequisites: [math/manifolds/smooth-manifolds]
related: []
tags: [切空间, 切丛, 向量场, 流]
---

# 切空间与向量场

## 定位

光滑映射在每一点都有线性化，即切映射；把所有点的切空间按底点收集起来，便得到切丛。切丛的截面是向量场，向量场刻画流形的无穷小运动，其积分曲线描述有限运动。本节把“求导”从欧氏空间搬到抽象流形，为微分形式与联络做准备。

## 知识清单

- 切空间的三种描述：曲线速度、导子、局部坐标
- 切映射、链式法则与局部 Jacobian
- 余切空间与 $df$
- 切丛、局部平凡化与向量丛
- 向量场及其局部表示
- 向量场的流与完备性
- Lie 括号及其几何意义
- 典型例子：$TS^1$、$TS^2$、$x^2\partial_x$ 的流

## 核心内容

### 1. 切空间：速度与导子

设 $M$ 是 $n$ 维光滑流形，$p\in M$。一条经过 $p$ 的光滑曲线 $\gamma:(-\varepsilon,\varepsilon)\to M$，$\gamma(0)=p$，其速度 $\gamma'(0)$ 与坐标图的选择无关；在局部坐标 $(x^1,\dots,x^n)$ 下它给出向量
$$
\gamma'(0)=\bigl((x^1\circ\gamma)'(0),\dots,(x^n\circ\gamma)'(0)\bigr).
$$
两条曲线若在某个（等价地每个）坐标图中一阶导数相同，就称在 $p$ 处相切。$p$ 处所有这样的等价类构成向量空间 $T_pM$，即**切空间**；其元素称为切向量。局部坐标给出线性同构
$$
T_pM\cong\mathbb R^n,\qquad
\frac{\partial}{\partial x^i}\Big|_p\longleftrightarrow e_i .
$$

等价的代数定义是**导子**：$T_pM$ 也可定义为满足 Leibniz 律的实线性映射 $D:C^\infty(M)\to\mathbb R$，
$$
D(fg)=D(f)g(p)+f(p)D(g).
$$
对局部坐标有 $D(f)=D(x^i)\frac{\partial f}{\partial x^i}(p)$，所以导子由 $D(x^i)$ 完全决定，维数仍为 $n$。两种定义通过
$$
\gamma'(0)f:=\frac d{dt}\Big|_{t=0}f(\gamma(t))
$$
对应。导子定义的好处是内蕴、不需先选坐标；速度定义则便于直观理解。以后默认可互换使用。

### 2. 切映射与局部 Jacobian

设 $f:M\to N$ 光滑，$p\in M$。切映射 $df_p:T_pM\to T_{f(p)}N$ 由
$$
(df_p)(v)(g):=v(g\circ f),\qquad g\in C^\infty(N),
$$
或对曲线速度定义为 $(df_p)\gamma'(0)=(f\circ\gamma)'(0)$。它与坐标无关，且满足链式法则
$$
d(g\circ f)_p=dg_{f(p)}\circ df_p .
$$
在坐标图 $(U,\varphi)$、$(V,\psi)$ 中，设 $\widehat f=\psi\circ f\circ\varphi^{-1}$，则 $df_p$ 的矩阵就是 $\widehat f$ 的 Jacobian
$$
\left(\frac{\partial \widehat f^j}{\partial x^i}\Big|_{\varphi(p)}\right).
$$

由此可定义：若 $df_p$ 单射，称 $f$ 在 $p$ 为浸入；若满射，称为淹没；若 $M,N$ 同维且 $df_p$ 可逆，由反函数定理，$f$ 在 $p$ 附近是局部微分同胚。若 $f$ 处处局部微分同胚且为双射，则 $f$ 是微分同胚。若 $f:M\to N$ 为光滑映射且 $c$ 是正则值（每点 $df$ 满射），则 $f^{-1}(c)$ 是子流形，且
$$
T_p(f^{-1}(c))=\ker df_p .
$$
例如 $f:S^n\to\mathbb R$ 为高度函数 $f(x)=x^{n+1}$，在南北极 $df=0$，这两点恰好是临界点；球面上其余点的切空间由 $df(v)=v^{n+1}=0$ 描述。

### 3. 余切空间

**余切空间**是切空间的对偶：
$$
T_p^*M=\operatorname{Hom}_{\mathbb R}(T_pM,\mathbb R).
$$
给定 $f\in C^\infty(M)$，微分 $df_p\in T_p^*M$ 定义为 $df_p(v)=v(f)$。在局部坐标下
$$
df=\frac{\partial f}{\partial x^i}dx^i,
\qquad dx^i\Bigl(\frac{\partial}{\partial x^j}\Bigr)=\delta^i_j .
$$
于是 $dx^1,\dots,dx^n$ 是 $T_p^*M$ 的坐标基。切向量是“方向”，余切向量（一次微分形式）是“对方向的线性测量”；$df$ 在方向 $v$ 上的值就是函数沿该方向的方向导数。更一般的微分形式将在下一节点展开。

### 4. 切丛与向量丛

定义 $TM$ 为所有切空间的并：
$$
TM=\bigsqcup_{p\in M}T_pM=\{(p,v):p\in M,\ v\in T_pM\},
\qquad \pi(p,v)=p .
$$
每个坐标图 $(U,\varphi)$ 给出
$$
\bar\varphi:\pi^{-1}(U)\longrightarrow U\times\mathbb R^n,
\qquad (p,v)\longmapsto(p,(v^1,\dots,v^n)),
$$
其中 $v=v^i\partial_i|_p$。这给出局部平凡化。若 $(U,\varphi)$、$(W,\psi)$ 重叠，设 $\tau=\psi\circ\varphi^{-1}$，则纤维方向按
$$
v\longmapsto D\tau_{\varphi(p)}\,v
$$
变换，故 $TM$ 有自然的光滑流形结构（维数 $2n$），转移映射为 $(x,v)\mapsto(\tau(x),D\tau_x v)$。一般地，一个秩 $k$ 的**向量丛** $E\to M$ 要求局部上 $E|_U\cong U\times\mathbb R^k$，且转移函数光滑并线性作用在纤维上；$TM$ 是秩 $n$ 的向量丛。

需要注意，向量丛局部平凡 $\ne$ 整体平凡。$TS^1\cong S^1\times\mathbb R$：圆周上有一个处处非零的光滑切向量场 $\partial_\theta$，给出整体框架。相反，$TS^2$ 不同构于 $S^2\times\mathbb R^2$；由毛球定理，$S^2$ 上任何连续切向量场必有零点。这给出切丛非平凡的最直观例子。向量丛的秩 $k$ 与底流形维数无关；截面空间通常不是有限维向量空间，而是 $C^\infty(M)$-模。

### 5. 向量场

**向量场**是光滑截面 $X:M\to TM$，即 $\pi\circ X=\mathrm{id}_M$。局部上
$$
X\big|_U=X^i(x)\frac{\partial}{\partial x^i},
$$
其中系数光滑。全体光滑向量场记为 $\mathfrak X(M)$ 或 $\Gamma(TM)$。它对逐点加法与 $C^\infty(M)$ 数乘封闭，因此是 $C^\infty(M)$-模。向量场可看作一阶线性微分算子 $X(f)=X^i\partial_i f$，满足 Leibniz 律；但两个向量场复合 $X\circ Y$ 不再是向量场（二阶项出现），其反对称化 $[X,Y]=XY-YX$ 才仍是一阶的。

**Lie 括号**定义为
$$
[X,Y](f)=X(Yf)-Y(Xf).
$$
在坐标下
$$
[X,Y]=\Bigl(X^i\frac{\partial Y^j}{\partial x^i}-Y^i\frac{\partial X^j}{\partial x^i}\Bigr)\frac{\partial}{\partial x^j}.
$$
它是向量场，且满足反对称性 $[X,Y]=-[Y,X]$、Jacobi 恒等式
$$
[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0
$$
以及对第一、第二变量的导子性质。几何意义：$[X,Y]$ 衡量两个流在无穷小意义下交换的程度；坐标基满足 $[\partial_i,\partial_j]=0$，这是坐标方向“无缝”的原因。更具体地，若 $X,Y$ 的流分别为 $\varphi_t,\psi_s$，则 $[X,Y]=0$ 当且仅当它们局部交换（在共同定义域内）。Lie 括号是 Lie 导数 $\mathcal L_XY=[X,Y]$ 的一种体现。

### 6. 流与完备性

给定光滑向量场 $X$，积分曲线是曲线 $\gamma:I\to M$ 满足
$$
\dot\gamma(t)=X(\gamma(t)).
$$
由常微分方程的解的存在唯一性，对每个 $p\in M$ 存在唯一极大积分曲线 $\varphi_t(p)$，其中 $t$ 属于一个含 $0$ 的开区间 $I_p$。令
$$
\varphi_t(p)=\gamma_p(t),
$$
则在定义域内
$$
\frac d{dt}\varphi_t(p)=X(\varphi_t(p)),\qquad
\varphi_0=\mathrm{id},\qquad
\varphi_{t+s}=\varphi_t\circ\varphi_s .
$$
这称为 $X$ 的**局部流**。若对每个 $p$，积分曲线对所有 $t\in\mathbb R$ 都有定义，则称 $X$ **完备**（complete），此时 $\varphi:\mathbb R\times M\to M$ 是整体光滑作用。

完备性的典型判据：若 $M$ 紧致，则任何光滑向量场都完备。局部来看，流存在是因为右端光滑；但全局存在不能仅由每点局部解推出，因为曲线可能在有限时间内跑到“无穷远”。例如在 $\mathbb R$ 上：

- $X=\partial_x$：流 $\varphi_t(x)=x+t$，所有 $t$ 存在，完备；
- $X=x\partial_x$：流 $\varphi_t(x)=e^t x$，所有 $t$ 存在，完备；
- $X=x^2\partial_x$：解 $\dot x=x^2,\ x(0)=x_0$ 得 $x(t)=x_0/(1-tx_0)$；当 $x_0>0$ 在 $t=1/x_0$ 处发散，$x_0<0$ 在 $t=1/x_0$ 处发散（向另一侧），所以该场不完备。

最后，若 $\varphi_t$ 是 $X$ 的流，则 Lie 导数满足
$$
\frac d{dt}\Big|_{t=0}(\varphi_{-t})_*Y=[X,Y]
$$
（在适当意义下），这把“流的交换性”和括号的代数定义统一起来。

## 关键推导与直觉

### 1. 为什么导子由坐标方向导数决定

设 $D$ 是 $p$ 处导子。在 $p$ 附近取局部坐标并把 $p$ 平移到原点。Taylor 展开给出
$$
f(x)=f(0)+\frac{\partial f}{\partial x^i}(0)x^i+O(|x|^2).
$$
由于 $D$ 是线性的且 $D(1)=D(1\cdot1)=2D(1)$，故 $D(1)=0$；由 Leibniz 律，$D(x)^2=2x(0)D(x)=0$（$x(0)=0$），同理 $D(x^ix^j)=0$。因此 $D$ 作用在 $O(|x|^2)$ 上为零，于是
$$
D(f)=D(x^i)\frac{\partial f}{\partial x^i}(0).
$$
所以 $D=\sum_a a^i\partial_i$，其中 $a^i=D(x^i)$；坐标方向导数 $\partial_i$ 是 $n$ 维切空间的一组基。几何上，$D$ 就是“沿方向 $(a^1,\dots,a^n)$ 对函数求方向导数”。

### 2. Lie 括号公式中二阶项抵消

在坐标下计算
$$
[X,Y]f=X^i\partial_i(Y^j\partial_jf)-Y^j\partial_j(X^i\partial_if)
=X^i(\partial_iY^j)\partial_jf-Y^j(\partial_jX^i)\partial_if
+X^iY^j(\partial_i\partial_jf-\partial_j\partial_if).
$$
最后一项对称，为零；剩下部分正是 $(X^i\partial_iY^j-Y^i\partial_iX^j)\partial_jf$。这正是反对称组合把二阶算子降为一阶的原因；也由此可直接看出括号是向量场且满足 Jacobi 恒等式。

### 3. 不完备的流

对 $X=x^2\partial_x$，分离变量得
$$
\frac{dx}{x^2}=dt\implies -\frac1{x(t)}+\frac1{x_0}=t
\implies x(t)=\frac{x_0}{1-tx_0}.
$$
对任意 $x_0>0$，当 $t\to1/x_0$ 时 $x(t)\to+\infty$，在有限时间“跑出”$\mathbb R$，无法延拓为全实轴上的流。这说明局部流的存在性不能自动升级为整体流；紧致性（或向量场在无穷远处足够快地衰减）是常用的整体存在条件。

## 常见误区

- **误区：切向量就是 $\mathbb R^n$ 中的一个箭头。** → 正解：抽象流形上没有先验的“箭头”，切向量需通过曲线的相切类或导子定义；坐标图只把它暂时写成 $\mathbb R^n$ 中的向量。换坐标时它按 Jacobian 变换。
- **误区：$df_p=0$ 说明 $f$ 不光滑或没有方向导数。** → 正解：$df_p=0$ 只说明 $p$ 是临界点；$f$ 仍可光滑，只是在该点一阶变化为零，如高度函数在球极点。
- **误区：$TS^2$ 和 $S^2\times\mathbb R^2$ 一样是平凡的。** → 正解：若 $TS^2$ 平凡就有处处非零的光滑切向量场，与毛球定理矛盾。
- **误区：每个光滑向量场都有定义在所有 $t\in\mathbb R$ 上的流。** → 正解：未必；$x^2\partial_x$ 在 $\mathbb R$ 上的积分曲线于有限时刻发散。流只在某个最大开区间上存在。
- **误区：两个向量场逐点不平行就说明它们的流不交换。** → 正解：交换性由 Lie 括号刻画；$[X,Y]=0$ 等价于局部交换，坐标向量场即使线性无关，括号也为零。

## 自查问题

1. 如何说明 $p$ 处的导子一定可以写成 $\sum a^i\partial_i|_p$？切向量与速度如何对应？（见习题 #1）
2. 为什么 $TS^1$ 是平凡向量丛，而 $TS^2$ 不是？两者差别在哪里？（见习题 #2）
3. 求 $X=x^2\partial_x$ 的积分曲线与最大存在区间，并判断它是否完备。（见习题 #3）
4. 计算 $[X,Y]$（给定 $X=\partial_x$，$Y=x\partial_x+\partial_y$），并说明其几何含义。（见习题 #4）
5. 为什么紧致流形上的光滑向量场一定完备？证明中哪里用到紧致性？（见习题 #5）
