// Swiping with a finger, and pictures that arrive late.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import { faults, openSaves, page, root } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });

const run = (what) => s.browser.run(what);
const touch = (type, x, y) => s.browser.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] });
const here = () => run('location.hash');
const until = (check) => run(`new Promise((r) => { let n = 0; const look = () => (${check} ? r(true) : (n += 1) > 200 ? r(false) : setTimeout(look, 25)); look(); })`);
// Moves a finger in small steps. Rest lets it lie still before it lets go.
async function drag([x, y], [dx, dy], { rest = false, hold = false } = {}) {
  await touch('touchStart', x, y);
  for (let i = 1; i <= 8; i += 1) await touch('touchMove', x + (dx * i) / 8, y + (dy * i) / 8);
  if (rest) await run('new Promise((r) => setTimeout(r, 120))');
  if (hold) return;
  await touch('touchEnd');
  await done();
}
// Until the pages stand still again.
const done = () => run('new Promise((r) => { let n = 0; const look = () => (!swipe && !sliding && !document.querySelector(".comes") ? setTimeout(r, 40) : (n += 1) > 100 ? r() : setTimeout(look, 20)); look(); })');
// How many pages one sees and how many are on their way. On a touch screen the next ones lie there unseen.
const clean = () => run('[document.querySelectorAll(".panel:not(.beside)").length, document.querySelectorAll(".comes").length, document.documentElement.className.includes("sliding"), document.documentElement.scrollWidth > innerWidth]');
// What a phone says about itself.
async function onTouch(work) {
  await s.browser.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  try { await work(); } finally { await s.browser.send('Emulation.setTouchEmulationEnabled', { enabled: false }); }
}
const lies = (many) => until(`document.querySelectorAll(".panel.beside").length === ${many}`);
const tab = () => run('document.querySelector(".tab[aria-current]").innerText.trim()');

const through = async (ahead) => {
  await s.browser.size(390, 844);
  for (const view of ['list', 'chart']) {
    await s.browser.open(`${page}#pink-land/${view}/land-field`);
    if (ahead) assert.ok(await lies(1));
    // Past the first one it gives way and comes back.
    await drag([100, 300], [200, 0]);
    assert.equal(await here(), `#pink-land/${view}/land-field`);
    for (const to of ['water-field', 'sky-field', 'all']) {
      if (ahead) assert.ok(await lies(to === 'water-field' ? 1 : 2), to);
      await drag([300, 300], [-220, 4]);
      assert.equal(await here(), view === 'list' && to === 'all' ? '#pink-land' : `#pink-land/${view}/${to}`);
      assert.deepEqual(await clean(), [1, 0, false, false], to);
      assert.deepEqual(await run('[scrollY, document.querySelector(".panel").style.length]'), [0, 0]);
    }
    assert.equal(await tab(), 'All');
  }
  await s.browser.open(`${page}#pink-land`);
  await drag([300, 300], [-220, 0]);
  assert.equal(await here(), '#pink-land', 'All is the last one');
  await drag([100, 300], [220, 0]);
  assert.deepEqual([await here(), await tab()], ['#pink-land/list/sky-field', 'Sky']);
  // Every swipe is a step for the way back of the browser.
  await run('history.back(); new Promise((r) => setTimeout(r, 120))');
  assert.equal(await here(), '#pink-land');
  assert.deepEqual(faults(s.browser), []);
};
test('a swipe leads through the fields of a version and All, in the list and in the chart, and stops at the ends', () => through(false));
test('so it does on a phone, where the next fields lie ready', () => onTouch(() => through(true)));

