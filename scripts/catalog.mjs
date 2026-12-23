// 学科与课程的注册表（课程顺序即图谱/大纲中的展示顺序）
import { GRADUATE_COURSES, GRADUATE_COURSE_PREREQUISITES } from './graduate-catalog.mjs';
import { EE_COURSES, EE_COURSE_PREREQUISITES } from './ee-catalog.mjs';
import { MECH_COURSES, MECH_COURSE_PREREQUISITES } from './mech-catalog.mjs';
import { LANG_COURSES, LANG_COURSE_PREREQUISITES } from './lang-catalog.mjs';
import { MED_COURSES, MED_COURSE_PREREQUISITES } from './med-catalog.mjs';

export const SUBJECTS = {
  math: { name: '数学', color: '#2563eb' },
  physics: { name: '物理', color: '#dc2626' },
  chemistry: { name: '化学', color: '#059669' },
  cs: { name: '计算机', color: '#7c3aed' },
  ee: { name: '电子电气', color: '#ea580c' },
  mech: { name: '机械与能源', color: '#0891b2' },
  lang: { name: '编程语言', color: '#db2777' },
  med: { name: '医学', color: '#be123c' },
};

export const COURSES = [
  { id: 'math/analysis', name: '数学分析', subject: 'math', order: 1 },
  { id: 'math/algebra', name: '高等代数', subject: 'math', order: 2 },
  { id: 'math/abstract-algebra', name: '抽象代数', subject: 'math', order: 3 },
  { id: 'math/complex-analysis', name: '复变函数', subject: 'math', order: 4 },
  { id: 'math/probability', name: '概率论与数理统计', subject: 'math', order: 5 },
  { id: 'math/real-analysis', name: '实变函数', subject: 'math', order: 6 },
  { id: 'math/analytic-geometry', name: '解析几何', subject: 'math', order: 7 },
  { id: 'math/ode', name: '常微分方程', subject: 'math', order: 8 },
  { id: 'math/pde', name: '偏微分方程', subject: 'math', order: 9 },
  { id: 'math/differential-geometry', name: '微分几何', subject: 'math', order: 10 },
  { id: 'math/topology', name: '拓扑学', subject: 'math', order: 11 },
  { id: 'math/functional-analysis', name: '泛函分析', subject: 'math', order: 12 },
  { id: 'math/numerical-analysis', name: '数值分析', subject: 'math', order: 13 },
  { id: 'math/mathematical-modeling', name: '数学建模', subject: 'math', order: 14 },
  { id: 'math/operations-research', name: '运筹学与最优化', subject: 'math', order: 15 },
  { id: 'math/number-theory', name: '初等数论', subject: 'math', order: 16 },
  { id: 'math/combinatorics', name: '组合数学', subject: 'math', order: 17 },
  { id: 'math/graph-theory', name: '图论', subject: 'math', order: 18 },
  { id: 'math/mathematical-logic', name: '数理逻辑', subject: 'math', order: 19 },
  { id: 'math/stochastic-processes', name: '随机过程', subject: 'math', order: 20 },
  { id: 'math/multivariate-statistics', name: '多元统计分析', subject: 'math', order: 21 },
  { id: 'math/time-series', name: '时间序列分析', subject: 'math', order: 22 },
  { id: 'math/manifolds', name: '微分流形', subject: 'math', order: 23 },
  { id: 'math/algebraic-topology', name: '代数拓扑', subject: 'math', order: 24 },
  { id: 'math/harmonic-analysis', name: '调和分析', subject: 'math', order: 25 },
  { id: 'math/dynamical-systems', name: '动力系统', subject: 'math', order: 26 },

  { id: 'physics/mechanics', name: '力学', subject: 'physics', order: 1 },
  { id: 'physics/thermology', name: '热学', subject: 'physics', order: 2 },
  { id: 'physics/electromagnetism', name: '电磁学', subject: 'physics', order: 3 },
  { id: 'physics/optics', name: '光学', subject: 'physics', order: 4 },
  { id: 'physics/theoretical-mechanics', name: '理论力学', subject: 'physics', order: 5 },
  { id: 'physics/electrodynamics', name: '电动力学', subject: 'physics', order: 6 },
  { id: 'physics/quantum-mechanics', name: '量子力学', subject: 'physics', order: 7 },
  { id: 'physics/statistical-mechanics', name: '热力学与统计物理', subject: 'physics', order: 8 },
  { id: 'physics/atomic-physics', name: '原子物理学', subject: 'physics', order: 9 },
  { id: 'physics/mathematical-physics-methods', name: '数学物理方法', subject: 'physics', order: 10 },
  { id: 'physics/solid-state-physics', name: '固体物理', subject: 'physics', order: 11 },
  { id: 'physics/computational-physics', name: '计算物理', subject: 'physics', order: 12 },
  { id: 'physics/physics-experiment', name: '物理实验', subject: 'physics', order: 13 },
  { id: 'physics/modern-physics-experiment', name: '近代物理实验', subject: 'physics', order: 14 },
  { id: 'physics/astrophysics', name: '天体物理', subject: 'physics', order: 15 },
  { id: 'physics/general-relativity', name: '广义相对论', subject: 'physics', order: 16 },
  { id: 'physics/particle-nuclear-physics', name: '粒子物理与核物理', subject: 'physics', order: 17 },
  { id: 'physics/quantum-information', name: '量子信息与量子计算', subject: 'physics', order: 18 },
  { id: 'physics/plasma-physics', name: '等离子体物理', subject: 'physics', order: 19 },
  { id: 'physics/semiconductor-physics', name: '半导体物理', subject: 'physics', order: 20 },

  { id: 'chemistry/inorganic', name: '无机化学', subject: 'chemistry', order: 1 },
  { id: 'chemistry/organic', name: '有机化学', subject: 'chemistry', order: 2 },
  { id: 'chemistry/analytical', name: '分析化学', subject: 'chemistry', order: 3 },
  { id: 'chemistry/physical-chem', name: '物理化学', subject: 'chemistry', order: 4 },
  { id: 'chemistry/general-chemistry', name: '普通化学', subject: 'chemistry', order: 5 },
  { id: 'chemistry/structural-chemistry', name: '结构化学', subject: 'chemistry', order: 6 },
  { id: 'chemistry/instrumental-analysis', name: '仪器分析', subject: 'chemistry', order: 7 },
  { id: 'chemistry/polymer-chemistry', name: '高分子化学', subject: 'chemistry', order: 8 },
  { id: 'chemistry/polymer-physics', name: '高分子物理', subject: 'chemistry', order: 9 },
  { id: 'chemistry/biochemistry', name: '生物化学', subject: 'chemistry', order: 10 },
  { id: 'chemistry/chemical-engineering-basics', name: '化工基础', subject: 'chemistry', order: 11 },
  { id: 'chemistry/computational-chemistry', name: '计算化学', subject: 'chemistry', order: 12 },
  { id: 'chemistry/materials-chemistry', name: '材料化学', subject: 'chemistry', order: 13 },
  { id: 'chemistry/environmental-chemistry', name: '环境化学', subject: 'chemistry', order: 14 },
  { id: 'chemistry/chemical-experiments', name: '化学实验', subject: 'chemistry', order: 15 },

  { id: 'cs/computer-organization', name: '计算机组成原理', subject: 'cs', order: 1 },
  { id: 'cs/data-structures', name: '数据结构', subject: 'cs', order: 2 },
  { id: 'cs/networks', name: '计算机网络', subject: 'cs', order: 3 },
  { id: 'cs/operating-systems', name: '操作系统', subject: 'cs', order: 4 },
  { id: 'cs/discrete-math', name: '离散数学', subject: 'cs', order: 5 },
  { id: 'cs/algorithm-design', name: '算法设计与分析', subject: 'cs', order: 6 },
  { id: 'cs/digital-logic', name: '数字逻辑', subject: 'cs', order: 7 },
  { id: 'cs/database-systems', name: '数据库系统', subject: 'cs', order: 8 },
  { id: 'cs/compilers', name: '编译原理', subject: 'cs', order: 9 },
  { id: 'cs/software-engineering', name: '软件工程', subject: 'cs', order: 10 },
  { id: 'cs/computer-graphics', name: '计算机图形学', subject: 'cs', order: 11 },
  { id: 'cs/artificial-intelligence', name: '人工智能导论', subject: 'cs', order: 12 },
  { id: 'cs/machine-learning', name: '机器学习', subject: 'cs', order: 13 },
  { id: 'cs/theory-of-computation', name: '计算理论', subject: 'cs', order: 14 },

  // 电子电气课程（定义在 ee-catalog.mjs）
  ...EE_COURSES,

  // 机械与能源课程（定义在 mech-catalog.mjs）
  ...MECH_COURSES,

  // 编程语言课程（定义在 lang-catalog.mjs）
  ...LANG_COURSES,

  // 医学课程（定义在 med-catalog.mjs）
  ...MED_COURSES,

  // 研究生课程（定义在 graduate-catalog.mjs）
  ...GRADUATE_COURSES,
];

