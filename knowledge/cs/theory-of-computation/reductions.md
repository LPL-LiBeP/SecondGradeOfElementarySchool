---
id: cs/theory-of-computation/reductions
title: NP 完全性与多项式归约
subject: cs
course: 计算理论
courseSlug: theory-of-computation
order: 4
difficulty: 4
prerequisites: [cs/theory-of-computation/complexity]
related: []
tags: [归约, NP完全, Cook-Levin, 3-SAT, 多项式层级]
---

# NP 完全性与多项式归约

## 定位

归约把“一个问题”翻译成“另一个问题”，是复杂度理论中比较问题难度的基本工具。NP 完全性用归约指出：尽管 SAT、团、顶点覆盖等问题形态各异，它们在多项式时间内同样难；只要其中一个被证明属于 P，整个 NP 就等于 P。Cook–Levin 定理首次给出 NP-完全问题，此后的归约链把大量自然问题纳入这一类。本节还引入 coNP 与多项式层级，刻画量词交替带来的层次。

## 知识清单

- 判定问题、优化问题及其相互联系
- 多一（Karp）归约与图灵（Cook）归约
- NP-hard、NP-complete 的定义与 P=NP 的影响
- Cook–Levin 定理与计算表（tableau）证明
- SAT→3-SAT，3-SAT→CLIQUE→独立集→顶点覆盖
- 3-着色、哈密顿路、子集和等 NP-完全问题
- coNP、多项式层级 PH 及其塌缩
- Ladner 定理：NP 中间问题是怎样存在的

## 核心内容

### 1. 判定问题与两类归约

把问题看成语言，输入 $x$ 的“是”实例集合为 $L$。优化问题“最大团有多大”没有直接的是/否形式，但它的**判定版本**“是否存在大小至少 $k$ 的团”保留了难度：知道判定器就能用二分查找加自归约求出最优值，反之求最优值当然给出判定。因此 NP 完全性理论以判定问题为主。

**多项式多一归约** $A\le_p^m B$：存在多项式时间可计算函数 $f$，使对一切 $x$，
$$x\in A\iff f(x)\in B.$$
$f$ 把 $A$ 的每个实例变成 $B$ 的实例，且保持“是/否”答案。**多项式图灵归约** $A\le_p^T B$ 放宽为：存在多项式时间图灵机，它在带一个“$B$ 的判定器”作黑箱（每问一次记一步、可在多项式时间内问多项式次）时判定 $A$。多一归约是图灵归约的特例（$A\le_p^m B\Rightarrow A\le_p^T B$），因此图灵归约能表达的关系更多；“图灵归约下的 NP-hard”条件更弱、涵盖的问题更多，而多一归约下的 NP-hard 要求更严格。若 $B\in\mathrm P$，两种归约都推出 $A\in\mathrm P$；证明自然问题的 NP-完全性时通常构造显式的多一归约。

归约具有传递性：$A\le_p^m B$ 且 $B\le_p^m C$ 推出 $A\le_p^m C$。复合仍是多项式时间。利用这个传递性，一旦有了第一个难问题，后续问题只需从它归约。

### 2. NP-hard、NP-complete 与 P vs NP

设 $A$ 是一个语言。$A$ 是 **NP-hard** 的（关于多一归约），如果每个 $L\in\mathrm{NP}$ 都满足 $L\le_p^m A$；若 $A\in\mathrm{NP}$ 且 $A$ 是 NP-hard 的，则称 $A$ 是 **NP-完全**的。等价地，$A$ 是 NP-完全当且仅当 $A\in\mathrm{NP}$，且存在某个 NP-完全问题 $B$ 使 $B\le_p^m A$（结合传递性）。注意 NP-hard 不要求 $A\in\mathrm{NP}$：停机问题在映射归约下是 NP-hard 的（对每个 NP 语言 $L$，把实例 $x$ 变换为一台先模拟 $L$ 的判定器、当且仅当 $x\in L$ 时才停机的图灵机的编码；该变换只需写出固定判定器的代码并硬编码 $x$），但它不可判定。

最核心的推论：若 $A$ 是 NP-完全且 $A\in\mathrm P$，则对每个 $L\in\mathrm{NP}$，$L\le_p^m A$，于是 $L\in\mathrm P$，故 $\mathrm P=\mathrm{NP}$。逆否命题：若 $\mathrm P\ne\mathrm{NP}$，则任何 NP-完全问题都不属于 P、没有多项式时间算法。若 $\mathrm P=\mathrm{NP}$，则 NP-完全问题都属于 P，**但指数时间问题不一定变容易**：时间层级定理仍给 $\mathrm P\subsetneq\mathrm{EXP}$。

