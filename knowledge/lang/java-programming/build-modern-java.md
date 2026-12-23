---
id: lang/java-programming/build-modern-java
title: 模块化、构建与工程实践
subject: lang
course: Java 程序设计
courseSlug: java-programming
order: 6
difficulty: 3
prerequisites: [lang/java-programming/concurrent-jvm]
related: [cs/software-engineering/testing, cs/software-engineering/management]
tags: [Maven, JUnit, 反射, 注解, 模块化]
---

# 模块化、构建与工程实践

## 定位

最后一块拼图：把“会写 Java 类”提升为“交付可维护的 Java 工程”。构建工具管理依赖与生命周期，JUnit 保证回归安全，反射与注解支撑框架的“约定优于配置”，JPMS 在 JDK 9+ 上为大型程序和 JDK 自身提供强封装。本章以 Java 17、Maven 与 JUnit 5 为基线，只讲框架背后的语言机制，不绑定某个具体框架。

## 知识清单

- `javac`/`java`/`jar`、类路径与 JAR 清单、`java -cp`、`jar --main-class`
- Maven：标准目录、POM 坐标、依赖范围、生命周期、插件、wrapper
- Gradle 的任务与插件模型（概念层面对比）
- JUnit 5：注解、断言、生命周期、参数化测试、异常断言
- 测试替身、TDD 与测试金字塔、覆盖率的意义与局限
- 注解：内置注解、元注解、`@Retention`、自定义注解与运行期读取
- 反射：`Class`、构造器/方法/字段、`setAccessible`、动态代理
- Java 9+ 模块系统：`module-info.java`、`requires`、`exports`、`opens`、服务
- 现代 Java 特性回顾：`var`、`record`、`sealed`、文本块、模式匹配 `instanceof`
- 日志门面、依赖版本管理、语义化版本与发布

## 核心内容

### 1. 从 javac 到构建工具

最小的 Java 工程只需源文件目录与 `javac -d out`，但真实项目需要管理依赖、测试、打包与发布。**Maven** 使用约定目录 `src/main/java`、`src/main/resources`、`src/test/java`，POM 中的坐标 `groupId:artifactId:version` 唯一标识一个构件；`dependencies` 声明依赖，作用域 `compile`（默认，传递）、`provided`（容器提供）、`runtime`（运行期才需要）、`test`（仅测试）决定是否以及何时进入类路径。Maven 生命周期为 `validate → compile → test → package → verify → install → deploy`，每个阶段绑定若干插件目标；`mvnw` 是自带指定 Maven 版本的 wrapper，保证团队与 CI 一致。Gradle 用任务（task）与插件构建依赖图，支持增量构建与 Kotlin/Groovy DSL，构建脚本更灵活，学习曲线也更陡。

依赖冲突是工程中的常见问题：Maven 对传递依赖的版本按“路径最近优先，同深度先声明优先”调解，可用 `dependency:tree` 查看，用 `<exclusions>` 排除冲突版本，或在 `dependencyManagement` 中统一版本。不要用“能跑就行”的方式随意添加依赖；引入库前评估维护状态、许可证与安全公告。语义化版本 `MAJOR.MINOR.PATCH` 中，破坏性变更递增主版本，但并非所有库都严格遵守，因此构建应锁定版本或用依赖锁文件。

```xml
<!-- pom.xml 片段：Java 17 与 JUnit 5 -->
<properties><maven.compiler.release>17</maven.compiler.release></properties>
<dependencies>
  <dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.10.2</version>
    <scope>test</scope>
  </dependency>
</dependencies>
```

### 2. JUnit 5 与测试思想

