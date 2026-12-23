---
id: lang/c-programming/structs-files
title: 结构体、链表与文件
subject: lang
course: C 语言程序设计
courseSlug: c-programming
order: 5
difficulty: 2
prerequisites: [lang/c-programming/pointers-memory]
related: [lang/c-programming/preprocessor-libraries]
tags: [结构体, 链表, 文件操作, 枚举, 位域]
---

# 结构体、链表与文件

## 定位

数组只能把同类型数据排在一起，而实际问题常要描述"一条记录"；当记录数目事先未知或需要频繁插入删除时，数组也不够灵活。结构体把不同类型的数据组合为一个对象，自引用结构体配合动态内存构成链表；文件操作则把内存中的对象持久化到磁盘。本节点同时介绍枚举、联合等自定义类型，并强调结构体的内存布局和文件读写的错误处理。示例按 C17 标准书写。

## 知识清单

- 结构体的定义、初始化、成员访问与赋值
- 结构体作为函数参数/返回值：传值与传指针
- 结构体的内存布局：成员的偏移、填充与对齐、`sizeof`
- `typedef` 与结构体别名
- 自引用结构体、`struct Node *next`
- 单链表的建立（头插、尾插）、遍历、插入、删除、销毁
- 枚举 `enum`、联合 `union` 及其与结构体的区别
- 位域及其实现相关性与可移植性
- 文件流 `FILE *`、`fopen` 模式与 `fclose`
- 文本格式化 I/O：`fprintf`、`fscanf`、`fgets`
- 二进制 I/O：`fread`、`fwrite`
- 文件定位：`fseek`、`ftell`、`rewind` 与 EOF 处理
- 命令行参数 `argc`/`argv`

## 核心内容

### 1. 结构体：定义、初始化与访问

结构体把多个具名成员组织在一个对象里，成员各自的类型可以不同。成员访问用 `.`，通过指针访问用 `->`（`p->x` 等价于 `(*p).x`）。结构体可以整体赋值、按值传参、按值返回；传值是逐成员的拷贝，大结构体应传 `const` 指针以避免拷贝。

```c
#include <stdio.h>

struct Point { int x, y; };

struct Point midpoint(struct Point a, struct Point b) {
    return (struct Point){ (a.x + b.x) / 2, (a.y + b.y) / 2 };   /* C99 复合字面量 */
}

int main(void) {
    struct Point a = {0, 0}, b = {4, 6};
    struct Point m = midpoint(a, b);
    struct Point *p = &m;
    printf("(%d, %d)\n", p->x, p->y);       /* (2, 3) */
    return 0;
}
```

未显式初始化的成员，若对象是自动变量则不确定，若是静态/全局变量则为 0。初始化列表按成员顺序对应，C99 之后可用指定初始化：`struct Point p = {.y = 3, .x = 1};`。

### 2. 内存布局、填充与 `typedef`

结构体的成员按声明顺序排列，但编译器会在成员之间插入**填充字节**，使每个成员的地址满足其对齐要求（常见规则是成员偏移是其对齐值的整数倍，结构体总大小是其最大成员对齐值的整数倍）。因此 `sizeof(struct)` 往往大于成员大小之和，成员的顺序也会影响总大小。判断两个结构体是否相等不能直接 `==`；逐字节 `memcmp` 也不行，因为填充字节的值不确定。

```c
#include <stdio.h>

struct A { int i; char c; };          /* 常见实现下 sizeof 为 8：3 字节尾部填充 */
struct B { char c; int i; };          /* 常见实现下 sizeof 也为 8，偏移不同 */

int main(void) {
    printf("%zu %zu\n", sizeof(struct A), sizeof(struct B));
    return 0;
}
```

`typedef struct Point Point;` 之后可以直接写 `Point p;`，C++ 中标签本身已是类型名，无需 `typedef`。需要处理二进制布局时优先考虑序列化成字节流而不是直接写结构体，因为填充和对齐是实现相关的。`offsetof`（`<stddef.h>`）可以取得成员偏移。

### 3. 自引用结构体与单链表

链表节点需要包含"指向同类型下一个节点"的指针，但此时结构体尚未定义完，所以只能写 `struct Node *next;` 而不能写 `Node *next;`（除非用了前置 `typedef`）。用 `typedef struct Node { ... } Node;` 的写法中，标签 `struct Node` 在成员列表内已可见，因此 `struct Node *next;` 合法。

链表的基本操作全靠"让前驱的 `next` 指向目标"和"先保存目标的后继再释放"。一个用哨兵头结点简化边界处理的实现：

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int value; struct Node *next; } Node;

