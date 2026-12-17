---
id: physics/quantum-mechanics/variational-wkb
title: 变分法与 WKB 近似
subject: physics
course: 量子力学
courseSlug: quantum-mechanics
order: 7
difficulty: 4
prerequisites: [physics/quantum-mechanics/operators, physics/quantum-mechanics/one-dim-potentials]
related: []
tags: [变分法, WKB近似, 隧穿]
---

# 变分法与 WKB 近似

## 定位

微扰论要求小参数，很多实际问题并不满足。变分法从能量泛函的驻值性质出发给出基态能量的上界，适合试波函数；WKB 近似在 $\hbar$ 小（或德布罗意波长随位置缓慢变化）时把波函数写成相位与振幅的准经典形式，适合半经典势阱与隧穿。两者分别是“全局估计”和“局部准经典展开”的代表方法，也是理解量子-经典对应的入口。

## 知识清单

- Rayleigh–Ritz 变分原理与能量上界
- 试探波函数的构造与线性变分
- 变分法在基态与激发态上的用法
- WKB 近似的形式与适用条件
- WKB 量子化条件与 Maslov 修正
- 势垒隧穿的 WKB 公式
- 半经典近似与经典极限

## 核心内容

### 1. Rayleigh–Ritz 变分原理

对任意归一化试探态 $|\psi(\boldsymbol\alpha)\rangle$，定义能量泛函

$$
E[\psi]=\frac{\langle\psi|\hat H|\psi\rangle}{\langle\psi|\psi\rangle}.
$$

若 $|0\rangle$ 是真正的基态，则

$$
E[\psi]\ge E_0,
$$

等号当且仅当 $\psi$ 与基态平行时成立。证据是基态本征基的展开：$\langle\psi|\hat H|\psi\rangle=\sum_n |c_n|^2E_n\ge E_0\sum_n|c_n|^2=E_0$。因此，取一组含参数 $\boldsymbol\alpha$ 的试探波函数，对 $\boldsymbol\alpha$ 求极小，得到 $E_0$ 的上界；参数越多、试探函数越接近基态，上界越紧。变分法的优点是不必求解微分方程，缺点是只能给上界，且结果随试探函数的选择而变，无法自动判断误差。

### 2. 试探波函数与线性变分

常用试探函数：高斯型 $e^{-\alpha x^2}$、指数型 $e^{-\alpha|x|}$；对中心势用含 $e^{-\alpha r}$ 的组合；对分子用“原子轨道线性组合”（LCAO）。线性变分取

$$
\psi=\sum_{i=1}^{N}c_i\phi_i,
$$

在基 $\phi_i$ 下求 $E$ 的驻值，得到广义本征值方程

$$
\sum_j (H_{ij}-E S_{ij})c_j=0,
$$

其中 $H_{ij}=\langle\phi_i|\hat H|\phi_j\rangle$、$S_{ij}=\langle\phi_i|\phi_j\rangle$。解 $\det(H-ES)=0$ 得 $N$ 个能量，最低者就是基态能量上界，其本征矢给出最优系数。若 $\phi_i$ 是正交归一基，$S=I$，就退化为矩阵对角化。激发态可按正交条件逐级变分（与低态正交），或用相同基下的第 $k$ 个本征值作估计。

例：氢基态用 $\psi_\alpha\propto e^{-\alpha r}$，得 $E(\alpha)=\frac{\hbar^2\alpha^2}{2m}-\frac{e^2\alpha}{4\pi\varepsilon_0}$。求导令 $dE/d\alpha=0$，得 $\alpha=me^2/(4\pi\varepsilon_0\hbar^2)=1/a_0$，$E=-13.6\ \mathrm{eV}$，恰好精确。这说明合适的函数形式（指数）与真实基态同构时，变分可给出精确值。若换用高斯型，结果会有约几个百分点的误差，但仍给出上界。

### 3. WKB 近似的适用条件

下面证明 WKB 展开为什么要求 $\hbar$ 小。在一维定态方程中取

$$
\psi(x)=A(x)e^{iS(x)/\hbar}.
$$

代入薛定谔方程，按 $\hbar$ 的幂次展开。零阶（$\hbar^0$）给出 eikonal 方程

