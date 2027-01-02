// Export Save and Import Save, the windows, and the words on an iPhone.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { openSaves, entry, saveOf, faults, page, root } from './saves.mjs';

const old = join(root, 'tests/saves/1.4.0.json');
const TITLE = 'The app and the save file are different To pick by yourself, tick for each line what you want to have, then tap Load Custom. In the app now In the save file';
const HEAD = `${TITLE} 12 December 2026`;
const SIDES = 'Cancel Keep the app as it is. Load Custom Take what you ticked. Continue Overwrite the app data with the save file.';
// Continue asks once more.
const take = async () => { await s.press('[data-keep="ask-file"]'); await s.press('[data-keep="yes"]'); };
const DONE = 'Done. The app is now the same as the save file.';
let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(() => s.fresh());

test('Export Save gives a file with everything saved, also under the rule of the page', async () => {
  await s.browser.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: s.folder });
  assert.match(await s.said('.foot'), /^Your save What you tick, enter, queue or set in this app is saved only in this browser on this device\. What you do on the page Simulation is not saved\. Export Save gives you a copy as a file, which you can also import on another device\. Export Save Import Save You have not used Export Save yet\. Facts from/);
  await s.press('[data-keep="export"]');
  assert.match(await s.said('.foot'), /There is nothing to export yet\./);
  await s.press('[data-own="pink-land"]');
  await s.put('save-1', { ...(await s.kept('save-1')), later: 'kept' });
  await s.browser.reload();
  await s.press('[data-keep="export"]');
  const day = await s.browser.run('(() => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-"); })()');
  const files = () => readdirSync(s.folder).filter((f) => /^paradise-save.*\.json$/.test(f));
  for (let i = 0; i < 200 && !files().length; i += 1) await new Promise((r) => setTimeout(r, 25));
  const [name] = files();
  assert.match(name, new RegExp(`^paradise-save-${day}-\\d{6}\\.json$`));
  const made = JSON.parse(readFileSync(join(s.folder, name), 'utf8'));
  assert.ok(Math.abs(new Date(made.saved) - (await s.browser.run('Date.now()'))) < 60000);
  assert.deepEqual([made.app, made.format, made.later, made.entries['device/pink-land'].value], ['paradise-companion', 1, 'kept', true]);
  assert.match(await s.said('.foot'), /You last used Export Save today\./);
  assert.deepEqual(files(), [name]);
  assert.deepEqual(faults(s.browser), []);
});

test('the name of a file has the date and the time, so that two of one day are not the same', async () => {
  const end = await s.browser.onEveryPage(`{ const Real = Date; let now = new Real(2026, 11, 22, 8, 4, 9).getTime();
    window.later = (ms) => { now += ms; };
    window.Date = class extends Real { constructor(...a) { if (a.length) super(...a); else super(now); } static now() { return now; } };
    HTMLAnchorElement.prototype.click = function () { (window.gave ??= []).push(this.download); }; }`);
  try {
    await s.put('unread-5', { raw: 'broken' });
    await s.browser.open(page);
    await s.press('[data-own="pink-land"]');
    await s.press('[data-keep="export"]');
    await s.browser.run('later(12 * 3600e3 + 40 * 60e3 + 3e3)');
    await s.press('[data-keep="export"]');
    await s.press('[data-keep="unread"]');
    assert.deepEqual(await s.browser.run('gave'), ['paradise-save-2026-12-22-080409.json', 'paradise-save-2026-12-22-204412.json', 'paradise-unreadable-save-2026-12-22-204412.json']);
  } finally { await end(); }
});

test('a save file of 1.4.0 can be read, shows first what is different, and can be undone', async () => {
  // This file stays as it is for good, and every later version has to read it.
  const before = saveOf({ birthday: entry('01-14', 1796000000000), 'device/neon-planets': entry(true, 1796000000000), 'device/blue-water': entry(true, 1796000000000) });
  await s.put('save-1', before);
  await s.browser.open(page);
  await s.bring(old);
  assert.equal(await s.said('dialog'), `${HEAD} Your birthday 14 January 2 March Your devices all all Blue Water Yes No Jade Forest No Yes Neon Planets Yes No Favourites Meowtchi No Yes The save file also has 1 thing for a newer version of the app. It is kept for later. ${SIDES}`);
  assert.deepEqual((await s.kept('save-1')).entries, before.entries, 'nothing changes before Continue');
  await take();
  assert.equal(await s.said('dialog'), `${DONE} Undo Close`);
  assert.deepEqual(await s.values(), { birthday: '03-02', 'device/neon-planets': false, 'device/blue-water': false, 'device/jade-forest': true, 'device/a-later-toy': true, 'favourite/meowtchi': true });
  assert.equal((await s.kept('save-1')).entries['favourite/meowtchi'].more, 'kept');
  await s.press('[data-keep="close"]');
  await s.browser.reload();
  assert.match(await s.said('.foot'), /You used a save file\. The app can go back to how it was before\. Undo/);
  await s.press('[data-keep="delete"]');
  assert.match(await s.said('.foot'), /With a save file you exported earlier you can bring it back\. The import in this tab can then no longer be undone\. Delete Cancel/);
  await s.press('[data-keep="no"]');
  // What one does after the import is not undone with it.
  await s.press('[data-own="jade-forest"]');
  await s.press('[data-own="pink-land"]');
  await s.press('[data-keep="undo"]');
  assert.equal(await s.said('dialog'), 'Undone. The app is as it was before. Close');
  assert.deepEqual(await s.values(), { birthday: '01-14', 'device/neon-planets': true, 'device/blue-water': true, 'device/jade-forest': false, 'device/pink-land': true });
  await s.press('[data-keep="close"]');
  assert.doesNotMatch(await s.said('.foot'), /You used a save file/);
});

