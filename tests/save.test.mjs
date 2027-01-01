// What one ticks and enters, kept in the browser: saving, two tabs, and what happens when something is wrong.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { openSaves, entry, saveOf, faults, page, VERSIONS } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(() => s.fresh());

test('a ticked device stays ticked, comes first the next time, and opens its version as before', async () => {
  assert.deepEqual(await s.order(), [...VERSIONS, 'my-lab']);
  await s.press('[data-own="jade-forest"]');
  await s.press('[data-own="neon-planets"]');
  assert.deepEqual(await s.order(), [...VERSIONS, 'my-lab'], 'nothing moves away under the finger');
  assert.equal(await s.browser.run('location.hash'), '');
  await s.browser.reload();
  const first = ['jade-forest', 'neon-planets'];
  assert.deepEqual(await s.order(), [...first, ...VERSIONS.filter((v) => !first.includes(v)), 'my-lab']);
  assert.deepEqual(await s.ticked(), first);
  await s.press('[data-own="jade-forest"]');
  await s.browser.reload();
  assert.deepEqual(await s.ticked(), ['neon-planets']);
  await s.browser.click('Pink Land');
  assert.equal(await s.browser.run('location.hash'), '#pink-land');
  assert.deepEqual(faults(s.browser), []);
});

test('the box to tick is big, beside the name, and says what it is for', async () => {
  for (const width of [320, 390, 820, 1200]) {
    await s.browser.size(width);
    const bad = await s.browser.run(`[...document.querySelectorAll('.check')].filter((b) => {
      const c = b.getBoundingClientRect(); const row = b.parentNode.getBoundingClientRect();
      const words = document.createRange(); words.selectNodeContents(b.parentNode.querySelector('b')); const name = words.getBoundingClientRect();
      return c.width < 44 || c.height < 44 || c.left < name.right || c.right > row.right || c.top < row.top || c.bottom > row.bottom;
    }).length`);
    assert.equal(bad, 0, String(width));
  }
  assert.equal(await s.browser.run('document.querySelector(".check").getAttribute("aria-label")'), 'I have Pink Land');
  assert.match(await s.said('#device'), /^Choose your device Tick the ones you have\. Pink Land/);
});

test('the words about ticking stand beside the headline on a computer, and below it on a phone', async () => {
  for (const [width, beside] of [[390, false], [1000, true], [1200, true], [1600, true]]) {
    await s.browser.size(width);
    const r = await s.browser.run(`(() => {
      const [head, words, other] = ['#device h2', '#device .hint', '#place h2'].map((e) => document.querySelector(e).getBoundingClientRect());
      const lists = ['.versions', '.lands'].map((e) => Math.round(document.querySelector(e).getBoundingClientRect().top));
      return { beside: words.left > head.right && words.top < head.bottom && words.bottom > head.top, oneLine: words.height < 30, level: lists[0] === lists[1] };
    })()`);
    assert.deepEqual(r, { beside, oneLine: true, level: beside }, String(width));
  }
});

test('the calendar and its button fit the ticked devices', async () => {
  const end = await s.browser.clock('2026-06-19T08:00', 'Europe/Warsaw');
  await s.browser.open(page);
  assert.equal(await s.said('#next'), 'Calendar Meteor shower Blackholetchi in 1 h');
  await s.press('[data-own="neon-planets"]');
  assert.equal(await s.said('#next'), 'Calendar Blackholetchi in 1 h');
  await s.browser.open(`${page}#calendar`);
  assert.match(await s.said('#soon'), /Blackholetchi/);
  assert.doesNotMatch(await s.said('#soon'), /Meteor/);
  await end();
});

test('the birthday is saved with day and month, stands in the calendar, and can be taken away', async () => {
  const end = await s.browser.clock('2026-03-01T08:00', 'Europe/Warsaw');
  await s.browser.open(`${page}#calendar`);
  assert.match(await s.said('#birthday'), /^Your birthday Day and month are enough\. It then stands in the calendar\./);
  await s.choose('birth-day', '2');
  assert.deepEqual(await s.values(), {});
  await s.choose('birth-month', '3');
  assert.deepEqual(await s.values(), { birthday: '03-02' });
  assert.match(await s.said('.nextup'), /^Next event Tomorrow, Monday 2 March .+ Your birthday Your Tamagotchi and a Shirotama sing to you\.$/);
  await s.browser.reload();
  assert.deepEqual(await s.birthLists(), ['2', '3']);
  await s.choose('birth-month', '');
  assert.deepEqual(await s.values(), { birthday: '' });
  assert.doesNotMatch(await s.said('.nextup'), /Your birthday/);
  assert.deepEqual(await s.birthLists(), ['', '']);
  await end();
});

