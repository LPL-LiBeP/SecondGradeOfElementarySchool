// 练习页：抽题与提交
(function () {
  const form = document.getElementById('quiz-filters');
  const area = document.getElementById('quiz-area');
  const msg = document.getElementById('quiz-msg');
  if (!form || !area) return;

  let items = [];

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    msg.textContent = '抽题中…';
    area.hidden = true;
    area.innerHTML = '';
    const params = new URLSearchParams();
    const subject = document.getElementById('f-subject').value;
    const node = document.getElementById('f-node').value.trim();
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
      if (!items.length) {
        msg.textContent = '没有符合条件的习题（匹配池 ' + data.totalMatched + '）。';
        return;
      }
      msg.textContent = '共抽出 ' + items.length + ' 题（匹配池 ' + data.totalMatched + '）。';
      renderQuiz(items);
      area.hidden = false;
    } catch (e) {
      msg.textContent = e.message || String(e);
    }
  });

  function renderQuiz(list) {
    area.innerHTML = '';
    list.forEach((ex, idx) => {
      const card = document.createElement('div');
      card.className = 'quiz-card';
      card.dataset.id = ex.id;
      let body =
        '<div class="q-meta">第 ' +
        (idx + 1) +
        ' 题 · ' +
        ex.type +
        ' · 难度 ' +
        ex.difficulty +
        ' · ' +
        (ex.nodeTitle || ex.node) +
        '</div>';
      body += '<div class="q-text">' + escapeHtml(ex.question) + '</div>';
      if (ex.type === 'mcq' && ex.options && ex.options.length) {
        body += '<div class="quiz-options">';
        ex.options.forEach((opt) => {
          const letter = String(opt).trim().charAt(0).toUpperCase();
          body +=
            '<label><input type="radio" name="ans-' +
            idx +
            '" value="' +
            letter +
            '"> <span>' +
            escapeHtml(opt) +
            '</span></label>';
        });
        body += '</div>';
        body += '<button type="button" class="btn btn-primary submit-mcq" data-idx="' + idx + '">提交</button>';
      } else {
        if (ex.hint) body += '<p class="muted">提示：' + escapeHtml(ex.hint) + '</p>';
        body +=
          '<div class="btn-row">' +
          '<button type="button" class="btn btn-primary submit-self" data-idx="' +
          idx +
          '" data-correct="1">自评正确</button>' +
          '<button type="button" class="btn submit-self" data-idx="' +
          idx +
          '" data-correct="0">自评错误</button>' +
          '</div>';
      }
      body += '<div class="quiz-result" hidden></div>';
      card.innerHTML = body;
      area.appendChild(card);
    });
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

    let payload = { exerciseId: ex.id };
    if (mcqBtn) {
      const checked = card.querySelector('input[type="radio"]:checked');
      if (!checked) {
        resultEl.hidden = false;
        resultEl.textContent = '请先选择选项';
        return;
      }
      payload.answer = checked.value;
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
      resultEl.hidden = false;
      resultEl.innerHTML =
        '<p class="' +
        (data.correct ? 'quiz-result-ok' : 'quiz-result-bad') +
        '">' +
        (data.correct ? '正确' : '错误') +
        ' · 标准答案：' +
        escapeHtml(String(data.answer)) +
        '</p>' +
        '<div class="quiz-explain">' +
        escapeHtml(data.explanation || '') +
        '</div>';
      card.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
    } catch (e) {
      resultEl.hidden = false;
      resultEl.textContent = e.message || String(e);
    }
  });

  // 若带预设节点，自动抽题
  if (document.getElementById('f-node').value.trim()) {
    form.requestSubmit();
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
