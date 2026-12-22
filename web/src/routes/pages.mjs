// 页面路由（EJS 服务端渲染）
import { Router } from 'express';
import { requireAuth } from '../middleware.mjs';
import { buildTree, getNode, renderMarkdown, STATUS_LABEL } from '../knowledge.mjs';
import {
  getDailyRecommendations,
  getProgressSummary,
  getStatusMap,
} from '../progress.mjs';
import { getWeakness } from '../quiz.mjs';
import { getLlmSettings } from '../llm.mjs';
import { getKnowledge } from '../knowledge.mjs';
import { getVideoPage, getVideosForCourse } from '../videos.mjs';
import { getCourseGraph } from '../course-graph.mjs';

const router = Router();

router.get('/', requireAuth, (req, res) => {
  const statusMap = getStatusMap(req.user.id);
  const tree = buildTree(statusMap);
  const daily = getDailyRecommendations(req.user.id, 8);
  const summary = getProgressSummary(req.user.id);
  res.render('home', {
    title: '学习首页',
    tree,
    daily,
    summary,
    statusLabel: STATUS_LABEL,
  });
});

// 节点 id 形如 math/analysis/limits（含斜杠）
router.get(/^\/node\/(.+)$/, requireAuth, (req, res) => {
  const nodeId = String(req.params[0] || '').replace(/^\/+/, '');
  const node = getNode(nodeId);
  if (!node) {
    return res.status(404).render('error', {
      title: '节点不存在',
      message: `未找到知识节点：${nodeId}`,
    });
  }
  const statusMap = getStatusMap(req.user.id);
  const status = statusMap[node.id] || 'todo';
  const html = node.stub
    ? '<p class="muted">该节点仍为骨架（stub），正文待撰写。</p>'
    : renderMarkdown(node.body);
  const related = (node.related || [])
    .map((id) => getNode(id))
    .filter(Boolean)
    .map((n) => ({ id: n.id, title: n.title }));
  const prereqs = (node.prerequisites || [])
    .map((id) => getNode(id))
    .filter(Boolean)
    .map((n) => ({ id: n.id, title: n.title }));

  const courseId = node.id.split('/').slice(0, 2).join('/');
  const courseVideos = getVideosForCourse(courseId);

  res.render('node', {
    title: node.title,
    node,
    html,
    status,
    statusLabel: STATUS_LABEL[status],
    related,
    prereqs,
    courseVideos,
    courseId,
  });
});

router.get('/practice', requireAuth, (req, res) => {
  const { subjects, courses, nodes } = getKnowledge();
  // 供输入框做「按标题选节点」的联想：只列有习题的节点
  const nodeOptions = nodes
    .filter((n) => !n.stub && n.exerciseCount > 0)
    .map((n) => ({ id: n.id, title: n.title, count: n.exerciseCount }))
    .sort((a, b) => a.id.localeCompare(b.id));
  const nodeMap = {};
  for (const n of nodeOptions) if (!nodeMap[n.title]) nodeMap[n.title] = n.id;
  res.render('practice', {
    title: '练习',
    subjects,
    courses,
    nodeOptions,
    nodeMap,
    presetNode: req.query.node || '',
    presetSubject: req.query.subject || '',
    presetType: req.query.type || '',
    presetCount: req.query.count || '5',
  });
});

router.get('/weakness', requireAuth, (req, res) => {
  const data = getWeakness(req.user.id, 30);
  res.render('weakness', {
    title: '薄弱点',
    weakness: data,
  });
});

router.get('/settings', requireAuth, (req, res) => {
  const llm = getLlmSettings(req.user.id);
  res.render('settings', {
    title: '设置',
    llm,
  });
});

router.get('/discuss', requireAuth, (req, res) => {
  res.render('placeholder', {
    title: '小组研讨',
    heading: '小组研讨',
    message: '二期功能：研讨话题、成员协作与讨论记录将在此提供。一期仅占位。',
  });
});

router.get('/videos', requireAuth, (req, res) => {
  const videos = getVideoPage();
  res.render('videos', {
    title: '课程视频',
    ...videos,
  });
});

router.get('/courses', requireAuth, (req, res) => {
  const graph = getCourseGraph();
  res.render('courses', {
    title: '课程图谱',
    graph,
  });
});

router.get('/photo-grade', requireAuth, (req, res) => {
  res.render('placeholder', {
    title: '拍照批改',
    heading: '拍照提交与智能批改',
    message: '二期功能：上传解题照片，调用已配置的大模型视觉能力批改。一期请先在「设置」中配置 API。',
  });
});

export default router;
