// The page Simulation, the way a finger, a mouse and a keyboard use it. Who has to come out was worked out by hand, see grow.test.mjs.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { entry, faults, openSaves, page, root, saveOf } from './saves.mjs';

const pictures = existsSync(join(root, 'images', 'breeding.js')) ? false : 'this copy has no pictures';
let s;
let run;
before(async () => { s = await openSaves(); run = s.browser.run; });
after(async () => { await s?.close(); });

const HANDS = `window.press = (q, n = 1) => { for (let i = 0; i < n; i += 1) { const b = document.querySelector(q); if (!b) throw new Error('Nothing to press: ' + q); b.click(); } };
  window.put = (cell, n = 1) => press('[data-sim="in"][data-value="' + cell + '"]', n);
  window.pick = (what, value) => { const l = document.querySelector('[data-sim=' + what + ']'); l.value = value; l.dispatchEvent(new Event('change', { bubbles: true })); };
  window.parent2 = (what, i, id) => { press('[data-sim=' + what + '][data-value="' + i + '"]');
    if (what === 'colour') { press('[data-sim=paint][data-value="' + id + '"]'); return; }
    for (const p of [...document.querySelectorAll('[data-sim=place]')].map((b) => b.dataset.value)) { press('[data-sim=place][data-value="' + p + '"]'); if (document.querySelector('[data-sim=take][data-value="' + id + '"]')) { press('[data-sim=take][data-value="' + id + '"]'); return; } }
    throw new Error('Nobody called ' + id); };
  window.as2 = (i, id) => { parent2('body', i, id); parent2('eyes', i, id); parent2('colour', i, BREED.colourOf(adultsOf(TAMA.versions.find((v) => adultsOf(v).some((a) => a.id === id))).find((a) => a.id === id))); };0`;
async function open(entries = {}, width = 1200, height = 844) {
  await s.fresh();
  await s.browser.size(width, height);
  if (Object.keys(entries).length) await s.put('save-1', saveOf(entries));
  await s.browser.open(`${page}#simulation`);
  await run(HANDS);
  await run('BREED.load()');
}
const names = () => run('[...document.querySelectorAll("#sim-stages .stage-box b")].map((b) => b.innerText.trim())');
const says = () => s.said('#sim-says');
const there = (selector) => run(`Boolean(document.querySelector(${JSON.stringify(selector)}))`);
const breed = () => run('press("[data-sim=way][data-value=breed]")');
const notes = () => run('[...document.querySelectorAll("#sim-parents .notice")].map((e) => e.innerText)');
// The app as it is after the pictures were taken off the website.
const withoutPictures = async (work) => {
  const end = await s.browser.onEveryPage("Object.defineProperty(window, 'TAMA', { configurable: true, set(v) { v.drawn = true; Object.defineProperty(window, 'TAMA', { value: v, writable: true, configurable: true }); } });");
  try { await work(); } finally { await end(); }
};

test('it begins with the first ticked device, also when it is the first page, and with Pink Land where none is ticked', async () => {
  await open();
  assert.equal(await run('document.querySelector("[data-sim=device]").value'), 'pink-land');
  await open({ 'device/jade-forest': entry(true, 5), 'device/neon-planets': entry(true, 6) });
  assert.equal(await run('document.querySelector("[data-sim=device]").value'), 'jade-forest');
});

test('the baby is there from the start, and four cells of one field bring everybody else', async () => {
  await open();
  assert.deepEqual(await names(), ['Babymarutchi', 'not known yet', 'not known yet', 'not known yet']);
  assert.equal(await says(), 'Put in four cells of one field for the kid.');
  assert.equal(await there('[data-value="food/Meat"]'), false);
  await run('put("field/Land Field", 3); put("field/Water Field")');
  assert.equal((await names())[1], 'not known yet');
  await run('put("field/Land Field")');
  assert.equal((await names())[1], 'not known yet', 'the oldest Land cell is gone');
  await run('put("field/Land Field", 3)');
  assert.deepEqual(await names(), ['Babymarutchi', 'Land Kid', 'Sprout Young', 'Potsunentchi']);
  assert.equal(await says(), 'There are no food cells, so Sprout Young comes. No care mistake, but fewer than five rice balls or five suns: the second of its four adults.');
  // Only what the kid of this field eats.
  assert.deepEqual(await run('[...document.querySelectorAll("[data-sim=in][data-value^=food]")].map((b) => b.dataset.value.slice(5))'), ['Meat', 'Carrot', 'Worm']);
});

test('a line says why the young and the adult come', async () => {
  const CASES = [
    ['put("food/Meat")', 'Roar Young', 'The food cell is Meat, so Roar Young comes.'],
    ['put("food/Meat", 2); put("food/Worm")', 'Roar Young', 'Most food cells are Meat, so Roar Young comes.'],
    ['put("food/Meat"); put("food/Worm")', 'Sprout Young', 'The food cells are even, so Sprout Young comes.'],
    ['put("hunger/hunger", 5); put("happiness/happiness", 5)', 'Furawatchi', 'No care mistake, five rice balls and five suns: the first of its four adults.'],
    ['put("mistake/mistake")', 'Potsunentchi', 'One care mistake: the second of its four adults.'],
    ['put("mistake/mistake", 5)', null, 'Two to five care mistakes: the third of its four adults.'],
    ['put("mistake/mistake", 6)', null, 'Six care mistakes or more: the fourth of its four adults.'],
  ];
  for (const [does, who, line] of CASES) {
    await open();
    await run(`put("field/Land Field", 4); ${does}`);
    if (who) assert.ok((await names()).includes(who), does);
    assert.ok((await says()).includes(line), `${does}: ${await says()}`);
  }
});

