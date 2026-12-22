---
id: math/riemannian-geometry/comparison-theorems
title: 曲率比较定理
subject: math
course: 黎曼几何
courseSlug: riemannian-geometry
order: 5
difficulty: 5
prerequisites: [math/riemannian-geometry/curvature-tensor, math/riemannian-geometry/jacobi-fields]
related: []
tags: [Rauch比较, Toponogov比较, 球面定理, 割迹]
---

# 曲率比较定理

## 定位

在建立了测地线、曲率、Jacobi 场与共轭点之后，一个核心问题浮现：已知曲率的上下界，能推出流形的哪些整体性质？曲率比较定理对此给出系统回答：Rauch 比较 Jacobi 场的增长，Bonnet–Myers 由 Ricci 下界控制直径与基本群，Cartan–Hadamard 由非正曲率控制拓扑，Toponogov 比较三角形的角，球面定理把夹曲率与球面拓扑联系起来。本节点是课程整体性结论的汇聚点，也把割迹、直径、单射半径、共轭半径等整体量纳入视野。

## 知识清单

- 常曲率模型空间 $M_k$ 及其 Jacobi 场；
- Rauch 比较定理（低曲率与高曲率版本）；
- 共轭半径、割点距离的估计；
- Bonnet–Myers 定理（Ricci 下界）；
- Cartan–Hadamard 定理（非正曲率）；
- Toponogov 三角形比较定理（铰链形式与三角形形式）；
- 球面定理（Rauch 的 $1/4$-pinching）；
- Bishop–Gromov 体积比较（简述）；
- 割迹、单射半径、直径等整体量。

## 核心内容

### 1. 常曲率模型空间

对常数 $k\in\mathbb R$，记 $M_k$ 为完备单连通常曲率 $k$ 空间：$k>0$ 时是半径 $1/\sqrt k$ 的球面，$k=0$ 时是 $\mathbb R^n$，$k<0$ 时是双曲空间 $\mathbb H^n$。其曲率张量为

$$R(X,Y)Z=k\bigl(\langle Y,Z\rangle X-\langle X,Z\rangle Y\bigr).$$

沿 $M_k$ 中单位速测地线，满足 $J(0)=0$、$|J'(0)|=1$ 的法 Jacobi 场长度函数为

$$s_k(t)=\begin{cases}\dfrac{\sin(\sqrt k\,t)}{\sqrt k}, & k>0,\\[4pt] t, & k=0,\\[4pt] \dfrac{\sinh(\sqrt{-k}\,t)}{\sqrt{-k}}, & k<0.\end{cases}$$

因此 $k>0$ 时第一个共轭点在 $t=\pi/\sqrt k$（重数 $n-1$），$k\le0$ 时没有共轭点；$M_k$ 的割迹与共轭点重合于第一共轭点（$k>0$ 时即对径点）。

### 2. Rauch 比较定理

设 $\gamma,\tilde\gamma:[0,L]\to M,M_k$ 是单位速测地线，$J,\tilde J$ 分别是沿它们的法 Jacobi 场，满足

$$J(0)=\tilde J(0)=0,\qquad |J'(0)|=|\tilde J'(0)|,$$

并设 $\tilde J$ 在 $(0,L]$ 上无零点（当 $k>0$ 时这等价于 $L\le\pi/\sqrt k$）。则：

- 若沿 $\gamma$ 的截面曲率 $K(\dot\gamma,\hat J)\le k$，则 $|J(t)|\ge|\tilde J(t)|$；
- 若 $K(\dot\gamma,\hat J)\ge k$，则 $|J(t)|\le|\tilde J(t)|$。

一句话：**低曲率使测地线散开得更快，高曲率使其汇聚得更快。** 比较的条件必须包含相同初始数据与比较场在区间内没有零点；当比较场在区间内部出现零点时，比较结论要分段理解。

由 Rauch 直接得到共轭点估计：

- 若 $K\le k$（$k>0$），则沿任何测地线，第一共轭点距离 $\ge\pi/\sqrt k$；特别地，$K\le0$ 时没有共轭点（与欧氏模型比较）。
- 若 $K\ge k>0$，则第一共轭点距离 $\le\pi/\sqrt k$，从而割点距离也 $\le\pi/\sqrt k$。

### 3. Bonnet–Myers 定理

**定理（Bonnet–Myers）** 设 $(M,g)$ 是完备连通的 $n$ 维黎曼流形，且存在常数 $k>0$ 使

$$\mathrm{Ric}\ge(n-1)k\,g.$$

则 $M$ 的直径 $\le\pi/\sqrt k$，特别地 $M$ 紧致；任意长度 $>\pi/\sqrt k$ 的测地线都不是极小测地线；$M$ 的基本群有限。

证明的关键是第二变分：取长度 $L>\pi/\sqrt k$ 的单位速测地线 $\gamma$，沿 $\gamma$ 取平行的法标准正交标架 $E_1,\dots,E_{n-1}$，令 $V_i(t)=\sin(\pi t/L)E_i(t)$。则 $V_i$ 在两端为零，且

