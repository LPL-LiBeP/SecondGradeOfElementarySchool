---
id: lang/python-programming/iterators-generators
title: 迭代器、生成器与函数式工具
subject: lang
course: Python 程序设计
courseSlug: python-programming
order: 4
difficulty: 3
prerequisites: [lang/python-programming/objects-exceptions]
related: [lang/python-programming/testing-concurrency]
tags: [迭代协议, 生成器, yield, itertools, 装饰器]
---

# 迭代器、生成器与函数式工具

## 定位

`for` 循环之所以能遍历列表、文件、字典乃至无限序列，靠的是统一的迭代协议；生成器则把这个协议变成“按需产出”的编程模型。本节讲清迭代协议、生成器的挂起与恢复、惰性求值的代价，以及围绕迭代的常用工具 `itertools`、`functools` 与装饰器——后者是理解 pytest fixture、缓存与异步框架的前置知识。基线为 Python 3.12。

## 知识清单

- 可迭代对象与迭代器：`__iter__`、`__next__`、`StopIteration`
- `for` 的等价展开；迭代器是一次性的
- 生成器函数、生成器表达式、`yield` 的挂起/恢复
- `send`、`throw`、`close`、`yield from`、`return` 与 `StopIteration.value`
- 惰性求值：内存、无限序列与副作用时机；`map`/`filter`/`zip`/`enumerate` 的返回类型
- `itertools`：`count`、`cycle`、`chain`、`islice`、`groupby`、`product`、`combinations`
- `functools`：`reduce`、`partial`、`lru_cache`、`wraps`、`cmp_to_key`
- 装饰器的定义、无参/带参、叠加顺序与元数据保留

## 核心内容

### 1. 迭代协议

**可迭代对象**（iterable）实现 `__iter__` 并返回一个迭代器；**迭代器**（iterator）实现 `__next__`，没有元素时抛 `StopIteration`，且通常 `__iter__` 返回自身。`for x in obj:` 等价于先 `it = iter(obj)`，再反复 `next(it)` 直到捕获 `StopIteration`。列表、字典、文件是可迭代对象；`iter([1, 2])` 得到的列表迭代器是**一次性**的，第二次 `for` 不会重新开始，而列表本身可以反复迭代。`zip`、`map`、`filter`、`reversed`（部分）等返回的也是迭代器或视图，消费后需要重新创建。

```python
it = iter([10, 20])
print(next(it), next(it))   # 10 20
print(list(it))             # []，已耗尽
```

### 2. 生成器

含 `yield` 的函数调用后不会执行函数体，而是返回生成器对象；每次 `next` 运行到下一个 `yield`，把值交出去并**冻结当前栈帧**（局部变量、指令位置都保留），下次 `next` 从挂起处继续。生成器表达式 `(x * x for x in range(10**9))` 是同一机制的简写，不分配整个列表。生成器实现了迭代器协议，因此只能消费一次。

`gen.send(v)` 把 `v` 作为当前 `yield` 表达式的值送回去并推进到下一个 `yield`；首次必须先 `next(gen)` 推进到第一个 `yield`。`throw` 在挂起点抛异常，`close` 在挂起点注入 `GeneratorExit` 让其执行 `finally` 清理。`yield from sub` 把迭代委托给子生成器，并把 `send`/`throw` 透传，适合递归生成器。生成器中的 `return value` 会触发 `StopIteration`，其 `value` 属性携带返回值。惰性不是免费的：生成器持有帧与局部引用，且错误要到消费时才暴露。

### 3. 内置迭代工具

`enumerate(it, start=0)` 产出 `(下标, 元素)`，`zip(a, b, strict=True)` 在长度不一致时报错（3.10+ 的 `strict` 参数），否则按最短截断。`map(f, it)`、`filter(pred, it)` 是惰性的；`any`/`all` 短路。`sorted`、`list`、`sum`、`max` 会消费整个可迭代对象；对无限生成器调用它们将永不返回。

`itertools` 提供惰性且组合良好的积木：`count(start, step)` 与 `cycle(seq)` 可生成无限序列，必须配合 `islice(it, n)` 或 `takewhile` 截断；`chain(a, b)` 串联；`groupby(seq, key)` 只合并**相邻**的相同键，因此使用前要先按同一键排序，否则同一组会被切分成多段；`product`、`permutations`、`combinations` 生成笛卡尔积与排列组合；`accumulate` 生成前缀累积。`functools.reduce(f, it, initial)` 把二元函数折叠到单个结果；`lru_cache(maxsize=...)` 为纯函数缓存结果（参数需可哈希）；`functools.wraps` 在写装饰器时保留被包装函数的 `__name__`、`__doc__` 与 `__wrapped__`。

