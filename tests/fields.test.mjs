// The setting that shows all fields and planets or only those of the ticked devices: the question on the welcome page, the page
// Settings, what follows it, and the save with its file.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { entry, faults, openSaves, page, root, saveOf } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(async () => { await s.fresh(); });

const PINK = ['Land Field', 'Water Field', 'Sky Field'];
const run = (code) => s.browser.run(code);
const tiles = () => run('[...document.querySelectorAll(".land:not(.everyone) > b")].map((b) => b.innerText.trim())');
const bands = () => run('[...document.querySelectorAll(".part")].filter((p) => p.getClientRects().length && p.querySelector(".band h2")).map((p) => p.querySelector("h2").innerText.trim())');
const kept = async () => (await s.kept('save-1'))?.settings?.fields?.value;
const picked = () => run('document.querySelector("[name=which]:checked").value');
const pick = (value) => run(`(async () => { document.querySelector('[name=which][value=${value}]').click(); await new Promise((r) => setTimeout(r, 0)); await queue; })()`);
const sees = (selector) => run(`Boolean(document.querySelector(${JSON.stringify(selector)})?.getClientRects().length)`);
// Which question stands on the welcome page.
const asked = async () => ((await sees('.ask')) ? s.said('.ask h2') : '');
const FIRST = 'What do you want to see first?';
const SECOND = 'Do you want to see all fields and planets?';
const anew = async (address = '') => {
  await run('sessionStorage.clear(); places = {}; 0');
  await s.browser.open(page + address);
  await run('queue');
};
// What the browser remembers would count more than this save.
async function openWith(own, value, address = '') {
  await run('localStorage.removeItem("paradise-fields")');
  await s.put('save-1', saveOf(Object.fromEntries(own.map((id, i) => [`device/${id}`, entry(true, i + 1)])), value ? { settings: { fields: entry(value, 9) } } : {}));
  await anew(address);
}
// As on the first visit, where neither question has been seen.
async function firstVisit(width) {
  await s.browser.size(width, 800);
  await run('firstVisit = false; whichVisit = false; for (const name of ["asked", "asked-app", "asked-fields"]) localStorage.removeItem(`paradise-${name}`)');
  await anew();
}

test('all fields and planets show until somebody chooses, and then only those of the ticked devices', async () => {
  await openWith(['pink-land']);
  assert.equal((await tiles()).length, 9);
  await s.go('settings');
  assert.match(await s.said('#page'), /Fields and planets Do you want to see all fields and planets, or only those of your devices\? This counts for the welcome page and for All fields\. All of them Only those of my devices As long as you have not ticked a device, you see all of them\. My Lab Tamagotchi has no field or planet of its own\./);
  assert.equal(await picked(), 'all');
  await pick('mine');
  assert.deepEqual([await kept(), await picked()], ['mine', 'mine']);
  await s.go('');
  assert.deepEqual(await tiles(), PINK);
  await s.go('all-fields');
  assert.deepEqual(await bands(), PINK);
  await anew();
  assert.deepEqual(await tiles(), PINK);
  await s.go('settings');
  await pick('all');
  await s.go('');
  assert.equal((await tiles()).length, 9);
  assert.deepEqual(faults(s.browser), []);
});

test('two devices show the fields of both, each once, and a tick changes the tiles at once', async () => {
  await openWith(['pink-land'], 'mine');
  await s.press('[data-own="neon-planets"]');
  const both = await tiles();
  assert.deepEqual([...both].sort(), [...PINK, 'Cosmic Planet', 'New Tamagotchi Planet', 'Tamagotchi Planet'].sort());
  // Nothing doubles, and they stand in the order they have when the page is opened with them.
  await anew();
  assert.deepEqual(await tiles(), both);
  await s.press('[data-own="pink-land"]');
  assert.deepEqual((await tiles()).sort(), ['Cosmic Planet', 'New Tamagotchi Planet', 'Tamagotchi Planet']);
  // Without a device, or with My Lab alone, everything is there.
  await s.press('[data-own="neon-planets"]');
  assert.equal((await tiles()).length, 9);
  await s.press('[data-own="my-lab"]');
  assert.equal((await tiles()).length, 9);
  assert.deepEqual(faults(s.browser), []);
});

