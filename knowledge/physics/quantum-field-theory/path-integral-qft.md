---
id: physics/quantum-field-theory/path-integral-qft
title: 路径积分与生成泛函
subject: physics
course: 量子场论
courseSlug: quantum-field-theory
order: 3
difficulty: 5
prerequisites: [physics/quantum-field-theory/free-fields]
related: []
tags: [路径积分, 生成泛函, Wick定理, 连通图]
---

# 路径积分与生成泛函

## 定位

量子场论的路径积分把场的全部构型按 $e^{iS/\hbar}$ 加权求和，源 $J$ 的泛函导数直接生成 Green 函数；$Z[J]$ 取对数给出连通图，Legendre 变换给出 1PI 有效作用量 $\Gamma[\phi]$。这套语言使对称性、反常、有效场论与非微扰方法（格点、瞬子）统一，且比正则量子化更便于处理规范场与费米子。它是上一节 Feynman 规则的“母机”，也是后文 QED、重整化的计算框架。

## 知识清单

- 场论路径积分的定义与欧氏转动
- 生成泛函 $Z[J]$ 与相关函数（Schwinger 函数）
- $W[J]=-i\ln Z[J]$、连通图与集团展开
- 两点函数、Feynman 传播子、真空泡消除
- 源 $J$ 的引入、微分算符与 Green 函数方程
- 相互作用场论的分母 $Z[0]$ 与连通图
- 有效作用量 $\Gamma[\phi]$（Legendre 变换）、1PI 图与经典场
- Wick 转动、有限温度场论
- 高斯积分、微扰展开、$\hbar$ 展开
- Grassmann 变量与费米场路径积分；规范场路径积分与 Faddeev–Popov 预告

## 核心内容

### 1. 场论路径积分与欧氏时间

把正则量子化的薛定谔演化在坐标表象中展开成时间切片，取场构型的主函数 $\phi(\mathbf x,t)$ 为积分变量，得到

$$
Z[J]=\int\mathcal D\phi\,\exp\left\{i\int d^4x\left[\mathcal L(\phi,\partial\phi)+J(x)\phi(x)\right]\right\}.
$$

（$\hbar=1$；费米场时 $\phi$ 为反交换的 Grassmann 变量，见后。）其中 $J(x)$ 是外源，提供对关联函数的生成；$\mathcal D\phi$ 是场构型空间上的泛函“测度”，须通过正则化（时间切片或格点）定义。实标量场的 $\mathcal L=\frac12\partial_\mu\phi\partial^\mu\phi-\frac12m^2\phi^2-V_{\rm int}$。把时间作 Wick 转动 $t=-i\tau$：

$$
S_E=\int d^4x_E\left[\frac12(\partial_E\phi)^2+\frac12m^2\phi^2+V_{\rm int}\right],
\qquad
Z_E=\int\mathcal D\phi\,e^{-S_E},
$$

$e^{-S_E}$ 正定（对实作用量），是统计力学 Boltzmann 权重的场论版本。欧氏理论中的关联函数即统计关联：$\langle\phi(x)\phi(y)\rangle$ 是两点的连通两部分，传播子为三维动量积分并衰减如 Yukawa。解析延拓回 Minkowski 给散射振幅；在阈值与极点处需注意 $i\epsilon$ 的符号与黎曼面。Wick 转动还使路径积分收敛，成为格点场论与数值蒙特卡洛的基础。

### 2. 生成泛函与 Schwinger 函数

定义

$$
Z[J]=\langle0|T\exp\left(i\int d^4x\,J(x)\hat\phi(x)\right)|0\rangle
=\int\mathcal D\phi\,e^{iS[\phi]+i\int J\phi},
$$

对无相互作用真空的归一化为 $Z[0]=1$（通常会差一个相位/真空泡因子）。对 $J$ 求泛函导数：

$$
\langle0|T\hat\phi(x_1)\cdots\hat\phi(x_n)|0\rangle
=\frac{1}{Z[0]}(-i)^n\frac{\delta^nZ[J]}{\delta J(x_1)\cdots\delta J(x_n)}\Bigg|_{J=0}.
$$

这些时间排序的真空期望称为 Schwinger 函数。对实标量场，奇数阶为零（$\phi\to-\phi$ 对称忽略）；偶数阶由 Wick 收缩。例如四点函数为三项传播子之积的和（见自由场一节）。对费米场，生成源是反对易的 Grassmann 数，导数次序给出费米子符号。

### 3. 自由场的高斯积分与 Feynman 传播子

