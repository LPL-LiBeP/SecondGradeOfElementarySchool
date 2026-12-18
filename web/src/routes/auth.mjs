// 认证路由：注册 / 登录 / 登出
import { Router } from 'express';
import {
  COOKIE_NAME,
  cookieOptions,
  createSession,
  destroySession,
  registerUser,
  verifyLogin,
} from '../auth.mjs';
import { redirectIfAuthed, requireAuth } from '../middleware.mjs';

const router = Router();

router.get('/login', redirectIfAuthed, (req, res) => {
  res.render('login', {
    title: '登录',
    error: null,
    next: req.query.next || '/',
  });
});

router.get('/register', redirectIfAuthed, (req, res) => {
  res.render('register', {
    title: '注册',
    error: null,
  });
});

router.post('/auth/register', async (req, res) => {
  try {
    const user = await registerUser(req.body.username, req.body.password);
    const session = createSession(user.id);
    res.cookie(COOKIE_NAME, session.id, cookieOptions(session.expiresAt));
    if (wantsJson(req)) return res.json({ ok: true, user: { id: user.id, username: user.username } });
    return res.redirect('/');
  } catch (e) {
    if (wantsJson(req)) return res.status(400).json({ error: e.message, code: e.code });
    return res.status(400).render('register', { title: '注册', error: e.message });
  }
});

router.post('/auth/login', async (req, res) => {
  try {
    const user = await verifyLogin(req.body.username, req.body.password);
    if (!user) {
      if (wantsJson(req)) return res.status(401).json({ error: '用户名或密码错误' });
      return res.status(401).render('login', {
        title: '登录',
        error: '用户名或密码错误',
        next: req.body.next || '/',
      });
    }
    const session = createSession(user.id);
    res.cookie(COOKIE_NAME, session.id, cookieOptions(session.expiresAt));
    const nextUrl = safeNext(req.body.next);
    if (wantsJson(req)) return res.json({ ok: true, user: { id: user.id, username: user.username } });
    return res.redirect(nextUrl);
  } catch (e) {
    if (wantsJson(req)) return res.status(500).json({ error: e.message });
    return res.status(500).render('login', {
      title: '登录',
      error: e.message,
      next: req.body.next || '/',
    });
  }
});

router.post('/auth/logout', requireAuth, (req, res) => {
  destroySession(req.sessionId);
  res.clearCookie(COOKIE_NAME, { path: '/' });
  if (wantsJson(req)) return res.json({ ok: true });
  return res.redirect('/login');
});

function wantsJson(req) {
  return (
    req.xhr ||
    req.headers.accept?.includes('application/json') ||
    req.headers['content-type']?.includes('application/json')
  );
}

function safeNext(raw) {
  const s = String(raw || '/');
  if (s.startsWith('/') && !s.startsWith('//')) return s;
  return '/';
}

export default router;
