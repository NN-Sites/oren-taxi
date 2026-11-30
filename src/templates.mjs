import cfg from './config.mjs';
import { logoMark, sprite, icon, scene, areaMap } from './graphics.mjs';
import landingContent, { labels } from './landing.mjs';

// עמודי נחיתה: נתב״ג (מקובצי התוכן) ועמודי השירות
export const LANDING = ['airport', 'airport-pickup', 'intercity', 'events', 'medical', 'regular-rides', 'parcels'];
// העמוד של כל כרטיס שירות בדף הבית, לפי הסדר
const CARD_PAGES = ['airport', 'intercity', 'events', 'medical', 'regular-rides', 'parcels'];
export const isLanding = (page) => LANDING.includes(page);
export const landingData = (t, page) => (page === 'airport' ? t.airport : landingContent[t.lang][page]);
const landingLink = (c, page, cls = '') =>
  `<a${cls ? ` class="${cls}"` : ''} href="${c.link(pagePath(c.lang, page))}"${c.page === page ? ' aria-current="page"' : ''}>${landingData(c.t, page).nav}</a>`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const waUrl = (msg) => `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(msg)}`;
export const absUrl = (path) => `${cfg.domain}/${path}`;
export const pagePath = (lang, page) => `${lang === 'he' ? '' : lang + '/'}${page === 'home' ? '' : page + '/'}`;

const ext = (t) => `target="_blank" rel="noopener" data-ext`;
const newTab = (t) => `<span class="sr"> ${t.ui.newTab}</span>`;

function waButton(t, msg, label = t.ui.waLong, cls = 'btn') {
  return `<a class="${cls}" href="${esc(waUrl(msg))}" ${ext(t)}>${icon('wa')}<span>${label}</span>${newTab(t)}</a>`;
}
const callButton = (t, label = t.ui.call, cls = 'btn btn-ghost') =>
  `<a class="${cls}" href="tel:${cfg.phoneIntl}">${icon('phone')}<span>${label}</span></a>`;

const head = (k, title, sub, id) => `<div class="head" data-reveal>
<p class="kicker">${k}</p><h2 id="${id}">${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>`;

/* ---------- מעטפת הדף ---------- */
function brand(c, id) {
  return `<a class="brand" href="${c.link(pagePath(c.lang, 'home'))}" aria-label="${cfg.brandLatin} – ${c.t.tagline}, ${c.t.ui.home}">
${logoMark({ id, size: 48 })}<span class="brand-text"><span class="brand-name">OREN <b>TAXI</b></span><span class="brand-sub">${c.t.tagline}</span></span></a>`;
}

function langSwitch(c) {
  const item = (l, short, full) =>
    `<a href="${c.link(pagePath(l, c.page))}" lang="${l}" hreflang="${l}" aria-label="${short} – ${full}"${c.lang === l ? ' aria-current="true"' : ''}>${short}</a>`;
  return `<div class="lang" role="group" aria-label="${c.t.ui.langLabel}">${item('he', 'עב', 'עברית')}${item('ru', 'RU', 'Русский')}${item('en', 'EN', 'English')}</div>`;
}

function header(c) {
  const { t } = c;
  const home = c.page === 'home' ? '' : c.link(pagePath(c.lang, 'home'));
  const links = t.nav.map(([id, label]) => `<li><a href="${home}#${id}">${label}</a></li>`).join('');
  const airport = `<li><a href="${c.link(pagePath(c.lang, 'airport'))}"${c.page === 'airport' ? ' aria-current="page"' : ''}>${t.airport.nav}</a></li>`;
  return `<header class="top theme-dark"><div class="bar">
${brand(c, 'lg-head')}
<nav class="nav" id="nav" aria-label="${t.ui.nav}"><ul>${links}${airport}</ul></nav>
${langSwitch(c)}
${callButton(t, `<bdi dir="ltr">${cfg.phoneDisplay}</bdi>`, 'btn')}
<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t.ui.menu}">${icon('menu', 'm')}${icon('close', 'x')}</button>
</div></header>`;
}

