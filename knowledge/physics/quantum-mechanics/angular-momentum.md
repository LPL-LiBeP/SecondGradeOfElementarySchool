---
id: physics/quantum-mechanics/angular-momentum
title: 角动量与氢原子
subject: physics
course: 量子力学
courseSlug: quantum-mechanics
order: 4
difficulty: 4
prerequisites: [physics/quantum-mechanics/operators, math/algebra/eigenvalues-jordan]
related: []
tags: [角动量, 球谐函数, 氢原子, 简并]
---

# 角动量与氢原子

## 定位

在球对称势中角动量守恒，角动量的量子化决定了原子光谱的骨架。本节点用代数方法求 $\hat L^2$ 与 $\hat L_z$ 的本征值，再解中心力场的径向方程，得到氢原子的能级、量子数与简并。它既是三维定态问题的范式，也是自旋、多电子原子和光谱选择的出发点。

## 知识清单

- 角动量算符的定义与对易关系
- 升降算符与 $L^2,L_z$ 的本征值
- 球谐函数 $Y_{lm}$ 与方向波函数
- 中心力场与径向方程、离心势垒
- 氢原子能级、波函数与玻尔半径
- 量子数 $n,l,m$、径向节点与简并度
- 电子概率分布与“轨道”概念

## 核心内容

### 1. 角动量代数

角动量算符 $\hat{\mathbf L}=\hat{\mathbf r}\times\hat{\mathbf p}$，其分量满足

$$
[\hat L_x,\hat L_y]=i\hbar\hat L_z
$$

及轮换关系，于是 $[\hat L^2,\hat L_i]=0$，$[\hat L^2,\hat L_z]=0$。定义升降算符 $\hat L_\pm=\hat L_x\pm i\hat L_y$，则

$$
[\hat L_z,\hat L_\pm]=\pm\hbar\hat L_\pm,\qquad
[\hat L_+,\hat L_-]=2\hbar\hat L_z,
$$
$$
\hat L^2=\hat L_\mp\hat L_\pm+\hat L_z^2\pm\hbar\hat L_z.
$$

由此可得本征值

$$
\hat L^2|l,m\rangle=l(l+1)\hbar^2|l,m\rangle,\qquad l=0,1,2,\dots
$$
$$
\hat L_z|l,m\rangle=m\hbar|l,m\rangle,\qquad m=-l,-l+1,\dots,l.
$$

注意角动量大小为 $L=\sqrt{l(l+1)}\hbar$，而不是 $l\hbar$；且 $L_x,L_y$ 与 $L_z$ 不对易，不能同时确定。$l$ 取整数（轨道角动量）；自旋等内禀角动量可取半整数。

### 2. 球谐函数与方向部分

共同本征函数在球坐标中写作 $Y_{lm}(\theta,\phi)$：

$$
\langle\theta,\phi|lm\rangle=Y_{lm}(\theta,\phi),
$$

它们满足正交归一 $\int Y_{l'm'}^*Y_{lm}d\Omega=\delta_{ll'}\delta_{mm'}$ 并构成完备基。$l=0$ 是球对称的；$l=1$ 对应三个 $p$ 型分布；宇称为 $(-1)^l$。$Y_{l,-m}=(-1)^mY_{lm}^*$。方向部分的节点与角向节面决定了轨道的“形状”，但电子云是概率密度，不是确定轨迹。

### 3. 中心力场与径向方程

对 $V=V(r)$，分离变量 $\psi=R(r)Y_{lm}(\theta,\phi)$。令 $u(r)=rR(r)$，得

$$
-\frac{\hbar^2}{2m}u''+
\left[V(r)+\frac{\hbar^2l(l+1)}{2mr^2}\right]u=Eu.
$$

方括号中第二项是离心势垒，$l$ 越大越强，把粒子推离原点。$r\to0$ 的物理要求给出 $u\sim r^{l+1}$，即 $R\sim r^l$；束缚态要求 $r\to\infty$ 时 $u\to0$。因此不同 $l$ 的径向函数在原点附近行为不同，一般地不同 $l$ 的能量也不同。

### 4. 氢原子

氢原子势能 $V(r)=-e^2/(4\pi\varepsilon_0 r)$。径向方程的解给出能级

$$
E_n=-\frac{m e^4}{2(4\pi\varepsilon_0)^2\hbar^2n^2}
=-\frac{13.6\ \mathrm{eV}}{n^2},\qquad n=1,2,3,\dots
$$

