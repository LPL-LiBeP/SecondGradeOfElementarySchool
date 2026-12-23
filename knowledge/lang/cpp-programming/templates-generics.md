---
id: lang/cpp-programming/templates-generics
title: 模板与泛型编程
subject: lang
course: C++ 程序设计
courseSlug: cpp-programming
order: 4
difficulty: 4
prerequisites: [lang/cpp-programming/inheritance-polymorphism]
related: [lang/cpp-programming/stl-algorithms, lang/programming-language-principles/types-type-reasoning]
tags: [函数模板, 类模板, 模板特化, SFINAE, 概念]
---

# 模板与泛型编程

## 定位

上一章的虚函数是在运行时决定调用哪个实现；模板则让编译器在**编译期**根据类型生成代码，可同时服务 `int`、`double`、用户自定义类等任意满足接口要求的类型。STL 完全建立在模板上。本节点讲清模板参数、实例化、偏特化、可变参数与类型特征/SFINAE 的基本用法，以及模板必须放在头文件中的原因。示例按 C++17 标准书写，涉及 C++20 概念处单独标注。

## 知识清单

- 函数模板与类模板；模板参数推导；显式指定模板实参
- 模板实例化、隐式/显式实例化与"模板定义须可见"
- 非类型模板参数与 `constexpr` 实参
- 类模板的全特化、偏特化；函数模板的重载优于特化
- 成员函数模板；依赖名与 `typename`/`template` 消歧
- 可变参数模板、sizeof...(Args)、折叠表达式（C++17）
- `if constexpr` 与编译期分支
- 类型特征 `<type_traits>`、`enable_if`、SFINAE
- 编译器对实参类型的替换与推导失败（SFINAE）
- C++20 概念（concepts）与约束（作为预览）
- 泛型 lambda（C++14）与 `auto` 推导
- 模板的代价：实例化、代码膨胀、编译时间

## 核心内容

### 1. 函数模板与推导

函数模板是"一族函数的蓝图"，`template <typename T>` 声明至少一个模板参数。调用时编译器根据实参推导 `T`（数组实参退化为指针，`const` 等顶层限定通常被忽略），然后用具体类型实例化出一份函数。推导要求同一模板参数在所有实参位置得到一致的类型，否则失败：`max(1, 2.0)` 中 `T` 既被推成 `int` 又被推成 `double`，无法推导；可显式写 `max<double>(1, 2.0)` 让第一个实参发生转换。

```cpp
#include <iostream>

template <typename T>
T maximum(T a, T b) {
    return a < b ? b : a;
}

int main() {
    std::cout << maximum(3, 7) << ' ' << maximum(2.5, 1.5) << '\n';
    std::cout << maximum<double>(1, 2.5) << '\n';   // 显式指定 T，1 转为 double
    return 0;
}
```

若只写 `T` 是值传递，实参会被拷贝（可能丢失引用/const）；需要保留它们时写 `const T &` 或使用转发引用 `T &&`。模板的完整定义必须让调用的翻译单元可见：通常把函数模板和类模板的成员模板定义放在头文件中；把模板定义放进 `.cpp` 再依赖其他文件调用却没有显式实例化，会得到链接错误。编译器只实例化实际用到的成员函数：类模板的某个成员如果只在运行时条件分支中调用，不会被实例化，即使它对该模板实参并不合法——这是模板代码区别于解释型泛型的一个特点。用 `static_assert` 可以给出更可读的编译期报错。

### 2. 类模板、非类型参数与成员模板

类模板的实例是一个具体类：`std::vector<int>`、`std::vector<std::string>` 是毫不相干的两个类型。非类型模板参数可以接受编译期整型常量、指针等，如 `std::array<int, 5>` 的长度 5。类模板中的成员函数默认只在被使用时实例化；定义在类外的成员模板要写两行 `template` 头，并用 `ClassName<T>::` 作用域：

```cpp
#include <cstddef>
#include <iostream>

template <typename T, std::size_t N>
class Stack {
public:
    void push(const T &x) { data_[top_++] = x; }
    T pop() { return data_[--top_]; }
    bool empty() const { return top_ == 0; }
private:
    T data_[N]{};
    std::size_t top_ = 0;
};

int main() {
    Stack<int, 4> s;
    s.push(1);
    s.push(2);
    std::cout << s.pop() << '\n';   // 2
    return 0;
}
```

