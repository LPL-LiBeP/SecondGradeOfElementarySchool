---
id: lang/programming-language-principles/types-type-reasoning
title: 类型系统与类型推理
subject: lang
course: 编程语言原理
courseSlug: programming-language-principles
order: 3
difficulty: 3
prerequisites: [lang/programming-language-principles/lambda-bindings]
related: [lang/cpp-programming/templates-generics]
tags: [类型判断, 多态, 参数化, 子类型, 类型推导]
---

# 类型系统与类型推理

## 定位

类型系统是语言对“程序可以怎样组合而不出错”的静态近似：它在运行之前用规则把项与类型关联起来，排除一类错误，同时支撑抽象与多态。本节点承接 λ 演算，以简单类型 λ 演算建立类型判断、可靠性与多态的基本框架，再讨论子类型与 Hindley–Milner 类型推理，为后续泛型编程、面向对象分派和并发类型系统打基础。

## 知识清单

- 类型判断、类型环境与推导规则；简单类型 λ 演算
- 类型可靠性：进展、保持、类型安全
- 多态：参数化多态、特设多态、System F 的 ∀ 与类型应用
- 子类型：记录宽度/深度、函数的型变、可变引用的不变性
- 类型推导：约束、合一、最一般合一元、主类型
- let 泛化、Hindley–Milner 系统与 occurs check
- 多态与副作用的冲突：值限制
- 类型推断与类型检查的可判定性边界

## 核心内容

### 1. 类型判断与简单类型 λ 演算

**类型判断**（typing judgment）写作 $\Gamma\vdash e:\tau$，$\Gamma$ 是变量到类型的有限映射（类型环境）。**简单类型 λ 演算**（simply typed lambda calculus, STLC）只有基础类型与函数类型 $\tau_1\to\tau_2$，规则为
$$\frac{x:\tau\in\Gamma}{\Gamma\vdash x:\tau},\qquad
\frac{\Gamma,x:\tau_1\vdash e:\tau_2}{\Gamma\vdash\lambda x:\tau_1.\,e:\tau_1\to\tau_2},\qquad
\frac{\Gamma\vdash e_1:\tau_1\to\tau_2\qquad \Gamma\vdash e_2:\tau_1}{\Gamma\vdash e_1\,e_2:\tau_2}.$$
判断“$\Gamma\vdash e:\tau$ 可导出”是在说存在一棵以该判断为根的规则实例树；每一步都可检查。STLC 不是任意项都能类型化：$\lambda x.x\,x$ 无法赋予类型，因为 $x$ 的某个有限类型 $\tau$ 必须同时满足 $\tau=\tau\to\sigma$。虽然表达力受限，STLC 有一个极好的性质：所有可类型化项**强正规化**（Tait 的可归约性证明，1967），因此它不是 Turing 完备的；$Y$ 与 $\Omega$ 都不可类型化。这正体现了类型对计算能力的实质约束。

### 2. 类型可靠性：进展与保持

给定小步操作语义，类型系统若满足下面两条就得到**类型安全**（type soundness）：

- **进展**（progress）：若 $\emptyset\vdash e:\tau$，则 $e$ 是值，或者存在 $e'$ 使 $e\longrightarrow e'$。
- **保持**（preservation）：若 $\Gamma\vdash e:\tau$ 且 $e\longrightarrow e'$，则 $\Gamma\vdash e':\tau$。

两者通常对推导树结构归纳证明；对 STLC，关键是代入引理：若 $\Gamma,x:\tau_1\vdash M:\tau_2$ 且 $\Gamma\vdash N:\tau_1$，则 $\Gamma\vdash M[x:=N]:\tau_2$。由进展与保持，闭项要么是值，要么能继续走一步；每走一步类型不变，因此永不“卡住”。Milner 所说的 “well-typed programs cannot go wrong” 中的 “wrong” 正是指运行期类型错误这类未定义行为，而不是程序不满足功能规格。若语言有一般递归，良类型的程序可以发散，但发散不等于卡住；若语言含 `unsafe` 强制转换或未检查的 `null` 解引用，类型安全就可能被破坏。

### 3. 多态：参数化多态与 System F

