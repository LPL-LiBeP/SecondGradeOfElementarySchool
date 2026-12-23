---
id: lang/python-programming/syntax-types
title: Python 语法与内置类型
subject: lang
course: Python 程序设计
courseSlug: python-programming
order: 1
difficulty: 1
prerequisites: []
related: [lang/python-programming/functions-modules]
tags: [解释器, 列表字典, 字符串, 切片, 推导式]
---

# Python 语法与内置类型

## 定位

这是 Python 课程的起点，也是整门课的对象模型地基：后续的函数传参、类属性、迭代器、异常与并发，归根结底都绕不开“名字绑定到对象”“对象可变还是不可变”“相等与同一”这几件事。本节以 Python 3.12 为基准（语言在 3.8～3.12 间保持兼容），把解释执行模型、标量类型、容器、切片与基本语法一次理清。

## 知识清单

- CPython 的执行模型：源码 → 字节码 → 求值循环；动态类型、强类型
- 名字、对象与引用：赋值绑定、可变对象与不可变对象、别名
- 身份与相等：`is` 与 `==`、`None` 的判断
- 数值类型：`int`（任意精度）、`float`（IEEE 754 双精度）、`complex`、`bool`
- 字符串：Unicode 文本、不可变性、索引与切片、常用方法、f-string
- 列表、元组、字典、集合的字面量、常用操作与可变性
- 解包赋值、`for` 循环、`range`、`enumerate`、`zip`、列表/字典/集合推导式
- 运算符：`//`、`%`、`**`、比较链、逻辑短路、成员测试、身份测试
- 基本输入输出：`print` 的 `sep`/`end`、`input` 返回字符串

## 核心内容

### 1. 解释器与执行模型

Python 代码先由解释器编译成字节码（bytecode），再由 CPython 的求值循环执行。`import dis; dis.dis(f)` 可以查看函数字节码。名称在赋值时绑定到对象，变量本身没有类型，类型属于对象；因此 `x = 1; x = "a"` 是合法的。Python 是**动态类型**（运行期才检查类型）且**强类型**（`"1" + 1` 直接抛 `TypeError`，不做隐式转换）。用 Python 3.12 运行下列代码，输出为 `13` 与 `[1, 2, 3]`：

```python
def add(a, b):
    return a + b

print(add(10, 3))          # 13
nums = [1, 2]
nums.append(3)
print(nums)                # [1, 2, 3]
```

### 2. 名字、引用与可变性

赋值 `b = a` 只是让名字 `b` 指向 `a` 所指向的同一个对象，不复制对象。列表、字典、集合是可变（mutable）的；`int`、`float`、`str`、`tuple`、`frozenset` 是不可变（immutable）的。不可变不等于“没有别名”：若元组里放了列表，通过别名仍能改那个列表。`is` 比较两个名字是否指向同一对象（身份），`==` 调用 `__eq__` 比较值；`None` 应用 `is None` 判断。小整数与字符串驻留是 CPython 的实现细节，**不能依赖** `a is b` 判断数值相等。

### 3. 数值与浮点

`int` 支持任意精度。`/` 总是返回 `float`，`//` 是向下取整（floor）而非向零取整：`-7 // 2 == -4`，且 `-7 % 2 == 1`，并满足 `a == (a // b) * b + a % b`。`float` 遵循 IEEE 754 双精度，`0.1 + 0.2 == 0.3` 为 `False`，比较应使用 `math.isclose` 或 `abs(x - y) < 1e-9`；需要十进制精确计算时用 `decimal.Decimal("0.1")`（由字符串构造），有理数用 `fractions.Fraction`。`bool` 是 `int` 的子类，`True + True == 2`。空容器、`0`、`""`、`None` 在布尔上下文中为假。

### 4. 字符串与切片

`str` 是不可变的 Unicode 码点序列，`s[i]` 返回长度为 1 的字符串，负下标从末尾计数（`s[-1]`）。切片 `s[start:stop:step]` 是左闭右开区间，越界自动截断，步长为负时反向取，如 `s[::-1]` 得到反转字符串。字符串方法（`split`、`join`、`strip`、`replace`、`startswith` 等）都返回新字符串；`"".join(parts)` 优于循环拼接。f-string 用 `f"{x:.2f}"` 控制格式。`len(s)` 数的是码点，不是字节；文本与字节之间用 `s.encode("utf-8")` / `b.decode("utf-8")` 显式转换。

