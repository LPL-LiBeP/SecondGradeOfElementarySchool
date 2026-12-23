---
id: lang/java-programming/collections-generics
title: 集合框架与泛型
subject: lang
course: Java 程序设计
courseSlug: java-programming
order: 3
difficulty: 2
prerequisites: [lang/java-programming/classes-interfaces]
related: [lang/java-programming/concurrent-jvm, cs/data-structures/trees]
tags: [List, Map, Set, 泛型, 迭代器]
---

# 集合框架与泛型

## 定位

集合框架提供可复用的数据结构实现：列表、集合、映射、队列各有多种底层实现与复杂度取舍。泛型则为这些容器提供编译期类型安全，避免运行时 `ClassCastException`。本节把“接口—实现—复杂度—相等契约—迭代安全”串成一条线，并讲透类型擦除带来的限制；并发集合留到下一章。

## 知识清单

- 集合接口层次：`Iterable`、`Collection`、`List`、`Set`、`Queue`/`Deque`、`Map`
- 常用实现与复杂度：`ArrayList`、`LinkedList`、`HashSet`、`TreeSet`、`HashMap`、`TreeMap`、`ArrayDeque`、`PriorityQueue`
- `List` 的有序性与 `Map` 的键值对；`List.of`/`Map.of` 不可变工厂
- 元素相等契约：`equals`/`hashCode`；`TreeSet`/`TreeMap` 依赖比较器
- 遍历与修改：增强 `for`、迭代器、`modCount` 与 `ConcurrentModificationException`
- `Map` 的原子便捷方法：`getOrDefault`、`computeIfAbsent`、`merge`、`putIfAbsent`
- 泛型类、泛型方法、类型参数边界；通配符与 PECS 原则
- 类型擦除、桥方法、堆污染与 unchecked 警告
- `Comparable` 与 `Comparator`；排序与比较器的链式组合

## 核心内容

### 1. 接口与实现

```text
Iterable
 └─ Collection ── List (ArrayList, LinkedList, Vector)
      ├────────── Set  (HashSet, LinkedHashSet, TreeSet)
      └────────── Queue/Deque (ArrayDeque, PriorityQueue, LinkedList)
Map (HashMap, LinkedHashMap, TreeMap, ConcurrentHashMap) 单独一棵树
```

`List` 有序、可重复、按索引访问；`Set` 不重复（是否有序看实现）；`Map` 把键映射到值，键不重复。选择实现看操作：随机下标访问多用 `ArrayList`（$O(1)$），中间频繁插入删除且持有迭代器时 `LinkedList` 才可能有利（但实践中 `ArrayList` 往往更快）；需要按键排序用 `TreeMap`（$O(\log n)$），保留插入顺序用 `LinkedHashMap`；两端操作用 `ArrayDeque`，不要用已过时的 `Stack`/`Vector`。`HashMap`/`HashSet` 平均 $O(1)$，在哈希冲突严重或键是恶意构造时可退化为 $O(n)$；Java 8 起桶过长会转为红黑树改善最坏情况。`PriorityQueue` 是小顶堆：`offer`/`poll` 为 $O(\log n)$，`peek` 为 $O(1)$，遍历顺序不保证有序。`List.of(...)`、`Map.of(...)`、`Set.of(...)` 返回不可变集合，`List.of(...).add` 会抛 `UnsupportedOperationException`；`Arrays.asList(arr)` 是固定长度的数组视图，可 `set` 但不能增删。

### 2. 相等、排序与 `Map` 的键

`HashSet`/`HashMap` 用 `hashCode` 定位桶、`equals` 定位元素，所以放入其中的对象必须正确实现这两个方法。**作为键的对象放入后不应修改参与 `hashCode`/`equals` 的字段**，否则哈希变化导致再也找不到。`TreeMap`/`TreeSet` 不使用哈希，而是靠比较：自然排序要求元素实现 `Comparable<T>`，或在构造时传入 `Comparator<T>`；它们用 `compareTo == 0` 判断“相等”，不一定与 `equals` 一致，若不一致，集合的语义就不再符合 `Set` 的定义。`HashMap` 允许一个 `null` 键与多个 `null` 值；`TreeMap` 不允许 `null` 键；`Hashtable`、`ConcurrentHashMap` 不允许 `null`。

