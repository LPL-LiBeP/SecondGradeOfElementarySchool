---
id: math/analysis/line-surface-integral
title: 曲线积分与曲面积分
subject: math
course: 数学分析
courseSlug: analysis
order: 14
difficulty: 4
prerequisites: [math/analysis/multiple-integral]
related: [math/analysis/parametric-integral, physics/electromagnetism/maxwell-equations]
tags: [曲线积分, 曲面积分, Green公式, Gauss公式, Stokes公式]
---

# 曲线积分与曲面积分

## 定位

把积分推广到曲线与曲面上：第一类曲线/曲面积分是"沿曲线/曲面的总量"（如弧长、质量、通量），第二类是向量场沿曲线或曲面的"环量/通量"。Green、Gauss、Stokes 三个公式把低维积分与高维积分联系起来，是场论与微分形式的雏形，也是电学、流体中守恒律的数学表达。

## 知识清单

- 第一类曲线积分（对弧长）与参数化
- 第二类曲线积分（对坐标）与定向
- 两类曲线积分的关系
- Green 公式与平面区域的面积公式
- 曲线积分与路径无关的条件、势函数
- 第一类曲面积分（对面积）
- 第二类曲面积分（对坐标）与定向
- Gauss 公式、Stokes 公式
- 典型物理意义：环量、通量

## 核心内容

### 1. 第一类曲线积分

设 $L$ 是平面或空间中的光滑曲线，$f$ 在 $L$ 上有界连续。把 $L$ 分成小段弧 $\Delta s_i$，作黎曼和 $\sum f(\xi_i,\eta_i)\Delta s_i$，当最大直径趋于 $0$ 时极限为

$$
\int_L f(x,y)\,ds.
$$

它**与方向无关**。若 $L$ 的光滑参数方程为 $x=x(t)$，$y=y(t)$，$\alpha\le t\le\beta$，则

$$
\int_L f(x,y)\,ds=\int_\alpha^\beta f(x(t),y(t))\sqrt{x'(t)^2+y'(t)^2}\,dt.
$$

