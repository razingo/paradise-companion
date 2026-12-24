// The finished website: which files it has, and how it behaves at an address like the real one.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openBrowser } from './browser.mjs';
import { headerRules } from './headers.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';
const PAGE = ['_headers', 'app.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-round.png', 'icon.png', 'icon.svg', 'index.html'];
// The places of eyes and mouths in breeding.js and the names of the colours have a licence, which goes along.
const LICENCE = 'sprites-license.txt';
// These stand in index.html on the website.
const INSIDE = ['app.js', 'breed.js', 'chart.js', 'data.js', 'drawings.js', 'events.js', 'grow.js', 'lab.js', 'plan.js', 'privacy.js', 'save.js', 'settings.js', 'sim.js', 'sky.js', 'steps.js', 'style.css'];
const FONTS = ['cubic-11-license.txt', 'cubic-11.woff2', 'press-start-2p-license.txt', 'start-cut.woff2'];
// What only the start page of 1.8.0 asks for. It stays on the website for one version.
const BEFORE = ['app.js', 'chart.js', 'data.js', 'drawings.js', 'events.js', 'lab.js', 'privacy.js', 'save.js', 'settings.js', 'style.css'];
const FONTS_BEFORE = ['fredoka-license.txt', 'fredoka.woff2', 'mplus-rounded-1c-400.woff2', 'mplus-rounded-1c-700.woff2', 'mplus-rounded-1c-license.txt', 'pixelify-sans-license.txt', 'pixelify-sans.woff2'];
const LETTERS = ['Cubic 11 400 700', 'Start Cut 400 700'];

// Builds in a copy of its own, so that the tests never touch the site folder of the project.
function copyOfProject({ withPictures }) {
  const copy = mkdtempSync(join(tmpdir(), 'tama-site-'));
  for (const f of [...PAGE, ...INSIDE, 'before', 'fonts', 'package.json', 'scripts', 'source', 'tests', 'README.md']) cpSync(join(root, f), join(copy, f), { recursive: true });
  if (withPictures) cpSync(join(root, 'images'), join(copy, 'images'), { recursive: true });
  return copy;
}
const build = (copy, ...options) => spawnSync(process.execPath, [join(copy, 'scripts/build-site.mjs'), ...options], { encoding: 'utf8' });
const remove = (copy) => rmSync(copy, { recursive: true, force: true });

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
// Gives the files out as Cloudflare does: at the root of the address, with the headers that _headers names for each.
async function serve(folder, letters = null, withHeaders = true) {
  const failed = [];
  const rules = withHeaders ? headerRules(readFileSync(join(folder, '_headers'), 'utf8')) : [];
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://x');
    const file = join(folder, decodeURIComponent(pathname.replace(/\/$/, '/index.html')));
    const headers = Object.assign({}, ...rules.filter((r) => r.path === '/*' || r.path === pathname).map((r) => r.headers));
    if (!existsSync(file)) {
      failed.push(request.url);
      response.writeHead(404, headers).end();
    } else {
      const inside = readFileSync(file);
      const give = () => response.writeHead(200, { ...headers, 'content-type': types[extname(file)] }).end(inside);
      // Letters can wait until the test lets them come.
      if (letters && file.endsWith('.woff2')) letters.come.then(give);
      else give();
    }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  return { url: `http://127.0.0.1:${port}/`, failed, stop: () => {
    // The page goes first. It would still ask for the file of the app, and the next test would get the error.
    browser.send('Page.navigate', { url: 'about:blank' });
    server.closeAllConnections();
    server.close();
  } };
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
  for (const address of ['', '#calendar', '#pink-land', '#jade-forest', '#orange-tropics', '#neon-planets', '#neon-planets/mimimimitchi', '#neon-planets/zatchi', '#my-lab', '#privacy', '#settings', '#credits', '#plan', '#simulation', ...CHARTS]) {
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
    assert.deepEqual(readdirSync(join(copy, 'site')).sort(), [...PAGE, ...BEFORE, LICENCE, 'fonts', 'images'].sort());
    assert.deepEqual(readdirSync(join(copy, 'site/fonts')).sort(), [...FONTS, ...FONTS_BEFORE].sort());
    const names = readdirSync(join(copy, 'site/images'));
    // Everybody awake, everybody who can stand on the picture of a field in three ways of sleep, the steps of the kids, the places at
    // seven times of the day, the sign of sleep, the plus of the queue, the lab, all adults happy, the Tama Cell and some eyes, the drawings for breeding, icons, foods and events. Then the characters and places of 1.8.0.
    assert.equal(names.length, 198 + 3 * (140 + 22) + 2 * 9 + 7 * 9 + 1 + 1 + 1 + 151 + 6 + 1 + 36 + 87 + 6 + 176 + 22 + 9);
    assert.deepEqual(names.filter((n) => !n.endsWith('.webp')).map((n) => n.replace(/-[0-9a-f]{10}\./, '-.')), ['breeding-.js']);
    site = await serve(join(copy, 'site'));
    const seen = await lookAround(site);
    assert.ok(seen.faces > 200);
    assert.equal(seen.drawings, 0);
  } finally { site?.stop(); remove(copy); }
});

