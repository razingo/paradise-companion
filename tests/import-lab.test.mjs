// What the import reads from the saved list of My Lab Tamagotchi, and from source/my-lab.json.
// The expected values were read by hand from the wiki page, not taken from the program.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkPlaces, dataFile, readAll } from '../scripts/import.mjs';
import { readParadise, readSearch } from '../scripts/read-wiki.mjs';

const text = (name) => readFileSync(new URL(`../source/${name}.txt`, import.meta.url), 'utf8');
const json = (name) => JSON.parse(readFileSync(new URL(`../source/${name}.json`, import.meta.url), 'utf8'));
const texts = { list: text('character-list'), article: text('article'), items: text('item-list'), search: text('my-lab-list') };
const paradise = readParadise(texts.list, texts.article, texts.items);
const by = json('my-lab');
const { myLab } = readAll(texts);
const place = (name) => myLab.places.find((p) => p.name === name);

test('Tama Search has eight places with four foods each, and a rare one at seven of them', () => {
  assert.deepEqual(myLab.places.map((p) => [p.name, p.foods.map((f) => f.name), p.rare]), [
    ['Land Field', ['Big Meat', 'Apples', 'Meal Bugs', 'Pellets'], 'chodracotchi'],
    ['Water Field', ['Seafood', 'Green Seaweed', 'Meal Shrimp', 'Pellets'], 'mermarintchi'],
    ['Sky Field', ['Whole Chicken', 'Cherries', 'Flower Syrup', 'Pellets'], 'yayacorntchi'],
    ['Forest Field', ['Chashu Pork', 'Bamboo Grass', 'Persimmon', 'Pellets'], 'tatsutchi'],
    ['Tropical Field', ['Tropical Steak', 'Tropical Fruits', 'Butterfly Snacks', 'Pellets'], 'manapatchi'],
    ['Ice Field', ['Frozen Meat', 'Northern Seafood', 'Beets', 'Pellets'], 'hobohorntchi'],
    ['Cosmic Planet', ['Sparkle Fruit', 'Squiggle Ham', 'Whirly Baumkuchen', 'Pellets'], 'mimimimitchi'],
    ['Tamagotchi Planet', ['Matsutake', 'TamaDonuts', 'Rice Ball', 'Cereal'], null],
  ]);
});

test('every character stands at the place and the food the wiki names, 150 in all, and Bbmarutchi apart', () => {
  // A second, much simpler reading of the page: one block of lines per character, below the headline of its place.
  let where = '';
  let attracted = 0;
  let rare = 0;
  for (const block of texts.search.split(/\n(?=\|-|===)/)) {
    where = block.match(/^===\s*(.+?)\s*===/m)?.[1] ?? where;
    const name = block.match(/^\|\[(?:\[(?!File:)(?:[^\]|]*\|)?|https:\S+ )([^\]]+)\]/m)?.[1];
    const food = block.match(/^\| ?Attracted by (.+?)\s*$/m)?.[1].replace('Chasu', 'Chashu');
    if (food) {
      const same = (x) => x.toLowerCase().replace(/[^a-z]/g, '').replace(/s$/, '');
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const foods = place(where).foods.filter((f) => f.who.includes(id));
      assert.deepEqual(foods.map((f) => same(f.name)), [same(food)], `${name}, ${where}`);
      attracted += 1;
    } else if (/^\|Obtained in a rare event/m.test(block)) {
      assert.equal(place(where).rare, name.toLowerCase());
      rare += 1;
    }
  }
  assert.deepEqual([attracted, rare], [150, 7]);
  assert.equal(myLab.places.flatMap((p) => p.foods.flatMap((f) => f.who)).length, 150);
  assert.equal(myLab.late, 'bbmarutchi');
});

