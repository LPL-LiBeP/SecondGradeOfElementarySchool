---
id: cs/computational-complexity/randomized-complexity
title: 随机化复杂度类
subject: cs
course: 计算复杂性
courseSlug: computational-complexity
order: 2
difficulty: 5
prerequisites: [cs/theory-of-computation/complexity]
related: []
tags: [BPP, RP, 随机化复杂度, 去随机化]
---

# 随机化复杂度类

## 定位

随机化算法用有限时间内的抛硬币换取更简单的算法，但“允许出错”必须精确量化为错误概率。本节点定义 BPP、RP、coRP、ZPP，说明单侧错误与双侧错误的差别、错误放大的方法，以及 BPP 与 P/poly、多项式谱系的关系。它是后续理解交互式证明、零知识证明和密码学中“可忽略错误”的技术基础。

## 知识清单

- 概率图灵机与多项式时间随机算法
- BPP、RP、coRP、ZPP 的定义及单侧/双侧错误
- 错误放大：重复试验与 Chernoff 界
- 类之间的关系与补、交、并、归约下的封闭性
- BPP ⊆ P/poly、BPP ⊆ PSPACE、BPP ⊆ Σ₂ᵖ ∩ Π₂ᵖ
- 去随机化与电路下界假设

## 核心内容

### 1. 概率图灵机与错误概率

一个多项式时间概率图灵机（PPT 机器）在计算中可读取一条由独立均匀随机位组成的随机带。对固定输入 $x$，机器接受的概率只对随机位取平均，记为 $\Pr[M(x)=1]$。若 $M$ 对每个输入都在多项式时间内停机，则可定义各类语言。

常数 $2/3$ 不是本质的：只要“是”与“否”两侧的概率之间有常数间隔，就可以通过重复试验把错误降到任意小。下文使用 $2/3$ 与 $1/3$ 作为标准阈值；也可以等价地写成 $2/3$ 与 $2/3$ 的单侧阈值，只要注意放大后常数的变化。

### 2. 四个随机化复杂度类

- **BPP**（bounded-error probabilistic polynomial time）：存在多项式时间 PPT 机器 $M$，使
  $$x\in L\Rightarrow \Pr[M(x)=1]\ge\frac23,\qquad x\notin L\Rightarrow \Pr[M(x)=1]\le\frac13.$$
  这是双侧错误：两类输入都可能判错，但错误概率有常数上界。
- **RP**（randomized polynomial time）：存在多项式时间 PPT 机器 $M$，使
  $$x\in L\Rightarrow \Pr[M(x)=1]\ge\frac23,\qquad x\notin L\Rightarrow \Pr[M(x)=1]=0.$$
  它是单侧错误：回答“是”时一定正确；回答“否”时可能误判，因此只会漏掉“是”实例。
- **coRP**：$L\in\mathrm{coRP}$ 当且仅当 $\bar L\in\mathrm{RP}$；等价地，“是”实例总被接受，“否”实例有至少 $2/3$ 的概率被拒绝。它只可能错误接受“否”实例。
- **ZPP**（zero-error probabilistic polynomial time）：存在总是给出正确答案、期望运行时间为多项式的随机算法。它没有错误，代价是运行时间只保证期望有界，最坏情况可以超出期望界。

由定义可得
$$\mathrm{P}\subseteq\mathrm{ZPP}=\mathrm{RP}\cap\mathrm{coRP}\subseteq\mathrm{RP}\cup\mathrm{coRP}\subseteq\mathrm{BPP}.$$
其中 $\mathrm{ZPP}=\mathrm{RP}\cap\mathrm{coRP}$ 值得解释：若 $L$ 同时有 RP 和 coRP 判定器，从“否”侧看，RP 机器从不误报“是”；从“是”侧看，coRP 机器从不误报“否”。把两台机器交错运行并重复，出现确定答案就停止；每次试验以常数概率得到确定答案，因此期望时间仍是多项式，而且答案永远正确。反过来，把 ZPP 算法截断在期望时间的常数倍处，超时就输出“否”可得到 RP 机器，超时就输出“是”可得到 coRP 机器。

