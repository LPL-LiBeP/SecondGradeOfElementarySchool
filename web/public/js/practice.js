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
  const PHOTO_TYPES = new Set(['short', 'calc', 'proof']);
  const MAX_PHOTOS = 3;
  const MAX_IMAGE_EDGE = 1600;
  const MAX_UPLOAD_BYTES = 1300000;
  const VERDICT_LABEL = {
    correct: { text: '正确', cls: 'ai-verdict-ok' },
    partial: { text: '部分正确', cls: 'ai-verdict-partial' },
    wrong: { text: '错误', cls: 'ai-verdict-bad' },
    unreadable: { text: '看不清', cls: 'ai-verdict-warn' },
  };
  const photoStates = new Map();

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

  function loadImageElement(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('无法读取这张图片，请换成 JPG、PNG 或 WebP 格式后重试。'));
      };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('图片压缩失败，请重试。'))),
        'image/jpeg',
        quality
      );
    });
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('读取压缩后的图片失败，请重试。'));
      reader.readAsDataURL(blob);
    });
  }

  // 手机照片往往有 5–10 MB，先在浏览器里缩小并转成 JPEG，再把 data URL 交给后端。
  async function compressPhoto(file) {
    if (!file || !String(file.type).startsWith('image/')) {
      throw new Error('请选择图片文件。');
    }
    if (file.size > 25 * 1024 * 1024) {
      throw new Error('单张照片超过 25 MB，请先裁剪或压缩后再上传。');
    }
    const img = await loadImageElement(file);
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) throw new Error('无法获取图片尺寸，请换一张照片。');
    const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    let blob = await canvasToBlob(canvas, 0.84);
    if (blob.size > MAX_UPLOAD_BYTES) blob = await canvasToBlob(canvas, 0.66);
    if (blob.size > MAX_UPLOAD_BYTES) {
      throw new Error('图片细节过多，压缩后仍超过 1.3 MB，请裁剪掉无关部分后重试。');
    }
    return blobToDataUrl(blob);
  }

  function setPhotoMsg(card, text, isError) {
    const p = card.querySelector('.photo-msg');
    if (!p) return;
    p.textContent = text || '';
    p.classList.toggle('is-error', Boolean(isError));
  }

  function clearPhotoOutput(card) {
    const out = card.querySelector('.ai-review-output');
    if (!out) return;
    out.hidden = true;
    out.innerHTML = '';
    out.className = 'ai-review-output';
  }

  function updatePhotoUI(card, idx) {
    const state = photoStates.get(idx);
    if (!state) return;
    const list = card.querySelector('.photo-list');
    if (list) {
      list.innerHTML = '';
      list.hidden = state.photos.length === 0;
      state.photos.forEach((photo, pi) => {
        const thumb = el('div', 'photo-thumb');
        const img = el('img');
        img.src = photo.dataUrl;
        img.alt = '作答照片 ' + (pi + 1);
        thumb.appendChild(img);
        const rm = el('button', 'photo-remove', '×');
        rm.type = 'button';
        rm.dataset.idx = String(idx);
        rm.dataset.photoIdx = String(pi);
        rm.title = '移除这张照片';
        rm.setAttribute('aria-label', '移除第 ' + (pi + 1) + ' 张照片');
        thumb.appendChild(rm);
        list.appendChild(thumb);
      });
    }
    const count = card.querySelector('.photo-count');
    if (count) count.textContent = '已选 ' + state.photos.length + '/' + MAX_PHOTOS;
    const btn = card.querySelector('.review-btn');
    if (btn) {
      btn.disabled = state.busy || state.reviewing || state.photos.length === 0;
      btn.textContent = state.reviewing ? 'AI 点评中…' : 'AI 点评';
    }
    const busy = state.busy || state.reviewing;
    card.querySelectorAll('.photo-input').forEach((input) => {
      input.disabled = busy || card.dataset.locked === '1';
    });
  }

  function buildPhotoReview(card, idx, ex) {
    const state = { photos: [], busy: false, reviewing: false };
    photoStates.set(idx, state);

    const box = el('div', 'ai-review-box');
    const top = el('div', 'ai-review-titlebar');
    top.appendChild(el('strong', null, '拍照 AI 点评'));
    top.appendChild(
      el('span', 'ai-review-note', '最多 3 张 · 照片会发送给你配置的 AI 服务商，不保存在本站')
    );
    box.appendChild(top);

    const tools = el('div', 'photo-tools');
    const shoot = el('label', 'btn btn-sm photo-pick');
    shoot.appendChild(el('span', null, '拍照'));
    const shootInput = el('input', 'photo-input');
    shootInput.type = 'file';
    shootInput.accept = 'image/*';
    shootInput.capture = 'environment';
    shootInput.dataset.idx = String(idx);
    shoot.appendChild(shootInput);
    tools.appendChild(shoot);

    const pick = el('label', 'btn btn-sm btn-ghost photo-pick');
    pick.appendChild(el('span', null, '从相册选'));
    const pickInput = el('input', 'photo-input');
    pickInput.type = 'file';
    pickInput.accept = 'image/*';
    pickInput.multiple = true;
    pickInput.dataset.idx = String(idx);
    pick.appendChild(pickInput);
    tools.appendChild(pick);
    tools.appendChild(el('span', 'photo-count', '已选 0/' + MAX_PHOTOS));
    box.appendChild(tools);

    const list = el('div', 'photo-list');
    list.hidden = true;
    box.appendChild(list);

    const msg = el('p', 'photo-msg');
    msg.setAttribute('role', 'status');
    box.appendChild(msg);

    const reviewTools = el('div', 'ai-review-tools');
    const reviewBtn = el('button', 'btn btn-sm btn-primary review-btn', 'AI 点评');
    reviewBtn.type = 'button';
    reviewBtn.dataset.idx = String(idx);
    reviewBtn.disabled = true;
    reviewTools.appendChild(reviewBtn);
    reviewTools.appendChild(
      el('span', 'q-selfhint', ex.type === 'proof' ? '证明题也可以先拍照，再让 AI 检查逻辑与条件。' : '先上传作答照片，再让 AI 识别并点评；也可继续自评。')
    );
    box.appendChild(reviewTools);

    const output = el('div', 'ai-review-output');
    output.hidden = true;
    box.appendChild(output);
    return box;
  }

  function appendAiSection(wrap, title, text, cls) {
    if (!text) return;
    const section = el('section', 'ai-section');
    section.appendChild(el('h4', 'ai-section-title', title));
    const body = el('div', 'ai-section-body' + (cls ? ' ' + cls : ''));
    if (window.MathRender) window.MathRender.setText(body, text);
    else body.textContent = text;
    section.appendChild(body);
    wrap.appendChild(section);
  }

  function renderAiReview(out, review, model, ex) {
    out.innerHTML = '';
    out.hidden = false;
    out.className = 'ai-review-output';
    const wrap = el('div', 'ai-review-card');
    const head = el('div', 'ai-result-head');
    const v = VERDICT_LABEL[review.verdict];
    head.appendChild(el('span', 'ai-verdict ' + (v ? v.cls : 'ai-verdict-warn'), v ? v.text : 'AI 点评'));
    if (review.score != null) head.appendChild(el('span', 'ai-score', '评分 ' + review.score + '/100'));
    if (model) head.appendChild(el('span', 'ai-model', '模型 ' + model));
    wrap.appendChild(head);

    if (review.transcription) appendAiSection(wrap, '识别出的作答', review.transcription, 'ai-transcription');
    if (review.feedback) appendAiSection(wrap, '点评', review.feedback);
    if (Array.isArray(review.suggestions) && review.suggestions.length) {
      const section = el('section', 'ai-section');
      section.appendChild(el('h4', 'ai-section-title', '改进建议'));
      const ul = el('ul', 'ai-suggest-list');
      review.suggestions.forEach((s) => {
        const li = el('li');
        if (window.MathRender) window.MathRender.setText(li, s);
        else li.textContent = s;
        ul.appendChild(li);
      });
      section.appendChild(ul);
      wrap.appendChild(section);
    }
    if (!review.transcription && !review.feedback && !review.raw) {
      appendAiSection(wrap, 'AI 点评', '模型没有返回可展示的点评内容，请重试。');
    }
    if (review.raw) appendAiSection(wrap, 'AI 点评原文', review.raw);
    const hint = el(
      'p',
      'ai-foot',
      (ex.type === 'proof' ? '证明题评分仅供参考，请重点核对 AI 指出的推理漏洞是否成立。 ' : '') +
        'AI 可能看错字迹或公式，请对照标准答案核对。'
    );
    wrap.appendChild(hint);
    out.appendChild(wrap);
  }

  async function runReview(card, idx) {
    const ex = items[idx];
    const state = photoStates.get(idx);
    if (!ex || !state || state.busy || state.reviewing) return;
    if (!state.photos.length) {
      setPhotoMsg(card, '请先拍照或上传作答照片。', true);
      return;
    }
    const out = card.querySelector('.ai-review-output');
    if (!out) return;
    state.reviewing = true;
    setPhotoMsg(card, '');
    updatePhotoUI(card, idx);
    out.hidden = false;
    out.className = 'ai-review-output';
    out.innerHTML = '';
    out.appendChild(el('p', 'ai-loading', 'AI 正在识别字迹并对照参考答案，通常需要 10–30 秒…'));

    try {
      const res = await fetch('/api/quiz/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ exerciseId: ex.id, images: state.photos.map((p) => p.dataUrl) }),
      });
      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error('服务器返回格式异常，请稍后重试。');
      }
      if (photoStates.get(idx) !== state || !card.isConnected) return;
      if (!res.ok) {
        const err = new Error(data.error || 'AI 点评失败');
        err.code = data.code || '';
        throw err;
      }
      renderAiReview(out, data.review || {}, data.model || '', ex);
    } catch (e) {
      if (photoStates.get(idx) !== state || !card.isConnected) return;
      out.innerHTML = '';
      out.hidden = false;
      out.className = 'ai-review-output';
      const box = el('div', 'ai-review-error');
      box.appendChild(el('p', null, e.message || String(e)));
      if (e.code === 'LLM_NOT_CONFIGURED') {
        const a = el('a', null, '去「设置」配置模型 →');
        a.href = '/settings';
        box.appendChild(a);
      } else if (e.code === 'LLM_UPSTREAM_ERROR' || e.code === 'LLM_BAD_RESPONSE') {
        box.appendChild(el('p', 'ai-error-hint', '若提示不支持图片或内容类型，请确认 Model 是支持图像输入的视觉模型。'));
      }
      out.appendChild(box);
    } finally {
      if (photoStates.get(idx) === state) {
        state.reviewing = false;
        updatePhotoUI(card, idx);
      }
    }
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
    photoStates.clear();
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

    if (PHOTO_TYPES.has(ex.type)) {
      card.appendChild(buildPhotoReview(card, idx, ex));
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

  area.addEventListener('change', async (ev) => {
    const input = ev.target.closest('input.photo-input');
    if (!input) return;
    const idx = Number(input.dataset.idx);
    const card = input.closest('.quiz-card');
    const state = photoStates.get(idx);
    const files = Array.from(input.files || []);
    input.value = '';
    if (!card || !state || !files.length) return;
    if (state.busy || state.reviewing) return;
    const remaining = MAX_PHOTOS - state.photos.length;
    if (remaining <= 0) {
      setPhotoMsg(card, '最多上传 ' + MAX_PHOTOS + ' 张照片，请先移除一张再添加。', true);
      return;
    }
    const chosen = files.slice(0, remaining);
    const skipped = files.length - chosen.length;
    state.busy = true;
    setPhotoMsg(card, '正在处理照片…');
    updatePhotoUI(card, idx);
    const errors = [];
    for (const file of chosen) {
      try {
        const dataUrl = await compressPhoto(file);
        if (photoStates.get(idx) !== state) return;
        state.photos.push({ dataUrl });
        clearPhotoOutput(card);
      } catch (e) {
        errors.push(e.message || String(e));
      }
      updatePhotoUI(card, idx);
    }
    state.busy = false;
    updatePhotoUI(card, idx);
    if (errors.length) {
      setPhotoMsg(card, errors[0] + (errors.length > 1 ? '（另有 ' + (errors.length - 1) + ' 张失败）' : ''), true);
    } else if (skipped > 0) {
      setPhotoMsg(card, '最多 ' + MAX_PHOTOS + ' 张，已保留前 ' + chosen.length + ' 张。', true);
    } else if (state.photos.length) {
      setPhotoMsg(card, '照片已就绪，点击「AI 点评」开始批阅。');
    }
  });

  area.addEventListener('click', async (ev) => {
    const removeBtn = ev.target.closest('.photo-remove');
    if (removeBtn) {
      const idx = Number(removeBtn.dataset.idx);
      const pi = Number(removeBtn.dataset.photoIdx);
      const card = removeBtn.closest('.quiz-card');
      const state = photoStates.get(idx);
      if (!card || !state || state.busy || state.reviewing || card.dataset.locked === '1') return;
      state.photos.splice(pi, 1);
      clearPhotoOutput(card);
      updatePhotoUI(card, idx);
      setPhotoMsg(card, state.photos.length ? '已移除照片，可继续添加。' : '请拍照或上传作答照片。');
      return;
    }
    const reviewBtn = ev.target.closest('.review-btn');
    if (reviewBtn) {
      const idx = Number(reviewBtn.dataset.idx);
      const card = reviewBtn.closest('.quiz-card');
      if (card) await runReview(card, idx);
      return;
    }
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
      card.dataset.locked = '1';
      card.querySelectorAll('.photo-input').forEach((input) => {
        input.disabled = true;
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
