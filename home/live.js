/* The new homepage on www.hakeemtravel.com (Wix). One line in Wix, Settings > Custom Code, All pages, in Head:
     <script src="https://tour-builder.hakeemtravel.com/home/live.js"></script>
   It acts on the home page, and sends these old Wix pages to it: the vehicle products and their categories (old prices, no login), the Wix member pages (/account/..., a login separate from our buyer accounts) and About us. On any other page it does nothing.
   The address stays www.hakeemtravel.com. The Wix pages and products underneath are not changed or deleted, and every other Wix page, the checkout and the server stay as they are.
   ON = false: only https://www.hakeemtravel.com/?new shows the new page. ON = true: everyone sees it.
   To go back: ON = false here, or delete the line in Wix. https://www.hakeemtravel.com/?old always shows the Wix page, and so does ?old on the other pages above. */
(function () {
  var ON = true;
  var D = document, HOME = 'https://tour-builder.hakeemtravel.com/home/', path = location.pathname.replace(/\/+$/, ''), q = new URLSearchParams(location.search);
  /* small notes for this tab: the last try failed (hk-old), just reloaded (hk-re) */
  var recent = function (k, ms, none) { try { return Date.now() - (+sessionStorage.getItem(k) || 0) < ms; } catch (_) { return none; } }, mark = function (k) { try { sessionStorage.setItem(k, Date.now()); return true; } catch (_) { return false; } };
  var home = function (p) { return p === '' || p === '/ko'; }, gone = function (p) { return /^(\/ko)?\/(product-page|category|account|about-us)(\/|$)/.test(p); };
  if (q.has('old') || !(ON || q.has('new'))) return;
  /* another Wix page: when its menu leads here without a real page load, load it for real */
  if (!home(path) && !gone(path)) {
    var watch = setInterval(function () { var p = location.pathname.replace(/\/+$/, ''); if (home(p) || gone(p)) { clearInterval(watch); location.reload(); } }, 250);
    return;
  }
  /* the old vehicle products, member pages and About us */
  if (gone(path)) { D.documentElement.style.display = 'none'; location.replace(ON ? '/' : '/?new'); return; }
  if (recent('hk-old', 60000, false)) return;
  /* the same, when Wix adds this line only after its own page is up */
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
    /* Wix replaces document.open on its pages; with no arguments its version calls the three-argument form, which opens a blank window. The browser's own open does not. */
    Document.prototype.open.call(D); D.write(t); D.close();
  }).catch(back);
})();