function footer(c) {
  const { t } = c;
  const home = c.page === 'home' ? '' : c.link(pagePath(c.lang, 'home'));
  return `<footer class="foot sec theme-dark"><div class="wrap">
<div class="foot-grid">
<div>${brand(c, 'lg-foot')}<p>${t.footer.about}</p></div>
<div><h2>${t.footer.links}</h2><ul>${t.nav.map(([id, l]) => `<li><a href="${home}#${id}">${l}</a></li>`).join('')}</ul></div>
<div><h2>${labels[c.lang].footer}</h2><ul>${LANDING.map((p) => `<li>${landingLink(c, p)}</li>`).join('')}</ul></div>
<div><h2>${t.footer.contact}</h2><ul>
<li><a href="tel:${cfg.phoneIntl}">${icon('phone')}<bdi dir="ltr">${cfg.phoneDisplay}</bdi></a></li>
<li><a href="${esc(waUrl(t.ui.waHello))}" ${ext(t)}>${icon('wa')}${t.ui.wa}${newTab(t)}</a></li>
<li><a href="${c.root}assets/oren-taxi.vcf" download>${icon('contact')}${t.cta.save}</a></li></ul></div>
<div><h2>${t.footer.legal}</h2><ul>
<li><a href="${c.link(pagePath(c.lang, 'accessibility'))}">${t.footer.a11y}</a></li>
<li><a href="${c.link(pagePath(c.lang, 'privacy'))}">${t.footer.privacy}</a></li></ul></div>
</div>
<p class="copy">© ${cfg.updated.slice(0, 4)} <bdi dir="ltr">${cfg.brandLatin}</bdi> · ${t.brand}. ${t.footer.rights}.</p>
</div></footer>`;
}

function floating(c) {
  const { t } = c;
  const a = t.a11y;
  const toggle = (k) => `<button type="button" data-toggle="${k}" aria-pressed="false">${a[k]}</button>`;
  return `<a class="fab fab-wa" href="${esc(waUrl(t.ui.waHello))}" ${ext(t)} aria-label="${t.ui.waFloat} ${t.ui.newTab}">${icon('wa')}</a>
<a class="fab fab-up" href="#top" aria-label="${t.ui.toTop}">${icon('up')}</a>
<div class="dock">${waButton(t, t.ui.waHello, t.ui.wa)}${callButton(t, t.ui.callShort)}</div>
<button class="fab fab-a11y" type="button" aria-expanded="false" aria-controls="a11y" aria-label="${a.open}">${icon('access')}</button>
<div class="a11y" id="a11y" role="dialog" aria-labelledby="a11y-title" hidden>
<div class="a11y-head"><h2 id="a11y-title">${a.title}</h2><button class="x-btn" type="button" aria-label="${a.close}">${icon('close')}</button></div>
<div class="size-row" role="group" aria-label="${a.size}"><button type="button" data-size="-1" aria-label="${a.smaller}">A−</button><span>${a.size}: <output id="a11y-size" aria-live="polite">100%</output></span><button type="button" data-size="1" aria-label="${a.bigger}">A+</button></div>
<div class="a11y-grid">${['contrast', 'gray', 'links', 'font', 'motion', 'cursor'].map(toggle).join('')}</div>
<button class="reset" type="button" data-reset>${a.reset}</button>
<a href="${c.link(pagePath(c.lang, 'accessibility'))}">${a.statement}</a>
</div>`;
}