### 4. 装饰器

装饰器是一个“接收函数（或类）并返回可调用对象”的函数。`@deco` 写在 `def f` 上方等价于 `f = deco(f)`。典型结构是在外层函数内定义 `wrapper(*args, **kwargs)`，调用原函数前后插入行为，并用 `functools.wraps(f)` 保留元数据。带参数的装饰器多一层：`@retry(times=3)` 先执行 `retry(times=3)` 得到真正的装饰器，再用它包装 `f`，共三层函数。多个装饰器自下而上应用：`@a @b def f` 等价于 `f = a(b(f))`，因此调用时的执行顺序是 `a` 的外层逻辑 → `b` 的外层逻辑 → 原函数 → `b` 的内层逻辑 → `a` 的内层逻辑。

```python
from functools import wraps

def trace(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print("调用", fn.__name__)
        return fn(*args, **kwargs)
    return wrapper

@trace
def add(a, b):
    return a + b

print(add(2, 3))    # 调用 add / 5
```

装饰器也可实现为类（`__call__`）或用于缓存、计时、权限校验、重试、注册路由。注意若被装饰函数是生成器，普通 wrapper 在其 `return fn(...)` 时只返回生成器对象而未真正执行函数体；若想在每次消费时计时/记录，需对产出迭代。异步函数要专门返回协程包装并 `await`，不能用同步 wrapper 直接包。

## 关键推导与直觉

- **`for` 的等价展开**：`it = iter(obj)`；循环体等价于不断 `next(it)` 并把 `StopIteration` 当作正常结束。这解释了为什么生成器能停在 `yield`：协议把“下一步”的继续点保存在迭代器对象内部。
- **惰性与副作用的时机**：生成器在定义时不执行任何循环体，直到被 `next`/`for`/`list` 推进；所以一个“看似已经执行”的 `map` 调用在错误位置不会做任何事。无限序列可行的原因正是每次只算一个元素。
- **装饰器是闭包 + 可替换名字**：`@deco` 之后名字 `f` 指向 wrapper，原函数被 wrapper 的闭包捕获；因此 wrapper 可以做前后处理，而 `wraps` 只是复制元数据，不影响绑定关系。

## 常见误区

- **“生成器可以反复遍历”** → 生成器是迭代器，只能消费一次；要重放就重新调用生成器函数或 `itertools.tee`（会缓存数据）。
- **“对无限生成器直接 `sum`/`sorted` 没关系”** → 这些操作会消费全部元素，永不结束；必须先用 `islice`/`takewhile` 截断。
- **“`groupby` 会把所有相同键的元素分到一组”** → 它只合并相邻且键相等的元素，先排序再 `groupby` 才得到连续分组。
- **“`send` 可以一上来就发送非 None 值”** → 生成器尚未推进到第一个 `yield`，必须先 `next(gen)`（或 `send(None)`）。
- **“写装饰器不需要 `functools.wraps`”** → 不加会丢失 `__name__`、`__doc__`，影响调试、文档生成与依赖函数签名的框架（如 pytest fixture、Flask 路由）。

## 自查问题

1. 为什么列表可以被 `for` 多次遍历，而 `iter(list)` 或生成器不行？（见习题 `lang/python-programming/iterators-generators#1`）
2. 给定一个生成器，第一次调用 `next` 与第一次调用 `send(None)` 等价吗？`send(1)` 呢？（见习题 `lang/python-programming/iterators-generators#2`）
3. `list(islice(count(10, 5), 4))` 得到什么？这个表达式会在内存中生成无限多个元素吗？`count` 与 `islice` 各自怎样体现惰性？（见习题 `lang/python-programming/iterators-generators#3`）
4. 带参数的装饰器 `@retry(times=3)` 为何需要三层函数？`@a @b def f` 的实际调用顺序是什么？（见习题 `lang/python-programming/iterators-generators#4`）
5. 如何用生成器实现 `itertools.chain` 的功能？`yield from` 在其中做了什么？（见习题 `lang/python-programming/iterators-generators#5`）