test('what lies ready is not seen, reached or heard, makes the page no larger, and is what comes in', () => onTouch(async () => {
  await s.browser.size(390, 844);
  await s.browser.open(page);
  await s.empty();
  await s.browser.open(`${page}#pink-land/list/water-field`);
  const size = () => run('[document.documentElement.scrollWidth, document.documentElement.scrollHeight]');
  assert.ok(await lies(2));
  const there = await size();
  assert.deepEqual(await run('[...document.querySelectorAll(".panel.beside")].map((p) => { const c = getComputedStyle(p); return [c.opacity, c.pointerEvents, p.inert, p.getAttribute("aria-hidden"), p.querySelector(".field h2").innerText.split(" ")[0]].join(); }).sort()'), ['0,none,true,true,Land', '0,none,true,true,Sky']);
  await run('document.querySelectorAll(".panel.beside").forEach((p) => { p.style.display = "none"; }); 0');
  assert.deepEqual(await size(), there);
  await run('document.querySelectorAll(".panel.beside").forEach((p) => { p.style.display = ""; p.known = true; }); 0');
  // Marks and the filter reach it too.
  await run('setMarks([["raised/pink-land/eagletchi", true]])');
  await run('document.querySelector("[data-sift=raised]").click(); scrollTo(0, 0)');
  await drag([300, 300], [-240, 0]);
  assert.deepEqual([await here(), await run('document.querySelector(".panel:not(.beside)").known ?? false')], ['#pink-land/list/sky-field', true]);
  assert.deepEqual(await run('[...document.querySelectorAll(".panel:not(.beside) .card")].filter((c) => c.offsetHeight).map((c) => c.dataset.who)'), ['eagletchi']);
  assert.deepEqual(await run('(() => { const p = document.querySelector(".panel:not(.beside)"); return [p.inert, p.hasAttribute("aria-hidden"), p.style.length, p.className]; })()'), [false, false, 0, 'panel']);
  // A swipe that is taken back leaves it ready.
  await run('document.querySelector("[data-sift=all]").click(); scrollTo(0, 0)');
  assert.ok(await lies(2));
  await drag([300, 300], [-70, 0], { rest: true });
  assert.deepEqual([await here(), await run('document.querySelectorAll(".panel.beside").length'), await clean()], ['#pink-land/list/sky-field', 2, [1, 0, false, false]]);
  await s.empty();
}));

// How far the page goes below its footer, and whether it goes to the side.
const below = () => run('(() => { const end = Math.max(document.body.offsetHeight, document.documentElement.clientHeight); return [document.documentElement.scrollHeight - end, document.documentElement.scrollWidth - document.documentElement.clientWidth]; })()');

test('what lies ready follows the page: filtered, without the hint, and turned again and again', () => onTouch(async () => {
  await s.browser.size(412, 915);
  await s.browser.open(page);
  await s.empty();
  await run('localStorage.removeItem("paradise-marked"); 0');
  await s.browser.open(`${page}#pink-land/list/water-field`);
  assert.ok(await lies(2));
  // A page that gets short leaves no empty room below it.
  await run('document.querySelector("[data-sift=favourite]").click()');
  const ends = 'document.documentElement.scrollHeight <= Math.max(document.body.offsetHeight, document.documentElement.clientHeight)';
  assert.ok(await until(ends), JSON.stringify(await below()));
  // Nor does a window that gets lower, such as one above a keyboard.
  await s.browser.size(412, 1400);
  assert.ok(await until('document.querySelector(".panel.beside").getBoundingClientRect().bottom > 1300'), 'what lies ready does not follow the window');
  await s.browser.size(412, 700);
  assert.ok(await until(ends), JSON.stringify(await below()));
  await s.browser.size(412, 915);
  // Once it is long again, what comes fills the screen.
  const short = await run('document.querySelector(".panel.beside").offsetHeight');
  await run('document.querySelector("[data-sift=all]").click()');
  assert.ok(await until(`document.querySelector(".panel.beside").offsetHeight > ${short} && document.querySelector(".panel.beside").getBoundingClientRect().bottom >= innerHeight`), String(short));
  // In the chart the hint goes with the first mark, and the next page starts as high as this one.
  await s.browser.open(`${page}#pink-land/chart/water-field`);
  assert.ok(await lies(2));
  await run('setMarks([["favourite/meowtchi", true]])');
  const level = 'new Set([...document.querySelectorAll(".panel")].map((p) => Math.round(p.getBoundingClientRect().top))).size === 1';
  assert.ok(await until(level), 'one of the pages stands higher');
  // Turned before the pages are drawn.
  await s.browser.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  try {
    for (const [w, h] of [[915, 412], [412, 915], [915, 412], [412, 915]]) await s.browser.size(w, h);
    assert.ok(await lies(2));
    await run('new Promise((r) => setTimeout(r, 900))');
  } finally { await s.browser.send('Emulation.setCPUThrottlingRate', { rate: 1 }); }
  assert.deepEqual([await run('document.querySelectorAll(".panel").length'), await below()], [3, [0, 0]]);
  // One taken away by the phone and one ended by a second finger leave them ready.
  for (const how of ['cancel', 'second']) {
    await drag([300, 400], [-120, 0], { hold: true });
    if (how === 'cancel') await touch('touchCancel');
    else {
      await s.browser.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 180, y: 400, id: 0 }, { x: 250, y: 460, id: 1 }] });
      await touch('touchEnd');
    }
    await done();
    assert.deepEqual([await here(), await run('document.querySelectorAll(".panel").length'), await clean(), await run(level)], ['#pink-land/chart/water-field', 3, [1, 0, false, false], true], how);
  }
  await s.empty();
}));

