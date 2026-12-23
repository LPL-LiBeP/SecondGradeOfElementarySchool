---
id: lang/c-programming/control-functions
title: 控制流与函数
subject: lang
course: C 语言程序设计
courseSlug: c-programming
order: 2
difficulty: 1
prerequisites: [lang/c-programming/basics-types]
related: [lang/c-programming/arrays-strings]
tags: [分支, 循环, 函数, 递归, 作用域]
---

# 控制流与函数

## 定位

上一节点只写了顺序执行的语句，本节点让程序具备"选择"和"重复"的能力，并把一段逻辑封装成可复用的函数。这里建立的按值传递、栈帧、递归与作用域模型，是理解数组作参数、指针修改调用方对象以及后续内存生命周期的基础。示例按 C17 标准书写。

## 知识清单

- 语句、复合语句与代码块
- `if`/`else` 与悬空 `else` 的匹配规则
- `switch`：整型常量表达式、`case` 贯穿、`default`
- `while`、`do-while`、`for` 的执行顺序与 `break`/`continue`
- `goto` 的有限用途
- 函数声明（原型）、定义与调用；返回值
- 参数按值传递、数组形参退化
- 作用域、可见性与存储期；自动变量
- `static` 局部变量与 `static`/`extern` 链接属性初步
- 递归：基例、递归步、调用栈与栈溢出
- `main` 的 `argc`/`argv`

## 核心内容

### 1. 分支：`if`/`else` 与 `switch`

`if (cond) stmt;` 中 `cond` 非零为真。悬空 `else` 总是与最近的那个未匹配 `if` 结合：

```c
if (a)
    if (b) f();
else        /* 属于内层 if，而不是外层 */
    g();
```

不写花括号时极易误判，应始终用 `{}` 明确归属。`switch` 的表达式必须是整数类型，`case` 后必须是互不相同的整型常量表达式；执行时跳转到匹配的标签，然后**顺序执行**直到 `break` 或 `return`，没有 `break` 就会"贯穿"到下一个分支：

```c
#include <stdio.h>

static const char *grade(int score) {
    switch (score / 10) {
        case 10:
        case 9:  return "A";
        case 8:  return "B";
        case 7:  return "C";
        case 6:  return "D";
        default: return "F";
    }
}

int main(void) {
    printf("%s %s\n", grade(95), grade(61));
    return 0;
}
```

`default` 可以放在任意位置，只在没有 `case` 匹配时执行；它同样会贯穿，所以通常放在末尾。

### 2. 循环：`while`、`do-while`、`for`

三种循环都能写成条件加循环体，但细节不同：

- `while (cond) body`：先判断条件，再执行循环体；
- `do body while (cond);`：先执行一次循环体，再判断；
- `for (init; cond; iter) body`：`init` 只执行一次；每轮先求值 `cond`，再执行 `body`，最后执行 `iter`。

`continue` 在 `for` 中跳到 `iter` 表达式，在 `while`/`do-while` 中跳到条件判断处；`break` 结束整个循环。注意 `for (...) ;` 中多余的分号已经构成空循环体，后面缩进的语句只执行一次，这是常见笔误。

```c
#include <stdio.h>

int main(void) {
    unsigned long long fact = 1;
    for (int i = 2; i <= 10; ++i)
        fact *= (unsigned long long)i;
    printf("10! = %llu\n", fact);
    return 0;
}
```

### 3. 函数、原型与按值传递

调用函数前必须有原型（声明），以便编译器检查实参个数与类型并知道返回类型。参数在 C 中一律**按值传递**：实参的值被复制给形参，函数内修改的是自己的副本，调用方的变量不受影响。

```c
#include <stdio.h>

unsigned long long gcd(unsigned long long a, unsigned long long b) {
    while (b != 0) {
        unsigned long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long fact(int n) {
    if (n <= 1) return 1;               /* 基例 */
    return (long long)n * fact(n - 1);  /* 递归步 */
}

int main(void) {
    printf("%llu %lld\n", gcd(84, 36), fact(10));
    return 0;
}
```

`gcd(84, 36)` 为 12，`fact(10)` 为 3628800。`long long` 能表示到约 $9.2\times10^{18}$，所以 `fact(21)` 就溢出了（有符号溢出是未定义行为），实现阶乘时必须考虑上界。返回值会按函数返回类型转换；`void` 函数可以 `return;` 提前结束。

### 4. 作用域、存储期与 `static`/`extern`

**作用域**是名字在源代码中可见的范围；**存储期**是对象占用的存储持续多久。块内定义的局部变量具有自动存储期，进入块时创建、离开块时销毁。在块内加 `static` 后变为静态存储期：只初始化一次，值跨调用保留，但名字仍只在该块内可见。

