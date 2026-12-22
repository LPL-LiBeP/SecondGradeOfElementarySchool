---
id: math/algebraic-topology/homology
title: 同调群
subject: math
course: 代数拓扑
courseSlug: algebraic-topology
order: 3
difficulty: 4
prerequisites: [math/algebraic-topology/fundamental-group, math/algebra/linear-space]
related: []
tags: [同调群, 奇异同调, 链复形, Mayer-Vietoris, 欧拉示性数]
---

# 同调群

## 定位

基本群虽能记录非交换信息，却难以计算，也难以推广到高维。同调群把"闭链模边界"的代数观念用于拓扑空间，得到一族 Abel 群 $H_n(X)$；它牺牲了 $\pi_1$ 的非交换性（$H_1$ 只是 $\pi_1$ 的交换化），却换来计算上的巨大优势：有链复形、长正合列、Mayer–Vietoris 序列、切除公理与欧拉示性数等系统工具，且对任意维数有效。本节点从单纯复形出发引入奇异同调，计算典型空间，为下一节上同调与 Poincaré 对偶做准备。

## 知识清单

- 单纯复形、定向与单纯链复形
- 边界算子 $\partial$ 与 $\partial^2=0$；闭链、边界、同调群
- 奇异 $n$-单形、奇异链复形与奇异同调群 $H_n(X;G)$
- 约化同调 $\tilde H_n$；$H_0$ 与连通分支
- 同伦不变性
- 同调群与基本群：$H_1(X;\mathbb{Z})\cong\pi_1(X)^{\mathrm{ab}}$（道路连通时）
- 典型计算：可缩空间、$S^n$、$T^2$、$\mathbb{R}P^n$、Klein 瓶
- Mayer–Vietoris 序列及其连接同态
- 同调公理：同伦、维数、切除、正合列；Eilenberg–Steenrod 意义下的唯一性
- Euler 示性数：链级数、同调级数、胞腔计数与可加性
- 系数 $G$ 与挠元；泛系数定理（简述）

## 核心内容

### 单纯复形与边界

一个（有限）**单纯复形** $K$ 是有限个单形的集合，对取面和取交封闭。一个有向 $n$-单形记作 $[v_0,\dots,v_n]$，改变顶点排列的奇偶性会引入负号，重复顶点时为 $0$。令 $C_n(K)$ 为由有向 $n$-单形生成的自由 Abel 群，定义
$$\partial_n([v_0,\dots,v_n])=\sum_{i=0}^{n}(-1)^i[v_0,\dots,\widehat{v_i},\dots,v_n].$$
直接计算得
$$\partial_{n-1}\partial_n=0.$$
原因是：删去第 $i$ 个顶点再删去第 $j$ 个顶点（$i<j$）与反序的删法符号相反，成对抵消。

于是有链复形
$$0\to C_n\xrightarrow{\partial_n}C_{n-1}\xrightarrow{\partial_{n-1}}\cdots\xrightarrow{\partial_1}C_0\to0,$$
定义 $Z_n=\ker\partial_n$（$n$-闭链），$B_n=\operatorname{im}\partial_{n+1}$（$n$-边界），
$$H_n(K)=\frac{Z_n}{B_n}.$$
几何意义：闭链没有边界，但有些闭链本身是更高维链的边界，例如三角形的三条边合起来是 $2$-单形的边界；同调群把"边界中的闭链"视为平凡，剩下的才是真正的 $n$ 维"洞"。对单个 $n$-单形，链复形正合，故 $H_n=0$；这反映出单形是可缩的。

### 奇异同调

**奇异 $n$-单形**是连续映射 $\sigma:\Delta^n\to X$，其中 $\Delta^n$ 是标准 $n$-单形。所有奇异 $n$-单形生成自由 Abel 群 $C_n(X;\mathbb{Z})$（一般空间上这是巨大的群），边界按
$$\partial_n(\sigma)=\sum_{i=0}^{n}(-1)^i\sigma^{(i)}$$
定义，其中 $\sigma^{(i)}$ 是把第 $i$ 个面放进 $\Delta^{n-1}$ 后与 $\sigma$ 复合。同样 $\partial^2=0$，得
$$H_n(X;\mathbb{Z})=\ker\partial_n/\operatorname{im}\partial_{n+1}.$$
对一般系数群 $G$，取 $C_n(X;G)$ 为以奇异单形为基、系数在 $G$ 中的形式线性组合，得到 $H_n(X;G)$。下文默认 $\mathbb{Z}$。