**参数化多态**（parametric polymorphism）让同一段代码对任意类型一致地工作。System F（Girard 1972；Reynolds 1974 独立提出）在类型中加全称量词 $\forall\alpha.\tau$，并加两条规则：若类型变量 $\alpha$ 不在 $\Gamma$ 的自由类型变量中且 $\Gamma,\alpha\vdash e:\tau$，则 $\Gamma\vdash\Lambda\alpha.e:\forall\alpha.\tau$；若 $\Gamma\vdash e:\forall\alpha.\tau$，则 $\Gamma\vdash e[\sigma]:\tau[\alpha:=\sigma]$。于是
$$\mathbf{id}=\Lambda\alpha.\lambda x:\alpha.x:\forall\alpha.\alpha\to\alpha,$$
可以在一个类型应用处实例化为 $id[\mathbf{Nat}]$、另一处实例化为 $id[\mathbf{Bool}]$，两处互不干扰。System F 也强正规化，不能表达一般递归。

与参数化多态相对的是**特设多态**（ad hoc polymorphism，重载）：同一个名字在不同类型上有不同实现，由重载解析选择；它不由 ∀ 统一描述。**子类型多态**则是后面要讲的第三种机制。参数化多态的实现通常由程序点的类型抽象/应用（如 System F）或 let 泛化加实例化实现；模板/泛型是工程机制，不等于某个特定演算。

### 4. 子类型与型变

**子类型判断** $\Gamma\vdash S<:T$ 表示任何 $S$ 类型的值都可用作 $T$，并加包含规则
$$\frac{\Gamma\vdash e:S\quad \Gamma\vdash S<:T}{\Gamma\vdash e:T}.$$
记录可用宽度/深度子类型：$\{x:\mathbf{Int},y:\mathbf{Int}\}<:\{x:\mathbf{Int}\}$，且字段类型可以协变。函数类型对参数**逆变**、对返回值**协变**：
$$\frac{T_1<:S_1\qquad S_2<:T_2}{S_1\to S_2<:T_1\to T_2}.$$
直觉是：一个能处理所有 $T_1$ 的函数当然能处理范围更窄的 $S_1$，而它返回的 $S_2$ 可以作为更宽的 $T_2$ 用。子类型是预序（自反、传递），但不一定反对称：有强制转换/表示不同的类型可以互相子型而并不同一。型变的规则必须与字段是否可写配套：只读引用的类型参数协变安全；**可变引用**若同时允许读写则只能**不变**（invariant），没有一般性的 $ref\,S<:ref\,T$。反例：若 $ref\,\mathbf{Dog}<:ref\,\mathbf{Animal}$ 成立，持有 $ref\,\mathbf{Animal}$ 的代码可以写入一只猫，而原来按 $ref\,\mathbf{Dog}$ 读取的程序会拿到猫却当作狗。Java 的数组是协变的，因此数组写入必须在运行时做存储检查并可能抛出 `ArrayStoreException`；这说明类型规则本身若不健全，就需要运行期补救。

### 5. 类型推导：合一、主类型与 HM

**类型检查**是给定项与类型判定 $\Gamma\vdash e:\tau$ 是否可导出；**类型推导**（type inference）是给定未标注的项，求出它的类型。做法是对每个未知类型引入元变量，从应用等位置收集等式约束，再用**合一**（unification）求解：求替换 $\sigma$ 使 $\sigma(\tau_1)=\sigma(\tau_2)$，希望得到**最一般合一元**（mgu）。若出现 $X=X\to Y$ 这种循环约束，**occurs check** 必须失败；否则 $\lambda x.x\,x$ 会被赋予无穷类型，系统不再可靠。检查算法由 mgu 的存在与唯一性（在变量重命名意义下）保证“求得的类型是主类型”。

**Hindley–Milner（HM）系统**在 STLC 上增加 **let 泛化**：只在 `let`（及顶层声明）处对未被环境自由类型变量捕获的类型变量作全称概括。例如
$$\mathbf{let}\ id=\lambda x.x\ \mathbf{in}\ (id\,1,\ id\,\mathbf{true})$$
中，若 $id:\forall\alpha.\alpha\to\alpha$，两次使用可分别实例化为 $\mathbf{Int}\to\mathbf{Int}$ 与 $\mathbf{Bool}\to\mathbf{Bool}$，故能通过；而 $\lambda id.(id\,1,id\,\mathbf{true})$ 中参数不是 let 绑定，$id$ 必须是单态的，因而类型检查失败。HM 对该声明式系统可靠且完备，能给出主类型，推导可判定。它的限制在于：只作 let 泛化（rank-1 多态），函数参数本身不能是多态的；更高秩的多态通常需要显式标注，而非标注项的高秩类型推断是不可判定的（Wells 1994）。带可变的引用还会与泛化冲突：若 `let r = ref []` 被概括成 $\forall\alpha.\mathrm{ref}\,(\mathrm{list}(\alpha))$，随后既可往 $r$ 中放整数又可读出布尔值，类型安全即被破坏；因此 ML 用**值限制**（value restriction）限制哪些表达式可被概括。

