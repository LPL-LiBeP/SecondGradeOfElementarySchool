---
id: math/differential-geometry/curvature
title: 曲率与测地线
subject: math
course: 微分几何
courseSlug: differential-geometry
order: 3
difficulty: 4
prerequisites: [math/differential-geometry/surfaces]
related: []
tags: [高斯曲率, 平均曲率, 测地线, Christoffel符号]
---

# 曲率与测地线

## 定位

上一节点用第二基本形式和形状算子定义了曲面的弯曲与各类曲率；本节点把曲面上“沿切方向的求导”系统化为 Levi-Civita 联络，说明高斯曲率为什么也是内蕴曲率，引入测地线作为“曲面上最直的曲线”，并证明曲率、边界测地曲率与 Euler 示性数之间的 Gauss–Bonnet 定理。它把局部的度量计算与整体的拓扑不变量连接起来，是微分几何由局部走向全局的关键一步。

## 知识清单

- 曲面上的切向共变导数与 Christoffel 符号
- Gauss 公式、Gauss 方程与内蕴曲率
- 测地线、测地线方程、能量与长度泛函
- 测地曲率、法曲率与 Darboux 标架（简述）
- 旋转曲面的测地线与 Clairaut 关系
- Gauss–Bonnet 定理的局部与整体形式
- 高斯绝妙定理与全曲率的拓扑含义

## 核心内容

### 1. 曲面上的共变导数

设 $S\subset\mathbb R^3$ 是正则曲面，$X,Y$ 为沿曲面的切向量场。定义
$$
\nabla^S_XY=\bigl(\nabla^{\mathbb R^3}_XY\bigr)^{\top},
$$
即把 $\mathbb R^3$ 中的方向导数再投影到切平面。它满足 $C^\infty(S)$-线性、Leibniz 律、无挠性
$$
\nabla^S_XY-\nabla^S_YX=[X,Y],
$$
以及由第一基本形式诱导的度量相容性
$$
X\,I(Y,Z)=I(\nabla^S_XY,Z)+I(Y,\nabla^S_XZ).
$$
满足后两条的联络唯一，称为曲面 $(S,I)$ 的 **Levi-Civita 联络**（ Levi-Civita connection）。在坐标基 $\partial_i=\mathbf r_i$ 下写作
$$
\nabla^S_{\partial_i}\partial_j=\Gamma^k_{ij}\partial_k,
$$
则度量相容与无挠性等价于
$$
\Gamma^k_{ij}=\frac12 g^{kl}\bigl(\partial_i g_{jl}+\partial_j g_{il}-\partial_l g_{ij}\bigr),
\qquad g_{ij}=I(\partial_i,\partial_j).
$$
这里 $g^{kl}$ 是矩阵 $(g_{ij})$ 的逆矩阵元素。这个公式只用 $E,F,G$ 及其导数，因此联络是内蕴的；$\Gamma^k_{ij}$ 本身在一般坐标变换下不是张量，但两组 Christoffel 符号之差是张量。

沿曲线 $\gamma$ 的切向量场 $X$ 的共变导数为
$$
\frac{D^\gamma X}{dt}=\frac{dX}{dt}+\Gamma^k_{ij}\dot\gamma^iX^j\,\partial_k
$$
（这里 $X=X^j\partial_j$ 只取切向分量），它只依赖曲线的切向。若 $D^\gamma X/dt=0$，称 $X$ **平行**（parallel transport）；平行移动保持内积与角度。

### 2. Gauss 方程：外在弯曲与内蕴曲率

在正交点处取切平面的正交标架 $e_1,e_2$，定义曲率算子
$$
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z.
$$
则 **Gauss 方程**给出
$$
K=\langle R(e_1,e_2)e_2,e_1\rangle.
$$
另一方面，由 Gauss 公式 $\nabla^{\mathbb R^3}_XY=\nabla^S_XY+II(X,Y)\mathbf n$ 与 Weingarten 公式，可以算出同一个量等于 $\det S=\kappa_1\kappa_2$。因此
$$
K=\det S=\langle R(e_1,e_2)e_2,e_1\rangle .
$$
这里采用了使球面取正号的约定：单位球面的 $K=+1$。这个等式说明：由第一基本形式及其 Christoffel 符号算出的曲率，恰好等于第二基本形式给出的高斯曲率。这就是 **高斯绝妙定理**（Theorema Egregium）的核心：$K$ 虽用外在于空间的第二基本形式定义，却只由 $E,F,G$ 决定。