自由 $\phi$ 理论的作用量是二次型，路径积分是高斯泛函积分。定义未变分的自由传播子 $\Delta_F$（满足 $(\Box+m^2)\Delta_F=-\delta$ 型方程；这里定义符号不唯一，取其 Fourier 变换为 $i/(p^2-m^2+i\epsilon)$ 的约定）。完成配方或解线性方程：

$$
Z_0[J]=\exp\left[-\frac12\int d^4x\,d^4y\,J(x)\,D_F(x-y)\,J(y)\right],
\qquad
D_F(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip(x-y)}.
$$

于是

$$
\frac{\delta^2Z_0}{\delta J(x)\delta J(y)}\Big|_{0}=iD_F(x-y),
\qquad
\langle0|T\phi(x)\phi(y)|0\rangle=D_F(x-y),
$$

与正则量子化一致（因子约定中 $iD_F$ 或 $D_F$ 要按定义核对）。更一般地，作用量中的二次算符 $K$（例如 $-\Box-m^2$）给出 $Z_0[J]\propto(\det K)^{-1/2}e^{-\frac12J K^{-1}J}$；$\det K$ 的贡献在归一化 $Z[0]$ 中消掉。

相互作用由 $\exp[i\int\mathcal L_{\rm int}(\phi)]$ 在 $\mathcal D\phi$ 积分里加上；把 $\phi\to-i\delta/\delta J$ 可得微扰展开的费曼图，也可以直接对自由关联函数按 Wick 定理展开。这个等价性是 Feynman 规则的路径积分推导：$\phi^4$ 的顶点就是 $-i\lambda$ 乘 4 条收缩，系数 $1/4!$ 与收缩配对数相乘后给出正确的对称因子。

### 4. 连通图、集团展开与真空泡

定义一个类：$Z[J]$ 是所有（含不连通与单点真空泡）真空图之和；其对数 $W[J]=-i\ln Z[J]$（或 $iW=\ln Z$）只含连通图。原因是把 $Z[J]$ 按源 $J$ 的幂展开后，不相连的图因子化；对数把所有“团块”连接起来，与统计力学中 $F=-k_BT\ln Z$ 是连通集团和的母函数完全同理。具体地

$$
Z[J]=\exp(iW[J]),\qquad
W[J]=\sum_{n\ge1}\frac{i^{n-1}}{n!}\int d^4x_1\cdots d^4x_n
J(x_1)\cdots J(x_n)\langle0|T\phi(x_1)\cdots\phi(x_n)|0\rangle_{\rm conn}.
$$

两点连通函数就是传播子（减去可能有的真空期望位移）。四点连通函数是四点完整收缩去掉两两不连通组合后的部分；若先以 $Z[0]$ 归一化，还可消去真空泡（vacuum bubbles）：$\langle\cdots\rangle=Z^{-1}Z_{\text{去掉泡}}$。在 Feynman 图语言，任何不连通图由一个连通图乘若干真空泡组成，真空泡整体给出 $e^{iW_0}$ 的相因子，在计算截面（取比值）时消去。

### 5. 有效作用量 $\Gamma[\phi]$ 与 1PI 图

Legendre 变换：先定义经典场（背景场）

$$
\phi_c(x)=\frac{\delta W[J]}{\delta J(x)}=\langle0|\hat\phi(x)|0\rangle_J
$$

（在 $J\ne0$ 的、带源的真实基态中取期望）。若 $J$ 对 $\phi_c$ 的映射可逆，则

$$
\Gamma[\phi_c]=W[J]-\int d^4x\,J(x)\phi_c(x)\Bigg|_{\phi_c=\delta W/\delta J},
\qquad
\frac{\delta\Gamma}{\delta\phi_c(x)}=-J(x).
$$

在微扰论中，$\Gamma$ 的两点函数给出 1PI 自能 $\Pi$：$\Gamma^{(2)}(p)=p^2-m^2-\Pi(p^2)$（$i\epsilon$ 按约定），而全传播子的逆为同一个量，$D_{\rm full}=i/\Gamma^{(2)}$；$\Gamma$ 的更高阶顶点是所有单粒子不可约（1PI）顶点之和。不含圈的 $\Gamma$ 就是经典作用量，加圈后成为包含量子修正的有效作用量；它给出量子修正后的运动方程（有效势、对称性破缺的真空）。Legendre 变换的二次导数与 $W$ 的二次导数互逆：$(\Gamma^{(2)})(W^{(2)})=1$，所以 $\Gamma$ 描述的是不可约顶点而不是传播子。这一“有效作用量/1PI”语言也是重整化群方程（$\Gamma$ 的跑动）与有效场论匹配的载体。$J$ 是源，移除源后 $\phi_c$ 成为物理经典背景。注意路径积分中的 $Z[0]$ 归一化因子在 $\Gamma$ 中影响常数项（真空能密度）；物理跃迁振幅对绝对真空能密度不敏感。

