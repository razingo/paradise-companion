// Reads the saved wiki copies and writes data.js. With --fetch it gets new copies from the wiki first.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readParadise } from './read-wiki.mjs';

const root = new URL('../', import.meta.url);
const pages = { 'character-list': 'Tamagotchi_Paradise/Character_list', 'item-list': 'Tamagotchi_Paradise/Item_list', article: 'Tamagotchi_Paradise' };

async function fetchPage(page) {
  const query = new URLSearchParams({ action: 'parse', page, prop: 'wikitext', format: 'json', formatversion: '2' });
  const answer = await fetch(`https://tamagotchi.fandom.com/api.php?${query}`);
  if (!answer.ok) throw new Error(`The wiki answered ${answer.status} for ${page}`);
  const text = (await answer.json()).parse?.wikitext;
  if (!text) throw new Error(`The wiki sent no text for ${page}`);
  return text;
}

// "Mametchi_paradise.png" on the wiki is images/mametchi-paradise.webp here.
export const pictureName = (wikiName) =>
  `${wikiName.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.webp`;

// chart.js finds the picture of a field or planet by the same rule, see placeId there.
export const placePicture = (place) => `${place.toLowerCase().replaceAll(' ', '-')}.webp`;

// What is in data.js without a picture, and which files it names that are not there. Files is null without an images folder.
export function pictureReport(data, files) {
  const { versions, ...rest } = JSON.parse(data.slice(data.indexOf('{'), data.lastIndexOf(';')));
  const none = new Set();
  const named = new Set(versions.flatMap((v) => v.fields.map((f) => placePicture(f.name))));
  JSON.stringify({ versions, ...rest }, (key, value) => {
    if (value && typeof value === 'object' && 'picture' in value) (value.picture ? named.add(value.picture) : none.add(value.name));
    return value;
  });
  const words = (list) => list.join(', ') || 'none';
  const missing = files && `Missing in images: ${words([...named].filter((n) => !files.includes(n)))}.`;
  return `Characters without a picture on the wiki: ${words([...none])}. ${missing ?? 'There is no images folder, so the app shows drawings.'}`;
}

// Names the first picture that is not the wiki's placeholder. The files themselves are not part of the source.
function choosePictures(value) {
  if (Array.isArray(value)) return value.map(choosePictures);
  if (!value || typeof value !== 'object') return value;
  const copy = {};
  for (const [key, v] of Object.entries(value)) {
    if (key === 'pictures') {
      const name = v.find((n) => n !== 'Placeholder.png');
      copy.picture = name ? pictureName(name) : null;
    } else copy[key] = choosePictures(v);
  }
  return copy;
}

export function dataFile({ list, article, items }, { version, readOn }) {
  const out = { version, readOn, ...choosePictures(readParadise(list, article, items)) };
  return `// Written by npm run import. Do not change it by hand.\nwindow.TAMA = ${JSON.stringify(out, null, 1)};\n`;
}

async function run() {
  const texts = {};
  const { version } = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
  const dateFile = new URL('source/read-on.json', root);
  let { readOn } = JSON.parse(readFileSync(dateFile, 'utf8'));
  const fresh = process.argv.includes('--fetch');
  for (const [name, page] of Object.entries(pages)) {
    texts[name] = fresh ? await fetchPage(page) : readFileSync(new URL(`source/${name}.txt`, root), 'utf8');
  }
  if (fresh) readOn = new Date().toLocaleDateString('sv');
  // Everything is read before anything is written, so a page that cannot be read changes nothing.
  const data = dataFile({ list: texts['character-list'], article: texts.article, items: texts['item-list'] }, { version, readOn });
  if (fresh) {
    for (const name of Object.keys(pages)) writeFileSync(new URL(`source/${name}.txt`, root), texts[name]);
    writeFileSync(dateFile, `{ "readOn": "${readOn}" }\n`);
  }
  writeFileSync(new URL('data.js', root), data);

  const folder = new URL('images/', root);
  console.log(`data.js is written. ${pictureReport(data, existsSync(folder) ? readdirSync(folder) : null)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await run();
