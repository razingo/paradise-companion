// How the bar and the sizes behave from the narrowest phone to a computer, in a hidden browser.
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

// What a device without our letters shows, in a font about as wide as they get. It has to reach the headlines and buttons too.
const wide = (font) => browser.run(`(() => { const s = new CSSStyleSheet(); s.replaceSync(${JSON.stringify(font ? `* { font-family: ${font} !important; }` : '')}); document.adoptedStyleSheets = [s]; arrangeBar(); arrangeCharts(); })()`);

const SIZES = [[320, 568], [390, 844], [844, 390], [820, 1180]];
const PLACES = ['', '#field/land-field', '#field/new-tamagotchi-planet', '#field/ice-field/hobohorntchi', '#field/ice-field/chart', '#pink-land', '#neon-planets', '#pink-land/mametchi', '#neon-planets/mimimimitchi', '#orange-tropics/namakemotchi', '#pink-land/chart/land-field', '#neon-planets/chart/all'];

test('nothing is cut off on a phone, and the steps stand below each other there', async () => {
  const tops = () => browser.run('[...document.querySelectorAll(".step")].map((s) => Math.round(s.getBoundingClientRect().top))');
  await browser.size(1200);
  await browser.open(`${page}#pink-land/mametchi`);
  assert.equal(new Set(await tops()).size, 1);
  await browser.size(360);
  assert.equal(new Set(await tops()).size, 4);
  for (const address of ['', '#pink-land', '#neon-planets/mimimimitchi']) {
    await browser.open(page + address);
    assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), address);
  }
  for (const width of [320, 360, 619, 620, 900, 1000, 1099, 1100, 1200]) {
    await browser.size(width);
    const out = await browser.run(`(() => {
      const out = new Set();
      for (const v of TAMA.versions) {
        for (const a of v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)).concat(v.special.adult)) {
          show(v.id + '/' + a.id);
          for (const step of document.querySelectorAll('.step')) if (step.scrollWidth > step.clientWidth) out.add(step.querySelector('h3').innerText);
        }
      }
      return [...out];
    })()`);
    assert.deepEqual(out, [], `names run out of their card at ${width}`);
  }
  await browser.size(1200);
});

test('at every size the page fits, also with a wide font, and every button is big enough', async () => {
  for (const [width, height] of SIZES) {
    await browser.size(width, height);
    for (const address of PLACES) {
      await browser.open(page + address);
      const where = `${width}x${height} ${address}`;
      assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${where} is too wide`);
      // The buttons of the bar are a third smaller on a phone.
      const small = await browser.run(`[...document.querySelectorAll('button, .button, .version, .land, a.card')].filter((e) => e.offsetHeight && Math.min(e.offsetHeight, e.offsetWidth) < (innerWidth < 700 && e.closest('.top') ? 30 : 44)).map((e) => e.innerText)`);
      assert.deepEqual(small, [], where);
      for (const font of ['', 'Verdana, "DejaVu Sans"']) {
        await wide(font);
        assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${where} is too wide in ${font || 'its own font'}`);
        const cut = await browser.run(`[...document.querySelectorAll('.button, .needs span, .needs b, h1, h2')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map((e) => e.innerText)`);
        assert.deepEqual(cut, [], `words run out of their box at ${where} ${font}`);
      }
    }
  }
  await browser.size(1200);
});

test('no words are there for a screen reader alone, apart from those that are meant to be', async () => {
  for (const [width, height] of [...SIZES, [1200, 900]]) {
    await browser.size(width, height);
    for (const address of PLACES) {
      await browser.open(page + address);
      // The words of the house, the arrow, the lightbulb and the icons, and what a button has put away.
      const lost = await browser.run(`[...document.querySelectorAll('main *')].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && !e.closest('.long, .lamp, .aloud, .diet, .together, .key, .stages, .door:not(.chosen), .switch, [hidden]')
        && (() => { const range = document.createRange(); range.selectNodeContents(e); const words = range.getBoundingClientRect(); const box = e.getBoundingClientRect(); return getComputedStyle(e).overflowX === 'hidden' && box.width < words.width - 1 || box.width < 2; })()).map((e) => e.className + ' ' + e.textContent.trim().slice(0, 40))`);
      assert.deepEqual([...new Set(lost)], [], `${width} ${address}`);
    }
  }
  // The same for the foods on the lines of a chart, which only a computer shows.
  await browser.open(`${page}#pink-land/chart/land-field`);
  assert.ok(await browser.run('[...document.querySelectorAll(".diet li.words, .meals li.words")].every((e) => e.offsetWidth > 100) && document.querySelectorAll("li.words").length === 2'));
});

