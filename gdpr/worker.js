/* ===================================================================
   AIVENTURE GDPR CONSENT WORKER — shared across all sites
   v1.7 · 2026-12-20 — stats.js adds a live network counter line just above the footer on every page that has no
        [data-aiv-stats] widget: visits · unique visitors · audits + date/time of the reading (Europe/Bucharest, „citit la”), RO/EN/FR.
   v1.6 · 2026-12-20 — legal strip language follows the page path (/en/ → EN, /fr/ → FR) on aiventure.ro and 5thelement.ai.
   v1.5 · 2026-12-08 — Microsoft Clarity (single network project zpdrkbhu2x) loaded by gdpr.js on every page
        that does not already have it (aiventure.ro has its own, from the site middleware; network pages served by
        aiventure-legal-worker have it in <head>). Without consent Clarity runs cookieless; the banner choice is sent
        with consentv2 (analytics -> analytics_Storage, marketing -> ad_Storage). Source moved to GitHub
        (aipath512/aiventure-legal, folder gdpr/); deploy replaces only the code, bindings/routes/cron/secrets stay.
   v1.4 · 2026-10-18 — adds the legal strip (AIVENTURE S.R.L. · CUI + 14 legal links) on the hosts in STRIP_HOSTS
        (aiventure.ro, 5thelement.ai), because this worker owns the "domain/*" route there and aiventure-footer cannot.
        The strip is NOT built here: it is fetched from https://firmsfinder.eu/legal/strip.html?host=<domain>
        (aiventure-legal-worker = single source). If it cannot be fetched, the page is served without it.
        Nothing else changed vs v1.2.
   v1.2 · 2026-10-15 — global unique visitors counted once across sites (fix); v1.1 added UTM / referrer counting
   Change vs v1.0: stats.js sends utm_source/medium/campaign/content and the
   referrer host; pingVisit() counts them under KV keys utm:<scope>:<...>;
   new public endpoint GET /stats/utm?scope=all|<site>; new UTM table in /dashboard.
   No IP, no personal data is stored for UTM counting.

   One Worker, embedded via a single <script> tag on any site:

   <script src="https://gdpr.aiventure.ro/gdpr.js"
           data-site="ecbtax"
           data-lang="auto"
           data-accent="#0051a8"
           data-privacy-url="/gdpr.html"
           defer></script>

   Serves:
     GET  /gdpr.js       — the embeddable banner script (self-contained)
     POST /consent       — logs a consent decision (audit trail, no raw IP stored)
     GET  /consent/count — quick aggregate count per site (owner-only, no PII)
   =================================================================== */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...CORS } });
}

/* ---------- traduceri ---------- */
const I18N = {
  en: {
    title: 'We use cookies',
    body: 'This site uses cookies to work properly and, only with your consent, for analytics and marketing. You can accept all, decline non-essential cookies, or choose exactly what to allow.',
    acceptAll: 'Accept all',
    declineAll: 'Decline non-essential',
    customize: 'Customize',
    save: 'Save preferences',
    back: 'Back',
    necessary: 'Necessary',
    necessaryDesc: 'Required for the site to function. Cannot be disabled.',
    analytics: 'Analytics',
    analyticsDesc: 'Helps us understand how visitors use the site.',
    marketing: 'Marketing',
    marketingDesc: 'Used to show relevant ads and measure their performance.',
    alwaysOn: 'Always on',
    privacyLink: 'Privacy Policy',
  },
  fr: {
    title: 'Nous utilisons des cookies',
    body: "Ce site utilise des cookies pour fonctionner correctement et, uniquement avec votre consentement, à des fins d'analyse et de marketing. Vous pouvez tout accepter, refuser les cookies non essentiels, ou choisir précisément ce que vous autorisez.",
    acceptAll: 'Tout accepter',
    declineAll: 'Refuser le non-essentiel',
    customize: 'Personnaliser',
    save: 'Enregistrer les préférences',
    back: 'Retour',
    necessary: 'Nécessaires',
    necessaryDesc: 'Requis pour le fonctionnement du site. Ne peuvent pas être désactivés.',
    analytics: 'Analytique',
    analyticsDesc: 'Nous aide à comprendre comment les visiteurs utilisent le site.',
    marketing: 'Marketing',
    marketingDesc: 'Utilisé pour afficher des publicités pertinentes et mesurer leur performance.',
    alwaysOn: 'Toujours actif',
    privacyLink: 'Politique de confidentialité',
  },
  ro: {
    title: 'Folosim cookie-uri',
    body: 'Acest site folosește cookie-uri pentru a funcționa corect și, doar cu acordul tău, pentru analiză și marketing. Poți accepta tot, poți refuza cookie-urile neesențiale, sau poți alege exact ce permiți.',
    acceptAll: 'Accept tot',
    declineAll: 'Refuz neesențialele',
    customize: 'Personalizează',
    save: 'Salvează preferințele',
    back: 'Înapoi',
    necessary: 'Necesare',
    necessaryDesc: 'Necesare pentru funcționarea site-ului. Nu pot fi dezactivate.',
    analytics: 'Analitice',
    analyticsDesc: 'Ne ajută să înțelegem cum folosesc vizitatorii site-ul.',
    marketing: 'Marketing',
    marketingDesc: 'Folosit pentru reclame relevante și măsurarea performanței lor.',
    alwaysOn: 'Mereu activ',
    privacyLink: 'Politica de confidențialitate',
  },
};

/* v1.5 — single Clarity project for the whole network (change it only here and in aiventure-legal src/index.js) */
const CLARITY_ID = 'zpdrkbhu2x';

