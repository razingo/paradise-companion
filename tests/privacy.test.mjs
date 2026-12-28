// The page on privacy, the link to it in the corner of every page, and its button that removes everything.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { openSaves, entry, saveOf, faults, page } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(() => s.fresh());

test('the corner of every page leads to the page on privacy, and the last line no longer does', async () => {
  for (const address of ['', '#pink-land', '#pink-land/chart/all', '#my-lab', '#calendar']) {
    await s.browser.open(page + address);
    assert.match(await s.said('.foot'), /Version \d+\.\d+\.\d+$/, address);
    assert.equal(await s.browser.run('document.querySelectorAll("a[href=\'#privacy\']").length'), 1, address);
  }
  await s.browser.run('document.querySelector("#bottom a[href=\'#privacy\']").click(); new Promise((r) => setTimeout(r, 80))');
  assert.deepEqual([await s.said('h1'), await s.browser.run('location.hash'), await s.browser.run('scrollY')], ['Privacy', '#privacy', 0]);
  assert.deepEqual(faults(s.browser), []);
});

test('the page says what is stored, who delivers the site and how to remove everything', async () => {
  await s.browser.open(`${page}#privacy`);
  assert.deepEqual(await s.browser.run('[...document.querySelectorAll("#page h2")].map((h) => h.innerText)'), ['Stored in your browser', 'Removing your data', 'Hosting', 'Installing the app', 'The old address', 'External links', 'Contact']);
  const words = await s.said('#page');
  for (const part of [
    'To tell people from bots, Cloudflare can set the cookies __cf_bm and cf_clearance in your browser. The first one expires after 30 minutes without activity. Cloudflare can also add links to the page that only bots see.',
    'no accounts, no advertising and no tracking scripts, and sets no cookies of its own. What you tick, enter, queue or set is stored in your browser only.',
    'Remove my data, below, removes all of this.',
    'The app cannot remove the cookies of Cloudflare. Delete them in the settings of your browser.',
    'Close other tabs with the app first. Remove my data, below, then deletes everything the app has stored in this browser: your save, your settings and the technical notes.',
    'the characters you have raised, your queue, the selected look, the part the welcome page opens with and whether you see all fields and planets, each with the time of the last change.',
    'When you install the app, the browser can use a service of its maker. Chrome on Android sends Google the address of the app, its name and icons, and the versions of Chrome and Android. Google builds the app that is installed on your device from them.',
    'An entry you have taken back remains marked as removed, with the time.',
    'The app cannot reach files you created with Export Save. Delete them yourself, also copies you have sent to others.',
    'This site is delivered by Cloudflare. For this purpose Cloudflare processes your IP address, the type of your browser and the files requested.',
    'for up to 31 days.',
    'Until 30 December 2026 you can also delete it on the page there.',
    'or until you open the old address after 30 December 2026, which deletes it. Until then you can export it or delete it on the page there.',
    'Questions about privacy: contact@mk-compute.com',
  ]) assert.ok(words.includes(part), part);
  assert.match(words, /Last updated: \d{1,2} \w+ \d{4}$/);
  assert.deepEqual(await s.browser.run('[...document.querySelectorAll("#page a")].map((a) => a.href).filter((a) => !a.startsWith("file:"))'), [
    'https://www.cloudflare.com/privacypolicy/', 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages', 'mailto:contact@mk-compute.com']);
});

test('no page on privacy is wider than a phone, in both looks', async () => {
  for (const width of [320, 390, 1200]) {
    await s.browser.size(width, 800);
    await s.browser.open(`${page}#privacy`);
    assert.equal(await s.browser.run('document.documentElement.scrollWidth <= innerWidth'), true, String(width));
  }
});

// Everything the app has, in every place where it stores something.
async function fill() {
  await s.press('#look');
  await s.press('[data-own="pink-land"]');
  await s.browser.run('(async () => { setMarks([["favourite/meowtchi", true]]); await queue; document.dispatchEvent(new Event("visibilitychange")); await queue; })()');
  await s.put('unread-5', { raw: 'broken' });
  await s.browser.open(`${page}#privacy`);
}
const stored = async () => [await s.keys(), await s.browser.run('Object.keys(localStorage).sort()'), await s.browser.run('Object.keys(sessionStorage).sort()')];

test('Remove my data asks first, and then nothing of the app is left in the browser', async () => {
  await fill();
  const before = await stored();
  assert.ok(before[0].length >= 3 && before[1].length === 3, JSON.stringify(before));
  await s.press('[data-keep="remove"]');
  assert.equal(await s.said('dialog'), 'Remove your data from this browser? This deletes your birthday, your devices, your favourites, the characters you have raised, your queue, your settings and the technical notes. Files you have exported are not deleted. Without such a file you cannot get your save back. Remove Cancel');
  // A careless Enter removes nothing.
  assert.equal(await s.browser.run('document.activeElement.dataset.keep'), 'close');
  await s.press('[data-keep="close"]');
  assert.deepEqual(await stored(), before);
  await s.press('[data-keep="remove"]');
  await s.press('[data-keep="remove-all"]');
  assert.equal(await s.said('dialog'), 'Removed. The app has deleted everything it had stored in this browser. Close');
  assert.deepEqual(await stored(), [[], [], []]);
  await s.press('[data-keep="close"]');
  assert.equal(await s.browser.run('document.getElementById("look").innerText.trim()'), 'Follow device');
  await s.browser.open(page);
  assert.deepEqual([await s.ticked(), await s.keys()], [[], []]);
  assert.deepEqual(faults(s.browser), []);
});

test('it also removes a save of a newer version, and leaves what other pages have stored', async () => {
  await s.put('save-2', { app: 'paradise-companion', format: 2 });
  await s.browser.run('localStorage.other = "stays"; localStorage["paradise-look"] = "dark"');
  await s.browser.open(`${page}#privacy`);
  await s.press('[data-keep="remove"]');
  await s.press('[data-keep="remove-all"]');
  // Also after the next look into the storage.
  await s.browser.run('(async () => { document.dispatchEvent(new Event("visibilitychange")); await queue; })()');
  assert.deepEqual([await s.keys(), await s.browser.run('localStorage.other'), await s.browser.run('look')], [[], 'stays', '']);
  await s.browser.run('localStorage.removeItem("other")');
});

test('when the browser does not let the app delete, the window says so and nothing is gone', async () => {
  await s.put('save-1', saveOf({ 'device/pink-land': entry(true, 5) }));
  const end = await s.browser.onEveryPage('IDBObjectStore.prototype.clear = () => { throw new DOMException("no", "UnknownError"); };');
  try {
    await s.browser.open(`${page}#privacy`);
    await s.press('[data-keep="remove"]');
    await s.press('[data-keep="remove-all"]');
    assert.equal(await s.said('dialog'), 'The browser did not let the app delete your save. Nothing was changed. Close');
  } finally { await end(); }
  assert.ok((await s.kept('save-1')).entries['device/pink-land'].value);
});
