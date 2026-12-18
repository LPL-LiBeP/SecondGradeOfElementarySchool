// 知识树与节点正文：复用仓库 scripts/lib.mjs + catalog
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import katex from 'katex';
import { loadAll } from '../../scripts/lib.mjs';
import { SUBJECTS, COURSES } from '../../scripts/catalog.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let cache = null;
let cacheAt = 0;
const CACHE_MS = 30_000;

/**
 * 加载节点与习题（短时缓存，避免每次请求全盘扫描）。
 */
export function getKnowledge() {
  const now = Date.now();
  if (cache && now - cacheAt < CACHE_MS) return cache;
  const { nodes, exercises } = loadAll();
  const countByNode = new Map();
  for (const ex of exercises) {
    countByNode.set(ex.node, (countByNode.get(ex.node) || 0) + 1);
  }
  for (const n of nodes) {
    n.exerciseCount = countByNode.get(n.id) || 0;
  }
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const exerciseById = new Map(exercises.map((e) => [e.id, e]));
  cache = { nodes, exercises, byId, exerciseById, subjects: SUBJECTS, courses: COURSES };
  cacheAt = now;
  return cache;
}

export function invalidateKnowledgeCache() {
  cache = null;
  cacheAt = 0;
}

const STATUS_LABEL = { todo: '未开始', learning: '学习中', mastered: '已掌握' };
export { STATUS_LABEL };

/**
 * 构建学科 → 课程 → 节点树（含进度状态）。
 * @param {Record<string, string>} statusMap nodeId -> status
 */
export function buildTree(statusMap = {}) {
  const { nodes, subjects, courses } = getKnowledge();
  const subjectOrder = Object.keys(subjects);
  const tree = subjectOrder.map((sid) => {
    const subj = subjects[sid];
    const courseList = courses
      .filter((c) => c.subject === sid)
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((c) => {
        const slug = c.id.split('/')[1];
        const ns = nodes
          .filter((n) => n.subject === sid && n.courseSlug === slug)
          .slice()
          .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))
          .map((n) => ({
            id: n.id,
            title: n.title,
            order: n.order,
            difficulty: n.difficulty,
            stub: n.stub,
            exerciseCount: n.exerciseCount,
            status: statusMap[n.id] || 'todo',
            statusLabel: STATUS_LABEL[statusMap[n.id] || 'todo'],
          }));
        const mastered = ns.filter((n) => n.status === 'mastered').length;
        return {
          id: c.id,
          name: c.name,
          slug,
          order: c.order,
          nodes: ns,
          mastered,
          total: ns.length,
        };
      })
      .filter((c) => c.total > 0);
    return {
      id: sid,
      name: subj.name,
      color: subj.color,
      courses: courseList,
    };
  });
  return tree.filter((s) => s.courses.length > 0);
}

/**
 * 将 Markdown + LaTeX 转为安全 HTML（服务端渲染）。
 */
export function renderMarkdown(body) {
  const placeholders = [];
  let text = String(body || '');

  // 先抽出独立/行内公式，避免 marked 破坏 LaTeX
  text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    const i = placeholders.length;
    placeholders.push({ display: true, tex: tex.trim() });
    return `\n\n@@MATH${i}@@\n\n`;
  });
  text = text.replace(/```math\n([\s\S]*?)```/g, (_, tex) => {
    const i = placeholders.length;
    placeholders.push({ display: true, tex: tex.trim() });
    return `\n\n@@MATH${i}@@\n\n`;
  });
  text = text.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
    const i = placeholders.length;
    placeholders.push({ display: false, tex: tex.trim() });
    return `@@MATH${i}@@`;
  });

  marked.setOptions({ gfm: true, breaks: false });
  let html = marked.parse(text);

  html = html.replace(/@@MATH(\d+)@@/g, (_, idx) => {
    const item = placeholders[Number(idx)];
    if (!item) return '';
    try {
      return katex.renderToString(item.tex, {
        displayMode: item.display,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return `<code>${escapeHtml(item.tex)}</code>`;
    }
  });

  return html;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getNode(nodeId) {
  return getKnowledge().byId.get(nodeId) || null;
}

// 供调试路径输出
export const knowledgeModuleDir = __dirname;