基本性质：

- $H_0(X)\cong\bigoplus_{\text{道路连通分支}}\mathbb{Z}$，由点生成；约化同调 $\tilde H_n=H_n$（$n>0$），$\tilde H_0=H_0/\mathbb{Z}$（删去每个分支的一个点），从而可缩空间所有约化同调为 $0$。
- **同伦不变性**：同伦的映射诱导相同的同态，同伦等价诱导同构；因此同调群是拓扑不变量。
- 不交并：$H_n(\bigsqcup_\alpha X_\alpha)\cong\bigoplus_\alpha H_n(X_\alpha)$。
- $X$ 道路连通时，$H_1(X;\mathbb{Z})\cong\pi_1(X,x_0)^{\mathrm{ab}}$。这通过 Hurewicz 型论证：把闭路按同伦类写成链，闭链对应闭路，边界对应交换子。

### 典型空间

- **可缩空间**（$\mathbb{R}^n$、$D^n$、树）：$H_0=\mathbb{Z}$，$\tilde H_n=0$（$n\ge1$）。
- **球面 $S^n$**：$H_0=\mathbb{Z}$，$H_n=\mathbb{Z}$（$n\ge1$），其余为 $0$；对 $n=0$，$S^0$ 两个点，$H_0=\mathbb{Z}^2$。可由 Mayer–Vietoris 归纳证明（见关键推导）。
- **环面 $T^2=S^1\times S^1$**：$H_0=\mathbb{Z}$，$H_1=\mathbb{Z}^2$，$H_2=\mathbb{Z}$。$H_1$ 的两个生成元是两个坐标圆；$H_2$ 由基本闭链给出。
- **射影平面 $\mathbb{R}P^2$**：$H_0=\mathbb{Z}$，$H_1=\mathbb{Z}/2$，$H_2=0$。这里出现了挠元，且 $H_2=0$ 符合"不可定向的闭曲面没有最高维闭链"。阿贝尔化 $\pi_1(\mathbb{R}P^2)=\mathbb{Z}/2$ 与之吻合。
- **$\mathbb{R}P^n$（$n\ge2$）**：$H_0=\mathbb{Z}$；$H_1=\mathbb{Z}/2$；对 $0<i<n$，$i$ 为奇数时 $H_i=\mathbb{Z}/2$，$i$ 为偶数时 $H_i=0$；$H_n=\mathbb{Z}$（$n$ 奇，可定向）或 $0$（$n$ 偶）。
- **Klein 瓶**：$H_0=\mathbb{Z}$，$H_1=\mathbb{Z}\oplus\mathbb{Z}/2$，$H_2=0$。其不可定向性体现为 $H_1$ 中的 $2$-挠。

### Mayer–Vietoris 序列

设 $X=A\cup B$，$A,B$ 为内部覆盖 $X$ 的子空间（或 CW 复形的子复形），交 $A\cap B$ 非空。则存在长正合列
$$\cdots\to H_n(A\cap B)\xrightarrow{(i_*,-j_*)}H_n(A)\oplus H_n(B)\xrightarrow{i_*+j_*}H_n(X)\xrightarrow{\ \delta\ }H_{n-1}(A\cap B)\to\cdots$$
这里 $i:A\cap B\hookrightarrow A$，$j:A\cap B\hookrightarrow B$，$\delta$ 为连接同态，由链层面的"把 $X$ 中的链按 $A,B$ 分解，提取交集中的边界"得到。直观上，$X$ 中的闭链可分解为 $A$ 部分与 $B$ 部分；其边界落在交集中，正是 $\delta$ 的像；而若闭链本身分成来自 $A$ 与 $B$ 的两块，其和为零时两块在交集中只差一个闭链，由第一组映射刻画。约化版本把 $H_0$ 换成 $\tilde H_0$，便于处理不连通情形。

