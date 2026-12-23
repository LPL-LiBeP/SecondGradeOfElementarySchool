---
id: lang/python-programming/testing-concurrency
title: 测试、并发与项目管理
subject: lang
course: Python 程序设计
courseSlug: python-programming
order: 6
difficulty: 3
prerequisites: [lang/python-programming/iterators-generators, lang/python-programming/files-data-stdlib]
related: [cs/operating-systems/synchronization]
tags: [pytest, 线程, asyncio, 虚拟环境, 打包]
---

# 测试、并发与项目管理

## 定位

课程收尾：把代码从“能跑”推进到“可靠、可维护、可交付”。测试守护行为，虚拟环境与打包固定依赖，并发模型决定程序在多核与 I/O 等待下如何扩展。尤其要澄清一个常见误解：Python 的线程并非对任何任务都能带来并行加速，选择线程、进程还是协程取决于任务是 CPU 密集还是 I/O 密集。基线为 Python 3.12。

## 知识清单

- pytest：测试发现、`assert`、`pytest.raises`、`parametrize`、fixture 与 teardown
- `unittest` 基本结构；测试隔离、`tmp_path`、`monkeypatch`
- 虚拟环境 `venv`、`pip`、`requirements.txt`、`pyproject.toml`、可复现依赖
- 线程 `Thread`、`Lock`、`RLock`、`Queue`；GIL 的适用范围
- `concurrent.futures`：线程池、进程池、`submit`/`map`、`Future.result`
- `multiprocessing` 的数据拷贝、可序列化约束与 Windows 的 `spawn` 启动方式
- `asyncio`：事件循环、协程、`await`、`create_task`、`gather`、超时
- CPU 密集与 I/O 密集的模型选择；共享状态的竞态与加锁

## 核心内容

### 1. 测试与工程环境

pytest 自动发现 `test_*.py` 中的 `test_*` 函数，直接使用内置 `assert`（失败时给出表达式中间值），无需 `assertEqual` 系列。`pytest.raises(ZeroDivisionError)` 作为上下文管理器断言异常；`@pytest.mark.parametrize("x,expected", [...])` 用一张表生成多组用例。**fixture** 是用 `@pytest.fixture` 装饰的函数，测试把其名字写成参数即可注入；`yield` 之前的代码是准备，之后的代码是清理（即使测试失败也会执行）。内置 fixture 如 `tmp_path` 提供独立临时目录，`monkeypatch` 临时替换环境变量或函数，测试结束后自动还原，避免用例间互相污染。

每个测试应只验证一个行为，不依赖执行顺序与真实网络/系统时钟。使用 `venv` 创建隔离环境（`python -m venv .venv`），`pip install -e .` 安装当前项目；依赖写入 `pyproject.toml` 并用锁文件或精确版本固定，避免“在我机器上能跑”。打包用 `python -m build` 生成 wheel/sdist，`pip` 只应是安装入口而不是构建依赖的唯一来源。

```python
import pytest

def safe_div(a, b):
    if b == 0:
        raise ZeroDivisionError("b 不能为 0")
    return a / b

@pytest.mark.parametrize("a,b,expected", [(6, 2, 3.0), (10, 5, 2.0)])
def test_div(a, b, expected):
    assert safe_div(a, b) == expected

def test_zero():
    with pytest.raises(ZeroDivisionError):
        safe_div(1, 0)
```

### 2. 线程与 GIL

CPython 的**全局解释器锁**（GIL）保证同一时刻只有一个线程执行 Python 字节码，因此纯 Python 的 CPU 密集循环用多线程无法获得多核并行。但线程在阻塞式 I/O（`socket`、文件读写、`time.sleep`）以及 C 扩展释放 GIL（NumPy 的部分运算）时可以切换，所以 **I/O 密集**任务仍能从线程并发中受益。GIL 也**不保证** `x += 1` 这类读-改-写操作是原子的：字节码层面可能交错，共享可变状态仍需同步。

`threading.Thread(target=fn, args=(...))` 创建线程，`start()` 启动，`join()` 等待结束；`threading.Lock` 用 `with lock:` 保护临界区，`RLock` 允许同一线程重入，`threading.Queue` 是线程安全的 FIFO，常用于生产者-消费者。避免在多线程里修改同一列表/字典；优先“不共享”（每线程独立数据）或“不可变共享”，再考虑加锁。死锁的典型来源是锁顺序不一致或持锁时阻塞等待另一把锁。

```python
from concurrent.futures import ThreadPoolExecutor

def square(x):
    return x * x

with ThreadPoolExecutor(max_workers=4) as pool:
    print(list(pool.map(square, range(5))))   # [0, 1, 4, 9, 16]
```