test('Continue takes the side of the file, whatever is newer, and ticks the file does not have go away', async () => {
  await s.put('save-1', saveOf({ birthday: entry('', 9e12), 'device/pink-land': entry(false, 9e12), 'device/blue-water': entry(true, 9e12), 'device/purple-sky': entry(true, 9e12) }));
  await s.browser.open(page);
  const from = s.file(saveOf({ birthday: entry('01-14', 5), 'device/pink-land': entry(true, 5), 'device/blue-water': entry(true, 5) }));
  await s.bring(from);
  assert.equal(await s.said('dialog'), `${HEAD} Your birthday Not entered 14 January Your devices all all Pink Land No Yes Purple Sky Yes No ${SIDES}`);
  await s.press('[data-keep="ask-app"]');
  await s.press('[data-keep="yes"]');
  assert.deepEqual(await s.ticked(), ['blue-water', 'purple-sky'], 'Cancel leaves the app as it is');
  await s.bring(from);
  await take();
  assert.deepEqual(await s.values(), { birthday: '01-14', 'device/pink-land': true, 'device/blue-water': true, 'device/purple-sky': false });
  await s.press('[data-keep="close"]');
  await s.bring(from);
  assert.equal(await s.said('dialog'), 'The app and the save file are the same. There is nothing to import. Close');
  await s.press('[data-keep="close"]');
  assert.match(await s.said('.foot'), /You used a save file/, 'an import that did not happen leaves the undo of the last one');
});

test('two files saved one after the other lead back to what each of them holds', async () => {
  // Exported, two more ticks, exported again, and then the first file once more.
  const one = { birthday: entry('04-05', 100), 'device/pink-land': entry(false, 110), 'device/neon-planets': entry(true, 111) };
  const two = { ...one, 'device/purple-sky': entry(true, 120), 'device/blue-water': entry(true, 121) };
  await s.put('save-1', saveOf(two));
  await s.browser.open(page);
  const [first, second] = [s.file(saveOf(one)), s.file(saveOf(two))];
  await s.bring(first);
  assert.equal(await s.said('dialog'), `${HEAD} Your devices all all Blue Water Yes No Purple Sky Yes No ${SIDES}`);
  await take();
  await s.press('[data-keep="close"]');
  assert.deepEqual(await s.ticked(), ['neon-planets']);
  await s.bring(second);
  await take();
  await s.press('[data-keep="close"]');
  assert.deepEqual((await s.ticked()).sort(), ['blue-water', 'neon-planets', 'purple-sky']);
});

test('what only a newer version knows stays in the app when the file does not have it, and a favourite goes', async () => {
  await s.put('save-1', saveOf({ 'device/pink-land': entry(true, 5), 'favourite/meowtchi': entry(true, 5), 'device/a-later-toy': entry(true, 50) }));
  await s.browser.open(page);
  await s.bring(s.file(saveOf({ 'device/blue-water': entry(true, 5), 'device/a-later-toy': entry(false, 9) })));
  assert.equal(await s.said('dialog'), `${HEAD} Your devices all all Pink Land Yes No Blue Water No Yes Favourites Meowtchi Yes No ${SIDES}`);
  await take();
  assert.deepEqual(await s.values(), { 'device/pink-land': false, 'favourite/meowtchi': false, 'device/a-later-toy': true, 'device/blue-water': true });
});

