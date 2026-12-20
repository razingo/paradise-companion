// Draws the page for the address behind the #. Nothing is the welcome page. A version can have a character, or one of its
// two views, list and chart, with a field. field/ and a name is the page of a field or planet, which has characters and a chart too.
// calendar is the page of the calendar, see events.js.
const GAP = 'not on the wiki';
const WIKI = 'https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise';

const safe = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const orGap = (text) => (text ? safe(text) : GAP);
const list = (lines) => (lines.length ? `<ul>${lines.map((l) => `<li>${safe(l)}</li>`).join('')}</ul>` : `<p>${GAP}</p>`);

function face({ name, picture }) {
  return picture && !TAMA.drawn
    ? `<img class="face" src="images/${encodeURIComponent(picture)}" data-name="${safe(name)}" alt="" loading="lazy">`
    : standIn(name);
}

// Drawn where a picture is missing: a small creature, always the same one for the same name.
const EARS = [
  '<path d="M14 24 12 3 29 15ZM46 24 48 3 31 15Z"/>', // pointed
  '<ellipse cx="21" cy="11" rx="5" ry="11"/><ellipse cx="39" cy="11" rx="5" ry="11"/>', // long
  '<circle cx="15" cy="14" r="8"/><circle cx="45" cy="14" r="8"/>', // round
  '<path d="M30 16Q28 6 20 5M30 16Q32 6 40 5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="19" cy="5" r="4"/><circle cx="41" cy="5" r="4"/>', // feelers
  '<path d="M30 15Q14 12 19 1 30 2 30 15 30 2 41 1 46 12 30 15Z"/>', // leaves
  '<path d="M19 17 22 6 27 13 30 2 33 13 38 6 41 17Z"/>', // a crest
];
const BODIES = [
  '<ellipse cx="30" cy="33" rx="23" ry="20"/>',
  '<path d="M30 12C46 12 52 30 52 40 52 50 42 54 30 54S8 50 8 40C8 30 14 12 30 12Z"/>',
  '<rect x="8" y="14" width="44" height="39" rx="17"/>',
  '<path d="M30 12C44 12 51 21 51 32V52L44 47 37 53 30 47 23 53 16 47 9 52V32C9 21 16 12 30 12Z"/>',
];
const MOUTHS = ['M25 39q5 5 10 0', 'M27 40h6', 'M24 38q3 4 6 0q3 4 6 0', 'M26 38q4 7 8 0z'];
function standIn(name) {
  let seed = [...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 1000003, 0);
  const pick = (n) => { const i = seed % n; seed = (seed * 48271 + 11) % 2147483647; return i; };
  const hue = pick(24) * 15;
  const [ears, body, mouth, spots] = [EARS[pick(EARS.length)], BODIES[pick(BODIES.length)], MOUTHS[pick(MOUTHS.length)], pick(2)];
  const belly = spots ? `<ellipse cx="30" cy="47" rx="11" ry="6" fill="hsl(${hue} 80% 90%)"/>` : '';
  return `<svg class="face" data-name="${safe(name)}" viewBox="0 0 60 56" aria-hidden="true"><g color="hsl(${(hue + 25) % 360} 62% 62%)" fill="hsl(${(hue + 25) % 360} 62% 62%)">${ears}</g><g fill="hsl(${hue} 70% 74%)">${body}</g>${belly}<circle cx="21" cy="31" r="3"/><circle cx="39" cy="31" r="3"/><circle cx="22" cy="30" r="1" fill="#fff"/><circle cx="40" cy="30" r="1" fill="#fff"/><ellipse cx="16" cy="37" rx="3" ry="2" fill="#ff9ec4"/><ellipse cx="44" cy="37" rx="3" ry="2" fill="#ff9ec4"/><path d="${mouth}" stroke="#33222c" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
}

const STAR = '<path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="currentColor"/>';
const stars = `<svg class="star" viewBox="0 0 20 20" aria-hidden="true">${STAR}</svg>`.repeat(3);

// The picture of a field or planet. Its file has the name of the place.
const scene = (place) => (TAMA.drawn
  ? drawnScene(place)
  : `<img class="scene" src="images/${placeId(place)}.webp" data-place="${safe(place)}" alt="" loading="lazy">`);

// Drawn where the picture of a place is missing: the sky, the ground, and what stands there.
const hills = (far, near) => `<path d="M0 62Q25 38 52 58T100 50V100H0Z" fill="${far}"/><path d="M0 80Q35 60 64 76T100 72V100H0Z" fill="${near}"/>`;
const tree = (x, y, leaf) => `<path d="M${x - 2} ${y}h4v14h-4z" fill="#8a5a3b"/><circle cx="${x}" cy="${y - 6}" r="11" fill="${leaf}"/>`;
const planet = (x, y, r, colour) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.7}" ry="${r * 0.35}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3"/>`;
const dots = (colour, ...at) => at.map(([x, y, r = 2]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join('');
const SCENES = {
  'Land Field': ['#bfe9fb', `${dots('#ffe08a', [80, 22, 9])}${hills('#9bdc8c', '#6cc06a')}${tree(26, 58, '#4fa85c')}${dots('#ff8fbd', [62, 86], [74, 90], [40, 88])}`],
  'Water Field': ['#8fdcf7', `<path d="M0 40q12-9 25 0t25 0 25 0 25 0V100H0Z" fill="#4fb4ea"/><path d="M0 64q12-9 25 0t25 0 25 0 25 0V100H0Z" fill="#2f8fd6"/><path d="M24 100q-8-14 0-24t0-18M80 100q8-12 0-20t0-14" stroke="#3fc79a" stroke-width="5" fill="none" stroke-linecap="round"/>${dots('#fff', [52, 54, 4], [60, 44, 3], [46, 34])}`],
  'Sky Field': ['#a9c8fb', `<path d="M10 92A42 42 0 0 1 94 92" fill="none" stroke="#ff9ec4" stroke-width="6"/><path d="M17 92A35 35 0 0 1 87 92" fill="none" stroke="#ffe08a" stroke-width="6"/>${dots('#fff', [14, 88, 13], [32, 92, 14], [72, 92, 14], [90, 86, 14], [30, 28, 8], [40, 25, 10], [51, 29, 8])}`],
  'Forest Field': ['#a5e6dc', `<path d="M14 0V100M34 0V100M70 0V100M88 0V100" stroke="#3f9f76" stroke-width="7"/><path d="M14 30h1M34 52h1M70 24h1M88 60h1" stroke="#e2f7e6" stroke-width="8"/><path d="M0 84Q40 68 100 82V100H0Z" fill="#2f8067"/><path d="M46 84v-10h8v10z" fill="#fff3df"/><path d="M38 75a12 10 0 0 1 24 0z" fill="#f39ac0"/>`],
  'Tropical Field': ['#ffd0a1', `${dots('#ff8a5c', [72, 46, 16])}<path d="M0 60H100V100H0Z" fill="#49bfc6"/><path d="M0 84Q36 66 78 100H0Z" fill="#f7dd9c"/><path d="M28 84Q34 60 30 40" stroke="#8a5a3b" stroke-width="5" fill="none"/><path d="M30 40Q14 30 6 44M30 40Q46 28 56 42M30 40Q20 20 8 24M30 40Q38 20 52 22" stroke="#3fa35f" stroke-width="6" fill="none" stroke-linecap="round"/>`],
  'Ice Field': ['#d3e4fb', `${hills('#f2f8ff', '#ffffff')}<path d="M30 82a22 22 0 0 1 44 0z" fill="#a9cdf2"/><path d="M45 82a7 9 0 0 1 14 0z" fill="#5f86c4"/>${dots('#fff', [16, 20], [38, 34], [62, 18], [84, 32], [50, 10])}`],
  'Cosmic Planet': ['#2b2f78', `${planet(52, 50, 20, '#c79bf2')}${dots('#fff', [14, 20], [84, 18, 3], [20, 78, 3], [86, 80], [40, 12])}`],
  'New Tamagotchi Planet': ['#35529f', `${planet(50, 52, 20, '#7fd68f')}${dots('#ffe08a', [16, 26, 3], [84, 22], [18, 82], [82, 82, 3])}`],
  'Tamagotchi Planet': ['#4a3a8f', `${planet(50, 50, 20, '#ffd36b')}${dots('#ff9ec4', [18, 18, 3], [82, 24], [14, 76], [86, 74, 3])}`],
};
const drawnScene = (place) => `<svg class="scene" data-place="${safe(place)}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0H100V100H0Z" fill="${SCENES[place]?.[0] ?? '#bfe9fb'}"/>${SCENES[place]?.[1] ?? ''}</svg>`;

// The bar on top: the way home, the way back, the name, the buttons of the page and the look.
const sign = (inside) => `<svg class="sign" viewBox="0 0 24 24" aria-hidden="true">${inside}</svg>`;
const HOME = `<a class="button home" href="#">${sign('<path d="M12 3 2.5 11.5h3V20h5v-5.5h3V20h5v-8.5h3z" fill="currentColor"/>')}<span class="long">Home</span></a>`;
const ARROW = sign('<path d="M14.5 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>');
const backTo = (address, name) => `<a class="button back" href="#${safe(address)}">${ARROW}<span class="long">Back to ${safe(name)}</span></a>`;
// The lightbulb. showLook() fills it.
const LAMP = '<div class="lamp"><button class="button" type="button" id="look"></button></div>';
const bar = (title, back = '', buttons = '') => `<header class="top">${HOME}${back}<h1 tabindex="-1">${title}</h1>${buttons}${LAMP}</header>`;

// A sign for prey and predator, with a shape of its own, so that nobody needs the colour.
const ROLES = {
  Prey: '<g fill="currentColor"><ellipse cx="8.3" cy="7" rx="2.7" ry="6"/><ellipse cx="15.7" cy="7" rx="2.7" ry="6"/><circle cx="12" cy="16" r="6.5"/></g>',
  Neutral: '<circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="3.5"/>',
  Predator: '<path d="M2 4q10 6 20 0l-1.5 8.5-2.7-3.2L15.5 20 12 11 8.5 20 6.2 9.3 3.5 12.5z" fill="currentColor"/>',
};
const roleTag = (role) => `<span class="tag role ${role.toLowerCase()}">${sign(ROLES[role])}${role}</span>`;
const hunts = (role) => role === 'Prey' || role === 'Predator';

function shortNeeds({ hunger, happiness, sickness }) {
  const minutes = (text) => (text ? text.replace(/^.*every (\d+) minutes$/, '$1 min') : GAP);
  const chance = sickness ? sickness.replace(/^(\d+%).*$/, '$1') : GAP;
  return `<p class="needs"><span>Hunger <b>${safe(minutes(hunger))}</b></span> <span>Happiness <b>${safe(minutes(happiness))}</b></span> <span>Sickness <b>${safe(chance)}</b></span></p>`;
}

function card(adult, address) {
  const role = hunts(adult.role);
  const inside = `${face(adult)}<div><b>${safe(adult.name)}</b>${role ? ` ${roleTag(adult.role)}` : ''}${shortNeeds(adult.needs)}${adult.get.length ? adult.get.map((g) => `<p>${safe(g)}</p>`).join('') : `<p>${GAP}</p>`}</div>`;
  const look = `class="card${role ? ` ${adult.role.toLowerCase()}` : ''}" data-kind="${adult.role ?? ''}"`;
  return address ? `<a ${look} href="#${address}">${inside}</a>` : `<div ${look}>${inside}</div>`;
}

// Every field and planet once, with the version that starts there. The planets where none starts come last.
const lands = TAMA.versions.map((v) => ({ v, f: v.fields[0] }));
for (const v of TAMA.versions) for (const f of v.fields) if (!lands.some((l) => l.f.name === f.name)) lands.push({ v, f });
const versionsWith = (place) => TAMA.versions.filter((v) => v.fields.some((f) => f.name === place));
const listOf = (versions) => versions.map((v) => safe(v.name)).join(', ').replace(/, ([^,]*)$/, ' and $1');

// Another field each time, and three of the characters that grow up there.
const anyOf = (list, many) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).slice(0, many).map(([, x]) => x);
function crowd() {
  const [{ v, f }] = anyOf(lands, 1);
  return `<div class="behind">${scene(f.name)}</div><div class="crowd">${anyOf(adultsIn(v, f), 3).map(face).join('')}</div>`;
}

function startPage() {
  const devices = mineFirst().map((v) => `<div class="owner" data-version="${v.id}"><a class="version" data-version="${v.id}" href="#${v.id}">${scene(v.fields[0].name)}${stars}<i class="dial"></i><b>${safe(v.name)}</b></a>${tickBox(v)}</div>`).join('');
  const places = lands.map(({ v, f }) => `<a class="land" data-version="${v.id}" href="#field/${placeId(f.name)}">${scene(f.name)}${face(f.kid)}<b>${safe(f.name)}</b></a>`).join('');
  return `<div class="corner">${LAMP}</div>
    <header class="hello"><h1 tabindex="-1">Paradise Companion</h1><p>Welcome! See which characters you can raise on your Tamagotchi Paradise, and how to get each one.</p>${crowd()}${stars}</header>
    <a class="strip" id="strip" href="#calendar"></a>
    <div class="switch"><button class="button" type="button" data-way="device">Your device</button><button class="button" type="button" data-way="place">Fields and planets</button></div>
    <div class="ways">
      <section class="door" id="device"><div class="door-head"><h2>Choose your device</h2><p class="hint">Tick the ones you have.</p></div><nav class="versions">${devices}</nav><p class="note" role="status"></p></section>
      <section class="door" id="place"><h2>Check out a field or planet</h2><nav class="lands">${places}</nav></section>
    </div>`;
}

const adultsOf = (v) => [...v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)), v.special.adult];

