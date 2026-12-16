// LEGAL + RETEA WORKER v3.22 - 2026-12-14 · sesiunea 0008H (v3.22: the founder's name is no longer shown in the shared footer — it stays on the /despre/ page and in schema.org; footer keeps books, publications, directories, networks; personal LinkedIn labelled 'LinkedIn (fondator)')
// LEGAL + RETEA WORKER v3.21 - 2026-12-14 · sesiunea 0008H (v3.21: schema.org graph = Organization + Person (Founder & CEO) + Books + Zenodo publications, author ↔ @reverse.author; footer shows 'Dan Ionescu — Founder & CEO'; LinkedIn 138484430 + showcase 112224768 in sameAs)
// LEGAL + RETEA WORKER v3.20 - 2026-12-14 (v3.20: footer — the founder's LinkedIn is labelled 'LinkedIn personal', distinct from the company 'LinkedIn' under Rețele)
// LEGAL + RETEA WORKER v3.19 - 2026-12-14 (v3.19: footer 'Publicații' shows each publication's own short title — was 'TR-001' on every DOI, so zenodo.25105697 (CUM ALEGE AI? v0.2.5) carried TR-001's name)
// LEGAL + RETEA WORKER v3.17 - 2026-12-08 (v3.17: Microsoft Clarity (project zpdrkbhu2x) injected once in <head> on every network page and on /legal/; consent passed to Clarity via consentv2 from the AiVenture GDPR banner (analytics -> analytics_Storage, marketing -> ad_Storage); cookie policy RO/EN/FR mentions Clarity)
// LEGAL + RETEA WORKER v3.16 - 2026-12-07 (v3.16: footer gets a third row 'Referințe' read from identity master .referinte: founder/author, books, publications, directories, social networks, /despre/ + /presa/; directories + ORCID added to Organization sameAs)
// LEGAL + RETEA WORKER v3.15 - 2026-12-07 (v3.15: public e-mail per domain: contact@aiventure.ro everywhere, contact@5thelement.ai only on 5thelement.ai — decision D13)
// LEGAL + RETEA WORKER v3.14 - 2026-11-30 (v3.14: no '*' VAT mark inside <!--aiv-exemplu--> ... <!--/aiv-exemplu--> zones: example prices of other firms, ex. competitors on /wao/)
// LEGAL + RETEA WORKER v3.13 - 2026-11-30 (v3.13: the '*' VAT mark is never put inside a tag attribute, <head>, <title>, <textarea> or <option>; v3.12 broke titles/meta descriptions on /contabili/ and aria-labels on /wao/)
// LEGAL + RETEA WORKER v3.12 - 2026-11-30 (v3.12: the Organization node is read from the identity master aiventure-identity
//   (identitate/aiventure-identity.json, cached 10 min); the values below stay only as a fallback if the master does not answer)
// LEGAL + RETEA WORKER v3.9 (LOT 1 = aiventure.ro, final) - 2026-11-30: one firm in schema.org, offers on one pattern, Pustnicu, legal footer, GDPR everywhere incl. /legal/, '*' next to every price + '* Prețurile sunt fără TVA.' under the offer. Lot 2 = the other network domains.
// LEGAL + RETEA WORKER v3.11 - 2026-11-30 (v3.11: '*' next to every AiVenture price + '* Prețurile sunt fără TVA.' under the offer)
// LEGAL + RETEA WORKER v3.10 - 2026-11-30 (v3.10: 'fără TVA' next to every AiVenture price on aiventure.ro; v3.9: GDPR on /legal/)
// LEGAL + RETEA WORKER v3.9 - 2026-11-30 (v3.9, lot 1 = aiventure.ro: '+ TVA' / 'fără TVA' removed next to prices; GDPR banner also on /legal/ and /legal/eu-ai-act/)
// previous: LEGAL + RETEA WORKER v3.1 - 2026-11-30 (v3.1: every Offer aligned on one pattern, offers without price removed, no duplicate offers)
// Change vs v2.4 (owner decision 30 Nov 2026: ONE Worker per domain does everything, once for all sites):
//  - Besides /legal/*, this Worker can now own the route <domain>/* . On every HTML page of a network domain it:
//      1. schema.org: removes every copy of the AiVenture Organization (any @id, any spelling) and injects ONE canonical
//         node https://5thelement.ai/#organization (CUI, VAT, EUID, ONRC, address, sameAs); references point to that @id;
//      2. prices for Google: EVERY Offer on EVERY site aligned on ONE pattern (normOffer: name, url, price, currency,
//         priceSpecification valueAddedTaxIncluded:false, availability, seller + provider = that @id). Prices are NEVER
//         invented: an offer without a price on the page is removed from schema.org;
//      3. visible text: "Pustnicul" -> "Pustnicu" (ONRC certificate), "AiVenture SRL" -> "AiVenture S.R.L.";
//      4. footer: the legal strip + EU AI Act row, if the page does not have it already;
//      5. GDPR: the consent banner + visit counter from gdpr.aiventure.ro, if the page does not have them already.
//    Fail-open: any error = the original page, untouched. Response header X-AiVenture-Retea shows what was done.
//  - Address fixed everywhere in this file: Drumul Pădurea Pustnicu (was "Pustnicul").
//  - Routes: <domain>/* -> aiventure-legal-worker (moved from aiventure-gdpr / aiventure-footer by .github/workflows/rute.yml).
// LEGAL WORKER v2.4 - 2026-11-18
// Change vs v2.3: /legal/ on every domain (not only the firmsfinder.eu etalon) carries a JSON-LD WebPage + the full Organization node.
// v2.3 - 2026-11-18
// Change vs v2.2: the Organization node on /legal/ and /legal/eu-ai-act/ carries the full identity (CUI, VAT, EUID, ONRC, address, sameAs).
// v2.2 - 2026-11-18
// Change vs v2.1 (owner decision 18 Nov 2026, aiventure-identity D10: one firm, many sites, ONE schema.org @id):
//  - Organization @id is https://5thelement.ai/#organization everywhere (was https://5thelement.ai/#organization).
//  - The EU AI Act Ready badge is served by THIS Worker on every domain at /legal/<badge file> (copy kept in
//    aiventure-identity/brand/), no longer loaded from firmsfinder.eu. The footer strip uses a relative path,
//    so each site shows the badge from its own domain.
// v2.1 - 2026-11-01 (sesiunea 0008C)
// Change vs v2.0 (owner decision 1 Nov 2026: an EU AI Act page on every network site, "exactly like LEGAL"):
//  - NEW page /legal/eu-ai-act/ on every domain (same /legal/* routes, no new route needed): the free EU AI Act file (RRVI),
//    70 documents in 10 modules x 7 types, ONE page with 10 anchored sections (#m01 ... #m10) and a table of contents.
//    Each document links to its RRVI template (/rrvi/<CODE> on firmsfinder.eu). Personalised file on request by e-mail.
//  - The old 301 /legal/eu-ai-act -> /legal/#eu-ai-act is replaced by this page; the #eu-ai-act section of /legal/ links to it.
//  - /legal/strip.html (shared footer) gets a second row: EU AI Act Ready badge + the 10 modules, each linking to its anchor.
//  - The page does not claim compliance: it prepares for a remote check (ANCOM coordinates AI Act supervision in Romania,
//    government memorandum of 12 March 2026) and says so.
// Change v2.0 vs v1.10 (owner decisions of 26 Oct 2026: ONE legal page instead of 14):
//  - ONE page /legal/ with the 14 documents as sections. Each section has its own anchor (id = the old slug):
//    /legal/#privacy, /legal/#terms, /legal/#cookies, /legal/#disclaimer, /legal/#legal-notice, /legal/#gdpr-rights, /legal/#data-retention,
//    /legal/#security, /legal/#acceptable-use, /legal/#ai-transparency, /legal/#eu-ai-act, /legal/#human-oversight, /legal/#accessibility,
//    /legal/#legal-contact. A table of contents sits at the top of the page.
//  - The old URLs /legal/<slug> and /legal/<slug>/ answer 301 -> /legal/#<slug> (with ?lang=xx kept when it was given), so no existing link breaks.
//  - /legal/strip.html (the footer strip used by the other Workers) now links to /legal/#<slug>: one click lands on the right section.
//  - Schema.org: WebPage.usageInfo -> /legal/#terms, WebSite.publishingPrinciples -> /legal/#ai-transparency, WebPage.hasPart lists the 14 sections.
//  - Title and description exist in RO, EN and FR. The page stays INDEXABLE (owner decision): index,follow, in the sitemap.
//  - The legal notice section lists the official AiVenture profiles (FIRM_DEFAULTS.social), same on every domain.
//  - LEGAL_DATE = 2026-10-26 (the structure and the notice really changed). It MUST equal <lastmod> of https://<domain>/legal/ in the
//    sitemap.xml of EVERY network site, and the 14 old /legal/<slug>/ entries must be removed from those sitemaps.
//  - ecbtax.com, floride-e2.com and aiventure.uk are no longer part of the AiVenture network: their code is removed.
//    A host that is not in ALLOWED_HOSTS is now passed through to its origin (it used to get 403), so a forgotten route does no harm.
//  Unchanged: firm parameters (FIRM_DEFAULTS, optional KV "firm:<id>"), language by domain (?lang=ro|en|fr), the 14 texts.
// Earlier: v1.10 address "Pustnicul", no primaryImageOfPage; v1.9 ecbtax.com pages; v1.7 SCHEMA etalon for firmsfinder.eu;
//  v1.6 /legal/strip.html?host=<domain>; v1.5 strip endpoint; v1.4 RO/EN/FR; v1.3 all domains, always published; v1.2 firm data = parameters.
// Routes: <domain>/legal/* for each domain (configured in Cloudflare, not in the repo).
const ALLOWED_HOSTS = new Set(["1clic-ia.eu", "1clic-ia.fr", "3webobs.com", "5thelement.ai", "ai-lens.eu", "aireadyinjector.com", "aiventure.ro", "b2b-ai-library.org", "eu-112.eu", "eu-112.ro", "eu-ai-act-ready.eu", "eu-ai-act.ro", "eu-ai-audit.eu", "eu-ai-ready.eu", "firmsfinder.eu", "the3webs.com"]);
const LANG_BY_HOST = {
  "aiventure.ro": "ro", "eu-112.ro": "ro", "eu-ai-act.ro": "ro", "firmsfinder.eu": "ro", "1clic-ia.eu": "ro",
  "1clic-ia.fr": "fr"
  // every other domain: "en"
};
const LANGS = ["ro", "en", "fr"];

// ---- SCHEMA ETALON per site (same values as the SCHEMA parameters of b2b-ai-library.org, site_defaults["firmsfinder.eu"]) ----
// LEGAL_DATE = date of the last real change of the legal texts; it is shown on the page, used as dateModified/datePublished
// and MUST be identical to <lastmod> of /legal/ in the site's sitemap.xml. Change it only when the texts really change.
const LEGAL_DATE = "2026-10-26";
const ETALON = {
  "firmsfinder.eu": {
    site_name: "FirmsFinder AI",
    title_suffix: " | FirmsFinder AI",
    robots: "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1",
    og_type: "website",
    og_locale: "ro_RO",
    html_lang: "ro",
    in_language: "ro-RO",
    twitter_card: "summary_large_image",
    twitter_site: "@aipath512",
    image: "https://firmsfinder.eu/assets/og-image.webp",
    image_alt: "FirmsFinder AI — date, relații economice și oportunități",
    image_width: "1200",
    image_height: "630",
    author_meta: "AiVenture S.R.L.",
    referrer: "strict-origin-when-cross-origin",
    home_name: "Acasă",
    org_id: "https://5thelement.ai/#organization",
    org_name: "AiVenture S.R.L.",
    org_url: "https://5thelement.ai/",
    usage_info: "/legal/#terms",
    publishing_principles: "/legal/#ai-transparency"
  }
};

