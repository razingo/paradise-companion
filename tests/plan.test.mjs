// The queue: how somebody gets into it, the page Plan with its five places, and the queue in the save and in a save file.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { entry, faults, openSaves, page, root, saveOf } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(async () => { await s.fresh(); });

const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';
const run = (what) => s.browser.run(what);
const touch = (type, x, y) => s.browser.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] });
const mouse = (type, x, y) => s.browser.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
const key = async (name, code = name) => { for (const type of ['keyDown', 'keyUp']) await s.browser.send('Input.dispatchKeyEvent', { type, key: name, code, windowsVirtualKeyCode: { Enter: 13, Escape: 27, Tab: 9 }[name], text: name === 'Enter' && type === 'keyDown' ? '\r' : undefined }); };
const middle = (selector) => run(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`);
const settled = () => run('(async () => { await new Promise((r) => setTimeout(r, 40)); await queue; await new Promise((r) => setTimeout(r, 340)); })()');
async function waitFor(what) {
  for (let i = 0; i < 120; i += 1) {
    if (await run(what)) return;
    await new Promise((r) => setTimeout(r, 25));
  }
  throw new Error(`Waited for ${what}`);
}
// Holds a character with a finger, drags down to Queue and lets go. Gives back what the part said.
async function hold(selector, dx = 0, dy = 70) {
  const [x, y] = await middle(selector);
  await touch('touchStart', x, y);
  await waitFor('Boolean(document.querySelector("#menu:not(.bye)"))');
  const [cx, cy, words] = await run('[menu.x, menu.y, document.querySelector("#menu [data-part=queue]").textContent]');
  await touch('touchMove', cx + dx / 2, cy + dy / 2);
  await touch('touchMove', cx + dx, cy + dy);
  await touch('touchEnd');
  await settled();
  return words;
}
// Opens a page with a save: the queue as one text, the devices one has, and more.
async function openWith(address, { queue, own = [], marks = [], more = {} } = {}) {
  await s.put('save-1', saveOf({ ...(queue === undefined ? {} : { queue: entry(queue, 5) }), ...Object.fromEntries([...own.map((d) => `device/${d}`), ...marks].map((n) => [n, entry(true, 5)])) }, more));
  await s.browser.open(`${page}#${address}`);
}
const queued = async () => (await s.values()).queue;
const window = () => run('document.querySelector("dialog[open]") ? document.querySelector("dialog").innerText.replace(/\\s+/g, " ").trim() : ""');
const seats = () => run('[...document.querySelectorAll(".seats .seat:not(.leaving)")].map((e) => e.dataset.pair ?? "+")');
// A tap on Raised that is not the quick second one.
const raiseLater = async () => {
  await run('new Promise((r) => setTimeout(r, 550))');
  await s.press('[data-plan="raised"]');
};
const told = () => s.said('.undo-line p');
const used = () => run('document.activeElement.dataset.plan ?? document.activeElement.getAttribute("aria-label") ?? document.activeElement.tagName');
const numberAt = (selector) => run(`(() => { const e = document.querySelector(${JSON.stringify(selector)}).querySelector('.next'); return e.hidden ? '' : e.getAttribute('aria-label'); })()`);
const take = async (way = 'file') => { await s.press(`[data-keep="ask-${way}"]`); await s.press('[data-keep="yes"]'); };
const THREE = 'pink-land/meowtchi jade-forest/kuchipatchi neon-planets/shyontchi';
const FIVE = `${THREE} pink-land/gumax pink-land/ratchi`;
const MEOW = 'a[href="#pink-land/meowtchi"]';

test('on the page of a device Queue puts a character in at once, the picture shows its place, and Take out takes it out', async () => {
  await openWith('pink-land', { queue: 'jade-forest/kuchipatchi', own: ['pink-land'] });
  assert.equal(await hold(MEOW), 'Queue');
  assert.deepEqual([await queued(), await window(), await numberAt(MEOW)], ['jade-forest/kuchipatchi pink-land/meowtchi', '', 'number 2 in your queue']);
  await s.go('pink-land/chart/land-field');
  assert.equal(await numberAt(MEOW), 'number 2 in your queue');
  // The page of its life does the same, and of another device it says nothing.
  await s.go('pink-land/meowtchi');
  assert.equal(await s.said('[data-mark="queue"]'), 'Take out');
  await s.go('blue-water/meowtchi');
  assert.equal(await s.said('[data-mark="queue"]'), 'Queue');
  await s.go('pink-land');
  assert.equal(await hold(MEOW), 'Take out');
  assert.deepEqual([await queued(), await numberAt(MEOW)], ['jade-forest/kuchipatchi', '']);
  await s.go('pink-land/meowtchi');
  await s.press('[data-mark="queue"]');
  assert.deepEqual([await queued(), await s.said('[data-mark="queue"]')], ['jade-forest/kuchipatchi pink-land/meowtchi', 'Take out']);
  assert.deepEqual(faults(s.browser), []);
});

test('on the page of a device one has not ticked a window asks, and one tap ticks it and puts the character in', async () => {
  await openWith('pink-land', { own: ['jade-forest'] });
  await hold(MEOW);
  assert.equal(await window(), 'Do you have Pink Land? It is not ticked among your devices yet. Yes, tick and add Cancel');
  await s.press('dialog [data-keep="close"]');
  assert.equal(await queued(), undefined);
  await hold(MEOW);
  await s.press('[data-keep="tick-and-add"]');
  assert.deepEqual([await s.values(), await window()], [{ 'device/jade-forest': true, 'device/pink-land': true, queue: 'pink-land/meowtchi' }, '']);
});

test('on a field, on All fields and on My Lab a window has the ticked devices that can raise a character', async () => {
  await openWith('field/land-field', { own: ['pink-land', 'jade-forest', 'white-glacier', 'my-lab'] });
  await hold('a[href="#field/land-field/meowtchi"]');
  assert.equal(await window(), 'On which device do you want to raise Meowtchi? Pink Land Jade Forest 0 of 5 places in your queue are taken. Done');
  await s.press('[data-queue="jade-forest/meowtchi"]');
  await s.press('[data-queue="pink-land/meowtchi"]');
  assert.deepEqual([await queued(), await s.said('#taken')], ['jade-forest/meowtchi pink-land/meowtchi', '2 of 5 places in your queue are taken.']);
  await s.press('[data-queue="jade-forest/meowtchi"]');
  assert.deepEqual([await queued(), await run('[...document.querySelectorAll("[data-queue]")].map((b) => b.getAttribute("aria-pressed"))')], ['pink-land/meowtchi', ['true', 'false']]);
  await s.press('dialog [data-keep="close"]');
  assert.equal(await numberAt('a[href="#field/land-field/meowtchi"]'), 'number 1 in your queue');
  // The menu there always says Queue, as the window takes out too.
  assert.equal(await hold('a[href="#field/land-field/meowtchi"]'), 'Queue');
  await s.go('all-fields');
  await s.press('dialog [data-keep="close"]');
  await hold('.tile[data-who="chodracotchi"]');
  assert.match(await window(), /^On which device do you want to raise Chodracotchi\? Pink Land 1 of 5/);
  await s.press('dialog [data-keep="close"]');
  await s.go('my-lab');
  assert.equal(await numberAt('.search .tile[data-who="meowtchi"]'), 'number 1 in your queue');
  assert.deepEqual(faults(s.browser), []);
});

test('without a device that fits, a window says what is missing', async () => {
  const NONE = 'Please choose owned devices first on the welcome page. Home Cancel';
  await openWith('all-fields');
  await hold('.tile[data-who="meowtchi"]');
  assert.equal(await window(), NONE);
  await s.press('dialog [data-keep="close"]');
  assert.equal(await run('location.hash'), '#all-fields');
  // My Lab alone raises nobody.
  await openWith('all-fields', { own: ['my-lab'] });
  await hold('.tile[data-who="shyontchi"]');
  assert.equal(await window(), NONE);
  await s.press('dialog a');
  assert.deepEqual([await run('location.hash'), await window()], ['', '']);
  await openWith('all-fields', { own: ['pink-land'] });
  await hold('.tile[data-who="tropical-meowtchi"]');
  assert.equal(await window(), 'None of your devices can raise Tropical Meowtchi. It lives on Orange Tropics and White Glacier. Home Cancel');
  await s.press('dialog [data-keep="close"]');
  await hold('.tile[data-who="shyontchi"]');
  assert.equal(await window(), 'None of your devices can raise Shyontchi. It needs Neon Planets and My Lab Tamagotchi. Home Cancel');
  assert.equal(await queued(), undefined);
});