// Whether a version starts with this field, or when it unlocks.
function whenOpen(v, f) {
  const kind = f.name.endsWith('Planet') ? 'planet' : 'field';
  return f === v.fields[0] ? `<span class="tag">start ${kind}</span>` : `<span class="tag later">unlocks as ${safe(v.unlocks)}</span>`;
}

// The two views of a version, the list and the growth chart. Both have the same buttons for its fields.
const viewAddress = (v, view, id) => (view === 'list' && id === 'all' ? v.id : `${v.id}/${view}/${id}`);
function views(v, view, id) {
  const tab = (to, picture, words) => `<a class="button tab" id="to-${to}" href="#${viewAddress(v, view, to)}"${to === id ? ' aria-current="page"' : ''}>${picture}${safe(words)}</a>`;
  const tabs = v.fields.map((f) => tab(placeId(f.name), icon(f.icon), shortPlace(f.name))).join('') + tab('all', THREE, 'All');
  const other = (to, words) => `<a class="button" href="#${viewAddress(v, to, id)}"${to === view ? ' aria-current="page"' : ''}>${words}</a>`;
  return `${bar(safe(v.name), '', `<div class="jumps">${tabs}</div>`)}<nav class="views" aria-label="View">${other('list', 'List')}${other('chart', `${TREE}Growth chart`)}</nav>`;
}
const notOn = (v) => bar(`This field is not on ${safe(v.name)}.`, backTo(v.id, v.name));

