---
id: cs/machine-learning-theory/generalization-bounds
title: 泛化误差界
subject: cs
course: 机器学习理论
courseSlug: machine-learning-theory
order: 2
difficulty: 5
prerequisites: [cs/machine-learning-theory/statistical-learning]
related: []
tags: [泛化误差, VC维, Rademacher复杂度, 神经网络泛化]
---

# 泛化误差界

## 定位

上一节对有限假设类用并集界得到了一致收敛。本节点把“假设类有多大”推广到无限类：用增长函数与 VC 维刻画组合复杂度，用 Rademacher 复杂度刻画数据依赖的复杂度，用算法稳定性刻画“学习算法本身”的正则效应。这些工具给出二分类 PAC 学习的基本定理，也解释了为何经典的统一最坏情形界对现代深度网络过于保守，从而引出双下降、隐式正则与良性过拟合等研究问题。

## 知识清单

- 增长函数 $\Pi_{\mathcal H}(n)$、打散（shattering）与 VC 维
- 典型类的 VC 维：有限类、阈值、区间、半空间、矩形、圆盘、神经网络
- Sauer 引理与 $\Pi_{\mathcal H}(n)$ 的组合上界
- VC 维泛化界与二分类统计学习基本定理
- Rademacher 复杂度：定义、经验版本、对称化、压缩引理、McDiarmid 集中
- 覆盖数/度量熵；间隔与范数界（线性分类器、神经网络）
- 算法稳定性：一致稳定性与泛化界；强凸正则化的稳定性
- PAC-Bayes 界概览
- 深度学习中的泛化：双下降、良性过拟合、隐式偏置；经典界的局限

## 核心内容

### 增长函数与 VC 维

对假设类 $\mathcal H\subseteq\{-1,+1\}^{\mathcal X}$ 与 $n$ 个样本 $C=\{x_1,\dots,x_n\}$，记
$$\mathcal H|_C=\{(h(x_1),\dots,h(x_n)):h\in\mathcal H\}\subseteq\{-1,+1\}^n,$$
**增长函数** $\Pi_{\mathcal H}(n)=\max_{|C|=n}|\mathcal H|_C|$，即类在 $n$ 个点上最多能产生多少种标记模式。它至多 $2^n$；若对某个大小为 $n$ 的集合 $C$ 有 $|\mathcal H|_C|=2^n$，称 $\mathcal H$ **打散** $C$。**VC 维**（Vapnik–Chervonenkis dimension）
$$\operatorname{VCdim}(\mathcal H)=\max\{n:\Pi_{\mathcal H}(n)=2^n\}$$
（约定无打散集合时为 0，可取任意大时为 $\infty$）。也就是说，VC 维是类能打散的最大点集大小；打散 $n$ 个点要求对这 $n$ 个点的**所有** $2^n$ 种标记都能由某个 $h\in\mathcal H$ 实现，而不是“存在一种标记像它”。

几个基本事实：(1) 有限类 $|\mathcal H|<\infty$ 的 VC 维 $\le\log_2|\mathcal H|$；(2) 一维阈值类 $\{x\mapsto\mathbf 1\{x\ge a\}\}$（方向固定）VC 维为 1，允许两种方向时为 2；(3) $\mathbb R^d$ 中仿射半空间 $\{x\mapsto\operatorname{sign}(w^\top x+b)\}$ 的 VC 维为 $d+1$，过原点的半空间为 $d$；(4) $\mathbb R^2$ 中轴对齐矩形类的 VC 维为 4，$\mathbb R^d$ 为 $2d$；$\mathbb R^2$ 中圆盘类为 3；(5) 对固定宽度 $W$、深度 $L$ 的 ReLU 神经网络，已知界形如 $O(WL\log W)$（Bartlett 等，2019），量级远大于样本量。VC 维捕捉的是“类能在多大程度上任意拟合标记”，与参数个数有关但不等同：某些类参数虽少却因非线性组合而 VC 维很大。

### VC 维的计算与 Sauer 引理

**Cover 定理**（一般位置）给出 $\mathbb R^d$ 中 $n$ 个点被仿射超平面线性分开的标记数为
$$\Pi_{\text{halfspace}}(n)=2\sum_{k=0}^{d}\binom{n-1}{k}\qquad(n\ge d+1,\ \text{一般位置}),$$
（当 $n\le d+1$ 时等于 $2^n$）。令 $n=d+1$：$2\sum_{k=0}^{d}\binom{d}{k}=2^{d+1}$，即 $d+1$ 个点可被打散；$n=d+2$ 时 $2\sum_{k=0}^{d}\binom{d+1}{k}=2(2^{d+1}-1)<2^{d+2}$，故 VC 维恰为 $d+1$。几何直觉：$d$ 维仿射超平面有 $d+1$ 个自由度（方向 $d-1$ 个参数加偏移 1 个，或权重 $d$ 个加偏置 1 个），恰好能“钉住”$d+1$ 个一般位置点；再多一个点就出现线性约束。