test('a tap on a cell in the screen takes it out, and the other cells count again once there are four', async () => {
  await open();
  await run('put("field/Land Field", 4); put("food/Meat", 2); put("mistake/mistake", 2)');
  assert.deepEqual((await names()).slice(2), ['Roar Young', 'Gumax']);
  await run('press("[data-sim=out][data-value=\\"0\\"]")');
  assert.deepEqual(await names(), ['Babymarutchi', 'not known yet', 'not known yet', 'not known yet']);
  assert.equal(await run('document.querySelectorAll(".floats").length'), 7);
  await run('put("field/Land Field")');
  assert.deepEqual((await names()).slice(2), ['Roar Young', 'Gumax']);
  // Another field brings another kid. The foods of the field before go, what counts for care stays.
  await run('put("field/Sky Field", 4)');
  assert.deepEqual((await names()).slice(1, 2), ['Sky Kid']);
  assert.deepEqual(await run('[...document.querySelectorAll(".floats")].map((b) => b.getAttribute("aria-label"))'), ['Take out Care mistake', 'Take out Care mistake', ...Array(4).fill('Take out Sky')]);
  await run('press("[data-sim=clear]")');
  assert.equal(await run('document.querySelectorAll(".floats").length'), 0);
  assert.equal(await run('document.querySelector("[data-sim=clear]").getAttribute("aria-disabled")'), 'true');
  await run('put("field/Sky Field", 4); pick("device", "neon-planets")');
  assert.deepEqual([await run('document.querySelectorAll(".floats").length'), await says()], [0, 'Put in four cells of one planet for the kid.']);
});

test('all 26 cells have a place of their own on the screen', async () => {
  await open();
  await run('put("field/Land Field", 4); for (const f of ["Meat", "Carrot", "Worm", "Meat"]) put("food/" + f); for (const c of ["hunger", "happiness", "mistake"]) put(c + "/" + c, 6)');
  const r = await run(`(() => {
    const all = [...document.querySelectorAll('.floats')];
    const at = all.map((e) => [parseFloat(e.style.left), parseFloat(e.style.top)]);
    const near = at.flatMap(([x, y], i) => at.slice(i + 1).map(([a, b]) => Math.hypot(x - a, y - b)));
    return [all.length, Math.min(...near) > 9, at.every(([x, y]) => x > 5 && x < 95 && y > 5 && y < 95), [...document.querySelectorAll('.many')].map((e) => e.innerText).join()];
  })()`);
  assert.deepEqual(r, [26, true, true, '4,,,2,1,1,6,6,6']);
  assert.equal(await run('document.querySelector("[data-value=\\"hunger/hunger\\"]").getAttribute("aria-disabled")'), 'true');
});

test('with the keyboard one press too many changes nothing, and taking cells out goes on to the next one', async () => {
  await open();
  const enter = async (n) => { for (let i = 0; i < n; i += 1) for (const type of ['keyDown', 'keyUp']) await s.browser.send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: type === 'keyDown' ? '\r' : undefined }); };
  const now = () => run('[document.querySelectorAll(".floats").length, document.activeElement.dataset.sim, document.activeElement.dataset.value]');
  await run('document.querySelector("[data-value=\\"field/Land Field\\"]").focus()');
  await enter(6);
  assert.deepEqual(await now(), [4, 'in', 'field/Land Field']);
  await run('document.querySelector("[data-value=\\"hunger/hunger\\"]").focus()');
  await enter(8);
  assert.deepEqual(await now(), [10, 'in', 'hunger/hunger']);
  await run('document.querySelectorAll(".floats")[8].focus()');
  await enter(3);
  assert.deepEqual(await now(), [7, 'out', '6']);
  await run('document.querySelector("[data-sim=clear]").focus()');
  await enter(2);
  assert.deepEqual(await now(), [0, 'clear', '']);
});

test('only the drawings of the Tama Cell are missing: a simple cell stands in, and Breeding goes on', { skip: pictures }, async () => {
  for (const name of ['nucleus.webp', 'nucleus-beak.webp', 'dish.webp', 'cells.webp']) {
    await s.fresh();
    await s.browser.send('Network.setBlockedURLs', { urls: [`*${name}`] });
    try {
      await s.browser.open(`${page}#simulation`);
      await run(HANDS);
      await run('BREED.load()');
      await run('new Promise((r) => setTimeout(r, 150))');
      assert.equal(await there('.nucleus .drawn-cell'), name.startsWith('nucleus'), name);
      assert.equal(await there('.cell-button .cell'), name === 'cells.webp', name);
      await breed();
      const blank = await run('[...document.querySelectorAll("#sim-parents canvas, #sim-stages canvas")].filter((c) => !c.getContext("2d").getImageData(0, 0, c.width, c.height).data.some(Boolean)).length');
      assert.deepEqual([await run('document.querySelectorAll("#sim-parents canvas").length'), blank], [2, 0], name);
      assert.deepEqual(s.browser.errors.filter((e) => !/ERR_/.test(e)), [], name);
    } finally { await s.browser.send('Network.setBlockedURLs', { urls: [] }); s.browser.errors.length = 0; }
  }
});