// ---- FIRM PARAMETERS (single place; may be overridden by KV key "firm:<id>" from FIRMS_KV) ----
const FIRM_DEFAULTS = {
  id: "aiventure",
  brand: "AiVenture",
  name: "AIVENTURE S.R.L.",
  cui: "51415878",
  reg: "J2025016406000",
  euid: "ROONRC.J2025016406000",
  address: "București, Sector 1, Drumul Pădurea Pustnicu nr. 141C, Corp A, Etaj 2, Ap. 5",
  representative: { name: "Gratiela Ionescu", role: "administrator" },
  email: "contact@aiventure.ro",
  phone: "+40 737 123 540",
  reg_date: "07.03.2025",
  cert_date: "10.03.2025",
  // official AiVenture profiles, shown in the legal notice (same on every network domain)
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/107338970" },
    { label: "LinkedIn (5thelement.ai)", url: "https://www.linkedin.com/showcase/5thelement-ai" },
    { label: "X", url: "https://x.com/aipath512" },
    { label: "YouTube", url: "https://www.youtube.com/@AIVenture-q8u" },
    { label: "Medium", url: "https://medium.com/@aipath512" },
    { label: "Facebook", url: "https://www.facebook.com/people/Aiventure/61573220584246" },
    { label: "Reddit", url: "https://www.reddit.com/user/AiVentureRO" },
    { label: "Crunchbase", url: "https://www.crunchbase.com/organization/aiventure-s-r-l" }
  ],
  // texts that depend on the language (RO is the default; en / fr override)
  activity: "6210 – Activități de realizare a soft-ului la comandă (software orientat client)",
  retention_contact: "12 luni de la ultimul contact",
  authority: "Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), www.dataprotection.ro",
  i18n: {
    en: {
      rep_role: "administrator",
      activity: "6210 – Custom software development activities (client-oriented software)",
      retention_contact: "12 months from the last contact",
      authority: "National Supervisory Authority for Personal Data Processing (ANSPDCP), www.dataprotection.ro"
    },
    fr: {
      rep_role: "administrateur",
      activity: "6210 – Activités de réalisation de logiciels sur mesure (logiciel orienté client)",
      retention_contact: "12 mois à compter du dernier contact",
      authority: "Autorité nationale de contrôle du traitement des données à caractère personnel (ANSPDCP), www.dataprotection.ro"
    }
  }
};

const UI = {
  ro: { home: "← Acasă", docs: "Documente juridice", lang: "Limba", updated: "Ultima actualizare", toc: "Cuprins", top: "↑ Cuprins", official: "Profiluri oficiale",
        desc: "Documente juridice {{name}}: mențiuni legale, confidențialitate, cookies, termeni, GDPR, securitate, transparență AI și Regulamentul UE privind IA." },
  en: { home: "← Home", docs: "Legal documents", lang: "Language", updated: "Last updated", toc: "Contents", top: "↑ Contents", official: "Official profiles",
        desc: "{{name}} legal documents: legal notice, privacy, cookies, terms, GDPR rights, security, AI transparency and the EU AI Act." },
  fr: { home: "← Accueil", docs: "Documents juridiques", lang: "Langue", updated: "Dernière mise à jour", toc: "Sommaire", top: "↑ Sommaire", official: "Profils officiels",
        desc: "Documents juridiques {{name}} : mentions légales, confidentialité, cookies, conditions, RGPD, sécurité, transparence de l'IA et règlement européen sur l'IA." }
};