**Sauer–Shelah 引理**把“VC 维有限”变成“增长函数多项式有界”：若 $\operatorname{VCdim}(\mathcal H)=d<\infty$，则对所有 $n\ge1$，
$$\Pi_{\mathcal H}(n)\le\sum_{i=0}^{d}\binom{n}{i}\;\le\;\Big(\frac{en}{d}\Big)^d\qquad(d\ge1,\ n\ge d).$$
证明要点是对 $n,d$ 归纳：把 $\mathcal H$ 限制到去掉一个点的集合与去掉它的两个副本上，用组合恒等式 $\binom{n}{i}=\binom{n-1}{i}+\binom{n-1}{i-1}$ 与“被复制”的类是 VC 维至多 $d-1$ 的子类，从而得到右端和式；再用 $\sum_{i=0}^d\binom{n}{i}\le (en/d)^d$（用 $\binom{n}{i}\le (en/i)^i$ 并逐项放缩）得第二式。于是无限类只要 VC 维有限，它在 $n$ 点上的有效模式数也只有 $O(n^d)$，而非 $2^n$——这就是 VC 维可以替代有限类并集界中 $|\mathcal H|$ 的原因。

### VC 维泛化界与统计学习基本定理

设 $\mathcal Y=\{-1,+1\}$、$0$-$1$ 损失、$\operatorname{VCdim}(\mathcal H)=d<\infty$。由对称化、growth function 与 McDiarmid 不等式可得：存在绝对常数 $C$，使得对任意 $\delta\in(0,1)$，以至少 $1-\delta$ 的概率对**所有** $h\in\mathcal H$ 同时有
$$R(h)\le\hat R_S(h)+C\sqrt{\frac{d\log(n/d)+\log(1/\delta)}{n}}$$
（可写成等价的标准形式 $\sqrt{\frac{2d\log(en/d)}{n}}+\sqrt{\frac{\log(1/\delta)}{2n}}$ 乘以常数；不同文献常数不同）。推法：用 $\mathbb E\sup_h|R-\hat R|$ 的对称化估计（见关键推导），其界为 $O(\sqrt{d\log(n/d)/n})$；又 $\sup_h|R-\hat R|$ 在替换一个样本时变化至多 $1/n$，由 McDiarmid 不等式，它偏离期望 $t$ 的概率至多 $e^{-2nt^2}$；取 $t=\sqrt{\log(1/\delta)/(2n)}$ 即得。

这个界立刻给出 ERM 的泛化保证（把 $\hat R(\hat h)\le\hat R(h^*_{\mathcal H})$ 接上）。**统计学习基本定理**（二分类、$0$-$1$ 损失）：以下等价：(a) $\mathcal H$ 具有有限 VC 维；(b) $\mathcal H$ 不可知 PAC 可学；(c) $\mathcal H$ 满足一致收敛；(d) ERM 是一个 PAC 学习器（在可实现情形下还一致收敛且经验风险最小化稳定）。定量上，有限 VC 维 $d$ 的存在给出样本复杂度 $O\big(\frac{d}{\varepsilon^2}\log\frac{1}{\varepsilon}+\frac{1}{\varepsilon^2}\log\frac{1}{\delta}\big)$。这个定理是“复杂度—可学习性”二分法的核心：**VC 维有限 ⇔ 可学**。

### Rademacher 复杂度

VC 维是组合式、与分布无关的最坏情形度量；Rademacher 复杂度更细，依赖数据。对函数类 $\mathcal F$（例如 $\mathcal F=\{(x,y)\mapsto\ell(h(x),y)\}$）与样本 $S=\{z_1,\dots,z_n\}$，定义经验 Rademacher 复杂度
$$\widehat{\mathfrak R}_S(\mathcal F)=\mathbb E_{\sigma}\Big[\sup_{f\in\mathcal F}\frac1n\sum_{i=1}^n\sigma_i f(z_i)\Big],\qquad \mathfrak R_n(\mathcal F)=\mathbb E_{S}\widehat{\mathfrak R}_S(\mathcal F),$$
其中 $\sigma_i$ 独立取 $\pm1$（Rademacher 变量）。它度量“用随机符号与类中函数做相关能达到多大”，本质上是类在样本上拟合随机噪声的能力。基本性质：$\widehat{\mathfrak R}_S(\mathcal F)\le \sqrt{\log|\mathcal F|/n}$（有限类）；凸包不增大复杂度；若 $\phi$ 是 $L$-Lipschitz 且 $\phi(0)=$ 常数，则 $\widehat{\mathfrak R}_S(\phi\circ\mathcal F)\le L\,\widehat{\mathfrak R}_S(\mathcal F)$（**压缩引理**）。