static int push_front(Node *head, int v) {    /* head 为哨兵结点 */
    Node *n = malloc(sizeof *n);
    if (n == NULL) return 0;
    n->value = v;
    n->next = head->next;
    head->next = n;
    return 1;
}

static int erase(Node *head, int v) {         /* 删除第一个值为 v 的结点 */
    Node **pp = &head->next;
    while (*pp != NULL && (*pp)->value != v) pp = &(*pp)->next;
    if (*pp == NULL) return 0;
    Node *victim = *pp;
    *pp = victim->next;
    free(victim);
    return 1;
}

static void destroy(Node *head) {
    Node *cur = head->next;
    while (cur != NULL) {
        Node *next = cur->next;               /* 先保存后继 */
        free(cur);
        cur = next;
    }
    head->next = NULL;
}

int main(void) {
    Node head = {0, NULL};
    for (int i = 1; i <= 3; ++i) push_front(&head, i);
    erase(&head, 2);
    for (Node *p = head.next; p != NULL; p = p->next)
        printf("%d ", p->value);              /* 3 1 */
    putchar('\n');
    destroy(&head);
    return 0;
}
```

`erase` 使用**指向指针的指针** `pp` 来统一"删除头结点之后任意结点"的情形：`*pp` 总是指向待检查的结点指针，找到后让 `*pp` 跳过 `victim` 即可，无需特判前驱是否为哨兵。遍历与释放时都要在修改/释放前保存 `next`；`free(cur)` 后不能再读 `cur->next`。

### 4. 枚举、联合与位域

- `enum` 定义一组具名整型常量，默认从 0 开始递增，可显式指定值；枚举变量底层仍是整数类型，C 中可以赋任意整数值（C++ 中匿名枚举同样宽容，但 `enum class` 有作用域和类型检查）。
- `union` 的所有成员共享同一段存储，任意时刻只有最近写入的成员可读；读其它成员是"类型双关"，除标准允许的少数情形外不可移植。`union` 的大小至少为最大成员的大小。
- 位域 `unsigned flag : 1;` 在结构体中用位来存储成员，但位域的分配顺序、对齐、跨存储单元规则由实现定义，一般只在驱动寄存器映射等场景使用，并需了解编译器行为。

```c
#include <stdio.h>

enum Color { RED, GREEN = 5, BLUE };

int main(void) {
    enum Color c = BLUE;                 /* 6 */
    union Value { int i; unsigned char bytes[4]; } v;
    v.i = 0x01020304;
    printf("%d\n", c);
    return 0;
}
```

`v.bytes` 的布局取决于字节序，不能假设 `bytes[0]` 是哪个字节。

### 5. 文件 I/O：打开、读写、关闭

文件在 C 中通过 `FILE *` 流来访问。`fopen(path, mode)` 成功返回流指针，失败返回 `NULL`，必须检查。模式包括 `"r"`（读，文件须存在）、`"w"`（写，存在则截断）、`"a"`（追加）、`"rb"`/`"wb"` 等；Windows 上文本模式与二进制模式对换行符的处理不同，处理任意二进制数据必须用 `b`。用完要 `fclose`，它会刷新缓冲区并返回是否失败；对输出流尤其不能忽略写入错误。

```c
#include <stdio.h>

int main(void) {
    FILE *in = fopen("input.txt", "r");
    if (in == NULL) { perror("input.txt"); return 1; }
    FILE *out = fopen("output.txt", "w");
    if (out == NULL) { perror("output.txt"); fclose(in); return 1; }

    char line[256];
    while (fgets(line, sizeof line, in) != NULL)
        fputs(line, out);

    if (ferror(in)) { fprintf(stderr, "read error\n"); }
    fclose(out);
    fclose(in);
    return 0;
}
```

`fgets` 最多读 `sizeof line - 1` 个字符并保留换行符、总会补 `'\0'`，比 `gets` 安全（`gets` 已从 C11 中移除）。若一行超过缓冲区，余下部分留在流中等待下一次读取。`fscanf` 的返回值是成功赋值的项数，遇到输入格式不匹配会停住，输入可能不消耗任何字符导致死循环，解析时需检查返回值并清理输入。

二进制读写用 `fread(ptr, size, count, stream)` 和 `fwrite`，返回成功读写的**项数**，不是字节数。最适合用 `fread` 直接读结构体数组的情况是同一程序写出、同一程序读回且中间不做文本转换；跨平台存储应设计明确的字节格式。

```c
#include <stdio.h>

struct Record { int id; double score; };

