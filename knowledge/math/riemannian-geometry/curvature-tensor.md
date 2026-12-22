---
id: math/riemannian-geometry/curvature-tensor
title: 曲率张量与截面曲率
subject: math
course: 黎曼几何
courseSlug: riemannian-geometry
order: 3
difficulty: 5
prerequisites: [math/riemannian-geometry/metric-connection]
related: []
tags: [曲率张量, 截面曲率, Ricci曲率, Bianchi恒等式]
---

# 曲率张量与截面曲率

## 定位

测地线在局部都是"直"的，但流形的弯曲体现在测地线族的相对行为、以及平行移动绕闭路的偏差之中。曲率张量正是这种不可交换性的精确度量；截面曲率把它化为二维平面上的一个数，Ricci 曲率与标量曲率则是它的迹。本节点是 Jacobi 场、比较定理、对称空间曲率的共同语言，也是理解"曲率决定局部几何"的起点。

## 知识清单

- 曲率张量的定义、符号约定与张量性；
- 局部坐标下曲率张量与 Christoffel 符号的关系；
- 曲率张量的对称性与第一、第二 Bianchi 恒等式；
- 截面曲率的定义、几何意义与"决定曲率张量"；
- Ricci 张量、标量曲率及其迹关系；
- 常曲率空间与二维情形；
- 超曲面的 Gauss 方程与外在曲率；
- 曲率的整体含义：平行移动与和乐。

## 核心内容

### 1. 曲率张量的定义与坐标表达

本课程采用约定

$$R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z.$$

部分教材采用相反符号；使用任何公式前必须核对符号约定。由此约定，二阶协变导数交换关系为

$$\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ=R(X,Y)Z+\nabla_{[X,Y]}Z.$$

$R$ 是 $(1,3)$ 型张量：虽然定义中出现 $\nabla$，但二阶导数项中的非张量部分恰好在反对称组合中抵消，可以直接验证 $R$ 对每个变量都是 $C^\infty$-线性的。在局部坐标下记 $R(\partial_i,\partial_j)\partial_k=R^l{}_{kij}\partial_l$，则

$$R^l{}_{kij}=\partial_i\Gamma^l_{jk}-\partial_j\Gamma^l_{ik}+\Gamma^l_{im}\Gamma^m_{jk}-\Gamma^l_{jm}\Gamma^m_{ik}.$$

可见曲率由 $g$ 的一、二阶导数与 Christoffel 符号的二次项共同组成，因此是度量的局部不变量。

### 2. 对称性与 Bianchi 恒等式

用 $R(X,Y,Z,W)=\langle R(X,Y)Z,W\rangle$ 表示曲率 $(0,4)$ 张量。由定义、度量相容与无挠性可得：

1. **反对称性：** $R(X,Y)=-R(Y,X)$，即 $R(X,Y,Z,W)=-R(Y,X,Z,W)$；
2. **第一 Bianchi 恒等式：** $R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0$；
3. **指标对交换：** $R(X,Y,Z,W)=-R(X,Y,W,Z)$，且
   $$R(X,Y,Z,W)=R(Z,W,X,Y);$$
4. **第二 Bianchi 恒等式：**
   $$(\nabla_XR)(Y,Z)+(\nabla_YR)(Z,X)+(\nabla_ZR)(X,Y)=0.$$

这些都是微分恒等式，不是独立的几何假设。对称性 (2)(3) 有时合称"曲率张量的代数对称性"；在 $n$ 维时，满足这些对称性的张量空间维数为 $\frac{n^2(n^2-1)}{12}$，远小于任意四阶张量的维数。

### 3. 截面曲率

对线性无关的 $X,Y\in T_pM$，定义

$$K(X,Y)=K(P)=\frac{\langle R(X,Y)Y,X\rangle}{|X|^2|Y|^2-\langle X,Y\rangle^2},$$

其中 $P=\mathrm{span}\{X,Y\}$，分母是 $X\wedge Y$ 的长度平方。可以验证该比值只依赖平面 $P$ 而对 $X,Y$ 的换元、缩放不变；在二维流形上它正是 Gauss 曲率。对标准正交基 $e_1,e_2$，$K(e_1,e_2)=\langle R(e_1,e_2)e_2,e_1\rangle$。

