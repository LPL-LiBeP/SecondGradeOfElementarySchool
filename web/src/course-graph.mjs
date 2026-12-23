// 课程级依赖图谱：根据 scripts/catalog.mjs 计算课程层级、先修边与统计信息。
import { SUBJECTS, COURSES, COURSE_PREREQUISITES } from '../../scripts/catalog.mjs';
import { getKnowledge } from './knowledge.mjs';

const SUBJECT_ORDER = ['math', 'physics', 'chemistry', 'cs', 'ee', 'mech', 'lang', 'med'];

/**
 * 构建课程依赖数据，供页面服务端渲染与交互式图谱使用。
 */
export function getCourseGraph() {
  const { nodes, exercises } = getKnowledge();
  const byId = new Map(COURSES.map((c) => [c.id, c]));

  // 每个课程的知识节点数 / 习题数 / 骨架节点数，以及节点明细
  const counts = new Map();
  const nodesByCourse = new Map();
  for (const n of nodes) {
    const courseId = `${n.subject}/${n.courseSlug}`;
    const item = counts.get(courseId) || { nodes: 0, exercises: 0, stubs: 0 };
    item.nodes += 1;
    item.exercises += n.exerciseCount || 0;
    if (n.stub) item.stubs += 1;
    counts.set(courseId, item);
    const list = nodesByCourse.get(courseId) || [];
    list.push({
      id: n.id,
      title: n.title,
      order: n.order,
      difficulty: n.difficulty,
      stub: !!n.stub,
      exerciseCount: n.exerciseCount || 0,
    });
    nodesByCourse.set(courseId, list);
  }
  for (const list of nodesByCourse.values()) {
    list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || a.id.localeCompare(b.id));
  }

  // 课程先修表：去重、过滤无效引用与自环
  const prereqOf = new Map();
  for (const c of COURSES) {
    const raw = COURSE_PREREQUISITES[c.id] || [];
    const ps = [];
    for (const p of raw) {
      if (p === c.id || !byId.has(p)) continue;
      if (!ps.includes(p)) ps.push(p);
    }
    prereqOf.set(c.id, ps);
  }

  const dependentsOf = new Map(COURSES.map((c) => [c.id, []]));
  for (const c of COURSES) {
    for (const p of prereqOf.get(c.id)) dependentsOf.get(p).push(c.id);
  }

  // Kahn 拓扑排序 + 最长先修链层级（同时检测环）
  const indegree = new Map(COURSES.map((c) => [c.id, prereqOf.get(c.id).length]));
  const queue = COURSES.filter((c) => indegree.get(c.id) === 0).map((c) => c.id);
  const topo = [];
  while (queue.length) {
    const id = queue.shift();
    topo.push(id);
    for (const d of dependentsOf.get(id)) {
      indegree.set(d, indegree.get(d) - 1);
      if (indegree.get(d) === 0) queue.push(d);
    }
  }
  const hasCycle = topo.length !== COURSES.length;
  const levelOf = new Map();
  for (const id of topo) {
    const ps = prereqOf.get(id);
    levelOf.set(id, ps.length ? 1 + Math.max(...ps.map((p) => levelOf.get(p))) : 0);
  }

  const courses = COURSES.map((c) => {
    const cnt = counts.get(c.id) || { nodes: 0, exercises: 0, stubs: 0 };
    const subject = SUBJECTS[c.subject] || { name: c.subject, color: '#4f46e5' };
    const nodeList = nodesByCourse.get(c.id) || [];
    return {
      id: c.id,
      name: c.name,
      subject: c.subject,
      subjectName: subject.name,
      color: subject.color,
      stage: c.level === 'graduate' ? 'graduate' : 'undergraduate',
      stageLabel: c.level === 'graduate' ? '研究生' : '本科',
      order: c.order,
      level: levelOf.get(c.id) || 0,
      nodeCount: cnt.nodes,
      exerciseCount: cnt.exercises,
      stubCount: cnt.stubs,
      firstNodeId: nodeList[0] ? nodeList[0].id : '',
      nodes: nodeList,
      prereqs: prereqOf.get(c.id),
      dependents: dependentsOf.get(c.id),
    };
  });

  const edges = [];
  for (const c of courses) {
    for (const p of c.prereqs) {
      edges.push({
        source: p,
        target: c.id,
        cross: byId.get(p).subject !== c.subject,
      });
    }
  }

  const subjects = SUBJECT_ORDER.filter((sid) => SUBJECTS[sid]).map((sid) => ({
    id: sid,
    name: SUBJECTS[sid].name,
    color: SUBJECTS[sid].color,
    count: courses.filter((c) => c.subject === sid).length,
  }));

  const maxLevel = courses.reduce((m, c) => Math.max(m, c.level), 0);
  const levelCounts = Array.from({ length: maxLevel + 1 }, (_, lv) =>
    courses.filter((c) => c.level === lv).length
  );

  return {
    subjects,
    courses,
    edges,
    maxLevel,
    levelCounts,
    hasCycle,
    stats: {
      courses: courses.length,
      undergrad: courses.filter((c) => c.stage === 'undergraduate').length,
      graduate: courses.filter((c) => c.stage === 'graduate').length,
      edges: edges.length,
      crossEdges: edges.filter((e) => e.cross).length,
      levels: maxLevel + 1,
      nodes: nodes.length,
      exercises: exercises.length,
    },
  };
}
