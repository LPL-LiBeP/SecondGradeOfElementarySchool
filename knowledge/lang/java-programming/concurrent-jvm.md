---
id: lang/java-programming/concurrent-jvm
title: 多线程与并发
subject: lang
course: Java 程序设计
courseSlug: java-programming
order: 5
difficulty: 3
prerequisites: [lang/java-programming/collections-generics, lang/java-programming/exceptions-io]
related: [cs/operating-systems/synchronization]
tags: [线程, 线程池, 锁, 并发集合, 内存模型]
---

# 多线程与并发

## 定位

并发是 Java 的核心竞争力，也是缺陷最隐蔽的领域。Java 内存模型规定了线程间何时能看到彼此的修改；`synchronized`、`volatile`、原子类、并发容器与线程池是建立在这套规则上的工具。学习本章要始终问两个问题：共享了什么状态？靠什么建立可见性与原子性？以 Java 17 为基线，Java 21 的虚拟线程只作提示。

## 知识清单

- 线程的创建、启动、生命周期、中断与守护线程
- 共享可变状态与竞态；happens-before 与可见性、有序性
- `synchronized` 与内置锁；`volatile` 的语义与局限
- `wait`/`notifyAll`；`ReentrantLock`、`Condition`、读写锁
- 原子类与 CAS；`LongAdder`；ABA 问题
- 死锁的成因、预防与诊断
- 并发集合：`ConcurrentHashMap`、`CopyOnWriteArrayList`、阻塞队列
- `ExecutorService` 与线程池参数、拒绝策略、`Future`
- `CompletableFuture` 的组合式异步
- 不可变对象、安全发布、`ThreadLocal`、双重检查锁

## 核心内容

### 1. 线程基础

继承 `Thread` 重写 `run()`，或把 `Runnable`（无返回值） / `Callable<V>`（有返回值、可抛受检异常）传给 `Thread`/线程池；调用 `start()` 才会创建新线程并执行 `run()`，直接调用 `run()` 只是当前线程的一次普通方法调用。`Thread.sleep`、`join`、`wait` 等可被中断，抛出 `InterruptedException`；`interrupt()` 只是设置中断标志，阻塞方法会因此抛出异常并清除标志，协作式取消的正确做法是捕获后恢复中断状态（`Thread.currentThread().interrupt()`）或向上抛出。`setDaemon(true)` 的守护线程不阻止 JVM 退出。线程状态包括 NEW、RUNNABLE、BLOCKED、WAITING、TIMED_WAITING、TERMINATED。

### 2. Java 内存模型（JMM）

每个线程有自己的工作内存（可理解为寄存器/缓存），共享变量通过主内存交互。若没有同步，一个线程写入的值可能长期对其他线程不可见，编译器与 CPU 还可能重排序。JMM 用 **happens-before** 定义可见性保证：① 程序次序规则（同一线程内按代码顺序）；② 监视器锁规则（对同一锁的解锁先于后续加锁）；③ `volatile` 写先于后续读；④ 线程 `start()` 先于该线程中的操作；⑤ 线程中的所有操作先于其他线程检测到该线程 `join()` 返回；⑥ 传递性。只要存在 happens-before，前面的写对后面的读可见。

`volatile` 保证可见性与禁止特定重排序（写后读不能换序），但**不保证复合操作的原子性**：`counter++` 是读-改-写三步，两个线程仍可能丢失更新。`synchronized` 同时保证互斥与可见性。

```java
class Counter {
    private int count;                       // 必须被同一把锁保护
    public synchronized void inc() { count++; }
    public synchronized int get() { return count; }
}
```

### 3. 锁、wait/notify 与死锁

`synchronized(obj)` 或 `synchronized` 实例方法锁的是 `this`，静态同步方法锁的是 `Class` 对象。锁可重入：同一线程再次获取不阻塞。`wait()` 释放锁并等待被 `notify()/notifyAll()` 唤醒；它必须在持有该对象锁时调用，且应放在 `while (!condition) obj.wait();` 循环里，以防御虚假唤醒与通知丢失。`notify` 只唤醒一个线程，可能唤醒不满足条件的线程；通常用 `notifyAll`。

`java.util.concurrent.locks.ReentrantLock` 提供 `tryLock`、可中断加锁、公平锁与多个 `Condition`；必须在 `finally` 中 `unlock()`，否则异常会永久持锁。`ReentrantReadWriteLock` 允许读并发、写独占。**死锁**常见于两个线程以相反顺序获取两把锁，或持锁时等待另一线程；预防手段包括固定全局加锁顺序、缩小临界区、用 `tryLock(timeout)`、避免在持锁时调用外部回调。用 `jstack` 或 `ThreadMXBean.findDeadlockedThreads()` 诊断。

### 4. 原子类与并发集合

`AtomicInteger`、`AtomicReference` 等基于 CAS（比较并交换）实现无锁更新：`incrementAndGet()` 在循环中“读旧值、算新值、CAS 写入，失败则重试”。CAS 只保证单个变量的原子性，多个变量的不变式仍需锁；**ABA 问题**指值由 A 改为 B 又改回 A，CAS 误以为没变，`AtomicStampedReference` 用版本号解决。高并发计数可用 `LongAdder`（分段累加，`sum()` 读取时合并）。

`HashMap`、`ArrayList` 非线程安全；`Hashtable`、`Vector` 与 `Collections.synchronizedXxx` 是粗粒度锁，性能差。`ConcurrentHashMap` 以桶为单位做 CAS/细粒度锁：不允许 `null` 键值，迭代器是**弱一致**的（不抛 `ConcurrentModificationException`，但可能看不到遍历开始后的更新）；复合操作应使用其原子方法（`computeIfAbsent`、`merge`、`putIfAbsent`）。`CopyOnWriteArrayList` 写时复制，适合读多写极少的场景。`BlockingQueue`（`ArrayBlockingQueue`、`LinkedBlockingQueue`、`PriorityBlockingQueue`）在队空/队满时阻塞生产者或消费者，是生产者-消费者模式的首选。

