// What the finished page shows when it is opened in a hidden browser.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;
const has = (text, ...parts) => parts.forEach((p) => assert.ok(text.includes(p), `"${p}" is not on the page:\n${text.slice(0, 1500)}`));
const hasNot = (text, ...parts) => parts.forEach((p) => assert.ok(!text.includes(p), `"${p}" should not be on the page`));

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

test('the start asks for the version and offers all seven', async () => {
  await browser.open(page);
  assert.equal(await browser.run('document.title'), 'Tamagotchi Paradise characters');
  has(await browser.text(), 'Which Tamagotchi Paradise do you have?', 'Pink Land', 'Blue Water', 'Purple Sky',
    'Jade Forest', 'Orange Tropics', 'White Glacier', 'Neon Planets');
});

test('a click goes from the start to a version, a life and back', async () => {
  await browser.open(page);
  await browser.click('Pink Land');
  has(await browser.text(), '49 characters you can breed');
  await browser.click('Mametchi');
  has(await browser.text(), 'The life of Mametchi');
  await browser.click('Back to Pink Land');
  has(await browser.text(), '49 characters you can breed');
  await browser.click('Change version');
  has(await browser.text(), 'Which Tamagotchi Paradise do you have?');
  await browser.run('history.back()');
  await browser.run('new Promise((r) => setTimeout(r, 200))');
  has(await browser.text(), '49 characters you can breed');
});

test('going back to a version returns to the place you left', async () => {
  await browser.open(`${page}#pink-land`);
  await browser.run('scrollTo(0, 1500)');
  await browser.click('Ankotchi');
  assert.equal(await browser.run('scrollY'), 0);
  await browser.click('Back to Pink Land');
  assert.equal(await browser.run('scrollY'), 1500);
});

test('a version shows its fields in order, its special character and Bbmarutchi apart', async () => {
  await browser.open(`${page}#pink-land`);
  const text = await browser.text();
  const order = ['Land Field', 'Special character, only on Pink Land', 'Sky Field', 'Water Field', 'Cannot breed'].map((t) => text.indexOf(t));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(order.every((i) => i >= 0), String(order));
  has(text, 'start field', 'unlocks as the planet levels up', 'From Roar Young', 'Chodracotchi',
    'You can raise this one, but it cannot breed with other adults.',
    'A predator and a prey cannot breed with each other on one device.');
  hasNot(text, 'Mermarintchi', 'Yayacorntchi', 'start planet');
  assert.equal(await browser.run('document.querySelectorAll("a.card").length'), 49);
});

test('a card has the short needs and how to get the character', async () => {
  await browser.open(`${page}#pink-land`);
  const card = await browser.run('document.querySelector(\'a[href="#pink-land/mimitchi"]\').innerText');
  has(card, 'Mimitchi', 'Hunger 50 min', 'Happiness 70 min', 'Sickness 35%', '0-1 care mistakes',
    'If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each');
});

test('Neon Planets speaks of planets and has no Bbmarutchi', async () => {
  await browser.open(`${page}#neon-planets`);
  const text = await browser.text();
  has(text, 'start planet', 'unlocks as the Tama Galaxy levels up', 'Special character, only on Neon Planets', 'Prey');
  hasNot(text, 'start field', 'Bbmarutchi', 'Cannot breed');
});

test('a life shows the four steps with time, needs, foods and how to get there', async () => {
  await browser.open(`${page}#pink-land/mametchi`);
  const steps = await browser.run('[...document.querySelectorAll(".step")].map((s) => s.innerText)');
  assert.equal(steps.length, 4);
  has(steps[0], 'Baby', 'Babymarutchi', '1-4 hours', 'Drops by one every 3 minutes', 'Always hatches from an egg');
  has(steps[1], 'Kid', 'Land Kid', '24-28 hours', 'Decreases by one every 45 minutes', 'Raise Babymarutchi in the Land Field');
  has(steps[2], 'Young', 'Toddle Young', '24 hours', 'Have majority Carrot icons in its Tama Cells',
    'Foods that count as Carrot: Carrots, Shredded Carrots, Apples, Apple Pie', '5 food points add one icon');
  has(steps[3], 'Adult', 'Mametchi', 'Until it dies, breeds or you pick a new egg', 'Drops by one every 60 minutes', '0 care mistakes');
});

test('a special character shows every young form it can come from', async () => {
  await browser.open(`${page}#neon-planets/mimimimitchi`);
  const young = '[...document.querySelectorAll(".step")[2].querySelectorAll("h2")].map((h) => h.innerText)';
  assert.deepEqual(await browser.run(young), ['Piko Young', 'Slithr Young', 'Orbit Young']);
  has(await browser.text(), 'It can come from any of these young forms.',
    'Foods that count as Squiggle Ham: Squiggle Ham, Squiggle Sausages, Invader Sandwich');
  hasNot(await browser.text(), '5 food points');
});

