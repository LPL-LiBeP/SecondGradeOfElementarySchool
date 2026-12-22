---
id: math/analytic-geometry/vectors-coordinates
title: 向量与坐标系
subject: math
course: 解析几何
courseSlug: analytic-geometry
order: 1
difficulty: 2
prerequisites: []
related: [math/algebra/linear-space]
tags: [向量, 坐标系, 点积, 叉积]
---

# 向量与坐标系

## 定位

本节点是解析几何的出发点：把几何对象（点、线、面、体）放进坐标系，用代数运算描述它们的位置与度量关系。它承接平面几何与线性代数中的向量空间概念，为后续的直线与平面方程、二次曲面分类、坐标变换提供统一的运算工具。核心问题是：如何用坐标与向量的运算，精确地刻画长度、角度、面积与共面性。

## 知识清单

- 向量的概念、模、线性运算（加法、数乘）及其运算律
- 向量共线、共面的代数条件
- 空间直角坐标系、右手系、两点距离、方向余弦
- 定比分点公式与中点公式
- 数量积（点积）：定义、坐标公式、几何意义、投影、夹角与垂直条件
- 向量积（叉积）：定义、坐标公式、几何意义、反交换律与平行条件
- 混合积：定义、坐标公式、几何意义与共面条件
- 向量运算与线性代数（基、坐标、正交基、Gram–Schmidt 正交化）的联系

## 核心内容

### 向量与线性运算

既有大小又有方向的量称为**向量**（vector）。只有大小与方向、与起点无关的向量称为自由向量，因此向量相等当且仅当模相等且方向相同。向量 $\vec a$ 的模记作 $|\vec a|$。

向量加法按三角形法则或平行四边形法则定义，数乘 $k\vec a$ 表示把 $\vec a$ 伸缩 $|k|$ 倍，$k<0$ 时反向。它们满足交换律、结合律与分配律，构成实数域上的向量空间。

两个非零向量 $\vec a,\vec b$ **共线**（平行）的充要条件是存在实数 $\lambda$ 使 $\vec b=\lambda\vec a$，等价于 $\vec a,\vec b$ 线性相关。三个向量共面的充要条件是三者在 $\mathbb{R}^3$ 中线性相关，也可用混合积为零刻画（见下文）。

### 空间直角坐标系

在空间取一点 $O$ 为坐标原点，过 $O$ 作三条两两垂直的数轴 $x,y,z$，使正向满足**右手定则**（右手四指从 $x$ 正向弯向 $y$ 正向，拇指指向 $z$ 正向）。设 $\vec i,\vec j,\vec k$ 为三个坐标轴上的单位向量，则点 $P(x,y,z)$ 的位置向量为
$$\vec r=\vec{OP}=x\vec i+y\vec j+z\vec k.$$
两点 $P_1(x_1,y_1,z_1)$、$P_2(x_2,y_2,z_2)$ 的距离为
$$|\vec{P_1P_2}|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}.$$

**方向余弦**：设向量 $\vec r$ 与 $x,y,z$ 轴正向的夹角分别为 $\alpha,\beta,\gamma$，则
$$\cos\alpha=\frac{x}{|\vec r|},\quad \cos\beta=\frac{y}{|\vec r|},\quad \cos\gamma=\frac{z}{|\vec r|},$$
且满足 $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$。这源于 $x^2+y^2+z^2=|\vec r|^2$。

**定比分点**：点 $P$ 分有向线段 $\overline{P_1P_2}$ 成比 $\lambda$（即 $\vec{P_1P}=\lambda\vec{PP_2}$），则
$$\vec{OP}=\frac{\vec{OP_1}+\lambda\vec{OP_2}}{1+\lambda},\qquad \lambda\ne -1.$$
取 $\lambda=1$ 得中点公式 $\vec{OP}=\frac{\vec{OP_1}+\vec{OP_2}}{2}$。向量形式比坐标形式更简洁，实际计算时按分量代入即可。

### 数量积

