---
id: physics/electrodynamics/vector-calculus
title: 矢量分析与场论基础
subject: physics
course: 电动力学
courseSlug: electrodynamics
order: 1
difficulty: 2
prerequisites: [math/analysis/multivariable-differential]
related: [math/analysis/line-surface-integral]
tags: [矢量分析, 梯度, 散度, 旋度, 场论]
---

# 矢量分析与场论基础

## 定位

电动力学全书的数学语言。麦克斯韦方程组以散度、旋度写成微分形式，其积分形式依赖 Gauss、Stokes 定理。本节点系统整理梯度、散度、旋度、拉普拉斯算子、积分定理与 $\delta$ 函数，为后续边值问题、波动与相对论电动力学做准备。

## 知识清单

- 标量场与矢量场；等值面、场线
- 方向导数、梯度；积分与路径无关的条件
- 通量、散度与 Gauss 定理
- 环量、旋度与 Stokes 定理
- 拉普拉斯算子、调和函数
- 重要恒等式与算子运算规则
- Helmholtz 定理；势的引入与规范自由度
- 曲线/曲面/体积元与正交曲线坐标（球坐标、柱坐标）
- Dirac $\delta$ 函数与几个常用场（$1/r$、$1/r^2$）的散度

## 核心内容

### 1. 梯度与方向导数

标量场 $\phi(\mathbf r)$ 在方向 $\hat{\mathbf n}$ 上的方向导数为 $\nabla\phi\cdot\hat{\mathbf n}$，其中

$$
\nabla\phi=\left(\frac{\partial\phi}{\partial x},\frac{\partial\phi}{\partial y},\frac{\partial\phi}{\partial z}\right)
$$

是**梯度**。梯度方向是 $\phi$ 增长最快的方向，大小是最大变化率；$\nabla\phi$ 处处垂直于等值面。线积分 $\int_A^B\nabla\phi\cdot d\mathbf l=\phi(B)-\phi(A)$ 与路径无关，因此**保守场**等价于 $\nabla\times\mathbf E=0$（在单连通区域内）且 $\mathbf E=-\nabla\phi$。

### 2. 散度与 Gauss 定理

矢量场 $\mathbf A$ 的**散度**

$$
\nabla\cdot\mathbf A=\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}
$$

表示单位体积的净流出量。**Gauss 定理**

$$
\oint_S\mathbf A\cdot d\mathbf S=\int_V\nabla\cdot\mathbf A\,dV.
$$

物理意义：通量等于源的总量。以此把电磁学的高斯定律写成微分形式 $\nabla\cdot\mathbf D=\rho$。点电荷场 $\mathbf E=\frac{q}{4\pi\varepsilon_0}\frac{\hat{\mathbf r}}{r^2}$ 的散度为零（除原点），而含原点的球面通量为 $q/\varepsilon_0$，这需用三维 $\delta$ 函数表述：$\nabla\cdot\frac{\hat{\mathbf r}}{r^2}=4\pi\delta^{(3)}(\mathbf r)$。

### 3. 旋度与 Stokes 定理

**旋度**

$$
\nabla\times\mathbf A=
\begin{vmatrix}
\hat{\mathbf x}&\hat{\mathbf y}&\hat{\mathbf z}\\
\partial_x&\partial_y&\partial_z\\
A_x&A_y&A_z
\end{vmatrix}
$$

描述场的局部旋转（环量密度）。**Stokes 定理**

$$
\oint_C\mathbf A\cdot d\mathbf l=\iint_S(\nabla\times\mathbf A)\cdot d\mathbf S,
$$

$S$ 以 $C$ 为边界。含场源的场沿闭合回路有非零环量，例如载流导线 $\mathbf B\propto\hat{\boldsymbol\varphi}/r$ 的环量为 $\mu_0I$。这也给出安培环路定理 $\nabla\times\mathbf H=\mathbf J+\partial\mathbf D/\partial t$。

### 4. 恒等式与算子

常用恒等式：

$$
\nabla\times(\nabla\phi)=0,\qquad \nabla\cdot(\nabla\times\mathbf A)=0,
$$

$$
\nabla\cdot(\phi\mathbf A)=\nabla\phi\cdot\mathbf A+\phi\nabla\cdot\mathbf A,
$$

$$
\nabla\times(\phi\mathbf A)=\nabla\phi\times\mathbf A+\phi\nabla\times\mathbf A,
$$

$$
\nabla\times(\nabla\times\mathbf A)=\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A.
$$

$\nabla^2=\nabla\cdot\nabla$ 为拉普拉斯算子；满足 $\nabla^2\phi=0$ 的函数称为**调和函数**。另一关键恒等式：

$$
\nabla^2\left(\frac{1}{r}\right)=-4\pi\delta^{(3)}(\mathbf r),
$$

它把点源与库仑势联系起来，是泊松方程解与格林函数的基础。

### 5. Helmholtz 定理与势

**Helmholtz 定理**：在无穷远处足够快衰减的光滑矢量场，由它的散度和旋度（以及边界条件）唯一确定。由此把场分解为无旋部分与无散部分：

$$
\mathbf A=-\nabla\phi+\nabla\times\mathbf A_{\text{vector}},\qquad
\nabla\cdot\mathbf A_{\text{vector}}=0.
$$

电磁学中据此引入标势 $\phi$ 与矢势 $\mathbf A$：$\mathbf B=\nabla\times\mathbf A$（因 $\nabla\cdot\mathbf B=0$），$\mathbf E=-\nabla\phi-\partial\mathbf A/\partial t$（因 $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$）。

### 6. 正交曲线坐标

