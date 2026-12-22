---
id: physics/quantum-optics/coherent-states
title: 相干态与压缩态
subject: physics
course: 量子光学
courseSlug: quantum-optics
order: 2
difficulty: 4
prerequisites: [physics/quantum-optics/quantized-field]
related: []
tags: [相干态, 压缩态, 不确定关系, 光子统计]
---

# 相干态与压缩态

## 定位

光子数态能量确定而相位完全不确定；理想的单模激光却有稳定的振幅和相位。相干态是“最接近经典场”的量子态，压缩态则把两个正交分量的真空噪声重新分配，从而在某一分量上低于标准量子极限。二者都属于高斯态，但一个使噪声对称且为泊松统计，另一个在压缩分量上低于真空而共轭分量增大。本节点建立它们的变换、统计和实验判据，为腔 QED、干涉测量与开放系统做准备。

## 知识清单

- 位移算符与相干态的定义、振幅本征方程
- Fock 展开、泊松光子数分布、平均场与相位
- 正交分量、不确定性关系及真空极限
- 相干态的非正交性与过完备性；P 表示
- 压缩算符、压缩真空、正交压缩态
- 压缩态的方差、平均光子数、光子对关联
- 无损衰减对相干态与压缩态的不同影响

## 核心内容

### 1. 位移与相干态

对单模定义位移算符

$$
D(\alpha)=\exp(\alpha a^\dagger-\alpha^*a)
=\exp\left(-\frac{|\alpha|^2}{2}\right)
\exp(\alpha a^\dagger)\exp(-\alpha^*a).
$$

最后一步用了 Baker–Campbell–Hausdorff 公式，因为 $[\alpha a^\dagger,-\alpha^*a]=|\alpha|^2$。它作用在真空上得到

$$
|\alpha\rangle=D(\alpha)|0\rangle
=e^{-|\alpha|^2/2}\sum_{n=0}^{\infty}\frac{\alpha^n}{\sqrt{n!}}|n\rangle,
\qquad \alpha\in\mathbb C.
$$

由此 $a|\alpha\rangle=\alpha|\alpha\rangle$：相干态是湮灭算符的本征态，本征值可为复数。它也满足 $D^\dagger(\alpha)aD(\alpha)=a+\alpha$，所以相干态就是被经典复振幅“平移”了的真空。平均场
$\langle a\rangle=\alpha$，平均光子数 $\bar n=\langle a^\dagger a\rangle=|\alpha|^2$，光子数分布

$$
P(n)=e^{-|\alpha|^2}\frac{|\alpha|^{2n}}{n!},
$$

是均值与方差都等于 $|\alpha|^2$ 的泊松分布。$\arg\alpha$ 是平均场的相位；对光子数做测量时只能随机得到 $n$，但这不改变态本身是纯态、各 $n$ 分量之间有确定相对相位的事实。自由演化下 $H=\hbar\omega(a^\dagger a+\tfrac12)$ 使 $\alpha(t)=\alpha(0)e^{-i\omega t}$，态仍在相干态族内。

相干态之间并不正交：

$$
\langle\beta|\alpha\rangle
=\exp\left(-\frac{|\alpha|^2+|\beta|^2}{2}+\beta^*\alpha\right),
\qquad
|\langle\beta|\alpha\rangle|^2=e^{-|\alpha-\beta|^2}.
$$

它们满足过完备关系 $\frac1\pi\int d^2\alpha\,|\alpha\rangle\langle\alpha|=1$，因此可用来展开任意算符，但不是一组正交基。相干态张成的集合不是线性独立的离散基；只要系数构成适当积分展开，仍可唯一表示密度算符，但常导出奇异或非正的 P 分布。有限个相干态的线性叠加可能成为非经典“猫态”。

### 2. 正交分量与最小不确定性

定义

$$
X=\frac{a+a^\dagger}{2},\qquad
P=\frac{a-a^\dagger}{2i},\qquad
[X,P]=\frac{i}{2}.
$$

真空 $\langle X\rangle=\langle P\rangle=0$，$\operatorname{Var}X=\operatorname{Var}P=1/4$，即 $\Delta X=\Delta P=1/2$，乘积为 $1/4$。相干态 $|\alpha\rangle$ 有
$\langle X\rangle=\operatorname{Re}\alpha$、$\langle P\rangle=\operatorname{Im}\alpha$，且

