---
id: math/lie-groups/representation-basics
title: 李代数表示论初步
subject: math
course: 李群与李代数
courseSlug: lie-groups
order: 4
difficulty: 5
prerequisites: [math/lie-groups/lie-algebras]
related: []
tags: [表示, 不可约表示, 最高权, Verma模]
---

# 李代数表示论初步

## 定位

表示论把抽象李代数 $\mathfrak g$ 实现为作用在线性空间 $V$ 上的一族算子，从而把结构问题化为线性代数的谱与分解问题。本节点以"最高权"为主轴：先建立模语言与完全可约性，再以 $\mathfrak{sl}_2$ 为最小实验室彻底分类其有限维不可约表示，然后把同样的"最高权向量生成—降算符制造权空间—有限性截断"机制推广到任意半单复李代数，引入 Verma 模与不可约最高权模 $L(\lambda)$，最后陈述有限维不可约表示的分类（dominant integral 最高权、Weyl 维数公式）。它是后续根系、紧群 Peter–Weyl 理论与 Weyl 特征公式的直接入口。

## 知识清单

- 表示、$\mathfrak g$-模、同态、子模、商模、不可约、半单、完全可约
- 基本操作：直和、张量积、对偶、$\operatorname{Hom}$；自然表示与伴随表示
- Schur 引理；有限维不可约复表示的维数不受限但自同态只有标量
- Weyl 定理：特征 $0$ 半单李代数的有限维表示完全可约
- $\mathfrak{sl}_2$ 的基 $\{e,f,h\}$ 与有限维不可约表示 $V_m$ 的分类、权与升/降算符公式
- 权、权空间、最高权向量、最高权
- Verma 模 $M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda$，最高权模的万有性
- 不可约最高权模 $L(\lambda)$；有限维当且仅当 $\lambda$ 为 dominant integral
- Casimir 元与中心作用；Weyl 维数公式
- 例：$\mathfrak{sl}_n$ 的标准表示、对偶、外幂、对称幂；张量积分解（$\mathfrak{sl}_2$ 与 Littlewood–Richardson）

## 核心内容

### 1. 表示、模与完全可约性

**表示**是李代数同态 $\rho:\mathfrak g\to\mathfrak{gl}(V)$，等价地 $V$ 是 $\mathfrak g$-模：$X\cdot v=\rho(X)v$ 且
$$X\cdot(Y\cdot v)-Y\cdot(X\cdot v)=[X,Y]\cdot v.$$
子模是 $X$-不变的子空间；不可约（单）模只有 $0$ 与自身两个子模；有限维表示完全可约，若它是不可约子模的直和（等价地每个子模有不变的补）。例子：平凡表示 $\rho=0$；伴随表示 $\rho=\operatorname{ad}$（$V=\mathfrak g$，子模即理想）；$\mathfrak{sl}_n(\mathbb C)$ 在 $\mathbb C^n$ 上的标准表示；一维表示。

基本构造：对 $V,W$ 有 $V\oplus W$、$V\otimes W$（$X\cdot(v\otimes w)=Xv\otimes w+v\otimes Xw$）、对偶 $V^*$（$(X\cdot\varphi)(v)=-\varphi(Xv)$）、$\operatorname{Hom}(V,W)$。对半单李代数，伴随表示忠实。

**Schur 引理**：若 $V,W$ 是不可约复表示，则 $\operatorname{Hom}_{\mathfrak g}(V,W)$ 至多一维：当 $V\not\cong W$ 时为零，当 $V\cong W$ 时为 $\mathbb C\cdot\mathrm{id}$。因此不可约复模的自同态环是 $\mathbb C$，中心元按标量作用（整性使多项式有特征值）。注意对实不可约表示，自同态环可以是 $\mathbb R,\mathbb C,\mathbb H$，例如实二维旋转群的自同态是 $\mathbb C$。

**Weyl 定理**：设 $\mathfrak g$ 是特征 $0$ 域上的有限维半单李代数，则每个有限维 $\mathfrak g$-模都完全可约。证明的"酉技巧"：$\mathfrak g$ 是某紧实形式 $\mathfrak k$ 的复化，相应的单连通紧群 $K$ 上可平均任意正定内积，使表示成为酉表示；此时任一不变子空间的正交补也不变。于是完全可约性来自紧群平均，而表示论问题被"紧化"了。

