---
id: math/ode/constant-coefficient
title: 常系数线性方程
subject: math
course: 常微分方程
courseSlug: ode
order: 4
difficulty: 3
prerequisites: [math/ode/linear-higher]
related: []
tags: [特征方程, 待定系数法, 共振, 振幅相位]
---

# 常系数线性方程

## 定位

常系数线性方程是线性方程理论中最完整、最便于计算的一类，也是二阶振动、电路等物理模型的直接数学表达。本节点先给出齐次常系数方程的**特征方程**与解的结构（单实根、重根、共轭复根），再用**待定系数法**求非齐次特解，重点讲清"共振"与"试解形式中为何要乘 $x^k$"；最后讨论欧拉方程、二弹簧质量系统的受迫振动、振幅与相位以及用 Routh 条件判断解的长期行为（稳定性）。它是线性方程节点中"解空间 + 常系数"的具体化，并直接服务于后面的振动、电路、边值问题与数值解。

## 知识清单

- 齐次常系数方程的特征方程与解的分类
- 单实根、重实根、共轭复根对应的解族
- 待定系数法：$g(x)=P_m(x)e^{\alpha x}$ 与三角情形
- 共振与"乘 $x^k$"规则的原理
- 叠加原理求多个非齐次项
- Euler 方程与 $x=e^t$ 化归
- 阻尼振动、受迫振动与共振
- 振幅、相位表示；稳定性与 Routh 判据初步

## 核心内容

### 齐次常系数方程的特征根法

考虑
$$y^{(n)}+a_1y^{(n-1)}+\cdots+a_{n-1}y'+a_ny=0,$$
其中 $a_i$ 为实常数。代入 $y=e^{rx}$ 得**特征方程**
$$P(r)=r^n+a_1r^{n-1}+\cdots+a_{n-1}r+a_n=0 .$$
$P(r)=0$ 的根与解的关系为：
- **单实根 $r$**：贡献 $e^{rx}$。
- **$m$ 重实根 $r$**：贡献 $e^{rx},xe^{rx},\dots,x^{m-1}e^{rx}$。
- **单复共轭根 $r=\alpha\pm i\beta$**：贡献 $e^{\alpha x}\cos\beta x$、$e^{\alpha x}\sin\beta x$（也可写成 $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$）。
- **$m$ 重复共轭根**：再出现 $x e^{(\alpha\pm i\beta)x}$ 的实部虚部配对，即
$$e^{\alpha x}\cos\beta x,\ e^{\alpha x}\sin\beta x,\ x e^{\alpha x}\cos\beta x,\ x e^{\alpha x}\sin\beta x,\ \dots,\ x^{m-1}e^{\alpha x}\cos\beta x,\ x^{m-1}e^{\alpha x}\sin\beta x .$$
若特征根本身是复数，多项式 $P$ 的根与系数共轭成对；按上述方式配对成实解即可，不要再另加共轭解的重复项。$n$ 阶方程的特征方程有 $n$ 个根（按重数计），上述规则正好给出 $n$ 个线性无关解，故构成齐次通解。

例：$y''-y=0$ 的特征方程 $r^2-1=0$，根 $r=\pm1$，通解 $y=C_1e^x+C_2e^{-x}$。$y''-2y'+y=0$ 的特征方程 $(r-1)^2=0$，$r=1$ 二重，通解 $y=(C_1+C_2x)e^x$。$y''+4y'+4y=0$ 同属此类，初值 $y(0)=1$、$y'(0)=0$ 得 $C_1=1$、$C_2=2$，$y=(1+2x)e^{-2x}$。$y''+4y=0$ 的根 $\pm2i$，通解 $C_1\cos2x+C_2\sin2x$。

### 待定系数法

对非齐次 $L[y]=g(x)$，若 $g$ 是以下类型，可用待定系数法：
1. $g(x)=P_m(x)e^{\alpha x}$，其中 $P_m$ 为 $m$ 次多项式。设 $\alpha$ 作为特征方程的根的重数为 $k$（$\alpha$ 不是根则 $k=0$），取试解
$$y_p=x^ke^{\alpha x}Q_m(x),$$
$Q_m$ 是待定的 $m$ 次多项式（需 $m+1$ 个系数，由代入比较确定）。
2. $g(x)=e^{\alpha x}\big(P_l(x)\cos\beta x+Q_m(x)\sin\beta x\big)$。设 $\alpha\pm i\beta$ 作为特征根的重数为 $k$（不是根则 $k=0$），取
$$y_p=x^ke^{\alpha x}\big(R_n(x)\cos\beta x+S_n(x)\sin\beta x\big),\quad n=\max\{l,m\},$$
$R_n,S_n$ 为待定 $n$ 次多项式。纯三角 $g=\cos\beta x$ 是 $\alpha=0$ 的特殊情形。
3. 若 $g=g_1+g_2$，分别求 $L[y_1]=g_1$、$L[y_2]=g_2$ 的特解，再由叠加原理取 $y_p=y_1+y_2$。

