---
id: lang/cpp-programming/basics
title: C++ 基础与引用
subject: lang
course: C++ 程序设计
courseSlug: cpp-programming
order: 1
difficulty: 2
prerequisites: [lang/c-programming/pointers-memory]
related: [lang/cpp-programming/classes-raii]
tags: [命名空间, 引用, const, 重载, 编译模型]
---

# C++ 基础与引用

## 定位

C++ 在 C 的语法和内存模型之上加入了命名空间、引用、重载、类等机制。本节点不重复 C 的基础语法，而是集中讲清三个会贯穿后续所有章节的问题：**一个引用到底是什么**、**const 与重载如何参与类型系统**、**程序如何由多个翻译单元组织起来**。标准的写法与边界统一以 C++17 为准。

## 知识清单

- C++ 的构建模型：翻译单元、头文件、ODR、`extern "C"` 与名字修饰
- 命名空间 `namespace`、作用域、`using` 声明与指令
- `iostream`、`std::string`、`std::getline` 等基础 I/O
- 值初始化、默认初始化、列表初始化与窄化转换
- `auto`、`const`、`constexpr` 的基本用法
- 左值引用、`const` 引用、引用与指针的区别
- 按值、按引用、按 `const` 引用传参；返回引用的陷阱
- 临时对象与引用绑定时的生命周期延长
- 函数重载、默认参数、重载决议与二义性
- `nullptr` 与 `NULL`/`0` 的区别
- 范围 for 循环与 `auto&`

## 核心内容

### 1. 翻译单元与命名空间

一个 `.cpp` 源文件连同它（递归）包含的头文件构成一个翻译单元。每个翻译单元独立编译成目标文件，再由链接器把符号合并成可执行文件。头文件用于放声明（函数原型、类定义、模板、`inline` 函数），定义放在 `.cpp` 里；模板和类成员函数的定义通常需要放在头文件中。C++ 与 C 对函数名进行**名字修饰**（name mangling），让重载函数有不同的链接名。需要从 C 无法读取的链接名调用或提供接口时用 `extern "C"`：

```cpp
// native.h
#ifdef __cplusplus
extern "C" {
#endif
int add(int a, int b);
#ifdef __cplusplus
}
#endif
```

`extern "C"` 只关闭名字修饰，不改变参数传递规则；同一个函数在 C 和 C++ 中必须使用兼容的声明。命名空间把名字分组，避免全局名字冲突：`namespace math { int gcd(int a, int b); }`，使用 `math::gcd`。头文件中不要写 `using namespace`，那会污染所有包含者的全局作用域；在 `.cpp` 中可用 `using std::cout;` 这种具名声明。匿名命名空间中的名称具有内部链接，是 C++ 中替代文件作用域 `static` 的惯用写法。

### 2. 初始化与基础类型

C++ 的初始化形式比 C 多：`int x(3);`、`int x{3};`、`int x = {3};` 都初始化 `x`。**默认初始化**的自动变量（`int x;`）不确定；**值初始化**（`int x{};` 或 `std::vector<int> v(10)` 中的元素）得到零/默认值。列表初始化禁止窄化转换，`int n{3.14};` 是编译错误，这使它比 `int n = 3.14;` 更安全。`auto` 从初始化器推导类型，`auto x = 1;` 是 `int`，`auto y = 1.0;` 是 `double`，`auto` 默认不会变成引用。`constexpr` 变量必须能在编译期求值，可用于数组长度和模板参数。

```cpp
#include <iostream>
#include <string>

int main() {
    int n{};                       // 值初始化：0
    auto d = 2.5;                  // double
    constexpr int k = 3;
    std::string name;
    std::cout << "你的名字？";
    std::getline(std::cin, name);   // 读整行，保留空格
    std::cout << name << " 你好，" << n + k + d << '\n';
    return 0;
}
```

C++ 的 `iostream` 是类型安全的：`std::cout << x` 由运算符重载按 `x` 的类型选择输出方式，不需要像 `printf` 那样手写格式串，也不会出现格式与实参不匹配的未定义行为。`std::cin >> s` 按空白分隔读取单词，失败时流进入失败状态，应检查 `if (std::cin >> x)`。`'\n'` 不等于 `std::endl`，后者还会刷新缓冲区；循环中频繁输出时用 `'\n'` 更快。

### 3. 左值引用

