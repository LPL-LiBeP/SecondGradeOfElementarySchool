---
id: cs/machine-learning-theory/statistical-learning
title: 统计学习框架
subject: cs
course: 机器学习理论
courseSlug: machine-learning-theory
order: 1
difficulty: 4
prerequisites: [cs/machine-learning/basics]
related: []
tags: [统计学习, 经验风险, 假设类, PAC学习]
---

# 统计学习框架

## 定位

本节点是“机器学习理论”课程的入口：把有限样本学习写成概率问题——真实风险 $R$、经验风险 $\hat R_S$、假设类 $\mathcal H$ 与 ERM 估计，然后问“经验风险离真实风险有多远、需要多少样本才能保证误差不超过 $\varepsilon$”。答案的雏形是浓度不等式 + 一致收敛 + 有限假设类界；它给出 PAC 学习与样本复杂度的第一组定理，也暴露出有限类分析的局限，从而引出后续的 VC 维、Rademacher 复杂度与算法稳定性。

## 知识清单

- 统计学习问题的形式化：数据分布、损失、假设类、风险、经验风险、ERM
- Bayes 风险与 Bayes 最优预测；不可约噪声
- 超额风险的近似误差–估计误差分解；ERM 的 oracle inequality
- 集中不等式：Markov、Chebyshev、Hoeffding；并集界（union bound）
- 一致收敛（uniform convergence）与 ERM 的泛化保证
- 有限假设类的泛化界与样本复杂度
- PAC 学习：$(\varepsilon,\delta)$-PAC、可实现与不可知（agnostic）PAC、一致性
- 结构风险最小化（SRM）与正则化 ERM
- 没有免费午餐（No Free Lunch）
- 有限类方法的局限与后续推广方向

## 核心内容

### 学习问题的概率形式化

设输入空间 $\mathcal X$、标签空间 $\mathcal Y$（分类时 $\mathcal Y=\{-1,+1\}$ 或 $\{1,\dots,K\}$），样本 $S=\{(x_i,y_i)\}_{i=1}^n$ 独立同分布地来自未知分布 $\mathcal D$ 于 $\mathcal X\times\mathcal Y$。损失函数 $\ell:\mathcal Y\times\mathcal Y\to[0,1]$（理论分析常要求有界，如 $0$-$1$ 损失或截断损失）。假设类 $\mathcal H$ 是允许选择的预测器集合。定义
$$R(h)=\mathbb E_{(X,Y)\sim\mathcal D}[\ell(h(X),Y)],\qquad \hat R_S(h)=\frac1n\sum_{i=1}^n\ell(h(x_i),y_i),$$
学习算法 $A$ 是从样本 $S$ 到假设 $h$ 的映射。**ERM** 取 $\hat h_S\in\arg\min_{h\in\mathcal H}\hat R_S(h)$。目标是让 $R(\hat h_S)$ 小——注意优化的是 $\hat R_S$，要保证的是 $R$。

一个关键观察：$S$ 随机，所以 $\hat h_S$ 是随机变量。任何关于 $R(\hat h_S)$ 的陈述都是“以至少 $1-\delta$ 的概率成立”的高概率陈述，或关于 $\mathbb E_S[R(\hat h_S)]$ 的期望陈述。样本复杂度 $n(\varepsilon,\delta)$ 定义为：对任意 $\mathcal D$，当 $n\ge n(\varepsilon,\delta)$ 时算法以概率至少 $1-\delta$ 输出风险在最优值 $\varepsilon$ 以内的假设。

### Bayes 风险与误差分解

先看无限大的假设类（所有可测函数）能达到什么。对固定的 $x$ 与 $0$-$1$ 损失，记 $\eta(x)=P(Y=1\mid X=x)$。任意预测器的条件风险为 $\eta(x)\mathbf 1\{h(x)=0\}+(1-\eta(x))\mathbf 1\{h(x)=1\}$，取 $h^*(x)=\mathbf 1\{\eta(x)\ge1/2\}$ 时达到最小值 $\min(\eta(x),1-\eta(x))$。积分得 **Bayes 风险**
$$R^*=\mathbb E_X[\min(\eta(X),1-\eta(X))].$$
条件风险之所以逐点最小，是因为决策在每个 $x$ 上互不影响，逐点取最优即全局最优（可测选择问题在标准条件下可处理）。$R^*$ 中包含标签本身随机性带来的不可约误差；若对每个 $x$ 标签都是确定的，$R^*=0$。Bayes 最优预测器未必在 $\mathcal H$ 中，因此定义 $\mathcal H$ 的最优风险 $R_{\mathcal H}=\inf_{h\in\mathcal H}R(h)$，显然 $R_{\mathcal H}\ge R^*$。