test('the middle of the Tama Cell has the eyes of whoever it is now, and of the chosen child', { skip: pictures }, async () => {
  await open();
  const eyes = () => run('(() => { const c = document.querySelector("#dish-eyes"); return c.toDataURL(); })()');
  const of = (what) => run(`(() => { const c = document.createElement('canvas'); const v = TAMA.versions[0]; BREED.drawEyes(c, ${what}); return c.toDataURL(); })()`);
  assert.equal(await eyes(), await of('v.baby'));
  await run('put("field/Land Field", 4)');
  assert.equal(await eyes(), await of('adultsOf(v).find((a) => a.name === "Potsunentchi")'));
  await breed();
  await run('as2(0, "meowtchi"); as2(1, "pochitchi"); press("[data-sim=kind][data-value=\\"2\\"]")');
  assert.equal(await eyes(), await of('adultsOf(v).find((a) => a.id === "pochitchi")'));
});

test('the button on the welcome page has other eyes now and then', { skip: pictures }, async () => {
  await open();
  const seen = new Set();
  for (let i = 0; i < 12; i += 1) seen.add(await run('location.hash = ""; new Promise((r) => setTimeout(r, 20)).then(() => { const at = document.querySelector(".some-eyes").style.backgroundPosition; location.hash = "plan"; return new Promise((r) => setTimeout(() => r(at), 20)); })'));
  assert.ok(seen.size > 1 && !seen.has(''), [...seen].join());
});

test('somebody without sprites is drawn, and the page goes on', { skip: pictures }, async () => {
  const end = await s.browser.onEveryPage("Object.defineProperty(window, 'TAMA', { configurable: true, set(v) { for (const a of v.versions.flatMap((x) => x.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)))) if (a.id === v.versions[0].fields[0].groups[0].adults[1].id) a.picture = null; Object.defineProperty(window, 'TAMA', { value: v, writable: true, configurable: true }); } });");
  try {
    await open();
    await run('put("field/Land Field", 4); { const g = TAMA.versions[0].fields[0].groups[0]; if (g.young.foods) put("food/" + g.young.foods.type); }');
    await breed();
    const id = await run('TAMA.versions[0].fields[0].groups[0].adults[1].id');
    await run(`parent2("body", 0, "${id}"); parent2("body", 1, "meowtchi")`);
    assert.deepEqual([await run('document.querySelectorAll(".parent svg.face").length'), await run('document.querySelectorAll(".parent canvas").length'), await there('.stage-box svg.face')], [1, 1, true]);
    assert.deepEqual(faults(s.browser), []);
  } finally { await end(); }
});

test('each switch is only there where it can change something, and comes back as it was', async () => {
  await open();
  await run('press("[data-sim=late]")');
  assert.deepEqual((await names()).at(-1), 'Bbmarutchi');
  assert.equal(await says(), 'Four hours are over without four cells of one field, so Bbmarutchi comes. It cannot breed.');
  assert.equal(await run('document.querySelector("[data-sim=clear]").getAttribute("aria-disabled")'), null);
  await run('press("[data-sim=clear]")');
  assert.equal((await names()).at(-1), 'not known yet');
  await run('put("field/Land Field", 4)');
  assert.deepEqual([await there('[data-sim=late]'), await there('[data-sim=met]')], [false, false]);
  // "Four hours are over" counts for nothing while there is a kid, and is on again without one.
  await run('press("[data-sim=clear]"); press("[data-sim=late]"); put("field/Land Field", 4)');
  assert.equal((await names())[1], 'Land Kid');
  await run('press("[data-sim=out]")');
  assert.deepEqual([await run('document.querySelector("[data-sim=late]").getAttribute("aria-pressed")'), (await names()).at(-1)], ['true', 'Bbmarutchi']);
  await run('put("field/Land Field")');
  await run('put("food/Meat"); press("[data-sim=met]")');
  assert.equal((await names()).at(-1), 'Chodracotchi');
  assert.match(await says(), /It has met two other versions, so the special adult comes\.$/);
  await run('put("food/Worm")');
  assert.equal(await there('[data-sim=met]'), false);
  assert.notEqual((await names()).at(-1), 'Chodracotchi');
  await run('put("food/Meat")');
  assert.deepEqual([await run('document.querySelector("[data-sim=met]").getAttribute("aria-pressed")'), (await names()).at(-1)], ['true', 'Chodracotchi']);
  // Clear cells and another device put everything back.
  for (const back of ['press("[data-sim=clear]")', 'pick("device", "blue-water"); pick("device", "pink-land")']) {
    await run(`${back}; put("field/Land Field", 4); put("food/Meat")`);
    assert.equal(await run('document.querySelector("[data-sim=met]").getAttribute("aria-pressed")'), 'false', back);
    await run('press("[data-sim=met]")');
  }
});

