// Who comes out of the cells on the page Simulation. The cases were worked out by hand from the wiki, Bandai's manuals and the findings
// of players, not taken from grow.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const { TAMA, GROW } = vm.runInNewContext(`${read('data.js')}\nvar TAMA = window.TAMA;\n${read('grow.js')}\n({ TAMA, GROW })`, { window: {} });
const versionOf = (name) => TAMA.versions.find((v) => v.name === name);
const many = (n, kind, what) => Array.from({ length: n }, () => ({ kind, what: what ?? kind }));
// Foods are given by the young they lead to.
const cellsOf = (v, { fields = {}, foods = {}, balls = 0, suns = 0, misses = 0 }) => [
  ...Object.entries(fields).flatMap(([name, n]) => many(n, 'field', name)),
  ...Object.entries(foods).flatMap(([young, n]) => many(n, 'food', v.fields.filter((f) => fields[f.name] >= 4).flatMap((f) => f.groups).find((g) => g.young.name === young).young.foods.type)),
  ...many(balls, 'hunger'), ...many(suns, 'happiness'), ...many(misses, 'mistake'),
];
const grown = (version, given, turns) => {
  const v = versionOf(version);
  const { kid, young, adult } = GROW.of(v, cellsOf(v, given), turns);
  return [kid, young, adult].map((x) => x?.name ?? '?').join(', ');
};
const LAND = { 'Land Field': 4 };
const met = { met: true };
const CASES = [
  ['Pink Land', { fields: { 'Land Field': 3 } }, {}, '?, ?, ?'],
  ['Pink Land', { fields: { 'Land Field': 2, 'Water Field': 2 } }, {}, '?, ?, ?'],
  ['Pink Land', { fields: LAND }, {}, 'Land Kid, Sprout Young, Potsunentchi'],
  ['Pink Land', { fields: LAND, foods: { 'Roar Young': 1 }, balls: 5, suns: 5 }, {}, 'Land Kid, Roar Young, Meowtchi'],
  ['Pink Land', { fields: LAND, foods: { 'Roar Young': 1 }, balls: 4, suns: 6 }, {}, 'Land Kid, Roar Young, Pochitchi'],
  ['Pink Land', { fields: LAND, foods: { 'Roar Young': 1 }, balls: 6, suns: 6, misses: 1 }, {}, 'Land Kid, Roar Young, Pochitchi'],
  ['Pink Land', { fields: LAND, foods: { 'Toddle Young': 2, 'Lick Young': 1 }, balls: 5, suns: 5 }, {}, 'Land Kid, Toddle Young, Mametchi'],
  ['Pink Land', { fields: LAND, foods: { 'Toddle Young': 2, 'Lick Young': 2 }, balls: 5, suns: 5 }, {}, 'Land Kid, Sprout Young, Furawatchi'],
  ['Pink Land', { fields: LAND, foods: { 'Toddle Young': 1, 'Roar Young': 1, 'Lick Young': 2 }, misses: 2 }, {}, 'Land Kid, Lick Young, Elizardotchi'],
  ['Pink Land', { fields: LAND, foods: { 'Lick Young': 1 }, misses: 5 }, {}, 'Land Kid, Lick Young, Elizardotchi'],
  ['Pink Land', { fields: LAND, foods: { 'Lick Young': 1 }, misses: 6 }, {}, 'Land Kid, Lick Young, Heavytchi'],
  ['Pink Land', { fields: LAND, foods: { 'Roar Young': 1 }, misses: 3 }, met, 'Land Kid, Roar Young, Chodracotchi'],
  ['Pink Land', { fields: LAND, balls: 5, suns: 5 }, met, 'Land Kid, Sprout Young, Furawatchi'],
  ['Blue Water', { fields: LAND, foods: { 'Roar Young': 1 }, balls: 5, suns: 5 }, met, 'Land Kid, Roar Young, Meowtchi'],
  ['Blue Water', { fields: { 'Water Field': 4 }, foods: { 'Glide Young': 1 }, misses: 6 }, {}, 'Water Kid, Glide Young, Uruotchi'],
  ['Blue Water', { fields: { 'Water Field': 4 }, foods: { 'Leap Young': 1 }, misses: 6 }, {}, 'Water Kid, Leap Young, Beavertchi'],
  ['Neon Planets', { fields: { 'New Tamagotchi Planet': 4 }, balls: 5, suns: 5 }, {}, 'Newtama Kid, Forest Young, Lessapantchi'],
  ['Neon Planets', { fields: { 'New Tamagotchi Planet': 4 }, foods: { 'Land Young': 1 }, suns: 5 }, {}, 'Newtama Kid, Land Young, Okojotchi'],
  ['Neon Planets', { fields: { 'Tamagotchi Planet': 4 }, balls: 5, suns: 5 }, {}, 'Marutchi, Tama Young, Mametchi'],
  ['Neon Planets', { fields: { 'Tamagotchi Planet': 4 }, misses: 6 }, {}, 'Marutchi, Tama Young, Pochitchi'],
  ['Neon Planets', { fields: { 'Tamagotchi Planet': 4 }, foods: { 'Fluffy Young': 3, 'Curl Young': 1 }, balls: 5, suns: 5 }, {}, 'Marutchi, Fluffy Young, Neliatchi'],
  ['Neon Planets', { fields: { 'Tamagotchi Planet': 4 }, foods: { 'Fluffy Young': 1 }, balls: 5, suns: 5 }, met, 'Marutchi, Fluffy Young, Neliatchi'],
  ['Neon Planets', { fields: { 'Cosmic Planet': 4 }, foods: { 'Piko Young': 1 } }, met, 'Galaxy Kid, Piko Young, Mimimimitchi'],
];