证明某问题 $Q$ 是 NP-完全的，标准两步：(1) 给出判定或验证规则，说明 $Q\in\mathrm{NP}$；(2) 构造多项式时间多一归约 $B\le_p^m Q$，其中 $B$ 是已知 NP-完全问题。方向绝不能反：从 $Q$ 归约到已知难问题只证明 $Q$ 不比它难。

### 3. Cook–Levin 定理：SAT 是 NP-完全的

**定理（Cook–Levin）**：布尔公式可满足性问题
$$\mathrm{SAT}=\{\langle\varphi\rangle:\varphi\text{ 有满足赋值}\}$$
是 NP-完全的；只允许合取范式（CNF）的 CNF-SAT，以及每个子句恰有三个文字的 3-SAT，也都是 NP-完全的。

$\mathrm{SAT}\in\mathrm{NP}$ 显然：证书是一个满足赋值，逐子句代入验证只需多项式时间。难的部分是 NP-hard：任取 $L\in\mathrm{NP}$，设非确定图灵机 $N$ 在时间 $p(n)$（$n=|x|$，$p$ 为多项式）内判定它。对输入 $x$ 构造一个公式 $\varphi_x$，大意是“存在某个长度不超过 $p(n)$ 的接受计算表”。

**计算表（tableau）** 是一个 $(p(n)+1)\times(p(n)+1)$ 的表格：第 $i$ 行记录时刻 $i$ 的格局（状态、读写头位置、整个带内容），列对应带格。因 $N$ 最多走 $p(n)$ 步，只需记录 $0,\dots,p(n)$ 行与前 $p(n)$ 个带格；初始行固定为 $q_0x$ 后接空白，接受格局要求某行含接受状态。引入布尔变量刻画每个格子是哪个带符号、读写头是否在第 $j$ 格、每行处于哪个状态；用子句保证：

- 每行每个位置恰有一种符号（至少一个、两两互斥），且恰有一个读写头位置；
- 初始行与输入 $x$ 相符，某一行处于接受状态；
- 对每个时刻 $i$ 与每个位置 $j$，相邻两行在 $j-1,j,j+1$ 三格内的变化符合 $N$ 的一条转移，或读写头不在附近时该格保持不变。

每条局部约束只涉及常数个变量，可以写成常数长度子句的合取；表格共 $O(p(n)^2)$ 个格子，故公式总长度 $O(p(n)^2)$。于是 $\varphi_x$ 可满足当且仅当 $N$ 在 $x$ 上有接受计算，构造 $\varphi_x$ 可在多项式时间内完成，故 $L\le_p^m\mathrm{SAT}$。为得到 CNF，可用 Tseitin 变换：对任意布尔公式系统的每个子公式引入新变量并用 $O(1)$ 个子句写出其与输入的等价关系，得到大小线性的 CNF，且可满足性保持。这解释了为什么 CNF-SAT 与 3-SAT 同样是 NP-完全的：它们并不比任意公式 SAT 简单（3-SAT ≤ SAT 显然，SAT ≤ 3-SAT 由 Tseitin 与子句拆分给出）。

### 4. 经典 NP-完全问题与归约链

**3-SAT 是 NP-完全的**。为把任意 CNF-SAT 归约到 3-SAT：长度 $k>3$ 的子句 $(l_1\vee l_2\vee\cdots\vee l_k)$ 用 $k-3$ 个新变量 $z_1,\dots,z_{k-3}$ 替换为
$$(l_1\vee l_2\vee z_1)\wedge(\neg z_1\vee l_3\vee z_2)\wedge\cdots\wedge(\neg z_{k-3}\vee l_{k-1}\vee l_k).$$
原子句满足时可沿链选择 $z_i$ 使每个新子句成立；反之新子句组满足时，若原子句全假则从第一个新子句开始被迫 $z_1$ 真、$z_2$ 真……最终最后一个子句假，矛盾。长度 $1$ 或 $2$ 的子句可通过重复文字补足三个。每个子句最多增常数个变量，总体保持可满足性。

**3-SAT $\le_p^m$ CLIQUE**。CLIQUE 问“图是否有大小至少 $k$ 的团”。给定 $m$ 个子句的 3-SAT 公式，构造 $m$ 个三元组（每子句一组，组内放三个文字的顶点），不同子句组的两个顶点之间连边，除非它们的文字互补（如 $x$ 与 $\neg x$）。取 $k=m$。公式可满足时每个子句选一个为真的文字，这些顶点两两不互补，构成 $m$-团；反之 $m$-团在每个子句组中恰取一个顶点，且不取互补文字，按“所取文字为真”赋值（未出现的变量任意）即满足所有子句。CLIQUE 的证书是 $k$ 个顶点，验证两两相邻只需多项式时间，故 CLIQUE 是 NP-完全的。