// Page texts. Tokens: {{name}} {{cui}} {{reg}} {{euid}} {{address}} {{rep_name}} {{rep_role}} {{email}} {{phone}}
//                     {{activity}} {{reg_date}} {{cert_date}} {{retention_contact}} {{authority}}
const DOCS = [
  ["privacy", {
    ro: ["Politica de confidențialitate", [
      "Operatorul datelor: {{name}}, CUI {{cui}}.",
      "Datele pot include informațiile trimise voluntar prin formulare, date tehnice necesare funcționării și informații de contact pentru solicitări comerciale.",
      "Perioadele de păstrare sunt descrise în pagina Păstrarea și ștergerea datelor.",
      "Persoanele vizate pot solicita acces, rectificare, ștergere, restricționare, portabilitate și pot formula opoziție în condițiile GDPR.",
      "Solicitările privind datele personale se trimit la {{email}}."]],
    en: ["Privacy policy", [
      "Data controller: {{name}}, CUI {{cui}}.",
      "Data may include information sent voluntarily through forms, technical data needed for the service to work, and contact details for commercial enquiries.",
      "Retention periods are described on the page Data retention and deletion.",
      "Data subjects may request access, rectification, erasure, restriction and portability, and may object, under the conditions of the GDPR.",
      "Requests concerning personal data should be sent to {{email}}."]],
    fr: ["Politique de confidentialité", [
      "Responsable du traitement : {{name}}, CUI {{cui}}.",
      "Les données peuvent inclure les informations transmises volontairement via des formulaires, les données techniques nécessaires au fonctionnement du service et les coordonnées de contact pour des demandes commerciales.",
      "Les durées de conservation sont décrites dans la page Conservation et suppression des données.",
      "Les personnes concernées peuvent demander l'accès, la rectification, l'effacement, la limitation et la portabilité, et peuvent s'opposer au traitement, dans les conditions du RGPD.",
      "Les demandes relatives aux données personnelles sont à adresser à {{email}}."]]
  }],
  ["terms", {
    ro: ["Termeni și condiții", [
      "Serviciile și funcțiile disponibile diferă între domenii. Descrierile publice nu constituie automat ofertă contractuală fermă.",
      "Utilizatorii trebuie să respecte legea, drepturile terților și limitele tehnice publicate pentru fiecare serviciu.",
      "Prețurile, livrabilele, condițiile de plată și răspunderea contractuală sunt stabilite prin oferta și contractul acceptate de părți.",
      "Orice dispoziție privind limitarea răspunderii se aplică numai în măsura permisă de legislația aplicabilă."]],
    en: ["Terms and conditions", [
      "Available services and features differ between domains. Public descriptions do not automatically constitute a firm contractual offer.",
      "Users must comply with the law, third-party rights and the technical limits published for each service.",
      "Prices, deliverables, payment terms and contractual liability are set by the offer and contract accepted by the parties.",
      "Any limitation of liability applies only to the extent permitted by applicable law."]],
    fr: ["Conditions générales", [
      "Les services et fonctionnalités disponibles diffèrent selon les domaines. Les descriptions publiques ne constituent pas automatiquement une offre contractuelle ferme.",
      "Les utilisateurs doivent respecter la loi, les droits des tiers et les limites techniques publiées pour chaque service.",
      "Les prix, livrables, conditions de paiement et la responsabilité contractuelle sont fixés par l'offre et le contrat acceptés par les parties.",
      "Toute limitation de responsabilité ne s'applique que dans la mesure permise par la législation applicable."]]
  }],
  ["cookies", {
    ro: ["Politica de cookies", [
      "Cookie-urile strict necesare pot fi folosite pentru funcționarea și securitatea serviciului.",
      "Cookie-urile opționale de analiză sau marketing necesită evaluare și, unde legea impune, consimțământ anterior activării.",
      "Scriptul de consimțământ și contorul de vizite AiVenture nu setează cookie-uri. Alegerea privind consimțământul se păstrează în localStorage-ul browserului, nu într-un cookie.",
      "Contorul de vizite numără paginile vizitate și vizitatorii unici, fără cookie-uri. Nu stochează adresa IP brută; calculează o amprentă tehnică pseudonimizată, păstrată cel mult 26 de ore.",
      "Infrastructura de livrare a site-ului (Cloudflare) poate seta cookie-uri tehnice de securitate. Lista exactă se verifică separat pe fiecare domeniu.",
      "Folosim Microsoft Clarity (Microsoft Corporation) pentru a înțelege cum este folosit site-ul (hărți de clic, derulare, înregistrări anonimizate ale sesiunilor). Fără acordul pentru cookie-uri de analiză, Clarity funcționează fără cookie-uri; cu acordul, setează cookie-urile _clck și _clsk. Câmpurile formularelor sunt mascate. Detalii: https://privacy.microsoft.com/privacystatement."]],
    en: ["Cookie policy", [
      "Strictly necessary cookies may be used for the operation and security of the service.",
      "Optional analytics or marketing cookies require assessment and, where the law requires it, prior consent before activation.",
      "The AiVenture consent script and visit counter do not set cookies. The consent choice is stored in the browser's localStorage, not in a cookie.",
      "The visit counter counts pages viewed and unique visitors, without cookies. It does not store the raw IP address; it computes a pseudonymised technical fingerprint, kept for at most 26 hours.",
      "The site's delivery infrastructure (Cloudflare) may set technical security cookies. The exact list is checked separately for each domain.",
      "We use Microsoft Clarity (Microsoft Corporation) to understand how the site is used (click and scroll heatmaps, anonymised session recordings). Without consent to analytics cookies, Clarity runs without cookies; with consent, it sets the _clck and _clsk cookies. Form fields are masked. Details: https://privacy.microsoft.com/privacystatement."]],
    fr: ["Politique de cookies", [
      "Les cookies strictement nécessaires peuvent être utilisés pour le fonctionnement et la sécurité du service.",
      "Les cookies optionnels d'analyse ou de marketing nécessitent une évaluation et, lorsque la loi l'exige, un consentement préalable à leur activation.",
      "Le script de consentement et le compteur de visites AiVenture ne déposent pas de cookies. Le choix de consentement est conservé dans le localStorage du navigateur, et non dans un cookie.",
      "Le compteur de visites compte les pages vues et les visiteurs uniques, sans cookies. Il ne stocke pas l'adresse IP brute ; il calcule une empreinte technique pseudonymisée, conservée au maximum 26 heures.",
      "L'infrastructure de diffusion du site (Cloudflare) peut déposer des cookies techniques de sécurité. La liste exacte est vérifiée séparément pour chaque domaine."]]
  }],
  ["disclaimer", {
    ro: ["Declinarea responsabilității", [
      "Informațiile prezentate au caracter general și nu reprezintă consultanță juridică, fiscală sau financiară personalizată.",
      "Răspunsurile generate de sisteme AI pot conține erori și trebuie verificate înaintea deciziilor importante.",
      "Nicio funcție demonstrativă nu dovedește de la sine conformitatea legală sau existența unei tranzacții reale."]],
    en: ["Disclaimer", [
      "The information presented is general in nature and is not personalised legal, tax or financial advice.",
      "Answers generated by AI systems may contain errors and should be verified before important decisions.",
      "No demonstration feature proves by itself legal compliance or the existence of a real transaction."]],
    fr: ["Avertissement", [
      "Les informations présentées sont de nature générale et ne constituent pas un conseil juridique, fiscal ou financier personnalisé.",
      "Les réponses générées par des systèmes d'IA peuvent contenir des erreurs et doivent être vérifiées avant toute décision importante.",
      "Aucune fonctionnalité de démonstration ne prouve à elle seule la conformité légale ou l'existence d'une transaction réelle."]]
  }],
  ["legal-notice", {
    ro: ["Mențiuni legale", [
      "Denumire: {{name}}",
      "CUI: {{cui}}. Număr de înregistrare: {{reg}}. EUID: {{euid}}.",
      "Sediu: {{address}}.",
      "Reprezentant legal: {{rep_name}}, {{rep_role}}.",
      "Contact: {{email}}, telefon {{phone}}.",
      "Activitatea principală: {{activity}}.",
      "Data înregistrării: {{reg_date}}. Data eliberării certificatului de înregistrare: {{cert_date}}."]],
    en: ["Legal notice", [
      "Company name: {{name}}",
      "CUI: {{cui}}. Registration number: {{reg}}. EUID: {{euid}}.",
      "Registered office: {{address}}.",
      "Legal representative: {{rep_name}}, {{rep_role}}.",
      "Contact: {{email}}, phone {{phone}}.",
      "Main activity: {{activity}}.",
      "Registration date: {{reg_date}}. Registration certificate issue date: {{cert_date}}."]],
    fr: ["Mentions légales", [
      "Dénomination : {{name}}",
      "CUI : {{cui}}. Numéro d'enregistrement : {{reg}}. EUID : {{euid}}.",
      "Siège social : {{address}}.",
      "Représentant légal : {{rep_name}}, {{rep_role}}.",
      "Contact : {{email}}, téléphone {{phone}}.",
      "Activité principale : {{activity}}.",
      "Date d'immatriculation : {{reg_date}}. Date de délivrance du certificat d'immatriculation : {{cert_date}}."]]
  }],
  ["gdpr-rights", {
    ro: ["Exercitarea drepturilor GDPR", [
      "Drepturile persoanei vizate includ accesul, rectificarea, ștergerea, restricționarea, portabilitatea și opoziția, în limitele GDPR.",
      "Cererile trebuie transmise la {{email}}, canalul oficial de contact al operatorului; identitatea poate fi verificată proporțional cu riscul.",
      "Termenul uzual de răspuns este o lună, cu posibilitatea prelungirii conform art. 12 GDPR.",
      "Se poate depune plângere la autoritatea de supraveghere: {{authority}}."]],
    en: ["Exercising GDPR rights", [
      "Data subject rights include access, rectification, erasure, restriction, portability and objection, within the limits of the GDPR.",
      "Requests must be sent to {{email}}, the operator's official contact channel; identity may be verified in proportion to the risk.",
      "The usual response time is one month, which may be extended under Article 12 GDPR.",
      "A complaint may be lodged with the supervisory authority: {{authority}}."]],
    fr: ["Exercice des droits RGPD", [
      "Les droits de la personne concernée comprennent l'accès, la rectification, l'effacement, la limitation, la portabilité et l'opposition, dans les limites du RGPD.",
      "Les demandes doivent être envoyées à {{email}}, canal de contact officiel de l'opérateur ; l'identité peut être vérifiée de manière proportionnée au risque.",
      "Le délai de réponse habituel est d'un mois, avec possibilité de prolongation conformément à l'article 12 du RGPD.",
      "Une réclamation peut être introduite auprès de l'autorité de contrôle : {{authority}}."]]
  }],
  ["data-retention", {
    ro: ["Păstrarea și ștergerea datelor", [
      "Datele trebuie păstrate numai atât cât este necesar scopului și obligațiilor legale aplicabile.",
      "Mesajele trimise prin formulare și email se păstrează {{retention_contact}}.",
      "Evidența alegerilor de consimțământ (fără adresa IP, doar țara) se păstrează aproximativ 13 luni.",
      "Pentru alte categorii de date, perioada de păstrare este limitată la ce este necesar scopului și obligațiilor legale.",
      "La expirarea perioadei aplicabile, datele sunt șterse sau anonimizate."]],
    en: ["Data retention and deletion", [
      "Data is kept only as long as necessary for the purpose and for applicable legal obligations.",
      "Messages sent through forms and email are kept for {{retention_contact}}.",
      "The record of consent choices (without IP address, country only) is kept for approximately 13 months.",
      "For other categories of data, the retention period is limited to what is necessary for the purpose and for legal obligations.",
      "When the applicable period ends, data is deleted or anonymised."]],
    fr: ["Conservation et suppression des données", [
      "Les données ne sont conservées que le temps nécessaire à la finalité et aux obligations légales applicables.",
      "Les messages envoyés via les formulaires et par e-mail sont conservés {{retention_contact}}.",
      "Le registre des choix de consentement (sans adresse IP, uniquement le pays) est conservé environ 13 mois.",
      "Pour les autres catégories de données, la durée de conservation est limitée à ce qui est nécessaire à la finalité et aux obligations légales.",
      "À l'expiration de la durée applicable, les données sont supprimées ou anonymisées."]]
  }],
  ["security", {
    ro: ["Securitatea informațiilor", [
      "Măsurile de securitate trebuie alese proporțional cu riscurile și cu natura datelor.",
      "Controlul accesului, gestionarea secretelor, jurnalizarea, copiile de siguranță și răspunsul la incidente necesită dovezi tehnice verificabile.",
      "Această pagină nu reprezintă certificare de securitate sau garanție de absență a incidentelor."]],
    en: ["Information security", [
      "Security measures are chosen in proportion to the risks and the nature of the data.",
      "Access control, secrets management, logging, backups and incident response require verifiable technical evidence.",
      "This page does not constitute a security certification or a guarantee that no incidents will occur."]],
    fr: ["Sécurité de l'information", [
      "Les mesures de sécurité sont choisies de manière proportionnée aux risques et à la nature des données.",
      "Le contrôle d'accès, la gestion des secrets, la journalisation, les sauvegardes et la réponse aux incidents nécessitent des preuves techniques vérifiables.",
      "Cette page ne constitue ni une certification de sécurité ni une garantie d'absence d'incidents."]]
  }],
  ["acceptable-use", {
    ro: ["Utilizare acceptabilă", [
      "Sunt interzise accesul neautorizat, abuzul automatizărilor, introducerea de conținut ilegal și încercările de perturbare a serviciilor.",
      "Accesul programatic și utilizarea agenților sunt permise numai în limitele tehnice și contractuale aprobate.",
      "Disponibilitatea unor capabilități tehnice nu echivalează cu permisiunea de executare a tranzacțiilor."]],
    en: ["Acceptable use", [
      "Unauthorised access, abuse of automation, uploading illegal content and attempts to disrupt the services are prohibited.",
      "Programmatic access and use of agents are permitted only within the approved technical and contractual limits.",
      "The availability of technical capabilities does not imply permission to execute transactions."]],
    fr: ["Utilisation acceptable", [
      "L'accès non autorisé, l'abus d'automatisations, l'introduction de contenus illégaux et les tentatives de perturbation des services sont interdits.",
      "L'accès programmatique et l'utilisation d'agents ne sont autorisés que dans les limites techniques et contractuelles approuvées.",
      "La disponibilité de certaines capacités techniques n'équivaut pas à une autorisation d'exécuter des transactions."]]
  }],
  ["ai-transparency", {
    ro: ["Transparența sistemelor AI", [
      "Funcțiile bazate pe AI trebuie identificate acolo unde obligațiile aplicabile impun transparență.",
      "Rezultatele automate pot fi incomplete sau inexacte; sursele, limitele și nivelul de încredere trebuie evaluate contextual.",
      "Afirmațiile despre performanță, verificare sau conformitate necesită probe și nu pot fi deduse doar din generarea unui răspuns."]],
    en: ["AI systems transparency", [
      "AI-based functions must be identified where the applicable obligations require transparency.",
      "Automated results may be incomplete or inaccurate; sources, limits and level of confidence should be assessed in context.",
      "Claims about performance, verification or compliance require evidence and cannot be inferred merely from a response being generated."]],
    fr: ["Transparence des systèmes d'IA", [
      "Les fonctions reposant sur l'IA doivent être identifiées lorsque les obligations applicables imposent la transparence.",
      "Les résultats automatiques peuvent être incomplets ou inexacts ; les sources, les limites et le niveau de confiance doivent être évalués selon le contexte.",
      "Les affirmations sur la performance, la vérification ou la conformité nécessitent des preuves et ne peuvent être déduites du seul fait qu'une réponse a été générée."]]
  }],
  ["eu-ai-act", {
    ro: ["Informații privind Regulamentul UE privind IA", [
      "Obligațiile aplicabile depind de rolul operatorului, scopul sistemului, clasificarea riscului și calendarul normativ relevant.",
      "Nu se afirmă că toate serviciile sunt conforme doar prin existența acestei pagini.",
      "Evaluările, documentația și controalele trebuie efectuate pentru fiecare sistem și caz de utilizare."]],
    en: ["Information on the EU AI Act", [
      "Applicable obligations depend on the operator's role, the purpose of the system, the risk classification and the relevant regulatory timeline.",
      "It is not claimed that all services are compliant merely because this page exists.",
      "Assessments, documentation and controls must be carried out for each system and use case."]],
    fr: ["Informations sur le règlement européen sur l'IA", [
      "Les obligations applicables dépendent du rôle de l'opérateur, de la finalité du système, de la classification du risque et du calendrier réglementaire pertinent.",
      "Il n'est pas affirmé que tous les services sont conformes du seul fait de l'existence de cette page.",
      "Les évaluations, la documentation et les contrôles doivent être réalisés pour chaque système et cas d'usage."]]
  }],
  ["human-oversight", {
    ro: ["Supraveghere umană", [
      "Operațiunile cu efecte juridice sau comerciale pot necesita aprobare umană explicită, în funcție de mandat și risc.",
      "Agenții nu trebuie să inventeze oferte, prețuri sau permisiuni în timpul tranzacției.",
      "Evenimentele de aprobare și execuție trebuie păstrate ca dovezi verificabile când arhitectura serviciului o cere."]],
    en: ["Human oversight", [
      "Operations with legal or commercial effects may require explicit human approval, depending on mandate and risk.",
      "Agents must not invent offers, prices or permissions during a transaction.",
      "Approval and execution events must be kept as verifiable evidence where the service architecture requires it."]],
    fr: ["Supervision humaine", [
      "Les opérations ayant des effets juridiques ou commerciaux peuvent nécessiter une approbation humaine explicite, selon le mandat et le risque.",
      "Les agents ne doivent pas inventer d'offres, de prix ou de permissions pendant une transaction.",
      "Les événements d'approbation et d'exécution doivent être conservés comme preuves vérifiables lorsque l'architecture du service l'exige."]]
  }],
  ["accessibility", {
    ro: ["Accesibilitate", [
      "Obiectivul este furnizarea de conținut lizibil, navigabil prin tastatură și compatibil cu tehnologiile asistive.",
      "Nivelul de conformitate WCAG nu este declarat fără audit de accesibilitate și remedierea neconformităților constatate.",
      "Problemele de accesibilitate pot fi raportate la {{email}}."]],
    en: ["Accessibility", [
      "The goal is to provide content that is readable, keyboard-navigable and compatible with assistive technologies.",
      "No WCAG conformance level is declared without an accessibility audit and remediation of the issues found.",
      "Accessibility issues can be reported to {{email}}."]],
    fr: ["Accessibilité", [
      "L'objectif est de fournir un contenu lisible, navigable au clavier et compatible avec les technologies d'assistance.",
      "Aucun niveau de conformité WCAG n'est déclaré sans audit d'accessibilité et correction des non-conformités constatées.",
      "Les problèmes d'accessibilité peuvent être signalés à {{email}}."]]
  }],
  ["legal-contact", {
    ro: ["Contact juridic", [
      "Operator: {{name}}, CUI {{cui}}.",
      "Sediu: {{address}}.",
      "Reprezentant legal: {{rep_name}}, {{rep_role}}.",
      "E-mail pentru solicitări juridice și GDPR: {{email}}. Telefon: {{phone}}."]],
    en: ["Legal contact", [
      "Operator: {{name}}, CUI {{cui}}.",
      "Registered office: {{address}}.",
      "Legal representative: {{rep_name}}, {{rep_role}}.",
      "Email for legal and GDPR requests: {{email}}. Phone: {{phone}}."]],
    fr: ["Contact juridique", [
      "Opérateur : {{name}}, CUI {{cui}}.",
      "Siège social : {{address}}.",
      "Représentant légal : {{rep_name}}, {{rep_role}}.",
      "E-mail pour les demandes juridiques et RGPD : {{email}}. Téléphone : {{phone}}."]]
  }]
];
// Organization: ONE entity on every domain (aiventure-identity D10). v3.12: filled from the identity master by refreshOrg();
// the literal below is only the fallback used when the master cannot be read.
const ORG_NODE = {
  '@type': 'Organization', '@id': 'https://5thelement.ai/#organization', name: 'AiVenture S.R.L.', legalName: 'AiVenture S.R.L.',
  url: 'https://5thelement.ai/', taxID: '51415878', vatID: 'RO51415878', foundingDate: '2025-03-07',
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'CUI', value: '51415878' },
    { '@type': 'PropertyValue', propertyID: 'EUID', value: 'ROONRC.J2025016406000' },
    { '@type': 'PropertyValue', propertyID: 'ONRC', value: 'J2025016406000' }
  ],
  address: { '@type': 'PostalAddress', streetAddress: 'Drumul Pădurea Pustnicu nr. 141C, Corp A, Etaj 2, Ap. 5', addressLocality: 'București', addressRegion: 'Sector 1', postalCode: '014044', addressCountry: 'RO' },
  sameAs: ['https://aiventure.ro/', 'https://www.linkedin.com/company/107338970', 'https://www.linkedin.com/showcase/5thelement-ai/', 'https://www.crunchbase.com/organization/aiventure-s-r-l', 'https://www.facebook.com/people/Aiventure/61573220584246/', 'https://x.com/aipath512', 'https://www.youtube.com/@AIVenture-q8u', 'https://medium.com/@aipath512', 'https://www.reddit.com/user/AiVentureRO/', 'https://www.sortlist.com/agency/aiventure-s-r-l', 'https://techbehemoths.com/company/aiventure-srl', 'https://www.goodfirms.co/company/ai-venture-srl', 'https://clutch.co/profile/aiventure-srl', 'https://termene.ro/firma/51415878-AIVENTURE-SRL', 'https://listafirme.ro/aiventure-srl-51415878/', 'https://firmealert.ro/firma/aiventure-srl-ee4sj0']
};
// v3.16: references (single source = identity master .referinte); fallback below if the master does not answer
let REF = {
  fondator_autor: { nume: 'Dan Ionescu', pagina_autor: 'https://aiventure.ro/autor/dan-ionescu/', orcid: 'https://orcid.org/0009-0002-5498-1046', linkedin: 'https://ro.linkedin.com/in/dan-ionesco-a856082a0' },
  carti: [
    { titlu: 'CEO Cockpit: Ask Your Company. Exactly Like ChatGPT', stare: 'live', url: 'https://www.amazon.com/dp/B0HGGHGJSF' },
    { titlu_scurt: 'The Three Webs', titlu: 'The Three Webs', isbn: '979-8-1713-8457-9', stare: 'in_verificare_kdp', url: 'https://the3webs.com/en/' }
  ],
  publicatii: [{ titlu: 'The AI-Native Enterprise™ Technical Report TR-001', editor: 'Zenodo (CERN)', url: 'https://doi.org/10.5281/zenodo.20997036' }],
  directoare: [
    { nume: 'Sortlist', url: 'https://www.sortlist.com/agency/aiventure-s-r-l', stare: 'live' },
    { nume: 'TechBehemoths', url: 'https://techbehemoths.com/company/aiventure-srl', stare: 'live' },
    { nume: 'GoodFirms', url: 'https://www.goodfirms.co/company/ai-venture-srl', stare: 'live' },
    { nume: 'Clutch', url: 'https://clutch.co/profile/aiventure-srl', stare: 'live' },
    { nume: 'Crunchbase', url: 'https://www.crunchbase.com/organization/aiventure-s-r-l', stare: 'live' },
    { nume: 'Termene.ro', url: 'https://termene.ro/firma/51415878-AIVENTURE-SRL', stare: 'live' },
    { nume: 'ListaFirme.ro', url: 'https://listafirme.ro/aiventure-srl-51415878/', stare: 'live' },
    { nume: 'FirmeAlert.ro', url: 'https://firmealert.ro/firma/aiventure-srl-ee4sj0', stare: 'live' }
  ],
  retele_sociale: [
    { nume: 'LinkedIn AiVenture', url: 'https://www.linkedin.com/company/107338970/' },
    { nume: 'YouTube', url: 'https://www.youtube.com/@AIVenture-q8u' },
    { nume: 'X', url: 'https://x.com/aipath512' },
    { nume: 'Facebook', url: 'https://www.facebook.com/people/Aiventure/61573220584246/' },
    { nume: 'Medium', url: 'https://medium.com/@aipath512' },
    { nume: 'Reddit', url: 'https://www.reddit.com/user/AiVentureRO/' }
  ],
  pagini: { despre: 'https://aiventure.ro/despre/', presa: 'https://aiventure.ro/presa/' }
};
const IDENTITY_URL = 'https://raw.githubusercontent.com/aipath512/aiventure-identity/main/identitate/aiventure-identity.json';
let orgLoadedAt = 0;
// v3.21 · sesiunea 0008H: Person (fondatorul) + lucrările lui, din masterul de identitate; relații author ↔ @reverse.author
const PERSON_ID = 'https://aiventure.ro/autor/dan-ionescu/#person';
let EXTRA_NODES = [];
function buildPersonWorks(I) {
  const R = (I && I.referinte) || {}, FA = R.fondator_autor || {}, works = [];
  for (const c of R.carti || []) if (c && c.url && c.stare === 'live') works.push({ '@type': 'Book', '@id': c.url + '#book', name: c.titlu, url: c.url, author: { '@id': PERSON_ID },
    publisher: { '@type': 'Organization', name: c.editor || 'Amazon KDP' }, isbn: c.isbn || undefined, datePublished: c.data || undefined,
    bookFormat: /paperback/i.test(c.format || '') ? 'https://schema.org/Paperback' : 'https://schema.org/EBook',
    identifier: c.asin ? { '@type': 'PropertyValue', propertyID: 'ASIN', value: c.asin } : undefined });
  for (const x of R.publicatii || []) if (x && x.url && x.stare === 'live') works.push({ '@type': /preprint/i.test(x.tip || '') ? 'ScholarlyArticle' : 'Report', '@id': x.url, name: x.titlu, url: x.url,
    author: { '@id': PERSON_ID }, publisher: { '@type': 'Organization', name: x.editor || 'Zenodo' }, datePublished: x.data || undefined, version: x.versiune || undefined,
    identifier: x.doi ? { '@type': 'PropertyValue', propertyID: 'DOI', value: x.doi } : undefined });
  const person = { '@type': 'Person', '@id': PERSON_ID, name: FA.nume || 'Dan Ionescu', alternateName: FA.nume_fr || 'Dan Ionesco', url: FA.pagina_autor || undefined,
    jobTitle: FA.rol || 'Founder & CEO — AiVenture S.R.L.', knowsAbout: FA.domenii || undefined, worksFor: { '@id': ORG_NODE['@id'] },
    identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0009-0002-5498-1046' },
    sameAs: [FA.orcid, FA.linkedin, FA.amazon_autor].filter(Boolean), '@reverse': { author: works.map((w) => ({ '@id': w['@id'] })) } };
  const clean = (o) => { for (const k of Object.keys(o)) if (o[k] === undefined) delete o[k]; return o; };
  EXTRA_NODES = [clean(person), ...works.map(clean)];
}
async function refreshOrg() {
  if (Date.now() - orgLoadedAt < 600000) return;
  orgLoadedAt = Date.now();
  try {
    const r = await fetch(IDENTITY_URL, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (!r.ok) return;
    const I = await r.json();
    const f = I && I.firma, p = (I && I.profiluri) || {}, s = (f && f.sediu) || {};
    if (!f || !f.cui || !f.denumire_legala) return;
    const node = {
      '@type': 'Organization', '@id': ORG_NODE['@id'], name: f.denumire_legala, legalName: f.denumire_legala,
      alternateName: f.denumire_alternativa || undefined, url: f.site_principal || ORG_NODE.url,
      taxID: f.cui, vatID: f.cod_tva, foundingDate: f.data_infiintare,
      identifier: [
        { '@type': 'PropertyValue', propertyID: 'CUI', value: f.cui },
        { '@type': 'PropertyValue', propertyID: 'EUID', value: f.euid },
        { '@type': 'PropertyValue', propertyID: 'ONRC', value: f.nr_registrul_comertului }
      ].filter((x) => x.value),
      address: { '@type': 'PostalAddress', streetAddress: s.strada, addressLocality: s.localitate, addressRegion: s.sector, postalCode: s.cod_postal, addressCountry: s.tara || 'RO' },
      sameAs: ['https://aiventure.ro/', p.linkedin_firma, p.linkedin_showcase, p.crunchbase, p.facebook, p.x, p.youtube, p.medium, p.reddit].filter(Boolean)
    };
    node.founder = { '@id': PERSON_ID };
    for (const u of [p.linkedin_firma_2, p.linkedin_showcase_2]) if (u && !node.sameAs.includes(u)) node.sameAs.push(u);
    buildPersonWorks(I);
    const R = I.referinte;
    if (R && Array.isArray(R.directoare)) {
      REF = R;
      for (const x of R.directoare) if (x && x.url && x.stare === 'live' && !node.sameAs.includes(x.url)) node.sameAs.push(x.url);
    }
    for (const k of Object.keys(node)) if (node[k] === undefined) delete node[k];
    for (const k of Object.keys(ORG_NODE)) delete ORG_NODE[k];
    Object.assign(ORG_NODE, node);
  } catch { /* master unreachable: fallback values stay */ }
}
// ---- EU AI ACT page (/legal/eu-ai-act/) ----
const AIACT_PAGE = '/legal/eu-ai-act/';
const AIACT_DATE = '2026-11-01';
const AIACT_BADGE_FILE = 'eu-ai-act-ready-2aug2026_256x256_v1.0_2026-10-16.webp';
const AIACT_BADGE = '/legal/' + AIACT_BADGE_FILE; // relative: served by this Worker on every domain
const AIACT_BADGE_SOURCE = 'https://raw.githubusercontent.com/aipath512/aiventure-identity/main/brand/' + AIACT_BADGE_FILE;
const RRVI_BASE = 'https://firmsfinder.eu/rrvi/';
// Document types, in the order of the RRVI pack (code prefix -> name per language)
const AIACT_TYPES = [
  ['CHK', { ro: 'Listă de verificare', en: 'Checklist', fr: 'Liste de contrôle' }],
  ['DEC', { ro: 'Declarație', en: 'Declaration', fr: 'Déclaration' }],
  ['DOD', { ro: 'Politică', en: 'Policy', fr: 'Politique' }],
  ['EVID', { ro: 'Dovezi', en: 'Evidence', fr: 'Preuves' }],
  ['PROC', { ro: 'Procedură', en: 'Procedure', fr: 'Procédure' }],
  ['REG', { ro: 'Registru', en: 'Register', fr: 'Registre' }],
  ['WI', { ro: 'Instrucțiune de lucru', en: 'Work instruction', fr: 'Instruction de travail' }]
];
// 10 modules: [number, slug, article of Regulation (EU) 2024/1689 or '', name per language]
const AIACT_MODULES = [
  ['01', 'inventar', '', { ro: 'Inventarul sistemelor AI', en: 'AI system inventory', fr: 'Inventaire des systèmes d’IA' }],
  ['02', 'clasificare-risc', 'art. 6', { ro: 'Clasificarea riscului', en: 'Risk classification', fr: 'Classification des risques' }],
  ['03', 'alfabetizare-ai', 'art. 4', { ro: 'Alfabetizarea în domeniul AI', en: 'AI literacy', fr: 'Maîtrise de l’IA' }],
  ['04', 'practici-interzise', 'art. 5', { ro: 'Practici interzise', en: 'Prohibited practices', fr: 'Pratiques interdites' }],
  ['05', 'risc-ridicat', 'art. 6, anexa III', { ro: 'Evaluarea sistemelor cu risc ridicat', en: 'High-risk assessment', fr: 'Évaluation des systèmes à haut risque' }],
  ['06', 'documentatie-tehnica', 'art. 11', { ro: 'Documentația tehnică', en: 'Technical documentation', fr: 'Documentation technique' }],
  ['07', 'supraveghere-umana', 'art. 14', { ro: 'Supravegherea umană', en: 'Human oversight', fr: 'Supervision humaine' }],
  ['08', 'guvernanta-datelor', 'art. 10', { ro: 'Guvernanța datelor', en: 'Data governance', fr: 'Gouvernance des données' }],
  ['09', 'jurnalizare-monitorizare', 'art. 12', { ro: 'Jurnalizare și monitorizare', en: 'Logging and monitoring', fr: 'Journalisation et surveillance' }],
  ['10', 'raportare-incidente', 'art. 73', { ro: 'Raportarea incidentelor', en: 'Incident reporting', fr: 'Signalement des incidents' }]
];
const aiactAnchor = m => 'm' + m[0] + '-' + m[1];
const AIACT_UI = {
  ro: {
    title: 'EU AI Act: dosarul firmei, gratuit',
    h1: 'EU AI Act: dosarul firmei dumneavoastră, gratuit',
    desc: 'Dosar EU AI Act gratuit: 70 de documente în 10 module (inventar, clasificarea riscului, alfabetizare AI, practici interzise, risc ridicat, documentație, supraveghere umană, date, jurnalizare, incidente), personalizat cu firma și persoana responsabilă.',
    lead: '70 de documente în 10 module, câte 7 pe modul: listă de verificare, declarație, politică, dovezi, procedură, registru și instrucțiune de lucru. Gratuit, pentru orice firmă.',
    how: 'Cum îl primiți',
    how1: 'Trimiteți numele firmei și numele persoanei responsabile de AI.',
    how2: 'Primiți pe email dosarul complet, generat cu datele firmei dumneavoastră.',
    how3: 'Fiecare document generat are un identificator și o amprentă SHA-256, verificabile de la distanță.',
    cta: 'Cereți dosarul gratuit pe email',
    mailSubject: 'Dosar EU AI Act gratuit',
    mailBody: 'Denumirea firmei:\nCUI:\nPersoana responsabilă de AI:\nEmail pentru dosar:\n',
    verify: 'Verificare la distanță',
    verifyText: 'Dosarul este organizat pentru o verificare la distanță din partea autorității sau a unui auditor. În România, supravegherea Regulamentului (UE) 2024/1689 este coordonată de ANCOM (memorandumul Guvernului din 12 martie 2026).',
    limit: 'Documentele vă ajută să vă pregătiți: nu atestă conformitatea și nu înlocuiesc evaluarea fiecărui sistem AI și consultanța juridică.',
    modules: 'Cele 10 module',
    docsOf: 'documente',
    art: 'Regulamentul (UE) 2024/1689',
    template: 'șablon',
    unique: 'Nicio altă platformă de date despre firme nu oferă un astfel de dosar.',
    strip: 'EU AI Act, dosar gratuit (70 de documente):',
    legalLink: 'Dosarul EU AI Act gratuit, cu cele 10 module: '
  },
  en: {
    title: 'EU AI Act: your company file, free',
    h1: 'EU AI Act: your company file, free',
    desc: 'Free EU AI Act file: 70 documents in 10 modules (inventory, risk classification, AI literacy, prohibited practices, high risk, documentation, human oversight, data, logging, incidents), personalised with your company and responsible person.',
    lead: '70 documents in 10 modules, 7 per module: checklist, declaration, policy, evidence, procedure, register and work instruction. Free, for any company.',
    how: 'How to get it',
    how1: 'Send the company name and the name of the person responsible for AI.',
    how2: 'Receive the complete file by email, generated with your company details.',
    how3: 'Each generated document has an identifier and a SHA-256 fingerprint that can be verified remotely.',
    cta: 'Request the free file by email',
    mailSubject: 'Free EU AI Act file',
    mailBody: 'Company name:\nCompany ID (CUI/VAT):\nPerson responsible for AI:\nEmail for the file:\n',
    verify: 'Remote verification',
    verifyText: 'The file is organised for a remote check by the authority or an auditor. In Romania, supervision of Regulation (EU) 2024/1689 is coordinated by ANCOM (government memorandum of 12 March 2026).',
    limit: 'The documents help you prepare: they do not certify compliance and do not replace the assessment of each AI system or legal advice.',
    modules: 'The 10 modules',
    docsOf: 'documents',
    art: 'Regulation (EU) 2024/1689',
    template: 'template',
    unique: 'No other company-data platform offers such a file.',
    strip: 'EU AI Act, free file (70 documents):',
    legalLink: 'The free EU AI Act file, with its 10 modules: '
  },
  fr: {
    title: 'EU AI Act : le dossier de votre entreprise, gratuit',
    h1: 'EU AI Act : le dossier de votre entreprise, gratuit',
    desc: 'Dossier EU AI Act gratuit : 70 documents en 10 modules (inventaire, classification des risques, maîtrise de l’IA, pratiques interdites, haut risque, documentation, supervision humaine, données, journalisation, incidents), personnalisé avec votre entreprise et la personne responsable.',
    lead: '70 documents en 10 modules, 7 par module : liste de contrôle, déclaration, politique, preuves, procédure, registre et instruction de travail. Gratuit, pour toute entreprise.',
    how: 'Comment le recevoir',
    how1: 'Envoyez le nom de l’entreprise et le nom de la personne responsable de l’IA.',
    how2: 'Recevez par e-mail le dossier complet, généré avec les données de votre entreprise.',
    how3: 'Chaque document généré a un identifiant et une empreinte SHA-256, vérifiables à distance.',
    cta: 'Demander le dossier gratuit par e-mail',
    mailSubject: 'Dossier EU AI Act gratuit',
    mailBody: 'Nom de l’entreprise :\nIdentifiant (CUI/TVA) :\nPersonne responsable de l’IA :\nE-mail pour le dossier :\n',
    verify: 'Vérification à distance',
    verifyText: 'Le dossier est organisé pour une vérification à distance par l’autorité ou un auditeur. En Roumanie, la surveillance du règlement (UE) 2024/1689 est coordonnée par l’ANCOM (mémorandum du gouvernement du 12 mars 2026).',
    limit: 'Les documents vous aident à vous préparer : ils n’attestent pas la conformité et ne remplacent ni l’évaluation de chaque système d’IA ni un conseil juridique.',
    modules: 'Les 10 modules',
    docsOf: 'documents',
    art: 'Règlement (UE) 2024/1689',
    template: 'modèle',
    unique: 'Aucune autre plateforme de données d’entreprises ne propose un tel dossier.',
    strip: 'EU AI Act, dossier gratuit (70 documents) :',
    legalLink: 'Le dossier EU AI Act gratuit, avec ses 10 modules : '
  }
};

function aiactPageHTML(host, lang, firm) {
  const t = AIACT_UI[lang];
  const a = escapeHtml;
  const origin = 'https://' + host;
  const pageUrl = origin + AIACT_PAGE;
  const mail = 'mailto:' + firm.email + '?subject=' + encodeURIComponent(t.mailSubject + ' — ' + host) + '&body=' + encodeURIComponent(t.mailBody);
  const switcher = LANGS.map(l => l === lang ? '<strong>' + l.toUpperCase() + '</strong>' : '<a href="' + AIACT_PAGE + '?lang=' + l + '" hreflang="' + l + '">' + l.toUpperCase() + '</a>').join(' · ');
  const toc = AIACT_MODULES.map(m => '<li><a href="#' + aiactAnchor(m) + '">' + a(m[3][lang]) + '</a></li>').join('');
  const sections = AIACT_MODULES.map(m => {
    const n = Number(m[0]);
    const docs = AIACT_TYPES.map(([code, names]) => {
      const c = code + '-' + String(n).padStart(3, '0');
      return '<li><a href="' + RRVI_BASE + c + '" rel="noopener">' + c + '</a> — ' + a(names[lang]) + '</li>';
    }).join('');
    const art = m[2] ? '<p><small>' + a(t.art) + ', ' + a(m[2]) + '</small></p>' : '';
    return '<section id="' + aiactAnchor(m) + '"><h2>' + m[0] + ' · ' + a(m[3][lang]) + '</h2>' + art + '<ul>' + docs + '</ul><p><small><a href="#toc">' + a(UI[lang].top) + '</a></small></p></section>';
  }).join('');
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'WebPage', '@id': pageUrl + '#webpage', url: pageUrl, name: t.title, description: t.desc, inLanguage: lang,
      dateModified: AIACT_DATE, isAccessibleForFree: true, isPartOf: { '@id': origin + '/#website' },
      about: { '@type': 'Legislation', name: 'Regulation (EU) 2024/1689 (AI Act)', legislationIdentifier: '32024R1689', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
      publisher: { '@id': 'https://5thelement.ai/#organization' },
      primaryImageOfPage: origin + AIACT_BADGE,
      hasPart: AIACT_MODULES.map(m => ({ '@type': 'WebPageElement', '@id': pageUrl + '#' + aiactAnchor(m), name: m[3][lang], url: pageUrl + '#' + aiactAnchor(m) }))
    }, ORG_NODE]
  };
  const ld = JSON.stringify(graph).replace(/</g, '\\u003c');
  return '<!doctype html><html lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>' + a(t.title) + ' — ' + a(firm.brand) + '</title><meta name="description" content="' + a(t.desc) + '"><meta name="robots" content="index,follow">'
    + '<link rel="canonical" href="' + a(pageUrl) + '"><meta property="og:title" content="' + a(t.title) + '"><meta property="og:description" content="' + a(t.desc) + '"><meta property="og:url" content="' + a(pageUrl) + '"><meta property="og:image" content="' + origin + AIACT_BADGE + '">'
    + '<script type="application/ld+json">' + ld + '</script>'
    + '<style>html{scroll-behavior:smooth}body{font:17px/1.65 system-ui,sans-serif;max-width:850px;margin:40px auto;padding:0 20px;color:#17212c}a{color:#087b86}.hero{display:flex;gap:20px;align-items:center;flex-wrap:wrap}.hero img{width:120px;height:120px}nav ol{columns:2;padding-left:1.4rem}section{margin:2rem 0;scroll-margin-top:16px}section:target h2{border-left:4px solid #087b86;padding-left:10px}.cta{display:inline-block;background:#087b86;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700;margin:8px 0}.limit{border:1px solid #d4a017;background:#fff8e1;padding:10px 14px;border-radius:6px}small{color:#555}</style></head><body>'
    + '<header><a href="/">' + a(UI[lang].home) + '</a> · <a href="' + PAGE + '">' + a(UI[lang].docs) + '</a> <small style="float:right">' + a(UI[lang].lang) + ': ' + switcher + '</small></header>'
    + '<main><div class="hero"><img src="' + AIACT_BADGE + '" width="120" height="120" alt="EU AI Act Ready"><div><h1>' + a(t.h1) + '</h1><p><small>' + a(UI[lang].updated) + ': <time datetime="' + AIACT_DATE + '">' + AIACT_DATE + '</time></small></p></div></div>'
    + '<p>' + a(t.lead) + '</p><p><strong>' + a(t.unique) + '</strong></p>'
    + '<h2>' + a(t.how) + '</h2><ol><li>' + a(t.how1) + '</li><li>' + a(t.how2) + '</li><li>' + a(t.how3) + '</li></ol>'
    + '<p><a class="cta" href="' + a(mail) + '">' + a(t.cta) + '</a></p>'
    + '<h2>' + a(t.verify) + '</h2><p>' + a(t.verifyText) + '</p><p class="limit">' + a(t.limit) + '</p>'
    + '<nav id="toc" aria-label="' + a(t.modules) + '"><h2>' + a(t.modules) + '</h2><ol>' + toc + '</ol></nav>' + sections + '</main>'
    + '<footer><small>' + a(firm.name) + ' · CUI ' + a(firm.cui) + ' · <a href="' + PAGE + '">' + a(UI[lang].docs) + '</a></small></footer></body></html>';
}