### 6. 与逻辑和实现的关系

在 Curry–Howard 对应下，STLC 的类型对应直觉主义命题逻辑的公式，项对应自然演绎证明，归约对应证明简化；强正规化排除无穷归约，是系统相容性（不存在闭的 $\bot$ 证明）的一个证明论依据。这个视角说明“类型检查”与“逻辑证明检查”是同一件事的不同读法；但一旦加入一般递归或不受控的不动点，系统作为逻辑就不一致（任意类型都可居留）。实现层面，类型推导通常转为约束求解；类型检查器、泛型实例化与类型擦除/具体化策略，都会影响运行期表示与错误信息。

## 关键推导与直觉

1. **合一推导主类型**：对 $\lambda f.\lambda g.\lambda x.f\,(g\,x)$，取 $f:a$、$g:b$、$x:c$。$g\,x$ 给出 $b=c\to d$，结果 $d$；$f\,(g\,x)$ 给出 $a=d\to e$，结果 $e$。整理变量名得主类型 $(b\to c)\to(a\to b)\to a\to c$。除变量改名外，这是最一般的解，所有可实例化的类型都是它的代入实例。

2. **函数型变为何逆变**：设 $S_1\to S_2$ 处需要 $T_1\to T_2$。若 $T_1<:S_1$，任何 $S_1$ 值（也是 $T_1$ 值）都能喂给原函数；它的结果属于 $S_2$，若 $S_2<:T_2$ 就可当 $T_2$ 用。反之，若参数类型写反了，就会把更宽的对象塞进只处理窄对象的函数里。

3. **可变引用为何不变**：不变性不是“偷懒”，而可由多态 + 赋值 + 读取推出矛盾。类型规则若声称 $ref\,S<:ref\,T$ 且 $S\ne T$，就能让写入 $T$ 与读取 $S$ 同时成立，从而在无运行时检查的情况下造成类型混淆。可变性与泛型的交互也是值限制的根源。

## 常见误区

- “类型安全保证程序没有 bug、也不会死循环。” → 可靠性只保证良类型程序不会卡在未定义的类型错误上；“错误”指特定语义中的 stuck 状态。带递归的强类型语言可发散，程序还可能算错结果。
- “子类型就是集合包含，所以子类型关系反对称。” → 子类型是带强制转换含义的预序，不要求反对称；两个不同表示的类型可以互相子型。函数的参数型变与记录宽度子类型也不对应普通集合包含。
- “可变引用可以协变，Java 数组就是例子。” → Java 数组协变依赖运行期存储检查；没有检查时它不安全。同时可读写的引用类型参数必须不变，只读引用才可协变。
- “多态就是重载，或者就是泛型语法。” → 参数化多态、特设多态与子类型多态是不同机制；System F 的 ∀ 表达类型级抽象，重载由解析/字典实现，二者可结合但不等同。
- “Hindley–Milner 能自动推导所有多态类型。” → HM 只在 let 处作 rank-1 概括；$\lambda$ 绑定参数是单态的；高秩多态通常需要显式类型标注，从无标注项推断高秩类型是不可判定的。
- “occurs check 只是防止崩溃的小补丁，可以省掉。” → 它排除无穷/循环类型，是合一正确性与类型可靠性的必要条件；省掉会让 $x\,x$ 这样的自应用获得“类型”，直接破坏保持性质。

## 自查问题

1. 简单类型 λ 演算为什么强正规化？$\lambda x.x\,x$ 与 $\Omega$ 为什么不可类型化？（见习题 #1）
2. 参数化多态与特设多态的区别是什么？System F 的 $\forall\alpha$ 与类型应用各起什么作用？（见习题 #2）
3. 用合一推导 $\lambda f.\lambda g.\lambda x.f\,(g\,x)$ 的主类型，并说明结果为何最一般。（见习题 #3）
4. 为什么同时可读写的引用必须不变？试给出违背它会导致类型混淆的步骤。（见习题 #4）
5. 写出代入引理与保持性质，并说明两者如何与进展一起推出类型安全。（见习题 #5）
