// The sky over the fields by the clock of the device, and the sleep at night.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { openBrowser } from './browser.mjs';
import { openSky, page, pictures, SKY, SCENES } from './sky.mjs';

const at = (words) => new Date(`2026-12-20T${words}`);
let browser, when, state;
before(async () => { ({ browser, when, state } = await openSky()); });
after(async () => { await browser?.close(); });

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

test('no picture of the sign of sleep reaches into the next one, also not when it is drawn small', { skip: pictures }, async () => {
  // The app itself takes no picture from inside a page, so this looks at it on an empty one.
  await browser.open('data:text/html,');
  const strip = readFileSync(new URL('../images/zzz.webp', import.meta.url)).toString('base64');
  // Draws each of the four in a box of its own, in sizes the app shows, once out of the strip and once without the other three.
  // What differs has come over from the next one. In its full size nothing may touch the edge of the box, or the rim is cut off.
  const [edge, ...over] = await browser.run(`(async () => {
    const i = new Image(); i.src = 'data:image/webp;base64,${strip}'; await i.decode();
    const own = i.naturalHeight;
    const drawn = (what, n, size) => {
      const c = Object.assign(document.createElement('canvas'), { width: Math.floor(size), height: Math.floor(size) });
      const x = c.getContext('2d', { willReadFrequently: true });
      x.imageSmoothingQuality = 'high';
      x.drawImage(what, -n * size, 0, size * 4, size);
      return x.getImageData(0, 0, c.width, c.height).data;
    };
    const some = (which) => {
      const c = Object.assign(document.createElement('canvas'), { width: own * 4, height: own });
      for (const n of which) c.getContext('2d').drawImage(i, n * own, 0, own, own, n * own, 0, own, own);
      return c;
    };
    const all = some([0, 1, 2, 3]);
    const alone = [0, 1, 2, 3].map((n) => some([n]));
    const most = (list) => list.reduce((a, b) => Math.max(a, b), 0);
    const edge = most(alone.map((c, n) => most([...drawn(c, n, own)].filter((_, k) => {
      const [x, y] = [(k >> 2) % own, Math.floor((k >> 2) / own)];
      return k % 4 === 3 && (x === 0 || y === 0 || x === own - 1 || y === own - 1);
    }))));
    return [edge, ...[17, 21.7, 27.2, 32.3, 36.1, 46.8, 65.1, 81.6].map((size) => most(alone.map((c, n) => {
      const a = drawn(all, n, size); const b = drawn(c, n, size);
      return most([...a].map((v, k) => (k % 4 === 3 ? Math.abs(v - b[k]) : 0)));
    })))];
  })()`);
  assert.equal(edge, 0, 'the rim is cut off');
  assert.ok(over.length === 8 && over.every((v) => v <= 8), over.join());
});

test('the sign of sleep stands to the right of the middle, as large as before, also when it is drawn', async () => {
  for (const drawn of [false, true]) {
    await when('2026-12-20T21:00', '#field/land-field', async () => {
      if (drawn) await browser.run('document.querySelector(".field .zzz").innerHTML = sign(ZZZ)');
      const r = await browser.run(`(async () => {
        const [all, box, own] = ['.field .resident', '.field .zzz', '.field .zzz > *'].map((q) => document.querySelector(q));
        await own.decode?.();
        const [a, b, o] = [all, box, own].map((e) => e.getBoundingClientRect());
        // A character is as wide as 47 dots of the sign. In the file a dot is three points.
        const dots = own.naturalWidth ? a.width / (o.width / (own.naturalWidth / 3)) : a.width / (o.width / 16);
        return [b.left + b.width / 2 > a.left + a.width / 2, b.right < a.right + a.width * 0.05, Math.round(dots)];
      })()`);
      assert.deepEqual(r, [true, true, 47]);
    });
  }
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
