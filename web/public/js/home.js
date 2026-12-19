// 首页知识树：客户端筛选 + 全部展开/收起
(function () {
  'use strict';

  const input = document.getElementById('tree-filter');
  const tree = document.getElementById('knowledge-tree');
  if (!tree) return;

  if (input) {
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
  }

  // 全部展开 / 收起
  const toggle = document.getElementById('tree-toggle');
  if (toggle) {
    let allOpen = true;
    toggle.addEventListener('click', () => {
      allOpen = !allOpen;
      tree.querySelectorAll('details').forEach((d) => {
        d.open = allOpen;
      });
      toggle.textContent = allOpen ? '全部收起' : '全部展开';
    });
  }
})();