test('the drawings for breeding come under the rule of the page, only where they are needed, and a changed copy is refused', { skip: pictures }, async () => {
  const copy = copyOfProject({ withPictures: true });
  let site;
  try {
    assert.equal(build(copy).status, 0);
    const [name] = readdirSync(join(copy, 'site/images')).filter((n) => n.endsWith('.js'));
    site = await serve(join(copy, 'site'));
    browser.errors.length = 0;
    browser.requests.length = 0;
    await browser.open(site.url);
    await browser.run('new Promise((r) => setTimeout(r, 300))');
    assert.equal(browser.requests.some((u) => u.includes('breeding')), false);
    await browser.open(`${site.url}#simulation`);
    assert.equal(await browser.run('BREED.load()'), true);
    assert.deepEqual(browser.requests.filter((u) => u.includes('breeding')), [`${site.url}images/${name}`]);
    await browser.run('document.querySelector("[data-sim=way][data-value=breed]").click()');
    assert.equal(await browser.run('document.querySelectorAll(".parent canvas").length'), 2);
    assert.deepEqual(browser.errors, []);
    writeFileSync(join(copy, 'site/images', name), `${readFileSync(join(copy, 'site/images', name), 'utf8')}//`);
    await browser.open(`${site.url}?again#simulation`);
    assert.deepEqual([await browser.run('BREED.load()'), await browser.run('typeof window.BRED')], [false, 'undefined']);
  } finally { site?.stop(); remove(copy); }
});

test('the start of the website is one file, so that old and new parts never meet, and its rule names each part', () => {
  const copy = copyOfProject({ withPictures: false });
  try {
    const parts = () => {
      assert.equal(build(copy, '--drawn').status, 0);
      const html = readFileSync(join(copy, 'site/index.html'), 'utf8');
      const rule = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
      for (const [tag, many] of [['script', 15], ['style', 1]]) {
        const inside = [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'))].map((m) => m[1]);
        const named = rule.match(new RegExp(`${tag}-src ([^;]+)`))[1].split(' ');
        assert.deepEqual(named, inside.map((x) => `'sha256-${createHash('sha256').update(x).digest('base64')}'`), tag);
        assert.equal(inside.length, many, tag);
      }
      assert.doesNotMatch(html, /<script[^>]* src=|rel="stylesheet"/);
      return rule;
    };
    const old = parts();
    // A new version with one other line has another rule in the same file.
    writeFileSync(join(copy, 'sky.js'), `${readFileSync(join(copy, 'sky.js'), 'utf8')}// New.\n`);
    assert.notEqual(parts(), old);
    // What would end a part too early stops the build.
    writeFileSync(join(copy, 'sky.js'), 'const x = "</script>";\n');
    assert.match(build(copy, '--drawn').stderr, /sky\.js holds signs/);
  } finally { remove(copy); }
});

test('somebody who still gets the start page of 1.8.0 after the upload gets a whole app', async () => {
  const withPictures = !pictures;
  const copy = copyOfProject({ withPictures });
  let site;
  try {
    const done = build(copy, ...(withPictures ? [] : ['--drawn']));
    assert.equal(done.status, 0, done.stderr);
    const old = readFileSync(join(copy, 'before/index.html'), 'utf8');
    assert.match(old, /<script src="app\.js">/);
    writeFileSync(join(copy, 'site/index.html'), old);
    site = await serve(join(copy, 'site'));
    browser.errors.length = 0;
    for (const address of ['', '#pink-land', '#pink-land/mametchi', '#my-lab']) {
      await browser.open(site.url + address);
      assert.ok(await browser.run('document.querySelector("h1").innerText.length > 3 && document.fonts.check("16px Fredoka")'), address);
      assert.match(await browser.run('document.body.innerText'), /Version 1\.8\.0/);
      if (withPictures) assert.equal(await browser.run('document.querySelectorAll("svg.face").length'), 0, address);
    }
    assert.deepEqual(site.failed.filter((u) => !u.endsWith('favicon.ico')), []);
    assert.deepEqual(browser.errors, []);
  } finally { site?.stop(); remove(copy); }
});

test('the website can be made with drawings only', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    const done = build(copy, '--drawn');
    assert.equal(done.status, 0, done.stderr);
    assert.deepEqual(readdirSync(join(copy, 'site')).sort(), [...PAGE, ...BEFORE, LICENCE, 'fonts'].sort());
    assert.deepEqual(readdirSync(join(copy, 'site/fonts')).sort(), [...FONTS, ...FONTS_BEFORE].sort());
    site = await serve(join(copy, 'site'));
    const seen = await lookAround(site);
    assert.equal(seen.faces, 0);
    assert.ok(seen.drawings > 200);
  } finally { site?.stop(); remove(copy); }
});