// The characters of a field by their young form, and the special one. Base is the address their lives belong to.
// H is the level of the headlines: on the page of a field no other one stands above them.
function growing(v, f, base, h = 'h3') {
  const cards = (adults) => `<div class="cards">${adults.map((a) => card(a, `${base}/${a.id}`)).join('')}</div>`;
  const part = (head, adults) => `<section class="part">${head}${cards(adults)}</section>`;
  const special = f === v.fields[0] ? part(`<${h}>Special character, only on ${safe(v.name)}</${h}>`, [v.special.adult]) : '';
  return `${f.groups.map((g) => part(`<${h} class="from-young">${face(g.young)}<span>From ${safe(g.young.name)}</span></${h}>`, g.adults)).join('')}${special}`;
}
const adultsIn = (v, f) => [...f.groups.flatMap((g) => g.adults), ...(f === v.fields[0] ? [v.special.adult] : [])];
const TOGETHER = 'A predator and a prey cannot breed with each other on one device.';

// The list of a version, with all its fields or one of them.
function versionPage(v, id = 'all') {
  const some = v.fields.filter((f) => id === 'all' || placeId(f.name) === id);
  if (!some.length) return notOn(v);
  const fields = some.map((f) => `<section><div class="field"><div class="view">${scene(f.name)}</div>${stars}${face(f.kid)}<h2 tabindex="-1">${safe(f.name)} ${whenOpen(v, f)}</h2></div>${growing(v, f, v.id)}</section>`);
  const many = id === 'all' ? `${adultsOf(v).length} characters you can breed` : `${adultsIn(v, some[0]).length} characters you can breed ${safe(inPlace(some[0].name))}`;
  const apart = v.cannotBreed && id === 'all'
    ? `<section><h2>Cannot breed</h2><p>You can raise this one, but it cannot breed with other adults.</p><div class="cards">${card(v.cannotBreed)}</div></section>`
    : '';
  return `${views(v, 'list', id)}
    <p class="count">${many}. ${TOGETHER}</p>
    ${fields.join('')}
    ${apart}`;
}

