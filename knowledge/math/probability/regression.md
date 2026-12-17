---
id: math/probability/regression
title: 回归分析初步
subject: math
course: 概率论与数理统计
courseSlug: probability
order: 9
difficulty: 3
prerequisites: [math/probability/parameter-estimation]
related: []
tags: [回归分析, 最小二乘, 线性回归, 相关系数]
---

# 回归分析初步

## 定位

回归分析研究变量之间的定量依赖关系，是数理统计中最常用的建模工具。本节点以一元线性回归为主线：建立模型、用最小二乘估计参数、用平方和分解与 $F$/$t$ 检验评价模型，并说明相关系数与回归的关系以及预测方法。它综合了期望、方差、参数估计与假设检验，也指向多元回归与更一般的统计建模。

## 知识清单

- 函数关系与相关关系的区别
- 一元线性回归模型及其基本假设
- 最小二乘估计与正规方程
- 回归系数的性质与误差方差估计
- 平方和分解与决定系数 $R^2$
- 回归系数的显著性检验（$t$ 检验、$F$ 检验）
- 样本相关系数及其与简单线性回归的关系
- 预测：点预测、置信区间与预测区间
- 多元线性回归的最小二乘形式（了解）
- 回归分析中的注意事项与常见陷阱

## 核心内容

### 1. 一元线性回归模型

设变量 $Y$ 与可控变量 $x$ 之间近似线性相关，建立模型

$$
Y=\beta_0+\beta_1x+\varepsilon,
$$

其中 $\beta_0$ 为截距、$\beta_1$ 为斜率（回归系数），$\varepsilon$ 为随机误差。基本假设通常为：

$$
E(\varepsilon)=0,\qquad \operatorname{Var}(\varepsilon)=\sigma^2,\qquad
\varepsilon_1,\dots,\varepsilon_n\text{ 相互独立}
$$

（做区间估计与检验时还假设 $\varepsilon_i\sim N(0,\sigma^2)$）。于是 $E(Y)=\beta_0+\beta_1x$，$\operatorname{Var}(Y)=\sigma^2$。模型刻画的是"给定 $x$ 时 $Y$ 的平均值随 $x$ 线性变化"，而非 $Y$ 与 $x$ 的确定性函数关系。

### 2. 最小二乘估计

给定样本 $(x_i,y_i)$，$i=1,\dots,n$，选择 $\beta_0,\beta_1$ 使残差平方和

$$
Q(\beta_0,\beta_1)=\sum_{i=1}^n\big(y_i-\beta_0-\beta_1x_i\big)^2
$$

达到最小，得到的 $\hat\beta_0,\hat\beta_1$ 称为最小二乘估计。对 $\beta_0,\beta_1$ 分别求偏导并令其为零，得正规方程

$$
\begin{cases}
n\beta_0+\beta_1\sum x_i=\sum y_i,\\[2mm]
\beta_0\sum x_i+\beta_1\sum x_i^2=\sum x_iy_i.
\end{cases}
$$

解得

$$
\hat\beta_1=\frac{L_{xy}}{L_{xx}},\qquad
\hat\beta_0=\bar y-\hat\beta_1\bar x,
$$

其中

$$
L_{xx}=\sum_{i=1}^n(x_i-\bar x)^2,\qquad
L_{xy}=\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y).
$$

回归直线（经验回归方程）为 $\hat y=\hat\beta_0+\hat\beta_1x$。残差 $e_i=y_i-\hat y_i$，且由正规方程有 $\sum e_i=0$、$\sum x_ie_i=0$。

**性质**（在模型假设下）：$\hat\beta_0,\hat\beta_1$ 分别是 $\beta_0,\beta_1$ 的无偏估计；

$$
\operatorname{Var}(\hat\beta_1)=\frac{\sigma^2}{L_{xx}},\qquad
\operatorname{Var}(\hat\beta_0)=\sigma^2\left(\frac1n+\frac{\bar x^2}{L_{xx}}\right).
$$

误差方差 $\sigma^2$ 的无偏估计为

$$
\hat\sigma^2=\frac{Q_e}{n-2},\qquad Q_e=\sum e_i^2=\sum(y_i-\hat y_i)^2,
$$