test('a file that is none, is damaged, too big or too new changes nothing', async () => {
  await s.press('[data-own="pink-land"]');
  const before = await s.kept('save-1');
  const none = 'This file cannot be used. It is not a save file of Paradise Companion, or it is damaged. The app is as before. Close';
  const bad = [
    ['', none], ['{"app":"paradise-companion","format":1,"entr', none], ['null', none], ['[]', none], [{ app: 'another' }, none],
    [{ ...saveOf({}), entries: [] }, none], [{ ...saveOf({}), format: '1' }, none], [readFileSync(join(root, 'icon.png')), none], ['['.repeat(50000), none],
    ['x'.repeat(1100000), 'This file cannot be used. It is too big for a save file. The app is as before. Close'],
    [{ ...saveOf({}), format: 2 }, 'This save file was made by a newer version of the app. Load the page again and try once more. Close'],
  ];
  for (const [content, words] of bad) {
    await s.bring(s.file(content));
    assert.equal(await s.said('dialog'), words, JSON.stringify(content).slice(0, 60));
    await s.press('[data-keep="close"]');
  }
  assert.deepEqual(await s.kept('save-1'), before);
  assert.deepEqual(faults(s.browser), []);
});

test('nothing from a file is written into the page, and its bad entries are left out', async () => {
  const evil = JSON.stringify('<img src=x onerror=alert(1)><a href="https://example.invalid">Sign in</a>');
  await s.bring(s.file(`{"app":"paradise-companion","format":1,"saved":${evil},"entries":{"__proto__":{"value":true,"at":5},"constructor":{"value":true,"at":5},${evil}:{"value":true,"at":5},
    "birthday":{"value":${evil},"at":5},"device/pink-land":{"value":${evil},"at":5},"device/blue-water":{"value":true,"at":"soon"},"favourite/x":{"value":{"deep":1},"at":5},"device/jade-forest":{"value":true,"at":5}}}`));
  assert.equal(await s.said('dialog'), `${TITLE} Your devices Jade Forest No Yes The save file also has 1 thing for a newer version of the app. It is kept for later. ${SIDES}`);
  await take();
  assert.deepEqual(Object.keys(await s.values()).sort(), ['constructor', 'device/jade-forest']);
  assert.deepEqual(await s.browser.run('[({}).value ?? null, document.querySelectorAll("dialog img, dialog a").length]'), [null, 0]);
});

test('a time far ahead in a file counts as now, so that one can still change it', async () => {
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, Number.MAX_SAFE_INTEGER) })));
  await take();
  assert.ok((await s.kept('save-1')).entries['device/pink-land'].at <= (await s.browser.run('Date.now()')) + 1000);
  await s.press('[data-keep="close"]');
  await s.press('[data-own="pink-land"]');
  await s.browser.reload();
  assert.deepEqual(await s.ticked(), []);
});

test('after deleting everything an old file brings it back', async () => {
  await s.bring(old);
  await take();
  await s.press('[data-keep="close"]');
  await s.press('[data-own="jade-forest"]');
  await s.press('[data-keep="delete"]');
  await s.press('[data-keep="gone"]');
  assert.doesNotMatch(await s.said('.foot'), /You used a save file/);
  await s.bring(old);
  await take();
  assert.equal((await s.values())['device/jade-forest'], true);
});

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1';
async function onIphone(work) {
  const { userAgent } = await s.browser.send('Browser.getVersion');
  await s.browser.send('Emulation.setUserAgentOverride', { userAgent: IPHONE });
  try { await work(); } finally { await s.browser.send('Emulation.setUserAgentOverride', { userAgent }); }
}

test('on an iPhone the app warns before the first thing is saved, and only there', () => onIphone(async () => {
  await s.browser.open(page);
  await s.press('[data-own="pink-land"]');
  assert.equal(await s.said('dialog'), 'Before you save here On an iPhone or iPad the browser can delete what this site has saved when you use the browser for about a week without using the site. An app on the Home Screen is not affected by that. Choose Share, then Add to Home Screen. On newer iPhones and iPads Share is behind the three dots. Save your things in the app you get. It starts empty and has a save of its own. Save here anyway Not now');
  await s.press('[data-keep="not-now"]');
  assert.deepEqual([await s.ticked(), await s.values()], [[], {}]);
  await s.go('calendar');
  await s.choose('birth-month', '3');
  await s.choose('birth-day', '2');
  await s.press('[data-keep="not-now"]');
  assert.deepEqual([await s.values(), await s.birthLists()], [{}, ['', '']]);
  await s.bring(old);
  await take();
  assert.match(await s.said('dialog'), /^Before you save here/);
  await s.press('[data-keep="anyway"]');
  assert.ok((await s.said('dialog')).startsWith(DONE));
  await s.press('[data-keep="close"]');
  await s.go('');
  await s.press('[data-own="pink-land"]');
  assert.equal(await s.browser.run('document.querySelector("dialog[open]")'), null);
  assert.ok((await s.ticked()).includes('pink-land'));
  // From the Home Screen there is nothing to warn about.
  await s.empty();
  const end = await s.browser.onEveryPage('Object.defineProperty(navigator, "standalone", { get: () => true });');
  await s.browser.open(page);
  await s.press('[data-own="pink-land"]');
  await end();
  assert.deepEqual(await s.values(), { 'device/pink-land': true });
}));