// A field or planet by itself. Its characters are the same on every version that has it.
function fieldPage({ v, f }) {
  const here = `field/${placeId(f.name)}`;
  const everyone = adultsIn(v, f);
  const button = (role, many) => `<button class="button" type="button" data-role="${role}">${role ? sign(ROLES[role]) : ''}<span>${role || 'All'} <b>${many}</b></span></button>`;
  const on = versionsWith(f.name).map((x) => `<a class="on" data-version="${x.id}" href="#${x.id}">${safe(x.name)}${f.name === x.fields[0].name ? ', start' : ''}</a>`).join(' ');
  return `${bar(safe(f.name))}
    <div class="field"><div class="view">${scene(f.name)}</div>${stars}${face(f.kid)}<a class="button to-chart" href="#${here}/chart">${TREE}Growth chart</a></div>
    <p class="count">${safe(f.name)} is on ${on}</p>
    <div class="filter" role="group" aria-label="Show">${button('', everyone.length)}${Object.keys(ROLES).map((r) => button(r, everyone.filter((a) => a.role === r).length)).join('')}</div>
    <p class="count">${TOGETHER}</p>
    ${growing(v, f, here, 'h2')}
    <p class="nobody" role="status"></p>`;
}

function title(step) {
  const role = hunts(step.role) ? ` ${roleTag(step.role)}` : '';
  return `<div class="who">${face(step)}<h3 class="name">${safe(step.name)}${role}</h3></div>`;
}

function facts(step) {
  return `<h4>Lasts</h4><p>${orGap(step.lasts)}</p>
    <h4>Needs</h4><ul><li>Hunger: ${orGap(step.needs.hunger)}</li><li>Happiness: ${orGap(step.needs.happiness)}</li><li>Sickness: ${orGap(step.needs.sickness)}</li></ul>
    <h4>How to get it</h4>${step.foods ? list(step.get).replace(`majority ${safe(step.foods.type)} icons`, `majority ${safe(step.foods.type)}${icon(step.foods.type)} icons`) : list(step.get)}
    ${step.role === null ? '<p class="gap">Prey or predator: not on the wiki</p>' : ''}${step.note?.length ? `<h4>Note</h4>${list(step.note)}` : ''}`;
}
const form = (step) => `<div class="form">${title(step)}${facts(step)}</div>`;

// A special character can come from three young forms. They share one card, and a button or a swipe leads to each.
// Picture and name stand on top, level with the other cards, so they do not move with the swipe.
const youngOnes = (youngs) => `${youngs.map(title).join('')}<p>It can come from any of these young forms.</p>
  <div class="picks">${youngs.map((y, i) => `<button class="pick" type="button" data-pick="${i}" aria-pressed="${i === 0}">${face(y)}<span>${safe(y.name.replace(/ Young$/, ''))}</span></button>`).join('')}</div>
  <div class="swipe">${youngs.map((y) => `<div class="form">${facts(y)}</div>`).join('')}</div>`;

// What leads to a young form: its foods, or none that give points.
function feeding(v, young) {
  const also = young.foods?.also ? ` (the wiki also says ${safe(young.foods.also)})` : '';
  const words = young.foods
    ? `Foods that count as ${safe(young.foods.type)}${also}. 5 food points add one icon.`
    : `Feed only meals with no points, such as ${safe(always(young.field).name)}, or equal amounts of different types.`;
  return `<div class="meals"><p class="type">${young.foods ? icon(young.foods.type) : ''}<span>${words}</span></p>${meals(v, { name: young.field }, young)}</div>`;
}

// A note that the wiki does not have on every version with this field says which ones have it.
function withOwners(place, young) {
  const on = versionsWith(place);
  const owners = (n) => on.filter((v) => v.fields.find((f) => f.name === place).groups.some((g) => g.young.id === young.id && g.young.note?.includes(n)));
  return { ...young, note: young.note?.map((n) => (owners(n).length === on.length ? n : `${n} (${listOf(owners(n))})`)) };
}

