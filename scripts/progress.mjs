// 学习进度管理。用法：
//   node scripts/progress.mjs show
//   node scripts/progress.mjs mark <节点id> <todo|learning|mastered> [--note "备注"]
//   node scripts/progress.mjs next [--count 8]
import fs from 'node:fs';
import path from 'node:path';
import { loadAll, ROOT } from './lib.mjs';
import { SUBJECTS, COURSES } from './catalog.mjs';

const PROGRESS_FILE = path.join(ROOT, 'progress', 'progress.json');
const ATTEMPTS_FILE = path.join(ROOT, 'progress', 'attempts.json');
const STATUSES = ['todo', 'learning', 'mastered'];
const STATUS_LABEL = { todo: '未开始', learning: '学习中', mastered: '已掌握' };

const HELP = `
学习进度工具

用法：
  node scripts/progress.mjs show
  node scripts/progress.mjs mark <节点id> <todo|learning|mastered> [--note "备注"]
  node scripts/progress.mjs next [--count 8]
  node scripts/progress.mjs attempts [--count 10]

数据文件：progress/progress.json（节点状态）、progress/attempts.json（交互答题记录）。
`;

function parseArgs(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === '--help' || t === '-h') a.help = true;
    else if (t.startsWith('--')) {
      const key = t.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      a[key] = val;
    } else a._.push(t);
  }
  return a;
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}
function readProgress() {
  const p = readJson(PROGRESS_FILE, null);
  if (!p || typeof p !== 'object' || !p.nodes) return { nodes: {} };
  return p;
}
function writeProgress(p) {
  fs.mkdirSync(path.dirname(PROGRESS_FILE), { recursive: true });
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(p, null, 2), 'utf8');
}

function sortNodes(nodes) {
  const sIdx = Object.keys(SUBJECTS);
  const cIdx = new Map(COURSES.map((c) => [c.id, c.order]));
  return nodes.slice().sort((a, b) => {
    const sa = sIdx.indexOf(a.subject) - sIdx.indexOf(b.subject);
    if (sa) return sa;
    const ca = (cIdx.get(`${a.subject}/${a.courseSlug}`) || 99) - (cIdx.get(`${b.subject}/${b.courseSlug}`) || 99);
    if (ca) return ca;
    return a.order - b.order || a.id.localeCompare(b.id);
  });
}

function show() {
  const { nodes } = loadAll();
  const p = readProgress();
  const statusOf = (id) => p.nodes[id]?.status || 'todo';
  const counts = { todo: 0, learning: 0, mastered: 0 };
  for (const n of nodes) counts[statusOf(n.id)]++;

  console.log('=== 总体进度 ===');
  console.log(`节点总数 ${nodes.length}：已掌握 ${counts.mastered}，学习中 ${counts.learning}，未开始 ${counts.todo}`);
  const pct = nodes.length ? ((counts.mastered / nodes.length) * 100).toFixed(1) : '0.0';
  console.log(`掌握率 ${pct}%`);

  console.log('\n=== 按课程 ===');
  for (const s of Object.keys(SUBJECTS)) {
    const cs = COURSES.filter((c) => c.subject === s);
    const any = nodes.some((n) => n.subject === s);
    if (!any) continue;
    console.log(`\n[${SUBJECTS[s].name}]`);
    for (const c of cs) {
      const ns = nodes.filter((n) => n.subject === c.subject && n.courseSlug === c.id.split('/')[1]);
      if (!ns.length) continue;
      const m = ns.filter((n) => statusOf(n.id) === 'mastered').length;
      const l = ns.filter((n) => statusOf(n.id) === 'learning').length;
      const bar = '█'.repeat(Math.round((m / ns.length) * 10)).padEnd(10, '·');
      console.log(`  ${c.name.padEnd(12, '　')} ${bar} ${m}/${ns.length} 掌握${l ? `，${l} 学习中` : ''}`);
    }
  }

  const attempts = readJson(ATTEMPTS_FILE, []);
  if (Array.isArray(attempts) && attempts.length) {
    const ok = attempts.filter((a) => a.correct).length;
    console.log(`\n=== 答题记录 ===`);
    console.log(`累计 ${attempts.length} 次，正确 ${ok} 次（${((ok / attempts.length) * 100).toFixed(0)}%）`);
    const recent = attempts.slice(-5).reverse();
    for (const a of recent) {
      console.log(`  ${a.ts}  ${a.correct ? '正确' : '错误'}  ${a.exerciseId}`);
    }
  } else {
    console.log('\n（暂无答题记录；运行 node scripts/quiz.mjs --interactive 开始练习）');
  }

  console.log('\n下一步建议：node scripts/progress.mjs next');
}

function next(args) {
  const { nodes } = loadAll();
  const p = readProgress();
  const statusOf = (id) => p.nodes[id]?.status || 'todo';
  const mastered = new Set(nodes.filter((n) => statusOf(n.id) === 'mastered').map((n) => n.id));
  const ordered = sortNodes(nodes);
  const ready = ordered.filter((n) => {
    if (mastered.has(n.id)) return false;
    return n.prerequisites.every((pr) => mastered.has(pr)) || statusOf(n.id) === 'learning';
  });
  const count = Math.max(1, Number(args.count) || 8);
  const pick = ready.slice(0, count);
  if (!pick.length) {
    console.log('没有可推荐的未掌握节点。可用 node scripts/progress.mjs mark <节点id> mastered 更新状态。');
    return;
  }
  console.log('建议下一步学习的节点（前置均已掌握或正在学习）：');
  for (const n of pick) {
    const st = statusOf(n.id);
    console.log(`  [${STATUS_LABEL[st]}] ${n.id}  ${n.title}（${n.course}）`);
  }
  console.log('\n学习完可执行：node scripts/progress.mjs mark <节点id> mastered');
}

function mark(args) {
  const id = args._[1];
  const status = args._[2];
  const { nodes } = loadAll();
  const node = nodes.find((n) => n.id === id);
  if (!id || !node) {
    console.error(`用法：node scripts/progress.mjs mark <节点id> <todo|learning|mastered> [--note "..."]\n节点不存在：${id || '(缺失)'}`);
    process.exit(1);
  }
  if (!STATUSES.includes(status)) {
    console.error(`状态必须是 ${STATUSES.join(' / ')}，实际 "${status || ''}"`);
    process.exit(1);
  }
  const p = readProgress();
  p.nodes[id] = {
    status,
    updatedAt: new Date().toISOString(),
    note: typeof args.note === 'string' ? args.note : '',
  };
  writeProgress(p);
  console.log(`已记录：${id} → ${STATUS_LABEL[status]}`);
}

function attemptsList(args) {
  const arr = readJson(ATTEMPTS_FILE, []);
  const count = Math.max(1, Number(args.count) || 10);
  if (!Array.isArray(arr) || !arr.length) {
    console.log('暂无答题记录。');
    return;
  }
  for (const a of arr.slice(-count).reverse()) {
    console.log(`${a.ts}  ${a.correct ? '正确' : '错误'}  ${a.exerciseId}`);
  }
}

const args = parseArgs(process.argv.slice(2));
if (args.help || !args._.length) {
  if (args.help) console.log(HELP);
  else show();
} else if (args._[0] === 'show') show();
else if (args._[0] === 'mark') mark(args);
else if (args._[0] === 'next') next(args);
else if (args._[0] === 'attempts') attemptsList(args);
else {
  console.error(`未知命令 "${args._[0]}"\n${HELP}`);
  process.exit(1);
}