### 2. $\mathfrak{sl}_2$ 的有限维不可约表示

取标准基
$$e=\begin{pmatrix}0&1\\0&0\end{pmatrix},\quad f=\begin{pmatrix}0&0\\1&0\end{pmatrix},\quad h=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad [h,e]=2e,\ [h,f]=-2f,\ [e,f]=h.$$
设 $V$ 是有限维不可约表示。$\rho(h)$ 可对角化（$h$ 是半单元，特征 $0$ 下有限维表示保持 Jordan 分解），且其权有限；取权值 $\lambda$ 最大的权向量 $v$（最高权向量）。由 $[h,e]=2e$ 知 $ev$ 若不为零则是权 $\lambda+2$ 的向量，与极大性矛盾，故 $ev=0$。令
$$v_k=\frac{1}{k!}f^kv\quad(k\ge0).$$
用 $[h,f]=-2f$ 与 $[e,f]=h$ 归纳得到
$$h v_k=(\lambda-2k)v_k,\qquad e v_k=(\lambda-k+1)v_{k-1},\qquad f v_k=(k+1)v_{k+1}.$$
有限维性迫使某个 $v_{m+1}=0$，即 $f^{m+1}v=0$。若 $v_m\ne0$ 且 $m\ge0$，则 $e v_{m+1}=(\lambda-m)v_m=0$ 给出 $\lambda=m\in\mathbb Z_{\ge0}$。于是

**定理**：$\mathfrak{sl}_2(\mathbb C)$ 的有限维不可约表示恰好是 $V_m$（$m\ge0$），$\dim V_m=m+1$，$V_m$ 有基 $v_0,\dots,v_m$，$h v_k=(m-2k)v_k$，$e v_k=(m-k+1)v_{k-1}$，$f v_k=(k+1)v_{k+1}$（约定 $v_{-1}=v_{m+1}=0$）。每个有限维表示同构于若干 $V_m$ 的直和：
$$V_m\otimes V_n\cong V_{m+n}\oplus V_{m+n-2}\oplus\cdots\oplus V_{|m-n|}.$$
$V_m$ 的实现：$V_m\cong\operatorname{Sym}^m(\mathbb C^2)$，其中 $e,f,h$ 按 Leibniz 法则作用；$m=1$ 即标准表示。

### 3. 权、最高权与 Verma 模

现在设 $\mathfrak g$ 是复半单李代数，固定 Cartan 子代数 $\mathfrak h$ 与正根集 $\Phi^+$，于是 $\mathfrak g=\mathfrak h\oplus\bigoplus_{\alpha}\mathfrak g_\alpha$，$\mathfrak b=\mathfrak h\oplus\mathfrak n_+$（$\mathfrak n_+=\bigoplus_{\alpha>0}\mathfrak g_\alpha$）是 Borel 子代数。

一个被 $\mathfrak h$ 对角化的模 $V$ 分解为权空间 $V=\bigoplus_{\mu\in\mathfrak h^*}V_\mu$，$V_\mu=\{v:H v=\mu(H)v\}$。若 $v\ne0$ 满足 $\mathfrak n_+v=0$ 且 $Hv=\lambda(H)v$，称 $v$ 为**最高权向量**，$\lambda$ 为最高权；由 $\mathfrak g$ 生成的模称为最高权模。最高权模的关键性质是：权都在 $\lambda$ 以下（$\lambda-\mu$ 是正根的和），且每个权空间有限维；$\mathfrak n_-$ 自由地作用。精确地说：