test('the bar stays on top, and its buttons jump to the steps of a life', async () => {
  for (const [width, height] of SIZES) {
    await browser.size(width, height);
    // The smooth way once, the other sizes with less motion, where a jump is over at once.
    await browser.stillness(width !== 390);
    for (const [address, names] of [['#pink-land/mametchi', ['Baby', 'Kid', 'Young', 'Adult']]]) {
      await browser.open(page + address);
      for (const [i, name] of names.entries()) {
        const where = `${width}x${height} ${name}`;
        const r = await browser.run(`(async () => {
          document.querySelectorAll('[data-jump]')[${i}].click();
          let last = -1;
          while (last !== scrollY) { last = scrollY; await new Promise((r) => setTimeout(r, ${width === 390 ? 120 : 20})); }
          const bar = document.querySelector('.top').getBoundingClientRect();
          const part = document.activeElement.getBoundingClientRect();
          return { name: document.activeElement.innerText, barTop: bar.top, gap: part.top - bar.bottom, seen: part.bottom <= innerHeight, high: bar.height / innerHeight };
        })()`);
        assert.ok(r.name.startsWith(name), `${where}: ${r.name}`);
        assert.equal(r.barTop, 0, where);
        assert.ok(r.gap >= 0 && r.seen, `${where} is hidden: ${JSON.stringify(r)}`);
        assert.ok(r.high < 0.25, `the bar takes too much at ${where}`);
      }
    }
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('the buttons to the steps of a life are there only where the four cards do not stand next to each other', async () => {
  for (const [width, there] of [[390, true], [820, true], [1099, true], [1100, false], [1200, false]]) {
    await browser.size(width);
    for (const address of ['#pink-land/mametchi', '#field/land-field/mametchi']) {
      await browser.open(page + address);
      assert.equal(await browser.run('[...document.querySelectorAll("[data-jump]")].filter((b) => b.offsetHeight).length'), there ? 4 : 0, `${width} ${address}`);
    }
  }
});

test('on the welcome page nothing covers the words of the header or much of a kid, at any width', async () => {
  await browser.stillness(true);
  for (const width of [320, 360, 390, 430, 600, 699, 700, 744, 768, 820, 850, 900, 1024, 1200, 1600]) {
    await browser.size(width, 900);
    await browser.open(page);
    await browser.run('document.querySelector("[data-way=place]").click()');
    const r = await browser.run(`(() => {
      const box = (e) => e.getBoundingClientRect();
      const meet = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      const lines = [...document.querySelectorAll('.hello h1, .hello p')].flatMap((e) => { const range = document.createRange(); range.selectNodeContents(e); return [...range.getClientRects()]; });
      const things = [...document.querySelectorAll('.crowd .face, .lamp')].filter((e) => box(e).width).map(box);
      const hidden = [...document.querySelectorAll('.land')].map((l) => [l.innerText, meet(box(l.querySelector('.face')), box(l.querySelector('b'))) / (box(l.querySelector('.face')).width * box(l.querySelector('.face')).height)]);
      return { covered: lines.some((l) => things.some((t) => meet(l, t) > 4)), hidden: hidden.filter(([, part]) => part > 0.16).map(([name]) => name) };
    })()`);
    assert.deepEqual(r, { covered: false, hidden: [] }, `${width}`);
  }
  await browser.run('document.querySelector("[data-way=device]").click()');
  await browser.stillness(false);
  await browser.size(1200);
});

test('every page but the welcome page leads home, and the way back says where it goes', async () => {
  await browser.size(1200);
  for (const [address, back] of [['#pink-land', null], ['#pink-land/list/sky-field', null], ['#pink-land/chart/all', null], ['#field/sky-field', null], ['#pink-land/mametchi', 'Back to Pink Land'],
    ['#field/sky-field/eagletchi', 'Back to Sky Field'], ['#field/sky-field/chart', 'Back to Sky Field'], ['#pink-land/nobody', 'Back to Pink Land'], ['#pink-land/chart/ice-field', 'Back to Pink Land'], ['#field/sky-field/nobody', 'Back to Sky Field']]) {
    for (const width of [1200, 390]) {
      await browser.size(width);
      await browser.open(page + address);
      const r = await browser.run(`(() => { const [h, b] = ['.home', '.back'].map((s) => document.querySelector('.top ' + s)); return { home: [h.innerText.trim(), h.getAttribute('href')], back: b && b.innerText.trim(), first: document.querySelector('.top .button') === h, wide: h.offsetWidth > 60 }; })()`);
      assert.deepEqual(r, { home: ['Home', '#'], back, first: true, wide: width === 1200 }, `${width} ${address}`);
    }
  }
  await browser.size(1200);
  await browser.open(page);
  assert.equal(await browser.run('document.querySelectorAll(".home").length'), 0);
});

test('on a phone a button of the bar also answers to a finger beside it', async () => {
  for (const [width, address] of [[320, '#neon-planets'], [390, '#pink-land/mametchi']]) {
    await browser.size(width, 700);
    await browser.open(page + address);
    const missed = await browser.run(`[...document.querySelectorAll('.top .button')].filter((b) => {
      const r = b.getBoundingClientRect();
      return [[r.left + r.width / 2, r.top - 3], [r.left + r.width / 2, r.bottom + 3], [r.left - 4, r.top + r.height / 2]].some(([x, y]) => document.elementFromPoint(x, y)?.closest('.button') !== b);
    }).map((b) => b.innerText)`);
    assert.deepEqual(missed, [], `${width}`);
  }
  await browser.size(1200);
});

test('the Tab key goes through the bar in the order the eye does, with a ring that can be seen', async () => {
  // The lightbulb opens to the left, over its neighbour, so the right edges count. With less motion it is open at once when the keyboard reaches it, on every computer.
  await browser.stillness(true);
  for (const [width, height] of [...SIZES, [1200, 900]]) {
    await browser.size(width, height);
    for (const address of ['#neon-planets', '#pink-land/mametchi', '#neon-planets/chart/tamagotchi-planet']) {
      await browser.open(page + address);
      const count = await browser.run(`(() => {
        const probe = document.querySelector('.top').appendChild(document.createElement('p'));
        probe.style.color = 'var(--on)';
        window.on = getComputedStyle(probe).color;
        probe.remove();
        return [...document.querySelectorAll('.top .button')].filter((b) => b.offsetHeight).length;
      })()`);
      const way = [];
      for (let i = 0; i < count; i += 1) {
        await browser.tab();
        way.push(await browser.run(`(() => { const e = document.activeElement; const r = e.getBoundingClientRect(); return { words: e.innerText, row: Math.round(r.top + r.height / 2), right: r.right, inBar: !!e.closest('.top'), ring: getComputedStyle(e).outlineColor === window.on && getComputedStyle(e).outlineStyle === 'solid' }; })()`));
      }
      const where = `${width} ${address} ${JSON.stringify(way)}`;
      assert.ok(way.every((e) => e.inBar && e.ring), where);
      assert.deepEqual(way, [...way].sort((a, b) => (Math.abs(a.row - b.row) > 10 ? a.row - b.row : a.right - b.right)), where);
    }
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('turning the device puts the bar in order again and keeps the keyboard where it is', async () => {
  const bar = () => browser.run(`({ order: [...document.querySelector('.top').children].map((e) => e.className || e.tagName), focus: document.activeElement.innerText.trim() })`);
  const turn = async (width, height) => {
    await browser.size(width, height);
    await browser.run('new Promise((r) => requestAnimationFrame(() => setTimeout(r, 50)))');
  };
  await turn(844, 390);
  await browser.open(`${page}#pink-land`);
  for (const words of ['Follow device', 'Sky']) {
    await browser.run(`[...document.querySelectorAll('.top .button')].find((b) => b.innerText.trim() === '${words}').focus()`);
    await turn(390, 844);
    assert.deepEqual(await bar(), { order: ['button home', 'H1', 'lamp', 'jumps'], focus: words });
    await turn(844, 390);
    assert.deepEqual(await bar(), { order: ['button home', 'H1', 'jumps', 'lamp'], focus: words });
  }
  await turn(844, 390);
  await browser.open(`${page}#pink-land/chart/land-field`);
  await browser.run("[...document.querySelectorAll('.top .button')].find((b) => b.innerText === 'Sky').focus()");
  await turn(390, 844);
  assert.deepEqual(await bar(), { order: ['button home', 'H1', 'lamp', 'jumps'], focus: 'Sky' });
  await browser.size(1200);
});

test('from 700 wide the bar is one row, also with the longest titles', async () => {
  for (const width of [700, 768, 844, 1200]) {
    await browser.size(width, 390);
    for (const address of ['#orange-tropics/tropical-potsunentchi', '#white-glacier/namakemotchi', '#neon-planets/mimimimitchi', '#neon-planets', '#neon-planets/chart/all', '#orange-tropics/chart/ice-field']) {
      await browser.open(page + address);
      const rows = await browser.run(`[...document.querySelectorAll('.top > *')].filter((e) => e.offsetHeight).map((e) => { const r = e.getBoundingClientRect(); return Math.round(r.top + r.height / 2); })`);
      assert.ok(Math.max(...rows) - Math.min(...rows) <= 2, `${width} ${address} ${rows}`);
      assert.ok(await browser.run('document.querySelector(".top").offsetHeight < 390 / 4'), `${width} ${address}`);
      assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${width} ${address}`);
    }
  }
  await browser.size(1200);
});
