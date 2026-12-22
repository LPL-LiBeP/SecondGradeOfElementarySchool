---
id: math/ode/systems-series
title: 线性方程组与级数解法
subject: math
course: 常微分方程
courseSlug: ode
order: 5
difficulty: 4
prerequisites: [math/ode/constant-coefficient, math/algebra/eigenvalues-jordan]
related: []
tags: [一阶方程组, 矩阵指数, 幂级数解法, 特殊函数]
---

# 线性方程组与级数解法

## 定位

本节把高阶线性方程纳入统一框架：任意 \(n\) 阶线性方程都可写成一阶线性方程组 $X'=A(t)X+B(t)$，常系数情形用矩阵指数 $e^{At}$ 求解；当系数变号或方程具有奇点时，则用幂级数（待定系数）或 Frobenius 级数求解，并由此得到 Bessel、Legendre 等特殊函数。本节点把线性代数中的特征值、Jordan 标准形、矩阵指数与微分方程的解结构连接起来，同时引入"级数解在常点与奇点附近的不同行为"这一分析观点。它是高阶线性方程的推广（对应前节点的维数理论在向量情形下的版本），也是后续边值问题、数学物理方法的前奏。

## 知识清单

- 一阶线性方程组 $X'=A(t)X+B(t)$ 与齐次/非齐次解结构
- 基解矩阵、Wronskian 与 Liouville 公式
- 常系数方程组：矩阵指数 $e^{At}$ 的定义与性质
- 对角化、Jordan 标准形求 $e^{At}$；$2\times2$ 相图分类
- 高阶方程化为方程组、消元法
- 变系数情形与 $A(t)$ 可交换时的指数；Floquet 理论简述
- 幂级数解法：常点、递推公式、收敛半径
- Frobenius 级数：正则奇点、指标方程、Bessel 与 Legendre 方程

## 核心内容

### 一阶线性方程组的一般理论

考虑
$$X'=A(t)X+B(t),\qquad X(t_0)=X_0,$$
其中 $X\in\mathbb R^n$（或 $\mathbb C^n$），$A(t)$ 为 $n\times n$ 矩阵，$A,B$ 在区间 $I$ 上连续。对应的齐次方程 $X'=A(t)X$：若 $\Phi(t)$ 是 $n\times n$ 矩阵，其每一列都是解，且 $\Phi(t_0)$ 可逆（等价于列向量线性无关），则称 $\Phi$ 为**基解矩阵**。齐次通解为 $X=\Phi(t)C$（$C$ 为常向量）；非齐次通解为
$$X(t)=\Phi(t)C+\Phi(t)\int_{t_0}^{t}\Phi^{-1}(s)B(s)\,\mathrm ds,$$
这可通过常数变易法验证。$\Phi$ 的行列式 $W=\det\Phi$ 满足 **Liouville 公式**
$$W(t)=W(t_0)\exp\Big(\int_{t_0}^{t}\operatorname{tr}A(s)\,\mathrm ds\Big).$$
它推广了高阶方程的 Abel 恒等式（$a_1=-\operatorname{tr}A$ 当方程已化为一阶方程组时），并保证 $\Phi(t)$ 可逆性在区间内保持。

### 常系数方程组与矩阵指数

对 $X'=AX$（$A$ 为常矩阵），初值问题的解为 $X(t)=e^{A(t-t_0)}X_0$，其中矩阵指数定义为
$$e^{At}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}=\sum_{k=0}^\infty\frac{(At)^k}{k!},$$
级数对任意方阵绝对收敛（因为 $\|A^k\|\le\|A\|^k$）。基本性质：
- $e^{A(t+s)}=e^{At}e^{As}$，$e^{0}=I$，$(e^{At})^{-1}=e^{-At}$。
- **$e^{A+B}=e^Ae^B$ 当且仅当 $AB=BA$**（至少一边成立；一般不对易时不成立）。
- $\frac{\mathrm d}{\mathrm dt}e^{At}=Ae^{At}=e^{At}A$。
- 若 $A$ 可对角化 $A=P\Lambda P^{-1}$，则 $e^{At}=Pe^{\Lambda t}P^{-1}$，且
$$e^{\Lambda t}=\operatorname{diag}(e^{\lambda_1t},\dots,e^{\lambda_nt}).$$

