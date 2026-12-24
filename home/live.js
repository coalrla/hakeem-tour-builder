/* The new homepage on www.hakeemtravel.com (Wix). One line in Wix, Settings > Custom Code, Home page only, in Head:
     <script src="https://tour-builder.hakeemtravel.com/home/live.js"></script>
   The address stays www.hakeemtravel.com. The Wix page underneath is not changed or deleted, and every other Wix page, the checkout and the server stay as they are.
   ON = false: only https://www.hakeemtravel.com/?new shows the new page. ON = true: everyone sees it.
   To go back: ON = false here, or delete the line in Wix. https://www.hakeemtravel.com/?old always shows the Wix page. */
(function () {
  var ON = false;
  var D = document, HOME = 'https://tour-builder.hakeemtravel.com/home/', path = location.pathname.replace(/\/+$/, ''), q = new URLSearchParams(location.search);
  /* small notes for this tab: the last try failed (hk-old), just reloaded (hk-re) */
  var recent = function (k, ms, none) { try { return Date.now() - (+sessionStorage.getItem(k) || 0) < ms; } catch (_) { return none; } }, mark = function (k) { try { sessionStorage.setItem(k, Date.now()); return true; } catch (_) { return false; } };
  if ((path !== '' && path !== '/ko') || q.has('old') || !(ON || q.has('new')) || recent('hk-old', 60000, false)) return;
  /* came here from another Wix page without a real page load: load it for real, once */
  if (D.readyState !== 'loading') { if (!recent('hk-re', 10000, true) && mark('hk-re')) location.reload(); return; }
  /* the Korean Wix home leads to the same new page (English and Arabic) */
  if (path === '/ko') { location.replace('/' + location.search + location.hash); return; }
  /* the rest of the Wix page becomes plain hidden text: nothing of it runs or shows */
  D.documentElement.style.background = '#cdbfdd';
  D.write('<plaintext style="display:none">');
  /* no answer, or not the page we expect: the Wix page comes back as it was */
  var over = false, back = function () { if (over) return; over = true; if (mark('hk-old')) location.reload(); else location.replace('/?old'); }, late = setTimeout(back, 8000);
  fetch(HOME, { cache: 'no-cache', credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
    if (over) return;
    if (t.indexOf('id="bar"') < 0 || !/<\/html>\s*$/.test(t)) throw 0;
    over = true; clearTimeout(late);
    t = t.replace('<meta name="robots" content="noindex,nofollow">', '<link rel="canonical" href="https://www.hakeemtravel.com/">');
    D.open(); D.write(t); D.close();
  }).catch(back);
})();
