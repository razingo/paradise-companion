// What the growth chart shows and how it behaves, in a hidden browser.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;
const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';
const FILES = ['index.html', 'style.css', 'app.js', 'chart.js', 'drawings.js', 'events.js', 'save.js', 'lab.js', 'privacy.js', 'settings.js'];

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

const PLACES = {
  'pink-land': ['land-field', 'water-field', 'sky-field'],
  'blue-water': ['water-field', 'sky-field', 'land-field'],
  'purple-sky': ['sky-field', 'land-field', 'water-field'],
  'jade-forest': ['forest-field', 'land-field', 'water-field'],
  'orange-tropics': ['tropical-field', 'ice-field', 'forest-field'],
  'white-glacier': ['ice-field', 'tropical-field', 'forest-field'],
  'neon-planets': ['cosmic-planet', 'new-tamagotchi-planet', 'tamagotchi-planet'],
};
const CHARTS = Object.entries(PLACES).flatMap(([v, places]) => places.map((p) => `${v}/chart/${p}`));
const ALL = Object.keys(PLACES).map((v) => `${v}/chart/all`);
// The words of a part, with one blank between them.
const words = (selector) => browser.run(`[...document.querySelectorAll(${JSON.stringify(selector)})].map((e) => e.innerText.replace(/\\s+/g, ' ').trim())`);
const names = (selector) => browser.run(`[...document.querySelectorAll(${JSON.stringify(selector)})].map((e) => e.textContent)`);

// A tab without memory, as somebody has who opens a link.
const forget = () => browser.onEveryPage('try { sessionStorage.clear(); } catch { /* a blank page has none */ }');
const here = () => browser.run('location.hash');
const focused = () => browser.run('document.activeElement.getAttribute("href") ?? document.activeElement.tagName');

// What has to stand at one height in charts next to each other.
const levels = () => browser.run(`(() => {
  const top = (e) => Math.round(e.getBoundingClientRect().top);
  return [...document.querySelectorAll('.plant')].map((p) => [...p.querySelectorAll('h2, .chart, .early, .young, .head, .group .adult, .foods, .foods h3, .meals')].map(top).concat([...p.querySelectorAll('.meals')].map((m) => Math.round(m.offsetHeight))).join());
})()`);

test('the chart of the Land Field on Pink Land, read by hand from the wiki', async () => {
  await browser.size(1200);
  await browser.open(`${page}#pink-land/chart/land-field`);
  assert.deepEqual(await words('h1, h2'), ['Pink Land', 'Land Field start field']);
  assert.deepEqual(await words('.early .baby, .early .kid, .early .aside'), ['Bbmarutchi 4 hours as a baby with fewer than 4 of each field icon, or a kid that keeps switching fields. Cannot breed', 'Babymarutchi', 'Land Kid']);
  assert.deepEqual(await words('.early .takes'), ['4 one for every 15 minutes in the Land Field']);
  assert.deepEqual(await words('.head'), ['0 5+ 5+', '0-1 at 0: not both 5+', '2-5', '6+']);
  assert.deepEqual(await words('.diet .type'), ['most Meat', 'most Carrot', 'most Worm', 'No clear type']);
  assert.deepEqual(await names('.young .name'), ['Roar Young', 'Toddle Young', 'Lick Young', 'Sprout Young']);
  assert.deepEqual(await names('.group .adult .name'), [
    'Meowtchi', 'Pochitchi', 'Gumax', 'Ratchi', 'Mametchi', 'Mimitchi', 'Molmotchi', 'Sheeptchi',
    'Leopatchi', 'Sebiretchi', 'Elizardotchi', 'Heavytchi', 'Furawatchi', 'Potsunentchi', 'Tustustchi', 'Shigemi-san',
  ]);
  assert.deepEqual(await words('.special .how'), ['2 Connect with two different versions while it is Roar, Toddle or Lick Young']);
  assert.deepEqual(await names('.special .adult .name'), ['Chodracotchi']);
  assert.deepEqual(await words('.diet:nth-child(1) li').then((l) => l.slice(0, 3)), ['Small Meat +1', 'Big Meat +2', 'Steak +4']);
  assert.deepEqual((await words('.diet li')).slice(-2), ['Pellets 0', 'or equal amounts of different types']);
  assert.deepEqual(await words('.key h3, .key li'), [
    'What the icons mean', 'One for every 15 minutes the baby spends in the Land Field',
    'A type of food. 5 points make one icon. Only the newest 4 icons stay, and the type with the most of them counts',
    'Hunger filled to the top. 5+ means 5 times or more', 'Happiness filled to the top. 5+ means 5 times or more',
    'A care mistake: a call not answered within 15 minutes, counted from the kid stage on', 'Connect with another version',
    'Prey. Cannot breed with a predator on one device', 'Predator. Cannot breed with a prey on one device', 'You have raised it',
  ]);
});

