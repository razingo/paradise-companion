// Bred Tamas: the drawings that are put together from a body, somebody's eyes and one of the 16 colours.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { openBrowser } from './browser.mjs';
import { page, root } from './saves.mjs';

const skip = existsSync(join(root, 'images', 'breeding.js')) ? false : 'this copy has no pictures';
let browser;
before(async () => { browser = await openBrowser(); await browser.open(page); await browser.run('BREED.load()'); });
after(async () => { await browser?.close(); });

// How many dots of a drawing differ from a picture. A page from a folder may not read its pictures, so their bytes come as text.
const dataOf = (name) => readFileSync(join(root, 'images', name)).toString('base64');
const COMPARE = `window.dotsOf = (paint) => { const c = document.createElement('canvas'); paint(c); const s = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }); const p = s.getContext('2d', { willReadFrequently: true }); p.imageSmoothingEnabled = false; p.drawImage(c, 0, 0, 64, 64); return p.getImageData(0, 0, 64, 64).data; };
  window.apart = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (a[i + 3] !== b[i + 3] || (a[i + 3] && (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]))) n += 1; return n; };
  window.load1 = async (bytes) => { const i = await createImageBitmap(new Blob([Uint8Array.from(atob(bytes), (x) => x.charCodeAt(0))])); return (c) => { c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); }; };
  window.all = new Map([...TAMA.versions.flatMap((v) => [v.baby, ...v.fields.flatMap((f) => [f.kid, ...f.groups.flatMap((g) => [g.young, ...g.adults])]), ...adultsOf(v)]), ...LAB.newcomers].filter((c) => c.picture).map((c) => [c.picture, c]));0`;

test('every adult drawn with its own eyes in its own colour is the picture of the app', { skip }, async () => {
  await browser.run(COMPARE);
  // Only adults have one of the 16 colours in data.js. Babies, kids and young forms have none, so they are left out.
  const adults = await browser.run('[...all.values()].filter((c) => c.colour).map((c) => c.picture)');
  assert.equal(adults.length, 151);
  const wrong = [];
  for (let i = 0; i < adults.length; i += 30) {
    const some = adults.slice(i, i + 30).map((n) => [n, dataOf(n)]);
    wrong.push(...await browser.run(`(async () => { const out = []; for (const [name, src] of ${JSON.stringify(some)}) { const c = all.get(name); const n = apart(dotsOf(await load1(src)), dotsOf((x) => BREED.draw(x, c, c, c.colour))); if (n) out.push(name + ' ' + n); } return out; })()`));
  }
  assert.deepEqual(wrong, []);
});

test('the eyes and the colour of another one change those and nothing else', { skip }, async () => {
  await browser.run(COMPARE);
  const r = await browser.run(`(() => {
    const [a, b] = ['meowtchi', 'pochitchi'].map((id) => [...all.values()].find((c) => c.id === id));
    const own = dotsOf((c) => BREED.draw(c, a, a, a.colour));
    const eyes = dotsOf((c) => BREED.draw(c, a, b, a.colour));
    const colour = dotsOf((c) => BREED.draw(c, a, a, b.colour));
    const filled = (d) => { let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 0; return n; };
    return [apart(own, eyes), apart(own, colour), filled(own), filled(colour), a.colour === b.colour];
  })()`);
  const [eyes, colour, own, painted, same] = r;
  assert.equal(same, false);
  assert.ok(eyes > 0 && eyes < own / 4, `${eyes} dots of the eyes of ${own}`);
  assert.ok(colour > eyes, String(colour));
  assert.equal(painted, own);
});

test('the pairs that count as having the same eyes do', { skip }, async () => {
  await browser.run(COMPARE);
  assert.deepEqual(await browser.run('[...all.values()].filter((c) => c.eyesOf).map((c) => apart(dotsOf((x) => BREED.drawEyes(x, c)), dotsOf((x) => BREED.drawEyes(x, [...all.values()].find((o) => o.id === c.eyesOf)))))'), [0, 0, 0, 0]);
});

test('everybody can be drawn in all 16 colours and with everybody else\'s eyes', { skip }, async () => {
  await browser.run(COMPARE);
  assert.deepEqual(await browser.run(`(() => { const c = document.createElement('canvas'); const list = [...all.values()]; const adults = list.filter((x) => x.colour); const out = [];
    list.forEach((x, i) => { try { BREED.draw(c, x, adults[i % adults.length], BREED.colours()[i % 16]); } catch (e) { out.push(x.id + ' ' + e.message); } });
    for (const x of adults) { try { BREED.draw(c, list[0], x, x.colour); BREED.drawEyes(c, x); } catch (e) { out.push(x.id + ' eyes ' + e.message); } }
    return out; })()`), []);
  assert.equal(await browser.run('BREED.colours().length'), 16);
});
