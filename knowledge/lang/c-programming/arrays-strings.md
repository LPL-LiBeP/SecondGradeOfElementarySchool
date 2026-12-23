---
id: lang/c-programming/arrays-strings
title: 数组、字符串与指针基础
subject: lang
course: C 语言程序设计
courseSlug: c-programming
order: 3
difficulty: 2
prerequisites: [lang/c-programming/control-functions]
related: [lang/c-programming/pointers-memory]
tags: [数组, 字符串, 地址, 指针, 多维数组]
---

# 数组、字符串与指针基础

## 定位

数组让程序批量处理同类数据，字符串是字符数组加结束符，指针则直接操作内存地址。本节点建立"数组名退化为首元素地址"和"下标就是指针算术"这两个核心联系，并区分字符数组与字符串字面量、二维数组与指针数组，为动态内存和链表打基础。示例按 C17 标准书写。

## 知识清单

- 一维数组的定义、初始化、部分初始化与 `sizeof`
- 下标访问与越界：未定义行为
- 数组作函数参数时的退化；为何要另传长度
- 二维及多维数组的行主序布局与元素地址计算
- 字符数组、字符串字面量、`'\0'` 结束符
- 常用字符串函数：`strlen`、`strcpy`/`strncpy`、`strcat`、`strcmp`、`snprintf`
- 指针定义、`&` 与 `*`、`NULL`、`void *`
- 指针算术：加整数、相减、比较的合法范围
- `const int *p` 与 `int *const p`
- 数组名与指针的联系和差别：`sizeof`、`&arr`
- 指针数组与指向数组的指针初步辨析

## 核心内容

### 1. 一维数组：定义、初始化与下标

数组是一块连续存储、元素类型相同的对象。长度必须是大于 0 的整型常量表达式（C11 中变长数组是可选特性，工程上应避免依赖）。可以用初始化列表部分初始化，剩余元素自动为 0；省略长度时由初始化列表推导：

```c
#include <stdio.h>

int main(void) {
    int a[5] = {1, 2};            /* 其余三个元素为 0 */
    printf("%zu %zu\n", sizeof a, sizeof a / sizeof a[0]);
    for (size_t i = 0; i < sizeof a / sizeof a[0]; ++i)
        printf("%d%c", a[i], i + 1 == 5 ? '\n' : ' ');
    return 0;
}
```

`sizeof a` 是数组总字节数（常见实现下为 20），`sizeof a / sizeof a[0]` 才是元素个数 5。**下标越界是未定义行为**：C 不检查边界，`a[5]` 可能读到别的变量、也可能触发段错误，`a[1000000] = 0` 还可能悄悄破坏堆或栈。循环边界应始终用 `size_t` 与元素个数比较。

### 2. 多维数组与行主序

`int m[3][4]` 是"3 个元素的数组，每个元素是含 4 个 `int` 的数组"。元素按行主序连续存放，`m[i][j]` 的地址可由首地址加上 `i * 4 + j` 个元素得到。`m[i]` 是含 4 个 `int` 的数组，在大多数表达式中退化为 `int *`；而 `m` 本身退化为指向"含 4 个 `int` 的数组"的指针，类型是 `int (*)[4]`。因此传参时必须保留列数：

```c
#include <stdio.h>
#define COLS 3

void print(int m[][COLS], int rows) {   /* 等价于 int (*m)[COLS] */
    for (int i = 0; i < rows; ++i)
        for (int j = 0; j < COLS; ++j)
            printf("%d%c", m[i][j], j + 1 == COLS ? '\n' : ' ');
}

int main(void) {
    int m[2][COLS] = {{1, 2, 3}, {4, 5, 6}};
    print(m, 2);
    return 0;
}
```

用 `int **` 接收 `m` 是常见错误：它的内存是"指针数组 + 各行分别分配"，与二维数组的连续布局完全不同。

### 3. 字符数组与字符串

