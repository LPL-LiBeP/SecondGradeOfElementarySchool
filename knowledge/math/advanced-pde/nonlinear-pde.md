---
id: math/advanced-pde/nonlinear-pde
title: 非线性偏微分方程选讲
subject: math
course: 偏微分方程 II
courseSlug: advanced-pde
order: 6
difficulty: 5
prerequisites: [math/advanced-pde/energy-methods]
related: []
tags: [非线性PDE, 不动点法, 爆破, 变分法]
---

# 非线性偏微分方程选讲

## 定位

在掌握线性方程的存在性、正则性、能量与半群工具之后，本节点选讲非线性方程的三类核心现象：用变分法解半线性椭圆方程并看到临界指数的障碍（Pohozaev 恒等式）；用 Duhamel 公式与比较原理研究半线性热方程的局部存在、全局存在与有限时间爆破（Fujita 指数）；用不动点法把线性估计变成非线性存在性定理。目标是建立"线性先验估计 + 非线性迭代/紧性"的通用直觉。

## 知识清单

- 不动点法：压缩映射、局部存在性、全局延拓
- 半线性椭圆方程的能量泛函与变分结构
- Sobolev 嵌入与临界指数 $2^*=\frac{2n}{n-2}$
- 直接方法、Palais–Smale 条件与山路引理
- Ambrosetti–Rabinowitz 条件
- Pohozaev 恒等式与临界增长的不存在性
- 半线性热方程的 Duhamel 公式与温和解
- 比较原理、爆破与 Fujita 临界指数 $1+\frac2n$
- 半线性抛物方程的小数据全局存在
- Lyapunov 泛函与渐近行为（简述）

## 核心内容

### 1. 不动点法与局部存在性

对抽象的拟线性/半线性演化方程，常用格式是：先由线性部分的估计得到非线性问题的等价积分方程，再在合适的 Banach 空间中用压缩映射。

以半线性热方程
$$
u_t-\Delta u=|u|^{p-1}u,\qquad u(0)=u_0
$$
为例（空间变量在 $\mathbb R^n$ 或光滑有界区域）。热半群 $e^{t\Delta}$ 的 Duhamel 公式给出 **mild solution**
$$
u(t)=e^{t\Delta}u_0+\int_0^t e^{(t-s)\Delta}\big(|u(s)|^{p-1}u(s)\big)\,ds.
$$
若热核估计
$$
\|e^{t\Delta}f\|_{L^q}\le Ct^{-\frac n2(\frac1r-\frac1q)}\|f\|_{L^r}\qquad(q\ge r)
$$
与非线性项的 Hölder 估计相容，则可在 $X=L^\infty(0,T;L^q)$（或 $L^r(0,T;L^s)$）中令右端为映射 $\Phi$，取 $T$ 足够小使 $\Phi$ 为压缩映射，从而得到局部温和解。椭圆方程 $-\Delta u=f(x,u)$ 也可在弱解空间 $H^1_0$ 中写成 $u=(-\Delta)^{-1}f(\cdot,u)$，用同样的压缩映射思想在适当的 $L^q$ 空间中得到小解。

### 2. 变分结构与 Sobolev 临界指数

考虑 Dirichlet 问题
$$
-\Delta u=f(x,u)\ \text{于 }\Omega,\qquad u=0\ \text{于 }\partial\Omega .
$$
若 $f=\partial_u F$，则弱解是泛函
$$
E(u)=\frac12\int_\Omega|\nabla u|^2\,dx-\int_\Omega F(x,u)\,dx
$$
在 $H^1_0(\Omega)$ 上的临界点：变分 $\langle E'(u),v\rangle=\int\nabla u\cdot\nabla v-\int f(x,u)v$。这里的关键阈值是 **Sobolev 临界指数**
$$
2^*=\frac{2n}{n-2}\quad(n\ge3),
$$
$H^1_0(\Omega)\hookrightarrow L^q(\Omega)$ 对 $1\le q\le2^*$ 连续，对 $q<2^*$ 紧。$2^*$ 之所以"临界"，是因为方程 $-\Delta u=|u|^{2^*-2}u$ 在伸缩
$$
u_\lambda(x)=\lambda^{\frac{n-2}{2}}u(\lambda x)
$$
下保持形式与 $H^1$ 范数不变：解的基本难度来自这一标度不变性，而 $q<2^*$ 的紧嵌入恰好排除了这种"质量逃逸"。

若 $f$ 次临界（$|f(x,u)|\le C(1+|u|^q)$，$q<2^*-1$），则 $E$ 在 $H^1_0$ 上强制且弱下半连续，由直接方法得到极小元，即弱解。临界增长时紧性失效，泛函极小可能不取到；此时需要山路引理与 Palais–Smale 条件：**PT 条件**指 $E(u_k)$ 有界、$E'(u_k)\to0$ 蕴含收敛子列；**山路引理**在 $\exists e$ 使 $E(e)<0$、且原点附近存在正能球面的几何条件下，断言存在临界点，其临界值由
$$
c=\inf_{\gamma}\max_{t\in[0,1]}E(\gamma(t))
$$
给出。Ambrosetti–Rabinowitz 条件（存在 $\mu>2$、$R>0$ 使 $0<\mu F(x,u)\le uf(x,u)$ 当 $|u|\ge R$）保证 PT 条件与 $E(e)<0$，从而得到非平凡解。

