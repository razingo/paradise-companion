// The question on the welcome page and the page Settings: which part comes first there, also in the save and its file, the
// way back from the pages in the corner, and light and dark.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { openSaves, entry, saveOf, faults, page, root } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(async () => {
  await s.fresh();
  await s.browser.size(390, 800);
  await firstVisit();
});
const QUESTION = 'What do you want to see first?';
const asks = () => s.browser.run(`(() => { const q = document.querySelector('.ask'); return Boolean(q?.getClientRects().length) && getComputedStyle(q).visibility === 'visible' && q.querySelector('h2').innerText.replace(/\\s+/g, ' ').trim() === '${QUESTION}'; })()`);
// The part of the welcome page that a phone shows, and the button that says so.
const part = () => s.browser.run('[[...document.querySelectorAll(".door")].filter((d) => d.getClientRects().length).map((d) => d.id).join(), document.querySelector(".switch [aria-pressed=true]").dataset.way]');
const view = async () => (await s.kept('save-1'))?.settings?.view?.value;
const picked = () => s.browser.run('document.querySelector("[name=first]:checked").value');
const pick = (value) => s.browser.run(`(async () => { document.querySelector('[name=first][value=${value}]').click(); await new Promise((r) => setTimeout(r, 0)); await queue; })()`);
// Opens the app anew, as after the tab was closed: the tab remembers nothing then.
const anew = async (address = '') => {
  await s.browser.run('sessionStorage.clear(); places = {}; 0');
  await s.browser.open(page + address);
  await s.browser.run('queue');
};
// The page that is still open notes nothing any more, also when the narrow window reaches it late.
const firstVisit = async () => {
  await s.browser.run('firstVisit = false; for (const name of ["paradise-asked", "paradise-asked-app"]) localStorage.removeItem(name)');
  await anew();
};
const withView = (value, entries = {}) => saveOf(entries, { settings: { view: entry(value, 5) } });
const take = async (which = 'file') => {
  await s.press(`[data-keep="ask-${which}"]`);
  await s.press('[data-keep="yes"]');
};
const DEVICE = ['device', 'device'];
const PLACE = ['place', 'place'];

test('the question comes on a phone, and after an answer the welcome page opens with that part', async () => {
  assert.deepEqual([await asks(), await part()], [true, DEVICE]);
  assert.equal(await s.said('.ask'), `${QUESTION} Your device Fields and planets You can change it in the settings.`);
  await s.press('[data-first="place"]');
  assert.deepEqual([await asks(), await part(), await view()], [false, PLACE, 'place']);
  // The keyboard goes on with the two buttons, as the ones of the question are gone.
  assert.equal(await s.browser.run('document.activeElement.dataset.way'), 'place');
  await anew();
  assert.deepEqual([await asks(), await part()], [false, PLACE]);
  // Also when only the save is left.
  await s.browser.run('localStorage.clear()');
  await anew();
  assert.deepEqual([await asks(), await part()], [false, PLACE]);
  assert.deepEqual(faults(s.browser), []);
});

test('the question belongs to the first visit, also when nobody answers', async () => {
  await s.go('pink-land');
  await s.go('');
  assert.equal(await asks(), true);
  await anew();
  assert.deepEqual([await asks(), await part(), await s.keys()], [false, DEVICE, []]);
  // Whoever has only seen the other pages or a wide window has not been asked yet.
  await s.browser.run('localStorage.removeItem("paradise-asked")');
  await anew('#pink-land');
  await s.browser.size(1200);
  await anew();
  assert.equal(await asks(), false);
  await anew();
  await s.browser.size(390, 800);
  await s.browser.run('new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)))');
  assert.equal(await asks(), true);
  await anew();
  assert.equal(await asks(), false);
  assert.deepEqual(faults(s.browser), []);
});

// The app installed on Android shares what the browser remembers.
const installed = async (work) => {
  const back = await s.browser.onEveryPage('const real = matchMedia; window.matchMedia = (q) => (q.includes("standalone") ? { matches: true, addEventListener() {} } : real.call(window, q));');
  try { await work(); } finally { await back(); }
};