设 $\hat h$ 是任意由数据选出的假设，则
$$R(\hat h)-R^*=\underbrace{\big(R(\hat h)-R_{\mathcal H}\big)}_{\text{估计误差/超额风险（相对 }\mathcal H\text{）}}+\underbrace{\big(R_{\mathcal H}-R^*\big)}_{\text{近似误差}}.$$
近似误差只由 $\mathcal H$ 决定，与样本量无关：$\mathcal H$ 越小，$R_{\mathcal H}$ 越大；估计误差则随 $\mathcal H$ 变大而更难控制（数据不足以区分好假设与坏假设）。统计学习理论主要研究估计误差的界；近似误差由模型选择与结构设计来平衡（如 SRM）。

### 浓度不等式与一致收敛

对固定 $h$，$\ell(h(X_i),Y_i)\in[0,1]$ 是独立同分布有界随机变量，其均值是 $R(h)$。**Hoeffding 不等式**给出
$$\mathbb P_S\big(|\hat R_S(h)-R(h)|\ge\varepsilon\big)\le2e^{-2n\varepsilon^2}.$$
因此对单个固定假设，$n$ 只需 $O(\log(1/\delta)/\varepsilon^2)$ 就能达到 $\varepsilon$ 精度。但 $\hat h$ 依赖整个样本，不能直接对固定 $h$ 用该不等式——必须让界对 $\mathcal H$ 中所有 $h$ **同时**成立。事件 $\{\exists h\in\mathcal H:|\hat R_S(h)-R(h)|>\varepsilon\}$ 是各假设上坏事件的并集，由**并集界**
$$\mathbb P(S)\le\sum_{h\in\mathcal H}\mathbb P_h(S)\le2|\mathcal H|e^{-2n\varepsilon^2}.$$
令右端不超过 $\delta$，解得
$$\varepsilon=\sqrt{\frac{\ln(2|\mathcal H|/\delta)}{2n}}\quad\Longrightarrow\quad
\mathbb P\Big(\forall h\in\mathcal H,\ |R(h)-\hat R_S(h)|\le\varepsilon\Big)\ge1-\delta.$$
这就是有限假设类的**一致收敛**（uniform convergence）界。它不依赖数据分布的具体形状，只依赖 $\mathcal H$ 的大小：$\ln|\mathcal H|$ 起“复杂度”的作用。

由一致收敛立刻得到 ERM 的 **oracle inequality**：以至少 $1-\delta$ 的概率，
$$R(\hat h_S)\le\hat R_S(\hat h_S)+\varepsilon\le\hat R_S(h^*_S)+\varepsilon\le R(h^*_S)+2\varepsilon\qquad(h^*_S\in\arg\min_{\mathcal H}R).$$
第一、三个不等式来自一致收敛，第二个来自 ERM 的定义。于是 $\hat h_S$ 的期望风险在 $2\varepsilon$ 内接近 $\mathcal H$ 中最好的风险。对任意固定 $\varepsilon,\delta$，要求上式成立需
$$n\ge\frac{\ln(2|\mathcal H|/\delta)}{2\varepsilon^2},$$
这是有限类的**样本复杂度**上界：$\varepsilon$ 以 $1/\varepsilon^2$ 影响，$\delta$ 以对数影响，$|\mathcal H|$ 也以对数影响。连续损失或期望风险版本可用对称化/经验过程得到，不在本节点展开。

### PAC 学习、可实现与不可知

**PAC（Probably Approximately Correct）学习**把上述保证抽象成定义。称算法 $A$ 不可知 PAC 学习假设类 $\mathcal H$（对损失 $\ell$），若存在多项式 $n(\varepsilon,\delta)$ 使得对任意 $\varepsilon,\delta>0$、任意分布 $\mathcal D$，只要 $n\ge n(\varepsilon,\delta)$，就有
$$\mathbb P_{S\sim\mathcal D^n}\Big(R(A(S))\le\inf_{h\in\mathcal H}R(h)+\varepsilon\Big)\ge1-\delta.$$
若额外假设数据**可实现**：存在 $h^*\in\mathcal H$ 使 $R(h^*)=0$（如无噪声二分类），则标准更弱：$R(A(S))\le\varepsilon$ 即可，称为可实现 PAC 学习。不可知情形允许标签噪声与模型误设，更接近实践。$A$ 的样本复杂度是使 $(\varepsilon,\delta)$-PAC 成立所需的最小样本数。若对每个 $\varepsilon,\delta$ 都存在有限样本复杂度（允许任意依赖），称 $\mathcal H$ 可 PAC 学习；有限 $\mathcal H$ 由上一节的界立即不可知 PAC 可学。**可用有限样本以高概率学好的类必须具有受控的复杂度**，这正是后续 VC 维与 Rademacher 复杂度的主题。

