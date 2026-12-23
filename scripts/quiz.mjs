// 抽题练习。用法：
//   node scripts/quiz.mjs --subject math --count 5
//   node scripts/quiz.mjs --node math/analysis/limits --interactive
//   node scripts/quiz.mjs --help
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { loadAll, ROOT } from './lib.mjs';

const ATTEMPTS_FILE = path.join(ROOT, 'progress', 'attempts.json');
const HELP = `
抽题练习工具（零依赖）

用法：
  node scripts/quiz.mjs [选项]

选项：
  --subject <math|physics|chemistry|cs|ee|mech|lang|med>   按学科筛选
  --course <slug 或完整 id>               按课程筛选（如 analysis 或 math/analysis）
  --node <节点 id>                        只抽某个节点的题
  --type <mcq|short|calc|proof|concept>   按题型筛选
  --difficulty <n 或 a-b>                 按难度筛选（如 2 或 2-4）
  --count <n>                             抽多少题（默认 5）
  --interactive                           交互答题（记录正误到 progress/attempts.json）
  --no-answer                             非交互模式下隐藏答案（自测用）
  --help                                  显示本帮助

无 --interactive 时直接打印题目与答案解析；交互模式逐题作答，输入 q 可中途退出。
`;

function parseArgs(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === '--help' || t === '-h') a.help = true;
    else if (t === '--interactive') a.interactive = true;
    else if (t === '--no-answer') a.noAnswer = true;
    else if (t.startsWith('--')) {
      const key = t.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      a[key] = val;
    } else a._.push(t);
  }
  return a;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function readAttempts() {
  try {
    const raw = fs.readFileSync(ATTEMPTS_FILE, 'utf8');
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function recordAttempt(entry) {
  fs.mkdirSync(path.dirname(ATTEMPTS_FILE), { recursive: true });
  const arr = readAttempts();
  arr.push(entry);
  fs.writeFileSync(ATTEMPTS_FILE, JSON.stringify(arr, null, 2), 'utf8');
}

function stars(d) {
  return '★'.repeat(d) + '☆'.repeat(Math.max(0, 5 - d));
}

function printQuestion(ex, idx, total, showAnswer) {
  console.log(`\n──────── 第 ${idx}/${total} 题 ────────`);
  console.log(`难度 ${stars(ex.difficulty)}（${ex.difficulty}）· 题型 ${ex.type} · 节点 ${ex.node}`);
  console.log(`\n${ex.question}\n`);
  if (ex.type === 'mcq' && Array.isArray(ex.options)) {
    for (const o of ex.options) console.log(`  ${o}`);
  }
  if (showAnswer) {
    console.log(`\n【答案】${ex.answer}`);
    if (ex.hint) console.log(`【提示】${ex.hint}`);
    console.log(`【解析】${ex.explanation}`);
  } else if (ex.hint) {
    console.log(`【提示】${ex.hint}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(HELP);
    return;
  }
  const { nodes, exercises } = loadAll();
  const nodeIds = new Set(nodes.map((n) => n.id));

  let list = exercises.slice();

  if (args.subject) {
    const s = String(args.subject).toLowerCase();
    list = list.filter((e) => (e.node || '').startsWith(s + '/'));
  }
  if (args.course) {
    const c = String(args.course).toLowerCase();
    const full = c.includes('/') ? c : null;
    list = list.filter((e) => {
      if (full) return e.node.startsWith(full + '/');
      return e.node.split('/')[1] === c;
    });
  }
  if (args.node) {
    const id = String(args.node);
    if (!nodeIds.has(id)) {
      console.error(`节点不存在：${id}`);
      process.exit(1);
    }
    list = list.filter((e) => e.node === id);
  }
  if (args.type) list = list.filter((e) => e.type === String(args.type));
  if (args.difficulty) {
    const raw = String(args.difficulty);
    const m = /^(\d)-(\d)$/.exec(raw);
    if (m) {
      const lo = Number(m[1]), hi = Number(m[2]);
      list = list.filter((e) => e.difficulty >= lo && e.difficulty <= hi);
    } else {
      const d = Number(raw);
      list = list.filter((e) => e.difficulty === d);
    }
  }
  if (args._[0] && nodeIds.has(args._[0])) list = list.filter((e) => e.node === args._[0]);

  const count = Math.max(1, Number(args.count) || 5);
  let picked = shuffle(list).slice(0, count);

  if (!picked.length) {
    console.log('没有符合条件的习题。先用 node scripts/validate.mjs 检查习题库，或放宽筛选条件。');
    return;
  }

  if (!args.interactive) {
    picked.forEach((ex, i) => printQuestion(ex, i + 1, picked.length, !args.noAnswer));
    console.log(`\n共 ${picked.length} 题（符合条件的题库共 ${list.length} 道）。`);
    return;
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const q = (s) => rl.question(s);
  let answered = 0, correctCount = 0;
  try {
    for (let i = 0; i < picked.length; i++) {
      const ex = picked[i];
      printQuestion(ex, i + 1, picked.length, false);
      let correct = false;
      if (ex.type === 'mcq') {
        let ans = '';
        for (;;) {
          ans = (await q('\n请输入答案（A-D；回车看答案；q 退出）：')).trim();
          if (ans.toLowerCase() === 'q') { ans = 'q'; break; }
          if (/^[A-Da-d]$/.test(ans)) break;
          if (ans === '') break;
          console.log('请输入 A/B/C/D，或直接回车看答案。');
        }
        if (ans.toLowerCase() === 'q') break;
        correct = ans.toUpperCase() === String(ex.answer).trim().toUpperCase();
        console.log(`\n【答案】${ex.answer}  ${correct ? '✅ 回答正确' : '❌ 回答错误'}`);
        console.log(`【解析】${ex.explanation}`);
        answered++;
        if (correct) correctCount++;
        recordAttempt({ ts: new Date().toISOString(), exerciseId: ex.id, node: ex.node, correct, difficulty: ex.difficulty });
      } else {
        if (ex.hint) console.log(`\n【提示】${ex.hint}`);
        const a1 = (await q('\n按回车查看标准答案（q 退出）：')).trim();
        if (a1.toLowerCase() === 'q') break;
        console.log(`\n【答案】${ex.answer}`);
        console.log(`【解析】${ex.explanation}`);
        const a2 = (await q('\n自评：答对/掌握了输入 y，否则输入 n（q 退出）：')).trim().toLowerCase();
        if (a2 === 'q') break;
        correct = a2 === 'y' || a2 === 'yes';
        answered++;
        if (correct) correctCount++;
        recordAttempt({ ts: new Date().toISOString(), exerciseId: ex.id, node: ex.node, correct, difficulty: ex.difficulty });
      }
    }
  } finally {
    rl.close();
  }
  if (answered) {
    console.log(`\n本次完成 ${answered} 题，正确 ${correctCount} 题，正确率 ${(correctCount / answered * 100).toFixed(0)}%。`);
    console.log('进度已记录到 progress/attempts.json，可用 node scripts/progress.mjs show 查看。');
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