**泛化界**：若损失取值于 $[0,1]$，则以至少 $1-\delta$ 的概率对所有 $h\in\mathcal H$ 有
$$R(h)\le\hat R_S(h)+2\mathfrak R_n(\ell\circ\mathcal H)+\sqrt{\frac{\log(1/\delta)}{2n}}.$$
经验版本把 $\mathfrak R_n$ 换成 $2\widehat{\mathfrak R}_S$ 并加一个 $O(\sqrt{\log(1/\delta)/n})$ 的项。它比 VC 界更乐观：对线性分类器 $\{x\mapsto\operatorname{sign}(w^\top x):\|w\|_2\le1\}$ 与 $\|x_i\|_2\le B$，有 $\mathfrak R_n\le B/\sqrt n$（与维度无关），从而得到**间隔/范数界**：$R(h)\le\hat R_S(h)+2B/\sqrt n+\sqrt{\log(1/\delta)/(2n)}$。这解释了“大间隔”为什么能带来好泛化，也为后面深度网络的范数界铺路：把损失对 margin 的依赖视作 Lipschitz 函数再用压缩引理即可得到依赖权重范数与深度的界。

### 覆盖数、度量熵与神经网络界

当函数类连续且参数化时，Rademacher 复杂度可由**覆盖数**控制：若对任意 $f\in\mathcal F$ 存在 $g$ 使 $\|f-g\|_\infty\le\varepsilon$，覆盖集大小为 $\mathcal N(\varepsilon,\mathcal F)$，则（在有界情形）$\widehat{\mathfrak R}_S(\mathcal F)\le \varepsilon+\sqrt{2\log\mathcal N(\varepsilon,\mathcal F)/n}$。因此对参数范数有界的网络，用“把每个权重离散化到网格”的方法可估计覆盖数，得到只依赖参数量 $W$、深度 $L$、权重范数与激活 Lipschitz 常数的界；对 ReLU 网络可得到 $\tilde O(\sqrt{WL/n})$ 型的增长，对 sigmoid 网络依赖权重范数乘积的界，对卷积网络可用权值共享与滤波器范数得到与输入尺寸弱相关的界。**但这些界在 ImageNet 规模下通常“空洞”**：要把右端降到 1 以下需要的样本量远超实际，且界对宽度、深度、范数的依赖常与真实泛化行为相反（如大网络往往泛化更好）。因此它们更多是理解机制的工具，而非解释现代深度学习的最终答案。

### 算法稳定性与 PAC-Bayes

另一条路线不问“类有多大”，而问“算法对单个样本有多敏感”。对算法 $A$（输出 $A(S)\in\mathcal H$），称其关于损失 $\ell$ 有**一致稳定性** $\beta$，若对任意样本集 $S$ 与任意样本 $z$，替换一个样本得到 $S^{(i)}$ 时
$$\sup_z\mathbb E_S\big[|\ell(A(S),z)-\ell(A(S^{(i)}),z)|\big]\le\beta.$$
在损失有界于 $[0,1]$ 时（Bousquet–Elisseeff），有
$$\mathbb E_S[R(A(S))-\hat R_S(A(S))]\le2\beta,\qquad \text{以概率 }1-\delta:\ R(A(S))\le\hat R_S(A(S))+2\beta+\sqrt{\frac{\log(1/\delta)}{2n}}.$$
证明用 McDiarmid（替换一个样本时函数 $R(A(S))-\hat R_S(A(S))$ 的变化被 $2\beta+1/n$ 控制）加期望项分析。对 $L$-Lipschitz 损失与 $\lambda$-强凸正则化的 ERM，可证 $\beta\le L^2/(\lambda n)$（量级），因此得到 $O(L^2/(\lambda n)+\sqrt{\log(1/\delta)/n})$ 的界：正则化越强（$\lambda$ 大）、样本越多，稳定性越好。这就是“正则化控制泛化”的一个严格版本，也说明**不需要一致收敛**也能有泛化界。

