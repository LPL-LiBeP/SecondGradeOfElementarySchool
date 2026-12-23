---
id: lang/cpp-programming/classes-raii
title: 类、构造与 RAII
subject: lang
course: C++ 程序设计
courseSlug: cpp-programming
order: 2
difficulty: 3
prerequisites: [lang/cpp-programming/basics]
related: [lang/cpp-programming/inheritance-polymorphism]
tags: [类, 构造析构, 拷贝控制, RAII, 智能指针]
---

# 类、构造与 RAII

## 定位

类是 C++ 面向对象编程的基本单位：它把数据与操作打包，并用访问控制与构造/析构函数维护**不变量**。本节点最重要的思想是 RAII（资源获取即初始化）：把资源的所有权交给对象，让析构函数在作用域退出（包括异常退出）时自动释放。理解对象的生命周期与拷贝语义，也是后面继承、模板与移动语义的基础。示例按 C++17 标准书写。

## 知识清单

- 类定义、访问控制（`public`/`private`/`protected`）、成员函数与 `this`
- `struct` 与 `class` 的唯一默认差别；构造函数、成员初始化列表、委派构造
- `explicit`、默认构造、`= default` 与 `= delete`
- 构造与析构的调用顺序；成员与基类的构造/析构顺序
- `const` 成员函数与 `mutable`
- 拷贝构造函数与拷贝赋值运算符；三法则
- 浅拷贝的危险：双重释放、悬空指针、多次释放
- 移动构造/移动赋值与五法则（预告后续详述）
- RAII：资源所有权、异常安全、析构与栈展开
- 智能指针：`unique_ptr`、`shared_ptr`、`weak_ptr`
- `std::make_unique`、`std::make_shared`；自定义删除器；所有权传递
- 拷贝消除、返回值优化（RVO/NRVO）的基本认识

## 核心内容

### 1. 类与访问控制：维护不变量的边界

`class` 默认成员私有，`struct` 默认公有，其余完全相同。公有接口（成员函数）对外，数据成员通常放在私有区，由类自己保证任何时刻都满足约束（例如"容量不小于大小"）。`this` 是指向当前对象的指针，在成员函数中隐式可用；`Circle::area` 写全限定名可定义类外成员：

```cpp
#include <cmath>

class Circle {
public:
    explicit Circle(double radius) : r_(radius) {}
    double area() const { return 3.14159265358979323846 * r_ * r_; }
    void grow(double factor) { r_ *= factor; }
private:
    double r_;
};

int main() {
    Circle c(2.0);
    double a = c.area();
    c.grow(2.0);
    return a > 0 ? 0 : 1;
}
```

`area()` 后面的 `const` 表示它不修改对象，因此可在 `const Circle` 对象上调用。构造函数中的 `explicit` 禁止单参数构造函数的隐式转换：没有 `explicit` 时，接受 `Circle` 的函数可被传入 `2.0` 而隐式构造临时对象，这常是意外 bug 的来源；多参数构造函数自 C++11 起在列表初始化下也可被 `explicit` 抑制。一个既有默认构造函数又有单参数构造函数时要注意重载二义性，如 `Circle()` 与 `Circle(double r = 1.0)` 同时存在会让 `Circle c;` 二义。

### 2. 构造函数与成员初始化列表

对象构造分两步：先按基类声明顺序构造基类，再按**成员声明顺序**构造成员；最后执行构造函数体。因此成员初始化列表里写的顺序若与声明顺序不一致，实际仍按声明顺序初始化，可能导致"用未初始化的成员去初始化另一个成员"的 bug。`const` 成员、引用成员、没有默认构造函数的类类型成员**必须**在初始化列表中初始化，不能只靠函数体赋值。内置类型成员若既不在初始化列表也不在类内初始化，会被默认初始化而留下不确定值（`Circle` 的指针成员尤其要小心）。

```cpp
#include <string>
#include <vector>

class Employee {
public:
    Employee(std::string name, int id) : name_(std::move(name)), id_(id) {}
    Employee() : Employee("unknown", 0) {}        // 委派构造 (C++11)
    const std::string &name() const { return name_; }
private:
    std::string name_;    // 先声明、先初始化
    int id_ = 0;
};

int main() {
    Employee e("Ada", 7);
    return e.name().empty() ? 1 : 0;
}
```

构造函数抛出异常时，已构造完成的基类和成员会被自动析构，但该构造函数体中没有完成的部分不会，因此构造函数内不要留下需要手工清理的裸资源。`~ClassName()` 是析构函数：无参数、无返回、在对象生命周期结束时自动调用，必须在其中释放对象拥有的资源；通常不应让异常从析构函数中逃出（标准库的 `std::terminate`）。

