// 编程语言（lang）学科课程注册表：本科程序设计语言的入门与进阶课程。
// 课程顺序即展示顺序；先修关系在课程级只表达主干依赖，节点级关系写在 knowledge/lang 各节点 frontmatter。

export const LANG_COURSES = [
  { id: 'lang/c-programming', name: 'C 语言程序设计', subject: 'lang', order: 1 },
  { id: 'lang/cpp-programming', name: 'C++ 程序设计', subject: 'lang', order: 2 },
  { id: 'lang/python-programming', name: 'Python 程序设计', subject: 'lang', order: 3 },
  { id: 'lang/java-programming', name: 'Java 程序设计', subject: 'lang', order: 4 },
  { id: 'lang/programming-language-principles', name: '编程语言原理', subject: 'lang', order: 5 },
];

export const LANG_COURSE_PREREQUISITES = {
  'lang/c-programming': [],
  'lang/cpp-programming': ['lang/c-programming'],
  'lang/python-programming': [],
  'lang/java-programming': ['lang/c-programming'],
  'lang/programming-language-principles': ['lang/c-programming', 'cs/theory-of-computation'],
};
