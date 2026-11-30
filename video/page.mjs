// בונה דף HTML אחד לכל שפה. הפונקציה seek(t) בדפדפן מציירת את הפריים של השנייה t.
import { logoMark, taxi, skyline, sprite } from '../src/graphics.mjs';

const Y = '#FFC400', K = '#0B0B0C';
const PLANE = 'M21 16v-2l-8-5V3.500c0-.83-.67-1.5-1.5-1.5S10 2.670 10 3.500V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z';
const plane = (cls, size, fill) => `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 23 24"><path fill="${fill}" d="${PLANE}"/></svg>`;
const ico = (n, size, color) => `<svg width="${size}" height="${size}" style="color:${color}"><use href="#i-${n}"/></svg>`;
const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const wheelSvg = `<svg class="steer" width="620" height="620" viewBox="-310 -310 620 620">
<circle r="270" fill="none" stroke="#2a2a31" stroke-width="64"/><circle r="270" fill="none" stroke="${Y}" stroke-width="10" stroke-dasharray="90 52"/>
<path d="M-245 10C-150-20-90-45 0-45S150-20 245 10M0 40v215" fill="none" stroke="#2a2a31" stroke-width="54" stroke-linecap="round"/>
<circle r="98" fill="${K}" stroke="#3a3a42" stroke-width="8"/><g transform="translate(-64-64) scale(1.333)">${logoMark({ id: 'st', size: 96 }).replace('<svg ', '<svg x="0" y="0" ')}</g></svg>`;

const suitcase = (cls, w, h, body, trim) => `<svg class="${cls}" width="${w}" height="${h}" viewBox="0 0 200 260">
<path d="M65 52V22q0-12 12-12h46q12 0 12 12v30" fill="none" stroke="#8a8a93" stroke-width="12"/>
<rect x="14" y="48" width="172" height="192" rx="26" fill="${body}"/>
<path d="M58 70v150M100 70v150M142 70v150" stroke="${trim}" stroke-width="11" stroke-linecap="round" opacity=".55"/>
<circle cx="52" cy="248" r="11" fill="#55555e"/><circle cx="148" cy="248" r="11" fill="#55555e"/></svg>`;

const words = (cls, text) => `<div class="line ${cls}"><span class="fit">${text}</span></div>`;

