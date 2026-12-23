---
id: lang/programming-language-principles/lambda-bindings
title: λ 演算与作用域
subject: lang
course: 编程语言原理
courseSlug: programming-language-principles
order: 2
difficulty: 3
prerequisites: [lang/programming-language-principles/syntax-semantics]
related: [lang/programming-language-principles/functions-closures]
tags: [λ演算, 绑定, α转换, β归约, 自由变量]
---

# λ 演算与作用域

## 定位

λ 演算（lambda calculus）是函数抽象与应用的极小核心语言：语法只有变量、抽象、应用三种构造，却足以编码可计算性，并给“作用域、绑定、替换、求值”这些日常概念最清晰的定义。本节点位于语法语义之后、类型系统与闭包之前；理解 α/β、自由变量与求值策略，后面的类型判断、闭包实现与函数式语言设计才有统一基础。

## 知识清单

- λ 项语法、绑定与作用域、α 转换
- 自由变量与捕获避免的代入
- β 归约、β-正规形、β-等价与 η 归约
- Church–Rosser 合流性、弱/强正规化与正规序定理
- 求值策略：normal order、call-by-name、call-by-value
- 无类型 λ 演算的编码：Church 布尔与 Church 数、不动点组合子
- let、letrec 与递归定义的语义
- 简单类型 λ 演算预览

## 核心内容

### 1. 语法、绑定与 α 转换

λ 项的文法为
$$M ::= x \mid \lambda x.M \mid M\,N .$$
约定应用左结合、抽象向右延伸：$M\,N\,P$ 表示 $(M\,N)\,P$，$\lambda x.\lambda y.M$ 可缩写为 $\lambda xy.M$。$\lambda x.M$ 中的 $\lambda x$ 是**绑定**（binding），$x$ 在 $M$ 中的每次**自由出现**都被它绑定；$M$ 是这个绑定子的**作用域**（scope）。不含自由变量的项称为**闭项**。

**自由变量**递归定义：
$$\mathrm{FV}(x)=\{x\},\qquad \mathrm{FV}(\lambda x.M)=\mathrm{FV}(M)\setminus\{x\},\qquad \mathrm{FV}(M\,N)=\mathrm{FV}(M)\cup\mathrm{FV}(N).$$
同一名字可以在一个子项中自由、在另一个子项中被绑定，例如 $x\,(\lambda x.\,x)$ 中，第一个 $x$ 自由，第二个 $x$ 被内层 $\lambda x$ 绑定；而在 $\lambda x.\,x\,(\lambda y.\,y\,x)$ 中，两个 $x$ 都指外层的绑定子。**α 转换**（alpha conversion）把绑定变量及其在作用域内的受绑定出现一致改名，如 $\lambda x.x$ 与 $\lambda y.y$。被改名的必须是绑定变量，改名后不能“撞上”作用域内的自由变量，否则会改变绑定结构，因此通常约定（Barendregt 约定）绑定变量的名字与自由变量分开。

**捕获避免的代入** $M[x:=N]$ 是 β 归约的实质：变量处 $x[x:=N]=N$，其他变量 $y[x:=N]=y$；对应用逐项代入；对抽象
$$(\lambda y.M)[x:=N]=\begin{cases}\lambda y.M, & y=x,\\ \lambda y.M[x:=N], & y\ne x\ \text{且}\ y\notin\mathrm{FV}(N),\\ \lambda z.(M[y:=z])[x:=N], & y\ne x\ \text{且}\ y\in\mathrm{FV}(N),\ z\ \text{新鲜}.\end{cases}$$
最后一行先对绑定变量 $y$ 做 α 换名以避免 $N$ 中的自由变量被 $y$ 捕获。例如 $(\lambda x.\lambda y.x\,y)\,y$ 不能直接代成 $\lambda y.y\,y$，正确结果是 $\lambda z.y\,z$（或 α 等价的 $\lambda w.y\,w$）。

### 2. β 归约、正规形与合流性

一条**β 重写**（beta redex）是 $(\lambda x.M)\,N$，归约规则为
$$(\lambda x.M)\,N\longrightarrow_\beta M[x:=N],$$
它可以出现在任意子项中，因此归约是“在上下文中的一步”。不含 β 重写的项称为**β-正规形**（normal form）。β-等价是 β 归约的对称、自反、传递闭包；η 归约 $\lambda x.M\,x\to_\eta M$（$x\notin\mathrm{FV}(M)$）表达“多余的一层参数”，通常在讨论外延等价时附带使用。