/* ---------- scriptul embeddable, generat ca text ---------- */
function buildScript() {
  return `(function(){
  var CS = document.currentScript;
  if (!CS) return;
  var SITE = CS.getAttribute('data-site') || location.hostname;
  var ACCENT = CS.getAttribute('data-accent') || '#0051a8';
  var PRIVACY_URL = CS.getAttribute('data-privacy-url') || '/privacy';
  var LANG_ATTR = (CS.getAttribute('data-lang') || 'auto').toLowerCase();
  var WORKER_ORIGIN = new URL(CS.src, location.href).origin;
  var STORE_KEY = 'aiv_consent_' + SITE;

  /* v1.5 — Microsoft Clarity. Loaded here only where the page has none yet:
     aiventure.ro loads its own (site middleware), aiventure-legal-worker pages have it in <head>.
     No consent yet = Clarity cookieless; the banner choice is passed with consentv2. */
  (function(){
    if (location.hostname.replace(/^www\\./, '') === 'aiventure.ro') return;
    if (window.clarity || document.querySelector('script[src*="clarity.ms/tag/"]')) return;
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "${CLARITY_ID}");
    window.addEventListener('aiv:consent', function(e){
      var c = e && e.detail;
      if (c && window.clarity) window.clarity('consentv2', {
        ad_Storage: c.marketing ? 'granted' : 'denied',
        analytics_Storage: c.analytics ? 'granted' : 'denied'
      });
    });
  })();

  var I18N = ${JSON.stringify(I18N)};
  function detectLang(){
    if (LANG_ATTR !== 'auto' && I18N[LANG_ATTR]) return LANG_ATTR;
    var htmlLang = (document.documentElement.lang || '').slice(0,2).toLowerCase();
    if (I18N[htmlLang]) return htmlLang;
    var nav = (navigator.language || 'en').slice(0,2).toLowerCase();
    return I18N[nav] ? nav : 'en';
  }
  var L = I18N[detectLang()];

  function readStored(){
    try { var v = localStorage.getItem(STORE_KEY); return v ? JSON.parse(v) : null; } catch(e){ return null; }
  }
  function writeStored(choice){
    try { localStorage.setItem(STORE_KEY, JSON.stringify(choice)); } catch(e){}
  }
  function applyConsent(choice){
    window.aivConsent = choice;
    try {
      window.dispatchEvent(new CustomEvent('aiv:consent', { detail: choice }));
    } catch(e){}
  }
  function logConsent(choice){
    try {
      fetch(WORKER_ORIGIN + '/consent', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ site: SITE, choice: choice, ts: new Date().toISOString(),
          lang: detectLang(), gpc: !!navigator.globalPrivacyControl })
      }).catch(function(){});
    } catch(e){}
  }

  var existing = readStored();
  if (existing) { applyConsent(existing); return; }

  // Global Privacy Control: daca browserul semnaleaza GPC, pre-completam refuz
  // pe analytics/marketing dar tot aratam bannerul (utilizatorul poate schimba).
  var gpcActive = !!navigator.globalPrivacyControl;

  var wrap = document.createElement('div');
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-live', 'polite');
  wrap.setAttribute('aria-label', L.title);
  wrap.style.cssText = 'position:fixed!important;left:16px!important;right:16px!important;bottom:16px!important;'
    + 'z-index:2147483000!important;max-width:900px!important;margin:0 auto!important;'
    + 'background:#000!important;color:#fff!important;'
    + 'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif!important;'
    + 'padding:22px 24px!important;border-radius:14px!important;box-shadow:0 8px 40px rgba(0,0,0,.5)!important;'
    + 'font-size:15px!important;line-height:1.6!important;display:block!important;visibility:visible!important;'
    + 'opacity:1!important;text-align:left!important;';

  /* Unele site-uri (ex. cele cu tema dark/light comutabila) au reguli globale
     de tipul html.dark body * { color: ... !important } care suprascriu culorile
     din banner si il fac ilizibil. Injectam un <style> cu specificitate mare,
     limitat strict la interiorul banner-ului, ca sa fim imuni la CSS-ul gazdei. */
  var guardStyle = document.createElement('style');
  guardStyle.textContent =
    '#aiv-consent-banner, #aiv-consent-banner *{color:#fff!important;font-family:inherit!important;'
    + 'box-sizing:border-box!important;text-shadow:none!important;letter-spacing:normal!important;}'
    + '#aiv-consent-banner a{color:' + ACCENT + '!important;text-decoration:underline!important;}'
    + '#aiv-consent-banner button{color:#000!important;background:' + ACCENT + '!important;'
    + 'border:none!important;border-radius:100px!important;padding:12px 28px!important;'
    + 'font-size:15px!important;font-weight:500!important;cursor:pointer!important;'
    + 'line-height:1.2!important;text-transform:none!important;margin:0!important;width:auto!important;}'
    + '#aiv-consent-banner strong{color:#fff!important;font-weight:600!important;}'
    + '#aiv-consent-banner input[type=checkbox]{accent-color:' + ACCENT + '!important;width:18px!important;height:18px!important;}';
  wrap.id = 'aiv-consent-banner';

  function pillBtn(label, primary){
    return '<button type="button" data-act="' + label.act + '" style="'
      + 'padding:12px 28px;border-radius:100px;font-size:15px;font-weight:500;cursor:pointer;border:none;'
      + (primary ? ('background:' + ACCENT + ';color:#000;') : 'background:' + ACCENT + ';color:#000;opacity:.92;')
      + '">' + label.text + '</button>';
  }

  function renderBanner(){
    wrap.innerHTML =
      '<div style="max-width:900px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:16px;justify-content:space-between;">'
      + '<div style="flex:1;min-width:240px;">'
      +   '<strong style="display:block;margin-bottom:4px;">' + L.title + '</strong>'
      +   '<span style="opacity:.75;">' + L.body + '</span> '
      +   '<a href="' + PRIVACY_URL + '" style="color:' + ACCENT + ';text-decoration:underline;">' + L.privacyLink + '</a>'
      + '</div>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0;">'
      +   pillBtn({act:'customize', text:L.customize}, false)
      +   pillBtn({act:'decline', text:L.declineAll}, false)
      +   pillBtn({act:'accept', text:L.acceptAll}, true)
      + '</div>'
      + '</div>';
    wire();
  }

  function renderCustomize(){
    function toggle(id, label, desc, checked, disabled){
      return '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:10px 0;border-top:1px solid rgba(255,255,255,.1);">'
        + '<div><strong style="display:block;font-size:13px;">' + label + (disabled ? ' <span style="opacity:.5;font-weight:400;">(' + L.alwaysOn + ')</span>' : '') + '</strong>'
        + '<span style="opacity:.65;font-size:12px;">' + desc + '</span></div>'
        + '<input type="checkbox" data-cat="' + id + '" ' + (checked ? 'checked' : '') + ' ' + (disabled ? 'disabled' : '')
        + ' style="flex-shrink:0;width:18px;height:18px;accent-color:' + ACCENT + ';margin-top:2px;">'
        + '</div>';
    }
    wrap.innerHTML =
      '<div style="max-width:640px;margin:0 auto;">'
      + '<strong style="display:block;margin-bottom:10px;">' + L.title + '</strong>'
      + toggle('necessary', L.necessary, L.necessaryDesc, true, true)
      + toggle('analytics', L.analytics, L.analyticsDesc, !gpcActive, false)
      + toggle('marketing', L.marketing, L.marketingDesc, !gpcActive, false)
      + '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;">'
      +   pillBtn({act:'back', text:L.back}, false)
      +   pillBtn({act:'save', text:L.save}, true)
      + '</div>'
      + '</div>';
    wire();
  }

  function wire(){
    wrap.querySelectorAll('[data-act]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var act = btn.getAttribute('data-act');
        if (act === 'customize') return renderCustomize();
        if (act === 'back') return renderBanner();
        if (act === 'accept') return finish({ necessary: true, analytics: true, marketing: true });
        if (act === 'decline') return finish({ necessary: true, analytics: false, marketing: false });
        if (act === 'save') {
          var analytics = wrap.querySelector('[data-cat="analytics"]').checked;
          var marketing = wrap.querySelector('[data-cat="marketing"]').checked;
          return finish({ necessary: true, analytics: analytics, marketing: marketing });
        }
      });
    });
  }

  function finish(choice){
    writeStored(choice);
    applyConsent(choice);
    logConsent(choice);
    wrap.remove();
  }

  var mounted = false;
  function mount(){
    if (mounted) return;
    if (!document.body) return;   // inca nu exista body — reincercam
    mounted = true;
    document.head.appendChild(guardStyle);
    document.body.appendChild(wrap);
    renderBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
  // plasa de siguranta: daca ceva a mers prost mai sus, mai incercam o data
  setTimeout(mount, 300);
})();`;
}