**应用：$S^n$ 的同调。** 把 $S^n$ 写成两个闭半球 $D^n_+\cup D^n_-$，交为赤道 $S^{n-1}$。$D^n_\pm$ 可缩，故对 $n\ge2$，约化序列中
$$0=\tilde H_n(D^n_+)\oplus\tilde H_n(D^n_-)\to\tilde H_n(S^n)\xrightarrow{\delta}\tilde H_{n-1}(S^{n-1})\to0,$$
于是 $\tilde H_n(S^n)\cong\tilde H_{n-1}(S^{n-1})$。从 $n=1$ 的 $H_1(S^1)=\pi_1(S^1)^{\mathrm{ab}}=\mathbb{Z}$ 出发，归纳得 $H_n(S^n)=\mathbb{Z}$，其余 $0$。

### 同调公理与可计算性

奇异同调满足一组公理：

- **同伦公理**：同伦的映射诱导同态相同。
- **维数公理**：单点空间，$\tilde H_n(\mathrm{pt})=0$ 对一切 $n$。
- **切除公理**：若 $Z\subseteq A\subseteq X$ 且 $\overline Z\subseteq\operatorname{int}A$，则 $H_n(X\setminus Z,A\setminus Z)\cong H_n(X,A)$。
- **正合公理**：对 $(X,A)$ 有长正合列 $\cdots\to H_n(A)\to H_n(X)\to H_n(X,A)\to H_{n-1}(A)\to\cdots$。

Eilenberg–Steenrod 定理指出：在 CW 复形范畴上，满足这些公理的同调论若再给定系数（$H_0$ 等），则与奇异同调自然同构。因此同调论实际上是由公理唯一确定的；具体计算时可任选方便的模型（单纯、胞腔、奇异），结果一致。胞腔同调尤其便于计算有限 CW 复形：由胞腔链群 $C_n^{\mathrm{CW}}$ 的自由秩（$n$-胞腔个数）与胞腔边界映射构成的链复形，其同调就是奇异同调。

### Euler 示性数与 Betti 数

对有限 CW 复形 $X$，Betti 数 $b_i=\operatorname{rank}H_i(X;\mathbb{Z})$（自由部分的秩），定义
$$\chi(X)=\sum_{i\ge0}(-1)^i b_i.$$
由于链复形中 $C_n\cong Z_n\oplus B_{n-1}$ 的秩分解，链的秩与同调的秩满足
$$\sum_i(-1)^i\operatorname{rank}C_i=\sum_i(-1)^i\operatorname{rank}H_i.$$
取胞腔链复形即得 $\chi(X)=\sum_i(-1)^i(\text{$i$-胞腔个数})$。特别地，曲面三角剖分有
$$\chi=V-E+F;$$
例如 $\chi(S^2)=2$，$\chi(T^2)=0$，$\chi(\mathbb{R}P^2)=1$，$\chi(\text{Klein 瓶})=0$。由 Mayer–Vietoris 序列的秩计数（长正合列中交错和为零），得可加性
$$\chi(A\cup B)=\chi(A)+\chi(B)-\chi(A\cap B),$$
以及乘积公式 $\chi(X\times Y)=\chi(X)\chi(Y)$（例如 $\chi(T^2)=\chi(S^1)^2=0$）。注意 $\chi$ 由同调决定，但同调群本身包含比 $\chi$ 更多的信息（如 $\chi$ 不能区分有相同 Betti 数的空间，也不能看出挠元）。

### 系数与挠元

使用不同的系数 $G$，可能看到不同信息。**泛系数定理**给出短正合列
$$0\to H_n(X;\mathbb{Z})\otimes G\to H_n(X;G)\to\operatorname{Tor}\big(H_{n-1}(X;\mathbb{Z}),G\big)\to0,$$
它分裂（非自然）。因此取 $G=\mathbb{Q}$ 会"杀掉"所有挠元：例如 $H_1(\mathbb{R}P^2;\mathbb{Q})=0$，而 $H_1(\mathbb{R}P^2;\mathbb{Z})=\mathbb{Z}/2$。这解释了两者所反映信息的差别：$\mathbb{Q}$-同调看到的是自由秩（Betti 数），整系数同调还看到挠性，后者常常对应非定向性等几何现象。注意 $H_n$ 不必是自由 Abel 群；即使 $X$ 是有限 CW 复形也可能出现挠元（如 Moore 空间、$\mathbb{R}P^n$）。

## 关键推导与直觉

