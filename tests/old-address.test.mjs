// The two pages for the old address: first the one that helps to take a save along, later the one that only leads on.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openSaves, entry, saveOf, page, root } from './saves.mjs';

const NEW = 'https://paradise-companion.mk-compute.com/';
const moved = pathToFileURL(join(root, 'old-address/pop-up/index.html')).href;
const leads = pathToFileURL(join(root, 'old-address/redirect/index.html')).href;
const SAVE = saveOf({ birthday: entry('02-29', 3), 'device/pink-land': entry(true, 5), 'raised/pink-land/meowtchi': entry(false, 6) }, { later: 'kept' });

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(() => s.fresh());

const databases = () => s.browser.run('indexedDB.databases().then((all) => all.map((d) => d.name))');
const settled = () => s.browser.run('new Promise((r) => { const look = setInterval(() => { if (document.getElementById("part").childElementCount) { clearInterval(look); r(); } }, 5); })');
const PHONE = 'Object.defineProperty(navigator, "userAgent", { get: () => "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X)" });';
const ICON = 'Object.defineProperty(navigator, "standalone", { get: () => true });';
const APP = '{ const real = window.matchMedia.bind(window); window.matchMedia = (q) => (q.includes("display-mode: standalone") ? { matches: true } : real(q)); }';
// Opens the page on a device of this kind.
async function openOn(device, address = moved) {
  const end = device ? await s.browser.onEveryPage(device) : async () => {};
  try {
    await s.browser.open(address);
    await settled();
  } finally { await end(); }
}
const asked = () => s.browser.requests.filter((u) => u.includes('mk-compute.com'));
// The new address is never really opened, see browser.mjs. The browser notes the request all the same, and may try again, so each address
// counts once.
async function untilAsked() {
  for (let i = 0; i < 200 && !asked().length; i += 1) await new Promise((r) => setTimeout(r, 25));
  return [...new Set(asked())];
}
const click = (words) => s.browser.run(`(async () => { [...document.querySelectorAll('button, a')].find((b) => b.innerText === ${JSON.stringify(words)}).click(); await new Promise((r) => setTimeout(r, 60)); })()`);

// For a click after which the page goes away: nothing on it can be waited for.
const leave = (words) => s.browser.run(`setTimeout(() => [...document.querySelectorAll('button')].find((b) => b.innerText === ${JSON.stringify(words)}).click(), 0); 0`);

const TOP = 'Paradise Companion has moved New address: paradise-companion.mk-compute.com ';
const END = ' You can export here until 30 December 2026. After that this address only leads to the new one, and a save that is still here is deleted.';
const HAVE = 'You have a save here. To take it along: Save it as a file. ';
const LAST = ' Continue and delete the save here';
const CASES = [
  ['a save, in a browser', '', true, `${HAVE}Export Save Open the new address, choose Import Save at the bottom of the page and select the file. Open the new address${LAST}`],
  ['a save, in the browser of an iPhone', PHONE, true, `${HAVE}Export Save Open the new address, choose Import Save at the bottom of the page and select the file. Open the new address Did you also add the app to your Home Screen? That app has a save of its own. Open it there too.${LAST}`],
  ['a save, from the Home Screen of an iPhone', PHONE + ICON, true, `${HAVE}In the window that opens choose Save to Files. Export Save Open the new address in Safari. If the button opens it elsewhere, enter the address in Safari yourself. Open the new address Choose Share, then Add to Home Screen. Open the new app, choose Import Save at the bottom of the page and select the file. Only then remove this old app. Its save is removed with it.${LAST}`],
  ['a save, in the installed app', APP, true, `${HAVE}Export Save Open the new address in your browser and install the app from there. Open the new address In the new app choose Import Save at the bottom of the page and select the file. Then remove this old app.${LAST}`],
  ['no save, in a browser', '', false, 'No save here. Did you use the app in another browser or on another device? Open the old address there to export your save. Open the new address'],
  ['no save, in the browser of an iPhone', PHONE, false, 'No save here. Did you add the app to your Home Screen? That app has a save of its own. Open it there to export your save. Did you use another browser or device? Open the old address there. Open the new address'],
  ['no save, from the Home Screen of an iPhone', PHONE + ICON, false, 'No save here. Did you use the app in Safari? Open the old address there to export your save. Then add the app to your Home Screen from the new address and remove this one. Open the new address'],
  ['no save, in the installed app', APP, false, 'No save here. Install the app from the new address in your browser, then remove this one. Did you use it in another browser too? Open the old address there to export your save. Open the new address'],
];

