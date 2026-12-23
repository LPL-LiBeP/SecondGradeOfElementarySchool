---
id: lang/python-programming/files-data-stdlib
title: 文件、数据格式与标准库
subject: lang
course: Python 程序设计
courseSlug: python-programming
order: 5
difficulty: 2
prerequisites: [lang/python-programming/objects-exceptions]
related: [lang/python-programming/testing-concurrency]
tags: [文件IO, CSV, JSON, datetime, 正则表达式]
---

# 文件、数据格式与标准库

## 定位

程序要与真实数据打交道：读写磁盘、解析配置文件、处理带时区的时间、从日志中抽取字段。“会用标准库”往往是写出可维护脚本的分水岭。本节以业务中最常见的文件 I/O、CSV/JSON、`datetime` 与 `re` 为主线，并梳理 `pathlib`、`collections` 等高频模块。基线为 Python 3.12。

## 知识清单

- 打开文件：`open` 的模式、编码、文本与二进制、缓冲与关闭
- 文本行读取、迭代文件、写入、换行符与 `newline` 的处理
- `pathlib.Path`：路径拼接、`exists`、`mkdir`、`glob`、读写快捷方法
- CSV：`csv.reader`、`csv.writer`、`DictReader`、`DictWriter`、方言与 BOM
- JSON：`json.dumps`/`loads`、`ensure_ascii`、`indent`、`default`、类型映射与限制
- `datetime`：`date`、`datetime`、`timedelta`、朴素时间与带时区时间、时间戳、格式化
- 正则表达式：`re.match`/`search`/`fullmatch`/`findall`/`finditer`/`sub`、分组、原始字符串
- 常用标准库：`collections`（`Counter`、`defaultdict`、`deque`、`namedtuple`）、`os`/`sys`、`math`、`random`、`argparse`

## 核心内容

### 1. 文件读写

`open(path, mode, encoding=None, newline=None)` 返回文本文件对象（默认 mode `"r"`）。模式：`r` 只读（文件不存在抛 `FileNotFoundError`）、`w` 截断写入、`a` 追加、`x` 独占创建（已存在则失败）、`+` 读写；加 `b` 为二进制模式。**文本模式务必显式指定 `encoding`**（通常 `"utf-8"`），否则使用平台默认编码，跨平台不可复现。文本模式会做换行符转换，`newline=""` 关闭通用换行转换，CSV 模块要求如此使用。

```python
from pathlib import Path

p = Path("notes.txt")
p.write_text("第一行\n第二行\n", encoding="utf-8")
with p.open("r", encoding="utf-8") as f:
    for line in f:                 # 逐行迭代，不一次性读入内存
        print(line.rstrip("\n"))
```

文件对象本身是上下文管理器，`with` 保证即使发生异常也会关闭；在 CPython 中也可依赖引用计数及时回收，但不能把它当规范。二进制模式返回 `bytes`，`b"abc"` 与 `"abc"` 不可混用，需 `encode`/`decode`。`read(size)` 读最多 `size` 个字符/字节；`readlines()` 会把整个文件读进列表，大文件应直接迭代文件对象或用 `readline()`。写入后要 `flush()`/`close()` 才会落盘，也可以用 `seek(0)` 回到开头再读。`pathlib` 的 `exists()`、`mkdir(parents=True, exist_ok=True)`、`glob("*.csv")`、`write_text/ read_text` 让路径操作比字符串拼接安全。

### 2. CSV 与 JSON

CSV 是逗号分隔的表格文本，字段含逗号、引号或换行时需转义。标准库 `csv` 处理这些细节，**不要用 `line.split(",")`** 手写解析。必须用 `newline=""` 打开文件避免 Windows 下多出空行；`csv.reader`/`writer` 操作行列表，`DictReader`/`DictWriter` 以表头为键；`writer.writeheader()` 输出表头。含中文的 Excel 常带 BOM，可用 `encoding="utf-8-sig"` 读取；`csv` 不是数据库也不是完整格式，字段类型一律是字符串。

JSON 是分层的数据交换格式。`json.dumps(obj, ensure_ascii=False, indent=2)` 生成字符串，`json.loads` 反向解析；`json.dump`/`json.load` 直接读写文件对象。映射规则：dict → object，list/tuple → array，str/int/float/bool/None 对应 JSON 类型；tuple 解析回来会变 list，dict 的键必须是字符串。Python 对象（如 `datetime`）不能直接序列化，需传 `default=` 转换器或先转成字符串；`ensure_ascii=True`（默认）会把中文转成 `\uXXXX`，只是显示差异，解析后内容相同。JSON 不支持注释和尾逗号。解析外部 JSON 时注意大小与嵌套深度，`json.loads` 对重复键采用最后一个值。

### 3. 日期与时间