test('a day the month does not have cannot be chosen, and 29 February says what happens in other years', async () => {
  await s.browser.open(`${page}#calendar`);
  await s.choose('birth-month', '3');
  await s.choose('birth-day', '31');
  await s.choose('birth-month', '2');
  // The day has to be chosen anew, and until then the old birthday counts.
  assert.deepEqual(await s.values(), { birthday: '03-31' });
  assert.deepEqual(await s.browser.run('[document.getElementById("birth-day").value, document.getElementById("birth-day").options.length]'), ['', 30]);
  await s.choose('birth-day', '29');
  assert.deepEqual(await s.values(), { birthday: '02-29' });
  assert.match(await s.said('#birthday'), /In other years it stands on 28 February\./);
  await s.choose('birth-day', '28');
  assert.doesNotMatch(await s.said('#birthday'), /In other years/);
});

test('two tabs do not overwrite each other, and each shows what the other one ticks', async () => {
  const tab = await s.otherTab(page);
  try {
    // Both at once, many times, with nothing in between.
    const many = (devices) => `(async () => { for (let i = 0; i < 15; i += 1) for (const d of ${JSON.stringify(devices)}) setDevice(d, i % 2 === 0); await queue; return true; })()`;
    await Promise.all([s.browser.run(many(['pink-land', 'blue-water'])), tab.run(many(['purple-sky', 'jade-forest']))]);
    assert.deepEqual(await s.values(), Object.fromEntries(VERSIONS.slice(0, 4).map((d) => [`device/${d}`, true])));
    for (const see of [s.browser.run, tab.run]) await tab.until(async () => (await see('document.querySelectorAll(".check[aria-pressed=true]").length')) === 4, 'both tabs to show all four');
  } finally { await tab.close(); }
});

const NOT_SAVED = 'This browser does not let the app save. What you tick, enter or queue is gone when you close the page.';
test('when the browser allows no saving, the app says so and goes on until the page is closed', async () => {
  const end = await s.browser.onEveryPage('IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); };');
  try {
    await s.browser.open(page);
    assert.ok((await s.said('#device')).endsWith(NOT_SAVED));
    await s.press('[data-own="pink-land"]');
    await s.press('[data-own="blue-water"]');
    assert.deepEqual(await s.ticked(), ['pink-land', 'blue-water']);
    await s.go('calendar');
    assert.ok((await s.said('#birthday')).endsWith(NOT_SAVED));
    await s.choose('birth-day', '2');
    await s.choose('birth-month', '3');
    await s.go('');
    assert.deepEqual(await s.ticked(), ['pink-land', 'blue-water']);
    assert.deepEqual(faults(s.browser), []);
  } finally { await end(); }
  await s.browser.open(page);
  assert.deepEqual(await s.ticked(), []);
  assert.doesNotMatch(await s.said('#device'), /does not let/);
});

test('a change that cannot be written is told, and written with the next one that can', async () => {
  await s.browser.run('window.real = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = () => { throw new DOMException("full", "QuotaExceededError"); }; 0');
  await s.press('[data-own="pink-land"]');
  assert.ok((await s.said('#device')).endsWith(NOT_SAVED));
  await s.browser.run('IDBObjectStore.prototype.put = window.real; 0');
  assert.deepEqual(await s.values(), {});
  await s.press('[data-own="blue-water"]');
  assert.deepEqual(await s.values(), { 'device/pink-land': true, 'device/blue-water': true });
  assert.doesNotMatch(await s.said('#device'), /does not let/);
});

test('a save from a newer version is never written to', async () => {
  for (const [key, record] of [['save-2', { anything: 1 }], ['save-1', { ...saveOf({ 'device/pink-land': entry(true, 5) }), format: 2 }]]) {
    await s.empty();
    await s.put(key, record);
    await s.browser.open(page);
    assert.match(await s.said('#device'), /This save comes from a newer version of the app\. Load the page again\. If that does not help, you have opened an old copy of the app\.$/);
    await s.press('[data-own="blue-water"]');
    assert.deepEqual(await s.ticked(), []);
    assert.deepEqual(await s.keys(), [key]);
    assert.deepEqual(await s.kept(key), record);
    assert.equal(await s.browser.run('document.querySelector("[data-keep=delete]")'), null);
  }
});

