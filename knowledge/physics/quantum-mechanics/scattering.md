---
id: physics/quantum-mechanics/scattering
title: 散射理论初步
subject: physics
course: 量子力学
courseSlug: quantum-mechanics
order: 8
difficulty: 5
prerequisites: [physics/quantum-mechanics/operators, physics/quantum-mechanics/angular-momentum]
related: []
tags: [散射, 分波法, 玻恩近似, 截面]
---

# 散射理论初步

## 定位

散射实验是探测微观相互作用最直接的途径。散射理论把远场波函数分解为入射平面波与出射球面波，用散射振幅与截面刻画相互作用；分波法处理球对称短程势，玻恩近似处理弱势，光学定理联系前向振幅与总截面。它是理解 Rutherford 散射、核散射、电子-原子散射以及粒子物理散射振幅的入门框架，也是将量子力学与实验观测联系起来的关键环节。

## 知识清单

- 散射截面、微分截面与散射振幅的定义
- 渐近波函数与散射振幅
- 球对称势的分波展开与相移
- 分波截面与低能极限
- 玻恩近似与 Yukawa 势
- 光学定理与幺正性
- 全同粒子散射与自旋效应

## 核心内容

### 1. 散射的渐近描述

设入射粒子沿 $z$ 方向、动量为 $\hbar k$ 的平面波，与定域势 $V(\mathbf r)$ 作用后，在远离势场处（$r\to\infty$）有

$$
\psi(\mathbf r)\underset{r\to\infty}{\longrightarrow}
e^{ikz}+f(\theta)\frac{e^{ikr}}{r}.
$$

第一项是入射平面波，第二项是出射球面波；$f(\theta)$ 称为散射振幅（球面波按 $1/r$ 衰减以保持概率流守恒）。对于球对称势，$f$ 只依赖散射角 $\theta$（方位对称）。反射对称要求 $f(\theta)=f(-\theta)$。

概率流给出的微分截面为

$$
\frac{d\sigma}{d\Omega}=|f(\theta)|^2,
$$

总截面为

$$
\sigma_{\rm tot}=\int|f(\theta)|^2d\Omega
=2\pi\int_0^\pi|f(\theta)|^2\sin\theta\,d\theta.
$$

截面的量纲是面积，物理意义是“有效靶面积”：单位时间入射通量与碰出射角的概率之比。若入射态归一化不同，$f$ 的定义可乘相位因子，但截面不变。

### 2. 分波法

对球对称短程势，把入射平面波按 Legendre 多项式展开

$$
e^{ikz}=\sum_{l=0}^{\infty}(2l+1)i^l j_l(kr)P_l(\cos\theta).
$$

在势场外，径向解是球 Hankel 函数；相互作用使 $l$ 分波获得相移 $\delta_l$。借助 $j_l$ 的渐近形式 $j_l(\rho)\sim\sin(\rho-l\pi/2)/\rho$，可得

$$
f(\theta)=\frac1k\sum_{l=0}^{\infty}(2l+1)e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta).
$$

由 Legendre 多项式正交性，总截面为

$$
\sigma_{\rm tot}=\frac{4\pi}{k^2}\sum_{l=0}^{\infty}(2l+1)\sin^2\delta_l.
$$

每个分波对截面有最大贡献，当 $\sin^2\delta_l=1$ 时达到 $\frac{4\pi}{k^2}(2l+1)$，称为幺正极限。低能下 $kR\ll1$（$R$ 势程），高 $l$ 分波的离心势垒使其几乎无法进入势场，仅 $s$ 波（$l=0$）有贡献：

$$
\sigma_{\rm tot}\approx\frac{4\pi}{k^2}\sin^2\delta_0
\approx4\pi a_s^2,
\qquad a_s=-\lim_{k\to0}\frac{\tan\delta_0}{k},
$$

其中 $a_s$ 为 $s$ 波散射长度。若 $a_s>0$，常对应存在弱束缚态或斥力效果；$a_s$ 的符号与大小由势的具体形状决定。低能截面趋于常数 $4\pi a_s^2$，与经典几何截面的 $k$ 依赖不同。

这就是经典几何截面 $\pi R^2$ 的四倍：在低能下波长 $\lambda\gtrsim R$，波的衍射成为本质效应，经典“擦边”粒子流图像不再适用。

### 3. 玻恩近似

若势较弱，可用第一 Born 近似：把散射振幅写成势的傅里叶变换

$$
f_B(\theta)=-\frac{m}{2\pi\hbar^2}
\int e^{-i\mathbf q\cdot\mathbf r'}V(\mathbf r')d^3r',
\qquad
\mathbf q=\mathbf k_f-\mathbf k_i,
\quad q=2k\sin\frac\theta2.
$$

对球对称势，角度积分给出

$$
f_B(\theta)=-\frac{2m}{\hbar^2}\frac1q\int_0^\infty V(r)\sin(qr)\,r\,dr.
$$

适用条件：势足够弱，使势场区内的波函数可用入射波一阶近似。粗略判据为 $m|V|R^2/\hbar^2\ll1$（$R$ 为势程）；高能时还可用 $|V|\ll E$（即 $kR\gg1$）。低能下高阶 Born 项会因子 $|V|/(\hbar^2 k^2/m)$ 放大，要求更严格。常见例子：