若所有截面曲率都等于常数 $c$，则曲率张量必为

$$R(X,Y)Z=c\bigl(\langle Y,Z\rangle X-\langle X,Z\rangle Y\bigr).$$

反之，若上式对某个常数 $c$ 成立，则流形局部等距于球面 $S^n(c)$（$c>0$，半径 $1/\sqrt c$）、欧氏空间（$c=0$）或双曲空间 $\mathbb H^n(c)$（$c<0$）。一般地，**截面曲率决定整个曲率张量**：在每一平面上知道 $K(P)$，通过极化可以恢复 $R$ 的全部分量；特别地，若所有截面曲率在一点为零，则该点曲率张量为零。

### 4. Ricci 曲率与标量曲率

定义 **Ricci 曲率** 为 $(0,2)$ 张量

$$\mathrm{Ric}(X,Y)=\mathrm{tr}\bigl(Z\mapsto R(Z,X)Y\bigr).$$

由曲率的对称性，它是 $X,Y$ 的对称双线性型。取标准正交基 $\{e_i\}$，有

$$\mathrm{Ric}(e_i,e_j)=\sum_{k}\langle R(e_k,e_i)e_j,e_k\rangle,\qquad \mathrm{Ric}(v,v)=\sum_{k=1}^{n-1}K(v,e_k),$$

其中最后一个等式对单位向量 $v$ 成立，$\{v,e_1,\dots,e_{n-1}\}$ 为标准正交基。

**标量曲率** 是 Ricci 张量的迹：

$$S=\mathrm{tr}_g\mathrm{Ric}=\sum_{i=1}^n\mathrm{Ric}(e_i,e_i)=2\sum_{i<j}K(e_i,e_j).$$

二维时 $S=2K$。维数讨论：$n=2$ 时曲率由 $K$ 完全决定；$n=3$ 时曲率张量由 Ricci 张量决定；当 $n\ge4$ 时，Ricci 张量与标量曲率不足以决定曲率，需要完整的曲率张量（Weyl 张量承担"无迹"部分）。

### 5. 曲率与和乐、超曲面 Gauss 方程

曲率有整体几何意义：沿一个由 $X,Y$ 张成的无穷小闭路平行移动向量 $Z$，其变化的一阶主项为 $R(X,Y)Z$ 的倍数；因此曲率即和乐的无穷小生成元。沿测地线，相邻测地线的分离由 $\nabla_{\dot\gamma}^2J+R(J,\dot\gamma)\dot\gamma=0$ 控制，这将在 Jacobi 场节点展开。

设 $M\subset N$ 是子流形，$D$ 为 $N$ 的联络，$h$ 为第二基本形式，即 $D_XY=\nabla_XY+h(X,Y)$。在本节符号约定下，**Gauss 方程**为

$$\langle R^M(X,Y)Z,W\rangle=\langle R^N(X,Y)Z,W\rangle+\langle h(Y,Z),h(X,W)\rangle-\langle h(X,Z),h(Y,W)\rangle.$$

对超曲面取单位法向量 $N$ 与形状算子 $A$（$h(X,Y)=\langle AX,Y\rangle$），并令 $X,Y$ 为切向标准正交向量，则

$$K_M(X,Y)=K_N(X,Y)+\langle AX,X\rangle\langle AY,Y\rangle-\langle AX,Y\rangle^2.$$

当 $N=\mathbb R^{n+1}$ 时 $K_N=0$，曲面情形即 $K=\det A$；单位球面取外向法向量时 $A=\pm I$，故 $K=1$。这说明内蕴曲率可以完全由外在形状算子的行列式读出。

## 关键推导与直觉

**曲率衡量不可交换性。** 对固定 $X,Y$，算子 $[\nabla_X,\nabla_Y]-\nabla_{[X,Y]}$ 作用在 $Z$ 上就是 $R(X,Y)Z$。在平坦空间里，偏导数可交换，$R=0$；在球面上，不同方向平行移动次序不同，产生非零 $R$。把这一"交换子"限制到每个二维平面，就得到截面曲率 $K$。

