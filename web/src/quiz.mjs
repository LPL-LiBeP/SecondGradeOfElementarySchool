// 抽题与薄弱点：移植 scripts/quiz.mjs 筛选/洗牌，答题写入 SQLite
import { getDb } from './db.mjs';
import { getKnowledge } from './knowledge.mjs';

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 按条件抽题（不含答案，供前端作答）。
 */
export function pickQuiz(filters = {}) {
  const { nodes, exercises, byId } = getKnowledge();
  const nodeIds = new Set(nodes.map((n) => n.id));
  let list = exercises.slice();

  if (filters.subject) {
    const s = String(filters.subject).toLowerCase();
    list = list.filter((e) => (e.node || '').startsWith(s + '/'));
  }
  if (filters.course) {
    const c = String(filters.course).toLowerCase();
    const full = c.includes('/') ? c : null;
    list = list.filter((e) => {
      if (full) return e.node.startsWith(full + '/');
      return e.node.split('/')[1] === c;
    });
  }
  if (filters.node) {
    const id = String(filters.node);
    if (!nodeIds.has(id)) {
      const err = new Error(`节点不存在：${id}`);
      err.code = 'NODE_NOT_FOUND';
      throw err;
    }
    list = list.filter((e) => e.node === id);
  }
  if (filters.type) list = list.filter((e) => e.type === String(filters.type));
  if (filters.difficulty) {
    const raw = String(filters.difficulty);
    const m = /^(\d)-(\d)$/.exec(raw);
    if (m) {
      const lo = Number(m[1]);
      const hi = Number(m[2]);
      list = list.filter((e) => e.difficulty >= lo && e.difficulty <= hi);
    } else {
      const d = Number(raw);
      list = list.filter((e) => e.difficulty === d);
    }
  }

  const count = Math.max(1, Math.min(30, Number(filters.count) || 5));
  const picked = shuffle(list).slice(0, count);

  return {
    totalMatched: list.length,
    items: picked.map((ex) => {
      const node = byId.get(ex.node);
      return {
        id: ex.id,
        node: ex.node,
        nodeTitle: node?.title || ex.node,
        difficulty: ex.difficulty,
        type: ex.type,
        question: ex.question,
        options: ex.type === 'mcq' ? ex.options || [] : [],
        hint: ex.hint || '',
      };
    }),
  };
}

/**
 * 提交单题：mcq 自动判分；非选择题用客户端自评 correct 字段。
 */
export function submitAnswer(userId, payload) {
  const { exerciseById, byId } = getKnowledge();
  const exerciseId = String(payload.exerciseId || '');
  const ex = exerciseById.get(exerciseId);
  if (!ex) {
    const err = new Error(`习题不存在：${exerciseId}`);
    err.code = 'EXERCISE_NOT_FOUND';
    throw err;
  }

  let correct = false;
  let expected = ex.answer;
  if (ex.type === 'mcq') {
    const ans = String(payload.answer || '')
      .trim()
      .toUpperCase();
    correct = ans === String(ex.answer).trim().toUpperCase();
  } else {
    // 简答/计算/证明：一期由用户自评
    correct = Boolean(payload.correct);
  }

  const ts = new Date().toISOString();
  getDb()
    .prepare(
      `INSERT INTO attempts (user_id, exercise_id, node_id, correct, difficulty, ts)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(userId, ex.id, ex.node, correct ? 1 : 0, ex.difficulty, ts);

  const node = byId.get(ex.node);
  return {
    exerciseId: ex.id,
    node: ex.node,
    nodeTitle: node?.title || ex.node,
    correct,
    answer: expected,
    explanation: ex.explanation || '',
    hint: ex.hint || '',
    ts,
  };
}

/**
 * 薄弱点：按节点聚合错误率，优先高错误率与近期错题。
 */
export function getWeakness(userId, limit = 20) {
  const db = getDb();
  const { byId } = getKnowledge();
  const rows = db
    .prepare(
      `SELECT node_id,
              COUNT(*) AS total,
              SUM(CASE WHEN correct = 0 THEN 1 ELSE 0 END) AS wrong,
              MAX(ts) AS last_ts
       FROM attempts
       WHERE user_id = ?
       GROUP BY node_id
       HAVING wrong > 0
       ORDER BY (1.0 * wrong / total) DESC, last_ts DESC
       LIMIT ?`
    )
    .all(userId, Math.max(1, Math.min(100, Number(limit) || 20)));

  const recentWrong = db
    .prepare(
      `SELECT exercise_id, node_id, difficulty, ts
       FROM attempts
       WHERE user_id = ? AND correct = 0
       ORDER BY ts DESC
       LIMIT 15`
    )
    .all(userId);

  return {
    nodes: rows.map((r) => {
      const node = byId.get(r.node_id);
      const total = r.total;
      const wrong = r.wrong;
      return {
        nodeId: r.node_id,
        title: node?.title || r.node_id,
        course: node?.course || '',
        total,
        wrong,
        errorRate: total ? Number(((wrong / total) * 100).toFixed(1)) : 0,
        lastTs: r.last_ts,
      };
    }),
    recentWrong: recentWrong.map((r) => ({
      exerciseId: r.exercise_id,
      nodeId: r.node_id,
      nodeTitle: byId.get(r.node_id)?.title || r.node_id,
      difficulty: r.difficulty,
      ts: r.ts,
    })),
  };
}
