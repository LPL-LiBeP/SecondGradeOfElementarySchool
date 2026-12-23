---
id: lang/python-programming/functions-modules
title: 函数、作用域与模块
subject: lang
course: Python 程序设计
courseSlug: python-programming
order: 2
difficulty: 2
prerequisites: [lang/python-programming/syntax-types]
related: [lang/python-programming/objects-exceptions]
tags: [函数, 参数, 作用域, 模块, 包]
---

# 函数、作用域与模块

## 定位

上一节确立了“名字绑定到对象”的模型，本节把它推广到函数调用与模块组织：参数如何绑定、默认值何时求值、闭包如何捕获变量、`import` 究竟执行了什么。理解了这一节，类方法、装饰器、生成器以及测试中的 fixture 才有落脚点。基线为 Python 3.12。

## 知识清单

- 函数是对象：`def` 的执行效果、返回值、文档字符串、函数属性
- 参数机制：位置参数、关键字参数、默认值、仅限位置 `/`、仅限关键字 `*`
- `*args`、`**kwargs`、参数解包与“传对象引用”
- 默认参数在定义时求值：可变默认值陷阱与 `None` 哨兵
- 作用域规则 LEGB、`global`、`nonlocal`、`UnboundLocalError`
- 闭包、延迟绑定、高阶函数与 `lambda`、`functools.partial`
- 递归、调用栈深度、记忆化
- 模块与包：`import` 语义、`sys.modules` 缓存、`__name__`、`if __name__ == "__main__"`
- 相对导入、循环导入问题与 `__all__`

## 核心内容

### 1. 函数对象与返回值

`def f(...): ...` 在运行时创建一个函数对象并绑定到名字 `f`；函数可以作为参数、返回值、存入列表，这就是“一等公民”。没有 `return` 或只有裸 `return` 时返回 `None`。函数第一行的字符串字面量是文档字符串，可被 `f.__doc__` 或 `help(f)` 读取；`f.__name__`、`f.__defaults__`、`f.__annotations__` 也都可以在运行期查看。

```python
def area(w, h=1):
    """返回矩形面积。"""
    return w * h

print(area(3), area(3, h=2))   # 3 6
```

### 2. 参数绑定

调用时实参按位置或关键字绑定到形参，默认值只在定义 `def` 的时刻求值一次。签名里 `/` 之前的参数只能按位置传，`*` 之后的参数只能按关键字传；`*args` 收集多余位置实参为元组，`**kwargs` 收集多余关键字实参为字典。调用处的 `f(*seq)` 与 `f(**d)` 则是解包。

**可变默认值**：`def append(x, acc=[]): acc.append(x); return acc` 的默认列表在所有调用间共享，因为默认值对象在定义时创建一次。正解是用 `None` 作哨兵并在函数体内创建新列表：`def append(x, acc=None): acc = [] if acc is None else acc; ...`。这是有意的性能设计（默认值只求值一次，不必每次创建），但要求程序员知道这一语义。

Python 的参数传递常被称作“传对象引用”（call by sharing）：函数内对形参重新赋值只改变局部名字的指向，而通过形参调用可变对象的原地方法会影响调用者看到的对象。

### 3. 作用域与闭包

名字查找顺序是 LEGB：局部（Local）→ 外层函数（Enclosing）→ 全局（Global）→ 内置（Builtin）。函数内只要有对名字的赋值目标，该名字在整个函数体就被视为局部，于是“先读后赋值”会触发 `UnboundLocalError`；此时用 `global`（绑定模块全局）或 `nonlocal`（绑定最近一层外层函数的变量）显式声明。`global` 只应作为信号使用，而不是常规的数据传递手段。

内部函数可以引用外部函数的局部变量，形成闭包；外部函数返回后这些变量通过 cell 对象继续存活。闭包捕获的是**变量本身**而不是当时的取值，因此循环中创建的多个 lambda 往往都看到循环结束后的同一个值；解决办法是用默认参数 `lambda i=i: ...` 或工厂函数固定绑定。`functools.partial(f, 1)` 则是把一个函数的若干参数预先绑定，生成新的可调用对象，比 lambda 更易读且支持关键字。

```python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])        # [2, 2, 2]

funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])        # [0, 1, 2]
```

### 4. 递归与高阶函数