test('a save that cannot be read is kept aside and told, and deleting names it', async () => {
  for (const record of ['nonsense', { app: 'paradise-companion', format: 1, entries: [1] }]) {
    await s.empty();
    await s.put('save-1', record);
    await s.browser.open(page);
    assert.match(await s.said('.foot'), /Your save could not be read\. The app has kept it and started a new one\. If you have a save file, import it\. Export the unreadable save/);
    await s.press('[data-own="blue-water"]');
    const aside = (await s.keys()).find((k) => k.startsWith('unread-'));
    assert.deepEqual((await s.kept(aside)).raw, record);
    assert.deepEqual(await s.values(), { 'device/blue-water': true });
    await s.browser.reload();
    assert.match(await s.said('.foot'), /could not be read/);
  }
  await s.press('[data-keep="delete"]');
  assert.match(await s.said('.foot'), /The save that could not be read is deleted too\./);
});

test('one bad entry does not spoil the rest, and what this version does not know stays', async () => {
  const record = { ...saveOf({ 'device/pink-land': entry(true, 5), 'device/blue-water': entry('yes', 5), birthday: entry('13-45', 5), 'favourite/meowtchi': { value: true, at: 5, more: 'x' }, 'device/purple-sky': 7 }), later: [1] };
  await s.put('save-1', record);
  await s.browser.open(page);
  assert.deepEqual(await s.ticked(), ['pink-land']);
  await s.press('[data-own="jade-forest"]');
  const now = await s.kept('save-1');
  assert.equal(now.entries['device/jade-forest'].value, true);
  assert.deepEqual(now.later, [1]);
  for (const [key, value] of Object.entries(record.entries)) assert.deepEqual(now.entries[key], value, key);
});

test('a change is always later than the one before it, also with a clock that went back', async () => {
  const future = Date.now() + 5e9;
  await s.put('save-1', saveOf({ 'device/pink-land': entry(true, future) }));
  await s.browser.open(page);
  await s.press('[data-own="pink-land"]');
  assert.deepEqual((await s.kept('save-1')).entries['device/pink-land'], entry(false, future + 1));
});

test('the save can be deleted after one more question, and the look goes with it', async () => {
  assert.equal(await s.browser.run('document.querySelector("[data-keep=delete]")'), null);
  await s.press('#look');
  await s.press('[data-own="pink-land"]');
  await s.press('[data-keep="delete"]');
  assert.match(await s.said('.foot'), /Delete everything you have saved in this browser\? This cannot be undone here\. With a save file you exported earlier you can bring it back\. Delete Cancel/);
  await s.press('[data-keep="no"]');
  assert.deepEqual(await s.ticked(), ['pink-land']);
  await s.press('[data-keep="delete"]');
  await s.press('[data-keep="gone"]');
  assert.match(await s.said('.foot'), /Deleted\. Nothing you ticked, entered, queued or set is saved in this browser any more\./);
  assert.deepEqual([await s.ticked(), await s.keys(), await s.browser.run('localStorage["paradise-look"] ?? null')], [[], [], null]);
});

test('the site leads to its https address, and a copy does not', async () => {
  const leads = (address) => s.browser.run(`secureAddress(${JSON.stringify(address)})`);
  assert.equal(await leads('http://paradise-companion.mk-compute.com/#pink-land'), 'https://paradise-companion.mk-compute.com/#pink-land');
  for (const other of ['https://paradise-companion.mk-compute.com/', 'http://paradise-companion.mk-compute.com.example/', 'http://127.0.0.1:8080/paradise-companion/', 'http://localhost/', 'file:///C:/paradise-companion.mk-compute.com/index.html', 'http://192.168.0.2/paradise-companion.mk-compute.com/']) assert.equal(await leads(other), '', other);
});

