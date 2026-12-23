// 学习站入口：Express + EJS + SQLite（面向 Ubuntu Server）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cookieParser from 'cookie-parser';
import { getDb } from './src/db.mjs';
import { purgeExpiredSessions } from './src/auth.mjs';
import { attachUser } from './src/middleware.mjs';
import authRoutes from './src/routes/auth.mjs';
import apiRoutes from './src/routes/api.mjs';
import pageRoutes from './src/routes/pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

loadEnvFile(path.join(__dirname, '.env'));

const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT) || 3780;

// 确保数据目录与 schema 就绪
getDb();
purgeExpiredSessions();

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1);

app.use(express.urlencoded({ extended: false }));
// 拍照点评以 base64 data URL 上传作答照片（前端会先压缩，最多 3 张、单张不超过 1.5 MB）
app.use(express.json({ limit: '8mb' }));
app.use(cookieParser());
app.use('/public', express.static(path.join(__dirname, 'public')));
// KaTeX 静态资源（来自 npm 依赖）
app.use(
  '/public/vendor',
  express.static(path.join(__dirname, 'node_modules/katex/dist'), {
    maxAge: '7d',
  })
);
app.use(attachUser);

app.use(authRoutes);
app.use(apiRoutes);
app.use(pageRoutes);

app.use((req, res) => {
  res.status(404).render('error', {
    title: '未找到',
    message: `路径不存在：${req.path}`,
  });
});

app.use((err, req, res, _next) => {
  console.error(err);
  if (err?.type === 'entity.too.large') {
    if (req.path.startsWith('/api/')) {
      return res.status(413).json({ error: '请求内容过大：请减少照片张数或重新拍照（最多 3 张，单张压缩后不超过 1.5 MB）。', code: 'PAYLOAD_TOO_LARGE' });
    }
    return res.status(413).render('error', {
      title: '提交内容过大',
      message: '提交内容超过大小限制，请返回练习页减少照片张数后重试。',
    });
  }
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: err.message || '服务器错误' });
  }
  res.status(500).render('error', {
    title: '服务器错误',
    message: err.message || '未知错误',
  });
});

app.listen(PORT, HOST, () => {
  console.log(`学习站已启动：http://${HOST === '0.0.0.0' ? '127.0.0.1' : HOST}:${PORT}`);
  console.log(`监听 ${HOST}:${PORT}（Ubuntu Server 可用 HOST/PORT 环境变量调整）`);
});

/**
 * 简易 .env 加载（无第三方 dotenv 依赖）。
 */
function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  const text = fs.readFileSync(file, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i < 0) continue;
    const key = t.slice(0, i).trim();
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}
