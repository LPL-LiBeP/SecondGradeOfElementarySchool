---
id: lang/java-programming/exceptions-io
title: 异常、IO 与序列化
subject: lang
course: Java 程序设计
courseSlug: java-programming
order: 4
difficulty: 2
prerequisites: [lang/java-programming/classes-interfaces]
related: [lang/java-programming/build-modern-java]
tags: [异常, try-with-resources, 文件IO, NIO, 序列化]
---

# 异常、IO 与序列化

## 定位

程序失败时如何报告与恢复（异常），以及如何与外部世界交换字节（I/O 与序列化），是“从玩具程序到真实应用”的两道门槛。本章以 Java 17 的 `java.io` 与 `java.nio.file` 为主，强调资源释放、字符编码与反序列化安全——这些正是生产事故的高发区。

## 知识清单

- `Throwable` 层次：`Error`、`Exception`、`RuntimeException`；受检与非受检异常
- `try`/`catch`/`finally`、多异常捕获、异常匹配顺序
- try-with-resources、`AutoCloseable`、被抑制的异常
- `throws`、异常链（`getCause`）、自定义异常、重写方法时的异常约束
- 字节流与字符流：`InputStream`/`OutputStream`、`Reader`/`Writer`
- 缓冲、字符编码、`InputStreamReader`/`OutputStreamWriter`
- `Path`/`Files`（NIO.2）：读写、遍历、复制、删除与原子移动
- `Files.lines` 的流式读取与关闭；`FileChannel`/`ByteBuffer` 概览
- 序列化：`Serializable`、`serialVersionUID`、`transient`、`static` 与版本兼容
- 反序列化的安全风险；JSON 等格式的第三方方案

## 核心内容

### 1. 异常层次与受检异常

`Throwable` 分为 `Error`（JVM 层面的严重问题，如 `OutOfMemoryError`、`StackOverflowError`，通常不应捕获）与 `Exception`。`Exception` 下 `RuntimeException` 及其子类（`NullPointerException`、`IllegalArgumentException`、`IndexOutOfBoundsException`）是**非受检异常**，编译器不强制处理；其余 `Exception` 子类（`IOException`、`SQLException`、`InterruptedException`）是**受检异常**，方法要么用 `try/catch` 处理，要么在签名中用 `throws` 声明。受检异常是 Java 的设计选择：它把“可恢复的外部失败”纳入类型系统，但也常导致过度捕获与 `throws Exception` 的滥用。

方法重写时，子类方法声明的受检异常不能比父类更宽（否则调用方无法只按父类签名处理）；非受检异常不受此限制。

### 2. try/catch/finally 与资源管理

`try` 块抛出的异常按 `catch` 子句书写顺序匹配，先具体后宽泛，否则编译报“已被捕获”。`finally` 无论是否异常都会执行，用于清理；但 `finally` 中 `return`/`throw` 会覆盖原有异常或返回值，应避免。捕获异常后不要空 `catch` 块静默吞掉，至少记录日志或包装重抛；也不要在 `catch` 里用宽泛的 `Exception` 把程序 bug 与业务失败混为一谈。

```java
try {
    int n = Integer.parseInt(text);
    System.out.println(10 / n);
} catch (NumberFormatException | ArithmeticException e) {   // 多异常捕获
    System.err.println("输入无效: " + e.getMessage());
}
```

try-with-resources 用于自动关闭实现 `AutoCloseable` 的资源，关闭顺序与创建顺序相反；如果业务体与 `close` 都抛异常，`close` 的异常会被 `addSuppressed` 附加到主异常上，不会覆盖它。Java 9 起可把已在外部声明的变量放进 `try (res)`。自定义资源只需实现 `close()` 即可被这样管理。

### 3. 异常链与自定义异常

在 `catch` 中抛出另一异常时，应保留原因：`throw new DataLoadException("加载失败", e)`，构造器调用 `super(msg, cause)`；这样 `getCause()` 能拿到原始异常与堆栈。隐式地“丢异常”会让排查丢失根因。自定义异常一般继承 `Exception`（受检）或 `RuntimeException`（非受检），为同一模块定义基类便于按类别捕获，同时携带必要的结构化信息（如字段名、行号）。不要用异常做正常的控制流（例如把 `NoSuchElementException` 当作循环终止条件），这既慢又掩盖了真正的错误。

### 4. 字节流、字符流与编码

`InputStream`/`OutputStream` 面向字节，`Reader`/`Writer` 面向字符。`FileInputStream`→`FileReader`（自动按平台默认字符集解码，**危险**）：平台默认编码在 Windows 中文环境可能是 GBK，而文件实际是 UTF-8，会出现乱码或 `MalformedInputException`。可靠做法是显式指定 `StandardCharsets.UTF_8`：`new InputStreamReader(in, StandardCharsets.UTF_8)`、`Files.readString(path, UTF_8)`。`BufferedReader`/`BufferedWriter` 提供缓冲，`readLine` 按行读，显著减少系统调用。`PrintWriter` 可方便地格式化写入，但默认会自动刷新行为容易让人误解，应显式 `flush()` 或依赖 try-with-resources 关闭。

