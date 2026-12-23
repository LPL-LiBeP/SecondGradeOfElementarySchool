---
id: mech/heat-transfer/steady-conduction
title: 稳态导热与肋片
subject: mech
course: 传热学
courseSlug: heat-transfer
order: 2
difficulty: 3
prerequisites: [mech/heat-transfer/heat-conduction]
related: []
tags: [一维导热, 热阻, 肋片效率, 接触热阻, 临界绝热层]
---

# 稳态导热与肋片

## 定位

稳态导热是在温度不随时间变化的前提下求解导热微分方程，工程上用热阻网络把复杂结构化为串联、并联热阻。本节点处理平壁、圆筒壁、球壁、接触热阻和肋片，是绝热设计、换热器热阻分析与设备散热设计的基础。

## 知识清单

- 一维稳态无内热源导热的通解与通量守恒
- 平壁（单层、多层）、对流边界与总传热系数
- 接触热阻的成因、影响与减小措施
- 圆筒壁与球壁导热；临界绝热层半径
- 有均匀内热源的一维稳态导热
- 通过等截面直肋的导热：肋片方程、温度分布、散热量
- 肋片效率、肋片有效度与肋化设计原则
- 变导热系数的稳态处理（Kirchhoff 变量）

## 核心内容

### 一维稳态导热与热阻网络

无内热源、常物性、一维稳态时导热微分方程退化为 $\mathrm d^2T/\mathrm dx^2=0$，温度沿 $x$ 线性分布，热流密度 $q''=\lambda(T_1-T_2)/\delta$ 为常数。对面积 $A$、厚度 $\delta$ 的平壁，$Q=\Delta T/R$，导热热阻

$$R_{\mathrm{cond}}=\frac{\delta}{\lambda A}.$$

壁面与流体间的对流热阻 $R_{\mathrm{conv}}=1/(hA)$。若平壁左侧流体 $T_{f1}$、右侧 $T_{f2}$，通过平壁的总热流为 $Q=(T_{f1}-T_{f2})/(R_{\mathrm{conv,1}}+R_{\mathrm{cond}}+R_{\mathrm{conv,2}})$。多层平壁无接触热阻时，各层串联：

$$Q=\frac{T_1-T_{n+1}}{\sum_{i=1}^{n}\delta_i/(\lambda_iA)}.$$

$Q$ 相同时各层温差 $\Delta T_i=Q\delta_i/(\lambda_iA)$，温度分布为分段直线，斜率与 $\lambda_i$ 成反比。总传热系数 $K$ 定义为 $Q=KA\Delta T$，对平壁有

$$\frac1K=\frac1{h_1}+\sum_i\frac{\delta_i}{\lambda_i}+\frac1{h_2},$$

这里所有面积相同；圆筒壁两侧面积不同时，必须指明 $K$ 以哪一侧面积为基准，不能把 $1/h$ 直接相加。

**接触热阻**：实际固体表面在微观上粗糙，只能部分点接触，缝隙中充满空气或其他介质，形成附加热阻。穿过界面的热流不变，但界面两侧出现温度跳跃 $\Delta T_c=q''R_c''$（$R_c''$ 单位 $\mathrm{m^2\cdot K/W}$），总热阻中应加 $R_c''/A$。接触热阻随表面粗糙度增大、接触压力减小、间隙介质导热差而增大，氧化物也会增加热阻。减小措施：提高加工精度、增大压紧力、填充导热硅脂、软金属箔或相变导热垫、清除氧化物。粗糙的金属接触面对热流的影响可能远超直觉，在电子器件散热和复合材料界面中尤其重要。

### 圆筒壁、球壁与临界绝热层

圆筒壁内温度沿径向变化，稳态时通过每一薄层的总热流量 $Q$ 相同。由傅里叶定律 $Q=-\lambda(2\pi rL)\,\mathrm dT/\mathrm dr$，分离变量积分：