球坐标 $(r,\theta,\varphi)$：

$$
\nabla\phi=\hat{\mathbf r}\frac{\partial\phi}{\partial r}+\frac{\hat{\boldsymbol\theta}}{r}\frac{\partial\phi}{\partial\theta}+\frac{\hat{\boldsymbol\varphi}}{r\sin\theta}\frac{\partial\phi}{\partial\varphi},
$$

$$
\nabla\cdot\mathbf A=\frac{1}{r^2}\frac{\partial}{\partial r}(r^2A_r)+\frac{1}{r\sin\theta}\frac{\partial}{\partial\theta}(\sin\theta A_\theta)+\frac{1}{r\sin\theta}\frac{\partial A_\varphi}{\partial\varphi},
$$

$$
\nabla\times\mathbf A=\frac{1}{r\sin\theta}\left[\frac{\partial(\sin\theta A_\varphi)}{\partial\theta}-\frac{\partial A_\theta}{\partial\varphi}\right]\hat{\mathbf r}+\frac{1}{r}\left[\frac{1}{\sin\theta}\frac{\partial A_r}{\partial\varphi}-\frac{\partial(rA_\varphi)}{\partial r}\right]\hat{\boldsymbol\theta}+\frac{1}{r}\left[\frac{\partial(rA_\theta)}{\partial r}-\frac{\partial A_r}{\partial\theta}\right]\hat{\boldsymbol\varphi}.
$$

柱坐标 $(s,\varphi,z)$ 下 $\nabla\cdot\mathbf A=\frac1s\frac{\partial}{\partial s}(sA_s)+\frac1s\frac{\partial A_\varphi}{\partial\varphi}+\frac{\partial A_z}{\partial z}$。这些公式在求解轴对称边值问题与波的分离变量时直接使用。

## 关键推导与直觉

### Gauss 与 Stokes 定理的统一

两者都是微积分基本定理在高维的推广：局部“散度/旋度”的源密度积分起来等于边界上的“通量/环量”。散度衡量“源”，旋转衡量“涡”；一个矢量场在每一点的行为完全由这两类量刻画。物理上，电荷是 $\mathbf E$ 的源（散度），时变磁场是 $\mathbf E$ 的涡源（旋度），时变电场是 $\mathbf B$ 的涡源。

### 为什么点电荷的散度要用 $\delta$ 函数

$\mathbf E=q\hat{\mathbf r}/(4\pi\varepsilon_0r^2)$ 在 $r\ne0$ 处 $\nabla\cdot\mathbf E=0$，但通过任意包含电荷的封闭曲面通量为 $q/\varepsilon_0\ne0$。若只用普通函数，Gauss 定理会与这个物理事实矛盾；把 $\mathbf E$ 视为分布、引入 $\delta^{(3)}$，则 $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ 在分布意义下普遍成立。这是“源在一点”的数学表述。

### Helmholtz 分解与规范

Helmholtz 定理是引入势的依据：任意无散场可写成某矢量的旋度，任意无旋场可写成某标量的梯度。$\mathbf A$ 的旋度唯一确定为 $\mathbf B$，但 $\nabla\cdot\mathbf A$ 未被确定，因此可作规范变换 $\mathbf A\to\mathbf A+\nabla\chi$；选取 $\nabla\cdot\mathbf A=0$（库仑规范）或 $\nabla\cdot\mathbf A=-\mu_0\varepsilon_0\partial\phi/\partial t$（Lorenz 规范）可简化方程。这直接通向后面波动方程与辐射的求解。

## 常见误区

- **误区：$\mathbf E$ 由 $\mathbf E=-\nabla\phi$ 定义，所以任何情况都成立。** → 正解：一般含时情形 $\mathbf E=-\nabla\phi-\partial\mathbf A/\partial t$；$\mathbf E=-\nabla\phi$ 只在无旋（如静电）时成立。
- **误区：$\nabla\cdot\mathbf E=0$ 说明该处没有电荷。** → 正解：准确说是电荷密度为零；点电荷处的散度作为分布是 $\delta$ 函数，不能只看 $r\ne0$ 的区域。
- **误区：散度与旋度都为零的场一定是零场。** → 正解：在无穷远衰减的边界条件下由 Helmholtz 定理才是零；若不衰减，可能有常数场或拓扑非平凡场（如环形区域中的环流场）。
- **误区：将 $\nabla$ 当作普通矢量随意交换次序。** → 正解：$\nabla$ 作用在它右边所有量上；需用 Leibniz 律且注意叉乘次序，如 $\nabla\times(\phi\mathbf A)$ 中 $\nabla\phi\times\mathbf A$ 与 $\phi\nabla\times\mathbf A$ 都可能出现，符号不可想当然。
- **误区：球坐标里散度公式与直角坐标一样。** → 正解：有度量因子，出现 $\frac{1}{r^2}\partial_r(r^2A_r)$ 与 $1/(r\sin\theta)$ 因子，漏掉会导致点电荷场给出错误散度。

## 自查问题

1. 用 Gauss 定理计算点电荷场的散度，并解释为何必须引入 $\delta$ 函数。
2. 证明 $\nabla\times(\nabla\phi)=0$ 与 $\nabla\cdot(\nabla\times\mathbf A)=0$。
3. Helmholtz 定理说了什么？它如何为引入标势与矢势提供依据？
4. 写出球坐标中的散度与旋度，并用它验证 $\nabla\cdot\frac{\hat{\mathbf r}}{r^2}=0$ 在 $r\ne0$ 成立。
5. 为什么 $\mathbf E=-\nabla\phi$ 只在无旋情形适用？含时情形应如何修改？