test('a browser that cannot keep the keyboard off what lies ready does without it, and a swipe still works', () => onTouch(async () => {
  await s.browser.size(390, 844);
  const end = await s.browser.onEveryPage('delete HTMLElement.prototype.inert;');
  try {
    await s.browser.open(`${page}#pink-land/list/land-field`);
    await run('new Promise((r) => setTimeout(r, 500))');
    assert.equal(await run('document.querySelectorAll(".panel").length'), 1);
    await drag([300, 300], [-220, 0]);
    assert.deepEqual([await here(), await clean()], ['#pink-land/list/water-field', [1, 0, false, false]]);
  } finally { await end(); }
}));

test('a window that changes its width in the moment a page arrives keeps that page', () => onTouch(async () => {
  await s.browser.size(390, 844);
  await s.browser.open(`${page}#pink-land/list/land-field`);
  assert.ok(await lies(1));
  // Between the end of the slide and the new address.
  await run('{ const real = endSwipe; endSwipe = (arrives) => { real(arrives); if (arrives) { width = 1; keepWidth(); } }; } 0');
  await drag([300, 300], [-240, 0]);
  assert.deepEqual([await here(), await run('document.querySelector(".panel:not(.beside) .field h2").innerText.split(" ")[0]'), (await clean())[0]], ['#pink-land/list/water-field', 'Water', 1]);
}));

test('both pages move with the finger, the next one right beside this one and from its top', async () => {
  await s.browser.size(390, 844);
  await s.browser.open(`${page}#pink-land/list/land-field`);
  await run('scrollTo(0, 900)');
  await drag([300, 400], [-120, 0], { hold: true });
  const r = await run(`(() => { const [a, b] = [...document.querySelectorAll('.panel')].map((p) => p.getBoundingClientRect()); const bar = document.querySelector('.top').getBoundingClientRect();
    return { moved: Math.round(a.left - 16) + swipe.lead, waits: Math.abs(swipe.lead) >= 10, gap: Math.round(b.left - a.left) - document.documentElement.clientWidth, top: Math.round(b.top - bar.bottom), bar: Math.round(bar.top), scrolled: scrollY, heads: [...document.querySelectorAll('.panel')].map((p) => p.querySelector('.field h2').innerText.split(' ')[0]) }; })()`);
  // The first points only show that it is a swipe. The page starts from there and does not jump after the finger.
  assert.deepEqual(r, { moved: -120, waits: true, gap: 0, top: 0, bar: 0, scrolled: 900, heads: ['Land', 'Water'] });
  // Let go after a rest, less than a third of the way: it goes back.
  await run('new Promise((r) => setTimeout(r, 120))');
  await touch('touchEnd');
  await done();
  assert.deepEqual([await here(), await run('scrollY'), await clean()], ['#pink-land/list/land-field', 900, [1, 0, false, false]]);
  // The page that arrives stands where it stood under the finger.
  await drag([300, 400], [-250, 0], { hold: true });
  const before = await run('Math.round(document.querySelectorAll(".panel")[1].getBoundingClientRect().top)');
  await touch('touchEnd');
  await done();
  assert.deepEqual([await here(), await run('Math.round(document.querySelector(".panel").getBoundingClientRect().top)')], ['#pink-land/list/water-field', before]);
});