const MISSING = "[de completat]";
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PAGE = '/legal/';
const anchor = slug => PAGE + '#' + slug;
const docTitle = (slug, lang) => DOCS.find(d => d[0] === slug)[1][lang][0];

// v3.15 (owner decision 7 Dec 2026, D13): public e-mail = contact@aiventure.ro on every network domain, except 5thelement.ai (contact@5thelement.ai)
const EMAIL_BY_HOST = { "5thelement.ai": "contact@5thelement.ai" };
const EMAIL_DEFAULT = "contact@aiventure.ro";
async function loadFirm(env, host) {
  let rec = {};
  if (env.FIRMS_KV) {
    try {
      const raw = await env.FIRMS_KV.get('firm:' + (env.FIRM_ID || FIRM_DEFAULTS.id));
      if (raw) rec = JSON.parse(raw);
    } catch { /* invalid or missing record: defaults stay */ }
  }
  const i18n = {};
  for (const l of ['en', 'fr']) i18n[l] = { ...FIRM_DEFAULTS.i18n[l], ...((rec.i18n && rec.i18n[l]) || {}) };
  return { ...FIRM_DEFAULTS, ...rec, email: EMAIL_BY_HOST[host] || EMAIL_DEFAULT, representative: { ...FIRM_DEFAULTS.representative, ...(rec.representative || {}) }, i18n };
}

