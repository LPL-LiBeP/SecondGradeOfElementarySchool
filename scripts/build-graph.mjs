// 生成知识图谱产物：graph/graph.json、graph/knowledge-map.html、graph/map.md
// 用法：node scripts/build-graph.mjs
import fs from 'node:fs';
import path from 'node:path';
import { loadAll, printIssues, ROOT, GRAPH_DIR, toPosix } from './lib.mjs';
import { SUBJECTS, COURSES } from './catalog.mjs';

const { nodes, exercises, issues } = loadAll();
const errors = issues.filter((i) => i.level === 'error');
if (errors.length) {
  printIssues(errors, 100);
  console.error(`\n发现 ${errors.length} 个错误，先运行 node scripts/validate.mjs 修复后再生成图谱。`);
  process.exit(1);
}

const exCount = new Map();
for (const ex of exercises) exCount.set(ex.node, (exCount.get(ex.node) || 0) + 1);

const nodeIds = new Set(nodes.map((n) => n.id));
const graphNodes = nodes
  .slice()
  .sort((a, b) => {
    const ca = COURSES.find((c) => c.id === `${a.subject}/${a.courseSlug}`)?.order ?? 99;
    const cb = COURSES.find((c) => c.id === `${b.subject}/${b.courseSlug}`)?.order ?? 99;
    const sa = Object.keys(SUBJECTS).indexOf(a.subject);
    const sb = Object.keys(SUBJECTS).indexOf(b.subject);
    return sa - sb || ca - cb || a.order - b.order || a.id.localeCompare(b.id);
  })
  .map((n) => ({
    id: n.id,
    title: n.title,
    subject: n.subject,
    courseId: `${n.subject}/${n.courseSlug}`,
    order: n.order,
    difficulty: n.difficulty,
    tags: n.tags,
    stub: n.stub,
    related: n.related.filter((x) => nodeIds.has(x)),
    link: `../${toPosix(n.relFile)}`,
    summary: n.summary,
    exerciseCount: exCount.get(n.id) || 0,
  }));

const edges = [];
const seen = new Set();
for (const n of nodes) {
  for (const p of n.prerequisites) {
    if (!nodeIds.has(p)) continue;
    const key = `prereq:${p}->${n.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    edges.push({ source: p, target: n.id, type: 'prereq' });
  }
  for (const r of n.related) {
    if (!nodeIds.has(r)) continue;
    const [a, b] = [n.id, r].sort();
    const key = `related:${a}<->${b}`;
    if (seen.has(key)) continue;
    seen.add(key);
    edges.push({ source: a, target: b, type: 'related' });
  }
}

const data = {
  generatedAt: new Date().toISOString(),
  subjects: SUBJECTS,
  courses: COURSES,
  nodes: graphNodes,
  edges,
  exerciseCount: exercises.length,
};

fs.mkdirSync(GRAPH_DIR, { recursive: true });
fs.writeFileSync(path.join(GRAPH_DIR, 'graph.json'), JSON.stringify(data, null, 2), 'utf8');

// HTML
const template = fs.readFileSync(path.join(ROOT, 'scripts', 'graph-template.html'), 'utf8');
const safeJson = JSON.stringify(data).replace(/</g, '\\u003c');
const html = template.replace('__GRAPH_DATA__', () => safeJson);
fs.writeFileSync(path.join(GRAPH_DIR, 'knowledge-map.html'), html, 'utf8');

// Markdown 大纲
const lines = ['# 知识图谱大纲', '', '> 自动生成，请勿手改。命令：`node scripts/build-graph.mjs`', ''];
lines.push(`节点 ${graphNodes.length} 个 · 边 ${edges.length} 条 · 习题 ${exercises.length} 道`, '');
for (const [subj, meta] of Object.entries(SUBJECTS)) {
  const subjCourses = COURSES.filter((c) => c.subject === subj).sort((a, b) => a.order - b.order);
  const hasAny = subjCourses.some((c) => nodes.some((n) => n.subject === subj && n.courseSlug === c.id.split('/')[1]));
  if (!hasAny) continue;
  lines.push(`## ${meta.name}`, '');
  for (const c of subjCourses) {
    const cs = graphNodes.filter((n) => n.courseId === c.id).sort((a, b) => a.order - b.order);
    if (!cs.length) continue;
    lines.push(`### ${c.name}${c.level === 'graduate' ? '（研究生）' : ''}`, '');
    for (const n of cs) {
      const stars = '★'.repeat(n.difficulty) + '☆'.repeat(5 - n.difficulty);
      const relLink = toPosix(path.relative(GRAPH_DIR, path.join(ROOT, n.link.replace(/^\.\.\//, ''))));
      lines.push(`- [${n.title}](${relLink}) · 难度 ${stars} · 习题 ${n.exerciseCount}`);
    }
    lines.push('');
  }
}
fs.writeFileSync(path.join(GRAPH_DIR, 'map.md'), lines.join('\n'), 'utf8');

console.log(`已生成：graph/graph.json、graph/knowledge-map.html、graph/map.md`);
console.log(`节点 ${graphNodes.length} 个，边 ${edges.length} 条（前置 ${edges.filter((e) => e.type === 'prereq').length}，相关 ${edges.filter((e) => e.type === 'related').length}），习题 ${exercises.length} 道。`);
const covered = new Set(graphNodes.map((n) => n.courseId)).size;
console.log(`覆盖课程 ${covered}/${COURSES.length} 门。`);
