// Reads the saved wiki copies and writes data.js. With --fetch it gets new copies from the wiki first.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readParadise } from './read-wiki.mjs';

const root = new URL('../', import.meta.url);
const pages = { 'character-list': 'Tamagotchi_Paradise/Character_list', article: 'Tamagotchi_Paradise' };

async function fetchPage(page) {
  const query = new URLSearchParams({ action: 'parse', page, prop: 'wikitext', format: 'json', formatversion: '2' });
  const answer = await fetch(`https://tamagotchi.fandom.com/api.php?${query}`);
  if (!answer.ok) throw new Error(`The wiki answered ${answer.status} for ${page}`);
  const text = (await answer.json()).parse?.wikitext;
  if (!text) throw new Error(`The wiki sent no text for ${page}`);
  return text;
}

// "Mametchi_paradise.png" on the wiki is images/mametchi-paradise.png (or .webp, .jpg) here.
export const pictureName = (wikiName) =>
  wikiName.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function choosePictures(value, files) {
  if (Array.isArray(value)) return value.map((v) => choosePictures(v, files));
  if (!value || typeof value !== 'object') return value;
  const copy = {};
  for (const [key, v] of Object.entries(value)) {
    if (key === 'pictures') {
      const names = v.filter((n) => n !== 'Placeholder.png').map(pictureName);
      copy.picture = names.map((n) => files.get(n)).find(Boolean) ?? null;
    } else copy[key] = choosePictures(v, files);
  }
  return copy;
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
  // Read everything before anything is written, so a page that cannot be read changes nothing.
  const data = readParadise(texts['character-list'], texts.article);
  if (fresh) {
    readOn = new Date().toLocaleDateString('sv');
    for (const name of Object.keys(pages)) writeFileSync(new URL(`source/${name}.txt`, root), texts[name]);
    writeFileSync(dateFile, `{ "readOn": "${readOn}" }\n`);
  }
  const images = new URL('images/', root);
  const files = new Map(existsSync(images) ? readdirSync(images).map((f) => [f.replace(/\.[^.]+$/, ''), f]) : []);
  const out = { version, readOn, ...choosePictures(data, files) };
  writeFileSync(new URL('data.js', root), `// Written by npm run import. Do not change it by hand.\nwindow.TAMA = ${JSON.stringify(out, null, 1)};\n`);

  const missing = new Set();
  JSON.stringify(out, (key, v) => (v && typeof v === 'object' && v.picture === null && missing.add(v.name), v));
  console.log(`data.js: ${out.versions.length} versions. Without a picture: ${missing.size ? [...missing].join(', ') : 'none'}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await run();
