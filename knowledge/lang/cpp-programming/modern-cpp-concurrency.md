---
id: lang/cpp-programming/modern-cpp-concurrency
title: 现代 C++ 与并发基础
subject: lang
course: C++ 程序设计
courseSlug: cpp-programming
order: 6
difficulty: 4
prerequisites: [lang/cpp-programming/stl-algorithms]
related: [cs/operating-systems/processes]
tags: [移动语义, 右值引用, 异常安全, 线程, future]
---

# 现代 C++ 与并发基础

## 定位

C++11 之后，"现代 C++"的三大支柱是移动语义、异常安全与基于标准库的并发。本节点先讲清右值引用与 `std::move` 的真实含义，把它与 RAII、异常安全联系起来；再介绍 `std::thread`、互斥量、条件变量与 `std::future`，建立"共享可变状态必须同步"的底线。并发程序的正确性远比语法难度大，本节点只要求掌握标准库的正确用法与常见陷阱，不涉及内存序的细节推导。示例按 C++17 标准书写。

## 知识清单

- 值类别：左值、纯右值、将亡值；右值引用的绑定规则
- 移动构造函数与移动赋值运算符；三/五法则；`noexcept` 的作用
- `std::move` 只是类型转换；移动后对象处于有效但未指定状态
- 转发引用与 `std::forward`、完美转发
- 拷贝消除与返回值优化
- 异常机制：`throw`/`try`/`catch`、异常类层次、按引用捕获、重抛
- RAII 与栈展开、异常安全保证（基本/强/不抛出）
- `noexcept`、`std::exception`、自定义异常类
- `std::thread` 的创建、`join`/`detach`、`joinable`
- 数据竞争与未定义行为；`std::mutex`、`lock_guard`、`unique_lock`、`scoped_lock`
- 条件变量与谓词等待
- `std::atomic` 与内存序概念（默认顺序一致）
- `std::async`、`std::future`、`std::promise`

## 核心内容

### 1. 右值引用与移动语义

值（value）分为左值（有身份、可取地址、能隐式取引用）与右值。右值可进一步分为纯右值（临时对象、字面量）与将亡值（被 `std::move` 转换的对象、函数返回的右值引用）。右值引用写作 `T&&`，只能绑定到右值（`int&& r = 42;`、`int&& r = std::move(x);`），用来标识"这个对象即将消亡，其资源可以被接管"。注意：有名字的右值引用变量本身是左值，`r` 在表达式里是左值，只是它的类型是右值引用；转发引用 `T&&` 在模板参数推导时可能折叠成左值引用，需要 `std::forward` 保持实参的值类别。

移动构造与移动赋值从源对象**窃取**资源，而不是分配一份副本，然后把源对象置为有效但未指定的状态（通常把指针置空、大小清零），以便它之后能被安全析构。对持有大缓冲区的类，移动把 $O(n)$ 拷贝降为 $O(1)$ 指针转移：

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
        if (this != &o) {
            Buffer tmp(o);              // copy-and-swap：复用拷贝构造
            swap(tmp);
        }
        return *this;
    }
    Buffer(Buffer &&o) noexcept : n_(o.n_), data_(o.data_) {
        o.n_ = 0;
        o.data_ = nullptr;
    }
    Buffer &operator=(Buffer &&o) noexcept {
        if (this != &o) {
            delete[] data_;
            n_ = o.n_;
            data_ = o.data_;
            o.n_ = 0;
            o.data_ = nullptr;
        }
        return *this;
    }
    void swap(Buffer &o) noexcept {
        std::swap(n_, o.n_);
        std::swap(data_, o.data_);
    }
    std::size_t size() const { return n_; }