$$Q=\frac{2\pi\lambda L(T_1-T_2)}{\ln(r_2/r_1)},\qquad R_{\mathrm{cyl}}=\frac{\ln(r_2/r_1)}{2\pi\lambda L}.$$

温度分布是对数曲线 $T(r)=T_1-\frac{Q}{2\pi\lambda L}\ln(r/r_1)$，因为沿径向热流通过的面积 $2\pi rL$ 不断增大。当壁厚远小于半径，$\ln(r_2/r_1)\approx(r_2-r_1)/r_1$，$R_{\mathrm{cyl}}\approx\delta/(\lambda 2\pi r_1L)$，退化为平壁公式。球壁类似，$R_{\mathrm{sph}}=(1/r_1-1/r_2)/(4\pi\lambda)$。

**临界绝热层半径**：在半径为 $r_1$、表面温度为 $T_1$ 的圆管外加深为 $r_2$、导热系数为 $\lambda$ 的绝热层，外侧与 $T_\infty$、$h$ 对流。单位长度热阻

$$R'=\frac{\ln(r_2/r_1)}{2\pi\lambda}+\frac{1}{2\pi r_2 h}.$$

对 $r_2$ 求导并令其为零得 $r_2=\lambda/h$，此时热阻最小、热损失最大，称临界绝热半径 $r_c$。二阶导数在 $r_c$ 处为正（热阻取极小），所以它不是“热阻最大”的半径。当 $r_2<r_c$ 时，增加绝热层使外表面积带来的对流热阻下降超过导热热阻的增加，热损失反而增大；越过 $r_c$ 后热损失才下降。因此细管道（$r_1<r_c$）加保温时，必须加到足够厚、使外半径明显超过 $r_c$，才能比不保温时更隔热；小直径导线、细管束则可能希望利用这一效应强化散热（例如电机绕组、电缆的绝缘层设计与允许温升有关）。球壁的临界半径为 $r_c=2\lambda/h$。

### 有均匀内热源的一维稳态导热

若平壁内有均匀内热源 $\Phi$，常物性一维稳态方程为 $\mathrm d^2T/\mathrm dx^2+\Phi/\lambda=0$，积分得抛物线温度分布。对厚度 $2\delta$ 的无限大平板，两侧对流对称，取中心为 $x=0$：$T(x)-T_w=\frac{\Phi}{2\lambda}(\delta^2-x^2)$。中心与壁面温差 $\Phi\delta^2/(2\lambda)$，壁面与流体温差 $\Phi\delta/h$；最大温度在中心，边界处向外散热。对半径 $R$ 的无限长圆柱：$T_{\max}-T_w=\Phi R^2/(4\lambda)$，壁面与流体温差 $\Phi R/(2h)$。这里 $\Phi$ 是单位体积热源，若来源是单位长度/单位质量的能量率要先换算，不能把总功率直接代成 $\Phi$。

### 等截面直肋的导热

肋片（fin）通过扩展表面积强化对流换热，典型如散热器、热管、电子芯片散热片。考虑一根等截面直肋：横截面积 $A_c$、周长 $P$、长 $L$、导热系数 $\lambda$，基部温度 $T_b$，环境 $T_\infty$，表面传热系数 $h$ 均匀，忽略辐射和肋端面积，肋内一维导热。取微元 $\mathrm dx$，能量平衡：

$$-\lambda A_c\frac{\mathrm d^2T}{\mathrm dx^2}+hP(T-T_\infty)=0
\quad\Longrightarrow\quad
\frac{\mathrm d^2\theta}{\mathrm dx^2}-m^2\theta=0,$$

其中 $\theta=T-T_\infty$，$m=\sqrt{hP/(\lambda A_c)}$，量纲 $\mathrm{m^{-1}}$。通解 $\theta=C_1\mathrm e^{mx}+C_2\mathrm e^{-mx}$。边界条件为基部 $\theta(0)=\theta_b=T_b-T_\infty$，以及肋端条件：

