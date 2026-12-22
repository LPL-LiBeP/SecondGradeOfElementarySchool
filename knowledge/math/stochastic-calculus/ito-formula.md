---
id: math/stochastic-calculus/ito-formula
title: Itô 公式与乘积法则
subject: math
course: 随机分析
courseSlug: stochastic-calculus
order: 3
difficulty: 4
prerequisites: [math/stochastic-calculus/ito-integral]
related: []
tags: [Itô公式, 二次变差, 乘积法则, 随机指数]
---

# Itô 公式与乘积法则

## 定位

Itô 公式是随机分析的链式法则，地位相当于经典微积分中的变量替换公式，但它比链式法则多出一项二阶修正，修正项来自半鞅的二次变差。没有 Itô 公式，就无法直接计算 $\int H\,dB$ 以外的随机积分、无法解随机微分方程，也无法进行测度变换。本节点在 Itô 积分之后建立这一“随机链式法则”及乘积法则、随机指数，为后面的随机微分方程与 Girsanov 定理提供计算工具。

## 知识清单

- 连续半鞅及其分解 $X=X_0+M+A$（局部鞅加有限变差）；
- Itô 公式：一维、含时、向量值版本；
- 二次变差与互变差的计算规则；
- 乘积法则与分部积分公式；
- Itô 公式的 Taylor 展开直觉；
- 随机指数（Doléans–Dade 指数）与指数鞅；
- 线性随机微分方程与几何 Brownian 运动的解；
- Lévy 特征刻画（连续局部鞅、二次变差为 $t$）。

## 核心内容

### 1. 半鞅与 Itô 公式

一个适应过程 $X$ 称为连续**半鞅**，若它可分解为

$$X_t=X_0+M_t+A_t,$$

其中 $M$ 是连续局部鞅，$A$ 是连续有限变差过程。若 $X$ 是下鞅，则 $A$ 可取非降；一般的半鞅中 $A$ 不必单调。二次变差只来自鞅部分：$\langle X\rangle_t=\langle M\rangle_t$；若 $X$ 有有限变差部分，其二次变差为零。对两个半鞅，互变差 $\langle X,Y\rangle$ 只取决于它们的局部鞅部分。

**定理（Itô 公式）** 设 $X$ 是连续半鞅，$f\in C^{1,2}(\mathbb R_+\times\mathbb R)$（关于 $t$ 一阶连续可微、关于 $x$ 二阶连续可微），则

$$f(t,X_t)=f(0,X_0)+\int_0^t f_t(s,X_s)\,ds+\int_0^t f_x(s,X_s)\,dX_s+\frac12\int_0^t f_{xx}(s,X_s)\,d\langle X\rangle_s.$$

特别地，当 $dX_t=b_t\,dt+\sigma_t\,dB_t$ 时 $\langle X\rangle_t=\int_0^t\sigma_s^2ds$，公式成为

$$df(t,X_t)=\Bigl(f_t+b_tf_x+\tfrac12\sigma_t^2f_{xx}\Bigr)dt+f_x\sigma_t\,dB_t.$$

对于 $n$ 维连续半鞅 $X=(X^1,\dots,X^n)$ 与 $f\in C^{1,2}(\mathbb R_+\times\mathbb R^n)$，相应地

$$df(t,X_t)=f_t\,dt+\sum_i f_i\,dX^i+\frac12\sum_{i,j}f_{ij}\,d\langle X^i,X^j\rangle,$$

其中 $f_i=\partial_i f$、$f_{ij}=\partial_i\partial_j f$ 在 $(t,X_t)$ 处取值。这里 $d\langle X^i,X^j\rangle$ 就是互变差测度，指标 $i,j$ 要全部求和；当 $X^i,X^j$ 相互独立时该项为零，当 $X^i=X^j$ 时回到 $\langle X\rangle$。若 $X$ 带跳，公式还要加上跳跃项（见跳跃过程节点）。