### 6. 费米子与 Grassmann 变量

费米场路径积分使用反交换的 Grassmann 变量 $\theta_i$（$\{\theta_i,\theta_j\}=0$）。基本积分规则（Berezin）

$$
\int d\theta=0,\quad \int d\theta\,\theta=1,\quad
\int d\theta^*d\theta\,e^{-\theta^*M\theta}=\det M .
$$

最后一个规则解释了费米圈：$\det(i\not\!D-m)$ 的行列式来自对反对易变量的高斯积分；对 Dirac 场

$$
Z[\bar\eta,\eta]=\int\mathcal D\bar\psi\mathcal D\psi\,
\exp\left[i\int(\bar\psi(i\not\!D-m)\psi+\bar\eta\psi+\bar\psi\eta)\right]
=\det(i\not\!D-m)\exp\left[-i\int\bar\eta S_F\eta\right],
$$

连通图含一个费米子环的负号（来自 Grassmann 闭合链的交换），正是费曼规则中每条闭合费米子环的 $-1$。相互作用项对 Grassmann 变量也是局域的。若路径积分包含规范场，需对规范等价类作 Faddeev–Popov 处理并加入鬼场，这将在非阿贝尔规范场节点展开。

### 7. 有限温度与实时形式

对有限温度 $T=\beta^{-1}$，欧氏时间方向的场满足周期（玻色）或反周期（费米）条件，时间紧化在圆 $S^1$ 上：$\phi(\tau,\mathbf x)=\phi(\tau+\beta,\mathbf x)$ 对玻色场，$\psi(\tau+\beta)=-\psi(\tau)$ 对费米场。配分函数 $Z=\int_{S^1\times\mathbb R^3}\mathcal D\phi\,e^{-S_E}$，虚时间圆周长 $\beta$，其傅里叶频率为 Matsubara 频率：玻色 $\omega_n=2\pi nT$，费米 $\omega_n=(2n+1)\pi T$。热真空由虚时间方向周期识别自动描述，热关联由 $n\to0$ 的松原求和或解析延拓 $i\omega_n\to\omega+i0$ 得到。非平衡实时动力学需在闭合时间轮廓（或 Schwinger–Keldysh 轮廓）上积分，不是简单的 Wick 转动；欧氏松原结果在解析延拓具有极点结构，不能直接代换。

## 关键推导与直觉

### 高斯积分与传播子的产生

从 $Z_0[J]=\int\mathcal D\phi\,e^{i\int(\frac12\phi K\phi+J\phi)}$ 出发（$K$ 是二次微分算符，$\frac12\phi K\phi$ 含必要边界项）。在有限维先做积分：

$$
\int d^nx\,e^{i(\frac12x^TAx+J^Tx)}
=(2\pi)^{n/2}(\det(-iA))^{-1/2}
e^{-\frac{i}{2}J^TA^{-1}J}
$$

（约定 $A$ 负定或带 $i\epsilon$ 使积分收敛）。把 $A$ 换为 $K$，$A^{-1}$ 换为 $K^{-1}$，即得 $Z_0[J]\propto e^{-\frac i2\int J K^{-1}J}$。若 $K=\Box+m^2$，则 $-K^{-1}$ 的 Fourier 表示为 $i/(p^2-m^2+i\epsilon)$，于是得上面的 $D_F$。在 $J$ 展开中每一项都是 $J D_F J$ 的配对，Wick 定理的图表示天然出现。$i\epsilon$ 由欧氏转动/真空选择决定：Feynman 边界条件 $e^{-i\omega t}$ 正频选取对应于极点移动 $m^2\to m^2-i\epsilon$。这个推导同时给出发散与重整化的来源：$\det K$ 或圈积分紫外发散，需要正规化。

### 为什么 $\ln Z$ 是连通图之和

设源只取 $J_1,J_2$ 两点非零（或形式地引入 $\hbar$ 计数）。把 $Z$ 写成 $1+\sum$（连通图乘积）的形式。两张图不相连时没有共享顶点，其组合数因子化为两图的组合数之积；所以 $Z$ 是连通图量的指数（这是组合数学中“指数公式”：标号对象集合被分解成连通分量）。取对数即取指数：$\ln Z=$ 连通图之和，真空泡整体在 $Z[0]$ 的归一化中除去。这个结果在统计力学是 Mayer 集团展开、在量子场论是连通 Green 函数；它是 S 矩阵满足集团分解性质（cluster decomposition）的来源，即因果分离的散射过程独立地发生。