在正交标架 $(e_1,e_2)$ 中，若记 $R(e_1,e_2)e_2=R^1_{212}e_1+\cdots$，则 $K=R^1_{212}$；一般坐标中 $K=\dfrac{R_{1212}}{EG-F^2}$（$R_{1212}=\langle R(\partial_1,\partial_2)\partial_2,\partial_1\rangle$）。这些具体指标形式在 manifold 课程的联络节点中会再次出现；此处只需记住：曲率是联络的交换子，测度曲面内蕴弯曲。

### 3. 测地线

曲线 $\gamma$ 称为**测地线**（geodesic），若其切向量沿自身平行，即
$$
\nabla^S_{\dot\gamma}\dot\gamma=0.
$$
在局部坐标 $x^1=u,x^2=v$ 中，这正是测地线方程
$$
\ddot x^k+\Gamma^k_{ij}\dot x^i\dot x^j=0,\qquad k=1,2.
$$
它是二阶常微分方程组；给定一点与一个初始切向量，局部解存在唯一。由度量相容性，
$$
\frac{d}{ds}|\dot\gamma|^2=2I\bigl(\nabla^S_{\dot\gamma}\dot\gamma,\dot\gamma\bigr)=0,
$$
故以弧长参数化的测地线有常速率（仿射参数）；任意非零重参数化后，$\nabla_{\dot\gamma}\dot\gamma$ 与 $\dot\gamma$ 平行，反过来可重新选取仿射参数使方程成立。

测地线是长度泛函与能量泛函的临界点。固定端点、以弧长参数化时，长度的一阶变分只含切向的“弯曲”部分，令其为零即得 $\kappa_g=0$；等价地，能量泛函 $E=\frac12\int|\dot\gamma|^2dt$ 的 Euler–Lagrange 方程就是测地线方程。相反，足够短的测地线段是局部最短的：在法邻域内，连接两点的唯一短测地线使距离等于其长度。但全局最短未必是测地线，且测地线未必全局最短：单位球面上的大圆越过半圈后不再是两点间最短曲线；球面上任意两条大圆都相交，所以“平行线”也不存在。

典型例子：平面上的直线；球面上的大圆；圆柱面上的螺旋线、圆周（纬圆）与直母线（把圆柱展开成平面，测地线就是直线在平面上的像）。这些例子也说明测地线是曲面内蕴的概念，不依赖外部空间的选取。

### 4. 测地曲率与法曲率

设 $S$ 取定单位法向 $\mathbf n$，$\gamma$ 为曲面上以弧长参数化的曲线，令 $T=\dot\gamma$、$e=\mathbf n\times T$（于是 $(T,e,\mathbf n)$ 为右手标架）。把曲线的加速度分解为
$$
T'=\kappa_g e+\kappa_n\mathbf n.
$$
其中 $\kappa_n=II(T,T)$ 是法曲率，$\kappa_g=\langle T',e\rangle$ 是**测地曲率**（geodesic curvature）。于是
$$
\kappa^2=\kappa_g^2+\kappa_n^2,
$$
且 $\gamma$ 为测地线当且仅当 $\kappa_g\equiv0$。这个分解说明：内在观察者只能“感觉”到切向的 $\kappa_g$；法向分量只是曲面在外围空间中的弯曲。测地曲率还满足
$$
\kappa_g=\langle \nabla^S_TT,e\rangle,
$$
所以它完全是内蕴量（符号依赖曲面的定向）。$e$ 的选取与 $\mathbf n,T$ 有关，翻法向会使 $e$ 翻号，从而 $\kappa_g$ 翻号，但“是否为零”不变。

完整 Darboux 标架方程将在“活动标架与几何应用”节点给出；本节点只需关系 $\kappa^2=\kappa_g^2+\kappa_n^2$ 与测地线判据。

### 5. 旋转曲面上的 Clairaut 关系