test('Special Food brings the characters of My Lab on their planet of Neon Planets, and counts only there', async () => {
  await open();
  await run('pick("device", "neon-planets"); put("field/Tamagotchi Planet", 4)');
  assert.ok((await run('[...document.querySelectorAll("[data-sim=guest] option")].map((o) => o.innerText)')).includes('Pooptchi'));
  await run('pick("guest", "pooptchi")');
  assert.deepEqual((await names()).slice(2), ['Fluffy Young', 'Pooptchi']);
  assert.equal(await says(), 'Special Food decides here. Rumour has it that other food and care mistakes do not count.');
  assert.deepEqual(await run('[...document.querySelectorAll(".stage-box")].map((b) => b.innerText.includes("not certain"))'), [false, false, true, true]);
  await run('while (document.querySelector("[data-sim=out]")) press("[data-sim=out]")');
  assert.equal(await run('document.querySelector("[data-sim=clear]").getAttribute("aria-disabled")'), 'true');
  await run('put("field/Tamagotchi Planet", 4)');
  assert.deepEqual([await run('document.querySelector("[data-sim=guest]").value'), (await names()).at(-1)], ['pooptchi', 'Pooptchi']);
  await breed();
  assert.deepEqual([await there('[data-sim=guest]'), (await names()).includes('Pooptchi')], [false, false]);
  // On another planet it does not count, and does not hide the switch for the special adult.
  await run('press("[data-sim=way][data-value=egg]"); put("field/Cosmic Planet", 4); put("food/" + TAMA.versions.find((v) => v.id === "neon-planets").fields[0].groups.find((g) => g.young.foods).young.foods.type)');
  assert.deepEqual([(await names()).includes('Pooptchi'), await there('[data-sim=met]')], [false, true]);
  await run('pick("guest", document.querySelector("[data-sim=guest] option:nth-child(2)").value)');
  assert.equal(await there('[data-sim=met]'), false);
  await breed();
  assert.equal(await there('[data-sim=met]'), true);
  await run('press("[data-sim=way][data-value=egg]"); press("[data-sim=clear]"); put("field/Cosmic Planet", 4)');
  assert.equal(await run('document.querySelector("[data-sim=guest]").value'), '');
});

test('somebody new without sprites has no colour yet: the page shows who they are, and offers them as no parent', { skip: pictures }, async () => {
  const end = await s.browser.onEveryPage("Object.defineProperty(window, 'TAMA', { configurable: true, set(v) { const old = v.versions[0].fields[0].groups.slice(0, 2).map((g) => g.adults[0].id); const gone = new Set([v.versions[0].special.adult.id, ...v.versions[0].fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((a) => a.id)))].filter((id) => !old.includes(id))); for (const a of v.versions.flatMap((x) => [x.special.adult, ...x.fields.flatMap((f) => f.groups.flatMap((g) => g.adults))])) if (gone.has(a.id)) { a.picture = null; delete a.colour; } Object.defineProperty(window, 'TAMA', { value: v, writable: true, configurable: true }); } });");
  try {
    await open();
    await run('put("field/Land Field", 4); put("mistake/mistake")');
    await breed();
    assert.equal(await there('.stage-box svg.face'), true);
    assert.doesNotMatch(await s.said('#sim'), /undefined/);
    // Only two have a colour here, so these are the two by chance.
    assert.deepEqual(await run('(() => { const two = TAMA.versions[0].fields[0].groups.slice(0, 2).map((g) => g.adults[0].name).sort(); const shown = [...document.querySelectorAll("[data-sim=body]")].map((b) => b.lastChild.textContent.trim()).sort(); return [shown.length, shown.join() === two.join()]; })()'), [2, true]);
    assert.deepEqual(faults(s.browser), []);
    await run('press("[data-sim=body]"); press("[data-sim=place][data-value=land-field]")');
    assert.deepEqual(await run('[...document.querySelectorAll("[data-sim=take]")].map((b) => b.dataset.value).filter((id) => TAMA.versions[0].fields[0].groups.some((g) => g.adults.some((a) => a.id === id && !a.colour)))'), []);
  } finally { await end(); }
});

test('a held Enter presses a cell and the button Colour once, also with the window it opens', async () => {
  await open();
  const down = (autoRepeat) => s.browser.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r', autoRepeat });
  const up = () => s.browser.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await run('document.querySelector("[data-value=\\"hunger/hunger\\"], [data-value=\\"field/Land Field\\"]").focus()');
  await down(false);
  for (let i = 0; i < 5; i += 1) await down(true);
  await up();
  assert.equal(await run('document.querySelectorAll(".floats").length'), 1);
  await down(false);
  await up();
  assert.equal(await run('document.querySelectorAll(".floats").length'), 2);
  await withoutPictures(async () => {
    await open();
    await breed();
    await run('parent2("colour", 0, "Red"); document.querySelector("[data-sim=colour]").focus()');
    await down(false);
    for (let i = 0; i < 5; i += 1) await down(true);
    assert.equal(await there('dialog[open] [data-sim=paint]'), true, 'the window stays');
    await up();
    assert.equal(await run('document.querySelector("[data-sim=colour]").lastChild.textContent.trim()'), 'Red');
    await run('closeWindow()');
  });
});

test('a click counts while another key is held, and after a key was let go in another window', async () => {
  for (const [key, code, number] of [['Shift', 'ShiftLeft', 16], ['Alt', 'AltLeft', 18], ['a', 'KeyA', 65]]) {
    await open();
    const down = (autoRepeat) => s.browser.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key, code, windowsVirtualKeyCode: number, autoRepeat });
    await down(false);
    for (let i = 0; i < 3; i += 1) await down(true);
    // A screen reader clicks without a finger or a mouse.
    await run('put("field/Land Field", 3)');
    assert.equal(await run('document.querySelectorAll(".floats").length'), 3, key);
    await s.browser.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: number });
  }
});