### 5. 线程池与 CompletableFuture

线程创建与销毁有成本，资源必须复用并限制数量。`ExecutorService pool = Executors.newFixedThreadPool(4);` 提交任务返回 `Future`；`pool.shutdown()` 允许已提交任务完成，`shutdownNow()` 尝试中断并返回未执行任务；线程池不关闭会让 JVM 无法退出（非守护线程）。`ThreadPoolExecutor` 的核心参数：核心线程数、最大线程数、工作队列、线程工厂、拒绝策略（`AbortPolicy` 默认抛 `RejectedExecutionException`、`CallerRunsPolicy`、`DiscardPolicy`、`DiscardOldestPolicy`）。固定大小无界队列（`LinkedBlockingQueue`）在任务无限提交时可能 OOM；`Executors.newFixedThreadPool`/`newCachedThreadPool` 因队列或线程数无界，都不适合直接用于不可控任务量。CPU 密集任务线程数接近核数，I/O 密集可更大并用基准测试确定。

`CompletableFuture.supplyAsync(() -> fetch())` 默认在 `ForkJoinPool.commonPool()` 执行，`thenApply`（转换）、`thenCompose`（展平另一个异步任务）、`thenCombine`、`exceptionally`、`handle`、`whenComplete` 支持非阻塞组合。默认公共池线程数有限，阻塞任务应显式传入自定义 `Executor`。`Future.get(timeout, unit)` 是阻塞的，`cancel(true)` 对未开始的任务可取消。

### 6. 安全发布与 ThreadLocal

对象“发布”指让其引用可被其他线程访问。安全发布方式：在静态初始化器中初始化；把引用写入 `volatile` 字段或 `final` 字段；在锁保护下写入；通过线程安全的容器。**双重检查锁**单例必须给实例字段加 `volatile`，否则另一个线程可能看到未初始化完的对象（构造器中的写被重排到引用发布之后）。不可变对象天然线程安全：`final` 字段、不暴露可变内部状态（`List.copyOf`、`Collections.unmodifiableList`、`record` 的只读组件）。`ThreadLocal` 为每个线程保存独立副本，适合非线程安全的工具（如 `SimpleDateFormat`、请求上下文）；线程池中线程被复用，使用后必须 `remove()`，否则残留值导致脏读或内存泄漏。

## 关键推导与直觉

- **happens-before 的传递性**：线程 A 写 `x` 后释放锁，线程 B 获得同一把锁后读 `x`，由锁规则与传递性可知 B 看到 A 的写；这也解释了为什么“只加读不加写”或读写用不同锁都会破坏可见性。
- **volatile 为什么不够**：`count++` 包含读取、加一、写回，两个线程可能都读到旧值再各自加一，结果只加了 1。`volatile` 只能保证读到最新值，不能原子化整个序列；用 `AtomicInteger`、`LongAdder` 或锁。
- **为什么 `ConcurrentHashMap` 的 `putIfAbsent` 优于“先 get 再 put”**：两个线程可能同时通过 `get` 的判定并各自 `put`，导致后写覆盖先写；并发容器的原子方法把“检查并写入”合并为一个原子操作。

## 常见误区

- **“`volatile` 能替代 `synchronized` 保证原子性”** → `volatile` 只保证可见性与有序性，`i++`、`if (a==null) a=new A()` 等复合操作仍需原子化手段。
- **“`HashMap` 读不写就不会出错”** → 其他线程结构修改会让读取方看到不一致状态，甚至（历史上）触发死循环/数据损坏；线程安全要用 `ConcurrentHashMap`。
- **“`wait` 被唤醒就一定条件成立”** → 存在虚假唤醒，通知也可能早于等待；必须在 `while` 循环里重新检查条件。
- **“`ExecutorService` 用完不必关闭”** → 非守护线程会阻止 JVM 退出，任务与资源持续占用；应 `shutdown()` 并 `awaitTermination`。
- **“`CompletableFuture.thenApply` 一定在提交线程执行”** → 不指定执行器时通常在完成任务的线程或公共池中执行，线程上下文可能变化；阻塞任务应显式传 `Executor`。
- **“双重检查锁无需 `volatile` 也安全”** → 缺少 `volatile` 时存在指令重排，可能读到只完成部分构造的对象。

## 自查问题

1. `volatile int count;` 配合两个线程各执行 1000 次 `count++`，最终结果一定是 2000 吗？为什么？（见习题 `lang/java-programming/concurrent-jvm#1`）
2. 为什么 `wait()` 应写在 `while (!condition) wait();` 中而不是 `if` 中？`notifyAll` 与 `notify` 有何区别？（见习题 `lang/java-programming/concurrent-jvm#2`）
3. `corePoolSize=2`、`maximumPoolSize=4`、有界队列容量为 10 的线程池连续提交 20 个任务：`execute` 何时才创建超出核心数的线程？哪些任务会被接受、何时触发拒绝策略？（见习题 `lang/java-programming/concurrent-jvm#3`）
4. 一个线程写 `h.value = 42`、主线程随即读取 `h.value`，为什么可能读到 `0`？`int` 写是原子的，为什么仍不够？给出至少两种修复。（见习题 `lang/java-programming/concurrent-jvm#4`）
5. `CompletableFuture.thenApply` 与 `thenCompose` 的区别是什么？为什么把阻塞 I/O 直接交给默认 `supplyAsync` 有风险，甚至可能死锁？（见习题 `lang/java-programming/concurrent-jvm#5`）