test('the bar, the two views, the numbers and the filter stay while a finger swipes, and are not drawn anew', async () => {
  await s.browser.size(390, 844);
  for (const [address, parts] of [['#neon-planets/list/cosmic-planet', ['.top', '.views', '.far', '.filter']], ['#neon-planets/chart/cosmic-planet', ['.top', '.views', '.hold-hint']]]) {
    await s.browser.open(page + address);
    const look = () => run(`${JSON.stringify(parts)}.map((q) => { const all = document.querySelectorAll(q); const b = all[0].getBoundingClientRect(); return [all.length, Math.round(b.left), Math.round(b.top), Math.round(b.height), all[0].known ?? null].join(); })`);
    await run(`for (const q of ${JSON.stringify(parts)}) document.querySelector(q).known = true; 0`);
    const before = await look();
    await drag([300, 500], [-150, 0], { hold: true });
    assert.deepEqual(await look(), before, address);
    assert.ok(await run('document.querySelector(".panel").getBoundingClientRect().left') < -80);
    await touch('touchMove', 60, 500);
    await touch('touchEnd');
    await done();
    assert.deepEqual([await look(), await tab(), await here()], [before, 'New Tamagotchi', address.replace('cosmic', 'new-tamagotchi')]);
    // The two views lead to the field that is there now.
    assert.deepEqual(await run('[...document.querySelectorAll(".views a")].map((a) => a.getAttribute("href"))'), ['#neon-planets/list/new-tamagotchi-planet', '#neon-planets/chart/new-tamagotchi-planet']);
  }
});

test('the characters hold still while the pages move, and go on after it', async () => {
  await s.browser.size(390, 844);
  await s.browser.open(`${page}#pink-land/list/land-field`);
  const moves = () => run('[...new Set([...document.querySelectorAll(".card .face")].map((f) => getComputedStyle(f).animationPlayState))].join()');
  assert.equal(await moves(), 'running');
  await drag([300, 400], [-120, 0], { hold: true });
  assert.equal(await moves(), 'paused');
  await touch('touchEnd');
  await done();
  assert.equal(await moves(), 'running');
});

test('a quick flick is enough, and a slow short one is not', async () => {
  await s.browser.size(390, 844);
  await s.browser.open(`${page}#pink-land/list/land-field`);
  await drag([300, 300], [-60, 0], { rest: true });
  assert.equal(await here(), '#pink-land/list/land-field');
  await touch('touchStart', 300, 300);
  await touch('touchMove', 280, 300);
  await touch('touchMove', 230, 300);
  // As fast as a finger is: the time between two reports is set by hand.
  await run('swipe.speed = -1.2; swipe.last[1] = performance.now(); 0');
  await touch('touchEnd');
  await done();
  assert.equal(await here(), '#pink-land/list/water-field');
});

test('a finger from the edge, up and down, or on the charts of All does not swipe', async () => {
  await s.browser.size(390, 844);
  await s.browser.open(`${page}#pink-land/list/water-field`);
  // The browser may have a way back of its own there, so the finger does not go on.
  for (const x of [10, 380]) {
    await touch('touchStart', x, 300);
    assert.equal(await run('Boolean(swipe)'), false, String(x));
    await touch('touchCancel');
  }
  await drag([200, 500], [-40, -200]);
  assert.equal(await here(), '#pink-land/list/water-field');
  await s.browser.open(`${page}#pink-land/chart/all`);
  const y = await run('Math.round(document.querySelector(".charts").getBoundingClientRect().top + 300)');
  await touch('touchStart', 100, y);
  assert.equal(await run('Boolean(swipe)'), false, 'the charts keep their own swipe');
  await touch('touchCancel');
  const above = await run('Math.round(document.querySelector(".views").getBoundingClientRect().top + 15)');
  await drag([100, above], [250, 0]);
  assert.equal(await here(), '#pink-land/chart/sky-field');
  assert.deepEqual(await clean(), [1, 0, false, false]);
});

