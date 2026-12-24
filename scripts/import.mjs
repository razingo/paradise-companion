// Reads the saved wiki copies and writes data.js. With --fetch it gets new copies from the wiki first.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { readParadise, readSearch } from './read-wiki.mjs';

const root = new URL('../', import.meta.url);
const pages = { 'character-list': 'Tamagotchi_Paradise/Character_list', 'item-list': 'Tamagotchi_Paradise/Item_list', article: 'Tamagotchi_Paradise', 'my-lab-list': 'My_Lab_Tamagotchi/Character_list' };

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
// Fields and planets have one for each time of the day, see sky.js. There is none of an evening with clouds.
const SKIES = ['morning', 'morning-clouds', 'day', 'day-clouds', 'evening', 'night', 'night-clouds'];
const placePictures = (place) => SKIES.map((sky) => placePicture(place).replace('.webp', `-${sky}.webp`));

// Every picture of a character, a field or a planet the app can ask for. Whoever stands on the picture of a field sleeps there at
// night, and the kids walk on the card of all fields. Whoever can be queued looks happy while a finger drags them on the page Plan. The
// rest are signs, buttons and the screen of the page Simulation. Data is what data.js holds.
const SINGLE = ['zzz', 'plus', 'cells', 'dish', 'floating', 'nucleus', 'nucleus-beak', 'some-eyes'].map((n) => `${n}.webp`);
export function picturesOf({ versions, myLab, ...rest }) {
  const names = new Set([...SINGLE, ...(myLab ? [placePicture(myLab.name)] : [])]);
  const asleep = (c) => { for (const way of c?.picture ? ['lies', 'away', 'sits'] : []) names.add(c.picture.replace('-front.', `-${way}.`)); };
  const happy = (c) => { if (c?.picture) names.add(c.picture.replace('-front.', '-happy.')); };
  for (const v of versions) {
    for (const f of v.fields) {
      placePictures(f.name).forEach((n) => names.add(n));
      [f.kid, ...(f.groups ?? []).flatMap((g) => g.adults)].forEach(asleep);
      (f.groups ?? []).flatMap((g) => g.adults).forEach(happy);
      if (f.kid?.picture) for (const step of [1, 2]) names.add(f.kid.picture.replace('-front.', `-step-${step}.`));
    }
    [v.baby, v.cannotBreed, v.special?.adult].forEach(asleep);
    happy(v.special?.adult);
  }
  // They sleep on the page Plan.
  for (const n of myLab?.newcomers ?? []) { asleep(n); happy(n); }
  JSON.stringify({ versions, myLab, ...rest }, (key, value) => {
    if (key === 'picture' && value) names.add(value);
    return value;
  });
  return [...names];
}

// What is in data.js without a picture, and which files it names that are not there. Files is null without an images folder.
export function pictureReport(data, files) {
  const all = JSON.parse(data.slice(data.indexOf('{'), data.lastIndexOf(';')));
  const none = new Set();
  JSON.stringify(all, (key, value) => {
    if (value && typeof value === 'object' && 'picture' in value && !value.picture) none.add(value.name);
    return value;
  });
  const words = (list) => list.join(', ') || 'none';
  const missing = files && `Missing in images: ${words(picturesOf(all).filter((n) => !files.includes(n)))}.`;
  return `Characters without sprites in source/sprites.json: ${words([...none])}. ${missing ?? 'There is no images folder, so the app shows drawings.'}`;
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

// Every version with every character that can be marked on it, such as pink-land/meowtchi.
const placesOf = ({ versions, myLab }) => [
  ...versions.flatMap((v) => [...v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)), v.special.adult].map((a) => `${v.id}/${a.id}`)),
  ...(myLab?.newcomers ?? []).map((n) => `${n.on}/${n.id}`),
];

// Stops when a place people may have marked is missing, or when one is new and not in the list yet.
export function checkPlaces(data, { places, gone }) {
  const now = placesOf(data);
  const all = [...places, ...gone];
  const parts = [
    ['Missing on the wiki', places.filter((p) => !now.includes(p))],
    ['New on the wiki', now.filter((p) => !places.includes(p))],
    ['Stands twice in the list', all.filter((p, i) => all.indexOf(p) !== i)],
    ['Twice on the wiki', now.filter((p, i) => now.indexOf(p) !== i)],
  ].filter(([, found]) => found.length);
  if (!parts.length) return;
  throw new Error(`source/places.json does not fit the wiki any more. Nothing is written.\n${parts.map(([what, found]) => `${what}: ${found.join(', ')}`).join('\n')}\nFor a new name of an old character or version add a line to source/same-as.json, such as "newtchi": "oldtchi". Otherwise add what is new at the end of places, and move what is missing to gone.`);
}

