---
id: lang/java-programming/classes-interfaces
title: 类、接口与面向对象设计
subject: lang
course: Java 程序设计
courseSlug: java-programming
order: 2
difficulty: 2
prerequisites: [lang/java-programming/basics]
related: [lang/java-programming/collections-generics]
tags: [封装, 继承, 多态, 接口, 抽象类]
---

# 类、接口与面向对象设计

## 定位

从“写一个类”上升到“设计对象之间的关系”。Java 的面向对象以类为单元：封装约束访问，继承复用并形成子类型，多态让调用在运行期分派，接口与抽象类描述契约，`record`、`sealed`、枚举则在 Java 17 中补全了数据建模的能力。掌握这一节是读集合框架源码、理解泛型约束与并发协作模型的前提。

## 知识清单

- 类、字段、方法、构造器、`this`、`super`、初始化顺序
- `static` 成员、静态工厂方法、嵌套类（静态/内部/局部/匿名）
- 四种访问修饰符与封装；`final` 修饰变量、方法、类
- 继承、方法重写规则与 `@Override`；重载与重写的区别
- 多态与动态分派；向上转型、向下转型、`instanceof` 模式匹配
- `Object` 的 `equals`、`hashCode`、`toString`、`getClass` 契约
- 抽象类与接口；`default`/`static`/`private` 接口方法；接口冲突解决
- `record`（Java 16）、`enum`、`sealed` 类（Java 17）
- Java 的参数传递：值传递，以及“引用副本”带来的可见性

## 核心内容

### 1. 类、对象与初始化

字段（field）属于对象（加 `static` 则属于类），每个实例有独立副本；方法属于类、调用时才有 `this`。构造器与类同名、无返回类型，可用 `this(...)` 调用本类其他构造器（必须是第一条语句）；子类构造器会先隐式或显式调用 `super(...)`。初始化顺序为：静态成员 → 实例字段默认值 → 实例初始化块与字段初始化按源码顺序 → 构造器体。类加载时静态字段/静态块只执行一次；实例字段每次 `new` 时初始化。

```java
public class Counter {
    private int count;                 // 封装：外部不可直接改
    public Counter() { this(0); }      // 构造器重载
    public Counter(int start) { this.count = start; }
    public int increment() { return ++count; }
    public int get() { return count; }
}
```

访问控制从宽到窄为 `public`、`protected`（同包与子类）、包私有（默认，仅同包）、`private`。字段一律私有并提供必要方法，是可维护性的基本功：把内部表示与对外接口分开，日后替换实现不影响调用方。`static` 方法按类调用、无 `this`，不会动态分派；常量用 `static final`。

### 2. 继承、重写与多态

`class B extends A` 形成子类型。重写（override）要求方法名与参数列表相同、返回类型可以是更具体的协变类型、抛出的受检异常不能更宽、访问权限不能更严，建议加 `@Override` 让编译器检查。**重载**发生在同一类的多个同名方法之间，按编译期实参类型静态选择；重写则依据运行期对象的实际类型动态分派（JVM 通过虚方法表定位实现）。字段不是多态的：通过父类引用访问字段取到的是父类中声明的那个。`static` 方法只能被隐藏，不能重写——通过父类引用调用时执行父类版本。

`Object` 是所有类的根，`toString` 默认输出 `类名@十六进制哈希`，`equals` 默认是“同一引用”，`hashCode` 默认常由对象身份导出。重写 `equals` 必须同时重写 `hashCode` 且保持一致，也要满足自反、对称、传递、一致与“与 null 比较返回 false”。`getClass()` 比较可用于严格的对称性判断；`instanceof` 更宽松但需保证对称。

### 3. 接口与抽象类

**抽象类**可含字段、构造器、普通方法与抽象方法，单继承；适合“模板 + 部分实现”。**接口**是没有实例字段的契约（字段默认 `public static final`），一个类可实现多个接口；Java 8 起允许 `default` 与 `static` 方法，Java 9 起允许 `private` 方法。若两个接口提供同签名的 `default` 方法，实现类必须显式重写并用 `Iface.super.m()` 指定调用哪一个；若一个接口方法是抽象、另一个是默认，则抽象优先。`@FunctionalInterface` 标记只有一个抽象方法的接口（可有默认/静态方法），可配合 lambda 与方法引用，这是 Stream 与函数式写法的基础。

选择上：描述“是什么契约、允许多种互不相关的实现”用接口（如 `Comparable`、`Runnable`）；需要共享状态与代码骨架用抽象类（如 `AbstractList`）。接口应当小，类应依赖接口而非实现，这降低耦合、便于测试替身。

### 4. record、enum 与 sealed