空间曲线 $x=x(t),y=y(t),z=z(t)$ 相应乘 $\sqrt{x'^2+y'^2+z'^2}$。弧长就是被积函数为 $1$ 的情形。第一类曲线积分的物理意义：线密度为 $f$ 的曲线质量、质心等。

### 2. 第二类曲线积分

设向量场 $\boldsymbol F=(P,Q)$，有向光滑曲线 $L$ 从 $A$ 到 $B$。把 $L$ 分成小段，位移向量 $(\Delta x_i,\Delta y_i)$，作和 $\sum(P(\xi_i,\eta_i)\Delta x_i+Q(\xi_i,\eta_i)\Delta y_i)$，极限为

$$
\int_L P\,dx+Q\,dy\quad(\text{或}\ \int_L\boldsymbol F\cdot d\boldsymbol r).
$$

它与方向有关：反向则变号。若参数方程为 $x=x(t),y=y(t)$，$t$ 从 $\alpha$ 到 $\beta$（对应起点到终点），则

$$
\int_L P\,dx+Q\,dy=\int_\alpha^\beta\left(P\,x'(t)+Q\,y'(t)\right)dt.
$$

**两类积分的关系**：若 $\boldsymbol n=(\cos\alpha,\cos\beta)$ 是 $L$ 的单位切向量（指向给定方向），则

$$
\int_L P\,dx+Q\,dy=\int_L(P\cos\alpha+Q\cos\beta)\,ds.
$$

即第二类积分是第一类积分中把方向信息并入切向量后的形式。物理意义：$\int_L\boldsymbol F\cdot d\boldsymbol r$ 是力沿曲线的功，或向量场的环量。

### 3. Green 公式

设 $D$ 是平面有界闭区域，边界 $\partial D$ 由有限条分段光滑的简单闭曲线组成，$P,Q$ 在 $D$ 上有连续偏导数。约定 $\partial D$ 的**正向**为：沿边界行走时区域在左侧。则

$$
\oint_{\partial D^+}P\,dx+Q\,dy
=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy.
$$

应用：

- 取 $P=-y$、$Q=0$ 得面积 $S=\iint_D dx\,dy=\oint_{\partial D}-y\,dx$；取 $P=0$、$Q=x$ 得 $S=\oint x\,dy$；两者各半得 $S=\frac12\oint(x\,dy-y\,dx)$。
- 若 $D$ 内有奇点（如被积表达式有 $1/(x^2+y^2)$ 类奇异），不能直接套 Green 公式，须挖去小圆后对多连通区域使用并令小圆半径趋于 $0$。

### 4. 曲线积分与路径无关

设 $D$ 是单连通区域，$P,Q$ 在 $D$ 内有连续偏导数。则以下等价：

1. 沿 $D$ 内任意从 $A$ 到 $B$ 的分段光滑曲线的 $\int P\,dx+Q\,dy$ 与路径无关；
2. 沿 $D$ 内任意分段光滑闭曲线的积分为零；
3. $Q_x=P_y$ 在 $D$ 内处处成立；
4. $P\,dx+Q\,dy=du$ 是某个 $u$ 的全微分，即存在 $u$ 使 $u_x=P$，$u_y=Q$。

此时 $\int_A^B P\,dx+Q\,dy=u(B)-u(A)$，可用求原函数的方法算积分。**单连通**是必要条件：例如 $\boldsymbol F=\left(\frac{-y}{x^2+y^2},\frac{x}{x^2+y^2}\right)$ 满足 $Q_x=P_y$，但它沿绕原点的单位圆积分为 $2\pi\ne0$，因为区域 $\mathbb R^2\setminus\{0\}$ 不是单连通的（有洞）。$Q_x=P_y$ 局部成立不保证整体路径无关。

### 5. 第一类曲面积分

设曲面 $\Sigma$ 光滑（分片光滑），$f$ 在其上连续。将曲面分成小块 $\Delta S_i$，作和 $\sum f(\xi_i,\eta_i,\zeta_i)\Delta S_i$，极限为 $\iint_\Sigma f\,dS$。它与曲面的侧（定向）无关。

若曲面由 $z=z(x,y)$，$(x,y)\in D_{xy}$ 给出，则

$$
dS=\sqrt{1+z_x^2+z_y^2}\,dx\,dy,
\qquad
\iint_\Sigma f\,dS=\iint_{D_{xy}}f(x,y,z(x,y))\sqrt{1+z_x^2+z_y^2}\,dx\,dy.
$$

曲面的面积就是 $f=1$ 的情形。若用参数方程 $\boldsymbol r(u,v)$，则 $dS=|\boldsymbol r_u\times\boldsymbol r_v|\,du\,dv$。物理意义：面密度为 $f$ 的曲面质量。

### 6. 第二类曲面积分与定向

设曲面 $\Sigma$ 取定一侧，其单位法向量 $\boldsymbol n=(\cos\alpha,\cos\beta,\cos\gamma)$ 指向该侧。定义

$$
\iint_\Sigma P\,dy\,dz+Q\,dz\,dx+R\,dx\,dy
=\iint_\Sigma(P\cos\alpha+Q\cos\beta+R\cos\gamma)\,dS.
$$

也记作 $\iint_\Sigma \boldsymbol F\cdot\boldsymbol n\,dS$（通量）。换侧则变号。若 $\Sigma$ 为 $z=z(x,y)$，取上侧（法向量 $z$ 分量为正），投影区域 $D_{xy}$ 按通常方向，则

$$
\iint_\Sigma R\,dx\,dy=\iint_{D_{xy}}R(x,y,z(x,y))\,dx\,dy;
$$

取下侧时右侧加负号。一般曲面的 $P,Q,R$ 项分别投影到对应的坐标平面，注意投影方向与符号。

### 7. Gauss 公式

设 $\Omega$ 是空间有界闭区域，边界 $\partial\Omega$ 由有限块分段光滑的闭曲面组成，取**外侧**。$P,Q,R$ 在 $\Omega$ 上有连续偏导数，则

$$
\oiint_{\partial\Omega}P\,dy\,dz+Q\,dz\,dx+R\,dx\,dy
=\iiint_\Omega\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)dV.
$$

物理意义：非闭合曲面的通量可由包围区域内"源"的积分算得（散度定理）。对内部有奇点的区域同样要挖去小球。

### 8. Stokes 公式

设 $\Sigma$ 是光滑定向曲面，边界 $\partial\Sigma$ 为分段光滑闭曲线，$\Sigma$ 的侧与 $\partial\Sigma$ 的方向按**右手法则**（沿边界走，曲面的法向量与行走方向符合右手系）匹配。若 $P,Q,R$ 有连续偏导数，则

$$
\oint_{\partial\Sigma}P\,dx+Q\,dy+R\,dz
=\iint_\Sigma
\begin{vmatrix}
dy\,dz & dz\,dx & dx\,dy\\[2pt]
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z}\\[4pt]
P & Q & R
\end{vmatrix}
$$

