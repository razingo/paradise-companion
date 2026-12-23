// The growth chart: a field from the baby to its adults, with what each step takes, and below it how to get the foods.
const placeId = (place) => place.toLowerCase().replaceAll(' ', '-');
const shortPlace = (place) => place.replace(/ (Field|Planet)$/, '');
const inPlace = (place) => (place.endsWith('Planet') ? `on ${place}` : `in the ${place}`);

// An icon of the Tama Cell ("cell") or a food ("meal"). Screen readers skip it, the words next to it say the same.
const DRAWINGS = { cell: ICONS, meal: FOODS, way: WAYS };
const drawnArt = (kind, name) => `<svg class="${kind}" data-name="${safe(name)}" viewBox="0 0 32 32" aria-hidden="true">${DRAWINGS[kind][name] ?? ''}</svg>`;
const art = (kind, name, picture) => (TAMA.drawn
  ? drawnArt(kind, name)
  : `<img class="${kind}" src="images/${encodeURIComponent(picture)}" data-name="${safe(name)}" alt="">`);
const icon = (name) => art('cell', name, TAMA.icons[name].picture);
const meal = (food) => art('meal', food.name, food.picture);
const amount = (name, number) => `<span class="amount">${icon(name)}<b>${number}</b></span>`;

// The game's own drawing for a connection: two toys and a heart.
const TOYS = '<svg class="toys" viewBox="0 0 56 32" aria-hidden="true"><g stroke="#33222c" stroke-width="1.6"><ellipse cx="13" cy="17" rx="10.5" ry="12.5" fill="var(--shell)"/><ellipse cx="43" cy="17" rx="10.5" ry="12.5" fill="#ffe08a"/><rect x="7.5" y="11" width="11" height="9" rx="2" fill="#fff"/><rect x="37.5" y="11" width="11" height="9" rx="2" fill="#fff"/></g><path d="M28 14c-2-3-6 0 0 5 6-5 2-8 0-5z" fill="#e8487f"/></svg>';
const THREE = '<svg class="cell three" viewBox="0 0 32 32" aria-hidden="true"><g stroke="#33222c" stroke-width="1.5"><circle cx="11" cy="11" r="7" fill="#ffd34d"/><circle cx="22" cy="14" r="7" fill="#7bcf6b"/><circle cx="14" cy="22" r="7" fill="#6dbdf9"/></g></svg>';
const TREE = '<svg class="tree" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h5M10 5v14M10 5h4M10 12h4M10 19h4" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor"><circle cx="4" cy="12" r="3"/><circle cx="17" cy="5" r="3"/><circle cx="17" cy="12" r="3"/><circle cx="17" cy="19" r="3"/></g></svg>';

// What the wiki says about the adults of a young form, always the same four.
const CARE = ['0 care mistakes|Fill Hunger and Happy meters 5+ times each', '0-1 care mistakes|If 0 care mistakes, do not fill Hunger and Happy meters 5+ times each', '2-5 care mistakes', '6+ care mistakes'];
const careHeads = () => [
  amount('mistake', '0') + amount('hunger', '5+') + amount('happiness', '5+'),
  `${amount('mistake', '0-1')}<small>at 0: not both <span>${icon('hunger')}${icon('happiness')}5+</span></small>`,
  amount('mistake', '2-5'),
  amount('mistake', '6+'),
].map((inside) => `<div class="head" aria-hidden="true">${inside}</div>`).join('');

// A long name goes on in a second line: its last word as a whole, or else before tchi if that is enough.
const longName = (name) => `<b class="name">${safe(name).replace(/\S+$/, (word) => `<span class="word">${word.replace(/tchi$/, '<wbr>tchi')}</span>`)}</b>`;
const who = (character, role, before = '', drawn = face) => `<div class="who2 ${role}">${before}${drawn(character)}${longName(character.name)}</div>`;

// There is no room for the word at the picture, so the sign stands alone.
const mark = (role) => (hunts(role) ? `<span class="mark ${role.toLowerCase()}" role="img" aria-label="${role}">${sign(ROLES[role])}</span>` : '');

// What an adult needs stands in the head of its column. Words that differ from it stand under the name.
// Base is the address of the version or the field that its life belongs to, and on are the versions its tick counts for.
function adultLink(base, adult, care, on) {
  const own = adult.get.join('|') === care ? `<span class="aloud">, ${safe(adult.get.join(', '))}</span>` : `<span class="own">${orGap(adult.get.join(', '))}</span>`;
  return `<a class="adult" href="#${base}/${adult.id}" ${holds(adult, on)}>${marked(adult, mark(adult.role))}${longName(adult.name)}${own}</a>`;
}