`record Point(int x, int y) {}` 是 Java 16 正式引入的不可变数据载体：自动生成规范的构造器、访问器 `x()`/`y()`、`equals`、`hashCode`、`toString`；它隐式 `final`、隐式继承 `java.lang.Record`，可实现接口。需要校验或规整参数时用紧凑构造器：`record Email(String value) { Email { if (!value.contains("@")) throw new IllegalArgumentException(); } }`。record 的字段不可重新赋值，但若组件是可变对象（如数组、`List`），内部状态仍可能被修改。

`enum` 是类型安全的枚举常量集合，本质上是继承 `Enum` 的类，可有字段、构造器与方法；`values()` 返回全部常量，`valueOf(String)` 按名字查找，`name()`/`ordinal()` 可用但业务判断应基于常量本身。`sealed interface Shape permits Circle, Rect`（Java 17）限制谁能实现/继承，子类必须是 `final`、`sealed` 或 `non-sealed`，它让层次结构封闭，编译器可检查 `switch` 的穷尽性（模式匹配 switch 在 Java 21 才正式标准化，此处仅需知道 `sealed` 的语义）。

### 5. 嵌套类与参数传递

`static class Node` 是静态嵌套类，不持有外层实例；非静态内部类 `class Inner` 持有外层实例引用，必须通过 `outer.new Inner()` 创建；局部类定义在方法内，匿名类在创建处内联实现接口/继承类（lambda 是仅一个抽象方法接口的更简洁形式）。大量使用匿名内部类时注意其隐式持有外层引用可能延长对象生命周期；静态嵌套类更易于使用和测试。

**Java 永远按值传递**：基本类型传递值本身，引用类型传递引用（地址）的副本。因此方法内 `list.add(...)` 修改的是同一个对象，调用者可见；而 `list = new ArrayList<>()` 只改变形参副本的指向，调用者看不到。交换两个引用 `swap(a, b)` 无法生效也是同理。String、Integer 等不可变类型“看起来没变”同样源于此。

```java
void reassign(List<String> xs) { xs = new ArrayList<>(); xs.add("new"); } // 不影响调用者
void mutate(List<String> xs)   { xs.add("seen"); }                       // 影响调用者
```

## 关键推导与直觉

- **动态分派**：调用 `shape.area()` 时编译期只确定签名，运行期按对象实际类型在虚方法表中查找实现；所以 `Shape s = new Circle(...)` 执行的是 `Circle` 的 `area`。字段与静态方法不参与这套机制，所以把它们当“多态”使用会得到与预期不同的版本。
- **`equals` 与 `hashCode` 的契约**：哈希容器先用 `hashCode` 决定桶，再用 `equals` 在桶内比较。若相等对象哈希不同，它们会落入不同桶，查找失败。record 自动生成两者正是为了一致性。
- **为什么 `super` 构造器必须先调用**：子类对象包含父类完整的部分，父类字段必须先完成初始化，之后子类才能安全使用继承来的状态。

## 常见误区

- **“Java 的对象参数是按引用传递”** → Java 只有值传递，传递的是引用值的副本；能改对象内容，不能改调用者的引用指向。
- **“重写只需要方法名一样”** → 还要求参数列表相同、返回类型协变、访问权限不收紧、受检异常不扩大；否则是重载或编译错误。
- **“抽象类能实例化，只要没抽象方法”** → 抽象类不能 `new`；没有抽象方法的抽象类只是用来阻止实例化、提供模板。
- **“只重写 `equals` 就够了”** → 必须同时重写 `hashCode`，否则放入 `HashMap`/`HashSet` 后会“找不到”，equals 契约也被破坏。
- **“接口的默认方法可以被任意覆盖而不必处理冲突”** → 两个接口有同签名 default 方法时，实现类必须显式重写并指明 `A.super.m()`，否则编译失败。

## 自查问题

1. 执行 `new B()` 时（`B extends A`）构造器的输出顺序是什么？为什么父类构造器一定先于子类构造器执行？（见习题 `lang/java-programming/classes-interfaces#1`）
2. `A x = new B(); x.s(); x.f();` 中 `s` 与 `f` 分别调用哪个实现？用静态分派与动态分派解释为什么 `static` 方法不参与多态重写。（见习题 `lang/java-programming/classes-interfaces#2`）
3. 一个类只实现了 `equals` 而没有实现 `hashCode`，放入 `HashSet` 会有什么后果？如何正确实现二者？（见习题 `lang/java-programming/classes-interfaces#3`）
4. 为什么 `swap(a, b)` 交换两个对象引用在 Java 中无效，而 `list.add(x)` 却能修改调用者的列表？（见习题 `lang/java-programming/classes-interfaces#4`）
5. `record` 与普通类在相等性、可变性、继承方面有哪些差异？组件是数组时有什么陷阱？（见习题 `lang/java-programming/classes-interfaces#5`）
