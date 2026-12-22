---
id: cs/computational-complexity/space-complexity
title: 空间复杂度与 Savitch 定理
subject: cs
course: 计算复杂性
courseSlug: computational-complexity
order: 1
difficulty: 4
prerequisites: [cs/theory-of-computation/turing]
related: []
tags: [空间复杂度, Savitch定理, PSPACE, 对数空间]
---

# 空间复杂度与 Savitch 定理

## 定位

空间复杂度衡量图灵机在计算过程中可使用的存储量，是时间之外的另一条资源轴。本节点引入 L、NL、PSPACE 等空间类，并用 Savitch 定理说明非确定性图灵机的空间只比确定性图灵机多一个平方因子，由此得到 PSPACE = NPSPACE。这也是理解配置图、对数空间归约和 PSPACE 完全问题的基础。

## 知识清单

- 空间复杂度、工作带与只读输入约定
- 配置、配置图以及 SPACE(s)、NSPACE(s)
- L、NL、PSPACE、NPSPACE 的定义与包含关系
- Savitch 定理及其基于“中点可达性”的递归证明
- NL = coNL 与空间层次定理
- PSPACE 完全问题：TQBF 与广义地理游戏

## 核心内容

### 1. 空间模型与空间类

计算空间通常只统计**工作带**上被使用的格子数：输入带设为只读、不计入空间，输出带只写、也不计入，因此可以讨论小于输入长度的空间。若图灵机在所有长度为 $n$ 的输入上至多使用 $s(n)$ 个格子，就说它使用空间 $s(n)$；再要求对应的语言可判定，得到确定性空间类 $\mathrm{SPACE}(s(n))$。允许机器做非确定性猜测、每个分支都不超过 $s(n)$ 个格子，得到 $\mathrm{NSPACE}(s(n))$。标准定义关心 $s(n)\ge \log n$ 的情形，因为输入只读时至少要有对数空间来保存输入头和计数器；对更小的空间，模型细节会改变类的定义。

常用空间类如下：

- $\mathrm{L}=\mathrm{SPACE}(O(\log n))$，对数空间可判定；
- $\mathrm{NL}=\mathrm{NSPACE}(O(\log n))$；
- $\mathrm{PSPACE}=\bigcup_{k\ge1}\mathrm{SPACE}(n^k)$；
- $\mathrm{NPSPACE}=\bigcup_{k\ge1}\mathrm{NSPACE}(n^k)$。

空间可重复使用，所以空间界比时间界更“宽容”。一台使用 $s(n)$ 空间的机器，运行时间可能达到指数级，因为它的配置数是指数级的；反之，多项式时间机器显然只用多项式空间，故 $\mathrm{P}\subseteq\mathrm{PSPACE}$。

### 2. 配置图与可达性

一个配置（configuration）必须完整记录机器在某一时刻的未来所需信息：当前状态、工作带内容、工作带头位置以及输入带头位置。工作带头和输入头的位置各用 $O(\log n)$ 位表示；当 $s(n)\ge \log n$ 时，一个配置的长度为 $O(s(n))$ 位，可能的配置总数至多为 $2^{O(s(n))}$。

把每个配置看成顶点，把一步合法转移看成有向边，就得到配置图。确定性机器接受输入，当且仅当从初始配置到某个接受配置有有向路径；非确定性机器接受输入，当且仅当存在这样的路径。因此，空间有界图灵机的接受问题可化归为隐式有向图上的可达性问题。图的顶点数 $N$ 可能是指数级的，但每个顶点的邻接关系可以在 $O(s(n))$ 空间内即时计算，不必把整张图写下来。

### 3. Savitch 定理

**Savitch 定理**：对任意空间可构造函数 $s(n)\ge \log n$，有
$$\mathrm{NSPACE}(s(n))\subseteq \mathrm{SPACE}(s(n)^2).$$
由于 $\mathrm{SPACE}(s(n))\subseteq\mathrm{NSPACE}(s(n))$，取多项式空间即得 $\mathrm{PSPACE}=\mathrm{NPSPACE}$。