private:
    std::size_t n_ = 0;
    int *data_ = nullptr;
};
```

`std::move(x)` 本身**不移动任何数据**，它只是把 `x` 强制转换为右值引用（相当于 `static_cast<T&&>(x)`），从而让重载决议选中移动构造/移动赋值。若类没有移动操作而只有拷贝操作，`std::move` 后仍会调用拷贝构造——只是把一只左值当右值用。`std::move` 之后原对象仍存在并可析构、可重新赋值，但它的值未指定，不应再读取。对函数返回的局部变量写 `return std::move(local);` 通常有害，因为它阻止拷贝消除；直接 `return local;` 即可。

**`noexcept` 的重要性**：`std::vector` 扩容时要把旧元素搬到新存储；如果移动构造函数不是 `noexcept` 而拷贝构造是，为保证异常安全，标准库会用拷贝而不是移动（`std::move_if_noexcept`）。所以移动操作应尽可能声明为 `noexcept`，否则容器重分配会悄悄退化为深拷贝。移动操作应满足"不抛异常"这一语义：只做指针交换与赋值，不分配资源。

### 2. 转发引用与完美转发

在模板参数推导的语境中，`T&&` 是**转发引用**；若 `T` 被推导为左值引用类型，引用折叠规则使 `T&&` 坍缩为左值引用（`& &&` → `&`，`&& &&` → `&&`）。`std::forward<T>(x)` 根据 `T` 是否被推导为左值引用，有条件地把 `x` 转回左值或右值，从而把调用者的值类别原样传给下层函数。这就是"完美转发"：

```cpp
#include <iostream>
#include <utility>

void sink(int &) { std::cout << "lvalue\n"; }
void sink(int &&) { std::cout << "rvalue\n"; }

template <typename T>
void relay(T &&x) { sink(std::forward<T>(x)); }

int main() {
    int a = 1;
    relay(a);          // lvalue
    relay(std::move(a)); // rvalue
    return 0;
}
```

模板类型 `T` 永远不写 `std::forward<int>(a)` 这种显式实参，应写 `std::forward<T>(x)` 以保持推导结果。接收 `std::string&&` 的普通函数不是转发引用，只是只能绑定右值的函数。移动语义与完美转发又是 `std::make_unique`、`emplace_back`、工厂函数等"只构造、不拷贝"的基础。

### 3. 异常：抛出、捕获与栈展开

用 `throw` 抛出异常对象，沿调用栈向上寻找匹配类型的 `catch`；找不到就调用 `std::terminate`。**栈展开**过程中，离开每个作用域时局部对象按构造逆序析构——这正是 RAII 保证资源释放的机制。`catch` 应**按引用**捕获以保留派生类信息并避免拷贝：`catch (const std::exception &e)`、`catch (...)` 捕获所有。处理顺序要从派生到基类，否则派生类异常会被基类的 `catch` 先截获。`throw;` 在 `catch` 块中重抛当前异常。异常不应跨线程传播；线程函数的异常只能在线程内捕获，`std::future` 会保存异步任务抛出的异常并在 `get()` 时重抛。

标准异常层次以 `std::exception` 为基类，常见派生的运行时错误 `std::runtime_error`、逻辑错误 `std::logic_error`、分配失败 `std::bad_alloc`、越界 `std::out_of_range`。派生时通常从 `std::runtime_error` 等继承并重写 `what()`。异常对象构造时可用移动语义减少拷贝。

**异常安全保证**分为三个层次：不抛出（noexcept，操作承诺不失败）；强保证（失败时程序状态与操作前相同，即事务性）；基本保证（失败后仍保持有效状态、不泄漏资源、不破坏不变量，但结果可能不可预测）。拷贝赋值用 copy-and-swap 天然提供强保证（先构造副本，只有成功才交换）；`std::vector::push_back` 通常提供强保证（要么失败并保持原样，要么成功）。析构函数不应让异常逃逸，否则若在栈展开期间又抛出异常，将触发 `std::terminate`。

`noexcept` 既是承诺也是优化依据：声明为 `noexcept` 的函数抛出异常会直接终止程序；它影响函数类型与容器对移动/拷贝的选择。不要为了性能在可能失败的函数上随意加 `noexcept`。

### 4. 线程基础与数据竞争

`std::thread t(func, args...);` 启动一个新线程执行可调用对象；线程对象在析构时如果仍 `joinable()`（既没 `join` 也没 `detach`），程序会调用 `std::terminate`。`t.join()` 阻塞等待结束；`t.detach()` 让线程在后台独立运行，此后不能再通过该线程对象同步。线程函数应避免用悬空引用捕获局部变量，`std::thread` 会复制/移动参数到线程内部存储，但若传引用（`std::ref`）则需保证被引用对象活得够久。C++20 的 `std::jthread` 支持自动 join 与停止令牌，C++17 没有。

多个线程同时访问同一内存位置且至少一个写、又没有同步，就是**数据竞争**（data race），其后果是未定义行为，不只是"读到旧值"。同步用互斥量与原子操作：`std::mutex`、`std::lock_guard<std::mutex>`（RAII，作用域内上锁，构造时锁定）、`std::unique_lock`（可延迟锁定、手动解锁、配合条件变量）、`std::scoped_lock`（C++17，一次锁多个互斥量，内部避免死锁）。多个互斥量要按固定全局顺序加锁，或直接使用 `std::scoped_lock(m1, m2)`。`std::atomic<T>` 为整型/指针等可平凡复制类型提供原子操作，`fetch_add`、`load`、`store`、`compare_exchange_strong` 等；默认内存序 `memory_order_seq_cst` 最强、最容易推理。原子类型通常不可拷贝，若需要放进容器或按值传递可考虑 `std::atomic_ref`（C++20）或共享指针，C++17 下只能封装。

```cpp
#include <iostream>
#include <mutex>
#include <thread>

