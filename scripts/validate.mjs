// 校验知识节点与习题库。用法：node scripts/validate.mjs
import { loadAll, printIssues, slugOk, sectionText } from './lib.mjs';
import { COURSE_BY_ID, SUBJECTS } from './catalog.mjs';

const REQUIRED_SECTIONS = ['定位', '知识清单', '核心内容', '关键推导与直觉', '常见误区', '自查问题'];
const VALID_TYPES = new Set(['mcq', 'short', 'calc', 'proof', 'concept']);
const issues = [];
const add = (level, file, message) => issues.push({ level, file, message });

const { nodes, exercises, issues: baseIssues } = loadAll();
issues.push(...baseIssues);

const byId = new Map();
for (const n of nodes) {
  const raw = n._raw;
  const pathParts = n._expectedId.split('/');

  if (raw.id !== n._expectedId) add('error', n.relFile, `frontmatter id "${raw.id}" 与路径不符，应为 "${n._expectedId}"`);
  if (n.subject !== pathParts[0]) add('error', n.relFile, `subject "${n.subject}" 与路径不符`);
  if (!SUBJECTS[n.subject]) add('error', n.relFile, `未知 subject "${n.subject}"`);
  if (n.courseSlug !== pathParts[1]) add('error', n.relFile, `courseSlug "${n.courseSlug}" 与路径不符`);
  if (!slugOk(n.subject) || !slugOk(n.courseSlug) || !slugOk(pathParts[2] ?? '')) {
    add('error', n.relFile, 'subject / courseSlug / node-slug 必须是小写字母、数字、连字符');
  }
  if (!COURSE_BY_ID[`${n.subject}/${n.courseSlug}`]) {
    add('error', n.relFile, `课程 "${n.subject}/${n.courseSlug}" 未在 scripts/catalog.mjs 中注册`);
  }
  for (const f of ['id', 'title', 'subject', 'course', 'courseSlug', 'order', 'difficulty']) {
    if (raw[f] === undefined || raw[f] === '') add('error', n.relFile, `缺少必填字段 ${f}`);
  }
  if (raw.title !== undefined && typeof raw.title !== 'string') add('error', n.relFile, 'title 必须是字符串');
  if (!Number.isInteger(n.order) || n.order < 1 || n.order >= 999) add('error', n.relFile, `order 应为正整数，实际 ${raw.order}`);
  if (!Number.isInteger(n.difficulty) || n.difficulty < 1 || n.difficulty > 5) add('error', n.relFile, `difficulty 应为 1~5 整数，实际 ${raw.difficulty}`);
  if (!Array.isArray(raw.prerequisites)) add('error', n.relFile, 'prerequisites 必须为数组（可写 []）');
  if (!Array.isArray(raw.related)) add('error', n.relFile, 'related 必须为数组（可写 []）');
  if (n.stub) {
    add('warning', n.relFile, '骨架节点（status: stub），待撰写正文与习题');
  } else {
    if (!Array.isArray(raw.tags) || raw.tags.length < 2) add('warning', n.relFile, 'tags 建议 2 个以上');
    if (!n.body.includes(`# ${n.title}`)) {
      // 正文首个标题应匹配 title（允许后续改名，只提示）
      add('warning', n.relFile, `正文缺少与 title 一致的一级标题 "# ${n.title}"`);
    }
    for (const sec of REQUIRED_SECTIONS) {
      const t = sectionText(n.body, sec);
      if (!t) add('error', n.relFile, `缺少小节 "## ${sec}"（或内容为空）`);
      else if (sec === '核心内容' && t.length < 300) add('warning', n.relFile, `"核心内容" 偏短（${t.length} 字符），建议至少 1200 字左右`);
    }
    const bodyLen = n.body.length;
    if (bodyLen < 500) add('error', n.relFile, `正文过短（${bodyLen} 字符）`);
    else if (bodyLen < 1000) add('warning', n.relFile, `正文偏短（${bodyLen} 字符），建议 1200~3500 汉字`);
  }

  if (byId.has(n.id)) add('error', n.relFile, `节点 id 重复：${n.id}`);
  byId.set(n.id, n);
}
// 课程内 order 重复
const byCourse = new Map();
for (const n of nodes) {
  const key = `${n.subject}/${n.courseSlug}`;
  if (!byCourse.has(key)) byCourse.set(key, []);
  byCourse.get(key).push(n);
}
for (const [key, list] of byCourse) {
  const seen = new Map();
  for (const n of list) {
    if (seen.has(n.order)) add('warning', n.relFile, `与 ${seen.get(n.order).relFile} 的 order 重复（${n.order}）`);
    else seen.set(n.order, n);
  }
}

// 习题
const exIds = new Map();
const exByNode = new Map();
for (const ex of exercises) {
  const where = `${ex._file} (${ex.id ?? '#' + ex._index})`;
  if (!ex.id) add('error', where, '缺少 id');
  else if (exIds.has(ex.id)) add('error', where, `习题 id 重复，首次出现在 ${exIds.get(ex.id)}`);
  else exIds.set(ex.id, where);
  const n = byId.get(ex.node);
  if (n) {
    const expectFile = `exercises/${n.subject}/${n.courseSlug}.json`;
    if (ex._file !== expectFile) add('error', where, `习题应放在 ${expectFile}（与节点所属课程一致）`);
    if (!exByNode.has(n.id)) exByNode.set(n.id, []);
    exByNode.get(n.id).push(ex);
  }
  if (!VALID_TYPES.has(ex.type)) add('error', where, `type 非法："${ex.type}"（允许 ${[...VALID_TYPES].join('/')}）`);
  if (!Number.isInteger(ex.difficulty) || ex.difficulty < 1 || ex.difficulty > 5) add('error', where, `difficulty 应为 1~5 整数`);
  if (!ex.question || typeof ex.question !== 'string') add('error', where, '缺少 question');
  if (!ex.answer || typeof ex.answer !== 'string') add('error', where, '缺少 answer');
  if (!ex.explanation || typeof ex.explanation !== 'string') add('error', where, '缺少 explanation');
  if (!Array.isArray(ex.options)) add('error', where, 'options 必须为数组（非选择题写 []）');
  if (ex.type === 'mcq') {
    if (!Array.isArray(ex.options) || ex.options.length !== 4) add('error', where, 'mcq 必须有 4 个 options');
    else if (!/^[A-D]$/.test(ex.answer ?? '')) add('error', where, `mcq 的 answer 必须是 A~D，实际 "${ex.answer}"`);
  }
}
for (const n of nodes) {
  const cnt = exByNode.get(n.id)?.length ?? 0;
  n.exerciseCount = cnt;
  if (n.stub) continue;
  if (cnt === 0) add('warning', n.relFile, '尚无习题（建议每个节点至少 2 题）');
  else if (cnt < 2) add('warning', n.relFile, `习题偏少（${cnt} 题），建议每个节点至少 2~5 题`);
}

issues.sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1));
printIssues(issues, 200);
const errs = issues.filter((i) => i.level === 'error').length;
const warns = issues.filter((i) => i.level === 'warning').length;
const coursesWithNodes = new Set(nodes.map((n) => `${n.subject}/${n.courseSlug}`)).size;
console.log(`\n节点 ${nodes.length} 个，覆盖课程 ${coursesWithNodes}/${Object.keys(COURSE_BY_ID).length} 门，习题 ${exercises.length} 道；错误 ${errs}，警告 ${warns}。`);
if (errs) process.exit(1);
