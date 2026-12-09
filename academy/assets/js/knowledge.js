(async () => {
  const isPositionPage = document.body.dataset.page === 'position';
  const auth = window.AbadisAcademyAuth;
  if (!(await auth?.requireAuth('knowledge', isPositionPage ? {
    positionId: new URLSearchParams(location.search).get('id') || '',
  } : {}))) return;

  const dataBase = document.body.dataset.academyRoot || '../';

  async function saveProgress(positionId, patch) {
    try {
      await window.AbadisAcademyApi.api('/api/knowledge/progress', {
        method: 'POST',
        body: { positionId, ...patch },
      });
    } catch (_) {}
  }

  async function loadPositions() {
    const res = await fetch(`${dataBase}data/positions.json`);
    const data = await res.json();
    const deptRes = await fetch(`${dataBase}data/departments.json`);
    const depts = (await deptRes.json()).departments;
    const deptMap = Object.fromEntries(depts.map((d) => [d.id, d.title]));
    const list = document.getElementById('positionsList');
    if (!list) return;
    list.innerHTML = '';
    for (const p of data.positions) {
      if (!auth.canAccess('knowledge', { positionId: p.id })) continue;
      const a = document.createElement('a');
      a.className = 'ac-card-link';
      a.href = `position.html?id=${encodeURIComponent(p.id)}`;
      a.innerHTML = `<span class="ac-badge">${deptMap[p.departmentId] || p.departmentId}</span>
        <h3>${p.title}</h3><p>${p.summary}</p>`;
      list.appendChild(a);
    }
    if (!list.children.length) {
      list.innerHTML = '<p class="lead">دسترسی به سمت‌ای برای حساب شما تعریف نشده است.</p>';
    }
  }

  async function loadPosition() {
    const id = new URLSearchParams(location.search).get('id');
    if (!id) { location.href = 'index.html'; return; }
    if (!auth.canAccess('knowledge', { positionId: id })) {
      location.href = '../index.html#access-denied';
      return;
    }
    const res = await fetch(`${dataBase}data/positions.json`);
    const pos = (await res.json()).positions.find((p) => p.id === id);
    if (!pos) {
      document.getElementById('positionMain').innerHTML = '<p>سمت یافت نشد.</p>';
      return;
    }
    document.title = `${pos.title} — آکادمی آبادیس`;
    document.getElementById('posTitle').textContent = pos.title;
    document.getElementById('posSummary').textContent = pos.summary;
    const slot = document.getElementById('videoSlot');
    if (pos.video?.src) {
      slot.innerHTML = `<video controls playsinline preload="metadata" src="${dataBase}${pos.video.src}" poster="${pos.video.poster ? dataBase + pos.video.poster : ''}"></video>
        <figcaption>${pos.video.caption || ''}</figcaption>`;
      slot.querySelector('video')?.addEventListener('timeupdate', (ev) => {
        const v = ev.target;
        if (v.currentTime > 0 && Math.floor(v.currentTime) % 15 === 0) {
          saveProgress(id, { videoSeconds: Math.floor(v.currentTime) });
        }
      });
    } else {
      slot.innerHTML = `<p style="color:var(--muted)">${pos.video?.caption || 'ویدیو هنوز بارگذاری نشده.'}</p>`;
    }
    const mdRes = await fetch(`${dataBase}${pos.instructionFile}`);
    const md = await mdRes.text();
    document.getElementById('instructionBody').innerHTML = window.AbadisMarkdownLite(md);
    await saveProgress(id, { instructionViewed: true });
  }

  if (isPositionPage) await loadPosition();
  else await loadPositions();
})();