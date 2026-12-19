// What the finished page shows when it is opened in a hidden browser.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;
const has = (text, ...parts) => parts.forEach((p) => assert.ok(text.includes(p), `"${p}" is not on the page:\n${text.slice(0, 1500)}`));
const hasNot = (text, ...parts) => parts.forEach((p) => assert.ok(!text.includes(p), `"${p}" should not be on the page`));

// The pictures belong to Bandai and are not part of the source. A copy without them skips what needs them.
const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

test('the start asks for the version and offers all seven', async () => {
  await browser.open(page);
  assert.equal(await browser.run('document.title'), 'Paradise Companion');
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
  await browser.click('Change');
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
  assert.deepEqual(await browser.run('[...document.querySelectorAll("[data-jump]")].map((b) => b.innerText)'), ['Land', 'Sky', 'Water']);
  assert.equal(await browser.run('document.querySelectorAll("a.card").length'), 49);
});

test('a card has the short needs and how to get the character', async () => {
  await browser.open(`${page}#pink-land`);
  const card = await browser.run('document.querySelector(\'a[href="#pink-land/mimitchi"]\').innerText');
  has(card.replace(/\s+/g, ' '), 'Mimitchi', 'Hunger 50 min', 'Happiness 70 min', 'Sickness 35%', '0-1 care mistakes',
    'If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each');
});

test('the three needs stand side by side, each value above its name', async () => {
  await browser.size(390, 844);
  await browser.open(`${page}#pink-land`);
  const needs = await browser.run(`[...document.querySelector('.needs').children].map((n) => {
    const name = document.createRange();
    name.selectNodeContents(n.firstChild);
    return { top: Math.round(n.getBoundingClientRect().top), above: n.querySelector('b').getBoundingClientRect().bottom <= name.getBoundingClientRect().top + 1 };
  })`);
  assert.equal(needs.length, 3);
  assert.ok(needs.every((n) => n.above && n.top === needs[0].top), JSON.stringify(needs));
  await browser.size(1200);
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
  has(steps[2], 'Young', 'Toddle Young', '24 hours', 'Have majority Carrot icons in its Tama Cells');
  const foods = (await browser.run('document.querySelector(".steps + .foods").innerText')).replace(/\s+/g, ' ');
  has(foods, 'Foods, their points and how to get them Foods that count as Carrot. 5 food points add one icon.',
    'Carrots +1 Egg Hunt in the Land Field, at the spring', 'Apples +2 Egg Hunt in the Land Field, at the spring',
    'Shredded Carrots +4 Cook 3 Carrots, from Planet Level 5 Lab Shop, 400G, from Planet Level 6', 'Apple Pie +4 Cook 3 Apples, from Planet Level 5 Lab Shop, 800G, from Planet Level 6',
    'Meerkat Hot Dog +4 Only from a Lab Tama: Savanna Land, opened in Summer 2025, 300G');
  has(steps[3], 'Adult', 'Mametchi', 'Until it dies, breeds or you pick a new egg', 'Drops by one every 60 minutes', '0 care mistakes');
});

// Waits until the card has come to rest on this young form.
const picked = (name) => browser.run(`(async () => {
  const card = document.querySelector('.swipe');
  for (let i = 0, last = -1; i < 100; i += 1) {
    const there = document.querySelector('.pick[aria-pressed="true"]').innerText.trim() === ${JSON.stringify(name)};
    if (there && card.scrollLeft === last) return;
    last = card.scrollLeft;
    await new Promise((r) => setTimeout(r, 30));
  }
  throw new Error('The card never came to ${name}');
})()`);

