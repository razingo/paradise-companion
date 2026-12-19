// Turns the wiki text of the character list and of the Tamagotchi Paradise article into the data of the app.
// A value the wiki does not have becomes null or an empty list. Anything that cannot be placed stops the import.

const fileKey = (name) => name.trim().replace(/_/g, ' ');
const filesIn = (text) => [...text.matchAll(/\[\[File:([^\]|]+)/g)].map((m) => fileKey(m[1]));
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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

// A table as a list of rows. A row that spans the table is a heading for the rows below it.
function table(text) {
  const start = text.indexOf('{|');
  if (start < 0) return [];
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
  return rows;
}

function needs(text) {
  const value = (name) => {
    const line = bullets(text).find((b) => b.startsWith(`'''${name}'''`));
    return line ? plain(line).replace(/^[^:]*:\s*/, '') || null : null;
  };
  return { hunger: value('Hunger'), happiness: value('Happiness'), sickness: value('Sickness') };
}

const beforeTable = (text) => text.split('{|')[0];

function readFoods(text) {
  const foods = new Map();
  for (const line of bullets(text)) {
    const m = line.match(/^\[\[File:([^\]|]+)[^\]]*\]\]\s*=\s*([^:]+):\s*Obtained from (.*)$/);
    if (!m) continue;
    const list = plain(m[3]).replace(/\.$/, '').split(/,\s*(?:or\s+)?|\s+or\s+/);
    foods.set(fileKey(m[1]), { type: m[2].trim(), list });
  }
  return foods;
}

function readLifespans(list) {
  const general = sections(list, 2).find((s) => s.title === 'General Overview');
  const lines = bullets(sections(general.text, 3).find((s) => s.title === 'Lifespan').text).map(plain);
  const of = (stage) => {
    const line = lines.find((l) => l.startsWith(`${stage}:`));
    return line ? line.replace(/^[^:]*:\s*/, '').split(',')[0] : null;
  };
  const adult = of('Adult');
  return {
    baby: of('Baby'),
    kid: of('Kid'),
    young: of('Young'),
    adult: adult?.startsWith('Indefinite') ? 'Until it dies, breeds or you pick a new egg' : adult,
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

function readGame(section, lasts, foods) {
  const stage = Object.fromEntries(sections(section.text, 3).map((s) => [s.title.split(' ')[0], s.text]));
  // Later games keep the foods of earlier ones; an icon used again gets its new meaning.
  for (const [icon, food] of readFoods(stage.Young)) foods.set(icon, food);

  const step = (row, life, stageNeeds, get = row.Obtaining) => {
    const name = plain(row.Character);
    return {
      id: slug(name),
      name,
      lasts: life,
      needs: row['Needs Rate'] === undefined ? stageNeeds : needs(row['Needs Rate']),
      get: bullets(get).map((b) => plain(b).replace(/\*$/, '')),
      pictures: [row.Artwork, row['Tama Sprite']].flatMap(filesIn),
    };
  };

  const babyRow = table(stage.Baby)[0];
  const baby = step(babyRow, lasts.baby, needs(beforeTable(stage.Baby)));
  const kidNeeds = needs(beforeTable(stage.Kid));
  const kids = table(stage.Kid).map((row) => step(row, lasts.kid, kidNeeds));
  const youngNeeds = needs(beforeTable(stage.Young));
  const youngs = table(stage.Young).map((row) => {
    const icon = filesIn(row.Obtaining).find((f) => foods.has(f));
    const asked = plain(row.Obtaining).match(/Have majority (.+?) icons/)?.[1];
    const food = icon && foods.get(icon);
    return {
      ...step(row, lasts.young, youngNeeds),
      field: plain(row.heading),
      species: plain(row.Species),
      sprite: filesIn(row['Field Sprite'])[0],
      foods: food ? { type: asked, also: food.type === asked ? null : food.type, list: food.list } : null,
      noDiet: /diet is indeterminate/.test(row.Obtaining),
      note: bullets(row.Notes).map(plain),
    };
  });

  const adultStep = (row) => {
    const role = plain(row['Predator or Prey?'] ?? '');
    return { ...step(row, lasts.adult), role: role === 'No' || !role ? null : role };
  };
  const fields = new Map();
  const specials = new Map();
  let cannotBreed = null;
  for (const part of sections(stage.Adult, 4)) {
    const rows = table(part.text);
    if (part.title === 'Any Field') {
      cannotBreed = adultStep(rows[0]);
      continue;
    }
    const own = youngs.filter((y) => y.field === part.title);
    const kid = kids.find((k) => own.some((y) => y.get.some((g) => g.includes(k.name))));
    if (!kid || own.length === 0) throw new Error(`No kid or young form found for ${part.title}`);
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
    fields.set(part.title, { name: part.title, kid, groups });
  }
  return { baby, fields, specials, cannotBreed, foodPoints: /5 points adding one food icon/.test(stage.Young) };
}

export function readParadise(list, article) {
  const lasts = readLifespans(list);
  const foods = new Map();
  const games = sections(list, 2)
    .filter((s) => / Versions?$/.test(s.title))
    .map((s) => readGame(s, lasts, foods));
  const versions = readVersions(article).map((v) => {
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
      foodPoints: game.foodPoints,
      baby: game.baby,
      fields,
      special: game.specials.get(v.special),
      cannotBreed: game.cannotBreed,
    };
  });
  return { versions };
}
