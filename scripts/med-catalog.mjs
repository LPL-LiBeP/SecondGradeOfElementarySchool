// 医学（med）学科课程注册表：临床医学主干的基础与临床课程。
// 课程顺序即展示顺序；先修关系在课程级只表达主干依赖，节点级关系写在 knowledge/med 各节点 frontmatter。

export const MED_COURSES = [
  { id: 'med/anatomy', name: '系统解剖学', subject: 'med', order: 1 },
  { id: 'med/histology-embryology', name: '组织学与胚胎学', subject: 'med', order: 2 },
  { id: 'med/physiology', name: '生理学', subject: 'med', order: 3 },
  { id: 'med/medical-immunology', name: '医学免疫学', subject: 'med', order: 4 },
  { id: 'med/medical-microbiology', name: '医学微生物学', subject: 'med', order: 5 },
  { id: 'med/pathology', name: '病理学', subject: 'med', order: 6 },
  { id: 'med/pathophysiology', name: '病理生理学', subject: 'med', order: 7 },
  { id: 'med/pharmacology', name: '药理学', subject: 'med', order: 8 },
  { id: 'med/diagnostics', name: '诊断学', subject: 'med', order: 9 },
  { id: 'med/medical-imaging', name: '医学影像学', subject: 'med', order: 10 },
  { id: 'med/internal-medicine', name: '内科学', subject: 'med', order: 11 },
  { id: 'med/surgery', name: '外科学', subject: 'med', order: 12 },
  { id: 'med/obstetrics-gynecology', name: '妇产科学', subject: 'med', order: 13 },
  { id: 'med/pediatrics', name: '儿科学', subject: 'med', order: 14 },
  { id: 'med/neurology', name: '神经病学', subject: 'med', order: 15 },
];

export const MED_COURSE_PREREQUISITES = {
  'med/anatomy': [],
  'med/histology-embryology': ['med/anatomy'],
  'med/physiology': ['med/anatomy', 'med/histology-embryology'],
  'med/medical-immunology': ['med/histology-embryology', 'chemistry/biochemistry'],
  'med/medical-microbiology': ['med/histology-embryology'],
  'med/pathology': ['med/physiology', 'med/histology-embryology'],
  'med/pathophysiology': ['med/physiology', 'med/pathology'],
  'med/pharmacology': ['med/physiology', 'med/pathology'],
  'med/diagnostics': ['med/physiology', 'med/pathology', 'med/pharmacology'],
  'med/medical-imaging': ['med/anatomy', 'med/diagnostics'],
  'med/internal-medicine': ['med/diagnostics', 'med/pathology', 'med/pharmacology', 'med/pathophysiology'],
  'med/surgery': ['med/anatomy', 'med/diagnostics', 'med/pathophysiology'],
  'med/obstetrics-gynecology': ['med/anatomy', 'med/physiology', 'med/pathology'],
  'med/pediatrics': ['med/physiology', 'med/internal-medicine'],
  'med/neurology': ['med/anatomy', 'med/physiology', 'med/pathology'],
};