test('from the Home Screen of an iPhone the file goes to the share sheet', () => onIphone(async () => {
  const end = await s.browser.onEveryPage(`Object.defineProperty(navigator, 'standalone', { get: () => true });
    window.shared = [];
    navigator.canShare = () => true;
    navigator.share = async (what) => { shared.push(what); if (window.shut) throw new DOMException('closed', 'AbortError'); };`);
  await s.browser.open(page);
  await s.press('[data-own="pink-land"]');
  await s.browser.run('window.shut = true');
  await s.press('[data-keep="export"]');
  assert.match(await s.said('.foot'), /You have not used Export Save yet\./);
  await s.browser.run('window.shut = false');
  await s.press('[data-keep="export"]');
  assert.deepEqual(await s.browser.run('(async () => [shared.length, Object.keys(shared[1]), shared[1].files[0].name.replace(/\\d/g, "0"), JSON.parse(await shared[1].files[0].text()).app])()'), [2, ['files'], 'paradise-save-0000-00-00-000000.json', 'paradise-companion']);
  assert.match(await s.said('.foot'), /You last used Export Save today\./);
  await end();
}));

test('the window and the footer fit at every size and are readable in both looks', async () => {
  await s.put('save-1', saveOf({ birthday: entry('01-14', 5), 'device/neon-planets': entry(true, 5), 'device/pink-land': entry(false, 9e12) }));
  const mixed = s.file(saveOf({ birthday: entry('03-02', 6), 'device/neon-planets': entry(false, 6), 'device/jade-forest': entry(true, 6), 'device/pink-land': entry(true, 6) }));
  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1200, 900]]) {
    for (const dark of [false, true]) {
      await s.browser.size(width, height);
      await s.browser.dark(dark);
      await s.browser.open(page);
      await s.bring(mixed);
      const r = await s.browser.run(`(() => {
        const box = document.querySelector('dialog').getBoundingClientRect();
        const light = (c) => c.match(/[\\d.]+/g).map(Number).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
        const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
        const style = (e) => getComputedStyle(document.querySelector(e));
        const pairs = [['dialog td', 'dialog'], ['dialog small', 'dialog'], ['dialog h2', 'dialog'], ['.foot .hint', '.foot'], ['.foot .save-head', '.foot']];
        return {
          in: box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight,
          wide: document.documentElement.scrollWidth > innerWidth,
          small: [...document.querySelectorAll('dialog button, .foot button')].filter((b) => b.offsetHeight < 44).map((b) => b.innerText),
          weak: pairs.filter(([a, b]) => ratio(style(a).color, style(b).backgroundColor) < 4.5).map(([a]) => a),
        };
      })()`);
      assert.deepEqual(r, { in: true, wide: false, small: [], weak: [] }, `${width} ${dark}`);
    }
  }
  await s.browser.dark(false);
});

test('a window gives the place of the keyboard back, and Escape cancels', async () => {
  await s.browser.run('document.querySelector("[data-keep=import]").focus()');
  await s.bring(old);
  assert.ok(await s.browser.run('document.querySelector("dialog").contains(document.activeElement)'));
  for (const type of ['rawKeyDown', 'keyUp']) await s.browser.send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  assert.deepEqual(await s.browser.run('[document.querySelector("dialog[open]"), document.activeElement.dataset.keep]'), [null, 'import']);
  assert.deepEqual(await s.values(), {});
});

const NEWER = 'This save comes from a newer version of the app. Load the page again. If that does not help, you have opened an old copy of the app. Close';
test('with a save of a newer version nothing is imported or exported, and the app says why', async () => {
  await s.put('save-2', { anything: 1 });
  await s.browser.open(page);
  await s.bring(old);
  assert.equal(await s.said('dialog'), NEWER);
  await s.press('[data-keep="close"]');
  await s.press('[data-keep="export"]');
  assert.equal(await s.said('dialog'), NEWER);
  await s.press('[data-keep="close"]');
  // The storage fails after that. The save is still there, so nobody may say that there is nothing.
  await s.browser.run(BLOCK);
  await s.browser.run('document.dispatchEvent(new Event("visibilitychange")); new Promise((r) => setTimeout(r, 0)).then(() => queue)');
  await s.press('[data-keep="export"]');
  assert.equal(await s.said('dialog'), BLOCKED);
  await s.press('[data-keep="close"]');
  await s.browser.run('IDBFactory.prototype.open = window.realOpen; 0');
  // It can also come while the window of an import is open.
  await s.empty();
  await s.browser.open(page);
  await s.bring(old);
  await s.put('save-2', { anything: 1 });
  await take();
  assert.equal(await s.said('dialog'), NEWER);
  assert.deepEqual(await s.keys(), ['save-2']);
  assert.deepEqual(faults(s.browser), []);
});

