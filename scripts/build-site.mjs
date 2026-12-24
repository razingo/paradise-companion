// npm run site: puts the files of the website into the folder site, and nothing else.
// With --drawn it leaves out the pictures, and the app shows drawings of its own.
import { createHash } from 'node:crypto';
import { appendFileSync, copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { picturesOf, placePicture } from './import.mjs';

const root = new URL('../', import.meta.url);
const site = new URL('site/', root);
const FILES = ['app.webmanifest', 'icon.svg', 'icon.png', 'icon-192.png', 'icon-512.png', 'icon-round.png'];

async function pictureNames() {
  globalThis.window = {};
  await import(new URL('data.js', root));
  const names = new Set(picturesOf(window.TAMA));
  for (const [name] of readFileSync(new URL('events.js', root), 'utf8').matchAll(/event-[a-z-]+\.webp/g)) names.add(name);
  return [...names];
}

// The start page of 1.8.0 can still turn up for a moment after the upload, or be open somewhere. It finds its scripts, its style, its
// letters and its pictures in the folder before, without a start page of its own. The next version takes the folder away.
const before = new URL('before/', root);
async function picturesBefore() {
  globalThis.window = {};
  await import(new URL('data.js', before));
  const { versions, myLab } = window.TAMA;
  const names = new Set([...versions.flatMap((v) => v.fields.map((f) => f.name)), myLab.name].map(placePicture));
  JSON.stringify(window.TAMA, (key, value) => {
    if (key === 'picture' && value) names.add(value);
    return value;
  });
  return [...names];
}

rmSync(site, { recursive: true, force: true });
const options = process.argv.slice(2);
const unknown = options.filter((o) => o !== '--drawn');
if (unknown.length) throw new Error(`I do not know the option ${unknown.join(', ')}`);
const drawn = options.includes('--drawn');

const pictures = drawn ? [] : [...new Set([...await pictureNames(), ...(existsSync(before) ? await picturesBefore() : [])])];
const missing = [...pictures, ...(drawn ? [] : ['breeding.js'])].filter((name) => !existsSync(new URL(`images/${name}`, root)));
if (missing.length) throw new Error(`Missing in images: ${missing.join(', ')}`);

mkdirSync(site, { recursive: true });
copyFileSync(new URL('_headers', root), new URL('_headers', site));
for (const file of FILES) copyFileSync(new URL(file, root), new URL(file, site));
// For a moment after an upload the host hands out old and new files side by side. So the scripts and the look go into index.html, and
// nobody gets the parts of two versions. The rule of the page names the hash of each part, so nothing else runs in it.
const read = (file) => readFileSync(new URL(file, root), 'utf8').replaceAll('\r\n', '\n');
const hashes = { script: [], style: [] };
function part(tag, file) {
  const inside = `\n${read(file)}${file === 'data.js' && drawn ? 'window.TAMA.drawn = true;\n' : ''}`;
  if (/<\/(script|style)|<!--/i.test(inside)) throw new Error(`${file} holds signs that would end its part of the page`);
  hashes[tag].push(`'sha256-${createHash('sha256').update(inside).digest('base64')}'`);
  return `<${tag}>${inside}</${tag}>`;
}
let start = read('index.html');
function change(what, by) {
  const next = start.replace(what, by);
  if (next === start) throw new Error(`index.html has no place for ${what}`);
  start = next;
}
// The file of the app tells the browser its name and icons for installing it. A page opened from a folder may not load this file, so
// only the website names it.
change(/<link rel="stylesheet" href="([^"]+)">/, (_, file) => `<link rel="manifest" href="app.webmanifest">\n${part('style', file)}`);
// The drawings for breeding are a large file, which only the page Simulation loads. Its name goes with what is in it, and a line of
// index.html tells the app this name and its hash.
const drawings = drawn ? null : readFileSync(new URL('images/breeding.js', root));
const hashOf = (way) => createHash('sha256').update(drawings).digest(way);
const drawingsName = drawings && `breeding-${hashOf('hex').slice(0, 10)}.js`;
if (drawings) {
  change('<meta charset="utf-8">', `<meta charset="utf-8">\n<meta name="breeding" content="${drawingsName} sha256-${hashOf('base64')}">`);
  hashes.script.push(`'sha256-${hashOf('base64')}'`);
}
change(/<script src="([^"]+)"><\/script>/g, (_, file) => part('script', file));
for (const tag of ['script', 'style']) change(`${tag}-src 'self'`, () => `${tag}-src ${hashes[tag].join(' ')}`);
writeFileSync(new URL('index.html', site), start);
// The places of eyes and mouths and the names of the colours have a licence, which goes along.
copyFileSync(new URL('source/sprites-license.txt', root), new URL('sprites-license.txt', site));
// The letters, each with its licence.
cpSync(new URL('fonts/', root), new URL('fonts/', site), { recursive: true });
if (existsSync(before)) {
  cpSync(before, site, { recursive: true, filter: (file) => !file.endsWith('index.html') });
  if (drawn) appendFileSync(new URL('data.js', site), 'window.TAMA.drawn = true;\n');
}
if (!drawn) {
  mkdirSync(new URL('images/', site));
  writeFileSync(new URL(`images/${drawingsName}`, site), drawings);
}
for (const name of pictures) copyFileSync(new URL(`images/${name}`, root), new URL(`images/${name}`, site));
console.log(`The website is in ${fileURLToPath(site)}, ${drawn ? 'with drawings only' : `with ${pictures.length} pictures`}.`);