**Verma 模**：对 $\lambda\in\mathfrak h^*$，令 $\mathbb C_\lambda$ 为 $\mathfrak b$ 的一维模（$\mathfrak n_+$ 作用为零，$H\in\mathfrak h$ 作用为 $\lambda(H)$），定义
$$M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda.$$
由 PBW 定理，$M(\lambda)\cong U(\mathfrak n_-)\otimes_{\mathbb C}\mathbb C_\lambda$ 作为向量空间，于是它是最高权 $\lambda$ 的"万有"最高权模：$M(\lambda)=U(\mathfrak n_-)v$，$v=1\otimes1$ 是最高权向量，权空间 $M(\lambda)_\mu$ 有限维且只在 $\mu\le\lambda$ 时非零。任意最高权为 $\lambda$ 的最高权模都是 $M(\lambda)$ 的商模。$M(\lambda)$ 有唯一极大真子模，其商
$$L(\lambda)=M(\lambda)/\text{（唯一极大真子模）}$$
是唯一的不可约最高权模。有限维典型例子是 $\mathfrak{sl}_2$：$M(\lambda)$ 有基 $f^k v$，当 $\lambda=m\in\mathbb Z_{\ge0}$ 时 $f^{m+1}v$ 生成一个真子模，$L(m)=V_m$ 为 $m+1$ 维；当 $\lambda\notin\mathbb Z_{\ge0}$ 时 $M(\lambda)=L(\lambda)$ 是无限维不可约模。

### 4. 有限维不可约表示的分类

**定理（最高权分类）**：复半单李代数 $\mathfrak g$ 的有限维不可约表示的同构类，与 dominant integral 权 $\lambda\in\mathfrak h^*$（即对每个单余根 $H_i$ 有 $\lambda(H_i)\in\mathbb Z_{\ge0}$）一一对应，由 $L(\lambda)$ 代表。此时 $L(\lambda)$ 是有限维的，$M(\lambda)\twoheadrightarrow L(\lambda)$ 的核是极大真子模。$\lambda$ 的整性来自 $s_i$ 反射下权集的有限性（或 $\mathfrak{sl}_2$ 三元组 $(e_i,f_i,h_i)$ 的 $V_m$ 分类），dominant 来自最高性。不可约表示的最高权必为 dominant integral。

- **Weyl 维数公式**：$\dim L(\lambda)=\displaystyle\prod_{\alpha>0}\frac{\langle\lambda+\rho,\alpha\rangle}{\langle\rho,\alpha\rangle}$，其中 $\rho=\frac12\sum_{\alpha>0}\alpha$，内积由 Killing 型在 $\mathfrak h$ 上诱导。
- **Weyl 特征公式**：$\operatorname{ch}L(\lambda)=\dfrac{\sum_{w\in W}(-1)^{\ell(w)}e^{w(\lambda+\rho)}}{\sum_{w\in W}(-1)^{\ell(w)}e^{w\rho}}$（$\mathfrak h$ 的群代数中的形式指数；见根系与紧群节点）。
- **Casimir 元**：若 $\{x_i\}$ 与 $\{x^i\}$ 是 $\mathfrak g$ 的一组对偶基，则 $C=\sum_ix_ix^i\in U(\mathfrak g)$ 是中心元，在每个 $L(\lambda)$ 上按标量 $\langle\lambda,\lambda+2\rho\rangle$ 作用（归一化依内积而定）。对 $\mathfrak{sl}_2$，$C=h^2+2ef+2fe$ 在 $V_m$ 上为特征值 $m(m+2)$。
- **完全可约性**：每个有限维表示都是 $\bigoplus_\lambda L(\lambda)^{\oplus m_\lambda}$。

### 5. 例子与张量积

在 $\mathfrak{sl}_n(\mathbb C)$ 中取标准表示 $V=\mathbb C^n$，最高权向量 $e_1$，最高权记 $\omega_1$：
- $V\cong L(\omega_1)$，$\dim V=n$；对偶 $V^*\cong L(\omega_{n-1})\cong\Lambda^{n-1}V$；
- 外幂 $\Lambda^kV\cong L(\omega_k)$（$1\le k\le n-1$）不可约，$\dim=\binom nk$；$\Lambda^nV$ 为平凡表示；对称幂 $\operatorname{Sym}^kV\cong L(k\omega_1)$ 不可约；
- 伴随表示 $V\otimes V^*-\mathbb C\cong\mathfrak{sl}_n$ 不可约（$n\ge2$），最高权 $\omega_1+\omega_{n-1}$。
张量积的分解系数称为 Littlewood–Richardson 系数：$L(\lambda)\otimes L(\mu)\cong\bigoplus_\nu c_{\lambda\mu}^{\ \nu}L(\nu)$，一般没有像 $\mathfrak{sl}_2$ 那样简单的封闭公式，但系数非负整数，可用归约规则计算。