function fill(text, firm, lang) {
  const v = {
    name: firm.name, cui: firm.cui, reg: firm.reg, euid: firm.euid, address: firm.address,
    rep_name: firm.representative && firm.representative.name, rep_role: firm.representative && firm.representative.role,
    email: firm.email, phone: firm.phone,
    activity: firm.activity, reg_date: firm.reg_date, cert_date: firm.cert_date,
    retention_contact: firm.retention_contact, authority: firm.authority
  };
  if (lang !== 'ro' && firm.i18n && firm.i18n[lang]) Object.assign(v, firm.i18n[lang]);
  return text.replace(/\{\{(\w+)\}\}/g, (_, k) => (v[k] ? v[k] : MISSING));
}

function pickLang(host, url) {
  const q = url.searchParams.get('lang');
  if (q && LANGS.includes(q)) return { lang: q, explicit: true };
  return { lang: LANG_BY_HOST[host] || 'en', explicit: false };
}

// Head of the single page. ETALON hosts (firmsfinder.eu, Romanian) get the full SCHEMA set: meta + ONE JSON-LD @graph.
function etalonHead(host, title, description, e, sections) {
  const pageUrl = 'https://' + host + PAGE;
  const origin = 'https://' + host;
  const fullTitle = title + e.title_suffix;
  const a = escapeHtml;
  const m = (k, n, v) => '<meta ' + k + '="' + n + '" content="' + a(v) + '">';
  const org = { '@id': e.org_id };
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': pageUrl + '#webpage', url: pageUrl, name: title, description,
        isPartOf: { '@id': origin + '/#website' }, inLanguage: e.in_language,
        dateModified: LEGAL_DATE, datePublished: LEGAL_DATE, copyrightYear: Number(LEGAL_DATE.slice(0, 4)),
        isAccessibleForFree: true, publisher: org, author: org, creator: org, copyrightHolder: org,
        usageInfo: origin + e.usage_info, breadcrumb: { '@id': pageUrl + '#breadcrumb' },
        hasPart: sections.map(([slug, name]) => ({ '@type': 'WebPageElement', '@id': pageUrl + '#' + slug, name, url: pageUrl + '#' + slug }))
      },
      {
        '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: e.site_name,
        publisher: org, inLanguage: e.in_language, publishingPrinciples: origin + e.publishing_principles
      },
      (e.org_id === ORG_NODE['@id'] ? ORG_NODE : { '@type': 'Organization', '@id': e.org_id, name: e.org_name, url: e.org_url }),
      {
        '@type': 'BreadcrumbList', '@id': pageUrl + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: e.home_name, item: origin + '/' },
          { '@type': 'ListItem', position: 2, name: title, item: pageUrl }
        ]
      }
    ]
  };
  const ld = JSON.stringify(graph).replace(/</g, '\\u003c');
  return [
    '<title>' + a(fullTitle) + '</title>',
    '<link rel="canonical" href="' + a(pageUrl) + '">',
    m('name', 'description', description),
    m('name', 'robots', e.robots),
    m('property', 'og:type', e.og_type),
    m('property', 'og:title', fullTitle),
    m('property', 'og:description', description),
    m('property', 'og:url', pageUrl),
    m('property', 'og:site_name', e.site_name),
    m('property', 'og:locale', e.og_locale),
    m('property', 'og:image', e.image),
    m('property', 'og:image:alt', e.image_alt),
    m('property', 'og:image:width', e.image_width),
    m('property', 'og:image:height', e.image_height),
    m('name', 'twitter:card', e.twitter_card),
    m('name', 'twitter:title', fullTitle),
    m('name', 'twitter:description', description),
    m('name', 'twitter:image', e.image),
    m('name', 'twitter:image:alt', e.image_alt),
    m('name', 'twitter:site', e.twitter_site),
    m('name', 'author', e.author_meta),
    m('name', 'referrer', e.referrer),
    '<script type="application/ld+json">' + ld + '</script>'
  ].join('');
}