test('the installed app asks the first time it is opened, whatever was done in the browser, and never again', async () => {
  for (const [tap, first, saved] of [[undefined, DEVICE, undefined], ['close', DEVICE, undefined], ['place', PLACE, 'place']]) {
    await firstVisit();
    if (tap) await s.press(`[data-first="${tap}"]`);
    await installed(async () => {
      await anew();
      assert.deepEqual([await asks(), await part(), await view()], [true, first, saved], `${tap}`);
      // It stays on that visit, and the x leaves the answer of the browser in. In the first round nobody answers in the app either.
      await s.go('pink-land');
      await s.go('');
      assert.equal(await asks(), true, `${tap}`);
      if (tap) await s.press('[data-first="close"]');
      assert.deepEqual([await asks(), await part(), await view()], [!tap, first, saved], `${tap}`);
      await anew();
      assert.deepEqual([await asks(), await part()], [false, first], `${tap}`);
    });
    // And the browser does not ask again because of it.
    await anew();
    assert.equal(await asks(), false, `${tap}`);
  }
  assert.deepEqual(faults(s.browser), []);
});

test('in the installed app another answer counts, a file with the other part ends the question, and Delete my save brings it back in both', async () => {
  await s.press('[data-first="place"]');
  await installed(async () => {
    await anew();
    await s.press('[data-first="device"]');
    assert.deepEqual([await asks(), await part(), await view()], [false, DEVICE, 'device']);
    await firstVisit();
    assert.equal(await asks(), true);
    await s.bring(s.file(withView('place')));
    await take();
    assert.deepEqual([await asks(), await part()], [false, PLACE]);
    await s.press('[data-keep="close"]');
    await s.press('[data-keep="delete"]');
    await s.press('[data-keep="gone"]');
    assert.deepEqual([await asks(), await part()], [true, DEVICE]);
  });
  await anew();
  assert.equal(await asks(), true);
});

test('the x leaves the default in, and the part that is in view stays', async () => {
  await s.press('.switch [data-way="place"]');
  assert.equal(await s.browser.run('document.querySelector("[data-first=close]").getAttribute("aria-label")'), 'Close');
  await s.press('[data-first="close"]');
  assert.deepEqual([await asks(), await part(), await s.keys()], [false, PLACE, []]);
  await anew();
  assert.deepEqual([await asks(), await part()], [false, DEVICE]);
  await s.go('settings');
  assert.equal(await picked(), 'device');
});

test('an answer that was tapped right before the page was left holds', async () => {
  await s.browser.run('document.querySelector("[data-first=place]").click(); location.reload(); 0').catch(() => {});
  await anew();
  assert.deepEqual([await asks(), await part(), await view()], [false, PLACE, 'place']);
});

test('in a wide window nobody is asked, and both parts stand side by side whatever was chosen', async () => {
  await s.browser.size(1200);
  await s.browser.open(page);
  assert.equal(await asks(), false);
  await s.go('settings');
  await pick('place');
  await s.go('');
  assert.deepEqual([await asks(), (await part())[0]], [false, 'device,place']);
});

test('the question fits a small phone, and all of it is easy to hit', async () => {
  for (const [width, dark] of [[320, false], [390, true], [699, false]]) {
    await s.browser.size(width, 700);
    await s.browser.dark(dark);
    await firstVisit();
    const r = await s.browser.run(`(() => {
      const box = (e) => e.getBoundingClientRect();
      const q = box(document.querySelector('.ask'));
      const buttons = [...document.querySelectorAll('.ask button')].map(box);
      const head = document.createRange(); head.selectNodeContents(document.querySelector('.ask h2'));
      const x = box(document.querySelector('[data-first=close]'));
      return { small: buttons.filter((b) => b.width < 44 || b.height < 44).length, out: buttons.filter((b) => b.left < q.left || b.right > q.right).length, meets: [...head.getClientRects()].some((h) => h.right > x.left && h.bottom > x.top && h.top < x.bottom), wide: document.documentElement.scrollWidth <= innerWidth };
    })()`);
    assert.deepEqual(r, { small: 0, out: 0, meets: false, wide: true }, String(width));
  }
  await s.browser.dark(false);
});

test('the settings have Your device as the default, and a new choice shows at once on the welcome page', async () => {
  // Somebody has moved to the devices before.
  await s.press('.switch [data-way="device"]');
  await s.go('settings');
  assert.deepEqual([await s.said('h1'), await picked()], ['Settings', 'device']);
  assert.match(await s.said('#page'), /First on the welcome page On a phone the welcome page shows one of its two parts at a time\. Choose the one it opens with\. Your device Fields and planets In a wide window both parts stand side by side\./);
  await pick('place');
  assert.equal(await view(), 'place');
  await s.go('');
  assert.deepEqual([await asks(), await part()], [false, PLACE]);
  await s.go('settings');
  assert.equal(await picked(), 'place');
  // On the way through the app the part used last comes, as before.
  await s.go('');
  await s.press('.switch [data-way="device"]');
  await s.go('calendar');
  await s.go('');
  assert.deepEqual(await part(), DEVICE);
  assert.deepEqual(faults(s.browser), []);
});