关于“一致收敛是否为必要”：对 ERM 而言，一致收敛足以给出保证，但并非所有学习算法都靠一致收敛（例如算法稳定性直接控制 $R(A(S))-\hat R_S(A(S))$）。有限类的一致收敛界通常偏松，也忽略了算法与数据分布的结构；它给的是最坏情形保证。

### 结构风险最小化、正则化与一致性

模型选择要在近似误差与估计误差间折中。有限多个候选假设类 $\mathcal H_1\subset\mathcal H_2\subset\cdots$ 时，**结构风险最小化（SRM）**选择
$$\hat h=\arg\min_{k}\Big(\hat R_S(h_k)+\text{复杂度项}(k,n,\delta)\Big),$$
其中复杂度项随 $\mathcal H_k$ 增大而增大（如 $\sqrt{\ln(2|\mathcal H_k|/\delta)/(2n)}$），由并集界和模型选择理论可给出保证。$L_1/L_2$ 正则化、早停、dropout 等可看作对假设类施加软约束或选择不同复杂度级别的机制。另一种思路是**算法稳定性**：若将训练集替换一个样本只使输出风险改变很小，则可用 McDiarmid 不等式证明泛化界，这对正则化 ERM 与 SGD 很有用，并能处理很多无限假设类。

**一致性**指随着 $n\to\infty$，$R(\hat h_S)\to R_{\mathcal H}$（或 $R^*$）；若进一步有收敛速度（如 $O(n^{-1/2})$）则称有学习速率。ERM 在适当的假设类条件下是一致的（例如 $\mathcal H$ 具有有限 VC 维或满足某些紧性条件）；但仅凭“算法在训练集上越来越好”不能推出一致性。**没有免费午餐（No Free Lunch）**：若对数据分布不做任何假设、所有可能的标签函数等概率出现，则任何算法在未观测点上的期望误差都相同；换言之，在所有分布上“都一样好”的普适学习器不存在。这并不与 PAC 矛盾的根源在于：PAC 要求对 $\mathcal H$ 中所有目标都成立，而“在每个分布上期望很小”的要求更强且被证明不可能；PAC 分析通过限制 $\mathcal H$（或容量）换取一致保证，代价是近似误差。

### 有限类方法的局限

有限类界告诉我们“容量（$\ln|\mathcal H|$）+ 样本量决定泛化”，但深度网络的 $\mathcal H$ 连续且巨大甚至 VC 维无界，$\ln|\mathcal H|$ 无法直接说有意义；界也很松（例如对线性分类器，有限类界给出的样本量远大于实际需要）。后续节点用 VC 维（衡量无限类在有限样本上能打散多少点）、Rademacher 复杂度（数据依赖的随机符号相关性）、覆盖数、边缘与范数界来推广。另一个重要事实是：一致收敛虽是 ERM 泛化的充分条件，却不是必要条件——深度学习中的“过参数化仍泛化”和“双下降”说明最坏情形一致收敛不能解释所有现象，需要隐式正则、稳定性与分布假设等更细的工具。

## 关键推导与直觉

**1. 有限类一致收敛界与 ERM oracle inequality。** 固定 $h$，由 Hoeffding（有界独立同分布）得 $\mathbb P(\exists?)$：$\mathbb P(|\hat R_S(h)-R(h)|>\varepsilon)\le2e^{-2n\varepsilon^2}$。对所有 $h$ 取并集界得 $\mathbb P(\sup_{h\in\mathcal H}|\hat R_S(h)-R(h)|>\varepsilon)\le2|\mathcal H|e^{-2n\varepsilon^2}$。令右端 $\le\delta$ 得 $\varepsilon=\sqrt{\ln(2|\mathcal H|/\delta)/(2n)}$。在该高概率事件下，对 ERM $\hat h$：$R(\hat h)\le\hat R(\hat h)+\varepsilon\le\hat R(h^*_{\mathcal H})+\varepsilon\le R(h^*_{\mathcal H})+\varepsilon+\varepsilon$。整个推导只用了 Hoeffding 与并集界，因而对任何分布成立。直觉：$\hat R(h)$ 是对每个 $h$ 的带噪观测；只要对所有 $h$ 的噪声都统一小于 $\varepsilon$，最小化带噪值就近似最小化真值。样本量、容量与精度之间的 $\sqrt{\cdot}$ 权衡就来自这里。