### 3. Pohozaev 恒等式与临界不存在性

设 $\Omega$ 关于原点星形（$x\cdot\nu\ge0$ 于 $\partial\Omega$），$u\in H^1_0(\Omega)$ 是
$$
-\Delta u=|u|^{p-1}u\quad\text{于 }\Omega,\qquad u=0\quad\text{于 }\partial\Omega
$$
的非平凡弱解。以 $x\cdot\nabla u$ 乘方程并分部积分，得 Pohozaev 恒等式
$$
\frac{n-2}{2}\int_\Omega|\nabla u|^2-\frac{n}{p+1}\int_\Omega|u|^{p+1}
=-\frac12\int_{\partial\Omega}(x\cdot\nu)\Big(\frac{\partial u}{\partial\nu}\Big)^2dS .
$$
另一方面对方程乘以 $u$ 并积分得 $\int|\nabla u|^2=\int|u|^{p+1}$。代入上式，左端系数为
$$
\frac{n-2}{2}-\frac{n}{p+1}=\frac{(n-2)(p+1)-2n}{2(p+1)} .
$$
当 $p\ge\frac{n+2}{n-2}=2^*-1$ 时，该系数非负。若 $p>2^*-1$，左端严格为正，而右端 $\le0$，矛盾；若 $p=2^*-1$（临界指数），左端为零，故右端为零，由 $x\cdot\nu\ge0$ 及 $\partial_\nu u$ 的连续性得 $\partial_\nu u=0$ 于 $\partial\Omega$。结合 $u=0$ 于 $\partial\Omega$，这是超定边界条件；由唯一延拓（或对正解使用 Hopf 引理）得 $u\equiv0$。因此在星形区域上，临界及超临界指数时不存在非平凡解。这一结果是"临界指数=缺乏紧性=变分法失效"的几何表现；注意若在方程中加入适当的低阶项（如 Brezis–Nirenberg 型问题），临界增长下仍可恢复解的存在性，所以这里的障碍不是孤立的"指数条件"，而是与区域几何、低阶项共同作用的。

### 4. 半线性热方程的爆破与 Fujita 指数

在全空间 $\mathbb R^n$ 上考虑
$$
u_t-\Delta u=u^p,\quad u(0)=u_0\ge0,\quad u_0\not\equiv0 .
$$
**Fujita 定理（1966）**：记 $p_c=1+\frac2n$。若 $1<p\le p_c$，则任意非平凡非负解都在有限时间内爆破；若 $p>p_c$，则存在小的正初值使解全局存在且一致有界。

爆破的证明思路有两类。其一是**特征函数法**（适用于有界区域 Dirichlet 问题）：取第一特征函数 $\varphi_1>0$，$-\Delta\varphi_1=\lambda_1\varphi_1$，令 $y(t)=\int u\varphi_1$。乘方程积分得
$$
y'(t)=-\lambda_1y(t)+\int u^p\varphi_1\ge-\lambda_1y+c\,y(t)^p,
$$
由常微分不等式比较可得 $y$ 在有限时间爆破，进而 $u$ 爆破。其二是**积分估计/加权测试函数**，用于全空间临界情形；关键在于识别 Fujita 临界指数的伸缩不变性：令 $u_\lambda(x,t)=\lambda^{\frac2{p-1}}u(\lambda x,\lambda^2t)$，方程保持不变，而 $\|u_\lambda(0)\|_{L^1}=\lambda^{\frac2{p-1}-n}\|u_0\|_{L^1}$；临界 $p$ 由 $\frac2{p-1}=n$ 即 $p=1+\frac2n$ 给出。这解释了为何在 $p\le p_c$ 时没有小的非零全局正解，而 $p>p_c$ 时小数据可由半群估计与压缩映射得到全局解。对有界区域，小初值一般仍全局存在（零解是稳定的），Fujita 现象是临界与次临界在全空间尺度上"没有衰减空间"的产物；但有界区域上大初值仍可能爆破，由特征函数法即可验证。

### 5. 能量与 Lyapunov 泛函

对半线性热方程（有界区域，齐次 Dirichlet 条件），若 $f=F'$，定义
$$
E(u)=\frac12\int_\Omega|\nabla u|^2-\int_\Omega F(u).
$$
沿解求导得 $\frac d{dt}E(u(t))=-\int_\Omega|u_t|^2\le0$。这给出了抛物方程的能量 Lyapunov 结构：解沿"能量下降"方向演化，在次临界情形可用于证明有界性、全局存在性与收敛到平衡态。对半线性波动方程，能量
$$
E_{\mathrm{wave}}(u)=\frac12\int(u_t^2+|\nabla u|^2)+\int G(u)
$$
则是守恒的（当 $F=\nabla G$），能量守恒与能量不等式是波动方程的先验界来源；两种"能量"的单调性差异正是抛物（耗散）与双曲（守恒）的分水岭。