- **无限长肋**：$\theta\to0$（$x\to\infty$），得 $\theta=\theta_b\mathrm e^{-mx}$，$Q_f=\sqrt{hP\lambda A_c}\,\theta_b$。
- **肋端绝热**：$\mathrm d\theta/\mathrm dx|_{x=L}=0$，得 $\theta=\theta_b\frac{\cosh[m(L-x)]}{\cosh(mL)}$，$Q_f=\sqrt{hP\lambda A_c}\,\theta_b\tanh(mL)$。
- **肋端对流**：$-\lambda\,\mathrm d\theta/\mathrm dx|_{L}=h\theta(L)$，得 $Q_f=\sqrt{hP\lambda A_c}\,\theta_b\dfrac{\sinh(mL)+(h/m\lambda)\cosh(mL)}{\cosh(mL)+(h/m\lambda)\sinh(mL)}$。

工程上常把肋端对流用“等效长度” $L_c=L+A_c/P$ 代替 $L$，再按端部绝热处理，精度足够。可见 $mL$ 是决定肋片行为的关键无量纲量：$mL$ 大表示沿肋长导热相对表面换热弱，温度沿程迅速衰减，肋端几乎不起作用；$mL$ 小则整个肋片温度接近基部，材料利用充分。

### 肋片效率与有效度

**肋片效率**定义为实际散热量与“整个肋片表面都处于基部温度”时的最大可能散热量之比：

$$\eta_f=\frac{Q_f}{hA_f\theta_b},$$

其中 $A_f$ 是肋片总表面积。对端部绝热、忽略端面积的等截面直肋，$Q_f=\sqrt{hP\lambda A_c}\theta_b\tanh(mL)$、$A_f=PL$，所以

$$\eta_f=\frac{\tanh(mL)}{mL}.$$

无限长肋时 $\eta_f=1/(mL)$。矩形截面直肋（宽 $w$、厚 $t$、$w\gg t$）可取 $P\approx2w$、$A_c=wt$，于是 $m\approx\sqrt{2h/(\lambda t)}$。$\eta_f$ 总是小于 $1$；$mL$ 越大，效率越低。

**肋片有效度**（enhancement/effectiveness）定义为加肋后散热量与未加肋时基部同面积散热量之比：

$$\varepsilon_f=\frac{Q_f}{hA_b\theta_b},\qquad
\varepsilon_f(\text{无限长})=\sqrt{\frac{\lambda P}{hA_c}}.$$

$\varepsilon_f$ 可以大于 $1$，工程上通常要求 $\varepsilon_f\gtrsim2$ 才认为加肋有意义。由表达式可见，肋片适合 $h$ 小（气体侧）、$\lambda$ 大、$P/A_c$ 大（薄而多褶）的场合；在液体金属或高 $h$ 的相变侧，加肋收益有限，而且会增大体积与成本。实际肋片表面温度并不均匀，整体换热应写

$$Q=\eta_o hA_t\theta_b,\qquad
\eta_o=1-\frac{A_f}{A_t}(1-\eta_f),$$

其中 $A_t$ 为包括基部在内的总表面积，$\eta_o$ 为整体表面效率；肋片热阻为 $1/(\eta_o hA_t)$。若基面本身也布肋，热阻网络是“基面导热/对流热阻”与“肋片热阻”的并联。

### 变导热系数

稳态一维无内热源时 $\mathrm d[\lambda(T)\,\mathrm dT/\mathrm dx]/\mathrm dx=0$，故 $\lambda(T)\,\mathrm dT/\mathrm dx$ 为常数，即热流密度沿程不变。积分得

$$q''=\frac1\delta\int_{T_2}^{T_1}\lambda(T)\,\mathrm dT.$$

令 $u=\int\lambda\,\mathrm dT$，稳态方程变为 $\mathrm d^2u/\mathrm dx^2=0$，$u$ 线性分布；这一变换称为 Kirchhoff 变换。对 $\lambda=\lambda_0(1+bT)$，$q''$ 等价于采用算术平均温度处 $\lambda$ 的结果，这解释了工程上“用平均温度查物性”对线性变物性平壁是精确的。稳态没有时间项，所以 $\rho c$ 不出现；变物性只影响 $\lambda$ 的积分。