function pageHTML(host, lang, explicit, firm) {
  const ui = UI[lang];
  const a = escapeHtml;
  const title = ui.docs;
  const description = fill(ui.desc, firm, lang);
  const sections = DOCS.map(([slug, t]) => [slug, t[lang][0]]);
  const etalon = ETALON[host] && lang === ETALON[host].html_lang ? ETALON[host] : null;
  const headMeta = etalon
    ? etalonHead(host, title, description, etalon, sections)
    : '<meta name="robots" content="index,follow"><title>' + a(title) + ' — ' + a(firm.brand) + '</title><meta name="description" content="' + a(description) + '"><link rel="canonical" href="https://' + host + PAGE + '">'
      + '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': [
          { '@type': 'WebPage', '@id': 'https://' + host + PAGE + '#webpage', url: 'https://' + host + PAGE, name: title, inLanguage: lang, publisher: { '@id': ORG_NODE['@id'] }, about: { '@id': ORG_NODE['@id'] } },
          ORG_NODE] }).replace(/</g, '\\u003c') + '</script>';
  const switcher = LANGS.map(l => l === lang ? '<strong>' + l.toUpperCase() + '</strong>' : '<a href="' + PAGE + '?lang=' + l + '" hreflang="' + l + '">' + l.toUpperCase() + '</a>').join(' · ');
  const toc = sections.map(([slug, name]) => '<li><a href="#' + slug + '">' + a(name) + '</a></li>').join('');
  const body = DOCS.map(([slug, t]) => {
    const [name, paragraphs] = t[lang];
    let extra = '';
    if (slug === 'legal-notice' && Array.isArray(firm.social) && firm.social.length) {
      extra = '<p>' + a(ui.official) + ':</p><ul>' + firm.social.map(s => '<li><a href="' + a(s.url) + '" rel="me noopener">' + a(s.label) + '</a></li>').join('') + '</ul>';
    }
    if (slug === 'eu-ai-act') {
      extra = '<p>' + a(AIACT_UI[lang].legalLink) + '<a href="' + AIACT_PAGE + '">' + a(AIACT_UI[lang].title) + '</a></p>';
    }
    return '<section id="' + slug + '"><h2>' + a(name) + '</h2>' + paragraphs.map(p => '<p>' + a(fill(p, firm, lang)) + '</p>').join('') + extra + '<p><small><a href="#toc">' + a(ui.top) + '</a></small></p></section>';
  }).join('');
  return '<!doctype html><html lang="' + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + headMeta
    + '<style>html{scroll-behavior:smooth}body{font:17px/1.65 system-ui,sans-serif;max-width:850px;margin:40px auto;padding:0 20px;color:#17212c}a{color:#087b86}nav ol{columns:2;padding-left:1.4rem}section{margin:2.2rem 0;scroll-margin-top:16px}section:target h2{border-left:4px solid #087b86;padding-left:10px}main{margin:2rem 0}small{color:#555}</style></head><body>'
    + '<header><a href="/">' + a(ui.home) + '</a> <small style="float:right">' + a(ui.lang) + ': ' + switcher + '</small></header>'
    + '<main><h1>' + a(title) + '</h1><p><small>' + a(ui.updated) + ': <time datetime="' + LEGAL_DATE + '">' + LEGAL_DATE + '</time></small></p>'
    + '<nav id="toc" aria-label="' + a(ui.toc) + '"><h2>' + a(ui.toc) + '</h2><ol>' + toc + '</ol></nav>' + body + '</main>'
    + '<footer><small>' + a(firm.name) + ' · CUI ' + a(firm.cui) + '</small></footer></body></html>';
}

// Footer strip: ONE source for all network sites. Every link goes to its section of the single page (/legal/#slug).
function stripHTML(lang, firm) {
  const links = DOCS.map(([s, t]) => '<a href="' + anchor(s) + '">' + escapeHtml(t[lang][0]) + '</a>').join('');
  return '<style>#aiventure-legal-strip{display:block!important;width:100%!important;margin:0!important;padding:18px 20px!important;background:#000!important;color:#b9c7d8!important;border-top:1px solid #303b48!important;font:13px/1.7 Arial,sans-serif!important;text-align:center!important;position:static!important;clear:both!important}#aiventure-legal-strip p{margin:0 0 6px!important;font:13px/1.7 Arial,sans-serif!important;color:#b9c7d8!important}#aiventure-legal-strip nav{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:2px 16px!important}#aiventure-legal-strip nav a{display:inline!important;padding:2px 0!important;font:13px/1.7 Arial,sans-serif!important;color:#b9c7d8!important;text-decoration:none!important}#aiventure-legal-strip nav a:hover{color:#fff!important;text-decoration:underline!important}</style>'
    + '<div id="aiventure-legal-strip"><p><strong>' + escapeHtml(firm.name) + '</strong> · CUI ' + escapeHtml(firm.cui) + '</p><nav aria-label="' + escapeHtml(UI[lang].docs) + '">' + links + '</nav>'
    + aiactStripRow(lang) + refsStripRow(lang) + '</div>';
}

