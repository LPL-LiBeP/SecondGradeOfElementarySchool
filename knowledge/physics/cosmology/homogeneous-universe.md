---
id: physics/cosmology/homogeneous-universe
title: FLRW 度规与宇宙膨胀
subject: physics
course: 宇宙学
courseSlug: cosmology
order: 1
difficulty: 4
prerequisites: [physics/general-relativity/einstein-equations]
related: []
tags: [FLRW度规, 宇宙膨胀, Friedmann方程, 哈勃定律]
---

# FLRW 度规与宇宙膨胀

## 定位

真实宇宙的引力场高度不均匀，但在宇宙学尺度上可用均匀各向同性的背景描述。本节点从推广相对论的 Einstein 方程与能量—动量守恒出发，解出 Friedmann 方程，得到尺度因子、红移、膨胀历史和宇宙学距离——这是后面热历史、微扰论、暴胀和结构形成的共同背景。

## 知识清单

- 宇宙学原理与 FLRW 度规
- 尺度因子、宇宙时、共动坐标与共形时间
- 宇宙学红移、哈勃—勒梅特定律与真速度/本动速度
- Einstein 方程在 FLRW 背景下的形式
- Friedmann 方程与加速度方程
- 能量—动量守恒与状态方程 $w$，各成分随 $a$ 的标度
- 临界密度、密度参数、曲率与平坦性
- 单一成分解：辐射、物质、$\Lambda$；宇宙年龄
- 粒子视界、事件视界与共动哈勃半径
- 共动距离、光度距离、角直径距离与 Etherington 关系
- $\Lambda$CDM 的参数与观测限制

## 核心内容

### 1. 宇宙学原理与 FLRW 度规

在尺度大于约 $100\,\mathrm{Mpc}$ 时，宇宙在大尺度上均匀、各向同性。具有这种对称性的四维时空度规是 FLRW（Friedmann–Lemaître–Robertson–Walker）度规：

$$
ds^2=-c^2dt^2
+a^2(t)\left[
\frac{dr^2}{1-kr^2}+r^2\left(d\theta^2+\sin^2\theta\,d\phi^2\right)
\right].
$$

这里 $t$ 是共动观测者的固有时（宇宙时），$a(t)>0$ 是带长度量纲的尺度因子，$k=+1,0,-1$ 分别表示闭合、平直、开放的空间。常取 $a(t_0)=1$，于是共动坐标 $r$（或 $\chi$）以长度计；物理距离为 $d=a(t)\chi$（对 $k=0$ 可直接用 $\chi$；对曲率空间用 $S_k(\chi)$ 定义横向距离）。必须区分：星系的共动坐标基本不随时间变，物理距离却随 $a$ 变化；本动速度是相对共动坐标的速度。

定义共形时间 $d\eta=dt/a$，共形变换可把光锥写成与 Minkowski 类似的形式，这对因果结构和微扰方程非常方便。定义哈勃参数

$$
H(t)=\frac{\dot a}{a}.
$$

尺度因子的整体归一化（取 $a_0=1$）只是单位选择，$a=1$、$z=0$ 都只是“今天”的约定。

### 2. 红移、哈勃律与本动速度

光沿径向零测地线传播，共动坐标满足 $\int_{t_e}^{t_0} c\,dt/a=\int_0^\chi dr/\sqrt{1-kr^2}$。比较相邻两个波峰（发射间隔 $\delta t_e$、接收间隔 $\delta t_0$），右端固定，微分得 $\delta t_0/a_0=\delta t_e/a(t_e)$，因此

$$
1+z\equiv\frac{\lambda_0}{\lambda_e}
=\frac{a_0}{a(t_e)}
=\frac{1}{a(t_e)}\quad(a_0=1).
$$

这就是**宇宙学红移**，它是光在膨胀背景中传播的结果。对近邻星系，$a(t_e)\simeq a_0[1-H_0(t_0-t_e)]$，$t_0-t_e\simeq d/c$，于是 $z\simeq H_0d/c$，即 $cz=H_0d$，这就是低红移哈勃—勒梅特定律；它不是新规律，而是红移—尺度因子关系的一阶展开。

观测到的红移还含星系本动速度（相对共动系）的多普勒成分，$z_{\rm obs}\simeq z_{\rm cos}+v_{\rm pec}/c$（$v\ll c$）；近处星系本动速度可造成显著偏差。对 $z\gtrsim1$，$cz$ 不能解释为真空中的相对速度。超过 $c$ 的“退行速度” $v_{\rm rec}=\dot a\chi=Hd$ 不是局部惯性系中的粒子速度，不违反狭义相对论；在局部、星系尺度上任何物体相对当地共动系的速度远小于 $c$。

