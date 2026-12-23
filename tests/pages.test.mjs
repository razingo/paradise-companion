// The page Credits, the button Back to top, and the part on installing the app on the page Settings.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { openSaves, faults, page, root } from './saves.mjs';

let s;
let server;
let web;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
before(async () => {
  s = await openSaves();
  // The files as they are, on the web.
  server = createServer(({ url }, answer) => {
    const name = new URL(url, 'http://x').pathname.replace(/^\/$/, '/index.html');
    try {
      const inside = readFileSync(join(root, name));
      answer.writeHead(200, { 'content-type': TYPES[extname(name)] ?? 'application/octet-stream' }).end(inside);
    } catch { answer.writeHead(404).end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  web = `http://127.0.0.1:${server.address().port}/`;
});
after(async () => {
  await s?.close();
  server?.closeAllConnections();
  server?.close();
});
beforeEach(() => s.fresh());
const ADDRESS = 'https://paradise-companion.mk-compute.com';

test('the credits thank the four people, and link to their projects', async () => {
  await s.browser.open(`${page}#credits`);
  assert.equal(await s.said('h1'), 'Credits');
  assert.match(await s.said('#page'), /A personal thank you to the people whose work on Tamagotchi Paradise helped this app\. Raven Raven's Archive Caralynx and Scalynko TamaParaGenerator Mameise Paramix Studio Thank you for sharing what you make with everyone who loves these little characters\.$/);
  assert.deepEqual(await s.browser.run('[...document.querySelectorAll("#page .box")].map((b) => [b.querySelector("h2").innerText, b.querySelector("a").innerText, b.querySelector("a").href])'), [
    ['Raven', "Raven's Archive", 'https://ravennoxia.github.io/ravens-archive/'],
    ['Caralynx and Scalynko', 'TamaParaGenerator', 'https://github.com/Scalynko/TamaParaGenerator'],
    ['Mameise', 'Paramix Studio', 'https://github.com/mameise/Paramix-Studio'],
  ]);
  assert.deepEqual(faults(s.browser), []);
});

test('links to other sites open in a tab of their own, and links in the app do not', async () => {
  const found = new Set();
  for (const address of ['', '#credits', '#privacy', '#settings', '#my-lab', '#pink-land', '#pink-land/mametchi', '#calendar']) {
    await s.browser.open(page + address);
    for (const [href, target] of await s.browser.run('[...document.querySelectorAll("a[href]")].map((a) => [a.getAttribute("href"), a.target])')) {
      const other = /^https?:/.test(href);
      assert.equal(target, other ? '_blank' : '', `${address} ${href}`);
      if (other) found.add(href);
    }
  }
  assert.equal(found.size, 16);
  // One of them, led to a page of this test: the app stays where it was.
  await s.browser.open(`${page}#credits`);
  const tabs = async () => (await s.browser.send('Target.getTargets')).targetInfos.filter((t) => t.type === 'page');
  const before = (await tabs()).map((t) => t.targetId);
  await s.browser.send('Runtime.evaluate', { expression: `{ const a = document.querySelector('#page .box a'); a.href = '${web}style.css'; a.click(); }`, userGesture: true });
  let opened;
  for (let i = 0; i < 100 && !opened; i += 1) {
    opened = (await tabs()).find((t) => !before.includes(t.targetId));
    await new Promise((r) => setTimeout(r, 20));
  }
  assert.ok(opened, 'a new tab');
  await s.browser.send('Target.closeTarget', { targetId: opened.targetId });
  assert.equal(await s.browser.run('location.hash'), '#credits');
});

test('Settings and Credits fit every width, in both looks', async () => {
  for (const [width, dark] of [[320, false], [390, true], [1200, false]]) {
    await s.browser.dark(dark);
    await s.browser.size(width, 800);
    for (const address of ['settings', 'credits']) {
      await s.browser.open(`${page}#${address}`);
      assert.equal(await s.browser.run('document.documentElement.scrollWidth <= innerWidth'), true, `${width} ${address}`);
      const small = await s.browser.run('[...document.querySelectorAll("#page .box a, #page .pick-one, #page .box button")].filter((e) => e.getBoundingClientRect().height < 24).length');
      assert.equal(small, 0, `${width} ${address}`);
    }
  }
  await s.browser.dark(false);
});

test('Back to top stands below the last box of every page, and makes no page longer', async () => {
  for (const [width, address] of [[320, ''], [390, '#pink-land/mametchi'], [820, '#privacy'], [1200, '#pink-land'], [1700, '#pink-land/chart/all']]) {
    await s.browser.size(width, 700);
    await s.browser.open(page + address);
    const r = await s.browser.run(`(async () => {
      scrollTo(0, document.documentElement.scrollHeight);
      await new Promise((r) => setTimeout(r, 60));
      const box = (q) => document.querySelector(q).getBoundingClientRect();
      const [b, f, p] = ['#to-top', '.foot', '#bottom'].map(box);
      const end = document.querySelector('footer');
      return { words: document.getElementById('to-top').innerText, below: b.top >= f.bottom, seen: b.bottom <= innerHeight, high: b.height, middle: Math.abs(b.left + b.right - document.documentElement.clientWidth) < 3, apart: b.right < p.left, room: Math.round(end.getBoundingClientRect().bottom - f.bottom) };
    })()`);
    assert.deepEqual(r, { words: 'Back to top', below: true, seen: true, high: 44, middle: true, apart: true, room: 74 }, `${width} ${address}`);
  }
});

test('Back to top leads to the top and takes the keyboard along, with a glide only when moves are wanted', async () => {
  for (const still of [false, true]) {
    await s.browser.stillness(still);
    await s.browser.size(390, 700);
    await s.browser.open(`${page}#pink-land`);
    const r = await s.browser.run(`(async () => {
      scrollTo(0, document.documentElement.scrollHeight);
      await new Promise((r) => setTimeout(r, 60));
      const from = scrollY;
      const b = document.getElementById('to-top');
      b.focus();
      b.click();
      const atOnce = scrollY === 0;
      for (let i = 0; i < 100 && scrollY > 0; i += 1) await new Promise((r) => setTimeout(r, 30));
      return { far: from > 700, atOnce, top: scrollY, focus: document.activeElement.tagName, hash: location.hash };
    })()`);
    assert.deepEqual(r, { far: true, atOnce: still, top: 0, focus: 'H1', hash: '#pink-land' }, String(still));
  }
  await s.browser.stillness(false);
});

// What the part on installing says to a device.
const PHONE = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
const APPLE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)';
const COMPUTER = 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0';
async function on(agent, work, more = '') {
  const back = await s.browser.onEveryPage(`Object.defineProperty(navigator, 'userAgent', { get: () => ${JSON.stringify(agent)} }); ${more}`);
  try {
    await s.browser.open(`${web}#settings`);
    await work();
  } finally { await back(); }
}
const install = () => s.said('#install');
const offer = (choice) => s.browser.run(`(async () => {
  const e = new Event('beforeinstallprompt', { cancelable: true });
  e.prompt = () => { window.asked = (window.asked ?? 0) + 1; return Promise.resolve({ outcome: '${choice}' }); };
  dispatchEvent(e);
  await new Promise((r) => setTimeout(r, 20));
  return e.defaultPrevented;
})()`);
const OFFER = 'Install the app The app gets its own icon and opens without the address bar. It uses the same save as this browser. Install';
const ANDROID = `Install the app If you have already installed the app, open it from your apps. Otherwise open ${ADDRESS} in Chrome. Tap the three dots, then Install and create shortcut, then Install. In some versions the entry is called Install app or Add to Home screen. Some other browsers may only add an icon that opens the browser. Every browser has a save of its own. To take yours to Chrome, use Export Save here and Import Save there.`;

test('without an offer of the browser the settings say how to install the app on each device', async () => {
  await on(PHONE, async () => assert.equal(await install(), ANDROID));
  await on(APPLE, async () => assert.equal(await install(), 'Install the app In Safari, choose Share, then Add to Home Screen. On newer iPhones and iPads Share is behind the three dots. The app on the Home Screen starts empty and has a save of its own. To take yours along, use Export Save here and Import Save there.'));
  await on(COMPUTER, async () => assert.equal(await install(), `Install the app If you have already installed the app, open it from your apps. Otherwise open ${ADDRESS} in Chrome or Edge and come back to this page. If you are there already, look for Install in the menu of the browser.`));
  assert.deepEqual(faults(s.browser), []);
});

test('the app opened from a folder, and the installed one, say nothing about installing', async () => {
  await s.browser.open(`${page}#settings`);
  assert.equal(await s.browser.run('document.getElementById("install").getClientRects().length'), 0);
  await on(PHONE, async () => assert.equal(await s.browser.run('document.getElementById("install").getClientRects().length'), 0),
    'const real = matchMedia; window.matchMedia = (q) => (q.includes("standalone") ? { matches: true, addEventListener() {} } : real.call(window, q));');
});

test('a button Install comes when the browser offers it, opens its window once, and says when it is done', async () => {
  await on(PHONE, async () => {
    // The browser goes on with what it shows by itself.
    assert.equal(await offer('dismissed'), false);
    assert.equal(await install(), OFFER);
    // It is still there on the way back to the page.
    await s.go('credits');
    await s.go('settings');
    assert.equal(await install(), OFFER);
    await s.browser.run('document.querySelector("#install button").focus(); 0');
    await s.press('#install button');
    assert.deepEqual([await install(), await s.browser.run('[window.asked, document.activeElement.innerText]')], [ANDROID, [1, 'Install the app']]);
    // It can offer it again.
    await offer('accepted');
    await s.press('#install button');
    await s.browser.run('dispatchEvent(new Event("appinstalled")); 0');
    assert.equal(await install(), 'Install the app Installed. You find Paradise Companion among your apps.');
    assert.equal(await s.browser.run('window.asked'), 2);
  });
  assert.deepEqual(faults(s.browser), []);
});
