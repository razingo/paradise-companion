// Turns the wiki text of the character list, the item list, the Tamagotchi Paradise article and the list of My Lab into the data of the app.
// An empty cell becomes null or an empty list, a gap. Text that cannot be read or placed stops the import.

const fileKey = (name) => name.trim().replace(/_/g, ' ');
const PLACEHOLDER = 'Placeholder.png';
const filesIn = (text) => [...text.matchAll(/\[\[File:([^\]|]+)/g)].map((m) => fileKey(m[1]));
// What people mark is saved under these ids. The wiki's new name for something old gets the old id, see source/same-as.json.
let sameAs = {};
const slug = (name) => {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return Object.hasOwn(sameAs, id) ? sameAs[id] : id;
};

function plain(text) {
  return text
    .replace(/\[\[File:[^\]]*\]\]/g, '')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/\[https?:\S+ ([^\]]*)\]/g, '$1')
    .replace(/'''?/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const bullets = (text) =>
  text.split('\n').filter((l) => l.startsWith('*')).map((l) => l.replace(/^\*+\s*/, ''));

function sections(text, level) {
  const mark = '='.repeat(level);
  const found = [];
  let current = null;
  for (const line of text.split('\n')) {
    const m = line.match(/^(=+)\s*(.*?)\s*\1\s*$/);
    if (m && m[1] === mark) found.push((current = { title: plain(m[2]), text: '' }));
    else if (m && m[1].length < level) current = null;
    else if (current) current.text += `${line}\n`;
  }
  return found;
}

// A table as a list of rows, with every column the app needs. A row that spans the table is a heading for the rows below it.
function table(text, needed) {
  const start = text.indexOf('{|');
  if (start < 0) throw new Error(`A table with ${needed.join(', ')} is missing`);
  const columns = [];
  const rows = [];
  let cells = null;
  let heading = '';
  const close = () => {
    if (cells?.length) {
      const row = { heading };
      columns.forEach((name, i) => (row[name] = cells[i] ?? ''));
      rows.push(row);
    }
    cells = null;
  };
  for (const line of text.slice(start).split('\n').slice(1)) {
    if (line.startsWith('|}')) break;
    if (line.startsWith('|-')) close();
    else if (line.startsWith('!') && line.includes('colspan')) heading = line.slice(line.indexOf('|') + 1);
    else if (line.startsWith('!')) columns.push(line.slice(1).trim());
    else if (line.startsWith('|')) (cells ??= []).push(line.slice(1));
    else if (cells?.length) cells[cells.length - 1] += `\n${line}`;
  }
  close();
  const lost = needed.filter((name) => !columns.includes(name));
  if (lost.length) throw new Error(`A table has no column ${lost.join(', ')}`);
  return rows;
}

function needs(text, who) {
  if (!text.trim()) return { hunger: null, happiness: null, sickness: null };
  const value = (name) => {
    const line = bullets(text).find((b) => b.startsWith(`'''${name}'''`));
    if (!line) throw new Error(`Cannot read ${name} of ${who}`);
    return plain(line).replace(/^[^:]*:\s*/, '') || null;
  };
  return { hunger: value('Hunger'), happiness: value('Happiness'), sickness: value('Sickness') };
}

const COLUMNS = ['Character', 'Artwork', 'Tama Sprite', 'Obtaining'];
// The lines of a cell that holds nothing but a list.
function cellLines(text, who) {
  const odd = text.split('\n').find((l) => l.trim() && !l.startsWith('*'));
  if (odd) throw new Error(`Cannot read "${odd.trim()}" of ${who}`);
  return bullets(text).map((b) => plain(b).replace(/\*$/, ''));
}

const beforeTable = (text) => text.split('{|')[0];

function readFoods(text) {
  const foods = new Map();
  for (const line of bullets(text)) {
    if (!/^\[\[File:[^\]]*\]\]\s*=/.test(line)) continue;
    const m = line.match(/^\[\[File:([^\]|]+)[^\]]*\]\]\s*=\s*([^:]+):\s*Obtained from (.*)$/);
    if (!m) throw new Error(`Cannot read the foods in: ${plain(line)}`);
    const list = plain(m[3]).replace(/\.$/, '').split(/,\s*(?:or\s+)?|\s+or\s+/);
    foods.set(fileKey(m[1]), { type: m[2].trim(), list });
  }
  return foods;
}

// The icons in the Tama Cell for care. The text on the adult stage names them once, for all versions.
function readCareIcons(list) {
  const find = (name, words) => {
    const file = list.match(new RegExp(`${words} \\[\\[File:([^\\]|]+)`))?.[1];
    if (!file || fileKey(file) === PLACEHOLDER) throw new Error(`Cannot find the icon for ${name}`);
    return [name, { pictures: [fileKey(file)] }];
  };
  return Object.fromEntries([find('hunger', 'represented by rice ball'), find('happiness', 'and sun'), find('mistake', 'represented by scribbles')]);
}

// The character list and the item list do not always write a food the same way: Carrots and Carrot, Cookies and Cookie.
const foodKey = (name) => name.toLowerCase().replace('northen', 'northern').replace(/[^a-z ]/g, '').split(/ +/).map((w) => w.replace(/(ies|ie)$/, 'y').replace(/s$/, '')).join('');

// How a food is obtained: from an Egg Hunt, or cooked from three of another food and also sold.
function readWay(row, name) {
  const text = plain(row.Obtain);
  const levels = row['Unlock Requirement'];
  const egg = text.match(/^Egg Hunt (?:in|on) the (.+) \((.+)\)$/);
  const level = Number(plain(levels).match(/^Level (\d+)$/)?.[1]);
  const at = egg?.[2].toLowerCase().split(' & ') ?? [];
  if (egg && level && at.every((place) => ['volcano', 'spring'].includes(place))) return { egg: egg[1], at, level };
  const cook = text.match(/^Lab Shop or cook with (.+) x3$/i);
  const cooking = Number(levels.match(/Level (\d+) \(Cooking\)/)?.[1]);
  const shopLevel = Number(levels.match(/Level (\d+) \(Lab Shop\)/)?.[1]);
  const price = plain(row.Cost);
  if (cook && cooking && shopLevel && /^\d+G$/.test(price)) return { cook: cook[1], level: cooking, price, shopLevel };
  throw new Error(`Cannot read how to get ${name}: ${text}, ${price}, ${plain(levels)}`);
}

function readLabWay(row, name) {
  const area = plain(row.Availability).match(/^(.+) - (.+ \d{4})$/);
  const price = plain(row.Cost);
  if (!area || !/^\d+G$/.test(price)) throw new Error(`Cannot read how to get ${name}: ${plain(row.Availability)}, ${price}`);
  return { lab: area[1], opened: area[2], price };
}

// The meals of the item list: those that give points to a type of food, and the ones that are always there and give none.
function readItems(items) {
  const meals = (title, columns) => {
    const part = sections(items, 2).find((s) => s.title === title);
    const food = part && sections(part.text, 3).find((s) => s.title === 'Food');
    if (!food) throw new Error(`The item list has no part ${title} with foods`);
    return table(food.text, columns).map((row) => ({ row, name: plain(row.Name).replaceAll('☀', ' '), text: food.text }));
  };
  const base = meals('Base Device', ['Name', 'Sprite', 'Cost', 'Obtain', 'Unlock Requirement', 'Effect']);
  const lab = meals('Lab Tama Exclusive', ['Name', 'Sprite', 'Cost', 'Availability', 'Effect']);
  if (!/with 5 points needed to obtain a single food cell/.test(base[0].text)) throw new Error('The item list does not say any more that 5 points make a food icon');

  const pictures = ({ row, name }) => {
    const files = filesIn(row.Sprite).filter((file) => file !== PLACEHOLDER);
    if (!files.length) throw new Error(`The item list has no picture for ${name}`);
    return files;
  };
  const withPoints = (meal, way) => {
    const points = plain(meal.row.Effect).match(/\+(\d+) points? to (.+) cell$/);
    return points && { name: meal.name, points: Number(points[1]), way: way(meal.row, meal.name), pictures: pictures(meal), type: points[2] };
  };
  const always = [];
  const foods = [];
  for (const meal of base) {
    const food = withPoints(meal, readWay);
    const effect = plain(meal.row.Effect);
    const instead = effect.match(/replaces Pellets on (.+)$/)?.[1];
    if (food) foods.push(food);
    else if (meal.name === 'Pellets' || instead) always.push({ name: meal.name, on: instead ?? null, pictures: pictures(meal) });
    // The milk is for the baby only.
    else if (meal.name !== 'Milk') throw new Error(`Cannot read the points of ${meal.name}: ${effect}`);
  }
  if (!always.some((m) => !m.on)) throw new Error('The item list has no Pellets');
  for (const meal of lab) {
    const food = withPoints(meal, readLabWay);
    if (!food) throw new Error(`Cannot read the points of ${meal.name}: ${plain(meal.row.Effect)}`);
    foods.push(food);
  }
  return { foods, always };
}

// Puts the foods of the item list to the types of the character list, under the names the character list uses.
function placeFoods(types, meals) {
  const left = new Set(meals);
  const placed = {};
  for (const { type, also, list } of types) {
    const mine = meals.filter((m) => m.type === type || m.type === also);
    const own = list.map((name) => {
      const found = mine.filter((m) => !m.way.lab && foodKey(m.name) === foodKey(name));
      if (found.length !== 1) throw new Error(`The item list has ${found.length} lines for the food ${name} of the type ${type}`);
      left.delete(found[0]);
      return { ...found[0], name };
    });
    for (const { name, way } of own.filter((m) => m.way.cook)) {
      const from = own.find((m) => foodKey(m.name) === foodKey(way.cook));
      if (!from) throw new Error(`Cannot find what ${name} is cooked from: ${way.cook}`);
      way.cook = from.name;
    }
    const lab = mine.filter((m) => m.way.lab);
    for (const m of lab) left.delete(m);
    placed[type] = [...own, ...lab].map(({ name, points, way, pictures }) => ({ name, points, way, pictures })).sort((a, b) => a.points - b.points);
  }
  if (left.size) throw new Error(`No type of food on the character list for ${[...left].map((m) => `${m.name} (${m.type})`).join(', ')}`);
  return placed;
}

function readLifespans(list) {
  const general = sections(list, 2).find((s) => s.title === 'General Overview');
  const lines = bullets(sections(general.text, 3).find((s) => s.title === 'Lifespan').text).map(plain);
  const of = (stage) => {
    const line = lines.find((l) => l.startsWith(`${stage}:`));
    if (!line) throw new Error(`Cannot read the lifespan of the stage ${stage}`);
    return line.replace(/^[^:]*:\s*/, '').split(',')[0];
  };
  const adult = of('Adult');
  return {
    baby: of('Baby'),
    kid: of('Kid'),
    young: of('Young'),
    adult: adult.startsWith('Indefinite') ? 'Until it dies, breeds or you pick a new egg' : adult,
  };
}

function readVersions(article) {
  const text = sections(article, 2).find((s) => s.title === 'Versions').text;
  const versions = [];
  for (const raw of bullets(text)) {
    const line = plain(raw.replace(/\{\{[^}]*\}\}/g, ''));
    const special = line.match(/(\S+) is the special character exclusive to this version/);
    if (!special) continue;
    const start = line.match(/start (?:in|on) the (.+?) and unlock (?:the )?(.+?) and (.+?) as (the (?:planet|Tama Galaxy) levels up)/);
    if (!start) throw new Error(`Cannot read the fields of this version: ${line}`);
    const name = raw.match(/'''(.+?)'''/)[1];
    const fields = start.slice(1, 4).map((f) => (/ (Field|Planet)$/.test(f) ? f : `${f} Field`));
    versions.push({ id: slug(name), name, special: special[1], fields, unlocks: start[4] });
  }
  return versions;
}

function readGame(section, lasts, foods, icons) {
  const stage = Object.fromEntries(sections(section.text, 3).map((s) => [s.title.split(' ')[0], s.text]));
  // Later games keep the foods of earlier ones; an icon used again gets its new meaning.
  for (const [icon, food] of readFoods(stage.Young)) foods.set(icon, food);

  const step = (row, life, stageText) => {
    const name = plain(row.Character);
    return {
      id: slug(name),
      name,
      lasts: life,
      needs: needs(row['Needs Rate'] ?? beforeTable(stageText), name),
      get: cellLines(row.Obtaining, name),
      pictures: [row.Artwork, row['Tama Sprite']].flatMap(filesIn),
    };
  };

  const setIcon = (name, file, where) => {
    if (!file || file === PLACEHOLDER || (icons[name] && icons[name].pictures[0] !== file)) throw new Error(`Cannot find the icon for ${name || where}`);
    icons[name] = { pictures: [file] };
  };
  const babyRow = table(stage.Baby, COLUMNS)[0];
  const baby = step(babyRow, lasts.baby, stage.Baby);
  const kidIcons = new Map();
  const kids = table(stage.Kid, COLUMNS).map((row) => {
    const kid = step(row, lasts.kid, stage.Kid);
    const [, icon, file] = row.Obtaining.match(/there are 4 ([^[]+?) \[\[File:([^\]|]+)/) ?? [];
    kidIcons.set(kid, { icon, file: file && fileKey(file) });
    return kid;
  });
  const youngs = table(stage.Young, [...COLUMNS, 'Field Sprite', 'Species', 'Notes']).map((row) => {
    const icon = filesIn(row.Obtaining).find((f) => foods.has(f));
    const asked = plain(row.Obtaining).match(/Have majority (.+?) icons/)?.[1];
    const food = icon && foods.get(icon);
    const noDiet = /diet is indeterminate/.test(row.Obtaining);
    if (row.Obtaining.trim() && !noDiet && !(food && asked)) throw new Error(`Cannot find the foods of ${plain(row.Character)}`);
    if (food) setIcon(asked, icon);
    return {
      ...step(row, lasts.young, stage.Young),
      field: plain(row.heading),
      species: plain(row.Species),
      sprite: filesIn(row['Field Sprite'])[0],
      foods: food ? { type: asked, also: food.type === asked ? null : food.type, list: food.list } : null,
      noDiet,
      note: cellLines(row.Notes, plain(row.Character)),
    };
  });

  // An empty cell stays a gap. Only Bbmarutchi, who cannot breed and has no such cell, counts as neutral all the same.
  const ROLES = { Prey: 'Prey', Predator: 'Predator', No: 'Neutral', '': null };
  const adultStep = (row) => {
    const adult = step(row, lasts.adult);
    const word = plain(row['Predator or Prey?'] ?? '');
    if (!(word in ROLES)) throw new Error(`Cannot tell whether ${adult.name} is prey or predator: ${word}`);
    return { ...adult, role: adult.name === 'Bbmarutchi' ? 'Neutral' : ROLES[word] };
  };
  const fields = new Map();
  const specials = new Map();
  let cannotBreed = null;
  for (const part of sections(stage.Adult, 4)) {
    const any = part.title === 'Any Field';
    const rows = table(part.text, [...COLUMNS, 'Needs Rate', ...(any ? [] : ['Predator or Prey?'])]);
    if (any) {
      cannotBreed = adultStep(rows[0]);
      continue;
    }
    const own = youngs.filter((y) => y.field === part.title);
    const kid = kids.find((k) => own.some((y) => y.get.some((g) => g.includes(k.name))));
    if (!kid || own.length === 0) throw new Error(`No kid or young form found for ${part.title}`);
    const { icon, file } = kidIcons.get(kid);
    setIcon(icon, file, part.title);
    const groups = own.map((young) => ({ young, adults: [] }));
    for (const row of rows) {
      const species = plain(row.heading).replace(/ Species$/, '');
      if (species === '???') {
        const icons = filesIn(row.heading);
        const from = own.filter((y) => icons.includes(y.sprite));
        if (from.length !== icons.length) throw new Error(`Not every young form of ${plain(row.Character)} was found`);
        specials.set(plain(row.Character), { adult: adultStep(row), kid, youngs: from });
        continue;
      }
      const group = groups.find((g) => g.young.species === species);
      if (!group) throw new Error(`No young form of the ${species} species in ${part.title}`);
      group.adults.push(adultStep(row));
    }
    // The chart has room for four conditions, one for each adult.
    const odd = groups.find((g) => g.adults.length !== 4);
    if (odd) throw new Error(`${odd.young.name} in ${part.title} has ${odd.adults.length} adults, not 4`);
    fields.set(part.title, { name: part.title, icon, kid, groups });
  }
  return { baby, fields, specials, cannotBreed };
}

// The list of My Lab writes one food in its own way. A line here that is no longer needed stops the import.
const MISSPELT = { 'Chasu Pork': 'Chashu Pork' };

// Who comes in Tama Search: for each place its four foods, who can come to each, and the rare one. By is source/my-lab.json: for each
// character that is only on My Lab the planet to raise it on and its young form, which the wiki does not have.
export function readSearch(text, { versions, foods, always }, by, same = {}) {
  sameAs = same;
  const fields = new Map(versions.flatMap((v) => v.fields).map((f) => [f.name, f]));
  const home = (planet) => versions.find((v) => v.fields.some((f) => f.name === planet));
  const specials = versions.map((v) => ({ place: v.fields[0].name, adult: v.special.adult }));
  const unused = new Set(Object.keys(MISSPELT));
  const newcomers = [];
  let late = null;
  const part = sections(text, 2).find((s) => s.title === 'List of Obtainable Characters');
  if (!part) throw new Error('The list of My Lab has no part List of Obtainable Characters');
  const places = [];
  for (const { title, text: inside } of sections(part.text, 3)) {
    const rows = table(inside, ['Character', 'Obtaining', 'Tama Sprite']);
    if (title === 'All Fields') {
      const [row] = rows;
      if (rows.length !== 1 || late || !/fails early in Tama Search/.test(row.Obtaining)) throw new Error('Cannot read who comes when Tama Search ends early');
      late = slug(plain(row.Character));
      if (!versions.some((v) => v.cannotBreed?.id === late)) throw new Error(`No version has ${plain(row.Character)}, who comes when Tama Search ends early`);
      continue;
    }
    const field = fields.get(title);
    if (!field) throw new Error(`The list of My Lab has a place that no version has: ${title}`);
    // The foods of this place alone, as Big Meat and others stand at two types.
    const known = [...new Set(field.groups.map((g) => g.young.foods?.type).filter(Boolean))].flatMap((type) => foods[type]);
    known.push(always.find((m) => m.on === title) ?? always.find((m) => !m.on));
    const adults = [...field.groups.flatMap((g) => g.adults), ...specials.filter((s) => s.place === title).map((s) => s.adult)];
    const place = { name: title, foods: [], rare: null };
    for (const row of rows) {
      const name = plain(row.Character);
      const way = plain(row.Obtaining);
      const id = slug(name);
      const written = way.match(/^Attracted by (.+)$/)?.[1];
      const isNew = Object.hasOwn(by, name);
      if (!isNew && !adults.some((a) => a.id === id)) throw new Error(`${name} is not a character of the ${title}. Is it new on My Lab? Then add it to source/my-lab.json`);
      if (way === 'Obtained in a rare event' && !place.rare && !isNew) {
        place.rare = id;
        continue;
      }
      if (!written) throw new Error(`Cannot read how ${name} comes in the ${title}: ${way}`);
      if (MISSPELT[written]) unused.delete(written);
      const found = known.filter((m) => foodKey(m.name) === foodKey(MISSPELT[written] ?? written));
      if (found.length !== 1) throw new Error(`The ${title} has ${found.length} foods called ${written}`);
      const [{ name: foodName, pictures }] = found;
      let food = place.foods.find((f) => f.name === foodName);
      if (!food) place.foods.push((food = { name: foodName, pictures, who: [] }));
      if (food.who.includes(id)) throw new Error(`${name} stands twice at ${foodName}`);
      food.who.push(id);
      if (!isNew) continue;
      const [planet, young] = by[name];
      const on = fields.get(planet);
      const form = on?.groups.find((g) => g.young.name === young)?.young;
      if (!form) throw new Error(`source/my-lab.json: no ${young} on ${planet} for ${name}`);
      if (newcomers.some((n) => n.id === id)) throw new Error(`${name} is new at two places`);
      newcomers.push({ id, name, on: home(planet).id, planet, young: form.id, place: title, food: foodName, pictures: [`${name} My Lab.png`] });
    }
    if (place.foods.length !== 4) throw new Error(`The ${title} has ${place.foods.length} foods, not 4`);
    places.push(place);
  }
  if (!late) throw new Error('The list of My Lab does not say who comes when Tama Search ends early');
  if (unused.size) throw new Error(`The wiki has corrected ${[...unused].join(', ')}. Take it out of MISSPELT`);
  const gone = Object.keys(by).filter((name) => !newcomers.some((n) => n.name === name));
  if (gone.length) throw new Error(`source/my-lab.json has ${gone.join(', ')}, who is not on the list of My Lab`);
  return { id: 'my-lab', name: 'My Lab Tamagotchi', places, late, newcomers };
}

export function readParadise(list, article, items, same = {}) {
  sameAs = same;
  const lasts = readLifespans(list);
  const foods = new Map();
  const icons = readCareIcons(list);
  const games = sections(list, 2)
    .filter((s) => / Versions?$/.test(s.title))
    .map((s) => readGame(s, lasts, foods, icons));
  const named = readVersions(article);
  for (const name of games.flatMap((g) => [...g.specials.keys()])) {
    if (!named.some((v) => v.special === name)) throw new Error(`The article names no version for ${name}`);
  }
  const versions = named.map((v) => {
    const game = games.find((g) => g.specials.has(v.special));
    if (!game) throw new Error(`The list has no character ${v.special} for ${v.name}`);
    const fields = v.fields.map((name) => {
      if (!game.fields.has(name)) throw new Error(`The list has no ${name} for ${v.name}`);
      return game.fields.get(name);
    });
    return {
      id: v.id,
      name: v.name,
      unlocks: v.unlocks,
      baby: game.baby,
      fields,
      special: game.specials.get(v.special),
      cannotBreed: game.cannotBreed,
    };
  });
  const types = versions.flatMap((v) => v.fields.flatMap((f) => f.groups.map((g) => g.young.foods))).filter(Boolean);
  const meals = readItems(items);
  return { versions, icons, foods: placeFoods(types.filter((t, i) => types.findIndex((x) => x.type === t.type) === i), meals.foods), always: meals.always };
}
