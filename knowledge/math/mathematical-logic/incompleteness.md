---
id: math/mathematical-logic/incompleteness
title: 可计算性与不完备性
subject: math
course: 数理逻辑
courseSlug: mathematical-logic
order: 4
difficulty: 4
prerequisites: [math/mathematical-logic/formal-systems]
related: []
tags: [可计算性, 递归函数, Gödel不完备性, 停机问题]
---

# 可计算性与不完备性

## 定位

Gödel 完备性定理说明一阶逻辑的有效式都可形式证明；但把算术的非逻辑公理加入形式系统后，想用有限、机械的规则判定所有算术真理，就会遇到 Gödel 的两条不完备性定理。本节点先建立“机械可计算”的模型（图灵机、递归函数、停机问题），再用 Gödel 编号把语法与证明算术化，证明足够强的一致递归公理化算术理论不完备，也不能证明自身一致性。

## 知识清单

- 算法、图灵机、寄存器机、递归函数与 $\lambda$-演算；Church–Turing 论题
- 可判定、递归可枚举（半可判定）与不可判定问题
- 停机问题不可判定；归约与 Rice 定理
- 通用图灵机；停机集 $K=\{(M,w):M\ \text{在}\ w\ \text{上停机}\}$ 是 r.e. 但不可判定
- Gödel 编号、原始递归函数、$\Sigma_1$ 公式、可表示性
- 可证性谓词 $\mathrm{Prov}_T(x)$ 与 Hilbert–Bernays–Löb 可导出条件
- 对角引理（不动点引理）
- Gödel 第一不完备性定理；Rosser 定理（去掉 $\omega$-一致性）
- Gödel 第二不完备性定理；$\mathrm{Con}(T)$ 的表述
- 真实但不可证的算术命题：Goodstein 定理、Paris–Harrington 定理（对 PA）
- 真算术 $\mathrm{Th}(\mathbb N)$ 完备但不可递归可枚举；Tarski 真不可定义定理
- 不可判定性、一致性证明的强度与 Gentzen 的 $\varepsilon_0$ 方法

## 核心内容

### 1. 可计算性与停机问题

**图灵机**（Turing machine）由一个有限状态控制器、一条两端无限的纸带和读写头组成。每一步根据当前状态与读写头下的符号，改写符号、移动一格并转入新状态。若从初始配置出发经有限步到达停机状态，则称机器在该输入上**停机**。图灵机计算的函数一般是“部分函数”：有些输入上不停机。

与图灵机等价的计算模型还有 $\mu$-递归函数、寄存器机、$\lambda$-演算、随机存取机等。它们能计算的函数类相同，这是一个数学定理；**Church–Turing 论题**说直观上“机械可计算”的函数恰好就是这些模型可计算的函数，它不是可以证明的定理，而是对“算法”概念的形式化与经验概括。

集合 $A\subseteq\mathbb N$ 称为**可判定**（递归）的，若其特征函数
$$\chi_A(n)=\begin{cases}1,& n\in A,\\0,& n\notin A\end{cases}$$
是可计算的。$A$ 称为**递归可枚举**（r.e.，半可判定）的，若 $A$ 是某个部分可计算函数的定义域，等价地存在图灵机半判定 $A$：$n\in A$ 时停机接受，$n\notin A$ 时可能不停机。若 $A$ 与补集 $\bar A$ 都 r.e.，则 $A$ 可判定：并行模拟两台半判定机，必有一台停机。

**停机问题**：$H=\{\langle M,w\rangle:\text{图灵机 }M\text{ 在输入 }w\text{ 上停机}\}$ 是 r.e. 的（直接模拟），但不可判定。假设有可判定程序 $P$ 判定 $H$。构造程序 $D$：输入 $x$，把 $x$ 当作图灵机的描述，询问 $P$ 关于 $\langle x,x\rangle$ 的答案；若 $P$ 说停机，$D$ 就进入死循环，否则 $D$ 停机。取值 $x=D$：若 $D(D)$ 停机，按 $P$ 的正确答案它应不停机，矛盾；若它不停机，按 $P$ 它应停机，也矛盾。因此不存在判定 $H$ 的算法。停机问题的不可判定性也可表述为：不存在一个全能程序，能对任意程序与输入判断该程序是否最终终止。