test('the first two parents live on the device that is chosen, also when the page is the first one, and chosen ones stay', { skip: pictures }, async () => {
  const strangers = () => run('(() => { const v = TAMA.versions.find((x) => x.id === document.querySelector("[data-sim=device]").value); const here = adultsOf(v).map((a) => a.name); return [...document.querySelectorAll("[data-sim=body]")].map((b) => b.lastChild.textContent.trim()).filter((n) => !here.includes(n)); })()');
  await open({ 'device/neon-planets': entry(true, 5) });
  await breed();
  assert.deepEqual([await run('document.querySelector("[data-sim=device]").value'), await strangers()], ['neon-planets', []]);
  await run('pick("device", "white-glacier")');
  assert.deepEqual(await strangers(), []);
  await run('parent2("body", 0, "meowtchi"); pick("device", "neon-planets")');
  assert.equal(await run('document.querySelector("[data-sim=body]").lastChild.textContent.trim()'), 'Meowtchi');
});

test('in the window for a parent the keyboard stays on the field that was pressed', { skip: pictures }, async () => {
  await open();
  await breed();
  await run('press("[data-sim=body]"); const b = document.querySelector("[data-sim=place][data-value=my-lab]"); b.focus(); b.click()');
  assert.deepEqual(await run('[document.activeElement.dataset.sim, document.activeElement.dataset.value]'), ['place', 'my-lab']);
});

test('nothing of the Simulation is saved, and the texts on the save and on privacy say so', async () => {
  await open();
  await run('put("field/Land Field", 4); put("food/Meat"); press("[data-sim=met]")');
  await breed();
  await run('queue');
  assert.deepEqual(await s.keys(), []);
  assert.deepEqual(await run('[Object.keys(localStorage).filter((k) => !/^paradise-(look|view|asked|marked)/.test(k)), Object.values(localStorage).concat(Object.values(sessionStorage)).filter((v) => /Land Field|Meat/.test(v))]'), [[], []]);
  assert.match(await s.said('.foot'), /What you do on the page Simulation is not saved\./);
  await s.browser.open(`${page}#privacy`);
  assert.match(await s.said('#page'), /What you do on the page Simulation is not stored\./);
});

test('children have the eyes of one parent and the colour of one parent, four kinds at most', async () => {
  await withoutPictures(async () => {
    await open();
    await breed();
    assert.deepEqual(await notes(), ['The pictures are switched off, so the children are described in words.'].concat((await notes()).slice(1)));
    const kinds = async () => { const all = await run('[...document.querySelectorAll("#sim-stages h3, #sim-kinds h3")].map((h) => h.innerText)'); return all; };
    await run('for (const [i, id] of ["meowtchi", "pochitchi"].entries()) as2(i, id)');
    const own = await run('["meowtchi", "pochitchi"].map((id) => BREED.colourOf(CHARACTERS.get(id) && TAMA.versions[0].fields[0].groups.flatMap((g) => g.adults).find((a) => a.id === id)))');
    assert.deepEqual(await kinds(), [`1. Eyes of Meowtchi, ${own[0]}`, `2. Eyes of Meowtchi, ${own[1]}`, `3. Eyes of Pochitchi, ${own[0]}`, `4. Eyes of Pochitchi, ${own[1]}`]);
    assert.equal(await s.said('#sim-kinds p'), 'The child is one of these 4.');
    await run('press("[data-sim=kind][data-value=\\"2\\"]")');
    assert.deepEqual([await kinds(), await run('document.querySelectorAll(".stage-row").length')], [[`3. Eyes of Pochitchi, ${own[0]}`], 1]);
    // The same colour: two kinds. Then the same eyes too: one, and no buttons.
    await run(`parent2("colour", 1, "${own[0]}")`);
    assert.equal((await run('document.querySelectorAll("[data-sim=kind]").length')), 3);
    await run('parent2("eyes", 1, "meowtchi")');
    assert.deepEqual([await kinds(), await there('[data-sim=kind]')], [[`Eyes of Meowtchi, ${own[0]}`], false]);
    // These two have different names and the same eyes.
    await run('as2(0, "meowtchi"); as2(1, "tropical-meowtchi")');
    assert.equal(await s.said('#sim-kinds p'), 'The child is one of these 2.');
    for (const [a, b] of [['mametchi', 'tropical-mametchi'], ['irukatchi', 'icy-irukatchi'], ['horhotchi', 'forest-horhotchi']]) {
      await run(`as2(0, "${a}"); as2(1, "${b}"); parent2("colour", 0, "Red"); parent2("colour", 1, "Red")`);
      assert.equal(await there('[data-sim=kind]'), false, a);
    }
    assert.equal(await run('press("[data-sim=colour]"); document.querySelectorAll("[data-sim=paint]").length'), 16);
    assert.equal(await there('.shade i'), false, 'without the drawings there is no colour to show');
    assert.equal(await run('[...document.querySelectorAll("#page img")].filter((i) => i.complete && !i.naturalWidth).length'), 0);
  });
});

