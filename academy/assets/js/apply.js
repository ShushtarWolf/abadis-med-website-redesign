(() => {
  if (!window.AbadisAcademyAuth?.requireAuth('hiring')) return;
  const form = document.getElementById('applyForm');
  const note = document.getElementById('applyNote');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (note) {
      note.textContent = 'در نسخهٔ نمایشی، اطلاعات ذخیره نمی‌شود. پس از راه‌اندازی backend، فرم به سرور Liara ارسال خواهد شد.';
      note.hidden = false;
    }
    const fd = new FormData(form);
    try {
      sessionStorage.setItem('abadis-academy-apply-draft', JSON.stringify(Object.fromEntries(fd)));
    } catch (_) {}
  });
})();