test('the moving card and the numbers on All fields count only what is shown, and My Lab comes with its planets', async () => {
  // Standing still the card has one field, another one each time.
  await s.browser.stillness(true);
  await openWith(['pink-land'], 'mine');
  const seen = await run(`(async () => { const all = new Set(); for (let i = 0; i < 40; i += 1) { await playFields(); all.add(document.querySelector('.everyone .ground.in [data-place]')?.dataset.place); } return [...all].filter(Boolean); })()`);
  await s.browser.stillness(false);
  assert.deepEqual(seen.sort(), [...PINK].sort());
  await s.go('all-fields');
  assert.match(await s.said('#shown-far'), /0 of 51/);
  assert.doesNotMatch(await s.said('#shown-far'), /My Lab/);
  await openWith(['neon-planets'], 'mine', '#all-fields');
  assert.match(await s.said('#shown-far'), /0 of 49/);
  assert.match(await s.said('#shown-far'), /22/);
  assert.equal(await run('[...document.querySelectorAll("#page [data-who]")].filter((e) => e.getClientRects().length && CHARACTERS.get(e.dataset.who).guest).length'), 22);
});

test('a link to a field that is hidden still opens it', async () => {
  await openWith(['pink-land'], 'mine', '#field/forest-field');
  assert.equal(await s.said('h1'), 'Forest Field');
  assert.ok(await run('document.querySelectorAll("#page .tile, #page [data-who]").length') > 5);
});

test('the i is only there while a field is hidden, opens a box that moves nothing, and closes with a tap beside it or Escape', async () => {
  // The tiles pop up when a page comes, which would look like moving.
  await s.browser.stillness(true);
  for (const [width, address] of [[320, ''], [390, '#all-fields'], [1200, '']]) {
    await s.browser.size(width, 800);
    await openWith(['pink-land'], 'mine', address);
    if (width < 700 && !address) await s.press('.switch [data-way="place"]');
    assert.equal(await sees('.about'), true, `${width}`);
    const place = () => run('[...document.querySelectorAll("#page .land, #page .part")].filter((e) => e.getClientRects().length).map((e) => Math.round(e.getBoundingClientRect().top + scrollY)).join()');
    const was = await place();
    const box = () => run('document.querySelector(".about p").checkVisibility()');
    assert.equal(await box(), false);
    await s.press('.about summary');
    assert.equal(await s.said('.about p'), 'Only the fields and planets of your devices are shown. You can change it in the settings.');
    const r = await run('(() => { const p = document.querySelector(".about p").getBoundingClientRect(); const i = document.querySelector(".about summary").getBoundingClientRect(); return [p.left >= 0 && p.right <= innerWidth, i.width >= 44 && i.height >= 44, document.documentElement.scrollWidth <= innerWidth]; })()');
    assert.deepEqual([await box(), await place() === was, ...r], [true, true, true, true, true], `${width}`);
    // A tap in the box leaves it open, one beside it closes it, also where an iPhone reports only the touch and no click.
    await run('document.querySelector(".about p").dispatchEvent(Object.assign(new Event("touchstart", { bubbles: true }), { touches: [{ clientX: 5, clientY: 5 }] }))');
    assert.equal(await box(), true);
    for (const beside of ['document.querySelector("h1").click()', 'document.querySelector("h1").dispatchEvent(Object.assign(new Event("touchstart", { bubbles: true }), { touches: [{ clientX: 5, clientY: 5 }] }))', 'document.querySelector("h1").dispatchEvent(new Event("pointerdown", { bubbles: true }))']) {
      await run(`${beside}; 0`);
      assert.equal(await box(), false, beside);
      await s.press('.about summary');
    }
    for (const type of ['keyDown', 'keyUp']) await s.browser.send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    assert.deepEqual([await box(), await run('document.activeElement.tagName')], [false, 'SUMMARY']);
  }
  await s.browser.stillness(false);
  await s.browser.size(1200);
  // Nothing is hidden with all of them, with every device, or without one.
  for (const [own, value] of [[['pink-land'], 'all'], [['pink-land', 'jade-forest', 'orange-tropics', 'neon-planets'], 'mine'], [[], 'mine']]) {
    await openWith(own, value);
    assert.deepEqual([await sees('.about'), (await tiles()).length], [false, 9], own.join());
  }
  assert.deepEqual(faults(s.browser), []);
});

test('on a phone the second question comes right after the first, and its answer counts at once', async () => {
  await firstVisit(390);
  assert.equal(await asked(), FIRST);
  await s.press('[data-first="place"]');
  assert.equal(await asked(), SECOND);
  assert.equal(await s.said('.ask'), `${SECOND} All of them Only those of my devices You can change it in the settings. It counts once you have ticked a device.`);
  assert.equal(await run('document.activeElement === document.querySelector(".ask h2")'), true, 'the keyboard goes on with the second question');
  await s.press('[data-which="mine"]');
  assert.deepEqual([await asked(), await kept(), await run('document.activeElement.dataset.way')], ['', 'mine', 'place']);
  await anew();
  assert.equal(await asked(), '');
  assert.deepEqual(faults(s.browser), []);
});