// From is the view it was opened from, and back leads there. Land is the field when that was the page of one.
function lifePage(v, id, from, land) {
  const base = land ? `field/${placeId(land.name)}` : v.id;
  const back = backTo(from ?? base, isChart(from) ? 'the chart' : (land ?? v).name);
  const special = v.special.adult.id === id;
  const places = v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((adult) => ({ adult, youngs: [g.young], kid: f.kid }))));
  const found = special ? v.special : places.find((p) => p.adult.id === id && (!land || p.kid === land.kid));
  if (!found || (special && land && land !== v.fields[0])) return bar(`This character is not ${land ? safe(inPlace(land.name)) : `on ${safe(v.name)}`}.`, back);
  const life = land && !special ? { ...found, youngs: found.youngs.map((y) => withOwners(land.name, y)) } : found;
  let same = '';
  if (land) {
    const on = versionsWith(land.name);
    const apart = life.youngs.some((y, i) => y.note?.join() !== found.youngs[i].note?.join());
    if (special) same = `Only on ${safe(v.name)}.`;
    else if (on.length === 1) same = `${safe(land.name)} is only on ${safe(v.name)}.`;
    else same = `The same on ${listOf(on)}${apart ? ', apart from the note on the young form' : ''}.`;
  }
  const step = (i, stage, inside) => `<section class="step" id="part-${i}"><h2 class="stage" tabindex="-1">${stage}</h2>${inside}</section>`;
  const jumps = ['Baby', 'Kid', 'Young', 'Adult'].map((s, i) => `<button class="button" type="button" data-jump="part-${i}">${s}</button>`).join('');
  return `${bar(`The life of ${safe(life.adult.name)}`, back, `<div class="jumps stages">${jumps}</div>`)}${same && `<p class="count same">${same}</p>`}
    <div class="steps">
      ${step(0, 'Baby', form(v.baby))}
      ${step(1, 'Kid', form(life.kid))}
      ${step(2, 'Young', special ? youngOnes(life.youngs) : form(life.youngs[0]))}
      ${step(3, 'Adult', form(life.adult))}
    </div>
    <section class="foods"><h3>Foods, their points and how to get them</h3><div class="lists">${life.youngs.map((y) => feeding(v, y)).join('')}</div></section>`;
}

// Base is the version or the field that an address belongs to. Behind it stands a view, or else a character.
const baseOf = (address) => address.match(/^(field\/)?[^/]*/)[0];
const isChart = (address) => Boolean(address) && /^\/chart(\/|$)/.test(address.slice(baseOf(address).length));
const isView = (address) => Boolean(address) && /^(\/(chart|list)(\/|$)|$)/.test(address.slice(baseOf(address).length));

function show(address) {
  const [first, second, third] = address.split('/');
  const land = first === 'field' ? lands.find((l) => placeId(l.f.name) === second) : undefined;
  const v = land ? land.v : TAMA.versions.find((x) => x.id === first);
  document.body.dataset.version = v ? v.id : '';
  let page = startPage();
  const from = places[`${address} from`];
  if (address === 'calendar') page = calendarPage();
  else if (land && third === 'chart') page = landChart(land);
  else if (land) page = third ? lifePage(v, third, from, land.f) : fieldPage(land);
  else if (v && second === 'chart') page = chartPage(v, third || undefined);
  else if (v && second === 'list') page = versionPage(v, third || undefined);
  else if (v) page = second ? lifePage(v, second, from) : versionPage(v);
  document.getElementById('page').innerHTML = page;
  // First of all, as older Safari keeps the height and tilt a move has when the page is first measured.
  liven();
  // One name on the card of the young forms, before the width is noted: a shorter page can lose its scrollbar.
  showPick(0);
  showLook();
  showWay();
  showRole(places[`${address} role`] ?? '');
  showMine();
  arrangeBar();
  arrangeCharts();
}

// What comes into view pops up, see style.css: all of a new page, or only what a button shows on this one.
const popUp = (kind) => { document.getElementById('page').className = kind; };

// A phone has room for one of the two ways in. It shows the one used last.
function showWay() {
  const way = places.way === 'place' ? 'place' : 'device';
  document.querySelectorAll('.switch button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.way === way));
  document.querySelectorAll('.door').forEach((d) => d.classList.toggle('chosen', d.id === way));
}
// The characters of a field that are shown: all, or one kind.
function showRole(role) {
  if (!document.querySelector('.filter')) return;
  document.querySelectorAll('[data-role]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.role === role));
  for (const part of document.querySelectorAll('.part')) {
    const cards = [...part.querySelectorAll('.card')];
    for (const c of cards) c.hidden = Boolean(role) && c.dataset.kind !== role;
    part.hidden = cards.every((c) => c.hidden);
  }
  const none = [...document.querySelectorAll('.part')].every((p) => p.hidden);
  document.querySelector('.nobody').textContent = none ? `No ${role.toLowerCase()} ${inPlace(document.querySelector('h1').textContent)}.` : '';
}
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('[data-role], .switch button, .version, .land');
  if (!button) return;
  if (button.matches('[data-role]')) {
    places[`${shown} role`] = button.dataset.role;
    popUp('sifted');
    showRole(button.dataset.role);
    return;
  }
  // A field opened from the welcome page shows all its characters.
  if (button.matches('.land')) delete places[`${button.getAttribute('href').slice(1)} role`];
  places.way = button.dataset.way ?? (button.matches('.land') ? 'place' : 'device');
  if (button.dataset.way) {
    popUp('sifted');
    showWay();
  }
});

// Every star and every character moves in its own time, so that no two go in step.
const between = (low, high) => low + Math.random() * (high - low);
function liven() {
  document.querySelectorAll('#page .star, #page .face').forEach((e) => {
    const isStar = e.matches('.star');
    const seconds = isStar ? between(1.8, 3.6) : between(1.4, 2.6);
    e.style.animationDuration = `${seconds}s`;
    // A delay below zero starts in the middle of the move.
    e.style.animationDelay = `${-between(0, seconds)}s`;
    if (isStar) {
      placeStar(e);
      return;
    }
    e.style.setProperty('--up', `${-between(3, 7)}px`);
    e.style.setProperty('--tilt', `${between(2, 5) * (Math.random() < 0.5 ? -1 : 1)}deg`);
  });
}
// Each of the three stars has its own part of the right half, so that they never lie on each other.
function placeStar(star) {
  const nth = [...star.parentNode.querySelectorAll('.star')].indexOf(star);
  const size = `${between(12, 19)}px`;
  // On the header of the welcome page they keep to the right of the words.
  if (star.closest('.hello')) {
    Object.assign(star.style, { left: `${between(62, 68) + nth * 10}%`, top: `${between(8, 40)}%`, width: size, height: size });
    return;
  }
  // On the button of a version they stay above or below the name.
  let top = between(8, 62);
  if (star.closest('.version')) top = Math.random() < 0.5 ? between(1, 8) : between(66, 72);
  Object.assign(star.style, { left: `${between(51, 62) + nth * 12.5}%`, top: `${top}%`, width: size, height: size });
}
// A star that has faded out comes back at another place.
document.addEventListener('animationiteration', ({ target }) => {
  if (target.matches('.star')) placeStar(target);
});

