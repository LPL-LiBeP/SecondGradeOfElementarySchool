---
id: lang/c-programming/preprocessor-libraries
title: 预处理、多文件与标准库
subject: lang
course: C 语言程序设计
courseSlug: c-programming
order: 6
difficulty: 3
prerequisites: [lang/c-programming/structs-files]
related: [cs/compilers/overview-lexing]
tags: [宏, 头文件, 多文件编译, 标准库, 调试]
---

# 预处理、多文件与标准库

## 定位

前五节点写的都是单文件程序，但真实项目由多个源文件组成，接口写在头文件里，编译后再链接。本节点讲清从源文件到可执行文件的四个阶段、预处理器能做什么与不该做什么、如何用头文件和链接属性组织多文件工程，并概览标准库中最常用的工具和调试手段。示例按 C17 标准书写。

## 知识清单

- 翻译的四个阶段：预处理、编译、汇编、链接
- `#include` 的两种形式与搜索路径
- 头文件保护：`#ifndef` 守卫与 `#pragma once`
- 对象宏、函数宏、`#` 与 `##`、括号与副作用
- 条件编译与预定义宏（`__FILE__`、`__LINE__` 等）
- 声明与定义、头文件与源文件的职责
- 链接属性：`static`、`extern`、无修饰的函数/全局变量
- 多文件编译命令与链接错误：未定义引用、多重定义
- 静态库与共享库的概念
- 标准库：`stdio`、`stdlib`、`string`、`ctype`、`math`、`stdint`、`limits`、`stdbool`
- `assert` 与 `NDEBUG`、`errno` 与错误处理
- 调试：`-Wall -Wextra`、sanitizer、gdb 的基本用法

## 核心内容

### 1. 从源文件到可执行文件

C 程序的构建分为四个逻辑阶段。**预处理**处理以 `#` 开头的指令：展开 `#include`、替换宏、按条件保留或删除代码，输出翻译单元。**编译**把翻译单元变成汇编（同时做语法语义检查、生成目标代码）。**汇编**生成目标文件（`.o`/`.obj`，含机器码、静态数据、符号表和重定位信息）。**链接**把多个目标文件和库合并成可执行文件，解析符号引用。以 GCC 为例：

```
gcc -std=c17 -Wall -Wextra -c main.c -o main.o
gcc -std=c17 -Wall -Wextra -c list.c -o list.o
gcc main.o list.o -o app
```

也可以一步 `gcc -std=c17 main.c list.c -o app`。理解阶段划分很重要：`#include` 在链接之前就已展开，所以头文件里的东西会出现在每个包含它的翻译单元中；**未定义引用**（undefined reference）是链接错误，说明某个函数只有声明没有定义；**重复定义**（multiple definition）也是链接错误，常见原因是把函数或全局变量的定义写进了头文件而被多个 `.c` 包含。单个 `.c` 编译通过不等于整体能链接通过。

### 2. `#include` 与头文件保护

`#include <stdio.h>` 用于标准库和系统头文件，通常只在系统包含目录中搜索；`#include "my.h"` 先在当前源文件所在目录搜索，再回退到系统路径（具体搜索规则由实现定义，可用 `-I` 增加目录）。`#include` 是文本替换：被包含的文件内容原样插入当前位置。

同一个头文件可能被间接包含多次，因此需要包括守卫。现代编译器都支持 `#pragma once`，可移植标准写法是：

```c
#ifndef PROJECT_LIST_H
#define PROJECT_LIST_H

#include <stddef.h>

typedef struct List List;
List *list_create(void);
int   list_push(List *list, int value);
void  list_destroy(List *list);

#endif /* PROJECT_LIST_H */
```

头文件只放**声明**（函数原型、类型定义、宏、外部变量声明 `extern int counter;`），定义放到 `.c` 中。`static inline` 函数可以放头文件，因为 `static` 使每个翻译单元各有一份内部链接副本。头文件不应包含产生副作用的代码或依赖包含顺序。

### 3. 宏：文本替换而非函数

对象宏 `#define PI 3.14` 是无类型的文本替换。函数宏 `#define SQUARE(x) ((x) * (x))` 看起来像函数，但它在预处理阶段展开，**参数可能被求值多次**，且没有类型检查。因此 `SQUARE(i++)` 会自增两次，这是未定义行为；给宏参数加括号、给整个宏加括号可以防范优先级错误，但不能消除多次求值。

```c
#define MAX(a, b) ((a) > (b) ? (a) : (b))
```