**Church–Rosser 定理**（合流性，Church 与 Rosser 1936）说：若 $M\to_\beta^*N_1$ 且 $M\to_\beta^*N_2$，则存在 $L$ 使 $N_1\to_\beta^*L$ 且 $N_2\to_\beta^*L$。直接推论是 $M$ 的 β-正规形在 α 等价意义下唯一。但合流性**不是**终止性：$\Omega=(\lambda x.x\,x)(\lambda x.x\,x)$ 一步归约后仍是自身，没有正规形；无类型 λ 演算不是强正规化的。一个项若存在某种归约序列到达正规形，称它**弱正规化**；若所有归约序列都终止，称**强正规化**。无类型 λ 演算是 Turing 完备的，这典型地依赖不动点组合子编码递归。

### 3. 求值策略与正规序定理

同一个项的不同归约次序可能一条终止、一条发散。以 $\Omega$ 表示上述发散项：

- **正规序**（normal order）每次归约最左、最外的 β 重写，可以在抽象体内部继续归约，直到完全正规形。**正规序定理**：若一个 λ 项有 β-正规形，则正规序归约一定能到达它。直观上，最外重写代表“先把函数应用展开”，不会先为一个可能被丢弃的参数做无谓求值。
- **call-by-name** 通常指不归约到 λ 内部的“弱正规序”（weak normal order）：一旦到达弱头正规形（weak head normal form，即 $\lambda x.M$ 或变量开头的形式）就停止，适用于按需取得函数值。
- **call-by-value**（CBV）只把实参先归约到**值**（λ 抽象或常量），再替换进抽象体，并且不归约到 λ 内部；多数严格函数式语言采用。它更容易给出确定的求值顺序与代价模型。

例：$(\lambda x.y)\,\Omega$。正规序与 call-by-name 根本不需要 $\Omega$ 的值（$x$ 在 $\lambda x.y$ 的体 $y$ 中不自由），立即得到 $y$；CBV 却要先求 $\Omega$，于是发散。反过来，正规序可能重复归约被多次使用的参数，而 call-by-value 通常能把参数求值一次；纯 λ 演算中二者若都终止则结果相同，差异在终止性、步数与副作用。

### 4. 编码能力、递归与 let

**Church 布尔**：$\mathbf{true}=\lambda t.\lambda f.t$，$\mathbf{false}=\lambda t.\lambda f.f$，条件式 $\mathbf{if}\ b\ t\ e=b\,t\,e$。**Church 数**：$\overline{n}=\lambda f.\lambda x.f^{n}(x)$，例如 $\overline{0}=\lambda f.\lambda x.x$，$\overline{2}=\lambda f.\lambda x.f(f\,x)$。后继
$$\mathbf{succ}=\lambda n.\lambda f.\lambda x.f\,(n\,f\,x)$$
作用于 $\overline n$ 时，$n\,f\,x$ 归约成 $f^n x$，再在外层加一次 $f$，得到 $\overline{n+1}$；加法 $\lambda m.\lambda n.\lambda f.\lambda x.m\,f\,(n\,f\,x)$ 同理。

递归通过**不动点组合子**编码。取
$$Y=\lambda f.(\lambda x.f\,(x\,x))(\lambda x.f\,(x\,x)),$$
则 $Y\,F\to_\beta(\lambda x.F(x\,x))(\lambda x.F(x\,x))\to_\beta F((\lambda x.F(x\,x))(\lambda x.F(x\,x)))$，即 $Y\,F\to_\beta^*F\,(Y\,F)$。于是方程 $g=F(g)$ 的解可以取 $Y\,F$。标准 $Y$ 在 CBV 下会不停求内部的自身应用；CBV 中通常使用 η-展开版本 $Z=\lambda f.(\lambda x.f\,(\lambda y.x\,x\,y))(\lambda x.f\,(\lambda y.x\,x\,y))$，它先把递归调用包成 λ 值，避免立即发散。

`let x = M in N` 是非递归绑定，在 CBV 下可视为 $(\lambda x.N)\,M$：先求 $M$ 一次，再在 $N$ 中使用。`letrec f = M in N` 中 $f$ 在 $M$ 与 $N$ 中均有绑定，语义要靠 $M$ 所定义函数的不动点；它不能简单消去成普通 λ 应用而不改变终止行为。作用域规则在 λ 演算里是**词法作用域**（lexical scope）：自由变量由文本上最近的绑定子决定；与之相对的动态作用域按调用时的环境查找，会让 α 等价与等式推理失效。

