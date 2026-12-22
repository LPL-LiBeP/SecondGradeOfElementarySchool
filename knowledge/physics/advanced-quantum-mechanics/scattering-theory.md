---
id: physics/advanced-quantum-mechanics/scattering-theory
title: 形式散射理论
subject: physics
course: 高等量子力学
courseSlug: advanced-quantum-mechanics
order: 5
difficulty: 5
prerequisites: [physics/quantum-mechanics/scattering]
related: []
tags: [S矩阵, Lippmann-Schwinger, 分波法, 光学定理]
---

# 形式散射理论

## 定位

此前量子力学的散射部分以分波法、Born 近似求截面为主；形式散射理论把散射写成算符方程：Møller 波算符连接自由态与相互作用态，$S=\Omega_+^\dagger\Omega_-$ 把“入射”映到“出射”，其矩阵元就是散射振幅。Lippmann–Schwinger 方程、T 矩阵、光学定理与 S 矩阵的解析结构由此统一，并为多体散射、共振、S 矩阵极点与量子场论中的 LSZ 约化铺路。

## 知识清单

- 渐近自由态与 Møller 波算符 $\Omega_\pm$
- S 矩阵的定义、幺正性与分解 $S=1+iT$
- 散射振幅、微分截面与光学定理
- Lippmann–Schwinger 方程与 T 矩阵
- Born 级数、T 矩阵展开与一阶 Born 近似
- 分波展开、相移、S 矩阵本征值 $e^{2i\delta_l}$
- 有效力程、散射长度与低能散射
- 共振、Breit–Wigner 与 S 矩阵极点
- 光学定理的推导与光学势
- S 矩阵的解析性质、束缚态与吸引势
- 多通道情形、K 矩阵与反应矩阵

## 核心内容

### 1. 渐近态与 Møller 算符

散射实验关心的是 $t\to-\infty$ 的入射自由波包演化到 $t\to+\infty$ 后与探测器的作用。定义相互作用绘景中的 Møller 波算符

$$
\Omega_\pm=\lim_{t\to\mp\infty}e^{iHt}e^{-iH_0t},
\qquad \Omega_\pm^\dagger\Omega_\pm=\mathbb 1,\quad \Omega_\pm\Omega_\pm^\dagger=P_{\rm ac},
$$

$\Omega_\pm$ 把自由初/末态映到相应渐近态；等距算符性意味着它们只把自由空间等距地嵌入相互作用空间，$P_{\rm ac}$ 是连续谱子空间投影（束缚态不在渐近空间中）。$\Omega_+|\mathbf k\rangle$ 是“入态”，$\Omega_-|\mathbf k'\rangle$ 是“出态”。若存在束缚态，散射理论只处理其正交补上的连续谱，束缚态表现为 $S$ 矩阵的极点。

### 2. S 矩阵与 T 矩阵

定义

$$
S=\Omega_-^\dagger\Omega_+ .
$$

它把入射渐近态映射到出射渐近态。由 $\Omega_\pm$ 的等距性，$S^\dagger S=SS^\dagger=P_{\rm ac}$（连续谱上幺正）。由于自由演化在时间无穷远不贡献，$\Omega_\pm$ 可用 Møller 公式通过 $e^{-iH_0t}$ 的绝热因子写出；在相互作用绘景中

$$
S=\lim_{T\to\infty}\lim_{\epsilon\to0^+}e^{-\epsilon T}\,U_I(T,-T),
$$

这向含时的 Dyson 级数敞开大门（见 QFT 的 Feynman 规则）。

分解为

$$
S=1+iT
$$

（恒等项对应无散射前向部分）。对 $\mathbf k\neq\mathbf k'$，$T$ 的矩阵元与散射振幅 $f$ 的关系为

