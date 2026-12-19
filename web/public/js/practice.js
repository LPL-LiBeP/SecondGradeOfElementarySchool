// 练习页：抽题、作答与判分
(function () {
  'use strict';

  const form = document.getElementById('quiz-filters');
  const area = document.getElementById('quiz-area');
  const msg = document.getElementById('quiz-msg');
  const stat = document.getElementById('quiz-stat');
  if (!form || !area) return;

  const TYPE_LABEL = {
    mcq: '单选',
    short: '简答',
    calc: '计算',
    proof: '证明',
    concept: '概念辨析',
  };

  const DIFF_LABEL = ['入门', '基础', '进阶', '较难', '挑战'];

  // 节点输入框既接受完整 id，也接受「标题」（由 datalist 联想而来）
  let NODE_MAP = {};
  try {
    const mapEl = document.getElementById('node-map');
    if (mapEl) NODE_MAP = JSON.parse(mapEl.textContent) || {};
  } catch (e) {
    NODE_MAP = {};
  }

  const againBtn = document.getElementById('quiz-again');
  const answered = new Set();
  let items = [];
  let matchedTotal = 0;

  function updateStat() {
    if (!stat) return;
    stat.hidden = false;
    stat.textContent =
      '本次 ' + items.length + ' 题 · 题库匹配 ' + matchedTotal + ' 题 · 已作答 ' + answered.size + '/' + items.length;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function mathText(tag, cls, text) {
    const node = el(tag, cls);
    if (window.MathRender) window.MathRender.setText(node, text);
    else node.textContent = text == null ? '' : String(text);
    return node;
  }

  function splitOption(opt) {
    const raw = String(opt == null ? '' : opt).trim();
    const m = raw.match(/^([A-Da-d])\s*[.、．:：)）]\s*(.*)$/);
    if (m) return { letter: m[1].toUpperCase(), body: m[2] || raw };
    return { letter: '', body: raw };
  }

  function difficultyStars(d) {
    const n = Math.max(1, Math.min(5, Number(d) || 1));
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    msg.textContent = '抽题中…';
    area.hidden = true;
    area.innerHTML = '';
    if (stat) stat.hidden = true;

    const params = new URLSearchParams();
    const subject = document.getElementById('f-subject').value;
    let node = document.getElementById('f-node').value.trim();
    if (node && NODE_MAP[node]) node = NODE_MAP[node];
    const type = document.getElementById('f-type').value;
    const count = document.getElementById('f-count').value || '5';
    if (subject) params.set('subject', subject);
    if (node) params.set('node', node);
    if (type) params.set('type', type);
    params.set('count', count);

    try {
      const res = await fetch('/api/quiz?' + params.toString(), {
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '抽题失败');
      items = data.items || [];
      matchedTotal = Number(data.totalMatched) || 0;
      if (!items.length) {
        msg.textContent = '没有符合条件的习题（匹配池 ' + data.totalMatched + '）。';
        if (againBtn) againBtn.hidden = true;
        return;
      }
      msg.textContent = '';
      renderQuiz(items);
      area.hidden = false;
      updateStat();
      if (againBtn) againBtn.hidden = false;
      area.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      msg.textContent = e.message || String(e);
    }
  });

  function renderQuiz(list) {
    area.innerHTML = '';
    answered.clear();
    list.forEach((ex, idx) => area.appendChild(buildCard(ex, idx)));
  }

  function buildCard(ex, idx) {
    const card = el('div', 'quiz-card');
    card.dataset.id = ex.id;

    const head = el('div', 'q-head');
    head.appendChild(el('span', 'q-index', String(idx + 1)));
    const meta = el('div', 'q-meta');
    meta.appendChild(el('span', 'q-type', TYPE_LABEL[ex.type] || ex.type));
    const diff = Number(ex.difficulty) || 1;
    const stars = el('span', 'q-diff', difficultyStars(diff));
    stars.title = '难度 ' + diff + '/5（' + (DIFF_LABEL[diff - 1] || '') + '）';
    meta.appendChild(stars);
    meta.appendChild(el('span', 'q-node', ex.nodeTitle || ex.node || ''));
    head.appendChild(meta);
    card.appendChild(head);

    card.appendChild(mathText('div', 'q-text', ex.question));

    if (ex.hint) {
      const det = el('details', 'q-hint');
      det.appendChild(el('summary', null, '查看提示'));
      const body = el('div', 'q-hint-body');
      if (window.MathRender) window.MathRender.setText(body, ex.hint);
      else body.textContent = ex.hint;
      det.appendChild(body);
      card.appendChild(det);
    }

    const actions = el('div', 'quiz-actions');

    if (ex.type === 'mcq' && Array.isArray(ex.options) && ex.options.length) {
      const opts = el('div', 'quiz-options');
      ex.options.forEach((opt) => {
        const { letter, body } = splitOption(opt);
        const label = el('label', 'quiz-option');
        const input = el('input');
        input.type = 'radio';
        input.name = 'ans-' + idx;
        input.value = letter || String(opt).trim().charAt(0).toUpperCase();
        label.appendChild(input);
        label.appendChild(el('span', 'opt-badge', input.value));
        const text = el('span', 'opt-text');
        if (window.MathRender) window.MathRender.setText(text, body);
        else text.textContent = body;
        label.appendChild(text);
        opts.appendChild(label);
      });
      card.appendChild(opts);

      const btn = el('button', 'btn btn-primary submit-mcq', '提交答案');
      btn.type = 'button';
      btn.dataset.idx = String(idx);
      actions.appendChild(btn);
    } else {
      const hintText = ex.type === 'proof' ? '写完后对照解析自评' : '作答后对照标准答案自评';
      const okBtn = el('button', 'btn btn-primary submit-self', '我答对了');
      okBtn.type = 'button';
      okBtn.dataset.idx = String(idx);
      okBtn.dataset.correct = '1';
      const badBtn = el('button', 'btn submit-self', '我没答对');
      badBtn.type = 'button';
      badBtn.dataset.idx = String(idx);
      badBtn.dataset.correct = '0';
      actions.appendChild(okBtn);
      actions.appendChild(badBtn);
      actions.appendChild(el('span', 'q-selfhint', hintText));
    }

    card.appendChild(actions);
    const result = el('div', 'quiz-result');
    result.hidden = true;
    card.appendChild(result);
    return card;
  }

  area.addEventListener('click', async (ev) => {
    const mcqBtn = ev.target.closest('.submit-mcq');
    const selfBtn = ev.target.closest('.submit-self');
    if (!mcqBtn && !selfBtn) return;

    const idx = Number((mcqBtn || selfBtn).dataset.idx);
    const ex = items[idx];
    if (!ex) return;
    const card = area.children[idx];
    const resultEl = card.querySelector('.quiz-result');

    const payload = { exerciseId: ex.id };
    if (mcqBtn) {
      const checked = card.querySelector('input[type="radio"]:checked');
      if (!checked) {
        resultEl.hidden = false;
        resultEl.className = 'quiz-result quiz-warn';
        resultEl.textContent = '请先选择一个选项';
        return;
      }
      payload.answer = checked.value;
      card.querySelectorAll('.quiz-option').forEach((lb) => {
        const input = lb.querySelector('input');
        if (input.checked) lb.classList.add('is-picked');
      });
    } else {
      payload.correct = selfBtn.dataset.correct === '1';
    }

    try {
      const res = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '提交失败');

      card.classList.add(data.correct ? 'is-correct' : 'is-wrong');
      card.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
      answered.add(idx);
      updateStat();

      resultEl.hidden = false;
      resultEl.className = 'quiz-result ' + (data.correct ? 'quiz-ok' : 'quiz-bad');
      resultEl.innerHTML = '';

      const verdict = el('p', 'quiz-verdict');
      verdict.appendChild(el('span', 'verdict-icon', data.correct ? '✓' : '✗'));
      verdict.appendChild(el('span', null, data.correct ? '回答正确' : '回答错误'));
      resultEl.appendChild(verdict);

      if (data.answer != null && String(data.answer) !== '') {
        const ansRow = el('p', 'quiz-answer');
        ansRow.appendChild(el('span', 'answer-label', '标准答案'));
        const ansBody = el('span', 'answer-body');
        if (window.MathRender) window.MathRender.setText(ansBody, String(data.answer));
        else ansBody.textContent = String(data.answer);
        ansRow.appendChild(ansBody);
        resultEl.appendChild(ansRow);
      }

      if (data.explanation) {
        const wrap = el('div', 'quiz-explain');
        wrap.appendChild(el('p', 'explain-label', '解析'));
        const body = el('div', 'explain-body');
        if (window.MathRender) window.MathRender.setText(body, data.explanation);
        else body.textContent = data.explanation;
        wrap.appendChild(body);
        resultEl.appendChild(wrap);
      }
    } catch (e) {
      resultEl.hidden = false;
      resultEl.className = 'quiz-result quiz-warn';
      resultEl.textContent = e.message || String(e);
    }
  });

  // 「换一批」重抽
  if (againBtn) {
    againBtn.addEventListener('click', () => form.requestSubmit());
  }

  // 进入页面即抽一组题（带预设节点时也走同一路径）
  form.requestSubmit();
})();
