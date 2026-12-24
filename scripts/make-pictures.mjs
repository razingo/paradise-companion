// Makes the pictures of the characters and of the fields and planets from the sprites of the toy:
//   node scripts/make-pictures.mjs <folder of the sprites>
// The sprites are not part of this project. source/sprites.json says where each one lies in that folder, and where the eyes and
// the mouth go on a body. Every dot becomes three by three, and nothing of it is lost in the file. The pictures go into images.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { openBrowser } from '../tests/browser.mjs';

const folder = process.argv[2];
if (!folder || !existsSync(join(folder, 'catalog.js'))) throw new Error('Name the folder with the sprites, the one with catalog.js in it.');
const root = new URL('../', import.meta.url);
const images = new URL('images/', root);
mkdirSync(images, { recursive: true });
const { characters, scenes, signs, buttons } = JSON.parse(readFileSync(new URL('source/sprites.json', root), 'utf8'));
const catalog = readFileSync(join(folder, 'catalog.js'), 'utf8');
const records = new Map(JSON.parse(catalog.slice(catalog.indexOf('{'), catalog.lastIndexOf('}') + 1)).records
  .filter((r) => r.pack === 'main').map((r) => [`${r.source} ${r.id}`, r]));

const browser = await openBrowser();
// Draws the layers [sheet, frame, x, y] of each picture on a canvas of its own.
await browser.run(`window.sheets = new Map();
  window.sheet = async (name, data) => { const i = new Image(); i.src = 'data:image/png;base64,' + data; await i.decode(); sheets.set(name, i); };
  window.draw = (width, height, layers) => {
    const c = Object.assign(document.createElement('canvas'), { width, height });
    const x = c.getContext('2d', { willReadFrequently: true });
    for (const { name, sx, sy, w, h, dx, dy } of layers) x.drawImage(sheets.get(name), sx, sy, w, h, dx, dy, w, h);
    return c;
  };
  // The sign of sleep, white with a dark rim of one dot, so that it can be seen on every sky.
  window.outline = (c) => {
    const { width: w, height: h } = c;
    const x = c.getContext('2d');
    const { data } = x.getImageData(0, 0, w, h);
    const there = (a, b) => a >= 0 && b >= 0 && a < w && b < h && data[(b * w + a) * 4 + 3] > 0;
    for (let b = 0; b < h; b += 1) for (let a = 0; a < w; a += 1) {
      if (there(a, b)) x.fillStyle = '#fff';
      else if (there(a - 1, b) || there(a + 1, b) || there(a, b - 1) || there(a, b + 1)) x.fillStyle = '#1c2150';
      else continue;
      x.fillRect(a, b, 1, 1);
    }
    return c;
  };
  window.file = (c) => {
    const big = Object.assign(document.createElement('canvas'), { width: c.width * 3, height: c.height * 3 });
    const x = big.getContext('2d');
    x.imageSmoothingEnabled = false;
    x.drawImage(c, 0, 0, big.width, big.height);
    return big.toDataURL('image/webp', 1).split(',')[1];
  };0`);
const there = new Set();
async function layer([source, id], frame, dx = 0, dy = 0) {
  const r = records.get(`${source} ${id}`);
  if (!r) throw new Error(`No sprite ${source} ${id}`);
  const name = r.sheets[0];
  if (!there.has(name)) {
    await browser.run(`sheet(${JSON.stringify(name)}, ${JSON.stringify(readFileSync(join(folder, name)).toString('base64'))})`);
    there.add(name);
  }
  return { name, sx: (frame % r.columns) * r.width, sy: Math.floor(frame / r.columns) * r.height, w: r.width, h: r.height, dx, dy };
}
const pose = async ([source, id], [body, eyes, mouth]) => [
  await layer([source, id], body),
  ...(eyes ? [await layer([source, id + 1], ...eyes)] : []),
  ...(mouth ? [await layer([source, id + 2], ...mouth)] : []),
];
const sizes = {};
function save(kind, name, data) {
  const bytes = Buffer.from(data, 'base64');
  writeFileSync(new URL(`${name}.webp`, images), bytes);
  sizes[kind] = [(sizes[kind]?.[0] ?? 0) + 1, (sizes[kind]?.[1] ?? 0) + bytes.length];
}

const picture = (width, height, layers) => browser.run(`file(draw(${width}, ${height}, ${JSON.stringify(layers)}))`);

// Every one keeps the whole frame of the toy, so that babies, kids and young forms are smaller than adults, as they are there.
const POSES = { front: 0, lies: 14, away: 15, sits: 16 };
const STEPS = { 'step-1': 12, 'step-2': 13 };
for (const [name, { from, large, small }] of Object.entries(characters)) {
  // Young forms are only shown awake.
  for (const [way, n] of Object.entries(POSES).filter(([, n]) => large[n])) save(way, `${name}-${way}`, await picture(64, 64, await pose(from, large[n])));
  // The steps to the side are only in the small kind of sprite, three places on.
  if (small) for (const [way, n] of Object.entries(STEPS)) save('steps', `${name}-${way}`, await picture(32, 32, await pose([from[0], from[1] + 3], small[n])));
}
const LOOKS = ['morning', 'morning-clouds', 'day', 'day-clouds', 'evening', 'night', 'night-clouds'];
for (const [name, [source, first]] of Object.entries(scenes)) {
  for (const [i, look] of LOOKS.entries()) {
    save('fields', `${name}-${look}`, await picture(512, 512, [await layer([source, first + i], 0)]));
  }
}
for (const [name, from] of Object.entries(signs)) {
  const { width, height, frames } = records.get(from.join(' '));
  // Each of its pictures gets two dots of room on every side: one for the rim, and one so that nothing of the next one shows.
  const layers = await Promise.all(Array.from({ length: frames }, async (_, i) => layer(from, i, i * (width + 4) + 2, 2)));
  save('signs', name, await browser.run(`file(outline(draw(${(width + 4) * frames}, ${height + 4}, ${JSON.stringify(layers)})))`));
}
for (const [name, [from, frame]] of Object.entries(buttons)) {
  const { width, height } = records.get(from.join(' '));
  save('buttons', name, await picture(width, height, [await layer(from, frame)]));
}
await browser.close();
console.log(Object.entries(sizes).map(([kind, [many, bytes]]) => `${kind}: ${many}, ${Math.round(bytes / 1000)} KB`).join('\n'));