引用不是对象，而是已有对象的**别名**，必须初始化且之后不能改绑到别的对象。写 `T& r = x;` 后，任何对 `r` 的操作都作用在 `x` 上，`&r` 得到 `x` 的地址。引用的"不可重新绑定"与指针的"可改指向"是两者最根本的区别；引用也没有空值（但可以有悬空引用）。`const T&` 可以绑定到非 const 左值、const 左值和临时对象（右值）。

```cpp
#include <iostream>
#include <string>

void bump(int &x) { ++x; }

int main() {
    int a = 1;
    int &r = a;          // r 是 a 的别名
    bump(r);             // a 变为 2
    const std::string &s = std::string("hi") + "!";  // 临时对象生命周期延长
    std::cout << a << ' ' << s << '\n';
    return 0;
}
```

**生命周期延长**只发生在用临时对象直接初始化引用时：上面的 `s` 使临时 `std::string` 活到 `s` 的生命周期结束。通过函数返回值绑定引用则不会延长，比如 `const std::string& f() { return "x"; }` 返回的是悬空引用。函数返回局部变量的引用或指针同样是悬空引用；返回的引用若要指向调用方的对象，应通过参数传入。引用数据成员必须在构造函数的初始化列表中绑定，且其生命周期由被引用对象决定。

引用与指针的选用：必须"重新指向"其他对象、需要表示可选（可能为空）时用指针；只是给已有对象起别名、作为输出参数或避免拷贝时用引用。

### 4. 函数重载、默认参数与重载决议

同一作用域内函数名相同而**参数列表不同**（个数或类型不同，函数模板的特化等也在讨论范围内）即构成重载。**返回类型不参与重载决议**，仅返回类型不同不能重载。调用时编译器做重载决议：列出可行函数，比较各参数所需的隐式转换序列，选出最匹配者；若有两个同样好的匹配则报二义性错误。例如 `void f(int); void f(double);` 调用 `f(1)` 选前者，`f('a')` 对 `char` 到 `int` 是整型提升，优于 `char` 到 `double`。指针与 `bool` 的转换也可能制造意外：`f(nullptr)` 在不同重载中可能产生二义性。

默认参数在调用处补齐，只能在声明中指定一次；若调用时参数列表没有正确对应，不能靠"跳过中间参数"来匹配。默认参数与虚函数一起使用时要注意静态类型与动态类型可能选择不同的默认值。

```cpp
#include <iostream>

void greet(const char *name, int times = 1);  // 默认值只在声明处写
void greet(const char *name, int times) {
    for (int i = 0; i < times; ++i) std::cout << "hi " << name << '\n';
}

int main() {
    greet("C++");       // times = 1
    greet("C++", 3);
    return 0;
}
```

重载是编译期确定的静态多态，与后续章节的虚函数动态多态不同：编译器根据**实参的静态类型**选择函数。`nullptr` 的类型是 `std::nullptr_t`，能明确地表示空指针，不会与整型 `0` 混在一起；在重载 `f(int)` 与 `f(int*)` 之间，`f(0)` 会选 `f(int)`，而 `f(nullptr)` 选中 `f(int*)`。

### 5. 参数传递、范围 for 与 `auto&`

按值传递会拷贝实参；按引用传参不拷贝，调用方能看到修改；按 `const` 引用传参既不拷贝也保证不修改，是传递只读大对象（如 `std::string`、`std::vector`）的默认选择。何时按值传递？当函数本来就要保存一份副本，或者参数是便宜复制的标量/迭代器时。

```cpp
#include <iostream>
#include <string>
#include <vector>

void print(const std::vector<int> &v) {     // 只读，不拷贝
    for (int x : v) std::cout << x << ' ';
    std::cout << '\n';
}

void scale(std::vector<int> &v, int k) {    // 需要修改调用方容器
    for (int &x : v) x *= k;
}

int main() {
    std::vector<int> v{1, 2, 3};
    scale(v, 2);
    print(v);                               // 2 4 6
    for (auto &x : v) x += 1;               // 修改元素必须用引用
    print(v);                               // 3 5 7
    return 0;
}
```