// Pellets, or what takes their place there.
const always = (place) => TAMA.always.find((m) => m.on === place) ?? TAMA.always.find((m) => !m.on);
const points = (n) => `<b class="points" role="img" aria-label="${n ? `plus ${n}` : '0 points'}">${n ? `+${n}` : 0}</b>`;
const typeOf = (young) => `<p class="type">${young.foods ? `${icon(young.foods.type)}<span>most <b>${safe(young.foods.type)}</b></span>` : '<b>No clear type</b>'}</p>`;

// The foods of a young form on the line that leads to it, where there is room.
function diet(young, place) {
  const foods = young.foods ? TAMA.foods[young.foods.type] : [{ ...always(place), points: 0, way: {} }];
  const line = (f) => `<li>${meal(f)}<span class="name">${safe(f.name)}</span>${f.way.lab ? '<i>only Lab Tama</i>' : ''}${points(f.points)}</li>`;
  return `<div class="diet">${typeOf(young)}<ul>${foods.map(line).join('')}${young.foods ? '' : '<li class="words">or equal amounts of different types</li>'}</ul></div>`;
}

function group(base, f, { young, adults }, on) {
  const lead = young.foods ? icon(young.foods.type) : meal(always(f.name));
  // The sign leads to the table of these foods, see toFoods() in app.js.
  const short = `<button class="short" type="button" aria-label="${young.foods ? `most ${safe(young.foods.type)}` : 'no clear type'}"><span>${lead}</span></button>`;
  return `<div class="group">${diet(young, f.name)}${who(young, 'young', short)}${adults.map((a, i) => adultLink(base, a, CARE[i], on)).join('')}</div>`;
}

function special(v, base) {
  const { adult, youngs } = v.special;
  const names = youngs.map((y) => y.name.replace(/ Young$/, ''));
  const known = /^Connect an? .+ version with two different versions during the Young Stage$/.test(adult.get[0]);
  const how = known ? `Connect with two different versions while it is ${names.slice(0, -1).join(', ')} or ${names[names.length - 1]} Young` : adult.get.join('. ');
  return `<div class="special"><div class="from">${youngs.map((y) => face(y)).join('')}</div><div class="how"><span class="amount" aria-hidden="true">${TOYS}<b>2</b></span><p>${orGap(how)}</p></div>
    <a class="adult" href="#${base}/${adult.id}" ${holds(adult, [v.id])}>${marked(adult, mark(adult.role))}${longName(adult.name)}<span class="tag">special</span></a></div>`;
}

// Bbmarutchi. Its two ways in short, or the words of the wiki when they are others.
const ASIDE = ['Evolves after 4 hours in the Baby stage by maintaining less than four of a single Field Cell type', 'Can also be obtained from the Kid stage by consistently switching fields'];
function aside(character, where = 'aside') {
  const known = ASIDE.every((words, i) => character.get[i]?.startsWith(words));
  const how = known ? '4 hours as a baby with fewer than 4 of each field icon, or a kid that keeps switching fields. Cannot breed' : character.get.join('. ');
  return `<div class="${where}">${(where === 'aside' ? resident : face)(character)}<p><b>${safe(character.name)}</b> ${orGap(how)}</p></div>`;
}

const levelOf = (v) => (/Galaxy/.test(v.unlocks) ? 'Galaxy Level' : 'Planet Level');

function wayTo(v, { way }, foods) {
  const line = (kind, words) => `<p>${drawnArt('way', kind)}<span>${words}</span></p>`;
  if (way.egg) return line('egg', `Egg Hunt ${safe(inPlace(way.egg))}, at the ${way.at.join(' or ')}${way.level > 1 ? `, from ${levelOf(v)} ${way.level}` : ''}`);
  if (way.lab) return line('lab', `Only from a Lab Tama: ${safe(way.lab)}, opened in ${safe(way.opened)}, ${safe(way.price)}`);
  return line('cook', `Cook 3 ${meal(foods.find((f) => f.name === way.cook))} ${safe(way.cook)}, from ${levelOf(v)} ${way.level}`)
    + line('shop', `Lab Shop, ${safe(way.price)}, from ${levelOf(v)} ${way.shopLevel}`);
}