### 5. 与类型系统的衔接

无类型 λ 演算的表示能力来自自应用 $x\,x$；给它加上简单类型（每个参数标注类型、应用要求函数类型与参数类型匹配，下一节点展开）后，所有可类型化项都强正规化，$Y$ 与 $\Omega$ 都不能被赋予类型。因此“类型”不是语法装饰，而是对可定义计算与递归能力的实质限制；类型系统怎样取舍这些限制，是下一节点要讨论的核心。

## 关键推导与直觉

1. **捕获为何必须避免**：代入 $(\lambda x.\lambda y.x\,y)\,y$ 若把外层实参直接塞进 $x$，会得到 $\lambda y.y\,y$，其中原来自由的那个 $y$ 被内层 $\lambda y$ 抓住，含义从“把第一个参数应用到第二个参数”变成了“把 $y$ 应用到自身”。先 α 换名成 $\lambda z.x\,z$ 再代入得 $\lambda z.y\,z$，绑定关系保持不变。

2. **正规序为什么更“省事”**：β 归约是纯替换，参数即使不被使用也可以先不归约。正规序总是先展开最外层的函数应用，把“是否丢弃参数”的判断提前；所以只要还有到达正规形的路径，它不会因为先求一个多余的发散子项而走错。代价是同一参数若被使用 $k$ 次就可能被归约 $k$ 次，实现上更精细的 call-by-need 用共享 thunk 补上这一点。

3. **Church 数的加法为什么是应用嵌套**：$\overline m$ 表示“把 $f$ 迭代 $m$ 次”，$\overline n\,f\,x$ 就是先迭代 $n$ 次得到中间值，再用 $\overline m$ 迭代 $m$ 次，总次数 $m+n$。这一编码把“数据”变成“对操作的迭代”，是理解高阶函数与 Church 编码的关键直觉。

## 常见误区

- “α 转换可以随意改名，包括自由变量。” → α 转换只允许一致地改名绑定变量，且不能撞上作用域内的自由变量；乱改自由变量会变成另一个项。$\lambda x.\lambda y.x$ 与 $\lambda a.\lambda b.a$ 是 α 等价，与 $\lambda a.\lambda b.b$ 不是。
- “β 归约次序无关，所以总能算到结果。” → 合流性只保证若两条路径都到达正规形则它们等价，并不保证存在正规形；$\Omega$ 没有正规形，而 $(\lambda x.y)\,\Omega$ 在 CBV 下发散、在正规序下得到 $y$。
- “Church–Rosser 说明所有归约策略都终止于同一个正规形。” → 它只说明归约之间可以汇合；终止性是完全不同的性质。弱正规化与强正规化不是同一个概念。
- “letrec 与 let 的差别只是能不能递归地写名字。” → 非递归 `let` 只是 λ 应用；`letrec` 的绑定在右侧也可见，需要不动点语义，在严格求值下还涉及何时展开不动点，可能发散。
- “λ 演算只是函数式语言的语法糖。” → 它是可计算性的模型：无类型版本可编码递归与所有递归函数，简单类型片段却强正规化；这种“同一语法、不同类型系统给出完全不同计算能力”的现象是编程语言理论的主线。

## 自查问题

1. 下列哪些项与 $\lambda x.\lambda y.x\,y$ α 等价：$\lambda a.\lambda b.a\,b$、$\lambda a.\lambda b.b\,a$、$\lambda a.\lambda a.a\,a$？改名的约束是什么？（见习题 #1）
2. 求 $\mathrm{FV}(\lambda x.\,x\,y\,(\lambda y.\,y\,x))$，并说明为什么同一个变量名可以同时有自由与绑定两种出现。（见习题 #2）
3. 写出 $(\lambda x.\lambda y.x\,y)\,y$ 的捕获避免归约结果，并与草率的错误结果比较。（见习题 #3）
4. 设 $M$ 有 β-正规形。证明 $M\to_\beta N$ 后 $N$ 也有正规形，且与 $M$ 的正规形 β-等价；这一步用到什么定理？（见习题 #4）
5. 对 $(\lambda x.y)\,\Omega$，比较 call-by-value 与正规序的终止性，并说明正规序定理的准确内容。（见习题 #5）
