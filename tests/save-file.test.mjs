// Export Save and Import Save, the windows, and the words on an iPhone.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { openSaves, entry, saveOf, faults, page, root } from './saves.mjs';

const old = join(root, 'tests/saves/1.4.0.json');
const HEAD = 'The app and the save file are different In the app now In the save file 12 December 2026';
const SIDES = 'Cancel Keep the app as it is Continue Overwrite the app data with the save file.';
const DONE = 'Done. The app is now the same as the save file.';
let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(() => s.fresh());

test('Export Save gives a file with everything saved, also under the rule of the page', async () => {
  await s.browser.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: s.folder });
  assert.match(await s.said('.foot'), /^Your save What you tick or enter in this app is saved only in this browser on this device\. Export Save gives you a copy as a file, which you can also import on another device\. Export Save Import Save You have not used Export Save yet\. Facts from/);
  await s.press('[data-keep="export"]');
  assert.match(await s.said('.foot'), /There is nothing to export yet\./);
  await s.press('[data-own="pink-land"]');
  await s.put('save-1', { ...(await s.kept('save-1')), later: 'kept' });
  await s.browser.reload();
  await s.press('[data-keep="export"]');
  const day = await s.browser.run('(() => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-"); })()');
  const name = `paradise-save-${day}.json`;
  for (let i = 0; i < 200 && !existsSync(join(s.folder, name)); i += 1) await new Promise((r) => setTimeout(r, 25));
  const made = JSON.parse(readFileSync(join(s.folder, name), 'utf8'));
  assert.ok(Math.abs(new Date(made.saved) - Date.now()) < 60000);
  assert.deepEqual([made.app, made.format, made.later, made.entries['device/pink-land'].value], ['paradise-companion', 1, 'kept', true]);
  assert.match(await s.said('.foot'), /You last used Export Save today\./);
  assert.deepEqual(readdirSync(s.folder).filter((f) => f.startsWith('paradise-save')), [name]);
  assert.deepEqual(faults(s.browser), []);
});

test('a save file of 1.4.0 can be read, shows first what is different, and can be undone', async () => {
  // This file stays as it is for good, and every later version has to read it.
  const before = saveOf({ birthday: entry('01-14', 1796000000000), 'device/neon-planets': entry(true, 1796000000000), 'device/blue-water': entry(true, 1796000000000) });
  await s.put('save-1', before);
  await s.browser.open(page);
  await s.bring(old);
  assert.equal(await s.said('dialog'), `${HEAD} Your birthday 14 January 2 March Blue Water Ticked Not ticked Jade Forest Not ticked Ticked Neon Planets Ticked Not ticked ${SIDES} The save file also has 2 things for a newer version of the app. They are kept for later.`);
  assert.deepEqual((await s.kept('save-1')).entries, before.entries, 'nothing changes before Continue');
  await s.press('[data-keep="yes"]');
  assert.equal(await s.said('dialog'), `${DONE} Undo Close`);
  assert.deepEqual(await s.values(), { birthday: '03-02', 'device/neon-planets': false, 'device/blue-water': false, 'device/jade-forest': true, 'device/a-later-toy': true, 'favourite/meowtchi': true });
  assert.equal((await s.kept('save-1')).entries['favourite/meowtchi'].more, 'kept');
  await s.press('[data-keep="close"]');
  await s.browser.reload();
  assert.match(await s.said('.foot'), /You used a save file\. The app can go back to how it was before\. Undo/);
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
  assert.equal(await s.said('dialog'), `${HEAD} Your birthday Not entered 14 January Pink Land Not ticked Ticked Purple Sky Ticked Not ticked ${SIDES}`);
  await s.press('[data-keep="close"]');
  assert.deepEqual(await s.ticked(), ['blue-water', 'purple-sky'], 'Cancel leaves the app as it is');
  await s.bring(from);
  await s.press('[data-keep="yes"]');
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
  assert.equal(await s.said('dialog'), `${HEAD} Blue Water Ticked Not ticked Purple Sky Ticked Not ticked ${SIDES}`);
  await s.press('[data-keep="yes"]');
  await s.press('[data-keep="close"]');
  assert.deepEqual(await s.ticked(), ['neon-planets']);
  await s.bring(second);
  await s.press('[data-keep="yes"]');
  await s.press('[data-keep="close"]');
  assert.deepEqual((await s.ticked()).sort(), ['blue-water', 'neon-planets', 'purple-sky']);
});

test('what only a newer version knows stays in the app when the file does not have it', async () => {
  await s.put('save-1', saveOf({ 'device/pink-land': entry(true, 5), 'favourite/meowtchi': entry(true, 5), 'device/a-later-toy': entry(true, 50) }));
  await s.browser.open(page);
  await s.bring(s.file(saveOf({ 'device/blue-water': entry(true, 5), 'device/a-later-toy': entry(false, 9) })));
  assert.equal(await s.said('dialog'), `${HEAD} Pink Land Ticked Not ticked Blue Water Not ticked Ticked ${SIDES}`);
  await s.press('[data-keep="yes"]');
  assert.deepEqual(await s.values(), { 'device/pink-land': false, 'favourite/meowtchi': true, 'device/a-later-toy': true, 'device/blue-water': true });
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
  assert.equal(await s.said('dialog'), `The app and the save file are different In the app now In the save file Jade Forest Not ticked Ticked ${SIDES} The save file also has 1 thing for a newer version of the app. It is kept for later.`);
  await s.press('[data-keep="yes"]');
  assert.deepEqual(Object.keys(await s.values()).sort(), ['constructor', 'device/jade-forest']);
  assert.deepEqual(await s.browser.run('[({}).value ?? null, document.querySelectorAll("dialog img, dialog a").length]'), [null, 0]);
});