**对称性的来源。** 由 $R(X,Y)=-R(Y,X)$ 立即得关于前两指标的反对称。度量相容给出 $\langle R(X,Y)Z,W\rangle=-\langle R(X,Y)W,Z\rangle$（第三、四指标反对称）。第一 Bianchi 恒等式由"$\nabla$ 无挠"推出；再把第一 Bianchi 与上述反对称性配合，可证指标对交换对称性 $R(X,Y,Z,W)=R(Z,W,X,Y)$。第二 Bianchi 恒等式则是对 $R$ 的定义式求协变导数后循环求和，属于微分 Bianchi 恒等式。

**截面曲率决定曲率张量。** 若已知所有 $K(e_i,e_j)$，则 $R(e_i,e_j,e_j,e_i)$ 已知；将 $e_i$ 换成 $e_i\pm e_k$ 并用极化恒等式，可以逐次读出任意 $R(e_i,e_j,e_k,e_l)$。其核心是 $R$ 作为满足代数对称性的四线性形式，被它在"退化"向量组 $(X,Y,Y,X)$ 上的值唯一确定。二维时这一论点的极端形式是：只有分量 $R_{1212}=K$，其余由对称性给出。

**Gauss 方程直觉。** 球面的内在曲率来自它在欧氏空间中的弯曲；形状算子 $A$ 的"大小"直接给出测地三角形的角亏。对平面中的曲面，$K=\det A$ 把主曲率的乘积解读为 Gauss 曲率，这是 Gauss 绝妙定理（内蕴性）的解析表达。

## 常见误区

- **误区：** 曲率张量的符号公式在各教材中相同。**正解：** 存在两套互为相反数的定义；若用 $R(X,Y)Z=\nabla_Y\nabla_XZ-\nabla_X\nabla_YZ+\nabla_{[X,Y]}Z$，则截面曲率公式与第一 Bianchi 恒等式的形式都要相应调整。务必固定约定。
- **误区：** 截面曲率只是曲率张量的一个分量。**正解：** 它依赖二维平面 $P$；只有取标准正交的 $e_i,e_j$ 时才等于相应的分量。它是流形上逐点定义的函数（定义在 Grassmann 流形上），不是全局常数。
- **误区：** 知道 Ricci 曲率或标量曲率就知道了全部曲率。**正解：** 高维（$n\ge4$）需要完整曲率张量。$S^2\times S^2$ 的 Ricci 曲率处处为正，但截面曲率在混合方向为零，说明 Ricci 正不蕴含截面曲率严格正。
- **误区：** 正 Ricci 曲率与正截面曲率等价。**正解：** 截面曲率正推出 Ricci 曲率正（迹为正），反之不成立；上面 $S^2\times S^2$ 即为反例。
- **误区：** "流形平坦"等价于"整个流形等距于欧氏空间"。**正解：** 平坦只给出局部等距（$R\equiv0$），整体可能是环面、锥面等；全局等距需要单连通等额外条件。
- **误区：** 第一 Bianchi 恒等式是额外假设。**正解：** 对无挠联络它自动成立；曲率张量满足的对称性是定义与度量相容性的推论。
- **误区：** 常曲率空间中"所有截面曲率都等于 $c$"只需在一点成立。**正解：** 常曲率意味着每点的每个二维平面都相同；要得到全局模型还需完备单连通（局部由比较定理给出）。

## 自查问题

1. 写出曲率张量在局部坐标下的表达式，并说明它为什么是张量。
2. 从定义出发说明 $R(X,Y,Z,W)=-R(X,Y,W,Z)$ 与 $R(X,Y,Z,W)=R(Z,W,X,Y)$ 是如何得到的。
3. 截面曲率 $K(X,Y)$ 为什么与 $X,Y$ 的选取无关？它怎样决定曲率张量？
4. 对单位向量 $v$，$\mathrm{Ric}(v,v)$ 与包含 $v$ 的截面曲率有什么关系？二维与高维有何不同？
5. 写出超曲面情形的 Gauss 方程，并用它计算单位球面的截面曲率。

以上问题的详细解答与相关练习见 `math/riemannian-geometry/curvature-tensor` 的习题。
