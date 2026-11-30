// בניית האתר:  node build.mjs   (ללא התקנות וללא תלויות)
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import cfg from './src/config.mjs';
import he from './src/content.he.mjs';
import ru from './src/content.ru.mjs';
import en from './src/content.en.mjs';
import { logoMark, skyline } from './src/graphics.mjs';
import { bodies, layout, jsonLd, esc, absUrl, pagePath, LANDING, isLanding, landingData } from './src/templates.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const src = (f) => join(root, 'src', f);
const out = (f) => join(root, 'site', f);
const write = (f, data) => {
  mkdirSync(dirname(out(f)), { recursive: true });
  writeFileSync(out(f), data);
};
const hash = (data) => createHash('sha1').update(data).digest('hex').slice(0, 8);

const LANGS = { he, ru, en };
const PAGES = ['home', ...LANDING, 'accessibility', 'privacy'];

/* ---------- נכסים ---------- */
const app = readFileSync(src('app.js'), 'utf8');
write('assets/app.js', app);
write('assets/city-far.svg', skyline({ seed: 11, minH: 90, maxH: 205, fill: '#17171b' }));
write('assets/city-near.svg', skyline({ seed: 29, minH: 45, maxH: 140, fill: '#24242a', windows: true }));
write('assets/favicon.svg', logoMark({ id: 'f' }).replace(/ class=""| aria-hidden="true"| focusable="false"| pathLength="100"/g, ''));
if (existsSync(src('static'))) {
  for (const f of readdirSync(src('static'))) {
    mkdirSync(out('assets'), { recursive: true });
    copyFileSync(join(src('static'), f), out(`assets/${f}`));
  }
}
write('assets/oren-taxi.vcf', [
  'BEGIN:VCARD', 'VERSION:3.0',
  'N;CHARSET=UTF-8:מולדבסקי;אורן;;;',
  'FN;CHARSET=UTF-8:אורן מולדבסקי – OREN TAXI',
  `ORG;CHARSET=UTF-8:${cfg.brandLatin}`,
  `TEL;TYPE=CELL:${cfg.phoneIntl}`,
  `ADR;CHARSET=UTF-8;TYPE=WORK:;;;${cfg.city.he};;;ישראל`,
  `URL:${cfg.domain}/`,
  'END:VCARD', '',
].join('\r\n'));

