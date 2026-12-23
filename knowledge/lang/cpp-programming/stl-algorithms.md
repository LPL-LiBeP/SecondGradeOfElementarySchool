---
id: lang/cpp-programming/stl-algorithms
title: STL 容器、迭代器与算法
subject: lang
course: C++ 程序设计
courseSlug: cpp-programming
order: 5
difficulty: 3
prerequisites: [lang/cpp-programming/templates-generics]
related: [lang/cpp-programming/modern-cpp-concurrency, cs/data-structures/linear-lists]
tags: [vector, map, 迭代器, 算法, lambda]
---

# STL 容器、迭代器与算法

## 定位

STL（标准模板库）把"数据的组织"与"对数据的操作"分开：容器管理存储，迭代器提供统一的访问接口，算法只依赖迭代器，从而一套 `sort`、`find`、`copy` 可以作用于所有兼容的容器。本节点不是枚举 API，而是帮助你在 `vector`、`list`、`map`、`unordered_map` 等之间作出有依据的选择，并避开迭代器失效、复杂度误判和 lambda 捕获这类高频错误。示例按 C++17 标准书写。

## 知识清单

- 序列容器：`vector`、`array`、`deque`、`list`、`forward_list`
- 关联容器：`set`/`multiset`、`map`/`multimap`（有序）与 `unordered_*`（哈希）
- 容器适配器：`stack`、`queue`、`priority_queue`
- 迭代器：`begin`/`end`、范围、类别（输入、前向、双向、随机访问）
- 迭代器失效规则；引用/指针何时仍有效
- 常用算法：`find`、`find_if`、`count`、`sort`、`stable_sort`、`lower_bound`、`copy`、`transform`、`fill`、`accumulate`
- `remove`/`remove_if` + `erase` 惯用法；`unique` + `erase`
- lambda 表达式：捕获方式、按引用捕获的生命周期、`mutable`
- 容器选择与复杂度：均摊 $O(1)$、$O(\log n)$、$O(n)$
- `emplace_back`、`reserve`、`shrink_to_fit`、`at` 与 `[]`
- 范围 for 与迭代器的等价关系；避免在遍历中修改容器结构

## 核心内容

### 1. 序列容器的取舍

`std::vector<T>` 是连续存储的动态数组：随机访问 $O(1)$，尾部均摊插入 $O(1)$，中间插入删除 $O(n)$（需移动元素），内存局部性最好，是默认首选。`std::array<T,N>` 是长度编译期固定的连续数组，没有堆分配。`std::deque<T>` 支持两端 $O(1)$ 插入，随机访问 $O(1)$，但内存不连续。`std::list<T>` 是双向链表：任意位置插入删除 $O(1)$（前提是已有指向该位置的迭代器），但不支持随机访问，每个节点有额外指针开销与较差的缓存局部性；实际中 `vector` 往往更快，只有需要频繁在中间拼接/移动节点且迭代器稳定性重要时才考虑 `list`。`forward_list` 是单向链表，额外开销更小但没有 `size()`（C++17 中仍如此）。

