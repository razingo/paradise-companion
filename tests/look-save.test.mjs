// The look, light or dark, as a part of the save and of the save file.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { openSaves, entry, saveOf, faults, page, root } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(async () => {
  await s.browser.dark(false);
  await s.fresh();
});
const shown = () => s.browser.run('[document.getElementById("look").innerText.trim(), document.documentElement.classList.contains("dark"), localStorage["paradise-look"] ?? null]');
const look = async () => (await s.kept('save-1'))?.settings?.look?.value;
const withLook = (value, entries = {}, more = {}) => saveOf(entries, { settings: { look: entry(value, 5) }, ...more });
const HEAD = 'The app and the save file are different To pick by yourself, tick for each line what you want to have, then tap Load Custom. In the app now In the save file 12 December 2026';
const SIDES = 'Cancel Keep the app as it is. Load Custom Take what you ticked. Continue Overwrite the app data with the save file.';
const FOLLOW = ['Follow device', false];
const DARK = ['Dark look', true, 'dark'];

test('the lightbulb saves the look, and it holds when only the save is left', async () => {
  await s.press('#look');
  await s.press('#look');
  assert.deepEqual([await shown(), await look()], [DARK, 'dark']);
  assert.ok(Math.abs((await s.kept('save-1')).settings.look.at - (await s.browser.run('Date.now()'))) < 60000);
  await s.browser.run('localStorage.clear()');
  await s.browser.open(page);
  await s.browser.run('queue');
  assert.deepEqual(await shown(), DARK);
  await s.press('#look');
  assert.deepEqual([(await shown()).slice(0, 2), await look()], [FOLLOW, '']);
  assert.deepEqual(faults(s.browser), []);
});

test('a look from before 1.7.0, which only the browser remembers, comes into the save', async () => {
  await s.browser.run('localStorage["paradise-look"] = "dark"');
  await s.browser.open(page);
  await s.browser.run('queue');
  assert.deepEqual([await shown(), await look()], [DARK, 'dark']);
});

test('a look that was picked right before the page was left holds', async () => {
  await s.press('#look');
  // Nothing waits for the save here.
  await s.browser.run('document.getElementById("look").click(); location.reload(); 0').catch(() => {});
  await s.browser.open(page);
  await s.browser.run('queue');
  assert.deepEqual([await shown(), await look()], [DARK, 'dark']);
});

test('nothing is written for somebody who never picked a look', async () => {
  await s.browser.run('queue');
  assert.deepEqual(await s.keys(), []);
});

test('the import has a line for the look, takes it over at once and can undo it', async () => {
  await s.bring(s.file(withLook('dark', { birthday: entry('01-14', 5) })));
  assert.equal(await s.said('dialog'), `${HEAD} Your birthday Not entered 14 January Light or dark Follow device Dark look ${SIDES}`);
  await s.press('[data-keep="ask-file"]');
  await s.press('[data-keep="yes"]');
  assert.deepEqual([await shown(), await look()], [DARK, 'dark']);
  await s.press('[data-keep="undo"]');
  assert.deepEqual([(await shown()).slice(0, 2), await look() ?? ''], [FOLLOW, '']);
  assert.deepEqual(faults(s.browser), []);
});

test('the look can stay while the rest of the file comes in', async () => {
  await s.press('#look');
  await s.bring(s.file(withLook('dark', { birthday: entry('01-14', 5) })));
  await s.press('[data-side="app"][data-lines="@look"]');
  await s.press('[data-keep="ask-custom"]');
  await s.press('[data-keep="yes"]');
  assert.deepEqual([(await shown())[0], await look(), await s.values()], ['Light look', 'light', { birthday: '01-14' }]);
});

test('a file without a look leaves the one of the app, whoever made it', async () => {
  await s.press('#look');
  for (const file of [join(root, 'tests/saves/1.6.0.json'), s.file(saveOf({ 'device/pink-land': entry(true, 5) })), s.file(withLook('compact', { 'device/blue-water': entry(true, 5) }))]) {
    await s.bring(file);
    assert.doesNotMatch(await s.said('dialog'), /Light or dark/, file);
    await s.press('[data-keep="ask-file"]');
    await s.press('[data-keep="yes"]');
    assert.match(await s.said('dialog'), /^Done\./, file);
    assert.deepEqual([(await shown())[0], await look()], ['Light look', 'light'], file);
    await s.press('[data-keep="close"]');
  }
});

test('a save of 1.6.0 opens as it was, and a setting of a later version is kept', async () => {
  const later = { view: entry('field', 7) };
  await s.put('save-1', saveOf({ 'device/pink-land': entry(true, 5) }, { settings: later }));
  await s.browser.open(page);
  await s.press('#look');
  const kept = await s.kept('save-1');
  assert.deepEqual([await s.ticked(), kept.settings.view, kept.settings.look.value], [['pink-land'], later.view, 'light']);
  // One that comes with a file is kept too, and named as something for a newer version.
  await s.bring(s.file(saveOf(kept.entries, { settings: { other: entry(true, 9) } })));
  assert.match(await s.said('dialog'), /The save file also has 1 thing for a newer version of the app\. It is kept for later\./);
  await s.press('[data-keep="ask-file"]');
  await s.press('[data-keep="yes"]');
  assert.deepEqual((await s.kept('save-1')).settings.other, entry(true, 9));
});

test('Delete my save sets the look back, in another open tab too', async () => {
  await s.press('#look');
  await s.press('#look');
  const other = await s.otherTab(page);
  try {
    assert.equal(await other.run('look'), 'dark');
    await s.press('[data-keep="delete"]');
    await s.press('[data-keep="gone"]');
    assert.deepEqual([await shown(), await s.keys()], [[...FOLLOW, null], []]);
    await other.until(() => other.run('look === ""'), 'the look of the other tab');
    await other.run('queue');
    assert.deepEqual([await s.keys(), (await shown())[2]], [[], null]);
  } finally { await other.close(); }
});

test('the lightbulb opens no window on an iPhone, and Export Save has the look', async () => {
  const back = await s.browser.onEveryPage('Object.defineProperty(navigator, "userAgent", { get: () => "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)" }); HTMLAnchorElement.prototype.click = () => {}; URL.createObjectURL = (file) => { window.gave = file; return "blob:none"; };');
  try {
    await s.browser.open(page);
    await s.press('#look');
    assert.equal(await s.browser.run('Boolean(document.querySelector("dialog[open]"))'), false);
    await s.press('[data-keep="export"]');
    const file = JSON.parse(await s.browser.run('gave.text()'));
    assert.deepEqual([file.settings.look.value, file.entries], ['light', {}]);
  } finally { await back(); }
});

test('Delete my save sets the look back also when the browser blocked the storage at first', async () => {
  const end = await s.browser.onEveryPage('{ const open = IDBFactory.prototype.open; IDBFactory.prototype.open = function (...a) { if (!window.works) throw new DOMException("no", "UnknownError"); return open.apply(this, a); }; }');
  try {
    await s.browser.open(page);
    await s.browser.run('(async () => { await queue; useLook("dark"); setLook("dark"); await queue; window.works = true; deleteSave(); await queue; })()');
    assert.deepEqual([await s.browser.run('look'), await s.browser.run('localStorage["paradise-look"] ?? null')], ['', null]);
    assert.match(await s.said('.foot'), /Deleted\./);
  } finally { await end(); }
});
