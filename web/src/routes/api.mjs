// JSON API：进度、每日推荐、抽题、薄弱点、LLM 设置
import { Router } from 'express';
import { requireAuth } from '../middleware.mjs';
import {
  getDailyRecommendations,
  getProgressMap,
  getProgressSummary,
  markProgress,
} from '../progress.mjs';
import { getWeakness, pickQuiz, submitAnswer } from '../quiz.mjs';
import { getLlmSettings, saveLlmSettings, testLlmConnection } from '../llm.mjs';
import { reviewAnswer } from '../ai-review.mjs';

const router = Router();
router.use(requireAuth);

router.get('/api/me', (req, res) => {
  const summary = getProgressSummary(req.user.id);
  res.json({
    user: { id: req.user.id, username: req.user.username },
    progress: summary,
  });
});

router.get('/api/daily', (req, res) => {
  const count = Number(req.query.count) || 8;
  res.json({ items: getDailyRecommendations(req.user.id, count) });
});

router.get('/api/progress', (req, res) => {
  res.json({
    nodes: getProgressMap(req.user.id),
    summary: getProgressSummary(req.user.id),
  });
});

router.post('/api/progress', (req, res) => {
  try {
    const { nodeId, status, note } = req.body || {};
    const result = markProgress(req.user.id, nodeId, status, note);
    res.json({ ok: true, ...result });
  } catch (e) {
    const code = e.code === 'NODE_NOT_FOUND' ? 404 : 400;
    res.status(code).json({ error: e.message, code: e.code });
  }
});

router.get('/api/quiz', (req, res) => {
  try {
    const result = pickQuiz({
      subject: req.query.subject,
      course: req.query.course,
      node: req.query.node,
      type: req.query.type,
      difficulty: req.query.difficulty,
      count: req.query.count,
    });
    res.json(result);
  } catch (e) {
    const code = e.code === 'NODE_NOT_FOUND' ? 404 : 400;
    res.status(code).json({ error: e.message, code: e.code });
  }
});

router.post('/api/quiz/submit', (req, res) => {
  try {
    const result = submitAnswer(req.user.id, req.body || {});
    res.json({ ok: true, ...result });
  } catch (e) {
    const code = e.code === 'EXERCISE_NOT_FOUND' ? 404 : 400;
    res.status(code).json({ error: e.message, code: e.code });
  }
});

router.post('/api/quiz/review', async (req, res) => {
  try {
    const result = await reviewAnswer(req.user.id, req.body || {});
    res.json({ ok: true, ...result });
  } catch (e) {
    const code = e.status || (e.code === 'EXERCISE_NOT_FOUND' ? 404 : 400);
    res.status(code).json({ error: e.message, code: e.code || 'REVIEW_FAILED' });
  }
});

router.get('/api/weakness', (req, res) => {
  res.json(getWeakness(req.user.id, Number(req.query.limit) || 20));
});

router.get('/api/settings/llm', (req, res) => {
  res.json(getLlmSettings(req.user.id));
});

router.put('/api/settings/llm', (req, res) => {
  const body = req.body || {};
  const result = saveLlmSettings(req.user.id, {
    baseUrl: body.baseUrl,
    model: body.model,
    apiKey: body.apiKey,
    keepKey: Boolean(body.keepKey),
  });
  res.json({ ok: true, ...result });
});

router.post('/api/settings/llm/test', async (req, res) => {
  const result = await testLlmConnection(req.user.id);
  res.status(result.ok ? 200 : 400).json(result);
});

export default router;