`vector` 的扩容策略通常是容量翻倍（标准不规定具体倍数），均摊意义下 `push_back` 为 $O(1)$，但单次可能 $O(n)$。已知元素个数时先 `reserve(n)` 可以避免反复搬移；`reserve` 只改变容量，`resize` 才改变元素个数。`emplace_back(args...)` 直接在容器中构造元素，省去临时对象；对已有对象 `push_back` 可能触发一次移动/拷贝，但两者在多数情况下性能相近，不要为微优化牺牲可读性。

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v;
    v.reserve(5);                     // 预留容量，避免多次重新分配
    for (int i = 0; i < 5; ++i) v.emplace_back(i * i);
    v.erase(v.begin() + 1);           // 删除 1，后面的元素前移
    for (int x : v) std::cout << x << ' ';
    std::cout << '\n';                // 0 4 9 16
    return 0;
}
```

### 2. 关联容器与适配器

`std::map<K,V>` 是有序的键值容器，底层通常用红黑树实现，查找、插入、删除为 $O(\log n)$，按键有序遍历。`std::unordered_map<K,V>` 用哈希表，平均查找 $O(1)$，最坏（所有键冲突）$O(n)$，元素无序，key 需可哈希且支持 `==`。`set`/`multiset`、`multimap` 同理。`map` 的 `operator[]` 在键不存在时**插入**一个值初始化的元素并返回引用；如果只是想查询而不希望插入，用 `find`、`count` 或 `at`（`at` 不存在时抛 `std::out_of_range`）。对 `const map` 不能使用 `operator[]`。遍历时 `for (auto &[k, v] : m)` 使用 C++17 结构化绑定；只读时 `const auto &`。

| 操作 | `std::map` | `std::unordered_map` |
|---|---|---|
| 查找/插入 | $O(\log n)$ | 平均 $O(1)$，最坏 $O(n)$ |
| 遍历顺序 | 按键有序 | 未指定 |
| 迭代器稳定 | 插入删除不使其他迭代器或引用失效 | rehash 使迭代器全部失效，引用、指针仍有效 |
| 键要求 | 可比较（`<`） | 可哈希且可 `==` |

```cpp
#include <iostream>
#include <map>
#include <string>
#include <unordered_map>

