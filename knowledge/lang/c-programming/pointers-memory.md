---
id: lang/c-programming/pointers-memory
title: 指针进阶与动态内存
subject: lang
course: C 语言程序设计
courseSlug: c-programming
order: 4
difficulty: 3
prerequisites: [lang/c-programming/arrays-strings]
related: [lang/c-programming/structs-files]
tags: [指针运算, 函数指针, malloc, 动态数组, 内存安全]
---

# 指针进阶与动态内存

## 定位

上一节点已经知道"指针是地址"，本节点回答指针还能做什么：合法的算术与比较、多级指针与函数指针、用 `malloc`/`free` 管理堆内存。动态内存把对象的生命周期从作用域中解耦，同时也让悬空指针、越界、泄漏等错误成为 C 程序最危险的 bug 来源。示例按 C17 标准书写。

## 知识清单

- 指针算术与关系运算的合法范围
- 多级指针；指针数组与指向数组的指针
- 函数指针、回调与 `qsort`
- 栈、堆与静态存储区
- `malloc`、`calloc`、`realloc`、`free` 的语义与错误处理
- 动态一维数组与动态二维数组
- 常见内存错误：野指针、悬空指针、越界、泄漏、重复释放
- 返回局部对象地址的危险
- 分配失败与容量计算中的整数溢出
- 所有权约定与内存调试工具（sanitizer）

## 核心内容

### 1. 指针算术的边界

指针算术只在**同一个数组对象（含尾后位置）**内有定义。`p + n` 按 `sizeof(*p)` 缩放；若结果超过尾后一位，即使不解引用也是未定义行为。解引用尾后指针当然也是未定义行为。两个同数组指针相减的类型是 `ptrdiff_t`；关系比较只在同数组内有定义，而相等/不等比较对任意两个指针都有效（不同对象的指针比较为不相等，除了都为空等情形）。

空指针不指向任何对象，解引用是未定义行为；`void *` 只保存地址，不能解引用，也不能做算术。需要逐字节查看对象表示时，把它转成 `unsigned char *`（标准允许用字符指针访问任何对象的字节表示）。

```c
#include <stddef.h>
#include <stdio.h>

int main(void) {
    int a[5] = {1, 2, 3, 4, 5};
    int *first = a, *last = a + 5;   /* 尾后指针：可比较，不可解引用 */
    while (first < last) {
        printf("%d%c", *first, first + 1 == last ? '\n' : ' ');
        ++first;
    }
    return 0;
}
```

### 2. 多级指针、指针数组与数组指针

`int **pp` 是"指向 `int *` 的指针"，常见用途是让被调函数修改调用方的指针，或管理动态的指针数组。注意两种声明的读法：`int *a[5]` 是**指针数组**（5 个 `int *`），`int (*a)[5]` 是**数组指针**（指向 5 个 `int` 的数组）。后者常用于接收二维数组的行，前者是 `argv` 那种字符串数组的类型。

```c
#include <stdio.h>

void set(int **pp, int *target) { *pp = target; }

int main(void) {
    int x = 42;
    int *p = NULL;
    set(&p, &x);
    printf("%d\n", *p);
    return 0;
}
```

### 3. 函数指针与回调

函数名在表达式中会转换为函数指针。声明语法是 `返回类型 (*名字)(参数类型列表)`，例如 `int (*fp)(int, int)`；可用 `typedef` 起别名提高可读性。函数指针让"算法框架"与"具体规则"分离：`qsort` 只负责排序，比较规则由调用者通过函数指针传入。

```c
#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);       /* 避免 x - y 溢出 */
}

int main(void) {
    int a[] = {5, 1, 4, 2, 3};
    size_t n = sizeof a / sizeof a[0];
    qsort(a, n, sizeof a[0], cmp_int);
    for (size_t i = 0; i < n; ++i)
        printf("%d%c", a[i], i + 1 == n ? '\n' : ' ');
    return 0;
}
```

比较函数返回负数、零、正数分别表示"小于、等于、大于"。写成 `x - y` 在极值处可能溢出；`(x > y) - (x < y)` 只产生 $-1,0,1$。回调里把 `const void *` 转回 `int *` 是按约定恢复类型，转错是未定义行为。

### 4. 动态内存：`malloc`、`calloc`、`realloc`、`free`

- `malloc(size)` 分配 `size` 字节，内容未初始化；失败返回 `NULL`。
- `calloc(n, size)` 分配 `n * size` 字节并清零（需关注乘法溢出，但库函数通常检查）。注意分配失败返回空指针不一定是"内存真的用完"，也可能是 `n` 太大。
- `realloc(p, new_size)` 调整块大小：成功时可能搬移，返回新地址并释放旧块；失败返回 `NULL` 而原块仍有效。传入 `NULL` 等价于 `malloc`。
- `free(p)` 释放 `malloc` 家族返回的指针；`free(NULL)` 是空操作；释放后指针值不会自动变空。

最经典的错误是直接 `p = realloc(p, n)`：失败时 `p` 被覆盖为 `NULL`，原内存再也找不回来，造成泄漏。正确写法是先存入临时变量，并只在成功时更新。

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 5;
    int *a = malloc(n * sizeof *a);
    if (a == NULL) return 1;
    for (size_t i = 0; i < n; ++i) a[i] = (int)(i * i);
    for (size_t i = 0; i < n; ++i)
        printf("%d%c", a[i], i + 1 == n ? '\n' : ' ');
    free(a);
    a = NULL;
    return 0;
}
```

容量翻倍扩容的推荐模式：

```c
#include <stdlib.h>

