// The sky over the fields by the clock of the device, the sleep at night, and the pictures of the toy.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openBrowser } from './browser.mjs';
import { picturesOf } from '../scripts/import.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const page = pathToFileURL(join(root, 'index.html')).href;
const read = (name) => readFileSync(join(root, name), 'utf8');
const pictures = existsSync(join(root, 'images')) ? false : 'this copy has no pictures';
const SKY = vm.runInThisContext(`${read('sky.js')}\nSKY`);
const at = (words) => new Date(`2026-12-20T${words}`);

let browser;
before(async () => { browser = await openBrowser(); });
after(async () => { await browser?.close(); });
// The picture of My Lab shows a room, which has no sky.
const SCENES = '[...document.querySelectorAll("#page img.scene")].filter((i) => i.dataset.place !== LAB.name)';
// Opens a page at a moment, and ends the moment again after the work.
async function when(moment, address, work) {
  const end = await browser.clock(moment);
  try {
    await browser.open(page + address);
    await work();
  } finally { await end(); }
}
const state = () => browser.run(`({
  skies: [...new Set(${SCENES}.map((i) => i.getAttribute('src').match(/-(morning|day|evening|night)(-clouds)?\\.webp$/)?.[1]))],
  asleep: document.querySelectorAll('#page .resident.asleep').length, all: document.querySelectorAll('#page .resident').length,
  signs: document.querySelectorAll('#page .resident .zzz').length,
})`);

test('the sky changes at 6, 10, 16 and 19 of the clock', () => {
  const hours = [['00:00', 'night'], ['05:59:59', 'night'], ['06:00', 'morning'], ['09:59:59', 'morning'], ['10:00', 'day'], ['15:59:59', 'day'], ['16:00', 'evening'], ['18:59:59', 'evening'], ['19:00', 'night'], ['23:59:59', 'night']];
  for (const [clock, part] of hours) assert.equal(SKY.part(at(clock)), part, clock);
  for (const [clock, hoursLeft] of [['05:00', 1], ['06:00', 4], ['12:30', 3.5], ['18:00', 1], ['19:00', 11], ['23:00', 7]]) assert.equal(SKY.rest(at(clock)), hoursLeft * 3600000, clock);
});

test('now and then there are clouds, the same for the whole part of a day, and never in the evening', () => {
  const days = Array.from({ length: 1000 }, (_, i) => i);
  const many = (hour) => days.filter((d) => SKY.cloudy(new Date(2026, 0, 1 + d, hour))).length;
  for (const hour of [7, 12, 20]) assert.ok(many(hour) > 200 && many(hour) < 300, `${hour}: ${many(hour)}`);
  assert.equal(many(17), 0);
  for (const d of days) {
    const looks = (...hours) => new Set(hours.map((h) => SKY.look(new Date(2026, 0, 1 + d, h, 30)))).size;
    assert.deepEqual([looks(6, 9), looks(10, 13, 15), looks(19, 23, 24, 29)], [1, 1, 1], String(d));
  }
});

test('every page with a field shows the sky of the hour, and at night everybody on it sleeps', async () => {
  for (const [moment, sky, night] of [['2026-12-20T05:30', 'night', true], ['2026-12-20T07:00', 'morning', false], ['2026-12-20T12:00', 'day', false], ['2026-12-20T17:00', 'evening', false], ['2026-12-20T19:30', 'night', true]]) {
    for (const address of ['', '#pink-land', '#field/ice-field', '#pink-land/chart/all', '#neon-planets/chart/cosmic-planet']) {
      await when(moment, address, async () => {
        const r = await state();
        if (!pictures) assert.deepEqual(r.skies, [sky], `${moment} ${address}`);
        assert.ok(r.all > 0, address);
        assert.deepEqual([r.asleep, r.signs], night ? [r.all, r.all] : [0, 0], `${moment} ${address}`);
      });
    }
  }
  await when('2026-12-20T22:00', '#pink-land', async () => {
    assert.equal(await browser.run('document.querySelectorAll(".card .zzz").length'), 0, 'the cards of the list sleep');
  });
});

test('an open page falls asleep at 19 and wakes up at 6, without being opened again', async () => {
  for (const [moment, address, before, after] of [['2026-12-20T18:59:57', '#field/land-field', 'evening', 'night'], ['2026-12-20T05:59:57', '', 'night', 'morning']]) {
    await when(moment, address, async () => {
      const first = await state();
      const turned = await browser.run(`(async () => {
        const all = document.querySelectorAll('#page .resident').length;
        for (let n = 0; n < 400; n += 1) {
          const asleep = document.querySelectorAll('#page .resident.asleep').length;
          if (asleep === ${after === 'night' ? 'all' : 0} && ${SCENES}.every((i) => i.src.includes('-${after}'))) return true;
          await new Promise((r) => setTimeout(r, 25));
        }
        return false;
      })()`);
      if (!pictures) assert.deepEqual(first.skies, [before]);
      assert.equal(first.asleep > 0, before === 'night', moment);
      assert.equal(turned, true, moment);
    });
  }
});

