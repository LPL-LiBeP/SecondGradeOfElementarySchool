// 冒烟测试：注册/登录 + 抓页面 + 静态资源 + 关键片段断言
const BASE = process.env.BASE || 'http://127.0.0.1:3780';

function makeJar() {
  let cookie = '';
  return {
    get: () => cookie,
    set(res) {
      const sc = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
      for (const c of sc) {
        const v = c.split(';')[0];
        if (v.includes('sg_sid') || v.includes('sg_')) cookie = v;
      }
    },
  };
}

const jar = makeJar();

async function req(path, opts = {}) {
  const res = await fetch(BASE + path, {
    ...opts,
    redirect: 'manual',
    headers: {
      'accept-language': 'zh-CN',
      cookie: jar.get(),
      ...(opts.headers || {}),
    },
  });
  jar.set(res);
  return res;
}

const results = [];
function check(name, ok, extra = '') {
  results.push({ name, ok: !!ok, extra });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : ''));
}

const uname = 'smoke_' + Date.now().toString(36);
const form = new URLSearchParams({ username: uname, password: 'test123456' });

const reg = await req('/auth/register', {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: form.toString(),
});
check('注册', reg.status === 302 || reg.status === 200, 'status=' + reg.status + ' loc=' + reg.headers.get('location'));

async function page(path) {
  const res = await req(path);
  const text = await res.text();
  return { status: res.status, text, headers: res.headers };
}

// 静态资源
for (const p of [
  '/public/css/app.css',
  '/public/js/math.js',
  '/public/js/practice.js',
  '/public/js/home.js',
  '/public/js/node.js',
  '/public/vendor/katex.min.css',
  '/public/vendor/katex.min.js',
  '/public/vendor/contrib/auto-render.min.js',
]) {
  const r = await req(p);
  check('静态 ' + p, r.status === 200, 'status=' + r.status);
}

// 首页
const home = await page('/');
check('首页 200', home.status === 200, 'status=' + home.status);
check('首页无 EJS 报错', !/ReferenceError|SyntaxError|Cannot read|undefined is not/.test(home.text));
check('首页含 hero', home.text.includes('class="hero"'));
check('首页含知识树', home.text.includes('id="knowledge-tree"'));
check('首页含进度条', home.text.includes('progress-bar'));
check('首页含 katex js', home.text.includes('katex.min.js') && home.text.includes('auto-render.min.js'));
check('首页含 math.js', home.text.includes('/public/js/math.js'));

// 练习页
const practice = await page('/practice');
check('练习页 200', practice.status === 200, 'status=' + practice.status);
check('练习页含 quiz-stat', practice.text.includes('id="quiz-stat"'));
check('练习页含 practice.js', practice.text.includes('/public/js/practice.js'));

// API 抽题
const quiz = await req('/api/quiz?count=3&type=mcq');
const qdata = await quiz.json();
check('抽题接口', quiz.status === 200 && Array.isArray(qdata.items) && qdata.items.length > 0,
  'n=' + (qdata.items ? qdata.items.length : 0) + ' matched=' + qdata.totalMatched);
if (qdata.items && qdata.items[0]) {
  const q = qdata.items[0];
  console.log('  样例题: ' + q.id + ' | ' + String(q.question).slice(0, 70));
}

// 节点页（用抽到的题目所属节点，保证存在）
let nodeId = (qdata.items && qdata.items[0] && qdata.items[0].node) || 'math/analysis/limits-continuity';
const node = await page('/node/' + nodeId);
check('节点页 200 ' + nodeId, node.status === 200, 'status=' + node.status);
check('节点页含 toc 容器', node.text.includes('toc-panel'));
check('节点页含正文', node.text.includes('node-body'));

// 公式渲染：固定用一个含大量 LaTeX 的数学节点
const mathNode = await page('/node/math/analysis/limits-continuity');
check('数学节点页 KaTeX 输出', mathNode.text.includes('class="katex"'));
check('数学节点页 display 公式', mathNode.text.includes('katex-display'));