test('a missing picture or a misspelled option stops the build and leaves no website', () => {
  const copy = copyOfProject({ withPictures: false });
  try {
    for (const [options, words] of [[[], /mametchi-front\.webp/], [['--draw'], /--draw/]]) {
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
  build(copy, '--drawn');
  // The rule of the page has to do on its own, as a copy opened from a folder has no other. Online the header stops everything once more.
  for (const withHeaders of [false, true]) {
    const site = await serve(join(copy, 'site'), null, withHeaders);
    try {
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
      const once = ['connect-src', 'font-src', 'frame-src', 'img-src', 'script-src-elem', 'script-src-elem'];
      // The header lets a script in the page through, as the scripts stand there. The page itself knows its own by their hashes and stops it.
      const again = once.slice(0, -1);
      assert.deepEqual(stopped, { stopped: withHeaders ? [...once, ...again].sort() : once, foreign: null });
      assert.match(await browser.run('document.querySelector("meta[name=robots]").content'), /noindex/);
      assert.equal(await browser.run('document.querySelector("meta[name=referrer]").content'), 'no-referrer');
    } finally { site.stop(); }
  }
  remove(copy);
});

test('the website brings its letters, and each with its licence', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    build(copy, '--drawn');
    site = await serve(join(copy, 'site'));
    await browser.open(`${site.url}#pink-land`);
    assert.deepEqual(await browser.run('document.fonts.ready.then(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replaceAll(\'"\', "") + " " + f.weight).sort())'), LETTERS);
    for (const name of FONTS.filter((f) => f.endsWith('.txt'))) assert.match(readFileSync(join(copy, 'site/fonts', name), 'utf8'), /^(Copyright 2012 The Press Start 2P Project Authors[\s\S]+|\[Cubic 11\][\s\S]+)SIL OPEN FONT LICENSE Version 1\.1/);
  } finally { site?.stop(); remove(copy); }
});