std::mutex mtx;
long counter = 0;

void add(long n) {
    for (long i = 0; i < n; ++i) {
        std::lock_guard<std::mutex> lock(mtx);
        ++counter;
    }
}

int main() {
    std::thread t1(add, 100000), t2(add, 100000);
    t1.join();
    t2.join();
    std::cout << counter << '\n';   // 200000
    return 0;
}
```

原子变量适合简单计数；复杂不变量（多个变量之间的一致性）需用互斥量保护整个临界区。`volatile` 不是同步手段，它不提供原子性与线程间可见性保证，不能用来替代锁。

### 5. 条件变量与同步模式

条件变量 `std::condition_variable` 用于"等待某条件成立"；它必须与 `std::unique_lock<std::mutex>` 配合。标准用法是在**谓词循环**中等待，以应对虚假唤醒和丢失通知：

```cpp
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <queue>
#include <thread>

std::mutex mtx;
std::condition_variable cv;
std::queue<int> q;
bool done = false;

void producer() {
    for (int i = 1; i <= 3; ++i) {
        {
            std::lock_guard<std::mutex> lock(mtx);
            q.push(i);
        }
        cv.notify_one();
    }
    {
        std::lock_guard<std::mutex> lock(mtx);
        done = true;
    }
    cv.notify_all();
}

void consumer() {
    for (;;) {
        std::unique_lock<std::mutex> lock(mtx);
        cv.wait(lock, [] { return !q.empty() || done; });
        while (!q.empty()) {
            int x = q.front();
            q.pop();
            lock.unlock();          // 处理数据时不必持锁
            std::cout << x << '\n';
            lock.lock();
        }
        if (done) break;
    }
}

int main() {
    std::thread p(producer), c(consumer);
    p.join();
    c.join();
    return 0;
}
```

`wait(lock, predicate)` 等价于"在谓词为假时释放锁并睡眠、被唤醒后重新加锁检查"，因此共享变量 `done` 和队列的读写都在锁内完成。`notify_one`/`notify_all` 可在锁外调用以减少竞争（但要保证修改在先），标准并不要求持锁通知。若忘记在修改条件后通知，等待线程可能永远睡眠。线程的 `join` 顺序也要注意：若主线程先等生产者、再等消费者，而队列容量有限导致生产者等消费者消费，可能死锁；上例队列无界且消费者最终退出，不会。

### 6. `std::async` 与 `std::future`

`std::async(std::launch::async, func, args...)` 启动异步任务并返回 `std::future<T>`；`future.get()` 阻塞直到结果就绪并返回（或重抛任务中的异常），`wait()` 只等待。`std::launch::deferred` 表示延迟到 `get`/`wait` 时才在当前线程执行。不指定策略时由实现选择，可能是延迟执行，因此若依赖真正并行需显式指定 `std::launch::async`。`std::future` 不可拷贝，不可多次 `get()`；`std::shared_future` 可拷贝供多方等待。`std::promise<T>` 允许你在一个线程中 `set_value`，另一个线程通过 `get_future()` 取得结果的 future。

```cpp
#include <future>
#include <iostream>

int compute(int x) { return x * x; }