test('another Tama as a parent keeps the eyes and the colour, and nothing else in the Simulation changes with it', async () => {
  await withoutPictures(async () => {
    await open();
    await run('put("field/Land Field", 4); put("food/Meat"); press("[data-sim=met]")');
    await breed();
    const parent = (i) => run(`["body", "eyes", "colour"].map((what) => document.querySelector('[data-sim=' + what + '][data-value="${i}"]').lastChild.textContent.trim())`);
    const other = await parent(1);
    const [, eyes, colour] = await parent(0);
    // Also the eyes and the colour that came by chance.
    await run('parent2("body", 0, "gumax")');
    assert.deepEqual(await parent(0), ['Gumax', eyes, colour]);
    await run('parent2("eyes", 0, "irukatchi"); parent2("colour", 0, "Red"); parent2("body", 0, "meowtchi")');
    assert.deepEqual([await parent(0), await parent(1)], [['Meowtchi', 'Irukatchi', 'Red'], other]);
    assert.equal((await names()).at(-1), 'Chodracotchi', 'the cells and the switch stay');
    // The chosen child stays chosen when one looks at a new egg in between.
    await run('parent2("eyes", 1, "meowtchi"); parent2("colour", 1, "White"); press("[data-sim=kind][data-value=\\"1\\"]"); press("[data-sim=way][data-value=egg]")');
    await breed();
    assert.equal(await run('document.querySelector("[data-sim=kind][aria-pressed=true]").dataset.value'), '1');
    // Another device takes the cells out and leaves the parents.
    await run('pick("device", "blue-water")');
    assert.deepEqual([await parent(0), await run('document.querySelectorAll(".floats").length')], [['Meowtchi', 'Irukatchi', 'Red'], 0]);
  });
});

test('only a predator with a prey gets a line about two devices', async () => {
  await withoutPictures(async () => {
    await open();
    await breed();
    const line = async (a, b) => { await run(`parent2("body", 0, "${a}"); parent2("body", 1, "${b}")`); return (await notes()).slice(1); };
    for (const two of [['meowtchi', 'pochitchi'], ['meowtchi', 'konkotchi'], ['forest-horhotchi', 'konkotchi']]) assert.deepEqual(await line(...two), [], two.join());
    const [prey, hunter] = await run('["Prey", "Predator"].map((r) => TAMA.versions[0].fields[0].groups.flatMap((g) => g.adults).find((a) => a.role === r).id)');
    assert.deepEqual(await line(prey, hunter), ['A predator and a prey cannot breed with each other on one device. They need two.']);
  });
});

test('the buttons for the kinds of children stand above the Tamas, on every width', async () => {
  await withoutPictures(async () => {
    for (const width of [320, 390, 430, 699, 800, 1200]) {
      await open({}, width);
      await breed();
      await run('as2(0, "meowtchi"); as2(1, "pochitchi")');
      for (const kind of ['all', '1']) {
        await run(`press('[data-sim=kind][data-value="${kind}"]')`);
        // One child stays at the lower edge of a phone, so its own place shows further down.
        assert.ok(await run('(() => { scrollTo(0, document.body.scrollHeight); const b = document.querySelector(".kinds"); const t = document.querySelector(".stage-row"); return b.offsetParent !== null && Boolean(b.compareDocumentPosition(t) & 4) && b.getBoundingClientRect().top < t.getBoundingClientRect().top; })()'), `${width} ${kind}`);
      }
    }
  });
  await s.browser.size(1200);
});

test('without the file of the drawings the page says so, tries again, and the rest goes on', { skip: pictures }, async () => {
  await s.fresh();
  await s.browser.send('Network.setBlockedURLs', { urls: ['*breeding*'] });
  await s.browser.open(`${page}#simulation`);
  await run(HANDS);
  await run('new Promise((r) => setTimeout(r, 200))');
  await breed();
  assert.deepEqual(await notes(), ['The drawings for breeding could not be loaded. Check your internet or update your browser, then open this page again. A copy of the app without the pictures does not have them.']);
  assert.equal(await there('.nucleus .drawn-cell'), true);
  await run('put("field/Land Field", 4)');
  assert.equal((await names())[1], 'Land Kid');
  await s.browser.send('Network.setBlockedURLs', { urls: [] });
  await run('{ const add = document.head.append.bind(document.head); document.head.append = (e) => { window.late = () => add(e); }; } location.hash = "plan"; new Promise((r) => setTimeout(r, 60))');
  await run('location.hash = "simulation"; new Promise((r) => setTimeout(r, 60))');
  assert.deepEqual(await notes(), ['The drawings are loading.']);
  await run('late(); BREED.load()');
  assert.equal(await run('document.querySelectorAll(".parent canvas").length'), 2);
  s.browser.errors.length = 0;
});