C 语言没有独立的字符串类型。字符串是以 `'\0'` 结尾的 `char` 数组；字符串字面量 `"hello"` 的类型是 `char[6]`，末尾隐含结束符。所以 `char s[5] = "hello";` 无法容纳结束符（C 允许这种初始化，但结果没有 `'\0'`，之后传给字符串函数就会越界），至少要 6 字节。`char s[] = "hello";` 会复制一份可修改的副本；`char *p = "hello";` 只指向字面量，修改字面量是未定义行为。

标准字符串函数都在 `<string.h>`：`strlen` 只数到 `'\0'` 之前（不含结束符，复杂度 $O(n)$）；`strcpy`/`strcat` 不检查目标容量；`strncpy` 最多复制 $n$ 个字符，若源串长度不小于 $n$ 则不会补 `'\0'`，需要手动补；比较用 `strcmp`（返回负/零/正，不要写成 `if (strcmp(a,b))` 来判断相等）；拼接与格式化优先考虑 `snprintf`，它总会补结束符并返回"本应写入的长度"，可据此判断截断。

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[32] = "hello";
    printf("%zu %zu\n", strlen(s), sizeof s);   /* 5 32 */
    strcat(s, ", C");
    if (strcmp(s, "hello, C") == 0) puts("match");
    return 0;
}
```

反转字符串的经典写法用两个指针向中间靠拢，条件 `lo < hi` 保证不越界、不重复交换：

```c
#include <stdio.h>
#include <string.h>

void reverse(char *s) {
    char *lo = s, *hi = s + strlen(s);
    if (hi == lo) return;          /* 空串 */
    --hi;                          /* 指向最后一个字符 */
    while (lo < hi) {
        char t = *lo;
        *lo++ = *hi;
        *hi-- = t;
    }
}

int main(void) {
    char s[] = "abcd";
    reverse(s);
    puts(s);                       /* dcba */
    return 0;
}
```

### 4. 指针的定义、取地址与解引用

指针是存放地址的对象，类型 `T *` 表示"指向 `T`"。`&x` 取地址，`*p` 解引用得到左值；`*` 与 `&` 互为逆运算（对寄存器变量等少数情形例外，实践中可忽略）。空指针用 `NULL`（标准库宏）或 `0`，解引用空指针、使用未初始化的指针、使用生命周期已结束对象的地址都是未定义行为。

`void *` 是通用对象指针：任意对象指针可隐式转成 `void *`，再转回原类型；但 `void *` 不能直接解引用，也不能做算术（那是 GNU 扩展，不是标准 C），按字节操作应转成 `unsigned char *`。

```c
#include <stdio.h>

int main(void) {
    int a[3] = {10, 20, 30};
    int *p = a;                 /* 等价于 &a[0] */
    printf("%d %d\n", *p, *(p + 2));
    p += 1;                     /* 前进 sizeof(int) 个字节 */
    printf("%td\n", p - a);     /* ptrdiff_t 用 %td，输出 1 */
    return 0;
}
```

### 5. 指针算术与 `const` 限定

指针加减整数按**所指向类型的大小**缩放：`int *p` 的 `p + 1` 前进 `sizeof(int)` 字节。指针相减只有在两个指针指向同一个数组对象（或尾后位置）时才有定义，结果类型是 `ptrdiff_t`；关系比较（`<`、`<=`）同样只对同一数组内的指针有定义，跨数组比较是未定义行为。数组名在大多数表达式中退化为首元素地址，但 `a[i]` 定义为 `*(a + i)`，所以 `i[a]` 也合法（只是别这么写）。

`const` 的位置决定谁不能被修改：`const int *p` 是"指向 const int 的指针"，不能通过 `p` 改元素，但 `p` 本身可以改指向；`int *const p` 是"const 指针"，初始化后不能改指向，但可以通过它改元素。

```c
#include <stdio.h>