int main(void) {
    struct Record recs[2] = {{1, 91.5}, {2, 78.0}};
    FILE *f = fopen("data.bin", "wb");
    if (f == NULL) return 1;
    size_t written = fwrite(recs, sizeof recs[0], 2, f);
    fclose(f);
    if (written != 2) return 1;

    f = fopen("data.bin", "rb");
    if (f == NULL) return 1;
    struct Record back[2];
    size_t n = fread(back, sizeof back[0], 2, f);
    if (n == 2) printf("%.1f\n", back[1].score);
    fclose(f);
    return 0;
}
```

### 6. 文件定位与 EOF

`fseek(stream, offset, SEEK_SET/SEEK_CUR/SEEK_END)` 移动读写位置，`ftell` 返回当前位置（类型 `long`），`rewind` 回到开头并清除错误标志。文本模式下 `ftell` 的值只有作为不透明位置使用才可移植；二进制模式可对应字节偏移。`feof` 只有在**尝试读取越过文件末尾之后**才为真，因此正确模式是先读取、再根据返回值判断，而不是 `while (!feof(f))`——后者在最后一次读取成功后会多循环一次。检测错误用 `ferror`。

```c
#include <stdio.h>

int main(void) {
    FILE *f = fopen("data.bin", "rb");
    if (f == NULL) return 1;
    if (fseek(f, 0, SEEK_END) == 0) {
        long size = ftell(f);
        if (size >= 0) printf("%ld bytes\n", size);
        rewind(f);
    }
    fclose(f);
    return 0;
}
```

命令行参数方面，`int main(int argc, char *argv[])` 中 `argv[0]` 是程序名，`argc` 至少为 1；`argv[argc]` 是空指针；参数是字符串，需要数值时用 `strtol` 并检查转换结束位置和范围。

## 关键推导与直觉

- **为什么结构体可以自引用**：指针类型只需要知道"指向的类型的地址"，不要求该类型已经完整。`struct Node *next` 中 `struct Node` 是不完整类型，但指向它的指针大小固定，因此合法；而成员 `struct Node next` 要求完整类型且会导致无限递归，编译器会报错。
- **为什么链表删除要保存后继**：`free` 后对象生命周期结束，再访问已释放的 `next` 是未定义行为。所以"先存后进、先取后删"是所有链表/迭代操作的通式。同理，插入到 `p` 之后要先把 `p->next` 填入新结点的 `next`，再把 `p->next` 指向新结点。
- **为什么对齐会导致填充**：硬件通常按字长访问内存，未对齐访问可能变慢或（在某些平台）出错。编译器插入填充保证每个成员的偏移符合其对齐，且数组中相邻结构体也保持对齐，所以总大小向上取整到最大对齐的倍数。顺序不同，填充就不同。

## 常见误区

- 误区：`scanf("%d", x);` 和 `scanf("%d", &x);` 一样 → 正解：`scanf` 需要地址；漏 `&` 会把 `x` 的值当地址写入，行为未定义。字符串/字符数组本身是地址，才不加 `&`。
- 误区：`while (!feof(f)) { fread(...); use(buf); }` 能正确处理文件 → 正解：`feof` 在越过末尾后才置位，最后一次读不满时缓冲区可能含旧数据；应根据 `fread`/`fgets` 返回值处理。
- 误区：`sizeof(struct S)` 等于各成员大小之和 → 正解：存在对齐填充；成员的顺序会影响大小。
- 误区：链表结点释放后继续 `p = p->next` 没关系 → 正解：访问已释放对象的成员是未定义行为，必须先保存 `next`。
- 误区：文件读完后可以不管 `fclose` 的返回值 → 正解：缓冲区中的输出可能在关闭时才真正写入磁盘，`fclose` 失败表示数据可能丢失，必须检查。

## 自查问题

1. `struct S { char a; int b; double c; };` 的成员偏移与 `sizeof` 受什么规则影响？为什么不能 `memcmp` 比较结构体？（见本节点习题 1）
2. 在单链表中删除一个已知前驱 `prev` 之后的结点时，为何要先保存被删结点的 `next`？（见本节点习题 2）
3. `fgets`、`fscanf`、`fread` 的返回值分别表示什么？如何检查读操作是否成功？（见本节点习题 3）
4. `enum` 与 `union` 在"成员是否同时存在"上有什么本质区别？各举一个适用场景。（见本节点习题 4）
5. 写一个函数统计文件中的行数，并计算它在 `fgets` 缓冲为 4 字节时的行为与复杂度。（见本节点习题 5）