int main() {
    std::map<std::string, int> ordered;
    ordered["apple"] = 1;
    ordered["banana"] = 2;
    ordered["cherry"] = 3;
    for (const auto &kv : ordered) std::cout << kv.first << ':' << kv.second << ' ';

    std::unordered_map<std::string, int> freq;
    for (char c : std::string("hello")) ++freq[std::string(1, c)];
    auto it = freq.find("z");          // 不用 []，避免插入不存在的键
    std::cout << '\n' << (it == freq.end() ? -1 : it->second) << '\n';   // -1
    return 0;
}
```

适配器是对其他容器接口的包装：`std::stack<T>` 默认用 `deque<T>` 实现，只暴露 `top`/`push`/`pop`；`std::queue<T>` 提供 `front`/`back`；`std::priority_queue<T>` 默认是大顶堆，基于 `vector` 与堆算法，`top()` 为当前最大元素。`pop()` 返回 `void`，取元素要先 `top()` 再 `pop()`，且调用前必须保证非空。适配器容器不可遍历，若需要遍历请用底层容器加相应算法。

### 3. 迭代器类别与失效规则

迭代器是指针的泛化，用 `begin()`/`end()` 得到半开区间 $[begin, end)$。按能力分：**输入迭代器**（只读、单遍）、**输出迭代器**（只写、单遍）、**前向迭代器**（可多次扫描、只前进）、**双向迭代器**（可前后移动）、**随机访问迭代器**（可加整数、相减、比较大小）。`vector`/`deque`/`array` 提供随机访问迭代器，`list`/`set`/`map` 提供双向迭代器，`forward_list` 是前向迭代器。算法对迭代器类别有要求，例如 `sort` 需要随机访问，因此不能直接对 `std::list` 调用 `sort`（`list` 有自己的成员 `sort`）；`find` 只需输入迭代器。`end()` 是尾后位置，不能解引用；空容器的 `begin() == end()`。

| 容器 | 插入/删除导致的失效 |
|---|---|
| `vector` | 扩容使所有迭代器、指针、引用失效；不扩容时 `push_back` 使 `end()` 失效，`erase` 使被删元素及之后的所有迭代器失效；`insert` 在无重分配时使插入点及之后的迭代器失效 |
| `deque` | 两端插入可能使全部迭代器失效；中间的插入删除使全部迭代器失效；引用通常保持有效，但标准有细节 |
| `list`/`forward_list` | 插入不使迭代器失效；删除只使被删元素的迭代器失效 |
| `map`/`set` | 插入删除使被删元素的迭代器失效，其他迭代器仍有效 |
| `unordered_*` | rehash 使全部迭代器失效，但指向元素的引用和指针仍有效 |

引用/指针与迭代器的失效规则不完全相同，混用前查上述规则。**遍历中删除元素的正确写法**是用 `it = v.erase(it);`，`erase` 返回后继迭代器；或先记住 `next` 再删。`for (auto it = v.begin(); it != v.end(); ++it) if (...) v.erase(it);` 在删除后 `it` 已失效，再 `++it` 是未定义行为。

### 4. 算法库与 erase-remove 惯用法

`<algorithm>` 中的算法以迭代器区间为参数，返回值常是关键：

```cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> v{5, 1, 4, 1, 3};
    std::sort(v.begin(), v.end());                      // 1 1 3 4 5
    std::cout << std::accumulate(v.begin(), v.end(), 0) << '\n';   // 14
    auto it = std::lower_bound(v.begin(), v.end(), 3);  // 有序区间二分查找
    std::cout << std::distance(v.begin(), it) << '\n';  // 2

    std::vector<int> w{1, 2, 3, 4, 5};
    w.erase(std::remove_if(w.begin(), w.end(),
                           [](int x) { return x % 2 == 0; }),
            w.end());                                   // 删除所有偶数：1 3 5
    for (int x : w) std::cout << x << ' ';
    std::cout << '\n';
    return 0;
}
```

`std::remove`/`remove_if` **不改变容器大小**：它们用后面的未删除元素覆盖被删除位置，把"剩余元素"移到前面并返回新的逻辑末尾。容器长度的缩小必须靠随后的 `erase`，因为算法只拿到迭代器、不能访问容器本身。`unique` 同样只把相邻重复元素移到前部，需再 `erase`。`sort` 要求随机访问迭代器，平均 $O(n\log n)$；`stable_sort` 保持相等元素的相对顺序；`lower_bound`/`upper_bound` 要求区间已按相同比较规则有序。`std::find` 是线性查找，有序 `vector` 上的 `binary_search`/`lower_bound` 才是 $O(\log n)$。

`std::copy(src_begin, src_end, dst_begin)` 要求目标区间已足够大，否则越界；向空容器追加应使用 `std::back_inserter(v)` 得到插入迭代器。`std::transform` 把一元函数作用到每个元素并写入输出区间，也常与 `back_inserter` 配合。`std::count`、`std::any_of`、`std::all_of`、`std::none_of` 返回计数或布尔。`<numeric>` 的 `std::iota` 用于填 0,1,2,...，`accumulate` 的初始值类型决定累加类型（用 `0LL` 避免 `int` 溢出）。

### 5. Lambda 与函数对象

lambda 表达式 `[捕获列表](参数列表) -> 返回类型 { 函数体 }` 创建一个匿名闭包对象，其 `operator()` 默认 `const`。捕获列表决定闭包如何使用外部变量：`[=]` 按值、`[&]` 按引用、`[this]` 捕获当前对象指针（C++20 可用 `[=]` 隐式捕获 this 的警告要注意）。按值捕获在**创建闭包时**复制，之后外部变量的修改不影响闭包，且副本在整个闭包生命周期内有效；按引用捕获只保存地址，lambda 若比被引用变量活得更久（例如存入容器、传给线程）就悬空。`mutable` 允许修改按值捕获的副本，不改变原变量。lambda 不能直接递归调用自己，需要 `std::function` 或把自身作为参数传递。lambda 的类型是唯一的匿名类型，`auto f = [](int x){ return x + 1; };` 是推荐写法；`std::function` 有类型擦除开销，只在需要明确签名的接口中使用。

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 1, 4, 1, 5};
    int threshold = 2;
    int k = 2;
    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
    auto count = std::count_if(v.begin(), v.end(),
                               [threshold](int x) { return x > threshold; });
    std::cout << count << '\n';      // 3（3, 4, 5）
    auto add = [k](int x) { return x + k; };
    std::cout << add(3) << '\n';     // 5
    return 0;
}
```

