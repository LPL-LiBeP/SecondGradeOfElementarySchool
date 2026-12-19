// 采集各课程在 B 站的课程视频（真实接口，按播放量排序），生成 videos/courses.json
// 用法: node tools/fetch-course-videos.mjs [--limit N] [--only math/analysis,physics/optics]
import fs from 'node:fs';
import path from 'node:path';
import { COURSES } from '../scripts/catalog.mjs';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const OUT = path.resolve('videos/courses.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const argv = process.argv.slice(2);
const limitArg = argv.indexOf('--limit');
const LIMIT = limitArg >= 0 ? Number(argv[limitArg + 1]) : 0;
const onlyArg = argv.indexOf('--only');
const ONLY = onlyArg >= 0 ? new Set(argv[onlyArg + 1].split(',')) : null;
const FILL = argv.includes('--fill'); // 只补齐不足 3 条的课程，放宽相关性门槛

async function cookieJar() {
  const r = await fetch('https://www.bilibili.com/', {
    headers: { 'User-Agent': UA, Accept: 'text/html' },
  });
  const raw = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
  return raw.map((c) => c.split(';')[0]).join('; ');
}

async function searchVideo(keyword, jar) {
  const url =
    'https://api.bilibili.com/x/web-interface/search/type?search_type=video&page=1&order=totalrank&keyword=' +
    encodeURIComponent(keyword);
  const r = await fetch(url, {
    headers: {
      'User-Agent': UA,
      Referer: 'https://search.bilibili.com/',
      Cookie: jar,
      Accept: 'application/json',
    },
  });
  if (!r.ok) return { error: 'http ' + r.status };
  const j = await r.json();
  if (j.code !== 0) return { error: 'code ' + j.code + ' ' + (j.message || '') };
  const list = (j.data && j.data.result) || [];
  return {
    list: list.map((it) => ({
      bvid: it.bvid,
      title: String(it.title || '').replace(/<[^>]+>/g, ''),
      author: it.author,
      play: it.play,
      danmaku: it.video_review,
      duration: it.duration,
      pubdate: it.pubdate,
      cover: String(it.pic || '').replace(/^\/\//, 'https://'),
      desc: String(it.description || '').slice(0, 120),
    })),
  };
}

// 标题相关性：去掉虚词后，标题需含课程名的主要词
function relevance(title, name) {
  const core = name.replace(/[与和及、（）()]/g, ' ').split(/\s+/).filter((w) => w.length >= 2);
  if (!core.length) return 0.5;
  let hit = 0;
  for (const w of core) if (title.includes(w)) hit++;
  return hit / core.length;
}

// 中学内容 / 娱乐科普 / 营销内容降权；大学课程、公开课、系统课升权
const NEG = ['高中', '初中', '小学', '八年级', '九年级', '七年级', '高考', '中考', '人教版', '必修', '一轮复习', '二轮复习', '艺考', '基础题', '小题'];
const POS = ['本科', '公开课', '教授', '全集', '全\\d+集', '全\\d+讲', '专业课', '教材', 'lecture', 'Lecture', '国家精品'];

function scoreOf(v, name, minRel = 0.5) {
  const rel = relevance(v.title, name);
  if (rel < minRel) return -1;
  if (/账号已注销|已注销/.test(v.author || '')) return -1;
  let s = rel * 100 + Math.log10(Math.max(v.play, 1)) * 9;
  for (const w of NEG) if (v.title.includes(w)) s -= 260;
  for (const w of POS) if (new RegExp(w).test(v.title)) s += 18;
  // 娱乐 / 科普向（标题带反问、猎奇词）
  if (/[？?]/.test(v.title) && /吗|你|真的|竟然|居然|其实|能/.test(v.title)) s -= 180;
  // 泛科普内容：讲「有趣的现象」而不是「这门课」
  if (/科普|冷知识|涨知识|揭秘|趣味|格致论道|一席|TED|脱口秀|访谈|专访|演讲|带你了解|神奇|烧脑|的生活|咖啡杯/.test(v.title)) s -= 220;
  // 营销号：几分钟学会、动画片、一口学透
  if (/分钟|动画|通俗易懂|一口学透|看完|秒懂|速学|包会|最新版/.test(v.title)) s -= 120;
  // 考研机构 / 广告
  if (/直系|上岸|机构|加群|私信|咨询|领取|资料包/.test(v.title)) s -= 200;
  if (/速成|突击|考前|不挂科/.test(v.title)) s -= 25;
  // 播放量过低的不像正式课程
  if (v.play < 3000) s -= 150;
  else if (v.play < 10000) s -= 60;
  else if (v.play < 30000) s -= 30;
  return s;
}

function pick(list, name, max = 3, minRel = 0.5, aliases = []) {
  const names = [name, ...aliases];
  const scored = list
    .map((v) => ({ ...v, score: Math.max(...names.map((n) => scoreOf(v, n, minRel))) }))
    .filter((v) => v.bvid && v.score > 0)
    .sort((a, b) => b.score - a.score);
  const seen = new Set();
  const out = [];
  for (const v of scored) {
    const key = v.author + '|' + v.title.slice(0, 8);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ bvid: v.bvid, title: v.title, author: v.author, play: v.play, duration: v.duration, cover: v.cover });
    if (out.length >= max) break;
  }
  return out;
}