/* ---------- אזורי תוכן ---------- */
function hero(c) {
  const { t } = c;
  const h = t.hero;
  return `<section class="sec theme-dark hero" id="top" aria-labelledby="h1">
<div class="wrap hero-grid">
<div>
<p class="pill"><span class="dot"></span><bdi>${h.eyebrow}</bdi></p>
<h1 id="h1"><span>${h.h1a} </span><span class="hl">${h.h1b}</span></h1>
<p class="lead">${h.lead}</p>
<div class="btns">${waButton(t, t.ui.waHello)}${callButton(t)}</div>
<ul class="ticks">${h.ticks.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul>
</div>
<div class="meter" data-pause>
<div class="meter-top"><bdi dir="ltr">${cfg.brandLatin}</bdi><span class="meter-status"><span class="dot"></span>${h.meterStatus}</span></div>
<a class="lcd" href="tel:${cfg.phoneIntl}"><small>${h.meterLabel}</small><strong>${cfg.phoneDisplay}</strong></a>
<p class="trip"><span>${t.area.from}</span><i aria-hidden="true"></i><span>${t.area.to}</span></p>
<div class="btns">${waButton(t, t.airport.msg, t.ui.wa)}<a class="btn btn-ghost" href="#booking">${icon('calendar')}<span>${t.services.order}</span></a></div>
</div>
</div>
${scene(h.sceneAlt)}
</section>`;
}