export function page(c) {
  const T = c.text;
  const rtl = c.dir === 'rtl';
  const city = uri(skyline({ seed: 29, minH: 45, maxH: 140, fill: '#222229', windows: true }));
  const far = uri(skyline({ seed: 11, minH: 90, maxH: 215, fill: '#17171c' }));
  const road = (id) => `<div class="street" id="${id}"><div class="far" style="background-image:${esc(far)}"></div><div class="near" style="background-image:${esc(city)}"></div><div class="road"><div class="dash"></div></div>
<div class="cab"><div class="speed"><i></i><i></i><i></i></div><div class="cabin">${taxi()}</div></div></div>`;
  const brand = (id, cls = '') => `<div class="brand ${cls}">${logoMark({ id, size: 96 })}<div><b dir="ltr">OREN <em>TAXI</em></b></div></div>`;
  const has = (s) => c.scenes.some(([n]) => n === s);

  const scenes = {
    intro: () => `<div class="abs center logo-xl" style="top:330px">${logoMark({ id: 'xl', size: 430 })}</div>
<div class="abs center word" style="top:810px" dir="ltr"><span>OREN <em>TAXI</em></span></div>
<div class="abs center sub" style="top:990px"><span class="fit">${T.intro.name}</span></div>${road('street-intro')}`,

    flight: () => `<div class="abs flyer">${plane('', 190, '#fff')}<i></i></div>
<div class="abs center clock" style="top:400px"><div class="bell"></div><div class="bell r"></div><div class="lcd" dir="ltr">04<u>:</u>30</div></div>
${words('h h1', T.flight[0])}${T.flight[1] ? words('h h2 y', T.flight[1]) : ''}
<div class="abs cases">${suitcase('s1', 300, 390, Y, K)}${suitcase('s2', 230, 300, '#f4f4f6', '#55555e')}${suitcase('s3', 180, 234, '#33333b', Y)}</div>
<div class="floor"></div>`,

    drive: () => `<div class="abs center wheelbox" style="top:230px">${wheelSvg}</div>${words('h d1', T.drive[0])}${words('h d2 y', T.drive[1])}${road('street-drive')}`,

    airport: () => {
      const a = T.airport;
      return `${brand('ap', 'ap-brand')}${a.name ? `<div class="abs center sub ap-name" style="top:350px"><span class="fit">${a.name}</span></div>` : ''}
${words('h a1', a.a)}${words('h a2 y', a.b)}
<div class="abs map"><svg viewBox="0 0 960 800" width="960" height="800">
<defs><pattern id="g" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M64 0H0v64" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="2"/></pattern></defs>
<rect width="960" height="800" fill="url(#g)"/>
<path id="route-bg" d="M790 660C800 420 330 560 330 380S200 150 190 140" fill="none" stroke="#34343d" stroke-width="34" stroke-linecap="round"/>
<path id="route" d="M790 660C800 420 330 560 330 380S200 150 190 140" fill="none" stroke="${Y}" stroke-width="18" stroke-linecap="round"/>
<g id="n-home" transform="translate(790 660)"><circle class="ring" r="60" fill="none" stroke="${Y}" stroke-width="6"/><circle r="62" fill="${Y}"/><use href="#i-home" x="-36" y="-38" width="72" height="72" color="${K}"/></g>
<g id="n-air" transform="translate(190 140)"><circle class="ring" r="76" fill="none" stroke="#fff" stroke-width="6"/><circle r="78" fill="#fff"/><g transform="rotate(45) translate(-48 -50) scale(4.200)"><path fill="${K}" d="${PLANE}"/></g></g>
<g id="car"><circle r="44" fill="${K}" stroke="#fff" stroke-width="6"/><use href="#i-car" x="-29" y="-29" width="58" height="58" color="${Y}"/></g>
<g id="jet"><path fill="#fff" d="${PLANE}" transform="translate(-69 -72) scale(6)"/></g>
</svg></div>
<div class="abs center" style="top:1520px"><div class="pill a3"><span class="fit">${a.c}</span></div></div>`;
    },

    chat: () => {
      const h = T.chat;
      return `${words('h c1', h.title[0])}${words('h c2 y', h.title[1])}
${h.nomenu ? `<div class="abs no n1">${no('headset')}<div class="nl"><span class="fit">${h.nodesk}</span></div></div><div class="abs no n2">${no('keypad')}<div class="nl"><span class="fit">${h.nomenu}</span></div></div>` : ''}
<div class="abs phone"><div class="screen"><div class="chead">${logoMark({ id: 'ch', size: 92 })}<div><b dir="ltr">OREN TAXI</b><small>${h.online}</small></div></div>
<div class="msgs">${h.bubbles.map(([k, label, v]) => `<div class="msg out m-${k}"><small>${label}</small><span>${v}</span></div>`).join('')}
<div class="reply"><div class="typing"><i></i><i></i><i></i></div><div class="msg in"><span>${h.reply}</span></div></div></div></div></div>
${!h.nomenu ? `<div class="abs badges"><div class="pill b1">${ico('check', 54, K)}${h.direct}</div><div class="pill white b2">${ico('close', 54, K)}${h.nodesk}</div></div>` : ''}
<div class="abs center demo" style="top:1610px">${h.demo}</div>`;
    },

    cta: () => {
      const k = T.cta;
      const num = [...'050-533-9898'].map((ch) => (ch === '-' ? '<i>-</i>' : `<s>${ch}</s>`)).join('');
      return `<div class="checks top"></div><div class="rays"></div>
<div class="abs center logo-md" style="top:210px">${logoMark({ id: 'cta', size: 250 })}</div>
<div class="abs center word dark" style="top:490px" dir="ltr">OREN TAXI</div>
<div class="abs center sub dark" style="top:645px"><span class="fit">${k.name}</span></div>
${words('h call', k.call)}
<div class="abs center numwrap" style="top:885px"><div class="num" dir="ltr">${num}</div></div>
<div class="abs center" style="top:1135px"><div class="pill dark wa">${ico('wa', 62, Y)}${k.wa}</div></div>
${words('h t1', k.tag1)}${words('h t2', k.tag2)}${road('street-cta')}`;
    },
  };

  return `<!doctype html><html lang="${c.lang}" dir="${c.dir}"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Assistant:wght@400..800&family=Heebo:wght@500..900&family=Roboto:wght@500..900&family=Source+Sans+3:wght@400..800&display=block">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:${K};color:#fff;font-family:Heebo,Roboto,sans-serif}
em{font-style:normal;color:${Y}}
.sprite{position:absolute;width:0;height:0;overflow:hidden}
#stage{position:relative;width:1080px;height:1920px;overflow:hidden}
#bg{position:absolute;inset:-200px;background:repeating-linear-gradient(115deg,transparent 0 118px,rgba(255,255,255,.022) 118px 122px)}
#glow{position:absolute;width:1500px;height:1500px;left:-210px;top:-420px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,196,0,.26),transparent)}
.dot{position:absolute;border-radius:50%;background:${Y}}
.scene{position:absolute;inset:0;overflow:hidden;visibility:hidden;transform-origin:50% 45%}
.abs{position:absolute}.center{left:0;right:0;display:flex;justify-content:center}
.line{position:absolute;left:0;right:0;text-align:center;white-space:nowrap}
.fit{display:inline-block;white-space:nowrap}
.h{font-weight:900;font-size:136px;line-height:1.1;letter-spacing:-2px}
.y{color:${Y}}
.sub{font-weight:700;font-size:58px;color:#d6d6dd}
.word{font-weight:900;font-size:150px;line-height:1.1;white-space:nowrap;letter-spacing:-1px}
.dark{color:${K}}
.pill{display:flex;align-items:center;gap:22px;padding:22px 56px;border-radius:99px;background:${Y};color:${K};font-weight:900;font-size:58px;white-space:nowrap}
.pill.white{background:#fff}.pill.dark{background:${K};color:#fff}
.brand{position:absolute;left:0;right:0;display:flex;direction:ltr;align-items:center;justify-content:center;gap:30px;font-size:96px;font-weight:900}
.brand b{font-weight:900}

.flyer{top:180px;left:0;display:flex;align-items:center}
.flyer svg{transform:rotate(90deg)}
.flyer i{position:absolute;right:200px;width:900px;height:8px;background:repeating-linear-gradient(90deg,#fff 0 34px,transparent 0 62px);-webkit-mask:linear-gradient(90deg,transparent,#000)}
.lcd{direction:ltr;padding:26px 72px;border-radius:56px;background:#050506;border:10px solid #2c2c34;color:${Y};font-size:230px;font-weight:900;line-height:1.1;font-variant-numeric:tabular-nums;text-shadow:0 0 50px rgba(255,196,0,.7);box-shadow:0 50px 90px -30px #000}
.lcd u{text-decoration:none;display:inline-block;transform:translateY(-14px)}
.bell{position:absolute;top:-58px;left:210px;width:150px;height:76px;border-radius:90px 90px 0 0;background:${Y};transform:rotate(-24deg)}
.bell.r{left:auto;right:210px;transform:rotate(24deg)}
.flight .h1{top:840px}.flight .h2{top:1010px}
.cases{left:0;width:1080px;top:1230px;height:420px;direction:ltr}
.cases svg{position:absolute;bottom:0;transform-origin:50% 100%}
.s1{left:390px}.s2{left:150px}.s3{left:730px}
.floor{position:absolute;left:0;right:0;top:1650px;height:8px;background:linear-gradient(90deg,transparent,${Y},transparent)}

.wheelbox{height:620px}
.drive .d1{top:900px;font-size:150px}.drive .d2{top:1080px;font-size:150px}
.street{position:absolute;left:0;right:0;bottom:0;height:640px;direction:ltr}
.rtl .street{transform:scaleX(-1)}
.rtl .roof-text{transform:scaleX(-1);transform-box:fill-box;transform-origin:center}
.far,.near{position:absolute;left:0;right:0;height:440px;background-repeat:repeat-x;background-size:1200px 440px;background-position:0 bottom}
.far{bottom:250px;opacity:.85}.near{bottom:200px}
.road{position:absolute;left:0;right:0;bottom:0;height:206px;background:#1b1b20;border-top:8px solid ${Y}}
.dash{position:absolute;left:0;right:0;top:104px;height:16px;background:repeating-linear-gradient(90deg,#fff 0 140px,transparent 0 260px);opacity:.75}
.cab{position:absolute;bottom:70px;left:95px;width:930px}
.cab svg.taxi{width:930px;height:auto;overflow:visible}
.wheel{transform-box:fill-box;transform-origin:center}
.speed i{position:absolute;right:97%;height:9px;border-radius:9px;background:linear-gradient(90deg,transparent,#fff)}
.speed i:nth-child(1){top:120px}.speed i:nth-child(2){top:185px}.speed i:nth-child(3){top:245px}
.intro .logo-xl svg{filter:drop-shadow(0 40px 60px rgba(0,0,0,.6))}

.ap-brand{top:230px}
.airport .a1{top:470px;font-size:116px}.airport .a2{top:610px;font-size:116px}
.map{left:60px;top:700px}.map svg{overflow:visible}

.c1{top:230px;font-size:116px}.c2{top:365px;font-size:116px}
.phone{left:140px;top:550px;width:800px;height:1030px;padding:22px;border-radius:92px;background:#222228;border:5px solid #44444e;box-shadow:0 70px 120px -30px #000}
.screen{height:100%;border-radius:68px;overflow:hidden;background:#f2efe6;color:${K};display:flex;flex-direction:column}
.chead{display:flex;align-items:center;gap:26px;padding:36px 44px;background:#17171b;color:#fff;font-size:46px}
.chead small{display:block;font-size:30px;color:#bdbdc6}
.chead b{display:block}
.msgs{flex:1;display:flex;flex-direction:column;gap:26px;padding:40px 38px;font-family:Assistant,'Source Sans 3',sans-serif}
.msg{padding:20px 36px;border-radius:40px;font-weight:800;font-size:52px;line-height:1.2;box-shadow:0 8px 18px -8px rgba(0,0,0,.35)}
.msg small{display:block;font-size:31px;font-weight:700;opacity:.7}
.out{align-self:flex-start;min-width:420px;background:${Y};border-start-start-radius:8px;transform-origin:${rtl ? '100%' : '0'} 50%}
.reply{position:relative;align-self:flex-end;min-height:110px;min-width:100%;display:flex;justify-content:flex-end;margin-top:18px}
.in{background:#fff;border-start-end-radius:8px}
.typing{position:absolute;inset-inline-end:0;top:0;display:flex;gap:14px;padding:38px 40px;border-radius:40px;background:#fff}
.typing i{width:22px;height:22px;border-radius:50%;background:#8b8b93}
.badges{left:0;right:0;top:1440px;display:flex;justify-content:center;gap:36px}
.badges .pill{box-shadow:0 30px 50px -16px rgba(0,0,0,.75);border:5px solid ${K}}
.demo{font-size:36px;font-weight:700;color:#9a9aa4}
.no{left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:26px}
.n1{top:380px}.n2{top:990px}
.nl{font-weight:900;font-size:84px;max-width:1000px}

.cta{background:${Y};color:${K}}
.checks{position:absolute;left:0;right:0;top:0;height:128px;background:conic-gradient(${K} 25%,${Y} 0 50%,${K} 0 75%,${Y} 0) 0 0/128px 128px}
.rays{position:absolute;left:-760px;top:-300px;width:2600px;height:2600px;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,.17) 0 7deg,transparent 7deg 18deg)}
.cta .sub{color:#2c2300}
.logo-md svg{border:11px solid ${K};border-radius:74px;box-shadow:0 30px 60px -24px rgba(0,0,0,.7)}
.cta .call{top:750px;font-size:96px}
.num{direction:ltr;display:flex;align-items:center;padding:20px 38px;border-radius:60px;background:${K};color:${Y};font-size:128px;font-weight:900;line-height:1.25;font-variant-numeric:tabular-nums;box-shadow:0 40px 70px -28px rgba(0,0,0,.75)}
.num s{text-decoration:none;display:inline-block;width:.6em;text-align:center}
.num i{font-style:normal;width:.34em;text-align:center;color:#fff}
.cta .t1{top:1275px;font-size:106px}.cta .t2{top:1405px;font-size:122px}
.cta .street{height:330px}
.cta .far,.cta .near{display:none}
.cta .road{height:104px;border-top-color:${K}}.cta .dash{top:48px;height:10px}
.cta .cab{bottom:34px;left:260px;width:560px}.cta .cab svg.taxi{width:560px}
.cta .roof-text{fill:${K}}

#wipe{position:absolute;top:-40px;width:1640px;height:2000px;background:${Y};transform:skewX(-12deg);display:none}
#wipe::before,#wipe::after{content:"";position:absolute;top:0;bottom:0;width:150px;background:conic-gradient(${K} 25%,${Y} 0 50%,${K} 0 75%,${Y} 0) 0 0/150px 150px}
#wipe::before{left:0}#wipe::after{right:0}
#wipe b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) skewX(12deg)}
</style></head><body class="${rtl ? 'rtl' : ''}">
${sprite()}
<div id="stage"><div id="bg"></div><div id="glow"></div><div id="dots"></div>
${c.scenes.map(([n]) => `<section class="scene ${n}" id="sc-${n}">${scenes[n]()}</section>`).join('\n')}
<div id="wipe"><b>${logoMark({ id: 'wp', size: 360 }).replace(`<rect width="96" height="96" fill="${Y}"/>`, `<rect width="96" height="96" fill="#fff"/>`)}</b></div></div>
<script>const C=${JSON.stringify({ scenes: c.scenes, cue: c.cue, duration: c.duration, rtl })};
(${runtime})(C);</script></body></html>`;
}

