# 小学二年级（Web 学习站）

面向 **Ubuntu Server** 的本地单机学习站点：Cookie 登录、知识框架导航、节点阅读、每日推荐、题库练习、拍照 AI 点评、薄弱点统计、大模型 API 配置。

二期占位：小组研讨、智能出题。

## 环境要求

- Ubuntu Server 20.04+（或兼容发行版），Windows / macOS 亦可本地运行
- Node.js 20+（用内置 SQLite 回退时需 **22+**）
- 编译 `better-sqlite3` 所需工具：`build-essential`、`python3`（仅 Ubuntu 走该驱动时需要）

> SQLite 驱动是**双通道**的：优先 `better-sqlite3`；若未安装或原生二进制不可用（如 Windows 无 VS 构建工具），
> 自动回退 Node 内置 `node:sqlite`（Node 22+ 实验特性，会打印一条 ExperimentalWarning，不影响使用）。
> 无构建工具的环境可直接 `npm install --ignore-scripts`，其余依赖照常安装。

```bash
sudo apt update
sudo apt install -y nodejs npm build-essential python3
# 若系统 Node 过旧，建议用 NodeSource / nvm 安装 Node 20+
```

## 启动

在仓库根目录先确保图谱已生成：

```bash
node scripts/build-graph.mjs
```

然后：

```bash
cd web
cp .env.example .env   # 按需修改 HOST/PORT/SESSION_SECRET
npm install            # 无 C++ 构建工具时用：npm install --ignore-scripts
npm start
```

默认监听 `0.0.0.0:3780`（局域网可访问）。仅本机可改为：

```bash
HOST=127.0.0.1 PORT=3780 npm start
```

浏览器打开：`http://<服务器IP>:3780`

## libep.top 部署（Ubuntu + nvm）

脚本见 [`deploy/`](deploy/)：

| 脚本 / 文件 | 作用 |
| --- | --- |
| `install-service.sh` **（推荐）** | systemd **用户**服务：开机自启 + 崩溃自动拉起，不需要 sudo |
| `sg-learning.service` | 上面脚本安装的 unit 文件 |
| `remote-start.sh` | 退路：`nohup` 启动（前台进程，重启后需手动执行） |
| `remote-proxy.sh` | Docker Nginx 反代 `8445` → `127.0.0.1:3780`（`--restart unless-stopped`） |
| `nginx-learning-host.conf` | 宿主机 Nginx 备选（Docker 拉镜像失败时） |

```bash
cd ~/SecondGradeOfElementarySchool/web
bash deploy/install-service.sh   # 托管 + 自启（首次部署）
bash deploy/remote-proxy.sh      # 8445 反代；已在跑可跳过
```

日常运维：

```bash
systemctl --user status sg-learning   # 状态
systemctl --user restart sg-learning  # 重启（改完代码后）
journalctl --user -u sg-learning -n 50 --no-pager   # 服务日志
tail -f ~/logs/sg-learning.log                      # 应用日志
```

> 若 `systemctl --user` 提示没有运行中的用户实例，先执行
> `loginctl enable-linger $USER` 并重新登录一次；该命令让用户服务在未登录时也继续运行。

公网 HTTPS：`https://libep.top:8445`（需在防火墙/安全组放行 **TCP 8445**）。未放行前可用隧道：

```bash
ssh -L 3780:127.0.0.1:3780 lpl@libep.top
# 浏览器 http://127.0.0.1:3780
```

## 课程视频资源

`/videos` 页按学科 → 课程展示每门课的 B 站课程视频，节点页底部也会显示「本课程视频」。

- 数据文件：`videos/courses.json`（仓库根目录，由脚本生成，随仓库一起提交）；
- 采集脚本：[`tools/fetch-course-videos.mjs`](../tools/fetch-course-videos.mjs)，
  走 B 站公开搜索接口，每门课用「课程名」与「课程名 + 大学」两个查询合并去重，
  再按「标题相关性 + 播放量 + 大学/公开课/全集等正词 − 中学/娱乐/营销负词」打分取前 3；
- 重新采集：

```bash
node tools/fetch-course-videos.mjs           # 重采视频数据（当前覆盖早期 101 门课程；新增的电子电气、机械、编程语言、医学课程暂未采集）
node tools/fetch-course-videos.mjs --fill    # 只补齐不足 3 条的课程（放宽相关性门槛）
node tools/fetch-course-videos.mjs --only math/analysis,cs/networks
```

> 采集结果依赖 B 站当下的搜索与排序，脚本输出是**建议**而非权威；每门课都同时给出
> 「在 B 站搜索更多」直达链接。视频播放量与标题随平台变化，卡片上的数字是采集当日的快照。

## 界面与公式渲染

界面为自绘的单页式多页站点（无前端框架），核心是一套 CSS 设计令牌：

- 颜色 / 圆角 / 阴影 / 间距集中在 `web/public/css/app.css` 顶部的 `:root`，
  深色模式由 `@media (prefers-color-scheme: dark)` 覆盖同一组变量，无需 JS；