**1. $\partial^2=0$ 与"洞"的代数化。** 每删去两个顶点有两种顺序，符号相反，故 $\partial^2=0$。正因如此，"边界的边界为零"，$B_n\subseteq Z_n$，才能取商 $Z_n/B_n$。若只看闭链，所有 $n$-维无边界链都算，包括那些本可继续作为更高维链边界的；这些"来自更高维的边界"在拓扑上没有新的洞，商掉它们正好得到真正独立的 $n$-维洞。例如实心三角形的边界是闭链，但它是 $2$-单形的边界，故在 $H_1$ 中为零；圆周的 $1$-链不是任何 $2$-链的边界，故给出非零的 $H_1$。

**2. Mayer–Vietoris 与连接同态。** 取 $X$ 中的链 $c$，在交集中把 $c$ 切成 $A$ 部分与 $B$ 部分。若 $c$ 是闭链，则两部分在交集中的边界相等，$\partial c_A=-\partial c_B$，这个公共边界就是 $\delta([c])$。若 $\delta([c])=0$，则组合后可把 $c$ 拆成 $A$ 与 $B$ 中各自闭链的和，故 $[c]$ 来自 $H_n(A)\oplus H_n(B)$，这给出正合性。球面的递归计算正是这一机制：赤道是上下半球的公共边界，$S^n$ 的"顶部洞"对应 $S^{n-1}$ 的洞。

**3. Euler 示性数的两种算法为何一致。** 链复形中 $C_n=Z_n\oplus B_{n-1}$（作为自由 Abel 群的直和），故 $\operatorname{rank}C_n=\operatorname{rank}Z_n+\operatorname{rank}B_{n-1}$。交错求和，$B_{n-1}$ 的项被相邻两项抵消，而 $Z_n=B_n\oplus H_n$ 中的 $B_n$ 也被相邻项抵消，最后只剩 $\sum(-1)^n\operatorname{rank}H_n$。这一"交错和消去"是 Euler 示性数可加性、乘积公式与链--同调一致性证明的共同源头。

## 常见误区

- **误区：$H_1(X)$ 就是基本群。** → 正解：只对道路连通空间有 $H_1\cong\pi_1^{\mathrm{ab}}$；非交换信息会被遗弃，例如 $8$ 字形的 $\pi_1=F_2$ 而 $H_1=\mathbb{Z}^2$。
- **误区：同调群相同就同伦等价。** → 正解：同调只是同伦不变量；存在同调群相同但不同伦等价的空间（如透镜空间 $L(p;1)$ 与 $L(p;2)$，以及同调群相同但非交换 $\pi_1$ 不同的构造）。
- **误区：$H_0$ 总是 $\mathbb{Z}$ 或平凡。** → 正解：$H_0\cong\mathbb{Z}^{\#\text{道路连通分支}}$；只有道路连通时才是 $\mathbb{Z}$，约化同调才把它变为零。
- **误区：Mayer–Vietoris 对任意分解 $X=A\cup B$ 都成立。** → 正解：需要适当的"好"条件，如 $\operatorname{int}A\cup\operatorname{int}B=X$，或 CW 复形的子复形覆盖；否则交集可能病态，序列不成立。
- **误区：$\mathbb{Q}$-同调与整同调给出相同信息。** → 正解：$\mathbb{Q}$-同调丢掉全部挠元；$\mathbb{R}P^2$ 的 $H_1$ 在整系数下是 $\mathbb{Z}/2$，在 $\mathbb{Q}$ 系数下为 $0$。
- **误区：高阶同调为 $0$ 就意味着空间可缩。** → 正解：$S^n$ 仅在 $H_n$ 有一个 $\mathbb{Z}$、其余高阶同调为 $0$，却不是可缩的；同调不检测所有同伦信息。

## 自查问题

1. 为什么 $\partial^2=0$，同调群为何要商掉边界子群？用三角形的边界说明。（习题 #1、#2）
2. 如何用 Mayer–Vietoris 序列从 $H_1(S^1)$ 推出 $H_n(S^n)$？连接同态在几何上是什么？（习题 #4、#6）
3. $H_1$ 与 $\pi_1$ 的关系是什么？为何 $H_1$ 看不到 $F_2$ 的非交换性？（习题 #3）
4. Euler 示性数为何既等于 $\sum(-1)^i b_i$ 又等于交错胞腔数？它是否足以决定同调群？（习题 #5、#7）
5. 整系数与 $\mathbb{Q}$-系数的同调差别何在？$\mathbb{R}P^2$ 的 $H_1$ 说明了什么？（习题 #8）