**归约**是转移不可判定性的标准工具。若 $A\le_m B$，即有一个可计算函数 $f$ 使 $n\in A\iff f(n)\in B$，则 $B$ 可判定蕴含 $A$ 可判定；所以从 $H$ 出发的许多问题都可证不可判定。**Rice 定理**：对部分可计算函数构成的集合，任何非平凡的**语义性质**（只依赖函数 $x\mapsto\varphi_x(x)$ 本身而非程序编码）都不可判定。这里“非平凡”指既不是空集也不是全部指标集。这说明不能靠分析程序行为自动判定“该程序是否计算恒等函数”“是否对某输入发散”等语义问题。对具体程序有时当然可以证明发散或终止，Rice 定理说的是不存在对所有程序的统一判定算法。

### 2. 算术化与 Gödel 编号

Gödel 的关键思想是：把形式系统的符号、公式、证明全部编码成自然数，使关于语法与证明的命题变成关于自然数的命题。取一个可计算的一一编码 $\ulcorner\cdot\urcorner$：把符号串按字母表编号再作素数分解，或采用任何原始递归的编码方案。于是：

- “$x$ 是某个公式的 Gödel 数”是原始递归关系；
- “$p$ 是公式 $\varphi$ 的一个证明”记为 $\mathrm{Proof}_T(p,\ulcorner\varphi\urcorner)$，也是原始递归关系（只需机械检查每一步是否是公理或由规则得到）；
- “$\varphi$ 在 $T$ 中可证”定义为
  $$\mathrm{Prov}_T(\ulcorner\varphi\urcorner)\equiv\exists p\,\mathrm{Proof}_T(p,\ulcorner\varphi\urcorner),$$
  这是一个 $\Sigma_1$ 公式（存在一个有限证明见证）。

若 $T$ 是递归可公理化的，则 $\mathrm{Proof}_T$ 原始递归；若 $T$ 包含足够多的算术（通常取 Robinson 算术 $Q$，它有限公理化并包含 $0,S,+,\cdot,<$ 的基本公理），则 $T$ 能证明每个真的 $\Sigma_1$ 句子（$\Sigma_1$-完备性）。进一步，每个原始递归关系在 $Q$ 中可表示：存在公式 $\rho(\bar x,\bar y)$ 使对每个具体 $n$，$Q$ 可证相应的实例。因此语法元数学可以在算术内部形式化。

**对角引理**（不动点引理）：对任意算术公式 $\psi(x)$，存在一个句子 $G$，使
$$Q\vdash G\leftrightarrow\psi(\ulcorner G\urcorner).$$
构造的方法是取能表示“对角函数”$d(n)=\ulcorner\varphi_n(n)\urcorner$ 的公式，令 $\theta(x)$ 为 $\psi(d(x))$，再令 $G=\theta(\ulcorner\theta\urcorner)$。直观上 $G$ 说“$\psi$ 适用于我自己的编码”，这是自指但完全合法的有限公式。

### 3. 第一不完备性定理

**Gödel 第一不完备性定理**（1931）：设 $T$ 是递归可公理化、一致的算术理论，且 $T$ 包含（或能解释）Robinson 算术 $Q$。则 $T$ 不完备：存在算术句子 $G$ 使 $T\nvdash G$，且 $G$ 在自然数标准模型 $\mathbb N$ 中为真。在更强的 $\omega$-一致性（或 $1$-一致性）假设下，还可证明 $T\nvdash\neg G$。