**指数位移原理**（理解试解的关键）：对多项式 $P(D)$（$D=\frac{\mathrm d}{\mathrm dx}$），有
$$P(D)\big(e^{\alpha x}v(x)\big)=e^{\alpha x}P(D+\alpha)v(x).$$
这解释了为何 $g=e^{\alpha x}P_m(x)$ 对应的特解仍需带 $e^{\alpha x}$：把 $D$ 换成 $D+\alpha$ 后问题变成"对多项式右端的多项式 $v$"，而 $\alpha$ 是特征根意味着 $P(\alpha)=0$，即算子在常数方向上降阶（零特征方向），试解因此需要乘 $x^k$ 来补齐自由度。这一替换 $D\to D+\alpha$ 也是"共振"的一般表述。

例：$y''-3y'+2y=e^x$。特征根 $r=1,2$。$\alpha=1$ 是单根（$k=1$），$P_m=1$，取 $y_p=A x e^{x}$。代入得 $A(2x-3)e^x+2Ax e^{x}\cdot$…更直接地：$L[xe^x]=(D^2-3D+2)(xe^x)=e^x\big((D+1)^2-3(D+1)+2\big)x=e^x(D^2-D)x=-e^x$，故 $A=-1$，特解 $-xe^x$。通解 $C_1e^x+C_2e^{2x}-xe^x$。

例：$y''+y=\cos x$。特征根 $\pm i$，$\alpha\pm i\beta=\pm i$ 是单根（$k=1$），取 $y_p=Ax\cos x+Bx\sin x$。代入可得 $A=0,B=\frac12$，即 $y_p=\frac12x\sin x$。直接验证：$L[\frac12x\sin x]=(-? )$ 计算得 $\cos x$。注意若误取 $y_p=A\cos x+B\sin x$，代入左端恒为 0，无法匹配。

### 欧拉方程

$$a_nx^ny^{(n)}+\cdots+a_1xy'+a_0y=g(x),\quad x>0 .$$
令 $x=e^t$，$D=\frac{\mathrm d}{\mathrm dt}$，则 $x^ky^{(k)}=D(D-1)\cdots(D-k+1)y$，方程化为常系数线性方程。例：
$$x^2y''-3xy'+4y=0\ \Longrightarrow\ \big(D(D-1)-3D+4\big)y=(D-2)^2y=0,$$
故 $y=(C_1+C_2t)e^{2t}=x^2(C_1+C_2\ln x)$。对非齐次情形，先化归求出 $y(t)$，再回代 $t=\ln x$。$x<0$ 时改令 $x=-e^t$ 或把通解中的 $x$ 换成 $|x|$。

### 振动、共振与稳定性

**二阶阻尼振动**：
$$my''+cy'+ky=0\quad(m>0,\ c\ge0,\ k>0).$$
特征方程 $mr^2+cr+k=0$。按判别式 $\Delta=c^2-4mk$ 分类：
- $c^2>4mk$：两个不同负实根，**过阻尼**，解单调衰减（可有一处极值）。
- $c^2=4mk$：重负实根，**临界阻尼**，解 $(C_1+C_2x)e^{-(c/2m)x}$，无振荡，衰减最快（无过冲）。
- $c^2<4mk$：共轭复根 $-\frac{c}{2m}\pm i\omega_d$，**欠阻尼**，解为 $e^{-(c/2m)x}(C_1\cos\omega_dx+C_2\sin\omega_dx)$，振荡衰减，$\omega_d=\sqrt{k/m-(c/2m)^2}$。
- $c=0$：**无阻尼**，解 $C_1\cos\omega_0x+C_2\sin\omega_0x$，$\omega_0=\sqrt{k/m}$，等幅振动。

**受迫振动**：$my''+cy'+ky=F_0\cos\omega t$。无阻尼且 $\omega=\omega_0$ 时右端与齐次解"同型"，特解含 $t\sin\omega_0t$ 项，振动振幅随 $t$ 线性增长——这就是**共振**。在有阻尼情形，稳态特解具有
$$y_p=A\cos(\omega t-\phi),\qquad A=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(c\omega)^2}},$$
$\phi$ 为相位滞后；当 $\omega$ 接近 $\omega_0$ 且 $c$ 较小时振幅很大但有限。振幅、相位表示（$C_1\cos\omega t+C_2\sin\omega t=R\cos(\omega t-\phi)$，$R=\sqrt{C_1^2+C_2^2}$，$\tan\phi=C_2/C_1$）是分析稳态响应的常用工具。

**稳定性**：齐次方程的每个解当 $x\to\infty$ 时趋于零，当且仅当所有特征根的实部都为负。对二阶
$$a_2r^2+a_1r+a_0=0\qquad(a_2>0),$$
条件为 $a_2,a_1,a_0$ 同号（即 $a_1>0,a_0>0$）。这是 Routh–Hurwitz 判据的最简情形：由根与系数关系（$r_1+r_2=-a_1/a_2$，$r_1r_2=a_0/a_2$）可验证"两负实根或实部为负的复根"恰对应 $a_1,a_0>0$。更高阶情形的 Routh 表用于判定右半平面根的个数。

## 关键推导与直觉