test('a full queue says so and leads to Plan, also before the question about the device', async () => {
  const full = (name) => `Your queue is full It has room for five Tamas. Take one out first, then add ${name}. Open Plan Close`;
  await openWith('pink-land', { queue: FIVE, own: ['pink-land', 'jade-forest'] });
  await hold('a[href="#pink-land/pochitchi"]');
  assert.equal(await window(), full('Pochitchi'));
  await s.press('dialog a');
  await waitFor('Boolean(document.querySelector(".seats"))');
  assert.deepEqual([await run('location.hash'), await window(), (await seats()).length], ['#plan', '', 5]);
  await s.go('blue-water');
  await hold('a[href="#blue-water/pochitchi"]');
  assert.equal(await window(), full('Pochitchi'));
  await s.press('dialog [data-keep="close"]');
  await s.go('all-fields');
  await hold('.tile[data-who="pochitchi"]');
  assert.equal(await window(), full('Pochitchi'));
  await s.press('dialog [data-keep="close"]');
  // Who is in already can still go out there, and then somebody else has room.
  await hold('.tile[data-who="meowtchi"]');
  assert.match(await window(), /Pink Land Jade Forest Your queue is full\. Take one out first\. Done$/);
  assert.deepEqual(await run('[...document.querySelectorAll("[data-queue]")].map((b) => b.disabled)'), [false, true]);
  await s.press('[data-queue="pink-land/meowtchi"]');
  assert.deepEqual(await run('[...document.querySelectorAll("[data-queue]")].map((b) => b.disabled)'), [false, false]);
  assert.equal((await queued()).split(' ').length, 4);
});

test('on an iPhone the warning comes first, then the window or the character in the queue', async () => {
  const { userAgent } = await s.browser.send('Browser.getVersion');
  await s.browser.send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1' });
  try {
    await openWith('field/land-field/meowtchi', { own: ['pink-land'] });
    await s.press('[data-mark="queue"]');
    assert.match(await window(), /^Before you save here/);
    await s.press('[data-keep="anyway"]');
    assert.match(await window(), /^On which device do you want to raise Meowtchi\?/);
  } finally { await s.browser.send('Emulation.setUserAgentOverride', { userAgent }); }
});

test('whoever is marked as raised on a device leaves the queue for it, wherever that happens, and may come back', async () => {
  await openWith('pink-land', { queue: `${THREE} jade-forest/meowtchi`, own: ['pink-land'] });
  await hold(MEOW, 70, 0);
  assert.equal(await queued(), 'jade-forest/kuchipatchi neon-planets/shyontchi jade-forest/meowtchi');
  await s.go('all-fields');
  await run('askVersions("kuchipatchi", CHARACTERS.get("kuchipatchi").on)');
  await s.press('[data-raised="raised/jade-forest/kuchipatchi"]');
  assert.equal(await queued(), 'neon-planets/shyontchi jade-forest/meowtchi');
  await s.press('dialog [data-keep="close"]');
  await s.go('pink-land');
  await hold(MEOW);
  assert.deepEqual([await queued(), (await s.values())['raised/pink-land/meowtchi']], ['neon-planets/shyontchi jade-forest/meowtchi pink-land/meowtchi', true]);
  // Taking a mark away or marking a favourite moves nobody.
  await hold(MEOW, 70, 0);
  await hold(MEOW, -70, 0);
  assert.equal(await queued(), 'neon-planets/shyontchi jade-forest/meowtchi pink-land/meowtchi');
});

test('the page Plan shows five places, leads to the life on that device and back, and says when it is empty', async () => {
  await openWith('', { queue: THREE, own: ['pink-land', 'jade-forest'] });
  await run('document.querySelector("#queued").click()');
  await waitFor('Boolean(document.querySelector(".seats"))');
  assert.deepEqual(await seats(), [...THREE.split(' '), '+', '+']);
  assert.equal(await s.said('.plan .hint'), 'The Tamas you want to raise next. Drag the dots to change the order, or tap them.');
  assert.match(await s.said('.seat:nth-child(2)'), /^Kuchipatchi Jade Forest$/);
  await run('document.querySelector(".seat:nth-child(2) a").click()');
  await waitFor('location.hash === "#jade-forest/kuchipatchi" && document.querySelector("h1").innerText.startsWith("The life")');
  assert.deepEqual([await run('document.querySelector(".back").getAttribute("href")'), await s.said('.back')], ['#plan', 'Back to Plan']);
  await run('document.querySelector(".back").click()');
  await waitFor('Boolean(document.querySelector(".seats"))');
  await settled();
  assert.equal(await run('document.activeElement.getAttribute("href")'), '#jade-forest/kuchipatchi');
  await run('editQueue(() => [])');
  await settled();
  assert.deepEqual([await seats(), await s.said('.plan .hint'), await s.said('#how'), await run('document.querySelector("[data-plan=raised]").disabled')], [['+', '+', '+', '+', '+'], 'Your queue is empty. Tap a plus to add a Tama.', '', true]);
  assert.deepEqual(faults(s.browser), []);
});

test('a plus says how to add a Tama and leads to the devices one has', async () => {
  await openWith('plan', { own: ['pink-land', 'neon-planets', 'my-lab'] });
  await s.press('.free button');
  assert.equal(await window(), 'Add a Tama Open one of your devices, press and hold a Tama there and choose Queue. Pink Land Neon Planets Cancel');
  await run('document.querySelector("dialog a[href=\'#neon-planets\']").click()');
  await waitFor('document.querySelector("h1").innerText === "Neon Planets"');
  assert.equal(await window(), '');
  await openWith('plan');
  await s.press('.free button');
  assert.equal(await window(), 'Please choose owned devices first on the welcome page. Home Cancel');
});

test('Raised marks the first one and takes it out, and Undo brings both back as they were', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land', 'jade-forest'] });
  await run('document.querySelector("[data-plan=raised]").focus()');
  await key('Enter');
  await settled();
  assert.deepEqual([await seats(), (await s.values())['raised/pink-land/meowtchi'], await told(), await used()], [['jade-forest/kuchipatchi', 'neon-planets/shyontchi', '+', '+', '+'], true, 'Meowtchi is raised on Pink Land.', 'raised']);
  assert.match(await s.said('#how h2'), /^How to raise Kuchipatchi on Jade Forest$/);
  await run('document.querySelector("[data-plan=undo]").focus()');
  await key('Enter');
  await settled();
  assert.deepEqual([await queued(), (await s.values())['raised/pink-land/meowtchi'], await told(), await used()], [THREE, false, 'Meowtchi on Pink Land is back in first place.', 'P']);
  // Whoever was raised before stays raised after Undo.
  await run('setMarks([["raised/pink-land/meowtchi", true]]).then(() => editQueue((all) => ["pink-land/meowtchi", ...all]))');
  await raiseLater();
  await s.press('[data-plan="undo"]');
  assert.deepEqual([await queued(), (await s.values())['raised/pink-land/meowtchi']], [THREE, true]);
  // The last one leaves the page empty, and the keyboard still has a place.
  await run('editQueue(() => ["pink-land/gumax"])');
  await run('new Promise((r) => setTimeout(r, 550))');
  await run('document.querySelector("[data-plan=raised]").focus()');
  await key('Enter');
  await settled();
  assert.deepEqual([await queued(), await told(), await used()], ['', 'Gumax is raised on Pink Land.', 'add']);
});

test('the line with Undo goes with the next thing somebody does there, and when the page is left', async () => {
  await openWith('plan', { queue: FIVE, own: ['pink-land'] });
  await s.press('[data-plan="raised"]');
  assert.equal(await run('document.querySelector("[data-plan=undo]").offsetHeight > 0'), true);
  await run('document.querySelector(".dots").click()');
  assert.equal(await told(), '');
  await raiseLater();
  await s.go('pink-land');
  await s.go('plan');
  assert.equal(await told(), '');
  // Another tab has filled the place meanwhile: nobody is pushed out.
  await run('editQueue(() => ["pink-land/meowtchi", "pink-land/gumax", "pink-land/ratchi", "pink-land/pochitchi", "blue-water/meowtchi"])');
  await raiseLater();
  await run('editQueue((all) => [...all, "blue-water/pochitchi"])');
  await s.press('[data-plan="undo"]');
  assert.match(await window(), /^Your queue is full .* then add Meowtchi\./);
  assert.equal(await queued(), 'pink-land/gumax pink-land/ratchi pink-land/pochitchi blue-water/meowtchi blue-water/pochitchi');
});

