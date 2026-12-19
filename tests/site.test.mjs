// The finished website: which files it has, and how it behaves at an address like the real one.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';
const PAGE = ['app.js', 'chart.js', 'data.js', 'drawings.js', 'icon.png', 'icon.svg', 'index.html', 'style.css'];
const FONTS = ['fredoka-license.txt', 'fredoka.woff2', 'mplus-rounded-1c-400.woff2', 'mplus-rounded-1c-700.woff2', 'mplus-rounded-1c-license.txt', 'pixelify-sans-license.txt', 'pixelify-sans.woff2'];
const LETTERS = ['Fredoka 300 700', 'MPLUS Rounded 1c 400', 'MPLUS Rounded 1c 700', 'Pixelify Sans 400 700'];

// Builds in a copy of its own, so that the tests never touch the site folder of the project.
function copyOfProject({ withPictures }) {
  const copy = mkdtempSync(join(tmpdir(), 'tama-site-'));
  for (const f of [...PAGE, 'fonts', 'package.json', 'scripts', 'source', 'tests', 'README.md']) cpSync(join(root, f), join(copy, f), { recursive: true });
  if (withPictures) cpSync(join(root, 'images'), join(copy, 'images'), { recursive: true });
  return copy;
}
const build = (copy, ...options) => spawnSync(process.execPath, [join(copy, 'scripts/build-site.mjs'), ...options], { encoding: 'utf8' });
const remove = (copy) => rmSync(copy, { recursive: true, force: true });

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
async function serve(folder, slow = 0) {
  const failed = [];
  const server = createServer((request, response) => {
    const path = new URL(request.url, 'http://x').pathname.replace('/paradise-companion/', '/').replace(/\/$/, '/index.html');
    const file = join(folder, decodeURIComponent(path));
    if (!request.url.startsWith('/paradise-companion/') || !existsSync(file)) {
      failed.push(request.url);
      response.writeHead(404).end();
    } else {
      const inside = readFileSync(file);
      setTimeout(() => response.writeHead(200, { 'content-type': types[extname(file)] }).end(inside), file.endsWith('.woff2') ? slow : 0);
    }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  return { url: `http://127.0.0.1:${port}/paradise-companion/`, failed, stop: () => { server.closeAllConnections(); server.close(); } };
}

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

const CHARTS = ['pink-land', 'blue-water', 'purple-sky', 'jade-forest', 'orange-tropics', 'white-glacier', 'neon-planets'].map((v) => `#${v}/chart/all`);

// Looks at the start, at versions, a life and every growth chart, and waits for every picture on them.
async function lookAround(site) {
  browser.errors.length = 0;
  browser.requests.length = 0;
  const seen = { faces: 0, drawings: 0 };
  for (const address of ['', '#pink-land', '#jade-forest', '#orange-tropics', '#neon-planets', '#neon-planets/mimimimitchi', ...CHARTS]) {
    await browser.open(site.url + address);
    const found = await browser.run(`(async () => {
      const pictures = [...document.querySelectorAll('main img')];
      await Promise.all(pictures.map((i) => { i.loading = 'eager'; return i.decode(); }));
      return { faces: pictures.length, drawings: document.querySelectorAll('svg.face, svg.scene, svg.cell:not(.three), svg.meal').length };
    })()`);
    seen.faces += found.faces;
    seen.drawings += found.drawings;
  }
  assert.deepEqual(browser.errors, []);
  assert.deepEqual(site.failed.filter((u) => !u.endsWith('favicon.ico')), []);
  assert.deepEqual(browser.requests.filter((u) => !u.startsWith(site.url) && !/^(about|data):/.test(u)), []);
  return seen;
}

test('the website holds the app and its pictures, and nothing else', { skip: pictures }, async () => {
  const copy = copyOfProject({ withPictures: true });
  let site;
  try {
    mkdirSync(join(copy, 'images/.git'), { recursive: true });
    writeFileSync(join(copy, 'images/notes.txt'), 'not for the site');
    mkdirSync(join(copy, 'site'));
    writeFileSync(join(copy, 'site/old.txt'), 'left from an earlier build');
    const done = build(copy);
    assert.equal(done.status, 0, done.stderr);
    assert.deepEqual(readdirSync(join(copy, 'site')).sort(), [...PAGE, 'fonts', 'images'].sort());
    assert.deepEqual(readdirSync(join(copy, 'site/fonts')).sort(), FONTS);
    const names = readdirSync(join(copy, 'site/images'));
    // Characters, places, icons and foods.
    assert.equal(names.length, 176 + 9 + 36 + 87);
    assert.ok(names.every((n) => n.endsWith('.webp')));
    site = await serve(join(copy, 'site'));
    const seen = await lookAround(site);
    assert.ok(seen.faces > 200);
    assert.equal(seen.drawings, 0);
  } finally { site?.stop(); remove(copy); }
});

test('the website can be made with drawings only', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    const done = build(copy, '--drawn');
    assert.equal(done.status, 0, done.stderr);
    assert.deepEqual(readdirSync(join(copy, 'site')).sort(), [...PAGE, 'fonts'].sort());
    assert.deepEqual(readdirSync(join(copy, 'site/fonts')).sort(), FONTS);
    site = await serve(join(copy, 'site'));
    const seen = await lookAround(site);
    assert.equal(seen.faces, 0);
    assert.ok(seen.drawings > 200);
  } finally { site?.stop(); remove(copy); }
});