**Jordan 情形**：设 $A$ 有 Jordan 分解 $A=PJP^{-1}$，块 $J_i=\lambda_iI+N_i$（$N_i$ 为幂零上三角块，$N_i^{m}=0$ 若块大小为 $m$）。因为 $\lambda_iI$ 与 $N_i$ 可交换，
$$e^{J_it}=e^{\lambda_it}e^{N_it}=e^{\lambda_it}\Big(I+tN_i+\frac{t^2}{2!}N_i^2+\cdots+\frac{t^{m-1}}{(m-1)!}N_i^{m-1}\Big),$$
只需要有限项，这是 Jordan 块的具体公式。例：$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，$A=I+N$，$N^2=0$，$e^{At}=e^t\begin{pmatrix}1&t\\0&1\end{pmatrix}$；初值 $X(0)=(0,1)^{\mathsf T}$ 得 $X=(te^t,e^t)^{\mathsf T}$。

**$2\times2$ 实矩阵的相图分类**：设 $A$ 的特征值 $\lambda_1,\lambda_2$（或共轭复根 $\alpha\pm i\beta$）。
- 异号实根：**鞍点**（不稳定）。
- 同号实根且均为负：**稳定节点**；均为正：**不稳定节点**。
- 复根且 $\alpha<0$：**稳定焦点**（螺旋收敛）；$\alpha>0$：不稳定焦点；$\alpha=0$：**中心**（周期闭合轨道）。
- 重根：可能为节点或退化节点，需看 Jordan 块。