test('the list of foods says for each one how to get it', async () => {
  await browser.open(`${page}#pink-land/chart/land-field`);
  assert.deepEqual(await words('.lists'), [[
    'most Meat Small Meat +1 Egg Hunt in the Land Field, at the volcano Big Meat +2 Egg Hunt in the Land Field, at the volcano',
    'Steak +4 Cook 3 Small Meat, from Planet Level 5 Lab Shop, 600G, from Planet Level 6',
    'most Carrot Carrots +1 Egg Hunt in the Land Field, at the spring Apples +2 Egg Hunt in the Land Field, at the spring',
    'Shredded Carrots +4 Cook 3 Carrots, from Planet Level 5 Lab Shop, 400G, from Planet Level 6',
    'Apple Pie +4 Cook 3 Apples, from Planet Level 5 Lab Shop, 800G, from Planet Level 6',
    'Meerkat Hot Dog +4 Only from a Lab Tama: Savanna Land, opened in Summer 2025, 300G',
    'most Worm Meal Worms +1 Egg Hunt in the Land Field, at the volcano or spring Meal Bugs +2 Egg Hunt in the Land Field, at the volcano or spring',
    'Bug Cookies +4 Cook 3 Meal Worms, from Planet Level 5 Lab Shop, 500G, from Planet Level 6',
    'No clear type Pellets 0 You always have them, from the kid stage on or equal amounts of different types',
  ].join(' ')]);
  assert.deepEqual(await words('.foods h3'), ['Foods, their points and how to get them']);
});

test('Neon Planets speaks of planets and of the Galaxy Level, and has Cereal on one of them', async () => {
  await browser.open(`${page}#neon-planets/chart/tamagotchi-planet`);
  assert.deepEqual(await words('h2'), ['Tamagotchi Planet unlocks at Galaxy Level 6']);
  assert.deepEqual(await words('.early .takes'), ['4 one for every 15 minutes on Tamagotchi Planet']);
  assert.equal(await browser.run('document.querySelectorAll(".aside, .special").length'), 0);
  const list = (await words('.lists'))[0];
  for (const part of ['Strawberry +1 Egg Hunt on Tamagotchi Planet, at the volcano, from Galaxy Level 6',
    'Spaghetti +4 Cook 3 Tomato, from Galaxy Level 3 Lab Shop, 700G, from Galaxy Level 3',
    'Cereal 0 You always have it, from the kid stage on']) assert.ok(list.includes(part), part);
  assert.ok(!/Pellets|Planet Level/.test(await browser.text()));
  await browser.open(`${page}#neon-planets/chart/cosmic-planet`);
  assert.deepEqual(await words('h2'), ['Cosmic Planet start planet']);
  assert.deepEqual(await words('.special .how'), ['2 Connect with two different versions while it is Piko, Slithr or Orbit Young']);
  assert.ok((await browser.text()).includes('Pellets'));
});

// The points and ways once more from the wiki text, without the program that reads it for the app.
test('every food on every chart has the points and the way the item list says', async () => {
  const items = readFileSync(join(root, 'source/item-list.txt'), 'utf8');
  const same = (name) => name.toLowerCase().replace('northen', 'northern').replace(/[^a-z]/g, '').replace(/ies?/g, 'y').replace(/s/g, '');
  const blocks = items.slice(0, items.indexOf('== Tamagotchi Lab Researcher Exclusive')).split('\n|-').filter((b) => /points? to [A-Z].* cell/.test(b));
  const seen = new Set();
  for (const address of CHARTS) {
    await browser.open(`${page}#${address}`);
    const rows = await browser.run(`[...document.querySelectorAll('.meals')].flatMap((m) => [...m.querySelectorAll('li .points')].map((p) => {
      const li = p.closest('li');
      return { type: m.querySelector('.type b').innerText, name: li.querySelector('strong').innerText, points: p.innerText, way: li.querySelector('strong').innerText + ' ' + li.querySelector('div').innerText.replace(/\\s+/g, ' ') };
    }))`);
    const short = await browser.run(`[...document.querySelectorAll('.diet li .points')].map((p) => p.closest('li').querySelector('.name').innerText + ' ' + p.innerText)`);
    assert.deepEqual(short, rows.map((r) => `${r.name} ${r.points}`), address);
    const planet = address.endsWith('planet');
    for (const r of rows.filter((x) => x.type !== 'No clear type')) {
      const cell = r.type === 'Syrup' ? 'Honey' : r.type;
      const [block, ...more] = blocks.filter((b) => same(b.trim().split('\n')[0]) === same(r.name) && b.replace(/ +/g, ' ').includes(`${r.points} point${r.points === '+1' ? '' : 's'} to ${cell} cell`));
      assert.ok(block && !more.length, `${address}, ${r.name}`);
      const level = planet ? 'Galaxy Level' : 'Planet Level';
      const [, where, at] = block.match(/Egg Hunt (?:in|on) the (.+?) \((.+?)\)/) ?? [];
      const [, cook] = block.match(/cook with (.+) x3/) ?? [];
      const [, area, season] = block.match(/\|(.+) - (.+ \d{4})/) ?? [];
      const [price] = block.match(/\d+G/) ?? [];
      const levels = block.match(/Level \d+/g)?.map((l) => l.slice(6));
      if (where) assert.equal(r.way, `${r.name} Egg Hunt ${planet ? 'on' : 'in the'} ${where}, at the ${at.toLowerCase().replace('&', 'or')}${levels[0] === '1' ? '' : `, from ${level} ${levels[0]}`}`);
      else if (cook) {
        const [, from] = r.way.match(/Cook 3 (.+?), from/);
        assert.equal(same(from), same(cook), r.name);
        assert.equal(r.way, `${r.name} Cook 3 ${from}, from ${level} ${levels[0]} Lab Shop, ${price}, from ${level} ${levels[1]}`);
      } else assert.equal(r.way, `${r.name} Only from a Lab Tama: ${area}, opened in ${season}, ${price}`);
      seen.add(block);
    }
  }
  assert.equal(seen.size, 95);
});