test('the x of the first question also leads to the second, whose x leaves everything as it is', async () => {
  await firstVisit(390);
  await s.press('[data-first="close"]');
  assert.equal(await asked(), SECOND);
  await s.press('[data-which="close"]');
  assert.deepEqual([await asked(), await kept(), await s.keys()], ['', undefined, []]);
  await anew();
  assert.equal(await asked(), '');
});

test('a double tap and a held Enter answer only the first question', async () => {
  for (const value of ['device', 'place', 'close']) {
    await s.fresh();
    await firstVisit(390);
    const [x, y] = await run(`(() => { const b = document.querySelector('[data-first="${value}"]').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
    for (const clickCount of [1, 2]) for (const type of ['mousePressed', 'mouseReleased']) await s.browser.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount });
    await run('queue');
    assert.deepEqual([await asked(), await kept()], [SECOND, undefined], value);
  }
  await s.fresh();
  await firstVisit(390);
  await run('document.querySelector("[data-first=place]").focus()');
  const enter = (type, autoRepeat) => s.browser.send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined, autoRepeat });
  await enter('keyDown', false);
  for (let i = 0; i < 10; i += 1) { await enter('keyDown', true); await run('new Promise((r) => setTimeout(r, 80))'); }
  await enter('keyUp', false);
  assert.deepEqual([await asked(), await kept()], [SECOND, undefined]);
  // The next key leads into the question.
  await s.browser.tab();
  assert.equal(await run('Boolean(document.activeElement.closest(".ask"))'), true);
});

test('a double tap and a held Enter on the second question open no page', async () => {
  for (const [width, value] of [[320, 'all'], [390, 'all'], [390, 'mine'], [800, 'all'], [1200, 'mine'], [1200, 'close']]) {
    await s.fresh();
    await firstVisit(width);
    if (width < 700) await s.press('[data-first="place"]');
    const [x, y] = await run(`(() => { const b = document.querySelector('[data-which="${value}"]').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
    if (width < 700) await run('new Promise((r) => setTimeout(r, 600))');
    for (const clickCount of [1, 2]) {
      for (const type of ['mousePressed', 'mouseReleased']) await s.browser.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount });
      await run('new Promise((r) => setTimeout(r, 120))');
    }
    assert.deepEqual([await run('location.hash'), await asked(), await kept()], ['', '', value === 'close' ? undefined : value], `${width} ${value}`);
  }
  // A moment later a tap opens a field as always.
  await run('new Promise((r) => setTimeout(r, 500))');
  const [x, y] = await run('(() => { const b = document.querySelector(".land:not(.everyone)").getBoundingClientRect(); return [b.x + 20, b.y + 20]; })()');
  for (const type of ['mousePressed', 'mouseReleased']) await s.browser.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  await run('new Promise((r) => setTimeout(r, 60))');
  assert.match(await run('location.hash'), /^#field\//);
  await s.fresh();
  await firstVisit(1200);
  await run('document.querySelector("[data-which=mine]").focus()');
  const enter = (type, autoRepeat) => s.browser.send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined, autoRepeat });
  await enter('keyDown', false);
  for (let i = 0; i < 10; i += 1) { await enter('keyDown', true); await run('new Promise((r) => setTimeout(r, 80))'); }
  await enter('keyUp', false);
  assert.deepEqual([await run('location.hash'), await kept()], ['', 'mine']);
});

test('in a wide window only the second question comes, once, and so for somebody who has answered the first one before', async () => {
  await firstVisit(1200);
  assert.equal(await asked(), SECOND);
  await anew();
  assert.equal(await asked(), '');
  await firstVisit(1200);
  await s.press('[data-which="mine"]');
  assert.deepEqual([await asked(), await kept()], ['', 'mine']);
  // Whoever comes from 1.9.0 has seen the first one.
  await s.fresh();
  await run('localStorage["paradise-asked"] = "1"; 0');
  await run('localStorage.removeItem("paradise-asked-fields")');
  await s.browser.size(390, 800);
  await anew();
  assert.equal(await asked(), SECOND);
  await anew();
  assert.equal(await asked(), '');
});

