// 节点页：学习进度切换 + 本页目录
(function () {
  'use strict';

  const box = document.getElementById('progress-actions');
  const msg = document.getElementById('progress-msg');
  const label = document.getElementById('status-label');
  const pill = document.getElementById('status-pill');
  const labels = { todo: '未开始', learning: '学习中', mastered: '已掌握' };

  if (box) {
    box.addEventListener('click', async (ev) => {
      const btn = ev.target.closest('[data-status]');
      if (!btn) return;
      const status = btn.getAttribute('data-status');
      const nodeId = box.getAttribute('data-node-id');
      msg.hidden = false;
      msg.textContent = '保存中…';
      try {
        const res = await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ nodeId, status }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || '保存失败');
        if (label) label.textContent = labels[status] || status;
        if (pill) {
          pill.className = 'status-pill status-' + status;
        }
        msg.textContent = '已更新为「' + (labels[status] || status) + '」';
      } catch (e) {
        msg.textContent = e.message || String(e);
      }
    });
  }

  buildToc();

  function buildToc() {
    const body = document.querySelector('.node-body');
    const panel = document.getElementById('toc-panel');
    const list = document.getElementById('toc-list');
    if (!body || !panel || !list) return;

    const heads = Array.from(body.querySelectorAll('h2, h3'));
    if (heads.length < 2) return;

    heads.forEach((h, i) => {
      if (!h.id) h.id = 'sec-' + (i + 1);
      const li = document.createElement('li');
      li.className = 'toc-item toc-' + h.tagName.toLowerCase();
      const a = document.createElement('a');
      a.href = '#' + h.id;
      // 标题里可能含 KaTeX：MathML 副本用 clip 隐藏但仍算作文本，
      // 直接取 textContent 会出现「ε\varepsilonε」这种重复，故克隆后剔除。
      const clone = h.cloneNode(true);
      clone.querySelectorAll('.katex-mathml, annotation').forEach((n) => n.remove());
      a.textContent = clone.textContent.replace(/\s+/g, ' ').trim();
      li.appendChild(a);
      list.appendChild(li);
    });
    panel.hidden = false;

    // 滚动高亮：用 IntersectionObserver 找到当前可见小节
    const links = new Map();
    list.querySelectorAll('a').forEach((a) => links.set(a.getAttribute('href').slice(1), a));

    let active = null;
    function highlight(id) {
      if (active === id) return;
      active = id;
      list.querySelectorAll('a').forEach((a) => a.classList.remove('is-active'));
      const a = links.get(id);
      if (a) {
        a.classList.add('is-active');
        const r = a.getBoundingClientRect();
        const pr = list.parentElement.getBoundingClientRect();
        if (r.top < pr.top || r.bottom > pr.bottom) a.scrollIntoView({ block: 'nearest' });
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top);
        if (visible.length) highlight(visible[0].target.id);
      },
      { rootMargin: '-72px 0px -70% 0px', threshold: [0, 1] }
    );

    // 标题滚出顶部时仍能命中：监听 scroll 做一次最近判定
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          let current = null;
          for (const h of heads) {
            if (h.getBoundingClientRect().top <= 96) current = h.id;
            else break;
          }
          highlight(current || (heads[0] && heads[0].id));
        });
      },
      { passive: true }
    );

    heads.forEach((h) => observer.observe(h));
    highlight(heads[0].id);
  }
})();