/* ---------- CSS מוטמע בתוך כל דף: אפס בקשות שחוסמות ציור ---------- */
const css = readFileSync(src('styles.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/ ?([{};,]) ?/g, '$1')
  .replace(/;}/g, '}')
  .trim();

const fontsUrl = (lang) =>
  'https://fonts.googleapis.com/css2?family=Assistant:wght@400..800&family=Heebo:wght@500..900' +
  (lang === 'ru' ? '&family=Roboto:wght@500..900&family=Source+Sans+3:wght@400..800' : '') +
  '&display=swap';

const fonts = (lang) => {
  const u = esc(fontsUrl(lang));
  return `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="${u}"><link rel="stylesheet" href="${u}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${u}"></noscript>`;
};

// מחיל את הגדרות הנגישות לפני הציור הראשון, כדי שלא יהיה הבזק
const boot = `(function(d){d.classList.add('js');try{var p=JSON.parse(localStorage.getItem('oren-a11y'))||{};['contrast','gray','links','font','motion','cursor'].forEach(function(k){if(p[k])d.classList.add('a-'+k)});if(p.size){d.style.fontSize=[100,112.5,125,140][p.size]+'%';d.classList.add('a-big')}}catch(e){}})(document.documentElement)`;

function render(lang, page) {
  const t = LANGS[lang];
  const path = pagePath(lang, page);
  const prefix = '../'.repeat(path.split('/').filter(Boolean).length);
  const c = { t, lang, page, root: prefix, link: (p) => prefix + p || './' };
  const meta =
    page === 'home' ? t.seo
      : isLanding(page) ? landingData(t, page)
        : { title: `${t.pages[page].title} | ${cfg.brandLatin} – ${t.brand}`, description: t.pages[page].description };
  const url = absUrl(path);
  const og = absUrl(`assets/og-${lang}.png`);
  const alt = (l) => absUrl(pagePath(l, page));

  const html = `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="application-name" content="${cfg.brandLatin}">
<meta name="apple-mobile-web-app-title" content="${cfg.brandLatin}">
<meta name="author" content="${esc(t.name)}">
${cfg.googleVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleVerification)}">` : ''}
${cfg.bingVerification ? `<meta name="msvalidate.01" content="${esc(cfg.bingVerification)}">` : ''}
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="he-IL" href="${alt('he')}">
<link rel="alternate" hreflang="ru" href="${alt('ru')}">
<link rel="alternate" hreflang="en" href="${alt('en')}">
<link rel="alternate" hreflang="x-default" href="${alt('he')}">
<meta name="theme-color" content="#0b0b0c">
<meta name="color-scheme" content="light">
<meta name="geo.region" content="IL-M">
<meta name="geo.placename" content="${cfg.city.en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${cfg.brandLatin}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t.locale}">
${Object.values(LANGS).filter((x) => x.lang !== lang).map((x) => `<meta property="og:locale:alternate" content="${x.locale}">`).join('\n')}
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.seo.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${prefix}assets/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${prefix}assets/apple-touch-icon.png">
<link rel="manifest" href="${prefix}site.webmanifest">
${fonts(lang)}
<style>${css.replaceAll('{{ASSETS}}', `${prefix}assets/`)}</style>
<script>${boot}</script>
<script src="${prefix}assets/app.js?v=${hash(app)}" defer></script>
<script type="application/ld+json">${jsonLd(c, meta)}</script>
</head>
${layout(c, bodies[page](c))}
</html>
`;
  write(`${path}index.html`, html);
  return html.length;
}

for (const lang of Object.keys(LANGS)) for (const page of PAGES) {
  const size = render(lang, page);
  console.log(`✓ /${pagePath(lang, page)}  ${(size / 1024).toFixed(0)}KB`);
}

/* ---------- 404 ---------- */
const base = new URL(`${cfg.domain}/`).pathname;
const nf = (t, lang) => `<section lang="${lang}" dir="${t.dir}"><h1>${t.pages.notFound.title}</h1><p>${t.pages.notFound.text}</p><a class="btn" href="${base}${pagePath(lang, 'home')}">${t.pages.back}</a></section>`;
write('404.html', `<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>404 | ${cfg.brandLatin}</title><meta name="robots" content="noindex">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">${fonts('ru')}
<style>${css.replaceAll('{{ASSETS}}', `${base}assets/`)}</style></head>
<body><main class="nf">${logoMark({ id: 'nf' })}${nf(he, 'he')}${nf(ru, 'ru')}${nf(en, 'en')}</main></body></html>
`);

/* ---------- קבצי SEO ושרת ---------- */
const urls = PAGES.flatMap((page) => Object.keys(LANGS).map((lang) => `<url>
<loc>${absUrl(pagePath(lang, page))}</loc>
<lastmod>${cfg.updated}</lastmod>
<xhtml:link rel="alternate" hreflang="he-IL" href="${absUrl(pagePath('he', page))}"/>
<xhtml:link rel="alternate" hreflang="ru" href="${absUrl(pagePath('ru', page))}"/>
<xhtml:link rel="alternate" hreflang="en" href="${absUrl(pagePath('en', page))}"/>
<xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(pagePath('he', page))}"/>
</url>`));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${cfg.domain}/sitemap.xml\n`);
// תקציר העסק למנועי חיפוש מבוססי בינה מלאכותית
write('llms.txt', [
  `# ${cfg.brandLatin} (${he.brand})`,
  '',
  `> ${en.seo.description}`,
  '',
  `- Phone and WhatsApp: ${cfg.phoneIntl}`,
  `- Service area: ${cfg.areas.en.join(', ')}, and Ben Gurion Airport (TLV)`,
  '- Languages: Hebrew, Russian, English',
  '',
  ...Object.values(LANGS).flatMap((t) => [
    `## ${t.lang}`,
    `- [${t.seo.title}](${absUrl(pagePath(t.lang, 'home'))}): ${t.seo.description}`,
    ...LANDING.map((p) => `- [${landingData(t, p).title}](${absUrl(pagePath(t.lang, p))}): ${landingData(t, p).description}`),
    '',
  ]),
].join('\n'));
write('site.webmanifest', JSON.stringify({
  name: `${cfg.brandLatin} – ${he.brand}`, short_name: cfg.brandLatin, lang: 'he', dir: 'rtl',
  start_url: './', display: 'standalone', background_color: '#0b0b0c', theme_color: '#0b0b0c',
  icons: [192, 512].map((s) => ({ src: `assets/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })),
}, null, 2));
write('_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400
`);
write('.htaccess', `ErrorDocument 404 ${base}404.html
AddDefaultCharset utf-8
AddType application/manifest+json .webmanifest
AddType text/vcard .vcf
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript image/svg+xml application/json application/xml
</IfModule>
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  <FilesMatch "\\.(js|svg|png)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
`);

if (cfg.domain.includes('example.com')) {
  console.warn('\n⚠ עדיין מוגדר דומיין לדוגמה. לעדכן את domain ב-src/config.mjs ולבנות שוב לפני העלאה לאוויר.');
}
