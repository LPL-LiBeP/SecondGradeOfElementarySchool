// 根据 scripts/curriculum.mjs 为尚未创建的章节节点生成骨架文件。
// 已有文件不会被覆盖。用法：node scripts/scaffold.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, KNOWLEDGE_DIR, toPosix } from './lib.mjs';
import { COURSES, COURSE_BY_ID } from './catalog.mjs';
import { CURRICULUM, CROSS_RELATIONS } from './curriculum.mjs';

const byId = new Map(CURRICULUM.map((x) => [x.id, x]));
// 合并跨学科相关边到 related
for (const [a, b] of CROSS_RELATIONS) {
  const na = byId.get(a), nb = byId.get(b);
  if (!na || !nb) {
    console.warn(`CROSS_RELATIONS 引用了未知节点：${!na ? a : b}`);
    continue;
  }
  if (!na.related.includes(b)) na.related.push(b);
  if (!nb.related.includes(a)) nb.related.push(a);
}

const yamlList = (arr) => `[${arr.join(', ')}]`;
const fmt = (x) => {
  const s = String(x);
  return /[,\[\]"']/.test(s) ? `"${s.replace(/"/g, '\\"')}"` : s;
};
const yamlListSafe = (arr) => `[${arr.map(fmt).join(', ')}]`;

let created = 0, skipped = 0;
for (const item of CURRICULUM) {
  const parts = item.id.split('/');
  if (parts.length !== 3) {
    console.warn(`跳过 id 格式错误的节点：${item.id}`);
    continue;
  }
  const [subject, courseSlug, nodeSlug] = parts;
  const course = COURSE_BY_ID[`${subject}/${courseSlug}`];
  if (!course) {
    console.warn(`跳过未注册课程的节点：${item.id}`);
    continue;
  }
  const dir = path.join(KNOWLEDGE_DIR, subject, courseSlug);
  const file = path.join(dir, nodeSlug + '.md');
  if (fs.existsSync(file)) { skipped++; continue; }
  fs.mkdirSync(dir, { recursive: true });
  const front = [
    '---',
    `id: ${item.id}`,
    `title: ${fmt(item.title)}`,
    `subject: ${subject}`,
    `course: ${course.name}`,
    `courseSlug: ${courseSlug}`,
    `order: ${item.order}`,
    `difficulty: ${item.difficulty}`,
    `prerequisites: ${yamlListSafe(item.prerequisites)}`,
    `related: ${yamlListSafe(item.related)}`,
    `tags: ${yamlListSafe(item.tags)}`,
    'status: stub',
    '---',
    '',
    `# ${item.title}`,
    '',
    '## 定位',
    '',
    '（待撰写：本节点在课程中的位置与要解决的核心问题。）',
    '',
    '## 知识清单',
    '',
    '- （待补充）',
    '',
    '## 核心内容',
    '',
    '（待撰写。写完后删除 frontmatter 中的 `status: stub`。）',
    '',
    '## 关键推导与直觉',
    '',
    '（待撰写）',
    '',
    '## 常见误区',
    '',
    '- （待补充）',
    '',
    '## 自查问题',
    '',
    '1. （待补充）',
    '',
  ].join('\n');
  fs.writeFileSync(file, front, 'utf8');
  created++;
}
console.log(`骨架节点：新建 ${created} 个，已存在跳过 ${skipped} 个。共 ${CURRICULUM.length} 个节点规划。`);
