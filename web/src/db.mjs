// SQLite 初始化与访问（Ubuntu Server 本机数据目录）
// 驱动：优先 better-sqlite3（Ubuntu 部署，需编译）；未安装/编译失败时自动回退 Node 内置 node:sqlite（Node 22+），
// 让 Windows 等无构建工具的环境也能零编译运行。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const WEB_ROOT = path.resolve(__dirname, '..');
export const DATA_DIR = path.join(WEB_ROOT, 'data');
export const DB_PATH = path.join(DATA_DIR, 'app.sqlite');

/** 加载可用驱动：better-sqlite3 优先，失败回退 node:sqlite（并补齐 pragma() 接口）。 */
async function loadDriver() {
  try {
    const { default: Database } = await import('better-sqlite3');
    // import 成功不代表原生二进制可用（未编译时会在 new 时抛错），先用内存库真实探测一次
    const probe = new Database(':memory:');
    probe.close();
    return { name: 'better-sqlite3', open: (file) => new Database(file) };
  } catch {
    try {
      const { DatabaseSync } = await import('node:sqlite');
      return {
        name: 'node:sqlite',
        open: (file) => {
          const database = new DatabaseSync(file);
          database.pragma = (statement) => database.exec(`PRAGMA ${statement}`);
          return database;
        },
      };
    } catch {
      throw new Error(
        '未找到可用的 SQLite 驱动：请安装 better-sqlite3（需 build-essential、python3），或升级到 Node 22+ 使用内置 node:sqlite'
      );
    }
  }
}

/** 当前使用的驱动名（better-sqlite3 / node:sqlite），便于日志排查。 */
export const DRIVER = await loadDriver();

let db;

/**
 * 打开（或创建）数据库并执行 schema 迁移。
 * @returns {import('better-sqlite3').Database | import('node:sqlite').DatabaseSync}
 */
export function getDb() {
  if (db) return db;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  db = DRIVER.open(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');
  migrate(db);
  return db;
}

function migrate(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);

    CREATE TABLE IF NOT EXISTS progress (
      user_id INTEGER NOT NULL,
      node_id TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('todo', 'learning', 'mastered')),
      note TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, node_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      exercise_id TEXT NOT NULL,
      node_id TEXT NOT NULL,
      correct INTEGER NOT NULL CHECK (correct IN (0, 1)),
      difficulty INTEGER NOT NULL,
      ts TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_attempts_user_node ON attempts(user_id, node_id);
    CREATE INDEX IF NOT EXISTS idx_attempts_user_ts ON attempts(user_id, ts);

    CREATE TABLE IF NOT EXISTS llm_settings (
      user_id INTEGER PRIMARY KEY,
      base_url TEXT NOT NULL DEFAULT '',
      model TEXT NOT NULL DEFAULT '',
      api_key TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
}