### 3. Einstein 方程、Friedmann 方程与连续性

把 Einstein 方程

$$
G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}
$$

用于 FLRW 度规和理想流体 $T^\mu{}_\nu=\mathrm{diag}(-\rho c^2,p,p,p)$，由 $00$ 分量和 $ij$ 分量分别得到

$$
\boxed{H^2=\frac{8\pi G}{3}\rho
-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}}
$$

$$
\boxed{\frac{\ddot a}{a}
=-\frac{4\pi G}{3}\left(\rho+\frac{3p}{c^2}\right)
+\frac{\Lambda c^2}{3}}
$$

$ij$ 分量的迹给出第二式（加速度方程）。注意，压强在广义相对论中是引力的源；这是牛顿引力没有的。两式还要配合守恒方程（由 Bianchi 恒等式或 $T^\mu{}_\nu$ 的协变守恒得到）

$$
\dot\rho+3H\left(\rho+\frac{p}{c^2}\right)=0.
$$

对常状态方程 $p=w\rho c^2$，分离变量得

$$
\rho\propto a^{-3(1+w)}.
$$

于是：辐射 $w=1/3$，$\rho_r\propto a^{-4}$；非相对论物质 $w=0$，$\rho_m\propto a^{-3}$；宇宙学常数 $w=-1$，$\rho_\Lambda=\Lambda c^2/(8\pi G)$ 为常数；空间曲率项可按有效 $w=-1/3$ 处理（$\rho_k\propto a^{-2}$）。把 $\Lambda$ 并入 $\rho_\Lambda$，第一式写为

$$
H^2=H_0^2\left[
\Omega_{r0}a^{-4}+\Omega_{m0}a^{-3}
+\Omega_{k0}a^{-2}+\Omega_{\Lambda0}
\right],
$$

其中 $a$ 现在以 $a_0=1$ 归一化，$\Omega_{k0}=-kc^2/(a_0^2H_0^2)$。当前 CMB 给出 $|\Omega_{k0}|\lesssim0.005$，与平坦的 $k=0$ 一致。

由两式可消去 $\Lambda$ 得到“减速参数” $q\equiv-\ddot aa/\dot a^2$ 的表达式（当前无辐射主导时 $q_0\simeq\Omega_{m0}/2-\Omega_{\Lambda0}\simeq-0.53$），证实当前处于加速膨胀。

### 4. 成分、密度参数与各时期解

临界密度与密度参数定义

$$
\rho_c=\frac{3H^2}{8\pi G},\qquad
\Omega_i=\frac{\rho_i}{\rho_c},
$$

含曲率时 $\Omega_m+\Omega_r+\Omega_\Lambda+\Omega_k=1$（不含 $\Lambda$ 时可把 $\Omega_\Lambda=0$）。$H_0=67.4\,\mathrm{km\,s^{-1}\,Mpc^{-1}}$ 时 $\rho_c\simeq8.5\times10^{-30}\,\mathrm{g\,cm^{-3}}$。注意 $\Omega_i$ 是**今天**的值；各分量的相对占比随 $a$ 变化：

$$
\Omega_i(a)=\frac{\Omega_{i0}a^{-3(1+w_i)}}{E(a)^2},
\quad
E(a)\equiv\frac{H(a)}{H_0}.
$$

因此“宇宙由暗能量主导”只是今天的事实，早期依次由辐射、物质主导。

典型参数（Planck 2018，含其他数据联合）为 $H_0\simeq67.4$，$h\simeq0.674$，$\Omega_{b0}\simeq0.049$，$\Omega_{c0}\simeq0.265$，$\Omega_{r0}\simeq9.2\times10^{-5}$（含中微子），$\Omega_{\Lambda0}\simeq0.685$。由 $\Omega_{r0}(1+z_{\rm eq})=\Omega_{m0}$ 得辐射—物质相等 $z_{\rm eq}\simeq3400$；由 $\Omega_{m0}(1+z)^3=\Omega_{\Lambda0}$ 得物质—暗能量相等 $z\simeq0.30$。

对单一成分，Friedmann 方程给出：

| 主导成分 | $a(t)$ | $H$ | 备注 |
|---|---|---|---|
| 辐射 $w=1/3$ | $\propto t^{1/2}$ | $1/(2t)$ | 早期、大爆炸核合成时期 |
| 物质 $w=0$ | $\propto t^{2/3}$ | $2/(3t)$ | 最后散射至 $z\sim0.3$ |
| $\Lambda$ $w=-1$ | $\propto e^{Ht}$ | 常数 | 未来指数膨胀 |
| 空、负曲率 | $\propto t$ | $1/t$ | Milne 宇宙，不含物质/辐射 |

