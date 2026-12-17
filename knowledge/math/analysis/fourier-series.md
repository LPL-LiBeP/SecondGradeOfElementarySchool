---
id: math/analysis/fourier-series
title: Fourier 级数
subject: math
course: 数学分析
courseSlug: analysis
order: 11
difficulty: 3
prerequisites: [math/analysis/function-series]
related: []
tags: [Fourier级数, 正交函数系, Dirichlet条件, Parseval等式]
---

# Fourier 级数

## 定位

Fourier 级数用正弦、余弦（或复指数）函数的叠加表示周期函数，是把函数"按频率分解"的方法。它建立在函数项级数、一致收敛与正交函数系之上，并直接服务于波动、热传导、信号分析等物理问题。

## 知识清单

- 三角函数系在 $[-\pi,\pi]$ 上的正交性
- Fourier 系数与 Fourier 级数（周期 $2\pi$ 与 $2l$）
- 奇偶延拓：正弦级数与余弦级数
- Dirichlet 收敛定理
- 逐项积分与逐项求导的条件
- Parseval 等式与能量
- 复数形式与复系数
- 典型展开（方波、锯齿波等）与 Gibbs 现象

## 核心内容

### 1. 三角函数系的正交性

在 $[-\pi,\pi]$ 上，函数系

$$
1,\ \cos x,\ \sin x,\ \cos 2x,\ \sin 2x,\ \dots,\ \cos nx,\ \sin nx,\ \dots
$$

满足：

$$
\int_{-\pi}^{\pi}\cos nx\,dx=\int_{-\pi}^{\pi}\sin nx\,dx=0,
$$

$$
\int_{-\pi}^{\pi}\cos nx\cos mx\,dx=
\begin{cases}
0,&n\ne m,\\
\pi,&n=m\ge1,
\end{cases}
\qquad
\int_{-\pi}^{\pi}\sin nx\sin mx\,dx=
\begin{cases}
0,&n\ne m,\\
\pi,&n=m\ge1,
\end{cases}
$$

以及 $\int_{-\pi}^{\pi}\cos nx\sin mx\,dx=0$。这些恒等式由积化和差公式直接验证。它们说明不同的频率分量"互不干扰"，这是系数的积分公式与 Parseval 等式的根源。

### 2. Fourier 系数与 Fourier 级数

设 $f$ 以 $2\pi$ 为周期，在 $[-\pi,\pi]$ 上可积。定义 Fourier 系数

$$
a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx\quad(n=0,1,2,\dots),
\qquad
b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx\quad(n=1,2,\dots).
$$

对应的 Fourier 级数为

$$
f(x)\sim \frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right).
$$

常数项写成 $a_0/2$ 是为了让公式统一。一般周期为 $2l$ 时：

$$
a_n=\frac1l\int_{-l}^{l}f(x)\cos\frac{n\pi x}{l}\,dx,\quad
b_n=\frac1l\int_{-l}^{l}f(x)\sin\frac{n\pi x}{l}\,dx,
$$

级数中相应地把 $\cos nx,\sin nx$ 换成 $\cos\frac{n\pi x}{l},\sin\frac{n\pi x}{l}$。

系数公式的推导正是"正交投影"：把级数形式两边乘 $\cos nx$ 并在 $[-\pi,\pi]$ 上积分，除 $a_n$ 项外其他项因正交性全部为零，故 $a_n=\frac1\pi\int f\cos nx$；$b_n$ 同理。

### 3. Dirichlet 收敛定理

若 $f$ 以 $2\pi$ 为周期，在 $[-\pi,\pi]$ 上分段光滑（即只有有限个第一类间断点、分段单调，或在每个小区间上可导且导数可积），则其 Fourier 级数在每一点 $x$ 收敛，且

$$
\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right)
=\frac{f(x^+)+f(x^-)}{2}.
$$

