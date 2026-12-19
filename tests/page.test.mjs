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
  // The same with the buttons of the browser: back to the life, forward to the version, back, forward.
  for (const [go, y] of [['back', 0], ['forward', 1500], ['back', 0], ['forward', 1500]]) {
    await browser.run(`new Promise((r) => { addEventListener('hashchange', () => setTimeout(r, 50), { once: true }); history.${go}(); })`);
    assert.equal(await browser.run('scrollY'), y, go);
  }
});

test('loading the page again keeps the place', async () => {
  for (const address of ['#pink-land', '#pink-land/chodracotchi']) {
    await browser.size(360);
    await browser.open(page + address);
    await browser.run('scrollTo(0, 900)');
    await browser.reload();
    assert.equal(await browser.run('scrollY'), 900, address);
  }
  await browser.size(1200);
});

test('the place is kept when the tab is put aside, and when the browser allows no storage', async () => {
  await browser.open(`${page}#pink-land`);
  await browser.run('scrollTo(0, 700); document.dispatchEvent(new Event("visibilitychange"))');
  assert.equal(await browser.run('JSON.parse(sessionStorage.places)["pink-land"]'), 700);
  const allow = await browser.onEveryPage('Object.defineProperty(window, "sessionStorage", { get() { throw new Error("blocked"); } })');
  await browser.open(`${page}#blue-water`);
  await browser.run('scrollTo(0, 1500)');
  await browser.reload();
  assert.equal(await browser.run('scrollY'), 1500);
  await allow();
});

test('the characters of a group stand two by two where there is room', async () => {
  const perRow = () => browser.run(`(() => {
    const tops = [...document.querySelector('.cards').children].map((c) => c.offsetTop);
    return tops.filter((t) => t === tops[0]).length;
  })()`);
  await browser.open(`${page}#pink-land`);
  assert.equal(await perRow(), 2);
  await browser.size(360);
  assert.equal(await perRow(), 1);
  await browser.size(1200);
});

test('the keyboard goes on from the character you came from', async () => {
  const focused = () => browser.run('document.activeElement.getAttribute("href") ?? document.activeElement.tagName');
  await browser.open(`${page}#pink-land`);
  await browser.click('Eagletchi');
  assert.equal(await focused(), 'H1');
  await browser.click('Back to Pink Land');
  assert.equal(await focused(), '#pink-land/eagletchi');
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
    const owners = {};
    for (const v of names.values()) (owners[v.picture] ??= new Set()).add(v.name);
    const shared = Object.entries(owners).filter(([, who]) => who.size > 1).map(([picture]) => picture);
    return { closed, shared, pictures: Object.keys(owners).length };
  })()`);
  assert.deepEqual(result.closed, []);
  assert.deepEqual(result.shared, []);
  assert.equal(result.pictures, 176);
  await browser.open(`${page}#neon-planets/mimimimitchi`);
  assert.equal(await browser.run('document.querySelectorAll(".step img.face").length'), 6);
});

test('the bottom of the page names the source, the owner and the version', async () => {
  await browser.open(page);
  const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const [year, month, day] = JSON.parse(readFileSync(join(root, 'source/read-on.json'), 'utf8')).readOn.split('-').map(Number);
  const name = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month - 1];
  has(await browser.text(), `Facts from the character list and the Tamagotchi Paradise article on the Tamagotchi Wiki, read on ${day} ${name} ${year}, CC BY-SA.`,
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
  for (const width of [320, 360, 619, 620, 900, 1000, 1099, 1100, 1200]) {
    await browser.size(width);
    const out = await browser.run(`(() => {
      const out = new Set();
      for (const v of TAMA.versions) {
        for (const a of v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)).concat(v.special.adult)) {
          show(v.id + '/' + a.id);
          for (const step of document.querySelectorAll('.step')) if (step.scrollWidth > step.clientWidth) out.add(step.querySelector('h2').innerText);
        }
      }
      return [...out];
    })()`);
    assert.deepEqual(out, [], `names run out of their card at ${width}`);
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
    // The copy has no images folder, so every picture that data.js names is missing here.
    await browser.open(`${url}#pink-land/mametchi`);
    await browser.run('new Promise((r) => setTimeout(r, 300))');
    assert.equal(await browser.run('document.querySelectorAll(".step svg.face").length'), 4);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});