test('the menu works on Plan too: Take out, and Raised further back with an Undo to the same place', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  assert.equal(await hold('.seat:nth-child(2) a'), 'Take out');
  assert.deepEqual([await queued(), await told()], ['pink-land/meowtchi neon-planets/shyontchi', 'Kuchipatchi on Jade Forest is out of your queue.']);
  await hold('.seat:nth-child(2) a', 0, -70);
  const v = await s.values();
  assert.deepEqual([v.queue, v['favourite/shyontchi'], v['raised/neon-planets/shyontchi'], await told()], ['pink-land/meowtchi', true, true, 'Shyontchi is raised on Neon Planets.']);
  await s.press('[data-plan="undo"]');
  const w = await s.values();
  assert.deepEqual([w.queue, w['favourite/shyontchi'], w['raised/neon-planets/shyontchi'], await told()], ['pink-land/meowtchi neon-planets/shyontchi', false, false, 'Shyontchi on Neon Planets is number 2 now.']);
  assert.equal(await run('location.hash'), '#plan', 'holding opens no life');
});

test('dragging the dots changes the order, with a finger and with a mouse, and opens neither the menu nor a life', async () => {
  for (const [width, finger] of [[390, true], [1200, false]]) {
    await s.empty();
    await s.browser.size(width, 900);
    await openWith('plan', { queue: `${THREE} pink-land/gumax`, own: ['pink-land'] });
    const [x, y] = await middle('.seat:nth-child(1) .dots');
    const [there] = await middle('.seat:nth-child(3) .dots');
    const go = (type, at) => (finger ? touch({ down: 'touchStart', move: 'touchMove', up: 'touchEnd' }[type], ...(type === 'up' ? [] : [at, y])) : mouse({ down: 'mousePressed', move: 'mouseMoved', up: 'mouseReleased' }[type], at, y));
    await go('down', x);
    for (let i = 1; i <= 6; i += 1) await go('move', x + ((there - x) * i) / 6);
    // Longer than holding takes: no menu, and the others have made room.
    await new Promise((r) => setTimeout(r, 600));
    assert.deepEqual(await run('[Boolean(menu), document.querySelector(".seats").classList.contains("moving"), document.querySelector(".seat:nth-child(2)").style.transform !== "", document.querySelector(".seat:nth-child(4)").style.transform]'), [false, true, true, ''], `${width}`);
    await go('up', there);
    await settled();
    assert.equal(await queued(), 'jade-forest/kuchipatchi neon-planets/shyontchi pink-land/meowtchi pink-land/gumax', `${width}`);
    assert.deepEqual([await seats(), await told(), await run('location.hash'), await run('document.querySelectorAll(".seat[style], .leaving, .moving").length')], [['jade-forest/kuchipatchi', 'neon-planets/shyontchi', 'pink-land/meowtchi', 'pink-land/gumax', '+'], 'Meowtchi on Pink Land is number 3 now.', '#plan', 0], `${width}`);
    // Far to the left it stops at the first place, not beyond it, and a plus is no place to drop.
    const [last] = await middle('.seat:nth-child(4) .dots');
    await go('down', last);
    for (const at of [last - 40, 200, 5]) await go('move', at);
    await go('up', 5);
    await settled();
    assert.equal((await seats())[0], 'pink-land/gumax');
    const [first] = await middle('.seat:nth-child(1) .dots');
    await go('down', first);
    for (const at of [first + 40, width - 60, width - 30]) await go('move', at);
    await go('up', width - 30);
    await settled();
    assert.equal((await seats())[3], 'pink-land/gumax');
  }
});

test('by day a Tama looks happy while it is dragged, and at night it sleeps on', { skip: pictures }, async () => {
  for (const [moment, held] of [['2026-12-20T12:00', '-happy.webp'], ['2026-12-20T22:00', null]]) {
    const end = await s.browser.clock(moment);
    try {
      await s.browser.size(390, 900);
      await openWith('plan', { queue: THREE, own: ['pink-land'] });
      const looks = () => run('document.querySelector(".seat[data-pair=\'pink-land/meowtchi\'] .resident img").getAttribute("src").split("/").pop()');
      const usual = await looks();
      const [x, y] = await middle('.seat:nth-child(1) .dots');
      await touch('touchStart', x, y);
      await touch('touchMove', x + 40, y);
      await run('new Promise((r) => setTimeout(r, 300))');
      const during = await looks();
      if (held) assert.ok(during.endsWith(held), during);
      else assert.equal(during, usual);
      await touch('touchEnd');
      await settled();
      assert.equal(await looks(), usual, moment);
    } finally { await end(); }
  }
});

test('the button on the welcome page shows the first three of the queue and how many more, or a plus, and follows the night', async () => {
  // Enough time before the night for a busy computer to open the page.
  const end = await s.browser.clock('2026-12-20T18:59:52');
  try {
    await openWith('', { queue: '', own: ['pink-land'] });
    assert.deepEqual([await s.said('#queued'), await run('document.querySelectorAll("#queued .plus, #queued .sign").length')], ['Plan', 1]);
    await openWith('', { queue: FIVE, own: ['pink-land'] });
    assert.deepEqual([await s.said('#queued'), await run('document.querySelectorAll("#queued .small-one:not(.asleep)").length')], ['+2 Plan', 3]);
    await run('new Promise((r) => { const wait = setInterval(() => { if (SKY.isNight()) { clearInterval(wait); r(); } }, 50); })');
    await waitFor('document.querySelectorAll("#queued .small-one.asleep").length === 3');
    // However many there are, they stand in the middle together with the word.
    for (const queue of ['pink-land/meowtchi', THREE, FIVE]) {
      await run(`editQueue(() => ${JSON.stringify(queue.split(' '))})`);
      const off = await run('(() => { const o = document.querySelector("#queued").getBoundingClientRect(); const word = document.createRange(); word.selectNodeContents(document.querySelector("#queued b")); const all = [word, ...document.querySelectorAll("#queued .small-one, #queued small")].map((e) => e.getBoundingClientRect()); return Math.abs((Math.min(...all.map((r) => r.left)) + Math.max(...all.map((r) => r.right))) / 2 - (o.left + o.right) / 2); })()');
      assert.ok(off <= 1, `${queue}: ${off}`);
    }
    // With five in the queue nothing sticks out of the button.
    for (const width of [320, 360, 390]) {
      await s.browser.size(width, 800);
      assert.deepEqual(await run('(() => { const o = document.querySelector("#queued").getBoundingClientRect(); return [...document.querySelectorAll("#queued .small-one, #queued small")].map((e) => e.getBoundingClientRect()).filter((r) => r.left < o.left || r.right > o.right).length; })()'), 0, String(width));
    }
  } finally { await end(); }
});

test('Calendar, Plan and Simulation look like the buttons of the app, and what is in them stands in the middle', async () => {
  try {
    // Without a device the calendar names the events of all of them, so two at a time.
    for (const queue of ['', FIVE]) {
      await openWith('', { queue, own: queue ? ['pink-land'] : [] });
      // Days before a short name on the calendar, a long one, two events at once, and one with the next event two days away. The page stays open, as loading it takes time.
      for (const day of ['2026-12-28', '2026-12-23', '2027-01-12', '2026-11-30', '2026-12-26']) for (const width of [320, 390, 760, 899, 900, 1200]) {
        await s.browser.size(width, 800);
        await run(`window.Real ??= Date; window.Date = class extends Real { constructor(...p) { if (p.length) super(...p); else super('${day}T12:00'); } static now() { return new Real('${day}T12:00').getTime(); } }; showEvents()`);
        const seen = await run(`[...document.querySelectorAll('.trio')].map((t) => {
          const box = t.getBoundingClientRect(); const say = getComputedStyle(t); const button = getComputedStyle(document.querySelector('#look'));
          const parts = [...t.children].map((e) => { const r = document.createRange(); r.selectNodeContents(e); const a = r.getBoundingClientRect(); return e.matches('.pic') ? e.getBoundingClientRect() : a; });
          const [left, right, top, bottom] = [Math.min(...parts.map((r) => r.left)), Math.max(...parts.map((r) => r.right)), Math.min(...parts.map((r) => r.top)), Math.max(...parts.map((r) => r.bottom))];
          const [pic, ...words] = parts;
          return { like: say.backgroundImage === button.backgroundImage && say.color === button.color && say.borderTopColor === button.borderTopColor,
            words: [...t.querySelectorAll('small')].every((e) => getComputedStyle(e).color === say.color),
            middle: Math.abs(left + right - box.left - box.right) / 2 < 2 && Math.abs(top + bottom - box.top - box.bottom) / 2 < 4,
            inside: left >= box.left && right <= box.right && top >= box.top && bottom <= box.bottom,
            half: pic.right <= words[0].left ? Math.abs(pic.top + pic.bottom - Math.min(...words.map((w) => w.top)) - Math.max(...words.map((w) => w.bottom))) / 2 < 4 : true,
            beside: words.every((w) => w.left >= pic.right), below: words.every((w) => w.top >= pic.top + pic.height / 2) };
        })`);
        const wide = width >= 900;
        assert.deepEqual(seen, Array(3).fill({ like: true, words: true, middle: true, inside: true, half: true, beside: wide, below: !wide }), `${day} ${width} ${queue}`);
      }
    }
  } finally { await s.browser.size(1200); }
});