test('what depends on the save stays hidden until it has been read, and not for longer than half a second', async () => {
  await s.put('save-1', saveOf({ 'device/neon-planets': entry(true, 5) }));
  // Nothing here measures how long the computer takes. The page itself notes how the list looks at each moment that counts.
  const look = 'const list = () => { const l = document.querySelector(".versions"); return [getComputedStyle(l).visibility, l.querySelector(".version").dataset.version]; };';
  // The save comes when the page gives it on with `come`, and `opened` runs when the app asks for its storage for the first time.
  // `first` is how the list looks at the moment it is no longer hidden.
  const late = (opened) => s.browser.onEveryPage(`{ ${look} window.noted = {};
    new MutationObserver(() => { if (noted.asked && !document.documentElement.classList.contains('waiting')) noted.first ??= list(); }).observe(document, { subtree: true, attributeFilter: ['class'] });
    const wait = window.setTimeout; const open = IDBFactory.prototype.open;
    IDBFactory.prototype.open = function (...a) { const made = open.apply(this, a); const first = !noted.asked; noted.asked ??= list();
      if (first) { const come = () => { noted.before = list(); made.later({ target: made }); }; let took; const has = new Promise((r) => { took = r; }); made.addEventListener('success', () => took());
        Object.defineProperty(made, 'onsuccess', { set(f) { this.later = f; } }); (${opened})(() => has.then(come), wait, list); }
      return made; }; }`);
  // Without the timer that shows everything after half a second, only the save can bring the list, in its final order at once.
  let end = await late('(come, wait) => wait(come, 50)');
  const still = await s.browser.onEveryPage('{ const real = window.setTimeout; window.setTimeout = (f, ms, ...more) => (ms === 500 ? 0 : real(f, ms, ...more)); }');
  try {
    await s.browser.open(page);
    assert.deepEqual(await s.browser.run('[noted.asked[0], noted.before[0]]'), ['hidden', 'hidden']);
    assert.deepEqual(await s.browser.run('noted.first'), ['visible', 'neon-planets']);
  } finally { await still(); await end(); }
  // A save that takes longer: 0.6 seconds after the app has asked for it, the list is there without it.
  end = await late('(come, wait, list) => wait(() => { noted.soon = list(); come(); }, 600)');
  try {
    await s.browser.open(page);
    await s.browser.run('new Promise((r) => { const t = setInterval(() => { if (noted.before) { clearInterval(t); r(); } }, 10); })');
    assert.deepEqual(await s.browser.run('[noted.asked[0], noted.soon[0]]'), ['hidden', 'visible']);
  } finally { await end(); }
});

test('a tab that comes back into view shows what has been saved since', async () => {
  await s.put('save-1', saveOf({ 'device/neon-planets': entry(true, 5) }));
  assert.deepEqual(await s.ticked(), []);
  await s.browser.run('document.dispatchEvent(new Event("visibilitychange")); new Promise((r) => setTimeout(r, 0)).then(() => queue)');
  assert.deepEqual(await s.ticked(), ['neon-planets']);
});

const ROOM = 'IDBObjectStore.prototype.put = window.real; 0';
const comeBack = () => s.browser.run('document.dispatchEvent(new Event("visibilitychange")); new Promise((r) => setTimeout(r, 0)).then(() => queue)');

test('what could not be written stays told when the tab comes back, and is written as soon as that works', async () => {
  // The storage can be read, but has no room for a save.
  await s.browser.run('window.real = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = function (x, name) { if (name === "save-1") throw new DOMException("full", "QuotaExceededError"); return window.real.call(this, x, name); }; 0');
  await s.press('[data-own="pink-land"]');
  await comeBack();
  assert.ok((await s.said('#device')).endsWith(NOT_SAVED));
  assert.deepEqual(await s.ticked(), ['pink-land']);
  await s.browser.run(ROOM);
  await comeBack();
  assert.deepEqual(await s.values(), { 'device/pink-land': true });
  assert.doesNotMatch(await s.said('#device'), /does not let/);
});

test('a storage that never answers is told like one that is blocked', async () => {
  const end = await s.browser.onEveryPage('IDBFactory.prototype.open = () => ({});');
  try {
    await s.browser.open(page);
    await s.browser.run('document.querySelector("[data-own=pink-land]").click()');
    await s.browser.run('new Promise((r) => { const t = setInterval(() => { if (document.querySelector(".note").textContent) { clearInterval(t); r(); } }, 50); setTimeout(r, 12000); })');
    assert.ok((await s.said('#device')).endsWith(NOT_SAVED));
    assert.deepEqual(await s.ticked(), ['pink-land']);
  } finally { await end(); }
});

test('after deleting, the next tick ends the message, and the keyboard stays in the footer', async () => {
  await s.press('[data-own="pink-land"]');
  await s.press('[data-keep="delete"]');
  await s.press('[data-keep="gone"]');
  assert.equal(await s.browser.run('document.activeElement.dataset.keep'), 'export');
  await s.press('[data-own="blue-water"]');
  assert.doesNotMatch(await s.said('.foot'), /Deleted/);
  assert.deepEqual(await s.values(), { 'device/blue-water': true });
});

test('a tick in the same moment as deleting is kept', async () => {
  await s.press('[data-own="pink-land"]');
  await s.press('[data-keep="delete"]');
  await s.browser.run('(async () => { document.querySelector("[data-keep=gone]").click(); document.querySelector("[data-own=blue-water]").click(); await new Promise((r) => setTimeout(r, 0)); await queue; })()');
  assert.deepEqual(await s.values(), { 'device/blue-water': true });
  assert.deepEqual(await s.ticked(), ['blue-water']);
});