设旋转曲面的度量为
$$
ds^2=dr^2+f(r)^2\,d\theta^2,\qquad f(r)>0,
$$
其中 $r$ 是沿母线的弧长参数，$r$ 的定义区间上 $f$ 光滑。取能量泛函
$$
E[\gamma]=\frac12\int\bigl(\dot r^2+f(r)^2\dot\theta^2\bigr)\,dt .
$$
由于 $\theta$ 不显含于拉格朗日量，Euler–Lagrange 方程给出守恒量
$$
C=f(r)^2\dot\theta=\text{常数}.
$$
若用弧长参数化，令 $\alpha$ 为曲线与经线的夹角，则 $f(r)\dot\theta=\sin\alpha$，故
$$
C=f(r)\sin\alpha(r).
$$
这就是 **Clairaut 关系**。测地线的径向方程为
$$
\ddot r-f(r)f'(r)\dot\theta^2=0.
$$
$\dot r=0$ 的转向点满足 $|C|=f(r)$。特别地，若在 $r=r_0$ 处 $f'(r_0)=0$（例如旋转曲面赤道处的纬圆），则 $r\equiv r_0$ 本身是测地线；一般纬圆不是测地线，其测地曲率按弧长为 $f'(r)/f(r)$（绝对值即 $|f'(r)|/f(r)$，符号依定向），例如单位球面余纬 $\theta$ 的纬圆为 $\cot\theta$。更直观地说，曲线的角动量 $f^2\dot\theta$ 守恒，靠近旋转轴时 $f$ 变小，若要保持 $C$ 就必须增大 $\dot\theta$，直至到达转向点。

### 6. Gauss–Bonnet 定理

设 $S$ 是紧致、可定向的曲面，边界 $\partial S$ 分段光滑且取使 $S$ 位于左侧的定向，各角的内角为 $\alpha_1,\dots,\alpha_m$。则
$$
\iint_S K\,dA+\oint_{\partial S}\kappa_g\,ds
+\sum_{i=1}^m(\pi-\alpha_i)=2\pi\chi(S),
$$
其中 $\chi(S)$ 是 Euler 示性数。边界光滑时无角点求和项；$S$ 无边界时边界积分消失，得到
$$
\iint_S K\,dA=2\pi\chi(S)=4\pi(1-g)
$$
（$S$ 闭、可定向、亏格 $g$）。对紧致不可定向曲面，公式仍成立（用双覆盖或密度形式的 Gauss–Bonnet 形式）：$\iint_S K\,dA=2\pi\chi(S)$。

几何上，若 $S$ 是一块由测地三角形组成的区域（三条边都是测地线），每个角点的外角为 $\pi-\alpha_i$，公式化为
$$
\iint_T K\,dA=\alpha_1+\alpha_2+\alpha_3-\pi.
$$
这就是“角盈等于曲率积分”。单位球面上的八分之一球面三角形三内角均为 $\pi/2$，故面积积分 $K dA$ 为 $\pi/2$，正好等于 $\pi/2$。平面的测地三角形内角和为 $\pi$，因为 $K=0$。

整体形式可以用测地三角形剖分来证明：把闭曲面剖分成 $V$ 个顶点、$E$ 条边、$F$ 个面，每个面是测地三角形；对每个三角形用局部公式并求和。每条内部边两侧的角贡献相消，顶点 $v$ 周围的总内角为 $2\pi$，于是所有外角之和为 $\sum_v(2\pi-d_v\pi)=\pi(2E-2V)$，从而
$$
\iint_S K\,dA=2\pi F-\pi(2E-2V)=2\pi(V-E+F)=2\pi\chi(S).
$$
对带边曲面，用测地三角形剖分并保留边界边与角点，就得到带边界项的一般公式。

Gauss–Bonnet 的直接推论：单位球面 $\iint K\,dA=4\pi$；环面 $\iint K\,dA=0$；亏格 $2$ 的闭曲面为 $-4\pi$。它说明了为何不可能在球面上给出一张处处 $K\le0$ 的光滑度量（否则全曲率不正确）；也说明了为何环面可以平坦（$K\equiv0$，全曲率为零），但球面不行。对带边界区域，平行移动绕边界一周的转动角与 $\iint_S K\,dA$ 相关，这将在内蕴几何节点中从 holonomy 角度解释。

## 关键推导与直觉

### 1. Christoffel 符号为什么只依赖度量