一个常被引用的特例是 $f(t,x)=x^2$：由 $\langle B\rangle_t=t$，

$$B_t^2=2\int_0^t B_s\,dB_s+t,$$

即 $\int_0^t B_s\,dB_s=\frac12(B_t^2-t)$。这里多出的 $t$ 正是“二阶项”$\frac12\int 2\,d\langle B\rangle_s$。

### 2. 乘积法则与分部积分

设 $X,Y$ 为连续半鞅，取 $f(x,y)=xy$，由二维 Itô 公式立刻得到**乘积法则**

$$d(X_tY_t)=X_t\,dY_t+Y_t\,dX_t+d\langle X,Y\rangle_t.$$

等价地，**分部积分公式**为

$$X_tY_t=X_0Y_0+\int_0^t X_s\,dY_s+\int_0^t Y_s\,dX_s+\langle X,Y\rangle_t.$$

与经典微积分的乘积法则相比，多出的 $\langle X,Y\rangle_t$ 是“随机修正项”。当 $X,Y$ 之一是有限变差过程时，$\langle X,Y\rangle=0$，公式退化为经典形式；当 $Y=X=B$ 时，$\langle B,B\rangle_t=t$，公式变为 $d(B_t^2)=2B_t\,dB_t+dt$。这一步是从 Itô 积分进入 Itô 公式的最短通道。

### 3. Itô 公式的乘法表与直觉

在形式上，把半鞅的增量记作 $dX$、$dB$，可写出如下记忆用的乘法规则：

$$dt\cdot dt=0,\qquad dt\cdot dB=0,\qquad (dB)^2=dt.$$

它的含义并非逐条路径上的等式，而是二次变差极限：在分割上 $\sum(\Delta B_i)^2\to t$，而 $\sum(\Delta t)^2\to0$、$\sum \Delta t_i\Delta B_i\to0$。在 Taylor 展开

$$f(t+dt,B+dB)-f(t,B)=f_tdt+f_xdB+\frac12 f_{xx}(dB)^2+\cdots$$

中，一阶项经 $L^2$ 极限成为 Itô 积分与 Lebesgue 积分，而二阶项 $\frac12f_{xx}(dB)^2$ 因为 $(dB)^2\sim dt$ 存活下来；三阶及以上项的高阶变差趋于零（$(\Delta B_i)^3$ 的绝对值之和的阶约为 $n^{-1/2}$，且各阶矩相加后消失）。这就是 Itô 公式“比链式法则多一个二阶项”的来源。

值得注意的是，二阶项中的 $f_{xx}$ 与 $d\langle X\rangle$ 只涉及连续鞅部分的二次变差；由 Lebesgue 分解，连续局部鞅与有限变差过程的和中，只有局部鞅部分贡献二次变差。对于有限变差过程 $X$，$\langle X\rangle=0$，Itô 公式退化为经典的变量替换公式。

### 4. 随机指数与线性方程

设 $M$ 是连续局部鞅，$M_0=0$。由 Itô 公式可验证

$$\mathcal E(M)_t:=\exp\Bigl(M_t-\frac12\langle M\rangle_t\Bigr)$$

满足

$$d\mathcal E(M)_t=\mathcal E(M)_t\,dM_t.$$

事实上，令 $Z_t=\exp(M_t-\frac12\langle M\rangle_t)$，则

$$dZ_t=Z_t\,dM_t+\frac12Z_t\,d\langle M\rangle_t-\frac12Z_t\,d\langle M\rangle_t=Z_t\,dM_t.$$

因此 $\mathcal E(M)$ 是连续局部鞅。$M$ 为局部鞅时 $\mathcal E(M)$ 一般只是局部鞅；若满足 Novikov 条件

$$\mathbb E\exp\Bigl(\frac12\langle M\rangle_T\Bigr)<\infty,$$