### 3. 三法则：拷贝构造、拷贝赋值与析构

编译器生成的拷贝构造函数和拷贝赋值运算符执行**逐成员拷贝**。对不含资源（不直接管理裸指针/句柄）的类，这是正确的；但如果类自己管理 `new` 出来的内存，逐成员拷贝只会复制指针值，两个对象将指向同一块内存——这就是**浅拷贝**，结果是双重释放、释放后使用等问题。这种情况下需要实现深拷贝：

```cpp
#include <algorithm>
#include <cstddef>
#include <utility>

class Buffer {
public:
    explicit Buffer(std::size_t n) : n_(n), data_(new int[n]()) {}
    ~Buffer() { delete[] data_; }
    Buffer(const Buffer &o) : n_(o.n_), data_(new int[o.n_]) {
        std::copy(o.data_, o.data_ + o.n_, data_);
    }
    Buffer &operator=(const Buffer &o) {
        if (this == &o) return *this;              // 自赋值检查
        int *fresh = new int[o.n_];
        std::copy(o.data_, o.data_ + o.n_, fresh);
        delete[] data_;
        data_ = fresh;
        n_ = o.n_;
        return *this;
    }
    std::size_t size() const { return n_; }
private:
    std::size_t n_;
    int *data_;
};
```

赋值运算符要处理三件事：自赋值安全、释放旧资源、构造新资源。更稳健的写法是先完成可能抛出异常的资源分配再修改自身（上面的 `fresh`），或用 copy-and-swap 惯用法：按值接收一份副本、交换内部状态，让值参数的析构完成旧资源的释放——复用了拷贝构造，天然自赋值安全并提供基本异常保证。**三法则**：如果类需要自定义析构函数、拷贝构造函数、拷贝赋值运算符中的任何一个，通常三者都需要。C++11 后加入移动构造与移动赋值称为**五法则**；只写析构或拷贝控制会抑制某些移动操作的隐式生成，这是后面要展开的细节。

拷贝是按元素逐个进行的，若成员本身是管理资源的类（如 `std::string`），它的拷贝构造函数已经做了深拷贝，编译器生成的逐成员拷贝就是正确的——这就是 RAII 可组合的好处。

### 4. RAII：让所有权成为对象的属性

RAII 的做法是把资源（堆内存、文件、锁、套接字）的获取放在构造函数中，释放放在析构函数中。对象离开作用域时析构函数一定被调用（正常返回或异常栈展开都如此），因此资源不会泄漏。这正是 `std::vector`、`std::string`、`std::unique_ptr`、`std::lock_guard` 的设计基础。

```cpp
#include <cstdio>
#include <stdexcept>

class File {
public:
    explicit File(const char *path) : f_(std::fopen(path, "r")) {
        if (f_ == nullptr) throw std::runtime_error("open failed");
    }
    ~File() { if (f_ != nullptr) std::fclose(f_); }
    File(const File &) = delete;             // 文件流不应被拷贝
    File &operator=(const File &) = delete;
    std::FILE *get() const { return f_; }
private:
    std::FILE *f_;
};
```

`= delete` 明确禁用拷贝。标准库的 `std::ifstream` 已是 RAII 封装，通常不必自己写。注意：如果对象在堆上被 `new` 出来而忘了 `delete`，析构不会执行，所以 RAII 需要对象本身具有自动/智能指针管理的生命周期。另外，在构造已成功之后、需要另外获取一个资源失败时，要保证已获得的资源能被自动释放——用已构造的对象成员去管理它，或把多个资源分别封装成 RAII 对象。

### 5. 智能指针：不用裸 `new` 的理由

`std::unique_ptr<T>` 独占所有权、不可拷贝只能移动，析构时 `delete` 所管理的对象；`std::make_unique<T>(args...)` 一步构造并返回，异常安全且无需写 `new`。用 `unique_ptr` 管理动态数组要写 `std::unique_ptr<int[]> a(new int[5]);` 或直接用 `std::vector`。`std::shared_ptr<T>` 用引用计数共享所有权，最后一份销毁时释放对象；`std::make_shared<T>` 把控制块与对象合并分配，通常更高效。`std::weak_ptr` 观察但不增加计数，用 `lock()` 得到临时 `shared_ptr`，用于打破循环引用、缓存等场景。

```cpp
#include <iostream>
#include <memory>
#include <vector>

struct Node {
    Node(int v) : value(v) {}
    ~Node() { std::cout << "dtor " << value << '\n'; }
    int value;
};

int main() {
    std::unique_ptr<Node> p = std::make_unique<Node>(1);
    auto q = std::move(p);              // 转移所有权，p 变为空
    std::vector<std::unique_ptr<Node>> v;
    v.push_back(std::move(q));          // vector 中只能存 move-only 对象
    std::shared_ptr<Node> s1 = std::make_shared<Node>(2);
    std::shared_ptr<Node> s2 = s1;      // 引用计数为 2
    std::cout << s1.use_count() << '\n';
    return 0;
}
```

