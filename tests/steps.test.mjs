// The steps for every character on every device. What is right was written down by hand from the wiki, Bandai's manuals and the
// findings of players, not taken from steps.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const { TAMA, STEPS } = vm.runInNewContext(`${read('data.js')}\nvar TAMA = window.TAMA;\n${read('steps.js')}\n({ TAMA, STEPS })`, { window: {} });
const FIELDS = {
  'pink-land': ['Land Field', 'Water Field', 'Sky Field'],
  'blue-water': ['Water Field', 'Sky Field', 'Land Field'],
  'purple-sky': ['Sky Field', 'Land Field', 'Water Field'],
  'jade-forest': ['Forest Field', 'Land Field', 'Water Field'],
  'orange-tropics': ['Tropical Field', 'Ice Field', 'Forest Field'],
  'white-glacier': ['Ice Field', 'Tropical Field', 'Forest Field'],
  'neon-planets': ['Cosmic Planet', 'New Tamagotchi Planet', 'Tamagotchi Planet'],
};
const RARE = { 'pink-land': 'Chodracotchi', 'blue-water': 'Mermarintchi', 'purple-sky': 'Yayacorntchi', 'jade-forest': 'Tatsutchi', 'orange-tropics': 'Manapatchi', 'white-glacier': 'Hobohorntchi', 'neon-planets': 'Mimimimitchi' };
const PEACH = ['orange-tropics', 'white-glacier', 'neon-planets'];
// How one gets to the level that opens a field. For three devices only one source says it.
const opens = (v, nth) => (nth === 1 ? 'Level 4. You reach it when you start your second Tama, from a new egg or by breeding.'
  : `Level 6. ${PEACH.includes(v) ? 'One source says that you' : 'You'} reach level 5 when you change the ${v === 'neon-planets' ? 'planet' : 'field'} for the first time, and level 6 when your second Tama is an adult. That is for your third Tama at the earliest.`);
// What a stage says, steps and tips as one text.
const said = (life, name) => { const s = life.stages.find((x) => x.name === name); return [...s.steps, ...s.tips.map((t) => t.text ?? t)].join('\n'); };
const everyone = TAMA.versions.flatMap((v) => [
  ...v.fields.flatMap((f, nth) => f.groups.flatMap((g) => g.adults.map((a, place) => ({ v, f, nth, g, a, place })))),
  { v, f: v.fields[0], nth: 0, a: v.special.adult, rare: true },
  ...TAMA.myLab.newcomers.filter((n) => n.on === v.id).map((a) => ({ v, f: v.fields.find((f) => f.name === a.planet), nth: v.fields.findIndex((f) => f.name === a.planet), a, guest: true })),
]);

test('everybody one can raise has steps for all stages, with three tips at most and no gap', () => {
  assert.equal(everyone.length, 7 * 3 * 16 + 7 + 22);
  for (const { v, f, nth, a } of everyone) {
    const life = STEPS.of(v.id, a.id);
    const about = `${a.name} on ${v.name}`;
    assert.deepEqual([life.name, life.on, [...life.stages].map((s) => s.name).join()], [a.name, v.name, 'Before you start,Baby,Kid,Young'], about);
    assert.equal(f.name, FIELDS[v.id][nth], about);
    for (const { steps, tips } of life.stages) {
      assert.ok(steps.length && tips.length <= 3, about);
      for (const text of [...steps, ...tips.map((t) => t.text ?? t)]) {
        assert.doesNotMatch(text, /undefined|null|NaN| {2}|\ba [AEIOU]|\ban [^AEIOaeioh]|[\u2013\u2014]/, about);
        assert.match(text, /^[A-Z].*[.?]$/, about);
      }
    }
    const before = said(life, 'Before you start');
    assert.match(before, /check that the clock of your device is right/, about);
    if (nth) assert.ok(before.includes(`${v.id === 'neon-planets' ? 'Galaxy' : 'Planet'} ${opens(v.id, nth)}`), about);
    else assert.doesNotMatch(before, /opens at/, about);
    const baby = said(life, 'Baby');
    assert.ok(baby.includes(f.name) && baby.includes(`Now it is a ${f.kid.name}.`), about);
    assert.equal(baby.includes('SWITCH PLANETS'), v.id === 'neon-planets', about);
  }
});