### 5. 列表、元组、字典与集合

列表是动态数组：尾部追加摊还 $O(1)$，头部插入是 $O(n)$。元组不可变，可作字典键（其元素也都须可哈希）。字典是哈希表：查找、插入平均 $O(1)$，**自 3.7 起语言规范保证插入顺序**，键必须可哈希，`d.get(k, default)` 在键缺失时不抛异常，`d[k]` 会抛 `KeyError`。集合用于去重与成员测试，平均 $O(1)$，但不保持位置语义。浅拷贝 `list(x)` 或 `x[:]` 只复制一层，`copy.deepcopy(x)` 递归复制；`[[0] * 2] * 2` 的两个子列表是**同一个对象**。

### 6. 语法糖：解包、迭代与推导式

`a, b = b, a` 先构造右端的元组再解包，是安全交换；星号解包 `first, *rest = [1, 2, 3]` 中 `rest` 是列表。`range` 是惰性序列，`range(5)` 不实际存五个整数。`enumerate(xs, start=1)` 同时得到下标和元素，`zip(a, b)` 按较短者截断。列表推导式 `[x * x for x in range(5) if x % 2]` 等价于“先筛选后映射”的循环；字典推导式 `{k: v for k, v in pairs}` 同理。推导式有独立作用域，迭代变量不会泄漏到外部（Python 3 起）。

```python
words = ["pear", "fig", "apple"]
lens = {w: len(w) for w in words if len(w) > 3}
print(lens)                       # {'pear': 4, 'apple': 5}
print(sorted(words, key=len))     # ['fig', 'pear', 'apple']
```

## 关键推导与直觉

- **绑定模型**：执行 `a = [1]; b = a; b.append(2)` 时，`a` 也变为 `[1, 2]`，因为两个名字指向同一个列表；而 `a += [3]` 对列表调用的是原地 `__iadd__`（等价 `extend`），`a = a + [3]` 则创建新列表再重新绑定。这解释了为什么不可变对象看起来“安全”，可变对象却容易产生别名 bug。
- **切片下标的来源**：若序列长度为 $n$，合法下标是 $-n$ 到 $n-1$，因为负下标被解释为 `i + n`。切片区间 `[start, stop)` 的长度为 $\max(0, \lceil (stop-start)/step \rceil)$，这解释了 `[::-1]` 为何能反转。
- **哈希表的 $O(1)$**：字典先用 `hash(key)` 定位桶，再用 `==` 比较；这要求“相等对象的哈希必须相等”。因此可变的列表不能做键，而不可变的元组可以。

## 常见误区

- **“变量就是装值的盒子，赋值会复制一份”** → 名字只是对象的引用，`b = a` 共享同一个对象；只有不可变对象或显式浅/深拷贝才会表现为“互不影响”。
- **“用 `is` 比较值是否相等更严格”** → `is` 比的是身份，`==` 比值；数值、字符串一律用 `==`，只有 `None` 等单例才用 `is`。
- **“`0.1 + 0.2 == 0.3` 应该为真”** → 二进制浮点无法精确表示 0.1 和 0.2，应比较近似误差或使用 `Decimal`。
- **“列表乘法生成的是独立的行”** → `[[0] * n] * m` 的 $m$ 行是同一个列表对象，应写成 `[[0] * n for _ in range(m)]`。
- **“`input()` 读进来是数字，`/` 是整除”** → `input()` 始终返回 `str`，需要 `int()`/`float()` 转换；`/` 返回浮点，整除是 `//`。

## 自查问题

1. `a = [1, [2]]; b = a[:]; b[1].append(3)` 之后 `a` 是什么？为什么切片没有“隔离”内层列表？（见习题 `lang/python-programming/syntax-types#3`）
2. `-7 // 2`、`-7 % 2` 各等于多少？用带余除法的恒等式验证你的答案。（见习题 `lang/python-programming/syntax-types#4`）
3. 为什么可变对象不能做字典的键？如果确实需要把“一组坐标”当键该怎么办？（见习题 `lang/python-programming/syntax-types#5`）
4. `input()` 返回什么类型？如何安全地把用户输入的一行数字拆成整数列表？（见习题 `lang/python-programming/syntax-types#2`）
5. `s[::-1]` 为什么能反转字符串？`s[start:stop]` 的区间开闭如何影响长度？（见习题 `lang/python-programming/syntax-types#1`）