for (const [name, device, withSave, words] of CASES) {
  test(`the old address, ${name}`, async () => {
    if (withSave) await s.put('save-1', SAVE);
    for (const width of [320, 1200]) {
      await s.browser.size(width);
      await openOn(device, `${moved}#pink-land/meowtchi`);
      assert.equal(await s.said('main'), TOP + words + END);
      assert.equal(await s.browser.run('document.documentElement.scrollWidth <= innerWidth'), true);
      assert.ok(await s.browser.run('[...document.querySelectorAll(".button")].every((b) => b.getBoundingClientRect().height >= 44)'));
    }
    assert.deepEqual(await s.browser.run('[...document.querySelectorAll("a.button")].map((a) => a.href)'), [`${NEW}#pink-land/meowtchi`]);
    // The address on top is a link too, and opens apart, so that the steps stay in sight.
    assert.deepEqual(await s.browser.run('[...document.querySelectorAll("h1 + p a")].map((a) => [a.innerText, a.href, a.target, a.rel])'), [['paradise-companion.mk-compute.com', `${NEW}#pink-land/meowtchi`, '_blank', 'noopener']]);
    assert.deepEqual(s.browser.errors, []);
  });
}

test('looking for a save makes no storage, and a look alone, an empty save or an unreadable one is none', async () => {
  await s.browser.open(moved);
  await s.browser.run('new Promise((yes) => { const r = indexedDB.deleteDatabase("paradise-companion"); r.onsuccess = yes; })');
  await openOn('');
  assert.deepEqual(await databases(), []);
  await s.browser.run('localStorage["paradise-look"] = "dark"');
  await openOn('');
  assert.match(await s.said('main'), /No save here\./);
  assert.deepEqual(await databases(), []);
  for (const [key, value] of [['save-1', saveOf({})], ['save-1', 'broken'], ['unread-5', { raw: 'broken' }]]) {
    await s.put(key, value);
    await openOn('');
    assert.match(await s.said('main'), /No save here\./, JSON.stringify(value));
    assert.deepEqual(await s.kept(key), value);
    await s.empty();
  }
});

test('a browser that does not let the page look, or never answers, is not taken for one without a save', async () => {
  await s.put('save-1', SAVE);
  const words = `${TOP}This browser did not let the page look for a save. Load the page again. Load again Open the new address${END}`;
  await openOn('IDBFactory.prototype.open = () => { throw new DOMException("no", "SecurityError"); };');
  assert.equal(await s.said('main'), words);
  await openOn('IDBFactory.prototype.open = () => ({});');
  assert.equal(await s.said('main'), words);
  await leave('Load again');
  await new Promise((r) => setTimeout(r, 300));
  await settled();
  assert.match(await s.said('main'), /You have a save here\./);
});

test('the file has the whole save and the look, and the app at the new address takes it', async () => {
  await s.put('save-1', SAVE);
  await s.browser.run('localStorage["paradise-look"] = "dark"');
  await s.browser.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: s.folder });
  await openOn('');
  await click('Export Save');
  const files = () => readdirSync(s.folder).filter((f) => /^paradise-save-\d{4}-\d\d-\d\d-\d{6}\.json$/.test(f));
  for (let i = 0; i < 200 && !files().length; i += 1) await new Promise((r) => setTimeout(r, 25));
  const file = join(s.folder, files()[0]);
  const made = JSON.parse(readFileSync(file, 'utf8'));
  assert.deepEqual(made.entries, SAVE.entries);
  assert.deepEqual([made.app, made.format, made.later, made.settings.look.value], ['paradise-companion', 1, 'kept', 'dark']);
  assert.ok(Math.abs(new Date(made.saved) - (await s.browser.run('Date.now()'))) < 60000);
  // The save stays until somebody deletes it.
  assert.deepEqual(await s.kept('save-1'), SAVE);
  await s.fresh();
  await s.bring(file);
  await s.press('[data-keep="ask-file"]');
  await s.press('[data-keep="yes"]');
  assert.deepEqual([await s.values(), await s.browser.run('look')], [{ birthday: '02-29', 'device/pink-land': true }, 'dark']);
});

test('what is added in a window beside it is in the file, once somebody comes back to the page', async () => {
  await s.put('save-1', SAVE);
  await openOn(`${PHONE}${ICON}navigator.canShare = () => true; navigator.share = async ({ files }) => { window.shared = await files[0].text(); };`);
  await s.put('save-1', { ...SAVE, entries: { ...SAVE.entries, 'favourite/meowtchi': entry(true, 9) } });
  await s.browser.run('dispatchEvent(new Event("focus")); new Promise((r) => setTimeout(r, 200))');
  await click('Export Save');
  assert.equal(JSON.parse(await s.browser.run('window.shared')).entries['favourite/meowtchi'].value, true);
});

