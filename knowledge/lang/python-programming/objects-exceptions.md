---
id: lang/python-programming/objects-exceptions
title: 对象模型、类与异常处理
subject: lang
course: Python 程序设计
courseSlug: python-programming
order: 3
difficulty: 2
prerequisites: [lang/python-programming/functions-modules]
related: [lang/python-programming/files-data-stdlib]
tags: [类, 魔术方法, 继承, 异常, 上下文管理]
---

# 对象模型、类与异常处理

## 定位

函数与模块解决“行为的复用”，类解决“状态与行为的打包”。本节围绕 Python 的对象模型展开：属性存放在哪里、方法如何绑定、继承按什么顺序查找、魔术方法如何把类接入语言协议；随后把“出错时怎么办”纳入同一套对象体系——异常是对象，上下文管理器是协议。基线 Python 3.12。

## 知识清单

- 类与实例：`class`、`__init__`、`self`、实例属性与类属性
- 方法类型：实例方法、`@classmethod`、`@staticmethod`、`@property`
- 封装约定、名称改写（name mangling）、`@dataclass`
- 继承与 MRO（C3 线性化）、`super()`、方法重写、多重继承与 mixin
- 魔术方法：`__repr__`/`__str__`、`__eq__`/`__hash__`、`__len__`、`__getitem__`、`__iter__`、`__call__`
- 抽象基类与 `abc` 模块、鸭子类型
- 异常层次：`BaseException`、`Exception`、受检与否的差别（Python 无受检异常）
- `try/except/else/finally`、`raise`、异常链 `from`、自定义异常、`assert`
- 上下文管理器协议与 `with`、`contextlib.contextmanager`

## 核心内容

### 1. 类、实例与属性查找

`class C:` 创建类对象，内部是类命名空间字典。`obj = C()` 分配实例后调用 `C.__init__(obj, ...)` 初始化；`__init__` 不应返回对象本身。属性查找先看实例字典 `__dict__`，再看类及父类的 MRO；给实例赋值 `obj.x = 1` 只写入实例字典，类上 `C.x` 仍是原值。方法本质是定义在类上的函数对象，通过实例访问时经描述符协议绑定成“方法”，自动把实例作为第一个参数传入。`@classmethod` 绑定类本身（常用于替代构造函数），`@staticmethod` 不绑定任何东西，`@property` 把方法伪装成只读（或带 setter）的属性。`__name` 双下划线成员会被改写成 `_类名__name`，用于避免子类意外覆盖，而不是真正的“私有”。

类属性应只用于不可变的共享值；可变类属性会被所有实例共享。

### 2. 继承、MRO 与多态

`class B(A)` 声明继承。属性查找沿 MRO 进行，MRO 由 C3 线性化计算，保证子类在前、父类的相对顺序不变；用 `B.__mro__` 可查看。`super()` 按 MRO 中当前类的**下一个**类继续查找，所以多重继承下每个父类的方法各被调用一次（协作式继承），菱形继承不会把公共基类的方法重复执行。所有类隐式继承 `object`，`isinstance(obj, T)` 检查类型（包含子类），`type(obj) is T` 只检查精确类型。Python 是鸭子类型：只要对象支持所需方法和属性即可使用，不要求显式继承接口。

`@dataclass` 根据字段自动生成 `__init__`、`__repr__`、`__eq__`（默认 `eq=True`）；`frozen=True` 生成不可变版本并可哈希。`abc.ABC` 配合 `@abstractmethod` 要求子类实现抽象方法，未实现时实例化失败。

### 3. 魔术方法与协议

魔术方法让自定义类接入语言内置操作：

- `__repr__` 面向开发者（应尽量可 `eval` 重建），`__str__` 面向用户；仅定义 `__repr__` 时 `str(obj)` 会回退到它。
- `__eq__` 定义值相等，`__hash__` 必须与之一致：若 `a == b`，则 `hash(a) == hash(b)`。自定义 `__eq__` 会令 `__hash__` 被置为 `None`，对象因此不可哈希；要进集合/作字典键就需显式定义 `__hash__`，通常基于参与 `__eq__` 的同一组不可变字段。
- `__len__`、`__getitem__`、`__iter__`、`__contains__` 支撑容器与迭代协议（`for`、`in`、`len`）。
- `__call__` 让实例可像函数一样调用；`__lt__` 等实现排序，配合 `functools.total_ordering` 可减少重复代码。

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Point({self.x!r}, {self.y!r})"

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

    def __hash__(self):
        return hash((self.x, self.y))
