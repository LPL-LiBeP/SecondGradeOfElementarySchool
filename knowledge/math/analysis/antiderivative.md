---
id: math/analysis/antiderivative
title: 不定积分
subject: math
course: 数学分析
courseSlug: analysis
order: 6
difficulty: 2
prerequisites: [math/analysis/derivative]
related: [math/analysis/definite-integral]
tags: [不定积分, 换元积分, 分部积分, 有理函数积分]
---

# 不定积分

## 定位

不定积分是求导的逆运算：已知变化率，找回原函数。它一方面衔接导数与微分，另一方面为定积分的 Newton–Leibniz 公式做准备。核心不是背公式，而是掌握把陌生积分转化为基本积分表的几类手段：凑微分、换元、分部、部分分式。

## 知识清单

- 原函数与不定积分的定义、记号与相互关系
- 原函数存在定理；含第一类间断点的函数无原函数
- 基本积分表
- 第一类换元法（凑微分）
- 第二类换元法（三角代换、根式代换）
- 分部积分法
- 有理函数的积分（部分分式分解）
- 简单三角有理式与无理函数的积分
- 初等函数原函数未必仍为初等函数

## 核心内容

### 1. 原函数与不定积分

设 $f$ 定义在区间 $I$ 上。若 $F'(x)=f(x)$ 对一切 $x\in I$ 成立，则称 $F$ 是 $f$ 在 $I$ 上的一个原函数（antiderivative）。若 $F_1,F_2$ 都是 $f$ 的原函数，则 $(F_1-F_2)'=0$，由 Lagrange 中值定理知 $F_1-F_2$ 为常数。因此 $f$ 的全体原函数可以写成 $F(x)+C$，称为 $f$ 的不定积分：

$$
\int f(x)\,dx=F(x)+C.
$$

**原函数存在定理**：若 $f$ 在区间 $I$ 上连续，则 $f$ 在 $I$ 上有原函数（可由 $\Phi(x)=\int_a^x f(t)\,dt$ 构造，见定积分节点）。但"有原函数"并不要求连续：含第一类间断点的函数没有原函数，因为导函数具有介值性（Darboux 性质），不能有跳跃。还要注意：连续函数一定有原函数，但其原函数不一定是初等函数。

### 2. 基本积分表

由导数公式反读得到（$C$ 为任意常数）：

$$
\begin{aligned}
&\int x^\alpha\,dx=\frac{x^{\alpha+1}}{\alpha+1}+C\ (\alpha\ne-1),\qquad
\int\frac{dx}{x}=\ln|x|+C,\\
&\int a^x\,dx=\frac{a^x}{\ln a}+C,\qquad
\int e^x\,dx=e^x+C,\\
&\int\sin x\,dx=-\cos x+C,\qquad
\int\cos x\,dx=\sin x+C,\\
&\int\sec^2 x\,dx=\tan x+C,\qquad
\int\csc^2 x\,dx=-\cot x+C,\\
&\int\frac{dx}{1+x^2}=\arctan x+C,\qquad
\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C,\\
&\int\tan x\,dx=-\ln|\cos x|+C,\qquad
\int\sec x\,dx=\ln|\sec x+\tan x|+C,\\
&\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C\quad(a>0).
\end{aligned}
$$

### 3. 第一类换元法（凑微分）

若 $F'(u)=f(u)$，$\varphi$ 可导，则

$$
\int f(\varphi(x))\,\varphi'(x)\,dx
=\int f(u)\,du\big|_{u=\varphi(x)}
=F(\varphi(x))+C.
$$

关键是把 $\varphi'(x)\,dx$ 识别为 $d\varphi(x)$。例如

$$
\int 2x\cos(x^2)\,dx=\int\cos u\,du=\sin(x^2)+C,
$$

$$
\int\frac{\ln x}{x}\,dx=\int\ln x\,d(\ln x)=\frac12(\ln x)^2+C.
$$

### 4. 第二类换元法

设 $x=\psi(t)$ 在 $t$ 的区间上单调、可导且 $\psi'(t)\ne0$，则

$$
\int f(x)\,dx=\int f(\psi(t))\,\psi'(t)\,dt,
$$

算出右端后必须把 $t=\psi^{-1}(x)$ 回代。对含根式的积分常用三角代换：

- $\sqrt{a^2-x^2}$：令 $x=a\sin t$；
- $\sqrt{a^2+x^2}$：令 $x=a\tan t$；
- $\sqrt{x^2-a^2}$：令 $x=a\sec t$。

也可直接令根式为新变量，如 $\int\sqrt{ax+b}\,dx$ 取 $t=\sqrt{ax+b}$。使用三角代换时需注意所选区间上正弦、正切、正割的单调性与符号，回代 $\sin t,\tan t,\sec t$ 时按直角三角形读值。

### 5. 分部积分法

由乘积求导法则 $(uv)'=u'v+uv'$ 积分得

$$
\int u\,dv=uv-\int v\,du.
$$

选取 $u$ 的经验是：优先把"求导后变简单"的因子取作 $u$（常见顺序：反三角函数、对数函数、幂函数、指数函数、三角函数），但这不是定理，需按题目调整。例如

$$
\int x e^x\,dx=xe^x-\int e^x\,dx=(x-1)e^x+C,
$$