test('with the pictures switched off the Tamas on the button of the welcome page are awake by day', async () => {
  const off = await s.browser.onEveryPage("Object.defineProperty(window, 'TAMA', { configurable: true, set(v) { v.drawn = true; Object.defineProperty(window, 'TAMA', { value: v, writable: true, configurable: true }); } });");
  try {
    const faces = {};
    for (const moment of ['2026-12-20T12:00', '2026-12-20T22:00']) {
      const end = await s.browser.clock(moment);
      try { await openWith('', { queue: THREE, own: ['pink-land'] }); faces[moment.slice(11, 13)] = await run('document.querySelector("#queued svg.face").innerHTML === new DOMParser().parseFromString(standIn("Meowtchi", false), "text/html").querySelector("svg").innerHTML'); } finally { await end(); }
    }
    assert.deepEqual(faces, { 12: true, 22: false });
  } finally { await off(); }
});

test('a drag that the phone takes away changes nothing, and what another tab does meanwhile shows afterwards', async () => {
  await s.browser.size(390, 900);
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  const [x, y] = await middle('.seat:nth-child(1) .dots');
  await touch('touchStart', x, y);
  for (const at of [40, 90, 150]) await touch('touchMove', x + at, y);
  await run('editQueue((all) => [...all, "pink-land/gumax"])');
  assert.equal((await seats()).filter((p) => p === '+').length, 2, 'nothing is drawn under the finger');
  await touch('touchCancel');
  await settled();
  assert.deepEqual([await seats(), await run('document.querySelectorAll(".seat[style*=transform], .moving, .lifted").length')], [[...`${THREE} pink-land/gumax`.split(' '), '+'], 0]);
});

test('a tap on the dots offers Earlier, Later, Favourite and Take out, all of it with the keyboard too', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  const [x, y] = await middle('.seat:nth-child(2) .dots');
  await touch('touchStart', x, y);
  await touch('touchEnd');
  await settled();
  assert.equal(await s.said('#queue .row'), 'Earlier Later Favourite Take out');
  assert.equal(await run('document.querySelector(".seat:nth-child(2) .dots").getAttribute("aria-expanded")'), 'true');
  // The same tap closes it, and Enter opens it.
  await touch('touchStart', x, y);
  await touch('touchEnd');
  await settled();
  assert.equal(await s.said('#queue .row'), '');
  await run('document.querySelector(".seat:nth-child(2) .dots").focus()');
  await key('Enter');
  await run('document.querySelector("[data-plan=earlier]").focus()');
  await key('Enter');
  await settled();
  assert.deepEqual([(await seats())[0], await told(), await run('document.querySelector("[data-plan=earlier]").disabled'), await used()], ['jade-forest/kuchipatchi', 'Kuchipatchi on Jade Forest is number 1 now.', true, 'later']);
  await key('Enter');
  await settled();
  await key('Enter');
  await settled();
  assert.deepEqual([(await seats())[2], await used()], ['jade-forest/kuchipatchi', 'earlier']);
  await s.press('[data-plan="fav"]');
  assert.deepEqual([(await s.values())['favourite/kuchipatchi'], await s.said('[data-plan="fav"]')], [true, 'No favourite']);
  await s.press('[data-plan="fav"]');
  assert.equal(await s.said('[data-plan="fav"]'), 'Favourite');
  await s.press('[data-plan="out"]');
  await settled();
  assert.deepEqual([await queued(), await told(), await s.said('#queue .row')], ['pink-land/meowtchi neon-planets/shyontchi', 'Kuchipatchi on Jade Forest is out of your queue.', '']);
});

test('the steps for the first one stand below, tips open with a tap, and a device that is not ticked is named', async () => {
  await openWith('plan', { queue: THREE, own: ['jade-forest'] });
  assert.equal(await s.said('#how h2'), 'How to raise Meowtchi on Pink Land');
  assert.equal(await s.said('#how .notice'), 'Pink Land is not ticked among your devices.');
  assert.deepEqual(await run('[...document.querySelectorAll("#how h3")].map((h) => h.innerText)'), ['Before you start', 'Baby', 'Kid', 'Young']);
  assert.equal(await run('document.querySelectorAll("#how details[open]").length'), 0);
  await run('document.querySelector("#how .stage-steps:nth-of-type(2) summary").click()');
  assert.match(await s.said('#how details[open]'), /A baby makes no care mistakes yet\. Rumour has it that a baby that is ill cannot change the field\. Treat it first\.$/);
  // What changes further back leaves the open tips alone.
  await run('editQueue((all) => all.slice(0, 2))');
  assert.equal(await run('document.querySelectorAll("#how details[open]").length'), 1);
  await run('editQueue((all) => all.slice(1))');
  assert.deepEqual([await s.said('#how h2'), await s.said('#how .notice')], ['How to raise Kuchipatchi on Jade Forest', '']);
});

test('on Plan everybody sleeps from 19 to 6, with a picture of their own, and lies as before when the queue changes', { skip: pictures }, async () => {
  const beds = () => run('[...document.querySelectorAll(".seat .resident")].map((r) => [r.matches(".asleep"), r.querySelector("img.face")?.getAttribute("src") ?? ""])');
  const end = await s.browser.clock('2026-12-20T21:00:00');
  try {
    await openWith('plan', { queue: THREE, own: ['pink-land'] });
    await settled();
    const night = await beds();
    assert.ok(night.length === 3 && night.every(([asleep, src]) => asleep && /-(lies|away|sits)\.webp$/.test(src)), JSON.stringify(night));
    await run('editQueue((all) => [all[2], all[0], all[1]])');
    await settled();
    assert.deepEqual(await beds(), [night[2], night[0], night[1]]);
    assert.equal(await run('[...document.querySelectorAll(".seat img")].every((i) => i.naturalWidth > 0)'), true);
  } finally { await end(); }
  const day = await s.browser.clock('2026-12-20T12:00:00');
  try {
    await s.browser.open(`${page}#plan`);
    assert.ok((await beds()).every(([asleep, src]) => !asleep && src.endsWith('-front.webp')));
    assert.equal(await run('document.querySelector(".free img.plus").naturalWidth'), 96);
  } finally { await day(); }
});

test('at night the tick of a raised one lies over its sign of sleep', async () => {
  const end = await s.browser.clock('2026-12-20T21:00:00');
  try {
    await s.browser.size(390, 844);
    await openWith('plan', { queue: THREE, own: ['pink-land'], marks: ['raised/pink-land/meowtchi'] });
    const r = await run(`(() => {
      const [box, tick] = ['.zzz', '.had'].map((q) => document.querySelector('.seat .was ' + q).getBoundingClientRect());
      const [x, y] = [tick.left + tick.width / 2, tick.top + tick.height / 2];
      return [box.left < x && x < box.right && box.top < y && y < box.bottom, Boolean(document.elementFromPoint(x, y).closest('.had'))];
    })()`);
    assert.deepEqual(r, [true, true]);
  } finally { await end(); }
});

test('two tabs do not take each other\'s changes to the queue away', async () => {
  await openWith('', { queue: 'pink-land/meowtchi', own: ['pink-land'] });
  const other = await s.otherTab(page);
  try {
    await Promise.all([run('editQueue((all) => [...all, "pink-land/gumax"])'), other.run('editQueue((all) => [...all, "pink-land/ratchi"])')]);
    await run('queue');
    await other.run('queue');
    assert.deepEqual((await queued()).split(' ').sort(), ['pink-land/gumax', 'pink-land/meowtchi', 'pink-land/ratchi']);
    await other.until(async () => (await other.run('myQueue().length')) === 3, 'the queue in the other tab');
  } finally { await other.close(); }
});