// On a phone the lightbulb stands before the buttons of the page, which have a row of their own. Where there is room it comes
// after them. It moves in the page itself, so that the keyboard and a screen reader go the way the eye does.
const narrow = matchMedia('(max-width: 699px)');
function arrangeBar() {
  const top = document.querySelector('.top');
  const jumps = top?.querySelector('.jumps');
  const lamp = top?.querySelector('.lamp');
  if (jumps && (narrow.matches ? jumps.previousElementSibling : jumps.nextElementSibling) !== lamp) {
    const inUse = lamp.contains(document.activeElement);
    jumps[narrow.matches ? 'before' : 'after'](lamp);
    if (inUse) lamp.firstElementChild.focus({ preventScroll: true });
  }
  // What the keyboard or a jump brings into view stops below the bar.
  document.documentElement.style.setProperty('--bar', `${top?.offsetHeight ?? 0}px`);
}
addEventListener('resize', arrangeBar);
// The lightbulb belongs into the corner of the window. It leaves the bar where there is room for it beside the page,
// and with more room its words open there too.
function placeLamp() {
  const beside = (pageWidth() - document.querySelector('.top, .hello').offsetWidth) / 2;
  document.body.classList.toggle('lamp-out', beside >= 60);
  document.body.classList.toggle('lamp-wide', beside >= 190);
}
addEventListener('resize', placeLamp);

// All three charts stand next to each other. Where there is no room for that, a swipe leads to the next.
const roomy = matchMedia('(min-width: 1000px)');
// Safari makes innerWidth smaller while somebody zooms with two fingers. The page keeps its width.
const pageWidth = () => document.documentElement.clientWidth;
let field = 0;
let width = 0;
function arrangeCharts() {
  width = pageWidth();
  const charts = document.querySelector('.charts');
  for (const plant of document.querySelectorAll('.plant')) {
    plant.classList.toggle('across', roomy.matches && !charts);
    plant.classList.toggle('rows', roomy.matches && Boolean(charts));
    plant.classList.toggle('columns', !roomy.matches);
  }
  // All three use the whole width of the window.
  document.body.classList.toggle('broad', Boolean(charts));
  placeLamp();
  if (!charts) return;
  // The keyboard can move what is wider than the page.
  if (roomy.matches) charts.removeAttribute('tabindex');
  else charts.tabIndex = 0;
  // Charts next to each other have their rows at the same height.
  const grids = [...charts.querySelectorAll('.chart')];
  for (const g of grids) g.style.gridTemplateRows = '';
  const rows = grids.map((g) => getComputedStyle(g).gridTemplateRows.split(' ').map(parseFloat));
  const most = Math.max(...rows.map((r) => r.length));
  const high = Array.from({ length: most }, (_, i) => `${Math.max(...rows.map((r) => r[i] ?? 0))}px`).join(' ');
  for (const g of grids) g.style.gridTemplateRows = high;
  // So have the headlines, and the food cards that stand next to each other.
  const plants = [...charts.children];
  evenOut(plants.map((p) => p.querySelector('h2')));
  for (let i = 0; i < 4; i += 1) evenOut(plants.map((p) => p.querySelectorAll('.meals')[i]));
}
function evenOut(parts) {
  for (const p of parts) p.style.minHeight = '';
  // The exact height, rounded up: offsetHeight leaves out the part of a pixel that then shows as a step.
  const tallest = Math.ceil(Math.max(...parts.map((p) => parseFloat(getComputedStyle(p).height))));
  for (const p of parts) p.style.minHeight = `${tallest}px`;
}
function watchField() {
  const charts = document.querySelector('.charts');
  // While the device turns, the page scrolls by itself. The field from before counts then. Where all three fit, none is the one.
  if (!charts || roomy.matches || width !== pageWidth()) return;
  const box = charts.getBoundingClientRect();
  field = Math.max(0, [...charts.children].filter((p) => p.getBoundingClientRect().left < box.left + box.width / 2).length - 1);
}
function showField() {
  const charts = document.querySelector('.charts');
  const part = charts?.children[field];
  if (part && !roomy.matches) charts.scrollLeft = part.offsetLeft - charts.firstElementChild.offsetLeft;
}
// After a turn the page is another one, so the field is shown from its top.
function showFieldAnew() {
  document.querySelector('.charts')?.scrollIntoView();
  showField();
}
addEventListener('scroll', watchField, true);
// Turned from one narrow size to another, the field stays whole. A bar of the browser that slides away changes only the height.
function keepWidth() {
  if (width === pageWidth()) return;
  arrangeCharts();
  showField();
  keepPick();
}
addEventListener('resize', keepWidth);
roomy.addEventListener('change', () => {
  arrangeCharts();
  showFieldAnew();
  keepPick();
});
// The young form in view stays in view at a new width.
function keepPick() {
  const pressed = document.querySelector('.pick[aria-pressed="true"]');
  const card = document.querySelector('.swipe');
  if (pressed) card.scrollLeft = card.children[pressed.dataset.pick].offsetLeft;
}