当参数有副作用时，`MAX(i++, j++)` 可能让较大的那个参数被求值两次。C11 的泛型选择配合 `static inline` 函数，或直接写内联函数，通常是更好的选择。宏的值若含逗号或语句，需要小心；多语句宏的惯用写法是 `do { ... } while (0)`，这样调用处写分号后仍是一条语句，在 `if/else` 中不会析构错误。

两个运算只在宏里可用：`#x` 把实参转成字符串字面量，`x##y` 把记号拼接成新标识符。它们常用于日志、断言和需要生成名字的代码：

```c
#define STR(x) #x
#define XSTR(x) STR(x)
#define CAT(a, b) a##b
#define LOG(fmt, ...) fprintf(stderr, "%s:%d: " fmt "\n", __FILE__, __LINE__, __VA_ARGS__)

int main(void) {
    int CAT(val, 1) = 7;
    puts(STR(val1));          /* "val1" */
    LOG("value = %d", val1);  /* 输出文件名、行号和值 */
    return 0;
}
```

上例中若没有可变参数，可写成 `##__VA_ARGS__`（GNU 扩展）或 C23 的 `__VA_OPT__`；标准 C17 的可移植做法是让日志宏总带有可变参数，或提供单独的无参版本。`STR` 直接展开会把宏名当字符串，需要两层包装 `XSTR` 才能先展开参数。

### 4. 条件编译与预定义宏

`#if`、`#ifdef`、`#ifndef`、`#elif`、`#else`、`#endif` 根据常量表达式选择保留哪些代码。典型用途：头文件守卫、按平台选择实现、调试开关。

```c
#include <stdio.h>

int main(void) {
#ifdef DEBUG
    fprintf(stderr, "debug build\n");
#endif
#if defined(_WIN32)
    puts("Windows");
#elif defined(__linux__)
    puts("Linux");
#else
    puts("other platform");
#endif
    printf("%s:%d\n", __FILE__, __LINE__);
    return 0;
}
```

标准预定义宏包括 `__FILE__`、`__LINE__`、`__DATE__`、`__TIME__`、`__STDC__`、`__STDC_VERSION__` 等；平台相关的宏如 `_WIN32`、`__linux__` 不由 C 标准规定。`#if` 中未定义的标识符按 0 处理，而 `#ifdef` 只检查是否定义，两者不要混用。

### 5. 链接属性与多文件组织

文件作用域的函数和全局变量默认是**外部链接**，可在其他翻译单元中通过声明访问。`static` 用在文件作用域的变量或函数上时是**内部链接**，仅本翻译单元可见——这既隐藏实现细节，也避免命名冲突；它和函数内的 `static` 局部变量（静态存储期，只初始化一次）含义不同。`extern` 是声明"别处有定义"；定义只能有一处（C 允许多个暂定定义合并的旧规则，C17 中仍应每个外部对象只写一个定义）。

```c
/* counter.c —— 定义并保持状态 */
#include "counter.h"
static int total = 0;               /* 内部链接，仅本文件可见 */
void counter_add(int n) { total += n; }
int  counter_get(void)  { return total; }
```

```c
/* counter.h —— 只放声明 */
#ifndef COUNTER_H
#define COUNTER_H
void counter_add(int n);
int  counter_get(void);
#endif
```

```c
/* main.c */
#include <stdio.h>
#include "counter.h"
int main(void) {
    counter_add(2);
    counter_add(3);
    printf("%d\n", counter_get());   /* 5 */
    return 0;
}
```

编译 `gcc -std=c17 -Wall main.c counter.c -o app`。若头文件误写成 `int counter_get(void) { return total; }`，两个翻译单元包含后链接器会报多重定义。静态库（`ar rcs libutil.a util.o`）是在链接时按需抽取目标文件的归档；共享库（`.so`/`.dll`）在运行时加载，可被多个进程共享，升级库文件时需注意二进制兼容性。

### 6. 标准库概览与错误处理

常用头文件及代表内容：`<stdio.h>` 的 `printf`/`scanf`/`FILE`；`<stdlib.h>` 的 `malloc`/`free`/`qsort`/`bsearch`/`strtol`/`exit`；`<string.h>` 的 `memcpy`/`memmove`/`strlen`/`strcmp`；`<ctype.h>` 的 `isdigit`/`toupper`（参数须为 `EOF` 或可表示为 `unsigned char` 的值，不能直接传负的 `char`）；`<math.h>` 的 `sqrt`/`pow`/`fabs`（链接时可能需 `-lm`）；`<stdint.h>` 的 `int32_t`/`uint64_t`；`<limits.h>` 和 `<float.h>` 提供边界值；`<stdbool.h>` 提供 `bool`；`<time.h>` 提供时间函数。