则 $(\mathcal E(M)_t)_{0\le t\le T}$ 是一致可积鞅。对连续半鞅 $X$，其 Doléans–Dade 指数定义为 $\mathcal E(X)_t=\exp(X_t-X_0-\frac12\langle X^c\rangle_t)$，它满足 $d\mathcal E(X)=\mathcal E(X)\,dX$；随机指数是解线性 SDE 的工具。

**几何 Brownian 运动：** 方程

$$dS_t=\mu S_t\,dt+\sigma S_t\,dB_t,\qquad S_0>0$$

的解为

$$S_t=S_0\exp\Bigl(\Bigl(\mu-\frac12\sigma^2\Bigr)t+\sigma B_t\Bigr)=S_0\,\mathcal E(\mu t+\sigma B)_t.$$

验证：令 $Y_t=(\mu-\frac12\sigma^2)t+\sigma B_t$，则 $dY=\sigma dB+(\mu-\frac12\sigma^2)dt$，$\langle Y^c\rangle_t=\sigma^2t$，故 $d(e^{Y})=\dots$ 代入得 $dS=\mu S\,dt+\sigma S\,dB$。注意指数中的 $-\frac12\sigma^2 t$ 是 Itô 修正项，不能省去。

**指数鞅：** 对常数 $\lambda$，$Z_t=\exp(\lambda B_t-\frac12\lambda^2t)=\mathcal E(\lambda B)_t$ 满足 $dZ_t=\lambda Z_t\,dB_t$，对每个有限时域是鞅；但 $(\mathcal E(\lambda B)_t)_{t\ge0}$ 一般不是一致可积的（虽然 $\mathbb E Z_t=1$）。

### 5. 计算例子与 Lévy 特征刻画

- $f(x)=x^2$：$dB_t^2=2B_t\,dB_t+dt$；
- $f(x)=x^3$：$dB_t^3=3B_t^2\,dB_t+3B_t\,dt$；
- $f(x)=e^{\lambda x}$：$de^{\lambda B_t}=\lambda e^{\lambda B_t}dB_t+\frac12\lambda^2e^{\lambda B_t}dt$，因此 $e^{\lambda B_t}$ 不是鞅（有漂移），而 $e^{\lambda B_t-\frac12\lambda^2t}$ 是鞅；
- 对 $M_t=\int_0^t H_s\,dB_s$，有
  $$df(M_t)=f'(M_t)H_t\,dB_t+\frac12f''(M_t)H_t^2\,dt,$$
  故 $\langle f(M)\rangle_t=\int_0^t f'(M_s)^2H_s^2\,ds$。
- **Lévy 特征刻画：** 若 $M$ 是连续局部鞅，$M_0=0$ 且 $\langle M\rangle_t=t$ a.s.，则 $M$ 是 Brownian 运动（有限维分布为高斯、增量独立）。

## 关键推导与直觉

**Taylor 展开如何产生 Itô 修正。** 在分割 $0=t_0<\cdots<t_n=t$ 上写

$$f(X_t)-f(X_0)=\sum_i\bigl[f(X_{t_{i+1}})-f(X_{t_i})\bigr],$$

对每一项展开到二阶：

$$\Delta f=f'(X_{t_i})\Delta X+\frac12f''(X_{t_i})(\Delta X)^2+o(|\Delta X|^2).$$

当分割加密，第一项成为 Itô 积分 $\int f'\,dX$；第二项中的 $(\Delta X)^2$ 的和趋于 $\Delta\langle X\rangle$，于是给出 $\frac12\int f''\,d\langle X\rangle$。与经典情形不同，$(\Delta X)^2$ 不是高阶小量，因为 Brownian 增量的平方累积为有限量；这是随机链式法则多出修正项的本质。

