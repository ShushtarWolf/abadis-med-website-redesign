(function () {
  var status = document.getElementById('bb-copy-status');
  function announce(text) {
    if (status) status.textContent = text;
  }
  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.insetInlineStart = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy') ? resolve() : reject();
      } catch (err) {
        reject(err);
      }
      document.body.removeChild(ta);
    });
  }
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var hex = btn.getAttribute('data-copy') || '';
      copyText(hex).then(function () {
        btn.classList.add('is-copied');
        var prev = btn.textContent;
        btn.textContent = en ? 'Copied' : 'کپی شد';
        announce(en ? 'Color code copied' : 'کد رنگ کپی شد');
        window.setTimeout(function () {
          btn.classList.remove('is-copied');
          btn.textContent = prev;
        }, 1600);
      }).catch(function () {
        announce(en ? 'Copy failed' : 'کپی انجام نشد');
      });
    });
  });
  function syncSloganWrap() {
    var mobile = window.matchMedia('(max-width: 760px)').matches;
    document.querySelectorAll('.fp-card .slogan').forEach(function (el) {
      el.classList.remove('is-wrapped');
      if (!mobile) return;
      var line = parseFloat(getComputedStyle(el).lineHeight);
      if (el.getBoundingClientRect().height > line * 1.35) el.classList.add('is-wrapped');
    });
  }
  syncSloganWrap();
  window.addEventListener('resize', syncSloganWrap);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncSloganWrap);
})();
