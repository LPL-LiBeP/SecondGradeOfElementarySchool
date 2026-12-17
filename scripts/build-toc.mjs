// 生成《目录.md》：四大学科 · 全部课程 · 全部节点的分层总目录。
// 用法：node scripts/build-toc.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUBJECTS, COURSES, COURSE_PREREQUISITES } from './catalog.mjs';
import { CURRICULUM } from './curriculum.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const nodesByCourse = new Map(COURSES.map((c) => [c.id, []]));
for (const node of CURRICULUM) {
  const courseId = node.id.split('/').slice(0, 2).join('/');
  const list = nodesByCourse.get(courseId);
  if (list) list.push(node);
}
for (const list of nodesByCourse.values()) list.sort((a, b) => a.order - b.order);

const courseCount = new Map();
for (const c of COURSES) courseCount.set(c.subject, (courseCount.get(c.subject) || 0) + 1);

// ---------- 课程级依赖关系 ----------
const courseById = new Map(COURSES.map((c) => [c.id, c]));
const prereqOf = new Map();
for (const c of COURSES) {
  const raw = COURSE_PREREQUISITES[c.id] || [];
  const ps = [...new Set(raw)];
  for (const p of ps) {
    if (!courseById.has(p)) {
      console.error(`课程依赖表错误：课程 ${c.id} 引用了不存在的先修课程 ${p}`);
      process.exit(1);
    }
    if (p === c.id) {
      console.error(`课程依赖表错误：课程 ${c.id} 不能以自身为先修`);
      process.exit(1);
    }
  }
  prereqOf.set(c.id, ps);
}

// Kahn 拓扑排序 + 层级（最长前置链长度）：同时完成环检测。
const dependentsOf = new Map(COURSES.map((c) => [c.id, []]));
const indegree = new Map();
for (const c of COURSES) {
  indegree.set(c.id, prereqOf.get(c.id).length);
  for (const p of prereqOf.get(c.id)) dependentsOf.get(p).push(c.id);
}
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
if (topo.length !== COURSES.length) {
  const cyc = COURSES.filter((c) => !topo.includes(c.id)).map((c) => c.id);
  console.error(`课程依赖存在环，涉及：${cyc.join('、')}`);
  process.exit(1);
}
const levelOf = new Map();
for (const id of topo) {
  const ps = prereqOf.get(id);
  levelOf.set(id, ps.length ? 1 + Math.max(...ps.map((p) => levelOf.get(p))) : 0);
}
const maxLevel = Math.max(0, ...levelOf.values());
const mermaidId = (id) => 'c_' + id.replace(/[^a-zA-Z0-9]/g, '_');

const lines = [];
lines.push('# 本科知识体系总目录（大致）');
lines.push('');
lines.push('> 四大学科 · ' + COURSES.length + ' 门课程 · ' + CURRICULUM.length + ' 个节点。本文件由 `node scripts/build-toc.mjs` 自动生成，请勿手改。');
lines.push('> 每个节点包含定位、知识清单、核心内容、关键推导与直觉、常见误区、自查问题；');
lines.push('> 交互式图谱见 `graph/knowledge-map.html`，按前置关系排好的详细大纲见 `graph/map.md`。');
lines.push('');

