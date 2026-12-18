// 本地账号：scrypt 密码哈希 + SQLite Session（Cookie sg_sid）
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import { getDb } from './db.mjs';

const scryptAsync = promisify(crypto.scrypt);

export const COOKIE_NAME = 'sg_sid';
const SCRYPT_KEYLEN = 64;

function sessionDays() {
  const n = Number(process.env.SESSION_DAYS || 14);
  return Number.isFinite(n) && n > 0 ? n : 14;
}

/**
 * @param {string} password
 * @param {Buffer|string} salt
 * @returns {Promise<string>} hex 哈希
 */
export async function hashPassword(password, salt) {
  const saltBuf = Buffer.isBuffer(salt) ? salt : Buffer.from(salt, 'hex');
  const derived = await scryptAsync(password, saltBuf, SCRYPT_KEYLEN);
  return derived.toString('hex');
}

/**
 * 注册用户。用户名冲突时抛出带 code 的 Error。
 */
export async function registerUser(username, password) {
  const name = String(username || '').trim();
  const pwd = String(password || '');
  if (!/^[a-zA-Z0-9_\u4e00-\u9fff]{2,32}$/.test(name)) {
    const err = new Error('用户名需 2~32 字符（字母、数字、下划线或中文）');
    err.code = 'INVALID_USERNAME';
    throw err;
  }
  if (pwd.length < 6 || pwd.length > 128) {
    const err = new Error('密码长度需 6~128');
    err.code = 'INVALID_PASSWORD';
    throw err;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const passwordHash = await hashPassword(pwd, salt);
  const db = getDb();
  try {
    const info = db
      .prepare(
        `INSERT INTO users (username, password_hash, password_salt, created_at)
         VALUES (?, ?, ?, ?)`
      )
      .run(name, passwordHash, salt, new Date().toISOString());
    return { id: Number(info.lastInsertRowid), username: name };
  } catch (e) {
    if (String(e.message).includes('UNIQUE')) {
      const err = new Error('用户名已存在');
      err.code = 'USERNAME_TAKEN';
      throw err;
    }
    throw e;
  }
}

/**
 * 校验登录，成功返回用户对象，失败返回 null。
 */
export async function verifyLogin(username, password) {
  const db = getDb();
  const row = db
    .prepare(`SELECT id, username, password_hash, password_salt FROM users WHERE username = ?`)
    .get(String(username || '').trim());
  if (!row) return null;
  const hash = await hashPassword(password, row.password_salt);
  const a = Buffer.from(hash, 'hex');
  const b = Buffer.from(row.password_hash, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  return { id: row.id, username: row.username };
}

/** 创建 Session，返回 session id */
export function createSession(userId) {
  const db = getDb();
  const id = crypto.randomBytes(32).toString('hex');
  const now = new Date();
  const expires = new Date(now.getTime() + sessionDays() * 86400000);
  db.prepare(
    `INSERT INTO sessions (id, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)`
  ).run(id, userId, expires.toISOString(), now.toISOString());
  return { id, expiresAt: expires };
}

/** 删除 Session */
export function destroySession(sessionId) {
  if (!sessionId) return;
  getDb().prepare(`DELETE FROM sessions WHERE id = ?`).run(sessionId);
}

/** 清理过期 Session */
export function purgeExpiredSessions() {
  getDb().prepare(`DELETE FROM sessions WHERE expires_at < ?`).run(new Date().toISOString());
}

/**
 * 根据 Cookie 解析当前用户。
 * @returns {{ id: number, username: string } | null}
 */
export function getUserBySession(sessionId) {
  if (!sessionId) return null;
  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.id, u.username, s.expires_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.id = ?`
    )
    .get(sessionId);
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    destroySession(sessionId);
    return null;
  }
  return { id: row.id, username: row.username };
}

/** Cookie 选项（HTTP 本机 / 内网可关 Secure） */
export function cookieOptions(expiresAt) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.COOKIE_SECURE === '1',
    path: '/',
    expires: expiresAt,
  };
}