test('on a phone the row of Tamas stays at the lower edge, below the bar, and hides nothing the keyboard is on', async () => {
  try {
    for (const width of [320, 390]) {
      await open({}, width, 700);
      await run('put("field/Land Field", 4); put("food/Meat", 2); scrollTo(0, 0)');
      const low = '(() => { const r = document.querySelector("#sim-stages").getBoundingClientRect(); return [Math.round(r.bottom), Math.round(r.top)]; })()';
      const [bottom, top] = await run(low);
      assert.equal(bottom, 700);
      // The arrow needs a moment to move there.
      await run('new Promise((r) => setTimeout(r, 400))');
      assert.ok(await run('document.querySelector("#bottom").getBoundingClientRect().bottom') <= top + 1, 'the arrow stands above the row');
      // The highest row there is: names in two lines, and not certain.
      await run('press("[data-sim=clear]"); put("field/Land Field", 4); put("food/Meat"); put("mistake/mistake"); press("[data-sim=met]"); scrollTo(0, 0)');
      await run('new Promise((r) => setTimeout(r, 400))');
      const [high, arrow] = await run('[document.querySelector("#sim-stages").getBoundingClientRect().top, document.querySelector("#bottom").getBoundingClientRect().bottom]');
      assert.ok(arrow <= high, `${width}: the arrow lies ${arrow - high} over the highest row`);
      await run('press("[data-sim=clear]"); put("field/Land Field", 4); put("food/Meat", 2); scrollTo(0, 0)');
      assert.equal(await run('document.documentElement.scrollWidth > innerWidth'), false);
      const hidden = [];
      await run('document.querySelector("[data-sim=way]").focus()');
      for (let i = 0; i < 14; i += 1) {
        await s.browser.tab();
        const under = await run('(() => { const e = document.activeElement; const a = e.getBoundingClientRect(); const r = document.querySelector("#sim-stages").getBoundingClientRect(); return a.bottom > r.top + 1 && a.top < r.bottom ? e.innerText : ""; })()');
        if (under) hidden.push(under);
      }
      assert.deepEqual(hidden, []);
      // Further down it goes under the bar, which keeps its buttons.
      const over = await run(`(async () => { let n = 0; for (let y = 0; y < document.documentElement.scrollHeight; y += 30) { scrollTo(0, y); const b = document.querySelector('.top').getBoundingClientRect(); if (document.elementFromPoint(${width} / 2, b.top + b.height / 2)?.closest('#sim-stages')) n += 1; } return n; })()`);
      assert.equal(over, 0);
      // The arrow leaves "Clear cells" free.
      assert.ok(await run('(() => { const a = document.querySelector("#bottom").getBoundingClientRect(); const c = document.querySelector("[data-sim=clear]").getBoundingClientRect(); return a.left >= c.right; })()'));
    }
    await open({}, 390, 700);
    await s.browser.dark(true);
    assert.ok(await run('getComputedStyle(document.querySelector("#sim-stages")).backgroundColor === getComputedStyle(document.body).backgroundColor'));
    await s.browser.dark(false);
    // On its side a phone has no room for it, and on other pages nothing is left of it.
    await s.browser.size(667, 375);
    assert.notEqual(await run('getComputedStyle(document.querySelector("#sim-stages")).position'), 'sticky');
    await s.browser.size(390, 700);
    await run('location.hash = "plan"; new Promise((r) => setTimeout(r, 60))');
    assert.equal(await run('document.documentElement.classList.contains("row-stays")'), false);
  } finally { await s.browser.dark(false); await s.browser.size(1200); }
});

test('the arrow stands above the row at the lower edge, and goes to its corner once there is room for it below the row', async () => {
  // Where the arrow ends, counted from the lower edge, once it has stopped moving.
  const arrow = async (y) => {
    if (y !== undefined) await run(`scrollTo(0, ${y})`);
    await run('new Promise((r) => setTimeout(r, 400))');
    return run('(() => { const a = document.querySelector("#bottom").getBoundingClientRect(); return Math.round(innerHeight - a.bottom); })()');
  };
  // How far down the page has to be for the row to leave the edge.
  const leaves = () => run('(() => { const e = document.querySelector("#sim-stages"); for (let y = 0; y < 3000; y += 1) { scrollTo(0, y); if (e.getBoundingClientRect().bottom < innerHeight - 1) return y; } })()');
  try {
    for (const width of [320, 390]) {
      await open({}, width, 700);
      await run('put("field/Land Field", 4); put("food/Meat", 2)');
      const y = await leaves();
      assert.deepEqual([await arrow(0), await arrow(y + 20), await arrow(y + 60), await arrow(9999), await arrow(y - 20)], [170, 170, 14, 14, 170], String(width));
      // Without a scroll: the row leaves the edge as the window gets higher, and comes back.
      await s.browser.size(width, 800);
      assert.equal(await arrow(), 14);
      await s.browser.size(width, 700);
      assert.equal(await arrow(), 170);
      // On its way the arrow hides nothing of the last Tama, also with the highest row there is.
      for (const high of [false, true]) for (let more = 0; more <= 120; more += 10) {
        if (high && !more) await run('press("[data-sim=clear]"); put("field/Land Field", 4); put("food/Meat"); put("mistake/mistake"); press("[data-sim=met]")');
        await arrow((high ? await leaves() : y) + more);
        const over = await run('(() => { const a = document.querySelector("#bottom").getBoundingClientRect(); const b = [...document.querySelectorAll(".stage-box")].at(-1).getBoundingClientRect(); return Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)); })()');
        assert.equal(over, 0, `${width}, ${high ? 'high row, ' : ''}${more} further down`);
      }
      await run('press("[data-sim=clear]"); put("field/Land Field", 4); put("food/Meat", 2)');
      // Something above the row grows, and the row is at the edge again.
      assert.equal(await arrow(y + 60), 14);
      await run('document.documentElement.style.overflowAnchor = "none"; const more = document.createElement("div"); more.style.height = "200px"; document.querySelector("#sim").prepend(more); 0');
      assert.equal(await arrow(), 170);
    }
    // On another page it is in the corner too.
    await arrow(0);
    await run('location.hash = "plan"');
    assert.equal(await arrow(), 14);
    assert.deepEqual(faults(s.browser), []);
  } finally { await s.browser.size(1200); }
});