test('a tap on the dots leaves the hearts and ticks, marks the Tama and names it above its buttons, below Raised', async () => {
  await openWith('plan', { queue: `${THREE} pink-land/gumax`, own: ['pink-land'], marks: ['favourite/meowtchi', 'favourite/shyontchi', 'raised/pink-land/gumax'] });
  const signs = () => run('[...document.querySelectorAll(".seat")].map((e) => [".fav", ".had"].map((q) => (e.querySelector(q)?.hidden === false ? q : "")).join(""))');
  const marks = ['.fav', '', '.fav', '.had', ''];
  assert.deepEqual(await signs(), marks);
  const raisedAt = await run('document.querySelector(".first-raised").getBoundingClientRect().top + scrollY');
  await run('document.querySelector(".seat:nth-child(3) .dots").click()');
  assert.deepEqual(await signs(), marks);
  assert.deepEqual(await run('[[...document.querySelectorAll(".seat.in-use")].map((e) => e.dataset.pair), document.querySelector(".whose").innerText, document.querySelector("#queue .row").getAttribute("aria-labelledby") === document.querySelector(".whose").id]'), [['neon-planets/shyontchi'], 'Shyontchi on Neon Planets', true]);
  assert.equal(await run('document.querySelector(".first-raised").getBoundingClientRect().top + scrollY'), raisedAt, 'Raised stays where it is');
  assert.equal(await run('document.querySelector(".whose").getBoundingClientRect().top > document.querySelector(".first-raised").getBoundingClientRect().bottom'), true);
  await run('document.querySelector(".seat:nth-child(3) .dots").click()');
  assert.deepEqual([await signs(), await run('document.querySelectorAll(".in-use, .whose").length')], [marks, 0]);
});

test('the line with Undo also goes when the save is deleted, imported or taken back', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await s.press('[data-plan="raised"]');
  await s.press('[data-keep="delete"]');
  await s.press('[data-keep="gone"]');
  await settled();
  assert.deepEqual([await told(), await run('document.querySelector("[data-plan=undo]").offsetHeight')], ['', 0]);
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await s.press('[data-plan="raised"]');
  await s.bring(s.file(saveOf({ 'raised/pink-land/meowtchi': entry(true, 9), 'device/pink-land': entry(true, 9), queue: entry('pink-land/ratchi', 9) })));
  await take();
  assert.equal(await told(), '');
  await s.press('dialog [data-keep="close"]');
  await raiseLater();
  assert.equal(await told(), 'Ratchi is raised on Pink Land.');
  await run('undoImport(); queue');
  await settled();
  assert.equal(await told(), '');
});

test('what a newer version has put into the queue is not shown and not lost', async () => {
  const NEW = 'red-moon/newtchi';
  await openWith('plan', { queue: `${NEW} pink-land/meowtchi`, own: ['pink-land'] });
  assert.deepEqual(await seats(), ['pink-land/meowtchi', '+', '+', '+', '+']);
  await run('editQueue((all) => [...all, "pink-land/ratchi"])');
  assert.equal(await queued(), `pink-land/meowtchi pink-land/ratchi ${NEW}`);
  await s.press('[data-plan="raised"]');
  assert.equal(await queued(), `pink-land/ratchi ${NEW}`);
  // A file that raises somebody leaves them too, and the queue of a file brings its own ones.
  await s.bring(s.file(saveOf({ 'raised/pink-land/ratchi': entry(true, 9), 'raised/pink-land/meowtchi': entry(true, 9), 'device/pink-land': entry(true, 9) })));
  await take();
  assert.equal(await queued(), NEW);
  await s.press('dialog [data-keep="close"]');
  await run('editQueue(() => ["pink-land/gumax"])');
  await s.bring(s.file(saveOf({ 'raised/pink-land/ratchi': entry(true, 9), 'raised/pink-land/meowtchi': entry(true, 9), 'device/pink-land': entry(true, 9), queue: entry('red-moon/oldtchi pink-land/meowtchi', 9) })));
  await take();
  assert.equal(await queued(), 'pink-land/meowtchi red-moon/oldtchi');
  await s.press('dialog [data-keep="close"]');
  // A file with only such ones leaves the own queue, and says so. An app without a queue keeps them for later.
  const only = () => s.file(saveOf({ 'raised/pink-land/ratchi': entry(true, 9), 'raised/pink-land/meowtchi': entry(true, 9), 'device/pink-land': entry(true, 9), queue: entry(NEW, 9) }));
  await s.bring(only());
  assert.equal(await window(), 'The queue in the save file is for a newer version of the app, so your queue stays as it is. There is nothing else to import. Close');
  await s.press('dialog [data-keep="close"]');
  assert.equal(await queued(), 'pink-land/meowtchi red-moon/oldtchi');
  await openWith('plan', { own: ['pink-land'], marks: ['raised/pink-land/ratchi', 'raised/pink-land/meowtchi'] });
  await s.bring(only());
  assert.match(await window(), /The save file also has 1 thing for a newer version of the app\. It is kept for later\./);
  await take();
  assert.equal(await queued(), NEW);
  await s.press('dialog [data-keep="close"]');
  // The text never gets longer than an entry may be.
  await openWith('plan', { queue: `new-moon/x red-moon/${'n'.repeat(150)} pink-land/meowtchi` });
  await run('editQueue((all) => [...all, "white-glacier/tropical-potsunentchi", "orange-tropics/tropical-potsunentchi"])');
  assert.deepEqual([(await seats()).slice(0, 3), (await queued()).length <= 200], [['pink-land/meowtchi', 'white-glacier/tropical-potsunentchi', 'orange-tropics/tropical-potsunentchi'], true]);
});

test('nobody is lost who stands behind the fifth place, and the next one moves up', async () => {
  const six = `${FIVE} pink-land/chodracotchi`;
  await openWith('plan', { queue: six, own: ['pink-land'] });
  assert.deepEqual(await seats(), FIVE.split(' '));
  const [first, second, ...rest] = FIVE.split(' ');
  await run('document.querySelector(".seat:nth-child(1) .dots").click()');
  await s.press('[data-plan="later"]');
  assert.equal(await queued(), [second, first, ...rest, 'pink-land/chodracotchi'].join(' '));
  await s.press('[data-plan="raised"]');
  assert.deepEqual(await seats(), [first, ...rest, 'pink-land/chodracotchi']);
  await s.press('[data-plan="undo"]');
  assert.deepEqual([await queued(), await window()], [[second, first, ...rest, 'pink-land/chodracotchi'].join(' '), '']);
  await run('setMarks([["raised/pink-land/chodracotchi", true]])');
  assert.equal(await queued(), [second, first, ...rest].join(' '));
});

test('an import names what is for a newer version in a queue, on both sides', async () => {
  const table = () => run('[...document.querySelectorAll("dialog .pickbox.listed")].map((b) => b.innerText.trim())');
  await openWith('plan', { queue: 'pink-land/meowtchi', own: ['pink-land'] });
  const own = { 'device/pink-land': entry(true, 9) };
  await s.bring(s.file(saveOf({ ...own, queue: entry('red-moon/newtchi pink-land/meowtchi', 9) })));
  assert.deepEqual(await table(), ['Meowtchi on Pink Land', 'Meowtchi on Pink Land, Newtchi on Red Moon (for a newer version)']);
  await take();
  assert.equal(await queued(), 'pink-land/meowtchi red-moon/newtchi');
  await s.press('dialog [data-keep="close"]');
  await openWith('plan', { queue: 'red-moon/newtchi red-moon/old-tchi-2', own: ['pink-land'] });
  await s.bring(s.file(saveOf({ ...own, queue: entry('pink-land/ratchi', 9) })));
  assert.deepEqual(await table(), ['Newtchi on Red Moon (for a newer version), Old Tchi 2 on Red Moon (for a newer version)', 'Ratchi on Pink Land']);
  await s.press('[data-keep="ask-app"]');
  await s.press('[data-keep="yes"]');
  assert.equal(await queued(), 'red-moon/newtchi red-moon/old-tchi-2');
  // Nobody sees the same words on both sides.
  await openWith('plan', { queue: 'pink-land/gumax red-moon/newtchi', own: ['pink-land'] });
  await s.bring(s.file(saveOf({ ...own, queue: entry('pink-land/gumax red-moon/oldtchi', 9) })));
  assert.deepEqual(await table(), ['Gumax on Pink Land, Newtchi on Red Moon (for a newer version)', 'Gumax on Pink Land, Oldtchi on Red Moon (for a newer version)']);
  // The same ones on both sides are no difference.
  await openWith('plan', { queue: 'red-moon/newtchi', own: ['pink-land'] });
  await s.bring(s.file(saveOf({ ...own, queue: entry('red-moon/newtchi', 9) })));
  assert.match(await window(), /^The app and the save file are the same/);
  await s.press('dialog [data-keep="close"]');
  // Next to another difference the table says it too.
  await s.bring(s.file(saveOf({ ...own, 'favourite/meowtchi': entry(true, 9), queue: entry('red-moon/oldtchi', 9) })));
  assert.match(await window(), /The queue in the save file is for a newer version of the app, so your queue stays as it is\./);
  await take();
  assert.equal(await queued(), 'red-moon/newtchi');
});

