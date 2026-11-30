// רינדור:  node render.mjs he out.mp4           (סרטון מלא)
//          node render.mjs he --stills 1,5,9    (פריימים לבדיקה)
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import timeline from './timeline.mjs';
import { page } from './page.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const [lang, target, list] = process.argv.slice(2);
const c = timeline[lang];
const FPS = 30;
const work = join(tmpdir(), `oren-video-${lang}`);
mkdirSync(work, { recursive: true });
const html = join(work, 'video.html');
writeFileSync(html, page(c));

const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find(existsSync);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = lang === 'he' ? 9411 : 9412;
const proc = spawn(browser, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--mute-audio',
  `--remote-debugging-port=${port}`, `--user-data-dir=${join(work, 'profile')}`, 'about:blank',
], { stdio: 'ignore' });

async function connect() {
  for (let i = 0; i < 80; i++) {
    try {
      const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const tab = tabs.find((x) => x.type === 'page');
      if (tab) return tab.webSocketDebuggerUrl;
    } catch { /* הדפדפן עוד עולה */ }
    await sleep(250);
  }
  throw new Error('browser did not start');
}

try {
  const ws = new WebSocket(await connect());
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (!pending.has(m.id)) return;
    const { r, j } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? j(new Error(m.error.message)) : r(m.result);
  };
  const send = (method, params = {}) => new Promise((r, j) => {
    pending.set(++id, { r, j });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const run = async (expression) => {
    const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
    return res.result.value;
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: pathToFileURL(html).href });
  for (let i = 0; i < 80 && !(await run('typeof window.seek === "function" && document.readyState === "complete"').catch(() => false)); i++) await sleep(250);
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('fonts:', (await run('window.ready')).join(', '));
  const shoot = async (t, format) => {
    await run(`window.seek(${t})`);
    const params = format === 'png' ? { format } : { format, quality: 95 };
    return Buffer.from((await send('Page.captureScreenshot', params)).data, 'base64');
  };

  if (target === '--stills') {
    const times = list.split(',').map(Number);
    for (const [i, t] of times.entries()) writeFileSync(join(work, `still-${String(i).padStart(2, '0')}.png`), await shoot(t, 'png'));
    const cols = Math.min(5, times.length);
    const sheet = join(work, 'sheet.jpg');
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', join(work, 'still-%02d.png'), '-frames:v', '1',
      '-vf', `scale=360:640,tile=${cols}x${Math.ceil(times.length / cols)}:nb_frames=${times.length}:padding=8:color=white`, '-q:v', '3', sheet]);
    console.log(sheet);
  } else {
    // אפקטים קוליים לפי אותם זמנים של האנימציה
    const q = c.cue;
    const events = c.scenes.slice(1).map(([, t]) => ['whoosh', t - 0.3]);
    events.push(['alarm', 0.02]);
    if (c.text.flight[1]) events.push(['thud', q.flight.b + 0.12], ['thud', q.flight.b + 0.3]);
    else events.push(['thud', q.flight.b + 0.25]);
    ['from', 'to', 'when', 'reply'].forEach((k) => events.push(['pop', q.chat[k]]));
    q.cta.digits.forEach((t) => events.push(['tick', t]));
    events.push(['ding', q.cta.wa], ['horn', c.duration - 1.5]);
    writeFileSync(join(work, 'sfx.json'), JSON.stringify({ duration: c.duration, events }));
    const sfx = join(work, 'sfx.wav');
    execFileSync('python', ['-I', join(here, 'sfx.py'), join(work, 'sfx.json'), sfx]);

    const dest = resolve(target);
    mkdirSync(dirname(dest), { recursive: true });
    const ff = spawn('ffmpeg', [
      '-v', 'error', '-y',
      '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-i', join(here, c.audio), '-i', sfx,
      '-filter_complex',
      '[0:v]scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p[v];' +
      `[1:a]loudnorm=I=-15:TP=-2:LRA=11,aresample=44100,apad[voice];[2:a]volume=0.75[fx];[voice][fx]amix=inputs=2:duration=shortest:normalize=0,alimiter=limit=0.9:level=false,atrim=0:${c.duration}[a]`,
      '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18',
      '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-ac', '2', '-t', String(c.duration), '-movflags', '+faststart', dest,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((r, j) => ff.on('close', (code) => (code ? j(new Error(`ffmpeg ${code}`)) : r())));
    const frames = Math.round(c.duration * FPS);
    for (let f = 0; f < frames; f++) {
      const buf = await shoot(f / FPS, 'jpeg');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (f % 150 === 0) console.log(`${lang} frame ${f}/${frames}`);
    }
    ff.stdin.end();
    await done;
    if (errors.length) throw new Error(errors.join('\n'));
    console.log('written', dest);
  }
  ws.close();
} finally {
  proc.kill();
}