**2. Bayes 最优分类器。** 对 $0$-$1$ 损失，$R(h)=\mathbb E_X[\eta(X)\mathbf 1\{h(X)=0\}+(1-\eta(X))\mathbf 1\{h(X)=1\}]$。对每个 $x$，两个可取值的代价分别是 $1-\eta(x)$ 与 $\eta(x)$，取较小者即 $h^*(x)=\mathbf 1\{\eta(x)\ge1/2\}$，对应条件风险 $\min(\eta,1-\eta)$。由于每个 $x$ 的决策不影响其他 $x$，逐点最优即全局最优。Bayes 风险中的不可约部分是标签噪音的下界，也解释了为何任何模型都不可能有低于此的误差。

**3. PAC 样本复杂度为何是 $\Theta(\log|\mathcal H|/\varepsilon^2)$ 的量级。** 由界 $2|\mathcal H|e^{-2n\varepsilon^2}\le\delta$ 解出 $n\ge\ln(2|\mathcal H|/\delta)/(2\varepsilon^2)$。$\varepsilon$ 的平方反比来自 Hoeffding 的指数是 $n\varepsilon^2$；$\log|\mathcal H|$ 来自并集界（每多一个假设，需要多 $\log$ 倍的置信度来同时控制），因此“假设类每翻一倍，样本只需多一个常数”。样本复杂度对 $\delta$ 是 $\log(1/\delta)$，这让 95% 与 99% 的置信度所需样本相差不大，但 $\varepsilon$ 减半样本约增四倍。这些标度在更一般的复杂度度量下仍成立，是理解泛化界的关键直觉。

## 常见误区

- **误区：只要训练误差很小，ERM 就一定有好的泛化。** → 正解：必须有对假设类的一致控制；有限类界中需要 $n$ 足够大或 $|\mathcal H|$ 足够小，单靠训练误差无法约束 $R(\hat h)-R(\hat h)$。
- **误区：PAC 保证“以高概率误差为零”，或置信度 $\delta$ 与精度 $\varepsilon$ 可混为一谈。** → 正解：PAC 是“以至少 $1-\delta$ 的概率，误差至多 $\varepsilon$”；$\delta$ 是失败概率，$\varepsilon$ 是精度，二者的样本复杂度标度不同。
- **误区：假设类越大越好，因为 $R_{\mathcal H}$ 更小。** → 正解：近似误差下降的同时估计误差上升（容量变大）；需要在两者间权衡，否则会过拟合。
- **误区：一致收敛是 ERM 泛化的必要条件。** → 正解：它只是充分条件；算法稳定性、隐式正则等能在不一致收敛的情况下仍给出好的风险界。
- **误区：有限类界能直接用于神经网络，或者这界说明神经网络不能泛化。** → 正解：$\ln|\mathcal H|$ 对连续/巨大的类不能直接使用；有限类分析只是起点，需要 VC 维、Rademacher 复杂度或范数/算法角度的工具。
- **误区：没有免费午餐说明“学习不可能”。** → 正解：它说明没有对一切分布都最优的算法；实际的假设类、结构偏置与数据分布假设使学习成为可能并决定泛化。
- **误区：Bayes 最优是理论上不可达到的，所以不必关心。** → 正解：Bayes 风险是误差的不可约下界，可用它判断模型已接近最优还是仍有改进空间（当 $\eta$ 已知时）。

## 自查问题

1. PAC 学习框架中 $(\varepsilon,\delta)$ 的准确含义是什么？两者分别约束误差与失败概率的什么事件？（对应 statistical-learning#1）
2. 有限假设类 $|\mathcal H|=1000$、$n=10^4$、$\delta=0.05$ 时，用 Hoeffding 联合界求 $\varepsilon$；它如何随 $|\mathcal H|$、$\delta$、$n$ 变化？（对应 statistical-learning#2）
3. 设 $\mathcal H$ 有限、损失取值于 $[0,1]$，证明以至少 $1-\delta$ 的概率对所有 $h\in\mathcal H$ 一致有 $R(h)\le\widehat R_S(h)+\varepsilon$；写出 Hoeffding 与并集界的每一步。（对应 statistical-learning#3）
4. 近似误差与估计误差分别由什么决定？为什么更大的假设类不一定带来更小的超额风险？（对应 statistical-learning#4）
5. 分别写出可实现 PAC 与不可知 PAC 的学习保证；为什么不可知情形不能要求 ERM 找到零误差假设，Bayes 风险 $R^*$ 起什么作用？（对应 statistical-learning#5）