- 响应式断点 `1060 / 860 / 560px`：两栏首页与节点页在窄屏折叠为单栏，知识树与侧栏目录自动隐藏；
- 组件化类名：`.panel` 卡片、`.btn`/`.btn-primary`/`.btn-ghost`、`.field` 表单、
  `.tree-*` 知识树、`.quiz-card` 习题卡、`.node-body` 正文排版、`.toc-*` 目录。

**公式渲染分两条链路**（都在浏览器里看到真正的 KaTeX 排版）：

| 位置 | 链路 | 实现 |
| --- | --- | --- |
| 知识节点正文 | 服务端渲染 | `web/src/knowledge.mjs` 的 `renderMarkdown()`：先把 `$$...$$`、```` ```math ````、`$...$` 抽成占位符，`marked` 转 HTML 后用 `katex.renderToString()` 回填 |
| 练习页（题干 / 选项 / 答案 / 解析） | 客户端渲染 | `web/public/js/math.js` 暴露 `window.MathRender.setText(el, text)`，内部用 `renderMathInElement`（auto-render），`practice.js` 所有文本都走它 |
| 其他页面 | 客户端自动渲染 | `math.js` 加载时对 `[data-math]` 元素批量渲染 |

题库 JSON 里的 `$x^2+1$`、`$$\int_0^1 x\,dx$$` 与知识节点写法一致，无需额外转义。

自检脚本：

```bash
node web/scripts/smoke.mjs        # 48 项 HTTP + 页面断言（注册、静态资源、首页、练习、拍照点评接口校验、节点页公式、薄弱点、设置）
node web/scripts/scan-classes.mjs # 检查 EJS 用到的 class 是否都在 app.css 定义
```

## 拍照 AI 点评

计算题、证明题、简答题支持把纸面作答拍照交给大模型点评：

- 先在「设置」填 OpenAI 兼容的 Base URL、Model、API Key，并选择**支持图像输入**的模型；
- 在练习页抽一道计算 / 证明 / 简答题，用手机拍照或从相册选择作答照片（最多 3 张）；
- 浏览器先把照片长边压到 1600 px 以内、转成 JPEG（单张上传上限约 1.3 MB，压缩后仍过大时会提示裁剪），可预览、删除后再提交；
- 服务端校验题目类型与图片（JPG / PNG / WebP，单张 ≤1.5 MB，总计 ≤4 MB）后，将题干、标准答案、解析和照片一起发往用户配置的 `/chat/completions`；
- 结果展示为「正确 / 部分正确 / 错误 / 看不清」、0–100 评分、识别出的作答、点评与改进建议，公式在浏览器渲染；模型输出不是 JSON 时降级显示原文；
- 照片只随本次请求发往你配置的模型服务商，**本站不保存照片、不写入点评记录**；AI 点评仅供参考，原自评按钮仍然可用，点评失败不影响自评。

接口：`POST /api/quiz/review`，body 为 `{ "exerciseId": "...", "images": ["data:image/...;base64,..."] }`，返回 `{ ok, review, structured, model, images }`。
旧入口 `GET /photo-grade` 会跳转到 `/practice?type=calc`。相关代码在 `web/src/ai-review.mjs`、`web/src/routes/api.mjs` 与 `web/public/js/practice.js`。

## 数据位置

| 路径 | 说明 |
| --- | --- |
| `web/data/app.sqlite` | 用户、Session、进度、答题、LLM 配置（勿提交） |
| `knowledge/`、`exercises/`、`graph/` | 只读知识源（仓库原有） |

## systemd 示例（可选）

```ini
# /etc/systemd/system/sg-learning.service
[Unit]
Description=SecondGrade knowledge learning web
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/SecondGradeOfElementarySchool/web
Environment=HOST=0.0.0.0
Environment=PORT=3780
Environment=SESSION_SECRET=replace-with-long-random
ExecStart=/usr/bin/node server.mjs
Restart=on-failure
User=www-data

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now sg-learning
```

## 功能对照

- 注册 / 登录：`scrypt` + Cookie `sg_sid`
- 首页：顶部数据总览（节点 / 习题 / 掌握度进度条）+ 学科→课程→节点树（可搜索、一键展开）+ 今日推荐（前置就绪算法）
- 节点页：Markdown + KaTeX 服务端渲染、侧栏自动目录（滚动高亮）、前置 / 相关节点跳转、标记 todo / learning / mastered
- 练习：按学科 / 节点（支持标题联想）/ 题型 / 题数筛选，题库共 **4864 题**；选择题即时判分、非选择题对照答案自评，计算 / 证明 / 简答还可拍照交给 AI 点评；每题给出答案与解析，公式全部渲染
- 薄弱点：按节点错误率排序 + 错误率条形图，可一键「再练」该节点
- 设置：OpenAI 兼容 Base URL / Model / API Key，连通性探测；配置支持图像输入的模型后可在练习页使用拍照 AI 点评
