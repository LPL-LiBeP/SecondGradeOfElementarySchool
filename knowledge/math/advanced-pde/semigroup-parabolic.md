---
id: math/advanced-pde/semigroup-parabolic
title: 算子半群与抛物方程
subject: math
course: 偏微分方程 II
courseSlug: advanced-pde
order: 5
difficulty: 5
prerequisites: [math/advanced-pde/weak-solutions, math/pde/heat-equation]
related: []
tags: [算子半群, 抛物方程, 极大单调, 热核]
---

# 算子半群与抛物方程

## 定位

把抛物方程 $u_t+Au=f$ 看成 Banach 空间中的抽象 Cauchy 问题，用 $C_0$ 半群及其生成元把时间演化写成 $T(t)=e^{-tA}$。本节点建立 Hille–Yosida 定理、Lumer–Phillips 定理与解析半群，回到热方程的高斯核、谱分解与弱解能量框架；它统一了热方程、波动方程（群情形）与 Schrödinger 方程的时间演化语言。

## 知识清单

- $C_0$ 半群的定义与基本性质
- 生成元、定义域与闭性
- Hille–Yosida 定理
- 压缩半群与 Lumer–Phillips 定理
- 解析半群、扇形算子与分数幂
- 抽象 Cauchy 问题与 mild solution
- 热方程：高斯核、$L^p$ 有界性、梯度估计
- Dirichlet Laplacian 的谱分解与热半群
- 抽象抛物方程的能量框架
- 极大正则性；半线性抛物方程与比较原理

## 核心内容

### 1. $C_0$ 半群与生成元

设 $X$ 为 Banach 空间。一族有界线性算子 $\{T(t)\}_{t\ge0}$ 称为 $C_0$ 半群，若
$$
T(0)=I,\qquad T(t+s)=T(t)T(s),\qquad \lim_{t\to0^+}\|T(t)x-x\|=0\quad(\forall x\in X).
$$
由一致有界性原理，存在 $M\ge1$、$\omega\in\mathbb R$ 使 $\|T(t)\|\le Me^{\omega t}$。其**生成元** $A$ 定义为
$$
D(A)=\Big\{x\in X:\ \lim_{t\to0^+}\frac{T(t)x-x}{t}\ \text{存在}\Big\},\qquad
Ax=\lim_{t\to0^+}\frac{T(t)x-x}{t}.
$$
标准事实：$D(A)$ 在 $X$ 中稠密，$A$ 是闭算子；对 $x\in D(A)$，$u(t)=T(t)x$ 是 $u'(t)=Au(t)$、$u(0)=x$ 的古典解。注意 $T(t)$ 在 $t=0$ 处未必可微；只有 $x\in D(A)$ 时 $\frac d{dt}T(t)x$ 在 $0$ 处存在。若对 $t>0$，$T(t)$ 把 $X$ 映入 $D(A)$ 且 $AT(t)$ 有界，则称半群为解析/正则。

### 2. Hille–Yosida 定理

闭稠定算子 $A$ 生成满足 $\|T(t)\|\le Me^{\omega t}$ 的 $C_0$ 半群，当且仅当 $(\omega,\infty)\subset\rho(A)$ 且
$$
\|(\lambda I-A)^{-n}\|\le\frac{M}{(\lambda-\omega)^n}
\qquad(\lambda>\omega,\ n=1,2,\dots).
$$
若取 $M=1$、$\omega=0$，即生成**压缩半群**，条件化为 $\|R(\lambda,A)\|\le1/\lambda$。该定理把"求解 $u'=Au$"转成纯预解式估计。其构造思想是 Yosida 逼近：令 $A_\lambda=\lambda A(\lambda I-A)^{-1}=\lambda^2R(\lambda,A)-\lambda I$ 为有界算子，则 $T(t)x=\lim_{\lambda\to\infty}e^{tA_\lambda}x$；对压缩半群还有指数公式
$$
T(t)x=\lim_{n\to\infty}\Big(I-\frac tn A\Big)^{-n}x.
$$
由此也可看出 Pazy 定理中的等价表述（弱积分条件 + 预解式增长条件）。

