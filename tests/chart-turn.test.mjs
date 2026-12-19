// How the growth chart behaves when it is swiped and when the device is turned, in a hidden browser.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;
const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

const settle = () => browser.run('new Promise((r) => requestAnimationFrame(() => setTimeout(r, 80)))');

// A tab without memory, as somebody has who opens a link.
const forget = () => browser.onEveryPage('try { sessionStorage.clear(); } catch { /* a blank page has none */ }');
const here = () => browser.run('location.hash');
// Which field of All is in view: the one that fills most of the window below the bar.
const inView = () => browser.run(`(() => {
  const bar = document.querySelector('.top').getBoundingClientRect().bottom;
  const seen = [...document.querySelectorAll('.plant')].map((p) => { const r = p.getBoundingClientRect(); return Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, bar)); });
  return seen.indexOf(Math.max(...seen));
})()`);

// What has to stand at one height in charts next to each other.
const levels = () => browser.run(`(() => {
  const top = (e) => Math.round(e.getBoundingClientRect().top);
  return [...document.querySelectorAll('.plant')].map((p) => [...p.querySelectorAll('h2, .chart, .early, .young, .head, .group .adult, .foods, .foods h3, .meals')].map(top).concat([...p.querySelectorAll('.meals')].map((m) => Math.round(m.offsetHeight))).join());
})()`);

const swipeTo = async (i) => {
  await browser.run(`document.querySelector('.charts').scrollTo(document.querySelectorAll('.plant')[${i}].offsetLeft - 16, 0)`);
  await settle();
};
const allWhole = () => browser.run('[...document.querySelectorAll(".plant")].every((p) => { const r = p.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })');

