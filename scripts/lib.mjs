// 共享工具：扫描知识节点与习题、解析 frontmatter。零第三方依赖。
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const KNOWLEDGE_DIR = path.join(ROOT, 'knowledge');
export const EXERCISES_DIR = path.join(ROOT, 'exercises');
export const GRAPH_DIR = path.join(ROOT, 'graph');

export function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(full));
    else if (ent.isFile()) out.push(full);
  }
  return out;
}

export function toPosix(p) {
  return p.split(path.sep).join('/');
}

export function slugOk(s) {
  return typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
}

function stripComment(v) {
  // 去掉行尾注释（引号外、前面有空格的 #）
  let inQ = null;
  for (let i = 0; i < v.length; i++) {
    const ch = v[i];
    if (inQ) {
      if (ch === inQ) inQ = null;
    } else if (ch === '"' || ch === "'") {
      inQ = ch;
    } else if (ch === '#' && i > 0 && v[i - 1] === ' ') {
      return v.slice(0, i).trim();
    }
  }
  return v;
}

function unquote(s) {
  s = s.trim();
  if (s.length >= 2 && ((s[0] === '"' && s[s.length - 1] === '"') || (s[0] === "'" && s[s.length - 1] === "'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function parseValue(raw) {
  const v = unquote(raw);
  if (/^\[.*\]$/.test(v)) {
    const inner = v.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((x) => unquote(x)).filter((x) => x !== '');
  }
  if (v === 'true') return true;
  if (v === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return v;
}

export function parseFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!m) return { data: null, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx < 0) continue;
    const key = line.slice(0, idx).trim();
    const val = stripComment(line.slice(idx + 1).trim());
    data[key] = parseValue(val);
  }
  return { data, body: text.slice(m[0].length) };
}

export function sectionText(body, name) {
  const lines = body.split(/\r?\n/);
  let out = [];
  let on = false;
  for (const line of lines) {
    const hm = /^##\s+(.+?)\s*$/.exec(line);
    if (hm) {
      if (on) break;
      if (hm[1].trim() === name) {
        on = true;
        continue;
      }
    }
    if (on) out.push(line);
  }
  return out.join('\n').trim();
}

export function makeSummary(node) {
  if (node.stub) return '（待撰写）';
  const sec = sectionText(node.body, '定位');
  if (sec) {
    const first = sec.split(/\n\s*\n/)[0].replace(/\s+/g, ' ').trim();
    if (first) return first.length > 160 ? first.slice(0, 160) + '…' : first;
  }
  const plain = node.body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*`\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > 160 ? plain.slice(0, 160) + '…' : plain;
}

const FIELDS = ['id', 'title', 'subject', 'course', 'courseSlug', 'order', 'difficulty', 'prerequisites', 'related', 'tags'];

export function loadNodes() {
  const nodes = [];
  const issues = [];
  for (const file of walk(KNOWLEDGE_DIR)) {
    if (!file.endsWith('.md')) continue;
    const rel = toPosix(path.relative(KNOWLEDGE_DIR, file));
    const expectedId = rel.replace(/\.md$/, '');
    const text = fs.readFileSync(file, 'utf8');
    const { data, body } = parseFrontmatter(text);
    if (!data) {
      issues.push({ level: 'error', file: `knowledge/${rel}`, message: '缺少 frontmatter' });
      continue;
    }
    const node = {
      id: data.id ?? expectedId,
      title: data.title ?? expectedId,
      subject: data.subject ?? '',
      course: data.course ?? '',
      courseSlug: data.courseSlug ?? '',
      order: typeof data.order === 'number' ? data.order : 999,
      difficulty: typeof data.difficulty === 'number' ? data.difficulty : 3,
      prerequisites: Array.isArray(data.prerequisites) ? data.prerequisites : [],
      related: Array.isArray(data.related) ? data.related : [],
      tags: Array.isArray(data.tags) ? data.tags : [],
      stub: data.status === 'stub',
      relFile: `knowledge/${rel}`,
      body,
      summary: '',
      exerciseCount: 0,
      _raw: data,
      _expectedId: expectedId,
    };
    node.summary = makeSummary(node);
    nodes.push(node);
  }
  // 引用校验
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (const n of nodes) {
    for (const p of [...n.prerequisites, ...n.related]) {
      if (!byId.has(p)) {
        issues.push({ level: 'error', file: n.relFile, message: `引用了不存在的节点 "${p}"` });
      }
    }
    if (n.prerequisites.includes(n.id) || n.related.includes(n.id)) {
      issues.push({ level: 'error', file: n.relFile, message: '引用了自身' });
    }
  }
  return { nodes, issues };
}

export function loadExercises(nodes) {
  const items = [];
  const issues = [];
  const nodeIds = new Set((nodes ?? []).map((n) => n.id));
  for (const file of walk(EXERCISES_DIR)) {
    if (!file.endsWith('.json')) continue;
    const rel = toPosix(path.relative(EXERCISES_DIR, file));
    let arr;
    try {
      arr = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
      issues.push({ level: 'error', file: `exercises/${rel}`, message: `JSON 解析失败：${e.message}` });
      continue;
    }
    if (!Array.isArray(arr)) {
      issues.push({ level: 'error', file: `exercises/${rel}`, message: '顶层必须是数组' });
      continue;
    }
    arr.forEach((ex, i) => {
      ex._file = `exercises/${rel}`;
      ex._index = i;
      items.push(ex);
    });
  }
  if (nodeIds.size) {
    for (const ex of items) {
      if (!ex.node || !nodeIds.has(ex.node)) {
        issues.push({ level: 'error', file: ex._file, message: `习题 ${ex.id ?? '#' + ex._index} 关联了不存在的节点 "${ex.node}"` });
      }
    }
  }
  return { items, issues };
}

export function loadAll() {
  const { nodes, issues: nodeIssues } = loadNodes();
  const { items, issues: exIssues } = loadExercises(nodes);
  return { nodes, exercises: items, issues: [...nodeIssues, ...exIssues] };
}

export function printIssues(issues, max = 50) {
  if (!issues.length) return;
  for (const it of issues.slice(0, max)) {
    console.log(`[${it.level}] ${it.file}: ${it.message}`);
  }
  if (issues.length > max) console.log(`... 共 ${issues.length} 条问题（省略 ${issues.length - max} 条）`);
}

export function relMdLink(fromFile, toFile) {
  return toPosix(path.relative(path.dirname(path.join(ROOT, fromFile)), path.join(ROOT, toFile)));
}
