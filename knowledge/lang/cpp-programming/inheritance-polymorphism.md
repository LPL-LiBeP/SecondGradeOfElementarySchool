---
id: lang/cpp-programming/inheritance-polymorphism
title: 继承、多态与接口
subject: lang
course: C++ 程序设计
courseSlug: cpp-programming
order: 3
difficulty: 3
prerequisites: [lang/cpp-programming/classes-raii]
related: [lang/cpp-programming/templates-generics]
tags: [继承, 虚函数, 动态绑定, 抽象类, 对象模型]
---

# 继承、多态与接口

## 定位

继承表达"是一种（is-a）"的关系，多态让同一段调用代码在运行时根据对象的实际类型执行不同实现。本节点回答三个问题：规范地建立继承层次；正确使用虚函数并通过基类指针调用；理解动态绑定、虚析构、对象切片等底层机制与陷阱。C++ 还有以模板和 `std::variant` 为代表的静态多态，学完模板后可作对比。示例按 C++17 标准书写。

## 知识清单

- 公有/私有/受保护继承；is-a 与实现复用的区别
- 基类子对象的构造与析构顺序；初始化列表指定基类构造
- 名字隐藏与 `using` 声明恢复重载
- 虚函数、`override`、`final`；动态绑定与虚函数表
- 构造函数/析构函数中调用虚函数的行为
- 虚析构函数与通过基类指针 `delete`
- 纯虚函数、抽象基类、接口类
- 对象切片（slicing）
- 多重继承与虚继承；菱形继承问题
- `dynamic_cast`、`typeid` 与 RTTI 的基本使用与代价
- 多态与静态多态（模板/`variant`）的取舍

## 核心内容

### 1. 继承基础：is-a 与访问控制

`class Derived : public Base` 表示公有继承，Derived 的对象包含一个 Base 子对象，可用在需要 Base 的任何地方（is-a）。应优先使用公有继承；私有继承表达"用基类实现"，不是 is-a，不应把 Derived 传给操作 Base 的多态接口。`protected` 成员对派生类可见、对外部不可见。无论以何种方式继承，Derived 的构造函数都负责构造 Base 子对象：不显式指定时调用 Base 的默认构造函数，没有默认构造就必须在初始化列表中指定。

```cpp
#include <iostream>

struct Shape {
    virtual ~Shape() = default;
    virtual double area() const { return 0.0; }
    void describe() const { std::cout << "area=" << area() << '\n'; }
};

struct Rectangle : Shape {
    Rectangle(double w, double h) : w_(w), h_(h) {}
    double area() const override { return w_ * h_; }
private:
    double w_, h_;
};

int main() {
    Rectangle r(3.0, 4.0);
    r.describe();          // area=12
    Shape &s = r;
    std::cout << s.area() << '\n';  // 12，动态绑定到 Rectangle::area
    return 0;
}
```

派生类的 `area()` 与基类的签名一致（包括尾部的 `const`），`override` 让编译器检查它确实覆盖了基类虚函数；漏写 `const` 会变成一个新函数（隐藏基类版本），`override` 会在此处报错。`final` 表示该虚函数不能再被覆盖或该类不能再被继承。基类写 `virtual` 而派生类写不写都保持虚函数；但建议派生类始终写 `override`，仅作为检查。

### 2. 虚函数与动态绑定：vptr/vtable 模型

对有虚函数的类，编译器通常给每个对象加一个隐藏指针（vptr）指向该类的虚函数表（vtable）；表里保存各虚函数的最终覆盖者地址。调用 `base_ptr->f()` 时，编译器生成"通过对象的 vptr 找到 vtable，再取第 $k$ 个槽位"，因此运行时分派到对象的**动态类型**对应的函数。这个模型是实现细节，但能解释许多现象。

**动态绑定需要满足条件**：通过基类的指针或引用调用虚函数；函数在基类中声明为虚；覆盖者签名兼容（参数类型、`const` 限定一致，返回类型允许协变：返回派生类的指针/引用）。直接通过对象调用 `d.f()` 时，编译器知道对象的静态类型，通常直接绑定到 `Derived::f`（优化）。

`final` 还允许编译器在能证明类型时去虚化。相比非虚函数/模板，虚调用的代价主要是无法内联以及可能的间接跳转；只有需要运行时多态时才使用它，不必让每个成员函数都虚。