// v3.16 third row of the shared footer: references (founder/author, books, publications, directories, networks).
const REF_UI = {
  ro: { fondator: 'fondator', li_personal: 'LinkedIn personal', titlu: 'Referințe', fond: 'Fondator și autor', carti: 'Cărți', pub: 'Publicații', dir: 'Directoare', ret: 'Rețele', despre: 'Despre', presa: 'Presă', curand: 'în curs de publicare' },
  en: { fondator: 'founder', li_personal: 'Personal LinkedIn', titlu: 'References', fond: 'Founder & author', carti: 'Books', pub: 'Publications', dir: 'Directories', ret: 'Social', despre: 'About', presa: 'Press', curand: 'forthcoming' },
  fr: { fondator: 'fondateur', li_personal: 'LinkedIn personnel', titlu: 'Références', fond: 'Fondateur et auteur', carti: 'Livres', pub: 'Publications', dir: 'Annuaires', ret: 'Réseaux', despre: 'À propos', presa: 'Presse', curand: 'à paraître' }
};
function refsStripRow(lang) {
  const t = REF_UI[lang] || REF_UI.en, R = REF || {};
  const A = (u, txt) => u ? '<a href="' + escapeHtml(u) + '" rel="noopener" target="_blank">' + escapeHtml(txt) + '</a>' : '';
  const grp = (label, items) => { const x = items.filter(Boolean); return x.length ? '<span class="aiv-ref-g"><b>' + escapeHtml(label) + ':</b> ' + x.join(' · ') + '</span>' : ''; };
  const F = R.fondator_autor || {};
  const books = (R.carti || []).map(b => b && b.url ? A(b.url, (b.titlu_scurt || b.titlu || '').split(':')[0] + (b.stare === 'live' ? '' : ' (' + t.curand + (b.isbn ? ', ISBN ' + b.isbn : '') + ')')) : '');
  const pubLabel = (p) => p.eticheta || (/TR-001/.test(p.titlu || '') ? 'TR-001' : String(p.titlu || '').split(' — ')[0] + (p.versiune ? ' v' + p.versiune : ''));
  const pubs = (R.publicatii || []).map(p => A(p.url, (p.editor ? p.editor.split(' ')[0] + ' — ' : '') + pubLabel(p)));
  const dirs = (R.directoare || []).filter(d => d && d.url && d.stare === 'live').map(d => A(d.url, d.nume));
  const nets = (R.retele_sociale || []).filter(n => n && n.url && !/whatsapp/i.test(n.nume)).map(n => A(n.url, n.nume.replace(/ \(firmă\)/, '').replace(/ \(Dan Ionescu\)/, ' (' + t.fondator + ')')));
  const P = R.pagini || {};
  return '<style>#aiventure-refs{margin:14px 0 0!important;padding-top:12px!important;border-top:1px solid #303b48!important;display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:6px 22px!important;font:13px/1.7 Arial,sans-serif!important;color:#b9c7d8!important}#aiventure-refs b{color:#fff!important;font-weight:700!important}#aiventure-refs a{color:#b9c7d8!important;text-decoration:none!important}#aiventure-refs a:hover{color:#fff!important;text-decoration:underline!important}</style>'
    + '<div id="aiventure-refs" aria-label="' + escapeHtml(t.titlu) + '">'
    + grp(t.carti, books) + grp(t.pub, pubs) + grp(t.dir, dirs) + grp(t.ret, nets)
    + grp('AiVenture', [A(P.despre, t.despre), A(P.presa, t.presa)])
    + '</div>';
}

// Second row of the shared footer: EU AI Act Ready badge + the 10 modules, each linking to its section of /legal/eu-ai-act/.
function aiactStripRow(lang) {
  const t = AIACT_UI[lang];
  const mods = AIACT_MODULES.map(m => '<a href="' + AIACT_PAGE + '#' + aiactAnchor(m) + '">' + escapeHtml(m[3][lang]) + '</a>').join('');
  return '<style>#aiventure-aiact{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:center!important;gap:8px 14px!important;margin:14px 0 0!important;padding-top:12px!important;border-top:1px solid #303b48!important}#aiventure-aiact img{width:56px!important;height:56px!important;display:inline-block!important}#aiventure-aiact a{color:#b9c7d8!important;text-decoration:none!important;font:13px/1.7 Arial,sans-serif!important}#aiventure-aiact a:hover{color:#fff!important;text-decoration:underline!important}#aiventure-aiact strong a{color:#fff!important;font-weight:700!important}</style>'
    + '<div id="aiventure-aiact"><a href="' + AIACT_PAGE + '"><img src="' + AIACT_BADGE + '" width="56" height="56" alt="EU AI Act Ready" loading="lazy"></a>'
    + '<strong><a href="' + AIACT_PAGE + '">' + escapeHtml(t.strip) + '</a></strong>' + mods + '</div>';
}

// =====================================================================================
// v3.0 RETEA: one pass over every HTML page of a network domain
// =====================================================================================
const RETEA_VERSION = 'v3.18'; // v3.18 2026-12-09: GoodFirms URL corectat (ai-venture-srl) + Termene.ro, ListaFirme.ro, FirmeAlert.ro in sameAs/directoare
const ORG_ID = ORG_NODE['@id'];
const LOOP_GUARD = 'x-aiv-retea-pass';
const MAX_HTML = 3000000;
const GDPR_ORIGIN = 'https://gdpr.aiventure.ro';
// v3.17 Microsoft Clarity: official tag (once per page) + bridge that sends the visitor's choice from the AiVenture banner.
// Without consent Clarity runs cookieless (no _clck/_clsk); with consent it sets its cookies. Change the ID here only.
const CLARITY_ID = 'zpdrkbhu2x';
const CLARITY_MARK = 'clarity.ms/tag/';
const clarityTag = () => '<script type="text/javascript">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};'
  + 't=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);'
  + '})(window,document,"clarity","script","' + CLARITY_ID + '");</script>'
  + '<script>(function(){function s(c){if(!c||!window.clarity)return;window.clarity("consentv2",{ad_Storage:c.marketing?"granted":"denied",analytics_Storage:c.analytics?"granted":"denied"});}'
  + 'window.addEventListener("aiv:consent",function(e){s(e.detail);});if(window.aivConsent)s(window.aivConsent);})();</script>';