test('a time far ahead in a file counts as now, so that one can still change it', async () => {
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, Number.MAX_SAFE_INTEGER) })));
  await s.press('[data-keep="yes"]');
  assert.ok((await s.kept('save-1')).entries['device/pink-land'].at <= Date.now() + 1000);
  await s.press('[data-keep="close"]');
  await s.press('[data-own="pink-land"]');
  await s.browser.reload();
  assert.deepEqual(await s.ticked(), []);
});

test('after deleting everything an old file brings it back', async () => {
  await s.bring(old);
  await s.press('[data-keep="yes"]');
  await s.press('[data-keep="close"]');
  await s.press('[data-own="jade-forest"]');
  await s.press('[data-keep="delete"]');
  await s.press('[data-keep="gone"]');
  assert.doesNotMatch(await s.said('.foot'), /You used a save file/);
  await s.bring(old);
  await s.press('[data-keep="yes"]');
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
  await s.press('[data-keep="yes"]');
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
  assert.deepEqual(await s.browser.run('(async () => [shared.length, Object.keys(shared[1]), shared[1].files[0].name.replace(/\\d/g, "0"), JSON.parse(await shared[1].files[0].text()).app])()'), [2, ['files'], 'paradise-save-0000-00-00.json', 'paradise-companion']);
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
        const pairs = [['dialog td', 'dialog'], ['dialog tfoot small', 'dialog'], ['dialog h2', 'dialog'], ['.foot .hint', '.foot'], ['.foot .save-head', '.foot']];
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
  await s.press('[data-keep="yes"]');
  assert.equal(await s.said('dialog'), NEWER);
  assert.deepEqual(await s.keys(), ['save-2']);
  assert.deepEqual(faults(s.browser), []);
});

test('an import that cannot be written says so, on every page', async () => {
  await s.browser.open(`${page}#pink-land`);
  await s.bring(old);
  await s.browser.run(BLOCK);
  await s.press('[data-keep="yes"]');
  assert.equal(await s.said('dialog'), `${DONE} This browser does not let the app save. What you tick or enter is gone when you close the page. Undo Close`);
});

const BLOCK = 'window.realOpen = IDBFactory.prototype.open; IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); }; 0';
const BLOCKED = 'This browser does not let the app save. What you tick or enter is gone when you close the page. Close';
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
  assert.equal(await s.said('dialog'), `${HEAD} Your birthday 14 January Not entered Pink Land Ticked Not ticked Blue Water Not ticked Ticked ${SIDES}`);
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
  await s.browser.run('document.querySelector("dialog [data-keep=close]").click()');
  assert.equal(await s.browser.run('document.activeElement === document.body'), true);
});

test('two quick taps on Continue are one import, and it can still be undone', async () => {
  await s.bring(old);
  await s.browser.run('(async () => { const b = document.querySelector("[data-keep=yes]"); b.click(); b.click(); await new Promise((r) => setTimeout(r, 0)); await queue; })()');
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
  await s.press('[data-keep="yes"]');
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
  await s.press('[data-keep="yes"]');
  assert.equal(await s.said('dialog'), `${HEAD} Pink Land Ticked Not ticked Blue Water Not ticked Ticked Orange Tropics Ticked Not ticked ${SIDES}`);
  assert.deepEqual(await s.values(), { 'device/pink-land': true, 'device/orange-tropics': true });
  await s.press('[data-keep="yes"]');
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
    await tab.run(`(async () => { offered = { entries: [['device/blue-water', { value: true, at: 5 }]], saved: '' }; showOffer(); document.querySelector('[data-keep="yes"]').click(); await new Promise((r) => setTimeout(r, 0)); await queue; return true; })()`);
    await s.press('[data-keep="yes"]');
    assert.equal(await s.said('dialog'), 'The app and the save file are the same. There is nothing to import. Close');
    await s.press('[data-keep="close"]');
    await s.press('.foot [data-keep="undo"]');
    assert.deepEqual(await s.values(), { 'device/pink-land': true });
  } finally { await tab.close(); }
});

test('a long table opens at its top', async () => {
  const all = ['pink-land', 'blue-water', 'purple-sky', 'jade-forest', 'orange-tropics', 'white-glacier', 'neon-planets'];
  const from = s.file(saveOf({ birthday: entry('03-02', 5), ...Object.fromEntries(all.map((v) => [`device/${v}`, entry(true, 5)])) }));
  for (const [width, height] of [[320, 568], [844, 390]]) {
    await s.browser.size(width, height);
    await s.browser.open(page);
    await s.bring(from);
    assert.deepEqual(await s.browser.run('(() => { const d = document.querySelector("dialog"); return [d.scrollTop, d.scrollHeight > d.clientHeight]; })()'), [0, true], String(width));
  }
});

test('when another tab was faster and the storage fails too, nobody says that the import is done', async () => {
  await s.press('[data-own="pink-land"]');
  await s.bring(s.file(saveOf({ 'device/blue-water': entry(true, 5) })));
  // The page has heard of the change of the other tab, and the window still shows the old table.
  await s.browser.run('setEntry(save.entries, "device/orange-tropics", true)');
  await s.browser.run(BLOCK);
  await s.press('[data-keep="yes"]');
  assert.equal(await s.said('dialog'), `${HEAD} Pink Land Ticked Not ticked Blue Water Not ticked Ticked Orange Tropics Ticked Not ticked ${SIDES}`);
});