因此：在 $f$ 的连续点收敛于 $f(x)$；在跳跃间断点收敛于左右极限的平均值；在端点 $x=\pm\pi$ 处，收敛于 $\frac{f(-\pi^+)+f(\pi^-)}{2}$。把 $f$ 作周期延拓后，这个平均值正是延拓后在 $x$ 处的左右极限平均。

**Gibbs 现象**：在间断点附近，Fourier 级数的部分和会出现固定比例的过冲（约为跳跃幅度的 $9\%$），即使取很多项也不会消失，只是过冲区域变窄；因此在有跳跃时收敛不是一致的。

### 4. 正弦级数与余弦级数

若 $f$ 是奇函数，则 $a_n=0$，$b_n=\frac2\pi\int_0^\pi f(x)\sin nx\,dx$，级数为正弦级数；若 $f$ 是偶函数，则 $b_n=0$，$a_n=\frac2\pi\int_0^\pi f(x)\cos nx\,dx$，级数为余弦级数。对只在 $[0,\pi]$ 上定义的函数，可以延拓为奇函数（得正弦级数）或偶函数（得余弦级数），从而得到不同的展开；在 $[0,\pi]$ 内两种展开都收敛到 $f(x)$（在连续点）。

### 5. Parseval 等式

若 $f$ 在 $[-\pi,\pi]$ 上平方可积（例如连续或分段连续），则

$$
\frac{a_0^2}{2}+\sum_{n=1}^{\infty}\left(a_n^2+b_n^2\right)
=\frac1\pi\int_{-\pi}^{\pi}|f(x)|^2\,dx.
$$

它表明 Fourier 系数不"丢失能量"：$f$ 的平方积分（与平均功率成正比）等于各频率分量平方和。对奇偶展开或 $[0,\pi]$ 上的相应系数公式，Parseval 等式的系数会按所用规范化相应变化，使用时要与系数定义一致。一个推论是上述级数的 $\sum(a_n^2+b_n^2)$ 收敛，从而 $a_n,b_n\to0$。

复数形式：令 $c_n=\frac1{2\pi}\int_{-\pi}^{\pi}f(x)e^{-inx}dx$，则 $f(x)\sim\sum_{n=-\infty}^{+\infty}c_ne^{inx}$，且

$$
\sum_{n=-\infty}^{+\infty}|c_n|^2=\frac1{2\pi}\int_{-\pi}^{\pi}|f(x)|^2\,dx.
$$

### 6. 逐项积分与逐项求导

对分段连续的函数，其 Fourier 级数可以逐项积分（积分后级数对一切 $x$ 一致收敛），但要注意积分后可能出现常数项，需另行确定。逐项求导则**不能无条件进行**：通常需要 $f$ 连续、以 $2\pi$ 为周期、分段 $C^1$（$f'$ 分段连续）等更强条件，并且求导后的级数要收敛。例如方波的 Fourier 级数逐项求导会得到发散的级数。

### 7. 典型展开：方波

设 $f(x)$ 是周期 $2\pi$ 的奇函数，在 $(0,\pi)$ 上 $f(x)=1$，在 $(-\pi,0)$ 上 $f(x)=-1$。则 $a_n=0$，且

$$
b_n=\frac2\pi\int_0^\pi\sin nx\,dx
=\frac2\pi\cdot\frac{1-\cos n\pi}{n}
=\begin{cases}
\dfrac{4}{n\pi},&n\ \text{为奇数},\\[4pt]
0,&n\ \text{为偶数}.
\end{cases}
$$

于是

$$
f(x)=\frac4\pi\left(\sin x+\frac{\sin3x}{3}+\frac{\sin5x}{5}+\cdots\right)
$$

在 $x=0$ 处级数为 $0$，正好等于左右极限的平均值 $\frac{1+(-1)}2=0$。令 $x=\frac\pi2$ 可得 $\sum_{k=0}^{\infty}\frac{(-1)^k}{2k+1}=\frac\pi4$（即 $\frac\pi4=1-\frac13+\frac15-\cdots$），这是用 Fourier 级数求数项级数和的典型用法。