两个向量 $\vec a,\vec b$ 的**数量积**（点积、内积）定义为
$$\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\theta,$$
其中 $\theta=\langle\vec a,\vec b\rangle$ 是两向量的夹角（$0\le\theta\le\pi$）。若用坐标表示，则
$$\vec a\cdot\vec b=a_xb_x+a_yb_y+a_zb_z.$$
它满足对称性，且对两个变元都是线性的，并且 $\vec a\cdot\vec a=|\vec a|^2$。

几何上，$\vec a$ 在 $\vec b$ 方向上的**投影**为
$$\operatorname{Proj}_{\vec b}\vec a=\frac{\vec a\cdot\vec b}{|\vec b|}=|\vec a|\cos\theta.$$
由定义可直接得到夹角公式
$$\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|},$$
以及垂直条件 $\vec a\perp\vec b\iff \vec a\cdot\vec b=0$（约定零向量与任意向量垂直）。注意点积的结果是**数量**，不是向量；它的符号反映夹角是锐角、直角还是钝角。

### 向量积

向量 $\vec a,\vec b$ 的**向量积**（叉积、外积）记作 $\vec a\times\vec b$，它是一个向量：模为 $|\vec a|\,|\vec b|\sin\theta$，方向垂直于 $\vec a,\vec b$ 所确定的平面，且使 $(\vec a,\vec b,\vec a\times\vec b)$ 构成右手系。模的几何意义是：$|\vec a\times\vec b|$ 等于以 $\vec a,\vec b$ 为邻边的平行四边形的面积。

在右手直角坐标系中，$\vec a\times\vec b$ 的坐标由行列式给出：
$$\vec a\times\vec b=\begin{vmatrix}\vec i&\vec j&\vec k\\ a_x&a_y&a_z\\ b_x&b_y&b_z\end{vmatrix}
=\big(a_yb_z-a_zb_y,\ a_zb_x-a_xb_z,\ a_xb_y-a_yb_x\big).$$
主要性质：反交换律 $\vec b\times\vec a=-\vec a\times\vec b$；分配律；$(k\vec a)\times\vec b=k(\vec a\times\vec b)$；$\vec a\times\vec a=\vec 0$。对非零向量，$\vec a\times\vec b=\vec 0\iff \vec a\parallel\vec b$。此外由模的平方与点积可得 Lagrange 恒等式
$$|\vec a\times\vec b|^2=|\vec a|^2|\vec b|^2-(\vec a\cdot\vec b)^2.$$

### 混合积

称 $(\vec a\times\vec b)\cdot\vec c$ 为 $\vec a,\vec b,\vec c$ 的**混合积**，记作 $[\vec a\vec b\vec c]$。在坐标下它是三阶行列式：
$$[\vec a\vec b\vec c]=\begin{vmatrix}a_x&a_y&a_z\\ b_x&b_y&b_z\\ c_x&c_y&c_z\end{vmatrix}.$$
其绝对值等于以 $\vec a,\vec b,\vec c$ 为棱的平行六面体的体积：底面积为 $|\vec a\times\vec b|$，高为 $\vec c$ 在 $\vec a\times\vec b$ 方向投影的绝对值，故体积 $V=|(\vec a\times\vec b)\cdot\vec c|$。符号则反映三个向量的左右手次序。

混合积在轮换顺序下不变：
$$[\vec a\vec b\vec c]=[\vec b\vec c\vec a]=[\vec c\vec a\vec b],$$
交换任意两个变元则变号。因此 $[\vec a\vec b\vec c]=0$ 当且仅当 $\vec a,\vec b,\vec c$ 共面（线性相关）。

### 向量方法在几何证明中的应用

向量运算能把几何关系翻译为代数等式，避免辅助线。常用的翻译有：

- **三点共线**：$\vec{AB}\parallel\vec{AC}$，即 $\vec{AB}\times\vec{AC}=\vec 0$，或存在实数 $\lambda$ 使 $\vec{AC}=\lambda\vec{AB}$；
- **两线平行**：方向向量平行，即叉积为零；
- **两线垂直**：方向向量点积为零；
- **中点与分点**：用定比分点公式直接写出，无需构造相似三角形；
- **面积**：三角形 $ABC$ 的面积 $S=\frac12|\vec{AB}\times\vec{AC}|$，平行四边形面积为其两倍。