test('a special character shows every young form it can come from', async () => {
  await browser.open(`${page}#neon-planets/mimimimitchi`);
  const young = '[...document.querySelectorAll(".step")[2].querySelectorAll("h3")].map((h) => h.innerText)';
  assert.deepEqual(await browser.run(young), ['Piko Young', 'Slithr Young', 'Orbit Young']);
  await browser.stillness(true);
  await browser.open(`${page}#neon-planets/mimimimitchi`);
  const card = () => browser.run(`(() => {
    const box = document.querySelector('.swipe').getBoundingClientRect();
    const names = [...document.querySelectorAll('.step')[2].querySelectorAll('h3')].map((h) => h.textContent);
    const forms = [...document.querySelectorAll('.swipe .form')];
    return { top: [...document.querySelectorAll('.step')[2].querySelectorAll('.who')].filter((w) => w.offsetHeight).map((w) => w.innerText.trim()),
      seen: forms.filter((f) => { const r = f.getBoundingClientRect(); return r.left >= box.left - 1 && r.right <= box.right + 1; }).map((f) => names[forms.indexOf(f)]),
      heard: forms.filter((f) => !f.hasAttribute('aria-hidden')).map((f) => names[forms.indexOf(f)]), pressed: [...document.querySelectorAll('.pick[aria-pressed=true]')].map((p) => p.innerText.trim()) };
  })()`);
  assert.deepEqual(await card(), { top: ['Piko Young'], seen: ['Piko Young'], heard: ['Piko Young'], pressed: ['Piko'] });
  for (const [how, name] of [['document.querySelectorAll(".pick")[2].click()', 'Orbit'], ['document.querySelector(".swipe").scrollLeft = document.querySelector(".swipe").clientWidth', 'Slithr'], ['document.querySelectorAll(".pick")[0].click()', 'Piko']]) {
    await browser.run(how);
    await picked(name);
    assert.deepEqual(await card(), { top: [`${name} Young`], seen: [`${name} Young`], heard: [`${name} Young`], pressed: [name] });
  }
  await browser.stillness(false);
  has(await browser.text(), 'It can come from any of these young forms.',
    'Foods that count as Squiggle Ham. 5 food points add one icon.');
  assert.deepEqual(await browser.run('[...document.querySelectorAll(".steps + .foods .meals")].map((m) => [...m.querySelectorAll("strong")].map((s) => s.innerText).join(", "))'),
    ['Sparkle Berry, Sparkle Fruit, Stargaze Pie, Zero-Gravity Juice', 'Squiggle Sausages, Squiggle Ham, Invader Sandwich', 'Mobius Donut, Whirly Baumkuchen, Moonsault Donut']);
});

test('the young form without a clear diet says how, and notes and second names are shown', async () => {
  await browser.open(`${page}#purple-sky/gemtchi`);
  has(await browser.text(), 'Feed only meals with no points, such as Pellets, or equal amounts of different types.');
  await browser.open(`${page}#neon-planets/mametchi`);
  has(await browser.text(), 'Feed only meals with no points, such as Cereal, or equal amounts of different types.');
  await browser.open(`${page}#purple-sky/horhotchi`);
  has(await browser.text(), 'Flap Young is misnamed as "Chirp Young" on the device');
  await browser.open(`${page}#purple-sky/papillotchi`);
  has(await browser.text(), 'Foods that count as Syrup (the wiki also says Honey). 5 food points add one icon.', 'Honey Syrup', 'Flower Syrup', 'Flower Drops', 'Poop Toast Set');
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
  const missing = pictures ? /ERR_FILE_NOT_FOUND/ : /^$/;
  assert.deepEqual(browser.errors.filter((e) => !missing.test(e)), []);
  assert.deepEqual(browser.requests.filter((u) => !/^(file|data|about):/.test(u)), []);
});

test('every character and every place has a picture of its own that really opens', { skip: pictures }, async () => {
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
  for (const version of ['pink-land', 'jade-forest', 'white-glacier', 'neon-planets']) {
    await browser.open(`${page}#${version}`);
    assert.deepEqual(await browser.run('Promise.all([...document.querySelectorAll(".field img")].map((i) => { i.loading = "eager"; return i.decode().then(() => 1, () => i.src); }))'), [1, 1, 1, 1, 1, 1], version);
  }
  await browser.open(`${page}#neon-planets/mimimimitchi`);
  // Baby, kid, three young forms and the adult, and the young forms once more on their buttons.
  assert.equal(await browser.run('document.querySelectorAll(".step img.face").length'), 9);
});

test('the bottom of the page names the source, the owner and the version', async () => {
  await browser.open(page);
  const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const [year, month, day] = JSON.parse(readFileSync(join(root, 'source/read-on.json'), 'utf8')).readOn.split('-').map(Number);
  const name = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month - 1];
  has(await browser.text(), `Facts from the character list, the item list and the Tamagotchi Paradise article on the Tamagotchi Wiki, read on ${day} ${name} ${year}, CC BY-SA.`,
    'Tamagotchi, its characters, fields, foods, icons and their pictures belong to Bandai. This is an unofficial fan page, not affiliated with or endorsed by Bandai.', `Version ${version}`);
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
          for (const step of document.querySelectorAll('.step')) if (step.scrollWidth > step.clientWidth) out.add(step.querySelector('h3').innerText);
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
    for (const f of ['index.html', 'style.css', 'app.js', 'chart.js', 'drawings.js']) cpSync(join(root, f), join(copy, f));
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
    has(await browser.run('document.querySelector(\'a[href="#pink-land/meowtchi"]\').innerText'), 'Hunger');
    assert.equal(await browser.run('document.querySelector(\'a[href="#pink-land/meowtchi"] .needs\').innerText.match(/not on the wiki/g).length'), 3);
    // The copy has no images folder, so every picture that data.js names is missing here.
    await browser.open(`${url}#pink-land/mametchi`);
    await browser.run('new Promise((r) => setTimeout(r, 300))');
    assert.equal(await browser.run('document.querySelectorAll(".step svg.face").length'), 4);
    await browser.open(url);
    await browser.run('new Promise((r) => setTimeout(r, 300))');
    assert.equal(await browser.run('document.querySelectorAll(".version svg.scene").length'), 7);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});

