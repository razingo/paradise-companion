// Opens the app in a hidden Chrome or Edge, the way a double click on index.html does.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const places = [
  process.env.BROWSER_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

async function until(what, check) {
  for (let i = 0; i < 400; i += 1) {
    const value = await check();
    if (value) return value;
    await new Promise((r) => setTimeout(r, 25));
  }
  throw new Error(`Waited ten seconds for ${what}`);
}

// Four files start their browsers at the same moment, and a small machine that has just been switched on is slow with that.
// A browser that does not come is closed, so that it holds nobody up, and another one is tried.
async function start(program, tries = 3) {
  const profile = mkdtempSync(join(tmpdir(), 'tama-test-'));
  const child = spawn(program, [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    // No test opens the real site: its address leads nowhere here.
    '--host-resolver-rules=MAP *.mk-compute.com ~NOTFOUND', 'about:blank',
  ], { stdio: 'ignore' });
  let gone = false;
  const ended = new Promise((r) => { child.once('exit', r); child.once('error', r); }).then(() => { gone = true; });
  const portFile = join(profile, 'DevToolsActivePort');
  const latest = Date.now() + 30000;
  while (!gone && Date.now() < latest) {
    const port = existsSync(portFile) && readFileSync(portFile, 'utf8').split('\n')[0];
    if (port) return { port, profile, ended };
    await new Promise((r) => setTimeout(r, 25));
  }
  child.kill();
  await ended;
  rmSync(profile, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 });
  if (tries > 1) return start(program, tries - 1);
  throw new Error('The browser did not start, three times');
}

export async function openBrowser() {
  const program = places.find((p) => p && existsSync(p));
  if (!program) throw new Error('No Chrome or Edge found. Set BROWSER_PATH to one.');
  const { port, profile, ended } = await start(program);
  const target = await until('a tab', async () => {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    return list.find((t) => t.type === 'page');
  });
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r, no) => { socket.onopen = r; socket.onerror = no; });

  const waiting = new Map();
  const errors = [];
  const requests = [];
  let last = 0;
  socket.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) {
      const { yes, no } = waiting.get(m.id);
      waiting.delete(m.id);
      if (m.error) no(new Error(m.error.message));
      else yes(m.result);
    } else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    else if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(m.params.entry.text);
    else if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url);
  };
  const send = (method, params = {}) => new Promise((yes, no) => {
    last += 1;
    waiting.set(last, { yes, no });
    socket.send(JSON.stringify({ id: last, method, params }));
  });
  for (const part of ['Page', 'Runtime', 'Log', 'Network']) await send(`${part}.enable`);
  // A hidden page counts as the one in use, so that what has the focus looks like it.
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });

  const wishes = new Map();
  const media = (name, value) => {
    wishes.set(name, value);
    return send('Emulation.setEmulatedMedia', { features: [...wishes].map(([n, v]) => ({ name: n, value: v })) });
  };
  // The look of the computer that runs the tests must not count.
  await media('prefers-color-scheme', 'light');
  const run = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  // The letters come a moment after the page, and the app puts things in order once more then.
  // Until the save has been read, the app hides what depends on it, for half a second at most. On a busy computer the reading takes longer.
  const letters = async () => {
    await run('document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))))');
    await until('the save to be read', () => run('!["waiting", "unsure"].some((c) => document.documentElement.classList.contains(c))'));
  };
  // Every page thinks it is noon to begin with, or the sky and the sleep would depend on the hour of the test. The date stays.
  const setClock = async (moment) => {
    const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', { source: `{
      const Real = Date;
      const ahead = ${moment};
      window.Date = class extends Real {
        constructor(...parts) { if (parts.length) super(...parts); else super(Real.now() + ahead); }
        static now() { return Real.now() + ahead; }
      };
    }` });
    return () => send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
  };
  await setClock(new Date().setHours(12, 0, 0, 0) - Date.now());
  return {
    errors,
    requests,
    run,
    send,
    port,
    // From now on every page thinks it is this moment, such as '2026-12-20T10:30', and its clock goes on from there.
    async clock(moment, zone = '') {
      await send('Emulation.setTimezoneOverride', { timezoneId: zone });
      return setClock(`new Real(${JSON.stringify(moment)}).getTime() - Real.now()`);
    },
    // Dots is how many dots of the screen one point has, 2 or 3 on a phone.
    size: (width, height = 900, dots = 1) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dots, mobile: false }),
    // Asks for less motion or for dark colours, as a device set that way does, or ends that again.
    stillness: (on) => media('prefers-reduced-motion', on ? 'reduce' : ''),
    dark: (on) => media('prefers-color-scheme', on ? 'dark' : 'light'),
    async open(url) {
      await send('Page.navigate', { url: 'about:blank' });
      await send('Page.navigate', { url });
      await until(url, () => run('document.readyState === "complete" && location.href !== "about:blank"').catch(() => false));
      await letters();
    },
    // Asks the page something before its letters are there.
    async openEarly(url, expression) {
      await send('Page.navigate', { url });
      await until(url, () => run('Boolean(document.querySelector("h1"))').catch(() => false));
      return run(expression);
    },
    // Runs a line before the scripts of every page from now on. Gives back a function that ends this.
    async onEveryPage(source) {
      const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', { source });
      return () => send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
    },
    async reload() {
      await run('window.old = true');
      await send('Page.reload');
      await until('the page to load again', () => run('!window.old && document.readyState === "complete"').catch(() => false));
      await letters();
      await run('new Promise((r) => setTimeout(r, 50))');
    },
    // Clicks the first link or button with this text and waits until the address has changed.
    async click(text) {
      const before = await run('location.href');
      await run(`(() => {
        const wanted = ${JSON.stringify(text)};
        const hit = [...document.querySelectorAll('a, button')].find((e) => e.innerText.trim() === wanted || e.querySelector('h1, h2, h3, h4, b')?.innerText === wanted);
        if (!hit) throw new Error('Nothing to click called ' + wanted);
        hit.click();
      })()`);
      await until(`a click on ${text}`, async () => (await run('location.href')) !== before);
      await run('new Promise((r) => setTimeout(r, 0))');
    },
    async tab() {
      for (const type of ['rawKeyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
    },
    text: () => run('document.body.innerText'),
    async picture(full = true) {
      const { data } = await send('Page.captureScreenshot', { captureBeyondViewport: full });
      return Buffer.from(data, 'base64');
    },
    async close() {
      // A browser can be gone before it has answered.
      await Promise.race([send('Browser.close').catch(() => {}), ended]);
      await ended;
      rmSync(profile, { recursive: true, force: true, maxRetries: 20, retryDelay: 100 });
    },
  };
}