$$
\int\ln x\,dx=x\ln x-\int x\cdot\frac1x\,dx=x\ln x-x+C.
$$

对 $\int e^x\sin x\,dx$ 这类循环型，两次分部后移项解出积分；最后仍要加 $C$。

### 6. 有理函数的积分

设 $R(x)=P(x)/Q(x)$，$P,Q$ 为实系数多项式。当 $\deg P\ge\deg Q$ 时先做多项式除法。真分式按 $Q$ 的实因式分解为部分分式：每个因子 $(x-a)^k$ 对应

$$
\frac{A_1}{x-a}+\frac{A_2}{(x-a)^2}+\cdots+\frac{A_k}{(x-a)^k},
$$

每个不可约二次因子 $(x^2+px+q)^k$（$p^2-4q<0$）对应

$$
\frac{B_1x+C_1}{x^2+px+q}+\cdots+\frac{B_kx+C_k}{(x^2+px+q)^k}.
$$

系数由待定系数法或赋值法确定。逐项积分需要的基本技能：$\int\frac{dx}{x-a}=\ln|x-a|+C$；对二次因子配方并把分子拆成 $(2x+p)$ 与常数两部分，前者给出对数，后者给出反正切。

### 7. 三角有理式与简单无理式

对 $\int R(\sin x,\cos x)\,dx$，万能代换 $t=\tan\frac x2$ 可化为有理函数：

$$
\sin x=\frac{2t}{1+t^2},\quad
\cos x=\frac{1-t^2}{1+t^2},\quad
dx=\frac{2\,dt}{1+t^2}.
$$

它能保证"一定做得出来"，但往往繁琐，应先看能否用奇偶性、倍角或凑微分简化。含 $\sqrt{a^2-x^2}$ 等的无理式用上面的三角代换。**并非所有初等函数都有初等原函数**：例如 $e^{-x^2}$、$\frac{\sin x}{x}$、$\frac1{\ln x}$ 的原函数无法用初等函数表示；这与"连续函数必有原函数"不矛盾——只是原函数不是初等函数。

## 关键推导与直觉

### 换元法就是链式法则的逆用

若 $F'(u)=f(u)$，则 $\frac{d}{dx}F(\varphi(x))=F'(\varphi(x))\varphi'(x)=f(\varphi(x))\varphi'(x)$，两边积分即得第一类换元公式。第二类换元则是把 $x=\psi(t)$ 代入被积表达式，用 $dx=\psi'(t)dt$，本质上是在求一个参数化后的积分。

### 分部积分就是乘积法则的逆用

$\int (uv)'dx=uv$，把 $(uv)'=u'v+uv'$ 移项即得。它把 $\int u\,dv$ 的困难转移给 $\int v\,du$：好的选择使后者更简单。某些积分（如 $\int e^x\sin x\,dx$）在两次分部后回到原积分，移项即得解。

### 为什么 $\int\frac1x dx=\ln|x|+C$ 要加绝对值

$\ln|x|$ 在 $x>0$ 与 $x<0$ 两个区间上分别求导都等于 $1/x$；若只写 $\ln x$，则在 $x<0$ 时无意义。不定积分的原函数是"区间上"的概念，$1/x$ 的定义区间 $(0,+\infty)$ 与 $(-\infty,0)$ 上常数可以不同，但通常用 $\ln|x|+C$ 统一表示。

## 常见误区

- **误区：不定积分可以不写 $+C$。** → 正解：不定积分表示全体原函数，漏写常数等于只给出一个特例；在定积分计算中常数项会相消，但不定积分本身必须带 $C$。
- **误区：第二类换元算出关于 $t$ 的结果就直接停下。** → 正解：原题变量是 $x$，必须把 $t$ 回代为 $x$ 的函数。
- **误区：$\int\frac{dx}{x}=\ln x+C$。** → 正解：应为 $\ln|x|+C$，否则在 $x<0$ 时不成立。
- **误区：任何初等函数都能"积出来"。** → 正解：连续函数一定有原函数，但原函数未必是初等函数，如 $\int e^{-x^2}dx$ 不能用初等函数表示。
- **误区：分部积分中 $u$ 的选取无所谓。** → 正解：选得不当会令 $\int v\,du$ 更复杂，甚至循环而无进展；一般按"反、对、幂、指、三"的优先级尝试。
- **误区：三角代换时直接对 $\sqrt{a^2-x^2}$ 开方取正，忽略符号。** → 正解：需按所设的 $t$ 范围确定各三角函数的符号；例如 $x=a\sin t$，$t\in[-\pi/2,\pi/2]$ 时 $\cos t\ge0$。

## 自查问题

1. 说明原函数存在定理的条件，并解释为什么含跳跃间断点的函数没有原函数。
2. 计算 $\int\frac{\ln x}{x}\,dx$ 与 $\int x\cos(x^2)\,dx$，指出所用的换元类型。
3. 计算 $\int x e^{2x}\,dx$，并说明分部积分中 $u$ 的选取。
4. 把 $\frac{1}{x^2-1}$ 分解为部分分式并求积分。
5. 判断对错：$\int e^{-x^2}dx$ 存在原函数且原函数是初等函数。为什么？

（答案与解析见对应习题：`math/analysis/antiderivative#1` 等。）