const SIZES = [[320, 568], [390, 844], [844, 390], [820, 1180]];
const PLACES = ['', '#pink-land', '#neon-planets', '#pink-land/mametchi', '#neon-planets/mimimimitchi', '#orange-tropics/namakemotchi', '#pink-land/chart/land-field', '#neon-planets/chart/all'];

test('at every size the page fits, also with a wide font, and every button is at least 44 high', async () => {
  for (const [width, height] of SIZES) {
    await browser.size(width, height);
    for (const address of PLACES) {
      await browser.open(page + address);
      const where = `${width}x${height} ${address}`;
      assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${where} is too wide`);
      const small = await browser.run(`[...document.querySelectorAll('button, .button, .version, a.card')].filter((e) => e.getBoundingClientRect().height < 44).map((e) => e.innerText)`);
      assert.deepEqual(small, [], where);
      // Each device brings its own font. This one is about as wide as they get.
      for (const font of ['', 'Verdana, "DejaVu Sans"']) {
        await browser.run(`document.body.style.fontFamily = ${JSON.stringify(font)}`);
        assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${where} is too wide in ${font || 'its own font'}`);
        const cut = await browser.run(`[...document.querySelectorAll('.button, .needs span, .needs b, h1, h2')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map((e) => e.innerText)`);
        assert.deepEqual(cut, [], `words run out of their box at ${where} ${font}`);
      }
    }
  }
  await browser.size(1200);
});

