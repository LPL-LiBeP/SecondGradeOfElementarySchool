// 节点页：更新学习进度
(function () {
  const box = document.getElementById('progress-actions');
  const msg = document.getElementById('progress-msg');
  const label = document.getElementById('status-label');
  if (!box) return;

  const labels = { todo: '未开始', learning: '学习中', mastered: '已掌握' };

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
      msg.textContent = '已更新为「' + (labels[status] || status) + '」';
    } catch (e) {
      msg.textContent = e.message || String(e);
    }
  });
})();