令 $T$ 满足上述条件，由对角引理取 $G$ 满足
$$T\vdash G\leftrightarrow\neg\mathrm{Prov}_T(\ulcorner G\urcorner).$$
直观地说，$G$ 断言“本句子在 $T$ 中不可证”，这是一个 $\Pi_1$ 句子。证明要点：

1. 若 $T\vdash G$，则存在一个具体证明 $p$，于是 $\mathrm{Prov}_T(\ulcorner G\urcorner)$ 是真实的 $\Sigma_1$ 句子，由 $Q\subseteq T$ 的 $\Sigma_1$-完备性，$T\vdash\mathrm{Prov}_T(\ulcorner G\urcorner)$。但由 $T\vdash G$ 与不动点等价，$T\vdash\neg\mathrm{Prov}_T(\ulcorner G\urcorner)$，与 $T$ 一致矛盾。故 $T\nvdash G$。
2. 因为 $T\nvdash G$，不存在 $G$ 的证明，所以 $\mathrm{Prov}_T(\ulcorner G\urcorner)$ 在 $\mathbb N$ 中为假，$\neg\mathrm{Prov}_T(\ulcorner G\urcorner)$ 为真。不动点等价是 $Q$ 的定理，故 $G$ 在 $\mathbb N$ 中为真。于是 $T$ 漏掉了一个真算术句子。

这里“$G$ 为真”只是说它在标准模型中为真，并非说 $T$ 能证明 $G$。仅假设 $T$ 一致时，不能断定 $T\nvdash\neg G$：一致但不 $\omega$-一致的理论仍可能证明 $\neg G$。若 $T$ 还 $\omega$-一致，则 $T\nvdash\neg G$；因为 $T\vdash\neg G$ 会给出 $T\vdash\mathrm{Prov}_T(\ulcorner G\urcorner)$，而 $\omega$-一致性排除一个理论证明“存在证明”却对每个具体 $p$ 都不证明“$p$ 是证明”。于是 $G$ 与 $\neg G$ 均不可证。

**Rosser 定理**（1936）去掉了 $\omega$-一致性假设：任何一致、递归可公理化且包含 $Q$ 的理论都有不可判定句（$R$ 与 $\neg R$ 都不可证）。Rosser 句比较“$R$ 的证明”与“$\neg R$ 的更短证明”，若 $T\vdash R$ 或 $T\vdash\neg R$，最短证明的比较就导致矛盾，只用到一致性。因此仅假设一致即可保证不可判定句存在；原始 Gödel 句在仅一致时只保证 $G$ 不可证。

**边界条件不可少**：若允许 $T$ 为真算术 $\mathrm{Th}(\mathbb N)=\{\varphi:\mathbb N\models\varphi\}$，它当然完备（每个句子或其否定恰有一个真），但它不是递归可枚举的（Tarski 真不可定义定理的推论）。若删去一致性，矛盾理论可证一切。若删去“足够强”，例如只需可判定或较弱的理论可能有其他行为。因此不能把不完备性理解为“任何形式系统都不完备”。

### 4. 第二不完备性定理