含物质与 $\Lambda$ 的平直宇宙中年龄为

$$
t_0=\frac{2}{3H_0\sqrt{\Omega_{\Lambda0}}}
\ln\frac{1+\sqrt{\Omega_{\Lambda0}}}
{\sqrt{\Omega_{m0}}}
\simeq13.8\,\mathrm{Gyr}.
$$

这不是 $1/H_0$（$1/H_0\simeq14.5\,\mathrm{Gyr}$）：$1/H_0$ 只是瞬时膨胀时标，实际年龄依赖整个膨胀历史。

### 5. 视界与因果结构

- **粒子视界**（过去视界）：从 $t=0$ 到 $t$ 的光能传播的最大共动距离
  $$
  \chi_H(t)=\int_0^t\frac{c\,dt'}{a(t')}
  =\int_{a}^{a_0}\cdots .
  $$
  今天在 $\Lambda$CDM 中约 $14.0\,\mathrm{Gpc}$（约 $46\,\mathrm{Gly}$）。它是“可观测宇宙”的共动半径，而不是宇宙的边界。
- **事件视界**（未来视界）：从 $t$ 到 $t\to\infty$ 的光能到达我们的最大共动距离 $\int_t^\infty c\,dt'/a$；在 $\Lambda$CDM 中约 $16$–$17\,\mathrm{Gly}$（数值随参数略变）。星系一旦越过它，将来就再也看不到（考虑红移随时间演化后）。
- **共动哈勃半径** $(aH)^{-1}$：不是粒子视界，而是“此刻可通过膨胀离开/进入因果接触的尺度”的简单判据。辐射/物质主导时 $aH^{-1}$（物理哈勃半径）增大，共动 $(aH)^{-1}$ 也增大，因此扰动依次进入视界；暴胀时期 $(aH)^{-1}$ 急剧减小，原本因果连通的微区被拉伸到视界外，这正是暴胀解决均匀性问题的机制。

CMB 最后散射面上的粒子视界对应的角尺度约为几度；而微波背景在全天近 $10^5$ 分之一的均匀性要求，远比“从未因果接触的区域为何温度相同”所暗示的更严格（视界问题），这是粒子视界概念的经典应用。

### 6. 宇宙学距离

对 FLRW 度规，定义共动径向距离与横向共动距离：

$$
\chi(z)=\int_0^z\frac{c\,dz'}{H(z')},
$$

平直空间中：共动距离 $D_C=\chi$；角直径距离 $D_A=\chi/(1+z)$；光度距离 $D_L=(1+z)\chi$。一般地，$D_M=S_k(\chi)$ 是横向共动距离，

$$
D_A=\frac{D_M}{1+z},\qquad
D_L=(1+z)D_M .
$$

Etherington 互易关系（距离互易定理，成立条件为光子数守恒与时空几何的互逆性）为

$$
D_L=(1+z)^2D_A.
$$

距离模数 $\mu=5\log_{10}(D_L/10\,\mathrm{pc})$；流量与光度的关系为

$$
F=\frac{L}{4\pi D_L^2},
$$

而角大小与物理尺度的关系是 $\theta=s/D_A$。所以测到同样的 $L$ 或 $s$ 的不同宇宙模型，会在 $D_L$、$D_A$ 上留下不同的 $z$ 依赖；Ia 型超新星（标准烛光）测量 $D_L(z)$，BAO 与 CMB 测量 $D_M$ 和 $H(z)$，共同限制 $\Omega_m,\Omega_\Lambda,\Omega_k$。当前数据给出的加速膨胀与空间平直性是 $\Lambda$CDM 的基石；局部距离阶梯与 CMB 的 $H_0$ 差异（约 $73$ 对 $67\,\mathrm{km\,s^{-1}\,Mpc^{-1}}$）是“哈勃张力”，其解决方式尚未定论。

## 关键推导与直觉

### Friedmann 方程的牛顿球壳类比

取共动半径 $\chi$、随膨胀的球壳，内含质量 $M=\frac{4\pi}{3}\rho(a\chi)^3$。球壳上单位质量粒子的能量为

$$
\frac12\dot a^2\chi^2-\frac{GM}{a\chi}=E
\quad\Rightarrow\quad
\left(\frac{\dot a}{a}\right)^2
=\frac{8\pi G}{3}\rho+\frac{2E}{a^2\chi^2}.
$$

若 $E<0$，令 $2E/\chi^2=-kc^2$，得到 $H^2=8\pi G\rho/3-kc^2/a^2$；再加上 $\Lambda c^2/3$ 即完整 Friedmann 方程。这个推导直观地表明：膨胀的“初始动能”与引力势能及曲率项的平衡决定了膨胀是否永续；但它只适用于非相对论物质加宇宙学常数，辐射压和曲率的广义相对论含义需从 Einstein 方程得到。