test('when a newer version has saved since, nothing is deleted and the app says so', async () => {
  await s.press('[data-own="pink-land"]');
  await s.press('[data-keep="delete"]');
  await s.put('save-2', { anything: 1 });
  await s.press('[data-keep="gone"]');
  assert.doesNotMatch(await s.said('.foot'), /Deleted/);
  assert.match(await s.said('#device'), /This save comes from a newer version of the app/);
  assert.deepEqual((await s.keys()).filter((k) => k.startsWith('save-')), ['save-1', 'save-2']);
});

test('the calendar opens on the day of the next event, also when that is the birthday', async () => {
  const end = await s.browser.clock('2026-03-01T08:00', 'Europe/Warsaw');
  await s.put('save-1', saveOf({ birthday: entry('03-02', 5) }));
  await s.browser.open(`${page}#calendar`);
  await end();
  assert.match(await s.said('.picked'), /^Monday 2 March Your birthday/);
  assert.equal(await s.said('.day[aria-pressed="true"]'), '2');
});

test('when nothing could be deleted, a window says why on every page', async () => {
  for (const [spoil, words] of [
    [() => s.put('save-2', { anything: 1 }), /^This save comes from a newer version of the app\./],
    [() => s.browser.run('IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); }; 0'), /^The browser did not let the app delete your save\. Nothing was changed\. Close$/],
  ]) {
    await s.fresh();
    await s.press('[data-own="pink-land"]');
    await s.browser.open(`${page}#pink-land`);
    await s.press('[data-keep="delete"]');
    await spoil();
    await s.press('[data-keep="gone"]');
    assert.match(await s.said('dialog'), words);
    assert.doesNotMatch(await s.said('.foot'), /Delete everything|Deleted/);
    assert.equal((await s.keys().catch(() => ['save-1'])).includes('save-1'), true);
  }
});

test('a slow deletion does not take the keyboard from where one has gone', async () => {
  await s.press('[data-own="pink-land"]');
  await s.press('[data-keep="delete"]');
  await s.browser.run('(async () => { document.querySelector("[data-keep=gone]").click(); document.querySelector("#next").focus(); await new Promise((r) => setTimeout(r, 0)); await queue; })()');
  assert.equal(await s.browser.run('document.activeElement.id'), 'next');
});

test('a storage that answers late loses nothing', async () => {
  await s.put('save-1', saveOf({ 'device/neon-planets': entry(true, 5) }));
  const end = await s.browser.onEveryPage(`{ const open = IDBFactory.prototype.open; window.wait = 4000;
    IDBFactory.prototype.open = function (...a) { const made = open.apply(this, a); let f; made.addEventListener('success', () => setTimeout(() => f(), window.wait)); Object.defineProperty(made, 'onsuccess', { set(x) { f = x; } }); return made; }; }`);
  try {
    await s.browser.open(page);
    await s.browser.run('document.querySelector("[data-own=pink-land]").click(); new Promise((r) => setTimeout(r, 500))');
    await s.browser.run('window.wait = 0; queue.then(() => readAgain())');
    assert.deepEqual(await s.values(), { 'device/neon-planets': true, 'device/pink-land': true });
    assert.deepEqual((await s.ticked()).sort(), ['neon-planets', 'pink-land']);
  } finally { await end(); }
});

test('on a slow storage a tap does what the box shows, and what is saved shows as soon as it is read', async () => {
  await s.put('save-1', saveOf({ 'device/pink-land': entry(true, 5) }));
  const end = await s.browser.onEveryPage(`{ const open = IDBFactory.prototype.open;
    IDBFactory.prototype.open = function (...a) { const made = open.apply(this, a); let f; made.addEventListener('success', () => setTimeout(() => f(), 800)); Object.defineProperty(made, 'onsuccess', { set(x) { f = x; } }); return made; }; }`);
  try {
    await s.browser.open(page);
    const box = 'document.querySelector("[data-own=pink-land]").getAttribute("aria-pressed")';
    // Between the reading and the try of writing.
    await s.browser.run('new Promise((r) => { const t = setInterval(() => { if (valueOf("device/pink-land")) { clearInterval(t); r(); } }, 5); setTimeout(r, 4000); })');
    const before = await s.browser.run(box);
    await s.press('[data-own="pink-land"]');
    assert.equal((await s.values())['device/pink-land'], before !== 'true');
    assert.equal(before, 'true');
  } finally { await end(); }
});