const readSource = (name) => JSON.parse(readFileSync(new URL(`source/${name}.json`, root), 'utf8'));

// The article has the second and third field of three versions the other way round than the wiki's page of unlocks. The right order
// and the level that opens each field stand in source/fields.json, next to what the article said when they were written down.
function orderFields(versions, { levels, article, right }) {
  const changed = versions.filter((v) => v.fields.map((f) => f.name).join() !== article[v.id]?.join());
  if (changed.length) {
    throw new Error(`The article has changed what it says on the order of the fields. Nothing is written.\n${changed.map((v) => `${v.name}: ${v.fields.map((f) => f.name).join(', ')}`).join('\n')}\nLook up which order is right, then change source/fields.json.`);
  }
  return versions.map((v) => ({ ...v, fields: (right[v.id] ?? article[v.id]).map((name, i) => ({ ...v.fields.find((f) => f.name === name), level: levels[i] })) }));
}

// Everything the app knows from the wiki, and from source what the wiki does not have or has wrong.
export function readAll({ list, article, items, search }) {
  const same = readSource('same-as');
  const paradise = readParadise(list, article, items, same);
  paradise.versions = orderFields(paradise.versions, readSource('fields'));
  return { ...paradise, myLab: readSearch(search, paradise, readSource('my-lab'), same) };
}

// The characters have the pictures of the toy, see scripts/make-pictures.mjs. A young form has one for each field it lives in.
const youngPicture = ({ id }, field) => `${id}-${field.replace(/ (Field|Planet)$/, '').toLowerCase().replaceAll(' ', '-')}-front.webp`;
export function toyPictures({ versions, myLab, ...rest }) {
  const { characters } = readSource('sprites');
  // Null for somebody new without sprites. The app draws them then.
  const known = (picture) => (characters[picture.replace('-front.webp', '')] ? picture : null);
  const front = (c) => c && { ...c, picture: known(`${c.id}-front.webp`) };
  // Children take the eyes and the colour of their parents. Eyes of is the first one with the same eyes.
  const adult = (c) => c && { ...front(c), colour: characters[c.id]?.colour, eyesOf: characters[c.id]?.eyesOf };
  const young = (y, field) => ({ ...y, picture: known(youngPicture(y, field)) });
  return {
    versions: versions.map((v) => ({
      ...v,
      baby: front(v.baby),
      cannotBreed: front(v.cannotBreed),
      fields: v.fields.map((f) => ({ ...f, kid: front(f.kid), groups: f.groups.map((g) => ({ young: young(g.young, f.name), adults: g.adults.map(adult) })) })),
      special: { ...v.special, kid: front(v.special.kid), adult: adult(v.special.adult), youngs: v.special.youngs.map((y) => young(y, y.field)) },
    })),
    ...rest,
    myLab: { ...myLab, newcomers: myLab.newcomers.map(adult) },
  };
}

export function dataFile(texts, { version, readOn, myLab }) {
  const out = { version, readOn, ...toyPictures(choosePictures(readAll(texts))) };
  out.myLab.readOn = myLab;
  return `// Written by npm run import. Do not change it by hand.\nwindow.TAMA = ${JSON.stringify(out, null, 1)};\n`;
}

async function run() {
  const texts = {};
  const { version } = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
  const dateFile = new URL('source/read-on.json', root);
  let { readOn, myLab } = JSON.parse(readFileSync(dateFile, 'utf8'));
  const fresh = process.argv.includes('--fetch');
  for (const [name, page] of Object.entries(pages)) {
    texts[name] = fresh ? await fetchPage(page) : readFileSync(new URL(`source/${name}.txt`, root), 'utf8');
  }
  if (fresh) readOn = myLab = new Date().toLocaleDateString('sv');
  // Everything is read before anything is written, so a page that cannot be read changes nothing.
  const read = { list: texts['character-list'], article: texts.article, items: texts['item-list'], search: texts['my-lab-list'] };
  checkPlaces(readAll(read), readSource('places'));
  const data = dataFile(read, { version, readOn, myLab });
  if (fresh) {
    for (const name of Object.keys(pages)) writeFileSync(new URL(`source/${name}.txt`, root), texts[name]);
    writeFileSync(dateFile, `{ "readOn": "${readOn}", "myLab": "${myLab}" }\n`);
  }
  writeFileSync(new URL('data.js', root), data);

  const folder = new URL('images/', root);
  console.log(`data.js is written. ${pictureReport(data, existsSync(folder) ? readdirSync(folder) : null)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await run();