function meals(v, f, young) {
  const row = (food, way) => `<li>${meal(food)}<strong>${safe(food.name)}</strong>${points(food.points ?? 0)}<div>${way}</div></li>`;
  const plain = always(f.name);
  const foods = young.foods && TAMA.foods[young.foods.type];
  const rows = foods
    ? foods.map((food) => row(food, wayTo(v, food, foods))).join('')
    : `${row(plain, `<p>You always have ${plain.name.endsWith('s') ? 'them' : 'it'}, from the kid stage on</p>`)}${f.kid ? '<li class="words">or equal amounts of different types</li>' : ''}`;
  return `<ul>${rows}</ul>`;
}

function key(v, fields) {
  const line = (picture, words) => `<li>${picture}<span>${words}</span></li>`;
  const there = fields.flatMap((f) => adultsIn(v, f)).map((a) => a.role);
  const meaning = { Prey: 'Prey. Cannot breed with a predator on one device', Predator: 'Predator. Cannot breed with a prey on one device' };
  return `<h3>What the icons mean</h3><ul>${fields.map((f) => line(icon(f.icon), `One for every 15 minutes the baby spends ${safe(inPlace(f.name))}`)).join('')}${
    line(icon(fields[0].groups.find((g) => g.young.foods).young.foods.type), 'A type of food. 5 points make one icon. Only the newest 4 icons stay, and the type with the most of them counts')}${
    line(icon('hunger'), 'Hunger filled to the top. 5+ means 5 times or more')}${
    line(icon('happiness'), 'Happiness filled to the top. 5+ means 5 times or more')}${
    line(icon('mistake'), 'A care mistake: a call not answered within 15 minutes, counted from the kid stage on')}${
    fields.includes(v.fields[0]) ? line(TOYS, 'Connect with another version') : ''}${
    Object.keys(meaning).filter((r) => there.includes(r)).map((r) => line(mark(r), meaning[r])).join('')}${
    line(`<span class="tick">${sign(TICK)}</span>`, 'You have raised it')}</ul>`;
}

// In All the headline is the field alone, so that the charts next to each other start at one height, and Bbmarutchi, who belongs to
// none of the fields, stands once below all three charts, see arrangeCharts().
function fieldChart(v, f, alone, base = v.id, on = [v.id]) {
  const takes = `<div class="takes"><span class="amount" role="img" aria-label="4 ${safe(f.icon)} icons">${icon(f.icon)}<b>4</b></span><span>one for every 15 minutes ${safe(inPlace(f.name))}</span></div>`;
  return `<section class="plant columns"><h2 tabindex="-1">${safe(f.name)}${alone ? ` ${whenOpen(v, f)}` : ''}</h2>
    <div class="chart">
      <div class="early"><div class="backdrop">${scene(f.name)}</div>${v.cannotBreed && (alone || base !== v.id) ? aside(v.cannotBreed) : ''}${who(v.baby, 'baby', '', resident)}${takes}${who(f.kid, 'kid', '', resident)}</div>
      ${careHeads()}${f.groups.map((g) => group(base, f, g, on)).join('')}${f === v.fields[0] ? special(v, base) : ''}
    </div>
    <div class="foods"><h3>Foods, their points and how to get them</h3><div class="lists">${f.groups.map((g) => `<div class="meals" tabindex="-1">${typeOf(g.young)}${meals(v, f, g.young)}</div>`).join('')}</div></div>
    <div class="key">${key(v, [f])}</div></section>`;
}

// The chart of a field by itself, without a version around it.
function landChart({ v, f }) {
  const base = `field/${placeId(f.name)}`;
  return `${bar('Growth chart', backTo(base, f.name))}${hint()}${fieldChart(v, f, false, base, versionsWith(f.name).map((x) => x.id))}`;
}

function chartPage(v, id = placeId(v.fields[0].name)) {
  const fields = v.fields.filter((f) => id === 'all' || placeId(f.name) === id);
  if (!fields.length) return notOn(v);
  const charts = fields.map((f) => fieldChart(v, f, id !== 'all')).join('');
  return `${views(v, 'chart', id)}${hint()}</div><div class="panel">
    ${id === 'all' ? `<div class="all-charts"><div class="charts" role="region" aria-labelledby="to-all">${charts}</div>${v.cannotBreed ? aside(v.cannotBreed, 'outsider') : ''}</div><div class="key together">${key(v, fields)}</div>` : charts}</div>`;
}