test('each of the 21 charts has its kid, four young forms and sixteen adults, in the places of the list', async () => {
  for (const address of CHARTS) {
    await browser.open(`${page}#${address}`);
    const r = await browser.run(`(() => {
      const [v, , place] = ${JSON.stringify(address)}.split('/');
      const version = TAMA.versions.find((x) => x.id === v);
      const field = version.fields.find((f) => f.name.toLowerCase().replaceAll(' ', '-') === place);
      const text = (e) => e.querySelector('.name').textContent;
      return {
        want: [field.kid.name, ...field.groups.flatMap((g) => [g.young.name, ...g.adults.map((a) => a.name + ' #' + v + '/' + a.id)])],
        got: [text(document.querySelector('.kid')), ...[...document.querySelectorAll('.group')].flatMap((g) => [text(g.querySelector('.young')), ...[...g.querySelectorAll('.adult')].map((a) => text(a) + ' ' + a.getAttribute('href'))])],
        youngs: document.querySelectorAll('.young').length, adults: document.querySelectorAll('.group .adult').length,
        specials: [...document.querySelectorAll('.special .adult .name')].map((e) => e.textContent), special: field === version.fields[0] ? [version.special.adult.name] : [],
        aside: document.querySelectorAll('.aside').length, has: version.cannotBreed ? 1 : 0,
        own: document.querySelectorAll('.own').length, odd: /undefined|null|not on the wiki|NaN/.test(document.body.innerText),
        faces: [...document.querySelectorAll('.early .face, .group .face')].map((f) => f.dataset.name),
      };
    })()`);
    assert.deepEqual(r.got, r.want, address);
    assert.deepEqual([r.youngs, r.adults, r.aside, r.own, r.odd], [4, 16, r.has, 0, false], address);
    assert.deepEqual(r.specials, r.special, address);
    assert.equal(new Set(r.faces).size, r.faces.length, address);
  }
  assert.deepEqual(browser.errors.filter((e) => !pictures || !/ERR_FILE_NOT_FOUND/.test(e)), []);
});

test('the four conditions stand over the adults they belong to, on a big screen and on a phone', async () => {
  for (const [width, side] of [[1200, true], [1000, true], [999, false], [390, false]]) {
    await browser.size(width);
    await browser.open(`${page}#jade-forest/chart/forest-field`);
    const r = await browser.run(`(() => {
      const box = (e) => e.getBoundingClientRect();
      const heads = [...document.querySelectorAll('.head')].map(box);
      return [...document.querySelectorAll('.group')].map((g) => ({ young: box(g.querySelector('.young')), adults: [...g.querySelectorAll('.adult')].map(box) })).map(({ young, adults }) => ({
        beside: adults.every((a, i) => Math.abs((a.left + a.right) - (heads[i].left + heads[i].right)) < 12 && a.top > heads[i].bottom && Math.abs((a.top + a.bottom) - (young.top + young.bottom)) < 30 && a.left > young.right),
        below: adults.every((a, i) => a.top >= heads[i].bottom - 1 && (i === 3 || a.bottom <= heads[i + 1].top + 1) && Math.abs((a.left + a.right) - (young.left + young.right)) < 4 && a.top > young.bottom),
      }));
    })()`);
    assert.deepEqual(r, Array(4).fill({ beside: side, below: !side }), `${width}`);
  }
  await browser.size(1200);
});

