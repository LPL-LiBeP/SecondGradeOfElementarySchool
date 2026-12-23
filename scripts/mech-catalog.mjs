// 机械与能源（mech）学科课程注册表：机械、能源动力、工程力学方向的主干课程。
// 课程顺序即展示顺序；先修关系在课程级只表达主干依赖，节点级关系写在 knowledge/mech 各节点 frontmatter。

export const MECH_COURSES = [
  { id: 'mech/engineering-mechanics', name: '工程力学', subject: 'mech', order: 1 },
  { id: 'mech/fluid-mechanics', name: '流体力学', subject: 'mech', order: 2 },
  { id: 'mech/engineering-thermodynamics', name: '工程热力学', subject: 'mech', order: 3 },
  { id: 'mech/heat-transfer', name: '传热学', subject: 'mech', order: 4 },
  { id: 'mech/theory-of-machines', name: '机械原理', subject: 'mech', order: 5 },
  { id: 'mech/machine-design', name: '机械设计基础', subject: 'mech', order: 6 },
];

export const MECH_COURSE_PREREQUISITES = {
  'mech/engineering-mechanics': ['physics/mechanics'],
  'mech/fluid-mechanics': ['physics/mechanics', 'math/analysis'],
  'mech/engineering-thermodynamics': ['physics/thermology'],
  'mech/heat-transfer': ['mech/engineering-mechanics', 'mech/fluid-mechanics', 'mech/engineering-thermodynamics'],
  'mech/theory-of-machines': ['mech/engineering-mechanics'],
  'mech/machine-design': ['mech/theory-of-machines', 'mech/heat-transfer'],
};