### 连续性方程与 $\rho\propto a^{-3(1+w)}$

取体积 $V\propto a^3$。热力学第一定律 $d(\rho c^2V)=-p\,dV$ 在绝热膨胀下给出

$$
V\,d(\rho c^2)+(\rho c^2+p)\,dV=0
\Rightarrow
\dot\rho+3H\left(\rho+\frac{p}{c^2}\right)=0.
$$

其物理意义：体积增大使密度按 $a^{-3}$ 稀释，压力做体积功进一步消耗内能。对辐射额外得到 $a^{-1}$ 因子，源于光子的能量与波长成反比、波长被拉伸；对 $\Lambda$ 则有 $p=-\rho c^2$，压力做的功恰好抵消稀释，密度不变。

### 加速方程与今天为什么加速

把第一式乘以 $a^2$ 后对时间求导，结合连续性方程消去 $\dot\rho$，整理即得

$$
\frac{\ddot a}{a}
=-\frac{4\pi G}{3}\left(\rho+\frac{3p}{c^2}\right)
+\frac{\Lambda c^2}{3}.
$$

对普通物质与辐射，括号内为正，引力减速膨胀；对 $w=-1$ 的常数 $\Lambda$，括号为负，等效排斥。今天的 $\Omega_{m0}\simeq0.315$、$\Omega_{\Lambda0}\simeq0.685$ 给出 $\ddot a>0$，但物质仍以 $a^{-3}$ 稀释，未来将越来越被 $\Lambda$ 主导、进入指数膨胀（事件视界的存在也源于此）。注意加速只影响宇宙学尺度，束缚系统内部的引力并不被抵消。


## 常见误区

- 误区：$a(t)$ 是“宇宙的半径”，大爆炸是空间中某一点开始的爆炸。 → 正解：$a$ 是描述任意两点物理距离随时间缩放的尺度因子，归一化是人为约定；均匀各向同性膨胀没有中心，空间可能无限也可能有限（取决于拓扑/曲率），大爆炸是整段时空的早期极限，不是三维空间中的一个点。
- 误区：红移就是普通多普勒效应，$v=cz$ 是真速度。 → 正解：$1+z=a_0/a$ 是宇宙学红移；只有 $z\ll1$ 时才有 $cz\simeq H_0d$。$z>1$ 时 $cz>c$ 很常见，不违反相对论，因为这不是局部惯性系中的相对速度。
- 误区：哈勃参数的单位是速度；$H_0$ 越大膨胀越快。 → 正解：$H=\dot a/a$ 的单位是时间的倒数（$1\,\mathrm{s^{-1}}$ 或 $\mathrm{km\,s^{-1}\,Mpc^{-1}}$）；它是每单位距离的退行速度（速度梯度），不是某个快慢的绝对速度。$H_0$ 的倒数 $1/H_0$ 只是时标，不是精确年龄。
- 误区：空间平直（$\Omega_k=0$）意味着 $\Omega_m=1$。 → 正解：这只有在没有暗能量和辐射时才成立；平坦意味着总能量密度等于临界值，今天 $\Omega_m+\Omega_\Lambda\simeq1$，其中 $\Omega_\Lambda\simeq0.7$。
- 误区：暗能量在膨胀，所以星系团在暗能量作用下被撕开。 → 正解：宇宙加速膨胀只在最大尺度上显著；束缚系统的局域物理由物质/暗物质引力主导，暗能量不改变束缚轨道的稳定性（至少在我们仅有的 $\Lambda$CDM 框架下）。

## 自查问题

1. 写出 FLRW 度规并解释 $a(t)$、$t$、$\chi$、$k$ 的意义；为什么观测宇宙学中“共动坐标”比“物理坐标”方便？
2. 从零测地线推导 $1+z=a_0/a$，并说明为什么大 $z$ 时不能把 $cz$ 当作速度。
3. 写出 Friedmann 方程、加速度方程和连续性方程；由它们推出 $\rho\propto a^{-3(1+w)}$ 与 $\Omega_i(a)$。
4. 说明辐射、物质、$\Lambda$ 主导时 $a(t)$ 的解，并计算 $\Omega_m=0.315$、$\Omega_\Lambda=0.685$ 下今天的宇宙年龄与加速条件。
5. 区分粒子视界、事件视界与共动哈勃半径；它们在暴胀问题中各起什么作用？

（答案与解析见对应习题：`physics/cosmology/homogeneous-universe#1` 等。）