test('a version has a list and a growth chart, and both have the same buttons for its fields', async () => {
  const remembers = await forget();
  await browser.open(`${page}#jade-forest`);
  await remembers();
  assert.equal(await browser.run('document.querySelectorAll(".to-chart").length'), 0);
  const state = async () => [await here(), await words('.top .tab'), await words('.top [aria-current=page]'), await words('.views [aria-current=page]'), await words('h1'), (await words('h2')).map((w) => w.replace(/ (start|unlocks) .*/, ''))];
  const fields = ['Forest Field', 'Land Field', 'Water Field'];
  const tabs = ['Forest', 'Land', 'Water', 'All'];
  assert.deepEqual(await state(), ['#jade-forest', tabs, ['All'], ['List'], ['Jade Forest'], [...fields, 'Cannot breed']]);
  assert.deepEqual(await words('.views a'), ['List', 'Growth chart']);
  // A field of the list, with its own number.
  await browser.run('scrollTo(0, 500)');
  await browser.click('Land');
  assert.deepEqual(await state(), ['#jade-forest/list/land-field', tabs, ['Land'], ['List'], ['Jade Forest'], ['Land Field']]);
  assert.deepEqual([await focused(), await browser.run('scrollY'), await browser.run('document.querySelectorAll(".card").length')], ['#jade-forest/list/land-field', 0, 16]);
  assert.deepEqual(await words('.count'), ['16 characters you can breed in the Land Field. A predator and a prey cannot breed with each other on one device.']);
  // The other view keeps the field.
  await browser.click('Growth chart');
  assert.deepEqual(await state(), ['#jade-forest/chart/land-field', tabs, ['Land'], ['Growth chart'], ['Jade Forest'], ['Land Field']]);
  assert.equal(await browser.run('document.activeElement.innerText.trim()'), 'Growth chart');
  await browser.click('Water');
  assert.deepEqual([await here(), await focused()], ['#jade-forest/chart/water-field', '#jade-forest/chart/water-field']);
  await browser.click('List');
  assert.deepEqual(await state(), ['#jade-forest/list/water-field', tabs, ['Water'], ['List'], ['Jade Forest'], ['Water Field']]);
  await browser.click('All');
  assert.equal(await here(), '#jade-forest');
  await browser.click('Growth chart');
  assert.deepEqual(await state(), ['#jade-forest/chart/all', tabs, ['All'], ['Growth chart'], ['Jade Forest'], fields]);
  // The special character counts with the field it comes from.
  await browser.open(`${page}#neon-planets/list/cosmic-planet`);
  assert.deepEqual(await words('.count'), ['17 characters you can breed on Cosmic Planet. A predator and a prey cannot breed with each other on one device.']);
  // Addresses without a field.
  for (const address of ['#jade-forest/list', '#jade-forest/list/', '#jade-forest/list/all']) {
    await browser.open(page + address);
    assert.deepEqual((await words('h2')).length, 4, address);
  }
});

test('a life still leads back to the chart after Home and the button Back of the browser', async () => {
  await browser.size(1200, 700);
  for (const from of ['#pink-land/chart/sky-field', '#pink-land/list/sky-field', '#field/sky-field/chart']) {
    await browser.open(page + from);
    await browser.click('Peacotchi');
    await browser.click('Home');
    await browser.run('new Promise((r) => { addEventListener("hashchange", () => setTimeout(r, 50), { once: true }); history.back(); })');
    assert.equal(await browser.run('document.querySelector(".back").getAttribute("href")'), from);
  }
  await browser.size(1200);
});

test('a life opened from one field of the list leads back to it, at the same place', async () => {
  await browser.size(1200, 700);
  await browser.open(`${page}#pink-land/list/sky-field`);
  await browser.run('scrollTo(0, 400)');
  await browser.click('Peacotchi');
  assert.deepEqual(await words('.back'), ['Back to Pink Land']);
  await browser.click('Back to Pink Land');
  assert.deepEqual([await here(), await browser.run('scrollY'), await focused()], ['#pink-land/list/sky-field', 400, '#pink-land/peacotchi']);
  await browser.size(1200);
});

test('a life leads back to the chart it was opened from, at the same place, also after loading it again', async () => {
  for (const [width, chart] of [[1200, '#pink-land/chart/sky-field'], [390, '#pink-land/chart/sky-field'], [1200, '#pink-land/chart/all']]) {
    await browser.size(width);
    await browser.open(page + chart);
    await browser.run('scrollTo(0, 400)');
    await browser.click('Peacotchi');
    assert.deepEqual([await focused(), await browser.run('scrollY')], ['H1', 0]);
    assert.deepEqual(await words('.back'), ['Back to the chart']);
    await browser.reload();
    assert.deepEqual(await words('.back'), ['Back to the chart']);
    await browser.click('Back to the chart');
    assert.deepEqual([await here(), await browser.run('scrollY'), await focused()], [chart, 400, '#pink-land/peacotchi'], `${width} ${chart}`);
  }
  // From the list it leads to the list again, also after the chart was used, and so it does for somebody who got a link.
  await browser.click('List');
  await browser.click('Peacotchi');
  assert.deepEqual(await words('.back'), ['Back to Pink Land']);
  await browser.open(`${page}#pink-land/chart/sky-field`);
  await browser.click('Peacotchi');
  const remembers = await forget();
  await browser.reload();
  await remembers();
  assert.deepEqual(await words('.back'), ['Back to Pink Land']);
  await browser.size(1200);
});

