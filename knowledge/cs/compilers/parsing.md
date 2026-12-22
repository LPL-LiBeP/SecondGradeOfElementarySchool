---
id: cs/compilers/parsing
title: 语法分析
subject: cs
course: 编译原理
courseSlug: compilers
order: 2
difficulty: 3
prerequisites: [cs/compilers/overview-lexing]
related: []
tags: [上下文无关文法, LL分析, LR分析, 语法树]
---

# 语法分析

## 定位

词法分析把字符流变成 token 流，语法分析要判断 token 序列是否符合语言的结构规则，并构造语法树供语义分析使用。本章以上下文无关文法（CFG）为描述工具，系统介绍自顶向下的 LL 分析与自底向上的 LR 分析，以及处理歧义和语法错误的常用方法。

## 知识清单

- 上下文无关文法、推导、最左/最右推导、语法树、歧义
- 消除左递归、提取左公因子；递归下降分析
- FIRST 与 FOLLOW 集合；LL(1) 分析表与表驱动分析
- 自底向上分析、句柄、移进—归约
- LR(0) 项、闭包与 GOTO，规范 LR(0) 项目集
- SLR(1)、LR(1) 与 LALR(1) 分析表
- 移进—归约冲突与归约—归约冲突；优先级与结合性
- 语法错误的恢复策略

## 核心内容

### 1. 上下文无关文法与语法树

**上下文无关文法**（context-free grammar, CFG）是四元组 $G=(V,T,P,S)$：非终结符集 $V$、终结符集 $T$、产生式集 $P$、开始符号 $S\in V$。产生式形如 $A\to\alpha$，$A$ 是非终结符，$\alpha\in(V\cup T)^*$。把 $\alpha$ 中的一个非终结符替换为其右部称为一次推导，$S\Rightarrow^* w$ 表示 $w$ 可由开始符号推出；$L(G)=\{w\in T^*\mid S\Rightarrow^* w\}$ 是该文法生成的语言，这类语言称为上下文无关语言。

推导时若每次都替换当前句型的**最左非终结符**，称为最左推导；类似地有最右推导。**语法树**以开始符号为根，内部结点是非终结符并对其产生式选择分支，叶子是终结符；一棵语法树对应一族推导，最左推导与最右推导给出同一棵树。若一个句子有不止一棵语法树，则称该文法**歧义**。例如
$$E\to E+E\mid E*E\mid (E)\mid id$$
中，`id + id * id` 既可理解为先加后乘，也可先乘后加。通常通过分层文法（引入 $E,T,F$ 让乘除优先级高于加减、左递归让同级运算左结合）或报错时用优先级声明来消除歧义。要判断一个文法是否有歧义是困难的：对任意 CFG 而言该问题是不可判定的，实践中依靠文法设计、工具检测冲突与人工论证。

### 2. 自顶向下分析：LL 方法

自顶向下分析从开始符号出发，试图按输入 token 逐步选择产生式，构造最左推导。带回溯的朴素做法代价可能指数级；LL(1) 分析只向前看一个 token，无回溯地确定产生式。

**左递归**会令递归下降陷入无限循环，例如 $E\to E+T\mid T$ 在尝试 `E+T` 时又先调用 `E`。对直接左递归可改写：若
$$A\to A\alpha_1\mid\cdots\mid A\alpha_m\mid\beta_1\mid\cdots\mid\beta_n,$$
引入新非终结符 $A'$，改为
$$A\to\beta_1A'\mid\cdots\mid\beta_nA',\qquad A'\to\alpha_1A'\mid\cdots\mid\alpha_mA'\mid\varepsilon.$$
间接左递归需先按非终结符排序、代入后继的展开，再消除直接左递归。**提取左公因子**则把 $A\to\alpha\beta_1\mid\alpha\beta_2$ 改为 $A\to\alpha A'$、$A'\to\beta_1\mid\beta_2$，推迟对公共前缀之后部分的选择。两者是让文法适合 LL 分析的常见变换，但变换后文法的生成能力不变、解析树形状可能改变。