## 关键推导与直觉

1. **圆筒壁热阻来自面积随半径增大。** $Q$ 沿半径恒定而导热面积 $2\pi rL$ 变大，因此温度梯度必须变小，温度呈对数而不是线性。积分 $Q\int_{r_1}^{r_2}\mathrm dr/r=-2\pi\lambda L\int_{T_1}^{T_2}\mathrm dT$ 直接得到 $Q=2\pi\lambda L(T_1-T_2)/\ln(r_2/r_1)$。薄壁时用 $\ln(1+x)\approx x$ 验证其退化为平壁结果。
2. **临界绝热半径是两种热阻的竞争。** 增加绝热层时，导热路径变长，导热热阻按 $\ln(r_2/r_1)$ 增大；但外表面积 $2\pi r_2L$ 增大，对流热阻 $1/(2\pi r_2hL)$ 减小。两者竞争下总热阻在 $r_2=\lambda/h$ 处最小，即散热最大；这是“临界”而非“最佳绝热”。细管保温要先跨过这个热损失峰值，工程上常据此规定最小保温厚度。
3. **肋片方程的物理意义是“沿程导热”与“侧面对流漏热”的竞争。** $m^2=hP/(\lambda A_c)$ 是单位长度表面换热能力与单位长度导热导通能力的比，$1/m$ 是热量沿肋片传播的特征长度。若 $L\ll1/m$（$mL\ll1$），温度沿肋片变化很小，效率高但肋片大半面积没有充分“温差驱动”，有效度不一定高；若 $L\gg1/m$，肋端几乎不参与换热，继续加长收益趋于零。最优长度取决于材料成本与接触热阻，而非单纯越长越好。

## 常见误区

- **误区：多层平壁的总热阻只要把各层 $\delta/(\lambda A)$ 相加，接触面温度连续。** → 正解：实际界面存在接触热阻，温度会在界面跳跃；总热阻还应加 $R_c''/A$，且跳跃方向由热流方向决定。
- **误区：圆筒壁也可以用 $\delta/(\lambda A)$ 并把 $A$ 取内外面积的平均值。** → 正解：正确形式是 $\ln(r_2/r_1)/(2\pi\lambda L)$；平均面积近似只在薄壁（$\delta\ll r$）时可用，且并非精确。
- **误区：临界绝热半径是使热损失最小的半径。** → 正解：它使总热阻最小、热损失最大；当 $r<r_c$ 时加保温会先增加热损失，必须加厚至超过 $r_c$ 才能真正保温。
- **误区：肋片效率就是加肋后的散热增强倍数。** → 正解：效率 $\eta_f\le1$，衡量肋片表面温度是否接近基部；有效度 $\varepsilon_f$ 才衡量相对无肋的增强，可大于 $1$，两者定义的分母不同。
- **误区：加了肋片就一定强化传热。** → 正解：肋片适用于 $h$ 小、$\lambda$ 大的侧；若 $h$ 很大或肋片过厚过短，肋片效率低、有效度不足，还可能因接触热阻和压降得不偿失。

## 自查问题

1. 双层平壁存在接触热阻时，温度分布如何画？总热阻如何表示？（见 steady-conduction#1）
2. 圆筒壁热阻为何是对数形式？薄壁近似在什么条件下成立？（见 steady-conduction#2）
3. 临界绝热半径的物理意义是什么？对细管道保温厚度有什么启示？（见 steady-conduction#3）
4. 肋片效率与肋片有效度有何区别？在什么条件下加肋片才合理？（见 steady-conduction#4）
5. 等截面直肋在绝热端条件下如何求解温度分布与散热量？$mL$ 的物理意义是什么？（见 steady-conduction#5）