因为“是”的概率至少 $2/3$，RP 的接受随机串可以充当 NP 见证，所以 $\mathrm{RP}\subseteq\mathrm{NP}$；同理 $\mathrm{coRP}\subseteq\mathrm{coNP}$，从而 $\mathrm{ZPP}\subseteq\mathrm{NP}\cap\mathrm{coNP}$。BPP 与 NP 的包含关系则未知，不能把它想成“带概率的 NP”。

### 3. 错误放大

BPP 算法重复 $k$ 次独立运行，再取多数票，错误概率会随 $k$ 指数下降。若单次错误率 $p<1/2$，由 Chernoff 界，多数票错误率至多为 $e^{-\Omega(k)}$。因此，对任意期望错误率 $\varepsilon(n)$，只需取 $k=O(\log(1/\varepsilon(n)))$ 次重复，就能把错误率降到 $\varepsilon(n)$。若原算法的多项式运行时间为 $T(n)$，放大后的时间仍是多项式。

对 RP 更简单：重复 $k$ 次，只要有一次接受就接受。由于“否”实例从不接受，永远不会产生假阳性；“是”实例每次漏判概率至多 $1/3$，$k$ 次都漏判的概率至多 $(1/3)^k$。coRP 对偶地，只有所有次都拒绝才拒绝。注意，重复必须使用独立随机性；若复用同一组随机位，错误不会指数下降。

因此可以把 BPP 中的错误率改成比任何多项式倒数更小，例如 $2^{-n}$；这一“可忽略错误”视角在密码学中很重要。BPP 对多项式时间的确定性归约封闭，也对补集、并集、交集封闭（补集只需交换接受/拒绝；交并可通过并行运行并把错误放大后取组合判断）。

### 4. 上界：BPP 落在哪些确定类中

**BPP ⊆ P/poly。** 这是 Adleman 的著名论证。设 $L\in\mathrm{BPP}$，先放大错误率到小于 $2^{-(n+1)}$。对每个固定的输入 $x\in\{0,1\}^n$，坏随机串（使机器输出错误）的比例小于 $2^{-(n+1)}$。长度为 $n$ 的输入共有 $2^n$ 个，对它们使用并集界可知：坏随机串的总比例小于 $2^n\cdot 2^{-(n+1)}=1/2<1$。所以至少存在一条长度为多项式的随机串 $r_n$，它对**所有**长度为 $n$ 的输入都给出正确结果。把 $r_n$ 作为长度 $n$ 的建议串，多项式时间机器在输入 $(x,r_n)$ 上模拟原 BPP 机器即可正确判定。这说明 BPP 可以被非一致的多项式规模电路模拟，即 $\mathrm{BPP}\subseteq\mathrm{P/poly}$。

注意，这个论证只说明“每个长度存在一条好随机串”，并没有说明如何高效找到它；P/poly 的电路族允许任意建议，因而不是去随机化。事实上 P/poly 甚至包含不可判定的语言（例如把停机问题编码成一元语言的一位建议），所以不能把 BPP ⊆ P/poly 误读为确定的时间算法。

另外，直接枚举所有多项式长度的随机串并统计接受比例，只需多项式空间，故 $\mathrm{BPP}\subseteq\mathrm{PSPACE}$。Sipser–Lautemann 定理进一步给出 $\mathrm{BPP}\subseteq\Sigma_2^p\cap\Pi_2^p$，但这仍不意味着 BPP 等于 P。

### 5. 去随机化

$\mathrm{P}\subseteq\mathrm{BPP}$ 是显然的。$\mathrm{BPP}=\mathrm{P}$ 是否成立尚未解决，但一般认为随机性在多项式时间内不会提供本质的额外能力。去随机化的条件性结果通常形如：如果存在某个时间类（如 E）中的函数，具有足够大的电路复杂度，则可用伪随机生成器“骗过”所有多项式时间算法，从而 $\mathrm{BPP}=\mathrm{P}$。相反，若 $\mathrm{BPP}\neq\mathrm{P}$，则某些自然的电路下界假设必然失效。这些结果把随机算法、伪随机性和电路下界联系起来。