在算术语言中，令
$$\mathrm{Con}(T)\equiv\neg\mathrm{Prov}_T(\ulcorner 0=1\urcorner)$$
（也可用任意矛盾式的编码），它表达“$T$ 不一致”的否定，是一个 $\Pi_1$ 句子。**Gödel 第二不完备性定理**（1931）：若 $T$ 一致、递归可公理化且包含 $Q$，则
$$T\nvdash\mathrm{Con}(T).$$
证明需要把第一定理的论证形式化。可导出条件（Hilbert–Bernays–Löb 条件）包括：若 $T\vdash\varphi$ 则 $T\vdash\mathrm{Prov}_T(\ulcorner\varphi\urcorner)$；$T\vdash\mathrm{Prov}_T(\ulcorner\varphi\urcorner)\to\mathrm{Prov}_T(\ulcorner\mathrm{Prov}_T(\ulcorner\varphi\urcorner)\urcorner)$；以及 $T$ 证明 $\mathrm{Prov}_T(\ulcorner\varphi\to\psi\urcorner)\to(\mathrm{Prov}_T(\ulcorner\varphi\urcorner)\to\mathrm{Prov}_T(\ulcorner\psi\urcorner))$。利用这些条件形式化第一定理可得
$$T\vdash \mathrm{Con}(T)\to G.$$
若 $T\vdash\mathrm{Con}(T)$，则 $T\vdash G$，与第一定理矛盾。因此 $T$ 不能证明自身的一致性。对 $T=\mathrm{PA}$ 或 $T=\mathrm{ZFC}$（若它们一致），结论都成立：它们不能证明自身的 $\mathrm{Con}(T)$。这里的“不能”是在理论内部可证性的意义下；我们站在更强的元理论中（并假定 $T$ 一致）可以断言 $\mathrm{Con}(T)$ 为真。

Löb 定理是第二定理的加强：若 $T\vdash\mathrm{Prov}_T(\ulcorner\varphi\urcorner)\to\varphi$，则 $T\vdash\varphi$。取 $\varphi=\bot$，前提相当于 $T\vdash\neg\mathrm{Prov}_T(\ulcorner\bot\urcorner)$，结论 $T\vdash\bot$，即第二定理。

这些结果不是“一致性无法证明”，而是“不能在理论内部用其自身可形式化的方法证明”。Gentzen 于 1936 年用超限归纳到序数 $\varepsilon_0$ 证明了 PA 的一致性；由于 PA 中不能进行到 $\varepsilon_0$ 的相应超限归纳（该原则的强度超出 PA），这不违反第二定理。这样的证明属于证明论与序数分析（见“模型论与证明论初步”）。

### 5. 后果、例子与限度

- **PA 与 ZFC 的不完备性**：若 PA 一致，它不能判定其 Gödel 句；ZFC 若一致也不能判定自己的 Con(ZFC)。ZFC 还不能判定 CH。需注意 CH 的独立性是由相对一致性/力迫法证明的，并不是第一不完备性定理的直接实例；两个不可判定句的性质不同（算术 $\Pi_1$ 语句 vs 集合论语句）。
- **真实但 PA 不可证的具体组合命题**：Goodstein 定理（Kirby–Paris，1982）断言每个 Goodstein 序列最终归零，在 $\mathbb N$ 中为真，但 PA 不可证；Paris–Harrington 定理（1977）是 Ramsey 型组合命题的一个加强，为真但 PA 不可证。这些例子表明不完备性不是人为构造的自指句，也影响具体组合数学。
- **真算术与可枚举性**：$\mathrm{Th}(\mathbb N)$ 完备但不可递归可枚举；因此“完备”与“可有效公理化”不相容于足够强的算术理论。Tarski 真不可定义定理更直接：不存在算术公式 $\mathrm{Tr}(x)$ 使对每个算术句子 $\varphi$，$\mathbb N\models\mathrm{Tr}(\ulcorner\varphi\urcorner)\leftrightarrow\varphi$，否则可借对角化制造“说谎者”矛盾。
- **一阶逻辑不可判定**：上一节点的完备性说明一阶有效式集是 r.e. 的；但由停机问题归约，它不可判定（Church–Turing）。即使有一个完备的证明演算，也不存在对任意公式判定其有效性的算法；不完全性定理与不可判定性从不同侧面说明形式化的界限。

## 关键推导与直觉