## 关键推导与直觉

### 最高权方法为什么有效

考虑有限维不可约 $\mathfrak{sl}_2$-模。$h$ 在 $V$ 上可对角化，其有限个特征值中取最大 $\lambda$。$\mathfrak n_+=\mathbb Ce$ 把权升高 $2$，故在最高权向量必须被 $e$ 杀死，否则得到更高权，矛盾。$f$ 把权降低 $2$，于是 $v_0,\dots$ 自动给出权 $\lambda,\lambda-2,\dots$。$e$ 反方向重建，关系 $e v_k=(\lambda-k+1)v_{k-1}$ 来自 $[e,f]=h$；有限维性要求这条"权串"有限，于是一定出现 $v_{m+1}=0$，此时 $e v_{m+1}=(\lambda-m)v_m=0$，迫使 $\lambda=m$。这一机制对任意半单李代数推广为：选定正根系，$\mathfrak n_+$ 杀死最高权向量，$\mathfrak n_-$ 生成全模，有限维性只保留 dominant integral 最高权之一族。Verma 模就是这个生成过程的"自由版本"：不施加有限维性所要求的高次截断关系，因而无限维，再由唯一极大子模把不可约性取出来。

### Verma 模为什么是万有对象

$M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda$ 中，PBW 定理把 $U(\mathfrak g)$ 按 $U(\mathfrak n_-)\otimes U(\mathfrak h)\otimes U(\mathfrak n_+)$ 排序。把 $U(\mathfrak b)$ 的所有正根与 Cartan 算子吸收到 $\mathbb C_\lambda$ 上后，只剩 $U(\mathfrak n_-)$ 作用，因此 $M(\lambda)=U(\mathfrak n_-)v$。若 $W$ 是任一最高权 $\lambda$ 的模，最高权向量 $w$ 给出 $U(\mathfrak g)$-映射 $M(\lambda)\to W$，$1\otimes1\mapsto w$；这就是"任意最高权模是 Verma 模的商"的精确含义。$\mathfrak{sl}_2$ 的基 $f^kv$ 显示的权空间维数恒为 $1$、权为 $\lambda-2k$；Kac–Kazhdan 等一般理论则研究何时出现奇异向量：$\lambda$ 为 dominant integral 时 $L(\lambda)$ 有限维。

### 为什么 Casimir 元是中心元

$C=\sum x_ix^i$ 在伴随作用下不变：对 $X\in\mathfrak g$，由 Killing 型不变性 $K([X,x_i],x_j)+K(x_i,[X,x_j])=0$，把 $x_i$ 的伴随作用搬到对偶基上，两次求和抵消，得 $[X,C]=0$。因此 $C\in U(\mathfrak g)^{\mathfrak g}$，在不可约模上由 Schur 引理按标量作用。在最高权向量上只算 $C$ 的 $\mathfrak h\mathfrak h$ 与 $\mathfrak n_+\mathfrak n_-$ 部分（$\mathfrak n_+\mathfrak n_+$ 与 $\mathfrak n_+\mathfrak h$ 部分杀死 $v$），便得到特征值 $\langle\lambda,\lambda+2\rho\rangle$。这也是 $\mathfrak{sl}_2$ 中 $m(m+2)$ 的来源，并且在有限维不可约表示中，特征值 $\langle\lambda,\lambda+2\rho\rangle$ 可以区分不同的 $L(\lambda)$。

## 常见误区