证明的基本构件是确定性算法 $\mathrm{Reach}(u,v,i)$，它判断从配置 $u$ 到配置 $v$ 是否有长度不超过 $2^i$ 的路径：

- 当 $i=0$ 时，直接检查 $u=v$ 或 $u$ 到 $v$ 有一条边；后者只需要在 $O(s(n))$ 空间内检查一个相邻配置。
- 当 $i>0$ 时，路径长度不超过 $2^i$，必有一个中间配置 $w$，使两条子路径的长度都不超过 $2^{i-1}$。算法依次枚举所有长度为 $O(s(n))$ 的配置 $w$，递归调用 $\mathrm{Reach}(u,w,i-1)$；若成功，再调用 $\mathrm{Reach}(w,v,i-1)$。只有前一个递归返回成功后，才需要保存 $w$ 并进入后一个递归。

配置图最多有 $N\le 2^{O(s(n))}$ 个顶点。任取最短路径，其长度小于 $N$，所以只需取 $i=O(\log N)=O(s(n))$。递归深度为 $O(\log N)=O(s(n))$ 层；每层只需保存两个配置和递归参数，占 $O(s(n))$ 空间，因此总空间为 $O(s(n)^2)$。关键在于**不保存整条路径**：后半段的可达性根据端点重新计算，空间随递归返回而释放，这正是平方界而非指数界的原因。由 $u$ 到某个接受配置的可达性即可判定原输入。

### 4. 包含关系与空间层次

由定义与上述事实可得：
$$\mathrm{L}\subseteq\mathrm{NL}\subseteq\mathrm{P}\subseteq\mathrm{NP}\subseteq\mathrm{PSPACE}=\mathrm{NPSPACE}\subseteq\mathrm{EXP}.$$

其中几个包含的理由各不相同：

- $\mathrm{NL}\subseteq\mathrm{P}$：NL 机器的配置数为 $2^{O(\log n)}=n^{O(1)}$，可以显式构造配置图并做确定性广度优先搜索，时间为多项式。
- $\mathrm{P}\subseteq\mathrm{PSPACE}$：多项式时间机器至多写多项式个格子。
- $\mathrm{NPSPACE}=\mathrm{PSPACE}$：即 Savitch 定理。
- $\mathrm{PSPACE}\subseteq\mathrm{EXP}$：确定性空间 $n^k$ 的机器至多有 $2^{O(n^k)}$ 个配置；若运行超过这个步数仍未停机，就会重复配置并进入循环。因此可在指数时间内模拟并判定。

空间层次定理给出更强的分离：若 $s(n)=o(S(n))$ 且两者可构造函数，则 $\mathrm{SPACE}(s(n))\subsetneq\mathrm{SPACE}(S(n))$。于是 $\mathrm{L}\subsetneq\mathrm{PSPACE}$，即对数空间严格弱于多项式空间。另一方面，$\mathrm{L}$ 与 $\mathrm{NL}$、$\mathrm{P}$ 与 $\mathrm{PSPACE}$、$\mathrm{NP}$ 与 $\mathrm{PSPACE}$ 是否相等仍未解决；已知的严格分离并不能自动推出这些类之间的不等式。

Immerman–Szelepcsényi 定理给出 $\mathrm{NL}=\mathrm{coNL}$：有向图可达性的补问题（不可达）仍在 NL 中。这是非确定性空间类少见的补封闭结论；对非确定性时间类，类似命题 $\mathrm{NP}=\mathrm{coNP}$ 仍是开放问题。

### 5. PSPACE 完全性

