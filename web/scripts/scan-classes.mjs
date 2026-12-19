// 检查 EJS 模板里用到的 class 是否都在 app.css 中定义
// 用法: node web/scripts/scan-classes.mjs [viewsDir] [cssFile]
import fs from 'node:fs';
import path from 'node:path';

const VIEWS = path.resolve(process.argv[2] || 'web/views');
const CSS = path.resolve(process.argv[3] || 'web/public/css/app.css');

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (p.endsWith('.ejs')) acc.push(p);
  }
  return acc;
}

const files = walk(VIEWS);
const used = new Map(); // class -> 出现的文件
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8').replace(/<%[\s\S]*?%>/g, ' ');
  for (const m of s.matchAll(/class="([^"]*)"/g)) {
    for (const c of m[1].split(/\s+/)) {
      if (!c || c.endsWith('-')) continue;
      if (!used.has(c)) used.set(c, new Set());
      used.get(c).add(path.basename(f));
    }
  }
}

const css = fs.readFileSync(CSS, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const defined = new Set();
for (const m of css.matchAll(/\.(-?[A-Za-z_][\w-]*)/g)) defined.add(m[1]);

// 由 JS 动态创建、模板里不直接出现的类，白名单
const dynamic = new Set([
  'is-picked', 'is-correct', 'is-wrong', 'is-active', 'quiz-ok', 'quiz-bad',
  'quiz-warn', 'on', 'toc-h2', 'toc-h3', 'is-hidden',
  // 纯语义标记 / 由 .panel、.node-grid 提供样式
  'katex-ready', 'node-layout', 'tree-panel',
]);

const missing = [...used.keys()].filter((c) => !defined.has(c) && !dynamic.has(c)).sort();
console.log('模板 ' + files.length + ' 个，用到 class ' + used.size + ' 个；CSS 定义 ' + defined.size + ' 个');
if (!missing.length) {
  console.log('全部已定义 ✅');
} else {
  console.log('未在 app.css 中定义（' + missing.length + '）:');
  for (const c of missing) console.log('  .' + c + '  ← ' + [...used.get(c)].join(', '));
  process.exitCode = 1;
}