度量相容性 $ \partial_i g_{jk}=\Gamma^l_{ij}g_{lk}+\Gamma^l_{ik}g_{jl}$ 与无挠性 $\Gamma^k_{ij}=\Gamma^k_{ji}$ 联立，把 $g_{il},g_{jl},g_{ij}$ 的导数作 $(\partial_i g_{jl}+\partial_j g_{il}-\partial_l g_{ij})/2$ 的组合，恰好消去交叉的 Christoffel 项，再乘逆度量即得公式。这是“用长度信息恢复方向导数”的代数实现，也是内蕴几何的入口：即使不知道曲面在空间中怎样弯，只要知道 $g_{ij}$ 就能算 $\Gamma$ 和测地线。

### 2. 测地线为什么是能量泛函的临界点

对曲线变分 $V(t)$，能量的一阶变分为
$$
\delta E=-\int \langle V,\nabla_{\dot\gamma}\dot\gamma\rangle\,dt+\text{边界项}.
$$
若端点固定，$V$ 在端点为零，任意 $V$ 都令一阶变分为零当且仅当 $\nabla_{\dot\gamma}\dot\gamma=0$。长度泛函的一阶变分则只看到加速度的切向分量 $\kappa_g$，因为法向分量与切向变分正交；所以“长度最短”的必要条件同样是测地线（在光滑、弧长参数情形）。两者在局部等价，但能量泛函是二阶的、数值上更稳定，且其方程是仿射参数不变的，因而在变分法与黎曼几何中最常用。

### 3. Gauss–Bonnet 为什么是“角盈”

把测地三角形的三个角平移到同一点比较，或用平行移动计算：绕三角形边界平行移动一周，向量的转动角等于 $\iint_T K\,dA$（小区域时可由曲率是绕无穷小闭路平行移动的转动率看出）；另一方面，沿测地边平行移动不产生额外转动，转动只来自三个顶点处切向的内外角差，合起来为 $\alpha_1+\alpha_2+\alpha_3-\pi$。于是 $\alpha_1+\alpha_2+\alpha_3-\pi=\iint_T K\,dA$。三角剖分将此局部事实相加，得到 Gauss–Bonnet。$K$ 是“无穷小角盈密度”的直观图像值得牢记。

## 常见误区

- **误区：高斯曲率是外在量，因为定义用了第二基本形式。** → 正解：Gauss 绝妙定理说 $K$ 完全由第一基本形式决定；$\kappa_1,\kappa_2$ 本身可以随等距变形（甚至逐点变号）而 $K$ 不变。例如平面与圆柱局部等距，$K$ 都是 $0$，但圆柱的主曲率不为零。
- **误区：测地线就是“看起来直”的曲线，或坐标图中的直线。** → 正解：测地线的判据是 $\nabla_{\dot\gamma}\dot\gamma=0$，依赖联络；坐标直线一般不是测地线，因为 Christoffel 符号可能非零。球面上的大圆不是平面直线，却是测地线。
- **误区：局部最短曲线一定是测地线，测地线一定全局最短。** → 正解：局部（足够短）最短的光滑曲线必为测地线，足够短的测地线也局部最短；但大圆超过半圈后不是最短，测地线可以自交、可以有共轭点。
- **误区：球面上的纬圆都是测地线。** → 正解：只有赤道（以及退化的极点）是测地线；一般纬圆的测地曲率为 $\cot\theta/R$（$\theta$ 为余纬），不为零。
- **误区：Gauss–Bonnet 只适用于闭曲面。** → 正解：带边曲面必须保留边界测地曲率积分与角点外角项；对闭曲面这两项消失，才得到 $\iint K=2\pi\chi$。
- **误区：全曲率为零的曲面处处平坦。** → 正解：环面的全曲率为零，但可以取标准圆环度量，其 $K$ 正负都有；全曲率积分抵消不等于每点 $K=0$。

## 自查问题

1. 圆柱面上的测地线有哪些？为什么“展开成平面”可以分类？（见习题 #1）
2. 对度量 $ds^2=dr^2+f(r)^2d\theta^2$，非零 Christoffel 符号和 $K$ 如何用 $f$ 表示？（见习题 #2）
3. 为什么高斯曲率是内蕴的，而平均曲率不是？举一个局部等距的例子。（见习题 #3）
4. 从能量泛函或旋转曲面的守恒量出发，推导 Clairaut 关系，并说明转向点的条件。（见习题 #4）
5. 单位球面上的测地三角形内角和与面积有什么关系？如何由 Gauss–Bonnet 得到它？（见习题 #5）
