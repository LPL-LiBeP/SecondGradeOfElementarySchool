---
id: lang/java-programming/basics
title: Java 基础、类型与流程控制
subject: lang
course: Java 程序设计
courseSlug: java-programming
order: 1
difficulty: 1
prerequisites: []
related: [lang/java-programming/classes-interfaces]
tags: [JVM, 基本类型, 运算符, 控制结构, 输入输出]
---

# Java 基础、类型与流程控制

## 定位

这是 Java 课程的入口。与 Python 不同，Java 是静态类型、编译后运行在虚拟机上的语言：理解“源码 → 字节码 → JVM 执行”的链条、八大基本类型的取值范围、引用与对象的关系，是后面类与接口、集合、并发乃至 JVM 调优的共同基础。本文以 **Java 17（LTS）** 为基线，JDK 17 的 `javac`/`java` 即可运行全部示例。

## 知识清单

- JDK、JRE、JVM 的关系；`javac` 编译、`java` 启动、字节码与类路径
- 源文件结构、`main` 方法签名、包与 `import`、`var` 局部类型推断
- 八大基本类型及取值范围、字面量、默认值
- 包装类、自动装箱/拆箱、`Integer` 缓存、`==` 与 `equals`
- 类型转换与数值提升、整数溢出、浮点误差与 `BigDecimal`
- 运算符：算术、关系、逻辑短路、位运算、三元、`instanceof` 模式匹配
- 分支与循环：`if`、`switch`（传统与箭头形式）、`for`、增强 `for`、标签 `break`
- 数组：声明、初始化、`length`、多维数组、`Arrays` 工具
- `String` 不可变性、字符串常量池、`StringBuilder`
- 输入输出：`Scanner`、`System.out.printf`、命令行参数

## 核心内容

### 1. 从源码到 JVM