int *grow(int *old, size_t *cap, size_t need) {
    if (need <= *cap) return old;
    size_t newcap = *cap ? *cap : 4;
    while (newcap < need) newcap *= 2;
    int *p = realloc(old, newcap * sizeof *p);
    if (p == NULL) return old;     /* 失败：旧块仍有效，*cap 不变 */
    *cap = newcap;
    return p;
}
```

调用方通过 `*cap` 是否变化判断是否成功。更好的 API 会用返回值 + 出参或显式错误码，避免歧义。`newcap * sizeof *p` 还要防止溢出。

### 5. 动态二维数组

两种常见做法：一是**一块连续存储**，用 `data[i * cols + j]` 下标，分配与释放各一次，缓存局部性最好，适合交给只接收一维数组的函数；二是**指针的指针**，先分配 `rows` 个指针，再为每行单独分配，访问写成 `a[i][j]`，释放时要逐行 `free` 再释放指针数组。

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int rows = 3, cols = 4;
    int *m = malloc((size_t)rows * (size_t)cols * sizeof *m);
    if (m == NULL) return 1;
    for (int i = 0; i < rows; ++i)
        for (int j = 0; j < cols; ++j)
            m[i * cols + j] = i * cols + j;
    printf("%d\n", m[2 * cols + 3]);   /* 11，即 m[2][3] */
    free(m);
    return 0;
}
```

指针的指针方案需要 $O(rows)$ 次分配，任一 `malloc` 失败时要用 `goto cleanup` 或循环逐个 `free` 已分配的行；这也是它比连续存储更容易出错的地方。

### 6. 内存错误、成因与防御

- **野指针**：未初始化的指针被使用；应声明时置 `NULL`。
- **悬空指针**：指向已释放或生命周期已结束的对象。典型来源：`free` 后继续使用、返回局部变量的地址、`realloc` 成功后继续使用旧指针。
- **缓冲区溢出**：写越过数组边界，破坏相邻对象或元数据。
- **内存泄漏**：丢失指向已分配块的最后一个指针，例如扩容失败时的覆盖或忘记 `free`。
- **重复释放**：同一块被 `free` 两次，或释放非 `malloc` 返回的指针。

```c
int *bad(void) { int x = 1; return &x; }   /* x 的生命周期在返回时结束 */
```

防御手段：分配后立即检查返回值；释放后置 `NULL`；明确每一块内存由谁负责释放（所有权约定）；计算大小时强调整数类型；使用 `-fsanitize=address,undefined` 或 Valgrind 等工具在调试时捕捉越界、泄漏和使用已释放内存。

## 关键推导与直觉

- **指针类型携带步长**：`T *` 的 `+1` 前进 `sizeof(T)` 字节，因此"数组之外的下一个元素"并不存在，标准也就不为超界指针算术定义行为。理解这一点后，`sizeof(*p)` 在指针算术中的角色就清楚了。
- **为什么 `realloc` 必须用临时变量**：`realloc` 可能原地扩展，也可能分配新块并复制旧内容后释放旧块。失败时返回 `NULL` 且原块不变——若直接写回 `p`，旧地址就丢了。成功时旧地址不能再用，所以扩容后所有指向旧块的指针/迭代器都要更新。
- **回调把"做什么"参数化**：`qsort` 的签名接收函数指针，排序框架不需要知道元素的比较规则；调用者提供规则并保证它满足严格弱序。`const void *` 擦除了类型，因此回调内恢复类型的正确性只能靠约定，编译器无法检查。

## 常见误区

- 误区：`free(p)` 之后 `p` 自动变成 `NULL` → 正解：`p` 的值不变，仍指向已释放的地址；再解引用或释放都是未定义行为，应手动置空。
- 误区：`p = realloc(p, n)` 失败也没关系 → 正解：失败时原块仍有效但指针已被覆盖，造成泄漏；必须用临时变量。
- 误区：函数内局部数组的地址可以返回给调用方使用 → 正解：自动变量的生命周期在函数返回时结束，返回其地址得到悬空指针。
- 误区：`malloc` 分配的内存内容是 0 → 正解：`malloc` 不初始化内容，只有 `calloc` 清零。
- 误区：`void *` 可以直接解引用或做 `p + 1` → 正解：`void` 是不完整类型，这些操作不属于标准 C；应按实际类型转回指针。

## 自查问题

1. 为什么 `a + 5` 对 `int a[5]` 合法，而 `*(a + 5)` 不合法？（见本节点习题 1）
2. `int *a[5]` 与 `int (*a)[5]` 分别是什么类型？（见本节点习题 2）
3. 关于 `malloc`/`realloc`/`free` 的哪些说法是正确的？`realloc` 失败会怎样？（见本节点习题 3）
4. 动态二维数组的两种方案各需要多少次 `free`？连续方案需要多少字节？（见本节点习题 4）
5. `int *make(int n) { int a[n]; ... return a; }` 和忘记检查 `malloc` 返回值各有什么问题？（见本节点习题 5）
