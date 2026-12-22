---
id: physics/mathematical-physics-methods/spherical-harmonics
title: 球谐函数与边值问题
subject: physics
course: 数学物理方法
courseSlug: mathematical-physics-methods
order: 7
difficulty: 4
prerequisites: [physics/mathematical-physics-methods/special-functions]
related: []
tags: [球谐函数, 柱坐标, 球坐标, 边值问题]
---

# 球谐函数与边值问题

## 定位

分离变量法在球坐标中给出径向的幂函数或球 Bessel 函数与角向的球谐函数 $Y_{lm}$。本节点把它们组装成球域上 Laplace、Poisson、热传导和散射问题的解，重点掌握球谐函数的正交归一与系数投影、加法公式、球多极展开，以及接地球的 Green 函数和镜像法。它把"数学物理方程的分离变量解"与"物理中的多极场、球对称边界问题"连接起来，也是后面学习散射分波、原子轨道角动量的数学基础。

## 知识清单

- 球坐标 Laplacian 的分离变量；径向方程与 $r^l$、$r^{−(l+1)}$
- 球谐函数 $Y_{lm}$ 的定义、量子数约束、宇称与复共轭关系
- 正交归一、完备性、Parseval 恒等式；Fourier–球谐展开与系数公式
- 加法公式与 $P_l(\cos\gamma)$ 的表示
- 球多极展开、$1/|\mathbf r-\mathbf r'|$ 的双重展开与 $r_<,r_>$ 记号
- 球内/球外 Laplace 边值问题、系数匹配；轴对称情形（$m=0$）的 $P_l$ 展开
- Green 函数、接地球的镜像法、诱导电荷面密度与受力
- 球 Bessel 函数 $j_l$ 与本征值问题；球内热传导/波的模态与零点
- 平面波的 Rayleigh 展开与散射分波（概念层面）
- 静电场中导体的镜像法、球内点电荷的 Green 函数

## 核心内容

### 1. 球坐标中的分离变量

球坐标 $(r,\theta,\phi)$ 下

$$
\nabla^2u=\frac1{r^2}\partial_r(r^2\partial_ru)+\frac1{r^2\sin\theta}\partial_\theta(\sin\theta\partial_\theta u)+\frac1{r^2\sin^2\theta}\partial_\phi^2u.
$$

令 $u=R(r)Y(\theta,\phi)$，将方程乘以 $r^2/(RY)$ 得

$$
\frac1R(r^2R')'+\frac1Y\left[\frac1{\sin\theta}\partial_\theta(\sin\theta\partial_\theta Y)+\frac1{\sin^2\theta}\partial_\phi^2Y\right]=0.
$$

两项分别只依赖 $r$ 和 $(\theta,\phi)$，因此都等于同一个分离常数。记角向方程的本征值为 $l(l+1)$：

$$
-\left[\frac1{\sin\theta}\partial_\theta(\sin\theta\partial_\theta)+\frac1{\sin^2\theta}\partial_\phi^2\right]Y=l(l+1)Y,
$$

则径向方程为

$$
r^2R''+2rR'-l(l+1)R=0.
$$

设 $R=r^\alpha$，代入得 $\alpha(\alpha-1)+2\alpha-l(l+1)=\alpha(\alpha+1)-l(l+1)=0$，故 $\alpha=l$ 或 $\alpha=-(l+1)$，即

$$
R(r)=A_lr^l+B_lr^{-l-1}.
$$

对 Laplace 方程，只要给定几何，这就是全部径向自由度：在球内（含原点）有限要求的解取 $r^l$，在球外且在无穷远衰减的解取 $r^{-l-1}$；球外一般解允许两者并存，无穷远边界条件决定组合。若方程是非齐次或含 $k^2$ 项（Helmholtz），径向方程改为对 $kr$ 的球 Bessel 方程，$r^l$/$r^{-l-1}$ 相应换成 $j_l(kr)$/$h_l^{(1)}$ 等。

### 2. 角向解：球谐函数及其量子数

令 $Y=\Theta(\theta)e^{im\phi}$。$\phi$ 的周期性 $Y(\phi+2\pi)=Y(\phi)$ 要求 $m\in\mathbb Z$，这是"磁量子数"取整数的根源。$\Theta$ 方程变为

$$
\frac1{\sin\theta}\frac{d}{d\theta}\left(\sin\theta\frac{d\Theta}{d\theta}\right)
+\left[l(l+1)-\frac{m^2}{\sin^2\theta}\right]\Theta=0.
$$

令 $x=\cos\theta$，它化为连带 Legendre 方程；$\theta=0,\pi$ 处有界（$x=\pm1$）迫使 $l$ 为非负整数且 $|m|\le l$。于是

$$
Y_{lm}(\theta,\phi)=\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)e^{im\phi},\qquad m=-l,\dots,l,
$$

