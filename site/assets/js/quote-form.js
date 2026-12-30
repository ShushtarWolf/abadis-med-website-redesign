/* Export quote request form: validates, posts to the ratings form endpoint,
   and reports form_submit to dataLayer via window.abadisTrack (site.js). */
(function () {
  var MAILTO = 'forms@abadis-med.com';
  function lang() {
    return (document.documentElement.lang || 'fa').slice(0, 2).toLowerCase();
  }
  var TXT = {
    fa: {
      sending: 'در حال ارسال…',
      sent: 'پیام شما ثبت شد. به‌زودی با شما تماس می‌گیریم.',
      fail: 'ارسال انجام نشد. می‌توانید متن را به forms@abadis-med.com بفرستید.',
    },
    en: {
      sending: 'Sending…',
      sent: 'Your message has been received. We will contact you soon.',
      fail: 'The form could not be sent. You can email the text to forms@abadis-med.com.',
    },
    ar: {
      sending: 'جارٍ الإرسال…',
      sent: 'تم استلام رسالتكم. سنتواصل معكم قريبًا.',
      fail: 'تعذّر إرسال النموذج. يمكنكم مراسلة forms@abadis-med.com.',
    },
  };
  function endpoint() {
    var meta = document.querySelector('meta[name="abadis-form-endpoint"]');
    return ((meta && meta.content) || '').trim() || '/rating/forms/submit';
  }
  document.querySelectorAll('form[data-quote-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.dataset.formSending === '1') return;
      if (!f.reportValidity()) return;
      var t = TXT[lang()] || TXT.fa;
      var btn = f.querySelector('[type="submit"]');
      var done = f.querySelector('.qf-done');
      var fd = new FormData(f);
      fd.set('form_name', 'export');
      fd.set('lang', lang());
      fd.set('page', location.pathname);
      f.dataset.formSending = '1';
      if (btn) btn.disabled = true;
      if (done) {
        done.hidden = false;
        done.textContent = t.sending;
      }
      var ctl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = ctl ? setTimeout(function () { ctl.abort(); }, 15000) : 0;
      fetch(endpoint(), {
        method: 'POST',
        body: fd,
        headers: { Accept: 'application/json' },
        signal: ctl ? ctl.signal : undefined,
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        if (window.abadisTrack) window.abadisTrack('form_submit', { form: 'export_quote', lang: document.documentElement.lang });
        if (done) done.textContent = t.sent;
        f.reset();
      }).catch(function () {
        if (done) {
          done.textContent = t.fail + ' ';
          var a = document.createElement('a');
          a.href = 'mailto:' + MAILTO;
          a.textContent = MAILTO;
          done.appendChild(a);
        }
      }).finally(function () {
        clearTimeout(timer);
        f.dataset.formSending = '0';
        if (btn) btn.disabled = false;
      });
    });
  });
})();