捕获列表要满足"最小权限"：只捕获需要的变量、只读用值捕获、只在本作用域内使用可用引用。比较函数必须给出严格弱序（`comp(a,a)` 为假、传递性等），否则 `sort` 的行为未定义；比较函数不能修改元素，也不应依赖排序过程中变化的状态。

## 关键推导与直觉

- **为什么 `remove` 需要配 `erase`**：算法只接收迭代器区间，不知道容器的类型和大小，所以无法删除元素。`remove` 用移动赋值把"未删除元素"依次搬到区间前端，返回逻辑新结尾 `new_end`；`[new_end, end)` 中的元素值不确定（通常是被覆盖后的残留），必须 `erase(new_end, end)` 才真正从容器中移除。理解这一点就知道为什么 `v.remove(std::find(...))` 后 `v.size()` 不变。
- **迭代器为何会失效**：`vector` 的迭代器通常就是指针，指向底层连续缓冲。重新分配会换一块内存，旧指针全部失效；不重新分配时插入/删除会改变元素位置，引用/指针和迭代器的稳定性随之不同。`list`/`map` 的迭代器指向独立节点，增删节点不移动其他节点，故只影响被删节点的迭代器；`unordered_map` 的 rehash 重建桶数组，节点本身不移动，因而引用仍有效但迭代器需要重新获取。
- **为什么默认选 `vector`**：连续存储带来硬件友好的预取与缓存命中；尽管中间插入是 $O(n)$，$n$ 较大时搬移连续内存（memmove 级别）往往比链表逐个分配节点加指针跳转更快。若算法频繁在已知位置插入删除且需要迭代器稳定，才需要 `list`；若需要按 key 快速查找，则用 `map`/`unordered_map`。

## 常见误区

- 误区：`std::remove(v.begin(), v.end(), x)` 会删除元素使 `v.size()` 减小 → 正解：`remove` 只重排，必须再 `erase(new_end, v.end())`。
- 误区：`std::sort` 可以用于 `std::list` 以提高其排序性能 → 正解：`sort` 需要随机访问迭代器，`list` 不满足；用 `list::sort` 或先把元素移到 `vector`。
- 误区：`for (auto it = v.begin(); it != v.end(); ++it) { if (...) v.erase(it); }` 或 push_back 后继续遍历是安全的 → 正解：`erase(it)` 使 `it` 及其后的迭代器失效，下一轮 `++it` 是未定义行为；`erase` 返回后继迭代器 `it = v.erase(it)`，而 `push_back` 可能扩容使全部迭代器失效。更推荐循环后统一 `erase-remove`。
- 误区：`map::operator[]` 只是查询，不会改变映射 → 正解：键不存在时它会插入值初始化的元素；只读查询用 `find`/`at`。
- 误区：lambda 的 `[&]` 捕获后可以安全地存入容器稍后异步使用 → 正解：引用捕获保存的是栈变量的地址，变量离开作用域后闭包悬空；需要延长生命时应按值捕获。
- 误区：`std::accumulate` 的初始值写 `0` 不会有问题 → 正解：累加类型由初始值类型决定，大数可能溢出；用 `0LL` 或目标类型初始值。

## 自查问题

1. 为什么 `erase(std::remove(...), v.end())` 能删除元素，而单独调用 `remove` 后 `size()` 不变？（见本节点习题 1）
2. `vector` 的 `push_back` 在什么情况下不使引用失效？`list` 与 `unordered_map` 的失效规则有何不同？（见本节点习题 2）
3. 只读查询 `map` 中的键，为什么建议用 `find` 而不是 `operator[]`？（见本节点习题 3）
4. 写出把 `vector<int>` 中所有偶数删除的代码，并解释为什么不能在 range-for 中直接 `erase`。（见本节点习题 4）
5. 比较 `vector` 中间插入、`list` 中间插入、`map` 查找的复杂度，并说明在什么条件下会选择 `list`。（见本节点习题 5）
