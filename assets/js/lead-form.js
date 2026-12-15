/* Contact forms that post to /api/lead. Markup: <form data-lead-form="Form name"> inside a wrapper holding [data-lead-ok] and [data-lead-bad]. */
(function () {
  function init(f) {
    var wrap = f.parentNode;
    var ok = wrap.querySelector('[data-lead-ok]'), bad = wrap.querySelector('[data-lead-bad]');
    var btn = f.querySelector('[type="submit"]'), label = btn ? btn.innerHTML : '';
    var t0 = Date.now();
    var v = function (n) { var el = f.querySelector('[name="' + n + '"]'); return el ? el.value : ''; };
    var q; try { q = new URLSearchParams(location.search); } catch (e) { q = null; }
    var utm = function (k) { return q ? (q.get(k) || '') : ''; };
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn) { if (btn.disabled) return; btn.disabled = true; btn.innerHTML = btn.getAttribute('data-wait') || label; }
      if (bad) bad.hidden = true;
      fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: f.getAttribute('data-lead-form'), name: v('name'), email: v('email'), message: v('message'),
          website: v('website'), elapsed: Date.now() - t0, page: location.pathname,
          utm_source: utm('utm_source'), utm_medium: utm('utm_medium'), utm_campaign: utm('utm_campaign')
        })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || r.status); });
      }).then(function () {
        f.hidden = true;
        if (ok) { ok.hidden = false; ok.focus(); }
        (window.dataLayer = window.dataLayer || []).push({ event: 'lead_form_submit', form: f.getAttribute('data-lead-form') });
      }).catch(function () {
        if (btn) { btn.disabled = false; btn.innerHTML = label; }
        if (bad) { bad.hidden = false; bad.focus(); }
      });
    });
  }
  var forms = document.querySelectorAll('form[data-lead-form]');
  for (var i = 0; i < forms.length; i++) init(forms[i]);
  /* "Let's talk" buttons elsewhere on the page scroll to the form, then put the cursor in it. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href="#book"]') : null;
    var form = document.querySelector('#book form[data-lead-form]');
    if (!a || !form || form.hidden) return;
    e.preventDefault();
    var first = form.querySelector('input:not([type="hidden"]):not([tabindex="-1"])');
    var done = false;
    function focus() { if (done) return; done = true; if (first) first.focus({ preventScroll: true }); }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('book').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    if ('onscrollend' in window) window.addEventListener('scrollend', focus, { once: true });
    setTimeout(focus, reduce ? 50 : 1800);
  });
})();