分母是 $n-2$ 而不是 $n$，因为估计了 $\beta_0,\beta_1$ 两个参数，损失两个自由度。

### 3. 平方和分解与显著性检验

在模型含截距的条件下，总平方和可以分解为

$$
\underbrace{\sum(y_i-\bar y)^2}_{SST}
=\underbrace{\sum(\hat y_i-\bar y)^2}_{SSR}
+\underbrace{\sum(y_i-\hat y_i)^2}_{SSE}.
$$

$SST$ 是 $Y$ 的总波动，$SSR$ 是回归能解释的波动，$SSE$ 是未解释的残差波动。定义**决定系数**

$$
R^2=\frac{SSR}{SST}=1-\frac{SSE}{SST},\qquad 0\le R^2\le1.
$$

$R^2$ 表示 $Y$ 的总变异中被回归模型解释的比例；$R^2$ 接近 1 说明拟合优度较高，但不代表因果关系或模型一定正确。模型中的自变量越多，$R^2$ 通常不减，因此多元回归常用调整 $R^2$。

**显著性检验**：检验 $H_0:\beta_1=0$（$x$ 对 $Y$ 无线性影响）。

- $t$ 检验：$H_0$ 下
$$
t=\frac{\hat\beta_1}{\hat\sigma/\sqrt{L_{xx}}}\sim t(n-2).
$$
双侧拒绝域 $|t|\ge t_{\alpha/2}(n-2)$。
- $F$ 检验：$H_0$ 下
$$
F=\frac{SSR/1}{SSE/(n-2)}\sim F(1,n-2),
$$
拒绝域 $F\ge F_\alpha(1,n-2)$。在简单线性回归中 $F=t^2$，两种检验等价。

### 4. 相关系数

样本相关系数

$$
r=\frac{L_{xy}}{\sqrt{L_{xx}L_{yy}}},\qquad
L_{yy}=\sum(y_i-\bar y)^2,
$$

满足 $-1\le r\le1$。$r$ 度量 $X,Y$ 之间**线性**相关的方向与强度：$r>0$ 正相关，$r<0$ 负相关，$r$ 接近 $\pm1$ 表示点近似落在一条直线上。简单线性回归中

$$
\hat\beta_1=r\frac{\sqrt{L_{yy}}}{\sqrt{L_{xx}}},\qquad R^2=r^2.
$$

因此 $\hat\beta_1$ 的符号与 $r$ 相同，$t$ 检验 $H_0:\beta_1=0$ 与检验 $H_0:\rho=0$（总体相关系数为 0）等价，统计量为

$$
t=\frac{r\sqrt{n-2}}{\sqrt{1-r^2}}\sim t(n-2).
$$

但相关与回归仍有区别：相关系数对称地度量"线性伴随"，回归则刻画"给定 $x$ 时 $y$ 的条件均值"并允许预测；$x,y$ 交换后回归方程一般不同，而 $r$ 不变。

### 5. 预测

给定新观测 $x_0$，点预测为

$$
\hat y_0=\hat\beta_0+\hat\beta_1x_0.
$$

**均值响应的置信区间**针对 $E(Y|x_0)=\beta_0+\beta_1x_0$，其估计方差为

$$
\operatorname{Var}(\hat y_0)=\sigma^2\left(\frac1n+\frac{(x_0-\bar x)^2}{L_{xx}}\right).
$$

**新观测值的预测区间**还要加上新观测自身的随机误差 $\varepsilon_0$，方差为 $\sigma^2+\operatorname{Var}(\hat y_0)$，因此预测区间比均值置信区间更宽。两者都以 $\hat y_0$ 为中心，用 $t(n-2)$ 分位数构造。$x_0$ 离 $\bar x$ 越远，区间越宽；在样本范围之外预测（外推）风险很大。

### 6. 多元线性回归（了解）

设 $Y=\beta_0+\beta_1x_1+\dots+\beta_px_p+\varepsilon$，用矩阵记号 $Y=X\beta+\varepsilon$，其中 $X$ 为 $n\times(p+1)$ 设计矩阵。最小二乘估计为

$$
\hat\beta=(X^TX)^{-1}X^TY,
$$