test('a raised Tama can be seen well while its buttons are open', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land'], marks: ['raised/pink-land/meowtchi', 'raised/jade-forest/kuchipatchi'] });
  await run('document.querySelector(".seat:nth-child(2) .dots").click()');
  for (const look of ['light', 'dark']) {
    await run(`setLook('${look}'); queue`);
    assert.deepEqual(await run('[1, 2].map((n) => { const { opacity, filter } = getComputedStyle(document.querySelector(`.seat:nth-child(${n}) .face`)); return [opacity, filter.includes("grayscale")]; })'), [['0.45', true], ['1', false]], look);
  }
});

test('a quick second tap on Raised does nothing, and a later one marks the next', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await run('document.querySelector(".first-raised").click()');
  await run('new Promise((r) => setTimeout(r, 120))');
  await run('document.querySelector(".first-raised").click()');
  await settled();
  const [first, ...rest] = THREE.split(' ');
  assert.deepEqual([await told(), await queued(), (await s.values())[`raised/${rest[0]}`]], ['Meowtchi is raised on Pink Land.', rest.join(' '), undefined]);
  await raiseLater();
  assert.equal(await queued(), rest[1]);
  assert.equal((await s.values())[`raised/${first}`], true);
});

// Presses Enter and holds it, with four repeats after the first moment.
const holdEnter = async (first = 600) => {
  const send = (type, autoRepeat = false) => s.browser.send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined, autoRepeat });
  await send('keyDown');
  await run(`new Promise((r) => setTimeout(r, ${first}))`);
  for (let i = 0; i < 4; i += 1) await send('keyDown', true);
  await send('keyUp');
  await settled();
};

test('a held key presses Raised only once, and a second press on Undo does nothing', async () => {
  const [first, second, third] = THREE.split(' ');
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await run('document.querySelector("[data-plan=raised]").focus()');
  await holdEnter();
  assert.deepEqual([await queued(), await told()], [`${second} ${third}`, 'Meowtchi is raised on Pink Land.']);
  for (const wait of [80, 600]) {
    await run('document.querySelector("[data-plan=undo]").focus()');
    await key('Enter');
    await run(`new Promise((r) => setTimeout(r, ${wait}))`);
    await key('Enter');
    await settled();
    assert.deepEqual([await queued(), (await s.values())[`raised/${first}`], await told()], [THREE, false, 'Meowtchi on Pink Land is back in first place.'], `${wait}`);
    await raiseLater();
  }
  // The last one in the queue: the keyboard goes on to a plus, and a held key opens no window.
  await openWith('plan', { queue: first, own: ['pink-land'] });
  await run('document.querySelector("[data-plan=raised]").focus()');
  await holdEnter();
  assert.deepEqual([await queued(), await window()], ['', '']);
});

test('a held key presses Queue only once too, also where a window comes up, and never answers it', async () => {
  const queueButton = 'document.querySelector("[data-mark=queue]").focus()';
  await openWith('pink-land/meowtchi', { own: ['pink-land'] });
  await run(queueButton);
  await holdEnter();
  assert.equal(await queued(), 'pink-land/meowtchi');
  await run(queueButton);
  await holdEnter();
  assert.equal(await queued(), '');
  // The device is not ticked: the question stays open.
  await openWith('pink-land/meowtchi', { own: ['jade-forest'] });
  await run(queueButton);
  await holdEnter();
  assert.match(await window(), /^Do you have Pink Land/);
  assert.deepEqual(await s.values(), { 'device/jade-forest': true });
  // Cancel, held, does not open it again.
  await run('document.querySelector("dialog [data-keep=close]").focus()');
  await holdEnter();
  assert.equal(await window(), '');
  // In the window with the devices a held key ticks once.
  await openWith('field/land-field/meowtchi', { own: ['pink-land', 'jade-forest'] });
  await run(queueButton);
  await holdEnter();
  await run('document.querySelector("dialog [data-queue]").focus()');
  await holdEnter();
  assert.equal(await queued(), await run('document.querySelector("dialog [data-queue]").dataset.queue'));
});

test('after Take out the keyboard stands on the line that says so, and a held or second key changes nothing', async () => {
  const [first, , third] = THREE.split(' ');
  for (const press of [holdEnter, async () => { await key('Enter'); await key('Enter'); await settled(); }]) {
    await openWith('plan', { queue: THREE, own: ['pink-land'] });
    await run('document.querySelector(".seat:nth-child(2) .dots").click(); document.querySelector("[data-plan=out]").focus()');
    await press();
    assert.deepEqual([await queued(), await told(), await used(), await run('Boolean(document.querySelector("#queue .row"))')], [`${first} ${third}`, 'Kuchipatchi on Jade Forest is out of your queue.', 'P', false]);
  }
  // Held on the dots, the buttons open and stay.
  await run('document.querySelector(".seat .dots").focus()');
  await holdEnter();
  assert.equal(await run('Boolean(document.querySelector("#queue .row"))'), true);
});

test('Undo looks at the save before it writes, also in a browser where tabs cannot send messages', async () => {
  const off = await s.browser.onEveryPage('delete window.BroadcastChannel;');
  try {
    await openWith('plan', { queue: THREE, own: ['pink-land'] });
    await s.press('[data-plan="raised"]');
    // Another tab has deleted the save, and this one does not know it yet.
    await s.empty();
    await s.press('[data-plan="undo"]');
    await settled();
    assert.deepEqual([await s.values(), await told()], [{}, '']);
    // Here it has read the save again.
    for (const change of [() => s.empty(), async () => {
      const kept = await s.kept('save-1');
      kept.entries.queue = entry('pink-land/gumax', 9e12);
      await s.put('save-1', kept);
      await s.put('here', { undo: { visit: 'other', before: {}, after: {} } });
    }]) {
      await openWith('plan', { queue: THREE, own: ['pink-land'] });
      await s.press('[data-plan="raised"]');
      assert.equal(await told(), 'Meowtchi is raised on Pink Land.');
      await change();
      await run('readAgain()');
      assert.deepEqual([await told(), await run('document.querySelector("[data-plan=undo]").offsetHeight')], ['', 0]);
    }
  } finally { await off(); }
  // A tap in the moment in which the line is already meant to go.
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await s.press('[data-plan="raised"]');
  await run('PLAN.forget(); document.querySelector("[data-plan=undo]").click()');
  assert.deepEqual(faults(s.browser), []);
});

test('the line with Undo also goes when another tab deletes, imports or takes back', async () => {
  const file = JSON.stringify(saveOf({ 'raised/pink-land/meowtchi': entry(true, 9), 'device/pink-land': entry(true, 9), queue: entry('pink-land/gumax', 9) }));
  const bring = `offer(new File([${JSON.stringify(file)}], 'a.json')).then(() => { tickAll('file'); importNow(); return new Promise((r) => setTimeout(r, 200)); })`;
  const tab = await s.otherTab(page);
  // A page behind another one is slow.
  await s.browser.send('Page.bringToFront');
  const other = async (work) => {
    await tab.run(work);
    await run('new Promise((r) => setTimeout(r, 300))');
  };
  try {
    for (const work of ['deleteSave(); queue', 'removeAll(); queue', bring, `${bring}.then(() => { undoImport(); return queue; })`]) {
      await openWith('plan', { queue: THREE, own: ['pink-land'] });
      await tab.run('readAgain()');
      await s.press('[data-plan="raised"]');
      await other('setDevice("jade-forest", true)');
      assert.equal(await told(), 'Meowtchi is raised on Pink Land.', 'another change leaves it');
      await other(work);
      assert.equal(await told(), '', work.slice(0, 20));
    }
  } finally {
    await tab.close();
    await s.browser.send('Page.bringToFront');
  }
});

test('leaving the page during a drag ends it, and Plan shows the queue again', async () => {
  await s.browser.size(390, 900);
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  const [x, y] = await middle('.seat:nth-child(1) .dots');
  await touch('touchStart', x, y);
  for (const at of [30, 80, 150]) await touch('touchMove', x + at, y);
  await s.go('pink-land');
  await s.go('plan');
  assert.deepEqual(await seats(), [...THREE.split(' '), '+', '+']);
  await touch('touchEnd');
  await settled();
  assert.deepEqual([await seats(), await run('document.querySelectorAll(".lifted, .moving, .in-use").length'), await queued()], [[...THREE.split(' '), '+', '+'], 0, THREE]);
});

