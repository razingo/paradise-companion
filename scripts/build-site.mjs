// npm run site: puts the files of the website into the folder site, and nothing else.
// With --drawn it leaves out the pictures, and the app shows drawings of its own.
import { appendFileSync, copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { placePicture } from './import.mjs';

const root = new URL('../', import.meta.url);
const site = new URL('site/', root);
const FILES = ['index.html', 'style.css', 'app.js', 'chart.js', 'drawings.js', 'data.js', 'events.js', 'save.js', 'lab.js', 'privacy.js', 'settings.js', 'app.webmanifest', 'icon.svg', 'icon.png', 'icon-192.png', 'icon-512.png', 'icon-round.png'];

async function pictureNames() {
  globalThis.window = {};
  await import(new URL('data.js', root));
  const names = new Set();
  for (const version of window.TAMA.versions) for (const { name } of version.fields) names.add(placePicture(name));
  names.add(placePicture(window.TAMA.myLab.name));
  JSON.stringify(window.TAMA, (key, value) => {
    if (key === 'picture' && value) names.add(value);
    return value;
  });
  for (const [name] of readFileSync(new URL('events.js', root), 'utf8').matchAll(/event-[a-z-]+\.webp/g)) names.add(name);
  return [...names];
}

rmSync(site, { recursive: true, force: true });
const options = process.argv.slice(2);
const unknown = options.filter((o) => o !== '--drawn');
if (unknown.length) throw new Error(`I do not know the option ${unknown.join(', ')}`);
const drawn = options.includes('--drawn');

const pictures = drawn ? [] : await pictureNames();
const missing = pictures.filter((name) => !existsSync(new URL(`images/${name}`, root)));
if (missing.length) throw new Error(`Missing in images: ${missing.join(', ')}`);

mkdirSync(site, { recursive: true });
copyFileSync(new URL('_headers', root), new URL('_headers', site));
for (const file of FILES) copyFileSync(new URL(file, root), new URL(file, site));
// Tells the browser the name and the icons for installing the app. A page opened from a folder may not load this file, so only the
// website names it.
const start = readFileSync(new URL('index.html', root), 'utf8').replaceAll('\r\n', '\n');
const named = start.replace('<link rel="stylesheet"', '<link rel="manifest" href="app.webmanifest">\n<link rel="stylesheet"');
if (named === start) throw new Error('index.html has no place for the file of the app');
writeFileSync(new URL('index.html', site), named);
// The letters, each with its licence.
cpSync(new URL('fonts/', root), new URL('fonts/', site), { recursive: true });
if (drawn) appendFileSync(new URL('data.js', site), 'window.TAMA.drawn = true;\n');
else mkdirSync(new URL('images/', site));
for (const name of pictures) copyFileSync(new URL(`images/${name}`, root), new URL(`images/${name}`, site));
console.log(`The website is in ${fileURLToPath(site)}, ${drawn ? 'with drawings only' : `with ${pictures.length} pictures`}.`);
