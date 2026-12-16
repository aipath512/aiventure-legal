# aiventure-legal

Sursa unică a paginii juridice `/legal/` (RO, EN, FR), cu 14 documente ca secțiuni cu ancore (`/legal/#terms` etc.) pentru toate domeniile rețelei AiVenture, plus fragmentul `/legal/strip.html` folosit de celelalte Worker-e.

- Cod: `src/index.js` (Cloudflare Worker `aiventure-legal-worker`, versiune curentă în primul rând de comentariu).
- Datele firmei (denumire, CUI, adresă, contact) sunt în `FIRM_DEFAULTS`; se schimbă într-un singur loc.
- `LEGAL_DATE` trebuie să fie egală cu `<lastmod>` al paginii `/legal/` din `sitemap.xml` al fiecărui site. Se schimbă doar când textele se schimbă efectiv.
- Rutele `<domeniu>/legal/*` sunt configurate în Cloudflare, nu în acest repo.

## aiventure-gdpr (folder `gdpr/`)
- Codul Worker-ului `aiventure-gdpr` (banner GDPR, contor `stats.js`, panoul `/dashboard`, injector pe rutele `domeniu/*`) stă în `gdpr/worker.js`.
- La merge pe `main`, `.github/workflows/gdpr-deploy.yml` publică **doar codul**; KV, secrete, rute, domeniul `gdpr.aiventure.ro` și cron-ul rămân cum sunt în Cloudflare.
- v1.6 (2026-12-08): linie de contor live (vizite · vizitatori unici · audituri, rețea) deasupra footer-ului pe toate paginile, cu data și ora citirii.
- v1.5 (2026-12-08): Clarity `zpdrkbhu2x` încărcat din `gdpr.js` pe paginile care nu îl au deja (nu pe aiventure.ro, care îl are din middleware).

## Versiuni
- v2.0 (2026-10-26): o singură pagină `/legal/` cu 14 secțiuni și cuprins; vechile `/legal/<slug>` → 301 la `/legal/#<slug>`; subsolul trimite la ancore; `LEGAL_DATE` 2026-10-26; ecbtax.com, floride-e2.com și aiventure.uk scoase din cod.
- v1.10 (2026-10-20): adresa „Pustnicul”, fără `primaryImageOfPage`, linkuri cu `/` final, descrieri fără „…” la mijlocul propoziției.
