(() => {
  function apiBase() {
    const meta = document.querySelector('meta[name="academy-api-base"]');
    if (meta?.content) return meta.content.replace(/\/?$/, '');
    return '';
  }

  async function api(path, options = {}) {
    const url = `${apiBase()}${path.startsWith('/') ? path : `/${path}`}`;
    const res = await fetch(url, {
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(options.body && !(options.body instanceof FormData)
          ? { 'Content-Type': 'application/json' }
          : {}),
        ...options.headers,
      },
      ...options,
      body:
        options.body && typeof options.body === 'object' && !(options.body instanceof FormData)
          ? JSON.stringify(options.body)
          : options.body,
    });
    let data = null;
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      try {
        data = await res.json();
      } catch {
        data = null;
      }
    }
    return { ok: res.ok, status: res.status, data };
  }

  window.AbadisAcademyApi = { apiBase, api };
})();