test('whoever has seen the settings or has a choice in the save is not asked', async () => {
  await firstVisit(1200);
  await run('whichVisit = true; localStorage.removeItem("paradise-asked-fields"); 0');
  await s.go('settings');
  await s.go('');
  assert.deepEqual([await asked(), await kept()], ['', undefined]);
  await run('localStorage.removeItem("paradise-asked-fields")');
  await openWith(['pink-land'], 'mine');
  assert.equal(await asked(), '');
});

test('the second question fits every width, and all of it is easy to hit', async () => {
  for (const width of [320, 390, 699, 700, 1200]) {
    await firstVisit(width);
    if (width < 700) await s.press('[data-first="close"]');
    assert.equal(await asked(), SECOND, `${width}`);
    const r = await run(`(() => {
      const box = (e) => e.getBoundingClientRect();
      const q = box(document.querySelector('.ask'));
      const buttons = [...document.querySelectorAll('.ask button')].map(box);
      const head = document.createRange(); head.selectNodeContents(document.querySelector('.ask h2'));
      const x = box(document.querySelector('[data-which=close]'));
      return { small: buttons.filter((b) => b.width < 44 || b.height < 44).length, out: buttons.filter((b) => b.left < q.left || b.right > q.right).length, meets: [...head.getClientRects()].some((h) => h.right > x.left && h.bottom > x.top && h.top < x.bottom), wide: document.documentElement.scrollWidth <= innerWidth };
    })()`);
    assert.deepEqual(r, { small: 0, out: 0, meets: false, wide: true }, `${width}`);
  }
});

test('Import Save names the setting, takes it over and undoes it, and a file without it changes nothing', async () => {
  await openWith(['pink-land']);
  const take = async () => { await s.press('[data-keep="ask-file"]'); await s.press('[data-keep="yes"]'); };
  await s.bring(s.file(saveOf({ 'device/pink-land': entry(true, 5) }, { settings: { fields: entry('mine', 5) } })));
  assert.match(await s.said('dialog'), /Fields and planets All of them Only those of my devices/);
  await take();
  assert.deepEqual([await kept(), await tiles()], ['mine', PINK]);
  await s.press('[data-keep="undo"]');
  assert.deepEqual([await kept(), (await tiles()).length], [undefined, 9]);
  await s.press('[data-keep="close"]');
  await s.go('settings');
  await pick('mine');
  for (const file of [...['1.7.0', '1.8.0', '1.9.0'].map((v) => join(root, `tests/saves/${v}.json`)), s.file(saveOf({ 'device/jade-forest': entry(true, 5) }, { settings: { fields: entry('other', 5) } }))]) {
    await s.bring(file);
    assert.doesNotMatch(await s.said('dialog'), /Only those of my devices/, file);
    await take();
    assert.equal(await kept(), 'mine', file);
    await s.press('[data-keep="close"]');
  }
});

test('a save of 1.9.0 opens with everything in it and shows all fields and planets', async () => {
  await s.bring(join(root, 'tests/saves/1.9.0.json'));
  await s.press('[data-keep="ask-file"]');
  await s.press('[data-keep="yes"]');
  await s.press('[data-keep="close"]');
  await anew();
  assert.deepEqual([(await s.ticked()).sort(), (await s.values()).queue, await kept(), (await tiles()).length], [['jade-forest', 'orange-tropics'], 'jade-forest/kuchipatchi orange-tropics/manapatchi', undefined, 9]);
});

test('Export Save has the setting, another tab follows it, and Remove my data takes it away with the notes', async () => {
  await openWith(['pink-land'], 'mine');
  await run('HTMLAnchorElement.prototype.click = () => {}; URL.createObjectURL = (file) => { window.gave = file; return "blob:none"; }; 0');
  await s.press('[data-keep="export"]');
  assert.equal(JSON.parse(await run('gave.text()')).settings.fields.value, 'mine');
  const other = await s.otherTab(page);
  try {
    assert.equal(await other.run('document.querySelectorAll(".land:not(.everyone)").length'), 3);
    await s.go('settings');
    await pick('all');
    await other.until(() => other.run('document.querySelectorAll(".land:not(.everyone)").length === 9'), 'all fields in the other tab');
  } finally { await other.close(); }
  await s.go('privacy');
  await s.press('[data-keep="remove"]');
  await s.press('[data-keep="remove-all"]');
  assert.deepEqual([await s.keys(), await run('localStorage["paradise-fields"] ?? null')], [[], null]);
});
