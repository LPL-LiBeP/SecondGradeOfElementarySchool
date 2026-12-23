# AGENTS.md —— 本科知识汇总项目工作规范

本目录是"本科 + 研究生知识体系图谱 + 针对性习题"项目。任何代理（人）在本目录工作时必须遵守本规范。

## 1. 目标

1. 汇总本科与研究生阶段数学、物理、化学、计算机、电子电气、机械与能源、编程语言、医学主干课程知识，写成**自包含、准确、成体系**的知识节点笔记。
2. 通过节点间的 `prerequisites` / `related` 关系构建**跨课程知识图谱**（自动生成，不手改）。
3. 针对知识点/薄弱点产出**习题**（选择、简答、计算、证明），并配有答案与解析。
4. 提供检索、抽题练习、学习进度追踪的本地工具。

## 2. 目录结构

```
knowledge/<subject>/<course-slug>/<node-slug>.md   知识节点（唯一人工源）
exercises/<subject>/<course-slug>.json             习题库（按节点关联）
graph/                                             自动生成的图谱产物（勿手改）
  graph.json  knowledge-map.html  map.md
scripts/                                            Node.js 工具（零第三方依赖）
  validate.mjs  build-graph.mjs  quiz.mjs  progress.mjs
progress/                                           学习进度数据与说明
templates/                                          节点 / 习题模板
```

- `subject` 取值：`math`（数学）、`physics`（物理）、`chemistry`（化学）、`cs`（计算机）、`ee`（电子电气）、`mech`（机械与能源）、`lang`（编程语言）、`med`（医学）。
- `course-slug` 与 `node-slug` 只用小写英文字母、数字、连字符 `-`。
- 节点 `id` = `<subject>/<course-slug>/<node-slug>`（不含 `knowledge/` 前缀，不含 `.md`）。
- 研究生课程与本科课程使用同一套目录/节点/习题格式；在 `scripts/graduate-catalog.mjs` 注册（`level: 'graduate'`），节点规划在 `scripts/graduate-curriculum.mjs`，均经 `catalog.mjs` / `curriculum.mjs` 合并。

## 3. 知识节点格式

文件：`knowledge/<subject>/<course-slug>/<node-slug>.md`，UTF-8，开头必须有 YAML frontmatter：

```yaml
---
id: math/analysis/limits
title: 数列与函数极限
subject: math
course: 数学分析
courseSlug: analysis
order: 2
difficulty: 2            # 1 入门 ~ 5 很难
prerequisites: [math/analysis/real-numbers]
related: [math/analysis/continuity]
tags: [极限, ε-δ, 连续]
---
```

字段说明：

- `id` 必须与所在路径严格一致；`subject`/`courseSlug` 同理。
- `title`、`course` 用中文；`courseSlug` 用英文 slug。
- `order` 为该节点在本课程内的建议学习顺序，整数，从 1 递增。
- `prerequisites`：**必须先掌握**的节点 id（有向边 前置→本节点）。可跨学科，但只能引用已存在的节点 id；尚未建好的前置先不要写，用 `related` 记录意向。
- `related`：相关但非必需的节点 id。
- `tags`：中文/英文关键词，2~8 个。

正文固定结构（标题层级可保留，但小节名保持一致）：

```markdown
# <title>

## 定位
一两句话说明这是课程中什么位置、解决什么问题、与前后知识的关系。

## 知识清单
用列表/表格列出本章的全部核心知识点（覆盖完整，不遗漏）。

## 核心内容
这是主体：概念定义、定理、公式、条件、结论。要求准确、有推导要点；公式用 LaTeX（行内 $...$，独立 $$...$$ 或 ```math 代码块）。
分小节（###）组织，每小节对应知识清单中的一块。

## 关键推导与直觉
挑选 1~3 个最重要、最易忘的结果给出推导思路/几何直觉/物理图像。

## 常见误区
3~5 条，写成"误区 → 正解"。

## 自查问题
3~5 个自问自答式的问题（不含答案，答案指向对应习题即可）。
```

写作要求：

- 面向个人复习与自学，**讲清楚"为什么"**，不是只罗列结论。
- 公式必须合法 LaTeX；引用定理写清适用条件（如"连续/可导/收敛"等前提）。
- 规模：每个节点正文约 1200~3500 汉字，宁可精炼但完整。
- 严禁编造不存在的人名/定理名/数值。不确定的内容宁可不写。
- 中英术语首次出现可括注原文。

## 4. 习题库格式

文件：`exercises/<subject>/<course-slug>.json`，UTF-8，JSON 数组：

```json
[
  {
    "id": "math/analysis/limits#1",
    "node": "math/analysis/limits",
    "difficulty": 2,
    "type": "mcq",
    "question": "题干（LaTeX 可用 $...$）",
    "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
    "answer": "B",
    "hint": "可选提示",
    "explanation": "解析：为什么选 B，其他选项错在哪"
  }
]
```

- `id` 唯一，建议 `<nodeId>#<序号>`。
- `node` 必须是已存在的知识节点 id；`type` ∈ `mcq`（单选）、`short`（简答）、`calc`（计算）、`proof`（证明）、`concept`（概念辨析）。
- `mcq` 必须有 4 个选项且 `answer` 为字母；非选择题 `options` 为空数组，`answer` 用简短文字/表达式，`explanation` 写完整解析。
- 每个节点至少 2 题（建议 3~5 题，覆盖不同 difficulty 1~5）。优先出**能考到概念本质和易错点**的题，避免纯记忆。
- 习题要"针对问题"：围绕常见误区与核心定理的适用条件设计。

## 5. 工具与流程

- 改/增节点后运行：`node scripts/validate.mjs`（校验 frontmatter、id、链接、习题关联）。
- 生成图谱与大纲：`node scripts/build-graph.mjs` → 更新 `graph/graph.json`、`graph/knowledge-map.html`、`graph/map.md`。
- 抽题练习：`node scripts/quiz.mjs --subject math --count 5`（交互模式用 `--interactive`）。
- 进度记录：`node scripts/progress.mjs`（见脚本 help）。
- `graph/` 下的产物全部由脚本生成，不要手改；不要提交手写 HTML 覆盖。

## 6. 语言

按 `~/.dsh/AGENTS.md`：内部推理与面向用户输出均为中文；专有名词、代码标识符、文件原文保留原样。笔记正文用中文，数学符号/LaTeX 不受限。
