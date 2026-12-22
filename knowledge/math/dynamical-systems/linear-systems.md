---
id: math/dynamical-systems/linear-systems
title: 线性系统与稳定性
subject: math
course: 动力系统
courseSlug: dynamical-systems
order: 2
difficulty: 3
prerequisites: [math/dynamical-systems/flows-maps, math/algebra/eigenvalues-jordan]
related: []
tags: [线性化, 稳定性, 相图, 双曲性]
---

# 线性系统与稳定性

## 定位

线性系统 $\dot x=Ax$ 与 $x_{k+1}=Ax_k$ 是动力系统中能完整求解的一类，也是研究非线性系统局部行为的模板：线性化把非线性问题化为矩阵特征值问题。本节点给出连续与离散系统的解、稳定性的完整判据与平面相图分类，并引入 Lyapunov 方程与 Hartman–Grobman 定理，为下一节的 Lyapunov 直接方法做准备。

## 知识清单

- 矩阵指数 $e^{At}$、Jordan 标准形与离散的 $A^k$
- 常数变易公式与非齐次响应
- Lyapunov 稳定、渐近稳定、指数稳定
- 连续系统的特征值判据与半单条件
- 离散系统的乘子判据
- 双曲性、稳定/不稳定/中心子空间
- 平面线性系统的相图分类
- Hartman–Grobman 定理
- Lyapunov 方程与二次 Lyapunov 函数
- 非正规矩阵的瞬态增长

## 核心内容

### 解的矩阵形式

对 $\dot x=Ax$，$x(0)=x_0$，解为
$$x(t)=e^{At}x_0,\qquad e^{At}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}.$$
级数对任意矩阵绝对收敛。若 $A=PJP^{-1}$，$J=\operatorname{diag}(J_1,\dots,J_r)$，$J_i=\lambda_iI+N_i$（$N_i$ 幂零），则因 $\lambda_iI$ 与 $N_i$ 可交换，
$$e^{J_it}=e^{\lambda_it}\sum_{k=0}^{m_i-1}\frac{t^k}{k!}N_i^k,$$
其中 $m_i$ 是 Jordan 块大小。这说明解的每一个分量都是各项 $t^k e^{\lambda t}$ 的线性组合。离散系统 $x_{k+1}=Ax_k$ 的解为 $x_k=A^kx_0$，同样只需把 $e^{\lambda t}$ 换为 $\lambda^k$、把 $t^k$ 换为二项式系数；当 $|\lambda|$ 与 1 比较时，多项式因子不影响指数增长率。

非齐次系统 $\dot x=Ax+Bu(t)$ 的**常数变易公式**为
$$x(t)=e^{At}x_0+\int_0^t e^{A(t-s)}Bu(s)\,\mathrm ds.$$
离散对应为 $x_k=A^kx_0+\sum_{j=0}^{k-1}A^{k-1-j}Bu_j$。若 $A$ 的全部特征值实部为负，有界输入给出有界状态，这就是线性系统"稳定"的输入–输出含义；若输入频率与 $A$ 的纯虚特征值共振，则响应可能无界。

### 稳定性的定义与线性判据

考虑 $\dot x=f(x)$，$f(0)=0$。称原点 **Lyapunov 稳定**，若 $\forall\varepsilon>0$，$\exists\delta>0$，使 $\|x_0\|<\delta$ 时 $\|x(t)\|<\varepsilon$ 对所有 $t\ge0$ 成立；称**渐近稳定**，若它稳定且存在 $r>0$，使 $\|x_0\|<r$ 时 $x(t)\to0$；称**指数稳定**，若存在 $K,\alpha>0$，使局部有 $\|x(t)\|\le Ke^{-\alpha t}\|x_0\|$。对线性系统，渐近稳定、指数稳定与全局渐近稳定三者等价。

设 $A$ 的特征值为 $\lambda_j$。由 Jordan 形式可得：

- **渐近（指数）稳定** $\iff$ 所有 $\operatorname{Re}\lambda_j<0$；此时对任意 $\alpha>\alpha(A):=\max_j\operatorname{Re}\lambda_j$，存在 $K$ 使 $\|e^{At}\|\le Ke^{\alpha t}$。
- **Lyapunov 稳定** $\iff$ 所有 $\operatorname{Re}\lambda_j\le0$，且 $\operatorname{Re}\lambda_j=0$ 的特征值对应的 Jordan 块都是一阶的（即在该特征值处半单）。
- 若存在 $\operatorname{Re}\lambda_j>0$，则原点不稳定：沿对应的广义特征方向，轨道会无界增长。