```

`__eq__` 返回 `NotImplemented` 表示“当前实现不支持这个类型”，让 Python 尝试对方的反向运算；不要返回 `False`，否则失去与子类的协作机会。

### 4. 异常处理

异常层次以 `BaseException` 为根；`Exception` 派生出绝大多数普通错误，`SystemExit`、`KeyboardInterrupt` 和 `GeneratorExit` 直接继承 `BaseException`，因此 `except Exception` 不会误捕获 Ctrl-C。`try` 块中抛出的异常按 `except` 子句顺序匹配（先写具体类型），匹配后其余子句不再检查。`else` 仅在 `try` 未抛异常时执行，`finally` 无论如何都会执行（即使 return/raise 离开函数）；`finally` 内再 `return` 会吞掉原异常，应避免。

用 `raise NewError(...) from err` 建立显式异常链（`__cause__`），否则在 `except` 中抛出新异常也会自动挂上 `__context__`。自定义异常应继承 `Exception` 并常带结构化字段；某个库/模块的应用异常可定义共同基类便于调用方捕获。`assert` 是可在 `-O` 模式下被移除的调试工具，不应承担输入校验。裸 `except:` 会捕获包括退出、键盘中断在内的一切，通常应避免；最窄的捕获范围让错误尽早暴露。

### 5. 上下文管理器与 `with`

`with expr as var:` 要求 `expr` 是上下文管理器：`__enter__` 的返回值绑定给 `var`，退出时无论正常还是异常都会调用 `__exit__(exc_type, exc, tb)`。`__exit__` 返回真值会**抑制**异常，返回 `None`/`False` 则继续传播；这种“通过返回值决定是否吞异常”的约定容易被误用。最常见的用途是确保关闭文件、释放锁、回滚事务。用 `contextlib.contextmanager` 装饰生成器即可写轻量上下文管理器：`try: yield resource; finally: 清理`，`yield` 之后的清理代码等价于 `__exit__`。多个资源用 `with open(a) as fa, open(b) as fb:` 逐层管理，退出顺序与进入相反。

## 关键推导与直觉

- **属性查找与绑定**：实例属性在 `obj.__dict__`，类属性在 `cls.__dict__`；读取 `obj.m` 时先在实例找，找不到再沿 MRO 找，找到函数后用描述符协议绑定出方法。所以“给实例赋一个函数”不会自动绑定 `self`，会直接调用该函数对象。
- **为什么 MRO 要 C3**：在菱形继承中，若按深度优先简单回溯，公共基类可能被访问两次或父类顺序不稳定。C3 要求子类先于父类、并保持每个类的直接父类声明顺序，从而让 `super()` 形成一条确定的调用链。
- **`__eq__` 与 `__hash__` 的契约**：字典先用哈希定位桶，再用 `==` 比较。若两个相等对象哈希不同，它们会落入不同桶，字典查找就会“找不到”，所以相等 ⇒ 同哈希必须由实现者保证。

## 常见误区

- **“在类里写 `x = []`，各实例各有自己的空列表”** → 这是类属性，所有实例共享；应在 `__init__` 中创建 `self.x = []`。
- **“定义了 `__eq__` 的对象自然可以放进 `set`”** → 自定义 `__eq__` 后 `__hash__` 变成 `None`，必须同时定义 `__hash__` 并保持与 `__eq__` 一致。
- **“`except Exception` 能捕获所有异常”** → `KeyboardInterrupt`、`SystemExit` 继承 `BaseException` 而非 `Exception`，不会被捕获；也正因如此不该裸 `except:`。
- **“`finally` 中的代码一定不会影响异常的传播”** → `finally` 里的 `return`/`raise` 会覆盖正在传播的异常；应只做清理动作。
- **“`__exit__` 返回什么都不影响异常”** → 返回真值会吞掉异常，这是资源管理代码里最容易掩盖错误的地方。

## 自查问题

1. 为什么在类体里定义的可变类属性会造成实例间“串数据”？正确的写法是什么？（见习题 `lang/python-programming/objects-exceptions#2`）
2. 为 `Point` 类实现了 `__eq__` 之后，为什么它不能用作 `set` 的元素？如何同时满足相等与哈希的契约？（见习题 `lang/python-programming/objects-exceptions#3`）
3. 菱形继承 `D(B, C)` 中 `super().__init__()` 的调用顺序是什么？请写出 MRO 并说明 C3 的作用。（见习题 `lang/python-programming/objects-exceptions#5`）
4. 有哪些代码写在 `finally` 块里会改变或吞掉正在传播的异常？（见习题 `lang/python-programming/objects-exceptions#4`）
5. `with open(...) as f:` 在块内抛异常时，文件还会被关闭吗？`__exit__` 如何决定异常是否继续传播？（见习题 `lang/python-programming/objects-exceptions#1`）