test('the words of Met two other versions stay inside their button, however narrow the window is', async () => {
  try {
    // A scrollbar takes 15 of the width here, so 335 is as much as a phone of 320 has.
    for (const width of [290, 320, 335, 360, 390, 1200]) {
      await open({}, width, 700);
      await run('put("field/Land Field", 4); put("food/Meat", 1)');
      const seen = await run(`(() => {
        const met = document.querySelector('[data-sim=met]'); const clear = document.querySelector('[data-sim=clear]').getBoundingClientRect();
        const words = document.createRange(); words.selectNodeContents(met.querySelector('span')); const w = words.getBoundingClientRect(); const box = met.getBoundingClientRect();
        return { inside: w.right <= box.right && w.left >= box.left, apart: box.right <= clear.left || box.bottom <= clear.top, beside: Math.abs(box.top - clear.top) < 1, page: document.documentElement.scrollWidth <= innerWidth };
      })()`);
      assert.deepEqual(seen, { inside: true, apart: true, beside: width >= 335, page: true }, String(width));
    }
  } finally { await s.browser.size(1200); }
});

test('in Breeding the row stays only while one kind is shown, also right after a parent has changed', { skip: pictures }, async () => {
  await open({}, 390, 700);
  await breed();
  await run('as2(0, "meowtchi"); as2(1, "pochitchi")');
  const now = () => run('[document.querySelectorAll(".stage-row").length, getComputedStyle(document.querySelector("#sim-stages")).position === "sticky"]');
  assert.deepEqual(await now(), [4, false]);
  await run('press("[data-sim=kind][data-value=\\"3\\"]")');
  assert.deepEqual(await now(), [1, true]);
  const colour = await run('document.querySelector("[data-sim=colour]").lastChild.textContent.trim()');
  await run(`parent2("colour", 1, "${colour}")`);
  assert.deepEqual(await now(), [2, false]);
  await run('parent2("eyes", 1, "meowtchi")');
  assert.deepEqual(await now(), [1, true]);
  await run('press("[data-sim=way][data-value=egg]")');
  assert.deepEqual(await now(), [1, true]);
});

test('the page fits a phone and a wide window with every device, and its buttons are big enough', async () => {
  try {
    for (const width of [320, 390, 1200]) {
      await open({}, width);
      for (const v of await run('TAMA.versions.map((x) => x.id)')) {
        await run(`pick("device", "${v}"); { const f = TAMA.versions.find((x) => x.id === "${v}").fields[0]; put("field/" + f.name, 4); put("food/" + f.groups.find((g) => g.young.foods).young.foods.type); put("mistake/mistake", 2); }`);
        assert.equal(await run('innerWidth'), width);
        const r = await run(`({ wide: document.documentElement.scrollWidth > innerWidth,
          small: [...document.querySelectorAll('#page button:not(.floats), #page select')].filter((e) => e.offsetHeight && !e.closest('.top') && (e.offsetHeight < 44 || e.offsetWidth < 44)).map((e) => e.innerText),
          cut: [...document.querySelectorAll('.cell-button span, .stage-box b')].filter((e) => !e.querySelector('.unsaid') && e.scrollWidth > e.clientWidth + 1).map((e) => e.innerText) })`);
        assert.deepEqual(r, { wide: false, small: [], cut: [] }, `${width} ${v}`);
        // Names of all lengths stay in their box. The letters count, as a name grows with its words.
        const out = await run(`(() => { const box = document.querySelector('.stage-box'); const b = box.querySelector('b'); const was = b.textContent; const names = adultsOf(TAMA.versions.find((x) => x.id === "${v}")).map((a) => a.name).concat('Babymarutchi').filter((name) => { b.textContent = name; const r = document.createRange(); r.selectNodeContents(b); const [w, o] = [r.getBoundingClientRect(), box.getBoundingClientRect()]; return w.left < o.left || w.right > o.right; }); b.textContent = was; return names; })()`);
        assert.deepEqual(out, [], `${width} ${v}`);
      }
      // The list Special Food has room for a name on every planet.
      for (const f of await run('TAMA.versions.find((x) => x.id === "neon-planets").fields.map((f) => f.name)')) {
        await run(`pick("device", "pink-land"); pick("device", "neon-planets"); put("field/${f}", 4)`);
        const [has, needs] = await run(`(() => { const l = document.querySelector('[data-sim=guest]'); const free = document.createElement('select'); free.style.cssText = 'position:absolute;font:' + getComputedStyle(l).font + ';padding:' + getComputedStyle(l).padding + ';border:2px solid'; free.innerHTML = l.innerHTML; document.body.append(free); const n = free.offsetWidth; free.remove(); return [l.offsetWidth, n]; })()`);
        assert.ok(has >= needs, `${width} ${f}: ${has} of ${needs}`);
      }
    }
  } finally { await s.browser.size(1200); }
  assert.deepEqual(faults(s.browser), []);
});