`java.io.File` 是较旧的文件 API；NIO.2 的 `Path`（`Path.of("a", "b.txt")`）与 `Files` 工具更完整：`Files.readString`/`writeString`（Java 11）、`readAllLines`、`newBufferedReader`/`newBufferedWriter`、`lines`（返回惰性 `Stream<String>`，**必须用 try-with-resources 关闭**）、`walk` 遍历目录、`copy`/`move`（可带 `StandardCopyOption.REPLACE_EXISTING`、`ATOMIC_MOVE`）、`createDirectories`、`deleteIfExists`。注意 `Files.lines` 与 `Files.walk` 持有文件句柄，忘记关闭会泄漏。`RandomAccessFile` 支持任意位置读写；`FileChannel` + `ByteBuffer` 提供大文件与零拷贝、内存映射（`FileChannel.map`）等底层能力。非阻塞 I/O（`Selector`、`SocketChannel`）属于 NIO 的另一面，网络编程再展开。

### 5. 序列化

Java 原生序列化把对象图转换为字节流：`ObjectOutputStream.writeObject(obj)` 写出，`ObjectInputStream.readObject()` 读回。类需实现标记接口 `java.io.Serializable`，否则抛 `NotSerializableException`；建议显式声明 `private static final long serialVersionUID = 1L;`，否则编译器按类结构计算默认值，字段稍有变动就会导致 `InvalidClassException`。`transient` 字段不参与序列化（反序列化后为默认值）；`static` 字段属于类，不序列化。父类若未实现 `Serializable`，其无参构造器会在反序列化时被调用。`Externalizable` 提供自定义读写。序列化保留对象的循环引用与共享引用，这些都由流中的句柄机制处理。

**安全警告**：反序列化会依据流中的数据构造任意类型并执行其 `readObject`/`readResolve`，对不可信输入反序列化可能导致远程代码执行；Java 官方也在推进从语言中移除原生序列化，新系统应优先使用 JSON、Protobuf 等跨语言格式。JSON 不由 JDK 标准库提供，常用 Jackson 或 Gson；`record` 天然可被主流 JSON 库支持。如果确实需要原生序列化，可配置 `ObjectInputFilter` 白名单限制可反序列化的类。

## 关键推导与直觉

- **受检异常为什么存在**：编译器要求调用方对可能发生的 I/O 失败做出选择（处理或声明），把“可能失败”放进方法签名；`RuntimeException` 多表示编程错误（空指针、越界），不应强迫每个调用者处理，所以不强制检查。
- **关闭时异常的传播顺序**：try-with-resources 把业务异常记为主异常，把 `close` 抛出的异常 `addSuppressed` 上去，`getSuppressed()` 可查；这样既保留首因，又不丢失清理失败的证据。
- **字符出错的两个环节**：读文件是“字节 →（按字符集解码）→ 字符”，写文件是“字符 →（按字符集编码）→ 字节”。两端字符集必须一致；不一致时抛出 `MalformedInputException` 或产生乱码。

## 常见误区

- **“`IOException` 可以不管，编译器也不管”** → `IOException` 是受检异常，必须捕获或用 `throws` 声明；忽略编译不通过。
- **“`finally` 里的代码不会影响异常”** → `finally` 中的 `return`/`throw` 会替换正在传播的异常或返回值；只做清理。
- **“`try-with-resources` 里业务异常和关闭异常只会留下一个”** → 关闭异常作为 suppressed 保留在主异常上，可通过 `getSuppressed()` 查到。
- **“文本文件用默认编码读就行”** → 平台默认编码可能与文件编码不同，跨平台读写成乱码；显式指定 `StandardCharsets.UTF_8`。
- **“`Serializable` 是安全、稳定的持久化格式”** → 类的字段变化会导致版本不兼容，且反序列化不可信数据有 RCE 风险；应声明 `serialVersionUID`、避免对外暴露反序列化入口。
- **“`transient` 与 `static` 字段都会被序列化”** → 两者都不被序列化；`transient` 反序列化后是默认值。

## 自查问题

1. Java 中哪些异常是受检异常？为什么 `IOException` 必须显式处理或声明，而 `IllegalArgumentException`、`NullPointerException` 不必？（见习题 `lang/java-programming/exceptions-io#1`）
2. try-with-resources 中业务代码与 `close()` 都抛异常时，哪个是主异常？另一个去了哪里？（见习题 `lang/java-programming/exceptions-io#2`）
3. `new String(bytes)` 与 `new String(bytes, StandardCharsets.UTF_8)` 有什么区别？为什么跨平台读写文本和网络数据要显式指定字符集？（见习题 `lang/java-programming/exceptions-io#3`）
4. `Files.lines(path)` 为什么建议放进 try-with-resources？不关闭会怎样？（见习题 `lang/java-programming/exceptions-io#4`）
5. `serialVersionUID`、`transient` 各解决什么问题？为什么不应把 Java 原生序列化用于不可信输入？（见习题 `lang/java-programming/exceptions-io#5`）
