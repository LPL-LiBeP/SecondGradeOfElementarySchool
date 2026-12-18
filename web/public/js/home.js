// 首页知识树客户端筛选
(function () {
  const input = document.getElementById('tree-filter');
  const tree = document.getElementById('knowledge-tree');
  if (!input || !tree) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    tree.querySelectorAll('.tree-subject').forEach((subj) => {
      let subjVisible = false;
      subj.querySelectorAll('.tree-course').forEach((course) => {
        let courseVisible = false;
        course.querySelectorAll('.tree-nodes li').forEach((li) => {
          const name = (li.dataset.name || '') + ' ' + (li.dataset.id || '');
          const ok = !q || name.toLowerCase().includes(q);
          li.hidden = !ok;
          if (ok) courseVisible = true;
        });
        const courseName = (course.dataset.name || '').toLowerCase();
        if (q && courseName.includes(q)) {
          courseVisible = true;
          course.querySelectorAll('.tree-nodes li').forEach((li) => {
            li.hidden = false;
          });
        }
        course.hidden = !courseVisible;
        if (courseVisible) {
          course.open = Boolean(q);
          subjVisible = true;
        }
      });
      const subjName = (subj.dataset.name || '').toLowerCase();
      if (q && subjName.includes(q)) subjVisible = true;
      subj.hidden = !subjVisible;
      if (subjVisible && q) subj.open = true;
    });
  });
})();
