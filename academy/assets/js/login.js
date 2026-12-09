(async () => {
  const form = document.getElementById('loginForm');
  const err = document.getElementById('loginError');
  const help = document.getElementById('demoHelp');
  if (help) help.textContent = window.AbadisAcademyAuth?.demoAccountsHelp || '';

  await window.AbadisAcademyAuth?.ensureSession();
  if (window.AbadisAcademyAuth?.session()) {
    const next = new URLSearchParams(location.search).get('next');
    location.href = next || 'index.html';
    return;
  }

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const r = await window.AbadisAcademyAuth.login(fd.get('username'), fd.get('password'));
    if (!r.ok) {
      if (err) err.textContent = r.error;
      return;
    }
    const next = new URLSearchParams(location.search).get('next');
    let dest = next || 'index.html';
    if (!next && r.session.role === 'applicant') dest = 'hiring/apply.html';
    location.href = dest.startsWith('/') ? dest.slice(1) : dest;
  });
})();