test('on the welcome page of a phone a swipe switches between the two ways in', async () => {
  const way = () => run('[document.querySelector(".door.chosen").id, document.querySelector(".switch [aria-pressed=true]").innerText, [...document.querySelectorAll(".door")].filter((d) => d.offsetHeight).length]');
  await s.browser.size(390, 844);
  await s.browser.open(page);
  await run('document.querySelector("[data-way=device]").click()');
  const y = await run('Math.round(document.querySelector(".door.chosen").getBoundingClientRect().top + 200)');
  await drag([100, y], [250, 0]);
  assert.deepEqual(await way(), ['device', 'Your device', 1]);
  // The other way in comes along with the finger, right beside this one.
  await drag([300, y], [-150, 0], { hold: true });
  const both = await run('[...document.querySelectorAll(".door")].map((d) => { const b = d.getBoundingClientRect(); return [b.width > 300, Math.round(b.left), getComputedStyle(d).opacity]; })');
  assert.deepEqual([both[0][0], both[1][0], both[1][2], both[1][1] - both[0][1]], [true, true, '1', await run('document.documentElement.clientWidth')]);
  await touch('touchCancel');
  await done();
  assert.deepEqual(await way(), ['device', 'Your device', 1]);
  await drag([300, y], [-250, 0]);
  assert.deepEqual(await way(), ['place', 'Fields and planets', 1]);
  await s.browser.reload();
  assert.deepEqual(await way(), ['place', 'Fields and planets', 1]);
  await drag([100, y], [250, 0]);
  assert.deepEqual(await way(), ['device', 'Your device', 1]);
  assert.deepEqual(await run('[...document.querySelectorAll(".door")].map((d) => d.style.length)'), [0, 0]);
  // Where both stand next to each other there is nothing to swipe.
  await s.browser.size(1000, 844);
  await s.browser.open(page);
  await drag([400, y], [-300, 0]);
  assert.equal((await way())[2], 2);
  assert.deepEqual(faults(s.browser), []);
});

test('with less motion a swipe shows the next page at once', async () => {
  await s.browser.size(390, 844);
  await s.browser.stillness(true);
  try {
    await s.browser.open(`${page}#pink-land/list/land-field`);
    await drag([300, 300], [-200, 0], { hold: true });
    assert.deepEqual(await run('[document.querySelectorAll(".panel").length, document.querySelector(".panel").style.length]'), [1, 0]);
    await touch('touchEnd');
    await done();
    assert.deepEqual([await here(), await clean()], ['#pink-land/list/water-field', [1, 0, false, false]]);
  } finally { await s.browser.stillness(false); }
});

test('a second finger ends a swipe and leaves one page', async () => {
  await s.browser.size(390, 844);
  for (const address of ['#pink-land/list/land-field', '#pink-land/chart/water-field', '']) {
    await s.browser.open(page + address);
    const y = address ? 300 : await run('Math.round(document.querySelector(".door.chosen").getBoundingClientRect().top + 200)');
    const before = await run('[location.hash, document.documentElement.scrollHeight, document.querySelector(".door.chosen")?.id ?? ""].join()');
    await drag([250, y], [-120, 0], { hold: true });
    await s.browser.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 130, y, id: 0 }, { x: 250, y: y + 60, id: 1 }] });
    await touch('touchEnd');
    await done();
    assert.ok((await clean())[0] <= 1);
    assert.deepEqual([await run('[location.hash, document.documentElement.scrollHeight, document.querySelector(".door.chosen")?.id ?? ""].join()'), (await clean()).slice(1)], [before, [0, false, false]], address);
  }
});

test('the charts of All still move with a finger by themselves', async () => {
  await s.browser.size(390, 844);
  await s.browser.open(`${page}#pink-land/chart/all`);
  const y = await run('Math.round(document.querySelector(".charts").getBoundingClientRect().top + 300)');
  await touch('touchStart', 330, y);
  for (let x = 310; x > 60; x -= 25) { await touch('touchMove', x, y); await run('new Promise((r) => requestAnimationFrame(r))'); }
  assert.ok(await run('document.querySelector(".charts").scrollLeft') > 100);
  await touch('touchEnd');
  assert.equal(await here(), '#pink-land/chart/all');
});