test('the cells lead to the kid, the young and the adult that the sources name', () => {
  for (const [i, [version, given, turns, right]] of CASES.entries()) assert.equal(grown(version, given, turns), right, `case ${i + 1}`);
});

test('every field of every version gives its own kid, and without food its last young and the second adult', () => {
  for (const v of TAMA.versions) for (const f of v.fields) {
    const last = f.groups.find((g) => !g.young.foods);
    assert.equal(grown(v.name, { fields: { [f.name]: 4 } }), [f.kid, last.young, last.adults[1]].map((x) => x.name).join(', '), `${v.name}, ${f.name}`);
    for (const g of f.groups.filter((x) => x.young.foods)) {
      for (const [misses, place] of [[0, 1], [1, 1], [2, 2], [5, 2], [6, 3]]) {
        assert.equal(grown(v.name, { fields: { [f.name]: 4 }, foods: { [g.young.name]: 1 }, misses }), [f.kid, g.young, g.adults[place]].map((x) => x.name).join(', '), `${v.name}, ${g.young.name}, ${misses}`);
      }
    }
  }
});

test('after four hours without four cells of one field Bbmarutchi comes, which is not certain on Neon Planets', () => {
  for (const v of TAMA.versions) {
    const { end, unsure, kid } = GROW.of(v, many(3, 'field', v.fields[0].name), { late: true });
    assert.deepEqual([end.name, Boolean(unsure), kid], ['Bbmarutchi', v.name === 'Neon Planets', undefined], v.name);
    assert.equal(GROW.of(v, many(4, 'field', v.fields[0].name), { late: true }).end, undefined, v.name);
  }
});

test('a character of the Special Food comes on its own planet only, whatever else it got, and is not certain', () => {
  const neon = versionOf('Neon Planets');
  const guests = TAMA.myLab.newcomers.filter((n) => n.on === neon.id);
  assert.ok(guests.length);
  for (const guest of guests) for (const f of neon.fields) {
    const is = GROW.of(neon, [...many(4, 'field', f.name), ...many(6, 'mistake')], { guest, met: true });
    if (f.name !== guest.planet) { assert.notEqual(is.adult.id, guest.id); continue; }
    assert.deepEqual([is.adult.id, is.young.id, is.unsure, is.can], [guest.id, guest.young, true, false], guest.name);
  }
});

test('the special adult needs the first field and a food, and is not certain with care mistakes', () => {
  const v = versionOf('Jade Forest');
  const food = v.fields[0].groups.find((g) => g.young.foods).young.foods.type;
  const start = many(4, 'field', v.fields[0].name);
  const of = (cells) => { const { adult, can, unsure } = GROW.of(v, cells, met); return [adult.name === v.special.adult.name, can, Boolean(unsure)]; };
  assert.deepEqual(of([...start, ...many(1, 'food', food)]), [true, true, false]);
  assert.deepEqual(of([...start, ...many(1, 'food', food), ...many(1, 'mistake')]), [true, true, true]);
  assert.deepEqual(of(start), [false, false, false]);
});

test('a fifth field or food cell takes the place of the oldest, and there is no seventh of the others', () => {
  let cells = [];
  for (const what of ['Land Field', 'Water Field', 'Water Field', 'Water Field', 'Water Field']) cells = GROW.add(cells, 'field', what);
  assert.equal(cells.map((c) => c.what).join(), 'Water Field,Water Field,Water Field,Water Field');
  for (const what of ['Meat', 'Worm', 'Worm', 'Carrot', 'Carrot']) cells = GROW.add(cells, 'food', what);
  assert.equal(cells.filter((c) => c.kind === 'food').map((c) => c.what).join(), 'Worm,Worm,Carrot,Carrot');
  for (const kind of ['hunger', 'happiness', 'mistake']) {
    for (let i = 0; i < 8; i += 1) cells = GROW.add(cells, kind, kind);
    assert.equal(GROW.count(cells, kind), 6);
  }
});