### 3. Lumer–Phillips 定理

称 $A$ 是耗散的，若对 $\lambda>0$ 与 $x\in D(A)$ 有
$$
\|(\lambda I-A)x\|\ge\lambda\|x\|.
$$
在 Hilbert 空间中这等价于 $\operatorname{Re}\langle Ax,x\rangle\le0$；在一般 Banach 空间用对偶配对表述。**Lumer–Phillips**：$A$ 生成压缩 $C_0$ 半群当且仅当 $A$ 耗散且 $R(I-A)=X$（或存在某个 $\lambda_0>0$ 使 $R(\lambda_0I-A)=X$）；等价地 $A$ 极大耗散（m-dissipative）。应用：在 $L^2(\Omega)$ 上取 Dirichlet Laplacian，$A=-\Delta$ 的几何对象满足
$$
\langle -\Delta u,u\rangle=\|\nabla u\|_{L^2}^2\ge0
$$
（按 $\operatorname{Re}\langle -Au,u\rangle\le0$ 的符号约定，$A=-\Delta$ 生成 $e^{t\Delta}$），且 $R(I+\Delta)=L^2$ 由 Lax–Milgram 得到，因此生成压缩半群。

### 4. 抽象 Cauchy 问题与 mild solution

考虑
$$
u'(t)+Au(t)=f(t),\quad t>0,\qquad u(0)=u_0.
$$
若 $A$ 生成 $C_0$ 半群 $T(t)$，定义 **mild solution**
$$
u(t)=T(t)u_0+\int_0^tT(t-s)f(s)\,ds ,
$$
其中积分是 Bochner 积分。当 $u_0\in D(A)$、$f\in C^1([0,T];X)$（或 $f\in W^{1,1}$）时，上式给出古典解；当 $f\in L^p$ 时给出弱解。对 $-A=-$（正定椭圆算子），方程 $u_t+Au=f$ 正是抛物方程的抽象形式。

### 5. 解析半群与扇形算子

若 $T(t)$ 可延拓为扇形 $\Sigma_\delta=\{z:|\arg z|<\delta\}$ 上的全纯算子族，且 $T(z)T(w)=T(z+w)$、$T(z)\to I$（$z\to0$ in sector），则称解析半群。生成元 $A$ 称为扇形算子：谱含于某扇形 $\omega+\Sigma_{\pi/2+\theta}$ 内，且对 $\lambda\notin$ 该扇形有 $\|R(\lambda,A)\|\le C/|\lambda|$。解析半群的关键性质是**光滑化**：
$$
\|A^kT(t)\|\le C_k t^{-k}\quad(t>0,\ k\ge1),
$$
因而对 $t>0$，$T(t)x\in D(A^k)$；并且可定义分数幂 $A^{-\theta}$ 与插值空间 $D(A^\theta)$。这为极大正则性与非线性方程的局部存在性提供工具。热半群是解析半群的典型例子。

### 6. 热方程与高斯核

在 $\mathbb R^n$ 上解 $u_t=\Delta u$、$u(0)=f$。Fourier 变换后 $\hat u_t=-|\xi|^2\hat u$，故
$$
\hat u(t,\xi)=e^{-t|\xi|^2}\hat f(\xi),\qquad
u(t)=G_t*f,\qquad
G_t(x)=\frac{1}{(4\pi t)^{n/2}}e^{-|x|^2/(4t)}.
$$
由此得到：$T(t)f=G_t*f$ 是 $C_0$ 半群（在 $L^p$、$1\le p<\infty$ 与 $C_0$ 上）；$\|T(t)f\|_{L^p}\le\|f\|_{L^p}$；并且
$$
\|\nabla T(t)f\|_{L^p}\le Ct^{-1/2}\|f\|_{L^p},
$$
因为 $\partial_jG_t=\frac{-x_j}{2t}G_t$ 且 $\|\partial_jG_t\|_{L^1}\lesssim t^{-1/2}$。在 $L^p$（$1<p<\infty$）上它是解析半群（端点 $L^1,L^\infty$ 需单独处理）。热方程具有**无限传播速度**：即使 $f$ 紧支撑，$u(t)$ 对任意 $t>0$ 在处处非零（若 $f\ge0$ 不恒为零），这与波动方程的有限传播速度形成对照。