$$\sum_{i=1}^{n-1}I(V_i,V_i)=\int_0^L\Bigl[(n-1)\bigl(\tfrac{\pi}{L}\bigr)^2-\mathrm{Ric}(\dot\gamma,\dot\gamma)\Bigr]\sin^2\frac{\pi t}{L}\,dt<0,$$

因为 $(\pi/L)^2<k\le\mathrm{Ric}(\dot\gamma,\dot\gamma)/(n-1)$。于是指标形式有负方向，$\gamma$ 不最短。由 Hopf–Rinow，任意两点由某条极小测地线连接，其长度即距离，故直径不超过 $\pi/\sqrt k$；完备加有界直径推出有界闭球紧，故 $M$ 紧。对万有覆盖同样成立，故万有覆盖紧致、其覆盖变换群有限，从而基本群有限。

注意证明只用了 Ricci 下界；若只有逐点的 $\mathrm{Ric}>0$ 而没有一致正下界，结论不成立（例如旋转抛物面 $\{(x,y,z):z=x^2+y^2\}$ 是完备非紧的，且具有正曲率）。

### 4. Cartan–Hadamard 定理

**定理（Cartan–Hadamard）** 设 $(M,g)$ 完备、单连通且截面曲率 $K\le0$。则对任意 $p$，指数映射

$$\exp_p:T_pM\longrightarrow M$$

是微分同胚。因此 $M$ 微分同胚于 $\mathbb R^n$，任意两点间存在唯一的极小测地线，沿任何测地线都没有共轭点。

证明要点：由 Rauch 与欧氏空间比较，$K\le0$ 时无共轭点，故 $\exp_p$ 处处非退化，是局部微分同胚。完备性保证从 $p$ 出发的每条测地线可无限延伸，Hopf–Rinow 给出 $p$ 到任意点的极小测地线，故 $\exp_p$ 满射。若存在两条不同的极小测地线连接 $p$ 与 $q$，则它们构成一个测地三角形，在 $K\le0$ 下与该三角形比较可知内角和不会超过 $\pi$，但简单闭路与极小性会给出矛盾（等价地，可选取中点并利用比较估计），故 $\exp_p$ 单射。满射、单射的局部微分同胚即微分同胚。

### 5. Toponogov 三角形比较

**铰链形式：** 设 $M$ 完备且 $K\ge k$。在 $p$ 处取铰链：两条测地线段 $\gamma_1,\gamma_2$ 从 $p$ 出发，长度分别为 $a,b$，夹角为 $\theta$。在模型空间 $M_k$ 中取具有同样 $a,b$ 与夹角 $\theta$ 的比较铰链，其两端点距离记为 $c_k$。则

$$d\bigl(\gamma_1(a),\gamma_2(b)\bigr)\le c_k.$$

**三角形形式：** 设 $\gamma_1,\gamma_2,\gamma_3$ 构成测地三角形，边长分别为 $a,b,c$。若 $K\ge k$（对 $k>0$ 需三角形"足够小"，即周长不超过 $2\pi/\sqrt k$ 等附加条件），则各角满足

$$\angle_M\ge\angle_{M_k}.$$

即正曲率下的三角形比欧氏三角形"更胖"、内角更大；负曲率下相反。Toponogov 定理的证明本质上是 Rauch 比较的等价的"距离比较"表述：沿铰链的一条边做变分，用二阶变分与指标形式比较端点距离，得到 $c\le c_k$。

### 6. 球面定理与割迹

**Rauch 球面定理：** 设 $M$ 是紧致单连通 $n$ 维黎曼流形，且（适当缩放后）截面曲率满足

$$\frac14<K\le1.$$

则 $M$ 同胚于 $S^n$。常数 $1/4$ 不可改进：复射影空间 $\mathbb{CP}^n$ 在 Fubini–Study 度量适当缩放下满足 $K\in[1/4,1]$ 而不是球面。

证明思路由三块组成：Rauch 比较给出共轭半径的估计（上界 $K\le1$ 使第一共轭点不早于 $\pi$）；Klingenberg 引理分析割迹（$K$ 有正下界时，割点要么是共轭点，要么存在两条等长极小测地线），并由 $1/4$-pinching 得到单射半径下界；最后利用 $\exp_p$ 在半径不小于 $\pi$ 的球上是微分同胚、球面边界由距离函数的水平集构成，把 $M$ 写成两个闭球的并并沿球面粘合，从而得到同胚于球面。整体估计中，Klingenberg 引理与割迹是连接局部曲率与整体拓扑的关键环节。

**割迹要点：** 对完备 $M$ 与 $p$，割迹 $\mathrm{Cut}(p)$ 是紧的、闭的，且通常具有零测度（但可以不光滑）；在割点处要么是共轭点，要么至少存在两条等长极小测地线。距离函数在 $M\setminus(\{p\}\cup\mathrm{Cut}(p))$ 上光滑。单射半径 $\mathrm{inj}(M)=\inf_p\mathrm{inj}(p)$ 是整体几何的重要尺度，球面定理证明中正是对它的估计起决定作用。另外，Bishop–Gromov 体积比较由 Ricci 下界控制体积增长：$\mathrm{Ric}\ge(n-1)k$ 推出小测地球体积不超过模型空间相应球的体积，这是 Bonnet–Myers 的"体积版"推广。