// 课程视频页
const videos = await page('/videos');
check('/videos 200', videos.status === 200, 'status=' + videos.status);
check('视频页含课程卡片', videos.text.includes('class="video-card"'));
check('视频页含学科筛选', videos.text.includes('subject-chips'));
check('视频页含 B 站链接', videos.text.includes('bilibili.com/video/BV'));
check('节点页含本课程视频', mathNode.text.includes('本课程视频'));

// 课程图谱页
const courses = await page('/courses');
check('/courses 200', courses.status === 200, 'status=' + courses.status);
check('课程页无 EJS 报错', !/ReferenceError|SyntaxError|Cannot read|undefined is not/.test(courses.text));
check('课程页含 course-graph-data', courses.text.includes('id="course-graph-data"'));
check('课程页含图谱画布', courses.text.includes('id="course-graph-canvas"'));
check('课程页含课程节点', (courses.text.match(/class="course-node[\s"]/g) || []).length >= 100,
  'n=' + (courses.text.match(/class="course-node[\s"]/g) || []).length);
check('课程页含依赖列', (courses.text.match(/class="course-column[\s"]/g) || []).length >= 5);
check('课程页含 courses.js', courses.text.includes('/public/js/courses.js'));
check('课程页含层级说明', courses.text.includes('跨学科') && courses.text.includes('层级'));
check('导航含课程图谱', home.text.includes('href="/courses"'));
const cjs = await req('/public/js/courses.js');
check('静态 /public/js/courses.js', cjs.status === 200, 'status=' + cjs.status);

// 薄弱点 / 设置
for (const p of ['/weakness', '/settings']) {
  const r = await page(p);
  check(p + ' 200', r.status === 200, 'status=' + r.status);
}

// 拍照 AI 点评：入口、页面文案与接口校验（不调用真实模型）
const photoEntry = await req('/photo-grade');
check('/photo-grade 跳转计算题', photoEntry.status === 302 && photoEntry.headers.get('location') === '/practice?type=calc',
  'status=' + photoEntry.status + ' loc=' + photoEntry.headers.get('location'));
const practiceCalc = await page('/practice?type=calc');
check('练习页含拍照点评入口', practiceCalc.text.includes('AI 点评') && practiceCalc.text.includes('拍照'));
const settingsPage = await page('/settings');
check('设置页含拍照点评说明', settingsPage.text.includes('拍照 AI 点评') && settingsPage.text.includes('支持图像输入'));
const calcQuiz = await req('/api/quiz?type=calc&count=1');
const calcData = await calcQuiz.json();
const calcItem = calcData.items && calcData.items[0];
const tinyPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAF/gL+X5Z0WQAAAABJRU5ErkJggg==';
const reviewCall = (body) => req('/api/quiz/review', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(body),
});
const reviewNoConfig = await reviewCall({ exerciseId: calcItem && calcItem.id, images: [tinyPng] });
const noConfigData = await reviewNoConfig.json();
check('AI 点评未配置时给出提示', reviewNoConfig.status === 400 && noConfigData.code === 'LLM_NOT_CONFIGURED',
  'status=' + reviewNoConfig.status + ' code=' + noConfigData.code);
const mcqItem = qdata.items && qdata.items[0];
const reviewMcq = await reviewCall({ exerciseId: mcqItem && mcqItem.id, images: [tinyPng] });
const reviewMcqData = await reviewMcq.json();
check('选择题不进入拍照点评', reviewMcq.status === 400 && reviewMcqData.code === 'REVIEW_UNSUPPORTED_TYPE',
  'status=' + reviewMcq.status + ' code=' + reviewMcqData.code);
const reviewNoImage = await reviewCall({ exerciseId: calcItem && calcItem.id, images: [] });
const noImageData = await reviewNoImage.json();
check('拍照点评须带图片', reviewNoImage.status === 400 && noImageData.code === 'INVALID_IMAGES',
  'status=' + reviewNoImage.status + ' code=' + noImageData.code);

const failed = results.filter((r) => !r.ok);
console.log('\n=== ' + (results.length - failed.length) + '/' + results.length + ' 通过 ===');
if (failed.length) {
  console.log('失败项: ' + failed.map((f) => f.name).join(', '));
  process.exitCode = 1;
}