test('the bar stays on top, and its buttons jump to the fields and to the steps of a life', async () => {
  for (const [width, height] of SIZES) {
    await browser.size(width, height);
    // The smooth way once, the other sizes with less motion, where a jump is over at once.
    await browser.stillness(width !== 390);
    for (const [address, names] of [['#pink-land', ['Land Field', 'Sky Field', 'Water Field']], ['#pink-land/mametchi', ['Baby', 'Kid', 'Young', 'Adult']]]) {
      await browser.open(page + address);
      for (const [i, name] of names.entries()) {
        const where = `${width}x${height} ${name}`;
        const r = await browser.run(`(async () => {
          document.querySelectorAll('[data-jump]')[${i}].click();
          let last = -1;
          while (last !== scrollY) { last = scrollY; await new Promise((r) => setTimeout(r, ${width === 390 ? 120 : 20})); }
          const bar = document.querySelector('.top').getBoundingClientRect();
          const part = document.activeElement.getBoundingClientRect();
          return { name: document.activeElement.innerText, barTop: bar.top, gap: part.top - bar.bottom, seen: part.bottom <= innerHeight, high: bar.height / innerHeight };
        })()`);
        assert.ok(r.name.startsWith(name), `${where}: ${r.name}`);
        assert.equal(r.barTop, 0, where);
        assert.ok(r.gap >= 0 && r.seen, `${where} is hidden: ${JSON.stringify(r)}`);
        assert.ok(r.high < 0.25, `the bar takes too much at ${where}`);
      }
    }
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('the Tab key goes through the bar in the order the eye does, with a ring that can be seen', async () => {
  for (const [width, height] of [...SIZES, [1200, 900]]) {
    await browser.size(width, height);
    for (const address of ['#neon-planets', '#pink-land/mametchi', '#neon-planets/chart/tamagotchi-planet']) {
      await browser.open(page + address);
      const count = await browser.run(`(() => {
        const probe = document.querySelector('.top').appendChild(document.createElement('p'));
        probe.style.color = 'var(--on)';
        window.on = getComputedStyle(probe).color;
        probe.remove();
        return document.querySelectorAll('.top .button').length;
      })()`);
      const way = [];
      for (let i = 0; i < count; i += 1) {
        await browser.tab();
        way.push(await browser.run(`(() => { const e = document.activeElement; const r = e.getBoundingClientRect(); return { words: e.innerText, row: Math.round(r.top + r.height / 2), left: r.left, inBar: !!e.closest('.top'), ring: getComputedStyle(e).outlineColor === window.on && getComputedStyle(e).outlineStyle === 'solid' }; })()`));
      }
      const where = `${width} ${address} ${JSON.stringify(way)}`;
      assert.ok(way.every((e) => e.inBar && e.ring), where);
      assert.deepEqual(way, [...way].sort((a, b) => (Math.abs(a.row - b.row) > 10 ? a.row - b.row : a.left - b.left)), where);
    }
  }
  await browser.size(1200);
});

test('turning the device puts the bar in order again and keeps the keyboard where it is', async () => {
  const bar = () => browser.run(`({ order: [...document.querySelector('.top').children].map((e) => e.className || e.tagName), focus: document.activeElement.innerText })`);
  const turn = async (width, height) => {
    await browser.size(width, height);
    await browser.run('new Promise((r) => requestAnimationFrame(() => setTimeout(r, 50)))');
  };
  await turn(844, 390);
  await browser.open(`${page}#pink-land`);
  for (const words of ['Change', 'Sky']) {
    await browser.run(`[...document.querySelectorAll('.top .button')].find((b) => b.innerText === '${words}').focus()`);
    await turn(390, 844);
    assert.deepEqual(await bar(), { order: ['H1', 'button back', 'jumps'], focus: words });
    await turn(844, 390);
    assert.deepEqual(await bar(), { order: ['H1', 'jumps', 'button back'], focus: words });
  }
  await turn(844, 390);
  await browser.open(`${page}#pink-land/chart/land-field`);
  await browser.run("[...document.querySelectorAll('.top .button')].find((b) => b.innerText === 'Sky').focus()");
  await turn(390, 844);
  assert.deepEqual(await bar(), { order: ['H1', 'button back', 'jumps'], focus: 'Sky' });
  await browser.size(1200);
});

test('from 700 wide the bar is one row, also with the longest titles', async () => {
  for (const width of [700, 768, 844, 1200]) {
    await browser.size(width, 390);
    for (const address of ['#orange-tropics/tropical-potsunentchi', '#white-glacier/namakemotchi', '#neon-planets/mimimimitchi', '#neon-planets', '#neon-planets/chart/all', '#orange-tropics/chart/ice-field']) {
      await browser.open(page + address);
      const rows = await browser.run(`[...document.querySelectorAll('.top > *')].map((e) => { const r = e.getBoundingClientRect(); return Math.round(r.top + r.height / 2); })`);
      assert.ok(Math.max(...rows) - Math.min(...rows) <= 2, `${width} ${address} ${rows}`);
      assert.ok(await browser.run('document.querySelector(".top").offsetHeight < 390 / 4'), `${width} ${address}`);
      assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${width} ${address}`);
    }
  }
  await browser.size(1200);
});

test('each field shows its own scene and the kid that grows up there', async () => {
  await browser.open(`${page}#jade-forest`);
  const fields = await browser.run(`[...document.querySelectorAll('.field')].map((f) => [f.querySelector('.scene').dataset.place, f.querySelector('.face').dataset.name, f.querySelector('h2').innerText])`);
  assert.deepEqual(fields.map((f) => f.slice(0, 2)), [['Forest Field', 'Forest Kid'], ['Land Field', 'Land Kid'], ['Water Field', 'Water Kid']]);
  has(fields[0][2], 'Forest Field', 'start field');
});

test('the stages of a life that stand next to each other are equally high, and the foods stand below them all', async () => {
  for (const [width, perRow] of [[1200, 4], [820, 2], [390, 1]]) {
    await browser.size(width);
    for (const address of ['#pink-land/mametchi', '#neon-planets/mametchi', '#purple-sky/yayacorntchi']) {
      await browser.open(page + address);
      const r = await browser.run(`(() => {
        const boxes = [...document.querySelectorAll('.step')].map((s) => s.getBoundingClientRect());
        const rows = [];
        for (const b of boxes) { const row = rows.find((x) => Math.abs(x[0].top - b.top) < 2); if (row) row.push(b); else rows.push([b]); }
        const foods = document.querySelector('.steps + .foods').getBoundingClientRect();
        return { perRow: rows[0].length, high: rows.every((row) => row.every((b) => Math.abs(b.height - row[0].height) < 1)), below: boxes.every((b) => b.bottom <= foods.top), wide: document.documentElement.scrollWidth <= innerWidth, inside: document.querySelector('.step .meals, .step .foods') === null };
      })()`);
      assert.deepEqual(r, { perRow, high: true, below: true, wide: true, inside: true }, `${width} ${address}`);
    }
  }
  await browser.size(1200);
});

test('on the card with three young forms the picture and name stand level with the other cards, the buttons below them', async () => {
  await browser.size(1200);
  await browser.open(`${page}#purple-sky/yayacorntchi`);
  for (const i of [0, 1, 2]) {
    await browser.run(`document.querySelectorAll('.pick')[${i}].click()`);
    await picked(['Flap', 'Chirp', 'Bumble'][i]);
    const r = await browser.run(`(() => {
      const top = (e) => Math.round(e.getBoundingClientRect().top);
      const who = [...document.querySelectorAll('.step .who')].filter((w) => w.offsetHeight);
      const card = document.querySelectorAll('.step')[2];
      return { level: new Set(who.map(top)).size, many: who.length, order: top(who[2]) < top(card.querySelector('.picks')) && top(card.querySelector('.picks')) < top(card.querySelector('.swipe')), name: who[2].innerText.trim() };
    })()`);
    assert.deepEqual(r, { level: 1, many: 4, order: true, name: ['Flap Young', 'Chirp Young', 'Bumble Young'][i] });
  }
});

test('the facts of all three young forms start at the same height, right below the buttons', async () => {
  for (const width of [390, 1200]) {
    await browser.size(width);
    for (const address of ['purple-sky/yayacorntchi', 'neon-planets/mimimimitchi']) {
      await browser.open(`${page}#${address}`);
      const gaps = await browser.run(`(() => { const below = document.querySelector('.picks').getBoundingClientRect().bottom;
        return [...document.querySelectorAll('.swipe .form')].map((f) => Math.round(f.querySelector('h4').getBoundingClientRect().top - below)); })()`);
      assert.equal(new Set(gaps).size, 1, `${address} at ${width}: ${gaps}`);
    }
  }
});

test('the young form you picked stays in view when the device is turned', async () => {
  for (const [from, to] of [[[390, 844], [844, 390]], [[320, 568], [568, 320]], [[844, 390], [390, 844]]]) {
    await browser.size(...from);
    await browser.open(`${page}#purple-sky/yayacorntchi`);
    // Older iPhones do not go back to a form by themselves.
    await browser.run('document.querySelector(".swipe").style.scrollSnapType = "none"; document.querySelectorAll(".pick")[2].click()');
    await picked('Bumble');
    await browser.size(...to);
    const r = await browser.run(`new Promise((r) => setTimeout(() => { const s = document.querySelector('.swipe');
      r([Math.round(s.scrollLeft - s.children[2].offsetLeft), document.querySelector('.pick[aria-pressed="true"]').innerText.trim()]); }, 150))`);
    assert.deepEqual(r, [0, 'Bumble'], `${from} to ${to}`);
  }
});

test('the first click on a young form counts at every height of the window', async () => {
  await browser.size(1200, 800);
  await browser.open(`${page}#purple-sky/yayacorntchi`);
  const whole = await browser.run('document.documentElement.scrollHeight');
  // Around the height of the page the scrollbar comes and goes.
  for (let height = whole - 60; height <= whole + 200; height += 20) {
    await browser.size(1200, height);
    await browser.open(`${page}#purple-sky/yayacorntchi`);
    await browser.run('document.querySelectorAll(".pick")[2].click()');
    await picked('Bumble').catch(() => assert.fail(`the first click is lost at 1200 x ${height}`));
  }
  await browser.size(1200, 800);
});

test('the picked young form also stays when the browser reports the new width last', async () => {
  // The swipe and the change between narrow and wide are reported first here, the new width after them.
  const late = await browser.onEveryPage(`addEventListener('resize', (e) => {
    if (!e.isTrusted) return;
    e.stopImmediatePropagation();
    setTimeout(() => { document.querySelector('.swipe')?.dispatchEvent(new Event('scroll')); dispatchEvent(new Event('resize')); }, 60);
  })`);
  try {
    for (const [from, to] of [[[320, 568], [568, 320]], [[1180, 820], [820, 1180]], [[820, 1180], [1180, 820]]]) {
      await browser.size(...from);
      await browser.run('new Promise((r) => setTimeout(r, 150))');
      await browser.open(`${page}#purple-sky/yayacorntchi`);
      await browser.run('document.querySelector(".swipe").style.scrollSnapType = "none"; document.querySelectorAll(".pick")[2].click()');
      await picked('Bumble');
      await browser.size(...to);
      const r = await browser.run(`new Promise((r) => setTimeout(() => { const s = document.querySelector('.swipe');
        r([Math.round(s.scrollLeft - s.children[2].offsetLeft), document.querySelector('.pick[aria-pressed="true"]').innerText.trim()]); }, 250))`);
      assert.deepEqual(r, [0, 'Bumble'], `${from} to ${to}`);
    }
  } finally {
    await late();
  }
});

test('the ring of the keyboard on a field picture is dark in the dark look too', async () => {
  await browser.open(`${page}#white-glacier`);
  const ring = () => browser.run('(() => { document.querySelector(".to-chart").focus({ focusVisible: true }); return getComputedStyle(document.querySelector(".to-chart")).outlineColor; })()');
  const light = await ring();
  await browser.dark(true);
  await browser.open(`${page}#white-glacier`);
  assert.equal(await browser.run('document.documentElement.classList.contains("dark")'), true);
  assert.equal(await ring(), light);
  await browser.dark(false);
});

test('a look that another page has saved does not count', async () => {
  const other = await browser.onEveryPage('localStorage.setItem("look", "compact"); localStorage.setItem("paradise-look", "compact");');
  await browser.open(page);
  await browser.run('document.getElementById("look").click()');
  assert.equal(await browser.run('document.getElementById("look").innerText.trim()'), 'Light look');
  await other();
  await browser.run('localStorage.clear()');
});

test('the button at the bottom changes the look, and the app remembers it', async () => {
  const look = () => browser.run(`({ words: document.getElementById('look').innerText.trim(), dark: document.documentElement.classList.contains('dark'), paper: getComputedStyle(document.body).getPropertyValue('--card').trim() !== '#fff' })`);
  const press = () => browser.run('document.getElementById("look").click()');
  await browser.dark(false);
  const forgets = await browser.onEveryPage('if (!sessionStorage.clean) { localStorage.removeItem("paradise-look"); sessionStorage.clean = 1; }');
  await browser.open(page);
  await forgets();
  assert.deepEqual(await look(), { words: 'Look as the device', dark: false, paper: false });
  // It follows the device at once, also while the page is open.
  await browser.dark(true);
  // The browser tells the page with its next frame.
  await browser.run('new Promise((r, no) => { const wait = (n) => (document.documentElement.classList.contains("dark") ? r() : n ? requestAnimationFrame(() => wait(n - 1)) : no(new Error("The look stayed light"))); wait(120); })');
  assert.deepEqual(await look(), { words: 'Look as the device', dark: true, paper: true });
  await press();
  assert.deepEqual(await look(), { words: 'Light look', dark: false, paper: false });
  await browser.reload();
  assert.deepEqual(await look(), { words: 'Light look', dark: false, paper: false });
  await browser.dark(false);
  await press();
  assert.deepEqual(await look(), { words: 'Dark look', dark: true, paper: true });
  await browser.open(`${page}#pink-land/chart/all`);
  assert.deepEqual(await look(), { words: 'Dark look', dark: true, paper: true });
  await press();
  assert.deepEqual(await look(), { words: 'Look as the device', dark: false, paper: false });
  await browser.reload();
  assert.deepEqual(await look(), { words: 'Look as the device', dark: false, paper: false });
  // Without storage it works as long as the page is open.
  const allow = await browser.onEveryPage('Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } })');
  await browser.open(page);
  await press();
  await press();
  assert.deepEqual(await look(), { words: 'Dark look', dark: true, paper: true });
  await allow();
});

test('every step of a life has its stage as a headline, without a number', async () => {
  await browser.open(`${page}#pink-land/mametchi`);
  assert.deepEqual(await browser.run('[...document.querySelectorAll(".step h2")].map((h) => h.innerText)'), ['Baby', 'Kid', 'Young', 'Adult']);
});

test('the page moves, and holds still where the device asks for less motion', async () => {
  const moving = () => browser.run('document.getAnimations().filter((a) => a.playState === "running").length');
  for (const address of ['', '#pink-land', '#pink-land/mametchi', '#pink-land/chart/land-field']) {
    await browser.open(page + address);
    assert.ok(await moving() > 0, `nothing moves at ${address}`);
    await browser.stillness(true);
    await browser.open(page + address);
    assert.equal(await moving(), 0, address);
    await browser.stillness(false);
  }
});

test('every character bobs and every star twinkles in its own time', async () => {
  const times = (what) => browser.run(`[...document.querySelectorAll('${what}')].map((e) => { const s = getComputedStyle(e); return s.animationDuration + ' ' + s.animationDelay; })`);
  for (const [address, what, least] of [['', '.star', 21], ['#pink-land', '.face', 12], ['#pink-land/mametchi', '.face', 4], ['#pink-land/chart/all', '.face', 12]]) {
    await browser.open(page + address);
    const first = await times(what);
    assert.ok(first.length >= least, `${first.length} at ${address}`);
    assert.equal(new Set(first).size, first.length, `some move in step at ${address}`);
    // No one waits before the first move.
    assert.ok(first.every((t) => Number.parseFloat(t.split(' ')[1]) <= 0), address);
    await browser.reload();
    assert.notDeepEqual(await times(what), first, `the same again at ${address}`);
  }
  // The drawing for a picture that is not there goes on with the move of the picture.
  await browser.open(`${page}#pink-land`);
  const before = await times('.face');
  await browser.run(`(async () => {
    for (const i of document.querySelectorAll('img.face')) { i.loading = 'eager'; i.src = 'images/not-there.png'; }
    for (let n = 0; n < 200 && document.querySelector('img.face'); n += 1) await new Promise((r) => setTimeout(r, 20));
  })()`);
  assert.equal(await browser.run('document.querySelectorAll("svg.face").length'), before.length);
  assert.deepEqual(await times('.face'), before);
});

test('a star comes back at another place after each twinkle, stays on its button and keeps off the name', async () => {
  for (const [width, font] of [[390, ''], [1200, ''], [1200, 'Verdana, "DejaVu Sans"']]) {
    await browser.size(width);
    await browser.open(page);
    await browser.run(`document.body.style.fontFamily = ${JSON.stringify(font)}`);
    const r = await browser.run(`(async () => {
      const stars = [...document.querySelectorAll('.star')];
      const place = (s) => s.style.left + ' ' + s.style.top;
      const inside = () => stars.every((s) => { const b = s.closest('.version'); const c = getComputedStyle(s);
        return parseFloat(c.left) >= b.clientWidth / 2 && parseFloat(c.left) + parseFloat(c.width) <= b.clientWidth && parseFloat(c.top) >= 0 && parseFloat(c.top) + parseFloat(c.height) <= b.clientHeight; });
      const frame = () => new Promise((r) => requestAnimationFrame(r));
      // The browser reports a twinkle as over only when the star has started and was drawn before.
      await Promise.all(stars.map((s) => s.getAnimations()[0].ready));
      await frame();
      await frame();
      const onName = () => stars.some((s) => { const b = s.closest('.version'); const n = b.querySelector('b'); const c = getComputedStyle(s);
        return parseFloat(c.left) < n.offsetLeft + n.offsetWidth && parseFloat(c.top) < n.offsetTop + n.offsetHeight - 4 && parseFloat(c.top) + parseFloat(c.height) > n.offsetTop + 4; });
      let off = !onName();
      let allIn = inside();
      let moved = 0;
      let seen = 0;
      for (let n = 0; n < 5; n += 1) {
        const before = stars.map(place);
        // Straight to the end of the twinkle.
        for (const s of stars) {
          const [a] = s.getAnimations();
          const { delay, duration } = a.effect.getTiming();
          a.currentTime = delay + duration * (Math.floor((a.currentTime - delay) / duration) + 1) - 1;
        }
        seen = Math.max(seen, ...stars.map((s) => Number(getComputedStyle(s).opacity)));
        for (let i = 0; i < 60 && stars.some((s, k) => place(s) === before[k]); i += 1) await frame();
        moved += stars.filter((s, i) => place(s) !== before[i]).length;
        allIn = allIn && inside();
        off = off && !onName();
      }
      return { many: stars.length, moved, allIn, off, seen: seen < 0.05 };
    })()`);
    assert.deepEqual(r, { many: 21, moved: 105, allIn: true, off: true, seen: true });
  }
});

// How far two colours stand apart, from 1 to 21. Words need 4.5.
const CONTRAST = `
  const numbers = (c) => c.match(/[\\d.]+/g).map(Number);
  const channel = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const light = ([r, g, b]) => [r, g, b].map((v) => channel(v / 255)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const over = (top, below) => { const [r, g, b, a = 1] = top; return [r, g, b].map((v, i) => v * a + below[i] * (1 - a)); };
  const probe = document.body.appendChild(document.createElement('i'));
  const colour = (value) => { probe.style.color = value; return numbers(getComputedStyle(probe).color); };`;

test('words stand out enough from their background in every version, in the light and in the dark look', async () => {
  for (const dark of [false, true]) {
    await browser.dark(dark);
    await browser.open(page);
    const weak = await browser.run(`(() => {
      ${CONTRAST}
      const out = [];
      for (const v of [...TAMA.versions, { id: '', name: 'start' }]) {
        document.body.dataset.version = v.id;
        for (const [words, on] of [['--on', '--shell'], ['--on', '--light'], ['--strong', '--tint'], ['--strong', '--card'], ['--quiet', '--tint'], ['--quiet', '--card'], ['--ink', '--tint'], ['--ink', '--card'], ['--on-strong', '--strong']]) {
          const r = ratio(colour('var(' + words + ')'), colour('var(' + on + ')'));
          if (!(r >= 4.5)) out.push([v.name, words, on, r.toFixed(2)].join(' '));
        }
      }
      return out;
    })()`);
    assert.deepEqual(weak, [], dark ? 'dark' : 'light');
    if (dark) assert.ok(await browser.run(`(() => { ${CONTRAST} return light(colour('var(--card)')) < 0.1 && light(colour('var(--ink)')) > 0.7; })()`), 'the dark look is not dark');
  }
  await browser.dark(false);
});

test('every button has a colour of the toy, and its words can be read, also in the dark look', async () => {
  for (const dark of [false, true]) {
    await browser.dark(dark);
    for (const address of ['chart/all', '', 'special']) {
      await browser.open(page);
      const weak = await browser.run(`(() => {
        ${CONTRAST}
        const out = [];
        for (const v of TAMA.versions) {
          show(${JSON.stringify(address)} === 'special' ? v.id + '/' + v.special.adult.id : v.id + (${JSON.stringify(address)} && '/' + ${JSON.stringify(address)}));
          const buttons = [...document.querySelectorAll('.button, .pick')];
          if (buttons.length < 5) out.push(v.name + ' has few buttons');
          for (const b of buttons) {
            const s = getComputedStyle(b);
            const now = b.matches('[aria-current], [aria-pressed="true"]');
            const ground = numbers(s.backgroundColor);
            // The shine is lightest at the upper edge.
            const shine = s.backgroundImage === 'none' ? [0, 0, 0, 0] : numbers(s.backgroundImage.match(/rgba?\\([^)]*\\)/)[0]);
            const r = Math.min(ratio(numbers(s.color), ground), ratio(numbers(s.color), over(shine, ground)));
            if (!(r >= 4.5)) out.push([v.name, b.innerText.trim(), r.toFixed(2)].join(' '));
            if (light(ground) > 0.85) out.push(v.name + ' ' + b.innerText.trim() + ' is white');
            if (now === (String(ground) === String(colour('var(--cap)')))) out.push(v.name + ' ' + b.innerText.trim() + ' looks like ' + (now ? 'the others' : 'the one in use'));
          }
        }
        return [...new Set(out)];
      })()`);
      assert.deepEqual(weak, [], `${dark ? 'dark' : 'light'} ${address}`);
    }
  }
  await browser.dark(false);
});

test('a drawing is always the same for one name, and no two in a version come close', async () => {
  await browser.open(page);
  const r = await browser.run(`TAMA.versions.map((v) => {
    const names = [...new Set(adultsOf(v).map((a) => a.name))];
    // Colours less than 10 degrees apart count as one.
    const look = (n) => { const d = standIn(n).replace(/data-name="[^"]*"/, ''); return { hue: Number(d.match(/hsl\\((\\d+) 70%/)[1]), shape: d.replace(/hsl\\(\\d+/g, '') }; };
    const looks = names.map(look);
    const apart = (a, b) => a.shape !== b.shape || (Math.abs(a.hue - b.hue) >= 10 && Math.abs(a.hue - b.hue) <= 350);
    return [names.length, looks.filter((a, i) => looks.every((b, j) => i === j || apart(a, b))).length, names.every((n) => standIn(n) === standIn(n))];
  })`);
  for (const [names, drawings, same] of r) {
    assert.equal(drawings, names);
    assert.ok(same);
  }
});

test('the bottom leads to the source and to the coffee page, and loads nothing from them', async () => {
  await browser.open(page);
  const links = await browser.run('[...document.querySelectorAll("#bottom .button")].map((a) => [a.href, a.innerText.trim(), a.getAttribute("aria-label"), a.title])');
  assert.deepEqual(links, [
    ['https://github.com/razingo/paradise-companion', 'Source on GitHub', null, ''],
    ['https://buymeacoffee.com/razingo', '', 'Buy me a coffee', 'Buy me a coffee'],
    // The button for the look leads nowhere.
    [null, 'Look as the device', null, ''],
  ]);
  assert.deepEqual(browser.requests.filter((u) => !/^(file|data|about):/.test(u)), []);
});