test('a swipe up or down that begins on the dots scrolls the page and opens nothing', async () => {
  await s.browser.size(390, 700);
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await s.press('[data-plan="raised"]');
  await settled();
  await run('scrollTo(0, 0)');
  const line = await told();
  const [x, y] = await run('(() => { const b = document.querySelector(".seat:nth-child(2) .dots").getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()');
  await touch('touchStart', x, y);
  for (let i = 1; i <= 8; i += 1) await touch('touchMove', x + 1, y - i * 18);
  await touch('touchEnd');
  await settled();
  assert.deepEqual([await run('scrollY > 60'), await run('Boolean(document.querySelector("#queue .row"))'), await told()], [true, false, line]);
  // With the mouse it is no tap either.
  await run('scrollTo(0, 0)');
  await mouse('mousePressed', x, y);
  await mouse('mouseMoved', x, y + 40);
  await mouse('mouseReleased', x, y + 40);
  await settled();
  assert.deepEqual([await run('Boolean(document.querySelector("#queue .row"))'), await told()], [false, line]);
});

test('a full queue leaves the keyboard on a row that can be used in the window with the devices', async () => {
  await openWith('field/land-field/meowtchi', { queue: `jade-forest/meowtchi ${FIVE.replace('pink-land/meowtchi ', '')}`, own: ['pink-land', 'jade-forest'] });
  await run('document.querySelector("[data-mark=queue]").focus()');
  await key('Enter');
  await settled();
  assert.equal(await run('document.activeElement.dataset.queue'), 'jade-forest/meowtchi');
});

test('loading Plan again says nothing wrong before the save is there, and keeps the place on the page', async () => {
  await s.browser.size(390, 700);
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await run('scrollTo(0, 872)');
  await run('new Promise((r) => setTimeout(r, 300))');
  await s.browser.reload();
  await settled();
  assert.equal(await run('scrollY'), 872);
  assert.equal(await run('(() => { document.documentElement.classList.add("unsure"); const seen = [...document.querySelectorAll(".plan, .plan *")].filter((e) => getComputedStyle(e).visibility === "visible").length; document.documentElement.classList.remove("unsure"); return seen; })()'), 0);
});

test('Plan says nothing about the queue until a slow browser has given out the save', async () => {
  const off = await s.browser.onEveryPage(`(() => {
    const { get, set } = Object.getOwnPropertyDescriptor(IDBRequest.prototype, 'onsuccess');
    Object.defineProperty(IDBOpenDBRequest.prototype, 'onsuccess', { get, set(f) { set.call(this, (e) => setTimeout(() => f.call(this, e), 1200)); } });
    window.seen = [];
    setInterval(() => {
      const plan = document.querySelector('.plan');
      if (plan && getComputedStyle(plan).visibility === 'visible') seen.push(document.getElementById('plan-hint').textContent.slice(0, 13));
    }, 20);
  })()`);
  try {
    await openWith('plan', { queue: THREE, own: ['pink-land'] });
    await waitFor('seen.length > 5');
    assert.deepEqual(await run('[...new Set(seen)]'), ['The Tamas you']);
  } finally { await off(); }
});

test('the line after Undo names the place that somebody really has, also when another tab has changed the queue', async () => {
  await openWith('plan', { queue: FIVE, own: ['pink-land'] });
  await hold('.seat:nth-child(5) a', 70, 0);
  await run('editQueue((all) => all.slice(0, 1))');
  await s.press('[data-plan="undo"]');
  assert.deepEqual([await queued(), await told()], ['pink-land/meowtchi pink-land/ratchi', 'Ratchi on Pink Land is number 2 now.']);
});

test('Undo of an import does not bring somebody back into the queue who was raised since', async () => {
  await openWith('plan', { queue: 'pink-land/meowtchi pink-land/gumax', own: ['pink-land'] });
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 9), queue: entry('pink-land/ratchi', 9) })));
  await take();
  await s.press('dialog [data-keep="close"]');
  await run('setMarks([["raised/pink-land/meowtchi", true]])');
  await run('undoImport(); queue');
  await settled();
  assert.deepEqual([await queued(), (await s.values())['raised/pink-land/meowtchi']], ['pink-land/gumax', true]);
  // A queue that somebody has changed since stays whole, with raised ones too.
  await openWith('plan', { queue: 'pink-land/meowtchi', own: ['pink-land'] });
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 9), queue: entry('pink-land/ratchi', 9) })));
  await take();
  await s.press('dialog [data-keep="close"]');
  await run('setMarks([["raised/pink-land/ratchi", true]])');
  await run('editQueue(() => ["pink-land/ratchi", "pink-land/gumax"])');
  await run('undoImport(); queue');
  await settled();
  assert.equal(await queued(), 'pink-land/ratchi pink-land/gumax');
});

test('the place for what has just happened is there before the words, so that a screen reader hears them', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  assert.deepEqual(await run('(() => { const p = document.querySelector(".undo-line [role=status]"); window.place = p; return [p.textContent, getComputedStyle(p).display !== "none" && getComputedStyle(p.parentElement).display !== "none", p.parentElement.offsetHeight]; })()'), ['', true, 0]);
  await s.press('[data-plan="raised"]');
  assert.deepEqual(await run('[window.place.isConnected, window.place.textContent]'), [true, 'Meowtchi is raised on Pink Land.']);
});

test('who stands on an open Plan falls asleep at 19 and wakes up at 6', { skip: pictures }, async () => {
  for (const [moment, later] of [['2026-12-20T18:59:58', true], ['2026-12-20T05:59:58', false]]) {
    const end = await s.browser.clock(moment);
    try {
      await openWith('plan', { queue: THREE, own: ['pink-land'] });
      const asleep = () => run('document.querySelectorAll(".seat .resident.asleep").length');
      assert.equal(await asleep(), later ? 0 : 3, moment);
      await waitFor(`document.querySelectorAll(".seat .resident.asleep").length === ${later ? 3 : 0}`);
    } finally { await end(); }
  }
});

test('what is wrong in a saved queue is left out, and the rest stays in its order', async () => {
  await openWith('plan', { queue: 'pink-land/nobody jade-forest/kuchipatchi jade-forest/kuchipatchi neon-planets/bbmarutchi pink-land/meowtchi <b> pink-land/gumax pink-land/ratchi pink-land/pochitchi blue-water/meowtchi' });
  assert.deepEqual(await seats(), ['jade-forest/kuchipatchi', 'pink-land/meowtchi', 'pink-land/gumax', 'pink-land/ratchi', 'pink-land/pochitchi']);
  // Such a queue in a file says nothing about the own one.
  await openWith('plan', { queue: THREE });
  for (const value of [true, 7, { a: 1 }]) {
    await s.bring(s.file(saveOf({ queue: entry(value, 9) })));
    assert.match(await window(), /There is nothing to import/);
    await s.press('dialog [data-keep="close"]');
  }
  for (const value of [true, 7, { a: 1 }, 'x'.repeat(201)]) {
    await s.put('save-1', saveOf({ queue: entry(value, 5) }));
    await s.browser.open(`${page}#plan`);
    assert.deepEqual(await seats(), ['+', '+', '+', '+', '+']);
    assert.deepEqual(faults(s.browser), []);
  }
  // The five longest still fit into an entry.
  const longest = await run('Math.max(...[...MARKS].filter((m) => m.startsWith("raised/")).map((m) => m.length - 7).sort((a, b) => b - a).slice(0, 5)) * 5 + 4');
  assert.ok(longest <= 200, `${longest}`);
});

test('on import the queue is one line: the one of the file or the own one, and a file without one says nothing', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land'] });
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 9), queue: entry('pink-land/ratchi', 9) })));
  assert.match(await window(), /Your queue Meowtchi on Pink Land, Kuchipatchi on Jade Forest, Shyontchi on Neon Planets Ratchi on Pink Land Cancel/);
  await take();
  assert.equal(await queued(), 'pink-land/ratchi');
  await s.press('[data-keep="undo"]');
  assert.deepEqual([await queued(), await seats()], [THREE, [...THREE.split(' '), '+', '+']]);
  await s.press('dialog [data-keep="close"]');
  // An empty queue in the file is one too.
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 9), queue: entry('', 9) })));
  assert.match(await window(), /Shyontchi on Neon Planets Empty Cancel/);
  await s.press('[data-side="app"]');
  await take('custom');
  assert.equal(await queued(), THREE);
  await s.press('dialog [data-keep="close"]');
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 9), queue: entry('', 9) })));
  await take();
  assert.equal(await queued(), '');
  await s.press('dialog [data-keep="close"]');
  await run(`editQueue(() => ${JSON.stringify(THREE.split(' '))})`);
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 9) })));
  assert.match(await window(), /There is nothing to import/);
  await s.press('dialog [data-keep="close"]');
  // Nothing of a text in a file gets into the page as it is.
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 9), queue: entry('<img/src=x> pink-land/gumax', 9) })));
  assert.equal(await run('document.querySelectorAll("dialog img").length'), 0);
});

