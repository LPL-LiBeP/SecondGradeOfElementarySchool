// LLM 设置保存与连通性测试
(function () {
  const form = document.getElementById('llm-form');
  const msg = document.getElementById('llm-msg');
  const testBtn = document.getElementById('llm-test');
  if (!form) return;

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    msg.textContent = '保存中…';
    const baseUrl = document.getElementById('llm-base').value.trim();
    const model = document.getElementById('llm-model').value.trim();
    const apiKey = document.getElementById('llm-key').value;
    try {
      const res = await fetch('/api/settings/llm', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          baseUrl,
          model,
          apiKey,
          keepKey: apiKey === '',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '保存失败');
      msg.textContent = '已保存' + (data.apiKeySet ? '（API Key 已配置）' : '（尚未填写 API Key）');
      document.getElementById('llm-key').value = '';
    } catch (e) {
      msg.textContent = e.message || String(e);
    }
  });

  if (testBtn) {
    testBtn.addEventListener('click', async () => {
      msg.textContent = '测试中…';
      try {
        const res = await fetch('/api/settings/llm/test', {
          method: 'POST',
          headers: { Accept: 'application/json' },
        });
        const data = await res.json();
        msg.textContent = data.message || (data.ok ? '成功' : '失败');
      } catch (e) {
        msg.textContent = e.message || String(e);
      }
    });
  }
})();