/* ---------- contor comun de vizitatori/evenimente, partajat pe toate site-urile ----------
   Nu stocheaza niciodata IP brut. Pentru "vizitatori unici" calculeaza un hash
   SHA-256(ip + user-agent + data + salt) doar tranzitoriu, ca sa deduplice —
   hash-ul insusi devine cheia KV, nu IP-ul. E o aproximare (standard in
   analytics privacy-friendly, gen Cloudflare Web Analytics / Plausible), nu
   un numar bancar-precis. */
async function hashVisitor(ip, ua, salt) {
  const day = new Date().toISOString().slice(0, 10);
  const data = new TextEncoder().encode(`${ip}|${ua}|${day}|${salt}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 24);
}

/* curata o valoare UTM: litere mici, doar a-z 0-9 _ . - ; max 40 caractere */
function cleanUtm(v) {
  return String(v || '').toLowerCase().replace(/[^a-z0-9_.\-]/g, '').slice(0, 40);
}

async function pingVisit(env, site, type, request, utm, ref) {
  if (!env.GDPR_KV) return;
  site = String(site || 'unknown').slice(0, 100);
  type = ['pageview', 'audit_complete'].includes(type) ? type : 'pageview';
  try {
    // total per tip, per site — si un total agregat "all" pentru contorul comun
    for (const scope of [site, 'all']) {
      const key = `stat:${scope}:${type}`;
      const n = Number(await env.GDPR_KV.get(key) || 0) + 1;
      await env.GDPR_KV.put(key, String(n));
    }
    if (type === 'pageview') {
      const ip = request.headers.get('cf-connecting-ip') || '';
      const ua = request.headers.get('user-agent') || '';
      const day = new Date().toISOString().slice(0, 10);
      /* v1.2 — vizitator unic numarat separat pe site si separat global:
         o persoana care viziteaza 3 site-uri = 1 unic in "all", cate 1 pe fiecare site. */
      for (const scope of [site, 'all']) {
        const h = await hashVisitor(ip, ua, scope);
        const uniqKey = `uniq:${scope}:${day}:${h}`;
        const seen = await env.GDPR_KV.get(uniqKey);
        if (!seen) {
          await env.GDPR_KV.put(uniqKey, '1', { expirationTtl: 60 * 60 * 26 });
          const key = `stat:${scope}:unique`;
          const n = Number(await env.GDPR_KV.get(key) || 0) + 1;
          await env.GDPR_KV.put(key, String(n));
        }
      }

      /* v1.1 — surse de trafic: UTM daca exista, altfel hostul de referinta.
         Fara IP, fara date personale; doar etichete de campanie. */
      const u = (utm && typeof utm === 'object') ? utm : {};
      const src = cleanUtm(u.source);
      const med = cleanUtm(u.medium) || '-';
      const cam = cleanUtm(u.campaign) || '-';
      const con = cleanUtm(u.content) || '-';
      const rf = cleanUtm(ref);
      let label = null;
      if (src) label = [src, med, cam, con].join('~');
      else if (rf) label = [rf, 'referrer', '-', '-'].join('~');
      if (label) {
        for (const scope of [site, 'all']) {
          const key = `utm:${scope}:${label}`;
          const n = Number(await env.GDPR_KV.get(key) || 0) + 1;
          await env.GDPR_KV.put(key, String(n));
        }
      }
    }
  } catch {}
}

async function getStatsSummary(env, site) {
  if (!env.GDPR_KV) return { pageviews: 0, uniqueVisitors: 0, auditsRun: 0, note: 'storage unavailable' };
  const scope = site || 'all';
  const [pv, uq, ac] = await Promise.all([
    env.GDPR_KV.get(`stat:${scope}:pageview`).catch(() => null),
    env.GDPR_KV.get(`stat:${scope}:unique`).catch(() => null),
    env.GDPR_KV.get(`stat:${scope}:audit_complete`).catch(() => null),
  ]);
  return { pageviews: Number(pv || 0), uniqueVisitors: Number(uq || 0), auditsRun: Number(ac || 0) };
}

/* v1.1 — tabelul de surse UTM pentru un site sau pentru toate ("all") */
async function getUtmSummary(env, scope) {
  if (!env.GDPR_KV) return { scope, rows: [], total: 0, note: 'storage unavailable' };
  const prefix = `utm:${scope}:`;
  const listed = await env.GDPR_KV.list({ prefix, limit: 1000 });
  const rows = await Promise.all(listed.keys.map(async k => {
    const parts = k.name.slice(prefix.length).split('~');
    const visits = Number(await env.GDPR_KV.get(k.name).catch(() => 0) || 0);
    return { source: parts[0] || '', medium: parts[1] || '-', campaign: parts[2] || '-', content: parts[3] || '-', visits };
  }));
  rows.sort((a, b) => b.visits - a.visits);
  return { scope, total: rows.reduce((s, r) => s + r.visits, 0), rows };
}

function buildStatsScript() {
  return `(function(){
  var CS = document.currentScript;
  if (!CS) return;
  var SITE = CS.getAttribute('data-site') || location.hostname;
  var WORKER_ORIGIN = new URL(CS.src, location.href).origin;
  var SCOPE = CS.getAttribute('data-scope') || 'all';

  function qp(n){
    try { return new URLSearchParams(location.search).get(n) || ''; } catch(e){ return ''; }
  }
  var utm = { source: qp('utm_source'), medium: qp('utm_medium'), campaign: qp('utm_campaign'), content: qp('utm_content') };
  var ref = '';
  try {
    if (document.referrer) {
      var rh = new URL(document.referrer).hostname.replace(/^www\\./, '');
      if (rh && rh !== location.hostname.replace(/^www\\./, '')) ref = rh;
    }
  } catch(e){}

  fetch(WORKER_ORIGIN + '/stats/ping', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ site: SITE, type: 'pageview', utm: utm, ref: ref })
  }).catch(function(){});

  window.aivStats = window.aivStats || {};
  window.aivStats.ping = function(type){
    fetch(WORKER_ORIGIN + '/stats/ping', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ site: SITE, type: type || 'audit_complete' })
    }).catch(function(){});
  };

  function animate(el, to){
    var from = 0, dur = 1200, start = null;
    function step(ts){
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      el.textContent = Math.floor(from + (to - from) * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function renderWidgets(){
    var nodes = document.querySelectorAll('[data-aiv-stats]');
    if (!nodes.length) return;
    fetch(WORKER_ORIGIN + '/stats/summary?scope=' + encodeURIComponent(SCOPE))
      .then(function(r){ return r.json(); })
      .then(function(s){
        nodes.forEach(function(el){
          var metric = el.getAttribute('data-aiv-stats');
          var val = metric === 'pageviews' ? s.pageviews : metric === 'unique' ? s.uniqueVisitors
            : metric === 'audits' ? s.auditsRun : s.pageviews;
          animate(el, val || 0);
        });
      }).catch(function(){});
  }
  /* v1.6 — linia de contor live, chiar deasupra footer-ului (doar unde pagina nu are deja un contor) */
  var BAR_TXT = {
    ro: { v: 'vizite', u: 'vizitatori unici', a: 'audituri', net: 'în rețeaua AiVenture', at: 'citit la', loc: 'ro-RO' },
    en: { v: 'visits', u: 'unique visitors', a: 'audits', net: 'across the AiVenture network', at: 'read at', loc: 'en-GB' },
    fr: { v: 'visites', u: 'visiteurs uniques', a: 'audits', net: 'sur le réseau AiVenture', at: 'relevé le', loc: 'fr-FR' }
  };
  function renderBar(){
    if (document.querySelector('[data-aiv-stats]') || document.getElementById('aiv-stats-bar')) return;
    var lg = (document.documentElement.lang || 'en').slice(0,2).toLowerCase();
    var T = BAR_TXT[lg] || BAR_TXT.en;
    fetch(WORKER_ORIGIN + '/stats/summary?scope=' + encodeURIComponent(SCOPE))
      .then(function(r){ return r.json(); })
      .then(function(s){
        if (!s || !s.pageviews || document.getElementById('aiv-stats-bar')) return;
        var n = function(x){ return Number(x || 0).toLocaleString(T.loc); };
        var now = new Date();
        var when;
        try {
          when = now.toLocaleString(T.loc, { timeZone: 'Europe/Bucharest', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        } catch(e){ when = now.toISOString().slice(0,16).replace('T',' '); }
        var bar = document.createElement('div');
        bar.id = 'aiv-stats-bar';
        bar.setAttribute('role', 'note');
        bar.style.cssText = 'display:block;clear:both;text-align:center;font-size:13px;line-height:1.6;padding:10px 16px;margin:0;opacity:.85;';
        bar.innerHTML = '<strong>' + n(s.pageviews) + '</strong> ' + T.v + ' · <strong>' + n(s.uniqueVisitors) + '</strong> ' + T.u
          + ' · <strong>' + n(s.auditsRun) + '</strong> ' + T.a + ' — ' + T.net
          + ' · <time datetime="' + now.toISOString() + '">' + T.at + ' ' + when + '</time>';
        var footers = document.querySelectorAll('footer');
        var anchor = footers.length ? footers[footers.length - 1] : document.getElementById('aiventure-legal-strip');
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(bar, anchor);
        else document.body.appendChild(bar);
      }).catch(function(){});
  }
  function boot(){ renderWidgets(); renderBar(); }
  if (document.readyState !== 'loading') boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();`;
}

/* ---------- EDGE INJECTOR ----------
   Cand acest Worker e atasat ca Route pe un domeniu (ex. aiventure.ro/*),
   cererea ajunge aici in loc sa mearga direct la origine. Luam raspunsul
   real de la origine si injectam cele doua scripturi inainte de </body>.
   Nu se atinge niciun fisier sursa al site-ului, si merge pe oricate
   domenii, doar adaugand cate o Route — fara alt deploy.

   Domeniul propriu al Worker-ului (gdpr.aiventure.ro) NU trece prin
   injector — acolo se servesc /gdpr.js, /stats.js si restul rutelor API. */
const WORKER_OWN_HOSTS = ['gdpr.aiventure.ro'];

const SITE_CONFIG = {
  'aiventure.ro':  { accent: '#f5c518', privacy: '/legal/' },
  '3webobs.com':    { accent: '#f5c518', privacy: '/gdpr.html' },
  'ecbtax.com':      { accent: '#f5c518', privacy: '/privacy-policy.html' },
  'eu-ai-act.ro':    { accent: '#f0c14b', privacy: '/legal' },
  '5thelement.ai':   { accent: '#f5c518', privacy: '/legal' },
  'eu-112.ro':       { accent: '#f0c14b', privacy: '/legal' },
  'eu-112.eu':       { accent: '#f0c14b', privacy: '/legal' },
  '1clic-ia.eu':     { accent: '#f5c518', privacy: '/legal' },
  'ai-lens.eu':      { accent: '#f5c518', privacy: '/legal' },
  'aiventure.uk':    { accent: '#f5c518', privacy: '/legal' },
};
const DEFAULT_SITE_CONFIG = { accent: '#f5c518', privacy: '/' };

/* ---------- v1.4 — linia legala ----------
   Apare doar pe gazdele din STRIP_HOSTS, unde acest Worker tine ruta "domeniu/*" si deci aiventure-footer
   nu poate rula. Continutul vine din aiventure-legal-worker (sursa unica), de pe alta zona (firmsfinder.eu),
   ca sa nu depindem de niciun binding. Esec = pagina fara linie, nu pagina stricata. */
const STRIP_HOSTS = ['aiventure.ro', '5thelement.ai'];
const STRIP_MARKER = 'aiventure-legal-strip';

async function getStrip(host, lang) {
  try {
    // v1.6: limba liniei legale urmează limba paginii (/en/ → en, /fr/ → fr), nu doar domeniul
    const r = await fetch('https://firmsfinder.eu/legal/strip.html?host=' + encodeURIComponent(host) + (lang ? '&lang=' + lang : ''));
    if (!r.ok) return '';
    const t = await r.text();
    return t.includes(STRIP_MARKER) ? t : '';
  } catch (e) { return ''; }
}

class ScriptInjector {
  constructor(host, workerOrigin, stripHtml) {
    this.host = host;
    this.workerOrigin = workerOrigin;
    this.stripHtml = stripHtml || '';
  }
  element(el) {
    const cfg = SITE_CONFIG[this.host] || DEFAULT_SITE_CONFIG;
    let tag =
      `<script src="${this.workerOrigin}/gdpr.js" data-site="${this.host}" data-lang="auto"` +
      ` data-accent="${cfg.accent}" data-privacy-url="${cfg.privacy}" defer></script>` +
      `<script src="${this.workerOrigin}/stats.js" data-site="${this.host}" data-scope="all" defer></script>`;
    if (this.stripHtml) tag = this.stripHtml + tag;
    el.append(tag, { html: true });
  }
}

/* Originea reala, DETECTATA AUTOMAT — fara lista de domenii.

   Problema: o ruta pe `site.ro/*` trimite catre acest Worker ORICE cerere
   spre acel host, inclusiv cererea pe care Worker-ul o face el insusi ca sa
   ia pagina. Bucla; Cloudflare o taie tacut (0 subrequests, pagina neatinsa).

   Solutia fara configurare: adaugam un header propriu la cererea de origine.
   Cand cererea revine in Worker (pentru ca ruta o prinde din nou), vedem
   header-ul, stim ca e propria noastra cerere, si o lasam sa treaca direct
   la origine fara sa mai injectam — se rupe bucla exact o data, iar
   raspunsul real ajunge inapoi la prima invocare, care face injectia.

   Rezultat: pentru orice site nou e suficienta ruta. Zero cod de schimbat. */
const LOOP_GUARD = 'x-aiv-injector-pass';

async function handleInjection(request, host) {
  /* A doua trecere: cererea noastra proprie s-a intors prin ruta.
     O lasam sa mearga la origine fara injectie — asa se rupe bucla. */
  if (request.headers.get(LOOP_GUARD)) {
    return fetch(request, { cf: { cacheEverything: false } });
  }

  /* Prima trecere. Construim explicit o cerere noua cu headerele copiate
     manual — `new Request(request)` nu garanteaza pastrarea headerelor
     custom in toate contextele, si atunci guard-ul se pierde si bucla
     nu se mai rupe niciodata (worker apelat, dar pagina neinjectata). */
  const headers = new Headers();
  for (const [k, v] of request.headers) headers.set(k, v);
  headers.set(LOOP_GUARD, '1');

  const originRequest = new Request(request.url, {
    method: request.method,
    headers: headers,
    body: (request.method === 'GET' || request.method === 'HEAD') ? undefined : request.body,
    redirect: 'manual',
  });

  let originResponse;
  try {
    originResponse = await fetch(originRequest);
  } catch (e) {
    return fetch(request);   // orice esec: servim pagina originala, nemodificata
  }

  const contentType = originResponse.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) return originResponse;

  const pagePath = new URL(request.url).pathname;
  const pageLang = pagePath.startsWith('/en/') ? 'en' : pagePath.startsWith('/fr/') ? 'fr' : '';
  const stripHtml = STRIP_HOSTS.includes(host) ? await getStrip(host, pageLang) : '';
  let stamp = '';
  if (host === 'aiventure.ro' && request.method === 'GET' && originResponse.status === 200) {
    try {
      const sitemap = await fetch('https://aiventure-k5w.pages.dev/sitemap.xml', { redirect: 'manual' });
      if (sitemap.ok) {
        const xml = await sitemap.text();
        const norm = u => new URL(u).pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
        for (const entry of xml.match(/<url(?:\s[^>]*)?>[\s\S]*?<\/url>/gi) || []) {
          const loc = entry.match(/<loc>\s*([^<]+)\s*<\/loc>/i)?.[1]?.trim();
          if (!loc || new URL(loc).hostname !== host || norm(loc) !== norm(request.url)) continue;
          const value = entry.match(/<lastmod>\s*([^<]+)\s*<\/lastmod>/i)?.[1]?.trim() || '';
          if (/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2}))?$/.test(value) && Number.isFinite(Date.parse(value))) stamp = value;
          break;
        }
      }
    } catch (_) {}
  }
  const rewriter = new HTMLRewriter();
  if (stamp) {
    const path = new URL(request.url).pathname;
    const displayStamp = stamp.includes('T') ? new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(stamp)) : stamp;
    const label = path.startsWith('/en/') ? 'Last updated' : path.startsWith('/fr/') ? 'Dernière mise à jour' : 'Actualizat';
    rewriter.on('#aiv-lastmod', { element(el) { el.remove(); } });
    rewriter.on('body > header', { element(el) { el.after('<div id="aiv-lastmod" style="display:block;text-align:right;padding:2px 16px;font:12px/1.5 system-ui,sans-serif;overflow-wrap:anywhere">'+label+': <time datetime="'+stamp+'">'+displayStamp+'</time></div>', {html:true}); } });
  }
  return rewriter
    .on('body', new ScriptInjector(host, 'https://gdpr.aiventure.ro', stripHtml))
    .transform(originResponse);
}