test('the 22 new ones have their planet, their young form and the food that brings them', () => {
  assert.equal(myLab.newcomers.length, 22);
  const count = (key) => Object.fromEntries([...new Set(myLab.newcomers.map((n) => n[key]))].sort().map((x) => [x, myLab.newcomers.filter((n) => n[key] === x).length]));
  assert.deepEqual(count('planet'), { 'Cosmic Planet': 2, 'New Tamagotchi Planet': 17, 'Tamagotchi Planet': 3 });
  assert.deepEqual(count('on'), { 'neon-planets': 22 });
  assert.deepEqual(myLab.newcomers.find((n) => n.name === 'Zatchi'), {
    id: 'zatchi', name: 'Zatchi', on: 'neon-planets', planet: 'Cosmic Planet', young: 'piko-young', place: 'Cosmic Planet', food: 'Pellets', pictures: ['Zatchi My Lab.png'],
  });
});

test('a food that stands at two types counts for the one of its place', () => {
  assert.deepEqual(place('Land Field').foods[0].pictures, ['02 BigMeat Paradise sprite.png']);
});

test('a list of My Lab that changed its form stops the import and names the place', () => {
  const read = (from, to, planets = by) => {
    const changed = texts.search.replace(from, to);
    if (from) assert.notEqual(changed, texts.search);
    return () => readSearch(changed, paradise, planets);
  };
  assert.doesNotThrow(read('', ''));
  assert.throws(read('== List of Obtainable Characters ==', '== Characters =='), /List of Obtainable Characters/);
  assert.throws(read('===Land Field===', '===Desert Field==='), /Desert Field/);
  assert.throws(read('|Attracted by Big Meat', '|Lured by Big Meat'), /Land Field.*Lured by Big Meat/);
  assert.throws(read('|Attracted by Big Meat', '|Attracted by Soup'), /Land Field.*Soup/);
  assert.throws(read('[[Meowtchi]]', '[[Nyantchi]]'), /Nyantchi.*Land Field/);
  assert.throws(read('[[Meowtchi]]', '[[Pochitchi]]'), /Pochitchi.*twice/);
  assert.throws(read('fails early in Tama Search', 'is unlucky'), /ends early/);
  // The one name of a food that the page writes in another way.
  assert.throws(read(/Chasu Pork/g, 'Chashu Pork'), /corrected Chasu Pork/);
});

test('a new character without a planet, or a planet without its character, stops the import', () => {
  const read = (change) => { const planets = structuredClone(by); change(planets); return () => readSearch(texts.search, paradise, planets); };
  assert.throws(read((p) => { delete p.Zatchi; }), /Zatchi.*my-lab\.json/);
  assert.throws(read((p) => { p.Newtchi = p.Zatchi; }), /Newtchi/);
  assert.throws(read((p) => { p.Zatchi = ['Cosmic Planet', 'Land Young']; }), /Land Young.*Cosmic Planet.*Zatchi/);
});

test('the 22 have a place each on Neon Planets in the list of places, behind the ones from before', () => {
  const { places, gone } = json('places');
  const all = readAll(texts);
  assert.equal(places.length, 365);
  assert.deepEqual([...places.slice(343)].sort(), myLab.newcomers.map((n) => `neon-planets/${n.id}`).sort());
  assert.doesNotThrow(() => checkPlaces(all, { places, gone }));
  assert.throws(() => checkPlaces(all, { places: places.slice(0, 343), gone }), /New[^\n]*neon-planets\/zatchi/);
});

test('data.js holds the list with its pictures and the day it was read', () => {
  const made = dataFile(texts, { version: '9.9.9', readOn: '2026-01-02', myLab: '2026-01-03' });
  const { myLab: written } = JSON.parse(made.slice(made.indexOf('{'), made.lastIndexOf(';')));
  assert.equal(written.readOn, '2026-01-03');
  assert.equal(written.places[0].foods[0].picture, '02-bigmeat-paradise-sprite.webp');
  assert.equal(written.newcomers.find((n) => n.id === 'zatchi').picture, 'zatchi-my-lab.webp');
});