`datetime` 模块提供 `date`（年月日）、`time`（时分秒微秒）、`datetime`（日期+时间）与 `timedelta`（时长）。时间分两类：**朴素（naive）**不带时区信息，**感知（aware）**带 `tzinfo`。两者不能直接比较或相减，否则抛 `TypeError`。做跨时区业务应统一存 UTC 的感知时间，展示时再转本地时区；`datetime.now(timezone.utc)` 获取 UTC，`astimezone(ZoneInfo("Asia/Shanghai"))` 转换（`zoneinfo` 需系统时区数据库）。`datetime.fromisoformat()`/`isoformat()` 做 ISO 8601 互转，`strptime`/`strftime` 做自定义格式解析与输出，方向容易记反。`timestamp()` 返回 POSIX 时间戳；`timedelta` 可与日期相加。夏令时切换时段，附加/减去 `timedelta` 用墙上时间可能不唯一，应使用感知时间并 `fold`/时区库处理。

### 4. 正则表达式

`re` 中 `match` 只从字符串开头匹配，`search` 扫描任意位置，`fullmatch` 要求整体匹配；`findall` 返回所有匹配（有分组时返回分组），`finditer` 返回带位置信息的匹配对象；`sub` 替换，`split` 分割。正则字符串一律用原始字符串 `r"..."`，避免 `\d`、`\s` 被 Python 字符串转义。`\d`、`\w`、`\s` 在 Unicode 下默认匹配 Unicode 字符，若只想要 ASCII 可加 `re.ASCII`；`^`/`$` 默认匹配整个字符串两端（`re.M` 使其匹配每行），`fullmatch` 更直观。量词默认**贪婪**，`.*?` 惰性。`(?:...)` 非捕获分组，`(?P<name>...)` 命名分组，匹配后用 `m.group("name")` 读取；`match.group(1)` 越界会抛 `IndexError`。模式应预先 `re.compile` 以复用；正则对回溯型引擎可能是指数复杂度，避免嵌套量词 `(a+)+` 与不受限的 `.*.*`，必要时改用字符串方法或限定输入长度。

### 5. 常用容器与系统模块

`collections.Counter` 计数（`most_common`）；`defaultdict(factory)` 在访问缺失键时自动创建默认值；`deque` 支持两端 $O(1)$ 增删，`deque(maxlen=n)` 是滑动窗口；`namedtuple` 生成带字段名的轻量元组。`os` 提供环境变量、目录遍历等，`sys.argv` 是命令行参数列表，复杂命令行用 `argparse`。`math` 有 `isqrt`、`gcd`、`log`、`pi`；`random` 生成伪随机数（不是密码学安全，安全用途用 `secrets`）。`Fraction`/`Decimal` 位于 `fractions`/`decimal`。

## 关键推导与直觉

- **为什么文本写入要指定编码**：磁盘上的字节序列与内存中的 `str` 之间靠编码表转换；不指定就用 `locale.getpreferredencoding()`，Windows 上常是 GBK，导致 UTF-8 文件读失败（`UnicodeDecodeError`）。
- **CSV 与 `newline=""`**：CSV 规范用 CRLF 分隔记录；Python 文本模式的通用换行会把 `\r\n` 与 `\n` 统一，CSV reader 需要自己看到原始的换行，所以必须关闭转换。
- **朴素时间与感知时间**：`datetime(2024,1,1,8,0)` 不带时区，它只是“墙上时刻”；要比较、排序或跨时区换算，必须让它带上 `tzinfo`，否则“8 点”在不同地区是不同的绝对时刻。

## 常见误区

- **“用 `open` 不写 encoding 也没问题”** → 平台默认编码可能不是 UTF-8，Windows 上会导致读写乱码或 `UnicodeDecodeError`；应显式写 `encoding="utf-8"`。
- **“CSV 就是按逗号 split”** → 字段可含逗号、引号、换行，必须用 `csv` 模块，且用 `newline=""` 打开。
- **“`json.loads` 能还原所有 Python 类型”** → tuple 变 list、集合与自定义对象无法直接表示；序列化前要转换，反序列化时键都是字符串。
- **“`datetime.now()` 就是 UTC 时间”** → 它返回本地时间；跨时区应使用 `datetime.now(timezone.utc)`，否则时间差计算会错误。
- **“`re.match` 会匹配字符串中任意位置”** → `match` 只从开头匹配，任意位置用 `search`，要求整体匹配用 `fullmatch`。
- **“给文件写完不 close 也没事”** → 数据可能仍在缓冲区，程序异常退出会丢失；必须用 `with` 或显式 `close()`。

## 自查问题

1. 为什么读 CSV 文件时要写 `open(..., newline="")`？如果漏掉会在 Windows 上出现什么现象？（见习题 `lang/python-programming/files-data-stdlib#2`）
2. 如何判断两个 `datetime` 能否直接相减？带时区与不带时区的时间差怎样正确计算？（见习题 `lang/python-programming/files-data-stdlib#5`）
3. `json.dumps(obj, ensure_ascii=False)` 与默认行为有什么区别？为什么中文会变成 `\u4e2d`？（见习题 `lang/python-programming/files-data-stdlib#1`）
4. 正则表达式 `\d+` 写在普通字符串与原始字符串里有什么区别？`re.match` 与 `re.search` 的结果为何不同？（见习题 `lang/python-programming/files-data-stdlib#3`）
5. 要保留一个“最后 N 条日志”的滑动窗口，用 `list` 还是 `collections.deque`？二者复杂度差在哪里？（见习题 `lang/python-programming/files-data-stdlib#4`）