test('on a computer All shows the three charts next to each other, all rows at one height, the foods below and one key', async () => {
  for (const width of [1200, 1000]) {
    await browser.size(width);
    for (const version of ['pink-land', 'orange-tropics', 'neon-planets']) {
      await browser.open(`${page}#${version}/chart/all`);
      const r = await browser.run(`(() => {
        const boxes = [...document.querySelectorAll('.plant')].map((p) => p.getBoundingClientRect());
        return { beside: boxes.every((b, i) => i === 0 || b.left >= boxes[i - 1].right), whole: boxes[0].left >= 0 && boxes[2].right <= document.documentElement.clientWidth, same: new Set(boxes.map((b) => Math.round(b.width))).size,
          foods: [...document.querySelectorAll('.plant')].every((p) => p.querySelector('.foods').getBoundingClientRect().top >= p.querySelector('.chart').getBoundingClientRect().bottom),
          keys: [...document.querySelectorAll('.key')].filter((k) => k.offsetHeight).length, current: document.querySelector('.top [aria-current]').innerText, stop: document.querySelector('.charts').hasAttribute('tabindex') };
      })()`);
      assert.deepEqual(r, { beside: true, whole: true, same: 1, foods: true, keys: 1, current: 'All', stop: false }, `${width} ${version}`);
      assert.equal(new Set(await levels()).size, 1, `${width} ${version}: rows at different heights`);
      // One headline for the foods of all three, in one line.
      assert.deepEqual(await browser.run('[...document.querySelectorAll(".foods h3")].filter((h) => getComputedStyle(h).visibility === "visible").map((h) => [h.innerText, h.offsetHeight < 40])'), [['Foods, their points and how to get them', true]], `${width} ${version}`);
    }
  }
  await browser.open(`${page}#pink-land/chart/all`);
  assert.deepEqual(await words('h2'), ['Land Field', 'Water Field', 'Sky Field']);
  assert.deepEqual((await words('.together li')).slice(0, 4).map((w) => w.split('. Only')[0]), [
    'One for every 15 minutes the baby spends in the Land Field', 'One for every 15 minutes the baby spends in the Water Field',
    'One for every 15 minutes the baby spends in the Sky Field', 'A type of food. 5 points make one icon']);
  await browser.size(1200);
});

test('the bottom of the page is as wide as what stands above it', async () => {
  await browser.size(1920);
  for (const address of ['#pink-land/chart/all', '#pink-land/chart/land-field', '#pink-land']) {
    await browser.open(page + address);
    const r = await browser.run(`['main', 'footer'].map((n) => Math.round(document.querySelector(n).getBoundingClientRect().left))`);
    assert.equal(r[0], r[1], address);
  }
});