const readOn = new Date(`${TAMA.readOn}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
document.getElementById('keep').innerHTML = SAVE_PART;
// The source and the coffee page, in the lower right corner. Beside the page they stand there like the lightbulb, see placeLamp().
// Where there is no room for that, a small drawer holds them.
const CAT = '<svg class="sign" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
const CUP = '<svg class="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zm12 1h1.5a2.5 2.5 0 0 1 0 5H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 3.5c0 1 1 1.2 1 2.2M12 3.5c0 1 1 1.2 1 2.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M5 21h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const links = document.getElementById('bottom');
links.innerHTML = `<button class="pull" type="button" aria-label="Links" aria-expanded="false" aria-controls="links">${ARROW}</button>
  <div class="links" id="links"><a class="button" href="https://github.com/razingo/paradise-companion"><span class="words">Source on GitHub</span>${CAT}</a><a class="button" href="https://buymeacoffee.com/razingo" title="Buy me a coffee" aria-label="Buy me a coffee"><span class="words" data-words="Buy me a coffee"></span>${CUP}</a></div>`;
function openLinks(open) {
  links.classList.toggle('open', open);
  links.querySelector('.pull').setAttribute('aria-expanded', open);
}
document.addEventListener('click', ({ target }) => openLinks(Boolean(target.closest?.('.pull')) && !links.matches('.open')));
// An iPhone does not always report a tap beside it as a click.
for (const kind of ['pointerdown', 'touchstart']) document.addEventListener(kind, ({ target }) => { if (!links.contains(target)) openLinks(false); }, { passive: true });
addEventListener('hashchange', () => openLinks(false));
document.addEventListener('keydown', ({ key }) => {
  if (key !== 'Escape' || !links.matches('.open')) return;
  openLinks(false);
  links.querySelector('.pull').focus();
});
document.getElementById('facts').innerHTML = `<p>Facts from the <a href="${WIKI}/Character_list">character list</a>, the <a href="${WIKI}/Item_list">item list</a> and the <a href="${WIKI}">Tamagotchi Paradise article</a> on the Tamagotchi Wiki, read on ${readOn}, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA</a>. Tamagotchi, its characters, fields, foods, icons and their pictures belong to Bandai. This is an unofficial fan page, not affiliated with or endorsed by Bandai. Version ${safe(TAMA.version)}</p>`;

// The look follows the device until somebody picks one. The browser remembers the pick, where it allows that.
const GLASS = 'M12 2.5a6.8 6.8 0 0 0-4 12.3c.7.6 1 1.2 1 2.2h6c0-1 .3-1.6 1-2.2a6.8 6.8 0 0 0-4-12.3z';
const bulb = (fill, more = '') => sign(`<g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${GLASS}" fill="${fill}"/>${more}<path d="M9.5 19.5h5M10.5 22h3"/></g>`);
const LOOKS = [
  // Half lit, lit and off.
  ['', 'Follow device', bulb('none', '<path d="M12 2.5a6.8 6.8 0 0 1 4 12.3c-.7.6-1 1.2-1 2.2h-3z" fill="#fff3a6"/>')],
  ['light', 'Light look', bulb('#fff3a6', '<path d="M2 3.5l2 1.3M1 10h2.2M22 3.5l-2 1.3M23 10h-2.2"/>')],
  ['dark', 'Dark look', bulb('none')],
];
const darkDevice = matchMedia('(prefers-color-scheme: dark)');
let look = '';
try { look = localStorage['paradise-look'] ?? ''; } catch { /* no storage */ }
// Something that is none of the three looks does not count.
if (!LOOKS.some(([n]) => n === look)) look = '';
function showLook() {
  const [name, words, picture] = LOOKS.find(([n]) => n === look);
  document.documentElement.classList.toggle('dark', name ? name === 'dark' : darkDevice.matches);
  const button = document.getElementById('look');
  if (button) button.innerHTML = `<span class="words">${words}</span>${picture}`;
}
darkDevice.addEventListener('change', showLook);
let telling;
let turning;
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('#look');
  if (!button) return;
  [look] = LOOKS[(LOOKS.findIndex(([n]) => n === look) + 1) % LOOKS.length];
  try { localStorage['paradise-look'] = look; } catch { /* no storage */ }
  // The colours change softly, and only now: nothing else on the page is slowed down by it.
  document.documentElement.classList.add('turning');
  clearTimeout(turning);
  turning = setTimeout(() => document.documentElement.classList.remove('turning'), 350);
  showLook();
  // Nothing hovers on a tablet, so after a tap the words stay for a moment. On a phone only a screen reader has them.
  button.classList.add('told');
  clearTimeout(telling);
  telling = setTimeout(() => button.classList.remove('told'), 2000);
});

// A picture file that is not there gets the drawing too.
document.addEventListener('error', ({ target }) => {
  if (target.matches?.('img.face')) {
    target.insertAdjacentHTML('afterend', standIn(target.dataset.name));
    // It goes on with the move of the picture.
    target.nextElementSibling.style.cssText = target.style.cssText;
    target.remove();
  }
  if (target.matches?.('img.scene')) target.outerHTML = drawnScene(target.dataset.place);
  if (target.matches?.('.event img')) target.parentNode.outerHTML = drawnSign(target.parentNode.dataset.sign);
  if (target.matches?.('img.cell, img.meal')) target.outerHTML = drawnArt(target.classList[0], target.dataset.name);
}, true);