- 误区：半单李代数的每个表示都完全可约。 → 正解：Weyl 定理只对**有限维**表示成立；无限维情形完全可约性一般不成立，例如 $M(0)$ 对 $\mathfrak{sl}_2$ 可约但不对应半单模，$\lambda\notin\mathbb Z_{\ge0}$ 的 $M(\lambda)=L(\lambda)$ 是无限维不可约，也不出现在有限维完全可约分解的分类中。此外正特征下完全可约性也失效。
- 误区：Verma 模在 $\lambda$ 为 dominant integral 时有限维。 → 正解：$M(\lambda)$ 对任意 $\lambda$ 都是无限维的；有限维的是不可约商 $L(\lambda)$。以 $\mathfrak{sl}_2$ 为例，$M(m)$ 有基 $f^kv$（$k\ge0$），$L(m)=M(m)/(f^{m+1}v)$ 才是 $m+1$ 维。
- 误区：任何 $\lambda\in\mathfrak h^*$ 都可作为有限维不可约表示的最高权。 → 正解：必须 $\lambda(H_i)\in\mathbb Z_{\ge0}$ 对所有单余根成立。例如 $\mathfrak{sl}_2$ 的 $\lambda=-2$ 或 $\lambda=\tfrac12$ 只给出无限维最高权模，不给有限维表示。
- 误区：$\mathfrak{sl}_2$ 的有限维不可约表示的权都是整数，所以所有表示都有整数权；且 $\operatorname{Sym}^m(\mathbb C^2)$ 可约。 → 正解：有限维不可约 $V_m$ 的权确是 $m,m-2,\dots,-m$（整数），但不可约最高权模 $L(\lambda)$ 对一般 $\lambda$ 的权只需与 $\lambda$ 模根格同余；且 $\operatorname{Sym}^m(\mathbb C^2)$ 在 $\mathfrak{sl}_2$ 下不可约。
- 误区：$V_\lambda\otimes V_\mu$ 仍是不可约的，或仅当 $\lambda=\mu$ 时才可约。 → 正解：张量积一般分解为多个不可约分量；对 $\mathfrak{sl}_2$ 有 Clebsch–Gordan 公式，对 $\mathfrak{sl}_n$ 系数是 Littlewood–Richardson 系数。只有特定情形（如 $V_0\otimes V=V$）才不可约。
- 误区：Schur 引理说不可约表示的自同态是恒等。 → 正解：是**标量**；在代数闭域上标量构成的域是 $\mathbb C$（实情形可为 $\mathbb C$ 或 $\mathbb H$），所以是 $\mathbb C\cdot\mathrm{id}$。$L(\lambda)$ 上中心元按标量作用正是这一点的应用。
- 误区：$\Lambda^k(\mathbb C^n)$ 对 $\mathfrak{sl}_n$ 可约，或 $\operatorname{Sym}^k(\mathbb C^n)$ 可约。 → 正解：对 $1\le k\le n-1$，两者作为 $\mathfrak{sl}_n$-模都不可约，最高权分别为 $\omega_k$ 与 $k\omega_1$（$\Lambda^n$ 平凡）。这些模在 $\mathfrak{gl}_n$ 下不可约，限制到 $\mathfrak{sl}_n$ 仍不可约，因为最高权向量与 $\mathfrak{sl}_n$ 已生成整个模。

## 自查问题

1. 写出 $\mathfrak g$-模的定义与子模、不可约、完全可约的定义；叙述并说明 Weyl 完全可约性定理的适用条件（特征、维数）。
2. 对 $\mathfrak{sl}_2$ 以最高权向量出发推导 $e,f,h$ 在 $v_k=f^kv/k!$ 上的作用，并证明有限维不可约表示只能是 $V_m$，$\dim V_m=m+1$。
3. 什么是 Verma 模 $M(\lambda)$？为什么任意最高权为 $\lambda$ 的最高权模都是它的商？对 $\mathfrak{sl}_2$ 描述 $M(\lambda)$ 何时可约、$L(\lambda)$ 何时有限维。
4. 陈述有限维不可约复表示与 dominant integral 最高权的一一对应，并写出 Weyl 维数公式；用公式验证 $\mathfrak{sl}_2$ 的 $V_m$ 维数为 $m+1$。
5. $Casimir$ 元如何定义？为什么它在有限维不可约表示上按标量作用？对 $\mathfrak{sl}_2$ 计算其在 $V_m$ 上的特征值。
6. 举例说明 $\mathfrak{sl}_n$ 的标准表示、对偶、$\Lambda^kV$ 与 $\operatorname{Sym}^kV$ 的最高权；写出 $\mathfrak{sl}_2$ 的 Clebsch–Gordan 分解。

（答案与解析见对应习题：`math/lie-groups/representation-basics#1` 等。）