对串 $\alpha$，$\operatorname{FIRST}(\alpha)$ 是 $\alpha$ 能推导出的串的首终结符集合；若 $\alpha\Rightarrow^*\varepsilon$，则 $\varepsilon\in\operatorname{FIRST}(\alpha)$。对非终结符 $A$，$\operatorname{FOLLOW}(A)$ 是某些句型中紧跟 $A$ 之后的终结符集合，并约定输入结束符 `$` $\in\operatorname{FOLLOW}(S)$。计算 FIRST 时从终结符向前传播，遇到可空非终结符继续向后看；计算 FOLLOW 时反复使用：若 $A\to\alpha B\beta$，则 $\operatorname{FIRST}(\beta)\setminus\{\varepsilon\}\subseteq\operatorname{FOLLOW}(B)$，若 $\beta\Rightarrow^*\varepsilon$ 则 $\operatorname{FOLLOW}(A)\subseteq\operatorname{FOLLOW}(B)$，这是求解集合包含方程的不动点过程。

**LL(1) 分析表** $M[A,a]$ 的构造：对产生式 $A\to\alpha$，若 $a\in\operatorname{FIRST}(\alpha)$，把该产生式填入 $M[A,a]$；若 $\varepsilon\in\operatorname{FIRST}(\alpha)$，则对所有 $b\in\operatorname{FOLLOW}(A)$，把 $A\to\alpha$ 填入 $M[A,b]$。若表中每个格子至多一个产生式，称文法为 **LL(1)**。等价地：对 $A\to\alpha\mid\beta$，要求 $\operatorname{FIRST}(\alpha)\cap\operatorname{FIRST}(\beta)=\varnothing$；若 $\alpha$ 可空，还要求 $\operatorname{FIRST}(\beta)\cap\operatorname{FOLLOW}(A)=\varnothing$（反之亦然）。分析时用栈保存待展开的符号：栈顶是非终结符 $A$、当前 token 为 $a$ 时查表 $M[A,a]$，用右部替换 $A$（逆序压栈）；栈顶是终结符时与输入匹配并弹出；栈空且输入读完则接受，否则报错。LL 分析产生最左推导，时间线性于输入长度，递归下降实现自然，但能处理的文法必须无左递归且满足 LL(1) 条件，表达力不及 LR。

### 3. 自底向上分析：LR 方法

自底向上分析从输入串开始，反复寻找句柄（某个产生式的右部，且归约后仍可归约到开始符号的子串）并归约为左部非终结符，最终归约到开始符号。**LR 分析器**把输入自左向右扫描、尽可能晚地决定何时归约，因此能处理更丰富的文法，包括许多左递归文法；各种 LR 方法的区别在于如何计算"何时可以归约、用哪个产生式"。

LR 分析的核心对象是**项**（item）：在产生式右部加一个点，表示分析到哪一步，如 $A\to\alpha\cdot\beta$。点的右侧是尚待匹配的输入，左侧是已进入栈中的部分。**闭包** $\operatorname{CLOSURE}(I)$：若 $A\to\alpha\cdot B\beta\in I$，则对每个 $B\to\gamma$ 把 $B\to\cdot\gamma$ 加入，重复至不动点，因为要匹配 $B$ 必须先开始匹配其某个产生式。**GOTO** 函数：$\operatorname{GOTO}(I,X)$ 是 $I$ 中所有点在 $X$ 前的项把点移过 $X$ 后的集合的闭包。求各项目集的闭包与 GOTO，得到 LR(0) 规范项目集族；状态转移就是 GOTO，初始项目集含 $S'\to\cdot S$。当项 $S'\to S\cdot$ 出现即接受。对某个状态中的项 $A\to\alpha\cdot$，若按该产生式归约，需知道应查看哪些后继 token；不同方法给出不同答案：