test('the food makes exactly the one icon the young form needs, and what is given from then on counts for nothing', () => {
  for (const { v, f, g, a, rare } of everyone.filter((x) => !x.guest)) {
    const about = `${a.name} on ${v.name}`;
    const kid = said(STEPS.of(v.id, a.id), 'Kid');
    const young = rare ? v.special.youngs[0] : g.young;
    assert.match(kid, new RegExp(`becomes an? ${young.name}\\.`), about);
    assert.ok(kid.includes(`only ${f.name === 'Tamagotchi Planet' ? 'Cereal' : 'Pellets'} and snacks`), about);
    if (!young.foods) {
      assert.match(kid, /No food icon may come/, about);
      continue;
    }
    const foods = TAMA.foods[young.foods.type];
    const points = (name) => foods.find((x) => x.name === name)?.points;
    // The sources do not agree on which food of the Forest gives two points. Both of them twice is enough either way.
    if (f.name === 'Forest Field') {
      const [, one, two, icon] = kid.match(/Feed (.+) twice and (.+) twice\. That makes one (.+) icon/);
      assert.deepEqual([points(one) + points(two), icon], [3, young.foods.type], about);
      assert.match(kid, /foods\? Feed it until the icon comes, five times at most\. Or .+ twice, once you can cook/, about);
      continue;
    }
    const [, twice, once, icon] = kid.match(/Feed (.+) twice and (.+) once\. That makes one (.+) icon/);
    assert.deepEqual([2 * points(twice) + points(once), icon], [5, young.foods.type], about);
    const [, three, five, dish] = kid.match(/foods\? (.+) three times or (.+) five times also makes an icon\. Or (.+) twice, once you can cook/);
    assert.ok(3 * points(three) >= 5 && 5 * points(five) === 5 && 2 * points(dish) >= 5, about);
  }
});

test('the care leads to the adult: none, one, two to five, or six and more mistakes', () => {
  for (const { v, a, place } of everyone.filter((x) => x.g)) {
    const about = `${a.name} on ${v.name}`;
    assert.match(a.get.join(' '), [/^0 care/, /^0-1 care/, /^2-5 care/, /^6\+ care/][place], about);
    const life = STEPS.of(v.id, a.id);
    const [kid, young] = [said(life, 'Kid'), said(life, 'Young')];
    const both = `${kid}\n${young}`;
    if (place === 0) assert.ok(/Answer every call/.test(kid) && /at least five times each/.test(young) && /at least five rice balls, at least five suns and no swirl/.test(young), about);
    if (place === 1) assert.ok(/never fill hunger to the top/.test(kid) && /kid and young counted together/.test(kid) && /at most one swirl and at most four rice balls/.test(young) && /keep the suns at four or fewer/.test(young), about);
    if (place === 2) assert.ok(/collect three care mistakes/.test(kid) && /Three swirls are there\? Then fill happiness again and answer every call/.test(kid) && /two to five swirls/.test(young) && /does not become six/.test(young), about);
    if (place === 3) assert.ok(/collect six care mistakes/.test(kid) && /Six swirls are there\?/.test(kid) && /You need six swirls/.test(young), about);
    assert.equal(/you can hire a sitter/.test(both), place === 0, about);
    assert.equal(/One source says that .* leave early/.test(both), place === 0 && ['pink-land', 'blue-water', 'purple-sky'].includes(v.id), about);
    assert.equal(/takes one care mistake away/.test(both), PEACH.includes(v.id) && place !== 1, about);
  }
});

test('the rare one needs two other versions, and one from My Lab its Special Food twice and an open planet first', () => {
  for (const { v, f, nth, a, rare, guest } of everyone.filter((x) => !x.g)) {
    const about = `${a.name} on ${v.name}`;
    const life = STEPS.of(v.id, a.id);
    const [before, kid, young] = ['Before you start', 'Kid', 'Young'].map((name) => said(life, name));
    if (rare) {
      assert.equal(a.name, RARE[v.id]);
      const [, one, two] = before.match(/two other versions, for example (.+) and (.+)\. A second/);
      assert.ok(one !== two && ![one, two].includes(v.name) && [one, two].every((n) => TAMA.versions.some((x) => x.name === n)), about);
      assert.match(young, /PLAYDATE[^]*Do the same with the second one/, about);
      for (const y of v.special.youngs) assert.ok(kid.includes(y.name), about);
    }
    if (guest) {
      const at = (words) => life.stages[0].steps.findIndex((s) => s.includes(words));
      assert.ok(at(`Meet ${a.name} on My Lab. In Tama Search it can come to ${a.food}`) >= 0 && at('Meet') < at('Docking Simulator') && at('Docking Simulator') < at('as Special Food'), about);
      if (nth) assert.ok(at('opens at') === 0 && life.stages[0].steps[at('as Special Food')].endsWith(`Do this only when ${f.name} is open.`), about);
      assert.ok(/Give it the Special Food\./.test(kid) && kid.includes(`Stay on ${f.name}.`) && /Special Food again/.test(young) && /not certain/.test(young), about);
    }
  }
});
