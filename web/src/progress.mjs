// 进度与每日推荐：移植 scripts/progress.mjs 的 next 前置就绪算法
import { getDb } from './db.mjs';
import { getKnowledge, STATUS_LABEL } from './knowledge.mjs';
import { SUBJECTS, COURSES } from '../../scripts/catalog.mjs';

const STATUSES = ['todo', 'learning', 'mastered'];

export { STATUSES, STATUS_LABEL };

/**
 * 读取用户全部节点状态。
 * @returns {Record<string, { status: string, note: string, updatedAt: string }>}
 */
export function getProgressMap(userId) {
  const rows = getDb()
    .prepare(`SELECT node_id, status, note, updated_at FROM progress WHERE user_id = ?`)
    .all(userId);
  const map = {};
  for (const r of rows) {
    map[r.node_id] = {
      status: r.status,
      note: r.note || '',
      updatedAt: r.updated_at,
    };
  }
  return map;
}

export function getStatusMap(userId) {
  const p = getProgressMap(userId);
  const out = {};
  for (const [id, v] of Object.entries(p)) out[id] = v.status;
  return out;
}

/**
 * 标记节点学习状态。
 */
export function markProgress(userId, nodeId, status, note = '') {
  if (!STATUSES.includes(status)) {
    const err = new Error(`状态必须是 ${STATUSES.join(' / ')}`);
    err.code = 'INVALID_STATUS';
    throw err;
  }
  const { byId } = getKnowledge();
  if (!byId.has(nodeId)) {
    const err = new Error(`节点不存在：${nodeId}`);
    err.code = 'NODE_NOT_FOUND';
    throw err;
  }
  const updatedAt = new Date().toISOString();
  getDb()
    .prepare(
      `INSERT INTO progress (user_id, node_id, status, note, updated_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(user_id, node_id) DO UPDATE SET
         status = excluded.status,
         note = excluded.note,
         updated_at = excluded.updated_at`
    )
    .run(userId, nodeId, status, String(note || ''), updatedAt);
  return { nodeId, status, note: String(note || ''), updatedAt };
}

function sortNodes(nodes) {
  const sIdx = Object.keys(SUBJECTS);
  const cIdx = new Map(COURSES.map((c) => [c.id, c.order]));
  return nodes.slice().sort((a, b) => {
    const sa = sIdx.indexOf(a.subject) - sIdx.indexOf(b.subject);
    if (sa) return sa;
    const ca =
      (cIdx.get(`${a.subject}/${a.courseSlug}`) || 99) -
      (cIdx.get(`${b.subject}/${b.courseSlug}`) || 99);
    if (ca) return ca;
    return a.order - b.order || a.id.localeCompare(b.id);
  });
}

/**
 * 每日推荐：前置均已掌握，或本节点正在学习。
 */
export function getDailyRecommendations(userId, count = 8) {
  const { nodes } = getKnowledge();
  const statusMap = getStatusMap(userId);
  const statusOf = (id) => statusMap[id] || 'todo';
  const mastered = new Set(nodes.filter((n) => statusOf(n.id) === 'mastered').map((n) => n.id));
  const ordered = sortNodes(nodes);
  const ready = ordered.filter((n) => {
    if (mastered.has(n.id)) return false;
    return n.prerequisites.every((pr) => mastered.has(pr)) || statusOf(n.id) === 'learning';
  });
  const n = Math.max(1, Math.min(50, Number(count) || 8));
  return ready.slice(0, n).map((node) => ({
    id: node.id,
    title: node.title,
    course: node.course,
    subject: node.subject,
    difficulty: node.difficulty,
    stub: node.stub,
    status: statusOf(node.id),
    statusLabel: STATUS_LABEL[statusOf(node.id)],
    prerequisites: node.prerequisites,
  }));
}

/**
 * 总体进度统计。
 */
export function getProgressSummary(userId) {
  const { nodes } = getKnowledge();
  const statusMap = getStatusMap(userId);
  const counts = { todo: 0, learning: 0, mastered: 0 };
  for (const n of nodes) {
    const st = statusMap[n.id] || 'todo';
    counts[st]++;
  }
  const total = nodes.length;
  const pct = total ? ((counts.mastered / total) * 100).toFixed(1) : '0.0';
  return { total, counts, masteredPct: pct };
}