// 一些高阶课程在 B 站的标题很少直接写课程名，用别名补充检索（仍按别名判断相关性）
const ALIAS = {
  'chemistry/catalysis': ['催化原理', '催化化学'],
  'physics/advanced-statistical-mechanics': ['统计物理', '统计力学'],
  'physics/condensed-matter-theory': ['凝聚态物理'],
  'chemistry/advanced-inorganic-chemistry': ['无机化学'],
  'chemistry/advanced-analytical-chemistry': ['分析化学'],
  'cs/database-system-implementation': ['数据库系统'],
  'cs/machine-learning-theory': ['机器学习'],
  'physics/modern-physics-experiment': ['近代物理实验'],
};

const jar = await cookieJar();
if (!jar) {
  console.error('无法获取 B 站 cookie，终止');
  process.exit(1);
}

const courses = COURSES.filter((c) => !ONLY || ONLY.has(c.id));
const result = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { generatedAt: null, source: 'bilibili', courses: {} };
result.courses = result.courses || {};

const base = LIMIT ? courses.slice(0, LIMIT) : courses;
const target = FILL
  ? base.filter((c) => ((result.courses[c.id] && result.courses[c.id].videos && result.courses[c.id].videos.length) || 0) < 3)
  : base;
const minRel = FILL ? 0.34 : 0.5;
let i = 0;
for (const c of target) {
  i++;
  // 查询：课程名 + 「课程名 大学」 + 别名
  const aliases = ALIAS[c.id] || [];
  const queries = [c.name, c.name + ' 大学', ...aliases];
  const merged = [];
  const seenBv = new Set();
  let failed = [];
  for (const q of queries) {
    const r = await searchVideo(q, jar);
    if (r.error) {
      failed.push(q + ':' + r.error);
      await sleep(1200);
      continue;
    }
    for (const v of r.list) {
      if (!v.bvid || seenBv.has(v.bvid)) continue;
      seenBv.add(v.bvid);
      merged.push(v);
    }
    await sleep(600);
  }
  const videos = pick(merged, c.name, 3, minRel, aliases);
  const old = result.courses[c.id];
  const keepOld = FILL && old && old.videos && old.videos.length >= videos.length;
  result.courses[c.id] = {
    name: c.name,
    subject: c.subject,
    query: c.name,
    videos: keepOld ? old.videos : videos,
    searchUrl: 'https://search.bilibili.com/all?keyword=' + encodeURIComponent(c.name),
    fetchedAt: new Date().toISOString().slice(0, 10),
  };
  console.log(
    `[${i}/${target.length}] ${c.id} ${c.name} → 候选 ${merged.length}，选 ${videos.length}` +
      (videos[0] ? ` (top: ${videos[0].play} 播放)` : '') +
      (failed.length ? ` !${failed.join(';')}` : '')
  );
  await sleep(700);
}

result.generatedAt = new Date().toISOString();
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(result, null, 2), 'utf8');
const total = Object.values(result.courses).reduce((s, c) => s + c.videos.length, 0);
console.log(`\n写入 ${OUT}：${Object.keys(result.courses).length} 门课程，${total} 条视频`);