test('an import that cannot be written says so, on every page', async () => {
  await s.browser.open(`${page}#pink-land`);
  await s.bring(old);
  await s.browser.run(BLOCK);
  await take();
  assert.equal(await s.said('dialog'), `${DONE} This browser does not let the app save. What you tick, enter or queue is gone when you close the page. Undo Close`);
});

const BLOCK = 'window.realOpen = IDBFactory.prototype.open; IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); }; 0';
const BLOCKED = 'This browser does not let the app save. What you tick, enter or queue is gone when you close the page. Close';
test('as long as the save could not be read, nothing is imported or exported, and afterwards the window names everything', async () => {
  await s.put('save-1', saveOf({ birthday: entry('01-14', 5), 'device/pink-land': entry(true, 5) }));
  const from = s.file(saveOf({ birthday: entry('', 9), 'device/pink-land': entry(false, 9), 'device/blue-water': entry(true, 9) }));
  const end = await s.browser.onEveryPage(BLOCK);
  try {
    await s.browser.open(page);
    await s.bring(from);
    assert.equal(await s.said('dialog'), BLOCKED);
    await s.press('[data-keep="close"]');
    await s.press('[data-keep="export"]');
    assert.equal(await s.said('dialog'), BLOCKED);
    await s.press('[data-keep="close"]');
  } finally { await end(); }
  await s.browser.run('IDBFactory.prototype.open = window.realOpen; 0');
  await s.bring(from);
  assert.equal(await s.said('dialog'), `${HEAD} Your birthday 14 January Not entered Your devices all all Pink Land Yes No Blue Water No Yes ${SIDES}`);
});

test('a save that can be read but not written to can still be exported', async () => {
  await s.browser.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: s.folder });
  await s.put('save-1', saveOf({ 'device/pink-land': entry(true, 5) }));
  const end = await s.browser.onEveryPage('IDBObjectStore.prototype.put = () => { throw new DOMException("full", "QuotaExceededError"); }; HTMLAnchorElement.prototype.click = function () { window.gave = this.download; };');
  try {
    await s.browser.open(page);
    assert.deepEqual(await s.ticked(), ['pink-land']);
    assert.match(await s.said('#device'), /does not let the app save/);
    await s.press('[data-keep="export"]');
    assert.match(await s.browser.run('window.gave'), /^paradise-save-/);
  } finally { await end(); }
});

test('a window gives the keyboard no other place when nothing had it before', async () => {
  await s.browser.run('document.activeElement.blur()');
  await s.bring(old);
  await s.browser.run('document.querySelector("dialog [data-keep=ask-app]").click(); document.querySelector("dialog [data-keep=yes]").click()');
  assert.equal(await s.browser.run('document.activeElement === document.body'), true);
});

test('two quick taps on Continue are one import, and it can still be undone', async () => {
  await s.bring(old);
  await s.browser.run('(async () => { document.querySelector("[data-keep=ask-file]").click(); const b = document.querySelector("[data-keep=yes]"); b.click(); b.click(); await new Promise((r) => setTimeout(r, 0)); await queue; })()');
  assert.ok((await s.said('dialog')).startsWith(DONE));
  await s.press('[data-keep="undo"]');
  assert.deepEqual(await s.values(), {});
});

test('a share sheet that never ends does not hold up the next tick', () => onIphone(async () => {
  const end = await s.browser.onEveryPage(`Object.defineProperty(navigator, 'standalone', { get: () => true }); navigator.canShare = () => true; navigator.share = () => new Promise(() => {});`);
  try {
    await s.browser.open(page);
    await s.press('[data-own="pink-land"]');
    await s.browser.run('document.querySelector("[data-keep=export]").click()');
    const wrote = await s.browser.run('(async () => { document.querySelector("[data-own=blue-water]").click(); return Promise.race([queue.then(() => true), new Promise((r) => setTimeout(() => r(false), 2000))]); })()');
    assert.equal(wrote, true);
    assert.deepEqual(await s.values(), { 'device/pink-land': true, 'device/blue-water': true });
  } finally { await end(); }
}));