离散系统的判据把左半平面换成单位圆盘：渐近稳定 $\iff|\lambda_j|<1$（谱半径 $\rho(A)<1$）；Lyapunov 稳定 $\iff|\lambda_j|\le1$ 且 $|\lambda_j|=1$ 的特征值半单。若 $|\lambda_j|>1$，则不稳定。

**半单条件不可省略**。取 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，特征值为 $0,0$，但
$$e^{At}=\begin{pmatrix}1&t\\0&1\end{pmatrix},$$
从 $(0,1)$ 出发的解为 $(t,1)$，无界，故原点不稳定。离散的 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 给出 $A^k=\begin{pmatrix}1&k\\0&1\end{pmatrix}$，同样不稳定。相反，纯虚特征值且半单时（如中心）解有界，原点 Lyapunov 稳定但不吸引。

### 平面线性系统的相图

设 $A$ 为 $2\times2$ 实矩阵，记 $\tau=\operatorname{tr}A$、$\Delta=\det A$。特征多项式为 $\lambda^2-\tau\lambda+\Delta$，判别式 $\tau^2-4\Delta$。

- $\Delta<0$：两实特征值异号，**鞍点**，不稳定；两特征方向分别为一维稳定流形与一维不稳定流形。
- $\Delta>0$，$\tau<0$：特征值实部都为负，**稳定**；判别式为负时是一对共轭复根（**稳定焦点**，轨道螺旋趋近原点），非负时为实根（**稳定节点**）。
- $\Delta>0$，$\tau>0$：对应地得到不稳定节点或**不稳定焦点**。
- $\Delta>0$，$\tau=0$：特征值为 $\pm i\sqrt{\Delta}$，**中心**；轨道是围绕原点的闭曲线（椭圆族），Lyapunov 稳定但不渐近稳定。
- $\Delta=0$：至少有一个零特征值，非双曲，需另行分析（可能有平衡点直线，也可能不稳定，如 $\begin{pmatrix}0&1\\0&0\end{pmatrix}$）。
- 重根 $\lambda=\tau/2$ 时，若可对角化（两个线性无关特征向量）得到星形节点；否则只有一个特征向量，得到退化（非正常）节点，轨道沿特征方向切向进入。

相图的几何由特征向量与特征值的符号决定：实特征值对应沿特征方向的拉伸/压缩，复特征值对应旋转加伸缩。注意 $\Delta<0$ 时必为鞍点，不论 $\tau$ 的大小。

### 不变子空间与双曲性

对 $n$ 维实矩阵 $A$，定义广义特征空间
$$E^s=\bigoplus_{\operatorname{Re}\lambda<0}\ker(A-\lambda I)^n,\quad E^u=\bigoplus_{\operatorname{Re}\lambda>0}\ker(A-\lambda I)^n,\quad E^c=\bigoplus_{\operatorname{Re}\lambda=0}\ker(A-\lambda I)^n.$$
三者都是 $A$-不变子空间，且 $\mathbb R^n=E^s\oplus E^u\oplus E^c$。$E^s$ 中的轨道指数衰减，$E^u$ 中的轨道指数增长，$E^c$ 中的轨道多项式增长（若半单则有界）。若 $E^c=\{0\}$（没有实部为零的特征值），称 $A$ 是**双曲**的；此时 $E^s$ 与 $E^u$ 分别是稳定与不稳定子空间。对离散系统，把条件换为 $|\lambda|\lessgtr1$，$E^c$ 对应 $|\lambda|=1$。

双曲线性系统是结构稳定的，且局部拓扑等价于其线性部分（Hartman–Grobman 定理）。非双曲时，小扰动或高阶项可能改变相图，这正是分岔与中心流形分析的对象。

### 线性化：Lyapunov 间接法与 Hartman–Grobman

设 $\dot x=f(x)$，$f(0)=0$，$f\in C^1$，$A=Df(0)$。

