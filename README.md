# 本科与研究生知识体系图谱 + 针对性习题

个人向的本科 + 研究生主干课程知识库：数学、物理、化学、计算机、电子电气、机械与能源、编程语言、医学八大学科共 136 门课程、821 个知识节点。其中本科课程 110 门（数学 26 门、物理 20 门、化学 15 门、计算机 14 门、电子电气 9 门、机械与能源 6 门、编程语言 5 门、医学 15 门，共 665 个节点），研究生课程 26 门（数学 7 门、物理 7 门、化学 6 门、计算机 6 门，共 156 个节点）；821 个节点正文已全部完成（无 `status: stub` 骨架），配套习题 **4864 道**（数学 1373、物理 1003、化学 746、计算机 692、电子电气 270、机械与能源 180、编程语言 150、医学 450），平均每个节点约 5.9 题。

## 快速开始

```powershell
node scripts/validate.mjs        # 校验节点、链接、习题关联
node scripts/build-toc.mjs       # 生成根目录的《目录.md》（八学科 · 课程 · 节点总目录）与 graph/course-dependencies.json（课程先修关系）
node scripts/build-graph.mjs     # 生成 graph/graph.json、knowledge-map.html、map.md
node scripts/quiz.mjs --subject math --count 5          # 抽题
node scripts/quiz.mjs --interactive --node math/analysis/real-numbers
node scripts/progress.mjs show   # 学习进度
node scripts/progress.mjs mark math/analysis/real-numbers mastered
node scripts/quiz.mjs --no-answer --count 5 --subject physics  # 只出题、不给答案
```

### Web 学习站（Ubuntu Server）

本地单机站点：登录、知识导航、每日推荐、练习、薄弱点、大模型 API 配置。详见 [web/README.md](web/README.md)。

```bash
node scripts/build-graph.mjs
cd web && cp .env.example .env && npm install && npm start
# 默认 http://0.0.0.0:3780
```

总目录见根目录的 `目录.md`（按学科/课程/学习顺序列出全部 821 个节点，本科与研究生课程分节展示），开头附有**课程依赖关系**（每学科 Mermaid 先修图 + 先修表 + 按依赖层级的建议修读顺序）；课程先修数据也可在 `graph/course-dependencies.json` 中查看，源定义在 `scripts/catalog.mjs` 的 `COURSE_PREREQUISITES`（研究生课程定义在 `scripts/graduate-catalog.mjs`）。
用浏览器打开 `graph/knowledge-map.html` 查看跨课程知识图谱（离线可用，无需服务器）。
在全部节点就绪后，`progress.mjs next` 会按前置关系推荐下一步可学节点。

## 目录

| 路径 | 说明 |
| --- | --- |
| `knowledge/<subject>/<course-slug>/<node-slug>.md` | 知识节点（唯一人工源） |
| `exercises/<subject>/<course-slug>.json` | 习题库，按节点关联 |
| `graph/` | 图谱自动生成产物（勿手改） |
| `scripts/` | Node.js 工具，零第三方依赖 |
| `progress/` | CLI 学习进度与答题记录 |
| `web/` | 学习站（Express + SQLite，Ubuntu Server） |
| `templates/` | 节点与习题模板 |

## 课程清单