test('a page made larger with two fingers still moves to the sides', async () => {
  await s.browser.size(390, 844);
  for (const address of ['#pink-land', '']) {
    await s.browser.open(page + address);
    const ways = () => run('getComputedStyle(document.querySelector(".panel, .door.chosen")).touchAction');
    assert.equal(await ways(), 'pan-y pinch-zoom');
    await s.browser.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
    // A finger moves the part one sees, also after the page was loaded again.
    for (const again of [false, true]) {
      if (again) await s.browser.reload();
      assert.ok(await until('getComputedStyle(document.querySelector(".panel, .door.chosen")).touchAction === "auto"'), `${address} ${again}`);
      const before = await run('visualViewport.offsetLeft');
      await touch('touchStart', 180, 200);
      for (let x = 170; x > 70; x -= 10) { await touch('touchMove', x, 200); await run('new Promise((r) => requestAnimationFrame(r))'); }
      await touch('touchEnd');
      assert.ok(await run('visualViewport.offsetLeft') > before + 20, `${address} ${again}`);
    }
    await s.browser.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
    assert.ok(await until('getComputedStyle(document.querySelector(".panel, .door.chosen")).touchAction !== "auto"'), address);
  }
});

test('a window that changes its width ends a swipe', async () => {
  await s.browser.size(1100, 800);
  await s.browser.open(`${page}#pink-land/chart/sky-field`);
  await drag([600, 300], [-60, 0], { hold: true });
  await s.browser.size(900, 800);
  await done();
  const rests = async () => assert.deepEqual([await clean(), await run('scrollY'), await here()], [[1, 0, false, false], 0, '#pink-land/chart/sky-field']);
  await rests();
  await touch('touchEnd');
  // Also while the page is still on its way back.
  await s.browser.size(1100, 800);
  await s.browser.open(`${page}#pink-land/chart/sky-field`);
  await drag([600, 300], [-100, 0], { hold: true, rest: true });
  await touch('touchEnd');
  assert.equal(await run('sliding'), true);
  await s.browser.size(900, 800);
  await done();
  await rests();
});

test('on a wide tablet a swipe between one chart and all three changes neither under the finger', async () => {
  const look = () => run('[...document.querySelectorAll(".panel")].map((p) => [p.querySelector(".plant").className, Math.round(p.getBoundingClientRect().width), Math.round(p.querySelector(".chart").getBoundingClientRect().height)].join(" "))');
  for (const width of [1180, 1366]) {
    await s.browser.size(width, 900);
    for (const [from, to, dx] of [['sky-field', 'all', -500], ['all', 'sky-field', 500]]) {
      await s.browser.open(`${page}#pink-land/chart/${from}`);
      const [alone] = await look();
      // On All the finger starts beside the charts.
      const y = from === 'all' ? await run('Math.round(document.querySelector(".views").getBoundingClientRect().top + 15)') : 300;
      await drag([600, y], [dx, 0], { hold: true });
      const both = await look();
      assert.equal(both[0], alone, `${width} ${from}`);
      await touch('touchEnd');
      await done();
      assert.deepEqual([await here(), await look()], [`#pink-land/chart/${to}`, [both[1]]], `${width} ${to}`);
    }
  }
});

test('the filter and the marks hold on the page a swipe brings', async () => {
  await s.browser.size(390, 844);
  await s.browser.open(page);
  await s.empty();
  await s.browser.open(`${page}#pink-land/list/land-field`);
  await run('setMarks([["raised/pink-land/kujiratchi", true], ["raised/pink-land/gumax", true]])');
  await run('document.querySelector("[data-sift=raised]").click(); scrollTo(0, 0)');
  await drag([300, 300], [-220, 0]);
  assert.equal(await here(), '#pink-land/list/water-field');
  assert.deepEqual(await run('[...document.querySelectorAll(".card")].filter((c) => c.offsetHeight).map((c) => c.dataset.who)'), ['kujiratchi']);
  assert.equal(await run('document.querySelector(".card[data-who=kujiratchi] .had").hidden'), false);
  await s.empty();
});

// A small server that keeps every picture back until it is told to let go.
async function slowSite() {
  const kinds = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', woff2: 'font/woff2', png: 'image/png', webmanifest: 'application/json' };
  const waiting = [];
  const asked = [];
  let open = false;
  const server = createServer((request, answer) => {
    const name = decodeURIComponent(request.url.slice(1).split('?')[0]) || 'index.html';
    const send = () => {
      if (name.startsWith('images/')) {
        // Any picture will do, so that a copy without the pictures can run this too.
        answer.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'no-store' }).end(readFileSync(join(root, 'icon-192.png')));
      } else if (existsSync(join(root, name))) answer.writeHead(200, { 'Content-Type': kinds[name.split('.').pop()] ?? 'text/plain' }).end(readFileSync(join(root, name)));
      else answer.writeHead(404).end();
    };
    if (name.startsWith('images/')) asked.push(name.slice(7));
    if (name.startsWith('images/') && !open) waiting.push(send);
    else send();
  });
  await new Promise((r) => { server.listen(0, '127.0.0.1', r); });
  return {
    url: `http://127.0.0.1:${server.address().port}/`,
    asked,
    letGo() { open = true; for (const send of waiting.splice(0)) send(); },
    stop() { this.letGo(); server.closeAllConnections(); server.close(); },
  };
}