test('a file of 1.8.0 leaves the queue as it is, apart from whom it has raised, and Undo brings them back', async () => {
  await openWith('plan', { queue: THREE, own: ['pink-land', 'neon-planets'] });
  await s.bring(join(root, 'tests/saves/1.8.0.json'));
  assert.doesNotMatch(await window(), /Your queue/);
  await take();
  const v = await s.values();
  assert.deepEqual([v.queue, v['raised/pink-land/meowtchi'], v['raised/jade-forest/kuchipatchi'], v.birthday], ['neon-planets/shyontchi', true, true, '08-24']);
  await s.press('[data-keep="undo"]');
  const w = await s.values();
  assert.deepEqual([w.queue, w['raised/pink-land/meowtchi'], w.birthday], [THREE, undefined, undefined]);
  // A save of 1.8.0 that was there before opens with everything in it.
  await s.press('dialog [data-keep="close"]');
  const old = JSON.parse(readFileSync(join(root, 'tests/saves/1.8.0.json'), 'utf8'));
  await s.put('save-1', old);
  await s.browser.open(`${page}#pink-land`);
  await hold('a[href="#pink-land/gumax"]');
  const now = await s.kept('save-1');
  assert.deepEqual(now, { ...old, entries: { ...old.entries, queue: now.entries.queue } });
  assert.equal(now.entries.queue.value, 'pink-land/gumax');
});

test('a file keeps its whole queue, also with somebody in it who is raised already', async () => {
  await openWith('plan', { queue: 'jade-forest/kuchipatchi' });
  const file = s.file(saveOf({ 'raised/pink-land/meowtchi': entry(true, 9), queue: entry('pink-land/meowtchi', 9) }));
  await s.bring(file);
  await take();
  assert.equal(await queued(), 'pink-land/meowtchi');
  await s.press('dialog [data-keep="close"]');
  await s.bring(file);
  assert.match(await window(), /There is nothing to import/);
});

test('when nothing can be saved, a window says so at the first one in the queue, and the page goes on', async () => {
  await openWith('pink-land/meowtchi', { own: ['pink-land'] });
  await run('IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); }; 0');
  await s.press('[data-mark="queue"]');
  assert.equal(await window(), 'This browser does not let the app save. What you tick, enter or queue is gone when you close the page. Close');
  await s.press('dialog [data-keep="close"]');
  assert.equal(await s.said('[data-mark="queue"]'), 'Take out');
  await s.go('plan');
  assert.equal((await seats())[0], 'pink-land/meowtchi');
});

test('the page Plan and all its windows fit from 320 wide up, can be read in both looks, and have buttons that are big enough', async () => {
  const LONG = 'orange-tropics/tropical-potsunentchi white-glacier/tropical-potsunentchi neon-planets/kuromametchi orange-tropics/tropical-meowtchi pink-land/chodracotchi';
  for (const width of [320, 360, 390, 768, 1200]) {
    await s.browser.size(width, 800);
    for (const queue of [LONG, THREE]) {
      await openWith('plan', { queue, own: ['pink-land'] });
      await run('document.querySelector(".seat:nth-child(2) .dots").click(); document.querySelectorAll("details").forEach((d) => { d.open = true; }); 0');
      const wrong = await run(`(() => {
        const out = [];
        if (document.documentElement.scrollWidth > document.documentElement.clientWidth) out.push('the page is too wide');
        for (const e of document.querySelectorAll('.plan button, .plan summary, .seat a')) { const b = e.getBoundingClientRect(); if (b.width && (b.height < 44 || b.width < 44)) out.push('small: ' + (e.innerText || e.ariaLabel)); }
        for (const e of document.querySelectorAll('.seat b, .seat a > span:last-child, .plan .button')) if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') out.push('too long: ' + e.innerText);
        for (const seat of document.querySelectorAll('.seat')) for (const e of seat.querySelectorAll('b, a > span')) { const [a, b] = [e.getBoundingClientRect(), seat.getBoundingClientRect()]; if (a.left < b.left - 0.5 || a.right > b.right + 0.5) out.push('leaves its place: ' + e.innerText); }
        return out;
      })()`);
      assert.deepEqual(wrong, [], `${width}`);
    }
  }
  // The windows, the narrowest first.
  const LEAVES = '(() => { const w = document.querySelector("dialog"); const box = w.getBoundingClientRect(); return [w.scrollWidth > w.clientWidth, box.left < 0 || box.right > innerWidth, ...[...w.querySelectorAll("button, a, p, h2, span")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.left < box.left - 1 || b.right > box.right + 1); }).map((e) => e.innerText)]; })()';
  for (const width of [320, 390]) {
    await s.browser.size(width, 700);
    for (const [name, own, queue, ask] of [
      ['no device', [], '', 'PLAN.press("tropical-potsunentchi", CHARACTERS.get("tropical-potsunentchi").on)'],
      ['none that fits', ['pink-land'], '', 'PLAN.press("tropical-potsunentchi", CHARACTERS.get("tropical-potsunentchi").on)'],
      ['a newcomer', ['pink-land'], '', 'PLAN.press("shyontchi", CHARACTERS.get("shyontchi").on)'],
      ['the devices', ['orange-tropics', 'white-glacier'], '', 'PLAN.press("tropical-potsunentchi", CHARACTERS.get("tropical-potsunentchi").on)'],
      ['full', ['pink-land'], FIVE, 'PLAN.press("chodracotchi", CHARACTERS.get("chodracotchi").on)'],
      ['a plus', ['pink-land', 'orange-tropics', 'white-glacier', 'neon-planets'], '', 'document.querySelector(".free button").click()'],
    ]) {
      await openWith(name === 'a plus' ? 'plan' : 'all-fields', { queue, own });
      await run(`${ask}; 0`);
      assert.ok(await window(), name);
      assert.deepEqual(await run(LEAVES), [false, false], `${width} ${name}`);
    }
    await openWith('orange-tropics');
    await hold('a[href="#orange-tropics/tropical-meowtchi"]');
    assert.match(await window(), /^Do you have Orange Tropics/);
    assert.deepEqual(await run(LEAVES), [false, false], `${width}`);
  }
  // In the table of an import the long names stay inside their boxes.
  await s.browser.size(320, 700);
  await openWith('plan', { queue: LONG });
  await s.bring(s.file(saveOf({ queue: entry(THREE, 9) })));
  assert.deepEqual(await run('[...document.querySelectorAll("dialog .pickbox, dialog td")].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.innerText)'), []);
  assert.equal(await run('[...document.querySelectorAll("dialog .pickbox")].every((e) => e.offsetWidth > 60 && e.offsetHeight > 60)'), true, 'both queues can be seen');
  await s.press('dialog [data-keep="ask-app"]');
  await s.press('dialog [data-keep="yes"]');
  const LIGHT = (rgb) => { const [r, g, b] = rgb.match(/[\d.]+/g).map((n) => { const c = n / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  await openWith('plan', { queue: THREE, own: ['pink-land'], marks: THREE.split(' ').map((pair) => `raised/${pair}`) });
  await run('document.querySelector(".seat:nth-child(2) .dots").click()');
  for (const look of ['light', 'dark']) {
    await run(`setLook('${look}')`);
    await new Promise((r) => setTimeout(r, 400));
    const colours = await run(`['.seat a > span', '.seat b', '.seat.in-use b', '.seat.in-use a > span:last-child', '.whose', '.stage-steps li', '.stage-steps h3', '.plan > .hint', '#queue .button'].map((q) => {
      const e = document.querySelector(q);
      let back = e; while (back && /, 0\\)$|^transparent$/.test(getComputedStyle(back).backgroundColor)) back = back.parentElement;
      return [q, getComputedStyle(e).color, getComputedStyle(back ?? document.body).backgroundColor];
    })`);
    for (const [what, front, back] of colours) {
      const [a, b] = [LIGHT(front), LIGHT(back)].sort((x, y) => y - x);
      assert.ok((a + 0.05) / (b + 0.05) >= 4.5, `${look} ${what} ${front} on ${back}`);
    }
  }
});

test('with less motion nothing glides, and dragging still works', async () => {
  await s.browser.stillness(true);
  try {
    await openWith('plan', { queue: THREE, own: ['pink-land'] });
    await s.press('[data-plan="raised"]');
    assert.equal(await run('document.querySelectorAll(".leaving").length + document.getAnimations().length'), 0);
    const [x, y] = await middle('.seat:nth-child(1) .dots');
    const [there] = await middle('.seat:nth-child(2) .dots');
    for (const [type, at] of [['mousePressed', x], ['mouseMoved', (x + there) / 2], ['mouseMoved', there], ['mouseReleased', there]]) await mouse(type, at, y);
    await settled();
    assert.equal(await queued(), 'neon-planets/shyontchi jade-forest/kuchipatchi');
  } finally { await s.browser.stillness(false); }
});
