(() => {
  if (!window.AbadisAcademyAuth?.requireAuth('hiring')) return;
  const dataBase = document.body.dataset.academyRoot || '../';
  const form = document.getElementById('mbtiForm');
  const result = document.getElementById('mbtiResult');

  (async () => {
    const res = await fetch(`${dataBase}data/mbti-questions.json`);
    const data = await res.json();
    const intro = document.getElementById('mbtiIntro');
    if (intro) intro.textContent = data.intro;
    if (!form) return;
    form.innerHTML = data.questions.map((q, i) => `
      <fieldset class="ac-mbti-q">
        <legend>${i + 1}. ${q.text}</legend>
        ${q.options.map((o) => `
          <label class="ac-mbti-opt">
            <input type="radio" name="${q.id}" value="${o.value}" data-axis="${q.axis}" required>
            <span>${o.label}</span>
          </label>`).join('')}
      </fieldset>`).join('') + `<div class="form-actions"><button type="submit" class="btn btn-primary">محاسبهٔ نمونه</button></div>`;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
      data.questions.forEach((q) => {
        const v = form.elements[q.id]?.value;
        if (v) scores[v]++;
      });
      const type = [
        scores.E >= scores.I ? 'E' : 'I',
        scores.S >= scores.N ? 'S' : 'N',
        scores.T >= scores.F ? 'T' : 'F',
        scores.J >= scores.P ? 'J' : 'P',
      ].join('');
      if (result) {
        result.hidden = false;
        result.innerHTML = `<p><strong>نتیجهٔ نمایشی:</strong> <span class="ltr">${type}</span></p>
          <p style="color:var(--muted);font-size:.9rem">این خروجی صرفاً برای آزمایش رابط است و در استخدام نهایی استفاده نمی‌شود مگر با آزمون معتبر و تأیید منابع انسانی.</p>`;
      }
      try { sessionStorage.setItem('abadis-academy-mbti-sample', type); } catch (_) {}
    });
  })();
})();