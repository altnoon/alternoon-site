/* Cookie consent for alternoon.com.
   Google Tag Manager (and with it Google Analytics) loads only after the visitor accepts.
   The choice is kept in localStorage for 12 months. "Cookies" in the footer reopens the notice. */
(function () {
  var GTM_ID = 'GTM-5DLKMMD';
  var KEY = 'alt-consent';
  var MAX_AGE = 365 * 24 * 60 * 60 * 1000;
  var es = (document.documentElement.lang || '').toLowerCase().indexOf('es') === 0;

  var T = es ? {
    label: 'Aviso de cookies',
    text: 'Lo testeamos todo, también esta web. Cookies de Google Analytics: ¿sí o no?',
    details: 'Detalles',
    policy: 'Política de privacidad y cookies',
    policyUrl: '/es/privacidad#cookies',
    more: 'Si aceptas, Google Analytics guarda las cookies _ga y _ga_DYW70P7540 (hasta 2 años) para contar visitas y ver qué páginas se leen. Google trata esos datos por encargo nuestro. Si rechazas, no se guarda ninguna cookie de medición. Puedes cambiar de opinión cuando quieras desde «Cookies», al pie de la página.',
    no: 'No',
    yes: 'Sí'
  } : {
    label: 'Cookie notice',
    text: 'We test everything, this site included. Google Analytics cookies: yes or no?',
    details: 'Details',
    policy: 'Privacy and cookies policy',
    policyUrl: '/privacy#cookies',
    more: 'If you accept, Google Analytics stores the cookies _ga and _ga_DYW70P7540 (for up to 2 years) to count visits and see which pages are read. Google processes that data on our behalf. If you decline, no measurement cookie is stored. You can change your mind at any time from "Cookies" in the footer.',
    no: 'No',
    yes: 'Yes'
  };

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'
  });

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && (v.c === 'yes' || v.c === 'no') && Date.now() - v.t < MAX_AGE) return v.c;
    } catch (e) {}
    return null;
  }
  function write(c) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, t: Date.now() })); } catch (e) {}
  }

  var loaded = false;
  function loadGTM() {
    if (loaded) return;
    /* Vercel previews and localhost must not count as visits. */
    if (!/(^|\.)alternoon\.com$/.test(location.hostname)) return;
    loaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        ['', '; domain=.' + host, '; domain=' + location.hostname].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var CSS = '' +
    '.alt-ck{position:fixed;left:50%;bottom:20px;z-index:2147483000;transform:translate(-50%,12px);opacity:0;' +
    'width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;padding:7px 7px 7px 22px;border-radius:27px;' +
    'background:rgba(28,29,33,.9);-webkit-backdrop-filter:blur(18px) saturate(140%);backdrop-filter:blur(18px) saturate(140%);' +
    'border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 40px rgba(0,0,0,.35);' +
    'font-family:Plusjakartasans,"Plus Jakarta Sans",ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased;' +
    'color:rgba(255,255,255,.78);font-size:13px;line-height:1.45;letter-spacing:.005em;' +
    'transition:opacity .35s ease,transform .35s ease}' +
    '.alt-ck.is-in{opacity:1;transform:translate(-50%,0)}' +
    '.alt-ck-row{display:flex;align-items:center;gap:18px}' +
    '.alt-ck p.alt-ck-t{margin:0;font-size:13px;line-height:1.45;color:rgba(255,255,255,.8);font-weight:400}' +
    '.alt-ck-d{background:none;border:0;padding:0;margin:0 0 0 8px;font:inherit;font-size:13px;color:rgba(255,255,255,.55);cursor:pointer;' +
    'text-decoration:underline;text-decoration-color:rgba(255,255,255,.25);text-underline-offset:3px;transition:color .2s ease}' +
    '.alt-ck-d:hover{color:#fff}' +
    '.alt-ck .alt-ck-l{color:#FFC857;text-decoration:underline;text-decoration-color:rgba(255,200,87,.35);text-underline-offset:3px}' +
    '.alt-ck-b{display:flex;gap:6px;flex:none}' +
    '.alt-ck-btn{font:inherit;font-weight:600;font-size:13px;line-height:1;min-width:88px;padding:11px 18px;border-radius:999px;cursor:pointer;' +
    'border:1px solid rgba(255,255,255,.28);background:transparent;color:#fff;transition:background-color .2s ease,border-color .2s ease,color .2s ease}' +
    '.alt-ck-btn:hover{border-color:rgba(255,255,255,.6);background:rgba(255,255,255,.06)}' +
    '.alt-ck-yes{background:#FFC857;border-color:#FFC857;color:#1c1d21}' +
    '.alt-ck-yes:hover{background:#ffd47a;border-color:#ffd47a}' +
    '.alt-ck-btn:focus-visible,.alt-ck-d:focus-visible,.alt-ck .alt-ck-l:focus-visible{outline:2px solid #FFC857;outline-offset:3px}' +
    '.alt-ck p.alt-ck-m{margin:0;max-width:600px;max-height:0;overflow:hidden;opacity:0;color:rgba(255,255,255,.6);font-size:12.5px;line-height:1.55;font-weight:400;' +
    'transition:max-height .3s ease,opacity .3s ease,padding .3s ease}' +
    '.alt-ck.is-open p.alt-ck-m{max-height:220px;opacity:1;padding:10px 14px 12px 0}' +
    '@media(max-width:700px){.alt-ck{left:12px;right:12px;bottom:12px;width:auto;max-width:none;transform:translateY(12px);padding:16px;border-radius:20px}' +
    '.alt-ck.is-in{transform:none}.alt-ck-row{flex-direction:column;align-items:stretch;gap:14px}' +
    '.alt-ck-btn{flex:1;padding:13px 18px}.alt-ck.is-open p.alt-ck-m{padding:0 0 14px}}' +
    '@media(prefers-reduced-motion:reduce){.alt-ck,.alt-ck-m{transition:none}}';

  var el = null;
  function close() {
    if (!el) return;
    var n = el;
    el = null;
    n.classList.remove('is-in');
    setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 380);
  }
  function choose(c) {
    write(c);
    close();
    if (c === 'yes') {
      loadGTM();
    } else {
      clearCookies();
      if (loaded) location.reload();
    }
  }
  function open() {
    if (el || !document.body) return;
    if (!document.getElementById('alt-ck-css')) {
      var st = document.createElement('style');
      st.id = 'alt-ck-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    el = document.createElement('div');
    el.className = 'alt-ck';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', T.label);
    el.innerHTML =
      '<p class="alt-ck-m" id="alt-ck-m"></p>' +
      '<div class="alt-ck-row"><p class="alt-ck-t"><span></span>' +
      '<button type="button" class="alt-ck-d" aria-expanded="false" aria-controls="alt-ck-m"></button></p>' +
      '<div class="alt-ck-b"><button type="button" class="alt-ck-btn alt-ck-no"></button>' +
      '<button type="button" class="alt-ck-btn alt-ck-yes"></button></div></div>';
    var m = el.querySelector('.alt-ck-m');
    m.textContent = T.more + ' ';
    var pl = document.createElement('a');
    pl.href = T.policyUrl;
    pl.textContent = T.policy;
    pl.className = 'alt-ck-l';
    m.appendChild(pl);
    m.appendChild(document.createTextNode('.'));
    el.querySelector('.alt-ck-t span').textContent = T.text;
    var d = el.querySelector('.alt-ck-d');
    d.textContent = T.details;
    d.addEventListener('click', function () {
      var o = el.classList.toggle('is-open');
      d.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    var no = el.querySelector('.alt-ck-no');
    var yes = el.querySelector('.alt-ck-yes');
    no.textContent = T.no;
    yes.textContent = T.yes;
    no.addEventListener('click', function () { choose('no'); });
    yes.addEventListener('click', function () { choose('yes'); });
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (el) el.classList.add('is-in'); }); });
  }

  var choice = read();
  if (choice === 'yes') loadGTM();
  /* Analytics can rewrite a cookie in the moment before a "No" reload; clear any left on every visit. */
  if (choice === 'no') clearCookies();

  function ready() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('[data-consent-open]') : null;
      if (a) { e.preventDefault(); open(); }
    });
    /* Pages without a footer link still need a way back to the notice. */
    if (!document.querySelector('[data-consent-open]')) {
      var p = document.createElement('p');
      p.style.cssText = 'margin:0;padding:18px 16px 26px;text-align:center;font:12px/1.4 Plusjakartasans,"Plus Jakarta Sans",ui-sans-serif,system-ui,sans-serif';
      var a = document.createElement('a');
      a.href = '#cookies';
      a.setAttribute('data-consent-open', '');
      a.textContent = 'Cookies';
      a.style.cssText = 'color:inherit;opacity:.55;text-decoration:underline;text-underline-offset:3px';
      p.appendChild(a);
      document.body.appendChild(p);
    }
    if (!choice) setTimeout(open, 900);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  window.altConsent = { open: open };
})();