模板参数 N 必须是编译期常量表达式；用变量作为 N 需要它是 `constexpr`。类模板可以偏特化（只特化部分参数或对参数施加约束，如 `std::vector<bool>` 的位压缩特化），这是与函数模板的重要区别；函数模板不能偏特化，需用重载。模板参数还可接受模板本身作为参数（template template parameter），用于容器适配器等。

### 3. 特化与重载的选择

**全特化**为某一组具体模板实参提供单独实现：`template <> struct Trait<int> { ... };`。对函数模板，更推荐写一个普通重载而不是全特化：重载参与重载决议，而特化不参与；非模板重载 `const char *maximum(const char *a, const char *b)` 会优先于模板实例。类模板的全特化与偏特化只能写在命名空间作用域，且必须在使用之前声明。特化是类型分层的工具，`std::hash<T>`、`std::numeric_limits<T>`、`std::vector<bool>` 都是例子。

依赖名的规则容易被忽略：在模板定义中，若名字依赖模板参数，编译器在解析时不假定它是类型，必须写 `typename T::value_type` 才能把 `value_type` 当作类型；通过依赖对象调用成员模板要写 `.template foo<U>()`。遗漏 `typename` 是模板报错里最常见的噪音来源之一。

### 4. 可变参数模板与折叠表达式

C++11 的可变参数模板用 `template <typename... Ts>` 表示任意多个类型，`sizeof...(Ts)` 得到个数。C++17 的折叠表达式让展开变得简洁：`(args + ...)` 依次求和，`(std::cout << ... << args)` 依次输出。参数包也可以被 `std::forward` 完美转发给其他函数，这就是 `std::make_unique`、`emplace_back` 等工厂函数的基础。

```cpp
#include <iostream>
#include <string>

template <typename... Ts>
auto sum(Ts... args) { return (args + ... + 0); }   // 初值 0 允许空包

template <typename... Ts>
void print_lines(const Ts &...args) {
    (std::cout << ... << args) << '\n';
}

int main() {
    std::cout << sum(1, 2, 3, 4) << '\n';            // 10
    print_lines(std::string("a"), '=', 42);          // a=42
    return 0;
}
```

空参数包时 `(args + ...)` 会因无运算符而无法编译，提供初值的二元折叠 `(... + 0)` 或一元折叠 `(args + ... + 0)` 给出合法结果。递归参数包展开在 C++11 时代用"处理第一个 + 递归剩余"实现，现在多数场景可用折叠或 `if constexpr` 写得更直接。

**`if constexpr`** 在编译期选择分支，被丢弃的分支在模板实例化时不会做完整语义检查，因此可依据类型特征选择不同代码路径：

```cpp
#include <type_traits>

template <typename T>
const char *kind() {
    if constexpr (std::is_pointer_v<T>) return "pointer";
    else if constexpr (std::is_integral_v<T>) return "integer";
    else return "other";
}
```

### 5. SFINAE 与 `enable_if`

模板实例化时，如果模板实参替换到函数签名中失败（例如 `T::value_type` 不存在），C++ 规定这种失败只让该候选被移出重载集，而不是硬错误——这就是 SFINAE（Substitution Failure Is Not An Error）。`std::enable_if<Cond, T>` 只有在 Cond 为真时才有 `type` 成员；把它放到返回类型或模板参数的默认值里，就能让函数仅对满足条件的类型"存在"：

```cpp
#include <type_traits>

template <typename T,
          typename std::enable_if<std::is_integral<T>::value, int>::type = 0>
T gcd(T a, T b) {
    while (b != 0) { T t = a % b; a = b; b = t; }
    return a < 0 ? -a : a;
}

int main() { return gcd(12, 18) == 6 ? 0 : 1; }
```

C++17 中也可写 `std::enable_if_t<std::is_integral_v<T>, int> = 0`。SFINAE 用于约束重载候选，但错误信息冗长；C++20 的**概念**（`template <std::integral T> T gcd(T a, T b)`）以 `requires` 子句表达约束，成为更可读的现代写法——使用它需 C++20，本课程代码块统一按 C++17 编写，概念仅作概念性了解。概念不改变"模板在编译期生成代码"的本质，只是把 SFINAE 从实现技巧变成语言特性。