$$
\Delta X=\Delta P=\frac12,\qquad
\Delta X\,\Delta P=\frac14.
$$

它是对所有 $\alpha$ 都取最小不确定积的态。把 $\alpha$ 的实部解释为“振幅”，虚部解释为“相位方向上的微小偏移”；$\Delta X$ 固定而 $\bar n$ 越大，相位不确定度 $\Delta\phi\sim1/(2\sqrt{\bar n})$ 越小。因此相干态的经典极限不是一个点，而是相空间中的一个最小面积高斯波包；其平均场满足经典 Maxwell 方程的驱动形式，但量子噪声始终保留在 $\Delta X=\Delta P=1/2$ 中。

### 3. 压缩算符与压缩真空

压缩算符取

$$
S(\xi)=\exp\left[\frac12\left(\xi^*a^2-\xi a^{\dagger2}\right)\right],
\qquad \xi=r e^{i\theta},\quad r\ge0.
$$

它不改变光子数平均值以外的高斯结构，但改变方差。其海森堡变换为

$$
S^\dagger(\xi)aS(\xi)=a\cosh r-a^\dagger e^{i\theta}\sinh r.
$$

当 $\theta=0$（压缩方向沿 $X$）时，$S^\dagger X S=e^{-r}X$、$S^\dagger P S=e^{r}P$。定义压缩真空 $|\xi\rangle=S(\xi)|0\rangle$，则

$$
\langle X\rangle=\langle P\rangle=0,\qquad
\operatorname{Var}X=\frac14e^{-2r},\qquad
\operatorname{Var}P=\frac14e^{2r},
$$

乘积仍为 $1/4$，不确定性关系没有被违反：一个分量变窄，另一个分量等量变宽。压缩真空的平均光子数

$$
\bar n=\langle a^\dagger a\rangle=\sinh^2 r,
$$

全部来自光子对；Fock 展开只含偶数 $n$，典型形式为
$|\xi\rangle=(\cosh r)^{-1/2}\sum_{m}(\tanh r)^m\frac{\sqrt{(2m)!}}{2^m m!}|2m\rangle$（$\theta=0$）。更一般的压缩相干态 $D(\alpha)S(\xi)|0\rangle$ 兼有非零平均场与压缩噪声。

压缩真空的光子数统计并不是亚泊松的，而是超泊松的：

$$
\operatorname{Var}n=2\bar n(\bar n+1),\qquad
g^{(2)}(0)=3+\frac{1}{\sinh^2 r}\quad(r>0).
$$

单模压缩真空把噪声“挤”进共轭分量，其强度（光子数）涨落反而大于相干态；若要得到强度差压缩或低强度噪声，需要平衡的双模压缩或特定关联测量。压缩并不等于反聚束，也不等于光子数确定。

### 4. 产生、探测与损耗

实验上通过二阶非线性 $\chi^{(2)}$ 参量下转换产生压缩真空：泵浦光子转化为信号–闲频光子对，低于阈值的简并光参量放大器输出单模压缩真空，非简并放大的两输出模具有强度差压缩（双模压缩）。$\chi^{(3)}$ 介质的四波混频也可产生压缩。平衡零拍探测把待测场与强本地振荡 $\alpha_{\rm LO}e^{-i\phi}$ 在 50:50 分束器上混合，通过差分光电流测量
$X_\phi=(a e^{-i\phi}+a^\dagger e^{i\phi})/2$ 的方差；本地振荡相位扫描可测出压缩椭圆。真空方差 $1/4$ 是实验的散粒噪声基准，常以 dB 表示：$\operatorname{Var}X/\operatorname{Var}_{\rm vac}=e^{-2r}$，功率压低为 $10\lg(e^{-2r})\,\mathrm{dB}$。

损耗会以真空噪声替换被压缩的部分。设传输效率 $\eta$，则检测到的方差

$$
\operatorname{Var}X_{\rm obs}=\frac{\eta e^{-2r}+1-\eta}{4}.
$$

当 $\eta<1$ 时，无论 $r$ 多大，$\operatorname{Var}X_{\rm obs}\ge(1-\eta)/4$，不可能无限压缩；强压缩对损耗更敏感。这解释了压缩光在量子精密测量中的用途与限制，也说明为何实用的压缩光源、低损耗光学元件与高量子效率探测器同样重要。

## 关键推导与直觉

### 为什么相干态会饱和不确定性