范围 for 是 `for (auto it = begin(e); it != end(e); ++it)` 的语法糖。`for (auto x : v)` 中 `x` 是元素的副本，修改它不影响容器；`for (auto &x : v)` 才能修改元素；只读时用 `const auto &x` 避免拷贝。范围 for 在循环开始时就固定了 `begin`/`end`，循环体内若导致容器重新分配（插入了元素）或修改了被遍历的对象，迭代器会失效，是未定义行为。范围 for 同样可用于内置数组，此时 `auto x` 仍只是元素的副本，修改它不影响原数组，需要修改时同样要写 `auto &x`。

### 6. const 与常量正确性

顶层 `const` 修饰对象本身不能修改，底层 `const` 修饰所指向/引用的对象。函数签名中 `const` 引用表示不修改实参，`const` 成员函数表示不修改对象（后续章节还会讨论 `mutable` 与 `const_cast`）。指针的两种 const 与 C 相同：`const int *p` 不可改所指，`int *const p` 不可改指向；引用则始终"不可改绑"，所以 `int &const r` 是无效写法。`const` 变量默认具有内部链接，常量表达式应优先用 `constexpr`。

```cpp
#include <iostream>

int main() {
    int a = 1;
    const int *p = &a;    // 不能通过 p 修改 a
    int *const q = &a;    // q 不能改指向，可改 *q
    *q = 5;
    std::cout << a << ' ' << *p << '\n';  // 5 5
    return 0;
}
```

`const_cast` 只能去掉由指针/引用层的 `const`；对真正的 const 对象写入仍是未定义行为。不要把 `const_cast` 当作绕过接口设计的工具。

## 关键推导与直觉

- **引用为何不能改绑**：引用的语义是"某个对象的另一个名字"，语言规定一旦初始化就与那个对象绑定，因此 `r = y` 是对被引用对象赋值而不是让 `r` 改指 `y`。引用通常在底层用地址实现，但优化后可能没有独立存储，因此不能取引用的地址来代表引用本身，`sizeof(r)` 是被引用类型的大小。
- **生命周期延长为何只对直接绑定有效**：临时对象通常在完整表达式结束时销毁；`const T& r = 临时对象;` 把临时对象的生命周期延长到 `r` 的作用域结束。但作为返回值的引用，`return` 出的临时对象在函数返回时所在的完整表达式结束时就销毁了，绑定关系无法把它的生命传到调用方；因此返回临时对象的引用是悬空引用。这个规则要记住的是：**返回局部对象或临时对象的引用/指针永远不安全**。
- **为什么要区分重载与 C 的名字修饰**：重载要求同一名字下存在多个函数，符号名必须能编码参数类型才能让链接器区分；C 没有重载，链接名就是函数名。`extern "C"` 让 C++ 编译器按 C 的规则生成/引用符号，代价是该函数不能重载。

## 常见误区

- 误区：`int &r = a; int &r = b;` 可以让引用改绑到另一个对象 → 正解：引用必须初始化且不能重新绑定；`r = b` 是给 `a` 赋值。
- 误区：函数返回 `const std::string&` 可以安全地返回字面量或局部对象 → 正解：临时对象/局部对象在函数结束时销毁，返回的引用悬空。
- 误区：`void f(int); void f(double);` 再写一个只有返回类型不同的 `double f(int);` 就能重载 → 正解：返回类型不参与重载，同参数列表不同返回类型是重复声明/定义错误。
- 误区：`for (auto x : v) x *= 2;` 会修改容器元素 → 正解：`x` 是拷贝；要改元素必须写 `auto &x`。
- 误区：`auto& r = vec[0]; vec.push_back(1);` 之后还能用 `r` → 正解：`push_back` 可能重新分配内存使原来的引用/迭代器悬空，再使用是未定义行为。

## 自查问题

1. 写一个交换两个 `int`、再写一个"交换指向"的函数，说明为什么交换指针本身要用 `int *&`。（见本节点习题 1）
2. `const int& r = f();` 与 `const std::string& g() { return "x"; }` 中临时对象的生命周期分别如何？（见本节点习题 2）
3. 给定 `void f(int); void f(double);`，`f('a')`、`f(1.0f)` 各调用哪个？为什么 `f(nullptr)` 可能二义？（见本节点习题 3）
4. `auto x = v[0]` 与 `auto& x = v[0]` 的区别是什么？对 `std::vector<void*>` 或大对象应怎么选？（见本节点习题 4）
5. 证明（说明）为什么"仅返回类型不同"的两个函数不能构成重载，并从名字修饰角度解释。（见本节点习题 5）