**PAC-Bayes** 用先验 $P$ 与后验 $Q$（算法输出假设的分布）给出：以至少 $1-\delta$ 的概率对所有 $Q$ 有
$$\mathbb E_{h\sim Q}[R(h)]\;\le\;\mathbb E_{h\sim Q}[\hat R_S(h)]+\sqrt{\frac{\mathrm{KL}(Q\|P)+\log(2n/\delta)}{2(n-1)}}.$$
它把复杂度从假设空间大小换成后验对先验的 KL 散度，天然适合随机算法（如 SGD 噪声形成的分布），并为深度网络的非空洞界提供了另一条路线。

### 深度学习的泛化：经典界的局限

实践中，参数量远超样本量的网络依然泛化；而经典 VC/Rademacher 一致界在最坏情形下预测它会失败。这催生了几类解释：

- **双下降（double descent）**：当模型复杂度/参数量经过“刚好能插值训练集”的阈值时，测试误差先上升形成峰值，随后在过参数化区域再次下降。模型式、样本式与训练轮数式的双下降均有经验报告（Belkin 等 2019；Nakkiran 等 2020）。它说明“偏差-方差 U 形曲线”只在参数量小于样本量时典型；插值解未必差。
- **良性过拟合（benign overfitting）**：在过参数化线性回归等模型中，最小范数插值解可以把噪声也拟合进去却仍保持接近 Bayes 的泛化误差（Bartlett 等 2020），条件涉及数据协方差的谱与信号强度；所以“插值 ⇒ 过拟合”不成立。
- **隐式偏置**：优化算法本身在欠定问题中选出一个有结构的解，例如线性可分数据上梯度下降对 logistic 损失收敛到最大间隔方向；线性回归梯度流收敛到最小范数解。泛化界应把算法、初始化与训练动力学纳入，而非只看假设类。
- **范数/间隔界与 PAC-Bayes** 给出部分非空洞保证，但常依赖对数据的分布假设与稳定性；它们与实证现象的对应仍在研究中。

## 关键推导与直觉

**1. 半空间 VC 维为 $d+1$。** 由 Cover 定理，$\mathbb R^d$ 中 $n$ 个一般位置点的线性可分标记数为 $2\sum_{k=0}^{d}\binom{n-1}{k}$。$n=d+1$ 时为 $2^{d+1}$，全部标记可实现，故可打散 $d+1$ 个点；$n=d+2$ 时为 $2(2^{d+1}-1)<2^{d+2}$，不能打散更多点。直观上，$d$ 维仿射超平面的参数有 $d+1$ 个自由度：一般位置下可以给定 $d+1$ 个点任意指定的 ± 标记并对它们作线性插值，再多一个点则标记受线性约束（Radon 定理：$d+2$ 个点可分成两个凸包相交的集合，不可能有超平面把两组严格分开）。

**2. Sauer 引理的含义。** 若 VC 维为 $d$，增长函数被 $d$ 次二项式系数之和控制：$\Pi_{\mathcal H}(n)\le\sum_{i=0}^{d}\binom{n}{i}$。这使“无限类”的并集界成为可能：把上一节的 $|\mathcal H|$ 换成 $\Pi_{\mathcal H}(2n)$（因为对称化会引入第二个“虚拟样本集”），再用 Sauer 把它换成 $n^d$ 级。直觉：即使类无限，每个类在 $n$ 个点上也只能留下 $\binom{n}{\le d}$ 种模式；因此只需控制“有效模式数”，这正是 VC 泛化界中 $d\log(n/d)$ 的来源。