test('the chart opens on iPhones of some years ago too', async () => {
  // Safari has Array.at and String.at since iOS 15.4.
  const back = await browser.onEveryPage('delete Array.prototype.at; delete String.prototype.at;');
  browser.errors.length = 0;
  for (const address of ['', 'field/land-field', 'field/land-field/gumax', 'field/land-field/chart', 'pink-land/list/sky-field', 'pink-land/chart/land-field', 'neon-planets/chart/all', 'pink-land', 'pink-land/mametchi']) {
    await browser.open(`${page}#${address}`);
    assert.ok((await browser.run('document.querySelector("h1")?.innerText ?? ""')).length > 5, address);
  }
  await back();
  assert.deepEqual(browser.errors.filter((e) => !pictures || !/ERR_FILE_NOT_FOUND/.test(e)), []);
  // A rule with a selector that the browser does not know counts for none of its selectors. Safari knows this one since 15.4.
  const mixed = [...readFileSync(join(root, 'style.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim().split(',')).filter((s) => s.some((x) => x.includes(':focus-visible')) && s.some((x) => !x.includes(':focus-visible')));
  assert.deepEqual(mixed, []);
  // Safari knows this one since 14.1.
  assert.ok(!/[;{\s]inset:/.test(readFileSync(join(root, 'style.css'), 'utf8')));
  // These came to Safari in 15.4 too.
  assert.ok(!/:has\(|overflow-wrap: anywhere/.test(readFileSync(join(root, 'style.css'), 'utf8')));
});

test('food cards that stand next to each other are equally high, on a chart and on the page of a life', async () => {
  for (const width of [1200, 820]) {
    await browser.size(width);
    for (const address of ['pink-land/chart/land-field', 'neon-planets/chart/cosmic-planet', 'purple-sky/yayacorntchi']) {
      await browser.open(`${page}#${address}`);
      const rows = await browser.run(`(() => { const rows = {}; for (const m of document.querySelectorAll('.meals')) { const r = m.getBoundingClientRect(); (rows[Math.round(r.top)] ??= []).push(Math.round(r.height)); } return Object.values(rows); })()`);
      assert.ok(rows.some((r) => r.length > 1) && rows.every((r) => new Set(r).size === 1), `${width} ${address}: ${JSON.stringify(rows)}`);
    }
  }
  await browser.size(1200);
});

test('the foods of a card share its whole height, so that nothing stays empty at the bottom', async () => {
  await browser.size(1200);
  for (const address of ['pink-land/chart/all', 'pink-land/chart/land-field', 'purple-sky/yayacorntchi']) {
    await browser.open(`${page}#${address}`);
    const r = await browser.run(`[...document.querySelectorAll('.meals')].map((m) => {
      const rows = [...m.querySelectorAll('li')];
      const box = (e) => e.getBoundingClientRect();
      const inner = (li) => { const parts = [...li.children].map(box); return Math.max(...parts.map((p) => p.bottom)) - Math.min(...parts.map((p) => p.top)); };
      const spare = rows.map((li) => Math.round(box(li).height - inner(li)));
      return { empty: Math.round(box(m).bottom - parseFloat(getComputedStyle(m).paddingBottom) - box(rows[rows.length - 1]).bottom), uneven: Math.max(...spare.slice(0, -1)) - Math.min(...spare.slice(0, -1)) };
    })`);
    assert.ok(r.every((m) => m.empty <= 1), `${address}: ${JSON.stringify(r)}`);
    assert.ok(r.every((m) => m.uneven <= 2), `${address}: ${JSON.stringify(r)}`);
  }
});

test('the address of a chart works without a field, and one that is wrong leads somewhere', async () => {
  await browser.open(`${page}#white-glacier/chart`);
  assert.deepEqual(await words('h2'), ['Ice Field start field']);
  assert.deepEqual(await words('.top [aria-current]'), ['Ice']);
  await browser.open(`${page}#white-glacier/chart/`);
  assert.deepEqual(await words('h2'), ['Ice Field start field']);
  await browser.open(`${page}#pink-land/chart/ice-field`);
  assert.deepEqual(await words('h1, .button.back'), ['Back to Pink Land', 'This field is not on Pink Land.']);
  await browser.open(`${page}#no-such-version/chart/all`);
  assert.deepEqual(await words('h1'), ['Paradise Companion']);
});

test('a screen reader hears words in place of the icons', async () => {
  await browser.size(390);
  await browser.open(`${page}#pink-land/chart/land-field`);
  const labels = (selector) => browser.run(`[...document.querySelectorAll(${JSON.stringify(selector)})].map((e) => e.getAttribute('aria-label'))`);
  assert.deepEqual(await labels('.takes [role=img]'), ['4 leaf icons']);
  assert.deepEqual(await labels('.short'), ['most Meat', 'most Carrot', 'most Worm', 'no clear type']);
  assert.deepEqual(await browser.run('[...document.querySelectorAll(".meals li")].slice(0, 1).map((l) => [l.querySelector("strong").innerText, l.querySelector(".points").getAttribute("aria-label")])'), [['Small Meat', 'plus 1']]);
  assert.equal((await labels('.meals .points')).at(-1), '0 points');
  assert.deepEqual((await names('.group .adult')).slice(0, 4).map((n) => n.trim()), [
    'Meowtchi, 0 care mistakes, Fill Hunger and Happy meters 5+ times each',
    'Pochitchi, 0-1 care mistakes, If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each',
    'Gumax, 2-5 care mistakes', 'Ratchi, 6+ care mistakes']);
  // The signs on the pictures, in the order of the chart, and the two in the list of icons.
  assert.deepEqual(await labels('.adult .mark'), ['Predator', 'Prey', 'Predator', 'Prey']);
  assert.equal(await browser.run('document.querySelectorAll(".key .mark").length'), 2);
  // Everything else that is only a picture is skipped, and the heads with it.
  assert.equal(await browser.run('[...document.querySelectorAll("main img")].filter((i) => i.alt !== "").length'), 0);
  assert.equal(await browser.run('[...document.querySelectorAll("main svg")].filter((s) => s.getAttribute("aria-hidden") !== "true").length'), 0);
  assert.equal(await browser.run('[...document.querySelectorAll(".head")].filter((h) => h.getAttribute("aria-hidden") === "true").length'), 4);
  await browser.open(`${page}#neon-planets/chart/cosmic-planet`);
  assert.deepEqual(await labels('.takes [role=img]'), ['4 Cosmic Planet icons']);
  await browser.size(1200);
});

test('every chart fits from 320 wide up, also in a wide font, and every name stays in its column', async () => {
  await browser.open(`${page}#pink-land/chart/all`);
  for (const [width, height] of [[320, 568], [360, 740], [390, 844], [700, 900], [844, 390], [999, 800], [1000, 800], [1024, 768], [1200, 900]]) {
    await browser.size(width, height);
    const bad = await browser.run(`(async () => {
      const bad = [];
      for (const font of ['', 'Verdana, "DejaVu Sans"']) {
        { const s = new CSSStyleSheet(); s.replaceSync(font ? '* { font-family: ' + font + ' !important; }' : ''); document.adoptedStyleSheets = [s]; }
        for (const address of ${JSON.stringify([...CHARTS, ...ALL])}) {
          show(address);
          const say = (what) => bad.push([address, font, what].join(' '));
          if (document.documentElement.scrollWidth > innerWidth) say('is too wide');
          const bar = document.querySelector('.top');
          if (${height} < 600 && bar.offsetHeight > innerHeight * 0.29) say('has a bar of ' + bar.offsetHeight);
          const rows = [...bar.children].map((e) => { const r = e.getBoundingClientRect(); return (r.top + r.bottom) / 2; });
          if (innerWidth >= 700 && Math.max(...rows) - Math.min(...rows) > 2) say('has more than one row in the bar');
          for (const b of bar.querySelectorAll('.button')) {
            if (b.scrollWidth > b.clientWidth + 1 || b.getBoundingClientRect().right > innerWidth) say('cuts the button ' + b.innerText);
            if (b.offsetHeight < (innerWidth < 700 ? 30 : 44)) say('has a low button ' + b.innerText);
          }
          for (const name of document.querySelectorAll('.adult .name, .young .name, .early .name, .diet .name')) {
            if (!name.offsetWidth) continue;
            const cell = name.parentElement.getBoundingClientRect();
            const words = document.createRange();
            words.selectNodeContents(name);
            const r = words.getBoundingClientRect();
            if (r.left < cell.left - 1 || r.right > cell.right + 1) say(name.textContent + ' leaves its column');
            // A word goes on in the next line only when it does not fit whole, and then before tchi if that is enough.
            const room = cell.width - 0.5 - (cell.width - name.offsetWidth < 1 ? parseFloat(getComputedStyle(name).paddingLeft) * 2 : 0);
            const all = name.textContent;
            const widthOf = (text) => {
              const probe = Object.assign(document.createElement('span'), { textContent: text });
              probe.style.cssText = 'position:absolute;white-space:nowrap';
              name.append(probe);
              const { width } = probe.getBoundingClientRect();
              probe.remove();
              return width;
            };
            const places = [];
            const walk = document.createTreeWalker(name, 4);
            for (let n = walk.nextNode(); n; n = walk.nextNode()) for (let i = 0; i < n.length; i += 1) { words.setStart(n, i); words.setEnd(n, i + 1); places.push(words.getClientRects()[0]?.top); }
            const last = all.split(' ').pop();
            const from = all.length - last.length;
            const line = (i) => Math.round(places[i]);
            const whole = widthOf(last) <= room;
            const head = last.replace(/tchi$/, '');
            if (whole ? line(from) !== line(all.length - 1) : widthOf(head) <= room && line(from) !== line(from + head.length - 1)) say(all + ' breaks at a wrong place');
          }
          for (const box of document.querySelectorAll('.takes, .aside p, .head, .short, .how, .meals li div, .type, .key li span, .diet li')) {
            const b = box.getBoundingClientRect();
            const words = document.createRange();
            words.selectNodeContents(box);
            const r = words.getBoundingClientRect();
            if (b.width && (r.left < b.left - 1 || r.right > b.right + 1)) say(box.textContent.trim().slice(0, 30) + ' leaves its box (' + box.className + ')');
          }
          for (const a of document.querySelectorAll('.adult')) if (a.offsetHeight < 44) say('has a low link');
          const box = document.querySelector('.chart').getBoundingClientRect();
          for (const e of document.querySelectorAll('.plant:first-child .chart *')) {
            const r = e.getBoundingClientRect();
            if (r.width > 1 && !e.closest('svg, .backdrop') && (r.left < box.left - 1 || r.right > box.right + 1)) say((e.className || e.tagName) + ' leaves the chart');
          }
          for (const e of document.querySelectorAll('.plant *, .key *')) if ([...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12) say(e.className + ' has small words');
        }
      }
      document.adoptedStyleSheets = [];
      return [...new Set(bad)];
    })()`);
    assert.deepEqual(bad.slice(0, 12), [], `${width}x${height}, ${bad.length} in all`);
  }
  await browser.size(1200);
});

test('every icon and food has a picture that opens', { skip: pictures }, async () => {
  for (const address of ALL) {
    await browser.open(`${page}#${address}`);
    const closed = await browser.run(`(async () => {
      const closed = [];
      await Promise.all([...document.querySelectorAll('main img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => closed.push(i.dataset.name)); }));
      return closed.concat([...document.querySelectorAll('main svg.cell:not(.three), main svg.meal')].map((s) => s.dataset.name));
    })()`);
    assert.deepEqual(closed, [], address);
  }
});

test('without the pictures every icon and food has a drawing, and no two are the same', async () => {
  await browser.open(page);
  const r = await browser.run(`(() => {
    const foods = [...new Set([...Object.values(TAMA.foods).flat(), ...TAMA.always].map((f) => f.name))];
    const icons = Object.keys(TAMA.icons);
    const drawn = [...icons.map((n) => [n, ICONS[n]]), ...foods.map((n) => [n, FOODS[n]]), ...Object.entries(WAYS)];
    const owners = {};
    for (const [n, d] of drawn) (owners[d] ??= []).push(n);
    return { none: drawn.filter(([, d]) => !d).map(([n]) => n), shared: Object.values(owners).filter((o) => o.length > 1), spare: [...Object.keys(ICONS).filter((n) => !icons.includes(n)), ...Object.keys(FOODS).filter((n) => !foods.includes(n))] };
  })()`);
  // Neon Planets calls several carrots Carrot.
  assert.deepEqual(r, { none: [], shared: [['Carrots', 'Carrot']], spare: [] });
  await browser.run('TAMA.drawn = true; show("neon-planets/chart/all")');
  assert.equal(await browser.run('document.querySelectorAll("main img").length'), 0);
  assert.ok(await browser.run('[...document.querySelectorAll("main svg.cell, main svg.meal, main svg.way")].every((s) => s.childElementCount > 0)'));
});

test('a condition the wiki does not have or words in another way stands under the name, and a missing file becomes a drawing', async () => {
  const copy = mkdtempSync(join(tmpdir(), 'tama-chart-'));
  try {
    for (const f of FILES) cpSync(join(root, f), join(copy, f));
    writeFileSync(join(copy, 'data.js'), `${readFileSync(join(root, 'data.js'), 'utf8')}
      const [v] = TAMA.versions;
      const [first, second] = v.fields[0].groups[0].adults;
      first.get = []; second.get = ['1 care mistake'];
      v.special.adult.get[0] = 'Sing it a song';
      v.cannotBreed.get = ['Wait for rain'];`);
    const url = pathToFileURL(join(copy, 'index.html')).href;
    await browser.open(`${url}#pink-land/chart/land-field`);
    assert.deepEqual(await words('.own'), ['not on the wiki', '1 care mistake']);
    assert.deepEqual(await words('.how p, .aside p'), ['Bbmarutchi Wait for rain', 'Sing it a song. Cannot evolve from Sprout Young']);
    await browser.run('new Promise((r) => setTimeout(r, 300))');
    assert.deepEqual(await browser.run('[document.querySelectorAll("main .chart img").length, document.querySelectorAll("main .chart svg.cell").length > 10, document.querySelectorAll("main .chart svg.meal").length > 10]'), [0, true, true]);
  } finally { rmSync(copy, { recursive: true, force: true }); }
});

test('on All Bbmarutchi stands once, in one tile as wide as the three charts, between them and the foods', async () => {
  for (const [width, height] of [[320, 568], [390, 844], [1000, 800], [1400, 900]]) {
    await browser.size(width, height);
    for (const version of ['pink-land', 'white-glacier', 'neon-planets']) {
      await browser.open(`${page}#${version}/chart/all`);
      const r = await browser.run(`(() => {
        const box = (e) => e.getBoundingClientRect();
        const all = (q) => [...document.querySelectorAll(q)];
        const tile = document.querySelector('.outsider');
        if (!tile) return { many: 0, inside: all('.early .aside').length };
        const [t, charts] = [box(tile), box(document.querySelector('.charts'))];
        const wide = innerWidth >= 1000;
        return { many: all('.outsider, .early .aside').length, inside: all('.early .aside').length, words: tile.innerText.includes('Bbmarutchi') && tile.innerText.includes('Cannot breed'),
          below: all('.chart').every((c) => box(c).bottom <= t.top), above: all('.charts .foods').every((f) => box(f).top >= t.bottom), close: t.top - box(all('.chart')[0]).bottom < 30,
          wide: wide ? Math.abs(t.width - charts.width) < 2 : t.width > document.documentElement.clientWidth - 40, cut: tile.scrollWidth > tile.clientWidth };
      })()`);
      assert.deepEqual(r, version === 'neon-planets' ? { many: 0, inside: 0 } : { many: 1, inside: 0, words: true, below: true, above: true, close: true, wide: true, cut: false }, `${version} ${width}`);
    }
  }
  // It stays where it is while one swipes to the next chart, and after the device was turned.
  await browser.size(390, 844);
  await browser.open(`${page}#pink-land/chart/all`);
  const left = () => browser.run('document.querySelector(".outsider").getBoundingClientRect().left');
  const before = await left();
  await browser.run('document.querySelector(".charts").scrollLeft = 360; new Promise((r) => setTimeout(r, 100))');
  assert.equal(await left(), before);
  await browser.size(844, 390);
  assert.ok(await browser.run('(() => { const t = document.querySelector(".outsider").getBoundingClientRect(); return [...document.querySelectorAll(".chart")].every((c) => c.getBoundingClientRect().bottom <= t.top) && [...document.querySelectorAll(".charts .foods")].every((f) => f.getBoundingClientRect().top >= t.bottom); })()'));
  // The chart of one field keeps it.
  await browser.open(`${page}#pink-land/chart/land-field`);
  assert.equal(await browser.run('document.querySelectorAll(".early .aside").length'), 1);
  await browser.size(1200);
});

test('a tap on the food sign above a young form leads to the table with its foods', async () => {
  for (const [width, address] of [[390, '#pink-land/chart/land-field'], [390, '#pink-land/chart/all'], [1200, '#pink-land/chart/all'], [390, '#field/land-field/chart']]) {
    await browser.size(width, 800);
    // The soft way there is tried once, the others go at once.
    await browser.stillness(address !== '#pink-land/chart/land-field');
    await browser.open(page + address);
    const many = await browser.run('document.querySelectorAll(".short").length');
    assert.equal(many, address.endsWith('all') ? 12 : 4);
    for (const i of address.endsWith('all') ? [0, 3, 5] : [0, 1, 2, 3]) {
      const r = await browser.run(`(async () => {
        scrollTo(0, 0);
        const sign = document.querySelectorAll('.short')[${i}];
        const plant = sign.closest('.plant');
        sign.click();
        // Until the page has come to rest.
        for (let last = -1, n = 0; n < 200 && last !== scrollY; n += 1) { last = scrollY; await new Promise((r) => setTimeout(r, 60)); }
        const table = document.activeElement; const b = table.getBoundingClientRect(); const bar = document.querySelector('.top').getBoundingClientRect().bottom;
        return { table: table.matches('.meals'), same: table.closest('.plant') === plant, type: table.querySelector('.type').innerText.replace(/^most /, '').trim(), sign: sign.getAttribute('aria-label').replace(/^most /, ''), seen: b.top >= bar && b.top < innerHeight - 60, big: sign.offsetHeight >= 44 && sign.offsetWidth >= 44 };
      })()`);
      assert.deepEqual([r.table, r.same, r.type.toLowerCase(), r.seen, r.big], [true, true, r.sign.toLowerCase(), true, true], `${address} ${width} ${i}`);
    }
  }
  await browser.stillness(false);
  await browser.size(1200);
});
