// The sky and the sleepers when their pictures are missing or late, and the pictures of the toy.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { picturesOf } from '../scripts/import.mjs';
import { openBrowser } from './browser.mjs';
import { openSky, page, read, pictures, SKY, DRAW, slowly, STILL, alone } from './sky.mjs';

const at = (words) => new Date(`2026-12-20T${words}`);
let browser, when;
before(async () => { ({ browser, when } = await openSky()); });
after(async () => { await browser?.close(); });

test('the card All fields turns to night only together with its kid', { skip: pictures }, async () => {
  // Only the sky of the night can come, then only the sleeping kid.
  await Promise.all([[['*-lies.webp', '*-away.webp', '*-sits.webp'], [true, false]], [['*-night.webp', '*-night-clouds.webp'], [false, true]], [['*-night.webp', '*-night-clouds.webp'], [false, true], 'drawn']].map(async ([urls, others, drawn]) => {
    const own = await openBrowser();
    try {
      await own.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      // Enough time before the night for a busy computer to open the page and hold the pictures back.
      await own.clock('2026-12-20T18:59:48');
      await own.size(1200, 800);
      await own.open(page);
      await own.send('Network.enable');
      await own.send('Network.setBlockedURLs', { urls });
      if (drawn) await own.run(`{ ${DRAW} drawKid(document.querySelector('.walker')); }`);
      const look = '[SKY.isNight(), ...[".everyone", ".land:not(.everyone)"].flatMap((q) => { const e = document.querySelector(q); return [e.querySelector(".ground.in img.scene, :scope > img.scene, .scene").src.includes("-night"), Boolean(e.querySelector(".asleep"))]; })]';
      assert.equal(await own.run('SKY.isNight()'), false, 'the pictures were held back too late');
      await own.run('new Promise((r) => { const wait = setInterval(() => { if (SKY.isNight()) { clearInterval(wait); setTimeout(r, 2000); } }, 50); })');
      assert.deepEqual(await own.run(look), [true, false, false, ...others], `${urls[0]} ${drawn ?? ''}`);
      await own.send('Network.setBlockedURLs', { urls: [] });
      assert.deepEqual(await own.run(`dispatchEvent(new Event('online')); new Promise((r) => setTimeout(r, 1000)).then(() => ${look})`), [true, true, true, true, true], urls[0]);
    } finally { await own.close(); }
  }));
});

test('where the pictures never come, everybody falls asleep and wakes up all the same', async () => {
  await Promise.all([['18:59:57', true], ['05:59:57', false]].map(async ([clock, asleep]) => {
    const own = await openBrowser();
    try {
      await own.send('Network.enable');
      await own.send('Network.setBlockedURLs', { urls: ['*.webp'] });
      await own.clock(`2026-12-20T${clock}`);
      await own.size(1200, 800);
      await own.open(page);
      const count = '[document.querySelectorAll(".places .resident, .land .resident").length > 5, document.querySelectorAll("#page .resident:not(.asleep)").length, document.querySelectorAll("#page .asleep").length, Boolean(document.querySelector(".walker .asleep"))]';
      await own.run('new Promise((r) => setTimeout(r, 500))');
      const [many, awake, sleepers, kid] = await own.run(`new Promise((r) => setTimeout(r, 5000)).then(() => ${count})`);
      assert.deepEqual([many, asleep ? awake : sleepers, kid], [true, 0, asleep], clock);
    } finally { await own.close(); }
  }));
});