JUnit 5（Jupiter）以注解声明测试：`@Test` 标记方法，`@BeforeEach`/`@AfterEach` 在每个测试前后执行，`@BeforeAll`/`@AfterAll` 必须是静态方法，`@DisplayName` 提供可读名称，`@Disabled` 跳过，`@ParameterizedTest` 配合 `@ValueSource`/`@CsvSource`/`@MethodSource` 用多组数据驱动同一逻辑。断言来自 `org.junit.jupiter.api.Assertions`：`assertEquals`、`assertTrue`、`assertThrows(IOException.class, () -> ...)`、`assertAll` 收集多个失败。JUnit 5 起可编写 `package-private` 测试类与方法。Mockito 等库用于创建测试替身，隔离被测对象与数据库/网络等外部依赖；不用真实外部系统是有意为之——可重复、快速、可控制失败场景。

TDD 的节奏是红-绿-重构：先写一个失败的测试，最小实现让它通过，再清理代码。覆盖率是提示而非目标：100% 行覆盖并不能证明边界与异常分支都测到了。可靠的测试针对可观察行为而非私有实现细节，避免过度 mock 导致“测了个寂寞”。

### 3. 注解与反射

注解（annotation）是附加在声明上的结构化元数据。内置注解 `@Override`、`@Deprecated`、`@SuppressWarnings`、`@FunctionalInterface` 由编译器或工具读取。自定义注解用 `@interface` 定义，元注解决定生命周期与位置：`@Retention(RetentionPolicy.SOURCE)` 仅保留在源码（如 `@Override`），`CLASS` 保留到类文件但不进入运行时，`RUNTIME` 可被反射读取；`@Target` 限定可标注的元素；`@Documented`、`@Inherited`、`@Repeatable` 控制文档、继承与重复使用。`@Retention` 默认是 `CLASS`，想用反射读取**必须**显式设为 `RUNTIME`。

反射允许运行期检查并操作类：`Class<?> c = obj.getClass()` 或 `Class.forName("pkg.Name")`；`getDeclaredMethods()` 返回本类声明的所有方法（含私有），`getMethods()` 返回所有 `public` 方法（含继承的）；`newInstance()` 已过时，应 `c.getDeclaredConstructor().newInstance()`。访问非 public 成员前要 `setAccessible(true)`，但自 Java 9 的模块强封装、Java 16 默认强封装以来，反射打破 JDK 内部模块封装可能抛 `InaccessibleObjectException`，需要 `--add-opens` 才能绕过（应尽量避免）。`Method.invoke` 有安全检查与装箱开销，不适合热路径；`java.lang.reflect.Proxy` 可在运行期生成实现多个接口的代理对象，是许多框架 AOP 与远程调用的基础。反射让框架能“根据注解自动装配”，代价是编译期无法完全检查、性能更低、破坏封装。

```java
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface Timed { }

class Demo {
    @Timed public void work() { }
}

Method m = Demo.class.getMethod("work");
System.out.println(m.isAnnotationPresent(Timed.class));   // true
```

### 4. Java 模块系统（JPMS）

Java 9 引入模块：`module-info.java` 描述模块名、依赖与对外可见的包。`requires foo;` 声明依赖（`requires transitive` 把依赖传递出去），`exports pkg;` 导出包、`exports pkg to bar;` 限定给特定模块，`opens pkg;` 允许其他模块通过反射访问包内 private 成员（`opens ... to ...` 限定），`uses`/`provides ... with ...` 接入 `ServiceLoader` 的服务发现。模块放在模块路径（`--module-path`）上；仍放在类路径上的代码属于“未命名模块”，可以读所有模块。模块化带来可靠配置（启动时即检查缺失依赖）、强封装与 `jlink` 定制运行时；代价是与旧库兼容需要适配，框架反射访问需要 `opens` 或 `--add-opens`。JDK 自身的内部 API（如 `sun.misc.Unsafe` 的某些用法）因此在编译/运行期受限。

记录一下现代语言特性在工程中的落点：`var` 减少冗长声明但不牺牲静态类型；`record` 适合 DTO 与值对象，自动生成 `equals`/`hashCode`/`toString`；`sealed` 表达封闭的代数数据类型层次；文本块 `"""..."""` 改善多行 SQL/JSON 的可读性；`switch` 表达式与 `instanceof` 模式匹配减少样板与强转；Java 14+ 增强的 NPE 信息指出哪个引用为 `null`（Helpful NullPointerExceptions）。