test('whoever has seen the settings is not asked any more, and nothing is saved by that', async () => {
  // Somebody has moved to the fields before.
  await s.press('.switch [data-way="place"]');
  await s.go('settings');
  await s.go('');
  assert.deepEqual([await asks(), await part(), await s.keys()], [false, PLACE, []]);
  await anew();
  assert.deepEqual([await asks(), await part()], [false, DEVICE]);
});

test('the import has a line for the first part, takes it over at once and can undo it', async () => {
  await s.go('settings');
  await s.bring(s.file(withView('place', { birthday: entry('01-14', 5) })));
  assert.match(await s.said('dialog'), /Your birthday Not entered 14 January First on the welcome page Your device Fields and planets Cancel/);
  await take();
  assert.deepEqual([await view(), await picked()], ['place', 'place']);
  await s.press('[data-keep="undo"]');
  assert.deepEqual([await view(), await picked()], [undefined, 'device']);
  await s.press('[data-keep="close"]');
  assert.deepEqual(faults(s.browser), []);
});

test('the first part of the app can stay while the rest of the file comes in', async () => {
  await s.press('[data-first="device"]');
  await s.bring(s.file(withView('place', { birthday: entry('01-14', 5) })));
  await s.press('[data-side="app"][data-lines="@view"]');
  await take('custom');
  assert.deepEqual([await view(), await s.values(), await part()], ['device', { birthday: '01-14' }, DEVICE]);
});

test('Your device stays too when nobody has chosen it, and a file with the other part ends the question', async () => {
  const file = s.file(withView('place', { birthday: entry('01-14', 5) }));
  await s.bring(file);
  await s.press('[data-side="app"][data-lines="@view"]');
  await take('custom');
  assert.deepEqual([await view(), await s.values(), await part(), await asks()], [undefined, { birthday: '01-14' }, DEVICE, true]);
  await s.press('[data-keep="close"]');
  // It shows at once, also when somebody has used the other part before, and so does the way back.
  await s.press('.switch [data-way="device"]');
  await s.bring(file);
  await take();
  assert.deepEqual([await view(), await part(), await asks()], ['place', PLACE, false]);
  await s.press('[data-keep="undo"]');
  assert.deepEqual([await view(), await part()], [undefined, DEVICE]);
});

test('a file that says Your device changes nothing about the first part, and has no line about it', async () => {
  await s.bring(s.file(withView('device', { birthday: entry('01-14', 5) })));
  assert.doesNotMatch(await s.said('dialog'), /First on the welcome page|newer version/);
  await take();
  assert.deepEqual([await view(), await part(), await s.values()], [undefined, DEVICE, { birthday: '01-14' }]);
  await s.press('[data-keep="undo"]');
  assert.deepEqual([await view(), await s.values()], [undefined, {}]);
});

test('a file without the first part leaves the one of the app, whoever made it', async () => {
  await s.press('[data-first="place"]');
  for (const file of [...['1.4.0', '1.6.0', '1.7.0'].map((v) => join(root, `tests/saves/${v}.json`)), s.file(withView('compact', { 'device/jade-forest': entry(true, 5) }))]) {
    await s.bring(file);
    assert.doesNotMatch(await s.said('dialog'), /First on the welcome page/, file);
    await take();
    assert.match(await s.said('dialog'), /^Done\./, file);
    assert.deepEqual([await view(), await part()], ['place', PLACE], file);
    await s.press('[data-keep="close"]');
  }
  assert.equal(await s.browser.run('look'), 'dark');
});

test('a save of 1.7.0 opens as it was, and the question comes once', async () => {
  await s.bring(join(root, 'tests/saves/1.7.0.json'));
  await take();
  const { settings, entries } = await s.kept('save-1');
  await s.put('save-1', { ...saveOf(entries), settings });
  await firstVisit();
  assert.deepEqual([(await s.ticked()).sort(), await s.browser.run('look'), await asks(), (await s.kept('save-1')).settings], [['blue-water', 'my-lab'], 'dark', true, settings]);
  await anew();
  assert.equal(await asks(), false);
});

test('Export Save has the first part, and on an iPhone the answer opens no window', async () => {
  const back = await s.browser.onEveryPage('Object.defineProperty(navigator, "userAgent", { get: () => "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)" }); HTMLAnchorElement.prototype.click = () => {}; URL.createObjectURL = (file) => { window.gave = file; return "blob:none"; };');
  try {
    await s.browser.open(page);
    await s.press('[data-first="place"]');
    assert.equal(await s.browser.run('Boolean(document.querySelector("dialog[open]"))'), false);
    await s.press('[data-keep="export"]');
    const file = JSON.parse(await s.browser.run('gave.text()'));
    assert.deepEqual([file.settings.view.value, file.entries], ['place', {}]);
  } finally { await back(); }
});