### 6. 泛型 lambda 与编译期计算

泛型 lambda 的 `[](auto x) { return x + 1; }` 等价于一个带模板 `operator()` 的闭包类型，调用时按实参实例化。返回类型通常自动推导，需要显式时写 `-> 类型`。编译期计算还可以用 `constexpr` 函数，C++14 起允许局部变量与循环；C++17 的 `if constexpr` 与 `constexpr` 函数、`std::array` 配合能在编译期完成一部分工作。

模板带来零运行时开销的抽象（比较/交换/容器算法都在调用点内联），代价是编译时间与代码体积：每个实例化类型生成一份代码，调试与错误信息更复杂。同一模板的多次实例化能否共享代码由编译器决定；二进制体积敏感时应把与模板参数无关的实现抽到非模板基类或非模板函数中，减少重复生成。

## 关键推导与直觉

- **为什么模板定义要放在头文件**：模板本身不是可执行代码，编译器在看到调用点时需要用实参类型生成具体实例。若定义在另一个 `.cpp` 中，那个翻译单元不会知道这里的实参类型组合，链接器找不到相应实例。头文件中的定义在每个翻译单元都被看到，由各编译单元按需实例化，链接器再把相同的实例合并。这解释了模板与普通函数的组织方式差异。
- **为什么推导失败不是硬错误（SFINAE）**：重载决议需要从候选中挑选最匹配的函数，如果某个候选的模板替换失败就直接令程序无法编译，就无法用模板表达"仅当具备某接口时才是候选"。SFINAE 规定签名替换失败只是移除该候选，于是 `enable_if` 这类约束能够生效。注意：替换成功后函数体内部才出现的错误不是替换失败，不受 SFINAE 保护。
- **折叠表达式为什么能展开**：参数包不是运行时数组，而是在编译期展开成逗号分隔的表达式序列；`(args + ...)` 被展开成 `a1 + a2 + ... + an`，按二元运算符左折叠求值。这保持了零运行时开销，且结果类型由运算符表达式推导。

## 常见误区

- 误区：`template <typename T> T max(T a, T b)` 可以用 `max(1, 2.0)` 自动选择 `double` → 正解：同一 T 推导出 `int` 和 `double` 冲突；须显式 `max<double>(1, 2.0)` 或写两个模板参数。
- 误区：把类模板的成员函数定义写在 `.cpp` 里，其他文件也能正常使用 → 正解：除非在该 `.cpp` 内显式实例化需要的类型，否则其他翻译单元调用时链接器找不到实例；模板定义一般放头文件。
- 误区：函数模板全特化可以像普通重载一样参与重载决议 → 正解：函数模板特化不参与重载决议；优先写普通重载。类模板的偏特化则常用于类型分派。
- 误区：`if constexpr` 中未选中的分支和普通 `if` 一样仍会被完整检查 → 正解：取决于模板参数的被丢弃分支在实例化时不会被实例化，因此可用于让仅对某些类型合法的代码参与；但语法错误的分支仍可能导致解析错误。
- 误区：SFINAE 能捕获函数体内的一切错误 → 正解：SFINAE 只覆盖模板实参代入签名（返回类型、参数等）时的失败；函数体中的错误是硬编译错误。

## 自查问题

1. `maximum(1, 2.0)` 为什么推导失败？显式指定 `T` 后实参如何转换？（见本节点习题 1）
2. 为什么模板定义通常必须写在头文件？在什么情况下可以放在 `.cpp`？显式实例化起什么作用？（见本节点习题 2）
3. 可变参数模板的 `sizeof...(args)` 何时求值？折叠表达式为空包时为什么需要初值？（见本节点习题 3）
4. 写一个 `enable_if` 约束只接受整型 `T` 的 `gcd`，并说明 SFINAE 何时生效、何时会变成硬错误。（见本节点习题 4）
5. 模板实例化与虚函数动态分派分别把"泛型选择"放在什么阶段？比较两者在代码体积、编译时间与可扩展性上的权衡。（见本节点习题 5）