由 $a|\alpha\rangle=\alpha|\alpha\rangle$，令 $a=\alpha+\delta a$，则 $\delta a$ 满足 $[\delta a,\delta a^\dagger]=1$，且在相干态中 $\langle\delta a\rangle=\langle\delta a^\dagger\rangle=0$。于是
$\operatorname{Var}X=\frac14\langle(\delta a+\delta a^\dagger)^2\rangle
=\frac14(\langle\delta a\delta a^\dagger\rangle+\langle\delta a^\dagger\delta a\rangle)=\frac14(1+0)=\frac14$，同理 $\operatorname{Var}P=1/4$。高斯波包在每个 $\alpha$ 处都取相同的最小面积，这正是它“稳定地像经典场”的数学内容。

### 压缩为什么不违反不确定性

$S(\xi)$ 是幺正算符，幺正变换不改变对易子，$S^\dagger[X,P]S=i/2$。直接代入变换式便得 $\Delta X\Delta P=(e^{-r}/2)(e^{r}/2)=1/4$。若真要同时无限压缩 $X$ 和 $P$，乘积就会低于 $1/4$，这是不允许的。实验上压缩度受限于损耗和探测噪声，而不是理论上的不确定关系本身。

### 非正交性与“过完备基”

相干态是 $a$ 的连续本征值谱，而 $a$ 不是厄米算符，本征矢不必正交；$|\alpha\rangle$ 与 $|\beta\rangle$ 的内积绝对值由 $|\alpha-\beta|^2$ 控制，$\alpha$ 与 $\beta$ 接近时高度重叠。分辨恒等式说明它们“足够多”，但“足够多”不等于“互相垂直”。因此计算概率幅时不能像正交基那样只取 $|\langle\alpha|\psi\rangle|^2$ 然后直接求和，需要使用分辨率或 P 表示；相干态本身是经典性边界，只有 $\rho$ 能写成 $P\ge0$ 的经典混合时才属于经典态。

## 常见误区

- **误区：相干态是混合态，因为它的光子数在随机变化。** → 正解：$|\alpha\rangle$ 是纯态；测量光子数得到泊松分布，只是对同一个纯态做投影测量。若把相位取平均，才得到混合态，那是密度算符的退相干，不是相干态本身。
- **误区：相干态相互正交，可以当作普通 Fock 基一样展开。** → 正解：内积 $|\langle\beta|\alpha\rangle|^2=e^{-|\alpha-\beta|^2}$，不同相干态一般不正交；它们构成过完备族，需要带 $d^2\alpha/\pi$ 的表示，不能使用普通正交归一求和。
- **误区：压缩态在某一正交分量上的噪声可以任意小，甚至违反不确定性关系。** → 正解：压缩只把噪声在 $X$ 与 $P$ 之间重新分配，最小不确定积始终为 $1/4$；另一个分量必须相应变宽。真正的压缩度还受到损耗和真空混入的限制。
- **误区：压缩态就是光子数更少、光子数噪声更低的态。** → 正解：压缩真空的平均光子数 $\sinh^2r>0$，且单模压缩真空的 $g^{(2)}(0)=3+1/\sinh^2r>1$，光子数涨落比泊松更大；压缩是相位敏感正交分量的性质，不是强度压缩。
- **误区：相干态就是“没有量子噪声的经典波”。** → 正解：相干态只把噪声做到最小且对称，$\Delta X=\Delta P=1/2$；它仍有真空级量子噪声，也有泊松光子数涨落，因此不能把振幅和相位同时当作确定数。
## 自查问题

1. 从 $D(\alpha)|0\rangle$ 的 Fock 展开出发，验证 $a|\alpha\rangle=\alpha|\alpha\rangle$，并说明平均光子数、光子数方差与泊松分布的关系。
2. 取 $X=(a+a^\dagger)/2$、$P=(a-a^\dagger)/(2i)$，为什么相干态对任意 $\alpha$ 都有 $\Delta X=\Delta P=1/2$？
3. 写出压缩真空的 $X$、$P$ 方差，说明为什么压缩不违反不确定性关系；其平均光子数为什么来自光子对？
4. 单模压缩真空的 $g^{(2)}(0)$ 是多少？为什么“压缩光”不一定“反聚束”或“亚泊松”？
5. 损耗如何限制观测到的压缩度？为什么提高泵浦功率不能克服所有损耗？

（参考答案与解析见本节点习题 #1–#5。）