**CLIQUE 到独立集、顶点覆盖**。在补图中，团对应独立集（两两不相邻的顶点集），所以 $\mathrm{CLIQUE}\le_p^m\mathrm{INDEPENDENT\ SET}$。$S$ 是 $G$ 的顶点覆盖当且仅当 $V\setminus S$ 是独立集，因此“有大小 $k$ 的顶点覆盖”等价于“有大小 $|V|-k$ 的独立集”，得到 $\mathrm{IS}\le_p^m\mathrm{VERTEX\ COVER}$。三者都在 NP 中，故都是 NP-完全的。若问“至多”或“至少”不要混淆：团和独立集是至少 $k$ 越好，顶点覆盖是至多 $k$ 越好。

更多标准的 NP-完全问题：**3-着色**（用三种颜色给图着色使相邻不同色，由 3-SAT 用变量三角形和子句 gadget 归约）、**哈密顿路**、**子集和**（给定整数集与目标和，问是否有子集和等于目标）与 **PARTITION**（平分整数集）。这些问题的证明都是“先证属于 NP，再从已知 NP-完全问题做多项式多一归约；归约中用整数编码或图 gadget 模拟布尔选择”。其共同点是：布尔约束（变量一致性、子句满足）被翻译成局部组合结构，而 gadget 强制“选择”与“一致性”。

### 5. coNP、多项式层级与 Ladner 定理

**coNP** $=\{L:\bar L\in\mathrm{NP}\}$。例如 UNSAT（公式不可满足）属于 coNP；$\overline{\mathrm{SAT}}$ 是 coNP-完全的（coNP-hard 与 coNP-complete 的定义对 NP 取补）。若 NP-完全问题 $L$ 的补 $\bar L$ 也在 NP 中，则 $L\in\mathrm{NP}\cap\mathrm{coNP}$；特别地若 SAT 的补属于 NP，则 $\mathrm{NP}=\mathrm{coNP}$。已知 $\mathrm P\subseteq\mathrm{NP}\cap\mathrm{coNP}$；$\mathrm{NP}\ne\mathrm{coNP}$ 是比 $\mathrm P\ne\mathrm{NP}$ 更强的猜想（若 P=NP，则两者相等）。

**多项式层级 PH** 把 NP 的“存在一个多项式长证书”推广为常数次交替量词。对 $i\ge1$，$L\in\Sigma_i^P$ 若存在多项式时间关系 $R$ 与多项式 $q$ 使
$$x\in L\iff Q_1y_1Q_2y_2\cdots Q_iy_i\,R(x,y_1,\dots,y_i),$$
其中 $Q_j$ 交替取 $\exists,\forall$，首个为 $\exists$，每个 $y_j$ 长度 $\le q(|x|)$。类似 $\Pi_i^P$ 以 $\forall$ 开头，且 $\Pi_i^P=\mathrm{co}\Sigma_i^P$。等价地 $\Sigma_{i+1}^P=\mathrm{NP}^{\Sigma_i^P}$（允许对 $\Sigma_i^P$ 问题作多项式次询问的非确定多项式时间），$\Pi_{i+1}^P=\mathrm{co}\Sigma_{i+1}^P$。于是
$$\Sigma_0^P=\Pi_0^P=\mathrm P,\quad \Sigma_1^P=\mathrm{NP},\quad \Pi_1^P=\mathrm{coNP},\quad \mathrm{PH}=\bigcup_{i\ge1}\Sigma_i^P.$$
已知 $\mathrm{NP}\cup\mathrm{coNP}\subseteq\Sigma_2^P\cap\Pi_2^P\subseteq\mathrm{PH}\subseteq\mathrm{PSPACE}$。若 $\Sigma_i^P=\Pi_i^P=\Sigma_{i+1}^P$ 中的某个等式成立，则整个 PH 塌缩到该层（对所有更高层不再增长）；若 P=NP，则 PH=P。是否 PH=PSPACE 未知。

**Ladner 定理**：若 $\mathrm P\ne\mathrm{NP}$，则存在语言 $L\in\mathrm{NP}\setminus\mathrm P$ 且 $L$ 不是 NP-完全的。这样的 $L$ 称为 **NP-中间问题**。证明用“缓慢对角化”：同时枚举短时间机器和归约，交替设置条件，使 $L$ 与每台短时间机器不同、又拒绝每个可能的归约，最终 $L\in\mathrm{NP}$、不在 P、也不 NP-完全。常见候选（尚未证明为中间问题）包括整数分解（在 NP∩coNP）与图同构（在 NP∩coNP）；它们的未知状态与 P vs NP 的未解状态一致。Ladner 定理说明：若 P≠NP，NP 并不只有“多项式可解”和“NP-完全”两类，中间地带有丰富的结构。

## 关键推导与直觉