- **SLR(1)**：若 $a\in\operatorname{FOLLOW}(A)$，则在 $a$ 处用 $A\to\alpha$ 归约。它只使用非终结符的 FOLLOW 集合，构造简单，但可能产生不必要的冲突，弱于 LR(1)。
- **LR(1)**：项附带一个向前看符号，$[A\to\alpha\cdot\beta,a]$ 表示归约 $A$ 时希望看到 $a$。闭包中若 $B\to\cdot\gamma$ 由 $A\to\alpha\cdot B\beta$ 引入，则其向前看符号是 $\operatorname{FIRST}(\beta a)$（若 $\beta$ 可空则包括 $a$）。对归约项 $[A\to\alpha\cdot,a]$，只在 $a$ 处归约。规范 LR(1) 能识别的语言是确定上下文无关语言（DCFL），但项目集数量可能很大。
- **LALR(1)**：把 LR(1) 中"同心"（除向前看符号外项目相同）的项目集合并为一个状态。它比 SLR 强、比 LR(1) 弱，分析表规模接近 SLR，是 yacc/bison 等工具常用的方式；合并偶尔会引入在规范 LR(1) 中不存在的归约—归约冲突。

LR 分析表的动作有两类：状态 $i$ 遇到向前看符号 $a$ 时，若项 $A\to\alpha\cdot a\beta$ 存在则**移进**到 $\operatorname{GOTO}(i,a)$；若有归约项 $A\to\alpha\cdot$ 且 $a$ 在相应向前看集合中则**归约**；遇到接受项则**接受**。若同一个格子既要移进又要归约，称为**移进—归约冲突**；多个归约产生式争同一格则为**归约—归约冲突**。冲突可能说明文法有歧义，也可能是所选方法（如 SLR）不够精确。对常见的二元运算符与悬挂 `else`，可规定优先级与结合性并让移进优先，例如
$$S\to if\ E\ then\ S\mid if\ E\ then\ S\ else\ S$$
中冲突时移进，效果是把 `else` 与最近的 `if` 配对。需要强调的是，这些规则是在冲突时人为消解，并不表示原文法本身无歧义。

### 4. 错误处理

语法分析器发现错误后应报告位置并尝试恢复，以便一次编译发现更多错误。常用策略有**恐慌模式**：丢弃输入符号直到遇到某个可同步的 token（如 `;`、`}`、语句开始符），弹出栈顶符号直到能继续分析；**短语级恢复**：在出错处对输入做局部插入、删除或替换（如补一个分号），使分析继续；也可在文法中加入错误产生式专门处理常见错误。恢复应避免无限循环与连锁误报。

## 关键推导与直觉

**FIRST/FOLLOW 与 LL(1) 表**：考虑表达式文法
$$E\to TE',\quad E'\to+TE'\mid\varepsilon,\quad T\to FT',\quad T'\to*FT'\mid\varepsilon,\quad F\to(E)\mid id.$$
可得 $\operatorname{FIRST}(F)=\{(,id\}$，$\operatorname{FIRST}(T)=\operatorname{FIRST}(E)=\{(,id\}$，$\operatorname{FIRST}(E')=\{+,\varepsilon\}$，$\operatorname{FIRST}(T')=\{*,\varepsilon\}$。由开始符号得 $\operatorname{FOLLOW}(E)=\{),\$\}$；于是 $\operatorname{FOLLOW}(E')=\{),\$\}$、$\operatorname{FOLLOW}(T)=\{+,),\$\}$、$\operatorname{FOLLOW}(T')=\{+,),\$\}$、$\operatorname{FOLLOW}(F)=\{*,+,),\$\}$。LL(1) 表为：在 `(` 和 `id` 上选 $E\to TE'$、$T\to FT'$，在 `(` 上还选 $F\to(E)$，在 `id` 上选 $F\to id$，在 `+` 上选 $E'\to+TE'$、$T'\to\varepsilon$，在 `*` 上选 $T'\to*FT'$，在 `)` 和 `$` 上选 $E'\to\varepsilon$ 与 $T'\to\varepsilon$。可见若希望 $E'$ 在结束处消失，必须知道 $\operatorname{FOLLOW}(E)$，这正是 FOLLOW 集合的作用：它告诉分析器何时允许一个非终结符推导为空。