并约定 $Y_{l,-m}=(-1)^mY_{lm}^*$，其中 $P_l^m$ 含 Condon–Shortley 相位 $(-1)^m$；采用旧文献中的相位约定时，实球谐及某些展开式会差一个 $(-1)^m$，但正交归一性不变。本征值 $l(l+1)$ 只由 $l$ 决定，与 $m$ 无关，因此同一 $l$ 有 $2l+1$ 重简并。这解释为什么角动量平方的本征值为 $\hbar^2l(l+1)$，而角动量 $z$ 分量本征值为 $m\hbar$（$m$ 的取值数量 $2l+1$ 导致壳层容量）。宇称：$Y_{lm}(-\hat r)=(-1)^lY_{lm}(\hat r)$，在电偶极跃迁选择定则中起作用。

几个具体式子便于记忆与计算：

$$
Y_{00}=\frac1{\sqrt{4\pi}},\qquad
Y_{10}=\sqrt{\frac{3}{4\pi}}\cos\theta,\qquad
Y_{1,\pm1}=\mp\sqrt{\frac{3}{8\pi}}\sin\theta\,e^{\pm i\phi}.
$$

实球谐函数由 $m>0$ 的组合构成（$\cos m\phi$、$\sin m\phi$ 因子），归一化时有 $\sqrt2$ 的差异；若边界条件是轴对称的，直接使用 $m=0$ 的 $Y_{l0}$ 即可，此时 $Y_{l0}=\sqrt{(2l+1)/(4\pi)}P_l(\cos\theta)$。实形式更适合表达 $p_x,p_y,p_z$ 等轨道与"沿某轴"的多极场；复形式更适合利用 $m$ 的量子数和旋转下的简单变换性质。

### 3. 正交归一、完备性与展开

在球面上

$$
\int_0^{2\pi}\!\!\int_0^\pi Y_{lm}^*(\theta,\phi)Y_{l'm'}(\theta,\phi)\sin\theta\,d\theta\,d\phi=\delta_{ll'}\delta_{mm'}.
$$

