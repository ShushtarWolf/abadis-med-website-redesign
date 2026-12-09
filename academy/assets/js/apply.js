(async () => {
  if (!(await window.AbadisAcademyAuth?.requireAuth('hiring'))) return;
  const form = document.getElementById('applyForm');
  const note = document.getElementById('applyNote');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const body = {
      fullName: String(fd.get('fullName') || ''),
      phone: String(fd.get('phone') || ''),
      email: String(fd.get('email') || ''),
      position: String(fd.get('position') || ''),
      resume: String(fd.get('resume') || ''),
    };
    const { ok, data } = await window.AbadisAcademyApi.api('/api/hiring/applications', {
      method: 'POST',
      body,
    });
    if (note) {
      note.hidden = false;
      note.classList.toggle('ac-err', !ok);
      note.style.color = ok ? 'var(--brand)' : '';
      note.textContent = ok
        ? 'درخواست شما ثبت شد. وضعیت: ' + (data?.application?.status || 'submitted')
        : (data?.error || 'ثبت درخواست ناموفق بود.');
    }
  });
})();