const withClarity = (html, stats) => {
  if (html.includes(CLARITY_MARK)) return html;               // already on the page (ex. pasted by hand): never twice
  if (!/<\/head>/i.test(html)) return html;
  if (stats) stats.clarity = 1;
  return html.replace(/<\/head>/i, () => clarityTag() + '</head>');
};
const ORG_TYPES = new Set(['Organization', 'Corporation', 'LocalBusiness', 'ProfessionalService', 'OnlineBusiness']);
const isAiventureOrg = (n) => {
  if (!n || typeof n !== 'object' || Array.isArray(n)) return false;
  if (n['@id'] === ORG_ID) return true;
  const types = [].concat(n['@type'] || []);
  if (!types.some(t => ORG_TYPES.has(t))) return false;
  const names = [n.name, n.legalName, n.alternateName].flat().filter(Boolean).join(' ');
  return /aiventure/i.test(names) || String(n.taxID || n.vatID || '').includes('51415878');
};
// Walk any JSON-LD value: AiVenture org copies -> {"@id": ORG_ID}; every Offer aligned on ONE pattern (normOffer).
const isOfferType = (v) => { const t = [].concat(v['@type'] || []); return t.includes('Offer') || t.includes('AggregateOffer'); };
// ONE pattern for every offer on every site (model: aiventure.ro/servicii-geo/ GEO-01):
//   name, url, price, priceCurrency, priceSpecification{price, priceCurrency, valueAddedTaxIncluded:false},
//   availability, seller=ORG, itemOffered{@type, name, provider=ORG} (+ areaServed România on RO sites).
// Prices are NEVER invented: an offer without a price on the page is removed from schema.org (Google rejects it).
function normOffer(o, ctx, stats) {
  const ps = o.priceSpecification && typeof o.priceSpecification === 'object' && !Array.isArray(o.priceSpecification) ? o.priceSpecification : null;
  const isAgg = [].concat(o['@type'] || []).includes('AggregateOffer');
  let price = o.price ?? (ps && ps.price);
  const currency = o.priceCurrency || (ps && ps.priceCurrency);
  if (isAgg && price == null) price = o.lowPrice;
  if (price == null || price === '' || !currency) { stats.dropped++; return null; }
  const item = o.itemOffered && typeof o.itemOffered === 'object' && !Array.isArray(o.itemOffered) ? { ...o.itemOffered } : null;
  const name = o.name || (item && item.name) || ctx.parentName;
  if (!name) { stats.dropped++; return null; }
  const out = { ...o, '@type': isAgg ? 'AggregateOffer' : 'Offer', name };
  if (!isAgg) out.price = Number.isFinite(Number(price)) ? Number(price) : price;
  out.priceCurrency = currency;
  out.priceSpecification = { ...(ps || {}), '@type': (ps && ps['@type']) || 'PriceSpecification',
    price: ps && ps.price != null ? ps.price : out.price ?? price, priceCurrency: currency, valueAddedTaxIncluded: false };
  if (!out.url) out.url = ctx.pageUrl;
  if (!out.availability) out.availability = 'https://schema.org/InStock';
  out.seller = { '@id': ORG_ID };
  delete out.offeredBy;
  if (item || !ctx.parentName) {
    const it = item || { '@type': 'Service', name };
    if (!it['@type']) it['@type'] = 'Service';
    delete it.offers; // the outer offer already carries the price: no second copy of the same offer
    if (!it.name) it.name = name;
    const tt = [].concat(it['@type']);
    if (!tt.includes('Product') && !it.provider) it.provider = { '@id': ORG_ID };
    if (ctx.lang === 'ro' && !it.areaServed && !tt.includes('Product')) it.areaServed = { '@type': 'Country', name: 'România' };
    out.itemOffered = it;
  }
  stats.offer++;
  return out;
}
function fixNode(v, stats, ctx) {
  if (Array.isArray(v)) return v.map(x => fixNode(x, stats, ctx)).filter(x => x !== null);
  if (!v || typeof v !== 'object') return v;
  if (isAiventureOrg(v)) { stats.org++; return { '@id': ORG_ID }; }
  const childCtx = { ...ctx, parentName: (!isOfferType(v) && typeof v.name === 'string') ? v.name : ctx.parentName };
  const out = {};
  for (const [k, x] of Object.entries(v)) {
    const r = fixNode(x, stats, childCtx);
    if (r === null || (Array.isArray(r) && Array.isArray(x) && x.length && !r.length)) continue;
    out[k] = r;
  }
  if (isOfferType(out)) return normOffer(out, ctx, stats);
  return out;
}
function fixLd(text, stats, ctx) {
  let j;
  try { j = JSON.parse(text); } catch (e) { return null; } // invalid JSON-LD: leave it as it is
  const isTopOrg = (n) => isAiventureOrg(n);
  if (Array.isArray(j)) {
    const kept = j.filter(n => { if (isTopOrg(n)) { stats.org++; return false; } return true; });
    const r = fixNode(kept, stats, ctx); return r.length ? JSON.stringify(r) : '';
  }
  if (j && Array.isArray(j['@graph'])) {
    const graph = j['@graph'].filter(n => { if (isTopOrg(n)) { stats.org++; return false; } return true; });
    const g = fixNode(graph, stats, ctx);
    if (!g.length) return '';
    return JSON.stringify({ ...j, '@graph': g });
  }
  if (isTopOrg(j)) { stats.org++; return ''; }
  const r = fixNode(j, stats, ctx);
  return r === null ? '' : JSON.stringify(r);
}
function retouchHtml(html, host, firm, stats, pageUrl) {
  const ctx = { pageUrl: pageUrl || 'https://' + host + '/', lang: LANG_BY_HOST[host] || 'en', parentName: null };
  // 1+2. schema.org
  html = html.replace(/<script([^>]*type=["']application\/ld\+json["'][^>]*)>([\s\S]*?)<\/script>/gi, (all, attrs, body) => {
    const fixed = fixLd(body, stats, ctx);
    if (fixed === null) return all;
    if (fixed === '') return '';
    return '<script' + attrs + '>' + fixed.replace(/</g, '\\u003c') + '</script>';
  });
  const orgLd = '<script type="application/ld+json" id="aiventure-org">' +
    JSON.stringify(EXTRA_NODES.length ? { '@context': 'https://schema.org', '@graph': [ORG_NODE, ...EXTRA_NODES] } : { '@context': 'https://schema.org', ...ORG_NODE }).replace(/</g, '\\u003c') + '</script>';
  if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, () => orgLd + '</head>');
  html = withClarity(html, stats);
  // 3. visible text (legal spellings)
  const before = html.length;
  html = html.replace(/P(ă|a|&#259;)durea Pustnicul\b/g, 'P$1durea Pustnicu').replace(/PĂDUREA PUSTNICUL\b/g, 'PĂDUREA PUSTNICU')
             .replace(/\bAiVenture SRL\b/g, 'AiVenture S.R.L.').replace(/\bAIVENTURE SRL\b/g, 'AIVENTURE S.R.L.');
  if (html.length !== before) stats.text++;
  // 4+5. footer strip + GDPR, only when missing
  let tail = '';
  const { lang } = pickLang(host, new URL('https://' + host + '/'));
  if (!html.includes('id="aiventure-legal-strip"')) { tail += stripHTML(lang, firm); stats.footer = 1; }
  if (!html.includes(GDPR_ORIGIN + '/gdpr.js')) {
    tail += '<script src="' + GDPR_ORIGIN + '/gdpr.js" data-site="' + host + '" data-lang="auto" data-accent="#f5c518" data-privacy-url="/legal/#privacy" defer></script>';
    stats.gdpr = 1;
  }
  if (!html.includes(GDPR_ORIGIN + '/stats.js')) tail += '<script src="' + GDPR_ORIGIN + '/stats.js" data-site="' + host + '" data-scope="all" defer></script>';
  if (tail) html = /<\/body>/i.test(html) ? html.replace(/<\/body>(?![\s\S]*<\/body>)/i, () => tail + '</body>') : html + tail;
  return html;
}

// v3.11 (owner decision 30 Nov 2026, 20:10): an asterisk next to every AiVenture price, and under the offer
// ONE note "* Prețurile sunt fără TVA." (under each <section> that holds marked prices; otherwise at the end of the page).
// Lot 1 = aiventure.ro only. "+ TVA" / "fără TVA" next to a price -> "*". 0 (free), old crossed-out price and exchange
// rate are left alone. Client example pages (/intentii/, /blog/) are not touched. "Cod TVA", "CUI/TVA" stay untouched.
const VAT_CLEAN_HOSTS = new Set(['aiventure.ro']);
const VAT_SKIP_PATHS = [/^\/intentii\//, /^\/blog\//];
const VAT_MARK = '<sup class="aiv-vat">*</sup>';
const VAT_NOTE = '<p class="aiv-vat-note" style="margin:14px 0 0;font-size:13px;opacity:.8">* Prețurile sunt fără TVA.</p>';
const T = '(?:<[^>]+>|\\s)*';
const NUM = '(\\d{1,3}(?:[ .\\u00a0]\\d{3})*(?:,\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)';
const UNIT = '(\\s?(?:€|EUR|lei|RON))((?:' + T + '\\/' + T + '(?:lună|an|lun&#259;|apel|raport|proiect|pagină|lucrare))?)';
const PRICE_RE = new RegExp(NUM + UNIT + '(' + T + '(?:\\+\\s*TVA\\b|(?:fără|f&#259;r&#259;)\\s*TVA\\b))?(?!' + T + '=)', 'g');
function cleanVat(html, stats, path) {
  if (VAT_SKIP_PATHS.some(r => r.test(path || '/'))) return html;
  // v3.13: <head>, <title>, <textarea> and <option> are never touched (a <sup> there breaks the page title / meta description)
  html = html.split(/(<!--aiv-exemplu-->[\s\S]*?<!--\/aiv-exemplu-->|<head[\s>][\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<title[\s\S]*?<\/title>|<textarea[\s\S]*?<\/textarea>|<option[\s\S]*?<\/option>)/i).map((part, i) => {
    if (i % 2) return /application\/ld\+json/i.test(part.slice(0, 80)) ? part.replace(/\s*\+\s*TVA\b/g, '') : part; // JSON-LD text: drop "+ TVA" (VAT already in priceSpecification)
    // owner decision 30 Nov 2026: the old "(*)" marker for the voice option (/contabili/) is removed; "*" now means only "fără TVA"
    part = part.replace(/\s?\(\*\)\s?(?=[?.,:;)]|<)/g, '').replace(/\s?\(\*\)/g, '');
    return part.replace(PRICE_RE, (all, num, unit, per, vat, off, str) => {
      const before = str.slice(Math.max(0, off - 40), off);
      if (str.lastIndexOf('<', off - 1) > str.lastIndexOf('>', off - 1)) return all;            // inside a tag (attribute value of any length) - v3.13
      if (/^0+(?:[.,]0+)?$/.test(num.replace(/[ . ]/g, ''))) return all;                     // free
      if (/(?:în loc de|curs(?:ul)?(?: fix)?|=)\s*(?:<[^>]+>|\s)*$/i.test(before)) return all;     // old price / exchange rate
      stats.vat++;
      return num + unit + per + VAT_MARK;
    });
  }).join('');
  // any "+ TVA" left right after a marked price (ex. "990 €* /proiect + TVA") goes away
  html = html.replace(/(<sup class="aiv-vat">\*<\/sup>[^<]{0,25}?)\s*\+\s*TVA\b/g, '$1');
  if (!stats.vat) return html;
  // one note under each <section> that contains marked prices; prices outside any section -> one note at the end
  const out = []; let pos = 0; let orphan = false;
  const re = /<sup class="aiv-vat">\*<\/sup>/g; let m; const closes = new Set();
  while ((m = re.exec(html))) {
    const c = html.indexOf('</section>', m.index);
    const o = html.lastIndexOf('<section', m.index);
    if (c !== -1 && o !== -1) closes.add(c); else orphan = true;
  }
  for (const c of [...closes].sort((x, y) => x - y)) { out.push(html.slice(pos, c), VAT_NOTE); pos = c; }
  out.push(html.slice(pos));
  html = out.join('');
  if (orphan) html = html.includes('id="aiventure-legal-strip"')
    ? html.replace(/(<style>#aiventure-legal-strip)/, VAT_NOTE + '$1')
    : html.replace(/<\/body>(?![\s\S]*<\/body>)/i, () => VAT_NOTE + '</body>');
  return html;
}
const gdprTags = (host) => '<script src="' + GDPR_ORIGIN + '/gdpr.js" data-site="' + host + '" data-lang="auto" data-accent="#f5c518" data-privacy-url="/legal/#privacy" defer></script>'
  + '<script src="' + GDPR_ORIGIN + '/stats.js" data-site="' + host + '" data-scope="all" defer></script>';
const withGdpr = (html, host) => withClarity(html.replace(/<\/body>(?![\s\S]*<\/body>)/i, () => gdprTags(host) + '</body>'));
async function retea(request, env, host) {
  if (request.headers.get(LOOP_GUARD)) return fetch(request); // our own sub-request came back through the route
  const headers = new Headers(request.headers);
  headers.set(LOOP_GUARD, '1');
  let res;
  try {
    res = await fetch(new Request(request.url, { method: request.method, headers, body: (request.method === 'GET' || request.method === 'HEAD') ? undefined : request.body, redirect: 'manual' }));
  } catch (e) { return fetch(request); }
  if (request.method !== 'GET' || res.status !== 200) return res;
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  if (parseInt(res.headers.get('content-length') || '0', 10) > MAX_HTML) return res;
  let html;
  try { html = await res.text(); } catch (e) { return fetch(request); }
  try {
    const firm = await loadFirm(env, host);
    const stats = { org: 0, offer: 0, dropped: 0, text: 0, vat: 0, footer: 0, gdpr: 0, clarity: 0 };
    const u = new URL(request.url);
    let out = retouchHtml(html, host, firm, stats, 'https://' + host + u.pathname);
    if (VAT_CLEAN_HOSTS.has(host)) out = cleanVat(out, stats, u.pathname);
    const h = new Headers(res.headers);
    h.delete('content-length'); h.delete('content-encoding');
    h.set('X-AiVenture-Retea', RETEA_VERSION + ' org=' + stats.org + ' offer=' + stats.offer + ' dropped=' + stats.dropped + ' text=' + stats.text + ' vat=' + stats.vat + ' footer=' + stats.footer + ' gdpr=' + stats.gdpr + ' clarity=' + stats.clarity);
    return new Response(out, { status: 200, headers: h });
  } catch (e) {
    return new Response(html, res);
  }
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    // A host outside the AiVenture network is not ours: pass through to its origin (v1.x answered 403).
    if (!ALLOWED_HOSTS.has(host)) return fetch(request);
    await refreshOrg();

    const path = url.pathname.replace(/\/+$/, '');
    if (path === AIACT_BADGE) {
      const r = await fetch(AIACT_BADGE_SOURCE, { cf: { cacheEverything: true, cacheTtl: 86400 } });
      if (!r.ok) return new Response('Not found', { status: 404 });
      return new Response(r.body, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=86400' } });
    }
    if (path === '/legal/strip.html') {
      const asked0 = (url.searchParams.get('host') || '').toLowerCase().replace(/^www\./, '');
      const firm = await loadFirm(env, ALLOWED_HOSTS.has(asked0) ? asked0 : host);
      const asked = (url.searchParams.get('host') || '').toLowerCase().replace(/^www\./, '');
      const { lang } = pickLang(ALLOWED_HOSTS.has(asked) ? asked : host, url);
      return new Response(stripHTML(lang, firm), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'X-Robots-Tag': 'noindex,nofollow' } });
    }
    if (path === '/legal/eu-ai-act') {
      const firm = await loadFirm(env, host);
      const { lang } = pickLang(host, url);
      return new Response(withGdpr(aiactPageHTML(host, lang, firm), host), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
    }
    if (path === '/legal') {
      const firm = await loadFirm(env, host);
      const { lang, explicit } = pickLang(host, url);
      return new Response(withGdpr(pageHTML(host, lang, explicit, firm), host), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
    }
    if (path.startsWith('/legal/')) {
      const slug = path.slice('/legal/'.length);
      if (DOCS.some(d => d[0] === slug)) {
        const q = url.searchParams.get('lang');
        const keep = q && LANGS.includes(q) ? '?lang=' + q : '';
        return new Response(null, { status: 301, headers: { 'Location': PAGE + keep + '#' + slug, 'Cache-Control': 'public, max-age=3600' } });
      }
      return new Response('Not found', { status: 404 });
    }
    // v3.0: every other page of the domain (route <domain>/*): schema.org + prices + footer + GDPR in one pass
    return retea(request, env, host);
  }
};
