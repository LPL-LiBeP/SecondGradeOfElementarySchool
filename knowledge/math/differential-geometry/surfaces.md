---
id: math/differential-geometry/surfaces
title: 曲面论与第一、第二基本形式
subject: math
course: 微分几何
courseSlug: differential-geometry
order: 2
difficulty: 4
prerequisites: [math/differential-geometry/curves]
related: []
tags: [曲面, 第一基本形式, 第二基本形式, 法曲率]
---

# 曲面论与第一、第二基本形式

## 定位

曲线用 $\kappa,\tau$ 描述“弯”与“扭”；曲面多了一个内在维度，需要同时记录**长度、角度、面积**（第一基本形式）与**在空间中的弯曲方式**（第二基本形式）。本节点建立正则曲面、切平面、两个基本形式和形状算子，并用它们定义主曲率、高斯曲率、平均曲率与法曲率；它是后面 Gauss 绝妙定理、测地线、Gauss–Bonnet 定理的直接基础。

## 知识清单

- 正则曲面片、切平面与单位法向量
- 第一基本形式的系数、长度、角度、面积
- 第二基本形式与形状算子
- 主曲率、高斯曲率、平均曲率、脐点
- 法曲率、Euler 公式、主方向与渐近方向
- Gauss 映射、Gauss 与 Codazzi–Mainardi 相容条件
- 典型曲面与图形曲面的计算公式

## 核心内容

### 1. 正则曲面与切平面

设 $U\subset\mathbb R^2$ 为开集，$\mathbf r:U\to\mathbb R^3$ 光滑。若 $\mathbf r_u\times\mathbf r_v\ne0$ 处处成立，则称 $\mathbf r$ 是一个**正则曲面片**（regular surface patch）。条件保证 $\mathbf r$ 局部单射且 $\mathbf r_u,\mathbf r_v$ 线性无关；**切平面**是
$$
T_pS=\operatorname{span}\{\mathbf r_u,\mathbf r_v\},
$$
单位法向量可取 $\mathbf n=\dfrac{\mathbf r_u\times\mathbf r_v}{|\mathbf r_u\times\mathbf r_v|}$。换用 $-\mathbf n$ 只改变涉及法向的符号，不改变曲面本身。

常见来源有两类：其一是显式图形 $\mathbf r(x,y)=(x,y,f(x,y))$；其二是隐式正则水平集 $S=F^{-1}(c)$，其中 $c$ 是正则值，此时 $T_pS=\ker DF_p$。例如球面 $S^2_R$ 是 $F(x)=\|x\|^2$ 的正则水平集 $F^{-1}(R^2)$，法向量沿位置向量。

### 2. 第一基本形式：曲面上的度量

对切向量 $X,Y\in T_pS$，定义
$$
I(X,Y)=\langle X,Y\rangle_{\mathbb R^3}.
$$
在参数 $(u,v)$ 下，记
$$
E=\mathbf r_u\cdot\mathbf r_u,\qquad
F=\mathbf r_u\cdot\mathbf r_v,\qquad
G=\mathbf r_v\cdot\mathbf r_v,
$$
则
$$
I=E\,du^2+2F\,du\,dv+G\,dv^2,
\qquad EG-F^2>0.
$$
它给出弧长 $ds^2=E\,du^2+2F\,du\,dv+G\,dv^2$、切向量夹角与面积元
$$
dA=\sqrt{EG-F^2}\,du\,dv.
$$
若 $F=0$，称参数曲线正交；若 $E=G=\lambda^2,F=0$，称为**等温参数**，此时 $ds^2=\lambda^2(du^2+dv^2)$，面积元为 $\lambda^2du\,dv$。第一基本形式是曲面的**内蕴度量**：它不依赖曲面如何放在 $\mathbb R^3$ 中，只依赖用尺子在曲面上量出的长度和角度，因而与下一节点的 Gauss 绝妙定理、Gauss–Bonnet 定理直接相关。

