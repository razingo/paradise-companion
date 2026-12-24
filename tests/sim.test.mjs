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
    throw new Error('Nobody called ' + id); };0`;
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
  assert.equal(await run('document.querySelector("[data-sim=clear]").disabled'), true);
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
  assert.equal(await run('document.querySelector("[data-value=\\"hunger/hunger\\"]").disabled'), true);
});

test('each switch is only there where it can change something, and goes off where it no longer can', async () => {
  await open();
  await run('press("[data-sim=late]")');
  assert.deepEqual((await names()).at(-1), 'Bbmarutchi');
  assert.equal(await says(), 'Four hours are over without four cells of one field, so Bbmarutchi comes. It cannot breed.');
  assert.equal(await run('document.querySelector("[data-sim=clear]").disabled'), false);
  await run('press("[data-sim=clear]")');
  assert.equal((await names()).at(-1), 'not known yet');
  await run('put("field/Land Field", 4)');
  assert.deepEqual([await there('[data-sim=late]'), await there('[data-sim=met]')], [false, false]);
  await run('put("food/Meat"); press("[data-sim=met]")');
  assert.equal((await names()).at(-1), 'Chodracotchi');
  assert.match(await says(), /It has met two other versions, so the special adult comes\.$/);
  await run('put("food/Worm")');
  assert.equal(await there('[data-sim=met]'), false);
  await run('put("food/Meat")');
  assert.equal(await run('document.querySelector("[data-sim=met]").getAttribute("aria-pressed")'), 'false');
});

test('Special Food brings the characters of My Lab on their planet of Neon Planets, and is gone with it', async () => {
  await open();
  await run('pick("device", "neon-planets"); put("field/Tamagotchi Planet", 4)');
  assert.ok((await run('[...document.querySelectorAll("[data-sim=guest] option")].map((o) => o.innerText)')).includes('Pooptchi'));
  await run('pick("guest", "pooptchi")');
  assert.deepEqual((await names()).slice(2), ['Fluffy Young', 'Pooptchi']);
  assert.equal(await says(), 'Special Food decides here. One source says that other food and care mistakes do not count.');
  assert.deepEqual(await run('[...document.querySelectorAll(".stage-box")].map((b) => b.innerText.includes("not certain"))'), [false, false, true, true]);
  await run('while (document.querySelector("[data-sim=out]")) press("[data-sim=out]")');
  assert.equal(await run('document.querySelector("[data-sim=clear]").disabled'), true);
  await run('put("field/Tamagotchi Planet", 4)');
  assert.equal(await run('document.querySelector("[data-sim=guest]").value'), '');
  await run('pick("guest", "pooptchi")');
  await breed();
  assert.equal(await there('[data-sim=guest]'), false);
});

test('nothing of the Simulation is saved, and the texts on the save and on privacy say so', async () => {
  await open();
  await run('put("field/Land Field", 4); put("food/Meat"); press("[data-sim=met]")');
  await breed();
  await run('queue');
  assert.deepEqual(await s.keys(), []);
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
    await run('parent2("body", 0, "meowtchi"); parent2("body", 1, "pochitchi")');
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
    await run('parent2("body", 0, "meowtchi"); parent2("body", 1, "tropical-meowtchi")');
    assert.equal(await s.said('#sim-kinds p'), 'The child is one of these 2.');
    assert.equal(await run('press("[data-sim=colour]"); document.querySelectorAll("[data-sim=paint]").length'), 16);
    assert.equal(await run('[...document.querySelectorAll("#page img")].filter((i) => i.complete && !i.naturalWidth).length'), 0);
  });
});

test('a line tells which two parents need two devices, and which other devices would do', async () => {
  await withoutPictures(async () => {
    await open();
    await breed();
    const line = async (a, b) => { await run(`parent2("body", 0, "${a}"); parent2("body", 1, "${b}")`); return (await notes())[1] ?? ''; };
    const TWO = 'These two need two devices. On one device the partners come from the same field and have their own look.';
    assert.equal(await line('meowtchi', 'pochitchi'), '');
    assert.equal(await line('meowtchi', 'konkotchi'), TWO);
    assert.equal(await line('forest-horhotchi', 'konkotchi'), 'On Pink Land these two need two devices. On Jade Forest, Orange Tropics and White Glacier one is enough.');
    await run('pick("device", "jade-forest")');
    assert.equal((await notes())[1] ?? '', '');
    await run('pick("device", "neon-planets")');
    assert.equal(await line('meowtchi', 'konkotchi'), TWO.replace('field', 'planet'));
    // One of the two may look like nobody on this device, as the partner has its own look.
    await run('pick("device", "pink-land")');
    await line('meowtchi', 'pochitchi');
    await run('parent2("eyes", 0, "irukatchi")');
    assert.equal((await notes())[1] ?? '', '');
    await run('parent2("eyes", 1, "irukatchi")');
    assert.equal((await notes())[1], TWO);
    const [prey, hunter] = await run('["Prey", "Predator"].map((r) => TAMA.versions[0].fields[0].groups.flatMap((g) => g.adults).find((a) => a.role === r).id)');
    assert.equal(await line(prey, hunter), 'A predator and a prey cannot breed with each other on one device. They need two.');
  });
});

test('without the file of the drawings the page says so, tries again, and the rest goes on', { skip: pictures }, async () => {
  await s.fresh();
  await s.browser.send('Network.setBlockedURLs', { urls: ['*breeding*'] });
  await s.browser.open(`${page}#simulation`);
  await run(HANDS);
  await run('new Promise((r) => setTimeout(r, 200))');
  await breed();
  assert.deepEqual(await notes(), ['The drawings for breeding could not be loaded. Check your internet, then open this page again.']);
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
      assert.ok(await run('document.querySelector("#bottom").getBoundingClientRect().bottom') <= top + 1, 'the arrow stands above the row');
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
      }
    }
  } finally { await s.browser.size(1200); }
  assert.deepEqual(faults(s.browser), []);
});