### 5. 日志、依赖与交付

生产代码不要用 `System.out.println` 记录运行信息：日志应有级别（TRACE/DEBUG/INFO/WARN/ERROR）、时间、线程、类名，并可配置输出目标。常见做法是面向 SLF4J 门面编程，运行期绑定 Logback/Log4j2，避免直接依赖具体实现。JAR 是带清单的 ZIP；`jar --create --file app.jar --main-class pkg.Main -C out .` 可生成可执行 JAR，`java -jar app.jar` 运行；传递依赖需要用 Maven Shade 等插件打成“胖 JAR”，或使用 `jlink`/`jpackage` 生成定制运行时与应用镜像。日志与配置中不得硬编码密钥；第三方依赖要关注安全公告并及时升级。

## 关键推导与直觉

- **注解 + 反射 = 框架的“自动”**：框架在启动时扫描类路径上的类，读取 `RUNTIME` 注解，再用反射创建实例、注入依赖、织入行为。若注解是 `CLASS` 或 `SOURCE` 保留策略，运行期就看不到它，这是“注解没生效”的常见原因。
- **模块强封装为何影响反射**：JPMS 把“可读性”和“导出”分开，`private` 成员的反射访问需要 `opens`，否则即使 `setAccessible(true)` 也会抛 `InaccessibleObjectException`；这既保护 JDK 内部实现，也迫使库显式声明需求。
- **Maven 依赖调解**：冲突时按最短依赖路径优先，因此直接声明依赖通常比依赖传递版本更“近”；要覆盖传递来的版本，可以在 `dependencyManagement` 中固定版本。

## 常见误区

- **“自定义注解只要定义了就能被反射读到”** → 必须设置 `@Retention(RetentionPolicy.RUNTIME)`，默认 `CLASS` 在运行期不可见。
- **“Maven 的依赖 scope 只是命名习惯”** → `test` 依赖不会进入运行时类路径，`provided` 由容器提供；用错会在运行期报 `NoClassDefFoundError`。
- **“JUnit 5 的测试方法必须是 public”** → 可以是包私有；但 `@BeforeAll`/`@AfterAll` 方法默认必须静态（除非使用 `@TestInstance(Lifecycle.PER_CLASS)`）。
- **“`setAccessible(true)` 能突破一切限制”** → 模块强封装下访问未 `opens` 的包会抛 `InaccessibleObjectException`，且反射调用有性能与安全代价。
- **“有模块系统后 classpath 就废弃了”** → 类路径代码作为未命名模块仍可运行；模块化是可选的演进路径，混合模式真实存在。
- **“测试覆盖率 100% 就没有 bug”** → 覆盖率只说明执行到的代码比例，断言是否有效、边界与并发场景是否覆盖都无法保证。

## 自查问题

1. `var list = new ArrayList<String>();` 中 `list` 的静态类型是什么？`var` 能否用于字段、方法参数，或作为方法返回类型？（见习题 `lang/java-programming/build-modern-java#1`）
2. Maven 中 `test`、`provided`、`runtime` 三种作用域各在何时进入类路径？依赖冲突如何调解？（见习题 `lang/java-programming/build-modern-java#2`）
3. `static final List<String> samples` 被两个 `@Test` 方法共享，为什么测试结果可能依赖执行顺序？JUnit 5 默认是否为每个测试方法新建测试实例，又该如何隔离这类状态？（见习题 `lang/java-programming/build-modern-java#3`）
4. `getMethod` 与 `getDeclaredMethod` 有什么区别？为什么反射调用 `private` 方法前要 `setAccessible(true)`？（见习题 `lang/java-programming/build-modern-java#4`）
5. `module-info.java` 中 `exports` 与 `opens` 的区别是什么？框架用反射访问实体类构造函数需要哪个指令？（见习题 `lang/java-programming/build-modern-java#5`）