function esc(s) { return s.replace(/"/g, '&quot;'); }

function no(kind) {
  const art = kind === 'headset'
    ? '<path d="M50 130v-25a70 70 0 0 1 140 0v25M190 165q0 35-55 38" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><rect x="32" y="112" width="44" height="72" rx="18" fill="#fff"/><rect x="164" y="112" width="44" height="72" rx="18" fill="#fff"/><rect x="104" y="188" width="44" height="30" rx="15" fill="#fff"/>'
    : Array.from({ length: 9 }, (_, i) => `<circle cx="${66 + (i % 3) * 54}" cy="${66 + Math.floor(i / 3) * 54}" r="19" fill="#fff"/>`).join('');
  return `<svg width="330" height="330" viewBox="0 0 240 240">${art}<g class="ban"><circle cx="120" cy="120" r="112" fill="none" stroke="#FFC400" stroke-width="14"/><path d="M42 42l156 156" stroke="#FFC400" stroke-width="18" stroke-linecap="round"/></g></svg>`;
}

/* ---------- רץ בדפדפן ---------- */
function runtime(C) {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const P = (t, at, d = 0.45) => clamp((t - at) / d);
  const out = (p) => 1 - (1 - p) ** 3;
  const io = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
  const back = (p) => 1 + 2.9 * (p - 1) ** 3 + 1.9 * (p - 1) ** 2;
  const bounce = (p) => {
    const n = 7.5625, d = 2.75;
    if (p < 1 / d) return n * p * p;
    if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
    if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
    return n * (p -= 2.625 / d) * p + 0.984375;
  };
  const set = (el, tr, op) => {
    if (!el) return;
    if (tr !== null) el.style.transform = tr;
    if (op !== undefined) el.style.opacity = op;
  };
  // כניסה קפיצית: טקסט וכפתורים
  const slam = (el, t, at, y = 90, s = 0.65, d = 0.46) => {
    const p = P(t, at, d), b = back(p);
    set(el, `translateY(${(1 - b) * y}px) scale(${s + (1 - s) * b})`, clamp(p * 3.5));
  };

  const dots = $('#dots');
  const specks = Array.from({ length: 26 }, (_, i) => {
    const el = document.createElement('div');
    el.className = 'dot';
    const r = (n) => ((Math.sin((i + 1) * n) * 43758.5453) % 1 + 1) % 1;
    const s = 5 + r(1.7) * 12;
    el.style.cssText = `width:${s}px;height:${s}px;left:${r(3.1) * 1080}px;opacity:${0.08 + r(5.3) * 0.25}`;
    dots.appendChild(el);
    return { el, y: r(7.9) * 1920, v: 30 + r(9.7) * 90 };
  });

  const street = (root, t, start, { enter = 0, leave = null, speed = 1 } = {}) => {
    if (!root) return;
    const x = -t * speed;
    $('.far', root).style.backgroundPositionX = `${x * 110}px`;
    $('.near', root).style.backgroundPositionX = `${x * 300}px`;
    $('.dash', root).style.backgroundPositionX = `${x * 900}px`;
    const p = out(P(t, start + enter, 1.1));
    const q = leave === null ? 0 : P(t, leave, 1.2) ** 2.2;
    const cab = $('.cab', root);
    cab.style.transform = `translateX(${(1 - p) * -1400 + q * 1500}px)`;
    $('.cabin', root).style.transform = `translateY(${Math.sin(t * 19) * 4}px) rotate(${(1 - p) * -1.5 - q * 2}deg)`;
    $$('.wheel', root).forEach((w) => { w.style.transform = `rotate(${(t * 760) % 360}deg)`; });
    $$('.speed i', root).forEach((l, i) => {
      const k = (t * 2.2 + i * 0.33) % 1;
      l.style.width = `${130 + i * 60 + (1 - p) * 260 + q * 300}px`;
      l.style.transform = `translateX(${-k * 150}px)`;
      l.style.opacity = Math.sin(k * Math.PI) * 0.75;
    });
  };

  const draw = {
    intro(el, t, q) {
      const logo = $('.logo-xl', el);
      const p = back(P(t, q.a, 0.5));
      set(logo, `scale(${0.3 + 0.7 * p}) rotate(${(1 - p) * -14}deg)`, P(t, q.a, 0.2));
      const route = $('.logo-route', logo);
      route.style.strokeDasharray = 100;
      route.style.strokeDashoffset = 100 * (1 - out(P(t, q.a + 0.1, 0.55)));
      set($('.logo-to', logo), `translateY(${(1 - bounce(P(t, q.a + 0.4, 0.45))) * -45}px)`, P(t, q.a + 0.4, 0.1));
      slam($('.word', el), t, q.b);
      slam($('.sub', el), t, q.b + 0.2, 60, 0.9);
      street($('.street', el), t, 0, { enter: 0 });
    },
    flight(el, t, q, start) {
      const f = $('.flyer', el);
      const x = -400 + (t - start) * 760;
      set(f, `translate(${C.rtl ? 1080 - x - 190 : x}px,${-(t - start) * 40}px) scaleX(${C.rtl ? -1 : 1})`);
      const ck = $('.clock', el);
      const ring = 1 - P(t, start + 0.2, 1.5);
      const p = back(P(t, start, 0.5));
      set(ck, `scale(${0.4 + 0.6 * p}) rotate(${Math.sin(t * 55) * 2.8 * ring}deg)`, P(t, start, 0.15));
      $('.lcd u', el).style.opacity = Math.floor(t * 2.4) % 2 ? 0.2 : 1;
      slam($('.h1', el), t, q.a, 120);
      slam($('.h2', el), t, q.b, 120);
      [['.s1', 0], ['.s2', 0.16], ['.s3', 0.3]].forEach(([s, d], i) => {
        const k = P(t, q.b + d - 0.1, 0.62);
        const land = Math.max(0, Math.sin(P(t, q.b + d + 0.13, 0.3) * Math.PI));
        const g = Math.max(0, back(P(t, q.b + d - 0.1, 0.45)));
        set($(s, el), `translateY(${(1 - bounce(k)) * -70}px) rotate(${[-3, -10, 9][i]}deg) scale(${g * (1 + land * 0.07)},${g * (1 - land * 0.09)})`, k > 0 ? 1 : 0);
      });
    },
    drive(el, t, q, start) {
      const w = $('.wheelbox', el);
      const p = back(P(t, start, 0.6));
      set(w, `scale(${0.4 + 0.6 * p})`, P(t, start, 0.2));
      $('.steer', el).style.transform = `rotate(${Math.sin((t - start) * 4.2) * 34}deg)`;
      slam($('.d1', el), t, q.a, 110);
      slam($('.d2', el), t, q.b, 110);
      street($('.street', el), t, start, { enter: 0 });
    },
    airport(el, t, q, start) {
      const brand = $('.ap-brand', el);
      const at = q.brand ?? start;
      slam(brand, t, at, -80, 0.7);
      const route0 = $('.logo-route', brand);
      route0.style.strokeDasharray = 100;
      route0.style.strokeDashoffset = 100 * (1 - out(P(t, at, 0.6)));
      slam($('.ap-name', el), t, at + 0.25, 50, 0.9);
      const name = $('.ap-name', el);
      if (name) name.style.opacity *= 1 - P(t, q.a - 0.2, 0.2);
      slam($('.a1', el), t, q.a);
      slam($('.a2', el), t, q.back);
      slam($('.a3', el), t, q.c, 100);

      const map = $('.map', el);
      set(map, `translateY(${(1 - out(P(t, start + 0.15, 0.6))) * 160}px)`, P(t, start + 0.15, 0.35));
      const route = $('#route', el);
      const len = route.getTotalLength();
      const go = io(P(t, start + 0.45, Math.max(0.8, q.back - start - 0.55)));
      const ret = io(P(t, q.back, 1.5));
      route.style.strokeDasharray = `${len} ${len}`;
      route.style.strokeDashoffset = len * (1 - go);
      const pos = clamp(go - ret) * len;
      const pt = route.getPointAtLength(pos);
      $('#car', el).setAttribute('transform', `translate(${pt.x} ${pt.y}) scale(${1 + Math.sin(t * 9) * 0.05})`);
      [['#n-home', start + 0.25], ['#n-air', q.plane - 0.35]].forEach(([id, a]) => {
        const g = $(id, el), k = back(P(t, a, 0.45));
        const [x, y] = id === '#n-home' ? [790, 660] : [190, 140];
        g.setAttribute('transform', `translate(${x} ${y}) scale(${Math.max(0, k)})`);
        const r = $('.ring', g), c = Math.max(0, t - a) % 1.2 / 1.2;
        r.setAttribute('transform', `scale(${1 + c * 0.9})`);
        r.style.opacity = 1 - c;
      });
      const fly = P(t, q.plane, 1.6);
      const jx = 290 + fly ** 1.4 * 900, jy = 160 - Math.sin(fly * Math.PI) * 50;
      $('#jet', el).setAttribute('transform', `translate(${jx} ${jy}) rotate(${90 - Math.cos(fly * Math.PI) * 14}) scale(${0.5 + fly * 0.8})`);
      $('#jet', el).style.opacity = fly > 0 ? 1 - P(t, q.plane + 1.2, 0.4) : 0;
    },
    chat(el, t, q, start) {
      const ru = q.nomenu !== undefined;
      if (ru) {
        // תחילה שני "בלי": מוקדן ותפריט קולי
        const gone = io(P(t, q.phone - 0.15, 0.45));
        [['.n1', q.nodesk], ['.n2', q.nomenu]].forEach(([s, a], i) => {
          const box = $(s, el), p = back(P(t, a, 0.45));
          set(box, `translateX(${gone * (i ? 1200 : -1200)}px) scale(${0.5 + 0.5 * p})`, P(t, a, 0.2) * (1 - gone));
          const ban = $('.ban', box), k = back(P(t, a + 0.25, 0.35));
          ban.style.transformOrigin = '120px 120px';
          ban.style.transform = `scale(${2 - k})`;
          ban.style.opacity = P(t, a + 0.25, 0.1);
        });
      }
      slam($('.c1', el), t, q.title);
      slam($('.c2', el), t, q.title + 0.18);
      const ph = back(P(t, q.phone, 0.65));
      set($('.phone', el), `translateY(${(1 - ph) * 1500}px) rotate(${(1 - ph) * 9 + Math.sin(t * 1.3) * 0.8}deg)`, t >= q.phone ? 1 : 0);
      ['from', 'to', 'when'].forEach((k) => {
        const m = $(`.m-${k}`, el), p = back(P(t, q[k], 0.4));
        set(m, `scale(${0.3 + 0.7 * p})`, P(t, q[k], 0.15));
      });
      const typing = $('.typing', el);
      typing.style.opacity = t > q.when + 0.3 && t < q.reply ? 1 : 0;
      $$('i', typing).forEach((d, i) => { d.style.transform = `translateY(${-Math.max(0, Math.sin(t * 11 - i * 0.9)) * 18}px)`; });
      slam($('.in', el), t, q.reply, 40, 0.5);
      slam($('.b1', el), t, q.direct, 120, 0.5);
      if (!ru) slam($('.b2', el), t, q.nodesk, 120, 0.5);
      $('.demo', el).style.opacity = P(t, q.phone + 0.5);
    },
    cta(el, t, q, start) {
      $('.checks', el).style.backgroundPositionX = `${t * 130}px`;
      $('.rays', el).style.transform = `rotate(${t * 5}deg)`;
      slam($('.logo-md', el), t, start, -120, 0.4, 0.6);
      slam($('.word', el), t, start + 0.15);
      slam($('.sub', el), t, start + 0.3, 50, 0.9);
      slam($('.call', el), t, q.call);
      slam($('.numwrap', el), t, q.call + 0.15, 80, 0.7);
      const all = q.digits[q.digits.length - 1] + 0.5;
      $$('.num s', el).forEach((s, i) => {
        const p = P(t, q.digits[i], 0.3), b = back(p);
        set(s, `translateY(${(1 - b) * 70}px) scale(${1 + Math.sin(p * Math.PI) * 0.25})`, clamp(p * 4));
      });
      const beat = t > all ? Math.max(0, Math.sin((t - all) * 5.2)) * 0.035 : 0;
      $('.num', el).style.transform = `scale(${1 + beat})`;
      slam($('.wa', el), t, q.wa, 100, 0.5);
      slam($('.t1', el), t, q.tag1, 90);
      slam($('.t2', el), t, q.tag2, 90, 0.4);
      street($('.street', el), t, start, { enter: 0.5, leave: C.duration - 1.35 });
    },
  };

  const wipe = $('#wipe');
  window.seek = (t) => {
    $('#bg').style.transform = `translate(${(t * 22) % 130}px,0)`;
    $('#glow').style.transform = `translate(${Math.sin(t * 0.55) * 190}px,${Math.cos(t * 0.4) * 150}px)`;
    specks.forEach((s) => { s.el.style.top = `${((s.y - t * s.v) % 1920 + 1920) % 1920}px`; });
    C.scenes.forEach(([name, start], i) => {
      const end = i + 1 < C.scenes.length ? C.scenes[i + 1][1] : C.duration + 1;
      const el = $(`#sc-${name}`);
      const on = t >= start && t < end;
      el.style.visibility = on ? 'visible' : 'hidden';
      if (!on) return;
      // זום איטי לאורך הסצנה
      el.style.transform = name === 'cta' ? 'none' : `scale(${1 + 0.035 * clamp((t - start) / (end - start))})`;
      draw[name](el, t, C.cue[name], start);
    });
    const cut = C.scenes.slice(1).map((s) => s[1]).find((b) => Math.abs(t - b) < 0.3);
    if (cut === undefined) { wipe.style.display = 'none'; return; }
    const p = io(clamp((t - cut + 0.3) / 0.6));
    const left = 1340 - p * 3240;
    wipe.style.display = 'block';
    wipe.style.left = `${C.rtl ? 1080 - 1640 - left : left}px`;
  };

  window.ready = (async () => {
    await Promise.all(['900 100px Heebo', '700 50px Heebo', '800 50px Assistant', '700 30px Assistant', '900 100px Roboto', '700 50px Roboto', '800 50px "Source Sans 3"', '700 30px "Source Sans 3"']
      .map((f) => document.fonts.load(f, 'אבגדAbc0123Привет')));
    await document.fonts.ready;
    // טקסט ארוך מוקטן עד שהוא נכנס ברוחב הבטוח
    $$('.fit').forEach((f) => {
      const w = f.offsetWidth;
      const max = f.closest('.pill') ? 860 : 960;
      if (w > max) f.style.fontSize = `${parseFloat(getComputedStyle(f).fontSize) * (max / w)}px`;
    });
    window.seek(0);
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).filter((v, i, a) => a.indexOf(v) === i);
  })();
}