**化高阶方程为方程组**：$y^{(n)}+a_1y^{(n-1)}+\cdots+a_ny=0$，令 $X=(y,y',\dots,y^{(n-1)})^{\mathsf T}$，则
$$A=\begin{pmatrix}0&1&0&\cdots&0\\0&0&1&\cdots&0\\\vdots&&&\ddots&1\\-a_n&-a_{n-1}&\cdots&-a_1\end{pmatrix}.$$
这使常系数高阶方程的解可统一写成 $e^{At}$ 的形式；特征多项式即 $|A-\lambda I|=0$，与特征方程一致。**消元法**：对 $2\times2$ 方程组可消去一个变量得到二阶方程，例如 $X'=AX$ 中 $x_1''-\operatorname{tr}(A)x_1'+\det(A)x_1=0$。注意消元可能引入伪解（增广变量），最后需回代检验。

### 变系数情形与 Floquet 理论

$X'=A(t)X$ 的解一般不能写成 $e^{\int A}$：仅当 $A(t)$ 与 $\int A$ 可交换（例如 $A(t)$ 彼此交换）时才有
$$\Phi(t)=\exp\Big(\int_{t_0}^tA(s)\,\mathrm ds\Big).$$
一般情形只能用数值积分或级数/Picard 迭代。若 $A(t)$ 是周期为 $T$ 的连续矩阵，Floquet 理论指出：基解矩阵可写成 $\Phi(t)=\Psi(t)e^{tR}$，其中 $\Psi$ 周期为 $T$、$R$ 为常矩阵（monodromy 矩阵 $\Phi(T)$ 的对数）；解的增长/衰减由 $R$（或 $\Phi(T)$）的特征值（乘子）决定。这是周期性参数系统稳定性的理论基础，也解释了马蒂厄方程等问题的复杂行为。

### 幂级数解法

对变系数方程，若系数在 $x_0$ 处解析，可用幂级数 $y=\sum_{k=0}^\infty a_k(x-x_0)^k$ 求解。把方程写成标准形
$$y''+p(x)y'+q(x)y=0,$$
若 $p,q$ 在 $x_0$ 解析，则 $x_0$ 为**常点**，解可展为幂级数，收敛半径至少为到最近奇点的距离；代入逐项比较得**递推公式**，一般可自由选择 $a_0,a_1$，其余由递推决定。例：$y''+y=0$ 在 $x_0=0$（$p=0,q=1$ 解析），代入得 $(k+2)(k+1)a_{k+2}+a_k=0$，即 $a_{k+2}=-\frac{a_k}{(k+2)(k+1)}$，取 $a_0=1,a_1=0$ 得 $a_{2m}=(-1)^m/(2m)!$，即 $\cos x$；取 $a_0=0,a_1=1$ 得 $\sin x$。递推中若遇到 $a_k$ 与前面系数奇偶分离，就是解分成奇偶两个级数。

若 $x_0$ 是奇点，但 $xp(x)$ 与 $x^2q(x)$ 在 $x_0$ 解析，则称 $x_0$ 为**正则奇点**（Frobenius 型）。取 $x_0=0$ 不失一般性，令
$$p_0=\lim_{x\to0}xp(x),\qquad q_0=\lim_{x\to0}x^2q(x),$$
则**指标方程**为
$$r(r-1)+p_0r+q_0=0,$$
其根 $r_1,r_2$ 决定解在 $x=0$ 附近的性态。Frobenius 级数 $y=x^r\sum_{k=0}^\infty a_kx^k$（$a_0\ne0$）代入后由最低次幂给出指标方程，其余按递推确定。三种情形：
- $r_1-r_2$ 非整数：两个独立解均为 $x^{r_i}\sum a_kx^k$ 形式。
- $r_1=r_2$：第二个解需含 $\ln x$ 项（$y_2=y_1\ln x+x^{r_1}\sum b_kx^k$）。
- $r_1-r_2$ 为正整数：较大根给出一个 Frobenius 解，另一个可能含 $\ln x$（要看递推是否退化；可能仍为 Frobenius 级数）。
收敛域为去掉最近其他奇点后的区间。

### 两个典型特殊函数方程

**Bessel 方程**（阶 $\nu$）：
$$x^2y''+xy'+(x^2-\nu^2)y=0 .$$
$x=0$ 为正则奇点：$p(x)=1/x$，$q(x)=1-\nu^2/x^2$，$p_0=1$，$q_0=-\nu^2$，指标方程为
$$r(r-1)+r-\nu^2=r^2-\nu^2=0\ \Longrightarrow\ r=\pm\nu.$$
取 $r=\nu\ge0$，Frobenius 级数给出
$$J_\nu(x)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac x2\Big)^{2k+\nu},$$
称为第一类 Bessel 函数；$J_\nu$ 在 $x=0$ 附近性态为 $x^\nu$，在无穷远振荡衰减（$O(x^{-1/2})$）。$\nu$ 非整数时 $J_\nu$ 与 $J_{-\nu}$ 线性无关；$\nu$ 为整数时二者相关，第二解为第二类 Bessel 函数 $Y_\nu$（含 $\ln x$ 与负幂项）。Bessel 函数出现在圆盘、圆柱区域的 Laplace 方程分离变量、波动方程等问题中。

**Legendre 方程**：
$$(1-x^2)y''-2xy'+l(l+1)y=0 .$$
写成标准形 $p(x)=-\frac{2x}{1-x^2}$、$q(x)=\frac{l(l+1)}{1-x^2}$，奇点为 $x=\pm1$。在 $x=0$ 处为常点，幂级数解收敛半径至少为 1。当 $l$ 为非负整数时，解在 $x=\pm1$ 有界的那支退化为多项式 $P_l(x)$（Legendre 多项式），它们在 $[-1,1]$ 上关于权 1 正交：
$$\int_{-1}^{1}P_m(x)P_l(x)\,\mathrm dx=\frac{2}{2l+1}\delta_{ml},$$
这是球坐标分离变量、量子力学角动量（$l$ 量子数）等问题的核心对象。Frobenius 方法在 $x=1$ 处给出指标 $r=0$ 与 $r=1+\cdots$（因为其中一个解含 $\ln(1-x)$），它与"多项式解"的条件是同一件事的不同表述。

## 关键推导与直觉