权 $\sin\theta$ 不能漏掉，它来自球面面积元 $d\Omega=\sin\theta\,d\theta\,d\phi$，也是 $\phi$ 积分 $\int e^{i(m'-m)\phi}=2\pi\delta_{mm'}$ 与 $\theta$ 上连带 Legendre 正交性的合成。球谐函数在 $L^2(S^2)$ 上构成完备正交基（这是 SL 理论在球面上的结论）：

$$
f(\theta,\phi)=\sum_{l=0}^\infty\sum_{m=-l}^{l}f_{lm}Y_{lm}(\theta,\phi),\qquad
f_{lm}=\int Y_{lm}^*(\theta,\phi)f(\theta,\phi)\,d\Omega.
$$

Parseval：$\int|f|^2d\Omega=\sum|f_{lm}|^2$。这说明用球谐展开相当于把球面信号分解到不同"角尺度"：$l$ 控制角度变化的快慢（$l$ 越大振荡越快），$m$ 控制绕 $z$ 轴的变化。若 $f$ 有某种对称性（例如轴对称 $f=f(\theta)$），则只有 $m=0$ 的系数不为零；点群对称性会进一步令某些 $l,m$ 消失。展开的适用条件是 $f\in L^2$（物理上分段光滑）；若要求逐点一致收敛还需要更强正则性，讨论边界值时要小心。

### 4. 加法公式与球多极展开

球谐函数的加法公式把两方向的夹角只通过 $P_l(\cos\gamma)$ 联系起来：

$$
\sum_{m=-l}^{l}Y_{lm}(\Omega)Y_{lm}^*(\Omega')
=\frac{2l+1}{4\pi}P_l(\cos\gamma),\qquad
\cos\gamma=\cos\theta\cos\theta'+\sin\theta\sin\theta'\cos(\phi-\phi').
$$

证明要点：左边是 $l(l+1)$ 本征值的角向解，且在固定 $\Omega'$ 后它作为 $\Omega$ 的函数在旋转下按 $l$ 表示变换，与 $P_l(\cos\gamma)$ 同属该本征空间；两方向重合时由 $P_l(1)=1$ 和完备归一确定常数 $(2l+1)/(4\pi)$。把 $1/|\mathbf r-\mathbf r'|$ 按 $r_<^l/r_>^{l+1}$ 展开并用加法公式，即得

$$
\frac{1}{|\mathbf r-\mathbf r'|}
=\sum_{l=0}^\infty\frac{r_<^l}{r_>^{l+1}}P_l(\cos\gamma)
=\sum_{l,m}\frac{4\pi}{2l+1}\frac{r_<^l}{r_>^{l+1}}
Y_{lm}(\Omega)Y_{lm}^*(\Omega'),
$$

其中 $r_<=\min(r,r')$、$r_>=\max(r,r')$。这是静电多极展开、氢原子 $1/r_{12}$ 的球谐展开、以及 Green 函数本征展开的共同来源。对单个电荷的势 $1/|\mathbf r-\mathbf r'|$，$l=0$ 项是 $1/r_>$（总电荷势），$l=1$ 项是偶极项，$l=2$ 是四极项；若源具有中心反演对称性，奇 $l$ 矩为零（但注意：总偶极矩为零时 $l=1$ 项才消失，各阶多极矩是关于原点的矩，换原点会混合不同 $l$）。展开要求源和场点不在同一球面半径上，且不使用被奇性截断的展开域；用于积分求多极矩时，源要局限在半径 $R_0$ 的球内、场点在球外 $r>R_0$，或反过来。

由此定义球多极矩：电荷分布 $\rho$ 的 $l$ 阶多极矩 $q_{lm}=\int\rho(\mathbf r')(r')^lY_{lm}^*(\Omega')d^3r'$，在源外

$$
\Phi(\mathbf r)=\frac1{4\pi\varepsilon_0}\sum_{l,m}\frac{4\pi}{2l+1}\frac{q_{lm}}{r^{l+1}}Y_{lm}(\Omega).
$$

轴对称体系只留 $m=0$，$q_{l0}=\sqrt{(2l+1)/(4\pi)}\int\rho(r')r'^lP_l(\cos\theta')d^3r'$；这给出通常的轴向多极矩 $Q_l=\int\rho r'^lP_l(\cos\theta')d^3r'$。$Q_1$ 是偶极，$Q_2$ 是四极；对称性可令某些 $Q_l$ 消失，例如中心对称分布所有奇 $l$ 为零。镜面对称、轴对称分布再按 $m$ 分类。

### 5. 球域中的 Laplace 边值问题

**球内 Dirichlet 问题。** 在半径 $a$ 的球内解 $\nabla^2u=0$，边界 $u(a,\theta,\phi)=f(\theta,\phi)$。通解中 $r^{-(l+1)}$ 在原点发散，必须排除：

$$
u(r,\theta,\phi)=\sum_{l,m}A_{lm}r^lY_{lm}(\theta,\phi).
$$

由边界条件 $f=\sum A_{lm}a^lY_{lm}$，投影得

$$
A_{lm}=\frac{1}{a^l}\int Y_{lm}^*(\theta,\phi)f(\theta,\phi)\,d\Omega.
$$

于是 $u=\sum a_{lm}(r/a)^lY_{lm}$，其中 $a_{lm}$ 是边界值的球谐系数。例如边界 $f=V_0\cos\theta$ 只有 $l=1,m=0$ 分量，$u=V_0(r/a)\cos\theta$，即均匀外场中的球内势；若边界是轴对称的，直接用 $\sum c_l r^lP_l(\cos\theta)$，$c_l=\frac{2l+1}{2a^l}\int_{-1}^1fP_l dx$。**球外问题**类似，但要用 $r^{-(l+1)}Y_{lm}$ 才能保证 $r\to\infty$ 时势衰减（全空间问题则可两者并用，无穷远条件和内部边界共同定系数）。对球内的 Poisson 方程 $\nabla^2u=-\rho/\varepsilon_0$，特解加齐次解，边界匹配系数；齐次解部分仍用上面的球内通解，系数由边界值扣掉特解后的余值决定。

**轴对称例子：均匀外场中的接地/孤立导体球。** 外场 $\mathbf E_0=E_0\hat z$ 的势为 $-E_0r\cos\theta$。球外解取 $-E_0r\cos\theta+B\cos\theta/r^2$（一般只留 $l=1$ 项；$l=0$ 项是常数或总电荷项），由 $r=a$ 接地 $u=0$ 得 $B=E_0a^3$，故 $u=-E_0(r-a^3/r^2)\cos\theta$，表面电荷密度 $\sigma=-\varepsilon_0\partial_ru|_{r=a}=3\varepsilon_0E_0\cos\theta$，球外场相当于置于中心的偶极 $\mathbf p=4\pi\varepsilon_0a^3\mathbf E_0$。这个"通解+边界匹配"的流程是全部球边值问题的模板。

### 6. 接地球的 Green 函数、镜像法与诱导电荷

球内 Poisson 方程 $-\varepsilon_0\nabla^2u=\rho$、边界 $u=0$ 的 Green 函数（取 $1/(4\pi|\mathbf r-\mathbf r'|)$ 为单位点电荷的势）为

$$
G(\mathbf r,\mathbf r')=\frac1{4\pi|\mathbf r-\mathbf r'|}
-\frac{a}{4\pi r'}\frac1{|\mathbf r-\mathbf r'^*|},
\qquad \mathbf r'^*=\frac{a^2}{r'^2}\mathbf r',
$$

其中 $\mathbf r'^*$ 是源点关于球面的反演点，$\mathbf r'$、$\mathbf r$ 都在球内（$r,r'<a$），像电荷 $q'=-(a/r')q$ 位于球外 $a^2/r'>a$。对 $r=a$，直接验证两项相等且相消（球面反演的性质：$|\mathbf r-\mathbf r'^*|=(a/r')|\mathbf r-\mathbf r'|$ 当 $|\mathbf r|=a$），故 $G=0$；对称性 $G(\mathbf r,\mathbf r')=G(\mathbf r',\mathbf r)$ 也成立。物理上，像电荷的势在球内抵消真电荷在球面的势，所以 Green 函数给的是"两点源项+感应电荷"的总势。这里要注意：点电荷在球**外**时，像电荷在球**内**仍为 $q'=-(a/d)q$，位置 $a^2/d$；球面 Induction 的接地边界同样成立，两种情形的公式形式一致，只是源和像互换。Green 函数还满足：

$$
u(\mathbf r)=\int G(\mathbf r,\mathbf r')\frac{\rho(\mathbf r')}{\varepsilon_0}d^3r',\qquad
-\nabla^2G=\frac{\delta(\mathbf r-\mathbf r')}{\varepsilon_0}.
$$

**球外点电荷的受力。** 半径 $a$ 接地球，点电荷 $q$ 距球心 $d>a$。像电荷 $q'=-qa/d$，距球心 $d'=a^2/d$，二者间距 $s=d-a^2/d=(d^2-a^2)/d$。由 Coulomb 定律

$$
F=\frac1{4\pi\varepsilon_0}\frac{qq'}{s^2}
=-\frac{q^2ad}{4\pi\varepsilon_0(d^2-a^2)^2},
$$

负号表示吸引。也可把 $F$ 看作镜像法给出的力；若 $d\to\infty$，$F\sim -q^2a/(4\pi\varepsilon_0d^3)$，趋于零是合理的（接地导体对远处点电荷总感应电荷为 $-qa/d$，趋于零）。注意这里导体感应总电荷并不等于 $-q$，而是 $-qa/d$（外点电荷），只有当源在球心（$d\to0$ 极限）总感应电荷才趋于 $-q$，但此时镜像法公式退化，应直接用对称性求（接地球内球心点电荷的势是 $q/(4\pi\varepsilon_0)(1/r-1/a)$ 加常数，表面总感应电荷 $-q$）。表面感应面密度（外源）$\sigma=q(d^2-a^2)/(4\pi a(d^2+a^2-2ad\cos\theta)^{3/2})$ 是经典的，可用法向导数核对：$\sigma=-\varepsilon_0\partial_ru|_{r=a}$。计算感应总电荷时对球面积分，得到 $-qa/d$；这与高斯定理一致：接地体可向地吸收电荷。

### 7. 球 Bessel 函数、球内热传导与散射

当方程是 Helmholtz 方程 $(\nabla^2+k^2)u=0$ 或热传导 $u_t=D\nabla^2u$ 时，径向解改为

$$
R_l(r)=j_l(kr)\quad\text{或}\quad y_l(kr),\qquad
j_l(z)=\sqrt{\frac{\pi}{2z}}J_{l+1/2}(z),
$$

特别地 $j_0(z)=\sin z/z$、$y_0(z)=-\cos z/z$，其余由递推 $j_{l+1}=\frac{2l+1}{z}j_l-j_{l-1}$ 等得到。$j_l$ 在原点有限，$y_l$ 在原点发散，球内便只用 $j_l$。球内热传导 $u_t=D\nabla^2u$、球面 $u(a)=0$ 的解为

$$
u(r,\theta,\phi,t)=\sum_{l,m}\sum_{n=1}^{\infty}A_{lmn}\,j_l\!\left(\frac{\alpha_{l n}}{a}r\right)Y_{lm}(\theta,\phi)\,
e^{-D(\alpha_{ln}/a)^2t},
$$

其中 $\alpha_{ln}$ 是 $j_l$ 的正零点。初值系数由 $j_l$ 的加权正交性（权 $r^2$）投影：

$$
A_{lmn}=\frac{\displaystyle\int_0^a\!\!\int\!\!\int u(r,\theta,\phi,0)\,j_l(\alpha_{ln}r/a)Y_{lm}^*(\theta,\phi)\,r^2\sin\theta\,d\theta d\phi dr}
{\dfrac{a^3}{2}j_{l+1}(\alpha_{ln})^2},
$$

其中用到了 $\int_0^a r^2j_l(\alpha_{ln}r/a)^2dr=\frac{a^3}{2}j_{l+1}(\alpha_{ln})^2$（$j_l(\alpha_{ln})=0$）和 $\int|Y_{lm}|^2d\Omega=1$。长时间 $t\to\infty$ 时衰减最慢的项是 $l=0,n=1$（$\alpha_{01}=\pi$）的项，衰减率 $D\pi^2/a^2$，时间尺度 $\tau=a^2/(D\pi^2)$。这一结果与一维两端固定区间 $[0,a]$ 的基模衰减率相同并非巧合：$l=0$ 时 $j_0(\pi r/a)=\sin(\pi r/a)/(\pi r/a)$，径向方程化为 $(rR)''+k^2(rR)=0$，与一维问题同构；$r^2$ 权重被 $1/r^2$ 的变换抵消。如果在球心放一个点热源、球面散热，则空间形态仍是 $j_0$ 模态组合；若初值轴对称，$m=0$ 的 $Y_{l0}$ 参与。

**平面波展开与散射。** 由 $e^{i\mathbf k\cdot\mathbf r}$ 的球谐展开（Rayleigh 公式）

$$
e^{i\mathbf k\cdot\mathbf r}=4\pi\sum_{l=0}^\infty i^l j_l(kr)\sum_{m=-l}^{l}Y_{lm}^*(\hat k)Y_{lm}(\hat r),
$$

入射平面波可分解为各 $l$ 分波；对球对称势散射，每个 $l$ 只有相移 $\delta_l$，出射振幅 $f(\theta)=\frac1k\sum_{l=0}^\infty(2l+1)e^{i\delta_l}\sin\delta_l P_l(\cos\theta)$。低能散射只有 $s$ 波（$l=0$）显著，因为 $j_l(kr)\sim(kr)^l/(2l+1)!!$ 在高 $l$ 时被 $(ka)^l$ 压低；这是"分波展开逐阶拐折"的物理来源。这里仅需理解球 Bessel 的正则解与平面波展开，不必推导完整散射理论。

### 8. 方法总览：什么时候用哪一套基

球谐函数是球面上 $S^2$ 的"Fourier 基"：任意球面函数展开系数由正交投影给出，收敛按 $L^2$，逐点收敛需正则性。它在球内/外解 Laplace 时通过 $r^l$、$r^{-l-1}$ 携带径向信息；边值匹配用球谐系数，源问题用 Green 函数的球谐本征展开或镜像法。球谐的加法公式把角向部分与 $P_l(\cos\gamma)$ 的一维 Legendre 展开统一，后者更常用在轴对称问题中。若边界是球面，$l,m$ 可分离；若边界不是球面（例如椭球），就不能直接用正交性投影，往往转为数值或边界积分法。对 $l$ 的高阶行为，$P_l(\cos\theta)$ 与 $Y_{lm}$ 在极点附近会振荡加剧，实际计算时要注意稳定归一化与递推方向，这也是球谐函数数值处理常遇到的问题。

## 关键推导与直觉

**为什么 $l$ 是非负整数、$m$ 是整数？** $m$ 整数来自 $\phi$ 的 $2\pi$ 周期性（单值性），这是拓扑性的：绕 $z$ 轴一周必须回到原值，故 $e^{2\pi im}=1$。$l$ 的条件来自 $\theta=0,\pi$ 的正则性：把方程在 $\theta=0$ 附近作 Frobenius 分析，$Y\propto\theta^{|m|}$ 是允许的行为；再要求 $\theta=\pi$ 处不能发散，就得到 $l-|m|$ 必须是非负整数，即 $l=|m|,|m|+1,\dots$。若允许奇异解，$l$ 可以是任意数；但物理上势/波函数在极点有限，所以只留下这组离散谱。这是"边界条件量子化"最干净的实例：并非引入神秘假设，而是正则性把连续参数切成了整数格点。

**加法公式的几何意义。** 固定观测方向 $\Omega'$，$Y_{lm}(\Omega)$ 作为 $m$ 的集合是 $l$ 阶球面张量的基，而所有 $l$ 阶张量中只有一个在旋转下不变的方向组合，它只能是 $\Omega$ 和 $\Omega'$ 的内积（即夹角 $\gamma$ 的 Legendre 多项式）。$P_l(\cos\gamma)$ 与 $P_l(\cos\theta)$ 是同一个函数，只是参考轴从 $z$ 换到了 $\Omega'$。这就解释了加法公式中的 $(2l+1)/(4\pi)$：$P_l(\cos\gamma)$ 在 $\Omega'=\Omega$ 时为 1，而左边此时为 $\sum|Y_{lm}|^2$，对 $\Omega'=\Omega$ 求和的结果等于 $(2l+1)/(4\pi)$，这与完备性一致。多极展开中把 $1/|\mathbf r-\mathbf r'|$ 拆成"径向 $r_<^l/r_>^{l+1}$ × 角向 $P_l$/球谐双线性"两部分，就是加法公式最实用的推论：角向展开使用哪个参考轴无所谓，因为 $P_l(\cos\gamma)$ 已经是旋转不变的。

**镜像法为什么给出 Green 函数？** 接地边界要求势在球面上为零（或离散球谐系数满足匹配）。镜像电荷放在球外，既不改变球内 Poisson 方程（它不在电荷分布区域），又恰好抵消表面势；由于 Laplace 方程在球内 Dirichlet 边界下解唯一，这组势就是唯一答案。球面反演把球外点映到球内（或反之），距离比 $|\mathbf r-\mathbf r'^*|/|\mathbf r-\mathbf r'|=a/r'$（对 $|\mathbf r|=a$）使像电荷量必须为 $q'=-qa/r'$ 才使表面势精确为零。Green 函数的对称性还可以用 $G$ 的互易性验证；"源+像源"的构造也解释了为什么总感应电荷与点电荷的比值是 $a/d$ 而不是 $-1$：导体是通过从地面流入流出的方式分配电荷的，只有接地时才能自由吸收净电荷。

## 常见误区

- **$Y_{lm}$ 对 $m$ 取值为任意整数，或以为 $m$ 决定 $l$** → $m$ 整数来自单值性，$|m|\le l$ 来自 $\theta$ 端点正则性；$l$ 非负整数，$m=-l,\dots,l$，每个 $l$ 具有 $2l+1$ 重简并。
- **球谐展开的归一化与 $P_l$ 展开混用，忘了 $\sqrt{(2l+1)/(4\pi)}$ 或 $(-1)^m$ 相位** → $Y_{l0}=\sqrt{(2l+1)/(4\pi)}P_l(\cos\theta)$；实球谐归一化还要 $\sqrt2$。若用 $P_l$ 展开边界，系数是 $\frac{2l+1}{2}\int fP_l$，没有 $4\pi$ 分母；两套约定必须一致。
- **把 $1/|\mathbf r-\mathbf r'|$ 的级数中 $r_<,r_>$ 写成 $r,r'$ 的固定幂次，导致源在球外时发散** → 总是取 $r_<=\min(r,r')$、$r_>=\max(r,r')$；每一阶的径向因子 $r_<^l/r_>^{l+1}$ 在 $r=r'$ 连续但导数跳跃，源点处需要分部处理。用球谐展开积分给出多极矩时要求源局限在球内且场点在球外。
- **认为接地球感应总电荷总等于 $-q$** → 对球外点电荷，总感应电荷为 $-qa/d$；对球内点电荷 $q$，总感应电荷为 $-q$。镜像电荷的大小 $q'=-qa/r'$ 是"局域抵消"参数，并不等于导体上的总感应电荷（一般还要对 $\sigma$ 积分）。不要混淆"像电荷"与"感应电荷总量"。
- **球内边值问题保留 $r^{-(l+1)}$ 项** → 除原点有奇性（例如点源/点电荷），原点有限的正则解必须舍去负幂；球外问题则相反，$r^{-(l+1)}$ 用于保证场在无穷远消失，但球外若包含有限边界也可能两者并存，由无穷远和边界条件共同定。
- **球 Bessel 函数与平面波展开中以为 $l=0$ 项就是各向同性，或以为热传导长时间行为只由空间维数决定** → $l=0$ 对应球对称的空间部分，但平面波展开仍含 $\hat k$ 的球谐相位；长时间行为由最小本征值决定，球内 Dirichlet 的基模 $\alpha_{01}=\pi$（$j_0$ 的首个正零点），与一维区间相同，但一般边界/几何下需查相应球 Bessel 零点。

## 自查问题

1. 球谐函数的 $l,m$ 为什么只能取 $l\ge0$ 整数、$|m|\le l$ 的整数？分别来自哪条条件？（见习题 #1）
2. 由加法公式写出 $1/|\mathbf r-\mathbf r'|$ 的球谐双重展开，$r_>r'$ 时 $l=0$ 项是什么？交换源与场点会怎样？（见习题 #2）
3. 接地球外距球心 $d$ 处有点电荷 $q$：镜像电荷量与位置、点电荷所受力如何由镜像法求？（见习题 #3）
4. 球内 Laplace 问题给定边界 $u(a,\theta)=V_0\cos\theta$，如何用球谐系数投影求 $u$？一般边界 $f(\theta,\phi)$ 的系数公式是什么？（见习题 #4）
5. 球内热传导（球面保持零温）的分离解与衰减率是什么？为什么 $l=0$ 的基模零点给出 $\pi$？（见习题 #5）
