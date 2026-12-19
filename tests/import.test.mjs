// What the import reads from the saved wiki text.
// The expected values were read by hand from the wiki page, not taken from the program.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readParadise } from '../scripts/read-wiki.mjs';
import { dataFile, pictureReport } from '../scripts/import.mjs';

const read = (name) => readFileSync(new URL(`../source/${name}.txt`, import.meta.url), 'utf8');
const list = read('character-list');
const article = read('article');
const data = readParadise(list, article);

const version = (id) => data.versions.find((v) => v.id === id);
const groups = (v) => v.fields.flatMap((f) => f.groups.map((g) => ({ ...g, field: f })));
const adults = (v) => groups(v).flatMap((g) => g.adults.map((adult) => ({ adult, young: g.young, kid: g.field.kid })));
const find = (id, name) => adults(version(id)).find((p) => p.adult.name === name);

test('there are seven versions with their fields, start field first', () => {
  assert.deepEqual(
    data.versions.map((v) => [v.name, v.fields.map((f) => f.name), v.special.adult.name]),
    [
      ['Pink Land', ['Land Field', 'Sky Field', 'Water Field'], 'Chodracotchi'],
      ['Blue Water', ['Water Field', 'Land Field', 'Sky Field'], 'Mermarintchi'],
      ['Purple Sky', ['Sky Field', 'Water Field', 'Land Field'], 'Yayacorntchi'],
      ['Jade Forest', ['Forest Field', 'Land Field', 'Water Field'], 'Tatsutchi'],
      ['Orange Tropics', ['Tropical Field', 'Ice Field', 'Forest Field'], 'Manapatchi'],
      ['White Glacier', ['Ice Field', 'Tropical Field', 'Forest Field'], 'Hobohorntchi'],
      ['Neon Planets', ['Cosmic Planet', 'New Tamagotchi Planet', 'Tamagotchi Planet'], 'Mimimimitchi'],
    ],
  );
  assert.equal(version('neon-planets').unlocks, 'the Tama Galaxy levels up');
  assert.equal(version('pink-land').unlocks, 'the planet levels up');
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

test('only the first three versions say how many points make a food icon', () => {
  assert.deepEqual(data.versions.filter((v) => v.foodPoints).map((v) => v.id), ['pink-land', 'blue-water', 'purple-sky']);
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
  assert.equal(find('pink-land', 'Mametchi').adult.role, null);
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
  const gap = readParadise(cut, article).versions[0].fields[0].groups[0].adults[0];
  assert.equal(gap.name, 'Meowtchi');
  assert.deepEqual(gap.needs, { hunger: null, happiness: null, sickness: null });
  assert.deepEqual(gap.get, []);
});

test('a table the import cannot place stops it', () => {
  assert.throws(() => readParadise(list.replace('|Roar Species ', '|Rawr Species '), article), /Rawr/);
});

test('a wiki page that changed its form stops the import instead of leaving things out', () => {
  const changed = (from, to) => {
    const text = list.replaceAll(from, to);
    assert.notEqual(text, list);
    return () => readParadise(text, article);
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
  assert.throws(() => readParadise(list.replace("'''Kid''': 24-28", "'''Kid Stage''': 24-28"), article), /lifespan.*Kid/i);
  const reworded = article.replace('[[Manapatchi]] is the special character exclusive to this version', '[[Manapatchi]] is the exclusive special character');
  assert.notEqual(reworded, article);
  assert.throws(() => readParadise(list, reworded), /Manapatchi/);
});

test('data.js holds what the saved wiki copies say', () => {
  const root = new URL('../', import.meta.url);
  const json = (f) => JSON.parse(readFileSync(new URL(f, root), 'utf8'));
  const expected = dataFile({ list, article }, {
    version: json('package.json').version, readOn: json('source/read-on.json').readOn,
  });
  assert.ok(readFileSync(new URL('data.js', root), 'utf8') === expected, 'Run npm run import');
});

test('the names of the pictures come from the wiki text, also in a copy without pictures', () => {
  const made = dataFile({ list, article }, { version: '9.9.9', readOn: '2026-01-02' });
  const { versions } = JSON.parse(made.slice(made.indexOf('{'), made.lastIndexOf(';')));
  const mametchi = versions[0].fields[0].groups.flatMap((g) => g.adults).find((a) => a.name === 'Mametchi');
  assert.equal(mametchi.picture, 'mametchi-paradise.webp');
  // The wiki has only a placeholder as its drawing, so its picture from the toy's screen is named.
  assert.equal(versions[6].special.adult.picture, 'mimimimitchi-paradise-sprite.webp');
  assert.ok(!made.includes('"picture": null'));
});

test('the import names the characters without a picture, and the files that are missing', () => {
  const data = (picture) => `window.TAMA = ${JSON.stringify({ versions: [{ fields: [{ name: 'Land Field' }], baby: { name: 'Madeuptchi', picture } }] }, null, 1)};\n`;
  assert.equal(pictureReport(data('a.webp'), ['a.webp', 'land-field.webp']), 'Characters without a picture on the wiki: none. Missing in images: none.');
  assert.equal(pictureReport(data(null), []), 'Characters without a picture on the wiki: Madeuptchi. Missing in images: land-field.webp.');
  assert.equal(pictureReport(data('a.webp'), null), 'Characters without a picture on the wiki: none. There is no images folder, so the app shows drawings.');
});