test('a picture that is late leaves its place to a soft shape, moves nothing and fades in', async () => {
  const site = await slowSite();
  try {
    await s.browser.size(390, 844);
    await s.browser.send('Page.navigate', { url: `${site.url}#pink-land` });
    await until('document.querySelectorAll("img.coming").length > 3');
    const look = () => run('[...document.querySelectorAll(".card, .field, .from-young")].map((e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.height)].join(); }).join(" ")');
    // The letters come late too, and are not what this is about.
    await run('Promise.all([...document.fonts].map((f) => f.load())).then(() => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 50))))');
    const before = await look();
    const shapes = await run('[".view .scene", ".card .face"].map((q) => { const e = document.querySelector(q); const c = getComputedStyle(e); return [e.matches(".coming"), c.backgroundImage.includes("gradient"), e.getBoundingClientRect().width > 50]; })');
    assert.deepEqual(shapes, [[true, true, true], [true, true, true]]);
    await run('window.fades = 0; const was = Element.prototype.animate; Element.prototype.animate = function (...a) { if (this.matches("img")) window.fades += 1; return was.apply(this, a); }; 0');
    site.letGo();
    assert.ok(await until('document.querySelector(".card .face").complete && !document.querySelector(".card .face").matches(".coming")'));
    assert.ok(await run('window.fades') > 3);
    assert.equal(await look(), before);
  } finally { site.stop(); }
});

test('the pictures of the other fields are fetched ahead, and not when the device saves data', async () => {
  const known = () => run('(async () => { const all = new Set(); for (const f of TAMA.versions[0].fields) for (const g of f.groups) for (const a of g.adults) all.add(a.picture); return [...all]; })()');
  for (const saves of [false, true]) {
    const site = await slowSite();
    const end = await s.browser.onEveryPage(`Object.defineProperty(Navigator.prototype, 'connection', { configurable: true, get: () => ({ saveData: ${saves}, effectiveType: '4g' }) });`);
    try {
      site.letGo();
      await s.browser.size(390, 400);
      await s.browser.open(`${site.url}#pink-land/list/land-field`);
      const all = await known();
      const missing = () => all.filter((n) => !site.asked.includes(n));
      for (let i = 0; i < 200 && missing().length && !saves; i += 1) await run('new Promise((r) => setTimeout(r, 25))');
      if (saves) await run('new Promise((r) => setTimeout(r, 500))');
      assert.equal(missing().length === 0, !saves, `${missing().length} of ${all.length} not asked for`);
    } finally { await end(); site.stop(); }
  }
});

test('pictures are fetched ahead also while the page has hidden ones', async () => {
  for (const start of ['', '#pink-land/list/land-field']) {
    const site = await slowSite();
    try {
      await s.browser.size(390, 844);
      if (start) {
        // With nobody left to show, every card is hidden before its picture is there.
        await s.browser.send('Page.navigate', { url: site.url + start });
        await until('document.querySelectorAll("img.coming").length > 3');
        await run('document.querySelector("[data-sift=favourite]").click()');
        site.letGo();
      } else {
        site.letGo();
        await s.browser.open(site.url);
        await run('(async () => { await setDevice("pink-land", true); places.way = "device"; keepPlace(); return 1; })()');
        await s.browser.open(site.url);
      }
      const all = await run('[...new Set(TAMA.versions[0].fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((a) => a.picture))))]');
      const missing = () => all.filter((n) => !site.asked.includes(n)).length;
      for (let i = 0; i < 200 && missing(); i += 1) await run('new Promise((r) => setTimeout(r, 25))');
      assert.equal(missing(), 0, start);
    } finally { site.stop(); }
  }
});
