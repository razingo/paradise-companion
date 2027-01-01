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

test('the page says who is responsible, what is stored and sent, how long it is kept and how to remove everything', async () => {
  await s.browser.open(`${page}#privacy`);
  assert.deepEqual(await s.browser.run('[...document.querySelectorAll("#page h2")].map((h) => h.innerText)'), [
    '1. Controller and contact', '2. Stored in your browser', '3. Processed when you use the site', '4. Legal bases for processing', '5. Service providers and data transfers',
    '6. How long data is kept', '7. Removing your data', '8. Security', '9. Your rights', '10. Your right to object', '11. Younger visitors', '12. Changes']);
  const words = await s.said('#page');
  for (const part of [
    'no accounts, no advertising, and no advertising or analytics scripts. What you tick, enter, queue or set is stored in your browser only and is not sent to the operator.',
    'Mateusz K. operates this site and is the controller',
    'Questions about privacy: contact@mk-compute.com',
    'the characters you have raised, your queue, the selected look, the part the welcome page opens with and whether you see all fields and planets, each with the time of the last change. An entry you have taken back remains marked as removed, with the time. The birthday is only the day and the month, for the calendar. You can leave it empty.',
    'This site is delivered by Cloudflare. For this purpose Cloudflare processes your IP address, the type of your browser and the files requested.',
    'and can set cookies. cf_clearance notes that your browser has passed a check, and is valid for about 30 minutes.',
    'details of single requests: a sample of all of them, and those that its security features have blocked or flagged.',
    'Cloudflare forwards the email to a mailbox at Google and lists the sender, the recipient, the subject, the time and the result for the operator.',
    'Chrome on Android phones with the services of Google sends Google, among other things, the address of the app, its name and icons, and the versions of Chrome and Android.',
    'The app loads nothing from them beforehand. They receive data, such as your IP address, when you open a link.',
    'for that the operator stays responsible.',
    'for up to 31 days.',
    'Part 3 says how long cf_clearance is valid.',
    'Cloudflare counts the requests to this site and can show the operator totals, such as the number from each country.',
    'protecting it from bots and attacks, and answering email.',
    'The company for Europe is Google Ireland Limited, which is responsible itself for the data it processes there.',
    'and its backups can hold it for up to 6 months.',
    'for at least the last 30 days. Cloudflare names no day on which they end.',
    'A short note on a request about your rights is kept just as long.',
    'Delete my save, at the bottom of every page once something is saved,',
    'no later than 6 months after the matter has been resolved.',
    'Close other tabs with the app first. Remove my data, below, then deletes everything the app has stored in this browser: your save with your settings, and the technical notes.',
    'The app cannot remove the cookies of Cloudflare. Delete them in the settings of your browser.',
    'The app cannot reach files you created with Export Save. Delete them yourself, also copies you have sent to others.',
    'For a save at the old address, open razingo.github.io/paradise-companion in the browser you used then. The page there normally deletes the save and leads you back here.',
    'Someone with access to your device and your browser profile may be able to read it.',
    'You get an answer within one month.',
    'Please do not send copies of identity documents.',
    'does not apply to what this page describes, as none of it is based on consent or a contract.',
    'You can object to that at any time',
    'As on every website, your IP address is processed when you open a page',
  ]) assert.ok(words.includes(part), part);
  // The date stands on top, under the name of the page.
  assert.match(await s.said('.policy'), /^Last updated: \d{1,2} \w+ \d{4} Paradise Companion has no accounts/);
  assert.deepEqual(await s.browser.run('[...document.querySelectorAll("#page a")].map((a) => a.href).filter((a) => !a.startsWith("file:"))'), [
    'mailto:contact@mk-compute.com',
    'https://www.cloudflare.com/privacypolicy/', 'https://policies.google.com/privacy', 'https://policies.google.com/technologies/retention', 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages', 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    'https://www.dataprivacyframework.gov/list', 'https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj', 'https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj',
    'https://razingo.github.io/paradise-companion/',
    'mailto:contact@mk-compute.com', 'https://uodo.gov.pl/', 'https://www.edpb.europa.eu/about-edpb/our-members_en', 'mailto:contact@mk-compute.com']);
});

test('the page on privacy fits a phone and a wide window', async () => {
  for (const width of [320, 390, 1200]) {
    await s.browser.size(width, 800);
    await s.browser.open(`${page}#privacy`);
    assert.equal(await s.browser.run('document.documentElement.scrollWidth <= innerWidth'), true, String(width));
  }
});

