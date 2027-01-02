// What the import reads from the saved wiki text.
// The expected values were read by hand from the wiki page, not taken from the program.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readParadise } from '../scripts/read-wiki.mjs';
import { checkPlaces, dataFile, pictureReport, toyPictures, readAll } from '../scripts/import.mjs';

const read = (name) => readFileSync(new URL(`../source/${name}.txt`, import.meta.url), 'utf8');
const list = read('character-list');
const article = read('article');
const items = read('item-list');
const search = read('my-lab-list');
const data = readAll({ list, article, items, search });
// The list of My Lab has a test file of its own, import-lab.test.mjs. The places of its characters belong to the whole.
const withLab = (paradise) => ({ ...paradise, myLab: data.myLab });

const version = (id) => data.versions.find((v) => v.id === id);
const groups = (v) => v.fields.flatMap((f) => f.groups.map((g) => ({ ...g, field: f })));
const adults = (v) => groups(v).flatMap((g) => g.adults.map((adult) => ({ adult, young: g.young, kid: g.field.kid })));
const find = (id, name) => adults(version(id)).find((p) => p.adult.name === name);

test('there are seven versions with their fields, start field first', () => {
  assert.deepEqual(
    data.versions.map((v) => [v.name, v.fields.map((f) => f.name), v.special.adult.name]),
    [
      ['Pink Land', ['Land Field', 'Water Field', 'Sky Field'], 'Chodracotchi'],
      ['Blue Water', ['Water Field', 'Sky Field', 'Land Field'], 'Mermarintchi'],
      ['Purple Sky', ['Sky Field', 'Land Field', 'Water Field'], 'Yayacorntchi'],
      ['Jade Forest', ['Forest Field', 'Land Field', 'Water Field'], 'Tatsutchi'],
      ['Orange Tropics', ['Tropical Field', 'Ice Field', 'Forest Field'], 'Manapatchi'],
      ['White Glacier', ['Ice Field', 'Tropical Field', 'Forest Field'], 'Hobohorntchi'],
      ['Neon Planets', ['Cosmic Planet', 'New Tamagotchi Planet', 'Tamagotchi Planet'], 'Mimimimitchi'],
    ],
  );
  assert.equal(version('neon-planets').unlocks, 'the Tama Galaxy levels up');
  assert.equal(version('pink-land').unlocks, 'the planet levels up');
  for (const v of data.versions) assert.deepEqual(v.fields.map((f) => f.level), [1, 4, 6], v.name);
});

test('the import stops when the article has another order of the fields than source/fields.json remembers', () => {
  const other = (from, to) => {
    assert.ok(article.includes(from), from);
    return () => readAll({ list, article: article.replace(from, to), items, search });
  };
  // One with an order of its own, when the article has come round to it, and one that follows the article.
  for (const [from, to, name] of [
    ['Land Field and unlock Sky and Water as', 'Land Field and unlock Water and Sky as', 'Pink Land'],
    ['Forest Field and unlock Land and Water as', 'Forest Field and unlock Water and Land as', 'Jade Forest'],
  ]) assert.throws(other(from, to), (e) => e.message.includes('source/fields.json') && e.message.includes(name) && e.message.includes('Nothing is written'), name);
});