`.java` 源文件经 `javac` 编译为 `.class` 字节码，由 `java` 启动的 JVM 加载并解释/即时编译（JIT）执行；字节码与平台无关，JVM 屏蔽了操作系统差异。JDK 包含编译器与运行时，JRE 只有运行时，JVM 是执行引擎。自 Java 11 起可用 `java Hello.java` 直接启动单文件源码（内部仍编译到内存）。

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java 17!");
    }
}
```

`main` 必须是 `public static void`，参数为 `String[]`；同一个文件最多一个 `public` 顶层类且文件名必须与它相同。类路径（classpath）告诉 JVM 去哪里找类，多文件编译可用 `javac -d out src/*.java`。Java 10 引入的 `var` 只能用于局部变量且必须有初始化器：`var n = 10;` 的类型在编译期已确定为 `int`，它不是动态类型。

### 2. 基本类型与字面量

| 类型 | 位数 | 范围/说明 |
|---|---|---|
| `byte` | 8 | $-128 \sim 127$ |
| `short` | 16 | $-32768 \sim 32767$ |
| `int` | 32 | $-2^{31} \sim 2^{31}-1$，整数字面量默认类型 |
| `long` | 64 | 字面量加 `L`，如 `10000000000L` |
| `float` | 32 | 字面量加 `F`，约 7 位有效数字 |
| `double` | 64 | 默认浮点类型，约 15～17 位有效数字 |
| `char` | 16 | 无符号 UTF-16 代码单元 `'\u4e2d'` |
| `boolean` | — | `true`/`false`，不是整数 |

整数用补码表示，最大值加 1 会回绕为最小值，且默认**不报错**：`int x = Integer.MAX_VALUE; x++` 得 `-2147483648`。整数除法向零取整，`-7 / 2 == -3`，`%` 的结果符号与被除数相同，故为 `-1`。浮点遵循 IEEE 754，`0.1 + 0.2 == 0.3` 为 `false`，金额计算应使用 `BigDecimal`（由字符串构造）或整数“分”。局部变量必须显式初始化后才能使用；字段有默认值（`0`、`false`、`null`），局部变量没有。

### 3. 包装类、装箱与相等

每个基本类型有对应包装类：`Byte`、`Short`、`Integer`、`Long`、`Float`、`Double`、`Character`、`Boolean`。`Integer.parseInt("42")` 做解析，`Integer.toString(x)`/`String.valueOf(x)` 做转换；`Integer` 缓存 `-128～127` 的对象，所以该范围内 `Integer a = 127, b = 127; a == b` 为真，而 `128` 为假——**必须用 `equals` 比较包装类型的值**。引用类型的 `==` 比较引用地址，`equals` 比较内容；`String` 是典例。自动装箱在 `Integer i = 5`、集合 `List<Integer>` 中添加 `int` 时发生，拆箱 `int x = i` 遇到 `null` 会抛 `NullPointerException`；三元表达式中混用 `Integer` 与 `int` 也可能触发拆箱。装箱有分配开销，热循环中应使用基本类型或 `IntStream`。

### 4. 运算符与控制流

算术与位运算提升规则：`byte`/`short`/`char` 参与算术先提升为 `int`；`int` 与 `long` 运算结果为 `long`；与 `double` 运算结果为 `double`。窄化转换需显式强转并可能丢失精度：`(byte) 200 == -56`。`&&`/`||` 短路，`&`/`|` 对布尔值不短路；位运算符 `&`、`|`、`^`、`~`、`<<`、`>>`（算术右移）、`>>>`（无符号右移）。`instanceof` 在 Java 16 起支持模式匹配：`if (obj instanceof String s) { s.length(); }`，`s` 只在条件成立的分支可见。

传统 `switch` 若忘记 `break` 会向下贯穿（fall-through），Java 14 引入的箭头形式 `case 1 -> ...` 不会贯穿，且 `switch` 表达式必须穷尽或提供 `default`（Java 14 标准化的 switch 表达式用 `yield` 返回值）。循环有 `while`、`do-while`、`for`、增强 `for`（`for (int x : arr)` 遍历数组或 `Iterable`）。带标签的 `break outer;` 可跳出多层循环，但在工程中通常应重构为方法。

### 5. 数组与字符串

数组是**定长**的同类型元素序列，长度在创建时确定，通过 `arr.length` 读取；越界访问抛 `ArrayIndexOutOfBoundsException`。`new int[3]` 元素初始化为 0；`int[][]` 是数组的数组，各行的长度可以不同。`Arrays.toString`/`Arrays.equals`/`Arrays.sort`/`Arrays.copyOf` 是常用工具；数组的 `clone()` 是浅拷贝。把子类型数组赋给父类型数组是合法的（数组协变），但写入不兼容元素会在运行时抛 `ArrayStoreException`，这是泛型数组被禁止的原因之一。

`String` 不可变：每次拼接创建新对象，循环中拼接应使用 `StringBuilder`（单线程首选）。字符串字面量存放在**字符串常量池**，相同字面量共享同一对象；`new String("a")` 每次创建新对象，所以 `"a" == new String("a")` 为 `false`，`"a".equals(new String("a"))` 为 `true`。`split` 的参数是正则；`substring` 左闭右开；`equalsIgnoreCase`、`strip`、`isBlank`（Java 11）常用。字符串拼接 `+` 在编译期可折叠常量，运行期则用 `StringBuilder`（Java 9+ 由 JVM 的 `invokedynamic` 实现 `StringConcatFactory`，不必依赖编译器细节）。

### 6. 输入输出

`Scanner(System.in)` 提供 `nextInt()`、`nextLine()`、`nextDouble()` 等；注意 `nextInt()` 之后调用 `nextLine()` 会读到行尾剩余的换行符而返回空串，应再调用一次 `nextLine()` 消耗或用 `nextLine()` 统一读入后解析。`System.out.printf("%.2f%n", x)` 格式化输出，`%n` 是平台换行符；`args` 接收命令行参数。生产程序应使用 `BufferedReader`/`Scanner` 并关闭或走缓冲流，以提升 I/O 效率。

## 关键推导与直觉

- **补码与溢出**：$n$ 位有符号整数表示 $-2^{n-1}\sim 2^{n-1}-1$，加法按模 $2^n$ 回绕。所以 `Integer.MAX_VALUE + 1 == Integer.MIN_VALUE` 不是 bug 而是固定位宽运算的结果；也解释了为什么比较器里写 `return a - b` 可能溢出导致排序错误，应改用 `Integer.compare(a, b)`。
- **常量池与 `==`**：`==` 比较引用的值（地址），`equals` 才是按内容比较。字符串因常量池与编译期优化，字面量比较可能“碰巧”为真，但 `new`、拼接、`substring` 等结果可能是不同对象，所以字符串比较永远用 `equals`。
- **装箱缓存**：`Integer.valueOf(127)` 返回缓存对象、`valueOf(128)` 新建对象，这是规范允许的实现（JLS 要求 `-128..127` 至少被缓存）。因此判断相等不能用 `==`。

## 常见误区

- **“Java 的 `==` 和 `equals` 一样”** → 引用类型的 `==` 比地址，`equals` 比内容；`String`、`Integer` 都必须用 `equals`（或 `Objects.equals`）比较。
- **“`int` 溢出会抛异常”** → Java 整数溢出静默回绕，需要显式检查或用 `Math.addExact` 等会抛 `ArithmeticException` 的方法。
- **“`var` 是动态类型”** → `var` 只是局部变量的类型推断，编译期类型已固定，Java 仍是静态类型语言。
- **“`switch` 的 `case` 会自动跳出”** → 传统 `switch` 不写 `break` 会贯穿执行后续 `case`；需要不贯穿时用箭头形式 `case x -> ...`。
- **“`0.1 + 0.2` 应等于 `0.3`”** → 二进制浮点无法精确表示十进制小数，金额计算用 `BigDecimal` 并由字符串构造。
- **“基本类型和包装类可以随意混用而不出错”** → 自动拆箱遇到 `null` 会抛 `NullPointerException`，`Integer` 的 `==` 在缓存范围外为 `false`。

## 自查问题

1. `Integer a = 127, b = 127; Integer c = 128, d = 128;` 中 `a == b`、`c == d` 各是什么？为什么？（见习题 `lang/java-programming/basics#2`）
2. `int x = Integer.MAX_VALUE; x = x + 1;` 结果是什么？如何检测溢出？（见习题 `lang/java-programming/basics#4`）
3. `System.out.println(1 + 2 + "3" + 1 + 2);` 输出什么？结合 `+` 的左结合性与字符串拼接说明求值过程。（见习题 `lang/java-programming/basics#1`）
4. 循环拼出的 `s` 与字面量 `t` 内容相同：为什么 `s.equals(t)` 为真而 `s == t` 为假？`s.intern() == t` 又说明了什么？（见习题 `lang/java-programming/basics#3`）
5. 在循环里用 `String s += "x"` 为什么慢？应该换成什么？（见习题 `lang/java-programming/basics#5`）