lines.push('## 课程依赖关系');
lines.push('');
lines.push('> 箭头 A → B 表示「A 是 B 的先修课程」。这是**课程级**主线依赖；课程内部节点的更细前置关系写在 `knowledge/**/*.md` 的 `prerequisites` 中，由 `graph/knowledge-map.html` 展示。');
lines.push('> 依赖数据定义在 `scripts/catalog.mjs` 的 `COURSE_PREREQUISITES`；JSON 版本见 `graph/course-dependencies.json`。');
lines.push('');
for (const sid of ['math', 'physics', 'chemistry', 'cs']) {
  const subject = SUBJECTS[sid];
  const courses = COURSES.filter((c) => c.subject === sid).sort((a, b) => a.order - b.order);
  if (!courses.length) continue;
  const courseIds = new Set(courses.map((c) => c.id));
  const shown = new Set(courses.map((c) => c.id));
  for (const c of courses) for (const p of prereqOf.get(c.id)) shown.add(p);
  lines.push('### ' + subject.name);
  lines.push('');
  lines.push('```mermaid');
  lines.push('graph LR');
  for (const id of shown) {
    const name = courseById.get(id).name + (courseIds.has(id) ? '' : '（跨学科）');
    lines.push('  ' + mermaidId(id) + '["' + name + '"]');
  }
  for (const c of courses) {
    for (const p of prereqOf.get(c.id)) lines.push('  ' + mermaidId(p) + ' --> ' + mermaidId(c.id));
  }
  lines.push('```');
  lines.push('');
  lines.push('| 课程 | 依赖层级 | 先修课程 |');
  lines.push('|---|---|---|');
  for (const c of courses) {
    const ps = prereqOf.get(c.id);
    const psText = ps.length ? ps.map((p) => courseById.get(p).name).join('、') : '—';
    lines.push('| ' + c.name + ' | L' + levelOf.get(c.id) + ' | ' + psText + ' |');
  }
  lines.push('');
}
lines.push('### 建议修读顺序（按依赖层级）');
lines.push('');
lines.push('> 层级由最长先修链计算：L0 无先修，Lk 至少需要先完成一门 L(k-1) 课程。同层课程之间没有先修约束，可并行或按兴趣安排。');
lines.push('');
for (let lv = 0; lv <= maxLevel; lv++) {
  const ids = COURSES.filter((c) => levelOf.get(c.id) === lv)
    .sort((a, b) => ['math', 'physics', 'chemistry', 'cs'].indexOf(a.subject) - ['math', 'physics', 'chemistry', 'cs'].indexOf(b.subject) || a.order - b.order)
    .map((c) => courseById.get(c.id).name);
  if (ids.length) lines.push('- **L' + lv + '**：' + ids.join('、'));
}
lines.push('');

const subjectOrder = ['math', 'physics', 'chemistry', 'cs'];
for (const sid of subjectOrder) {
  const subject = SUBJECTS[sid];
  const courses = COURSES.filter((c) => c.subject === sid).sort((a, b) => a.order - b.order);
  if (!courses.length) continue;
  lines.push('## ' + subject.name + '（' + courseCount.get(sid) + ' 门）');
  lines.push('');
  for (const course of courses) {
    const nodes = nodesByCourse.get(course.id) || [];
    lines.push('### ' + course.name + '（' + nodes.length + ' 节点）');
    lines.push('');
    for (const n of nodes) {
      const rel = 'knowledge/' + n.id + '.md';
      lines.push(n.order + '. [' + n.title + '](' + rel + ')');
    }
    lines.push('');
  }
}

const out = path.join(root, '目录.md');
fs.writeFileSync(out, lines.join('\n'), 'utf8');

const depData = {
  generatedAt: new Date().toISOString(),
  note: '课程级先修关系：source 必须先于 target 修读。课程内部节点级依赖见 graph/graph.json。',
  courses: COURSES.map((c) => ({
    id: c.id,
    name: c.name,
    subject: c.subject,
    order: c.order,
    prereq: prereqOf.get(c.id),
    level: levelOf.get(c.id),
  })),
  edges: COURSES.flatMap((c) => prereqOf.get(c.id).map((p) => ({ source: p, target: c.id }))),
  topoOrder: topo,
};
fs.writeFileSync(path.join(root, 'graph', 'course-dependencies.json'), JSON.stringify(depData, null, 2) + '\n', 'utf8');

console.log('已生成 目录.md 与 graph/course-dependencies.json：' + CURRICULUM.length + ' 个节点，' + COURSES.length + ' 门课程，' + depData.edges.length + ' 条课程先修边，最大依赖层级 L' + maxLevel);