int main() {
    std::future<int> f = std::async(std::launch::async, compute, 7);
    std::cout << f.get() << '\n';     // 49
    return 0;
}
```

`std::async` 返回的 `future` 若被丢弃，其析构会等待任务完成（对 `async` 策略），可能让并行意外变成串行，这是常见的性能陷阱。异步任务里的异常被 future 保存，只有调用 `get()` 才重新抛出；若不 `get()` 可能永远不知道任务失败。线程池不属于 C++17 标准库，生产代码常用第三方实现或手写队列 + 线程池；`std::async` 也不保证线程复用。

## 关键推导与直觉

- **为什么移动更高效但不总是发生**：移动构造接受 `T&&`，而左值只能隐式绑定到 `const T&`（拷贝构造）。要让左值走移动重载，必须用 `std::move` 显式声明"不再需要这个对象"。临时对象（`return f();` 的返回值、`std::vector<T>(...)` 的结果）本身是右值，直接绑定到 `T&&`，因此临时对象会自动移动/拷贝消除。如果类没有移动构造，右值只能绑定到 `const T&` 拷贝构造，于是"移动"退化为拷贝。这也是为什么移动操作要 `noexcept`（容器重分配可能选择拷贝而非可能抛出的移动）。
- **为什么 `std::move` 后仍要能析构**：移动只转移资源所有权，源对象仍是一个合法对象。若源对象的析构函数对已被窃取的指针再次 `delete`，就会出现双重释放；因此移动操作必须把源对象置于"有效但未指定"的状态（典型是 `nullptr`/0），使析构安全且允许重新赋值。标准库允许对被移动对象赋值或析构，但不保证它的具体值。
- **为什么 RAII 能保证异常安全**：异常抛出后，栈展开会逐个调用离开作用域对象的析构函数（已完全构造的对象），因此把资源交给栈对象的析构管理，就不需要手写 `catch` 逐层释放。反过来，手动 `new`/`delete` 的配对只要中途抛出异常就会被跳过，所以现代 C++ 尽量不写裸 `new`。这也解释析构函数为什么不能抛出：展开途中再抛会让程序直接终止。
- **为什么有锁还可能出现数据竞争**：锁只保护"所有访问同一共享数据的地方都持有同一把锁"的情形；若有一条路径读数据未加锁，或不同代码用不同的锁保护同一变量，仍有竞争。条件的检查也必须和修改在同一个临界区（谓词循环），否则会出现检查后、等待前条件已被另一个线程改变的丢失唤醒。理解"每个共享可变状态都有一致的同步协议"比记住 API 更重要。

## 常见误区

- 误区：`std::move(a)` 会把 `a` 清空或真的搬运数据 → 正解：它只是类型转换，触发移动构造/赋值才发生资源转移；若类没有移动操作则仍调用拷贝。
- 误区：被移动后的对象不能再析构或赋值 → 正解：它处于有效但未指定状态，可安全析构和重新赋值，只是不应读取其值。
- 误区：`std::thread` 对象析构时会自动 join 或 detach → 正解：析构时仍 `joinable()` 会调用 `std::terminate`；必须显式 `join` 或 `detach`，并可先检查 `joinable()`。
- 误区：`volatile` 变量可当线程间同步标志 → 正解：`volatile` 不保证原子性、不建立 happens-before；共享标志用 `std::atomic` 或互斥量。
- 误区：条件变量被唤醒就说明条件已成立 → 正解：可能虚假唤醒或通知被别的线程抢先消耗，必须用谓词循环等待（`wait(lock, pred)`）。
- 误区：`std::async` 一定会新建线程并行执行 → 正解：默认策略可能延迟到 `get()` 时执行；需并行时显式传 `std::launch::async`。

## 自查问题

1. `Buffer b2 = std::move(b1);` 之后 `b1` 处于什么状态？为什么移动构造要写 `noexcept`？（见本节点习题 1）
2. 为什么 `std::move` 不移动任何东西，`relay(a)` 与 `relay(std::move(a))` 分别输出什么？`std::forward` 的作用是什么？（见本节点习题 2）
3. 强异常安全保证与基本保证的区别是什么？copy-and-swap 如何提供强保证？（见本节点习题 3）
4. 为什么 `if (!q.empty()) cv.wait(lock);` 可能出问题？给出正确的条件变量等待形式。（见本节点习题 4）
5. 4 个线程各自执行 1000 次对同一非原子 `int` 的 `++counter`，严格按 C++ 标准为什么最终值没有保证？若按“读改写丢失更新”的模型分析，最少、最多可能得到多少？如何修改才能确定得到 4000？（见本节点习题 5）
