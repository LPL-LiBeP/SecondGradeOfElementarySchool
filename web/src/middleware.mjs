// Express 中间件：Session 用户注入与登录保护
import { COOKIE_NAME, getUserBySession } from './auth.mjs';

/**
 * 解析 Cookie Session，挂载 req.user / res.locals.user。
 */
export function attachUser(req, res, next) {
  const sid = req.cookies?.[COOKIE_NAME];
  const user = getUserBySession(sid);
  req.user = user;
  req.sessionId = user ? sid : null;
  res.locals.user = user;
  res.locals.currentPath = req.path;
  next();
}

/** 未登录则跳转登录页（页面）或 401（API） */
export function requireAuth(req, res, next) {
  if (req.user) return next();
  if (req.path.startsWith('/api/') || req.xhr || req.headers.accept?.includes('application/json')) {
    return res.status(401).json({ error: '未登录' });
  }
  const nextUrl = encodeURIComponent(req.originalUrl || '/');
  return res.redirect(`/login?next=${nextUrl}`);
}

/** 已登录访问登录/注册页时回首页 */
export function redirectIfAuthed(req, res, next) {
  if (req.user) return res.redirect('/');
  next();
}