test('the card All fields sleeps from 19 on, whatever its kid was doing', { skip: pictures }, async () => {
  const seconds = [59, 57, 55, 51];
  const seen = await Promise.all(seconds.map(async (second) => {
    const own = await openBrowser();
    try {
      await own.clock(`2026-12-20T18:59:${second}`);
      await own.size(1200, 800);
      await own.open(page);
      return await own.run(`(async () => {
        const tile = document.querySelector('.everyone'); const walker = tile.querySelector('.walker'); const seen = new Set();
        // From two seconds after 19 on, for as long as a whole walk takes.
        for (let n = 0; n < 300; n += 1) {
          await new Promise((r) => setTimeout(r, 100));
          const now = new Date();
          if (now.getHours() < 19 || now.getSeconds() < 2 && !now.getMinutes()) continue;
          if (now.getSeconds() > 12) break;
          const [w, t] = [walker, tile].map((e) => e.getBoundingClientRect());
          const place = tile.querySelector('.ground.in [data-place]').dataset.place;
          seen.add([Boolean(walker.querySelector('.asleep')) && walker.matches('.there'), w.left >= t.left && w.right <= t.right,
            lands.find((l) => l.f.name === place).f.kid.name === walker.querySelector('.face').dataset.name, tile.querySelector('.ground.in img').src.includes('-night')].join());
        }
        return [...seen];
      })()`);
    } finally { await own.close(); }
  }));
  seen.forEach((r, i) => assert.deepEqual(r, ['true,true,true,true'], `18:59:${seconds[i]}`));
});

test('the card All fields changes its sky with the other fields, also standing still or out of sight', { skip: pictures }, async () => {
  const trials = [['09:59:57', 'day', true], ['15:59:57', 'evening', true], ['09:59:57', 'day', false], ['15:59:57', 'evening', false]];
  await Promise.all(trials.map(async ([clock, after, still]) => {
    const own = await openBrowser();
    try {
      if (still) await own.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      await own.clock(`2026-12-20T${clock}`);
      await own.size(390, still ? 800 : 300);
      await own.open(page);
      if (!still) await own.run('scrollTo(0, document.body.scrollHeight)');
      const field = 'document.querySelector(".everyone .ground.in [data-place]").dataset.place';
      const first = await own.run(field);
      const skies = await own.run(`(async () => {
        await new Promise((r) => setTimeout(r, 5000));
        return ['.everyone .ground.in img.scene', '.places .field:not(.everyone) img.scene, .land:not(.everyone) img.scene'].map((q) => document.querySelector(q).getAttribute('src'));
      })()`);
      assert.equal(await own.run(field), first, 'it stays with its field');
      for (const src of skies) assert.match(src, new RegExp(`-${after}(-clouds)?\\.webp$`), `${clock}, ${still ? 'standing still' : 'out of sight'}`);
    } finally { await own.close(); }
  }));
});

// Fields and characters that became drawings, as without internet.
const DRAW = `const drawField = (tile) => { const i = tile.querySelector('.ground.in img.scene, img.scene'); i.outerHTML = drawnScene(i.dataset.place); };
  const drawKid = (box) => { const i = box.querySelector('img.face'); i.outerHTML = standIn(i.dataset.name, Boolean(i.closest('.asleep'))); };`;
// From here on a picture that somebody waits for takes so long.
const slowly = (ms) => `{ const Before = Image; window.Image = function () { const i = new Before(); let then; Object.defineProperty(i, 'onload', { set(f) { then = f; } }); i.addEventListener('load', () => setTimeout(() => then?.(), ${ms})); return i; }; }`;
const STILL = { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] };
async function alone(moment, still, work) {
  const own = await openBrowser();
  try {
    if (still) await own.send('Emulation.setEmulatedMedia', STILL);
    await own.clock(`2026-12-20T${moment}`);
    await own.size(1200, 800);
    await own.open(page);
    await work(own);
  } finally { await own.close(); }
}