test('letters that come late move nothing under somebody who reads, and otherwise the place is the right one', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    build(copy, '--drawn');
    const letters = {};
    site = await serve(join(copy, 'site'), letters);
    await browser.size(1200);
    for (const reads of [false, true]) {
      let come;
      letters.come = new Promise((r) => { come = r; });
      await browser.open('about:blank#x').catch(() => {});
      const known = await browser.onEveryPage('if (location.hash) sessionStorage.places = JSON.stringify({ "pink-land/chart/all": 700 });');
      const late = await browser.openEarly(`${site.url}#pink-land/chart/all`, `(() => {
        const late = document.body.offsetHeight > 0 && document.fonts.status === 'loading';
        if (${reads}) { dispatchEvent(new WheelEvent('wheel')); scrollTo(0, 300); }
        return late;
      })()`);
      come();
      const r = await browser.run(`(async () => {
        await document.fonts.ready;
        await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
        const top = (e) => Math.round(e.getBoundingClientRect().top);
        const level = new Set([...document.querySelectorAll('.plant')].map((p) => [...p.querySelectorAll('h2, .chart, .young, .foods h3, .meals')].map(top).join())).size;
        return { level, place: scrollY, bar: document.documentElement.style.getPropertyValue('--bar') === document.querySelector('.top').offsetHeight + 'px' };
      })()`);
      await known();
      if (reads) assert.ok(Math.abs(r.place - 300) < 60, `the page jumped to ${r.place}`);
      else assert.equal(r.place, 700);
      assert.deepEqual([late, r.level, r.bar], [true, 1, true]);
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

test('the website asks for the file of the app from its first line, and the browser offers to install it', async () => {
  // Opened from a folder the page may not load that file, so only the website names it.
  assert.doesNotMatch(readFileSync(join(root, 'index.html'), 'utf8'), /manifest" href/);
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    build(copy, '--drawn');
    assert.match(readFileSync(join(copy, 'site/index.html'), 'utf8'), /<link rel="manifest" href="app\.webmanifest">\n[\s\S]*<\/head>/);
    site = await serve(join(copy, 'site'));
    await browser.open(`${site.url}#settings`);
    assert.equal(await browser.run('document.querySelectorAll("link[rel=manifest]").length'), 1);
    // A hidden browser offers it too, a moment after the page.
    const words = await browser.run(`(async () => {
      const says = () => document.getElementById('install').innerText;
      for (let i = 0; i < 200 && !says().includes('same save'); i += 1) await new Promise((r) => setTimeout(r, 25));
      return says();
    })()`);
    assert.match(words, /Install the app[\s\S]*It uses the same save as this browser\.[\s\S]*Install$/);
  } finally { site?.stop(); remove(copy); }
});

test('nothing of the round icon is cut off, however a phone cuts it', async () => {
  await browser.open('about:blank#x').catch(() => {});
  const far = await browser.run(`(async () => {
    const i = new Image();
    i.src = 'data:image/png;base64,${readFileSync(join(root, 'icon-round.png')).toString('base64')}';
    await i.decode();
    const c = Object.assign(document.createElement('canvas'), { width: 512, height: 512 });
    const g = c.getContext('2d');
    g.drawImage(i, 0, 0);
    const { data } = g.getImageData(0, 0, 512, 512);
    let far = 0;
    for (let y = 0; y < 512; y += 1) for (let x = 0; x < 512; x += 1) {
      const at = 4 * (512 * y + x);
      if (data[at] > 245 && data[at + 1] > 245 && data[at + 2] > 245) far = Math.max(far, Math.hypot(x - 255.5, y - 255.5));
    }
    return far;
  })()`);
  // Two fifths of the width around the middle are safe.
  assert.ok(far > 100 && far <= 204.8, String(far));
});

test('Android can install the site as an app, with its name and its icons', async () => {
  const copy = copyOfProject({ withPictures: false });
  let site;
  try {
    build(copy, '--drawn');
    site = await serve(join(copy, 'site'));
    browser.errors.length = 0;
    await browser.open(`${site.url}#pink-land`);
    const { url, errors, data } = await browser.send('Page.getAppManifest');
    assert.equal(url, `${site.url}app.webmanifest`);
    assert.deepEqual(errors, []);
    const app = JSON.parse(data);
    assert.deepEqual([app.name, app.short_name, app.display, new URL(app.start_url, url).href, new URL(app.scope, url).href], ['Paradise Companion', 'Paradise Companion', 'standalone', site.url, site.url]);
    assert.deepEqual(app.icons.map((i) => [i.sizes, i.purpose]), [['192x192', 'any'], ['512x512', 'any'], ['512x512', 'maskable']]);
    for (const { src, sizes } of app.icons) {
      const icon = readFileSync(join(copy, 'site', src));
      assert.equal(`${icon.readUInt32BE(16)}x${icon.readUInt32BE(20)}`, sizes, src);
    }
    assert.deepEqual((await browser.send('Page.getInstallabilityErrors')).installabilityErrors, []);
    assert.deepEqual(browser.errors, []);
    assert.deepEqual(site.failed.filter((u) => !u.endsWith('favicon.ico')), []);
  } finally { site?.stop(); remove(copy); }
});

const git = existsSync(join(root, '.git')) ? false : 'this copy has no git';
test('the source holds no picture but the icons', { skip: git }, () => {
  const files = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
  assert.deepEqual(files.filter((f) => /\.(webp|png|jpe?g|gif|avif|bmp|ico|svg)$/i.test(f) || f.startsWith('images')), ['icon-192.png', 'icon-512.png', 'icon-round.png', 'icon.png', 'icon.svg']);
  assert.equal(execFileSync('git', ['check-ignore', 'images/x.webp', 'site/x'], { cwd: root, encoding: 'utf8' }).trim().split('\n').length, 2);
});
