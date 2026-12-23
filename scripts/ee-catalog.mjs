// 电子电气（ee）学科课程注册表：本科电子、电气、通信方向的主干课程。
// 课程顺序即展示顺序；先修关系在课程级只表达主干依赖，节点级关系写在 knowledge/ee 各节点 frontmatter。

export const EE_COURSES = [
  { id: 'ee/circuit-analysis', name: '电路分析', subject: 'ee', order: 1 },
  { id: 'ee/analog-electronics', name: '模拟电子技术', subject: 'ee', order: 2 },
  { id: 'ee/digital-electronics', name: '数字电子技术', subject: 'ee', order: 3 },
  { id: 'ee/signals-systems', name: '信号与系统', subject: 'ee', order: 4 },
  { id: 'ee/control-theory', name: '自动控制原理', subject: 'ee', order: 5 },
  { id: 'ee/electromagnetic-fields', name: '电磁场与电磁波', subject: 'ee', order: 6 },
  { id: 'ee/communication-principles', name: '通信原理', subject: 'ee', order: 7 },
  { id: 'ee/power-electronics', name: '电力电子技术', subject: 'ee', order: 8 },
  { id: 'ee/electric-machinery', name: '电机学', subject: 'ee', order: 9 },
];

export const EE_COURSE_PREREQUISITES = {
  'ee/circuit-analysis': ['physics/electromagnetism'],
  'ee/analog-electronics': ['ee/circuit-analysis'],
  'ee/digital-electronics': ['ee/circuit-analysis', 'cs/digital-logic'],
  'ee/signals-systems': ['ee/circuit-analysis', 'math/ode'],
  'ee/control-theory': ['ee/signals-systems', 'math/ode'],
  'ee/electromagnetic-fields': ['physics/electromagnetism', 'math/analysis'],
  'ee/communication-principles': ['ee/signals-systems', 'math/probability'],
  'ee/power-electronics': ['ee/analog-electronics', 'ee/circuit-analysis'],
  'ee/electric-machinery': ['ee/circuit-analysis', 'ee/electromagnetic-fields', 'ee/control-theory'],
};