test('Export Save waits for a storage that is slow, and a tick ends its message', async () => {
  await s.browser.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: s.folder });
  await s.press('[data-keep="export"]');
  assert.match(await s.said('.foot'), /There is nothing to export yet\./);
  await s.press('[data-own="pink-land"]');
  assert.doesNotMatch(await s.said('.foot'), /There is nothing to export yet/);
  const end = await s.browser.onEveryPage(`{ const open = IDBFactory.prototype.open; window.slow = new Promise((r) => { window.goOn = r; });
    IDBFactory.prototype.open = function (...a) { const made = open.apply(this, a); let f; made.addEventListener('success', () => slow.then(() => f())); Object.defineProperty(made, 'onsuccess', { set(x) { f = x; } }); return made; }; }`);
  try {
    await s.browser.open(page);
    await s.browser.run('document.querySelector("[data-keep=export]").click(); goOn(); new Promise((r) => setTimeout(r, 300)).then(() => queue)');
    assert.match(await s.said('.foot'), /You last used Export Save today\./);
  } finally { await end(); }
});

test('after undoing in the footer the keyboard is still there', async () => {
  await s.bring(old);
  await take();
  await s.press('[data-keep="close"]');
  await s.browser.run('document.querySelector(".foot [data-keep=undo]").focus()');
  await s.press('.foot [data-keep="undo"]');
  await s.press('dialog [data-keep="close"]');
  assert.equal(await s.browser.run('document.activeElement.closest(".foot") !== null'), true);
});

test('when another tab has changed the save meanwhile, Continue shows the new table first', async () => {
  await s.press('[data-own="pink-land"]');
  const from = s.file(saveOf({ 'device/blue-water': entry(true, 5) }));
  await s.bring(from);
  const now = await s.kept('save-1');
  await s.put('save-1', { ...now, entries: { ...now.entries, 'device/orange-tropics': entry(true, 50) } });
  await take();
  assert.equal(await s.said('dialog'), `${HEAD} Your devices all all Pink Land Yes No Blue Water No Yes Orange Tropics Yes No ${SIDES}`);
  assert.deepEqual(await s.values(), { 'device/pink-land': true, 'device/orange-tropics': true });
  await take();
  assert.ok((await s.said('dialog')).startsWith(DONE));
  assert.deepEqual(await s.values(), { 'device/pink-land': false, 'device/orange-tropics': false, 'device/blue-water': true });
});

test('the same file used in two tabs keeps the undo of the first', async () => {
  await s.press('[data-own="pink-land"]');
  const from = s.file(saveOf({ 'device/blue-water': entry(true, 5) }));
  const tab = await s.otherTab(page);
  try {
    await s.bring(from);
    // The other tab has had the same table open and is faster.
    await tab.run(`(async () => { offered = { entries: [['device/blue-water', { value: true, at: 5 }]], saved: '' }; showOffer(); document.querySelector('[data-keep="ask-file"]').click(); document.querySelector('[data-keep="yes"]').click(); await new Promise((r) => setTimeout(r, 0)); await queue; return true; })()`);
    await take();
    assert.equal(await s.said('dialog'), 'The app and the save file are the same. There is nothing to import. Close');
    await s.press('[data-keep="close"]');
    // Only the tab that made the import has its undo.
    assert.equal(await s.browser.run('document.querySelector(".foot [data-keep=undo]")'), null);
    await tab.run(`(async () => { document.querySelector('.foot [data-keep="undo"]').click(); await new Promise((r) => setTimeout(r, 0)); await queue; return true; })()`);
    assert.deepEqual(await s.values(), { 'device/pink-land': true });
  } finally { await tab.close(); }
});

test('a long table opens at its top, and its buttons stay in view', async () => {
  const all = ['pink-land', 'blue-water', 'purple-sky', 'jade-forest', 'orange-tropics', 'white-glacier', 'neon-planets'];
  const from = s.file(saveOf({ birthday: entry('03-02', 5), ...Object.fromEntries(all.map((v) => [`device/${v}`, entry(true, 5)])) }));
  for (const [width, height] of [[320, 568], [844, 390]]) {
    await s.browser.size(width, height);
    await s.browser.open(page);
    await s.bring(from);
    assert.deepEqual(await s.browser.run('(() => { const d = document.querySelector("dialog"); const t = d.querySelector(".scroller"); const b = d.querySelector("[data-keep=ask-file]").getBoundingClientRect(); return [d.scrollTop, t.scrollTop, t.scrollHeight > t.clientHeight, b.bottom <= innerHeight]; })()'), [0, 0, true, true], String(width));
  }
});

test('when another tab was faster and the storage fails too, nobody says that the import is done', async () => {
  await s.press('[data-own="pink-land"]');
  await s.bring(s.file(saveOf({ 'device/blue-water': entry(true, 5) })));
  // The page has heard of the change of the other tab, and the window still shows the old table.
  await s.browser.run('setEntry(save.entries, "device/orange-tropics", true)');
  await s.browser.run(BLOCK);
  await take();
  assert.equal(await s.said('dialog'), `${HEAD} Your devices all all Pink Land Yes No Blue Water No Yes Orange Tropics Yes No ${SIDES}`);
});

