// npm run site: puts the files of the website into the folder site, and nothing else.
// With --drawn it leaves out the pictures, and the app shows drawings of its own.
import { appendFileSync, copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const site = new URL('site/', root);
const FILES = ['index.html', 'style.css', 'app.js', 'data.js', 'icon.svg', 'icon.png'];

async function pictureNames() {
  globalThis.window = {};
  await import(new URL('data.js', root));
  const names = new Set();
  for (const version of window.TAMA.versions) {
    // app.js finds the picture of a field or planet by the same rule.
    for (const { name } of version.fields) names.add(`${name.toLowerCase().replaceAll(' ', '-')}.webp`);
  }
  JSON.stringify(window.TAMA.versions, (key, value) => {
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

const pictures = drawn ? [] : await pictureNames();
const missing = pictures.filter((name) => !existsSync(new URL(`images/${name}`, root)));
if (missing.length) throw new Error(`Missing in images: ${missing.join(', ')}`);

mkdirSync(site);
for (const file of FILES) copyFileSync(new URL(file, root), new URL(file, site));
if (drawn) appendFileSync(new URL('data.js', site), 'window.TAMA.drawn = true;\n');
else mkdirSync(new URL('images/', site));
for (const name of pictures) copyFileSync(new URL(`images/${name}`, root), new URL(`images/${name}`, site));
console.log(`The website is in ${fileURLToPath(site)}, ${drawn ? 'with drawings only' : `with ${pictures.length} pictures`}.`);