`Map` 常用方法：`get` 缺键返回 `null`、`getOrDefault` 返回默认值；`putIfAbsent`、`computeIfAbsent`（缺失时计算并放入，注意映射函数不要修改同一 map）、`merge(key, value, remap)` 在已有值上合并、`compute` 重算；`keySet()`、`values()`、`entrySet()` 是视图，修改会影响原 map。统计词频可写 `counts.merge(w, 1, Integer::sum)`。

### 3. 迭代与并发修改

增强 `for` 遍历 `Collection` 时底层使用 `Iterator`。`ArrayList`、`HashMap` 等的迭代器是**fail-fast** 的：遍历过程中若通过集合自身的方法增删元素（结构修改），`modCount` 与迭代器记录的期望值不一致，下一个 `next()` 会检测到不一致并抛出 `ConcurrentModificationException`（单线程下同样可能发生；若 `hasNext()` 已为假、不再调用 `next()`，则异常可能不会抛出，因此不应依赖这一时机）。正确做法：使用 `it.remove()`（`Iterator` 提供）删除当前元素，或用 `removeIf(predicate)`，或先把要删的元素收集起来再批量删除。`for (String s : list) if (s.isEmpty()) list.remove(s);` 是典型错误。`Map` 遍历时修改值（非结构性）一般允许，但增删键会触发 fail-fast。多线程场景下即使集合本身同步，遍历时仍可能抛异常，需用并发集合或在规定锁下遍历。

```java
List<String> names = new ArrayList<>(List.of("a", "", "b"));
Iterator<String> it = names.iterator();
while (it.hasNext()) {
    if (it.next().isEmpty()) it.remove();
}
names.removeIf(String::isBlank);       // 更简洁的写法
```

### 4. 泛型与通配符

泛型把类型检查提前到编译期：`List<String> xs = new ArrayList<>();` 之后 `xs.add(1)` 编译失败，`String s = xs.get(0)` 不需要强转。泛型类 `class Box<T> { T value; }`，泛型方法 `static <T> T first(List<T> xs)`；有界类型参数 `<T extends Number>` 让方法能调用 `Number` 的方法。通配符分三类：`? extends T` 是**上界**（只读，可安全 `get` 出 `T`），`? super T` 是**下界**（只写，可安全 `put` 进 `T`），无界 `?` 只能读成 `Object`、不能写（除 `null`）。这总结了 **PECS**：Producer Extends，Consumer Super。例如 `Collections.copy(List<? super T> dest, List<? extends T> src)`；`List<Integer>` **不是** `List<Number>` 的子类型（泛型不变），但 `Integer[]` 是 `Number[]` 的子类型（数组协变），后者导致运行时 `ArrayStoreException`（见 basics）。

### 5. 类型擦除

Java 泛型是**编译期**机制：类型参数会被擦除为其上界（无界时是 `Object`），编译器在需要处插入强转，必要时生成**桥方法**保证重写正确。因此运行期 `new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()` 为真，`list instanceof List<String>` 非法。由此带来限制：不能 `new T()` 或 `new T[]`；不能用基本类型作类型参数（用包装类或 `IntStream`）；泛型类的静态成员不能使用类级类型参数；不能按泛型实参重载（`f(List<String>)` 与 `f(List<Integer>)` 冲突）。泛型数组创建会触发 unchecked 警告或抛 `ClassCastException`，常见对策是传入 `Class<T>` 或 `IntFunction<T[]>`。`@SafeVarargs` 用于声明可变参数泛型方法安全。**堆污染**（heap pollution）指运行期集合中混入了错误类型的元素，通常源于 raw type（原始类型）、未检查的强转或可变参数泛型数组；`List raw = new ArrayList<String>(); raw.add(1);` 之后取出的 `String` 会在强转处抛 `ClassCastException`。不要忽略 unchecked 警告，能用 `List<?>`/`Class<T>` 或显式检查就消除它。