test('the young form without a clear diet says how, and notes and second names are shown', async () => {
  await browser.open(`${page}#purple-sky/gemtchi`);
  has(await browser.text(), 'Feed only meals with no points, such as Pellets, or equal amounts of different types.');
  await browser.open(`${page}#purple-sky/horhotchi`);
  has(await browser.text(), 'Flap Young is misnamed as "Chirp Young" on the device');
  await browser.open(`${page}#purple-sky/papillotchi`);
  has(await browser.text(), 'Foods that count as Syrup (the wiki also says Honey): Flower Syrup, Honey Syrup, Flower Drops');
});

test('an address the app does not know still leads somewhere', async () => {
  await browser.open(`${page}#jade-forest/yayacorntchi`);
  has(await browser.text(), 'This character is not on Jade Forest.', 'Back to Jade Forest');
  await browser.open(`${page}#%zz`);
  has(await browser.text(), 'Which Tamagotchi Paradise do you have?');
  await browser.open(`${page}#no-such-version`);
  has(await browser.text(), 'Which Tamagotchi Paradise do you have?');
});

test('every life opens, without an error and without the internet', async () => {
  await browser.open(page);
  // show() is what a click ends in. Chrome slows down hundreds of real address changes in a row.
  const bad = await browser.run(`(() => {
    const bad = [];
    for (const v of TAMA.versions) {
      const all = v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)).concat(v.special.adult);
      for (const a of all) {
        show(v.id + '/' + a.id);
        const steps = document.querySelectorAll('.step').length;
        const text = document.body.innerText;
        if (steps !== 4 || !text.includes('The life of ' + a.name) || /undefined|null|not on the wiki/.test(text)) bad.push(v.id + '/' + a.id);
      }
    }
    return bad;
  })()`);
  assert.deepEqual(bad, []);
  assert.deepEqual(browser.errors, []);
  assert.deepEqual(browser.requests.filter((u) => !/^(file|data|about):/.test(u)), []);
});

test('every character has a picture of its own that really opens', async () => {
  await browser.open(page);
  const result = await browser.run(`(async () => {
    const names = new Map();
    JSON.stringify(TAMA.versions, (key, v) => {
      if (v && typeof v === 'object' && 'picture' in v) names.set(v.id + ' ' + v.lasts + ' ' + v.picture, v);
      return v;
    });
    const closed = [];
    await Promise.all([...names.values()].map(async (v) => {
      const img = new Image();
      img.src = 'images/' + v.picture;
      await img.decode().catch(() => closed.push(v.name));
    }));
    const adults = new Map();
    TAMA.versions.forEach((v) => v.fields.forEach((f) => f.groups.forEach((g) => g.adults.forEach((a) => adults.set(a.id, a.picture)))));
    return { closed, adults: adults.size, pictures: new Set(adults.values()).size };
  })()`);
  assert.deepEqual(result.closed, []);
  assert.equal(result.pictures, result.adults);
  await browser.open(`${page}#neon-planets/mimimimitchi`);
  assert.equal(await browser.run('document.querySelectorAll(".step img.face").length'), 6);
});

test('the bottom of the page names the source, the owner and the version', async () => {
  await browser.open(page);
  const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  has(await browser.text(), 'Facts from the character list and the Tamagotchi Paradise article on the Tamagotchi Wiki, read on 19 December 2026, CC BY-SA.',
    'Tamagotchi, its characters and their pictures belong to Bandai. This is a fan page.', `Version ${version}`);
});

test('nothing is cut off on a phone, and the steps stand below each other there', async () => {
  const tops = () => browser.run('[...document.querySelectorAll(".step")].map((s) => Math.round(s.getBoundingClientRect().top))');
  await browser.size(1200);
  await browser.open(`${page}#pink-land/mametchi`);
  assert.equal(new Set(await tops()).size, 1);
  await browser.size(360);
  assert.equal(new Set(await tops()).size, 4);
  for (const address of ['', '#pink-land', '#neon-planets/mimimimitchi']) {
    await browser.open(page + address);
    assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), address);
  }
  await browser.size(1200);
});

test('a value the wiki does not have is shown as a gap, and a missing picture as a drawing', async () => {
  const copy = mkdtempSync(join(tmpdir(), 'tama-gap-'));
  try {
    for (const f of ['index.html', 'style.css', 'app.js']) cpSync(join(root, f), join(copy, f));
    const data = readFileSync(join(root, 'data.js'), 'utf8');
    writeFileSync(join(copy, 'data.js'), `${data}
      const a = TAMA.versions[0].fields[0].groups[0].adults[0];
      a.needs = { hunger: null, happiness: null, sickness: null }; a.get = []; a.picture = null;`);
    const url = pathToFileURL(join(copy, 'index.html')).href;
    await browser.open(`${url}#pink-land/meowtchi`);
    const adult = await browser.run('document.querySelectorAll(".step")[3].innerText');
    assert.equal(adult.match(/not on the wiki/g)?.length, 4);
    assert.equal(await browser.run('document.querySelectorAll(".step")[3].querySelectorAll("svg").length'), 1);
    await browser.open(`${url}#pink-land`);
    has(await browser.run('document.querySelector(\'a[href="#pink-land/meowtchi"]\').innerText'), 'Hunger not on the wiki');
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});