### 有效作用量为什么生成 1PI 顶点

对二次泛函，$W[J]=\frac i2 J D J$（连通两点）。Legendre 变换：

$$
\phi=DJ\ \Rightarrow\ J=D^{-1}\phi,\qquad
\Gamma[\phi]=\frac i2\phi D^{-1}\phi .
$$

所以 $\Gamma$ 的二阶变分是 $iD^{-1}$，是逆传播子；加入相互作用后，$\Gamma^{(2)}$ 包含所有单粒子不可约自能插入（不可约 = 不能用切断一条内线分成两块），这正是 Ward 等关系的出发点。更高阶 $\Gamma^{(n)}$ 是单粒子不可约顶点之和。这个性质使 $\Gamma$ 成为“量子的经典作用量”：在壳附近、以背景场为变量，它直接给出有效势与相变；重整化群方程按 $k$ 标度跑动 $\Gamma_k$，是有效平均作用量方法的核心。

### 为什么需要 $Z[0]$ 归一化、真空泡为何消去

$S$ 矩阵元是通过对比有外粒子插入的关联函数与真空（无粒子）来的；任何图中不与外粒子相连的真空泡都会给出公共的 $Z[0]$ 相位/因子。跃迁概率是 $|\langle f|S|i\rangle|^2$ 或者归一化的截面，公共因子会消掉；因此物理上使用 $Z[J]/Z[0]$ 的导数，或者在 $W$ 中去除真空能常数项。注意绝对真空能量密度在引力中是物理的（宇宙学常数问题），但在平坦时空粒子物理的散射截面中可减除；这一区分与“vacuum energy count”误区相连。

## 常见误区

- 误区：$Z[0]$ 必须等于 1，不必讨论。 → 正解：路径积分给出相位/归一化因子（真空泡）；物理振幅用 $Z[J]/Z[0]$ 或去掉真空泡，重力中绝对真空能才物理。
- 误区：$Z[J]$ 生成的是连通图，$W[J]$ 生成所有图。 → 正解：$Z$ 含所有图（包括真空泡），$W=-i\ln Z$ 才是连通图之和，$\Gamma$ 生成 1PI 图。
- 误区：$\Gamma[\phi]$ 就是经典拉氏量。 → 正解：它是量子有效作用量，含所有 1PI 圈修正；树级近似下才回到经典作用量，量子修正会改变有效势与耦合。
- 误区：费米子也可以用普通数对路径积分做高斯积分。 → 正解：费米子需 Grassmann 变量；高斯积分给出行列式而非逆行列式的平方根（或按约定），费米子环带负号，Pauli 原理由此体现。
- 误区：欧氏路径积分只是数学技巧，与实时物理无关。 → 正解：Wick 转动把真空关联函数解析延拓到实时；有限温度热效应由虚时间周期给出，非平衡则需要 Keldysh 等更一般的轮廓。
- 误区：只要把 $S$ 换成欧氏作用量即可处理任何问题。 → 正解：解析延拓的收敛性与边界条件必须处理（$i\epsilon$、黎曼面、松原求和）；非微扰与瞬子需 $e^{-S_E}$ 的鞍点，且虚时解与实时动力学之间有严格对应关系。
- 误区：$\phi_c$ 是量子场算符的期望。 → 正解：源存在时定义的 $\phi_c=\delta W/\delta J$ 是经典背景/平均场；$J=0$ 时才等于真空期望 $\langle\phi\rangle$。Legendre 变换以 $\phi_c$ 为自变量。

## 自查问题

1. 写出 $Z[J]$ 与 Schwinger 函数的关系；为什么自由标量场的奇数点函数为零？
2. 由高斯泛函积分推出 $Z_0[J]$ 与 $D_F$，说明 $i\epsilon$ 如何进入传播子。
3. 证明（或说明）$W=-i\ln Z$ 只含连通图；为什么计算截面时可以去掉真空泡？
4. 用 Legendre 变换定义 $\Gamma[\phi_c]$，说明 $\Gamma^{(2)}$ 与全传播子、1PI 自能的关系。
5. 费米场的路径积分为何要 Grassmann 变量？闭合费米子环的符号与行列式从哪里来？

（答案与解析见对应习题：`physics/quantum-field-theory/path-integral-qft#1` 等。）