### 6. 排序与比较器

`Comparable<T>.compareTo` 定义类的自然顺序（如 `String` 字典序、`Integer` 数值序）；`Comparator<T>` 是外部比较策略。`Comparator.comparing(Person::age).reversed().thenComparing(Person::name)` 可以组合多级排序，`List.sort(cmp)` 原地排序（自 Java 8）；`Collections.sort` 等价。比较器约定为反对称、传递、与自身一致，违反会抛 `IllegalArgumentException: Comparison method violates its general contract!`。不要用 `a - b` 直接比较 `int`，可能溢出，用 `Integer.compare(a, b)`。Stream 的 `sorted`、`TreeMap` 的构造器都接收比较器；对同一集合反复排序时预计算比较器或键可减少开销。

## 关键推导与直觉

- **哈希容器的查找流程**：① 计算 `hashCode` 并扰动定位桶；② 在桶内用 `equals` 逐个比较。所以“相等对象必须有相等哈希”是必要条件；键被修改导致哈希变化，就像把书从书架上拿走却还按旧索引找。
- **擦除后的桥方法**：`class StringBox extends Box<String>` 中 `Box` 只有 `set(Object)`；编译器为 `StringBox` 生成桥方法 `set(Object o) { set((String) o); }` 来保持重写关系，这是擦除与多态共同作用的产物。
- **PECS**：如果方法是生产者（只读出元素），用 `? extends` 接受更具体的元素源；如果是消费者（只写入元素），用 `? super` 接受更宽的容器。若既读又写，用精确类型 `T`。

## 常见误区

- **“`List<String>` 可以当 `List<Object>` 用”** → 泛型不变；这样会破坏类型安全。需要通配符 `List<? extends Object>` 或泛型方法。
- **“`HashMap` 的键用什么对象都行”** → 键必须正确实现 `equals`/`hashCode`，并且放入后不能修改参与哈希的字段；否则 `get` 会返回 `null`。
- **“`for-each` 遍历时删除当前元素没问题”** → 这是不安全的：结构性修改后，下一次 `next()` 通常会抛出 `ConcurrentModificationException`，但具体是否抛出还取决于删除位置与 `hasNext()` 的结果，不能把“这次没抛”当作合法；应使用 `Iterator.remove()` 或 `removeIf`。
- **“`Arrays.asList` 与 `List.of` 一样是不可变的”** → `Arrays.asList` 可 `set` 但长度固定，`List.of` 完全不可变，且两者都不允许对同一数组结构的修改。
- **“类型擦除后 `instanceof List<String>` 可用”** → 运行期没有泛型实参信息，该写法非法；只能检查原始类型 `instanceof List`。
- **“`TreeSet` 用 `equals` 判断重复”** → 它用比较结果为 0 判断重复；比较器与 `equals` 不一致会导致集合行为违背直觉。

## 自查问题

1. 把对象作为 `HashMap` 的键后，修改了参与 `hashCode` 的字段，会有什么后果？如何避免？（见习题 `lang/java-programming/collections-generics#2`）
2. 为什么 `List<Integer>` 不能赋给 `List<Number>`，而 `Integer[]` 可以赋给 `Number[]`？这分别带来什么后果？（见习题 `lang/java-programming/collections-generics#1`）
3. 为什么 `for-each` 中调用 `list.remove(s)` 可能在下一次 `next()` 抛出 `ConcurrentModificationException`？为什么删除位置不同，是否抛异常也会不同？三种正确写法是什么？（见习题 `lang/java-programming/collections-generics#3`）
4. `class Box<T>` 中为什么不能写 `T[] arr = new T[10]`？为什么 `new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()`？如何在运行期获得一个泛型数组？（见习题 `lang/java-programming/collections-generics#4`）
5. 解释 PECS 原则：为什么 `copy(List<? super T> dest, List<? extends T> src)` 是安全的？`List<?>` 能读能写吗？（见习题 `lang/java-programming/collections-generics#5`）