function ticker(c) {
  const list = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${c.t.ticker.map((x) => `<li><bdi>${x}</bdi></li>`).join('')}</ul>`;
  return `<div class="ticker" data-pause><div class="ticker-track">${list()}${list(true)}</div></div>`;
}

function services(c) {
  const { t } = c;
  const s = t.services;
  const cards = s.items.map((it, i) => {
    const cls = i === 0 ? ' featured' : '';
    return `<li class="card${cls}" data-reveal style="--i:${i % 3}">
${i === 0 ? icon('plane', 'deco') : ''}<span class="badge">${icon(it.icon)}</span><h3>${it.title}</h3><p>${it.text}</p>
<a class="more" href="${esc(waUrl(it.msg))}" ${ext(t)}><span>${s.order}<span class="sr">: ${it.title}</span></span>${icon('arrow', 'flip')}${newTab(t)}</a>
<a class="details" href="${c.link(pagePath(c.lang, CARD_PAGES[i]))}">${labels[c.lang].details}<span class="sr">: ${it.title}</span></a></li>`;
  });
  // 6 כרטיסים: הראשון והאחרון ברוחב כפול כדי למלא את הרשת
  cards[cards.length - 1] = cards[cards.length - 1].replace('class="card"', 'class="card wide"');
  return `<section class="sec theme-light" id="services" aria-labelledby="h-services"><div class="wrap">
${head(s.kicker, s.title, s.sub, 'h-services')}
<ul class="cards">${cards.join('')}</ul></div></section>`;
}

function area(c) {
  const { t } = c;
  const a = t.area;
  return `<section class="sec theme-dark" id="area" aria-labelledby="h-area"><div class="wrap split">
<div>
${head(a.kicker, a.title, a.sub, 'h-area')}
<div data-reveal><h3 class="list-title">${a.listTitle}</h3>
<ul class="chips">${cfg.areas[c.lang].map((x) => `<li>${icon('pin')}${x}</li>`).join('')}</ul>
<p class="note">${a.missing}</p>
<div class="btns">${waButton(t, t.ui.waHello)}<a class="btn btn-ghost" href="${c.link(pagePath(c.lang, 'airport'))}">${icon('plane')}<span>${a.airportLink}</span></a></div></div>
</div>
<div class="map-box" data-reveal data-pause>${areaMap(a, c.lang)}</div>
</div></section>`;
}

function booking(c, { from = '', to = '', theme = 'theme-yellow' } = {}) {
  const { t } = c;
  const b = t.booking;
  const req = `<span class="req" aria-hidden="true">*</span><span class="sr"> (${b.required})</span>`;
  const opt = `<small>${b.optional}</small>`;
  const text = (n, label, ph, extra = '', cls = '', required = false, err = '') =>
    `<div class="field${cls}"><label for="f-${n}">${label} ${required ? req : opt}</label><input id="f-${n}" name="${n}" type="text" placeholder="${ph}" ${extra}${required ? ` required data-error="${err}" aria-describedby="err-${n}"` : ''}>${required ? `<p class="err" id="err-${n}" role="alert"></p>` : ''}</div>`;
  const select = (n, label, more) =>
    `<div class="field q"><label for="f-${n}">${label}</label><select id="f-${n}" name="${n}"><option value="">—</option>${(n === 'bags' ? ['0', '1', '2', '3', '4'] : ['1', '2', '3', '4']).map((v) => `<option>${v}</option>`).join('')}<option>${more}</option></select></div>`;
  return `<section class="sec ${theme}" id="booking" aria-labelledby="h-booking"><div class="wrap">
${head(b.kicker, b.title, b.sub, 'h-booking')}
<div class="book-grid">
<form class="panel" id="book" action="https://wa.me/${cfg.whatsapp}" method="get" target="_blank" novalidate data-msg="${esc(JSON.stringify(b.msg))}" data-airport="${esc(b.airportValue)}" data-reveal>
<div class="quick"><span>${b.chips}</span><button class="chip" type="button" data-fill="to">${icon('plane')}${b.chipTo}</button><button class="chip" type="button" data-fill="from">${icon('home')}${b.chipFrom}</button></div>
<input type="hidden" name="text" value="${esc(t.ui.waHello)}">
<div class="fields">
${text('from', b.from, b.fromPh, `autocomplete="${from ? 'off' : 'street-address'}" value="${esc(from)}"`, '', true, b.errFrom)}
${text('to', b.to, b.toPh, `autocomplete="off" value="${esc(to)}"`, '', true, b.errTo)}
<div class="field q"><label for="f-date">${b.date}</label><input id="f-date" name="date" type="date"></div>
<div class="field q"><label for="f-time">${b.time}</label><input id="f-time" name="time" type="time"></div>
${select('pax', b.pax, b.paxMore)}
${select('bags', b.bags, b.bagsMore)}
${text('name', b.name, b.namePh, 'autocomplete="name"', ' full')}
<div class="field full"><label for="f-notes">${b.notes} ${opt}</label><textarea id="f-notes" name="notes" rows="2" placeholder="${b.notesPh}"></textarea></div>
</div>
<button class="btn btn-dark btn-block" type="submit">${icon('wa')}<span>${b.submit}</span></button>
<p class="hint">${b.hint}</p>
</form>
<aside class="preview" aria-label="${b.previewTitle}" data-reveal>
<h3>${icon('chat')}${b.previewTitle}</h3>
<p class="bubble" data-preview>${b.msg.hello}</p>
<p class="preview-to"><span>${t.ui.wa}</span><bdi dir="ltr">${cfg.phoneDisplay}</bdi></p>
</aside>
</div></div></section>`;
}

function how(c) {
  const h = c.t.how;
  return `<section class="sec theme-dark" id="how" aria-labelledby="h-how"><div class="wrap">
${head(h.kicker, h.title, '', 'h-how')}
<div><div class="progress" aria-hidden="true"><i></i><b>${icon('car')}</b></div>
<ol class="steps">${h.steps.map((s, i) => `<li class="step" data-reveal style="--i:${i}"><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}</ol></div>
</div></section>`;
}

function why(c) {
  const w = c.t.why;
  return `<section class="sec theme-light" id="why" aria-labelledby="h-why"><div class="wrap split">
<div>
${head(w.kicker, w.title, w.sub, 'h-why')}
<ul class="feats">${w.items.map((f, i) => `<li class="feat" data-reveal style="--i:${i}">${icon(f.icon)}<h3>${f.title}</h3><p>${f.text}</p></li>`).join('')}</ul>
</div>
<figure>
<div class="phone" data-reveal><div class="screen">
<div class="chat-head">${logoMark({ id: 'lg-chat', size: 40 })}<div><strong dir="ltr">${cfg.brandLatin}</strong></div></div>
<ul class="chat">${w.demo.map(([dir, m]) => `<li class="${dir}">${m}</li>`).join('')}</ul>
</div></div>
<figcaption class="demo-label">${w.demoLabel}</figcaption>
</figure>
</div></section>`;
}

function faq(c, { title, kicker, items }, theme = 'theme-dark') {
  return `<section class="sec ${theme}" id="faq" aria-labelledby="h-faq"><div class="wrap faq-grid">
${head(kicker, title, '', 'h-faq')}
<div>${items.map(([q, a]) => `<details data-reveal><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('')}</div>
</div></section>`;
}

function cta(c, msg) {
  const { t } = c;
  return `<div class="checks" aria-hidden="true" data-pause></div>
<section class="sec theme-yellow cta" id="contact" aria-labelledby="h-cta"><div class="wrap" data-reveal>
<h2 id="h-cta">${t.cta.title}</h2><p>${t.cta.sub}</p>
<a class="big-phone" href="tel:${cfg.phoneIntl}">${cfg.phoneDisplay}</a>
<div class="btns">${waButton(t, msg, t.ui.waLong, 'btn btn-dark')}${callButton(t)}<a class="btn btn-ghost" href="${c.root}assets/oren-taxi.vcf" download>${icon('contact')}<span>${t.cta.save}</span></a></div>
</div></section>`;
}

/* ---------- גוף כל דף ---------- */
export const bodies = {
  home: (c) => [hero(c), ticker(c), services(c), area(c), booking(c), how(c), why(c), faq(c, c.t.faq), cta(c, c.t.ui.waHello)].join('\n'),

  ...Object.fromEntries(LANDING.map((page) => [page, landing])),

  accessibility: (c) => doc(c, c.t.pages.accessibility),
  privacy: (c) => doc(c, c.t.pages.privacy),
};

function landing(c) {
  const { t, page } = c;
  const a = landingData(t, page);
  const top = `<section class="sec theme-dark hero page-hero" id="top" aria-labelledby="h1"><div class="wrap">
<nav aria-label="breadcrumb"><ol class="crumbs"><li><a href="${c.link(pagePath(c.lang, 'home'))}">${t.ui.home}</a></li><li aria-current="page">${a.nav}</li></ol></nav>
<p class="pill"><span class="dot"></span><bdi>${a.kicker}</bdi></p>
<h1 id="h1"><span>${a.h1a} </span><span class="hl">${a.h1b}</span></h1>
<p class="lead">${a.lead}</p>
<div class="btns">${waButton(t, a.msg)}${callButton(t)}</div></div>
${scene(t.hero.sceneAlt)}</section>`;
  const lists = `<section class="sec theme-light" aria-labelledby="h-send"><div class="wrap">
<h2 class="sr" id="h-send">${a.h1a} ${a.h1b}</h2>
<div class="checklists">${a.blocks.map((b, i) => `<div class="card" data-reveal style="--i:${i}"><span class="badge">${icon(b.icon)}</span><h3>${b.title}</h3><ul>${b.items.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul></div>`).join('')}</div>
<div class="tip" data-reveal><h3>${a.tipTitle}</h3><p>${a.tip}</p></div>
<nav class="related" aria-labelledby="h-related" data-reveal><h2 id="h-related">${labels[c.lang].related}</h2>
<ul class="chips">${LANDING.filter((p) => p !== page).map((p) => `<li>${landingLink(c, p)}</li>`).join('')}</ul></nav>
</div></section>`;
  const prefill = page === 'airport' ? { to: t.booking.airportValue } : page === 'airport-pickup' ? { from: t.booking.airportValue } : {};
  return [top, lists, booking(c, prefill), faq(c, { kicker: t.faq.kicker, title: a.faqTitle, items: a.faq }), cta(c, a.msg)].join('\n');
}

function doc(c, p) {
  return `<section class="sec theme-light doc" id="top" aria-labelledby="h1"><div class="wrap"><article>
<h1 id="h1">${p.title}</h1>${p.body(cfg)}
<a class="btn btn-dark" href="${c.link(pagePath(c.lang, 'home'))}">${c.t.pages.back}</a>
</article></div></section>`;
}

export function layout(c, body) {
  return `<body class="${c.lang}" >
<a class="skip" href="#main">${c.t.ui.skip}</a>
${sprite()}
${header(c)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(c)}
${floating(c)}
</body>`;
}

/* ---------- נתונים מובנים (Schema.org) ---------- */
export function jsonLd(c, meta) {
  const { t, lang, page } = c;
  const biz = absUrl('#business');
  const url = absUrl(pagePath(lang, page));
  const areaServed = [
    ...cfg.areas[lang].map((name) => ({ '@type': 'City', name })),
    { '@type': 'Airport', name: t.booking.airportValue, iataCode: 'TLV' },
  ];
  const land = isLanding(page) ? landingData(t, page) : null;
  const person = absUrl('#oren');
  const graph = [
    { '@type': 'Person', '@id': person, name: t.name, jobTitle: { he: 'נהג מונית', ru: 'Водитель такси', en: 'Taxi driver' }[lang], worksFor: { '@id': biz }, knowsLanguage: ['he', 'ru', 'en'] },
    {
      '@type': 'LocalBusiness',
      '@id': biz,
      name: cfg.brandLatin,
      alternateName: ['מוניות אורן מולדבסקי', 'Такси Орен Молдавский', 'Oren Moldavsky Taxi'],
      description: t.seo.description,
      url: absUrl(''),
      telephone: cfg.phoneIntl,
      image: absUrl(`assets/og-${lang}.png`),
      logo: absUrl('assets/icon-512.png'),
      address: { '@type': 'PostalAddress', addressLocality: cfg.city[lang], addressCountry: 'IL' },
      areaServed,
      founder: { '@id': person },
      slogan: `${t.hero.h1a} ${t.hero.h1b}`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: labels[lang].footer,
        itemListElement: LANDING.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: landingData(t, p).nav, url: absUrl(pagePath(lang, p)) } })),
      },
      knowsLanguage: ['he', 'ru', 'en'],
      contactPoint: { '@type': 'ContactPoint', telephone: cfg.phoneIntl, contactType: 'reservations', availableLanguage: ['Hebrew', 'Russian', 'English'] },
      ...(cfg.profiles.length ? { sameAs: cfg.profiles } : {}),
    },
    { '@type': 'WebSite', '@id': absUrl('#website'), url: absUrl(''), name: cfg.brandLatin, inLanguage: ['he-IL', 'ru-IL', 'en-IL'], publisher: { '@id': biz } },
    {
      '@type': 'WebPage', '@id': `${url}#webpage`, url, name: meta.title, description: meta.description,
      inLanguage: `${lang}-IL`, isPartOf: { '@id': absUrl('#website') }, about: { '@id': biz }, dateModified: cfg.updated,
      primaryImageOfPage: { '@type': 'ImageObject', url: absUrl(`assets/og-${lang}.png`), width: 1200, height: 630 },
    },
  ];
  if (page === 'home' || land) {
    graph.push({
      '@type': 'TaxiService',
      '@id': `${url}#service`,
      name: land ? `${land.h1a} ${land.h1b}` : `${t.hero.h1a} ${t.hero.h1b}`,
      serviceType: land ? land.nav : 'Taxi',
      description: land ? land.description : t.seo.description,
      url,
      provider: { '@id': biz },
      areaServed,
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: `https://wa.me/${cfg.whatsapp}`, servicePhone: { '@type': 'ContactPoint', telephone: cfg.phoneIntl } },
    });
    const items = land ? land.faq : t.faq.items;
    graph.push({
      '@type': 'FAQPage', '@id': `${url}#faqpage`, inLanguage: `${lang}-IL`,
      mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  if (page !== 'home') {
    const label = land ? land.nav : t.pages[page].title;
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: cfg.brandLatin, item: absUrl(pagePath(lang, 'home')) },
        { '@type': 'ListItem', position: 2, name: label, item: url },
      ],
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