要求 $X$ 列满秩（否则 $(X^TX)^{-1}$ 不存在，需用广义逆或删去共线变量）。误差方差的无偏估计为 $\hat\sigma^2=\frac{SSE}{n-p-1}$；$R^2$ 与调整 $R^2$ 的定义同上，调整 $R^2=1-\frac{SSE/(n-p-1)}{SST/(n-1)}$。逐步引入变量时 $R^2$ 不减，但调整 $R^2$ 可能下降，这提醒我们"模型越复杂不一定越好"。

## 关键推导与直觉

**正规方程的来源**：$Q$ 是 $\beta_0,\beta_1$ 的二次函数，令偏导为零得到唯一极值点（当 $L_{xx}>0$ 时）。几何上，最小二乘是把观测向量 $y$ 投影到由全 1 向量与 $x$ 向量张成的子空间上，$\hat y$ 是投影，残差 $e$ 与子空间正交——这正是正规方程 $\sum e_i=0$、$\sum x_ie_i=0$ 的含义。所以最小二乘就是"正交投影"。

**平方和分解为何成立**：在含截距时 $e\perp(\mathbf 1,x)$，特别地 $\sum e_i(\hat y_i-\bar y)=0$，于是

$$
\sum(y_i-\bar y)^2=\sum[(\hat y_i-\bar y)+e_i]^2
=\sum(\hat y_i-\bar y)^2+\sum e_i^2.
$$

交叉项因正交性消失。若模型不含截距，这个分解一般不再成立，$R^2$ 的定义也需调整。

**相关系数与斜率的关系**：$\hat\beta_1=r\frac{s_y}{s_x}$（$s_x,s_y$ 为样本标准差）。所以 $r$ 衡量"线性关联强度"，而斜率还依赖两变量的单位与尺度。换单位只会改变 $\hat\beta_1$ 与 $r$ 无关的数字尺度，$r$ 不变。

## 常见误区

- **误区：回归分析可以证明因果关系。** → 正解：回归只刻画统计关联与条件均值关系；因果推断需要设计（随机化、控制混杂）或因果模型，观察数据上的高 $R^2$ 不能说明因果。
- **误区：相关系数 $r$ 很大就说明 $X$ 与 $Y$ 有强线性关系，$r$ 小就说明没有关系。** → 正解：$r$ 只度量线性关系；$Y=X^2$ 且 $X$ 对称时 $r=0$，但存在完全非线性关系。
- **误区：$R^2$ 越大，模型越好。** → 正解：$R^2$ 随自变量增多而不减，可能因过拟合而虚高；应看调整 $R^2$、残差诊断、预测能力与模型合理性。
- **误区：预测区间与均值置信区间相同。** → 正解：预测区间还要包含新观测的随机误差，因而更宽；两者用途不同。
- **误区：可以用回归方程在样本范围之外随意外推。** → 正解：外推时线性关系未必成立，且预测区间迅速变宽，外推结果不可靠。
- **误区：误差方差估计 $Q_e/(n-2)$ 的分母是 $n$。** → 正解：估计了两个回归参数，自由度损失 2，故用 $n-2$；用 $n$ 会低估 $\sigma^2$。
- **误区：$t$ 检验与 $F$ 检验在简单线性回归中不同，结论可能矛盾。** → 正解：简单线性回归中 $F=t^2$，两检验等价；多元回归中 $F$ 检验的是"所有斜率同时为 0"，与单个 $t$ 检验不同。

## 自查问题

1. 由最小二乘原理推出 $\hat\beta_1=L_{xy}/L_{xx}$ 与 $\hat\beta_0=\bar y-\hat\beta_1\bar x$。
2. 写出 $SST=SSR+SSE$ 成立的条件，并解释 $R^2$ 的意义。
3. 说明 $\hat\beta_1$ 的 $t$ 检验与模型 $F$ 检验的关系，在简单线性回归下为何等价。
4. 预测区间为什么比均值的置信区间宽？$x_0$ 远离 $\bar x$ 时区间如何变化？
5. 样本相关系数 $r$ 与回归斜率 $\hat\beta_1$ 有什么联系与区别？

（答案与解析见对应习题：`math/probability/regression#1` 等。）