/* ---------- CEAS PENTRU ALTE PROIECTE ----------
   Acest Worker e un Worker adevarat, deci SUPORTA Cron Triggers. Proiectele
   de tip Pages (ex. 3webobs.com) nu suporta. Deci el se trezeste la ora
   stabilita si le apeleaza endpointul /cron-tick, cu un secret comun.

   Adaugarea unui proiect nou: o linie in TICK_TARGETS. Nimic altceva. */
const TICK_TARGETS = [
  { name: '3webobs', url: 'https://3webobs.com/cron-tick' },
];

async function runTicks(env) {
  const results = [];
  for (const t of TICK_TARGETS) {
    const started = Date.now();
    try {
      const r = await fetch(t.url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-cron-secret': env.CRON_SECRET || '',
        },
      });
      let body = null;
      try { body = await r.json(); } catch {}
      results.push({ target: t.name, status: r.status, ms: Date.now() - started, body });
    } catch (e) {
      results.push({ target: t.name, error: String(e && e.message || e), ms: Date.now() - started });
    }
  }
  return results;
}

function buildDashboard() {
  return `<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>AIVENTURE — Panou de control</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0b0b0c;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.5}
.wrap{max-width:1100px;margin:0 auto;padding:32px 20px 80px}
h1{font-size:22px;margin:0 0 4px}
.sub{font-size:13px;opacity:.55;margin:0 0 28px}
.gate{max-width:380px;margin:80px auto;text-align:center}
.gate input{width:100%;padding:12px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:#141416;color:#fff;font-size:15px;margin-bottom:12px}
button{padding:11px 22px;border-radius:100px;border:none;background:#f5c518;color:#000;font-size:14px;font-weight:600;cursor:pointer}
button.ghost{background:transparent;color:#f5c518;border:1px solid #f5c518}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-bottom:32px}
.card{border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:16px 18px;background:#141416}
.card .k{font-size:10px;text-transform:uppercase;letter-spacing:.06em;opacity:.5;margin-bottom:6px}
.card .v{font-size:28px;font-weight:700;line-height:1}
h2{font-size:15px;margin:28px 0 12px;font-weight:600}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.06em;opacity:.5;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.12);font-weight:600}
td{padding:9px 10px;border-bottom:1px solid rgba(255,255,255,.06);vertical-align:top}
tr:hover td{background:rgba(255,255,255,.03)}
td a{color:#5eb4ff;text-decoration:none;word-break:break-all}
td a:hover{text-decoration:underline}
.toolbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
.toolbar input,.toolbar select{padding:9px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.15);background:#141416;color:#fff;font-size:13px}
.toolbar input{flex:1;min-width:180px}
.muted{opacity:.5;font-size:12px}
.err{color:#ff6b6b;font-size:13px;margin-top:10px}
.tag{display:inline-block;padding:2px 8px;border-radius:20px;font-size:10px;background:rgba(245,197,24,.15);color:#f5c518}
@media(max-width:640px){.wrap{padding:20px 14px 60px}th:nth-child(3),td:nth-child(3){display:none}}
</style></head>
<body>
<div id="gate" class="gate">
  <h1>Panou de control</h1>
  <p class="sub">Introdu parola de acces</p>
  <input id="pw" type="password" placeholder="parola" autocomplete="current-password">
  <button onclick="enter()">Intră</button>
  <div id="gate-err" class="err"></div>
</div>

<div id="app" class="wrap" style="display:none">
  <h1>Panou de control AIVENTURE</h1>
  <p class="sub" id="stamp"></p>

  <div class="cards" id="cards"></div>

  <h2>Statistici pe site</h2>
  <table id="sites"><thead><tr>
    <th>Site</th><th>Vizite</th><th>Vizitatori unici</th><th>Audituri</th><th>URL-uri</th><th>Consimțăminte</th>
  </tr></thead><tbody></tbody></table>

  <h2>Surse de trafic (UTM și site-uri de referință)</h2>
  <div class="toolbar">
    <select id="usite" onchange="loadUtm()"><option value="all">Toate site-urile</option></select>
    <button class="ghost" onclick="loadUtm()">Reîmprospătează</button>
  </div>
  <table id="utm"><thead><tr>
    <th>Sursă</th><th>Canal</th><th>Campanie</th><th>Conținut</th><th>Vizite</th>
  </tr></thead><tbody></tbody></table>
  <p class="muted" id="utmnote"></p>

  <h2>URL-uri introduse</h2>
  <div class="toolbar">
    <input id="q" placeholder="Caută un URL…" oninput="render()">
    <select id="fsite" onchange="render()"><option value="">Toate site-urile</option></select>
    <button class="ghost" onclick="exportCsv()">Descarcă CSV</button>
    <button class="ghost" onclick="load()">Reîmprospătează</button>
  </div>
  <table id="urls"><thead><tr>
    <th>URL introdus</th><th>Pe site-ul</th><th>Tip</th><th>Data și ora</th>
  </tr></thead><tbody></tbody></table>
  <p class="muted" id="count"></p>
</div>

<script>
var KEY='', DATA=null;
function enter(){
  KEY=document.getElementById('pw').value.trim();
  if(!KEY) return;
  load(true);
}
document.getElementById('pw').addEventListener('keypress',function(e){ if(e.key==='Enter') enter(); });

function load(first){
  fetch('/dashboard/data?key='+encodeURIComponent(KEY))
    .then(function(r){ return r.json(); })
    .then(function(j){
      if(j.error){
        document.getElementById('gate-err').textContent = j.error;
        return;
      }
      DATA=j;
      try{ localStorage.setItem('aiv_dash_key', KEY); }catch(e){}
      document.getElementById('gate').style.display='none';
      document.getElementById('app').style.display='block';
      document.getElementById('stamp').textContent='Actualizat: '+new Date().toLocaleString('ro-RO');
      renderCards(); renderSites(); fillSiteFilter(); fillUtmSites(); loadUtm(); render();
    })
    .catch(function(e){ document.getElementById('gate-err').textContent='Eroare de rețea: '+e.message; });
}

function renderCards(){
  var t=DATA.totals;
  var items=[['Vizite totale',t.pageviews],['Vizitatori unici',t.uniqueVisitors],
             ['Audituri rulate',t.auditsRun],['URL-uri înregistrate',t.urls],['Consimțăminte',t.consents]];
  document.getElementById('cards').innerHTML = items.map(function(i){
    return '<div class="card"><div class="k">'+i[0]+'</div><div class="v">'+(i[1]||0).toLocaleString('ro-RO')+'</div></div>';
  }).join('');
}

function renderSites(){
  var tb=document.querySelector('#sites tbody'); tb.innerHTML='';
  var names=Object.keys(DATA.sites).sort();
  if(!names.length){ tb.innerHTML='<tr><td colspan="6" class="muted">Niciun site cu date încă.</td></tr>'; return; }
  names.forEach(function(n){
    var s=DATA.sites[n];
    tb.innerHTML+='<tr><td><strong>'+esc(n)+'</strong></td><td>'+(s.pageviews||0)+'</td><td>'+(s.unique||0)+
      '</td><td>'+(s.audits||0)+'</td><td>'+(s.urls||0)+'</td><td>'+(s.consents||0)+'</td></tr>';
  });
}

function fillSiteFilter(){
  var sel=document.getElementById('fsite');
  var seen={};
  DATA.entries.forEach(function(e){ if(e.site) seen[e.site]=1; });
  sel.innerHTML='<option value="">Toate site-urile</option>'+
    Object.keys(seen).sort().map(function(s){ return '<option value="'+esc(s)+'">'+esc(s)+'</option>'; }).join('');
}

function fillUtmSites(){
  var sel=document.getElementById('usite');
  var cur=sel.value||'all';
  sel.innerHTML='<option value="all">Toate site-urile</option>'+
    Object.keys(DATA.sites).sort().map(function(s){ return '<option value="'+esc(s)+'">'+esc(s)+'</option>'; }).join('');
  sel.value=cur;
}

function loadUtm(){
  var scope=document.getElementById('usite').value||'all';
  fetch('/stats/utm?scope='+encodeURIComponent(scope))
    .then(function(r){ return r.json(); })
    .then(function(j){
      var tb=document.querySelector('#utm tbody'); tb.innerHTML='';
      if(!j.rows || !j.rows.length){
        tb.innerHTML='<tr><td colspan="5" class="muted">Nicio sursă înregistrată încă pentru această selecție.</td></tr>';
        document.getElementById('utmnote').textContent='';
        return;
      }
      j.rows.forEach(function(r){
        tb.innerHTML+='<tr><td><strong>'+esc(r.source)+'</strong></td><td>'+esc(r.medium)+'</td><td>'+esc(r.campaign)+
          '</td><td>'+esc(r.content)+'</td><td>'+(r.visits||0)+'</td></tr>';
      });
      document.getElementById('utmnote').textContent=j.total+' sosiri cu sursă cunoscută ('+scope+'). Numără doar paginile deschise prin link cu UTM sau venite de pe alt site.';
    })
    .catch(function(e){ document.getElementById('utmnote').textContent='Eroare: '+e.message; });
}

function filtered(){
  var q=(document.getElementById('q').value||'').toLowerCase();
  var site=document.getElementById('fsite').value;
  return DATA.entries.filter(function(e){
    if(site && e.site!==site) return false;
    if(q && (e.url||'').toLowerCase().indexOf(q)===-1) return false;
    return true;
  });
}

function render(){
  var rows=filtered();
  var tb=document.querySelector('#urls tbody'); tb.innerHTML='';
  if(!rows.length){ tb.innerHTML='<tr><td colspan="4" class="muted">Niciun URL înregistrat încă. Se completează automat la fiecare audit.</td></tr>'; }
  else rows.forEach(function(e){
    var d=e.ts? new Date(e.ts).toLocaleString('ro-RO') : '—';
    tb.innerHTML+='<tr><td><a href="'+esc(e.url)+'" target="_blank" rel="noopener">'+esc(e.url)+'</a></td>'+
      '<td>'+esc(e.site||'—')+'</td><td><span class="tag">'+esc(e.type||'audit')+'</span></td><td>'+d+'</td></tr>';
  });
  document.getElementById('count').textContent=rows.length+' din '+DATA.entries.length+' înregistrări afișate';
}

function exportCsv(){
  var rows=filtered();
  var csv='URL,Site,Tip,Data\\n'+rows.map(function(e){
    return '"'+(e.url||'').replace(/"/g,'""')+'","'+(e.site||'')+'","'+(e.type||'')+'","'+(e.ts||'')+'"';
  }).join('\\n');
  var b=new Blob([csv],{type:'text/csv;charset=utf-8'});
  var a=document.createElement('a');
  a.href=URL.createObjectURL(b);
  a.download='aiventure-urls-'+new Date().toISOString().slice(0,10)+'.csv';
  a.click();
}

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

// daca parola a fost salvata anterior, intram direct
try{ var saved=localStorage.getItem('aiv_dash_key'); if(saved){ KEY=saved; load(true); } }catch(e){}
</script>
</body></html>`;
}