**3. 对称化（symmetrization）与 Rademacher。** 令 $S'=\{z'_i\}$ 为独立同分布的“虚拟样本”。由于 $R(h)=\mathbb E_{S'}[\hat R_{S'}(h)]$，
$$\mathbb E_S\sup_h\big(R(h)-\hat R_S(h)\big)=\mathbb E_S\sup_h\mathbb E_{S'}\big[\hat R_{S'}(h)-\hat R_S(h)\big]\le\mathbb E_{S,S'}\sup_h\frac1n\sum_i\big(\ell(h(x'_i),y'_i)-\ell(h(x_i),y_i)\big).$$
引入独立 Rademacher 变量 $\sigma_i$，上式等于 $\mathbb E_{S,S',\sigma}\sup_h\frac1n\sum_i\sigma_i(\cdots)$（对 $\sigma$ 取期望与对交换样本取期望的对称性）；再由 $\sup(a-b)\le\sup a+\sup(-b)$ 把两项分开，每项都是 $\mathbb E_{S,\sigma}\sup_h\frac1n\sum_i\sigma_i\ell(h(x_i),y_i)=\mathfrak R_n(\ell\circ\mathcal H)$。故 $\mathbb E\sup(R-\hat R)\le2\mathfrak R_n(\ell\circ\mathcal H)$。高概率版本再用 McDiarmid：$F(S)=\sup_h(R-\hat R)$ 替换一个样本时 $\hat R$ 至多变 $2/n$（有界损失），故 $\mathbb E$ 的偏差以 $e^{-2nt^2}$ 衰减，取 $t=\sqrt{\log(1/\delta)/(2n)}$。整个论证看清了：Rademacher 复杂度就是“用随机噪声去测类拟合能力”的平均，以及为什么泛化界里会出现因子 2。

**4. 稳定性的期望界。** 设 $S=(z_1,\dots,z_n)$，$S^i$ 为把 $z_i$ 换成独立同分布的 $z'_i$。记 $f(S)=R(A(S))-\hat R_S(A(S))$。利用 $R(A(S))=\mathbb E_{z'}[ \ell(A(S),z')]$ 以及对 $S$ 各坐标的平均，可把 $\mathbb E_S f(S)$ 写成 $\mathbb E_{S,z'}$ 的期望并用稳定性控制替换一个点造成的差：期望项被 $2\beta$ 控制（详见 Bousquet–Elisseeff 的证明）；集中性由 McDiarmid 给出，因为替换一个样本至多改变 $f$ 一个约 $1/n$ 的量。结论是 $\beta$ 小（算法对单样本不敏感）即可泛化，这对 SGD 与正则化方法提供了“一致性无关”的泛化界。

## 常见误区

- **误区：VC 维就是参数个数，参数量大的模型一定过拟合。** → 正解：VC 维是组合复杂度；相同参数量下依赖结构、范数与深度。过参数化网络可以泛化良好，“参数量 > 样本量”不是过拟合的充分条件。
- **误区：“打散”是指存在一种标记方式能被实现。** → 正解：打散要求该点集上的**全部** $2^n$ 种标记都能实现；存在一种可实现只说明 $\Pi_{\mathcal H}(n)\ge1$。
- **误区：VC 界、Rademacher 界总是紧的，可以直接用来比较模型。** → 正解：它们多是上界、最坏情形，依赖 $n$ 与复杂度可能非常松；对深度网络的界常是空泛的，实际模型选择要依靠验证集与归纳偏置。
- **误区：双下降说明模型越大永远越好；插值训练集永远无害。** → 正解：双下降只是特定区间与 regime 下的经验现象；插值也可能严重过拟合（尤其标签噪声大时），是否良性取决于数据结构与算法。
- **误区：算法稳定性与假设类复杂度是同一回事，有一个充分条件就够了。** → 正解：二者是不同视角：一致收敛关注整个类的最坏偏差，稳定性关注算法对单样本的敏感性；任一可导出泛化保证，但不互相包含。
- **误区：Rademacher 复杂度越小，训练误差一定也越小。** → 正解：复杂度只控制估计误差/泛化差距；偏差由假设类表达力决定，大的正则化可能以增大经验风险为代价换取小的复杂度。
- **误区：PAC 学习基本定理说“所有可学的类都有有限 VC 维”，适用于任意损失。** → 正解：该等价定理针对二分类 $0$-$1$ 损失；回归/多分类/一般损失的推广需要其他复杂度度量或可数性条件。

## 自查问题

1. 打散与 VC 维的定义是什么？比较 $\mathbb R^2$ 中半空间、轴对齐矩形与圆盘的 VC 维，并说明半空间为何是 $d+1$ 而不是 $d$。（对应 generalization-bounds#1）
2. Sauer–Shelah 引理给出什么上界？对 $\mathrm{VC}(\mathcal H)=3$、$n=10$ 计算 $\Pi_{\mathcal H}(n)$ 的上界，并说明它如何把有限类界推广到无限类。（对应 generalization-bounds#2）
3. 写出（经验）Rademacher 复杂度的定义；对取值于 $[0,1]$ 的有限函数类 $|\mathcal F|=M$ 导出 $\sqrt{\ln M/(2n)}$ 的界，并说明对称化论证的思路。（对应 generalization-bounds#3）
4. VC 维/Rademacher 复杂度的统一一致收敛界，为什么在解释现代深度网络的泛化时常显“空洞”？至少给出两条理由，并说明双下降与经典偏差—方差图像的关系。（对应 generalization-bounds#4）
5. 什么是一致稳定性？对 $\beta=0.01$、$n=10^4$、$\delta=0.05$ 用稳定性界计算泛化间隙的上界，并说明 $\beta$ 通常如何随 $n$ 变化。（对应 generalization-bounds#5）