还有一种等价视角是**承诺问题**（promise problem）：输入被承诺属于 $L_{\text{yes}}$ 或 $L_{\text{no}}$，算法不需要处理两者之外的输入。很多带间隔的错误放大讨论在承诺问题下更自然；但在定义 BPP 这类语言类时，每个输入都必须满足是/否的概率间隔。

## 关键推导与直觉

1. **错误为什么能压到可忽略**：每次独立试验的多数票错误率按指数衰减，这是大数定律的算法版本。多项式次的额外重复只把多项式时间乘以多项式，仍保持多项式时间。
2. **一个随机串为何能同时适合所有输入**：当单次错误率被放大到小于 $2^{-(n+1)}$ 时，对 $2^n$ 个输入做并集界仍然得到小于 $1/2$ 的坏串比例；所以“每个输入各有好随机串”强化成“存在对所有输入都好的随机串”。这正是 P/poly 建议串的来源。
3. **ZPP 为什么等于 RP ∩ coRP**：RP 只会把“是”误判为“否”，coRP 只会把“否”误判为“是”；两类错误方向相反，同时运行它们时，永远不会有相反的错误输出导致矛盾，只有“尚未确定”的结果需要重试。

## 常见误区

- 误区：随机化算法都允许犯错。→ 正解：ZPP 的 Las Vegas 算法总是正确，只是运行时间可能随机；RP 只有单侧错误。
- 误区：BPP 的单次错误率 $1/3$ 无法再降低。→ 正解：独立重复并取多数票可指数降低错误；“独立”是关键。
- 误区：$\mathrm{BPP}\subseteq\mathrm{P/poly}$ 已经证明 $\mathrm{BPP}=\mathrm{P}$。→ 正解：P/poly 是非一致类，允许不可计算的建议串；这只给出非一致电路上界。
- 误区：RP 的答案“否”一定正确。→ 正解：RP 的“是”一定正确（“否”实例永不接受），但“是”实例可能以 $1/3$ 的概率输出“否”；coRP 的方向相反。
- 误区：已经知道 $\mathrm{NP}\subseteq\mathrm{BPP}$ 或 $\mathrm{BPP}\subseteq\mathrm{NP}$。→ 正解：RP ⊆ NP 是对的，但 BPP 与 NP 的包含关系并未解决，不能把 BPP 当成 NP 的随机版本。

## 自查问题

1. 写出 BPP、RP、coRP 的概率条件，并说明“单侧错误”分别指哪一侧。（见 `cs/computational-complexity/randomized-complexity#1`）
2. 为什么重复 $O(n)$ 次（即 $O(\log(1/\varepsilon))$ 次，取 $\varepsilon=2^{-n}$）能把 BPP 的错误率降到 $2^{-n}$ 量级？若重复时复用同一随机串，结论还成立吗？（见 `cs/computational-complexity/randomized-complexity#2`）
3. 证明 $\mathrm{ZPP}=\mathrm{RP}\cap\mathrm{coRP}$ 时，如何利用两边的错误方向不同来保证答案正确且期望时间多项式？（见 `cs/computational-complexity/randomized-complexity#3`）
4. 用并集界证明 $\mathrm{BPP}\subseteq\mathrm{P/poly}$；为什么这条证明没有给出 $\mathrm{BPP}=\mathrm{P}$？（见 `cs/computational-complexity/randomized-complexity#4`）
5. 已知 $\mathrm{RP}\subseteq\mathrm{NP}$ 与 $\mathrm{BPP}\subseteq\mathrm{PSPACE}$。说出这两个包含各自的理由，并解释为什么不能据此断言 BPP ⊆ NP。（见 `cs/computational-complexity/randomized-complexity#5`）
