---
id: cs/machine-learning-theory/kernel-methods
title: 核方法与凸优化
subject: cs
course: 机器学习理论
courseSlug: machine-learning-theory
order: 3
difficulty: 5
prerequisites: [cs/machine-learning/regression-classification]
related: []
tags: [核方法, 核技巧, 凸优化, SVM对偶]
---

# 核方法与凸优化

## 定位

线性模型只能表示输入的线性函数，但通过特征映射 $\phi$ 进入高维（甚至无穷维）空间就能获得非线性表达力。核方法的关键观察是：许多线性模型的解只依赖样本之间的内积，因此可以只指定核函数 $k(x,x')=\langle\phi(x),\phi(x')\rangle$ 而永不显式计算 $\phi$。支持向量机则是这条思路与凸优化对偶理论的交汇：对偶只通过核访问数据，凸性保证全局最优与 KKT 条件的充分性。本节点位于回归分类之后、优化理论与深度学习之前，是“表示—优化—泛化”三者的第一座桥。

## 知识清单

- 特征映射、核函数、Gram 矩阵与正定核（PSD 核）
- 常见核：线性、多项式、高斯 RBF、Laplace；核的直和与乘积
- RKHS 视角与 Mercer 定理；特征映射不唯一
- 核技巧：岭回归、主成分（核 PCA）与 SVM 对偶
- 表示定理（representer theorem）及其条件
- 硬/软间隔 SVM 的原问题、拉格朗日对偶、KKT 与支持向量
- 凸集、凸函数、次梯度、强凸与平滑；拉格朗日对偶、弱/强对偶、Slater 条件、KKT
- 计算复杂度与近似：核矩阵 $O(n^3)$ 求解、Nyström、随机傅里叶特征

## 核心内容

### 特征映射、核与正定核

设 $\phi:\mathcal X\to\mathcal H$ 为特征映射，**核函数** $k(x,x')=\langle\phi(x),\phi(x')\rangle_{\mathcal H}$。给定样本 $x_1,\dots,x_n$，**Gram 矩阵** $K_{ij}=k(x_i,x_j)$ 对称；称 $k$ 为**正定核**（positive definite / PSD kernel），若对所有 $n$、所有样本与所有 $c\in\mathbb R^n$ 有
$$\sum_{i,j}c_ic_jk(x_i,x_j)\ge0\quad\Longleftrightarrow\quad K\succeq0.$$
必要性来自 $\|\sum_ic_i\phi(x_i)\|^2\ge0$；充分性并不显然：任意 PSD 核都存在特征映射。Mercer 定理（连续核、紧度量空间、正定）给出级数展开
$$k(x,x')=\sum_{m\ge1}\lambda_m\psi_m(x)\psi_m(x'),\qquad\lambda_m\ge0,$$
其中 $\{\psi_m\}$ 是相应积分算子（或 $L^2(\mu)$ 中紧自伴算子）的特征函数系（归一化、正交），级数一致收敛；取 $\phi(x)=(\sqrt{\lambda_m}\psi_m(x))_{m\ge1}$ 即得特征映射。核的特征映射一般不唯一（例如把 $\phi$ 作用一个正交变换不改变内积），因此谈论“核诱导的特征空间”时，有意义的是内积而非具体坐标。

### 常见核与核技巧