**为什么基类析构函数必须虚**：通过 `Base *p = new Derived; delete p;` 删除对象时，若 `~Base` 不是虚函数，调用的是 `Base::~Base`，只有基类子对象被销毁，派生类部分未析构——这是未定义行为。把析构函数声明为 `virtual` 后，`delete p` 会经由虚调用正确执行 `Derived::~Derived`，再由它析构 `Base` 子对象。只要类可能被作为多态基类使用（即可能通过基类指针删除），就应把析构函数设为虚。不可继承的类（`final`）或从不以多态方式删除的类不需要虚析构，以免给每个对象增加 vptr 开销。

### 3. 名字隐藏与重载

派生类中的同名函数会**隐藏**基类中所有同名函数（不论参数列表），即使基类版本是虚函数也一样。若派生类想重载/补充基类的同名函数，需要写 `using Base::f;` 把基类的名字引入派生作用域：

```cpp
#include <iostream>

struct Base {
    virtual ~Base() = default;
    virtual void f(int) { std::cout << "Base::f(int)\n"; }
    void g() { std::cout << "Base::g\n"; }
};
struct Derived : Base {
    using Base::f;                 // 引入 Base::f(int)
    void f(double) { std::cout << "Derived::f(double)\n"; }
    void g() { std::cout << "Derived::g\n"; }
    void callG() { Base::g(); }    // 显式调用基类版本
};

int main() {
    Derived d;
    d.f(1);        // 有 using：Base::f(int)；没有 using 时选 Derived::f(double)（1 转为 double）
    d.f(1.0);      // Derived::f(double)
    d.g();         // Derived::g，名字隐藏与覆盖无关
    return 0;
}
```

`using Base::f;` 不会把虚函数"变回"非虚，也不影响已经发生的覆盖关系。`override` 与 `using` 是不同问题：`override` 检查签名是否匹配基类虚函数，`using` 解决名字隐藏。**默认参数是静态绑定**的：通过基类指针调用虚函数时，实际函数由动态类型决定，但默认实参取自基类声明的版本。

### 4. 构造/析构期间的虚调用与对象切片

构造函数和析构函数执行期间，对象的**动态类型**分别是当前正在构造/析构的类：在 `Base` 的构造函数中调用虚函数，分派到 `Base::f` 而非派生类的覆盖者，因为此时派生类部分尚未构造（析构时已销毁）。因此不要在构造/析构中调用需要依赖派生类状态的虚函数；需要"构造后的初始化"可考虑两阶段初始化或工厂函数。

**对象切片**发生在按值传递或赋值派生类对象给基类对象时：`void print(Shape s); print(rect);` 中只拷贝了 `Shape` 子对象，`Rectangle` 的数据与覆盖丢失，`s` 的动态类型就是 `Shape`。基类中有纯虚函数时这种代码甚至无法编译（基类不可实例化）。要保留多态必须传指针或引用（通常 `const Shape &`）；容器若要存放多态对象，应存 `std::unique_ptr<Shape>` 等指针包装。

```cpp
#include <iostream>
#include <vector>
#include <memory>

struct Animal {
    virtual ~Animal() = default;
    virtual void speak() const { std::cout << "...\n"; }
};
struct Dog : Animal {
    void speak() const override { std::cout << "woof\n"; }
};
int main() {
    Dog d;
    Animal a = d;             // 切片：a 是 Animal，丢失 Dog 部分
    a.speak();                // ...
    std::vector<std::unique_ptr<Animal>> zoo;
    zoo.push_back(std::make_unique<Dog>());
    zoo[0]->speak();          // woof
    return 0;
}
```

### 5. 抽象类、接口与 RTTI

含至少一个**纯虚函数**（`virtual void f() = 0;`）的类是抽象类，不能实例化，只能作为基类；派生类若未实现全部纯虚函数仍然是抽象的。仅含纯虚函数和虚析构（可 `= default`）的抽象类充当"接口"。纯虚函数可以有定义，但派生类必须覆盖，且调用要写全限定名。C++ 没有单独的 `interface` 关键字，用抽象基类约定。