## 关键推导与直觉

**Rauch 比较的标量论证。** 对法 Jacobi 场 $J$，令 $r=|J|$。由 Jacobi 方程，

$$r''=\frac{|J'|^2-\langle \hat J,J'\rangle^2}{r}-K(\hat J,\dot\gamma)\,r\ge -K(\hat J,\dot\gamma)\,r.$$

若 $K\le k$，则 $r''\ge -kr$；比较函数 $s_k$ 满足 $s_k''=-ks_k$。在 $r(0)=s_k(0)=0$、$r'(0)=s_k'(0)$ 下，Sturm 比较给出 $r(t)\ge s_k(t)$（在 $s_k$ 不与零相交的区间上）。高曲率版同理反向。这个推导清楚地显示了在比较定理中"$K$ 的上界对应 $|J|$ 的下界、$K$ 的下界对应 $|J|$ 的上界"的对应关系。

**Bonnet–Myers 的迹论证。** 将法平行标架上的指标形式沿全部 $n-1$ 个法方向求和，交叉项不出现，曲率项合成 $\mathrm{Ric}(\dot\gamma,\dot\gamma)$；只要 $L>\pi/\sqrt k$，正弦试探函数的导数能量小于 Ricci 项，从而使指标之和严格为负。这里"$(n-1)$"与 $\pi/\sqrt k$ 的出现直接来自正弦函数的特征值。

**Cartan–Hadamard 的直觉。** 非正曲率意味着相邻测地线指数地散开，永远不再相交，因此从一点发出的测地线不会在别处相撞（无共轭点），加上完备性与单连通性，整个流形就是切空间的一个"无折叠"的展开。

**Toponogov 的直觉。** 在薄三角形中，曲率下界控制测地线向内弯折的程度；把三角形的两条边固定，曲率越大，底边越短，从而顶角越大。这是"正曲率三角形更胖"的定量版本。

## 常见误区

- **误区：** Rauch 比较中曲率上界与 Jacobi 场大小的关系可随意使用。**正解：** $K\le k$ 对应 $|J|\ge|J_k|$，$K\ge k$ 对应 $|J|\le|J_k|$；并且需要同初始数据、法 Jacobi 场、比较场在区间内无零点等条件。
- **误区：** Bonnet–Myers 的假设是截面曲率有正下界。**正解：** 假设是 Ricci 曲率有正下界 $\mathrm{Ric}\ge(n-1)k$，这比截面曲率下界弱；结论是直径有上界、基本群有限，而非体积上界或单射半径下界。
- **误区：** 只要 $\mathrm{Ric}>0$ 就能推出紧致。**正解：** 需要一致的正常数下界 $(n-1)k$；旋转抛物面等完备非紧流形具有处处正的曲率。
- **误区：** Cartan–Hadamard 不需要"单连通"或"完备"。**正解：** 平坦环面完备但非单连通，其指数映射是覆盖而非微分同胚；挖去一点的平面 $K=0$ 非完备，也不满足结论。
- **误区：** Toponogov 比较对任意大三角形都成立。**正解：** $k>0$ 时，比较三角形须满足存在性条件（如周长、边长不超过 $2\pi/\sqrt k$ 的限制）；一般大三角形要分段或加条件处理。
- **误区：** 球面定理中 $1/4$ 可以换成"小于等于 $1/4$"或"只要正曲率"。**正解：** 需要严格大于 $1/4$ 的夹曲率下界（$\mathbb{CP}^n$ 在 $1/4$ 处给出反例），且需要单连通（$\mathbb{RP}^n$ 正曲率但不单连通）。夹曲率是对所有点的所有平面而言。
- **误区：** 割迹一定是光滑子流形。**正解：** 割迹可以是非光滑的、甚至复杂的闭集，通常仅具有零测度；只有加上对称性等条件时才光滑。
- **误区：** 曲率下界 $K\ge k>0$ 立即给出单射半径下界。**正解：** 曲率下界主要控制割迹/共轭点与直径；单射半径下界还需要夹曲率上界、单连通性等整体条件配合。

## 自查问题

1. 写出 Rauch 比较定理并说明比较方向；由它如何得到共轭点距离的上下界？
2. 用第二变分证明 Bonnet–Myers 定理，并指出假设中为何是 Ricci 曲率而不是截面曲率。
3. Cartan–Hadamard 定理的三个条件各起什么作用？去掉单连通性会怎样？
4. 表述 Toponogov 比较定理的铰链形式与三角形形式，并说明它与"正曲率三角形更胖"的关系。
5. 球面定理中 $1/4$ 的 pinching 常数为什么不能放宽？证明中割迹与 Klingenberg 引理扮演什么角色？

以上问题的详细解答与相关练习见 `math/riemannian-geometry/comparison-theorems` 的习题。
