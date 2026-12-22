// 课程图谱：先修依赖连线、筛选、高亮与详情面板
(function () {
  'use strict';

  const dataEl = document.getElementById('course-graph-data');
  const canvas = document.getElementById('course-graph-canvas');
  const svg = document.getElementById('course-edges');
  if (!dataEl || !canvas || !svg) return;

  let graph;
  try {
    graph = JSON.parse(dataEl.textContent);
  } catch (err) {
    return;
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const byId = new Map(graph.courses.map((c) => [c.id, c]));
  const prereqMap = new Map(graph.courses.map((c) => [c.id, c.prereqs || []]));
  const depMap = new Map(graph.courses.map((c) => [c.id, c.dependents || []]));

  const cards = new Map();
  document.querySelectorAll('.course-node').forEach((el) => cards.set(el.dataset.id, el));

  const columns = Array.from(document.querySelectorAll('.course-column'));
  const detailBody = document.getElementById('course-detail-body');
  const detailClose = document.getElementById('course-detail-close');
  const countEl = document.getElementById('course-count');
  const chips = Array.from(document.querySelectorAll('#course-chips .chip'));
  const stageSel = document.getElementById('course-stage');
  const searchInput = document.getElementById('course-search');
  const initialDetailHtml = detailBody ? detailBody.innerHTML : '';
  const scrollEl = document.getElementById('course-graph-scroll');

  const state = {
    subject: '',
    stage: '',
    keyword: '',
    selectedId: '',
    hoverId: '',
    primary: new Set(),
    shown: new Set(),
  };

  let edgeGroups = [];
  let rafPending = false;
  let resizeTimer = 0;

  function closure(startId, map) {
    const out = new Set();
    const stack = (map.get(startId) || []).slice();
    while (stack.length) {
      const id = stack.pop();
      if (out.has(id)) continue;
      out.add(id);
      for (const p of map.get(id) || []) {
        if (!out.has(p)) stack.push(p);
      }
    }
    return out;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function normalize(s) {
    return String(s || '').toLowerCase();
  }

  function matchesBase(c, kw) {
    if (state.subject && c.subject !== state.subject) return false;
    if (state.stage && c.stage !== state.stage) return false;
    if (kw) {
      const hay = [c.name, c.id, c.subjectName].map(normalize).join(' ');
      if (!hay.includes(kw)) return false;
    }
    return true;
  }

  function scheduleApply() {
    if (rafPending) return;
    rafPending = true;
    setTimeout(() => {
      rafPending = false;
      applyFilter();
    }, 0);
  }

  function applyFilter() {
    const kw = normalize(state.keyword).trim();
    const primary = new Set();
    for (const c of graph.courses) {
      if (matchesBase(c, kw)) primary.add(c.id);
    }
    const shown = new Set(primary);
    // 主匹配课程的传递先修作为「上下文」节点保留在图中
    for (const id of Array.from(primary)) {
      for (const p of closure(id, prereqMap)) {
        if (byId.has(p)) shown.add(p);
      }
    }
    state.primary = primary;
    state.shown = shown;

    for (const [id, el] of cards) {
      const isShown = shown.has(id);
      el.classList.toggle('is-hidden', !isShown);
      el.classList.toggle('is-context', isShown && !primary.has(id));
    }

    for (const col of columns) {
      const vis = Array.from(col.querySelectorAll('.course-node')).filter((el) => !el.classList.contains('is-hidden')).length;
      col.classList.toggle('is-hidden', vis === 0);
      const count = col.querySelector('.col-count');
      if (count) count.textContent = vis + ' 门';
    }

    const contextCount = Array.from(shown).filter((id) => !primary.has(id)).length;
    const visibleEdges = graph.edges.filter((e) => shown.has(e.source) && shown.has(e.target)).length;
    if (countEl) {
      countEl.textContent = `显示 ${primary.size} 门课程` +
        (contextCount ? `（另含 ${contextCount} 门先修上下文` + `${state.subject ? '，含跨学科先修' : ''}）` : '') +
        ` · 可见先修关系 ${visibleEdges} 条`;
    }

    if (state.selectedId && !shown.has(state.selectedId)) clearSelection(true);
    if (state.hoverId && !shown.has(state.hoverId)) state.hoverId = '';
    updateHighlight();
    requestAnimationFrame(drawEdges);
  }

  function drawEdges() {
    const cr = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(cr.width));
    const h = Math.max(1, Math.round(cr.height));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);

    while (svg.firstChild) svg.removeChild(svg.firstChild);
    edgeGroups = [];
    const frag = document.createDocumentFragment();

    for (const e of graph.edges) {
      if (!state.shown.has(e.source) || !state.shown.has(e.target)) continue;
      const sEl = cards.get(e.source);
      const tEl = cards.get(e.target);
      if (!sEl || !tEl) continue;
      if (sEl.classList.contains('is-hidden') || tEl.classList.contains('is-hidden')) continue;

      const sr = sEl.getBoundingClientRect();
      const tr = tEl.getBoundingClientRect();
      const x1 = sr.right - cr.left;
      const y1 = sr.top + sr.height / 2 - cr.top;
      const endX = tr.left - cr.left - 2;
      const y2 = tr.top + tr.height / 2 - cr.top;
      const dx = Math.max(26, (endX - x1) * 0.42);

      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'course-edge-group' + (e.cross ? ' is-cross' : ''));
      g.dataset.source = e.source;
      g.dataset.target = e.target;

      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('class', 'course-edge');
      path.setAttribute('d',
        `M ${x1.toFixed(1)} ${y1.toFixed(1)} ` +
        `C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(endX - dx).toFixed(1)} ${y2.toFixed(1)}, ${endX.toFixed(1)} ${y2.toFixed(1)}`);

      const arrow = document.createElementNS(SVG_NS, 'path');
      arrow.setAttribute('class', 'course-edge-arrow');
      arrow.setAttribute('d',
        `M ${(endX + 5).toFixed(1)} ${y2.toFixed(1)} ` +
        `L ${(endX - 3).toFixed(1)} ${(y2 - 4).toFixed(1)} ` +
        `L ${(endX - 3).toFixed(1)} ${(y2 + 4).toFixed(1)} Z`);

      g.appendChild(path);
      g.appendChild(arrow);
      frag.appendChild(g);
      edgeGroups.push({ g, e });
    }
    svg.appendChild(frag);
    updateHighlight();
  }

  function updateHighlight() {
    const active = state.hoverId || state.selectedId;
    const ancestors = active ? closure(active, prereqMap) : new Set();
    const descendants = active ? closure(active, depMap) : new Set();

    for (const [id, el] of cards) {
      el.classList.remove('is-upstream', 'is-downstream', 'is-dim', 'is-selected');
      if (state.selectedId === id) el.classList.add('is-selected');
      if (!active || id === active) continue;
      if (ancestors.has(id)) el.classList.add('is-upstream');
      else if (descendants.has(id)) el.classList.add('is-downstream');
      else el.classList.add('is-dim');
    }

    for (const { g, e } of edgeGroups) {
      g.classList.remove('is-active', 'is-related', 'is-dim');
      if (!active) continue;
      if (e.source === active || e.target === active) {
        g.classList.add('is-active');
      } else if (
        (ancestors.has(e.source) && ancestors.has(e.target)) ||
        (descendants.has(e.source) && descendants.has(e.target))
      ) {
        g.classList.add('is-related');
      } else {
        g.classList.add('is-dim');
      }
    }
  }

  function chipList(ids) {
    if (!ids.length) return '';
    return '<div class="dep-list">' + ids.map((id) => {
      const c = byId.get(id);
      if (!c) return '';
      return '<button type="button" class="dep-chip" data-dep-id="' + esc(id) + '" title="' +
        esc(c.subjectName) + ' · ' + esc(c.stageLabel) + ' · L' + c.level + '">' +
        '<span class="dot" style="background:' + esc(c.color) + '"></span>' +
        esc(c.name) + '<span class="dep-chip-lv">L' + c.level + '</span></button>';
    }).join('') + '</div>';
  }

  function renderPlaceholder() {
    if (!detailBody) return;
    detailBody.innerHTML = initialDetailHtml;
  }

  function renderDetail(id) {
    const c = byId.get(id);
    if (!detailBody) return;
    if (!c) {
      renderPlaceholder();
      return;
    }
    const ancestors = Array.from(closure(id, prereqMap))
      .map((x) => byId.get(x))
      .filter(Boolean)
      .sort((a, b) => (a.level - b.level) || a.name.localeCompare(b.name, 'zh-CN'));
    const nodes = c.nodes || [];
    const nodesHtml = nodes.map((n) => (
      '<li><a href="/node/' + encodeURI(n.id) + '">' +
      '<span class="node-list-title">' + esc(n.title) + '</span>' +
      '<span class="meta">' + n.exerciseCount + ' 题' + (n.stub ? ' · 骨架' : '') + '</span></a></li>'
    )).join('');

    detailBody.innerHTML =
      '<div class="detail-head">' +
        '<span class="dot dot-lg" style="background:' + esc(c.color) + '"></span>' +
        '<div class="detail-title-wrap">' +
          '<h3>' + esc(c.name) + '</h3>' +
          '<p class="muted small">' + esc(c.subjectName) + ' · ' + esc(c.stageLabel) + ' · L' + c.level + '</p>' +
        '</div>' +
      '</div>' +
      '<p class="detail-id">' + esc(c.id) + '</p>' +
      '<div class="detail-facts">' +
        '<div class="fact"><strong>' + nodes.length + '</strong><span>知识节点</span></div>' +
        '<div class="fact"><strong>' + c.exerciseCount + '</strong><span>习题</span></div>' +
        '<div class="fact"><strong>' + c.prereqs.length + '</strong><span>直接先修</span></div>' +
        '<div class="fact"><strong>' + c.dependents.length + '</strong><span>后续课程</span></div>' +
      '</div>' +
      '<div class="btn-row">' +
        (c.firstNodeId
          ? '<a class="btn btn-primary btn-sm" href="/node/' + encodeURI(c.firstNodeId) + '">从第一个节点开始</a>'
          : '') +
        '<a class="btn btn-ghost btn-sm" href="/practice?subject=' + encodeURIComponent(c.subject) + '">练习本学科</a>' +
      '</div>' +
      '<div class="detail-group">' +
        '<div class="detail-group-head"><h4>直接先修</h4><span class="badge">' + c.prereqs.length + '</span></div>' +
        (c.prereqs.length ? chipList(c.prereqs) : '<p class="muted small">无先修要求，属于基础课程。</p>') +
      '</div>' +
      '<div class="detail-group">' +
        '<div class="detail-group-head"><h4>后续课程</h4><span class="badge">' + c.dependents.length + '</span></div>' +
        (c.dependents.length ? chipList(c.dependents) : '<p class="muted small">暂无后续课程引用它。</p>') +
      '</div>' +
      '<div class="detail-group">' +
        '<div class="detail-group-head"><h4>完整先修链</h4><span class="badge">' + ancestors.length + '</span></div>' +
        (ancestors.length ? chipList(ancestors.map((a) => a.id)) : '<p class="muted small">无需先修课程。</p>') +
      '</div>' +
      '<div class="detail-group">' +
        '<div class="detail-group-head"><h4>课程节点</h4><span class="badge">' + nodes.length + '</span></div>' +
        (nodesHtml ? '<ul class="detail-node-list">' + nodesHtml + '</ul>' : '<p class="muted small">暂无节点。</p>') +
      '</div>';
  }

  function syncUrl() {
    try {
      const url = new URL(window.location.href);
      if (state.selectedId) url.searchParams.set('course', state.selectedId);
      else url.searchParams.delete('course');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (err) {
      // 忽略地址栏同步失败（如 file:// 场景）
    }
  }

  function selectCourse(id, opts = {}) {
    if (!byId.has(id)) return;
    state.selectedId = id;
    if (detailClose) detailClose.classList.remove('is-hidden');
    renderDetail(id);
    updateHighlight();
    syncUrl();
    if (opts.scroll) {
      const el = cards.get(id);
      if (el && !el.classList.contains('is-hidden')) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }

  function clearSelection(silent) {
    state.selectedId = '';
    if (detailClose) detailClose.classList.add('is-hidden');
    renderPlaceholder();
    if (!silent) updateHighlight();
    syncUrl();
  }

  // 卡片交互
  for (const [id, el] of cards) {
    el.addEventListener('click', (e) => {
      // 有 JS 时单击是查看依赖；仍保留 href 供新标签页/禁用 JS 使用
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      selectCourse(id);
    });
    el.addEventListener('mouseenter', () => {
      state.hoverId = id;
      updateHighlight();
    });
    el.addEventListener('mouseleave', () => {
      if (state.hoverId === id) state.hoverId = '';
      updateHighlight();
    });
    el.addEventListener('focus', () => {
      state.hoverId = id;
      updateHighlight();
    });
    el.addEventListener('blur', () => {
      if (state.hoverId === id) state.hoverId = '';
      updateHighlight();
    });
  }

  // 详情面板内的先修/后续跳转
  if (detailBody) {
    detailBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dep-id]');
      if (!btn) return;
      const id = btn.dataset.depId;
      if (byId.has(id)) selectCourse(id, { scroll: true });
    });
  }
  if (detailClose) {
    detailClose.addEventListener('click', () => clearSelection(false));
  }

  // 筛选控件
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.toggle('is-active', c === chip));
      state.subject = chip.dataset.subject || '';
      scheduleApply();
    });
  });
  if (stageSel) {
    stageSel.addEventListener('change', () => {
      state.stage = stageSel.value;
      scheduleApply();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.keyword = searchInput.value;
      scheduleApply();
    });
  }

  // 键盘：Esc 关闭详情
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.selectedId) clearSelection(false);
  });

  // 重新计算连线
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => requestAnimationFrame(drawEdges), 120);
  });
  if (scrollEl) {
    scrollEl.addEventListener('scroll', () => {
      // 坐标相对画布，不需要重算；保留监听位以便未来扩展
    }, { passive: true });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(drawEdges)).catch(() => {});
  }
  window.addEventListener('load', () => requestAnimationFrame(drawEdges));

  applyFilter();

  // 支持 /courses?course=math/analysis 直接打开某课程详情
  try {
    const init = new URLSearchParams(window.location.search).get('course');
    if (init && byId.has(init)) selectCourse(init, { scroll: true });
  } catch (err) {
    // 忽略
  }
})();