// A version and a chart keep their place, so that Back leads to the character you came from, with the keyboard too.
// The tab remembers the places while it is open. Without storage the browser does what it can by itself.
let places = {};
try {
  places = JSON.parse(sessionStorage.places ?? '{}');
  history.scrollRestoration = 'manual';
} catch { /* no storage */ }
function remember(address) {
  places[address] = scrollY;
  places[`${address} width`] = width;
  if (document.querySelector('.charts')) places[`${address} field`] = field;
}
function keepPlace() {
  remember(shown);
  try { sessionStorage.places = JSON.stringify(places); } catch { /* no storage */ }
}
addEventListener('pagehide', keepPlace);
document.addEventListener('visibilitychange', keepPlace);
// The letters come a moment after the first page and change how high and wide things are.
const letters = Promise.all(['600 16px "Fredoka"', '400 16px "Pixelify Sans"', '400 16px "MPLUS Rounded 1c"', '700 16px "MPLUS Rounded 1c"'].map((f) => document.fonts.load(f))).catch(() => {});
// From the first touch on, nothing moves the page under the reader.
let touched = false;
for (const kind of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(kind, () => { touched = true; }, { once: true, passive: true });
let shown = null;
function follow() {
  const address = location.hash.slice(1);
  const from = shown;
  const isLife = address !== '' && !isView(address);
  const near = from !== null && baseOf(from) === baseOf(address);
  if (from !== null) {
    remember(from);
    // Only a view leads to a life. With the buttons of the browser one can come from anywhere, and the view from before counts.
    if (isLife && near && isView(from)) places[`${address} from`] = from;
  }
  popUp('');
  show(address);
  let link = null;
  if (from !== null) {
    // To the other view, to another field in the same one, or back from a life.
    if (near && !isLife && isView(from)) link = document.querySelector(`${isChart(address) === isChart(from) ? '.tab' : '.views a'}[aria-current]`) ?? document.querySelector('.to-chart');
    else if (near && !isLife) link = document.querySelector(`#page a[href="#${CSS.escape(from)}"]`);
    // The filter of a field may hide the character one comes back from.
    if (link?.closest('[hidden]')) link = null;
    (link || document.querySelector('h1')).focus({ preventScroll: true });
  }
  const land = () => goTo(address, from, isLife, link);
  land();
  // The first page is simply there. One that pops up is measured and put in its place before it starts to move.
  if (from !== null) popUp('fresh');
  if (from === null) {
    letters.then(() => {
      arrangeBar();
      arrangeCharts();
      if (shown === address && !touched) land();
      else keepPick();
    });
  }
  shown = address;
}
// The place on a page that has just been drawn.
function goTo(address, from, isLife, link) {
  // A life opened with a click starts at the top.
  if (from !== null || history.scrollRestoration === 'manual') scrollTo(0, from !== null && isLife ? 0 : places[address] ?? 0);
  // The field of the character you came from, or the one that was in view.
  const charts = document.querySelector('.charts');
  const own = charts ? [...charts.children].indexOf(link?.closest('.plant')) : -1;
  field = own >= 0 ? own : places[`${address} field`] ?? 0;
  const before = places[`${address} width`];
  if (!before || before === width) {
    showField();
  } else {
    // The device was turned in between, and the place is another one now: the character you came from, or the field.
    showFieldAnew();
    if (link?.matches('.adult')) link.scrollIntoView({ block: 'center', inline: 'nearest' });
  }
}
addEventListener('hashchange', follow);
follow();
startSave();

// Tells Android the name and the icons for installing the app. A page opened as a file may not load this.
if (location.protocol.startsWith('http')) document.head.append(Object.assign(document.createElement('link'), { rel: 'manifest', href: 'app.webmanifest' }));

// The card with three young forms: the buttons follow the swipe, and what is not in view is left out for keyboard and screen reader.
function showPick(i) {
  if (!document.querySelector('.swipe')) return;
  document.querySelector('.swipe').closest('.step').querySelectorAll('.who').forEach((w, n) => { w.hidden = n !== i; });
  document.querySelectorAll('.pick').forEach((p, n) => p.setAttribute('aria-pressed', n === i));
  document.querySelectorAll('.swipe .form').forEach((f, n) => (n === i ? f.removeAttribute('aria-hidden') : f.setAttribute('aria-hidden', 'true')));
}
document.addEventListener('scroll', ({ target }) => {
  if (!target.matches?.('.swipe')) return;
  // A browser can report this before the new width. Then it was no swipe.
  if (width === pageWidth()) showPick(Math.round(target.scrollLeft / target.clientWidth));
  else keepWidth();
}, true);
document.addEventListener('click', ({ target }) => {
  const pick = target.closest?.('[data-pick]');
  const card = document.querySelector('.swipe');
  if (!pick) return;
  // At once, not past the young form in the middle.
  showPick(Number(pick.dataset.pick));
  card.scrollLeft = card.children[pick.dataset.pick].offsetLeft;
});

// A button of the bar leads to its part, and the keyboard goes on from there. A button to a view opens it from the start.
document.addEventListener('click', ({ target }) => {
  const view = target.closest?.('.to-chart, .tab, .views a')?.getAttribute('href').slice(1);
  if (view) {
    delete places[view];
    delete places[`${view} field`];
    delete places[`${view} width`];
  }
  const jump = target.closest?.('[data-jump]');
  if (!jump) return;
  const part = document.getElementById(jump.dataset.jump);
  part.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  part.querySelector('h2').focus({ preventScroll: true });
});
