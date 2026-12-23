// Whether every growth chart fits every width, in a hidden browser. It takes the longest of all tests, so it has a file of its own.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

const PLACES = {
  'pink-land': ['land-field', 'water-field', 'sky-field'],
  'blue-water': ['water-field', 'sky-field', 'land-field'],
  'purple-sky': ['sky-field', 'land-field', 'water-field'],
  'jade-forest': ['forest-field', 'land-field', 'water-field'],
  'orange-tropics': ['tropical-field', 'ice-field', 'forest-field'],
  'white-glacier': ['ice-field', 'tropical-field', 'forest-field'],
  'neon-planets': ['cosmic-planet', 'new-tamagotchi-planet', 'tamagotchi-planet'],
};
const CHARTS = Object.entries(PLACES).flatMap(([v, places]) => places.map((p) => `${v}/chart/${p}`));
const ALL = Object.keys(PLACES).map((v) => `${v}/chart/all`);

test('every chart fits from 320 wide up, also in a wide font, and every name stays in its column', async () => {
  await browser.open(`${page}#pink-land/chart/all`);
  for (const [width, height] of [[320, 568], [360, 740], [390, 844], [700, 900], [844, 390], [999, 800], [1000, 800], [1024, 768], [1200, 900]]) {
    await browser.size(width, height);
    const bad = await browser.run(`(async () => {
      const bad = [];
      for (const font of ['', 'Verdana, "DejaVu Sans"']) {
        { const s = new CSSStyleSheet(); s.replaceSync(font ? '* { font-family: ' + font + ' !important; }' : ''); document.adoptedStyleSheets = [s]; }
        for (const address of ${JSON.stringify([...CHARTS, ...ALL])}) {
          show(address);
          const say = (what) => bad.push([address, font, what].join(' '));
          if (document.documentElement.scrollWidth > innerWidth) say('is too wide');
          const bar = document.querySelector('.top');
          if (${height} < 600 && bar.offsetHeight > innerHeight * 0.29) say('has a bar of ' + bar.offsetHeight);
          const rows = [...bar.children].map((e) => { const r = e.getBoundingClientRect(); return (r.top + r.bottom) / 2; });
          if (innerWidth >= 700 && Math.max(...rows) - Math.min(...rows) > 2) say('has more than one row in the bar');
          for (const b of bar.querySelectorAll('.button')) {
            if (b.scrollWidth > b.clientWidth + 1 || b.getBoundingClientRect().right > innerWidth) say('cuts the button ' + b.innerText);
            if (b.offsetHeight < (innerWidth < 700 ? 30 : 44)) say('has a low button ' + b.innerText);
          }
          for (const name of document.querySelectorAll('.adult .name, .young .name, .early .name, .diet .name')) {
            if (!name.offsetWidth) continue;
            const cell = name.parentElement.getBoundingClientRect();
            const words = document.createRange();
            words.selectNodeContents(name);
            const r = words.getBoundingClientRect();
            if (r.left < cell.left - 1 || r.right > cell.right + 1) say(name.textContent + ' leaves its column');
            // A word goes on in the next line only when it does not fit whole, and then before tchi if that is enough.
            const room = cell.width - 0.5 - (cell.width - name.offsetWidth < 1 ? parseFloat(getComputedStyle(name).paddingLeft) * 2 : 0);
            const all = name.textContent;
            const widthOf = (text) => {
              const probe = Object.assign(document.createElement('span'), { textContent: text });
              probe.style.cssText = 'position:absolute;white-space:nowrap';
              name.append(probe);
              const { width } = probe.getBoundingClientRect();
              probe.remove();
              return width;
            };
            const places = [];
            const walk = document.createTreeWalker(name, 4);
            for (let n = walk.nextNode(); n; n = walk.nextNode()) for (let i = 0; i < n.length; i += 1) { words.setStart(n, i); words.setEnd(n, i + 1); places.push(words.getClientRects()[0]?.top); }
            const last = all.split(' ').pop();
            const from = all.length - last.length;
            const line = (i) => Math.round(places[i]);
            const whole = widthOf(last) <= room;
            const head = last.replace(/tchi$/, '');
            if (whole ? line(from) !== line(all.length - 1) : widthOf(head) <= room && line(from) !== line(from + head.length - 1)) say(all + ' breaks at a wrong place');
          }
          for (const box of document.querySelectorAll('.takes, .aside p, .head, .short, .how, .meals li div, .type, .key li span, .diet li')) {
            const b = box.getBoundingClientRect();
            const words = document.createRange();
            words.selectNodeContents(box);
            const r = words.getBoundingClientRect();
            if (b.width && (r.left < b.left - 1 || r.right > b.right + 1)) say(box.textContent.trim().slice(0, 30) + ' leaves its box (' + box.className + ')');
          }
          for (const a of document.querySelectorAll('.adult')) if (a.offsetHeight < 44) say('has a low link');
          const box = document.querySelector('.chart').getBoundingClientRect();
          for (const e of document.querySelectorAll('.plant:first-child .chart *')) {
            const r = e.getBoundingClientRect();
            if (r.width > 1 && !e.closest('svg, .backdrop') && (r.left < box.left - 1 || r.right > box.right + 1)) say((e.className || e.tagName) + ' leaves the chart');
          }
          for (const e of document.querySelectorAll('.plant *, .key *')) if ([...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12) say(e.className + ' has small words');
        }
      }
      document.adoptedStyleSheets = [];
      return [...new Set(bad)];
    })()`);
    assert.deepEqual(bad.slice(0, 12), [], `${width}x${height}, ${bad.length} in all`);
  }
  await browser.size(1200);
});