test('from the Home Screen of an iPhone the file goes to the share sheet', async () => {
  await s.put('save-1', SAVE);
  await openOn(`${PHONE}${ICON}navigator.canShare = () => true; navigator.share = async ({ files }) => { window.shared = [files[0].name, await files[0].text()]; };`);
  await click('Export Save');
  const [name, text] = await s.browser.run('window.shared');
  assert.match(name, /^paradise-save-.+\.json$/);
  assert.deepEqual(JSON.parse(text).entries, SAVE.entries);
});

test('Continue and delete asks first, then the save is gone and the new address opens at the same place', async () => {
  await s.put('save-1', SAVE);
  await s.put('here', { exported: 5 });
  await s.browser.run('localStorage["paradise-look"] = "dark"; localStorage["paradise-marked"] = "1"; localStorage.other = "stays"');
  await openOn('', `${moved}#pink-land`);
  s.browser.requests.length = 0;
  await click('Continue and delete the save here');
  assert.equal(await s.said('main'), 'Delete the save here? This deletes your save at the old address and opens the new one. Without an exported file you cannot get it back. Delete and continue Cancel');
  assert.equal(await s.browser.run('document.activeElement.innerText'), 'Cancel');
  await click('Cancel');
  assert.match(await s.said('main'), /You have a save here\./);
  assert.deepEqual([await s.kept('save-1'), asked()], [SAVE, []]);
  await click('Continue and delete the save here');
  await leave('Delete and continue');
  assert.deepEqual(await untilAsked(), [NEW]);
  await openOn('');
  assert.match(await s.said('main'), /No save here\./);
  assert.deepEqual([await s.keys(), await s.browser.run('({ ...localStorage })')], [[], { other: 'stays' }]);
  await s.browser.run('localStorage.clear()');
});

test('a change after the export is named before somebody deletes', async () => {
  const QUESTION = 'This deletes your save at the old address and opens the new one. Without an exported file you cannot get it back. Delete and continue Cancel';
  await s.put('save-1', SAVE);
  await openOn('');
  // Not a file in the folder of the tests: only what the page remembers of it counts here.
  await s.browser.run('HTMLAnchorElement.prototype.click = () => {}');
  await click('Export Save');
  await click('Continue and delete the save here');
  assert.equal(await s.said('main'), `Delete the save here? ${QUESTION}`);
  await click('Cancel');
  await s.put('save-1', { ...SAVE, entries: { ...SAVE.entries, 'favourite/meowtchi': entry(true, 9) } });
  await click('Continue and delete the save here');
  assert.equal(await s.said('main'), `Delete the save here? Your save has changed since you exported it. Export it again to keep the changes. ${QUESTION}`);
  await click('Cancel');
  await click('Export Save');
  await click('Continue and delete the save here');
  assert.equal(await s.said('main'), `Delete the save here? ${QUESTION}`);
});

test('the question stays when the storage no longer answers', async () => {
  await s.put('save-1', SAVE);
  await openOn('');
  // A look that is under way when the question comes, and fails after it.
  await s.browser.run('IDBFactory.prototype.open = () => { const r = {}; setTimeout(() => { r.error = new DOMException("no", "UnknownError"); r.onerror({ preventDefault() {} }); }, 60); return r; }; dispatchEvent(new Event("focus"))');
  await click('Continue and delete the save here');
  await s.browser.run('new Promise((r) => setTimeout(r, 400))');
  assert.match(await s.said('main'), /^Delete the save here\? /);
});

test('an unreadable save next to a good one is not deleted by the page', async () => {
  await s.put('save-1', SAVE);
  await s.put('unread-5', { raw: 'broken' });
  await openOn('');
  s.browser.requests.length = 0;
  await click('Continue and delete the save here');
  await leave('Delete and continue');
  await untilAsked();
  await s.browser.open(moved);
  assert.deepEqual(await s.keys(), ['unread-5']);
});

test('when the browser does not let the page delete, it says so and stays', async () => {
  await s.put('save-1', SAVE);
  await openOn('IDBObjectStore.prototype.delete = () => { throw new DOMException("no", "UnknownError"); };');
  s.browser.requests.length = 0;
  await click('Continue and delete the save here');
  await click('Delete and continue');
  assert.match(await s.said('main'), /The browser did not let the page delete your save\. Nothing was changed\./);
  assert.deepEqual([await s.kept('save-1'), asked()], [SAVE, []]);
});

