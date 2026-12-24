// My Lab and its 22 new characters in the save: ticking, marking, counting, the filter, and saves of older versions.
import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { entry, faults, openSaves, page, root, saveOf, VERSIONS } from './saves.mjs';

let s;
before(async () => { s = await openSaves(); });
after(async () => { await s?.close(); });
beforeEach(async () => { await s.fresh(); });

const run = (what) => s.browser.run(what);
const old = join(root, 'tests/saves/1.5.2.json');
const inOld = () => JSON.parse(readFileSync(old, 'utf8')).entries;
const sift = (what) => run(`document.querySelector('[data-sift="${what}"]').click()`);
const guests = () => run('[...document.querySelectorAll(".guests .tile")].filter((t) => t.offsetHeight).map((t) => t.dataset.who)');

test('My Lab can be ticked like a version, stays ticked and comes first', async () => {
  assert.equal(await run('document.querySelector(\'[data-own="my-lab"]\').getAttribute("aria-label")'), 'I have My Lab Tamagotchi');
  await s.press('[data-own="my-lab"]');
  assert.deepEqual(await s.values(), { 'device/my-lab': true });
  await s.browser.reload();
  assert.deepEqual([await s.ticked(), await s.order()], [['my-lab'], ['my-lab', ...VERSIONS]]);
  assert.deepEqual(faults(s.browser), []);
});

test('My Lab alone changes nothing in the calendar', async () => {
  const end = await s.browser.clock('2026-06-19T08:00', 'Europe/Warsaw');
  await s.browser.open(page);
  const before = await s.said('#next');
  assert.match(before, /Meteor shower/);
  await s.press('[data-own="my-lab"]');
  assert.equal(await s.said('#next'), before);
  await s.press('[data-own="neon-planets"]');
  const neon = await s.said('#next');
  await s.press('[data-own="my-lab"]');
  assert.equal(await s.said('#next'), neon);
  await end();
});

test('a new one can be a favourite and raised, and counts apart from the 49 of Neon Planets', async () => {
  await s.browser.open(`${page}#neon-planets/zatchi`);
  assert.equal(await s.said('.mine'), 'Favourite Raised on Neon Planets Queue');
  await s.press('[data-mark="fav"]');
  await s.press('[data-mark="had"]');
  assert.deepEqual(await s.values(), { 'favourite/zatchi': true, 'raised/neon-planets/zatchi': true });
  await s.browser.open(`${page}#neon-planets`);
  assert.deepEqual([await run('document.querySelectorAll(".far").length'), await s.said('.far'), await s.said('.far.less')], [2, 'You raised 0 of 49', 'and 1 of 22 from My Lab']);
  assert.match(await s.said('.guests'), /1 of 2 raised/);
  await s.browser.open(`${page}#all-fields`);
  assert.deepEqual([await s.said('.far'), await s.said('.far.less')], ['You raised 0 of 129', 'and 1 of 22 from My Lab']);
  await s.browser.open(`${page}#my-lab`);
  assert.equal(await s.said('#lab-new .far'), 'You raised 1 of 22');
  await s.browser.open(`${page}#pink-land`);
  assert.equal(await run('document.querySelectorAll(".far").length'), 1);
});

test('the filter knows the new ones, and Missing shows them only to somebody who has My Lab', async () => {
  await s.put('save-1', saveOf({ 'raised/neon-planets/zatchi': entry(true, 5), 'favourite/pooptchi': entry(true, 5) }));
  await s.browser.open(`${page}#neon-planets`);
  await sift('favourite');
  assert.deepEqual(await guests(), ['pooptchi']);
  await sift('all');
  await sift('raised');
  assert.deepEqual(await guests(), ['zatchi']);
  await sift('raised');
  assert.deepEqual(await guests(), [], 'without My Lab nobody misses them');
  await run('setDevice("my-lab", true); queue');
  await s.browser.open(`${page}#neon-planets`);
  await sift('all');
  await sift('raised');
  await sift('raised');
  assert.equal((await guests()).length, 21);
  // Nobody knows yet who is prey and who is a predator.
  await sift('all');
  await sift('kind');
  assert.deepEqual(await guests(), []);
});

test('somebody without My Lab can have raised everybody on Neon Planets', async () => {
  await s.put('save-1', saveOf(Object.fromEntries((await run('adultsOf(TAMA.versions[6]).map((a) => a.id)')).map((id) => [`raised/neon-planets/${id}`, entry(true, 5)]))));
  await s.browser.open(`${page}#neon-planets`);
  assert.deepEqual([await s.said('.far'), await s.said('.far.less')], ['You raised 49 of 49', 'and 0 of 22 from My Lab']);
  await sift('all');
  await sift('raised');
  await sift('raised');
  assert.equal(await run('[...document.querySelectorAll(".card, .tile")].filter((c) => c.offsetHeight).length'), 0);
  assert.match(await s.said('.nobody'), /raised/);
});

test('a save of 1.5.2 opens as it was, and stays whole when something of My Lab comes in', async () => {
  const was = { app: 'paradise-companion', format: 1, entries: inOld() };
  await s.put('save-1', was);
  await s.browser.open(page);
  assert.deepEqual(await s.ticked(), ['neon-planets']);
  assert.deepEqual(await s.kept('save-1'), was);
  await s.press('[data-own="my-lab"]');
  const { 'device/my-lab': added, ...rest } = (await s.kept('save-1')).entries;
  assert.equal(added.value, true);
  assert.deepEqual(rest, was.entries);
});

test('a whole save file of 1.5.2 takes My Lab and the 22 out of the app, the window names them, and Undo brings them back', async () => {
  // This file was written by 1.5.2 and stays as it is for good.
  const mine = { ...inOld(), 'device/my-lab': entry(true, 5), 'favourite/zatchi': entry(true, 5), 'raised/neon-planets/pooptchi': entry(true, 5) };
  await s.put('save-1', saveOf(mine));
  await s.browser.open(page);
  await s.bring(old);
  assert.match(await s.said('dialog'), /Your devices My Lab Tamagotchi Yes No Favourites Zatchi Yes No Raised on Neon Planets Pooptchi Yes No/);
  await s.press('[data-keep="ask-file"]');
  await s.press('[data-keep="yes"]');
  const on = async () => Object.entries(await s.values()).filter(([, v]) => v === true).map(([k]) => k).sort();
  assert.deepEqual(await on(), ['device/neon-planets', 'favourite/meowtchi', 'raised/neon-planets/mametchi', 'raised/pink-land/meowtchi']);
  await s.press('[data-keep="undo"]');
  assert.deepEqual(await on(), ['device/my-lab', 'device/neon-planets', 'favourite/meowtchi', 'favourite/zatchi', 'raised/neon-planets/mametchi', 'raised/neon-planets/pooptchi', 'raised/pink-land/meowtchi']);
});

test('what an earlier version kept for later counts now', async () => {
  // 1.5.2 keeps what a file of 1.6.0 has and it does not know.
  await s.put('save-1', saveOf({ ...inOld(), 'device/my-lab': entry(true, 5), 'raised/neon-planets/zatchi': entry(true, 5) }));
  await s.browser.open(page);
  assert.deepEqual(await s.ticked(), ['neon-planets', 'my-lab']);
  await s.browser.open(`${page}#neon-planets`);
  assert.equal(await s.said('.far.less'), 'and 1 of 22 from My Lab');
});
