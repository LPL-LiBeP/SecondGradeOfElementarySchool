// 课程视频资源：读取 videos/courses.json（由 tools/fetch-course-videos.mjs 采集）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getKnowledge } from './knowledge.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const FILE = path.join(ROOT, 'videos', 'courses.json');

let cache = null;
let cacheAt = 0;
let cacheMtime = 0;
const CACHE_MS = 30_000;

/** 读取并缓存视频索引；文件被更新时自动重载 */
export function getVideoIndex() {
  const now = Date.now();
  let stat = null;
  try {
    stat = fs.statSync(FILE);
  } catch {
    /* 文件不存在 */
  }
  if (cache && now - cacheAt < CACHE_MS && (!stat || stat.mtimeMs === cacheMtime)) return cache;

  let raw = { courses: {}, generatedAt: null };
  if (stat) {
    try {
      raw = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    } catch {
      raw = { courses: {}, generatedAt: null };
    }
    cacheMtime = stat.mtimeMs;
  }
  const { courses } = getKnowledge();
  const byCourse = raw.courses || {};
  const list = courses.map((c) => {
    const v = byCourse[c.id] || {};
    const videos = (v.videos || []).map((x) => ({
      ...x,
      url: 'https://www.bilibili.com/video/' + x.bvid,
      playText: formatPlay(x.play),
    }));
    return {
      id: c.id,
      name: c.name,
      subject: c.subject,
      order: c.order,
      level: c.level || 'undergraduate',
      videos,
      searchUrl: v.searchUrl || 'https://search.bilibili.com/all?keyword=' + encodeURIComponent(c.name),
      fetchedAt: v.fetchedAt || null,
    };
  });

  cache = {
    generatedAt: raw.generatedAt || null,
    courses: list,
    byId: new Map(list.map((c) => [c.id, c])),
    totalVideos: list.reduce((s, c) => s + c.videos.length, 0),
    coveredCourses: list.filter((c) => c.videos.length > 0).length,
  };
  cacheAt = now;
  return cache;
}

/** 某门课程的视频（没有则为空数组） */
export function getVideosForCourse(courseId) {
  const idx = getVideoIndex();
  const c = idx.byId.get(courseId);
  return c ? c.videos : [];
}

/** 按学科分组的视图数据 */
export function getVideoPage() {
  const idx = getVideoIndex();
  const { subjects } = getKnowledge();
  const groups = Object.keys(subjects).map((sid) => {
    const subj = subjects[sid];
    const list = idx.courses
      .filter((c) => c.subject === sid)
      .sort((a, b) => a.order - b.order);
    return {
      key: sid,
      name: subj.name,
      color: subj.color,
      courseCount: list.length,
      videoCount: list.reduce((s, c) => s + c.videos.length, 0),
      courses: list,
    };
  });
  return {
    generatedAt: idx.generatedAt,
    updatedLabel: idx.generatedAt ? idx.generatedAt.slice(0, 10) : '—',
    totalVideos: idx.totalVideos,
    coveredCourses: idx.coveredCourses,
    totalCourses: idx.courses.length,
    groups,
  };
}

function formatPlay(n) {
  const v = Number(n) || 0;
  if (v >= 100000000) return (v / 100000000).toFixed(1).replace(/\.0$/, '') + ' 亿';
  if (v >= 10000) return (v / 10000).toFixed(1).replace(/\.0$/, '') + ' 万';
  return String(v);
}