test('the later page deletes what is left and leads on, also when it cannot delete', async () => {
  await s.put('save-1', SAVE);
  await s.put('unread-5', { raw: 'broken' });
  await s.browser.run('localStorage["paradise-look"] = "dark"; localStorage.other = "stays"');
  s.browser.requests.length = 0;
  await s.browser.send('Page.navigate', { url: 'about:blank' });
  await s.browser.send('Page.navigate', { url: `${leads}#pink-land` });
  assert.deepEqual(await untilAsked(), [NEW]);
  await s.browser.open(moved);
  assert.deepEqual([await databases(), await s.browser.run('({ ...localStorage })')], [[], { other: 'stays' }]);
  await s.browser.run('localStorage.clear()');
  const end = await s.browser.onEveryPage('IDBFactory.prototype.deleteDatabase = () => ({}); Object.defineProperty(window, "localStorage", { get() { throw new Error("no"); } });');
  try {
    s.browser.requests.length = 0;
    await s.browser.send('Page.navigate', { url: leads });
    assert.deepEqual(await untilAsked(), [NEW]);
  } finally { await end().catch(() => {}); }
});

test('both pages use the https address of the old site before they touch a save, and need no script to show the way', () => {
  for (const folder of ['pop-up', 'redirect']) {
    const html = readFileSync(join(root, `old-address/${folder}/index.html`), 'utf8');
    assert.match(html, /Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'"/);
    assert.match(html, /name="robots" content="noindex, nofollow"/);
    assert.match(html, new RegExp(`<noscript>[\\s\\S]*href="${NEW}"[\\s\\S]*</noscript>`));
  }
});

test('an iPhone opens the first page from the Home Screen as an app, as it did with the old one', () => {
  assert.match(readFileSync(join(root, 'old-address/pop-up/index.html'), 'utf8'), /<meta name="apple-mobile-web-app-capable" content="yes">/);
});

test('http leads to https on GitHub, and nowhere else', async () => {
  for (const address of [moved, leads]) {
    await s.browser.send('Page.navigate', { url: 'about:blank' });
    await s.browser.open(moved);
    const source = readFileSync(join(root, address === moved ? 'old-address/pop-up/moved.js' : 'old-address/redirect/leads.js'), 'utf8');
    const line = source.match(/^const secureAddress = .+$/m)[0];
    const to = (from) => s.browser.run(`(() => { ${line} return secureAddress(${JSON.stringify(from)}); })()`);
    assert.equal(await to('http://razingo.github.io/paradise-companion/#pink-land'), 'https://razingo.github.io/paradise-companion/#pink-land');
    for (const other of ['https://razingo.github.io/paradise-companion/', 'http://127.0.0.1:8080/', 'file:///C:/x.github.io/index.html']) assert.equal(await to(other), '', other);
  }
});

const workflow = () => readFileSync(join(root, '.github/workflows/old-address.yml'), 'utf8').replaceAll('\r\n', '\n');
test('the pages for the old address go online only when somebody starts them by hand', () => {
  const [, on] = workflow().match(/\non:\n([\s\S]+?)\n\n?permissions: \{\}/);
  assert.deepEqual([...on.matchAll(/^ {2}(\w+):/gm)].map((m) => m[1]), ['workflow_dispatch']);
  assert.match(workflow(), /github\.ref == 'refs\/heads\/main'/);
  assert.doesNotMatch(workflow(), /secrets\./);
  for (const folder of ['pop-up', 'redirect']) assert.ok(existsSync(join(root, 'old-address', folder)) && workflow().includes(`- ${folder}\n`), folder);
});

test('the page that only leads on, and deletes, does not go up before 30 December 2026 is over everywhere', () => {
  const script = workflow().match(/run: \|\n((?: {10}.*\n)+)/)[1].replace(/^ {10}/gm, '');
  const run = (which, moment) => {
    try {
      execFileSync('bash', ['-c', `date() { command date -d @${Date.parse(moment) / 1000} "$@"; }\n${script}`], { env: { ...process.env, PAGE: which }, stdio: 'pipe' });
      return true;
    } catch { return false; }
  };
  assert.deepEqual([run('redirect', '2026-12-31T00:05Z'), run('redirect', '2026-12-31T11:59Z'), run('redirect', '2026-12-31T12:00Z'), run('redirect', '2027-01-04T10:00Z'), run('pop-up', '2026-12-24T10:00Z'), run('', '2027-01-04T10:00Z')], [false, false, true, true, true, false]);
});
