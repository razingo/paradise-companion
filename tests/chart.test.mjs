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
const FILES = ['index.html', 'style.css', 'app.js', 'chart.js', 'drawings.js'];

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });

const PLACES = {
  'pink-land': ['land-field', 'sky-field', 'water-field'],
  'blue-water': ['water-field', 'land-field', 'sky-field'],
  'purple-sky': ['sky-field', 'water-field', 'land-field'],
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
const settle = () => browser.run('new Promise((r) => requestAnimationFrame(() => setTimeout(r, 80)))');

test('the chart of the Land Field on Pink Land, read by hand from the wiki', async () => {
  await browser.size(1200);
  await browser.open(`${page}#pink-land/chart/land-field`);
  assert.deepEqual(await words('h1, h2'), ['Growth chart', 'Land Field start field']);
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
  assert.deepEqual(await words('h2'), ['Tamagotchi Planet unlocks as the Tama Galaxy levels up']);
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

// A tab without memory, as somebody has who opens a link.
const forget = () => browser.onEveryPage('try { sessionStorage.clear(); } catch { /* a blank page has none */ }');
const here = () => browser.run('location.hash');
const focused = () => browser.run('document.activeElement.getAttribute("href") ?? document.activeElement.tagName');
// Which field of All is in view: the one that fills most of the window below the bar.
const inView = () => browser.run(`(() => {
  const bar = document.querySelector('.top').getBoundingClientRect().bottom;
  const seen = [...document.querySelectorAll('.plant')].map((p) => { const r = p.getBoundingClientRect(); return Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, bar)); });
  return seen.indexOf(Math.max(...seen));
})()`);

test('the button on the picture of a field opens the chart of that field, and the buttons on top lead to the others', async () => {
  await browser.open(`${page}#jade-forest`);
  const buttons = await browser.run('[...document.querySelectorAll(".field .button")].map((b) => [b.innerText.trim(), b.getAttribute("aria-label"), b.getAttribute("href")])');
  assert.deepEqual(buttons, [
    ['Growth chart', 'Growth chart, Forest Field', '#jade-forest/chart/forest-field'],
    ['Growth chart', 'Growth chart, Land Field', '#jade-forest/chart/land-field'],
    ['Growth chart', 'Growth chart, Water Field', '#jade-forest/chart/water-field'],
  ]);
  await browser.run('scrollTo(0, 600)');
  await browser.click('Growth chart');
  assert.deepEqual([await here(), await focused(), await browser.run('scrollY')], ['#jade-forest/chart/forest-field', 'H1', 0]);
  assert.deepEqual(await words('.top .button'), ['Forest', 'Land', 'Water', 'All', 'Back to Jade Forest']);
  await browser.run('scrollTo(0, 500)');
  await browser.click('Water');
  assert.deepEqual([await here(), await focused(), await browser.run('scrollY')], ['#jade-forest/chart/water-field', '#jade-forest/chart/water-field', 0]);
  assert.deepEqual(await words('[aria-current=page]'), ['Water']);
  await browser.click('Back to Jade Forest');
  assert.deepEqual([await here(), await focused()], ['#jade-forest', '#jade-forest/chart/water-field']);
  assert.equal(await browser.run('scrollY'), 600);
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
  await browser.click('Back to Pink Land');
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

// What has to stand at one height in charts next to each other.
const levels = () => browser.run(`(() => {
  const top = (e) => Math.round(e.getBoundingClientRect().top);
  return [...document.querySelectorAll('.plant')].map((p) => [...p.querySelectorAll('h2, .chart, .early, .young, .head, .group .adult, .foods, .foods h3, .meals')].map(top).concat([...p.querySelectorAll('.meals')].map((m) => Math.round(m.offsetHeight))).join());
})()`);

test('on a computer All shows the three charts next to each other, all rows at one height, the foods below and one key', async () => {
  for (const width of [1200, 1000]) {
    await browser.size(width);
    for (const version of ['pink-land', 'orange-tropics', 'neon-planets']) {
      await browser.open(`${page}#${version}/chart/all`);
      const r = await browser.run(`(() => {
        const boxes = [...document.querySelectorAll('.plant')].map((p) => p.getBoundingClientRect());
        return { beside: boxes.every((b, i) => i === 0 || b.left >= boxes[i - 1].right), whole: boxes[0].left >= 0 && boxes[2].right <= document.documentElement.clientWidth, same: new Set(boxes.map((b) => Math.round(b.width))).size,
          foods: [...document.querySelectorAll('.plant')].every((p) => p.querySelector('.foods').getBoundingClientRect().top >= p.querySelector('.chart').getBoundingClientRect().bottom),
          keys: [...document.querySelectorAll('.key')].filter((k) => k.offsetHeight).length, current: document.querySelector('[aria-current]').innerText, stop: document.querySelector('.charts').hasAttribute('tabindex') };
      })()`);
      assert.deepEqual(r, { beside: true, whole: true, same: 1, foods: true, keys: 1, current: 'All', stop: false }, `${width} ${version}`);
      assert.equal(new Set(await levels()).size, 1, `${width} ${version}: rows at different heights`);
      // One headline for the foods of all three, in one line.
      assert.deepEqual(await browser.run('[...document.querySelectorAll(".foods h3")].filter((h) => getComputedStyle(h).visibility === "visible").map((h) => [h.innerText, h.offsetHeight < 40])'), [['Foods, their points and how to get them', true]], `${width} ${version}`);
    }
  }
  await browser.open(`${page}#pink-land/chart/all`);
  assert.deepEqual(await words('h2'), ['Land Field', 'Sky Field', 'Water Field']);
  assert.deepEqual((await words('.together li')).slice(0, 4).map((w) => w.split('. Only')[0]), [
    'One for every 15 minutes the baby spends in the Land Field', 'One for every 15 minutes the baby spends in the Sky Field',
    'One for every 15 minutes the baby spends in the Water Field', 'A type of food. 5 points make one icon']);
  await browser.size(1200);
});

test('on a phone All puts the charts side by side, and swiping goes from one to the next', async () => {
  await browser.stillness(true);
  for (const width of [390, 820]) {
    await browser.size(width, 844);
    const remembers = await forget();
    await browser.open(`${page}#neon-planets/chart/all`);
    await remembers();
    const r = await browser.run(`(() => {
      const box = document.querySelector('.charts');
      const boxes = [...document.querySelectorAll('.plant')].map((p) => p.getBoundingClientRect());
      return { level: new Set(boxes.map((b) => b.top)).size, beside: boxes[1].left >= boxes[0].right, peeks: boxes[1].left < innerWidth - 8, whole: boxes[0].left >= 0 && boxes[0].right <= innerWidth,
        wide: document.documentElement.scrollWidth <= innerWidth, keys: [...document.querySelectorAll('.key')].filter((k) => k.offsetHeight).length, snap: getComputedStyle(box).scrollSnapType, stop: box.tabIndex, name: document.getElementById(box.getAttribute('aria-labelledby'))?.innerText };
    })()`);
    assert.deepEqual(r, { level: 1, beside: true, peeks: true, whole: true, wide: true, keys: 3, snap: 'x mandatory', stop: 0, name: 'All' }, `${width}`);
    assert.equal(new Set(await levels()).size, 1, `${width}: rows at different heights`);
    for (const i of [1, 2, 0]) {
      await browser.run(`document.querySelector('.charts').scrollTo(document.querySelectorAll('.plant')[${i}].offsetLeft - 30, 0)`);
      await settle();
      assert.equal(await inView(), i);
      assert.ok(await browser.run(`(() => { const b = document.querySelectorAll('.plant')[${i}].getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth; })()`), `${width}, field ${i} is cut`);
    }
    // A life from the second field leads back to the second field.
    await browser.run('document.querySelector(".charts").scrollTo(document.querySelectorAll(".plant")[1].offsetLeft, 0)');
    await settle();
    await browser.run('document.querySelectorAll(".plant")[1].querySelectorAll(".adult")[2].click()');
    await settle();
    await browser.click('Back to the chart');
    await settle();
    assert.deepEqual([await here(), await inView()], ['#neon-planets/chart/all', 1]);
  }
  await browser.stillness(false);
  await browser.size(1200);
});

const swipeTo = async (i) => {
  await browser.run(`document.querySelector('.charts').scrollTo(document.querySelectorAll('.plant')[${i}].offsetLeft - 16, 0)`);
  await settle();
};
const allWhole = () => browser.run('[...document.querySelectorAll(".plant")].every((p) => { const r = p.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })');

test('turning the device changes All and comes back to the field that was in view', async () => {
  await browser.stillness(true);
  for (const field of [1, 2, 0]) {
    await browser.size(820, 1180);
    const remembers = await forget();
    await browser.open(`${page}#jade-forest/chart/all`);
    await remembers();
    await swipeTo(field);
    for (let i = 0; i < 2; i += 1) {
      await browser.size(1180, 820);
      await settle();
      await settle();
      assert.ok(await allWhole());
      assert.equal(new Set(await levels()).size, 1, 'rows at different heights after a turn');
      await browser.size(820, 1180);
      await settle();
      await settle();
      assert.equal(await inView(), field, `field ${field}`);
      assert.equal(new Set(await levels()).size, 1, 'rows at different heights after a turn');
    }
  }
  // Names that take two lines only where it is narrow, also in a wide font.
  for (const font of ['', 'Verdana, "DejaVu Sans"']) {
    await browser.size(844, 390);
    await browser.open(`${page}#neon-planets/chart/all`);
    await browser.run(`document.body.style.fontFamily = ${JSON.stringify(font)}`);
    await browser.size(320, 568);
    await settle();
    assert.equal(new Set(await levels()).size, 1, `rows at different heights at 320 ${font}`);
  }
  await browser.size(820, 1180);
  // One field changes between the two forms of the chart.
  await browser.open(`${page}#jade-forest/chart/land-field`);
  const across = () => browser.run('document.querySelector(".diet").offsetHeight > 0');
  assert.equal(await across(), false);
  await browser.size(1180, 820);
  await settle();
  assert.equal(await across(), true);
  await browser.stillness(false);
  await browser.size(1200);
});

test('turning the device while a life is open, then going back, shows the character you came from', async () => {
  await browser.stillness(true);
  const there = (id) => browser.run(`(() => { const r = document.querySelector('a.adult[href$="/${id}"]').getBoundingClientRect(); return r.top >= document.querySelector('.top').offsetHeight && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth; })()`);
  for (const [chart, field, from, to] of [['all', 2, [820, 1180], [1180, 820]], ['all', 2, [1180, 820], [820, 1180]], ['water-field', 0, [820, 1180], [1180, 820]],
    ['water-field', 0, [390, 844], [844, 390]], ['all', 2, [390, 844], [844, 390]], ['all', 2, [1366, 1024], [1024, 1366]]]) {
    await browser.size(...from);
    const remembers = await forget();
    await browser.open(`${page}#pink-land/chart/${chart}`);
    await remembers();
    await browser.run(`document.querySelectorAll('.plant')[${field}].scrollIntoView()`);
    await settle();
    await browser.run('document.querySelector(\'a.adult[href$="/ankotchi"]\').click()');
    await settle();
    await browser.size(...to);
    await settle();
    await browser.click('Back to the chart');
    await settle();
    if (to[0] < 1000) assert.equal(await inView(), field, `${chart} from ${from} to ${to}`);
    assert.ok(await there('ankotchi'), `${chart} from ${from} to ${to}: the character is not in view`);
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('a phone that is turned shows the same field whole, also when the browser does not snap by itself', async () => {
  await browser.stillness(true);
  await browser.size(390, 844);
  const remembers = await forget();
  await browser.open(`${page}#jade-forest/chart/all`);
  await remembers();
  await browser.run('document.querySelector(".charts").style.scrollSnapType = "none"; document.querySelector(".charts").scrollLeft = document.querySelectorAll(".plant")[1].offsetLeft - 16');
  await settle();
  for (const [width, height] of [[844, 390], [390, 844]]) {
    await browser.size(width, height);
    await settle();
    const { left, right } = await browser.run('(({ left, right }) => ({ left, right: innerWidth - right }))(document.querySelectorAll(".plant")[1].getBoundingClientRect())');
    assert.ok(left >= 0 && left < 30 && right >= 0, `${width}: ${left} ${right}`);
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('back on All where all three fit, a turn shows the field of the character you came from', async () => {
  await browser.stillness(true);
  await browser.size(1180, 820);
  const remembers = await forget();
  await browser.open(`${page}#pink-land/chart/all`);
  await remembers();
  await browser.click('Ankotchi');
  await browser.click('Back to the chart');
  await settle();
  await browser.size(820, 1180);
  await settle();
  await settle();
  assert.equal(await inView(), 2);
  await browser.stillness(false);
  await browser.size(1200);
});

test('turning the device on another page, or loading All again after it, keeps the field of All', async () => {
  await browser.stillness(true);
  for (const [from, to] of [[[820, 1180], [1180, 820]], [[390, 844], [844, 390]]]) {
    for (const leave of ['Back to Pink Land', 'Sky', null]) {
      await browser.size(...from);
      const remembers = await forget();
      await browser.open(`${page}#pink-land/chart/all`);
      await remembers();
      await swipeTo(2);
      if (leave) {
        await browser.click(leave);
        await browser.size(...to);
        await settle();
        await browser.run('new Promise((r) => { addEventListener("hashchange", () => setTimeout(r, 50), { once: true }); history.back(); })');
      } else {
        // Put aside, turned and loaded again.
        await browser.run('document.dispatchEvent(new Event("visibilitychange")); addEventListener("pagehide", (e) => e.stopImmediatePropagation(), true)');
        const saved = await browser.run('sessionStorage.places');
        const again = await browser.onEveryPage(`try { sessionStorage.places = ${JSON.stringify(saved)}; } catch { /* a blank page has none */ }`);
        await browser.size(...to);
        await browser.reload();
        await again();
      }
      await settle();
      const where = `${from} to ${to}, ${leave}`;
      if (to[0] >= 1000) {
        assert.ok(await allWhole(), where);
        await browser.size(...from);
        await settle();
        await settle();
      }
      assert.equal(await inView(), 2, where);
      assert.ok(await browser.run('(() => { const r = document.querySelectorAll(".plant h2")[2].getBoundingClientRect(); return r.top >= document.querySelector(".top").offsetHeight && r.bottom <= innerHeight; })()'), `${where}: its headline is not in view`);
    }
  }
  await browser.stillness(false);
  await browser.size(1200);
});

test('a bar of the browser that slides away does not move a swipe', async () => {
  await browser.size(390, 844);
  const remembers = await forget();
  await browser.open(`${page}#jade-forest/chart/all`);
  await remembers();
  await browser.run('document.querySelector(".charts").style.scrollSnapType = "none"; document.querySelector(".charts").scrollLeft = 130');
  await settle();
  await browser.size(390, 760);
  await settle();
  assert.equal(await browser.run('document.querySelector(".charts").scrollLeft'), 130);
  await browser.size(1200);
});

test('a swipe counts while the page is zoomed with two fingers, and a scroll that comes before a turn does not', async () => {
  const kept = () => browser.run('document.dispatchEvent(new Event("visibilitychange")); JSON.parse(sessionStorage.places)["pink-land/chart/all field"]');
  await browser.stillness(true);
  await browser.size(390, 844);
  const remembers = await forget();
  await browser.open(`${page}#pink-land/chart/all`);
  await remembers();
  // Safari makes the window smaller under a zoom, and the page stays as wide as it was.
  await browser.run('Object.defineProperty(window, "innerWidth", { configurable: true, get: () => 195 }); 0');
  await swipeTo(2);
  assert.equal(await kept(), 2);
  // The page already has its new width, and nobody has said so yet.
  await browser.run('Object.defineProperty(document.documentElement, "clientWidth", { configurable: true, get: () => 829 }); 0');
  await swipeTo(0);
  assert.equal(await kept(), 2);
  await browser.stillness(false);
  await browser.size(1200);
});

test('a button on top opens its chart from the start, also after the window changed its width', async () => {
  await browser.size(1200);
  const remembers = await forget();
  await browser.open(`${page}#pink-land/chart/all`);
  await remembers();
  await browser.run('scrollTo(0, 1500)');
  await browser.click('Sky');
  await browser.size(1400);
  await settle();
  await browser.click('All');
  assert.equal(await browser.run('scrollY'), 0);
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
  for (const address of ['pink-land/chart/land-field', 'neon-planets/chart/all', 'pink-land', 'pink-land/mametchi']) {
    await browser.open(`${page}#${address}`);
    assert.ok((await browser.run('document.querySelector("h1")?.innerText ?? ""')).length > 5, address);
  }
  await back();
  assert.deepEqual(browser.errors.filter((e) => !pictures || !/ERR_FILE_NOT_FOUND/.test(e)), []);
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
  assert.deepEqual(await words('[aria-current]'), ['Ice']);
  await browser.open(`${page}#white-glacier/chart/`);
  assert.deepEqual(await words('h2'), ['Ice Field start field']);
  await browser.open(`${page}#pink-land/chart/ice-field`);
  assert.deepEqual(await words('h1, .button.back'), ['This field is not on Pink Land.', 'Back to Pink Land']);
  await browser.open(`${page}#no-such-version/chart/all`);
  assert.deepEqual(await words('h1'), ['Which Tamagotchi Paradise do you have?']);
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
        document.body.style.fontFamily = font;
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
            if (b.offsetHeight < 44) say('has a low button ' + b.innerText);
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
      document.body.style.fontFamily = '';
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
