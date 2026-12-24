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

test('the welcome page has the name, a welcome and both ways in', async () => {
  await browser.open(page);
  assert.equal(await browser.run('document.title'), 'Paradise Companion');
  assert.equal(await browser.run('document.querySelector("h1").innerText'), 'Paradise Companion');
  has(await browser.text(), 'Welcome! See which characters you can raise on your Tamagotchi Paradise, and how to get each one.');
  const ways = await browser.run('[...document.querySelectorAll(".door")].map((d) => [d.querySelector("h2").innerText, [...d.querySelectorAll("nav a")].map((a) => a.innerText.trim())])');
  assert.deepEqual(ways, [
    ['Choose your device', ['Pink Land', 'Blue Water', 'Purple Sky', 'Jade Forest', 'Orange Tropics', 'White Glacier', 'Neon Planets', 'My Lab Tamagotchi']],
    ['Check out a field or planet', ['All fields', 'Land Field', 'Water Field', 'Sky Field', 'Forest Field', 'Tropical Field', 'Ice Field', 'Cosmic Planet', 'New Tamagotchi Planet', 'Tamagotchi Planet']],
  ]);
});

test('a click goes from the start to a version, a life and back', async () => {
  await browser.open(page);
  await browser.click('Pink Land');
  has(await browser.text(), '49 characters you can breed');
  await browser.click('Mametchi');
  has(await browser.text(), 'The life of Mametchi');
  await browser.click('Back to Pink Land');
  has(await browser.text(), '49 characters you can breed');
  await browser.click('Home');
  has(await browser.text(), 'Welcome! See which characters you can raise on your Tamagotchi Paradise, and how to get each one.');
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
  // Without storage the browser does it by itself, and is off by a line at some heights.
  const place = await browser.run('scrollY');
  assert.ok(Math.abs(place - 1500) <= 25, String(place));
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
  const order = ['A predator and a prey cannot breed with each other on one device.', 'Land Field', 'Special character, only on Pink Land', 'Water Field', 'Sky Field', 'Cannot breed'].map((t) => text.indexOf(t));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(order.every((i) => i >= 0), String(order));
  has(text, 'start field', 'unlocks at Planet Level 4', 'unlocks at Planet Level 6', 'From Roar Young', 'Chodracotchi',
    '49 characters you can breed. A predator and a prey cannot breed with each other on one device.',
    'You can raise this one, but it cannot breed with other adults.');
  hasNot(text, 'Mermarintchi', 'Yayacorntchi', 'start planet');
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
  has(text, 'start planet', 'unlocks at Galaxy Level 4', 'unlocks at Galaxy Level 6', 'Special character, only on Neon Planets', 'Prey');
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

test('a button of a young form shows it at once, without a way past the others', async () => {
  await browser.size(1200);
  await browser.open(`${page}#purple-sky/yayacorntchi`);
  for (const i of [2, 0, 1]) {
    const r = await browser.run(`(() => {
      document.querySelectorAll('.pick')[${i}].click();
      const card = document.querySelector('.swipe');
      return [card.scrollLeft - card.children[${i}].offsetLeft, document.querySelector('.pick[aria-pressed="true"]').dataset.pick, [...document.querySelectorAll('.step')[2].querySelectorAll('.who')].findIndex((w) => !w.hidden)];
    })()`);
    assert.deepEqual(r, [0, String(i), i]);
  }
});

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
  for (const address of ['#%zz', '#no-such-version', '#field', '#field/no-such-field', '#field/no-such-field/mametchi']) {
    await browser.open(page + address);
    has(await browser.text(), 'Welcome! See which characters you can raise on your Tamagotchi Paradise, and how to get each one.');
  }
  await browser.open(`${page}#pink-land/list/ice-field`);
  has(await browser.text(), 'This field is not on Pink Land.', 'Back to Pink Land');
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

test('the welcome page shows another field each time, and three of its characters before it', async () => {
  await browser.size(1200);
  const seen = [];
  for (let i = 0; i < 14; i += 1) {
    await browser.open(page);
    seen.push(await browser.run(`(() => {
      const place = document.querySelector('.behind .scene').dataset.place;
      const names = [...document.querySelectorAll('.crowd .face')].map((f) => f.dataset.name);
      const there = lands.find((l) => l.f.name === place);
      return { place, names, live: names.every((n) => adultsIn(there.v, there.f).some((a) => a.name === n)), apart: new Set(names).size };
    })()`));
  }
  assert.ok(seen.every((s) => s.live && s.apart === 3), JSON.stringify(seen));
  assert.ok(new Set(seen.map((s) => s.place)).size >= 3, 'the field stays the same');
  assert.ok(new Set(seen.map((s) => s.names.join())).size >= 10, 'the characters stay the same');
  // Home from another page too.
  await browser.open(`${page}#pink-land`);
  await browser.click('Home');
  assert.equal(await browser.run('document.querySelectorAll(".crowd .face").length'), 3);
});

test('no name breaks in the headline of a life, nor on its cards, also on a narrow phone', async () => {
  await browser.send('Emulation.setScrollbarsHidden', { hidden: true });
  try {
    for (const width of [320, 340, 359, 360, 390, 700, 719, 820, 1100, 1120, 1200]) {
      await browser.size(width);
      await browser.open(`${page}#pink-land/mametchi`);
      const broken = await browser.run(`(() => {
        const names = [...new Set(TAMA.versions.flatMap((v) => v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((a) => a.name)))))];
        const lines = (e, word) => { const t = e.firstChild; const at = t.data.lastIndexOf(word); const r = document.createRange(); r.setStart(t, at); r.setEnd(t, at + word.length); return new Set([...r.getClientRects()].map((q) => Math.round(q.top))).size; };
        const out = [];
        for (const e of [document.querySelector('.top h1'), document.querySelector('#part-3 .name')]) {
          for (const name of names) {
            e.textContent = (e.matches('h1') ? 'The life of ' : '') + name;
            for (const word of name.split(/[ -]/)) if (lines(e, word) > 1) out.push(e.tagName + ' ' + name);
          }
        }
        return [names.length, out];
      })()`);
      assert.ok(broken[0] > 100);
      assert.deepEqual(broken[1], [], String(width));
    }
  } finally { await browser.send('Emulation.setScrollbarsHidden', { hidden: false }); }
  // Only the headline of a life gives up its letters for that.
  await browser.size(320);
  for (const [address, letters] of [['#pink-land/mametchi', 'Cubic 11'], ['#field/land-field/chart', 'Start Cut'], ['#pink-land/chart', 'Start Cut'], ['#pink-land/nobody', 'Start Cut']]) {
    await browser.open(page + address);
    assert.ok((await browser.run('getComputedStyle(document.querySelector(".top h1")).fontFamily')).startsWith(`"${letters}"`), address);
  }
  // On a computer the bar for scrolling takes some of the room.
  for (const width of [700, 720, 739, 740]) {
    await browser.size(width);
    await browser.open(`${page}#my-lab`);
    const [lines, words] = await browser.run(`(() => { const h = document.querySelector('.top h1'); const r = document.createRange(); r.selectNodeContents(h); return [new Set([...r.getClientRects()].map((q) => Math.round(q.top))).size, h.innerText.split(' ').length]; })()`);
    assert.ok(lines < words, `${lines} lines at ${width}`);
  }
  await browser.size(1200);
});

test('headlines have the letters of the toy, and everything else another font, also opened from the folder', async () => {
  await browser.open(`${page}#pink-land`);
  const used = await browser.run(`document.fonts.ready.then(() => {
    const font = (s) => getComputedStyle(document.querySelector(s)).fontFamily.split(',')[0].replaceAll('"', '');
    return { head: ['h1', 'h2', 'h3'].map(font), text: ['body', '.button', '.tag', '.card b', '.card p', '.needs b'].map(font), loaded: [...document.fonts].every((f) => f.status === 'loaded') };
  })`);
  assert.deepEqual(used, { head: Array(3).fill('Start Cut'), text: Array(6).fill('Cubic 11'), loaded: true });
  await browser.open(page);
  assert.deepEqual(await browser.run(`['h1', '.door h2', '.version b', '.land b', '.switch .button'].map((s) => getComputedStyle(document.querySelector(s)).fontFamily.split(',')[0].replaceAll('"', ''))`), ['Start Cut', 'Start Cut', 'Cubic 11', 'Cubic 11', 'Cubic 11']);
});

test('the pictures of the characters and the fields have dots enough, so that nothing has to be drawn in steps', { skip: pictures }, async () => {
  await browser.open(`${page}#pink-land`);
  const r = await browser.run(`(async () => {
    const names = new Set();
    JSON.stringify(TAMA.versions, (key, v) => { if (v?.needs && v.picture) names.add(v.picture); return v; });
    const side = async (n) => { const i = new Image(); i.src = 'images/' + n; await i.decode(); return Math.max(i.naturalWidth, i.naturalHeight); };
    const sizes = await Promise.all([...names].map(side));
    const fields = await Promise.all(lands.map((l) => side(scenePicture(l.f.name))));
    return { many: names.size, smallest: Math.min(...sizes), fields: [fields.length, Math.min(...fields)], field: getComputedStyle(document.querySelector('.field .scene')).imageRendering, late: [...document.querySelectorAll('img.scene')].every((i) => i.loading === 'lazy') };
  })()`);
  // A field that drifts with "pixelated" jumps from dot to dot. Its sharp dots are in the file.
  assert.deepEqual(r, { many: 176, smallest: 192, fields: [9, 1536], field: 'auto', late: true });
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
    for (const f of ['index.html', 'style.css', 'app.js', 'chart.js', 'drawings.js', 'sky.js', 'events.js', 'save.js', 'lab.js', 'settings.js', 'steps.js', 'plan.js', 'grow.js', 'breed.js', 'sim.js']) cpSync(join(root, f), join(copy, f));
    const data = readFileSync(join(root, 'data.js'), 'utf8');
    writeFileSync(join(copy, 'data.js'), `${data}
      const a = TAMA.versions[0].fields[0].groups[0].adults[0];
      a.needs = { hunger: null, happiness: null, sickness: null }; a.get = []; a.picture = null;`);
    const url = pathToFileURL(join(copy, 'index.html')).href;
    await browser.open(`${url}#pink-land/meowtchi`);
    const adult = await browser.run('document.querySelectorAll(".step")[3].innerText');
    assert.equal(adult.match(/not on the wiki/g)?.length, 4);
    assert.equal(await browser.run('document.querySelectorAll(".step")[3].querySelectorAll("svg.face").length'), 1);
    await browser.open(`${url}#pink-land`);
    has(await browser.run('document.querySelector(\'a[href="#pink-land/meowtchi"]\').innerText'), 'Hunger');
    assert.equal(await browser.run('document.querySelector(\'a[href="#pink-land/meowtchi"] .needs\').innerText.match(/not on the wiki/g).length'), 3);
    // The copy has no images folder, so every picture that data.js names is missing here.
    await browser.open(`${url}#pink-land/mametchi`);
    await browser.run('new Promise((r) => setTimeout(r, 300))');
    assert.equal(await browser.run('document.querySelectorAll(".step svg.face").length'), 4);
    await browser.open(url);
    await browser.run('new Promise((r) => setTimeout(r, 300))');
    assert.equal(await browser.run('document.querySelectorAll(".version svg.scene").length'), 8);
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
});

test('each field shows its own scene and the kid that grows up there', async () => {
  await browser.open(`${page}#jade-forest`);
  const fields = await browser.run(`[...document.querySelectorAll('.field')].map((f) => [f.querySelector('.scene').dataset.place, f.querySelector('.face').dataset.name, f.querySelector('h2').innerText])`);
  assert.deepEqual(fields.map((f) => f.slice(0, 2)), [['Forest Field', 'Forest Kid'], ['Land Field', 'Land Kid'], ['Water Field', 'Water Kid']]);
  has(fields[0][2], 'Forest Field', 'start field');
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

test('every step of a life has its stage as a headline, without a number', async () => {
  await browser.open(`${page}#pink-land/mametchi`);
  assert.deepEqual(await browser.run('[...document.querySelectorAll(".step h2")].map((h) => h.innerText)'), ['Baby', 'Kid', 'Young', 'Adult']);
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
