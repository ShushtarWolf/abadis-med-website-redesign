/* Cookie-free page-view counter for abadis-med.com.
   Sends one beacon per page load to /rating/hit. Sets no cookies and uses no
   browser storage. Runs only on abadis-med.com and fails silently. */
(function () {
  try {
    if (location.hostname !== 'abadis-med.com') return;
    if (navigator.webdriver) return;
    if (!navigator.sendBeacon) return;
    var sent = false;
    var send = function () {
      if (sent) return;
      sent = true;
      try {
        var ref = '';
        try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
        var lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
        var body = JSON.stringify({ p: location.pathname, l: lang, r: ref });
        navigator.sendBeacon('/rating/hit', new Blob([body], { type: 'text/plain' }));
      } catch (e) {}
    };
    if (document.prerendering) {
      document.addEventListener('prerenderingchange', send, { once: true });
    } else {
      send();
    }
  } catch (e) {}
})();