- **对角引理的机制**：把“公式的编号”与“公式作用于自身编号”结合起来。对角函数 $d(n)=\ulcorner\varphi_n(n)\urcorner$ 是可计算的，因而在算术中可表示；取 $\theta(x)=\psi(d(x))$，$G=\theta(\ulcorner\theta\urcorner)$ 就有 $G\leftrightarrow\psi(\ulcorner G\urcorner)$。说谎者悖论式的“本句为假”在语法中被精确限制为“本句不可证”，而“不可证”是可形式化的 $\Pi_1$ 命题。
- **第一定理的两步**：若 $G$ 可证，则“$G$ 可证”这个 $\Sigma_1$ 事实也可在 $T$ 中验证，于是 $T$ 同时证明 $G$ 与 $\neg\mathrm{Prov}(\ulcorner G\urcorner)$，矛盾；故 $G$ 不可证，进而“$G$ 不可证”在标准模型中为真，即 $G$ 为真。整个论证是“可证性谓词的 $\Sigma_1$ 完备性”与“一致性排除矛盾”的结合。
- **第二定理的逻辑**：$T$ 能证明“若我一致，则我的 Gödel 句为真且不可证”这一条件句；若 $T$ 还证明“我一致”，就能推出 $G$，与第一定理冲突。因此一致性不能由 $T$ 自己证明。形式化第一定理需要可导出条件，本质上是把“证明可以机械检查与拼接”这一事实在算术中表达出来。

## 常见误区

- **误区：Gödel 不完备性定理说所有数学真理都不能被证明，或人类永远无法证明 PA 的一致性。** → 正解：定理只针对满足“一致、递归可公理化、包含足够算术”的理论；更强的理论可证明更多句子，$\mathrm{Th}(\mathbb N)$ 在标准模型中始终有确定的真值。第二定理只禁止在理论内部证明自身一致性；在更强的元理论中，或使用 PA 不能形式化的 $\varepsilon_0$ 超限归纳（如 Gentzen 的做法），仍可证明 PA 的一致性。
- **误区：$G$ 不可证，所以 $T$ 一定证明 $\neg G$。** → 正解：仅由一致性不能得出 $T\vdash\neg G$；原始 Gödel 句要在 $\omega$-一致性（或更强）下才两者均不可证。Rosser 句在仅假设一致时给出不可判定句。
- **误区：由于 PA 有不可证的真命题，PA 是不一致的或不健全的。** → 正解：PA 在标准模型中是健全的（其公理为真、规则保真），不一致会推出一切；不完备与不健全是不同概念。PA 无法证明某些真命题只是因为它没有足够强的公理或推理。
- **误区：Gödel 完备性定理与不完备性定理矛盾。** → 正解：前者说逻辑有效式可证、每个一致理论有模型；后者说足够强的算术理论不能判定其语言中的全部算术真理、不能证明自身一致性。两个“完备”的对象不同：一个针对逻辑蕴涵，一个针对理论句子。
- **误区：停机问题不可判定意味着任何单个程序是否停机都无法判断；或者递归可枚举就是可判定。** → 正解：不可判定性否定的是统一判定算法，许多具体程序仍可被证明停机；r.e. 只保证“是”的时候最终停机接受，“否”的时候可能永不停机，只有集合与补集都 r.e. 时才可判定。停机集是 r.e. 却不可判定的典型例子。

## 自查问题

1. 什么是可判定集与递归可枚举集？证明停机问题不可判定；为什么停机集是 r.e. 的却不可判定？
2. Gödel 编号如何把“证明”算术化？写出 $\mathrm{Prov}_T(x)$ 的定义并说明它为什么是 $\Sigma_1$ 的。
3. 叙述并证明对角引理。如何用对角引理构造断言“本句不可证”的 Gödel 句 $G$？
4. 证明第一不完备性定理。$G$ 为什么在标准模型中为真而 PA 不可证？在仅假设一致时为什么不能断定 $\neg G$ 不可证？Rosser 句如何改进？
5. 叙述第二不完备性定理，说明“可导出条件”在形式化第一定理中的作用；Gentzen 的 $\varepsilon_0$ 一致性证明为什么不违反它？

（答案与解析见对应习题：`math/mathematical-logic/incompleteness#1` 等。）