输出中节点 2 的析构出现在 `s1`/`s2` 都离开作用域之后，节点 1 在 `v` 析构时。返回 `unique_ptr` 的函数无需 `new` 给调用者，所有权语义体现在类型里。`shared_ptr` 的计数更新是原子的，但对象本身访问并不因此线程安全；循环引用（`a` 持有 `b` 的 `shared_ptr`，`b` 持有 `a` 的 `shared_ptr`）会让计数永远非零造成泄漏，应把其中一条边换成 `weak_ptr`。不要用两个独立的 `shared_ptr` 接管同一个裸指针，那会建立两套控制块并导致双重释放。`get()` 得到的裸指针只是观察，不拥有资源。

### 6. 数值初始化与拷贝消除

`std::vector<int> v(10);` 有 10 个值初始化为 0 的元素，而 `std::vector<int> v(10, 1);` 才是 10 个 1；`std::vector<int> v{10};` 是含一个元素 10 的列表初始化。这三种写法不同，是构造函数重载与列表初始化优先规则的结果。返回局部对象时 `return T(args...);` 或 `T x(...); return x;` 在满足条件时可享受拷贝消除（C++17 中某些情况是强制的），比先声明再返回更自然。写 `return std::move(x);` 反而可能阻止 NRVO，不是优化技巧。

## 关键推导与直觉

- **浅拷贝为什么会双重释放**：两个对象持有同一个 `data_` 指针，作用域结束时两个析构函数各自 `delete[] data_`，同一块内存被释放两次，属于未定义行为。深拷贝让每个对象各自持有一份副本，所有权一一对应。更现代的选择是不直接管理裸指针，而用 `std::vector`/`std::unique_ptr` 作为成员，让编译器生成的拷贝/移动语义自动正确。
- **为什么析构顺序与构造顺序相反**：构造函数先构造基类、再按成员声明顺序构造成员、最后执行自己的函数体；析构则逆序：先执行自己的析构函数体、再按成员声明的逆序析构成员、最后基类。这样，构造函数体执行时所有成员都已就绪；析构函数体执行时所有成员仍然可用，便于在其中使用它们来释放资源。反过来就可能在成员已销毁后访问它。
- **`shared_ptr` 循环引用为什么泄漏**：引用计数只在 `shared_ptr` 析构时减一，而环形结构里每个对象由另一个对象持有，外部不再持有时计数也无法归零，没有任何强引用被释放，析构不会启动；计数永远不会到零。`weak_ptr` 只观察不计数，把回边改成 `weak_ptr` 后，外部强引用释放时即可销毁环。

## 常见误区

- 误区：写析构函数释放 `data_` 后，默认的拷贝构造函数就够用了 → 正解：默认拷贝只复制指针，导致浅拷贝；三法则要求同时提供拷贝构造和拷贝赋值。
- 误区：`Buffer b = a;` 和 `b = a;` 都调用拷贝赋值 → 正解：前者用拷贝构造函数初始化新对象，后者调用已有的 `operator=`；两者必须都能正确处理资源。
- 误区：`std::shared_ptr` 线程安全，可以不加锁地读写它管理的对象 → 正解：仅控制块的引用计数操作是线程安全的，被管理对象的访问需要用户同步。
- 误区：用 `std::unique_ptr` 的函数可以把实参拷贝进去就能保留所有权 → 正解：`unique_ptr` 只能移动，传参需 `std::move`，转移后原指针为空。
- 误区：析构函数可以随意抛出异常 → 正解：栈展开期间如果析构函数抛出第二个异常，程序会终止；析构应尽量不抛出，并在内部处理错误。

## 自查问题

1. `Buffer b2 = b1;` 与 `b2 = b1;` 分别调用哪个特殊成员函数？只实现析构会有什么后果？（见本节点习题 1）
2. 成员初始化列表的初始化顺序由什么决定？为什么它必须与声明顺序一致？（见本节点习题 2）
3. 为什么 `std::shared_ptr` 循环引用会泄漏？如何用 `weak_ptr` 打破？（见本节点习题 3）
4. 为 `Buffer` 写出自赋值安全的拷贝赋值，或说明 copy-and-swap 如何保证异常安全。（见本节点习题 4）
5. 解释 RAII 为什么能在异常栈展开时释放资源，以及 `new` 出来却在别处 `delete` 的资源为何不在此列。（见本节点习题 5）