test('drawings get their pictures back with the internet, by day and at night, and until then they stay as they are', { skip: pictures }, async () => {
  await Promise.all(['12:00:00', '21:00:00'].map((moment) => alone(moment, true, async (own) => {
    await own.send('Network.enable');
    await own.send('Network.setBlockedURLs', { urls: ['*.webp'] });
    // The field of the card with its kid, only the kid of one tile, only the field of another.
    const tiles = 'const card = document.querySelector(".everyone"); const [one, two] = document.querySelectorAll(".land:not(.everyone)");';
    await own.run(`{ ${DRAW} ${tiles} drawField(card); drawKid(card.querySelector('.walker')); drawKid(one); drawField(two); window.old = [...document.querySelectorAll('.lands svg.face, .lands svg.scene')]; window.place = card.querySelector('.ground.in .scene').dataset.place; }`);
    await own.run('turnSky(); new Promise((r) => setTimeout(r, 1000))');
    assert.deepEqual(await own.run('[old.length, old.filter((e) => e.isConnected).length]'), [4, 4], moment);
    await own.send('Network.setBlockedURLs', { urls: [] });
    const seen = await own.run(`dispatchEvent(new Event('online')); new Promise((r) => setTimeout(r, 1500)).then(() => { ${tiles} return {
      drawings: document.querySelectorAll('.lands svg.face, .lands svg.scene').length, place: card.querySelector('.ground.in img.scene')?.dataset.place === place,
      asleep: [card, one, two].map((e) => Boolean(e.querySelector('.asleep img.face'))), kids: document.querySelectorAll('.lands img.face').length === document.querySelectorAll('.lands .resident').length,
      skies: [...document.querySelectorAll('.lands .ground.in img.scene, .land:not(.everyone) img.scene')].every((i) => i.src.includes(SKY.isNight() ? '-night' : '-day')) }; })`);
    const night = moment === '21:00:00';
    assert.deepEqual(seen, { drawings: 0, place: true, asleep: [night, night, night], kids: true, skies: true }, moment);
    // Nothing is made anew once all is there.
    assert.equal(await own.run(`(() => { const all = [...document.querySelectorAll('.lands .resident, .lands .scene')]; turnSky(); return new Promise((r) => setTimeout(r, 500)).then(() => all.every((e) => e.isConnected)); })()`), true);
    // Somebody without a picture stays the same drawing.
    assert.equal(await own.run(`{ ${DRAW} const box = document.querySelector('.land:not(.everyone) .resident'); box.dataset.picture = ''; drawKid(box); window.drawn = box.querySelector('svg.face'); } turnSky(); new Promise((r) => setTimeout(r, 500)).then(() => drawn.isConnected)`), true);
  })));
});

test('a sky or a sign of sleep that did not come at first comes with the internet, and the sleepers lie as they lay', { skip: pictures }, async () => {
  await Promise.all([['*-night.webp', '*-night-clouds.webp'], ['*zzz.webp']].map(async (urls) => {
    const own = await openBrowser();
    try {
      await own.send('Emulation.setEmulatedMedia', STILL);
      await own.send('Network.enable');
      await own.send('Network.setBlockedURLs', { urls });
      await own.clock('2026-12-20T21:00:00');
      await own.size(1200, 800);
      await own.open(page);
      const look = `(() => { const tiles = [...document.querySelectorAll('.lands > a')].map((a) => a.querySelector('.ground.in') ?? a);
        return [tiles.every((t) => t.querySelector('img.scene')?.src.includes('-night')), document.querySelectorAll('.lands .zzz svg').length === 0, tiles.length > 5]; })()`;
      const sky = urls.length === 2;
      assert.deepEqual(await own.run(`new Promise((r) => setTimeout(r, 1500)).then(() => { window.kids = [...document.querySelectorAll('.lands .asleep img.face')]; return ${look}; })`), [!sky, sky, true], urls[0]);
      await own.send('Network.setBlockedURLs', { urls: [] });
      assert.deepEqual(await own.run(`dispatchEvent(new Event('online')); new Promise((r) => setTimeout(r, 1500)).then(() => [...${look}, kids.length > 5 && kids.every((k) => k.isConnected)])`), [true, true, true, true], urls[0]);
    } finally { await own.close(); }
  }));
});

test('a drawing that still waits for its picture falls asleep at 19 all the same', { skip: pictures }, () => alone('18:59:56', true, async (own) => {
  await own.run(`{ ${DRAW} ${slowly(15000)} const card = document.querySelector('.everyone'); drawField(card); drawKid(card.querySelector('.walker')); drawKid(document.querySelector('.land:not(.everyone)')); turnSky(); }`);
  assert.deepEqual(await own.run('new Promise((r) => setTimeout(r, 7000)).then(() => [SKY.isNight(), Boolean(document.querySelector(".walker .asleep")), Boolean(document.querySelector(".land:not(.everyone) .asleep"))])'), [true, true, true]);
}));