// Something in every kind of storage the app uses: the save, a save it could not read, and the notes of the browser and of the tab.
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
  assert.equal(await s.said('dialog'), 'Remove your data from this browser? This deletes your birthday, your devices, your favourites, the characters you have raised, your queue, your settings and the technical notes. Files you have exported are not deleted. Without such a file you cannot get your save back. The save that could not be read is deleted too. Remove Cancel');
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

test('the question of Remove my data names the undo of an import, and leaves out what is not there', async () => {
  const QUESTION = 'Remove your data from this browser? This deletes your birthday, your devices, your favourites, the characters you have raised, your queue, your settings and the technical notes. Files you have exported are not deleted. Without such a file you cannot get your save back.';
  await s.browser.open(`${page}#privacy`);
  await s.press('[data-keep="remove"]');
  assert.equal(await s.said('dialog'), `${QUESTION} Remove Cancel`);
  await s.press('[data-keep="close"]');
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 5) })));
  await s.press('[data-keep="ask-file"]');
  await s.press('[data-keep="yes"]');
  await s.press('[data-keep="close"]');
  await s.press('[data-keep="remove"]');
  assert.equal(await s.said('dialog'), `${QUESTION} The import in this tab can then no longer be undone. Remove Cancel`);
  await s.press('[data-keep="remove-all"]');
  assert.deepEqual(await stored(), [[], [], []]);
});

test('both questions name both things that are lost, and not the undo of another tab', async () => {
  const BOTH = 'The save that could not be read is deleted too. The import in this tab can then no longer be undone.';
  await s.browser.open(`${page}#privacy`);
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 5) })));
  await s.press('[data-keep="ask-file"]');
  await s.press('[data-keep="yes"]');
  await s.press('[data-keep="close"]');
  await s.put('unread-5', { raw: 'broken' });
  await s.browser.reload();
  const questions = async () => {
    await s.press('[data-keep="remove"]');
    const first = await s.said('dialog');
    await s.press('[data-keep="close"]');
    await s.press('[data-keep="delete"]');
    const second = await s.said('.foot');
    await s.press('[data-keep="no"]');
    return [first, second];
  };
  for (const question of await questions()) assert.ok(question.includes(BOTH), question);
  // The record of the undo is still there, but belongs to another tab.
  const here = await s.kept('here');
  await s.put('here', { ...here, undo: { ...here.undo, visit: 'another tab' } });
  await s.browser.reload();
  for (const question of await questions()) {
    assert.ok(question.includes('The save that could not be read is deleted too.'), question);
    assert.ok(!question.includes('undone.'), question);
  }
  assert.equal((await s.kept('here')).undo.visit, 'another tab');
});

test('while the storage cannot be read, both questions come at once and say what the app cannot know', async () => {
  await s.put('unread-5', { raw: 'broken' });
  const end = await s.browser.onEveryPage('window.failing = true; const real = IDBObjectStore.prototype.getAll; IDBObjectStore.prototype.getAll = function (...all) { if (window.failing) throw new DOMException("no", "UnknownError"); return real.apply(this, all); };');
  try {
    await s.browser.open(`${page}#privacy`);
    // At once, without another look that may take seconds.
    assert.equal(await s.browser.run('document.querySelector("[data-keep=remove]").click(); document.querySelector("dialog").open'), true);
    assert.match(await s.said('dialog'), /get your save back\. The app could not look into its storage just now\. A save that could not be read, or the undo of an import, may be lost too\. Remove Cancel$/);
    await s.press('[data-keep="close"]');
    // Somebody ticks a device all the same, so that the last line offers Delete my save.
    await s.browser.run('setDevice("pink-land", true)');
    assert.equal(await s.browser.run('document.querySelector("[data-keep=delete]").click(); Boolean(document.querySelector("[data-keep=gone]"))'), true);
    assert.match(await s.said('.foot'), /you can bring it back\. The app could not look into its storage just now\. A save that could not be read, or the undo of an import, may be lost too\. Delete Cancel/);
    assert.equal(await s.browser.run('document.activeElement.dataset.keep'), 'no');
    await s.press('[data-keep="no"]');
    // The storage answers again, and the app looks when somebody comes back to it.
    await s.browser.run('window.failing = false; document.dispatchEvent(new Event("visibilitychange")); queue');
    await s.press('[data-keep="remove"]');
    assert.match(await s.said('dialog'), /get your save back\. The save that could not be read is deleted too\. Remove Cancel$/);
    await s.press('[data-keep="close"]');
  } finally { await end(); }
  assert.deepEqual(await s.kept('unread-5'), { raw: 'broken' });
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