## 关键推导与直觉

### 正交性为什么推出系数公式

把 $f(x)$ 想象为在"函数空间"中的一个向量，$\{1,\cos nx,\sin nx\}$ 是一组相互正交的基。求 $a_n$ 就是把 $f$ 投影到 $\cos nx$ 方向上的坐标：用 $\cos nx$ 作内积（乘以后积分），基的正交性使其它分量全部消失，只留下自身的模长因子 $\pi$。这与向量投影公式 $\frac{\langle v,e\rangle}{\langle e,e\rangle}$ 完全一致：分母 $\pi$ 就是 $\cos nx$ 的模平方。

### Dirichlet 定理的"平均"机制

Fourier 级数的部分和可以写成 $f$ 与一个核函数的卷积；在光滑点附近，核函数集中在 $x$ 附近，加权平均趋于 $f(x)$。在跳跃点处，两侧的贡献趋于各占一半，因此极限是左右极限的平均值。这也解释了端点处为什么取 $\frac{f(-\pi^+)+f(\pi^-)}{2}$。

### Parseval 等式的能量解释

$a_n^2+b_n^2$ 与第 $n$ 次谐波的"功率"成正比，左边是对各次谐波功率的求和；右边是 $f$ 的平均平方值。Parseval 等式说：时域的总能量等于频域各分量能量之和——这正是傅里叶分析"不丢失信息"的定量表达。

## 常见误区

- **误区：Fourier 级数在每点都收敛到 $f(x)$。** → 正解：在跳跃间断点收敛于左右极限的平均值；端点处取周期延拓后的左右极限平均；连续也不足以保证处处逐点收敛（需要 Dirichlet 条件或更强）。
- **误区：系数公式中常数项可以直接写成 $a_0$。** → 正解：级数中常数项是 $a_0/2$；若 $a_0=\frac1\pi\int f$，则前两项应写作 $\frac{a_0}{2}+\sum a_n\cos nx$。
- **误区：周期为 $2l$ 时系数公式仍用 $1/\pi$。** → 正解：应为 $1/l$，且频率是 $\frac{n\pi x}{l}$；系数和区间长度要匹配。
- **误区：连续函数的 Fourier 级数一定一致收敛。** → 正解：连续性不足以保证一致收敛；有跳跃时必然不一致收敛，且连续周期函数的 Fourier 级数也可能在某些点发散，需要更强的光滑性条件。
- **误区：Fourier 级数可以无条件逐项求导。** → 正解：需要 $f$ 及周期延拓具有相应光滑性（如连续、分段 $C^1$）并保证求导后级数收敛；常可逐项积分，但求导要格外小心。
- **误区：Parseval 等式中的系数与常用公式可以随意对应。** → 正解：不同规范化（周期 $2\pi$ 或 $2l$、实形式或复形式）下系数与常数因子不同，必须按所选系数定义统一使用。
- **误区：Parseval 等式对任意可积函数都成立。** → 正解：通常要求 $f$ 平方可积；仅有反常积分收敛时需具体验证。

## 自查问题

1. 验证 $\int_{-\pi}^{\pi}\cos nx\cos mx\,dx=0\ (n\ne m)$，并说明它怎样导出 $a_n$ 的系数公式。
2. 写出 $f(x)=\operatorname{sgn}(\sin x)$ 的 Fourier 级数，并求 $\sum_{k=0}^{\infty}\frac{(-1)^k}{2k+1}$。
3. 对 $f(x)=x$ 在 $(-\pi,\pi)$ 上作 Fourier 展开，讨论端点处的收敛值。
4. 说明正弦级数与余弦级数分别对应什么样的延拓，并解释为什么两者系数不同。
5. 叙述 Parseval 等式，并用它推出 Fourier 系数趋于零。

（答案与解析见对应习题：`math/analysis/fourier-series#1` 等。）