test('a missing picture or a misspelled option stops the build and leaves no website', () => {
  const copy = copyOfProject({ withPictures: false });
  try {
    for (const [options, words] of [[[], /mametchi-paradise\.webp/], [['--draw'], /--draw/]]) {
      mkdirSync(join(copy, 'site'), { recursive: true });
      const done = build(copy, ...options);
      assert.notEqual(done.status, 0);
      assert.match(done.stderr, words);
      assert.ok(!existsSync(join(copy, 'site')));
    }
  } finally { remove(copy); }
});

test('the page runs and loads nothing from elsewhere, and asks search engines to stay away', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    build(copy, '--drawn');
    site = await serve(join(copy, 'site'));
    await browser.open(site.url);
    const stopped = await browser.run(`(async () => {
      const stopped = [];
      document.addEventListener('securitypolicyviolation', (e) => stopped.push(e.effectiveDirective));
      const add = (tag, set) => document.body.append(Object.assign(document.createElement(tag), set));
      add('script', { textContent: 'window.foreign = 1' });
      add('script', { src: 'https://example.invalid/a.js' });
      add('img', { src: 'https://example.invalid/a.png' });
      add('iframe', { src: 'https://example.invalid/' });
      await new FontFace('Foreign', 'url(https://example.invalid/a.woff2)').load().catch(() => {});
      await fetch('https://example.invalid/').catch(() => {});
      await new Promise((r) => setTimeout(r, 100));
      return { stopped: stopped.sort(), foreign: window.foreign ?? null };
    })()`);
    assert.deepEqual(stopped, { stopped: ['connect-src', 'font-src', 'frame-src', 'img-src', 'script-src-elem', 'script-src-elem'], foreign: null });
    assert.match(await browser.run('document.querySelector("meta[name=robots]").content'), /noindex/);
    assert.equal(await browser.run('document.querySelector("meta[name=referrer]").content'), 'no-referrer');
  } finally { site?.stop(); remove(copy); }
});

test('the website brings its letters, and each with its licence', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    build(copy, '--drawn');
    site = await serve(join(copy, 'site'));
    await browser.open(`${site.url}#pink-land`);
    assert.deepEqual(await browser.run('document.fonts.ready.then(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replaceAll(\'"\', "") + " " + f.weight).sort())'), LETTERS);
    for (const name of FONTS.filter((f) => f.endsWith('.txt'))) assert.match(readFileSync(join(copy, 'site/fonts', name), 'utf8'), /^Copyright 20\d\d The (Fredoka|Pixelify Sans|Rounded M\+) Project Authors[\s\S]+SIL OPEN FONT LICENSE Version 1\.1/);
  } finally { site?.stop(); remove(copy); }
});

test('letters that come late move nothing under somebody who reads, and otherwise the place is the right one', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    build(copy, '--drawn');
    site = await serve(join(copy, 'site'), 400);
    await browser.size(1200);
    for (const reads of [false, true]) {
      await browser.open('about:blank#x').catch(() => {});
      const known = await browser.onEveryPage('if (location.hash) sessionStorage.places = JSON.stringify({ "pink-land/chart/all": 700 });');
      const r = await browser.openEarly(`${site.url}#pink-land/chart/all`, `(async () => {
        const late = document.fonts.status === 'loading';
        if (${reads}) { dispatchEvent(new WheelEvent('wheel')); scrollTo(0, 300); }
        await document.fonts.ready;
        await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
        const top = (e) => Math.round(e.getBoundingClientRect().top);
        const level = new Set([...document.querySelectorAll('.plant')].map((p) => [...p.querySelectorAll('h2, .chart, .young, .foods h3, .meals')].map(top).join())).size;
        return { late, level, place: scrollY, bar: document.documentElement.style.getPropertyValue('--bar') === document.querySelector('.top').offsetHeight + 'px' };
      })()`);
      await known();
      if (reads) assert.ok(Math.abs(r.place - 300) < 60, `the page jumped to ${r.place}`);
      else assert.equal(r.place, 700);
      assert.deepEqual([r.late, r.level, r.bar], [true, 1, true]);
    }
  } finally { site?.stop(); remove(copy); }
});

test('the Home Screen gets a name and an icon of 180 points', () => {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  assert.match(html, /apple-mobile-web-app-title" content="Paradise Companion"/);
  assert.match(html, /rel="apple-touch-icon" href="icon\.png"/);
  const icon = readFileSync(join(root, 'icon.png'));
  assert.deepEqual([icon.readUInt32BE(16), icon.readUInt32BE(20)], [180, 180]);
});

const git = existsSync(join(root, '.git')) ? false : 'this copy has no git';
test('the source holds no picture but the icon', { skip: git }, () => {
  const files = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
  assert.deepEqual(files.filter((f) => /\.(webp|png|jpe?g|gif|avif|bmp|ico|svg)$/i.test(f) || f.startsWith('images')), ['icon.png', 'icon.svg']);
  assert.equal(execFileSync('git', ['check-ignore', 'images/x.webp', 'site/x'], { cwd: root, encoding: 'utf8' }).trim().split('\n').length, 2);
});