- Yukawa 势 $V(r)=\frac{q_1q_2}{4\pi\varepsilon_0}\frac{e^{-\mu r}}{r}$：
  $$f_B(\theta)=-\frac{2m q_1q_2}{4\pi\varepsilon_0\hbar^2}\frac{1}{q^2+\mu^2},$$
  $$\frac{d\sigma}{d\Omega}=\left(\frac{2m q_1q_2}{4\pi\varepsilon_0\hbar^2}\right)^2\frac{1}{(q^2+\mu^2)^2}.$$
  当 $\mu\to0$ 且取非相对论极限时，Rutherford 散射截面也由此给出（需注意 $q=2k\sin(\theta/2)$ 与 $q^2\approx4k^2\sin^2(\theta/2)$）。

- 高斯势 $V=V_0e^{-r^2/a^2}$ 的傅里叶变换仍是高斯，便于解析计算。
- 若 $V$ 是原子核的球对称电荷分布，玻恩近似给出电荷形状因子。

### 4. 光学定理与幺正性

由 $f(\theta)$ 的分波表达式，取 $\theta=0$：

$$
f(0)=\frac1k\sum_l(2l+1)e^{i\delta_l}\sin\delta_l.
$$

其虚部为

$$
\Im f(0)=\frac1k\sum_l(2l+1)\sin^2\delta_l
=\frac{k}{4\pi}\sigma_{\rm tot}.
$$

即光学定理

$$
\sigma_{\rm tot}=\frac{4\pi}{k}\Im f(0).
$$

这是概率守恒（幺正性）的直接结果：入射波向前方向被“影子”削弱，必须由全散射粒子补足。它不依赖具体势的形状，只要散射由幺正 $S$ 矩阵描述就成立，因此也可用于高能散射与多道散射的推广。

### 5. 全同粒子与自旋

若散射粒子是全同粒子，探测器无法区分“入射粒子被散射到 $\theta$”与“目标粒子被散射到 $\pi-\theta$”。对自旋为零的玻色子，空间波函数须对称：

$$
f_{\rm sym}(\theta)=f(\theta)+f(\pi-\theta);
$$

对费米子（且自旋部分反对称，如单态），空间部分反对称：

$$
f_{\rm anti}(\theta)=f(\theta)-f(\pi-\theta).
$$

截面则取模方。自旋 $1/2$ 的散射还需按总自旋（单态/三重态）区分，出现自旋翻转与极化可观测量。全同粒子效应导致低能下玻色子截面加倍、费米子在 $\theta=\pi/2$ 附近出现相消等可观测后果（如 $pp$ 散射与电子-电子散射）。

## 关键推导与直觉

### 为什么 $f(\theta)$ 的模方就是微分截面

入射平面波的概率流密度为 $j_{\rm in}=\frac{\hbar k}{m}$（取归一化 $1$）。出射球面波在径向的流密度是

$$
j_{\rm out}=\frac{\hbar}{m}\Im\left(\psi^*\frac{\partial\psi}{\partial r}\right)
\approx\frac{\hbar k}{m}\frac{|f(\theta)|^2}{r^2}
$$

（对 $\psi=f e^{ikr}/r$，径向流为 $(\hbar k/m)|f|^2/r^2$）。在立体角 $d\Omega$ 内单位时间穿过的粒子数就是 $j_{\rm out}r^2d\Omega=(\hbar k/m)|f|^2d\Omega$，除以入射通量 $(\hbar k/m)$ 即 $|f|^2d\Omega$。这解释了为什么用单位球面上的概率通量定义截面，以及为什么 $f$ 的量纲是长度。

### 为什么低能只留下 s 波

分波 $l$ 的离心势垒为 $V_{\rm eff}=\frac{\hbar^2l(l+1)}{2mr^2}$。在 $r\lesssim R$ 的势程内，动能 $E=\hbar^2k^2/(2m)$；若 $kR\ll1$，对 $l=1$ 的离心势垒 $\sim\hbar^2/(mR^2)$ 远大于 $E\sim\hbar^2k^2/(2m)$，波函数难以穿透势垒进入 $r<R$ 区域，相移 $\delta_1\sim(kR)^3\ll kR\sim\delta_0$。因此 $l=0$ 的分波主导，截面 $\sigma\sim4\pi a_s^2$ 在低能极限趋于一个常数。这解释了为什么低能散射由“散射长度”这一个标度参数主导，而不必知道势的细节。

## 常见误区

- 误区：微分截面 $d\sigma/d\Omega$ 就是 $|f|$ 而不是 $|f|^2$。 → 正解：是 $|f|^2$；$f$ 本身是振幅，量纲为长度，截面量纲为面积。
- 误区：低能散射截面必趋于零。 → 正解：$s$ 波主导，$\sigma\to4\pi a_s^2$，是有限常数；硬球给出 $4\pi R^2$，比经典几何截面大四倍。
- 误区：分波法的相移可随意设定。 → 正解：$\delta_l$ 由势场决定（解径向方程并匹配），且每个 $\delta_l$ 本身不唯一到 $2\pi$，但 $\sin\delta_l$ 与截面可测。
- 误区：玻恩近似对所有势都有效。 → 正解：只适用于弱势；强吸引势或出现束缚态时失效，需要分波精确解或数值解、或更高阶 Born。
- 误区：全同粒子的截面就是 $|f(\theta)+f(\pi-\theta)|^2$ 的无条件形式。 → 正解：要看统计与自旋；玻色/费米、单态/三重态对应不同对称化，截面是平均后的结果。

## 自查问题

1. 写出散射的渐近波函数，并说明 $f(\theta)$ 与 $d\sigma/d\Omega$ 的关系。
2. 由分波展开写出总截面的公式，并说明幺正极限。
3. 低能散射为什么只有 $s$ 波有贡献？散射长度如何定义？
4. 写出玻恩近似下的 Yukawa 势散射振幅。
5. 陈述光学定理并解释其物理根源。

（答案与解析见对应习题：`physics/quantum-mechanics/scattering#1` 等。）