int main(void) {
    int a[4] = {1, 2, 3, 4};
    const int *p = a;       /* 不能通过 p 修改元素 */
    int *const q = a + 2;   /* q 不能改指向 */
    *q = 30;                /* 元素本身可改 */
    printf("%d %d\n", p[0], a[2]);   /* 1 30 */
    return 0;
}
```

### 6. 数组名不是指针

在绝大多数表达式里数组名会转换成首元素地址，但有两个例外：`sizeof a` 得到整个数组的字节数，`&a` 得到指向整个数组的指针（类型 `int (*)[N]`）。数组也不能整体赋值，不能作为返回值。数组作为函数参数时，形参 `int a[10]` 会被调整为 `int *a`，所以函数内 `sizeof a` 是指针大小：

```c
#include <stdio.h>

void f(int a[10]) {             /* 等价于 int *a */
    printf("%zu\n", sizeof a);  /* 指针大小，不是 40 */
}

int main(void) {
    int a[10];
    printf("%zu\n", sizeof a);  /* 常见实现下为 40 */
    f(a);
    return 0;
}
```

因此向函数传递数组时，长度必须作为另一个参数传入，不能指望在函数里用 `sizeof` 求出来。C17 也允许 `void f(int a[static 10])` 之类的语法向编译器提供更多保证，但长度信息的责任仍在调用方。

## 关键推导与直觉

- **下标就是指针算术**：`a[i]` 的定义是 `*(a + i)`，`+` 对指针与整数可交换，所以 `i[a]` 等价。地址的计算按元素大小缩放，例如 `a + i` 的地址是 `a` 的地址加 `i * sizeof(*a)` 字节。理解了这一点，`&a[i] == a + i` 与指针循环就都自然了。
- **数组名退化**：数组对象本身是连续的一段存储，没有额外的长度字段。为了把它传进函数或参与运算，语言把它转换成首元素地址，于是长度信息丢了。这就是传参必须另传长度、以及 `sizeof` 在函数内外结果不同的原因。
- **字符串的哨兵**：字符串是连续字符加一个 `'\0'`。所有以字符串为界的函数都从给定位置扫描到 `'\0'`，因此 `strlen` 是 $O(n)$，而缺少结束符会让这些函数越界读取——问题往往在"看起来正常"的函数里悄悄发生。

## 常见误区

- 误区：`char *s = "abc"; s[0] = 'A';` 合法 → 正解：修改字符串字面量是未定义行为；要可修改的副本必须写 `char s[] = "abc";`。
- 误区：`char s[5] = "hello";` 能正确保存 `hello` → 正解：需要 6 字节，包含结尾的 `'\0'`；否则不是字符串，传给库函数会越界。
- 误区：`sizeof(数组名)` 永远给出整个数组字节数 → 正解：数组作函数参数后退化为指针，`sizeof` 得到指针大小；长度要单独传。
- 误区：`int **` 可以接收 `int m[3][4]` → 正解：`m` 退化为 `int (*)[4]`，二者布局不同；`int **` 是"指向指针的指针"。
- 误区：`p + 1` 让地址前进 1 字节 → 正解：前进 `sizeof(*p)` 字节；只有 `char *`/`unsigned char *` 才是一字节步长。

## 自查问题

1. `int a[5] = {1, 2};` 其余元素是什么？`sizeof a` 与 `sizeof a / sizeof a[0]` 各是多少？（见本节点习题 1）
2. 为什么 `void f(int a[10])` 里 `sizeof a` 不是整个数组？（见本节点习题 2）
3. `char a[] = "C"`、`char c[] = {'C','+','+'}` 的 `strlen` 与 `sizeof` 分别是多少？（见本节点习题 3）
4. 怎样用下标定义证明 `a[i]` 与 `*(a+i)` 等价？为什么 `sizeof(a)` 与 `sizeof(a+0)` 不同？（见本节点习题 4）
5. 下面的程序有哪些未定义行为？`char *p = "hello"; p[0]='H'; char s[5]="hello";`（见本节点习题 5）