$$
\langle \mathbf k'|T|\mathbf k\rangle
=T(\mathbf k',\mathbf k),\qquad
f(\mathbf k',\mathbf k)=-\frac{m}{2\pi\hbar^2}T(\mathbf k',\mathbf k)
\qquad(\mkern-5mu\text{三维、}\mkern-5mu\text{同一质量 }m),
$$

而 $S$ 矩阵元是

$$
\langle \mathbf k'|S|\mathbf k\rangle=\delta_{\mathbf k\mathbf k'}
+2\pi i\,\delta(E_{k'}-E_k)\,T(\mathbf k',\mathbf k)
\qquad(\hbar=1\text{ 时}).
$$

对相对论性 QFT，散射振幅与 $S$ 元之间还带动量守恒 $\delta$ 与归一化因子，LSZ 约化把它们与场论的 Green 函数连接起来。

### 3. 截面与光学定理

单位时间单位立体角散射到 $d\Omega$ 的粒子数流比为

$$
\frac{d\sigma}{d\Omega}=|f(\mathbf k',\mathbf k)|^2 .
$$

总截面 $\sigma_{\rm tot}=\int d\Omega\,|f|^2$。由 $S$ 的幺正性 $S^\dagger S=1$，在能量壳上给出光学定理：

$$
\sigma_{\rm tot}=\frac{4\pi}{k}\,{\rm Im}\,f(0),\qquad k=|\mathbf k| .
$$

其物理意义：前向散射振幅的虚部由所有可能散射道“消耗”掉的入射流决定，是“可能性守恒”的体现。分波情形下 $f(0)=\frac1k\sum_l(2l+1)e^{i\delta_l}\sin\delta_l$，得

$$
\sigma_{\rm tot}=\frac{4\pi}{k^2}\sum_l(2l+1)\sin^2\delta_l,\qquad
\sigma_l=\frac{4\pi}{k^2}(2l+1)\sin^2\delta_l .
$$

因此由各分波相移可直接读出总截面；吸收（非弹性）则需用复相移或 $S_l=e^{2i\delta_l}$ 的模小于 1 表示，这时上述幺正极限要乘以 $|S_l|^2$ 再求和，而弹性部分仍有 $\sigma_{\rm el}$。光学定理同时在散射振幅解析延拓后，把前向振幅的虚部与原初通过截断定理（cutkosky）的中间态求和联系起来。

### 4. Lippmann–Schwinger 方程与 T 矩阵

由定态方程 $(E-H_0)|\psi^{(\pm)}\rangle=V|\psi^{(\pm)}\rangle$，取带出射（$+$）或入射（$-$）边界条件：

$$
|\psi^{(\pm)}\rangle=|\phi\rangle
+\frac{1}{E-H_0\pm i\epsilon}V|\psi^{(\pm)}\rangle,
$$

$|\phi\rangle$ 是 $H_0$ 的平面波本征态。坐标表象中是

$$
\psi^{(\pm)}(\mathbf r)=\phi(\mathbf r)
+\int d^3r'\,G_0^{(+)}(\mathbf r-\mathbf r')V(\mathbf r')\psi^{(\pm)}(\mathbf r'),
$$

$G_0^{(+)}$ 是出射自由 Green 函数。定义 $T$ 矩阵

$$
T=V+V\frac{1}{E-H_0+i\epsilon}T
\qquad\Longleftrightarrow\qquad
T=\frac{1}{1-VG_0^{(+)}}V,
$$

它让 $\langle\phi'|V|\psi^{(+)}\rangle=\langle\phi'|T|\phi\rangle$。一阶 Born 近似为 $T\simeq V$；二阶为 $T\simeq V+VG_0^{(+)}V$。$T$ 的极点（$E-H_0-V$ 的束缚态或共振）决定物理：

- 在 $\epsilon>0$ 的解析延拓中，束缚态对应 $T$ 在负实能量处的极点；
- 共振对应复能量极点 $E=E_R-i\Gamma/2$，其 Breit–Wigner 线形宽度 $\Gamma$ 与寿命 $\tau=\hbar/\Gamma$ 相关；
- $S_l=e^{2i\delta_l}$ 未在实轴上的零点/极点结构可分类共振与束缚态。

### 5. 一阶 Born 近似与算例

对中心势，一阶 Born 散射振幅为

$$
f_B(\mathbf k',\mathbf k)=-\frac{m}{2\pi\hbar^2}\int d^3r\,
e^{i\mathbf q\cdot\mathbf r}V(\mathbf r),\qquad
\mathbf q=\mathbf k-\mathbf k',\quad q=2k\sin\frac\theta2 .
$$

- 汤川势 $V(r)=g\,e^{-\mu r}/r$（其中 $g$ 为强度参数、$\mu$ 为质量参数，$\hbar=1$）：

$$
f_B(\theta)=-\frac{2mg}{\hbar^2(q^2+\mu^2)},\qquad
\frac{d\sigma}{d\Omega}=\frac{4m^2g^2}{\hbar^4\left(4k^2\sin^2\frac\theta2+\mu^2\right)^2}.
$$

$\mu\to0$ 回到 Rutherford 公式（$\alpha$ 与动量转移的平方反比）。这里 $g$ 的量纲与势能×长度一致，切勿与耦合常数混淆。

- 软球、方势阱：$f$ 由 $V(r)$ 的 Fourier 变换给出；$q\to0$ 的 $f$ 与总散射长度 $a$ 相关。
- Born 近似的条件：势能相对动能小，或 $k$ 足够大；对强库仑长程势，平面波/球面波的渐近形式被对数相位修正，Rutherford 用 Coulomb 势的精确解而非简单 Born 得到（二者结果形式一致，但需注意长程处理）。

### 6. 分波法与相移

取中心势，按角动量展开。径向方程在 $V=0$ 下的解是 $j_l(kr)$，加上势后渐近为

$$
u_l(r)\sim \sin\left(kr-\frac{l\pi}{2}+\delta_l\right).
$$

用 $\sin x=(\sin x-\sin\delta_l\cos x)/\cos\delta_l$ 与行波 $h_l^{(1,2)}$ 可把相移吸收到出射波的相位因子 $e^{2i\delta_l}$，于是

$$
S_l=e^{2i\delta_l},\qquad
f(\theta)=\frac1k\sum_{l=0}^\infty(2l+1)e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta),
$$

$$
\sigma_l=\frac{4\pi}{k^2}(2l+1)\sin^2\delta_l .
$$

低能时分波极限：$k\to0$，仅 $l=0$ 重要，$u_0(r)\sim r-a$，于是

$$
\delta_0\simeq-ka,\qquad
\sigma\simeq4\pi a^2 .
$$

这就是低能散射的“散射长度” $a$；当 $a\to\infty$ 时出现浅束缚态或零能共振（幺正极限），$\sigma$ 由动量尺度 $1/a$ 变为 $\sim4\pi/k^2$。有效力程展开 $k\cot\delta_0=-1/a+\frac12r_ek^2+\cdots$ 描述更广能区。高能或被势范围 $R$ 支撑的更多分波时，需要 $l\lesssim kR$ 的相移求和。

### 7. 多通道与 K 矩阵

对反应/多通道散射，$S$ 是 $n\times n$ 幺正矩阵（能量壳上各开放道），$S=1+iT$ 中 $T$ 的矩阵元描述跃迁。常把 $S$ 写成 Cayley 形式 $S=(1-iK)(1+iK)^{-1}$，其中 $K$ 是 Hermitian 的 K 矩阵，它把运动学阈值奇点分离出来。若存在无相互作用的共振、耦合道，$K$ 有极点而 $S$ 的极点对应物理共振。解析延拓中 $S(E)$ 的极点、零点决定束缚态与共振的分类；对有限程势，其阈值附近行为受动量 $k^{2l+1}$ 的离心势垒控制，这些性质归结为“S 矩阵的解析结构”，亦即 QFT 的色散关系与共轭点、Landau 奇点的雏形。

### 8. 与量子场论的联系

在相对论性场论中，LSZ 约化公式把 $n$ 粒子 $S$ 矩阵元与截腿的时间排序 Green 函数联系起来：

$$
\langle \mathbf p_1\cdots\mathbf p_n|S|\mathbf k_1\cdots\mathbf k_m\rangle
=\text{场归一化因子}\times
\left[\prod(\text{外腿逆传播子})\right]
\widetilde G^{(n+m)}(p_i,k_j).
$$

壳上的外腿 $p^2=m^2$ 处由 Källén–Lehmann 谱表示只有单粒子极点（在质量间隙存在时）。这一联系说明相互作用场论的 Feynman 图算的正是 $T$ 矩阵元、进而就是可观测截面。顶点守恒、可重整性、幺正性归结为 $S$ 的对称性和解析性质；Bethe–Salpeter 等有效方程则是把 $T$ 方程搬到相对论多体情形。

## 关键推导与直觉

### 光学定理的幺正性证明

$S^\dagger S=1$ 在能量壳上取 $\langle k|S^\dagger S|k\rangle=1$。写 $S=1+iT$：

$$
1+\langle k|iT|k\rangle-\langle k|iT^\dagger|k\rangle+\langle k|T^\dagger T|k\rangle=1.
$$

前两项给出 $-2\,{\rm Im}\,T(k,k)$（取 $\mathbf k=\mathbf k'$ 前向），最后一项插入完备的自由中间态 $\sum_{n}|n\rangle\langle n|$（能量守恒的 $\delta$ 分布按单位体积处理）：

$$
-2\,{\rm Im}\,T(k,k)+\sum_n|T(n,k)|^2=0
\quad\Rightarrow\quad
2\,{\rm Im}\,T(k,k)=\sum_{\rm 全道}|T|^2 .
$$

在三维非相对论中，$\sum|T|^2$ 乘以相空间流因子即 $\frac{k}{2\pi}$ 等，最后 $\sigma_{\rm tot}=\frac{4\pi}{k}{\rm Im}\,f(0)$。直观地说，前向振幅的虚部完全由总截面决定：散射出去的粒子数与通过前向干涉“缺失”的流守恒是一回事。若把 $T$ 近似截断到末态 $\alpha$，则有 $\sum_{\alpha}\sigma_{\alpha}$ 等式；对光学势（复势），${\rm Im}\,V<0$ 的半透明介质对应吸收，正好满足光学定理。这个陈述是“截面可以从前向振幅读出”的根据，也是色散关系和 QCD 中 $e^+e^-$ 湮灭与强子总截面的联系。

### 一阶 Born 与 Yukawa/Rutherford

中心势的一阶 Born 振幅是 $V$ 的 Fourier 变换。对 $V=g\,e^{-\mu r}/r$：

$$
\int d^3r\,\frac{e^{-\mu r}}{r}e^{i\mathbf q\cdot\mathbf r}
=\frac{4\pi}{q^2+\mu^2},
$$

故 $f_B=-2mg/[\hbar^2(q^2+\mu^2)]$。当 $\mu\to0$ 且 $g=Z_1Z_2e^2/(4\pi\varepsilon_0)$，$f_B=-2mZ_1Z_2e^2/(\hbar^2q^2)$，$d\sigma/d\Omega=|f|^2=\frac{(Z_1Z_2)^2e^4}{(4\pi\varepsilon_0)^2(2E)^2\sin^4(\theta/2)}$，与 Rutherford 公式一致（用 $E=\hbar^2k^2/2m$ 与 $q=2k\sin\theta/2$）。推导的关键是三维 Fourier 变换与 $q=2k\sin(\theta/2)$ 的几何关系；若 $\mu\neq0$，前向 $\theta\to0$ 不再发散，总截面有限。

### 相移与 S 矩阵的关系

自由径向波 $j_l(kr)$ 渐近为 $\sin(kr-l\pi/2)/(kr)$。加势后只有相位变化（概率守恒，无吸收时模不变）：$\sin(kr-l\pi/2+\delta_l)$。把出射波写成 $h_l^{(1)}$ 与 $h_l^{(2)}$ 的组合：$\sin x=\frac{e^{ix}-e^{-ix}}{2i}$，得出射球面波系数为 $e^{2i\delta_l}/2i$，所以 $S_l=e^{2i\delta_l}$。在无相互作用时 $\delta_l=0$，$S_l=1$；若势有吸收，径向流不守恒，$S_l$ 的模小于 1，此时需用复相移或非厄米有效势。分波振幅 $f_l$ 与 $S_l$ 的对应为 $f_l=(S_l-1)/(2ik)$，这正是前面 $f$ 式里的 $e^{i\delta}\sin\delta/k$。

## 常见误区

- 误区：$S$ 矩阵元就是散射振幅。 → 正解：$S=1+iT$，含恒等（未散射）部分和能量守恒 $\delta$；散射振幅由 $T$（经动力学归一化因子）给出，对前向需扣除 $\delta$ 项后再取虚部才是光学定理。
- 误区：$\sigma_{\rm tot}=|f(0)|^2$。 → 正解：$\sigma_{\rm tot}={\rm Im}\,f(0)\cdot4\pi/k$（与 $T$ 的归一化有关），不是前向振幅模平方；$|f(0)|^2$ 只是前向微分散射截面。
- 误区：Born 近似只是取 $T\simeq V$，对任意能量都可靠。 → 正解：一阶 Born 只在势弱或动能大时成立；对共振、强耦合、阈能附近会失效。高阶 $T$ 方程或分波法才能处理。
- 误区：相移 $\delta_l$ 一定是实数。 → 正解：弹性散射无吸收时 $\delta_l$ 为实数（$S_l$ 在单位圆上）；非弹性开放道时用复相移或 $|S_l|<1$，代表部分流进入其他道。
- 误区：散射长度的符号无关紧要。 → 正解：$a$ 的符号区分净排斥（$a>0$）与净吸引（$a<0$）的低能行为（对零程赝势模型），并且 $a\to\infty$ 对应近阈束缚/零能共振，决定低能截面 $\sigma\to4\pi a^2$ 的行为。
- 误区：$S$ 矩阵的极点都是物理共振态。 → 正解：需看解析延拓的黎曼面与极点位置；负实轴的极点是束缚态，第二黎曼面的复极点是共振，非物理面极点/零点还可能只是运动学或势的单路性质。

## 自查问题

1. 定义 Møller 波算符与 S 矩阵，说明为何 $S$ 是幺正的（在连续谱上），并与 LSZ 约化有何间接联系。
2. 写出 Lippmann–Schwinger 方程与 T 矩阵方程；一阶 Born 近似在何时可用？
3. 推导三维中心势的一阶 Born 振幅，并验证 Yukawa 势在 $\mu\to0$ 时给出 Rutherford 截面。
4. 由幺正性与光学定理的启示，说明分波振幅、相移与各分波总截面的关系。
5. 说明束缚态、共振与散射长度在 $S$ 矩阵/T 矩阵解析结构中的位置，并各举一个势能模型例子。

（答案与解析见对应习题：`physics/advanced-quantum-mechanics/scattering-theory#1` 等。）