test('a picture that comes late never brings a field back that the card has left', { skip: pictures }, () => alone('12:00:00', false, async (own) => {
  await own.run(`{ ${DRAW} ${slowly(11000)} drawField(document.querySelector('.everyone')); turnSky(); }`);
  const shown = await own.run(`(async () => {
    const seen = [];
    for (let n = 0; n < 170; n += 1) {
      const { place } = document.querySelector('.everyone .ground.in .scene').dataset;
      if (seen.at(-1) !== place) seen.push(place);
      await new Promise((r) => setTimeout(r, 100));
    }
    return seen;
  })()`);
  assert.ok(shown.length > 1, shown.join());
  assert.equal(new Set(shown).size, shown.length, shown.join());
}));

test('the website with drawings only asks for no picture when the sky turns', async () => {
  const own = await openBrowser();
  try {
    await own.onEveryPage('Object.defineProperty(window, "TAMA", { get() { return this.tama; }, set(v) { v.drawn = true; this.tama = v; } });');
    await own.clock('2026-12-20T18:59:58');
    await own.open(page);
    const seen = await own.run(`(async () => {
      let asked = 0; const Before = Image; window.Image = function () { asked += 1; return new Before(); };
      turnSky();
      await new Promise((r) => setTimeout(r, 4000));
      const all = [...document.querySelectorAll('#page .resident')];
      turnSky();
      await new Promise((r) => setTimeout(r, 300));
      return [asked, all.filter((e) => !e.isConnected).length, document.querySelectorAll('#page img.scene, #page img.face').length, document.querySelectorAll('#page .resident:not(.asleep)').length];
    })()`);
    assert.deepEqual(seen, [0, 0, 0, 0]);
  } finally { await own.close(); }
});

test('no walk begins on the card All fields at night, also while the pictures of the night cannot come', { skip: pictures }, async () => {
  const own = await openBrowser();
  try {
    // Time enough to open the page and to block the pictures before the night begins, also on a slow computer.
    await own.clock('2026-12-20T18:59:55');
    await own.size(1200, 800);
    await own.open(page);
    await own.send('Network.enable');
    await own.send('Network.setBlockedURLs', { urls: ['*.webp'] });
    assert.equal(await own.run('SKY.isNight()'), false);
    const seen = await own.run(`(async () => {
      const walker = document.querySelector('.walker'); let walks = 0;
      const wait = () => new Promise((r) => setTimeout(r, 100));
      // A walk that began by day may come to its end first.
      for (let n = 0; n < 200 && (!SKY.isNight() || walker.matches('.there')); n += 1) await wait();
      for (let n = 0; n < 60; n += 1) {
        await wait();
        if (walker.matches('.there')) walks += 1;
      }
      return [SKY.isNight(), walker.dataset.look.startsWith('night'), walks];
    })()`);
    assert.deepEqual(seen, [true, false, 0]);
  } finally { await own.close(); }
});

test('without internet at 19 the page stays as it is, and falls asleep once the internet is back', { skip: pictures }, async () => {
  await when('2026-12-20T18:59:58', '#field/land-field', async () => {
    const look = () => browser.run('[document.querySelectorAll("#page .resident img.face").length, document.querySelectorAll("#page .resident svg.face").length, document.querySelectorAll("#page .asleep").length, document.querySelector(".field img.scene").src.includes("-night")]');
    await browser.send('Network.enable');
    try {
      await browser.send('Network.setBlockedURLs', { urls: ['*.webp'] });
      await browser.run('new Promise((r) => setTimeout(r, 3500))');
      assert.equal(await browser.run('SKY.isNight()'), true);
      assert.deepEqual(await look(), [1, 0, 0, false]);
    } finally { await browser.send('Network.setBlockedURLs', { urls: [] }); }
    await browser.run('dispatchEvent(new Event("online")); new Promise((r) => setTimeout(r, 500))');
    assert.deepEqual(await look(), [1, 0, 1, true]);
  });
});