```c
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <limits.h>
#include <string.h>

int main(void) {
    const char *s = "1234abc";
    char *end = NULL;
    errno = 0;
    long v = strtol(s, &end, 10);
    if (end == s || errno == ERANGE || v > INT_MAX || v < INT_MIN)
        fprintf(stderr, "bad number: %s\n", strerror(errno));
    else
        printf("v=%ld rest=%s\n", v, end);    /* v=1234 rest=abc */
    return 0;
}
```

`strtol` 通过 `endptr` 指出解析停在哪里，通过 `errno == ERANGE` 报告范围溢出，同时还要检查 `long` 是否落在目标类型范围内。`assert(cond)` 在 `cond` 为假时向标准错误输出并终止程序，定义 `NDEBUG` 后整个断言被删除，因此**不要在任何时候都需要的副作用写进 `assert`**；它用于检查"程序内部不应发生"的前提，而用户输入错误和文件打开失败等可恢复情况应显式处理。`errno` 只在失败时才有意义，应在调用前清零、成功后不要检查。`<stdio.h>` 的 `perror` 打印 `errno` 对应的描述。

调试时先打开 `-Wall -Wextra -Wpedantic`，再在调试构建中使用 `-fsanitize=address,undefined` 捕捉越界、释放后使用和未定义行为。`gdb` 的基本流程是 `gdb ./app`，`break main`、`run`、`next`（逐行）、`step`（进入函数）、`print x`、`bt`（调用栈）。`printf` 调试要记得刷新输出并区分 stderr。

## 关键推导与直觉

- **为什么宏会重复求值**：宏是记号序列替换，`SQUARE(i++)` 展开为 `((i++) * (i++))`，两个 `i++` 是同一个表达式里的两个副作用，且无顺序规定，属于未定义行为。函数参数在进入函数前只求值一次，这是宏与内联函数的本质差异；编译器对宏没有作用域、类型和求值次数的保证。
- **为什么头文件会导致多重定义**：`#include` 是每个翻译单元独立进行的文本替换。函数定义出现在头文件中，就会被复制到每个包含它的 `.o` 里，每个 `.o` 都提供一个强定义，链接器无法选出唯一一个而报错。`static`/`inline` 或把定义放 `.c` 可以避免。
- **为什么先编译后链接**：编译只处理单个翻译单元，编译器可以检查语法和类型，但不知道其他文件里的实际定义；函数调用先留下重定位项。链接器才拿所有目标文件和库去匹配符号。所以"头文件里声明了 `foo` 但忘了写实现或忘了把 `foo.o` 加入链接命令"会在链接期报未定义引用，而"头文件里根本没声明 `foo`（或签名不匹配）"则是编译期错误。

## 常见误区

- 误区：`#define SQUARE(x) (x*x)` 和函数一样只求值参数一次 → 正解：宏参数会被替换多次，`SQUARE(i++)` 有多个无顺序的副作用；涉及副作用或类型检查时用函数。
- 误区：函数定义放在头文件里，包含它的每个 `.c` 各有一份没问题 → 正解：会违反单一定义规则，链接时报多重定义；头文件只放声明，`static inline` 例外。
- 误区：`#pragma once` 是 C 标准规定的 → 正解：标准头文件保护是 `#ifndef`/`#define`/`#endif`；`#pragma once` 被主流编译器支持但不是标准特性。
- 误区：`assert` 检查可以在发布版本里继续作为参数校验 → 正解：定义 `NDEBUG` 后断言被移除；输入校验应写成显式 `if` 并返回错误。
- 误区：函数声明了就能调用，不用管链接 → 正解：声明只让编译器知道签名，必须在某个翻译单元给出定义并参与链接。

## 自查问题

1. 写出带参数宏 `MAX` 与内联函数版本的差别，`MAX(i++, j++)` 为什么存在问题？（见本节点习题 1）
2. `#include "x.h"` 与 `#include <x.h>` 的搜索方式有何不同？头文件为什么需要守卫？（见本节点习题 2）
3. 为什么把函数定义放在被多个 `.c` 包含的头文件里会导致链接错误？（见本节点习题 3）
4. 文件作用域的 `static` 与函数内的 `static` 分别改变什么？（见本节点习题 4）
5. 从源文件到可执行文件经过哪些阶段？如何证明某个错误发生在链接期而不是编译期？（见本节点习题 5）
