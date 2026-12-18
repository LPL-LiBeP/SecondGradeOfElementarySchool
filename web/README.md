# 知识学习站（Web）

面向 **Ubuntu Server** 的本地单机学习站点：Cookie 登录、知识框架导航、节点阅读、每日推荐、题库练习、薄弱点统计、大模型 API 配置。

二期占位：小组研讨、课程视频、拍照批改 / 智能出题。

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

| 脚本 | 作用 |
| --- | --- |
| `remote-start.sh` | `nohup` 启动 Node（日志 `~/logs/sg-learning.log`） |
| `remote-proxy.sh` | Docker Nginx 反代 `8445` → `127.0.0.1:3780` |
| `nginx-learning-host.conf` | 宿主机 Nginx 备选（Docker 拉镜像失败时） |

```bash
cd ~/SecondGradeOfElementarySchool/web
bash deploy/remote-start.sh
bash deploy/remote-proxy.sh   # 需 Docker；镜像源不可用则用 nginx-learning-host.conf + sudo reload
```

公网 HTTPS：`https://libep.top:8445`（需在防火墙/安全组放行 **TCP 8445**）。未放行前可用隧道：

```bash
ssh -L 3780:127.0.0.1:3780 lpl@libep.top
# 浏览器 http://127.0.0.1:3780
```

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
- 首页：学科→课程→节点树 + 今日推荐（前置就绪算法）
- 节点页：Markdown + KaTeX，标记 todo / learning / mastered
- 练习：现有 JSON 题库抽题与记分
- 薄弱点：按节点错误率
- 设置：OpenAI 兼容 Base URL / Model / API Key，连通性探测
