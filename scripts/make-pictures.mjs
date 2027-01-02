// Makes the pictures of the characters, the fields and planets, the signs of sleep and of the queue, and the page Simulation from the
// sprites of the toy:
//   node scripts/make-pictures.mjs <folder of the sprites>
// The sprites are not part of this project. source/sprites.json says where each one lies in that folder, and where the eyes and
// the mouth go on a body. Every dot becomes three by three, and nothing of it is lost in the file. The pictures go into images,
// and beside them breeding.js, from which breed.js puts bred characters together.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { openBrowser } from '../tests/browser.mjs';

const folder = process.argv[2];
if (!folder || !existsSync(join(folder, 'catalog.js'))) throw new Error('Name the folder with the sprites, the one with catalog.js in it.');
const root = new URL('../', import.meta.url);
const images = new URL('images/', root);
mkdirSync(images, { recursive: true });
const { characters, scenes, signs, buttons, cells, screen, someEyes } = JSON.parse(readFileSync(new URL('source/sprites.json', root), 'utf8'));
const catalog = readFileSync(join(folder, 'catalog.js'), 'utf8');
const records = new Map(JSON.parse(catalog.slice(catalog.indexOf('{'), catalog.lastIndexOf('}') + 1)).records
  .filter((r) => r.pack === 'main').map((r) => [`${r.source} ${r.id}`, r]));

const browser = await openBrowser();
// Draws the layers of each picture on a canvas of its own, see layer().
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
const POSES = { front: 0, happy: 3, lies: 14, away: 15, sits: 16 };
const STEPS = { 'step-1': 12, 'step-2': 13 };
for (const [name, { from, large, small }] of Object.entries(characters)) {
  // Young forms are only shown awake, and only adults are ever dragged.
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
// All cells of the Tama Cell side by side, each with the second picture of its movement below the first.
save('screen', 'cells', await picture(Object.keys(cells).length * 16, 32, (await Promise.all(Object.values(cells).map(async (from, i) =>
  [await layer(from, 0, i * 16, 0), await layer(from, 1, i * 16, 16)]))).flat()));
for (const [name, { from, cut }] of Object.entries(screen)) {
  const { width, height, columns, frames } = records.get(from.join(' '));
  const [x, y, w, h] = cut ?? [0, 0, width * Math.min(columns, frames), height];
  save('screen', name, await picture(w, h, [{ ...await layer(from, 0), sx: x, sy: y, w, h }]));
}
// The eyes of some adults, for the button on the welcome page, which does not load breeding.js.
save('screen', 'some-eyes', await picture(someEyes.length * 48, 48, await Promise.all(someEyes.map(async (id, i) => {
  const [source, body] = characters[id].from;
  return { ...await layer([source, body + 1], 0, i * 48, 0), sx: 8, w: 48 };
}))));
await browser.close();

// What a bred character is put together from, as numbers. A body, a mouth or eyes are lines of dots, 64 wide: the number of the colour,
// and behind it a letter for how many of it stand in a row, B for two and Z for 26. The numbers go up to f,
// in small letters. A single dot has no letter behind it. In a body and a mouth the
// numbers 2 to 7 take the colour that is chosen. All others, and all of the eyes, stand beside the line.
const hex = (v) => [[v >> 11, 31], [(v >> 5) & 63, 63], [v & 31, 31]].map(([x, most]) => Math.round((x * 255) / most).toString(16).padStart(2, '0')).join('');
function rawSheet(source, id) {
  const r = records.get(`${source} ${id}`);
  const bytes = readFileSync(join(folder, r.raw));
  const own = Array.from({ length: 16 }, (_, i) => hex(bytes.readUInt16LE(r.po + 2 * i)));
  const dotsOf = (frame) => {
    const start = r.px + bytes.readUInt32LE(r.px + 8 * frame);
    const end = start + bytes.readUInt32LE(r.px + 8 * frame + 4);
    const dots = [];
    const two = (v) => dots.push(v & 15, v >> 4);
    for (let at = start; at < end && dots.length < r.tw * r.th;) {
      const head = bytes[at++] ^ 0x53;
      if (head & 128) for (let n = head & 127; n; n -= 1) two(bytes[at++] ^ 0x53);
      else { const v = bytes[at++] ^ 0x53; for (let n = head; n; n -= 1) two(v); }
    }
    return dots;
  };
  return { own, dotsOf };
}
function line(dots) {
  let text = '';
  const end = dots.findLastIndex((n) => n) + 1;
  for (let i = 0; i < end;) {
    let n = 1;
    while (n < 26 && i + n < end && dots[i + n] === dots[i]) n += 1;
    text += dots[i].toString(16) + (n > 1 ? String.fromCharCode(64 + n) : '');
    i += n;
  }
  return text;
}
const fronts = Object.values(characters).map(({ large }) => large[0]);
const eyeFrames = [...new Set(fronts.flatMap(([, eyes]) => (eyes ? [eyes[0]] : [])))];
const pal = {};
const all = {};
for (const [name, { from: [source, id], colour, large }] of Object.entries(characters)) {
  const [frame, eyes, mouth] = large[0];
  const body = rawSheet(source, id);
  const part = (sheet, n, stays) => {
    const dots = sheet.dotsOf(n);
    return [line(dots), Object.fromEntries([...new Set(dots)].filter((v) => v && stays(v)).map((v) => [v, sheet.own[v]]))];
  };
  const stays = (v) => v === 1 || v > 7;
  const look = rawSheet(source, id + 1);
  all[name] = {
    b: part(body, frame, stays),
    m: mouth && part(rawSheet(source, id + 2), mouth[0], stays),
    e: Object.fromEntries(eyeFrames.map((n) => [n, part(look, n, () => true)])),
    p: [eyes, mouth?.slice(1)],
  };
  pal[colour] ??= Array(6).fill(null);
  body.own.slice(2, 8).forEach((x, i) => {
    if (x === '000000') return;
    if (pal[colour][i] && pal[colour][i] !== x) throw new Error(`${name} is not ${colour}`);
    pal[colour][i] = x;
  });
}
const bred = `window.BRED = ${JSON.stringify({ pal, all })};\n`;
writeFileSync(new URL('breeding.js', images), bred);
sizes.breeding = [1, Buffer.byteLength(bred)];
console.log(Object.entries(sizes).map(([kind, [many, bytes]]) => `${kind}: ${many}, ${Math.round(bytes / 1000)} KB`).join('\n'));