**乘积法则的推导。** 取 $f(x,y)=xy$，按二维 Itô 公式，$f_{xy}=1$，故
$$d(XY)=X\,dY+Y\,dX+d\langle X,Y\rangle.$$
等价地，由 $(X+Y)^2-X^2-Y^2$ 的 Itô 公式并除以 $2$ 也可得。对于 $X=Y=B$，$d\langle B,B\rangle=dt$，得到 $d(B^2)=2B\,dB+dt$。这再次显示出：在随机乘积法则中，虽然 $\langle B\rangle$ 本身是有限变差，但它的增量在二阶项里真实地出现。

**随机指数的漂移抵消。** 对 $Z=\exp(\lambda B-\frac12\lambda^2t)$，Itô 公式给出
$$dZ=Z\Bigl(-\frac12\lambda^2dt+\lambda dB+\frac12\lambda^2dt\Bigr)=\lambda Z\,dB.$$
漂移项恰好被 $-\frac12\lambda^2dt$ 抵消，因此 $Z$ 是局部鞅；这一“把指数过程的二次变差修正减掉”的结构，就是指数鞅与 Girsanov 定理中密度过程的基本直觉。

## 常见误区

- **误区：Itô 公式就是经典链式法则，$df=f'\,dX$。** 正解：连续半鞅必须加上 $\frac12f''d\langle X\rangle$；对 $B$ 有 $d(B^2)=2B\,dB+dt$，而不是 $2B\,dB$。
- **误区：$(dB)^2=dt$ 是路径上逐点成立的代数等式。** 正解：它是二次变差的极限法则，只在积分（和、极限）意义下使用；不能把 Brownian 路径当作可微函数，也不能对 $dB$ 做通常的除法。
- **误区：有限变差部分的二次变差也应计入。** 正解：有限变差过程的二次变差为零；只有连续局部鞅部分贡献 $\langle X\rangle$，因此 Itô 公式中的二阶项只依赖鞅部分的二次变差。
- **误区：$e^{\lambda B_t}$ 是指数鞅。** 正解：$e^{\lambda B_t}$ 有漂移；必须减去 $\frac12\lambda^2t$，即 $\mathcal E(\lambda B)_t$，才是（局部）鞅。
- **误区：两个半鞅的乘积法则与经典一样，不含交叉变差。** 正解：多出 $d\langle X,Y\rangle$；只有当至少一个是有限变差过程时它才为零，$X=Y=B$ 时为 $dt$。
- **误区：随机指数总是鞅。** 正解：对局部鞅 $M$，$\mathcal E(M)$ 一般只是局部鞅；需要 Novikov（或 Kazamaki）条件等来保证一致可积性；$\mathcal E(M)$ 成为真鞅的条件不能省略。
- **误区：几何 Brownian 运动的指数是 $\mu t+\sigma B_t$。** 正解：必须写成 $(\mu-\frac12\sigma^2)t+\sigma B_t$；缺少的 $-\frac12\sigma^2t$ 正是 Itô 修正，否则 $S$ 不满足所给 SDE。
- **误区：带跳半鞅的 Itô 公式与连续情形完全一样。** 正解：跳跃处要加入跳跃项（$\Delta f-f'\Delta X$ 等）；连续情形只是没有这一项的特例。

## 自查问题

1. 写出连续半鞅的 Itô 公式，并说明二阶项 $\frac12\int f''d\langle X\rangle$ 的来源。
2. 由 Itô 公式推导乘积法则与分部积分公式，并计算 $B_t^3$ 的微分。
3. 验证 $\mathcal E(M)_t=\exp(M_t-\frac12\langle M\rangle_t)$ 满足 $d\mathcal E(M)=\mathcal E(M)dM$，并说明它何时为一致可积鞅。
4. 解方程 $dS=\mu Sdt+\sigma SdB$，解释解中 $-\frac12\sigma^2t$ 的来源。
5. 举例说明 Itô 公式中 $(dB)^2=dt$ 与经典乘法表的不同，并解释 Lévy 特征刻画的意义。

以上问题的详细解答与相关练习见 `math/stochastic-calculus/ito-formula` 的习题。