- 若所有 $\operatorname{Re}\lambda_j<0$，则原点局部指数稳定。
- 若存在 $\operatorname{Re}\lambda_j>0$，则原点不稳定。
- 若 $\max_j\operatorname{Re}\lambda_j=0$（$A$ 非双曲），线性部分不能判定：原点可能渐近稳定、Lyapunov 稳定但不吸引，也可能不稳定。

前两条称为 **Lyapunov 间接法（线性化法）**。第一条证明思路：把 $f(x)=Ax+o(\|x\|)$ 看作线性系统加高阶扰动，线性部分一致指数衰减，只要初始点足够小，扰动项在有限时间内被吸收。第三条无法判定，原因是中心方向上的高阶项与线性项同阶或更慢。

**Hartman–Grobman 定理**：若 $A=Df(0)$ 双曲，则存在原点的邻域 $U$ 与 $U$ 到某邻域 $V$ 的同胚 $h$，使
$$h(\varphi_t(x))=e^{At}h(x)$$
对所有使两边有定义的 $t$ 成立。即非线性系统的局部相图与线性系统拓扑共轭，稳定性类型（节点、鞍点、焦点）得以保持。稳定流形定理进一步断言：局部稳定流形 $W^s_{\mathrm{loc}}$ 与 $E^s$ 在原点相切，维数等于 $E^s$ 的维数；不稳定流形类似。中心情形存在中心流形，相切于 $E^c$，约化到中心流形上的动力系统决定稳定性，但中心流形一般不唯一。

以系统
$$\dot x=y-x(x^2+y^2),\qquad \dot y=-x-y(x^2+y^2)$$
为例，$Df(0)=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ 的特征值为 $\pm i$，线性化不能判定。令 $r^2=x^2+y^2$，则 $r\dot r=x\dot x+y\dot y=-r^4$，即 $\dot r=-r^3$，于是 $r(t)\to0$，原点渐近稳定。若把两个三次项前的符号改为正，则 $\dot r=r^3$，原点不稳定。两个非线性系统的线性部分完全相同，结论却相反。

离散映射的线性化判据相同：$F(0)=0$，$A=DF(0)$，$|\lambda|<1$ 时局部渐近稳定，$|\lambda|>1$ 时不稳定，$|\lambda|=1$ 时线性化失效。

### Lyapunov 方程

设 $A$ 的全部特征值实部为负。对任意对称正定矩阵 $Q$，存在唯一对称正定矩阵 $P$ 满足
$$A^{\mathsf T}P+PA=-Q.$$
取 $V(x)=x^{\mathsf T}Px$，沿轨道 $\dot V=x^{\mathsf T}(A^{\mathsf T}P+PA)x=-x^{\mathsf T}Qx<0$，故原点指数稳定。反之，若存在 $P,Q>0$ 满足该方程，则 $A$ 必为 Hurwitz 矩阵。$P$ 可由积分表示
$$P=\int_0^\infty e^{A^{\mathsf T}t}Qe^{At}\,\mathrm dt.$$
离散版本为 $A^{\mathsf T}PA-P=-Q$，当 $\rho(A)<1$ 时 $P=\sum_{k=0}^\infty (A^{\mathsf T})^kQA^k$。Lyapunov 方程把"特征值判据"与"构造一个沿轨道下降的二次型"这两种看似不同的判据联系起来，是下一节 Lyapunov 直接方法的线性特例。

### 非正规矩阵与瞬态增长

特征值决定的是渐近增长率。对任意 $\alpha>\alpha(A)$，存在常数 $K\ge1$ 使 $\|e^{At}\|\le Ke^{\alpha t}$，而且
$$\lim_{t\to\infty}\frac1t\ln\|e^{At}\|=\alpha(A).$$
但 $K$ 可能远大于 1，导致轨道在衰减之前出现可观的瞬态增长。取
$$A=\begin{pmatrix}-1&M\\0&-1\end{pmatrix},\qquad e^{At}=e^{-t}\begin{pmatrix}1&Mt\\0&1\end{pmatrix},$$
在 $t=1$ 处范数可达约 $M/e$，尽管两个特征值都是 $-1$。这一现象称为非正规性导致的瞬态增长，对稳定性分析、数值方法与控制设计都很重要；它与"特征值小＝很快稳定"的直觉并不矛盾，因为 $K$ 只影响瞬态，渐近速率仍由实部决定。对正常矩阵（如对称阵）可取 $K=1$。