其中 $E_1\approx-13.6\ \mathrm{eV}$ 是基态能量。定义精细结构常数 $\alpha=e^2/(4\pi\varepsilon_0\hbar c)\approx1/137$，则 $E_n=-\frac12mc^2\alpha^2/n^2$。量子数为：主量子数 $n\ge1$；$l=0,1,\dots,n-1$；$m=-l,\dots,l$。$n=n_r+l+1$，$n_r=0,1,\dots$ 是径向节点数。不计自旋时，每个 $n$ 的简并度为

$$
\sum_{l=0}^{n-1}(2l+1)=n^2,
$$

计入电子自旋为 $2n^2$。基态波函数

$$
\psi_{100}=\frac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0},
\qquad
a_0=\frac{4\pi\varepsilon_0\hbar^2}{me^2}\approx0.529\ \text{Å}.
$$

径向概率分布 $P(r)=r^2|R_{nl}(r)|^2$，基态最概然半径为 $a_0$。

### 5. 简并的来源与轨道概念

氢原子能量只依赖 $n$、与 $l$ 无关，这是库仑势特有的隐藏对称性（SO(4)）所致，不是所有中心势都具备；碱金属的价电子因内层屏蔽，能量依赖 $n,l$。多电子原子中电子由 $(n,l,m,m_s)$ 标记，能量还依赖 $l$ 与自旋-轨道耦合等。所谓“轨道”是单电子波函数的习惯名称，表示概率幅的空间分布，不是行星式轨道。

## 关键推导与直觉

### 为什么 $l$ 必须是整数、$m$ 的取值有限

$[\hat L_z,\hat L_\pm]=\pm\hbar\hat L_\pm$ 表明，若 $|l,m\rangle$ 是 $L_z$ 本征值 $m\hbar$ 的态，则 $\hat L_\pm|l,m\rangle$ 对应本征值 $(m\pm1)\hbar$，且因为 $[\hat L^2,\hat L_\pm]=0$，$L^2$ 的本征值 $l(l+1)\hbar^2$ 不变。但 $L_z^2\le L^2$（因为 $\langle L_x^2+L_y^2\rangle\ge0$）要求 $|m|\le$ 某个上限，所以升降阶梯必须在两端终止：$\hat L_+|l,l\rangle=0$、$\hat L_-|l,-l\rangle=0$。由 $\hat L^2=\hat L_-L_++L_z^2+\hbar L_z$ 得 $\hat L_+\hat L_-|l,-l\rangle=0$ 的条件，推出 $l(l+1)=m_{\max}(m_{\max}+1)$，故 $m_{\max}=l$ 为非负整数，$m$ 取 $-l$ 到 $l$ 共 $2l+1$ 个值。

### 为什么氢原子能量只依赖 $n$

库仑势的径向方程可以严格求解（Laguerre 多项式）。能量本征值由 $n=n_r+l+1$ 决定：径向节点数 $n_r$ 与角量子数 $l$ 的不同组合可以给出相同的 $n$，于是不同 $l$ 的能级重合，产生 $l$ 简并。只有库仑型势具有这种“偶然”简并；一般短程中心势的能级依赖 $l$。在微扰下（如自旋-轨道、相对论修正），$l$ 简并解除，出现精细结构。

## 常见误区

- 误区：$l=1$ 时角动量大小是 $\hbar$。 → 正解：$L=\sqrt{l(l+1)}\hbar=\sqrt2\hbar$；只有 $L_z$ 分量可取 $\pm\hbar,0$。
- 误区：$l=0$ 表示电子静止或没有运动。 → 正解：$l=0$ 是球对称角向分布，电子仍有径向动能；只是轨道角动量为零。
- 误区：氢原子第 $n$ 能级的简并度是 $n$。 → 正解：不计自旋为 $n^2$，计自旋为 $2n^2$。
- 误区：$l$ 可以等于 $n$。 → 正解：$l=0,\dots,n-1$；因为 $n=n_r+l+1\ge l+1$。
- 误区：电子沿确定轨道绕核运动。 → 正解：$|\psi|^2$ 是概率密度；轨道只是单电子波函数的命名，不是力学轨迹。

## 自查问题

1. 由角动量对易关系说明为什么 $L^2$ 与 $L_z$ 能同时确定，而 $L_x,L_y$ 不能。
2. $l=1$ 时 $L_z$ 的可能值与角动量大小各是多少？
3. 写出氢原子能级公式与玻尔半径，并给出基态波函数的形式。
4. 不计自旋时，氢原子 $n=2$ 有多少个简并态？对应哪些 $(l,m)$？
5. 离心势垒如何影响不同 $l$ 的径向行为？

（答案与解析见对应习题：`physics/quantum-mechanics/angular-momentum#1` 等。）
