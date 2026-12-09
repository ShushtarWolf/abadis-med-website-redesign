(() => {
  if (!window.AbadisAcademyAuth?.requireAuth('experience')) return;
  const dataBase = document.body.dataset.academyRoot || '../';

  (async () => {
    const res = await fetch(`${dataBase}data/experiences.json`);
    const data = await res.json();
    const root = document.getElementById('experienceRoot');
    if (!root) return;
    root.innerHTML = '';
    for (const cat of data.categories) {
      const sec = document.createElement('section');
      sec.className = 'ac-section';
      sec.innerHTML = `<h2>${cat.title}</h2><div class="ac-grid ac-grid--2" id="cat-${cat.id}"></div>`;
      root.appendChild(sec);
      const grid = sec.querySelector(`#cat-${cat.id}`);
      for (const item of cat.items) {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `<span class="ac-badge">نمونه</span><h3>${item.title}</h3><p>${item.summary}</p>`;
        grid.appendChild(card);
      }
    }
  })();
})();