test('the card All fields turns to night only together with its kid', { skip: pictures }, async () => {
  // Only the sky of the night can come, then only the sleeping kid.
  await Promise.all([[['*-lies.webp', '*-away.webp', '*-sits.webp'], [true, false]], [['*-night.webp', '*-night-clouds.webp'], [false, true]], [['*-night.webp', '*-night-clouds.webp'], [false, true], 'drawn']].map(async ([urls, others, drawn]) => {
    const own = await openBrowser();
    try {
      await own.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      await own.clock('2026-12-20T18:59:58');
      await own.size(1200, 800);
      await own.open(page);
      await own.send('Network.enable');
      await own.send('Network.setBlockedURLs', { urls });
      if (drawn) await own.run(`{ ${DRAW} drawKid(document.querySelector('.walker')); }`);
      const look = '[SKY.isNight(), ...[".everyone", ".land:not(.everyone)"].flatMap((q) => { const e = document.querySelector(q); return [e.querySelector(".ground.in img.scene, :scope > img.scene, .scene").src.includes("-night"), Boolean(e.querySelector(".asleep"))]; })]';
      assert.deepEqual(await own.run(`new Promise((r) => setTimeout(r, 4000)).then(() => ${look})`), [true, false, false, ...others], `${urls[0]} ${drawn ?? ''}`);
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
    await own.clock('2026-12-20T18:59:59');
    await own.size(1200, 800);
    await own.open(page);
    await own.send('Network.enable');
    await own.send('Network.setBlockedURLs', { urls: ['*.webp'] });
    const seen = await own.run(`(async () => {
      const walker = document.querySelector('.walker'); let walks = 0;
      for (let n = 0; n < 60; n += 1) {
        await new Promise((r) => setTimeout(r, 100));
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

test('the kid of All fields walks by day with two steps, and sleeps on one field at night', { skip: pictures }, async () => {
  await browser.size(1200);
  const watch = `new Promise((yes) => {
    const walker = document.querySelector('.everyone .walker'); const seen = new Set(); const end = performance.now() + 6000;
    const look = () => {
      const feet = [...walker.querySelectorAll('.pace')];
      feet.forEach((f, i) => { if (Number(getComputedStyle(f).opacity) > 0.9 && walker.querySelector('.face').hidden) seen.add(i); });
      if (seen.size === 2 || performance.now() > end) yes({ steps: seen.size, places: new Set([...document.querySelectorAll('.everyone .ground.in [data-place]')].map((e) => e.dataset.place)).size, asleep: Boolean(walker.querySelector('.asleep')) });
      else requestAnimationFrame(look);
    };
    look();
  })`;
  await when('2026-12-20T12:00', '', async () => assert.equal((await browser.run(watch)).steps, 2));
  await when('2026-12-20T21:00', '', async () => assert.deepEqual(await browser.run(watch), { steps: 0, places: 1, asleep: true }));
});

test('asleep nobody bobs, and with less motion the sign of sleep stands still and can be seen', async () => {
  await when('2026-12-20T21:00', '#field/land-field', async () => {
    assert.equal(await browser.run('getComputedStyle(document.querySelector(".field .face")).animationName'), 'none');
  });
  await browser.stillness(true);
  try {
    await when('2026-12-20T21:00', '#field/land-field', async () => {
      assert.equal(await browser.run('document.getAnimations().length'), 0);
      if (pictures) return;
      // The strip of the sign has four pictures side by side. The one that stays has to be a whole one.
      const r = await browser.run(`(async () => {
        const i = document.querySelector('.zzz img'); await i.decode();
        const [box, own] = [i.parentElement.getBoundingClientRect(), i.getBoundingClientRect()];
        return Math.round((box.left - own.left) / box.width);
      })()`);
      assert.equal(r, 3);
    });
  } finally { await browser.stillness(false); }
});

test('the header of a phone has one sleeper beside its words, and nothing gets wider at night', async () => {
  for (const width of [320, 390]) {
    await browser.size(width, 844);
    for (const address of ['', '#pink-land', '#field/new-tamagotchi-planet', '#neon-planets/chart/all']) {
      await when('2026-12-20T21:00', address, async () => assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `${width} ${address}`));
    }
    await when('2026-12-20T21:00', '', async () => {
      const r = await browser.run(`(() => {
        const crowd = [...document.querySelectorAll('.crowd .resident')].filter((e) => e.offsetWidth).map((e) => e.getBoundingClientRect());
        const range = document.createRange(); range.selectNodeContents(document.querySelector('.hello p'));
        return { many: crowd.length, free: [...range.getClientRects()].every((l) => l.right <= crowd[0].left || l.top >= crowd[0].bottom || l.bottom <= crowd[0].top) };
      })()`);
      assert.deepEqual(r, { many: 1, free: true }, String(width));
    });
  }
  await browser.size(1200);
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
  const needed = picturesOf(window.TAMA).filter((n) => /-(front|lies|away|sits|step-[12])\.webp$/.test(n));
  assert.equal(needed.length, 198 + 3 * (140 + 22) + 2 * 9);
  const keys = { front: ['large', 0], lies: ['large', 14], away: ['large', 15], sits: ['large', 16], 'step-1': ['small', 12], 'step-2': ['small', 13] };
  for (const name of needed) {
    const [, id, way] = name.match(/^(.+)-(front|lies|away|sits|step-[12])\.webp$/);
    const [size, pose] = keys[way];
    assert.ok(characters[id]?.[size]?.[pose], name);
  }
  const names = new Set(window.TAMA.versions.flatMap((v) => v.fields.map((f) => f.name)));
  assert.deepEqual(Object.keys(scenes).sort(), [...names].map((n) => n.toLowerCase().replaceAll(' ', '-')).sort());
});