test('the import names what is wrong in source/fields.json, and writes nothing', () => {
  const copy = mkdtempSync(join(tmpdir(), 'tama-import-'));
  try {
    for (const part of ['scripts', 'source', 'package.json']) cpSync(fileURLToPath(new URL(`../${part}`, import.meta.url)), join(copy, part), { recursive: true });
    const list = join(copy, 'source/fields.json');
    const good = JSON.parse(readFileSync(list, 'utf8'));
    const importWith = (right, more = {}) => {
      writeFileSync(list, JSON.stringify({ ...good, right: { ...good.right, ...right }, ...more }));
      writeFileSync(join(copy, 'data.js'), 'as before');
      const { status, stderr } = spawnSync(process.execPath, [join(copy, 'scripts/import.mjs')], { encoding: 'utf8' });
      return { status, stderr: stderr.replaceAll('\r', ''), data: readFileSync(join(copy, 'data.js'), 'utf8') };
    };
    // A misspelt one, one too few, one too many, and one that stands twice.
    for (const fields of [['Land Field', 'Watr Field', 'Sky Field'], ['Land Field', 'Water Field'], ['Land Field', 'Water Field', 'Sky Field', 'Ice Field'], ['Land Field', 'Water Field', 'Water Field']]) {
      const { status, stderr, data: written } = importWith({ 'pink-land': fields });
      assert.deepEqual([status, written], [1, 'as before'], fields.join());
      assert.ok(stderr.includes(`The fields under "right" in source/fields.json do not match the wiki. Nothing is written.

Pink Land
  Found in source/fields.json: ${fields.join(', ')}
  Expected, in any order: Land Field, Sky Field, Water Field

Correct the names in source/fields.json, but keep the order there, as the one of the wiki can be wrong. Then run the import again.`), stderr);
      assert.ok(!stderr.includes('Blue Water'), 'only the wrong version is named');
    }
    const { status, stderr, data: written } = importWith({ 'pink-lnd': ['Land Field', 'Water Field', 'Sky Field'] });
    assert.deepEqual([status, written], [1, 'as before']);
    assert.ok(stderr.includes(`source/fields.json has versions under "right" or "sameAsArticle" that the wiki does not have. Nothing is written.

  Found in source/fields.json: pink-lnd
  Expected one of: pink-land, blue-water, purple-sky, jade-forest, orange-tropics, white-glacier, neon-planets

Correct the names in source/fields.json and run the import again.`), stderr);
    // A version without an order of its own stops it too, or the order of the wiki would come in without a word.
    const followers = good.sameAsArticle;
    for (const [what, given, more, line] of [
      ['left out', { 'pink-land': undefined }, {}, 'In neither list: pink-land'],
      ['empty', { 'pink-land': null }, {}, 'In neither list: pink-land'],
      ['left out of the other list', {}, { sameAsArticle: followers.filter((id) => id !== 'jade-forest') }, 'In neither list: jade-forest'],
      ['in both', {}, { sameAsArticle: [...followers, 'pink-land'] }, 'In both lists: pink-land'],
    ]) {
      const { status: ended, stderr: said, data: left } = importWith(given, more);
      assert.deepEqual([ended, left], [1, 'as before'], what);
      assert.ok(said.includes(`source/fields.json has to name every version once, under "right" or under "sameAsArticle". Nothing is written.

  ${line}

Write its order under "right", or its name under "sameAsArticle" when the article has the right order. Then run the import again.`), said);
    }
    const astray = importWith({}, { sameAsArticle: [...followers, 'jade-forst'] });
    assert.deepEqual([astray.status, astray.data], [1, 'as before']);
    assert.ok(astray.stderr.includes('Found in source/fields.json: jade-forst'), astray.stderr);
    const short = importWith({}, { levels: [1, 4] });
    assert.deepEqual([short.status, short.data], [1, 'as before']);
    assert.ok(short.stderr.includes('source/fields.json has 2 levels, but Pink Land has 3 fields. Nothing is written.'), short.stderr);
    // A whole part that is missing or of another kind is named too.
    for (const [part, given] of [['levels', undefined], ['article', null], ['sameAsArticle', undefined], ['sameAsArticle', 'jade-forest'], ['right', []]]) {
      writeFileSync(list, JSON.stringify({ ...good, [part]: given }));
      writeFileSync(join(copy, 'data.js'), 'as before');
      const { status: ended, stderr: said } = spawnSync(process.execPath, [join(copy, 'scripts/import.mjs')], { encoding: 'utf8' });
      assert.deepEqual([ended, readFileSync(join(copy, 'data.js'), 'utf8')], [1, 'as before'], part);
      assert.ok(said.includes(`"${part}" is missing in source/fields.json or is not written as it should be. Nothing is written.`), said);
    }
    // A typing error under "article" is not told as a change of the article.
    for (const [written, found] of [[['Land Field', 'Sky Feld', 'Water Field'], 'Land Field, Sky Feld, Water Field'], [undefined, 'nothing']]) {
      const typed = importWith({}, { article: { ...good.article, 'pink-land': written } });
      assert.deepEqual([typed.status, typed.data], [1, 'as before'], found);
      assert.ok(typed.stderr.includes(`The order under "article" in source/fields.json is not the one in the article. Nothing is written.

Pink Land
  Found in source/fields.json: ${found}
  The article has: Land Field, Sky Field, Water Field

Correct a mistake in source/fields.json. If the article has changed, look up which order is right and write both down there. Then run the import again.`), typed.stderr);
    }
    // Without a fault it writes, and the order of the file counts, not the one of the wiki, which has Sky before Water.
    const right = importWith({});
    assert.equal(right.status, 0, right.stderr);
    const { versions } = JSON.parse(right.data.slice(right.data.indexOf('{'), right.data.lastIndexOf(';')));
    assert.deepEqual(versions.find((v) => v.id === 'pink-land').fields.map((f) => f.name), ['Land Field', 'Water Field', 'Sky Field']);
  } finally { rmSync(copy, { recursive: true, force: true }); }
});

test('every version has 48 adults in three fields, four from each young form', () => {
  for (const v of data.versions) {
    assert.equal(adults(v).length, 48, v.name);
    for (const f of v.fields) {
      assert.equal(f.groups.length, 4, `${v.name}, ${f.name}`);
      for (const g of f.groups) assert.equal(g.adults.length, 4, `${v.name}, ${g.young?.name}`);
    }
    const ids = [...adults(v).map((p) => p.adult.id), v.special.adult.id];
    assert.equal(new Set(ids).size, 49, `${v.name} names one character twice`);
  }
});