**1. 重根解族的来源。** 设 $r_0$ 是 $P(r)=0$ 的 $k$ 重根。先考虑 $P(r)=0$ 与 $P(r)=0$ 的导数等关系：当 $r_0$ 为 $m$ 重根时，$P(r_0)=P'(r_0)=\cdots=P^{(m-1)}(r_0)=0$。由 $P(D)e^{rx}=P(r)e^{rx}$，对参数 $r$ 求导得
$$\frac{\partial}{\partial r}\big(P(D)e^{rx}\big)=\big(P'(D)+xP(D)\big)e^{rx}.$$
在 $r=r_0$ 处，若 $P(r_0)=P'(r_0)=0$，则 $P(D)(xe^{rx})|_{r=r_0}=0$。反复求导可说明 $x^{j}e^{r_0x}$（$j<k$）都是解。这给出了"乘 $x^j$"的严格理由：它来自对特征根的重数求导，而不是人为加上去的。

**2. 待定系数法中 $k$ 的规则。** 对 $g=e^{\alpha x}P_m(x)$，利用 $P(D)(e^{\alpha x}v)=e^{\alpha x}P(D+\alpha)v$，方程变为 $P(D+\alpha)v=P_m(x)$。若 $\alpha$ 不是特征根，$P(\alpha)\ne0$，算子 $P(D+\alpha)$ 在多项式空间上可逆（首项系数 $P(\alpha)$ 非零），$v$ 可取与 $P_m$ 同次的多项式，即 $k=0$。若 $\alpha$ 是 $k$ 重特征根，则 $P(\alpha)=\cdots=P^{(k-1)}(\alpha)=0$、$P^{(k)}(\alpha)\ne0$，$P(D+\alpha)$ 在常数方向上消失，最低非零项是 $D^k$ 乘常数，为了匹配 $m$ 次右端，$v$ 需从 $x^k$ 到 $x^{m+k}$ 次，即 $v=x^kQ_m(x)$。三角情形通过把 $\cos\beta x,\sin\beta x$ 写成 $e^{\pm i\beta x}$ 的实部虚部，统一到 $\alpha\pm i\beta$ 的根重数 $k$。**"乘 $x^k$"的本质是：右端落在算子值域之外，必须用广义特征方向（Jordan 链）补足。**

**3. 共振的物理图像。** 受迫振动 $y''+\omega_0^2y=F\cos\omega_0t$。驱动力频率与系统固有频率一致时，每周期驱动力做功都同向，能量不断注入；数学上右端 $\cos\omega_0t$ 与齐次解 $\cos\omega_0t,\sin\omega_0t$ 同型，需要 $t\cos\omega_0t$ 与 $t\sin\omega_0t$ 形式的特解，振幅 $\propto t$ 增长。若存在阻尼，能量耗散与注入达到平衡，稳态振幅有限但可很大（共振峰）。这提示"共振 = 特征根与强迫频率的匹配"，与待定系数法中 $k\ge1$ 一一对应。

## 常见误区

- 复根 $\alpha\pm i\beta$ 对应解写成 $e^{\alpha x}(\cos\beta x+\sin\beta x)$ 一个解 → 需要两个独立解 $\cos$ 与 $\sin$（或复解实部虚部）；只写一个不构成通解。
- 待定系数法永远取与右端同型的试解 → 必须检查 $\alpha$ 或 $\alpha\pm i\beta$ 是否为特征根、是几重根，并乘 $x^k$；否则代入后左端为零。
- 叠加原理用于非齐次方程时把解任意相加 → 只对 $g$ 可相加；解的系数和要为 1 才保持同一个非齐次方程。
- $m$ 重根的解法只乘一次 $x$ → 需要 $e^{rx},xe^{rx},\dots,x^{m-1}e^{rx}$ 共 $m$ 个解，否则维数不够。
- 阻尼项越大越好 → 临界阻尼在"返回平衡且无过冲"意义下最优；过阻尼返回慢，欠阻尼有振荡。
- 共振只在无阻尼时发生 → 有阻尼时仍有共振峰，只是振幅有限；只有无阻尼且频率恰好等于固有频率才出现振幅线性增长（严格共振）。
- 特解形式中的 $x$ 可随便加 → 加的阶数由根的重数 $k$ 决定，多乘或少乘都会导致待定系数无解或重复。
- 稳定性只取决于实的特征根 → 复根实部为负也稳定；需看全部特征根实部符号，不是只看实根。

## 自查问题

1. 特征方程如何由齐次常系数方程写出？单根、重根、复根各对应什么解？（见习题 `constant-coefficient#1`、`constant-coefficient#2`、`constant-coefficient#3`）
2. 待定系数法的试解怎么设？为什么有时要乘 $x$ 或 $x^k$？（见 `constant-coefficient#4`、`constant-coefficient#5`、`constant-coefficient#7`）
3. 欧拉方程如何化为常系数方程？（见 `constant-coefficient#6`）
4. 欠阻尼、临界阻尼、过阻尼的解有什么区别？（见 `constant-coefficient#3`、`constant-coefficient#8`）
5. 共振的数学原因是什么？振幅、相位怎样写？（见 `constant-coefficient#5`、`constant-coefficient#8`）