```c
#include <stdio.h>

int counter(void) {
    static int n = 0;   /* 只初始化一次，跨调用保留 */
    return ++n;
}

int main(void) {
    for (int i = 0; i < 3; ++i)
        printf("%d%c", counter(), i == 2 ? '\n' : ' ');
    return 0;
}
```

输出 `1 2 3`。注意若写成 `printf("%d %d %d\n", counter(), counter(), counter())`，由于实参求值顺序未指定，输出次序不确定。文件作用域的 `static` 把名字的**链接属性**改为内部链接，别的翻译单元无法引用；`extern` 则声明"在别处定义"。函数默认具有外部链接；加 `static` 的函数只在本文件可见。

### 5. 递归、调用栈与尾递归

每次函数调用都会在栈上建立一个栈帧，存放参数、局部变量、返回地址等；递归深度为 $n$ 时需要 $O(n)$ 的栈空间。递归必须同时有**基例**（不再递归的情形）和**向基例推进的递归步**，否则会无限递归直到栈耗尽（程序通常崩溃，标准并不保证）。

```c
unsigned long long fib(int n) {          /* O(n) 时间，O(1) 空间 */
    unsigned long long a = 0, b = 1;
    for (int i = 0; i < n; ++i) {
        unsigned long long t = a + b;
        a = b;
        b = t;
    }
    return a;
}
```

若写成 `fib(n) = fib(n-1) + fib(n-2)` 的直接递归，调用次数按斐波那契数增长，时间复杂度为 $O(\phi^n)$，即使加记忆化也需额外存储。尾递归（递归调用是函数最后一步操作）原则上可改写成循环，但 C 标准不要求编译器做尾调用优化，因此深度可能很大时应主动写成迭代。

### 6. `main` 与命令行参数

`main(int argc, char *argv[])` 中 `argc` 包含程序名本身，`argv[argc]` 是空指针。实参以字符串形式传入，需要数字时用 `strtol` 等函数转换并检查错误。

```c
#include <stdio.h>

int main(int argc, char *argv[]) {
    for (int i = 0; i < argc; ++i)
        printf("%d: %s\n", i, argv[i]);
    return 0;
}
```

## 关键推导与直觉

- **按值传递与栈帧**：每次调用都复制实参、保存返回位置，并在独立的栈帧里创建形参和局部变量。所以函数内改形参不影响调用方，而递归的每一层也各有自己的 `n`，回溯时逐层恢复。若要让函数修改调用方的对象，必须把它的地址传进来（后续节点的指针）。
- **递归到迭代**：把"递归调用后的剩余工作"消去，就能把参数改写为循环变量。尾递归的递归调用位于最后一步时，可以直接复用当前栈帧；即使编译器不做优化，也可以手写成循环。判断递归是否高效，要看有没有重复子问题（朴素 `fib` 是指数级）和深度是否会耗尽栈。
- **`switch` 的本质**：对整数表达式求值后跳到匹配的 `case` 标签，之后像顺序语句一样往下执行，直到 `break` 或 `return`。因此 `case` 只是标签，不是隐式的"段落结束"；需要只执行一个分支时必须写 `break`。

## 常见误区

- 误区：函数形参是实参的别名，函数里改形参会影响调用方 → 正解：C 按值传递；要修改调用方对象需传指针。
- 误区：`switch` 的每个 `case` 会自动跳出 → 正解：没有 `break` 或 `return` 就会贯穿到下一个分支。
- 误区：`for (int i = 0; i < n; ++i);` 后面缩进的语句是循环体 → 正解：分号已让循环体为空，后面语句只执行一次。
- 误区：递归一定比循环慢，或者递归都会被编译器优化成循环 → 正解：C 不保证尾调用优化；朴素指数递归会重复计算，深度大时还会耗尽栈。
- 误区：`static` 局部变量每次调用都重新初始化为 0 → 正解：它只在程序开始前初始化一次，之后保留上次的值。

## 自查问题

1. 悬空 `else` 属于哪个 `if`？`switch` 的贯穿怎样避免？（见本节点习题 1）
2. `for`、`while`、`do-while` 中 `continue` 分别跳到哪里？（见本节点习题 2）
3. 为什么按值传递的交换函数不能交换调用方的两个变量？应怎样修改？（见本节点习题 3）
4. `static` 局部变量与自动局部变量的生命周期、初始化时点有何不同？（见本节点习题 4）
5. 直接递归的 `fib(n)` 时间复杂度是多少？怎样改成 $O(n)$？（见本节点习题 5）