## 关键推导与直觉

**为什么临界指数是 $2^*-1$？** 除了 Sobolev 嵌入的紧性边界，还可以从伸缩不变性直接读出：对 $-\Delta u=|u|^{p-1}u$，令 $u_\lambda(x)=\lambda^{\frac{n-2}{2}}u(\lambda x)$，则 $\Delta u_\lambda=\lambda^{\frac{n+2}{2}}(\Delta u)(\lambda x)$，而 $|u_\lambda|^{p-1}u_\lambda=\lambda^{\frac{n-2}{2}p}|u|^{p-1}u(\lambda x)$；两边的标度相同当且仅当 $\frac{n+2}{2}=\frac{n-2}{2}p$，即 $p=\frac{n+2}{n-2}=2^*-1$。临界方程因此"尺度自相似"，在 $H^1$ 中可能丢失紧性；Pohozaev 恒等式正是把这种自相似性写成积分等式，从而读出非存在性。$p<2^*-1$ 时方程在伸缩下不对称，泛函强制且嵌入紧，直接方法可行。

**Pohozaev 恒等式的几何直觉**：把 $x\cdot\nabla u$ 作为测试函数相当于对整个区域做"伸缩方向"的积分。方程 $-\Delta u=f(u)$ 在伸缩下的变分由三项组成：梯度项 $\int|\nabla u|^2$（权重 $n-2$）、非线性项 $\int F(u)$（权重 $n$）、以及边界的法向导数项。星形区域内 $x\cdot\nu\ge0$，边界项符号固定，于是得到对 $(p,\Omega)$ 的限制。这种"乘 $x\cdot\nabla u$、分部积分、比较边界符号"的手法称为 Pohozaev 方法，是椭圆非存在性证明的标准模板。

**Fujita 指数的第二重直觉**：热核的衰减与非线性项的增长彼此竞争。把 $u^p$ 视为热源，在 $t$ 时刻它对解的贡献约为 $\int_0^t(t-s)^{-n/2}\|u(s)^p\|_{L^1}\,ds$；若 $u$ 在小区域内集中，扩散使其幅度按 $t^{-n/2}$ 下降，而非线性项使幅度按 $u^{p-1}$ 增长；两者在 $p=1+2/n$ 时达到平衡。这解释了为什么 $n$ 越大临界 $p$ 越接近 1：扩散在高维衰减更快，而非线性更易占上风。

## 常见误区

- **误区：临界指数处只是"直接方法取不到极小"，但仍应有变分临界点。** → 正解：临界情形紧性真正失效；星形区域上 Pohozaev 恒等式给出临界及超临界指数的非存在性（$p\ge 2^*-1$），不是技术问题而是真障碍。
- **误区：Pohozaev 恒等式的结论对所有区域成立。** → 正解：需要星形区域（$x\cdot\nu\ge0$），从而边界项符号固定；一般区域边界项可能反号，结论可失效。
- **误区：Fujita 指数以上所有初值都全局存在。** → 正解：$p>p_c$ 时仅**小**初值保证全局存在；大初值仍可在有限时间爆破。
- **误区：有界区域上 Fujita 临界指数也决定"小数据全局存在"。** → 正解：有界区域上零解对任意 $p>1$ 都是稳定的，小数据一般全局存在并衰减；爆破可由特征函数法对大初值产生。Fujita 现象是 $\mathbb R^n$ 上的（全空间无边界、无约束）现象。
- **误区：能量泛函单调下降就保证全局存在。** → 正解：还需能量本身有下界（次临界、适当增长条件等）；没有下界的 Lyapunov 泛函不能排除爆破。
- **误区：不动点法对任意 $p$ 都给出同样的局部存在性空间。** → 正解：可选的函数空间取决于热核估计的指标配对与非线性增长；次临界、临界、超临界需要不同的 $L^p_tL^q_x$ 空间与初值正则性。
- **误区：弱解都不必光滑，因此临界方程解的"超定边界"论证可以略去。** → 正解：先由椭圆正则性得到光滑性（系数光滑、$f$ 光滑）再用 Hopf/唯一延拓；正则性假设是 Pohozaev 论证合法的前提。

## 自查问题

1. 为什么 $2^*=\frac{2n}{n-2}$ 是临界指数？从 Sobolev 嵌入与伸缩不变性两方面说明。（对应习题 1、2）
2. 山路引理需要什么几何条件与紧性（PS）条件？AR 条件如何验证 PS？（对应习题 3、4）
3. 推导 Pohozaev 恒等式，并说明临界指数下为何得到 $\partial_\nu u=0$ 于边界。（对应习题 5、6）
4. 用特征函数法证明有界区域上半线性热方程大初值的爆破；Fujita 临界指数如何从伸缩得到？（对应习题 7、8）
5. 半线性热方程与波动方程的能量分别满足什么演化规律？这对全局存在性论证有何影响？（对应习题 1、3）