test('without pictures everybody has open eyes by day', async () => {
  const drawn = await browser.onEveryPage('addEventListener("DOMContentLoaded", () => {}); Object.defineProperty(window, "TAMA", { get() { return this.tama; }, set(v) { v.drawn = true; this.tama = v; } });');
  try {
    await browser.open(`${page}#pink-land/chart/all`);
    const eyes = await browser.run('[...document.querySelectorAll("svg.face")].map((f) => f.innerHTML.includes("q4 3 8 0"))');
    assert.ok(eyes.length > 50);
    assert.deepEqual(eyes.filter(Boolean), []);
  } finally { await drawn(); }
});

test('a sky without a picture shows the day, and a place without any its drawing', async () => {
  await when('2026-12-20T21:00', '#field/land-field', async () => {
    const r = await browser.run(`(async () => {
      const box = document.querySelector('.field .view');
      const asked = [];
      new MutationObserver((all) => { for (const { target } of all) if (target.src) asked.push(target.src.split('/').pop()); }).observe(box, { subtree: true, attributeFilter: ['src'] });
      box.innerHTML = '<img class="scene" data-place="Land Field" src="images/not-there-night-clouds.webp">';
      for (let n = 0; n < 200 && box.querySelector('img'); n += 1) await new Promise((r) => setTimeout(r, 10));
      return [asked.join(), box.querySelectorAll('svg.scene').length];
    })()`);
    assert.equal(r[0], 'not-there-day.webp');
    assert.equal(r[1], 1);
  });
});

test('the list of sprites has everybody the app shows, in every way it shows them', () => {
  const window = {};
  vm.runInNewContext(read('data.js'), { window });
  const { characters, scenes } = JSON.parse(read('source/sprites.json'));
  const needed = picturesOf(window.TAMA).filter((n) => /-(front|lies|away|sits|happy|step-[12])\.webp$/.test(n));
  // On the page Plan everybody who can be queued looks happy while a finger drags them.
  assert.equal(needed.length, 198 + 3 * (140 + 22) + 2 * 9 + 151);
  const keys = { front: ['large', 0], lies: ['large', 14], away: ['large', 15], sits: ['large', 16], happy: ['large', 3], 'step-1': ['small', 12], 'step-2': ['small', 13] };
  for (const name of needed) {
    const [, id, way] = name.match(/^(.+)-(front|lies|away|sits|happy|step-[12])\.webp$/);
    const [size, pose] = keys[way];
    assert.ok(characters[id]?.[size]?.[pose], name);
  }
  const names = new Set(window.TAMA.versions.flatMap((v) => v.fields.map((f) => f.name)));
  assert.deepEqual(Object.keys(scenes).sort(), [...names].map((n) => n.toLowerCase().replaceAll(' ', '-')).sort());
});

test('the list of sprites has the cells in the order of the app, and the colour of everybody', () => {
  const window = {};
  vm.runInNewContext(read('data.js'), { window });
  const { characters, cells, someEyes } = JSON.parse(read('source/sprites.json'));
  // The page Simulation finds a cell in the one picture of all cells by its place in this order.
  assert.deepEqual(Object.keys(cells), Object.keys(window.TAMA.icons));
  const colours = new Set(Object.values(characters).map((c) => c.colour));
  assert.equal(colours.size, 16);
  assert.ok(!colours.has(undefined));
  const adults = [...window.TAMA.versions.flatMap((v) => [...v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)), v.special.adult]), ...window.TAMA.myLab.newcomers];
  for (const a of adults) assert.equal(a.colour, characters[a.id].colour, a.name);
  // Two with the same eyes have children with one kind of eyes.
  assert.equal(adults.find((a) => a.id === 'tropical-meowtchi').eyesOf, 'meowtchi');
  // These four pairs have the same eyes in every pose of the toy. Others only look alike while they stand.
  assert.deepEqual([...new Set(adults.filter((a) => a.eyesOf).map((a) => `${a.id} ${a.eyesOf}`))].sort(), ['forest-horhotchi horhotchi', 'icy-irukatchi irukatchi', 'tropical-mametchi mametchi', 'tropical-meowtchi meowtchi']);
  assert.equal(new Set(someEyes).size, 12);
  assert.ok(someEyes.every((id) => characters[id]));
});