**1. 为什么 $e^{At}$ 是解。** 级数逐项求导：
$$\frac{\mathrm d}{\mathrm dt}e^{At}=\sum_{k=1}^\infty\frac{k t^{k-1}A^k}{k!}=\sum_{j=0}^\infty\frac{t^jA^{j+1}}{j!}=Ae^{At},$$
由于 $A$ 与 $A^k$ 可交换，左右导数的乘积次序无碍；初值 $e^{A\cdot0}=I$。由解的存在唯一性，$e^{At}x_0$ 是初值问题的唯一解，这完成了构造。类似地，$e^{At}e^{As}$ 与 $e^{A(t+s)}$ 满足同一初值问题（关于 $t$ 的方程与 $s=0$ 初值），故相等；而对 $e^{A+B}$，只有 $A,B$ 可交换时两个展开的乘积才能逐项合并。

**2. Jordan 块的对数/指数：为什么只有有限项。** 若 $N^m=0$，则 $e^{Nt}=\sum_{k=0}^{m-1}(tN)^k/k!$ 是多项式。几何上，Jordan 块意味着特征向量方向不足、广义特征向量形成"链"；解中会出现 $t^{k}e^{\lambda t}$ 项，对应高阶方程重根时的 $x^ke^{rx}$ 解族。这统一解释了"重根乘 $x^k$"与"不可对角化时的多项式因子"：都是 Jordan 链的体现。

**3. Frobenius 指标方程的来源。** 把 $y=x^r\sum_{k\ge0}a_kx^k$ 代入 $x^2y''+xP(x)y'+Q(x)y=0$，其中 $P,Q$ 在 $0$ 解析。最低次幂 $x^r$ 项的系数给出
$$\big[r(r-1)+p_0r+q_0\big]a_0=0 .$$
由于 $a_0\ne0$，括号必为零，这就是指标方程。余下的幂次 $x^{r+k}$ 逐级确定 $a_k$；若递推中分母 $r+k$ 对应的因子为零（即 $r_1-r_2$ 为整数且两个根相差到这个位置），则递推破坏、需要引入 $\ln x$ 来补一个独立解。这也是 Bessel 方程 $\nu\in\mathbb Z$ 时出现第二类函数的原因。

## 常见误区

- $e^{A+B}=e^Ae^B$ 总成立 → 仅当 $AB=BA$；矩阵指数是"解耦"的代数工具，但对易性不能省。
- 矩阵指数按元素逐个 $e^{a_{ij}}$ 计算 → $e^A$ 是矩阵级数，不是元素取指数；$e^A$ 的对角元也不简单是 $e^{a_{ii}}$。
- 任意 $X'=A(t)X$ 的解写成 $e^{\int A(t)\mathrm dt}$ → 仅当不同时刻的 $A(t)$ 可交换时才成立；变系数一般需修正（ Magnus 展开、数值法）。
- Jordan 块的 $e^{Jt}$ 需无穷项 → 幂零部分使级数截断；但实际计算中 $t$ 很大时仍可能数值不稳定。
- 消元法得到的二阶方程通解就是全部解 → 消元可能丢失分量对应关系或引出伪解，要回代原方程组。
- 幂级数解在常点处必在**所有** $x$ 上收敛 → 收敛半径受最近奇点限制；如 $y''+\frac{1}{1-x^2}y=0$ 在 $0$ 处常点，但收敛半径只有 1。
- 指标方程的根可以直接用来写两个解 → 根相等或差整数时需检查是否出现对数项，不能直接套 Frobenius 级数；$\nu$ 为整数时 $J_{-\nu}$ 与 $J_\nu$ 不独立。
- $P_l$ 的正交性对任意 $l$ 成立 → 只有 $l$ 为非负整数且取"无奇性"的多项式解时得到完整 Theorem 的正交族；正交性来自 Sturm–Liouville 结构。

## 自查问题

1. 基解矩阵与一般解怎么表示？非齐次情形的常数变易公式是什么？（见习题 `systems-series#1`、`systems-series#7`）
2. $e^{At}$ 如何计算？Jordan 块情形怎么处理？（见 `systems-series#4`、`systems-series#3`）
3. $2\times2$ 常系数方程组的特征值如何分类相图？（见 `systems-series#2`、`systems-series#8`）
4. 为什么 $e^{A+B}\ne e^Ae^B$ 一般成立？何时相等？（见 `systems-series#1`）
5. 常点与正则奇点的 Frobenius 级数解有何区别？指标方程如何得到？（见 `systems-series#5`、`systems-series#6`）
