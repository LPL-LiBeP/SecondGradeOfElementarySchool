// KaTeX 公式渲染工具（客户端）
// 供练习页等纯前端渲染的页面调用：先把文本插入 DOM，再交给 MathRender.render(el)
(function () {
  'use strict';

  var DELIMS = [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '\\begin{equation}', right: '\\end{equation}', display: true },
    { left: '$', right: '$', display: false },
    { left: '\\(', right: '\\)', display: false },
  ];

  function hasRenderer() {
    return typeof window.renderMathInElement === 'function';
  }

  function render(root) {
    if (!root) return;
    if (!hasRenderer()) {
      if (!render.warned) {
        render.warned = true;
        console.warn('[math] renderMathInElement 未加载，公式将以原文显示');
      }
      return;
    }
    try {
      window.renderMathInElement(root, {
        delimiters: DELIMS,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'select'],
        ignoredClasses: ['katex', 'katex-display', 'no-math', 'quiz-options-input'],
        throwOnError: false,
        errorColor: '#dc2626',
        strict: 'ignore',
        trust: false,
      });
    } catch (err) {
      console.warn('[math] 渲染失败', err);
    }
  }

  /** 转义 HTML，再用 innerHTML 写入，然后渲染公式。 */
  function setText(el, text) {
    if (!el) return;
    el.textContent = String(text == null ? '' : text);
    render(el);
  }

  window.MathRender = { render: render, setText: setText, delays: DELIMS };

  // 页面里标记了 data-math 的元素自动渲染（便于在静态模板里直接写公式）
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-math]').forEach(function (el) {
      render(el);
      el.removeAttribute('data-math');
    });
  });
})();