例如证明“平行四边形对角线互相平分”：设 $\vec{AB}=\vec a$、$\vec{AD}=\vec b$，则对角线向量为 $\vec a+\vec b$ 与 $\vec b-\vec a$，两条对角线的中点分别是 $\frac{\vec a+\vec b}{2}$ 与 $\vec a+\frac{\vec b-\vec a}{2}=\frac{\vec a+\vec b}{2}$（均以 $A$ 为起点），完全相同。这种“把结论化成向量等式再验证”的做法，是解析几何中证明题的通用策略。

### 与线性代数的联系

向量是一个抽象的向量空间元素，坐标系选定一组基 $(\vec i,\vec j,\vec k)$ 后，向量与有序三元组一一对应。数量积是欧氏内积的特例；标准正交基下坐标就是各基向量方向的分量。对任意一组线性无关向量，用 Gram–Schmidt 正交化可构造标准正交基，这个工具在二次曲面正交化简时还会以“主轴”的形式出现。理解“几何性质与坐标选择无关、坐标表达依赖基的选择”，是理解下一节坐标变换的关键。

## 关键推导与直觉

**点积坐标公式的来源。** 将 $\vec a$ 与 $\vec b$ 都写成基向量的线性组合：
$$\vec a\cdot\vec b=(a_x\vec i+a_y\vec j+a_z\vec k)\cdot(b_x\vec i+b_y\vec j+b_z\vec k).$$
利用 $\vec i\cdot\vec i=\vec j\cdot\vec j=\vec k\cdot\vec k=1$ 与不同基向量正交（点积为 $0$），交叉项全部消失，只剩 $a_xb_x+a_yb_y+a_zb_z$。可见坐标公式的本质是“正交基 + 单位长”把双线性形式对角化。

**叉积方向的右手定则。** 右手定则并非偶然约定，而是为了让叉积的行列式公式与右手坐标系自洽。把右手四指从 $\vec a$ 转向 $\vec b$（转角取 $0$ 到 $\pi$），拇指方向即 $\vec a\times\vec b$ 的方向。这解释了反交换律：交换 $\vec a,\vec b$ 相当于把旋转方向反过来，法向量随之反向。

**混合积与有向体积。** 把三阶行列式按行展开即可看出混合积与坐标的关系；从几何上看，$[\vec a\vec b\vec c]$ 的绝对值是平行六面体体积，正负号表示 $(\vec a,\vec b,\vec c)$ 与坐标系的定向是否一致。判断四点共面时，常用 $\vec{P_1P_2}\cdot(\vec{P_1P_3}\times\vec{P_1P_4})=0$。

## 常见误区

- **把数量积当成向量** → 数量积的结果是标量，可为正、零、负；符号表示夹角是锐角、直角还是钝角，不是方向。
- **误以为 $\vec a\cdot\vec b=0$ 意味着某个向量为零** → 只要有一个是零向量，或两向量垂直，点积都为零，需分情况讨论。
- **叉积满足交换律** → 正确的是 $\vec b\times\vec a=-\vec a\times\vec b$；方向约定是反交换律的来源。
- **混合积交换次序不变号** → 轮换不变，但交换任意两个变元会变号，判断共面时不必担心，但计算有向体积时必须注意次序。
- **叉积公式算错分量符号** → 用行列式展开时注意 $a_zb_x-a_xb_z$ 这类项的次序，建议用“划行划列”的手势复核。

## 自查问题

1. 数量积的几何意义是什么？为什么“垂直”可以用点积为零统一刻画？
2. 若坐标不变、只改变基与坐标轴方向，向量的长度和两向量的夹角会改变吗？坐标表达式会改变吗？
3. 如何用混合积判断空间中四个点是否共面？有向体积的符号有何含义？
4. 方向余弦满足的恒等式如何由坐标与距离关系推出？
5. 叉积的右手约定和反交换律之间有什么内在联系？

（答案见习题 `math/analytic-geometry/vectors-coordinates#1`–`#8`。）