`ThreadPoolExecutor.map` 按输入顺序返回结果；`submit` 返回 `Future`，用 `future.result(timeout=...)` 取结果或捕获异常（异常在调用 `result()` 时才重新抛出）。CPU 密集的并行要用 `ProcessPoolExecutor`/`multiprocessing`：每个进程有独立解释器，绕过 GIL，但参数与返回值必须可 pickle，且创建进程有开销。Windows 与 macOS 默认用 `spawn` 启动子进程，入口脚本必须放在 `if __name__ == "__main__":` 下面，否则子进程导入时会递归创建进程。

### 3. asyncio

`asyncio` 是单线程内的事件循环 + 协程协作式并发。用 `async def` 定义的协程函数调用后得到协程对象，必须在事件循环中运行（`asyncio.run(main())`）；`await` 挂起当前协程并把控制权交还事件循环，待被等待的操作完成后再恢复。`asyncio.create_task(coro)` 把协程调度为并发任务，`asyncio.gather(*tasks)` 等待全部结果（`return_exceptions=True` 可收集异常而不取消其他任务）。协程里**不能直接调用阻塞函数**（如 `time.sleep`、同步网络请求）——它会阻塞整个事件循环；应使用 `await asyncio.sleep(...)`、异步库，或用 `asyncio.to_thread(blocking_fn, ...)` 把它丢到线程池。`asyncio.wait_for(coro, timeout=1)` 设置超时；`async with` 用于异步上下文管理器（如 `aiohttp` 会话），`async for` 用于异步迭代器。协程与生成器同源：`await` 只能在 `async def` 中使用。

### 4. 如何选择并发模型

先问任务是**受 CPU 限制还是受 I/O 等待限制**。CPU 密集且需要多核：多进程或把热循环交给 NumPy/C 扩展；I/O 密集且并发连接数有限：线程（简单）；I/O 密集且并发量大或需要精细超时控制：`asyncio`（需要异步生态支持）。`asyncio` 的并发是协作式的：一个忘了 `await` 的 CPU 循环会饿死其他任务。`threading` 受 GIL 影响但不影响阻塞 I/O 的并行等待。任何模型下，正确性都依赖对共享状态的处理：能用不可变数据与消息传递，就不要用锁。

## 关键推导与直觉

- **GIL 为何不等于线程安全**：GIL 只在字节码之间切换，`x += 1` 由加载、相加、写回多条字节码组成，线程可能在中间被换出；同理“检查再操作”的 `if key not in d: d[key] = ...` 也可能交错。
- **协程为何单线程也能并发**：协程在 `await` 处主动让出，事件循环在等待 I/O 时调度其他就绪协程；没有抢占和锁，但要求每个协程在挂起前不长时间占用 CPU。
- **`map` 结果为何有序**：`Executor.map` 按提交顺序缓存结果，即使后面的任务先完成也等前面；`as_completed` 则按完成顺序产出。

## 常见误区

- **“多线程能加速 Python 的数值计算”** → CPython 的 GIL 让纯 Python 字节码无法多核并行；CPU 密集应用进程池或 C 扩展。
- **“有 GIL 就不需要锁”** → GIL 不保护多字节码的复合操作，`+=`、检查后写入等仍可能竞态，共享可变状态需要 Lock 或改用原子操作的范围。
- **“在 async 函数里可以调用 `time.sleep`”** → 阻塞调用会卡住整个事件循环，应使用 `asyncio.sleep` 或 `asyncio.to_thread`。
- **“fixture 里的清理代码只有测试通过时才执行”** → `yield` fixture 的 teardown 在 setup 成功后无论测试通过或失败都会执行；setup 本身失败则不会。
- **“进程池函数不需要考虑序列化”** → 参数与返回值必须可 pickle，lambda、局部嵌套函数、打开的文件句柄等不能传。

## 自查问题

1. `x += 1` 在多线程下一定安全吗？GIL 保护了什么、没保护什么？（见习题 `lang/python-programming/testing-concurrency#1`）
2. 在 `async def` 协程里直接调用 `time.sleep(1)` 会发生什么？为什么应换成 `await asyncio.sleep(1)`？（见习题 `lang/python-programming/testing-concurrency#2`）
3. 用 `ProcessPoolExecutor` 提交一个 lambda 会怎样？Windows 上入口为何要加 `if __name__ == "__main__":`？（见习题 `lang/python-programming/testing-concurrency#3`）
4. `pytest.fixture` 中 `yield` 之后的代码在测试失败时还会执行吗？（见习题 `lang/python-programming/testing-concurrency#4`）
5. 单线程事件循环里两个任务都运行循环体内没有 `await` 的协程，为什么一个任务不会中途让出 CPU？若循环体中插入 `await asyncio.sleep(0)` 又为什么会丢失更新？（见习题 `lang/python-programming/testing-concurrency#5`）