export const COURSE_BY_ID = Object.fromEntries(COURSES.map((c) => [c.id, c]));

// 课程级先修关系：键为课程 id，值为必须先修完的课程 id 列表。
// 节点级先修关系写在 knowledge/ 各节点的 prerequisites 中；这里只表达课程之间的主线依赖。
export const COURSE_PREREQUISITES = {
  // 数学
  'math/analysis': [],
  'math/algebra': [],
  'math/abstract-algebra': ['math/algebra'],
  'math/complex-analysis': ['math/analysis'],
  'math/probability': ['math/analysis'],
  'math/real-analysis': ['math/analysis'],
  'math/analytic-geometry': [],
  'math/ode': ['math/analysis', 'math/algebra'],
  'math/pde': ['math/analysis', 'math/ode'],
  'math/differential-geometry': ['math/analysis', 'math/algebra'],
  'math/topology': ['math/analysis'],
  'math/functional-analysis': ['math/analysis', 'math/real-analysis'],
  'math/numerical-analysis': ['math/analysis', 'math/algebra'],
  'math/mathematical-modeling': ['math/analysis', 'math/algebra', 'math/probability'],
  'math/operations-research': ['math/analysis', 'math/algebra'],
  'math/number-theory': ['math/algebra'],
  'math/combinatorics': ['math/algebra'],
  'math/graph-theory': ['math/combinatorics', 'math/algebra'],
  'math/mathematical-logic': [],
  'math/stochastic-processes': ['math/probability', 'math/real-analysis'],
  'math/multivariate-statistics': ['math/probability', 'math/algebra'],
  'math/time-series': ['math/probability'],
  'math/manifolds': ['math/analysis', 'math/topology', 'math/differential-geometry'],
  'math/algebraic-topology': ['math/topology', 'math/abstract-algebra'],
  'math/harmonic-analysis': ['math/real-analysis', 'math/functional-analysis'],
  'math/dynamical-systems': ['math/analysis', 'math/ode'],

  // 物理
  'physics/mechanics': [],
  'physics/thermology': [],
  'physics/electromagnetism': ['physics/mechanics', 'physics/thermology'],
  'physics/optics': ['physics/electromagnetism'],
  'physics/theoretical-mechanics': ['physics/mechanics', 'math/analysis', 'math/ode'],
  'physics/electrodynamics': ['physics/electromagnetism', 'math/analysis', 'math/ode'],
  'physics/quantum-mechanics': ['physics/theoretical-mechanics', 'math/analysis', 'math/ode'],
  'physics/statistical-mechanics': ['physics/thermology', 'math/analysis'],
  'physics/atomic-physics': ['physics/electromagnetism', 'physics/quantum-mechanics'],
  'physics/mathematical-physics-methods': ['math/analysis', 'math/ode'],
  'physics/solid-state-physics': ['physics/quantum-mechanics', 'physics/statistical-mechanics'],
  'physics/computational-physics': ['physics/mechanics', 'math/numerical-analysis'],
  'physics/physics-experiment': ['physics/mechanics'],
  'physics/modern-physics-experiment': ['physics/physics-experiment', 'physics/atomic-physics'],
  'physics/astrophysics': ['physics/mechanics', 'physics/thermology', 'physics/optics'],
  'physics/general-relativity': ['physics/electrodynamics', 'physics/theoretical-mechanics', 'math/differential-geometry'],
  'physics/particle-nuclear-physics': ['physics/quantum-mechanics', 'physics/electrodynamics'],
  'physics/quantum-information': ['physics/quantum-mechanics', 'math/algebra'],
  'physics/plasma-physics': ['physics/electromagnetism', 'physics/statistical-mechanics'],
  'physics/semiconductor-physics': ['physics/solid-state-physics', 'physics/quantum-mechanics'],

  // 化学
  'chemistry/inorganic': ['chemistry/general-chemistry'],
  'chemistry/organic': ['chemistry/general-chemistry'],
  'chemistry/analytical': ['chemistry/general-chemistry'],
  'chemistry/physical-chem': ['chemistry/general-chemistry', 'physics/thermology'],
  'chemistry/general-chemistry': [],
  'chemistry/structural-chemistry': ['chemistry/general-chemistry', 'physics/quantum-mechanics'],
  'chemistry/instrumental-analysis': ['chemistry/analytical', 'chemistry/physical-chem'],
  'chemistry/polymer-chemistry': ['chemistry/organic', 'chemistry/physical-chem'],
  'chemistry/polymer-physics': ['chemistry/polymer-chemistry', 'chemistry/physical-chem'],
  'chemistry/biochemistry': ['chemistry/organic'],
  'chemistry/chemical-engineering-basics': ['chemistry/physical-chem', 'physics/mechanics', 'physics/thermology'],
  'chemistry/computational-chemistry': ['chemistry/structural-chemistry', 'chemistry/physical-chem'],
  'chemistry/materials-chemistry': ['chemistry/inorganic', 'chemistry/physical-chem'],
  'chemistry/environmental-chemistry': ['chemistry/analytical', 'chemistry/inorganic'],
  'chemistry/chemical-experiments': ['chemistry/inorganic', 'chemistry/organic', 'chemistry/analytical'],

  // 计算机
  'cs/computer-organization': [],
  'cs/data-structures': [],
  'cs/networks': ['cs/computer-organization'],
  'cs/operating-systems': ['cs/computer-organization', 'cs/data-structures'],
  'cs/discrete-math': [],
  'cs/algorithm-design': ['cs/data-structures', 'cs/discrete-math'],
  'cs/digital-logic': ['cs/computer-organization'],
  'cs/database-systems': ['cs/data-structures'],
  'cs/compilers': ['cs/data-structures', 'cs/computer-organization'],
  'cs/software-engineering': ['cs/data-structures'],
  'cs/computer-graphics': ['cs/data-structures', 'math/algebra'],
  'cs/artificial-intelligence': ['cs/data-structures', 'cs/discrete-math', 'math/probability'],
  'cs/machine-learning': ['cs/algorithm-design', 'math/probability', 'math/algebra'],
  'cs/theory-of-computation': ['cs/discrete-math'],

  // 电子电气
  ...EE_COURSE_PREREQUISITES,

  // 机械与能源
  ...MECH_COURSE_PREREQUISITES,

  // 编程语言
  ...LANG_COURSE_PREREQUISITES,

  // 医学
  ...MED_COURSE_PREREQUISITES,

  // 研究生课程先修关系（定义在 graduate-catalog.mjs）
  ...GRADUATE_COURSE_PREREQUISITES,
};