### 3. 第二基本形式与形状算子

固定单位法向量 $\mathbf n$。对 $X,Y\in T_pS$，定义
$$
II(X,Y)=\langle -d\mathbf n(X),Y\rangle .
$$
在坐标基下它由 $\langle \mathbf r_{ij},\mathbf n\rangle$ 给出，写成
$$
II=e\,du^2+2f\,du\,dv+g\,dv^2,
\qquad
e=\mathbf r_{uu}\cdot\mathbf n,\quad
f=\mathbf r_{uv}\cdot\mathbf n,\quad
g=\mathbf r_{vv}\cdot\mathbf n.
$$
这里用到了 $\langle \mathbf n,\mathbf r_u\rangle=0$ 求导得到的等式。$II$ 衡量曲面离开切平面的二阶程度：平面为零，球面非零；$II$ 也随 $\mathbf n$ 翻号，而 $I$ 不变。

定义 **Weingarten 映射**（形状算子）
$$
S_p:T_pS\to T_pS,\qquad S_p(X)=-D_X\mathbf n.
$$
由混合偏导交换可得 $S$ 关于 $I$ 自伴：
$$
I(SX,Y)=II(X,Y)=I(X,SY).
$$
因此 $S$ 可对角化，在每点有两个实特征值 $\kappa_1,\kappa_2$，称为**主曲率**；对应特征向量方向称为**主方向**。两特征值不同时主方向 $I$-正交；若 $\kappa_1=\kappa_2$，则该点每个方向都是主方向，称为**脐点**（umbilic）。在 $S$ 的主方向正交标架下，
$$
S=\begin{pmatrix}\kappa_1&0\\0&\kappa_2\end{pmatrix},
\qquad
K=\det S=\kappa_1\kappa_2,\qquad
H=\frac12\operatorname{tr}S=\frac{\kappa_1+\kappa_2}{2}.
$$
$K$ 是**高斯曲率**，$H$ 是**平均曲率**。用基本形式的系数表示：
$$
K=\frac{eg-f^2}{EG-F^2},\qquad
H=\frac{eG-2fF+gE}{2(EG-F^2)}.
$$
注意本课程采用 $S=-d\mathbf n$，所以球面取外法向时 $H=-1/R$；翻法向会使 $H$ 变号，但 $K$、$H=0$、$H^2\ge K$ 等结论不受影响。

### 4. 法曲率与 Euler 公式

对 $p$ 处单位切向量 $X$，取曲面上以 $X$ 为初始切向的单位速度曲线 $\gamma$，则
$$
\kappa_n(X)=II(X,X)=\langle SX,X\rangle
$$
称为沿 $X$ 的**法曲率**，它是 $\gamma$ 的曲率向量在 $\mathbf n$ 上的分量；其切向分量则是测地曲率。显然 $\kappa_n$ 只依赖切方向。若 $X_1,X_2$ 是主方向上的单位向量，令 $X=\cos\theta\,X_1+\sin\theta\,X_2$，由 $SX_i=\kappa_iX_i$ 得 **Euler 公式**
$$
\kappa_n(\theta)=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta.
$$
故主曲率是法曲率的最大值与最小值（按重数计），主方向是法曲率取极值的方向。满足 $\kappa_n(X)=0$ 的非零方向称为**渐近方向**；在非脐点，它等价于 $\kappa_1\cos^2\theta+\kappa_2\sin^2\theta=0$，因此 $K<0$ 时有两个渐近方向，$K>0$ 时没有，$K=0$ 时有重方向（对应一个主曲率为零）。

由 $H^2-K=(\kappa_1-\kappa_2)^2/4\ge0$，等号成立当且仅当该点为脐点。这是 $H,K$ 之间唯一普遍成立的不等式关系；$H$ 的符号依赖于法向选择。

### 5. Gauss 映射与相容条件