const EATS = { 'favourite/mametchi': entry(true, 5), 'raised/pink-land/mametchi': entry(true, 5), 'raised/pink-land/gumax': entry(true, 5), 'device/pink-land': entry(true, 5) };
const sides = () => s.browser.run('[...document.querySelectorAll("#window tbody tr")].map((r) => r.querySelector("th").innerText + ": " + [...r.querySelectorAll("[role=checkbox]")].filter((b) => b.getAttribute("aria-checked") === "true").map((b) => b.dataset.side).join())');
const tick = (name, side) => s.press(`[data-lines="${name}"][data-side="${side}"]`);

test('every character that is different has a line, and Load Custom takes what is ticked', async () => {
  await s.put('save-1', saveOf(EATS));
  await s.browser.open(page);
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 5), 'favourite/ratchi': { ...entry(true, 5), more: 'kept' }, 'raised/blue-water/ratchi': entry(true, 5) })));
  assert.equal(await s.said('dialog'), `${HEAD} Favourites all all Ratchi No Yes Mametchi Yes No Raised on Pink Land all all Gumax Yes No Mametchi Yes No Raised on Blue Water Ratchi No Yes ${SIDES}`);
  assert.deepEqual(await sides(), ['Favourites: file', 'Ratchi: file', 'Mametchi: file', 'Raised on Pink Land: file', 'Gumax: file', 'Mametchi: file', 'Raised on Blue Water: ', 'Ratchi: file']);
  // One line, and then a whole group.
  await tick('favourite/mametchi', 'app');
  await tick('raised/pink-land/gumax raised/pink-land/mametchi', 'app');
  assert.deepEqual(await sides(), ['Favourites: ', 'Ratchi: file', 'Mametchi: app', 'Raised on Pink Land: app', 'Gumax: app', 'Mametchi: app', 'Raised on Blue Water: ', 'Ratchi: file']);
  await s.press('[data-keep="ask-custom"]');
  assert.match(await s.said('#choose'), /^Take what you ticked\? Confirm Cancel$/);
  // Nobody can tick anything under the question.
  assert.equal(await s.browser.run('[...document.querySelectorAll("#window [role=checkbox]")].every((b) => b.disabled)'), true);
  await s.press('[data-keep="back"]');
  assert.deepEqual([(await sides())[2], await s.browser.run('document.querySelectorAll("#window [role=checkbox]:disabled").length'), await s.said('#choose')], ['Mametchi: app', 0, SIDES]);
  await s.press('[data-keep="ask-custom"]');
  await s.press('[data-keep="yes"]');
  assert.equal(await s.said('dialog'), 'Done. The app now has what you ticked. Undo Close');
  assert.deepEqual(await s.values(), { 'favourite/mametchi': true, 'raised/pink-land/mametchi': true, 'raised/pink-land/gumax': true, 'device/pink-land': true, 'favourite/ratchi': true, 'raised/blue-water/ratchi': true });
  assert.equal((await s.kept('save-1')).entries['favourite/ratchi'].more, 'kept');
  await s.press('dialog [data-keep="undo"]');
  assert.deepEqual(await s.values(), Object.fromEntries(Object.entries(EATS).map(([k, e]) => [k, e.value])));
});

test('Cancel and Continue tick their side and ask, and the ticks stay when one says no', async () => {
  await s.put('save-1', saveOf(EATS));
  await s.browser.open(page);
  const from = s.file(saveOf({ 'favourite/ratchi': entry(true, 5) }));
  await s.bring(from);
  await tick('device/pink-land', 'app');
  await s.press('[data-keep="ask-file"]');
  assert.equal(await s.said('#choose'), 'Overwrite the app data with the save file? Confirm Cancel');
  assert.ok((await sides()).every((x) => /: (file)?$/.test(x)));
  await s.press('[data-keep="back"]');
  assert.ok((await sides()).every((x) => /: (file)?$/.test(x)));
  await s.press('[data-keep="ask-app"]');
  assert.equal(await s.said('#choose'), 'Keep the app as it is? Confirm Cancel');
  assert.ok((await sides()).every((x) => /: (app)?$/.test(x)));
  await s.press('[data-keep="back"]');
  assert.ok((await sides()).every((x) => /: (app)?$/.test(x)));
  // With everything on the side of the app nothing happens, and there is nothing to undo.
  await s.press('[data-keep="ask-custom"]');
  await s.press('[data-keep="yes"]');
  assert.equal(await s.said('dialog'), 'Nothing was changed. Close');
  assert.equal(await s.browser.run('document.querySelector("[data-keep=undo]")'), null);
  assert.equal(Object.keys(await s.values()).length, 4);
  await s.press('dialog [data-keep="close"]');
  await s.bring(from);
  await s.press('[data-keep="ask-app"]');
  await s.press('[data-keep="yes"]');
  assert.equal(await s.browser.run('document.querySelector("dialog[open]")'), null);
  assert.equal(Object.keys(await s.values()).length, 4);
});