test('Delete my save and Remove my data bring the question back, and another open tab forgets the answer', async () => {
  await s.press('[data-first="place"]');
  const other = await s.otherTab(page);
  try {
    assert.equal(await other.run('firstPart'), 'place');
    await s.press('[data-keep="delete"]');
    await s.press('[data-keep="gone"]');
    assert.deepEqual([await asks(), await s.keys(), await s.browser.run('localStorage["paradise-view"] ?? null')], [true, [], null]);
    await other.until(() => other.run('firstPart === undefined'), 'the first part of the other tab');
    await s.press('[data-first="place"]');
    await other.until(() => other.run('firstPart === "place"'), 'the answer in the other tab');
  } finally { await other.close(); }
  // Also on the page Settings, which has the choice itself.
  await s.go('settings');
  await s.press('[data-keep="delete"]');
  await s.press('[data-keep="gone"]');
  await s.go('');
  assert.equal(await asks(), true);
  await anew();
  assert.equal(await asks(), false);
  await s.go('privacy');
  await s.press('[data-keep="remove"]');
  await s.press('[data-keep="remove-all"]');
  await s.press('[data-keep="close"]');
  await s.go('');
  assert.deepEqual([await asks(), await s.keys(), await s.browser.run('localStorage["paradise-view"] ?? null')], [true, [], null]);
});

test('nothing is written for somebody who has not answered', async () => {
  await s.go('settings');
  await s.browser.run('queue');
  assert.deepEqual(await s.keys(), []);
});

test('the way back from Settings, Credits and Privacy leads to the same place, also on the page of a life', async () => {
  for (const life of ['pink-land/mametchi', 'neon-planets/zatchi', 'pink-land']) {
    await anew(`#${life}`);
    // A browser keeps 50 steps, and the tests before this one have used them up.
    await s.browser.send('Page.resetNavigationHistory');
    await s.browser.run('scrollTo(0, 500); new Promise((r) => setTimeout(r, 60))');
    // From one of them to the next, and all the way back.
    for (const next of ['settings', 'credits', 'privacy']) await s.browser.run(`document.querySelector('#bottom a[href="#${next}"]').click(); new Promise((r) => setTimeout(r, 80))`);
    for (let i = 0; i < 3; i += 1) await s.browser.run('history.back(); new Promise((r) => setTimeout(r, 150))');
    assert.deepEqual(await s.browser.run('[location.hash, scrollY]'), [`#${life}`, 500]);
  }
  // A life that is opened with a click still starts at its top.
  await s.browser.run('document.querySelector(\'a[href="#pink-land/mametchi"]\').click(); new Promise((r) => setTimeout(r, 80))');
  assert.deepEqual(await s.browser.run('[location.hash, scrollY]'), ['#pink-land/mametchi', 0]);
});

test('the settings have light and dark too, and the lightbulb and the page always show the same choice', async () => {
  const chosen = () => s.browser.run('[document.querySelector("[name=look]:checked").value, look, document.documentElement.classList.contains("dark")]');
  await s.browser.dark(false);
  try {
    await s.go('settings');
    assert.match(await s.said('#page'), /Light or dark Follow device Light look Dark look The lightbulb at the top of every page changes it too\. First on the welcome page/);
    const choose = (value) => s.browser.run(`(async () => { document.querySelector('[name=look][value="${value}"]').click(); await new Promise((r) => setTimeout(r, 0)); await queue; })()`);
    const values = await s.browser.run('[...document.querySelectorAll("[name=look]")].map((e) => e.value)');
    assert.deepEqual(await chosen(), [values[0], '', false]);
    await choose('dark');
    assert.deepEqual([await chosen(), (await s.kept('save-1')).settings.look.value, await s.browser.run('localStorage["paradise-look"]')], [['dark', 'dark', true], 'dark', 'dark']);
    assert.match(await s.browser.run('document.getElementById("look").textContent'), /Dark look/);
    // The lightbulb goes on to the next one, and the page follows.
    await s.press('#look');
    assert.deepEqual(await chosen(), ['', '', false]);
    await choose('light');
    await s.browser.dark(true);
    assert.deepEqual(await chosen(), ['light', 'light', false]);
    assert.deepEqual(faults(s.browser), []);
  } finally { await s.browser.dark(false); }
});