test('every adult has a whole life with needs and a way to get it at each step', () => {
  for (const v of data.versions) {
    const paths = [...adults(v), ...v.special.youngs.map((young) => ({ adult: v.special.adult, young, kid: v.special.kid }))];
    for (const p of paths) {
      for (const step of [v.baby, p.kid, p.young, p.adult]) {
        const where = `${v.name}, ${p.adult.name}, ${step?.name}`;
        assert.ok(step?.name, where);
        assert.ok(step.lasts, where);
        for (const need of ['hunger', 'happiness', 'sickness']) assert.ok(step.needs[need], `${where}, ${need}`);
        assert.ok(step.get.length, where);
      }
      assert.ok(p.young.foods || p.young.noDiet, `${p.young.name} has foods or needs no clear diet`);
    }
  }
});

test('no wiki markup is left in any text', () => {
  assert.doesNotMatch(JSON.stringify(data.versions), /\[\[|\]\]|'''|\{\||\|\}|<nowiki|\{\{|File:[^"]*\]|  /);
});

test('the life of Mametchi on Pink Land', () => {
  const { kid, young, adult } = find('pink-land', 'Mametchi');
  const { baby } = version('pink-land');
  assert.equal(baby.name, 'Babymarutchi');
  assert.equal(baby.lasts, '1-4 hours');
  assert.deepEqual(baby.needs, {
    hunger: 'Drops by one every 3 minutes',
    happiness: 'Drops by one every 5 minutes',
    sickness: 'Always gets sick a single time 10 minutes after hatching',
  });
  assert.equal(kid.name, 'Land Kid');
  assert.equal(kid.lasts, '24-28 hours');
  assert.deepEqual(kid.get, [
    'Raise Babymarutchi in the Land Field',
    'Evolution is prompted when there are 4 leaf icons in its Tama Cells',
  ]);
  assert.equal(kid.needs.hunger, 'Decreases by one every 45 minutes');
  assert.equal(young.name, 'Toddle Young');
  assert.equal(young.lasts, '24 hours');
  assert.deepEqual(young.foods, { type: 'Carrot', also: null, list: ['Carrots', 'Shredded Carrots', 'Apples', 'Apple Pie'] });
  assert.deepEqual(adult.needs, {
    hunger: 'Drops by one every 60 minutes',
    happiness: 'Drops by one every 80 minutes',
    sickness: '35% chance after care mistake',
  });
  assert.deepEqual(adult.get, ['0 care mistakes', 'Fill Hunger and Happy meters 5+ times each']);
});

test('kid sickness follows the version: 40 percent only where the wiki says so', () => {
  const sickness = (id, field) => version(id).fields.find((f) => f.name === field).kid.needs.sickness;
  assert.match(sickness('pink-land', 'Land Field'), /^35%/);
  assert.match(sickness('jade-forest', 'Forest Field'), /^40%/);
  assert.match(sickness('jade-forest', 'Land Field'), /^35%/);
  assert.match(sickness('orange-tropics', 'Forest Field'), /^40%/);
  assert.match(sickness('neon-planets', 'Tamagotchi Planet'), /^40%/);
});

test('the same name keeps its own values in each version', () => {
  assert.equal(find('pink-land', 'Pochitchi').adult.get[0], '0-1 care mistakes');
  assert.equal(find('neon-planets', 'Pochitchi').adult.get[0], '6+ care mistakes');
  assert.equal(find('neon-planets', 'Pochitchi').young.name, 'Tama Young');
  assert.match(find('neon-planets', 'Pochitchi').adult.needs.sickness, /^30%/);
});

test('foods are found by their icon, also where the wiki uses two names', () => {
  assert.deepEqual(find('purple-sky', 'Papillotchi').young.foods, {
    type: 'Syrup', also: 'Honey', list: ['Flower Syrup', 'Honey Syrup', 'Flower Drops'],
  });
  // The leaf icon means a field elsewhere and a food on Neon Planets.
  assert.deepEqual(find('neon-planets', 'Okojotchi').young.foods.list, ['Big Meat', 'Carrot', 'Shredded Carrots']);
  // The Forest foods stand in the Jade Forest part of the page only.
  assert.deepEqual(find('white-glacier', 'Konkotchi').young.foods.list, ['Chashu Pork', 'Peking Meat', 'Warm Buns']);
});

// What the growth chart needs on top: icons, foods with their points, and how to get them.

const food = (type, name) => data.foods[type].find((f) => f.name === name);

test('each field has its icon, and each type of food too', () => {
  assert.deepEqual(data.versions.map((v) => v.fields.map((f) => f.icon)), [
    ['leaf', 'bubble', 'cloud'],
    ['bubble', 'cloud', 'leaf'],
    ['cloud', 'leaf', 'bubble'],
    ['bamboo', 'leaf', 'bubble'],
    ['hibiscus', 'snowflake', 'bamboo'],
    ['snowflake', 'hibiscus', 'bamboo'],
    ['Cosmic Planet', 'New Tamagotchi Planet', 'Tamagotchi Planet'],
  ]);
  // 9 fields, 27 types of food and 3 for care. Neon Planets uses the leaf, the bubble and the cloud again, for foods.
  assert.equal(Object.keys(data.icons).length, 39);
  assert.equal(new Set(Object.values(data.icons).map((i) => i.pictures[0])).size, 36);
  assert.deepEqual(['hunger', 'happiness', 'mistake', 'leaf', 'Land', 'Peking Meat'].map((i) => data.icons[i].pictures[0]), [
    'HungerCellIcon.png', 'HappyCellIcon.png', 'CareMissCellIcon.png', 'LandFieldCellIcon.png', 'LandFieldCellIcon.png', 'DuckCellIcon.png',
  ]);
});

test('every food of every type has its points and its way, the fewest points first', () => {
  const types = new Map(data.versions.flatMap((v) => groups(v)).filter((g) => g.young.foods).map((g) => [g.young.foods.type, g.young.foods.list]));
  assert.equal(types.size, 27);
  assert.deepEqual(Object.keys(data.foods).sort(), [...types.keys()].sort());
  for (const [type, names] of types) {
    const foods = data.foods[type];
    assert.deepEqual(foods.filter((f) => !f.way.lab).map((f) => f.name).sort(), [...names].sort(), type);
    assert.deepEqual(foods.map((f) => f.points), foods.map((f) => f.points).sort(), type);
  }
  assert.equal(Object.values(data.foods).flat().length, 95);
  const all = [...Object.values(data.foods).flat(), ...data.always];
  assert.equal(new Set(all.map((f) => f.pictures[0])).size, 87);
});

test('foods, points and ways read by hand', () => {
  assert.deepEqual(data.foods.Meat, [
    { name: 'Small Meat', points: 1, way: { egg: 'Land Field', at: ['volcano'], level: 1 }, pictures: ['03 SmallMeat Paradise sprite.png'] },
    { name: 'Big Meat', points: 2, way: { egg: 'Land Field', at: ['volcano'], level: 1 }, pictures: ['02 BigMeat Paradise sprite.png'] },
    { name: 'Steak', points: 4, way: { cook: 'Small Meat', level: 5, price: '600G', shopLevel: 6 }, pictures: ['20 Steak Paradise sprite.png'] },
  ]);
  // Other charts have these two the other way round. The wiki counts.
  assert.equal(food('Pomegranate', 'Persimmon').points, 2);
  assert.equal(food('Pomegranate', 'Pomegranate').points, 1);
  // The wiki names them Carrot, Beet and Northen Seafood on its other page.
  assert.deepEqual(food('Carrot', 'Carrots').way, { egg: 'Land Field', at: ['spring'], level: 1 });
  assert.deepEqual(food('Carrot', 'Shredded Carrots').way, { cook: 'Carrots', level: 5, price: '400G', shopLevel: 6 });
  assert.deepEqual(food('Red Berries', 'Borscht').way, { cook: 'Beets', level: 3, price: '700G', shopLevel: 3 });
  assert.equal(food('Northern Seafood', 'Northern Seafood').points, 2);
  // The points of Syrup stand under Honey, and the wiki writes the shop of Plankton Dumplings with a small letter.
  assert.equal(food('Syrup', 'Flower Syrup').points, 2);
  assert.deepEqual(food('Plankton', 'Plankton Dumplings').way, { cook: 'Meal Plankton', level: 5, price: '300G', shopLevel: 6 });
  // The same food counts for another type on Neon Planets, and its way is another one there.
  assert.deepEqual(food('Land', 'Big Meat').way, { egg: 'New Tamagotchi Planet', at: ['volcano'], level: 4 });
  assert.deepEqual(food('Fluffy', 'Rice Ball').way, { egg: 'Tamagotchi Planet', at: ['volcano', 'spring'], level: 6 });
  assert.deepEqual(food('Squiggle Ham', 'Invader Sandwich').way, { cook: 'Squiggle Ham', level: 3, price: '600G', shopLevel: 3 });
});

test('the foods of the Lab Tamas stand with their type, and Cereal takes the place of Pellets on one planet', () => {
  const labs = Object.entries(data.foods).flatMap(([type, foods]) => foods.filter((f) => f.way.lab).map((f) => [type, f.name, f.points, f.way]));
  assert.deepEqual(labs.sort((a, b) => a[1].localeCompare(b[1])), [
    ['Plankton', "Hors D'oeuvre", 4, { lab: 'Royal Kingdom', opened: 'Fall 2026', price: '300G' }],
    ['Peking Meat', 'Lion Platter', 4, { lab: 'Savanna Land', opened: 'Summer 2025', price: '440G' }],
    ['Carrot', 'Meerkat Hot Dog', 4, { lab: 'Savanna Land', opened: 'Summer 2025', price: '300G' }],
    ['Syrup', 'Poop Toast Set', 4, { lab: 'Poo Park', opened: 'Fall 2025', price: '193G' }],
    ['Chicken', 'Protein Salad', 4, { lab: 'Tamacho Camp', opened: 'Summer 2026', price: '260G' }],
  ]);
  assert.deepEqual(data.always, [
    { name: 'Pellets', on: null, pictures: ['01 Pellets Paradise sprite.png'] },
    { name: 'Cereal', on: 'Tamagotchi Planet', pictures: ['Cereal Paradise sprite.png'] },
  ]);
});

// A second, much simpler reading of the item list: one block of lines per food, looked at with plain searches.
test('points, way, price, level and picture of all 95 foods equal the wiki text', () => {
  const same = (name) => name.toLowerCase().replace('northen', 'northern').replace(/[^a-z]/g, '').replace(/ies?/g, 'y').replace(/s/g, '');
  const blocks = items.slice(0, items.indexOf('== Tamagotchi Lab Researcher Exclusive')).split('\n|-').filter((b) => /points? to [A-Z].* cell/.test(b));
  assert.equal(blocks.length, 95);
  let compared = 0;
  for (const [type, foods] of Object.entries(data.foods)) {
    for (const f of foods) {
      const cells = type === 'Syrup' ? ['Honey'] : [type];
      const hits = blocks.filter((b) => same(b.trim().split('\n')[0]) === same(f.name) && cells.some((c) => b.replace(/ +/g, ' ').includes(`+${f.points} point${f.points > 1 ? 's' : ''} to ${c} cell`)));
      assert.equal(hits.length, 1, `${type}, ${f.name}`);
      const [block] = hits;
      const w = f.way;
      const words = w.egg ? [`Egg Hunt`, w.egg, `(${w.at.map((x) => x[0].toUpperCase() + x.slice(1)).join(' & ')})`, `Level ${w.level}`]
        : w.cook ? [`|${w.price}`, `Level ${w.level} (Cooking)`, `Level ${w.shopLevel} (Lab Shop)`]
          : [`|${w.price}`, `|${w.lab} - ${w.opened}`];
      for (const part of [...words, `[[File:${f.pictures[0]}`]) assert.ok(block.includes(part), `${type}, ${f.name}: ${part}`);
      if (w.cook) assert.equal(same(block.match(/cook with (.+) x3/)[1]), same(w.cook), f.name);
      compared += 1;
    }
  }
  assert.equal(compared, 95);
});

test('an item list that changed its form stops the import and names the food', () => {
  const changed = (from, to) => {
    const text = items.replace(from, to);
    assert.notEqual(text, items);
    return () => readParadise(list, article, text);
  };
  assert.throws(changed('+2 points to Meat cell', '+2 for the Meat cell'), /points.*Big Meat/);
  assert.throws(changed('|Small Meat\n', '|Little Meat\n'), /Small Meat/);
  assert.throws(changed('|Egg Hunt in the Land Field (Volcano)', '|Dig in the Land Field'), /Big Meat.*Dig in the Land Field/);
  assert.throws(changed('|Egg Hunt in the Land Field (Volcano)', '|Egg Hunt in the Land Field (Lake)'), /Big Meat.*Lake/);
  assert.throws(changed('|Egg Hunt in the Land Field (Volcano)\n|Level 1', '|Egg Hunt in the Land Field (Volcano)\n|'), /Big Meat/);
  assert.throws(changed('|600G\n|Lab Shop', '|N/A\n|Lab Shop'), /Steak/);
  assert.throws(changed('* Level 5 (Cooking)', '* Level five (Cooking)'), /Steak/);
  assert.throws(changed('cook with Small Meat x3', 'cook with Tiny Meat x3'), /Steak.*Tiny Meat/);
  assert.throws(changed('|[[File:02 BigMeat Paradise sprite.png|center]]', '|'), /picture.*Big Meat/);
  assert.throws(changed('[[File:02 BigMeat Paradise sprite.png', '[[File:Placeholder.png'), /picture.*Big Meat/);
  assert.throws(changed('|Savanna Land - Summer 2025', '|Savanna Land'), /Lion Platter/);
  assert.throws(changed('replaces Pellets on Tamagotchi Planet', 'is tasty'), /Cereal|Pellets/);
  assert.throws(changed('with 5 points needed to obtain a single food cell', 'with points needed'), /points/);
  assert.throws(changed('!Obtain\n', '!Source\n'), /Obtain/);
  // A food for a type that no chart has would be left out without a word.
  assert.throws(changed('+2 points to Meat cell\n|-', '+2 points to Meat cell\n|-\n|Soup\n|[[File:Soup.png|center]]\n|N/A\n|Egg Hunt in the Land Field (Volcano)\n|Level 1\n|None\n| +1 Hunger<br><br>+1 point to Soup cell\n|-'), /Soup/);
});

test('a young form with more or fewer adults than the chart has room for stops the import', () => {
  const ratchi = list.slice(list.indexOf('|[[Ratchi]]'), list.indexOf('|-', list.indexOf('|[[Ratchi]]')));
  assert.throws(() => readParadise(list.replace(ratchi, `${ratchi}|-\n${ratchi.replace('[[Ratchi]]', '[[Newratchi]]')}`), article, items), /Roar Young.*5 adults/);
  assert.throws(() => readParadise(list.replace(`${ratchi}|-\n`, ''), article, items), /Roar Young.*3 adults/);
});

test('a lost icon stops the import', () => {
  const without = (from, to = '') => () => readParadise(list.replaceAll(from, to), article, items);
  assert.throws(without('[[File:CareMissCellIcon.png]]'), /icon.*mistake/);
  assert.throws(without('[[File:CareMissCellIcon.png', '[[File:Placeholder.png'), /icon.*mistake/);
  assert.throws(without('[[File:MeatCellIcon.png', '[[File:Placeholder.png'), /icon.*Meat/);
  assert.throws(without('4 leaf [[File:LandFieldCellIcon.png]] icons', '4 leaf icons'), /icon.*Land Field/);
});

test('the special character comes from the three young forms the wiki names', () => {
  const youngs = (id) => version(id).special.youngs.map((y) => y.name);
  assert.deepEqual(youngs('pink-land'), ['Roar Young', 'Toddle Young', 'Lick Young']);
  assert.deepEqual(youngs('white-glacier'), ['Roar Young', 'Glide Young', 'Toddle Young']);
  assert.deepEqual(youngs('neon-planets'), ['Piko Young', 'Slithr Young', 'Orbit Young']);
  for (const v of data.versions) {
    const barred = v.fields[0].groups.filter((g) => g.young.note.some((n) => n.startsWith(`Cannot evolve into ${v.special.adult.name}`)));
    assert.equal(barred.length, 1, v.name);
    assert.ok(!v.special.youngs.some((y) => y.name === barred[0].young.name), v.name);
  }
});

test('Bbmarutchi stands apart, and Neon Planets has none', () => {
  for (const v of data.versions) {
    assert.ok(!adults(v).some((p) => p.adult.name === 'Bbmarutchi'));
    if (v.id === 'neon-planets') assert.equal(v.cannotBreed, null);
    else assert.equal(v.cannotBreed.needs.hunger, 'Drops by one every 5 minutes');
  }
});

test('predator, prey and notes are kept', () => {
  assert.equal(find('neon-planets', 'Yukiusatchi').adult.role, 'Prey');
  assert.equal(find('pink-land', 'Gumax').adult.role, 'Predator');
  // The wiki says "No" there.
  assert.equal(find('pink-land', 'Mametchi').adult.role, 'Neutral');
  assert.deepEqual(find('purple-sky', 'Horhotchi').young.note, ['Flap Young is misnamed as "Chirp Young" on the device']);
});

// A second, much simpler reading of the same text: one block of lines per character.
test('the numbers of every adult equal the wiki text', () => {
  const parts = list.split(/^== (?!=)/m);
  const part = { 'pink-land': 2, 'blue-water': 2, 'purple-sky': 2, 'jade-forest': 3, 'orange-tropics': 4, 'white-glacier': 4, 'neon-planets': 5 };
  let compared = 0;
  for (const v of data.versions) {
    const blocks = parts[part[v.id]].split('=== Adult Stage').pop().split('===Adult Stage').pop().split('\n|-');
    for (const { adult, field } of groups(v).flatMap((g) => g.adults.map((a) => ({ adult: a, field: g.field })))) {
      const block = blocks.filter((b) => new RegExp(`^\\|\\[.*[|\\[ ]${adult.name}\\]`, 'm').test(b));
      assert.equal(block.length >= 1, true, `${v.name}, ${field.name}, ${adult.name}`);
      const hit = block.some((b) => {
        const n = b.match(/(\d+) minutes|(\d+)% chance/g).map((x) => parseInt(x, 10));
        const mine = [adult.needs.hunger, adult.needs.happiness, adult.needs.sickness].map((x) => parseInt(x.match(/\d+/)[0], 10));
        return n.join() === mine.join() && adult.get.every((g) => b.includes(g));
      });
      assert.ok(hit, `${v.name}, ${adult.name}`);
      compared += 1;
    }
  }
  assert.equal(compared, 336);
});

test('an empty cell becomes a gap, not a guess', () => {
  const cut = list.replace(
    "* '''Hunger''': Drops by one every 70 minutes\n* '''Happiness''': Drops by one every 60 minutes\n* '''Sickness''': 35% chance after care mistake\n|\n* 0 care mistakes\n* Fill Hunger and Happy meters 5+ times each\n",
    '|\n',
  );
  assert.notEqual(cut, list);
  const gap = readParadise(cut, article, items).versions[0].fields[0].groups[0].adults[0];
  assert.equal(gap.name, 'Meowtchi');
  assert.deepEqual(gap.needs, { hunger: null, happiness: null, sickness: null });
  assert.deepEqual(gap.get, []);
});

// Counted by hand in the saved copy: every row of the adults ends with Predator, Prey or No.
test('every field has as many prey, neutral ones and predators as the wiki text, and the special ones are neutral', () => {
  const count = (list) => ['Prey', 'Neutral', 'Predator'].map((r) => list.filter((a) => a.role === r).length).join(' ');
  const want = {
    'Land Field': '2 12 2', 'Water Field': '2 12 2', 'Sky Field': '2 12 2', 'Forest Field': '2 12 2', 'Tropical Field': '3 10 3', 'Ice Field': '3 10 3',
    'Cosmic Planet': '1 14 1', 'New Tamagotchi Planet': '1 15 0', 'Tamagotchi Planet': '0 15 1',
  };
  for (const v of data.versions) {
    for (const f of v.fields) assert.equal(count(f.groups.flatMap((g) => g.adults)), want[f.name], `${v.name}, ${f.name}`);
    assert.equal(v.special.adult.role, 'Neutral');
  }
});

test('only Bbmarutchi counts as neutral without a word on the wiki, any other empty cell is a gap', () => {
  for (const v of data.versions) if (v.cannotBreed) assert.equal(v.cannotBreed.role, 'Neutral', v.name);
  const row = "* '''Sickness''': 35% chance after care mistake\n|\n* 2-5 care mistakes\n|Predator\n";
  assert.ok(list.includes(row));
  const cut = readParadise(list.replace(row, row.replace('|Predator', '|')), article, items);
  const roles = cut.versions[0].fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((a) => [a.name, a.role]))).filter(([, r]) => r === null);
  assert.deepEqual(roles.length, 1);
  assert.throws(() => readParadise(list.replace('|Predator\n', '|Hunter\n'), article, items), /Hunter/);
});

test('a table the import cannot place stops it', () => {
  assert.throws(() => readParadise(list.replace('|Roar Species ', '|Rawr Species '), article, items), /Rawr/);
});

test('a wiki page that changed its form stops the import instead of leaving things out', () => {
  const changed = (from, to) => {
    const text = list.replaceAll(from, to);
    assert.notEqual(text, list);
    return () => readParadise(text, article, items);
  };
  assert.throws(changed('!Needs Rate', '!Needs'), /Needs Rate/);
  assert.throws(changed('!Predator or Prey?', '!Role'), /Predator or Prey/);
  assert.throws(changed('!Obtaining', '!How to get'), /Obtaining/);
  assert.throws(changed("'''Hunger''':", "'''Hunger:'''"), /Hunger/);
  assert.throws(changed("* '''Sickness''': 30%", "'''Sickness''': 30%"), /Sickness/);
  assert.throws(changed('* 0 care mistakes', '0 care mistakes'), /0 care mistakes/);
  assert.throws(changed('Meat: Obtained from', 'Meat: You get it from'), /foods.*Meat/);
  assert.throws(changed('icons in its Tama Cells\n|\n|-', 'symbols\n|\n|-'), /foods/);
});

test('a lost lifespan or a lost version stops the import too', () => {
  assert.throws(() => readParadise(list.replace("'''Kid''': 24-28", "'''Kid Stage''': 24-28"), article, items), /lifespan.*Kid/i);
  const reworded = article.replace('[[Manapatchi]] is the special character exclusive to this version', '[[Manapatchi]] is the exclusive special character');
  assert.notEqual(reworded, article);
  assert.throws(() => readParadise(list, reworded, items), /Manapatchi/);
});

test('data.js holds what the saved wiki copies say', () => {
  const root = new URL('../', import.meta.url);
  const json = (f) => JSON.parse(readFileSync(new URL(f, root), 'utf8'));
  const expected = dataFile({ list, article, items, search }, {
    version: json('package.json').version, ...json('source/read-on.json'),
  });
  assert.ok(readFileSync(new URL('data.js', root), 'utf8') === expected, 'Run npm run import');
});

test('the pictures are named after the characters and their fields, also in a copy without pictures', () => {
  const made = dataFile({ list, article, items, search }, { version: '9.9.9', readOn: '2026-01-02', myLab: '2026-01-02' });
  const { versions } = JSON.parse(made.slice(made.indexOf('{'), made.lastIndexOf(';')));
  const mametchi = versions[0].fields[0].groups.flatMap((g) => g.adults).find((a) => a.name === 'Mametchi');
  assert.equal(mametchi.picture, 'mametchi-front.webp');
  assert.equal(versions[6].special.adult.picture, 'mimimimitchi-front.webp');
  // Young forms of the same name look different on each field.
  const youngs = versions.flatMap((v) => v.fields.flatMap((f) => f.groups.map((g) => [f.name, g.young.name, g.young.picture])));
  assert.equal(new Set(youngs.map(([, , p]) => p)).size, new Set(youngs.map(([f, n]) => `${f} ${n}`)).size);
  assert.deepEqual(youngs.filter(([f, n]) => n === 'Roar Young' && /Land|Tropical/.test(f)).slice(0, 1), [['Land Field', 'Roar Young', 'roar-young-land-front.webp']]);
  assert.ok(!made.includes('"picture": null'));
});

test('a character without sprites has no picture, and the import names it', () => {
  const youngs = { young: { id: 'piko-young', name: 'Piko Young' }, adults: [{ id: 'mametchi', name: 'Mametchi' }, { id: 'newtchi', name: 'Newtchi' }] };
  const one = { id: 'land-kid', name: 'Land Kid' };
  const made = toyPictures({ versions: [{ baby: { id: 'babymarutchi', name: 'Babymarutchi' }, cannotBreed: null, fields: [{ name: 'Cosmic Planet', kid: one, groups: [youngs] }], special: { kid: one, adult: { id: 'gumax', name: 'Gumax' }, youngs: [] } }], myLab: { newcomers: [] } });
  assert.deepEqual(made.versions[0].fields[0].groups[0].adults.map((a) => a.picture), ['mametchi-front.webp', null]);
  assert.match(pictureReport(`window.TAMA = ${JSON.stringify(made)};`, null), /^Characters without sprites in source\/sprites\.json: Newtchi\. /);
});

test('the import names the characters without a picture, and the files that are missing', () => {
  const data = (picture) => `window.TAMA = ${JSON.stringify({ versions: [{ fields: [{ name: 'Land Field' }], baby: { name: 'Madeuptchi', picture } }] }, null, 1)};\n`;
  const skies = ['morning', 'morning-clouds', 'day', 'day-clouds', 'evening', 'night', 'night-clouds'].map((sky) => `land-field-${sky}.webp`);
  const signs = ['zzz.webp', 'plus.webp', 'cells.webp', 'dish.webp', 'floating.webp', 'nucleus.webp', 'nucleus-beak.webp', 'some-eyes.webp'];
  const all = [...signs, ...skies, 'a-front.webp', 'a-lies.webp', 'a-away.webp', 'a-sits.webp'];
  assert.equal(pictureReport(data('a-front.webp'), all), 'Characters without sprites in source/sprites.json: none. Missing in images: none.');
  assert.equal(pictureReport(data('a-front.webp'), all.filter((n) => n !== 'a-lies.webp')), 'Characters without sprites in source/sprites.json: none. Missing in images: a-lies.webp.');
  assert.equal(pictureReport(data(null), [...signs, ...skies.slice(1)]), 'Characters without sprites in source/sprites.json: Madeuptchi. Missing in images: land-field-morning.webp.');
  assert.equal(pictureReport(data('a-front.webp'), null), 'Characters without sprites in source/sprites.json: none. There is no images folder, so the app shows drawings.');
});

// Raised and queued characters are saved under the version and the character, such as pink-land/meowtchi. No place may get lost or change unseen.
const source = (f) => JSON.parse(readFileSync(new URL(`../source/${f}.json`, import.meta.url), 'utf8'));
const renamed = (text, from, to) => text.replaceAll(from, to);

test('every place of a character stands in the list of places, and none is gone from it', () => {
  const { places, gone } = source('places');
  assert.equal(places.length, 343 + 22);
  assert.equal(new Set([...places, ...gone]).size, places.length + gone.length);
  assert.ok(places.includes('pink-land/meowtchi') && places.includes('neon-planets/mimimimitchi'));
  // Bbmarutchi cannot be marked.
  assert.ok(!places.some((p) => p.endsWith('/bbmarutchi')));
  assert.doesNotThrow(() => checkPlaces(data, source('places')));
  const shown = readFileSync(new URL('../data.js', import.meta.url), 'utf8');
  assert.doesNotThrow(() => checkPlaces(JSON.parse(shown.slice(shown.indexOf('{'), shown.lastIndexOf(';'))), source('places')));
});

test('the import stops when the wiki has renamed, lost or added a character, and names it', () => {
  const now = (changed) => () => checkPlaces(withLab(readParadise(changed, article, items)), source('places'));
  assert.throws(now(renamed(list, 'Meowtchi', 'Nyantchi')), (e) => /Missing[^\n]*pink-land\/meowtchi/.test(e.message) && /New[^\n]*pink-land\/nyantchi/.test(e.message) && e.message.includes('same-as.json'));
  const { places, gone } = source('places');
  assert.throws(() => checkPlaces(data, { places: places.filter((p) => p !== 'jade-forest/mametchi'), gone }), /New[^\n]*jade-forest\/mametchi/);
  assert.throws(() => checkPlaces(data, { places: [...places, 'jade-forest/oldtchi'], gone }), /Missing[^\n]*jade-forest\/oldtchi/);
  assert.doesNotThrow(() => checkPlaces(data, { places, gone: [...gone, 'jade-forest/oldtchi'] }));
  // One that came back belongs into the list again.
  assert.throws(() => checkPlaces(data, { places: places.filter((p) => p !== 'jade-forest/mametchi'), gone: ['jade-forest/mametchi'] }), /jade-forest\/mametchi/);
  assert.throws(() => checkPlaces(data, { places: [...places, places[0]], gone }), /twice[^\n]*pink-land/);
});

test('a renamed character or version keeps its old place when it stands in same-as', () => {
  const other = renamed(list, 'Meowtchi', 'Nyantchi');
  // The form of the tropics has the name in its own.
  const same = { nyantchi: 'meowtchi', 'tropical-nyantchi': 'tropical-meowtchi' };
  const after = readParadise(other, article, items, same);
  assert.doesNotThrow(() => checkPlaces(withLab(after), source('places')));
  const one = after.versions[0].fields[0].groups.flatMap((g) => g.adults).find((a) => a.id === 'meowtchi');
  assert.equal(one.name, 'Nyantchi');
  const toy = readParadise(list, renamed(article, 'Pink Land', 'Rose Land'), items, { 'rose-land': 'pink-land' });
  assert.deepEqual([toy.versions[0].id, toy.versions[0].name], ['pink-land', 'Rose Land']);
  assert.doesNotThrow(() => checkPlaces(withLab(toy), source('places')));
});
