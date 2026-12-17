// 研究生课程注册表：与本科课程共用同一套节点/图谱/习题工具。
// 通过 catalog.mjs 合并进 COURSES 与 COURSE_PREREQUISITES。
// level 字段仅研究生课程显式标注为 'graduate'；本科课程沿用缺省（未标注）。
export const GRADUATE_COURSES = [
  // ============ 数学（研究生） ============
  { id: 'math/commutative-algebra', name: '交换代数', subject: 'math', order: 27, level: 'graduate' },
  { id: 'math/algebraic-geometry', name: '代数几何', subject: 'math', order: 28, level: 'graduate' },
  { id: 'math/riemannian-geometry', name: '黎曼几何', subject: 'math', order: 29, level: 'graduate' },
  { id: 'math/lie-groups', name: '李群与李代数', subject: 'math', order: 30, level: 'graduate' },
  { id: 'math/stochastic-calculus', name: '随机分析', subject: 'math', order: 31, level: 'graduate' },
  { id: 'math/algebraic-number-theory', name: '代数数论', subject: 'math', order: 32, level: 'graduate' },
  { id: 'math/advanced-pde', name: '偏微分方程 II', subject: 'math', order: 33, level: 'graduate' },

  // ============ 物理（研究生） ============
  { id: 'physics/advanced-quantum-mechanics', name: '高等量子力学', subject: 'physics', order: 21, level: 'graduate' },
  { id: 'physics/quantum-field-theory', name: '量子场论', subject: 'physics', order: 22, level: 'graduate' },
  { id: 'physics/advanced-statistical-mechanics', name: '高等统计物理', subject: 'physics', order: 23, level: 'graduate' },
  { id: 'physics/condensed-matter-theory', name: '凝聚态理论', subject: 'physics', order: 24, level: 'graduate' },
  { id: 'physics/cosmology', name: '宇宙学', subject: 'physics', order: 25, level: 'graduate' },
  { id: 'physics/quantum-optics', name: '量子光学', subject: 'physics', order: 26, level: 'graduate' },
  { id: 'physics/particle-physics', name: '粒子物理', subject: 'physics', order: 27, level: 'graduate' },

  // ============ 化学（研究生） ============
  { id: 'chemistry/advanced-organic-chemistry', name: '高等有机化学', subject: 'chemistry', order: 16, level: 'graduate' },
  { id: 'chemistry/advanced-inorganic-chemistry', name: '高等无机化学', subject: 'chemistry', order: 17, level: 'graduate' },
  { id: 'chemistry/advanced-analytical-chemistry', name: '高等分析化学', subject: 'chemistry', order: 18, level: 'graduate' },
  { id: 'chemistry/quantum-chemistry', name: '量子化学', subject: 'chemistry', order: 19, level: 'graduate' },
  { id: 'chemistry/chemical-biology', name: '化学生物学', subject: 'chemistry', order: 20, level: 'graduate' },
  { id: 'chemistry/catalysis', name: '催化化学', subject: 'chemistry', order: 21, level: 'graduate' },

  // ============ 计算机（研究生） ============
  { id: 'cs/advanced-algorithms', name: '高级算法', subject: 'cs', order: 15, level: 'graduate' },
  { id: 'cs/computational-complexity', name: '计算复杂性', subject: 'cs', order: 16, level: 'graduate' },
  { id: 'cs/distributed-systems', name: '分布式系统', subject: 'cs', order: 17, level: 'graduate' },
  { id: 'cs/database-system-implementation', name: '数据库系统实现', subject: 'cs', order: 18, level: 'graduate' },
  { id: 'cs/machine-learning-theory', name: '机器学习理论', subject: 'cs', order: 19, level: 'graduate' },
  { id: 'cs/cryptography', name: '密码学', subject: 'cs', order: 20, level: 'graduate' },
];

// 研究生课程先修关系：均引用已有本科课程或更早的研究生课程。
export const GRADUATE_COURSE_PREREQUISITES = {
  // 数学
  'math/commutative-algebra': ['math/abstract-algebra'],
  'math/algebraic-geometry': ['math/commutative-algebra', 'math/topology'],
  'math/riemannian-geometry': ['math/differential-geometry', 'math/manifolds'],
  'math/lie-groups': ['math/manifolds', 'math/abstract-algebra'],
  'math/stochastic-calculus': ['math/stochastic-processes', 'math/real-analysis'],
  'math/algebraic-number-theory': ['math/abstract-algebra', 'math/number-theory'],
  'math/advanced-pde': ['math/pde', 'math/functional-analysis'],

  // 物理
  'physics/advanced-quantum-mechanics': ['physics/quantum-mechanics'],
  'physics/quantum-field-theory': ['physics/advanced-quantum-mechanics', 'physics/electrodynamics'],
  'physics/advanced-statistical-mechanics': ['physics/statistical-mechanics'],
  'physics/condensed-matter-theory': ['physics/solid-state-physics', 'physics/statistical-mechanics', 'physics/quantum-mechanics'],
  'physics/cosmology': ['physics/general-relativity'],
  'physics/quantum-optics': ['physics/optics', 'physics/quantum-mechanics'],
  'physics/particle-physics': ['physics/quantum-field-theory'],

  // 化学
  'chemistry/advanced-organic-chemistry': ['chemistry/organic', 'chemistry/physical-chem'],
  'chemistry/advanced-inorganic-chemistry': ['chemistry/inorganic', 'chemistry/structural-chemistry'],
  'chemistry/advanced-analytical-chemistry': ['chemistry/analytical', 'chemistry/instrumental-analysis'],
  'chemistry/quantum-chemistry': ['chemistry/structural-chemistry', 'chemistry/physical-chem', 'physics/quantum-mechanics'],
  'chemistry/chemical-biology': ['chemistry/biochemistry', 'chemistry/organic'],
  'chemistry/catalysis': ['chemistry/physical-chem', 'chemistry/inorganic'],

  // 计算机
  'cs/advanced-algorithms': ['cs/algorithm-design', 'cs/discrete-math'],
  'cs/computational-complexity': ['cs/theory-of-computation', 'cs/algorithm-design'],
  'cs/distributed-systems': ['cs/operating-systems', 'cs/networks'],
  'cs/database-system-implementation': ['cs/database-systems', 'cs/operating-systems'],
  'cs/machine-learning-theory': ['cs/machine-learning', 'math/probability', 'math/algebra'],
  'cs/cryptography': ['cs/discrete-math', 'cs/theory-of-computation', 'math/number-theory'],
};