`dynamic_cast<Derived *>(base_ptr)` 在运行时检查向下转换是否合法：成功返回指针，失败返回 `nullptr`（对引用失败则抛 `std::bad_cast`）。它要求基类至少有一个虚函数（即多态类型），并且需要 RTTI；根据 RTTI 做类型分支往往意味着类层次设计需要改进，优先考虑再补一个虚函数。`dynamic_cast` 的开销是不可忽略的，不应放在热路径的每次迭代里。

多重继承中派生类可以继承多个基类，但若两个基类来自同一个公共基类，非虚继承会产生两份基类子对象，导致访问歧义；`virtual` 继承让最派生类共享一份虚基类子对象。菱形继承的构造最派生类直接负责虚基类初始化。工程上多重继承多用于"一个主基类 + 若干接口"的组合，接口不含数据。

### 6. 多态的替代方案

若一组类型在编译期已知，用模板（CRTP、Concepts）或 `std::variant` + `std::visit` 常常更快、更易内联，且不需要堆分配。虚函数适合运行时才知道具体类型、需要开放扩展（插件、不同后端）、对象大小/身份需要稳定的场景。`std::variant` 在类型集合固定时避免了虚调用，但访问时通常用 `std::visit`；对异构类型集合需要统一的 `std::vector<Animal>` 时，虚函数与 `unique_ptr` 是经典方案。

## 关键推导与直觉

- **虚函数调用如何找到正确的实现**：对象内部隐藏的 vptr 指向其动态类型的 vtable；调用表达式在编译期固定了"第几个虚函数槽位"，运行期读取 vptr 和槽位得到函数地址。派生类覆盖某虚函数时会替换表里对应槽位，所以同一个 `base->f()` 调用点可以执行不同代码，这就是动态分派。非虚函数的调用由编译器按静态类型直接解析，不查表，因此无此效果。
- **为什么构造/析构中虚调用只到当前层**：构造顺序是 Base → Derived，在 Base 的构造函数运行时，派生类成员还没构造，vptr 只能指向 Base（或当前构造层）的 vtable；否则就会调用一个依赖未初始化成员的覆盖函数。析构逆序同样如此。这条规则从生命周期可推导出来，也是"构造多态对象不能依赖虚分派"的原因。
- **为什么虚析构能正确清理派生部分**：删除表达式的行为由被调用析构函数的动态分派决定；`virtual ~Base()` 让 `delete p` 进入派生类的析构链（派生析构最后自动调用基类析构），释放的地址也是正确的 `Derived` 对象地址。若基类析构非虚，就只运行 `Base::~Base`，且对含派生资源部分的对象释放行为是未定义的。

## 常见误区

- 误区：派生类写了同名同参数函数就自动覆盖基类虚函数，无论是否有 `const` → 正解：签名不一致就只是隐藏/重载的同名函数；用 `override` 让编译器在编译期发现。
- 误区：基类析构函数不需要虚，只要编译器会调用派生类的析构 → 正解：通过基类指针 `delete` 时是否调用派生析构由基类析构是否虚决定；非虚时是未定义行为。
- 误区：`Shape s = rect;` 后 `s.area()` 仍执行 `Rectangle::area` → 正解：这是对象切片，`s` 是 `Shape` 对象，没有 Derived 部分；多态需指针/引用。
- 误区：在基类构造函数里调用虚函数会根据派生类类型分派 → 正解：构造/析构期间动态类型是当前构造/析构的类，分派到该类的版本。
- 误区：虚函数的默认参数也会按动态类型选择 → 正解：默认实参在编译期按静态类型确定，而实际调用的函数体按动态类决定，混用同一对默认参数容易不一致。

## 自查问题

1. 为什么通过 `Base *p = new Derived; delete p;` 删除对象时基类析构函数必须为虚？用对象布局说明。（见本节点习题 1）
2. 什么情况下动态绑定不发生？对象切片后调用虚函数会怎样？（见本节点习题 2）
3. 构造 `Rectangle` 时基类与成员的构造、析构各按什么顺序？在基类构造中调用虚函数会到哪一层？（见本节点习题 3）
4. 基类 `Base::f(int)` 与派生类 `Derived::f(double)` 共存时，`d.f(1)` 调用哪个函数？为什么它不是对 `Base::f(int)` 的覆盖？加上 `using Base::f;` 后结果如何变化？（见本节点习题 4）
5. 既然虚函数实现了多态，为什么还需要 `std::variant`/模板？说明动态多态的代价。（见本节点习题 5）