**LR 闭包为什么加入 $\cdot\gamma$**：项 $A\to\alpha\cdot B\beta$ 表示 $A$ 的右部已匹配到 $B$ 之前，接下来要从输入中识别一个 $B$。而 $B$ 只能通过它的某条产生式 $B\to\gamma$ 来生成，因此在等待 $B$ 时，分析器可能处在该产生式的最左端 $B\to\cdot\gamma$。所以闭包必须包含这些项，否则当真正看到 $\gamma$ 的开头时会没有转移可走。GOTO 在识别出一个符号后把点右移，正好对应"识别完成了一部分右部"。

**SLR 与 LR(1) 的差别**：SLR 只问"归约后的 $A$ 后面全局可能跟什么终结符"，而 LR(1) 记住该归约项是在**当前前缀**下进入状态的，因而向前看符号是精确的 $\operatorname{FIRST}(\beta a)$ 集合。考虑 $A\to\alpha\cdot$ 在特定状态中，若某 token 在该上下文中不可能跟在 $A$ 后，LR(1) 就不会在此归约；SLR 依据较粗的 FOLLOW 集合可能错误地选择归约，产生冲突。因此 LR(1) 的项目携带更多上下文信息，表达力更强，但状态也更多。

## 常见误区

- **误区：文法有歧义就意味着该语言不能由任何无歧义文法生成。** → 正解：歧义是文法的性质；某些语言确实本质歧义（不存在无歧义文法），但多数语言可通过改写文法或加优先级/结合性声明得到等价的无歧义文法。判断任意 CFG 是否歧义是不可判定的。
- **误区：左递归是所有语法分析都必须消除的。** → 正解：左递归会让自顶向下的递归下降陷入无限循环，因而 LL 分析需要消除；但自底向上的 LR 分析器恰恰可以自然地处理左递归文法，甚至在表达结合性时常用它。
- **误区：提取左公因子后文法就一定是 LL(1) 的。** → 正解：提取左公因子只推迟选择；还需检查 FIRST 集合互不相交以及可空产生式与 FOLLOW 集合的关系，可能仍需进一步变换或该文法根本无法 LL(1) 化。
- **误区：LALR(1) 与 LR(1) 能力相同，且总是在所有方面更好。** → 正解：LALR 合并同心项目集得到更小的分析表，但可能产生 LR(1) 中不存在的归约—归约冲突，语言识别能力严格弱于规范 LR(1)；它比 SLR 强则是另一回事。
- **误区：只要分析表无冲突，文法就一定是无歧义的；反过来只要有冲突，文法就一定是歧义的。** → 正解：对相应的方法，无冲突意味着该文法在该方法下可确定分析（从而无歧义）；但冲突可能只是方法不够强（如 SLR 或 LALR 的局限），需用更强的 LR(1) 或检查文法本身。

## 自查问题

1. 写出文法 $E\to E+T\mid T$、$T\to T*F\mid F$、$F\to(E)\mid id$ 的消除左递归结果，并说明左递归为何只影响自顶向下分析。
2. 对 $E\to TE'$、$E'\to+TE'\mid\varepsilon$、$T\to FT'$、$T'\to*FT'\mid\varepsilon$、$F\to(E)\mid id$，计算 FIRST 与 FOLLOW 集合，并构造 LL(1) 分析表。
3. 说明 LR 项、闭包与 GOTO 的含义；为什么闭包中要加入 $B\to\cdot\gamma$？
4. SLR、LR(1) 与 LALR 如何决定何时归约？三者的分析能力与表规模有何差别？
5. 什么是移进—归约冲突与归约—归约冲突？悬挂 `else` 的冲突如何用移进优先解决？这是否说明原文法无歧义？

（答案与解析见对应习题：`cs/compilers/parsing#1` 等。）