## 关键推导与直觉

1. **特征值判据的来源**。Jordan 块给出解为 $t^ke^{\lambda t}$ 的线性组合。由于 $|t^ke^{\lambda t}|=t^k e^{\operatorname{Re}\lambda\,t}$，指数因子决定极限：$\operatorname{Re}\lambda<0$ 时任何多项式因子都不影响其趋于 0；$\operatorname{Re}\lambda>0$ 时无界；$\operatorname{Re}\lambda=0$ 时 $k=0$ 有界、$k\ge1$ 无界，这正是半单条件的含义。离散情形由 $|\lambda|^k$ 与单位圆的比较得到同样结论。
2. **Lyapunov 方程为什么等价于 Hurwitz**。若 $A$ 稳定，则 $e^{At}$ 指数衰减，积分 $P=\int_0^\infty e^{A^{\mathsf T}t}Qe^{At}\,\mathrm dt$ 收敛；直接对 $e^{A^{\mathsf T}t}Qe^{At}$ 求导并积分，得 $A^{\mathsf T}P+PA=-Q$。反之，对 $V=x^{\mathsf T}Px$ 求导得 $\dot V=-x^{\mathsf T}Qx$，正定性迫使轨道指数趋零，从而所有特征值实部为负。这个构造把全局的积分定义转化为一个有限维的线性方程。
3. **中心情形为什么失效**。在 $\dot x=y-xr^2$，$\dot y=-x-yr^2$ 中，$r$ 的方程是 $\dot r=-r^3$，解的长时行为是 $r\sim t^{-1/2}$，趋于 0 但比指数慢；线性部分 $\dot r=0$ 则预测半径不变。可见当线性项不提供径向伸缩时，任意高阶项都可能决定最终归宿；因此必须做中心流形约化或寻找 Lyapunov 函数。

## 常见误区

- **误区**：所有特征值实部 $\le0$ 就说明 Lyapunov 稳定。→ **正解**：还需实部为零的特征值半单；$\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 是反例，其解含 $t$ 项，无界。
- **误区**：特征值实部为零必为"中心"或"稳定"。→ **正解**：可能有非平凡 Jordan 块造成多项式增长；即使半单，也只是线性系统稳定，非线性扰动下可能变为稳定焦点或不稳定焦点。
- **误区**：线性化在虚轴上失效只发生在理论题中。→ **正解**：$\dot x=y-xr^2$ 与 $\dot x=y+xr^2$ 的线性部分完全相同，但前者原点渐近稳定、后者不稳定，说明高阶项确实能决定稳定性。
- **误区**：$\alpha(A)<0$ 意味着 $\|e^{At}\|$ 单调下降。→ **正解**：只保证存在 $K,\alpha$ 使 $\|e^{At}\|\le Ke^{\alpha t}$；非正规矩阵可有瞬态增长，$\|e^{At}\|$ 先升后降。
- **误区**：$\det A<0$ 的平衡点可能是稳定焦点。→ **正解**：$\Delta<0$ 时两特征值异号，必为鞍点，不稳定；焦点只出现在 $\Delta>0$ 且判别式为负时。
- **误区**：中心一定是 Lyapunov 稳定。→ **正解**：线性系统有中心时确实有界（Lyapunov 稳定），但不能据此断言对应的非线性系统；非线性中心可被高阶项变成稳定或不稳定焦点。

## 自查问题

1. 线性系统 Lyapunov 稳定与渐近稳定的特征值充要条件分别是什么？为什么零实部需要半单？——见习题 #1
2. 矩阵 $\begin{pmatrix}-1&2\\-2&-1\end{pmatrix}$ 对应哪种相图？——见习题 #2
3. 求 $\dot x=\begin{pmatrix}1&1\\0&1\end{pmatrix}x$，$x(0)=(0,1)^{\mathsf T}$ 的解。——见习题 #3
4. 系统 $\dot x=y-x(x^2+y^2)$，$\dot y=-x-y(x^2+y^2)$ 的原点是否稳定？线性化能判定吗？——见习题 #4
5. 若 $A$ 的全部特征值实部为负，如何构造 $P>0$ 使 $A^{\mathsf T}P+PA=-I$？——见习题 #5