- 线性核 $k(x,x')=x^\top x'$；多项式核 $k(x,x')=(1+x^\top x')^d$（在 $d=2,x\in\mathbb R^p$ 时对应全部 $1,x_i,x_ix_j$ 共 $1+p+p(p+1)/2$ 个特征）；高斯 RBF $k(x,x')=\exp(-\gamma\|x-x'\|^2)$ 对应无穷维特征；Laplace 核 $\exp(-\gamma\|x-x'\|_1)$。
- 核的合法性：PSD 核的非负线性组合、乘积仍是核；若 $k$ 是核、$\psi$ 为任意函数，则 $k(\psi(x),\psi(x'))$ 是核。高斯核的 PSD 性：$\|x-x'\|^2=\|x\|^2+\|x'\|^2-2x^\top x'$，故 $k$ 等于 $e^{-\gamma\|x\|^2}e^{-\gamma\|x'\|^2}e^{2\gamma x^\top x'}$，最后一项可展开为 $(2\gamma)^m(x^\top x')^m/m!$，每项 $x^\top x'$ 的幂都是有限维多项式核，非负和仍为正定。
- **核技巧**：若模型或算法只用到内积 $\langle\phi(x_i),\phi(x_j)\rangle$，就把它替换成 $k(x_i,x_j)$。典型例子是核岭回归：$\hat y=k(x)^\top(K+\lambda I)^{-1}y$；以及核 PCA：在特征空间中做 PCA 只需 $K$ 的特征分解（$K$ 的 $\ell$ 个最大特征向量对应主成分方向，测试点投影可算）。

### 表示定理

设核 $k$ 对应 RKHS $\mathcal H_k$，给定样本 $(x_i,y_i)$ 与任意损失 $\ell_i$，考虑
$$\min_{f\in\mathcal H_k} Q(f)=\sum_{i=1}^n\ell_i\big(y_i,f(x_i)\big)+\lambda\,\Omega(\|f\|_{\mathcal H_k}),$$
其中 $\Omega:[0,\infty)\to\mathbb R$ 非减，$\lambda>0$。**表示定理**：存在极小解属于张成空间 $\operatorname{span}\{k(\cdot,x_1),\dots,k(\cdot,x_n)\}$，即 $f^*(\cdot)=\sum_{i=1}^n\alpha_ik(\cdot,x_i)$（若 $\Omega$ 严格增，任何极小解都如此）。证明要点：把任意 $f\in\mathcal H_k$ 分解为 $f=f_\parallel+f_\perp$，$f_\parallel$ 属于样本张成空间的闭包，$f_\perp$ 与之正交；由于 $k(\cdot,x_j)$ 与 $f_\perp$ 正交，$f_\perp(x_i)=\langle f_\perp,k(\cdot,x_i)\rangle=0$，数据损失项不变，而 $\|f\|^2=\|f_\parallel\|^2+\|f_\perp\|^2$，故去掉 $f_\perp$ 不增大目标且严格减小正则项（若 $f_\perp\ne0$）。这一“正交分解 + 数据项不可见”的论证是核方法把无穷维问题化为 $n$ 维问题的根本原因；它要求正则项是 $\|f\|$ 的函数，一般的正则化子不一定有该性质。

### SVM 对偶与支持向量

以硬间隔 SVM 为例：$\min_{w,b}\frac12\|w\|^2$，约束 $y_i(w^\top\phi(x_i)+b)\ge1$（$y_i\in\{\pm1\}$）。拉格朗日函数
$$\mathcal L(w,b,\alpha)=\frac12\|w\|^2-\sum_{i=1}^n\alpha_i\big[y_i(w^\top\phi(x_i)+b)-1\big],\quad\alpha_i\ge0.$$
对 $w,b$ 求偏导置零得 $w=\sum_i\alpha_iy_i\phi(x_i)$、$\sum_i\alpha_iy_i=0$。代回得对偶
$$\max_{\alpha}\ \sum_{i}\alpha_i-\frac12\sum_{i,j}\alpha_i\alpha_jy_iy_jk(x_i,x_j)\quad\text{s.t.}\quad \sum_i\alpha_iy_i=0,\ \alpha_i\ge0.$$
这是一个凸二次规划（目标为 PSD 二次型的负，等价于最大化凹函数）。由 Slater 条件（约束严格可行）成立强对偶。KKT 条件包括互补松弛 $\alpha_i[y_i f(x_i)-1]=0$：$\alpha_i>0$ 的样本恰在间隔边界上，称**支持向量**；其余样本 $\alpha_i=0$ 不影响解。由 $f(x)=w^\top\phi(x)+b=\sum_i\alpha_iy_ik(x_i,x)+b$，预测 $\hat y=\operatorname{sign}(f(x))$；$b=y_k-\sum_i\alpha_iy_ik(x_i,x_k)$ 可从任一支持向量求得。间隔宽度为 $2/\|w\|$，最大化间隔等价于最小化 $\|w\|$。

软间隔版本把约束改为 $y_i(w^\top\phi(x_i)+b)\ge1-\xi_i,\ \xi_i\ge0$，目标加 $C\sum_i\xi_i$，对偶只多出箱约束 $0\le\alpha_i\le C$，$C$ 权衡间隔与违例。等价地，SVM 可写成正则化的 hinge 损失；hinge 在间隔 1 处不可导，是次梯度方法而非处处可微优化。注意：对偶中只出现 $k(x_i,x_j)$，这既是核技巧的直接体现，也是 SVM 可处理非线性边界的来源。

### 凸优化、对偶与 KKT

机器学习中大量问题写成 $\min_{\theta\in\Theta}F(\theta)$。**凸集**对任意两点连线封闭；**凸函数**满足 $f(tx+(1-t)y)\le tf(x)+(1-t)f(y)$。凸优化的任何局部极小都是全局极小，这解释了为什么凸问题有可靠算法与最优性证书。常用条件：$f$ 为 $\mu$-强凸（$\mu>0$）则唯一极小且 $f(y)\ge f(x)+\nabla f(x)^\top(y-x)+\frac{\mu}{2}\|y-x\|^2$；$L$-平滑（梯度 $L$-Lipschitz）则 $f(y)\le f(x)+\nabla f(x)^\top(y-x)+\frac L2\|y-x\|^2$。非光滑凸函数用次梯度 $g\in\partial f(x)$（$f(y)\ge f(x)+g^\top(y-x)$）。条件数 $\kappa=L/\mu$：二次函数 $f=\frac12x^\top Qx$ 上梯度下降的最优收缩速度由 $\big(\frac{\kappa-1}{\kappa+1}\big)^2$ 给出（每步），病态问题慢正是因为 $\kappa$ 大。

一般约束问题 $\min f(x)$ s.t. $g_i(x)\le0,\ h_j(x)=0$ 的拉格朗日对偶为 $d(\nu,\lambda)=\inf_x\mathcal L(x,\nu,\lambda)$，对偶问题是 $\max_{\nu\ge0,\lambda}$；弱对偶 $d^*\le p^*$ 恒成立。若问题是凸的且满足 Slater 条件（存在严格内点）等约束规范，则强对偶成立。此时 Karush–Kuhn–Tucker 条件：原始可行、对偶可行、互补松弛 $\nu_i g_i(x)=0$、平稳性 $\nabla f+\sum\nu_i\nabla g_i+\sum\lambda_j\nabla h_j=0$ 是全局最优的充分（强对偶下也是必要）条件。SVM 正是“凸、Slater 成立、KKT 可解”的范例；而对偶在核方法中还有额外好处：把优化变量从高位/无穷维的 $w$ 换成 $n$ 个 $\alpha_i$，使核化成为可能。对偶目标只含 $y_i$ 与 Gram 矩阵，凸性保证了即使对偶不显式约束 PSD，最优解也可由二次规划求得。

### 计算与扩展

直接求解核方法需要构造 $n\times n$ 的 $K$，内存 $O(n^2)$，稠密线性/二次求解约 $O(n^3)$；$n$ 大时必须近似。**Nyström 方法**取 $m\ll n$ 个诱导点 $z_1,\dots,z_m$，用 $K_{nm}K_{mm}^{-1}K_{mn}$ 逼近 $K$，把岭回归等降到 $O(nm^2+m^3)$。**随机傅里叶特征**用带随机相位的余弦近似高斯核，令 $\omega\sim\mathcal N(0,2\gamma I)$、$b\sim U[0,2\pi]$，$z(x)=\sqrt{2/m}\big(\cos(\omega_1^\top x+b_1),\dots,\cos(\omega_m^\top x+b_m)\big)$，则 $\mathbb E[z(x)^\top z(x')]=k(x,x')$，从而用线性方法在 $m$ 维上近似核方法。核矩阵还可以是数据依赖的：深度学习中的神经正切核（NTK）把网络训练在无限宽极限下化为核回归，是连接核方法与深度学习的桥梁。

## 关键推导与直觉

**1. 表示定理的正交分解。** 设 $f$ 为 RKHS 中任意函数，$V=\overline{\operatorname{span}}\{k(\cdot,x_1),\dots,k(\cdot,x_n)\}$，写 $f=f_V+f_\perp$。再生性 $f(x_i)=\langle f,k(\cdot,x_i)\rangle$ 说明 $f_\perp$ 在所有 $x_i$ 处取值为 0，因此经验损失 $\sum\ell_i(y_i,f(x_i))$ 不变；而 $\|f\|_{\mathcal H_k}^2=\|f_V\|^2+\|f_\perp\|^2$。若 $f_\perp\ne0$，去掉它严格减小（$\Omega$ 非减时至少不增）目标。所以极小解只需在 $V$ 中找，且 $V$ 由 $n$ 个核函数张成，参数从无穷维降到 $n$ 维。这个论证也解释了为什么“核方法 = 有限维对偶化的无穷维线性模型”。

**2. SVM 对偶的推导。** $\mathcal L=\frac12\|w\|^2-\sum\alpha_iy_iw^\top\phi(x_i)-\sum\alpha_iy_ib+\sum\alpha_i$。令 $\partial\mathcal L/\partial b=0$ 得 $\sum\alpha_iy_i=0$；令 $\partial\mathcal L/\partial w=0$ 得 $w=\sum\alpha_iy_i\phi(x_i)$。把 $w$ 代回：$\frac12\|w\|^2=\frac12\sum_{ij}\alpha_i\alpha_jy_iy_jk(x_ij)$，交叉项为 $-\sum_{ij}\alpha_i\alpha_jy_iy_jk(x_ij)=-2\cdot\frac12\sum_{ij}\dots$，所以 $\frac12\|w\|^2-\sum\alpha_iy_iw^\top\phi(x_i)=-\frac12\sum_{ij}\alpha_i\alpha_jy_iy_jk(x_ij)$，最后加上 $\sum\alpha_i$ 得对偶目标。KKT 的平稳性条件给出 $w,b$ 的表达式，互补松弛说明只有间隔边界上的点（在软间隔中还包括被误分类/越界的点）有非零 $\alpha_i$——这既体现了“支持向量决定边界”的稀疏性，也说明远离边界的样本在增加或删除时不影响解。几何上，最优超平面是两类凸包之间间隔最大的分离超平面，支持向量张成凸包的最近点。

**3. Mercer 与 RKHS。** 对 PSD 核，积分算子 $(Tf)(x)=\int k(x,x')f(x')\,d\mu(x')$ 是紧自伴算子，特征值 $\lambda_m\ge0$；Mercer 定理给出 $k$ 的一致收敛特征展开。于是定义 RKHS 中内积 $\langle\sum a_m\psi_m,\sum b_m\psi_m\rangle_{\mathcal H_k}=\sum a_mb_m/\lambda_m$，并令 $\phi(x)=(\sqrt{\lambda_m}\psi_m(x))_m$，可验证 $\langle\phi(x),\phi(x')\rangle=k(x,x')$；再生性 $f(x)=\langle f,k(\cdot,x)\rangle$ 是这一构造的直接推论。对 $k$ 不显式分解时，也可用 Aronszajn 的抽象构造（由 $k(\cdot,x)$ 张成的空间完备化）得到同一个 RKHS。理解要点：**核决定的是函数的平滑性/相似性先验**——RBF 核大 $\gamma$ 使邻近点相似、函数更曲折；核是“无穷维特征空间的内积”，而非“某个特定坐标表示”。

## 常见误区

- **误区：只要“某个对称函数”不能显式写出特征映射就不是合法核。** → 正解：核的合法性等价于 Gram 矩阵对所有样本 PSD；高斯、Laplace 核都有无穷维特征映射，不显式写出并不影响合法性。
- **误区：核方法本质上比神经网络“浅”，只能做线性模型的事。** → 正解：核方法是在无穷维特征空间里做线性模型（等价于原空间的非线性模型）；SVM、核岭回归、核 PCA 都是非线性方法，且可由表示定理把无穷维化为 $n$ 维。
- **误区：SVM 对偶里所有样本都是支持向量，用全部数据计算 $w$。** → 正解：互补松弛 $\alpha_i[y_if(x_i)-1]=0$ 说明仅有间隔边界上的（软间隔中还有越界）样本有 $\alpha_i>0$；$b$ 可由任一支持向量求得。
- **误区：只要原问题不是凸的，对偶就无用；或者对偶最优总等于原最优。** → 正解：弱对偶恒成立，但对偶间隙一般非零；强对偶需要凸性与约束规范（如 Slater）。SVM 的强对偶来自凸二次规划且 Slater 条件成立。
- **误区：正则化参数 $C$ 越大模型越好、间隔越“宽”。** → 正解：$C$ 大惩罚违例、拟合训练集更狠，倾向于小间隔、过拟合；$C$ 小容忍更多违例，间隔（软）更大、正则更强，但可能欠拟合。需与核参数（如 $\gamma$）一起用验证集选。
- **误区：核矩阵 $K$ 半正定只是技术条件。** → 正解：它正是“存在某个特征空间使 $k$ 为内积”的条件；若 $K$ 有负特征值，对偶目标无上界（或不再是凸 QP），算法失效。

## 自查问题

1. 对 $x,z\in\mathbb R^2$ 展开多项式核 $(1+x^\top z)^2$，写出特征映射 $\phi(x)$ 与显式特征空间维数；为什么该核是正定的？（对应 kernel-methods#1）
2. 一维数据正类 $x=1$、负类 $x=-1$：求硬间隔 SVM 的最大间隔及此时 $(w,b)$；几何间隔与间隔宽度如何计算？（对应 kernel-methods#2）
3. 什么是正定核（Mercer 核）？高斯核、多项式核、正定核之和是否正定？为什么 $-\|x-z\|^2$ 不能作为核？（对应 kernel-methods#3）
4. 写出表示定理并证明：再生核 Hilbert 空间中“经验损失 + 正则项”的最优解落在训练样本张成的子空间内；正交分解在哪一步起作用？（对应 kernel-methods#4）
5. 核技巧为什么能避免显式构造高维特征映射？核方法的时间/存储复杂度是多少？Nyström 与随机傅里叶特征各自如何降低复杂度、引入什么近似误差？（对应 kernel-methods#5）