递归由函数调用栈支撑，Python 默认递归上限约 1000 层（`sys.getrecursionlimit()`），超过会抛 `RecursionError`；树深度可能很大的问题应改为显式栈或迭代。递归必须有可证明的收敛（规模严格变小）与基例。用字典缓存子问题结果、或用 `functools.lru_cache`/`cache` 装饰纯函数，可把指数级重复计算降为多项式的状态数。高阶函数 `map`、`filter`、`sorted(key=...)` 接受函数作为参数，属于函数式风格的常用工具。

### 5. 模块、包与导入

每个 `.py` 文件是一个模块，模块对象有独立的命名空间（本质是字典）。首次 `import m` 会：在 `sys.modules` 中查找；找不到则按 `sys.path` 搜索并执行 `m` 的顶层代码；最后把模块对象绑定到当前名字空间。之后同一进程中再次 `import m` 直接复用缓存，不会重新执行顶层代码——这解释了“模块级代码只跑一次”。`from m import f` 只把 `f` 绑定到当前作用域，之后修改 `m.f` 不会影响已绑定的 `f`。

包是带 `__init__.py` 的目录（命名空间包可以没有）；包内的相对导入 `from .utils import helper` 依赖模块的 `__package__`，只能用于包内模块，不能用于顶层脚本。模块顶层的 `print` 或副作用在 import 时执行，因此应把脚本入口放进 `if __name__ == "__main__":` 块——直接运行 `${script}.py` 时 `__name__` 是 `"__main__"`，被导入时则是模块名。循环导入（A 导入 B、B 又导入 A）常因模块未初始化完而失败，应先重构依赖方向，或把导入移到函数内部延迟执行。`__all__` 控制 `from m import *` 导出的名字，但生产中应避免星号导入。

```python
# 文件 calc.py
def double(x):
    return x * 2

if __name__ == "__main__":      # 仅直接运行 py calc.py 时执行
    print(double(21))           # 42
```

## 关键推导与直觉

- **默认值在 def 时求值一次**：函数对象持有 `__defaults__` 元组，每次调用若该形参未传值就从元组里取出同一对象。所以要记录“每次调用的状态”必须在函数体内新建对象，而不能把容器写进默认值。
- **闭包捕获变量而非值**：cell 中保存的是名字到值的绑定，循环变量 `i` 在每轮被重新绑定；lambda 只在被调用时才读取 cell，所以读到的都是循环结束后的最终值。用默认参数把当前值复制进函数对象的 `__defaults__`，就固定了那一刻的值。
- **LEGB 与局部判定**：编译期扫描到函数体内的赋值目标就把名字标记为局部，所以 `x = x + 1` 在函数内必失败（除非有 `global x`）。这解释了“在函数里修改全局变量需要 `global`，而修改全局列表内容不需要”。

## 常见误区

- **“默认参数每次调用都会新建一个空列表”** → 默认值在 `def` 时求值一次并保存在函数对象里；可变默认值必须改用 `None` 哨兵。
- **“Python 传参时把列表复制了一份”** → 传的是对象引用，形参指向同一个列表；函数内的原地修改对调用者可见。
- **“闭包保存的是创建时变量的值”** → 闭包按名字捕获变量（cell），循环中的 lambda 会共享同一个循环变量，需要默认参数或工厂函数固定。
- **“`import` 每次都重新执行文件”** → 模块只在首次导入时执行并缓存于 `sys.modules`，之后的导入拿到同一个模块对象。
- **“在函数里给全局变量赋值不需要声明”** → 函数内赋值会让该名字成为局部名，必须先用 `global` 声明才能修改模块级绑定。

## 自查问题

1. `def f(x, acc=[])` 连续调用两次 `f(1)`、`f(2)` 会得到什么？怎样改写才符合直觉？（见习题 `lang/python-programming/functions-modules#3`）
2. 为什么 `[lambda: i for i in range(3)]` 中的三个函数都返回 2？给出两种修正方式。（见习题 `lang/python-programming/functions-modules#2`）
3. 函数内 `x += 1` 在什么情况下会报 `UnboundLocalError`，在什么情况下又合法？（见习题 `lang/python-programming/functions-modules#4`）
4. `if __name__ == "__main__":` 的作用是什么？直接运行与被导入时分别取什么值？（见习题 `lang/python-programming/functions-modules#1`）
5. 有两个互相导入的模块，为什么可能出现在运行期 `ImportError` 或 `AttributeError`？如何消除循环导入？（见习题 `lang/python-programming/functions-modules#5`）