映射 $\mathbf n:S\to S^2$ 称为 **Gauss 映射**。它的微分满足 $d\mathbf n=-S$（把 $S$ 看作切平面上的算子）。在定向曲面上，Gauss 映射的面积元满足
$$
\mathbf n^*dA_{S^2}=K\,dA_S.
$$
因此 $\iint_S K\,dA$ 等于 Gauss 映射的定向面积（按重数计）；对紧致定向曲面，这就是下一节点 Gauss–Bonnet 定理的几何来源之一：球面时 Gauss 映射为恒等映射，面积 $4\pi$，而 $K=1/R^2$、面积为 $4\pi R^2$，乘积为 $4\pi$。

在活动标架语言中，对切向量场 $X,Y$ 有 **Gauss 公式**
$$
\nabla^{\mathbb R^3}_X Y=\nabla^{S}_X Y+II(X,Y)\mathbf n,
$$
其中 $\nabla^S_XY$ 是 $(\nabla^{\mathbb R^3}_XY)^{\top}$，即曲面上的切向共变导数；还有 **Weingarten 公式** $\nabla^{\mathbb R^3}_X\mathbf n=-SX$。在坐标中
$$
\mathbf r_{ij}=\Gamma^k_{ij}\mathbf r_k+h_{ij}\mathbf n
\quad(h_{ij}=II(\mathbf r_i,\mathbf r_j)).
$$
第一基本形式与第二基本形式并不能任意组合：它们必须满足 **Gauss 方程**与 **Codazzi–Mainardi 方程**，后者的坐标形式是 $h_{ij;k}=h_{kj;i}$，等价地 $\nabla_kh_{ij}=\nabla_ih_{kj}$（这里 $h_{ij}=II(\partial_i,\partial_j)$，$h_{ij;k}=\nabla_kh_{ij}$）。在单连通曲面片上，满足这两组相容条件的基本形式唯一决定曲面到刚体运动为止（Bonnet 基本定理）。本课程只需掌握这些方程的名称、条件与用途，具体计算将在曲率节点展开。

### 6. 典型曲面与图形公式

- **平面**：$e=f=g=0$，故 $K=H=0$，每点都是脐点（全脐）。
- **半径 $R$ 的圆柱面**：$K=0$，主曲率为 $0$ 与 $1/R$（按法向符号），$|H|=1/(2R)$。它是可展曲面，局部与平面等距，但平均曲率不为零，说明 $H$ 不是内蕴量。
- **半径 $R$ 的球面**：取外法向时 $\kappa_1=\kappa_2=-1/R$，故 $K=1/R^2$、$H=-1/R$；每点都是脐点。取内法向则 $H=+1/R$，$K$ 不变。
- **图形 $z=f(x,y)$**：取向上法向，记 $W=\sqrt{1+|\nabla f|^2}$，则
  $$
  E=1+f_x^2,\quad F=f_xf_y,\quad G=1+f_y^2,
  $$
  $$
  e=\frac{f_{xx}}W,\quad f=\frac{f_{xy}}W,\quad g=\frac{f_{yy}}W,
  $$
  从而
  $$
  K=\frac{f_{xx}f_{yy}-f_{xy}^2}{(1+|\nabla f|^2)^2},
  $$
  $$
  H=\frac{(1+f_y^2)f_{xx}-2f_xf_yf_{xy}+(1+f_x^2)f_{yy}}
  {2(1+|\nabla f|^2)^{3/2}}.
  $$
  例如 $z=x^2-y^2$ 在原点 $K=-4,H=0$，是鞍面；$z=\frac12(x^2+y^2)$ 在原点 $K=1,H=1$。

## 关键推导与直觉

### 1. 形状算子为什么自伴

在参数下 $I(S\mathbf r_i,\mathbf r_j)=II(\mathbf r_i,\mathbf r_j)=\mathbf r_{ij}\cdot\mathbf n$。混合偏导可交换，$\mathbf r_{ij}=\mathbf r_{ji}$，所以 $II(\mathbf r_i,\mathbf r_j)=II(\mathbf r_j,\mathbf r_i)$。于是 $I(SX,Y)=I(X,SY)$。这个对称性使 $S$ 在有限维内积空间中可以正交对角化，主曲率与主方向才成为良好定义的对象；如果 $S$ 不对称，特征值未必实，几何图像也就不成立。