即

$$
\iint_\Sigma\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)dy\,dz
+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)dz\,dx
+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy.
$$

Green 公式是 Stokes 公式在平面情形（$R=0$、曲面为平面区域）的特例。还有三维第二类曲线积分与路径无关的条件：$\operatorname{rot}\boldsymbol F=\boldsymbol 0$ 且在单连通区域内。

## 关键推导与直觉

### Green 公式的"微元"直觉

对很小的矩形 $[x,x+\Delta x]\times[y,y+\Delta y]$ 用环量计算，水平两边的 $Q\,\Delta y$ 之差与 $Q_x\,\Delta x\,\Delta y$ 相关，竖直两边给出 $-P_y\,\Delta x\,\Delta y$，相加得 $(Q_x-P_y)\Delta x\,\Delta y$。把区域分割成小矩形再累加，内部边界的积分相互抵消，只剩外边界，就得到 Green 公式。Gauss 与 Stokes 是同一思想的高一维版本：对小立方体/小块曲面的通量/环量取极限，得到散度/旋度。

### Stokes 公式的右手法则为何关键

Stokes 公式中边界的绕行方向与曲面法向量由右手法则绑定。选曲面另一侧则法向量反向，右侧积分变号，而积分与边界方向也随之反向，保持等式成立。若方向不匹配，写出来会差一个负号。Green 公式中"区域在左侧"的约定同理，方向与区域取向不能分开考虑。

### 路径无关与势函数

若 $P\,dx+Q\,dy=du$，则沿曲线 $L$ 的积分是 $\int_L du=u(B)-u(A)$，只依赖端点，这是链式法则沿曲线积分的结果。条件 $Q_x=P_y$ 是判断 $P\,dx+Q\,dy$ 是否为全微分的判别式；单连通性保证局部可积能拼成整体势函数，有洞区域需要额外检查绕洞的环量。

## 常见误区

- **误区：第一类曲线积分与曲线方向有关。** → 正解：第一类（对弧长）与方向无关；第二类（对坐标）反向变号。
- **误区：只要 $Q_x=P_y$，曲线积分一定与路径无关。** → 正解：还需区域单连通；有洞区域可能有非零环量（反例为绕原点的场）。
- **误区：用极坐标/参数方程代入时忘记乘速度因子。** → 正解：曲线积分要乘 $\sqrt{x'^2+y'^2}$ 或 $|\boldsymbol r'(t)|$；曲面积分要乘 $\sqrt{1+z_x^2+z_y^2}$ 或 $|\boldsymbol r_u\times\boldsymbol r_v|$。
- **误区：第二类曲面积分与曲面侧的选择无关。** → 正解：换侧变号；计算时先明确投影区域的符号规则。
- **误区：Gauss/Stokes 公式对带奇点的区域直接适用。** → 正解：若区域内含奇点，须挖去小邻域并在多连通区域上使用，再取极限。
- **误区：Green 公式中的边界方向可以任意取。** → 正解：必须取正向——沿边界走时区域在左侧；反向会多一个负号。
- **误区：Stokes 公式的曲面可以任意弯曲而不影响结果。** → 正解：只要边界相同、都在同一个连续可微的向量场中且正则条件满足，以同一边界为边的光滑定向曲面的积分相等；但必须先满足场的光滑性与定向匹配。
- **误区：投影法计算曲面积分时，把 $dx\,dy$ 当成面积元 $dS$。** → 正解：$dx\,dy$ 是投影面积元，$\cos\gamma\,dx\,dy=dS$ 的关系中含法向量方向余弦。

## 自查问题

1. 说明第一类与第二类曲线积分的区别与联系，并写出两者之间的转换公式。
2. 用 Green 公式计算 $\oint_{x^2+y^2=1}(x-y)\,dx+(x+y)\,dy$，并指出方向。
3. 判断 $\boldsymbol F=(\frac{-y}{x^2+y^2},\frac{x}{x^2+y^2})$ 是否在去心平面上路径无关，并计算绕原点的环量。
4. 写出 Gauss 公式与 Stokes 公式，说明各自的边界定向约定。
5. 用投影法计算 $\iint_\Sigma x\,dy\,dz+y\,dz\,dx+z\,dx\,dy$，其中 $\Sigma$ 为球面 $x^2+y^2+z^2=1$ 取外侧。

（答案与解析见对应习题：`math/analysis/line-surface-integral#1` 等。）