export default {
  /* Apelat automat de Cloudflare la fiecare declansare de cron.
     Nu poate fi apelat din exterior — doar de platforma. */
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runTicks(env));
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const host = url.hostname.replace(/^www\./, '');

    /* daca cererea vine de pe un domeniu ROUTAT (un site real, nu domeniul
       propriu al Worker-ului), trecem in modul injector si nu atingem API-ul */
    const isOwnHost = WORKER_OWN_HOSTS.includes(host) || host.endsWith('.workers.dev');
    if (!isOwnHost) {
      return handleInjection(request, host);
    }

    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });

    if (url.pathname === '/gdpr.js') {
      return new Response(buildScript(), {
        headers: { 'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': 'public, max-age=300', ...CORS },
      });
    }

    if (url.pathname === '/consent' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'invalid json' }, 400); }
      const site = String(body.site || 'unknown').slice(0, 100);
      const record = {
        site, choice: body.choice || {}, lang: body.lang || 'en',
        gpc: !!body.gpc, ts: new Date().toISOString(),
        country: request.headers.get('cf-ipcountry') || 'unknown', // fara IP brut — doar tara, suficient pentru evidenta
      };
      if (env.GDPR_KV) {
        try {
          const key = `consent:${site}:${Date.now()}:${crypto.randomUUID().slice(0, 8)}`;
          await env.GDPR_KV.put(key, JSON.stringify(record), { expirationTtl: 60 * 60 * 24 * 400 }); // ~13 luni
          const countKey = `count:${site}`;
          const n = Number(await env.GDPR_KV.get(countKey) || 0) + 1;
          await env.GDPR_KV.put(countKey, String(n));
        } catch {}
      }
      return json({ ok: true });
    }

    if (url.pathname === '/consent/count') {
      const site = url.searchParams.get('site');
      if (!site || !env.GDPR_KV) return json({ error: 'site param required, or storage unavailable' }, 400);
      let n = 0;
      try { n = Number(await env.GDPR_KV.get(`count:${site}`) || 0); } catch {}
      return json({ site, totalConsentEvents: n });
    }

    /* contor comun — vizite, vizitatori unici, audituri rulate, pe toate site-urile */
    /* declansare manuala a ceasului, pentru testare — acelasi secret ca la cron.
       Fara el nu ai cum sa verifici ca merge decat asteptand o ora. */
    if (url.pathname === '/cron/run' && request.method === 'POST') {
      if (!env.CRON_SECRET) return json({ error: 'CRON_SECRET nu e configurat pe acest Worker' }, 503);
      if (request.headers.get('x-cron-secret') !== env.CRON_SECRET) return json({ error: 'unauthorized' }, 401);
      const results = await runTicks(env);
      return json({ ok: true, triggeredManually: true, results });
    }

    if (url.pathname === '/stats.js') {
      return new Response(buildStatsScript(), {
        headers: { 'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': 'public, max-age=300', ...CORS },
      });
    }

    if (url.pathname === '/stats/ping' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'invalid json' }, 400); }
      await pingVisit(env, body.site, body.type, request, body.utm, body.ref);
      return json({ ok: true });
    }

    if (url.pathname === '/stats/summary') {
      const scope = url.searchParams.get('scope') || url.searchParams.get('site') || 'all';
      const summary = await getStatsSummary(env, scope === 'all' ? null : scope);
      return json(summary);
    }

    /* v1.1 — surse de trafic (UTM / referrer), pe site sau pe toate */
    if (url.pathname === '/stats/utm') {
      const scope = url.searchParams.get('scope') || url.searchParams.get('site') || 'all';
      try { return json(await getUtmSummary(env, scope)); }
      catch (e) { return json({ error: 'utm read failed', detail: String(e) }, 500); }
    }

    /* registru comun — fiecare URL introdus pe orice site AIVENTURE, per site.
       Nu e date personale ale vizitatorului — e URL-ul tinta (business data:
       ce domeniu a fost auditat/introdus), util pentru analiza de utilizare
       pe tot portofoliul. IP-ul vizitatorului NU e stocat aici. */
    if (url.pathname === '/registry/log' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return json({ error: 'invalid json' }, 400); }
      const site = String(body.site || 'unknown').slice(0, 100);
      const targetUrl = String(body.url || '').slice(0, 500);
      const type = String(body.type || 'audit').slice(0, 50);
      if (!targetUrl) return json({ error: 'url is required' }, 400);
      if (env.GDPR_KV) {
        try {
          const ts = Date.now();
          const key = `reg:${site}:${ts}:${crypto.randomUUID().slice(0, 8)}`;
          await env.GDPR_KV.put(key, JSON.stringify({ site, url: targetUrl, type, ts: new Date(ts).toISOString() }),
            { expirationTtl: 60 * 60 * 24 * 400 });
          const countKey = `regcount:${site}`;
          const n = Number(await env.GDPR_KV.get(countKey) || 0) + 1;
          await env.GDPR_KV.put(countKey, String(n));
          const countKeyAll = `regcount:all`;
          const na = Number(await env.GDPR_KV.get(countKeyAll) || 0) + 1;
          await env.GDPR_KV.put(countKeyAll, String(na));
        } catch {}
      }
      return json({ ok: true });
    }

    /* ---------- DASHBOARD ----------
       Datele existau deja (registru, contor, consimtaminte) dar se puteau citi
       doar cu fetch din consola. Aceasta e pagina pentru oameni: tabel,
       cautare, statistici si export CSV. Protejata cu aceeasi parola ca
       restul, ca sa nu fie publica. */
    if (url.pathname === '/dashboard') {
      return new Response(buildDashboard(), {
        headers: { 'Content-Type': 'text/html; charset=utf-8', ...CORS },
      });
    }

    /* datele agregate pentru dashboard, intr-un singur apel */
    if (url.pathname === '/dashboard/data') {
      const key = url.searchParams.get('key') || request.headers.get('x-cron-secret') || '';
      if (!env.CRON_SECRET) return json({ error: 'nu e configurata nicio parola de acces (CRON_SECRET)' }, 503);
      if (key !== env.CRON_SECRET) return json({ error: 'parola gresita' }, 401);
      if (!env.GDPR_KV) return json({ error: 'stocarea nu e configurata' }, 503);

      const out = { sites: {}, totals: { pageviews: 0, uniqueVisitors: 0, auditsRun: 0, urls: 0, consents: 0 }, entries: [] };
      try {
        /* toate URL-urile inregistrate, din toate site-urile */
        const listed = await env.GDPR_KV.list({ prefix: 'reg:', limit: 1000 });
        const keys = listed.keys.map(k => k.name).sort().reverse().slice(0, 500);
        for (const k of keys) {
          const v = await env.GDPR_KV.get(k);
          if (!v) continue;
          try { out.entries.push(JSON.parse(v)); } catch {}
        }
        out.totals.urls = out.entries.length;

        /* statistici per site + total */
        const statList = await env.GDPR_KV.list({ prefix: 'stat:', limit: 1000 });
        for (const k of statList.keys) {
          const parts = k.name.split(':');         // stat:<scope>:<metric>
          if (parts.length < 3) continue;
          const scope = parts[1], metric = parts[2];
          const val = Number(await env.GDPR_KV.get(k.name) || 0);
          if (scope === 'all') {
            if (metric === 'pageview') out.totals.pageviews = val;
            else if (metric === 'unique') out.totals.uniqueVisitors = val;
            else if (metric === 'audit_complete') out.totals.auditsRun = val;
          } else {
            out.sites[scope] = out.sites[scope] || { pageviews: 0, unique: 0, audits: 0, consents: 0, urls: 0 };
            if (metric === 'pageview') out.sites[scope].pageviews = val;
            else if (metric === 'unique') out.sites[scope].unique = val;
            else if (metric === 'audit_complete') out.sites[scope].audits = val;
          }
        }

        /* consimtaminte GDPR per site */
        const cList = await env.GDPR_KV.list({ prefix: 'count:', limit: 500 });
        for (const k of cList.keys) {
          const site = k.name.slice('count:'.length);
          const val = Number(await env.GDPR_KV.get(k.name) || 0);
          out.sites[site] = out.sites[site] || { pageviews: 0, unique: 0, audits: 0, consents: 0, urls: 0 };
          out.sites[site].consents = val;
          out.totals.consents += val;
        }

        /* cate URL-uri per site */
        for (const e of out.entries) {
          if (!e.site) continue;
          out.sites[e.site] = out.sites[e.site] || { pageviews: 0, unique: 0, audits: 0, consents: 0, urls: 0 };
          out.sites[e.site].urls++;
        }
      } catch (e) {
        return json({ error: 'citire esuata', detail: String(e) }, 500);
      }
      return json(out);
    }

    if (url.pathname === '/registry/list') {
      const site = url.searchParams.get('site');
      if (!site || !env.GDPR_KV) return json({ error: 'site param required, or storage unavailable' }, 400);
      const limit = Math.min(100, Number(url.searchParams.get('limit') || 20));
      try {
        const listed = await env.GDPR_KV.list({ prefix: `reg:${site}:`, limit: 1000 });
        const keys = listed.keys.map(k => k.name).sort().reverse().slice(0, limit);
        const entries = [];
        for (const k of keys) {
          const v = await env.GDPR_KV.get(k);
          if (v) { try { entries.push(JSON.parse(v)); } catch {} }
        }
        const total = Number(await env.GDPR_KV.get(`regcount:${site}`) || 0);
        return json({ site, total, entries });
      } catch (e) {
        return json({ error: 'list failed', detail: String(e) }, 500);
      }
    }

    return json({
      service: 'AIVENTURE Shared Infrastructure Worker',
      usage: {
        gdpr: 'GET /gdpr.js to embed the consent banner, POST /consent to log (called automatically)',
        stats: 'GET /stats.js to embed the visitor counter, POST /stats/ping (called automatically), GET /stats/summary?scope=all|<site>, GET /stats/utm?scope=all|<site>',
        registry: 'POST /registry/log {site,url,type} to log a submitted URL, GET /registry/list?site=<site>&limit=N to read it back',
      },
      languages: Object.keys(I18N),
    });
  },
};