| 学科 | 课程（slug） |
| --- | --- |
| 数学（26 门） | 数学分析 analysis、高等代数 algebra、抽象代数 abstract-algebra、复变函数 complex-analysis、概率论与数理统计 probability、实变函数 real-analysis、解析几何 analytic-geometry、常微分方程 ode、偏微分方程 pde、微分几何 differential-geometry、拓扑学 topology、泛函分析 functional-analysis、数值分析 numerical-analysis、数学建模 mathematical-modeling、运筹学与最优化 operations-research、初等数论 number-theory、组合数学 combinatorics、图论 graph-theory、数理逻辑 mathematical-logic、随机过程 stochastic-processes、多元统计分析 multivariate-statistics、时间序列分析 time-series、微分流形 manifolds、代数拓扑 algebraic-topology、调和分析 harmonic-analysis、动力系统 dynamical-systems |
| 物理（20 门） | 力学 mechanics、热学 thermology、电磁学 electromagnetism、光学 optics、理论力学 theoretical-mechanics、电动力学 electrodynamics、量子力学 quantum-mechanics、统计力学 statistical-mechanics、原子物理学 atomic-physics、数学物理方法 mathematical-physics-methods、固体物理 solid-state-physics、计算物理 computational-physics、物理实验 physics-experiment、近代物理实验 modern-physics-experiment、天体物理 astrophysics、广义相对论 general-relativity、粒子物理与核物理 particle-nuclear-physics、量子信息与量子计算 quantum-information、等离子体物理 plasma-physics、半导体物理 semiconductor-physics |
| 化学（15 门） | 无机化学 inorganic、有机化学 organic、分析化学 analytical、物理化学 physical-chem、普通化学 general-chemistry、结构化学 structural-chemistry、仪器分析 instrumental-analysis、高分子化学 polymer-chemistry、高分子物理 polymer-physics、生物化学 biochemistry、化工基础 chemical-engineering-basics、计算化学 computational-chemistry、材料化学 materials-chemistry、环境化学 environmental-chemistry、化学实验 chemical-experiments |
| 计算机（14 门） | 计算机组成原理 computer-organization、数据结构与算法 data-structures、计算机网络 networks、操作系统 operating-systems、离散数学 discrete-math、算法设计与分析 algorithm-design、数字逻辑 digital-logic、数据库系统 database-systems、编译原理 compilers、软件工程 software-engineering、计算机图形学 computer-graphics、人工智能导论 artificial-intelligence、机器学习 machine-learning、计算理论 theory-of-computation |
| 电子电气（9 门） | 电路分析 circuit-analysis、模拟电子技术 analog-electronics、数字电子技术 digital-electronics、信号与系统 signals-systems、自动控制原理 control-theory、电磁场与电磁波 electromagnetic-fields、通信原理 communication-principles、电力电子技术 power-electronics、电机学 electric-machinery |
| 机械与能源（6 门） | 工程力学 engineering-mechanics、流体力学 fluid-mechanics、工程热力学 engineering-thermodynamics、传热学 heat-transfer、机械原理 theory-of-machines、机械设计基础 machine-design |
| 编程语言（5 门） | C 语言程序设计 c-programming、C++ 程序设计 cpp-programming、Python 程序设计 python-programming、Java 程序设计 java-programming、编程语言原理 programming-language-principles |
| 医学（15 门） | 系统解剖学 anatomy、组织学与胚胎学 histology-embryology、生理学 physiology、医学免疫学 medical-immunology、医学微生物学 medical-microbiology、病理学 pathology、病理生理学 pathophysiology、药理学 pharmacology、诊断学 diagnostics、医学影像学 medical-imaging、内科学 internal-medicine、外科学 surgery、妇产科学 obstetrics-gynecology、儿科学 pediatrics、神经病学 neurology |

### 研究生课程（26 门）

| 学科 | 课程（slug） |
| --- | --- |
| 数学（7 门） | 交换代数 commutative-algebra、代数几何 algebraic-geometry、黎曼几何 riemannian-geometry、李群与李代数 lie-groups、随机分析 stochastic-calculus、代数数论 algebraic-number-theory、偏微分方程 II advanced-pde |
| 物理（7 门） | 高等量子力学 advanced-quantum-mechanics、量子场论 quantum-field-theory、高等统计物理 advanced-statistical-mechanics、凝聚态理论 condensed-matter-theory、宇宙学 cosmology、量子光学 quantum-optics、粒子物理 particle-physics |
| 化学（6 门） | 高等有机化学 advanced-organic-chemistry、高等无机化学 advanced-inorganic-chemistry、高等分析化学 advanced-analytical-chemistry、量子化学 quantum-chemistry、化学生物学 chemical-biology、催化化学 catalysis |
| 计算机（6 门） | 高级算法 advanced-algorithms、计算复杂性 computational-complexity、分布式系统 distributed-systems、数据库系统实现 database-system-implementation、机器学习理论 machine-learning-theory、密码学 cryptography |

## 写作与出题规范

见 [AGENTS.md](AGENTS.md)。要点：

- 节点 frontmatter 的 `id` 必须与路径一致；`prerequisites` 只能引用已存在的节点。
- 正文含：定位、知识清单、核心内容、关键推导与直觉、常见误区、自查问题。
- 每个节点 2~5 道习题（mcq/short/calc/proof/concept），答案和解析写完整。
- 骨架节点带 `status: stub`，写完正文后删除该行，validate 即视为已完成。
- 新增节点后依次运行 `validate.mjs` 与 `build-graph.mjs`。
