// 编程语言（lang）学科节点规划：5 门课程、30 个章节级节点。
// 只描述骨架与依赖；正文与习题由 knowledge/lang、exercises/lang 提供。

const n = (id, title, order, difficulty, prerequisites = [], related = [], tags = []) => ({
  id, title, order, difficulty, prerequisites, related, tags,
});

export const LANG_CURRICULUM = [
  // ============ 编程语言 · C 语言程序设计 ============
  n('lang/c-programming/basics-types', '程序结构与数据类型', 1, 1, [], ['lang/c-programming/control-functions'], ['编译链接', '变量', '基本类型', '运算符', '输入输出']),
  n('lang/c-programming/control-functions', '控制流与函数', 2, 1, ['lang/c-programming/basics-types'], ['lang/c-programming/arrays-strings'], ['分支', '循环', '函数', '递归', '作用域']),
  n('lang/c-programming/arrays-strings', '数组、字符串与指针基础', 3, 2, ['lang/c-programming/control-functions'], ['lang/c-programming/pointers-memory'], ['数组', '字符串', '地址', '指针', '多维数组']),
  n('lang/c-programming/pointers-memory', '指针进阶与动态内存', 4, 3, ['lang/c-programming/arrays-strings'], ['lang/c-programming/structs-files'], ['指针运算', '函数指针', 'malloc', '动态数组', '内存安全']),
  n('lang/c-programming/structs-files', '结构体、链表与文件', 5, 2, ['lang/c-programming/pointers-memory'], ['lang/c-programming/preprocessor-libraries'], ['结构体', '链表', '文件操作', '枚举', '位域']),
  n('lang/c-programming/preprocessor-libraries', '预处理、多文件与标准库', 6, 3, ['lang/c-programming/structs-files'], ['cs/compilers/overview-lexing'], ['宏', '头文件', '多文件编译', '标准库', '调试']),

  // ============ 编程语言 · C++ 程序设计 ============
  n('lang/cpp-programming/basics', 'C++ 基础与引用', 1, 2, ['lang/c-programming/pointers-memory'], ['lang/cpp-programming/classes-raii'], ['命名空间', '引用', 'const', '重载', '编译模型']),
  n('lang/cpp-programming/classes-raii', '类、构造与 RAII', 2, 3, ['lang/cpp-programming/basics'], ['lang/cpp-programming/inheritance-polymorphism'], ['类', '构造析构', '拷贝控制', 'RAII', '智能指针']),
  n('lang/cpp-programming/inheritance-polymorphism', '继承、多态与接口', 3, 3, ['lang/cpp-programming/classes-raii'], ['lang/cpp-programming/templates-generics'], ['继承', '虚函数', '动态绑定', '抽象类', '对象模型']),
  n('lang/cpp-programming/templates-generics', '模板与泛型编程', 4, 4, ['lang/cpp-programming/inheritance-polymorphism'], ['lang/cpp-programming/stl-algorithms', 'lang/programming-language-principles/types-type-reasoning'], ['函数模板', '类模板', '模板特化', 'SFINAE', '概念']),
  n('lang/cpp-programming/stl-algorithms', 'STL 容器、迭代器与算法', 5, 3, ['lang/cpp-programming/templates-generics'], ['lang/cpp-programming/modern-cpp-concurrency', 'cs/data-structures/linear-lists'], ['vector', 'map', '迭代器', '算法', 'lambda']),
  n('lang/cpp-programming/modern-cpp-concurrency', '现代 C++ 与并发基础', 6, 4, ['lang/cpp-programming/stl-algorithms'], ['cs/operating-systems/processes'], ['移动语义', '右值引用', '异常安全', '线程', 'future']),

  // ============ 编程语言 · Python 程序设计 ============
  n('lang/python-programming/syntax-types', 'Python 语法与内置类型', 1, 1, [], ['lang/python-programming/functions-modules'], ['解释器', '列表字典', '字符串', '切片', '推导式']),
  n('lang/python-programming/functions-modules', '函数、作用域与模块', 2, 2, ['lang/python-programming/syntax-types'], ['lang/python-programming/objects-exceptions'], ['函数', '参数', '作用域', '模块', '包']),
  n('lang/python-programming/objects-exceptions', '对象模型、类与异常处理', 3, 2, ['lang/python-programming/functions-modules'], ['lang/python-programming/files-data-stdlib'], ['类', '魔术方法', '继承', '异常', '上下文管理']),
  n('lang/python-programming/iterators-generators', '迭代器、生成器与函数式工具', 4, 3, ['lang/python-programming/objects-exceptions'], ['lang/python-programming/testing-concurrency'], ['迭代协议', '生成器', 'yield', 'itertools', '装饰器']),
  n('lang/python-programming/files-data-stdlib', '文件、数据格式与标准库', 5, 2, ['lang/python-programming/objects-exceptions'], ['lang/python-programming/testing-concurrency'], ['文件IO', 'CSV', 'JSON', 'datetime', '正则表达式']),
  n('lang/python-programming/testing-concurrency', '测试、并发与项目管理', 6, 3, ['lang/python-programming/iterators-generators', 'lang/python-programming/files-data-stdlib'], ['cs/operating-systems/synchronization'], ['pytest', '线程', 'asyncio', '虚拟环境', '打包']),

  // ============ 编程语言 · Java 程序设计 ============
  n('lang/java-programming/basics', 'Java 基础、类型与流程控制', 1, 1, [], ['lang/java-programming/classes-interfaces'], ['JVM', '基本类型', '运算符', '控制结构', '输入输出']),
  n('lang/java-programming/classes-interfaces', '类、接口与面向对象设计', 2, 2, ['lang/java-programming/basics'], ['lang/java-programming/collections-generics'], ['封装', '继承', '多态', '接口', '抽象类']),
  n('lang/java-programming/collections-generics', '集合框架与泛型', 3, 2, ['lang/java-programming/classes-interfaces'], ['lang/java-programming/concurrent-jvm', 'cs/data-structures/trees'], ['List', 'Map', 'Set', '泛型', '迭代器']),
  n('lang/java-programming/exceptions-io', '异常、IO 与序列化', 4, 2, ['lang/java-programming/classes-interfaces'], ['lang/java-programming/build-modern-java'], ['异常', 'try-with-resources', '文件IO', 'NIO', '序列化']),
  n('lang/java-programming/concurrent-jvm', '多线程与并发', 5, 3, ['lang/java-programming/collections-generics', 'lang/java-programming/exceptions-io'], ['cs/operating-systems/synchronization'], ['线程', '线程池', '锁', '并发集合', '内存模型']),
  n('lang/java-programming/build-modern-java', '模块化、构建与工程实践', 6, 3, ['lang/java-programming/concurrent-jvm'], ['cs/software-engineering/testing', 'cs/software-engineering/management'], ['Maven', 'JUnit', '反射', '注解', '模块化']),

  // ============ 编程语言 · 编程语言原理 ============
  n('lang/programming-language-principles/syntax-semantics', '语法、语义与语言分类', 1, 2, ['lang/c-programming/control-functions'], [], ['BNF', '抽象语法树', '操作语义', '指称语义', '语言谱系']),
  n('lang/programming-language-principles/lambda-bindings', 'λ 演算与作用域', 2, 3, ['lang/programming-language-principles/syntax-semantics'], ['lang/programming-language-principles/functions-closures'], ['λ演算', '绑定', 'α转换', 'β归约', '自由变量']),
  n('lang/programming-language-principles/types-type-reasoning', '类型系统与类型推理', 3, 3, ['lang/programming-language-principles/lambda-bindings'], ['lang/cpp-programming/templates-generics'], ['类型判断', '多态', '参数化', '子类型', '类型推导']),
  n('lang/programming-language-principles/functions-closures', '高阶函数、闭包与求值策略', 4, 3, ['lang/programming-language-principles/lambda-bindings'], ['lang/programming-language-principles/paradigms-logic'], ['高阶函数', '闭包', '惰性求值', '尾调用', '续延']),
  n('lang/programming-language-principles/memory-concurrency', '内存管理与并发语义', 5, 3, ['lang/programming-language-principles/types-type-reasoning'], ['cs/operating-systems/virtual-memory'], ['垃圾回收', '引用计数', '所有权', '数据竞争', '原子操作']),
  n('lang/programming-language-principles/paradigms-logic', '函数式、逻辑式范式与语言设计', 6, 4, ['lang/programming-language-principles/functions-closures', 'lang/programming-language-principles/memory-concurrency'], [], ['函数式编程', '逻辑式编程', '模式匹配', '效应系统', '语言设计']),
];