test('on a phone All puts the charts side by side, and swiping goes from one to the next', async () => {
  await browser.stillness(true);
  for (const width of [390, 820]) {
    await browser.size(width, 844);
    const remembers = await forget();
    await browser.open(`${page}#neon-planets/chart/all`);
    await remembers();
    const r = await browser.run(`(() => {
      const box = document.querySelector('.charts');
      const boxes = [...document.querySelectorAll('.plant')].map((p) => p.getBoundingClientRect());
      return { level: new Set(boxes.map((b) => b.top)).size, beside: boxes[1].left >= boxes[0].right, peeks: boxes[1].left < innerWidth - 8, whole: boxes[0].left >= 0 && boxes[0].right <= innerWidth,
        wide: document.documentElement.scrollWidth <= innerWidth, keys: [...document.querySelectorAll('.key')].filter((k) => k.offsetHeight).length, snap: getComputedStyle(box).scrollSnapType, stop: box.tabIndex, name: document.getElementById(box.getAttribute('aria-labelledby'))?.innerText };
    })()`);
    assert.deepEqual(r, { level: 1, beside: true, peeks: true, whole: true, wide: true, keys: 3, snap: 'x mandatory', stop: 0, name: 'All' }, `${width}`);
    assert.equal(new Set(await levels()).size, 1, `${width}: rows at different heights`);
    for (const i of [1, 2, 0]) {
      await browser.run(`document.querySelector('.charts').scrollTo(document.querySelectorAll('.plant')[${i}].offsetLeft - 30, 0)`);
      await settle();
      assert.equal(await inView(), i);
      assert.ok(await browser.run(`(() => { const b = document.querySelectorAll('.plant')[${i}].getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth; })()`), `${width}, field ${i} is cut`);
    }
    // A life from the second field leads back to the second field.
    await browser.run('document.querySelector(".charts").scrollTo(document.querySelectorAll(".plant")[1].offsetLeft, 0)');
    await settle();
    await browser.run('document.querySelectorAll(".plant")[1].querySelectorAll(".adult")[2].click()');
    await settle();
    await browser.click('Back to the chart');
    await settle();
    assert.deepEqual([await here(), await inView()], ['#neon-planets/chart/all', 1]);
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('turning the device changes All and comes back to the field that was in view', async () => {
  await browser.stillness(true);
  for (const field of [1, 2, 0]) {
    await browser.size(820, 1180);
    const remembers = await forget();
    await browser.open(`${page}#jade-forest/chart/all`);
    await remembers();
    await swipeTo(field);
    for (let i = 0; i < 2; i += 1) {
      await browser.size(1180, 820);
      await settle();
      await settle();
      assert.ok(await allWhole());
      assert.equal(new Set(await levels()).size, 1, 'rows at different heights after a turn');
      await browser.size(820, 1180);
      await settle();
      await settle();
      assert.equal(await inView(), field, `field ${field}`);
      assert.equal(new Set(await levels()).size, 1, 'rows at different heights after a turn');
    }
  }
  // Names that take two lines only where it is narrow, also in a wide font.
  for (const font of ['', 'Verdana, "DejaVu Sans"']) {
    await browser.size(844, 390);
    await browser.open(`${page}#neon-planets/chart/all`);
    await browser.run(`document.body.style.fontFamily = ${JSON.stringify(font)}`);
    await browser.size(320, 568);
    await settle();
    assert.equal(new Set(await levels()).size, 1, `rows at different heights at 320 ${font}`);
  }
  await browser.size(820, 1180);
  // One field changes between the two forms of the chart.
  await browser.open(`${page}#jade-forest/chart/land-field`);
  const across = () => browser.run('document.querySelector(".diet").offsetHeight > 0');
  assert.equal(await across(), false);
  await browser.size(1180, 820);
  await settle();
  assert.equal(await across(), true);
  await browser.stillness(false);
  await browser.size(1200);
});

test('turning the device while a life is open, then going back, shows the character you came from', async () => {
  await browser.stillness(true);
  const there = (id) => browser.run(`(() => { const r = document.querySelector('a.adult[href$="/${id}"]').getBoundingClientRect(); return r.top >= document.querySelector('.top').offsetHeight && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth; })()`);
  for (const [chart, field, from, to] of [['all', 2, [820, 1180], [1180, 820]], ['all', 2, [1180, 820], [820, 1180]], ['water-field', 0, [820, 1180], [1180, 820]],
    ['water-field', 0, [390, 844], [844, 390]], ['all', 2, [390, 844], [844, 390]], ['all', 2, [1366, 1024], [1024, 1366]]]) {
    await browser.size(...from);
    const remembers = await forget();
    await browser.open(`${page}#pink-land/chart/${chart}`);
    await remembers();
    await browser.run(`document.querySelectorAll('.plant')[${field}].scrollIntoView()`);
    await settle();
    await browser.run('document.querySelector(\'a.adult[href$="/ankotchi"]\').click()');
    await settle();
    await browser.size(...to);
    await settle();
    await browser.click('Back to the chart');
    await settle();
    if (to[0] < 1000) assert.equal(await inView(), field, `${chart} from ${from} to ${to}`);
    assert.ok(await there('ankotchi'), `${chart} from ${from} to ${to}: the character is not in view`);
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('a phone that is turned shows the same field whole, also when the browser does not snap by itself', async () => {
  await browser.stillness(true);
  await browser.size(390, 844);
  const remembers = await forget();
  await browser.open(`${page}#jade-forest/chart/all`);
  await remembers();
  await browser.run('document.querySelector(".charts").style.scrollSnapType = "none"; document.querySelector(".charts").scrollLeft = document.querySelectorAll(".plant")[1].offsetLeft - 16');
  await settle();
  for (const [width, height] of [[844, 390], [390, 844]]) {
    await browser.size(width, height);
    await settle();
    const { left, right } = await browser.run('(({ left, right }) => ({ left, right: innerWidth - right }))(document.querySelectorAll(".plant")[1].getBoundingClientRect())');
    assert.ok(left >= 0 && left < 30 && right >= 0, `${width}: ${left} ${right}`);
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('back on All where all three fit, a turn shows the field of the character you came from', async () => {
  await browser.stillness(true);
  await browser.size(1180, 820);
  const remembers = await forget();
  await browser.open(`${page}#pink-land/chart/all`);
  await remembers();
  await browser.click('Ankotchi');
  await browser.click('Back to the chart');
  await settle();
  await browser.size(820, 1180);
  await settle();
  await settle();
  assert.equal(await inView(), 2);
  await browser.stillness(false);
  await browser.size(1200);
});

test('turning the device on another page, or loading All again after it, keeps the field of All', async () => {
  await browser.stillness(true);
  for (const [from, to] of [[[820, 1180], [1180, 820]], [[390, 844], [844, 390]]]) {
    for (const leave of ['Back to Pink Land', 'Sky', null]) {
      await browser.size(...from);
      const remembers = await forget();
      await browser.open(`${page}#pink-land/chart/all`);
      await remembers();
      await swipeTo(2);
      if (leave) {
        await browser.click(leave);
        await browser.size(...to);
        await settle();
        await browser.run('new Promise((r) => { addEventListener("hashchange", () => setTimeout(r, 50), { once: true }); history.back(); })');
      } else {
        // Put aside, turned and loaded again.
        await browser.run('document.dispatchEvent(new Event("visibilitychange")); addEventListener("pagehide", (e) => e.stopImmediatePropagation(), true)');
        const saved = await browser.run('sessionStorage.places');
        const again = await browser.onEveryPage(`try { sessionStorage.places = ${JSON.stringify(saved)}; } catch { /* a blank page has none */ }`);
        await browser.size(...to);
        await browser.reload();
        await again();
      }
      await settle();
      const where = `${from} to ${to}, ${leave}`;
      if (to[0] >= 1000) {
        assert.ok(await allWhole(), where);
        await browser.size(...from);
        await settle();
        await settle();
      }
      assert.equal(await inView(), 2, where);
      assert.ok(await browser.run('(() => { const r = document.querySelectorAll(".plant h2")[2].getBoundingClientRect(); return r.top >= document.querySelector(".top").offsetHeight && r.bottom <= innerHeight; })()'), `${where}: its headline is not in view`);
    }
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('a bar of the browser that slides away does not move a swipe', async () => {
  await browser.size(390, 844);
  const remembers = await forget();
  await browser.open(`${page}#jade-forest/chart/all`);
  await remembers();
  await browser.run('document.querySelector(".charts").style.scrollSnapType = "none"; document.querySelector(".charts").scrollLeft = 130');
  await settle();
  await browser.size(390, 760);
  await settle();
  assert.equal(await browser.run('document.querySelector(".charts").scrollLeft'), 130);
  await browser.size(1200);
});

test('a swipe counts while the page is zoomed with two fingers, and a scroll that comes before a turn does not', async () => {
  const kept = () => browser.run('document.dispatchEvent(new Event("visibilitychange")); JSON.parse(sessionStorage.places)["pink-land/chart/all field"]');
  await browser.stillness(true);
  await browser.size(390, 844);
  const remembers = await forget();
  await browser.open(`${page}#pink-land/chart/all`);
  await remembers();
  // Safari makes the window smaller under a zoom, and the page stays as wide as it was.
  await browser.run('Object.defineProperty(window, "innerWidth", { configurable: true, get: () => 195 }); 0');
  await swipeTo(2);
  assert.equal(await kept(), 2);
  // The page already has its new width, and nobody has said so yet.
  await browser.run('Object.defineProperty(document.documentElement, "clientWidth", { configurable: true, get: () => 829 }); 0');
  await swipeTo(0);
  assert.equal(await kept(), 2);
  await browser.stillness(false);
  await browser.size(1200);
});

test('a button on top opens its chart from the start, also after the window changed its width', async () => {
  await browser.size(1200);
  const remembers = await forget();
  await browser.open(`${page}#pink-land/chart/all`);
  await remembers();
  await browser.run('scrollTo(0, 1500)');
  await browser.click('Sky');
  await browser.size(1400);
  await settle();
  await browser.click('All');
  assert.equal(await browser.run('scrollY'), 0);
  await browser.size(1200);
});