$$
\frac{1}{2m}(S')^2+V=E,
$$

于是对于 $E>V$（经典允许区）$S'=\pm p(x)$，$p=\sqrt{2m(E-V)}$。一阶（$\hbar^1$）给出振幅输运方程

$$
\frac{1}{2m}(2S'A'+S''A)=0
\implies
A\propto p^{-1/2}.
$$

组合波函数为

$$
\psi(x)\approx\frac{C}{\sqrt{p(x)}}
\exp\left(\pm\frac{i}{\hbar}\int^x p(x')dx'\right).
$$

在经典禁区 $E<V$，$p$ 变为 $i\kappa$（$\kappa=\sqrt{2m(V-E)}$），相因子变成实指数，得到

$$
\psi(x)\approx\frac{C}{\sqrt{\kappa(x)}}
\exp\left(\pm\frac{1}{\hbar}\int^x\kappa(x')dx'\right).
$$

WKB 适用条件是德布罗意波长远小于势能变化的特征长度：

$$
\left|\frac{d\lambda_{\rm dB}}{dx}\right|\ll1,
\qquad
\lambda_{\rm dB}=\frac{2\pi\hbar}{p},
\qquad
\frac{2\pi\hbar}{p^2}\left|\frac{dp}{dx}\right|\ll1.
$$

等价于 $|p'|\ll p^2/\hbar$ 以及势能变化缓慢。经典转折点附近 $p\to0$（或 $\kappa\to0$），这些条件失效，必须把两侧解匹配起来。

### 4. WKB 量子化与转折点匹配

在转折点附近把势能线性化，薛定谔方程化为 Airy 方程，其解在转折点两侧渐近衔接。匹配后得到束缚态的 WKB 量子化条件（Bohr–Sommerfeld 量子化条件）

$$
\oint p\,dx=2\int_{x_1}^{x_2}p(x)\,dx
=2\pi\hbar\left(n+\frac12\right),\qquad n=0,1,2,\dots
$$

即

$$
\int_{x_1}^{x_2}\sqrt{2m(E-V)}dx=\pi\hbar\left(n+\frac12\right).
$$

$1/2$ 来自两个软转折点各贡献 $1/4$ 的 Maslov 修正。若一边是硬墙（无限势），只贡献一个 $1/4$，量子化条件改为 $(n+3/4)$。对无限深势阱（硬墙+硬墙），WKB 给出整数 $n$ 附近的结果；对谐振子，WKB 给出 $E_n=(n+\frac12)\hbar\omega$，与精确结果一致。注意 WKB 一般给出的是高激发态（$n$ 大）的渐近精确能量，低 $n$ 的误差较大。

### 5. WKB 隧穿

对 $E<V$ 的势垒，粒子从左侧经典允许区入射，在势垒内衰减，透射系数的主要指数因子为

$$
T\approx\exp\left[-\frac{2}{\hbar}\int_{x_1}^{x_2}\sqrt{2m(V(x)-E)}\,dx\right].
$$

该结果不含前因子；更精确的近似还包含势垒两侧的相切因子（如矩形势垒的 $16E(V_0-E)/V_0^2$）。WKB 隧穿成功描述了 α 衰变：势垒越宽、粒子越重（$\kappa$ 越大），透射指数越小，因此 α 衰变寿命对能量极为敏感，可跨很多个量级。它同样给出扫描隧道显微镜的电流指数依赖与约瑟夫森结等问题的半经典图像。

## 关键推导与直觉

### 为什么变分法的驻值点是基态能量上界

对任意 $\psi$，按基态本征基展开 $\psi=\sum_n c_n|n\rangle$，则

$$
E[\psi]=\frac{\sum_n |c_n|^2E_n}{\sum_n|c_n|^2}
=\sum_n w_n E_n,
\qquad w_n=\frac{|c_n|^2}{\sum_m|c_m|^2}.
$$

$w_n$ 构成概率分布（$w_n\ge0$、$\sum_nw_n=1$），$E[\psi]$ 是能级的加权平均，故 $E[\psi]\ge E_0$。只有当所有落入激发态的权重为零时取等号，即 $\psi\propto|0\rangle$。所以变分法“永远不会低估”基态能量；误差方向明确，这也是它可靠的原因。激发态也可用同样论证，只需把试探态约束为与全部低态正交。

### 为什么 WKB 会给出 $\hbar$ 的修正与 Maslov 修正

WKB 展开把 $\hbar$ 当小参数：相位 $S/\hbar$ 振荡很快，振幅变化慢。在转折点 $E=V$，$p=0$，$\lambda_{\rm dB}\to\infty$，振荡解与衰减解都失效，需要 Airy 匹配；匹配的渐近相位给出 $\pi/4$ 的偏移。两个转折点合起来给出 $1/2$，所以能级条件从 Bohr–Sommerfeld 的 $\frac{1}{2\pi}\oint p\,dx=n\hbar$ 变成 $(n+\frac12)\hbar$。这个修正对谐振子基态 $E_0=\frac12\hbar\omega$ 至关重要：若取整数修正，零点能会被错误地设为零。

## 常见误区

- 误区：变分法对试探波函数没有要求，随便取都能得到能量。 → 正解：必须归一化，且结果只是基态能量的上界；试探函数质量决定紧度，参数化须含真实基态特征。
- 误区：变分法的结果一定低于真实能量。 → 正解：一定高于或等于真实基态能量；这是 Rayleigh–Ritz 原理的方向，不可反用。
- 误区：WKB 适用于任意势。 → 正解：只在势能缓变、$|p'|\ll p^2/\hbar$ 时有效；转折点附近需匹配，低量子数时误差较大。
- 误区：WKB 量子化条件没有 $1/2$。 → 正解：两个软转折点的渐近匹配各贡献 $1/4$，合起来是 $1/2$；硬墙情形则不同。
- 误区：WKB 隧穿可以解释隧穿的所有物理。 → 正解：WKB 给出指数因子与半经典图像；精确透射系数还含前因子，并需考虑势垒形状与波包干涉。

## 自查问题

1. 证明变分原理 $E[\psi]\ge E_0$，并说明等号成立的条件。
2. 写出线性变分的久期方程，并说明如何得到基态上界。
3. WKB 近似在经典允许区与禁区的波函数分别是什么形式？
4. WKB 量子化条件中 $1/2$ 从哪里来？硬墙情形如何修改？
5. 写出 WKB 隧穿透射系数的指数因子，并解释其物理意义。

（答案与解析见对应习题：`physics/quantum-mechanics/variational-wkb#1` 等。）