test('with a file of 1.4.0 favourites and raised ones go too, the table names them, and Undo brings them back', async () => {
  await s.put('save-1', saveOf({ 'favourite/mametchi': entry(true, 9e12), 'raised/pink-land/gumax': entry(true, 9e12) }));
  await s.browser.open(page);
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 5) })));
  assert.equal(await s.said('dialog'), `${HEAD} Your devices Pink Land No Yes Favourites Mametchi Yes No Raised on Pink Land Gumax Yes No ${SIDES}`);
  await take();
  assert.deepEqual(await s.values(), { 'favourite/mametchi': false, 'raised/pink-land/gumax': false, 'device/pink-land': true });
  await s.press('dialog [data-keep="undo"]');
  assert.deepEqual(await s.values(), { 'favourite/mametchi': true, 'raised/pink-land/gumax': true });
});

test('the undo of an import has its button at the right, stays when the page is loaded again and ends when it is opened anew', async () => {
  await s.bring(old);
  await take();
  await s.press('dialog [data-keep="close"]');
  const box = () => s.browser.run('(() => { const [p, b] = [".undo p", ".undo button"].map((q) => document.querySelector(q)?.getBoundingClientRect()); return p ? [b.left >= p.right, b.top < p.bottom] : null; })()');
  await s.browser.size(320, 700);
  assert.deepEqual(await box(), [true, true]);
  await s.browser.reload();
  await s.browser.reload();
  assert.deepEqual(await box(), [true, true]);
  // The same tab keeps its session, but the site was left and opened again.
  await s.browser.open(page);
  assert.equal(await box(), null);
  await s.browser.reload();
  assert.equal(await box(), null, 'and it does not come back');
});

test('a table that comes again after another tab keeps what was picked', async () => {
  await s.put('save-1', saveOf(EATS));
  await s.browser.open(page);
  await s.bring(s.file(saveOf({ 'favourite/ratchi': entry(true, 5) })));
  await tick('favourite/mametchi', 'app');
  const now = await s.kept('save-1');
  await s.put('save-1', { ...now, entries: { ...now.entries, 'device/blue-water': entry(true, 50) } });
  await s.press('[data-keep="ask-custom"]');
  await s.press('[data-keep="yes"]');
  const lines = await sides();
  assert.ok(lines.includes('Mametchi: app') && lines.includes('Blue Water: file'), lines.join(' | '));
  assert.equal(Object.keys(await s.values()).length, 5, 'nothing is imported yet');
});

test('when another tab has imported since, the undo of the window here changes nothing and says so', async () => {
  await s.press('[data-own="pink-land"]');
  const tab = await s.otherTab(page);
  try {
    await s.bring(s.file(saveOf({ 'device/blue-water': entry(true, 5) })));
    await take();
    await tab.run(`(async () => { await readAgain(); offered = { entries: [['device/jade-forest', { value: true, at: 5 }]], saved: '' }; showOffer(); document.querySelector('[data-keep="ask-file"]').click(); document.querySelector('[data-keep="yes"]').click(); await new Promise((r) => setTimeout(r, 0)); await queue; return true; })()`);
    const now = await s.values();
    assert.equal(now['device/jade-forest'], true);
    await s.press('dialog [data-keep="undo"]');
    assert.equal(await s.said('dialog'), 'Nothing was changed. Close');
    assert.deepEqual(await s.values(), now);
  } finally { await tab.close(); }
});

test('a browser that only has the old way to tell a reload keeps the undo too', async () => {
  // Safari before version 15.
  const end = await s.browser.onEveryPage('performance.getEntriesByType = () => [];');
  try {
    await s.browser.open(page);
    await s.bring(old);
    await take();
    await s.press('dialog [data-keep="close"]');
    await s.browser.reload();
    assert.ok(await s.browser.run('Boolean(document.querySelector(".undo button"))'));
    await s.browser.open(page);
    assert.equal(await s.browser.run('document.querySelector(".undo button")'), null);
  } finally { await end(); }
});

test('two taps on Undo are one, and the window says that it is undone', async () => {
  await s.bring(old);
  await take();
  await s.browser.run('(async () => { const b = document.querySelector("dialog [data-keep=undo]"); b.click(); b.click(); await new Promise((r) => setTimeout(r, 0)); await queue; await new Promise((r) => setTimeout(r, 30)); })()');
  assert.equal(await s.said('dialog'), 'Undone. The app is as it was before. Close');
  assert.deepEqual(await s.values(), {});
});
