// 课程视频页：学科筛选 + 课程名搜索
(function () {
  const chips = Array.from(document.querySelectorAll('#subject-chips .chip'));
  const search = document.getElementById('video-search');
  const countEl = document.getElementById('video-count');
  const groups = Array.from(document.querySelectorAll('.video-group'));
  if (!groups.length) return;

  let subject = '';
  let keyword = '';

  function apply() {
    const kw = keyword.trim().toLowerCase();
    let visibleCourses = 0;
    let visibleVideos = 0;

    groups.forEach((g) => {
      const inSubject = !subject || g.dataset.subject === subject;
      let matched = 0;
      g.querySelectorAll('.video-course').forEach((card) => {
        const name = (card.dataset.name || '').toLowerCase();
        const hit = inSubject && (!kw || name.includes(kw));
        card.classList.toggle('is-hidden', !hit);
        if (hit) {
          matched++;
          visibleVideos += card.querySelectorAll('.video-card').length;
        }
      });
      g.classList.toggle('is-hidden', matched === 0);
      // 搜索时自动展开命中的分组，全部时只展开当前学科
      if (kw || subject) g.open = matched > 0;
      visibleCourses += matched;
    });

    if (countEl) {
      countEl.textContent = kw || subject
        ? `匹配 ${visibleCourses} 门课程 · ${visibleVideos} 条视频`
        : `共 ${visibleCourses} 门课程 · ${visibleVideos} 条视频`;
    }
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.toggle('is-active', c === chip));
      subject = chip.dataset.subject || '';
      apply();
    });
  });

  if (search) {
    search.addEventListener('input', () => {
      keyword = search.value;
      apply();
    });
  }

  apply();
})();