**TQBF**（真量化布尔公式）是 PSPACE 完全的。输入是一个所有变量都被量词限定的布尔公式，询问它是否为真。判定时可按量词从左到右递归尝试变量的真假，只需保存当前赋值和递归栈，使用多项式空间；反向归约通过配置表的基本思想，把多项式空间机器的计算编码为多项式长度的量化公式，再让量词表达“存在后继”或“对所有后继”的要求。

**广义地理游戏**（Generalized Geography）也是 PSPACE 完全的：在一个有向图上，玩家交替沿未访问过的边移动，不能移动者输。状态需要记录当前顶点和已访问集合，因此属于 PSPACE；从 QBF 的归约说明其困难性。此类“双人轮流游戏”与量词交替结构相通，是 PSPACE 完全性的典型直觉来源。

## 关键推导与直觉

1. **Savitch 的“中点递归”**：判断 $u$ 能否在 $2^i$ 步内到 $v$，不必枚举整条路径，只要枚举中点 $w$，先后判断 $u\to w$ 和 $w\to v$。判断是递归的，两个判断可以复用同一块空间；每层多花一个配置的空间，所以空间从线性路径长度变成“层数 × 配置大小”，即 $O(\log N)\times O(s)=O(s^2)$。
2. **为什么配置数只跟空间有关**：工作带有 $s$ 个格子、每个格子常数字母表；状态数常数；带头位置只有 $\log s$ 位；总组合数为 $2^{O(s)}$。时间再长，机器也只能重复配置；重复后若还不停机，就会永远循环。
3. **NL 包含于 P 的本质**：NL 的配置图规模是多项式级别的，虽然图是隐式的，但可以显式遍历；这说明“非确定性对数空间”仍落在多项式时间内。

## 常见误区

- 误区：Savitch 定理说明 $\mathrm{NSPACE}(s)=\mathrm{SPACE}(s)$。→ 正解：它给的是平方开销 $\mathrm{SPACE}(s^2)$；只有在多项式空间尺度上才得到 PSPACE = NPSPACE。
- 误区：时间有多长，配置数就有多少。→ 正解：配置数由空间上界决定，至多 $2^{O(s)}$；运行更久只会重复配置。
- 误区：Savitch 算法需要保存递归路径上的所有配置，因此空间指数级。→ 正解：每层只保存两个端点和一个参数；递归返回后中间信息可丢弃。
- 误区：$\mathrm{NL}=\mathrm{coNL}$ 与 $\mathrm{NP}=\mathrm{coNP}$ 都已解决。→ 正解：前者已由 Immerman–Szelepcsényi 定理证明，后者仍是开放问题。
- 误区：Savitch 定理能推出 $\mathrm{P}=\mathrm{PSPACE}$ 或 $\mathrm{L}=\mathrm{NL}$。→ 正解：它只比较确定性与非确定性空间，不比较空间与时间，也不证明对数空间是否封闭于确定性计算。

## 自查问题

1. 用配置图说明为什么一台使用 $s(n)$ 空间的图灵机至多有 $2^{O(s(n))}$ 个配置，并解释“运行时间超过配置数就会循环”。（见 `cs/computational-complexity/space-complexity#1`）
2. 写出 Savitch 可达性递归的空间账单：为什么递归深度和每层空间都是 $O(s(n))$，而不是 $O(2^{s(n)})$？（见 `cs/computational-complexity/space-complexity#2`）
3. 从配置图出发，证明 $\mathrm{NL}\subseteq\mathrm{P}$ 与 $\mathrm{PSPACE}\subseteq\mathrm{EXP}$。（见 `cs/computational-complexity/space-complexity#3`）
4. 为什么 $\mathrm{PSPACE}=\mathrm{NPSPACE}$ 成立，但 $\mathrm{P}=\mathrm{PSPACE}$ 未知？Savitch 定理比较的是哪两类资源？（见 `cs/computational-complexity/space-complexity#4`）
5. TQBF 为什么属于 PSPACE？量词交替与双人游戏之间有什么对应关系？（见 `cs/computational-complexity/space-complexity#5`）
