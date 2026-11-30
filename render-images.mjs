// יצירת תמונות PNG (אייקונים, תמונת שיתוף וקבצי לוגו) בעזרת Edge או Chrome שמותקנים במחשב.
// מריצים רק אחרי שינוי בלוגו או בפרטים:  node render-images.mjs  ואז  node build.mjs
import { writeFileSync, mkdirSync, existsSync, statSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import cfg from './src/config.mjs';
import he from './src/content.he.mjs';
import ru from './src/content.ru.mjs';
import en from './src/content.en.mjs';
import { logoMark, taxi, skyline, Y, K } from './src/graphics.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find(existsSync);
if (!browser) throw new Error('לא נמצא Edge או Chrome');

const work = join(tmpdir(), 'oren-taxi-render');
mkdirSync(work, { recursive: true });
mkdirSync(join(root, 'src/static'), { recursive: true });
mkdirSync(join(root, 'logo'), { recursive: true });

const font = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Assistant:wght@600;800&family=Heebo:wght@700;900&family=Roboto:wght@700;900&family=Source+Sans+3:wght@600;800&display=block">';

function shot(target, w, h, body, { scale = 1, bg = '00000000' } = {}) {
  const page = join(work, 'page.html');
  writeFileSync(page, `<!doctype html><meta charset="utf-8">${font}<style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden;background:transparent;font-family:Heebo,Roboto,Arial,sans-serif}svg{display:block}</style>${body}`);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    `--user-data-dir=${join(work, 'profile')}`, `--window-size=${w},${h}`,
    `--force-device-scale-factor=${scale}`, `--default-background-color=${bg}`,
    '--virtual-time-budget=8000', `--screenshot=${join(root, target)}`, pathToFileURL(page).href,
  ], { stdio: 'ignore', timeout: 60000 });
  const png = readFileSync(join(root, target));
  console.log(`✓ ${target}  ${png.readUInt32BE(16)}×${png.readUInt32BE(20)}  ${(statSync(join(root, target)).size / 1024).toFixed(0)}KB`);
}

/* אייקונים */
const iconPage = (size) => logoMark({ id: 'i', size });
for (const [name, size] of [['icon-512', 512], ['icon-192', 192], ['apple-touch-icon', 180], ['favicon-48', 48]]) {
  shot(`src/static/${name}.png`, 512, 512, iconPage(512), { scale: size / 512 });
}

/* קבצי לוגו לשימוש בהדפסה, ברשתות ועל הרכב */
const lockup = (t, color, accent) => `<div style="display:flex;align-items:center;justify-content:center;gap:56px;width:1600px;height:520px" dir="ltr">
${logoMark({ id: 'l', size: 360 })}
<div><div style="font-weight:900;font-size:150px;line-height:1;white-space:nowrap;color:${color}">OREN <span style="color:${accent}">TAXI</span></div>
<div dir="${t.dir}" style="font-family:Heebo,Roboto,sans-serif;font-weight:700;font-size:${t.lang === 'he' ? 74 : 62}px;text-align:left;direction:ltr;unicode-bidi:plaintext;margin-top:14px;color:${color}">${t.tagline}</div></div></div>`;
for (const t of [he, ru, en]) {
  shot(`logo/logo-${t.lang}-for-dark-bg.png`, 1600, 520, lockup(t, '#ffffff', Y), { scale: 2 });
  // על רקע בהיר: TAXI בשחור לשמירה על קריאות
  shot(`logo/logo-${t.lang}-for-light-bg.png`, 1600, 520, lockup(t, K, K), { scale: 2 });
}
shot('logo/logo-icon.png', 1024, 1024, logoMark({ id: 'i', size: 1024 }));
writeFileSync(join(root, 'logo/logo-icon.svg'), logoMark({ id: 'f' }).replace(/ class=""| aria-hidden="true"| focusable="false"| pathLength="100"/g, ''));

/* תמונת שיתוף (וואטסאפ, פייסבוק, גוגל) */
const city = `data:image/svg+xml,${encodeURIComponent(skyline({ seed: 29, minH: 45, maxH: 140, fill: '#222228', windows: true }))}`;
for (const t of [he, ru, en]) {
  const rtl = t.dir === 'rtl';
  shot(`src/static/og-${t.lang}.png`, 1200, 630, `<div dir="${t.dir}" style="position:relative;width:1200px;height:630px;overflow:hidden;color:#fff;background:radial-gradient(700px 420px at ${rtl ? '15%' : '85%'} 20%,rgba(255,196,0,.28),transparent 70%),${K}">
<div style="position:absolute;left:0;right:0;bottom:74px;height:220px;background:url('${city}') repeat-x bottom left"></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:74px;background:#1b1b1f;border-top:4px solid ${Y}"></div>
<div style="position:absolute;${rtl ? 'left:20px;transform:scaleX(-1)' : 'right:20px'};bottom:26px;width:520px">${taxi().replace('class="taxi"', `width="520" height="183" style="overflow:visible"`).replace('class="roof-text"', rtl ? 'transform="matrix(-1 0 0 1 422 0)"' : '')}</div>
<div style="position:absolute;top:56px;inset-inline-start:70px;display:flex;align-items:center;gap:24px" >${logoMark({ id: 'o', size: 104 })}<div><div dir="ltr" style="font-weight:900;font-size:52px;line-height:1.05">OREN <span style="color:${Y}">TAXI</span></div><div style="font-weight:700;font-size:28px;color:#c9c9d0">${t.tagline}</div></div></div>
<div style="position:absolute;top:210px;inset-inline-start:70px;font-weight:900;font-size:${rtl ? 86 : 70}px;line-height:1.08">${t.hero.h1a}<br><span style="color:${Y}">${t.hero.h1b}</span></div>
<div dir="ltr" style="position:absolute;top:${rtl ? 418 : 392}px;inset-inline-start:auto;${rtl ? 'right' : 'left'}:70px;padding:8px 30px;border-radius:99px;background:${Y};color:${K};font-weight:900;font-size:46px">${cfg.phoneDisplay}</div>
</div>`, { bg: '0b0b0cff' });
}