### 2. Euler 公式的线性代数本质

把 $S$ 对角化后，$II(X,X)=\langle SX,X\rangle$ 是对称双线性型在单位圆上的限制。令 $X=\cos\theta\,X_1+\sin\theta\,X_2$，交叉项 $2\kappa_1\cos\theta\sin\theta\langle X_1,X_2\rangle$ 因主方向正交而消失，立即得到 $\kappa_n=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta$。所以主曲率是“二次型在单位圆上的极值”，法曲率随方向的变化不是任意函数，而是只有两个参数的余弦平方插值。

### 3. 面积元与 Gauss 映射

$\mathbf r_u,\mathbf r_v$ 张成的平行四边形面积为 $|\mathbf r_u\times\mathbf r_v|=\sqrt{EG-F^2}$，这是面积元的来源。另一方面 $d\mathbf n=-S$，而 $S$ 的特征值是 $\kappa_1,\kappa_2$，所以 Gauss 映射把切平面上的有向面积放大 $|\kappa_1\kappa_2|=|K|$ 倍（带符号时方向由 $K$ 决定）。这解释了 $\mathbf n^*dA_{S^2}=K\,dA$，也提示：虽然 $II$ 依赖法向，乘积 $\kappa_1\kappa_2$ 却有可能只依赖第一基本形式；这就是 Gauss 绝妙定理的内容。

## 常见误区

- **误区：$E,F,G$ 中的 $F$ 必须为零。** → 正解：$F=0$ 只是参数曲线正交的充分必要条件；一般曲面可以取 $F\ne0$，但矩阵 $\begin{pmatrix}E&F\\F&G\end{pmatrix}$ 必须正定，即 $EG-F^2>0$。
- **误区：第二基本形式与法向选择无关。** → 正解：$\mathbf n$ 换成 $-\mathbf n$ 时 $e,f,g$ 全部变号，$II$ 变号；第一基本形式不变。主曲率和 $H$ 也随法向翻号，而 $K$ 与 $\kappa_n$ 的零点（渐近方向）不变。
- **误区：高斯曲率等于“主曲率之积”只对球面碰巧成立。** → 正解：$K=\det S=\kappa_1\kappa_2$ 对任何正则曲面成立；真正的深层事实是 $K$ 还可仅由 $E,F,G$ 算出。
- **误区：$K=0$ 的曲面一定是平面。** → 正解：平面只是特例；圆柱、圆锥、切线曲面等可展曲面都有 $K=0$。它们局部与平面等距，但空间弯曲方式不同。
- **误区：平均曲率 $H$ 是内蕴量，或者 $H=0$ 表示“没有弯曲”。** → 正解：$H$ 依赖法向且不是等距不变量（平面与圆柱局部等距而 $|H|$ 不同）；$H=0$ 表示主曲率互为相反数，是极小曲面的条件，不代表 $K=0$，例如螺旋面 $H=0$ 而 $K<0$。

## 自查问题

1. 图形曲面的第一基本形式系数是什么？为什么 $F$ 一般不为零？（见习题 #1）
2. 对半径为 $R$ 的球面取外法向，按 $S=-d\mathbf n$ 的约定计算 $K$ 与 $H$，并核对 $H^2=K$ 的含义。（见习题 #2）
3. 形状算子为什么关于第一基本形式自伴？它的特征值、特征方向分别是什么？（见习题 #3）
4. 如何计算双曲抛物面 $z=x^2-y^2$ 在原点的高斯曲率与平均曲率？（见习题 #4）
5. 证明 $H^2-K=\frac14(\kappa_1-\kappa_2)^2\ge0$，并说明等号成立时曲面局部是什么形状。（见习题 #5）