1. **Cook–Levin 为什么只需多项式大小**：计算表有 $O(p(n))$ 行、$O(p(n))$ 列，共 $O(p(n)^2)$ 个格子。每个格子“是什么符号/读写头是否在此/处于何状态”用常数个布尔变量描述；“相邻两行合法转移”只依赖一个头附近的常数个格子（头至多移动一格），所以每项约束是常数大小子句。整张表的合法性因此是一个大小 $O(p(n)^2)$ 的 CNF，并且“合法计算表”与“公式满足赋值”一一对应——这正是把“存在一条接受路径”变成“存在一个满足赋值”的关键。
2. **归约方向与 P=NP 的传递性**：$A\le_p^m B$ 意味“$B$ 的算法能给出 $A$ 的算法”，即 $A$ 不比 $B$ 难。所以证明新问题 $Q$ 难，要把已知难问题归约到 $Q$：SAT $\le_p^m Q$。若 $Q\in\mathrm P$，则 SAT $\in\mathrm P$，进而所有 NP 问题都在 P 中，因为每个 NP 问题可先归约到 SAT 再用 $Q$ 的算法。这个链条用到了归约的传递性与“P 对多项式归约封闭”这两条性质。
3. **3-SAT 到 CLIQUE 的图景**：每个子句是一个“必须至少选一个真文字”的局部选择，且不同子句不能选互相矛盾的文字。把每个文字做成顶点、矛盾做成缺边，团就是“每句选一个且全局一致”。这种“选择 $+$ 冲突图”的构造是 NP-完全性归约的通用套路：组合问题常被编码为局部选择与冲突约束，图、整数、着色都是承载这些约束的不同介质。

## 常见误区

- 误区：证明 $Q$ 是 NP-完全时，把 $Q$ 归约到一个已知 NP-完全问题。 → 正解：方向相反。要证 $Q$ 至少一样难，应把已知 NP-完全问题 $B$ 归约到 $Q$（$B\le_p^m Q$），同时另外证明 $Q\in\mathrm{NP}$。
- 误区：NP-hard 就是 NP-完全。 → 正解：NP-完全 $=$ NP-hard 且属于 NP。停机问题是 NP-hard 的但不可判定，因此不属于 NP，不是 NP-完全。判定 SAT 的任意图灵机停机问题也可作为 NP-hard 却不属于 NP 的例子。
- 误区：Cook–Levin 证明了 SAT 没有多项式算法。 → 正解：它只证明 SAT 是 NP-完全的，即 SAT 有有效算法当且仅当 P=NP。P=NP 是否成立仍是开放问题。
- 误区：P=NP 会让所有问题都变容易。 → 正解：P=NP 仅使 NP 中的问题属于 P；由时间层级定理 P⊊EXP，指数时间问题仍严格更难，只是 NP 完全问题不再“难”。
- 误区：coNP-完全问题就是 NP-hard。 → 正解：仅当 NP=coNP 时才成立。coNP-完全指在 coNP 中难（所有 coNP 问题可归约到它）；UNSAT 是 coNP-完全的，未知是否 NP-hard。
- 误区：任何公式都可以等代价地转成 3-CNF。 → 正解：变换保持的是**可满足性**，不是逻辑等价；Tseitin 变换引入辅助变量后，原公式与其 CNF 同可满足但变量更多。若新增变量不参与约束或子句拆分不等价，归约就会出错。
- 误区：若 P≠NP，NP 中除 P 之外就全是 NP-完全问题。 → 正解：Ladner 定理保证在 P≠NP 时存在 NP-中间问题，它们不在 P 也不是 NP-完全；是否存在“自然的”中间问题（如整数分解）仍未知。
- 误区：多一归约与图灵归约总是一样。 → 正解：多一归约只能做一次保持答案的变换，图灵归约可自适应地多次询问黑箱；后者定义的要求更强（难类更大）。NP-完全性通常用多一归约，但 SAT 的构造性搜索等结果使用图灵归约/自归约。

## 自查问题

1. 写出 NP-完全的定义；若某个 NP-完全问题属于 P，如何推出 P=NP？
2. 给定一个 3-SAT 实例，如何构造对应的 CLIQUE 实例？为什么“满足赋值”与“$m$-团”一一对应？
3. Cook–Levin 的计算表有多少格？为什么能把它写成一个多项式大小的 CNF？
4. 什么是多项式层级 $\Sigma_i^P$？$\mathrm{P}=\mathrm{NP}$ 或 $\Sigma_i^P=\Pi_i^P$ 会怎样导致层级塌缩？
5. 多一归约与图灵归约有何区别？Ladner 定理对 NP 的问题结构说明了什么？

（答案与解析见对应习题：`cs/theory-of-computation/reductions#1` 等。）