在有界光滑区域 $\Omega$ 上，取 Dirichlet Laplacian $-\Delta$：其特征值 $0<\lambda_1\le\lambda_2\le\cdots\to\infty$，规范正交特征函数 $\varphi_k$。于是
$$
T(t)f=\sum_{k\ge1}e^{-\lambda_k t}\langle f,\varphi_k\rangle\varphi_k,
$$
且 $T(t)$ 光滑化、满足 $L^p$ 压缩与强最大值原理。谱间隙 $\lambda_1>0$ 给出指数衰减 $\|T(t)f-\bar f\|_{L^2}\le e^{-\lambda_1t}\|f-\bar f\|_{L^2}$（其中 $\bar f$ 为平均），这是混合/收敛到平衡态的半群表述。

### 7. 抽象抛物方程的能量框架

设 $V=H^1_0(\Omega)$、$H=L^2(\Omega)$，$V\hookrightarrow H\hookrightarrow V'$。对应双线性形式
$$
B(u,v)=\int_\Omega\big(a^{ij}\partial_i u\,\partial_j v+cu v\big),
$$
一致椭圆且强制。抽象抛物方程
$$
u_t+Au=f\ \text{于 }L^2(0,T;V'),\qquad u(0)=u_0\in H
$$
的弱解满足 $u\in L^2(0,T;V)$、$u_t\in L^2(0,T;V')$。Galerkin 逼近 $u_m$ 满足
$$
\frac12\frac d{dt}\|u_m\|_H^2+B(u_m,u_m)=\langle f,u_m\rangle,
$$
由强制性 $B(u,u)\ge\alpha\|u\|_V^2-C\|u\|_H^2$ 与 Gronwall 得
$$
\|u\|_{L^\infty(0,T;H)}^2+\alpha\|u\|_{L^2(0,T;V)}^2\le C\big(\|u_0\|_H^2+\|f\|_{L^2(0,T;V')}^2\big),
$$
并由标准紧性取极限、用能量恒等式证明唯一性。这是抛物弱解理论的标准模板。

### 8. 极大正则性与半线性方程

对扇形算子 $A$，**极大正则性**指：对 $f\in L^p(0,T;X)$、$u(0)=0$，有
$$
u\in W^{1,p}(0,T;X)\cap L^p(0,T;D(A)),\qquad
\|u_t\|_{L^p(X)}+\|Au\|_{L^p(X)}\le C\|f\|_{L^p(X)}.
$$
对 Hilbert 空间中的自伴非负算子（如 Dirichlet Laplacian），$L^2$ 极大正则性可用谱定理直接验证；极大正则性也是处理非线性抛物方程线性化问题的关键。对半线性方程 $u_t+Au=F(u)$，用温和解
$$
u(t)=T(t)u_0+\int_0^tT(t-s)F(u(s))\,ds
$$
在适当空间（如 $C([0,T];X)$ 或 $L^p$ 尺度）用压缩映射得局部存在性；全局存在/爆破由非线性增长决定（例如 $u_t-\Delta u=u^p$ 的大时间行为与 Fujita 指数，见非线性节点）。对纯量方程，比较原理、强最大值原理与上下解方法在 $L^p$ 或 $C$ 空间中同样成立。

## 关键推导与直觉

**指数公式与 Hille–Yosida**：把 $A$ 换成有界的 $A_\lambda$，则 $u'=A_\lambda u$ 的解就是 $e^{tA_\lambda}$；当 $\lambda\to\infty$，$A_\lambda\to A$ 在强意义下（在 $D(A)$ 上），于是 $e^{tA_\lambda}$ 强收敛到 $T(t)$。Hille–Yosida 中的幂次估计 $\|R(\lambda,A)^n\|\le M(\lambda-\omega)^{-n}$ 正是为了让 $A_\lambda$ 的幂一致有界、从而指数级数收敛；若只要求 $n=1$，无法控制 $e^{tA_\lambda}$ 的级数，因此"幂次条件"不可省略。压缩情形 $M=1$ 时，$(I-\frac tnA)^{-n}$ 就是隐式 Euler 格式的 $n$ 步推进，直观上每一步都是"向后欧拉"。

**高斯核的 Fourier 推导**：热方程的时间导数是"乘 $t$"、空间 Laplacian 是"乘 $|\xi|^2$"，于是 $\hat u$ 满足一阶方程 $\partial_t\hat u=-|\xi|^2\hat u$，解为指数；这意味着每个频率独立衰减，高频衰减更快，所以 $T(t)$ 对 $t>0$ 光滑化。对 $|\xi|$ 而言 $e^{-t|\xi|^2}$ 不是整函数在复平面的有界乘积，因此 $t>0$ 时只得到解析性而不得到群结构（反向时间不稳定），这与热方程"时间不可逆"一致。

**能量法的直觉**：抛物方程含时间一阶 + 空间二阶，乘以 $u$ 后时间项是 $\frac12\frac d{dt}\|u\|^2$，空间项由椭圆强制性给出正定耗散；这与波动方程乘以 $u_t$ 得到二阶能量不同。抛物型的"耗散"正对应半群压缩性 $\|T(t)\|\le1$。

## 常见误区

- **误区：$C_0$ 半群在 $t=0$ 可微，生成元有界。** → 正解：$T(t)$ 在 $0$ 处一般只强连续，$D(A)$ 稠密但通常不是全空间；生成元是无界闭算子（如 Laplacian）。
- **误区：Hille–Yosida 只需预解式一阶界 $\|R(\lambda,A)\|\le M/(\lambda-\omega)$。** → 正解：需要所有幂次 $n$ 的界；一阶界不足以保证生成 $C_0$ 半群中"一致有界"的指数级数收敛。
- **误区：解析半群在 $t=0$ 就光滑化。** → 正解：只对 $t>0$ 平滑；若 $u_0\notin D(A)$，$t=0$ 处不正则。解析性是用 $t>0$ 的连续时间换来的。
- **误区：热方程也满足有限传播速度。** → 正解：热核 $G_t>0$ 处处非零，具有无限传播速度与强最大值原理；有限传播速度是双曲方程的性质。
- **误区：Lumer–Phillips 只需"耗散"即可。** → 正解：还需要值域条件 $R(I-A)=X$（或某个 $\lambda_0I-A$ 满射），即极大耗散；否则只能生成局部的或非稠定的演化。
- **误区：$-A$ 自伴与非负等价于半群压缩；或反过来。** → 正解：$-A$ 自伴非负确实给出收缩解析半群；一般情形生成收缩半群只需耗散 + 值域条件，不一定要求自伴。
- **误区：$\mathbb R^n$ 上 $-\\Delta$ 有紧预解式。** → 正解：有界区域上 Dirichlet Laplacian 才有紧预解式与离散谱；全空间上谱为 $[0,\infty)$ 连续，但半群仍解析并满足 $L^p$ 估计。
- **误区：弱解能量框架与半群理论是两套互不相干的东西。** → 正解：对强制椭圆的对称部分，抽象抛物方程的解可由半群表示；能量恒等式与半群压缩性互相印证，弱解的维数移项/正则性可与解析半群理论互推。

## 自查问题

1. $C_0$ 半群的生成元为何是无界闭算子？定义域稠密与 $T(t)$ 在 $0$ 处不可微之间是什么关系？（对应习题 1、2）
2. Hille–Yosida 定理中的 $n$ 次幂条件在指数公式中起什么作用？为什么不能只取 $n=1$？（对应习题 3）
3. 如何用 Lumer–Phillips 定理验证热半群是压缩的？值域条件由何保证？（对应习题 4、5）
4. 从 Fourier 变换推导高斯热核；为什么 $t=0$ 处正则性丢失而 $t>0$ 光滑化？（对应习题 6）
5. 抛物弱解能量恒等式如何给出先验估计？它与波动能量（对 $u_t$ 展开）为何不同？（对应习题 7、8）
