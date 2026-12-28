// Draws the page for the address behind the #. Nothing is the welcome page. A version can have a character, or one of its
// two views, list and chart, with a field. field/ and a name is the page of a field or planet, which has characters and a chart too.
// all-fields has the characters of every field and planet. calendar is the page of the calendar, see events.js,
// my-lab the one of My Lab Tamagotchi, see lab.js, privacy the one on privacy, see privacy.js, and settings and
// credits the ones with these names, see settings.js. plan is the page with the queue, see plan.js,
// and simulation the one that shows who grows out of which cells, see sim.js.
const GAP = 'not on the wiki';
const WIKI = 'https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise';

const safe = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const dayOf = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const orGap = (text) => (text ? safe(text) : GAP);
const list = (lines) => (lines.length ? `<ul>${lines.map((l) => `<li>${safe(l)}</li>`).join('')}</ul>` : `<p>${GAP}</p>`);

function face({ name, picture }, asleep = false) {
  return picture && !TAMA.drawn
    ? `<img class="face" src="images/${encodeURIComponent(picture)}" data-name="${safe(name)}" alt="" loading="lazy">`
    : standIn(name, asleep);
}

// A character on the picture of a field or planet. At night it sleeps there, in one of the three ways that have a picture of their
// own, see scripts/make-pictures.mjs.
const ASLEEP = ['lies', 'away', 'sits'];
const otherPicture = (picture, way) => picture?.replace('-front.', `-${way}.`);
// What a kid needs for this part of the day.
const picturesOfKid = ({ picture }) => (picture ? (SKY.isNight() ? [...ASLEEP.map((way) => otherPicture(picture, way)), 'zzz.webp'] : [picture]) : []);
const ZZZ = '<path d="M3 13h8l-8 9h8M13 3h8l-8 9h8" fill="none" stroke="#1c2150" stroke-width="6" stroke-linejoin="round"/><path d="M3 13h8l-8 9h8M13 3h8l-8 9h8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/>';
const ZZZ_PICTURE = '<img src="images/zzz.webp" alt="">';
function resident({ name, picture }) {
  const [way] = anyOf(ASLEEP, 1);
  const inside = SKY.isNight()
    ? `${face({ name, picture: otherPicture(picture, way) }, true)}<i class="zzz">${TAMA.drawn ? sign(ZZZ) : ZZZ_PICTURE}</i>`
    : face({ name, picture });
  return `<span class="resident${SKY.isNight() ? ' asleep' : ''}" data-name="${safe(name)}" data-picture="${safe(picture ?? '')}">${inside}</span>`;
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
const EYES = '<circle cx="21" cy="31" r="3"/><circle cx="39" cy="31" r="3"/><circle cx="22" cy="30" r="1" fill="#fff"/><circle cx="40" cy="30" r="1" fill="#fff"/>';
const SHUT = '<path d="M17 31q4 3 8 0M35 31q4 3 8 0" stroke="#33222c" stroke-width="2" fill="none" stroke-linecap="round"/>';
function standIn(name, asleep = false) {
  let seed = [...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 1000003, 0);
  const pick = (n) => { const i = seed % n; seed = (seed * 48271 + 11) % 2147483647; return i; };
  const hue = pick(24) * 15;
  const [ears, body, mouth, spots] = [EARS[pick(EARS.length)], BODIES[pick(BODIES.length)], MOUTHS[pick(MOUTHS.length)], pick(2)];
  const belly = spots ? `<ellipse cx="30" cy="47" rx="11" ry="6" fill="hsl(${hue} 80% 90%)"/>` : '';
  return `<svg class="face" data-name="${safe(name)}" viewBox="0 0 60 56" aria-hidden="true"><g color="hsl(${(hue + 25) % 360} 62% 62%)" fill="hsl(${(hue + 25) % 360} 62% 62%)">${ears}</g><g fill="hsl(${hue} 70% 74%)">${body}</g>${belly}${asleep ? SHUT : EYES}<ellipse cx="16" cy="37" rx="3" ry="2" fill="#ff9ec4"/><ellipse cx="44" cy="37" rx="3" ry="2" fill="#ff9ec4"/><path d="${mouth}" stroke="#33222c" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
}

const STAR = '<path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="currentColor"/>';
const stars = `<svg class="star" viewBox="0 0 20 20" aria-hidden="true">${STAR}</svg>`.repeat(3);

// The picture of a field or planet. Its file has the name of the place and of the sky over it. My Lab has no sky.
const scenePicture = (place) => (SCENES[place] && place !== LAB.name ? `${placeId(place)}-${SKY.look()}.webp` : `${placeId(place)}.webp`);
const scene = (place) => (TAMA.drawn
  ? drawnScene(place)
  : `<img class="scene" src="images/${scenePicture(place)}" data-place="${safe(place)}" alt="" loading="lazy">`);

// Drawn where the picture of a place is missing: the sky, the ground, and what stands there.
const hills = (far, near) => `<path d="M0 62Q25 38 52 58T100 50V100H0Z" fill="${far}"/><path d="M0 80Q35 60 64 76T100 72V100H0Z" fill="${near}"/>`;
const tree = (x, y, leaf) => `<path d="M${x - 2} ${y}h4v14h-4z" fill="#8a5a3b"/><circle cx="${x}" cy="${y - 6}" r="11" fill="${leaf}"/>`;
const planet = (x, y, r, colour) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/><ellipse cx="${x}" cy="${y}" rx="${r * 1.7}" ry="${r * 0.35}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3"/>`;
const dots = (colour, ...at) => at.map(([x, y, r = 2]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`).join('');
const SCENES = {
  'My Lab Tamagotchi': ['#a9dcf0', `<path d="M0 66H100V100H0Z" fill="#5fa9d6"/><path d="M8 18h26v28H8z" fill="#e8f7fc"/><path d="M66 14h26v5H66zM66 28h26v5H66z" fill="#5fa9d6"/>${dots('#ff9ec4', [70, 11, 3], [86, 25, 3])}${dots('#ffe08a', [80, 11, 3], [73, 25, 3])}<path d="M22 58h56v8H22zM28 66h6v18h-6zM66 66h6v18h-6z" fill="#3f6fb0"/><rect x="38" y="30" width="24" height="28" rx="11" fill="#fff"/><rect x="43" y="37" width="14" height="11" rx="2" fill="#6fdde0"/>`],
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
const bar = (title, back = '', buttons = '', kind = '') => `<header class="top">${HOME}${back}<h1 tabindex="-1"${kind && ` class="${kind}"`}>${title}</h1>${buttons}${LAMP}</header>`;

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

// The picture of a character one can mark, with the heart at its left, the tick at its right and its place in the queue below.
// showMarks() shows them.
const HEART = '<path d="M12 20.5C2 13.5 3 5 8.300 5 10.200 5 11.400 6.200 12 7.400 12.600 6.200 13.800 5 15.700 5 21 5 22 13.500 12 20.500z" fill="currentColor"/>';
const TICK = '<path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
const marked = (character, inside = '', picture = face(character)) => `<span class="pic">${picture}<i class="fav" role="img" aria-label="favourite" hidden>${sign(HEART)}</i><i class="had" role="img" aria-label="raised" hidden>${sign(TICK)}</i><i class="next" role="img" hidden></i>${inside}</span>`;
// On are the versions its tick counts for.
const holds = (character, on) => `data-who="${character.id}" data-on="${on.join(' ')}" draggable="false"`;

// On is missing for a character that cannot be marked.
function card(adult, address, on) {
  const role = hunts(adult.role);
  const inside = `${on ? marked(adult) : face(adult)}<div><b>${safe(adult.name)}</b>${role ? ` ${roleTag(adult.role)}` : ''}${shortNeeds(adult.needs)}${adult.get.length ? adult.get.map((g) => `<p>${safe(g)}</p>`).join('') : `<p>${GAP}</p>`}${on ? '<p class="elsewhere" hidden></p>' : ''}</div>`;
  const look = `class="card${role ? ` ${adult.role.toLowerCase()}` : ''}" data-kind="${adult.role ?? ''}"`;
  return address ? `<a ${look} href="#${address}" ${holds(adult, on)}>${inside}</a>` : `<div ${look}>${inside}</div>`;
}

// Every field and planet once, with the version that starts there. The planets where none starts come last.
const lands = TAMA.versions.map((v) => ({ v, f: v.fields[0] }));
for (const v of TAMA.versions) for (const f of v.fields) if (!lands.some((l) => l.f.name === f.name)) lands.push({ v, f });
const versionsWith = (place) => TAMA.versions.filter((v) => v.fields.some((f) => f.name === place));
// The ones that the welcome page and All fields show: all, or by the settings only those of the ticked devices. Without a device that
// has fields it is all of them.
function landsNow() {
  const mine = TAMA.versions.filter((v) => hasDevice(v.id));
  if (!onlyMine() || !mine.length) return lands;
  return lands.filter(({ f }) => mine.some((v) => v.fields.some((x) => x.name === f.name)));
}
const listOf = (versions) => versions.map((v) => safe(v.name)).join(', ').replace(/, ([^,]*)$/, ' and $1');

// Another field each time, and three of the characters that grow up there.
const anyOf = (list, many) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).slice(0, many).map(([, x]) => x);
function crowd() {
  const [{ v, f }] = anyOf(lands, 1);
  return `<div class="behind">${scene(f.name)}</div><div class="crowd">${anyOf(adultsIn(v, f), 3).map(resident).join('')}</div>`;
}

// The button All fields. Its field and its kid change, see playFields().
const everyoneTile = () => '<a class="everyone" href="#all-fields"><span class="ground"></span><span class="ground"></span><span class="walker"></span><b>All fields</b></a>';

// The middle of a Tama Cell, for where the pictures of the toy are missing.
function drawnCell() {
  return '<svg class="drawn-cell" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#fcbcd4"/><circle cx="24" cy="24" r="14" fill="#fc9cc4"/><g fill="#1c1c5c"><circle cx="17" cy="20" r="2.4"/><circle cx="31" cy="20" r="2.4"/></g><ellipse cx="24" cy="27" rx="5" ry="4" fill="#f8dc3c" stroke="#1c1c5c" stroke-width="1.5"/></svg>';
}
// On the button it has the eyes of another one of twelve adults each time. showEyes() moves their picture, as the rule of the page
// refuses a style that is written into it.
const cellByChance = () => `<span class="some-cell">${TAMA.drawn ? drawnCell() : '<img src="images/nucleus.webp" alt=""><span class="some-eyes"></span><img class="beak" src="images/nucleus-beak.webp" alt="">'}</span>`;
function showEyes() {
  const eyes = document.querySelector('.some-eyes');
  if (eyes) eyes.style.backgroundPosition = `${(Math.floor(Math.random() * 12) / 11) * 100}% 0`;
}
// The Tamas of the queue on the button that leads to Plan.
function showQueued() {
  const button = document.getElementById('queued');
  const inside = button && PLAN.onButton();
  if (!button || button.drawn === inside) return;
  button.drawn = inside;
  button.innerHTML = inside;
  liven(button);
}
const landTile = ({ v, f }) => `<a class="land" data-version="${v.id}" href="#field/${placeId(f.name)}">${scene(f.name)}${resident(f.kid)}<b>${safe(f.name)}</b></a>`;
function startPage() {
  const devices = mineFirst().map((v) => `<div class="owner" data-version="${v.id}"><a class="version" data-version="${v.id}" href="#${v.id}">${scene(v.fields ? v.fields[0].name : v.name)}${stars}<i class="dial"></i><b>${safe(v.name)}</b></a>${tickBox(v)}</div>`).join('');
  return `<div class="corner">${LAMP}</div>
    <header class="hello"><h1 tabindex="-1">Paradise Companion</h1><p>Welcome! See which characters you can raise on your Tamagotchi Paradise, and how to get each one.</p>${crowd()}${stars}</header>
    <nav class="trios" aria-label="More"><a class="trio" id="next" href="#calendar"></a><a class="trio" id="queued" href="#plan"></a><a class="trio" href="#simulation"><span class="pic">${cellByChance()}</span><b>Simulation</b></a></nav>
    ${askFirst()}
    <div class="switch"><button class="button" type="button" data-way="device">Your device</button><button class="button" type="button" data-way="place">Fields and planets</button></div>
    <div class="ways">
      <section class="door" id="device"><div class="door-head"><h2>Choose your device</h2><p class="hint">Tick the ones you have.</p></div><nav class="versions">${devices}</nav><p class="note" role="status"></p></section>
      <section class="door" id="place"><div class="with-about"><h2>Check out a field or planet</h2>${FEWER}</div><nav class="lands">${everyoneTile()}${landsNow().map(landTile).join('')}</nav></section>
    </div>`;
}

// Whether a version starts with this field, or at which level it unlocks.
function whenOpen(v, f) {
  const kind = f.name.endsWith('Planet') ? 'planet' : 'field';
  return f === v.fields[0] ? `<span class="tag">start ${kind}</span>` : `<span class="tag later">unlocks at ${levelOf(v)} ${f.level}</span>`;
}

// The two views of a version, the list and the growth chart. Both have the same buttons for its fields. Below the bar
// stand the upper parts, which are the same for every field, and then a panel, which a swipe moves.
const viewAddress = (v, view, id) => (view === 'list' && id === 'all' ? v.id : `${v.id}/${view}/${id}`);
function views(v, view, id) {
  const tab = (to, picture, words) => `<a class="button tab" id="to-${to}" href="#${viewAddress(v, view, to)}"${to === id ? ' aria-current="page"' : ''}>${picture}${safe(words)}</a>`;
  const tabs = v.fields.map((f) => tab(placeId(f.name), icon(f.icon), shortPlace(f.name))).join('') + tab('all', THREE, 'All');
  const other = (to, words) => `<a class="button" href="#${viewAddress(v, to, id)}"${to === view ? ' aria-current="page"' : ''}>${words}</a>`;
  return `${bar(safe(v.name), '', `<div class="jumps">${tabs}</div>`)}<div class="upper"><nav class="views" aria-label="View">${other('list', 'List')}${other('chart', `${TREE}Growth chart`)}</nav>`;
}
const notOn = (v) => bar(`This field is not on ${safe(v.name)}.`, backTo(v.id, v.name));

// How many of a list somebody has raised, with a line that fills, and the same in small next to the name of a field.
const listed = (list, on) => `data-list="${list.map((a) => a.id).join(' ')}" data-on="${on.join(' ')}"`;
const howMany = (list, on) => `<p class="far" ${listed(list, on)}><span>You raised <b></b> of ${list.length}</span><i><i></i></i></p>`;
const andGuests = (list) => `<p class="far less" ${listed(list, [list[0].on])}><span>and <b></b> of ${list.length} from My Lab</span></p>`;
const howManyHere = (list, on) => `<p class="some" ${listed(list, on)}><b></b> of ${list.length} raised</p>`;
// The line says what is still new to somebody: both, only the queue once they have marked one ("1"), nothing once they have queued
// one ("2"). The browser notes that apart from the save, as the save is read a moment too late and the line would push the page down.
const HINTS = { '': 'Press and hold a character to mark it or to put it into your queue.', 1: 'Press and hold a character to put it into your queue.', 2: '' };
let known = '';
try { known = localStorage['paradise-marked'] ?? ''; } catch { /* no storage */ }
if (!(known in HINTS)) known = '1';
const hint = () => `<p class="hint hold-hint"${HINTS[known] ? '' : ' hidden'}>${HINTS[known]}</p>`;

// Four buttons that show only some characters, and work together. The third and the fourth go on to the next with every tap.
const KINDS = ['', 'Predator', 'Neutral', 'Prey'];
const OPEN_BOX = '<path d="M5 5h14v14H5z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-dasharray="4 3"/>';
const FILTER = `<div class="filter" role="group" aria-label="Show">${['all', 'favourite', 'raised', 'kind'].map((what) => `<button class="button" type="button" data-sift="${what}"></button>`).join('')}</div>`;
const noSift = () => ({ favourite: false, raised: 0, kind: 0 });
// Whether each button is pressed, and what stands in it.
function siftButtons({ favourite: fav, raised: had, kind }) {
  const steps = (many, now) => `<span class="steps-of">${Array.from({ length: many }, (_, i) => `<i${i === now - 1 ? ' class="now"' : ''}></i>`).join('')}</span>`;
  const inside = (pictures, words, more = '') => `<span class="signs">${pictures.map(sign).join('')}</span><span class="label">${words}</span>${more}`;
  return {
    all: [!fav && !had && !kind, '<span class="label">All</span>'],
    favourite: [fav, inside([HEART], 'Favourites')],
    raised: [had > 0, inside([had === 2 ? OPEN_BOX : TICK], ['Raised or missing', 'Raised', 'Missing'][had], steps(2, had))],
    kind: [kind > 0, inside(kind ? [ROLES[KINDS[kind]]] : [ROLES.Predator, ROLES.Prey], kind ? KINDS[kind] : 'Any kind', steps(3, kind))],
  };
}

// The characters of a field by their young form, and the special one. On are the versions their ticks count for, base is the address their lives belong to.
// H is the level of the headlines: on the page of a field no other one stands above them.
function growing(v, f, base, on, h = 'h3') {
  const cards = (adults) => `<div class="cards">${adults.map((a) => card(a, `${base}/${a.id}`, a === v.special.adult ? [v.id] : on)).join('')}</div>`;
  const part = (head, adults) => `<section class="part">${head}${cards(adults)}</section>`;
  const special = f === v.fields[0] ? part(`<${h}>Special character, only on ${safe(v.name)}</${h}>`, [v.special.adult]) : '';
  return `${f.groups.map((g) => part(`<${h} class="from-young">${face(g.young)}<span>From ${safe(g.young.name)}</span></${h}>`, g.adults)).join('')}${special}${guestPart(v, f, base, h)}`;
}
const adultsIn = (v, f) => [...f.groups.flatMap((g) => g.adults), ...(f === v.fields[0] ? [v.special.adult] : [])];
const TOGETHER = 'A predator and a prey cannot breed with each other on one device.';

// The list of a version, with all its fields or one of them.
function versionPage(v, id = 'all') {
  const some = v.fields.filter((f) => id === 'all' || placeId(f.name) === id);
  if (!some.length) return notOn(v);
  const fields = some.map((f) => `<section><div class="field"><div class="view">${scene(f.name)}</div>${stars}${resident(f.kid)}<h2 tabindex="-1">${safe(f.name)} ${whenOpen(v, f)}</h2>${howManyHere(adultsIn(v, f), [v.id])}</div>${growing(v, f, v.id, [v.id])}</section>`);
  const many = id === 'all' ? `${adultsOf(v).length} characters you can breed` : `${adultsIn(v, some[0]).length} characters you can breed ${safe(inPlace(some[0].name))}`;
  const apart = v.cannotBreed && id === 'all'
    ? `<section class="apart"><h2>Cannot breed</h2><p>You can raise this one, but it cannot breed with other adults.</p><div class="cards">${card(v.cannotBreed)}</div></section>`
    : '';
  return `${views(v, 'list', id)}
    ${howMany(adultsOf(v), [v.id])}${guestsOf(v).length ? andGuests(guestsOf(v)) : ''}${FILTER}</div><div class="panel">
    <p class="count">${many}. ${TOGETHER}</p>${hint()}
    ${fields.join('')}
    ${apart}<p class="nobody" role="status"></p></div>`;
}

// A field or planet by itself. Its characters are the same on every version that has it.
function fieldPage({ v, f }) {
  const here = `field/${placeId(f.name)}`;
  const everyone = adultsIn(v, f);
  const ids = versionsWith(f.name).map((x) => x.id);
  const on = versionsWith(f.name).map((x) => `<a class="on" data-version="${x.id}" href="#${x.id}">${safe(x.name)}${f.name === x.fields[0].name ? ', start' : ''}</a>`).join(' ');
  return `${bar(safe(f.name))}
    <div class="field"><div class="view">${scene(f.name)}</div>${stars}${resident(f.kid)}<a class="button to-chart" href="#${here}/chart">${TREE}Growth chart</a></div>
    <p class="count">${safe(f.name)} is on ${on}</p>
    ${howMany(everyone, ids)}${FILTER}
    <p class="count">${TOGETHER}</p>${hint()}
    ${growing(v, f, here, ids, 'h2')}
    <p class="nobody" role="status"></p>`;
}

// An i at a heading. Its box says why fields are missing, and where to get them back.
const FEWER = '<details class="about" hidden><summary aria-label="Why some are missing"><i aria-hidden="true">i</i></summary><p>Only the fields and planets of your devices are shown. You can change it in the <a href="#settings">settings</a>.</p></details>';
// It closes with a tap beside it and with Escape.
const closeAbout = (except) => document.querySelectorAll('.about[open]').forEach((e) => { if (e !== except) e.open = false; });
// An iPhone does not always report a tap beside it as a click.
for (const kind of ['click', 'pointerdown', 'touchstart']) document.addEventListener(kind, ({ target }) => closeAbout(target.closest?.('.about')), { passive: true });
document.addEventListener('keydown', ({ key }) => {
  const about = key === 'Escape' && document.querySelector('.about[open]');
  if (!about) return;
  about.open = false;
  about.querySelector('summary').focus();
});
// How many somebody has raised on the fields and planets that are shown.
function howManyShown() {
  const now = landsNow();
  const guests = now.flatMap(({ v, f }) => guestsOf(v, f));
  return howMany([...new Map(now.flatMap(({ v, f }) => adultsIn(v, f)).map((a) => [a.id, a])).values()], TAMA.versions.map((v) => v.id)) + (guests.length ? andGuests(guests) : '');
}
// Brings the fields of an open page in line with the settings and the ticks.
function showFields() {
  const now = landsNow();
  document.querySelectorAll('.about').forEach((e) => { e.hidden = now.length === lands.length; });
  const list = document.querySelector('.lands');
  if (list) {
    let last = list.querySelector('.everyone');
    let changed = false;
    for (const land of lands) {
      const here = list.querySelector(`[href="#field/${placeId(land.f.name)}"]`);
      if (Boolean(here) !== now.includes(land)) {
        changed = true;
        if (here) here.remove();
        else {
          last.insertAdjacentHTML('afterend', landTile(land));
          liven(last.nextElementSibling);
        }
      }
      if (now.includes(land)) last = last.nextElementSibling;
    }
    if (changed) {
      const place = list.querySelector('.ground.in [data-place]')?.dataset.place;
      playFields(now.find((l) => l.f.name === place));
      soften();
    }
  }
  const counts = document.querySelector('#shown-far');
  if (counts) counts.innerHTML = howManyShown();
}

// The characters of all fields and planets, small. A tick counts for every version a character lives on.
function everyonePage() {
  const tile = (a, base) => `<a class="tile" href="#${base}/${a.id}" ${holds(a, CHARACTERS.get(a.id).on)} data-kind="${a.role ?? ''}">${marked(a, mark(a.role))}<b>${safe(a.name)}</b></a>`;
  const part = ({ v, f }) => `<div data-land="${safe(f.name)}"><section class="part"><div class="band">${scene(f.name)}${resident(f.kid)}<h2>${safe(f.name)}</h2></div><div class="tiles">${adultsIn(v, f).map((a) => tile(a, `field/${placeId(f.name)}`)).join('')}</div></section>${guestPart(v, f, `field/${placeId(f.name)}`, 'h3')}</div>`;
  return `${bar('All fields')}
    <div class="with-about"><div id="shown-far">${howManyShown()}</div>${FEWER}</div>${FILTER}${hint()}
    ${lands.map(part).join('')}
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

// The pages that have characters of several fields.
const LISTS = { 'all-fields': 'All fields', 'my-lab': 'My Lab', plan: 'Plan' };
// From is the view it was opened from, and back leads there. Land is the field when that was the page of one.
function lifePage(v, id, from, land) {
  const base = land ? `field/${placeId(land.name)}` : v.id;
  const back = from in LISTS ? backTo(from, LISTS[from]) : backTo(from ?? base, isChart(from) ? 'the chart' : (land ?? v).name);
  const special = v.special.adult.id === id;
  const places = v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((adult) => ({ adult, youngs: [g.young], kid: f.kid }))));
  const guest = guestsOf(v, land).find((n) => n.id === id);
  const found = guest ? { adult: guest, youngs: [] } : special ? v.special : places.find((p) => p.adult.id === id && (!land || p.kid === land.kid));
  if (!found || (special && land && land !== v.fields[0])) return bar(`This character is not ${land ? safe(inPlace(land.name)) : `on ${safe(v.name)}`}.`, back);
  const life = land && !special ? { ...found, youngs: found.youngs.map((y) => withOwners(land.name, y)) } : found;
  let same = '';
  if (land && !guest) {
    const on = versionsWith(land.name);
    const apart = life.youngs.some((y, i) => y.note?.join() !== found.youngs[i].note?.join());
    if (special) same = `Only on ${safe(v.name)}.`;
    else if (on.length === 1) same = `${safe(land.name)} is only on ${safe(v.name)}.`;
    else same = `The same on ${listOf(on)}${apart ? ', apart from the note on the young form' : ''}.`;
  }
  let on = [v.id];
  if (land && !special && !guest) on = from in LISTS ? CHARACTERS.get(id).on : versionsWith(land.name).map((x) => x.id);
  const who = holds(life.adult, on);
  const button = (what, picture, words) => `<button class="button ${what}" type="button" data-mark="${what}" ${who}>${sign(picture)}<span>${words}</span></button>`;
  const mine = `<div class="mine">${button('fav', HEART, 'Favourite')}${button('had', TICK, on.length === 1 ? `Raised on ${safe(nameOf(on[0]))}` : 'Raised')}${button('queue', PLAN.LIST, 'Queue')}</div><p class="elsewhere" ${who} hidden></p>`;
  const step = (i, stage, inside) => `<section class="step" id="part-${i}"><h2 class="stage" tabindex="-1">${stage}</h2>${inside}</section>`;
  const STAGES = ['Baby', 'Kid', 'Young', 'Adult'];
  const stages = guest ? guestLife(v, guest) : [form(v.baby), form(life.kid), special ? youngOnes(life.youngs) : form(life.youngs[0]), form(life.adult)];
  const jumps = STAGES.map((s, i) => `<button class="button" type="button" data-jump="part-${i}">${s}</button>`).join('');
  return `${bar(`The life of ${safe(life.adult.name)}`, back, `<div class="jumps stages">${jumps}</div>`, 'of-life')}${mine}${same && `<p class="count same">${same}</p>`}${guest ? `<p class="notice">${safe(guest.name)} comes from <a href="#my-lab">My Lab Tamagotchi</a>. Choose it there three times in the Docking Simulator, and try to raise it on ${safe(guest.planet)} with Special Food.${sureOf(guest) ? '' : ' The planet is not certain yet.'} If your device shows another planet, follow your device.</p>` : ''}
    <div class="steps">${stages.map((inside, i) => step(i, STAGES[i], inside)).join('')}</div>
    ${guest ? guestFood(guest) : `<section class="foods"><h3>Foods, their points and how to get them</h3><div class="lists">${life.youngs.map((y) => feeding(v, y)).join('')}</div></section>`}`;
}

// Base is the version or the field that an address belongs to. Behind it stands a view, or else a character.
const baseOf = (address) => address.match(/^(field\/)?[^/]*/)[0];
const isChart = (address) => Boolean(address) && /^\/chart(\/|$)/.test(address.slice(baseOf(address).length));
const isView = (address) => Boolean(address) && /^(\/(chart|list)(\/|$)|$)/.test(address.slice(baseOf(address).length));

// The address of what is on the page, and the part of it below the bar that a swipe has brought along.
let drawnAt = '';
let brought = null;
function show(address) {
  drawnAt = address;
  if (brought?.address === address) {
    takeIn(address);
    return;
  }
  const [first, second, third] = address.split('/');
  const land = first === 'field' ? lands.find((l) => placeId(l.f.name) === second) : undefined;
  const v = land ? land.v : TAMA.versions.find((x) => x.id === first);
  document.body.dataset.version = v?.id ?? (address === LAB.id ? LAB.id : '');
  let page = startPage();
  const from = openedFrom;
  if (address === 'calendar') page = calendarPage();
  else if (address === 'privacy') page = privacyPage();
  else if (address === 'settings') page = settingsPage();
  else if (address === 'credits') page = creditsPage();
  else if (address === 'plan') page = PLAN.page();
  else if (address === 'simulation') page = SIM.page();
  else if (address === 'all-fields') page = everyonePage();
  else if (address === LAB.id) page = labPage();
  else if (land && third === 'chart') page = landChart(land);
  else if (land) page = third ? lifePage(v, third, from, land.f) : fieldPage(land);
  else if (v && second === 'chart') page = chartPage(v, third || undefined);
  else if (v && second === 'list') page = versionPage(v, third || undefined);
  else if (v) page = second ? lifePage(v, second, from) : versionPage(v);
  document.getElementById('page').innerHTML = page;
  brought = null;
  if (sliding || swipe) cleanSwipe();
  // First of all, as older Safari keeps the height and tilt a move has when the page is first measured.
  liven();
  // One name on the card of the young forms, before the width is noted: a shorter page can lose its scrollbar.
  showPick(0);
  showLook();
  showWay();
  if (address === 'settings') { askNoMore(); whichNoMore(); }
  else showFirst();
  showWhich();
  showPlace();
  showMine();
  showEyes();
  arrangeBar();
  arrangeCharts();
  playFields();
  soften();
  fetchAhead(address);
  drawAhead();
}
// A swipe has brought another field of the same version. The bar and the upper parts stay, and only lead elsewhere now.
function takeIn(address) {
  const before = panelNow();
  cleanSwipe();
  before.remove();
  const tabs = [...document.querySelectorAll('.top .tab')];
  for (const t of tabs) {
    if (t.getAttribute('href') === `#${address}`) t.setAttribute('aria-current', 'page');
    else t.removeAttribute('aria-current');
  }
  const [id, , which = 'all'] = address.split('/');
  const v = TAMA.versions.find((x) => x.id === id);
  document.querySelectorAll('.views a').forEach((a, i) => { a.href = `#${viewAddress(v, i ? 'chart' : 'list', which)}`; });
  arrangeCharts();
  soften();
  fetchAhead(address);
  drawAhead();
}

// What comes into view pops up, see style.css: all of a new page, or only what a button shows on this one.
const popUp = (kind) => { document.getElementById('page').className = kind; };

// A phone has room for one of the two ways in. It shows the one used last, and when the app opens the one of the settings.
function showWay() {
  const way = PARTS.has(places.way) ? places.way : firstPart ?? FIRST;
  document.querySelectorAll('.switch button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.way === way));
  document.querySelectorAll('.door').forEach((d) => d.classList.toggle('chosen', d.id === way));
}
// The characters that the filter of a page shows. A version keeps its picks for all its fields, a field for itself.
const siftOf = (address) => ({ ...noSift(), ...places[`${baseOf(address)} sift`] });
function showSift(address) {
  const sift = siftOf(address);
  const buttons = siftButtons(sift);
  document.querySelectorAll('#page .filter [data-sift]').forEach((b) => {
    const [on, inside] = buttons[b.dataset.sift];
    b.setAttribute('aria-pressed', on);
    b.innerHTML = inside;
  });
  const { favourite: fav, raised: had, kind } = sift;
  const fits = ({ dataset: { who, on, kind: is } }) => (!fav || isFavourite(who)) && (!had || (had === 1) === raisedOn(who, on.split(' ')).length > 0) && !(had === 2 && CHARACTERS.get(who).guest && !hasDevice(LAB.id)) && (!kind || is === KINDS[kind]);
  // While a finger swipes there are two panels.
  const there = new Set(landsNow().map((l) => l.f.name));
  for (const root of document.querySelectorAll(document.querySelector('.panel') ? '.panel' : '#page')) {
    for (const part of root.querySelectorAll('.part')) {
      const all = [...part.querySelectorAll('[data-who]')];
      const place = part.closest('[data-land]')?.dataset.land;
      for (const c of all) c.hidden = !fits(c) || Boolean(place && !there.has(place));
      part.hidden = all.every((c) => c.hidden);
    }
    // A field without anybody left goes, where others stand below it. Who cannot be marked is there only with all the others.
    const fields = [...root.querySelectorAll('section')].filter((x) => x.querySelector('.field'));
    for (const x of fields) x.hidden = fields.length > 1 && [...x.querySelectorAll('.part')].every((p) => p.hidden);
    const apart = root.querySelector('.apart');
    if (apart) apart.hidden = fav || had > 0 || kind > 0;
    const none = [...root.querySelectorAll('.part')].every((p) => p.hidden);
    let words = 'No character fits these buttons.';
    if (fav && !had && !kind) words = 'No favourites here yet.';
    if (!fav && !kind && had) words = had === 1 ? 'Nobody raised here yet.' : 'You have raised everybody here.';
    root.querySelector('.nobody').textContent = none ? words : '';
  }
}

// Whether a tap of somebody is what changes the signs. A sign that comes with it pops up.
let marking = false;
// Shows on every picture, card and button what is marked, and how many are raised.
function showMarks() {
  for (const e of document.querySelectorAll('#page [data-who]')) {
    const { who, on } = e.dataset;
    const scope = on.split(' ');
    const fav = isFavourite(who);
    const everywhere = raisedOn(who);
    const had = scope.some((v) => everywhere.includes(v));
    const pic = e.querySelector('.pic');
    if (pic) {
      pic.classList.toggle('was', had);
      const nth = PLAN.placeOf(who, scope);
      const number = pic.querySelector('.next');
      if (nth) {
        number.textContent = nth;
        number.setAttribute('aria-label', `number ${nth} in your queue`);
      }
      for (const [what, is] of [['fav', fav], ['had', had], ['next', nth > 0]]) {
        const x = pic.querySelector(`.${what}`);
        x.classList.toggle('new', marking && is && (x.hidden || x.matches('.new')));
        x.hidden = !is;
      }
    }
    if (e.dataset.mark === 'queue') e.querySelector('span').textContent = PLAN.deviceHere(scope) && PLAN.placeOf(who, scope) ? 'Take out' : 'Queue';
    else if (e.dataset.mark) e.setAttribute('aria-pressed', e.dataset.mark === 'fav' ? fav : had);
    // Where one version counts, the line names the others. Where several do, it names all.
    const line = e.matches('.elsewhere') ? e : e.querySelector('.elsewhere');
    if (line) {
      const others = scope.length === 1 ? everywhere.filter((v) => v !== scope[0]) : everywhere;
      const words = e === line && had && scope.length === 1 ? 'Also raised' : 'Raised';
      line.hidden = !others.length;
      line.innerHTML = others.length ? `${sign(TICK)}<span>${words} on ${listOf(TAMA.versions.filter((v) => others.includes(v.id)))}</span>` : '';
    }
  }
  for (const e of document.querySelectorAll('#page [data-list]')) {
    const all = e.dataset.list.split(' ');
    const on = e.dataset.on.split(' ');
    const many = all.filter((id) => raisedOn(id, on).length).length;
    e.querySelector('b').textContent = many;
    const line = e.querySelector('i i');
    if (line) line.style.width = `${(100 * many) / all.length}%`;
  }
  if (wasRead || trouble) {
    const now = thingIn(save, QUEUE) ? '2' : noMarks() ? '' : '1';
    if (now !== known) {
      known = now;
      try {
        if (now) localStorage['paradise-marked'] = now;
        else localStorage.removeItem('paradise-marked');
      } catch { /* no storage */ }
    }
    document.querySelectorAll('.hold-hint').forEach((e) => {
      e.hidden = !HINTS[now];
      e.textContent = HINTS[now];
    });
  }
  if (document.querySelector('#page .filter')) showSift(drawnAt);
}
// What a part of the menu or a button of a life does. Where a character can be raised on several versions, a window asks which.
function markOne(what, who, on) {
  if (what === 'queue') {
    marking = true;
    PLAN.press(who, on);
    marking = false;
    return;
  }
  const fav = isFavourite(who);
  const had = raisedOn(who, on).length > 0;
  const marks = [];
  if (what === 'fav') marks.push([favourite(who), !fav]);
  if (on.length === 1) {
    if (what === 'had') marks.push([raised(on[0], who), !had]);
    if (what === 'both') marks.push([favourite(who), !(fav && had)], [raised(on[0], who), !(fav && had)]);
  } else if (what === 'both' && !fav) marks.push([favourite(who), true]);
  firstSave(() => {
    if (marks.length) {
      marking = true;
      // The page Plan offers to take it back.
      (drawnAt === 'plan' ? PLAN.mark(marks, `${on[0]}/${who}`) : setMarks(marks)).finally(() => { marking = false; });
    }
    if (on.length > 1 && what !== 'fav') askVersions(who, on);
  });
}
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('[data-sift], [data-mark], .switch button, .version, .land, .everyone');
  if (!button) return;
  if (button.dataset.mark) {
    markOne(button.dataset.mark, button.dataset.who, button.dataset.on.split(' '));
    return;
  }
  if (button.dataset.sift) {
    const sift = siftOf(drawnAt);
    const what = button.dataset.sift;
    if (what === 'favourite') sift.favourite = !sift.favourite;
    if (what === 'raised') sift.raised = (sift.raised + 1) % 3;
    if (what === 'kind') sift.kind = (sift.kind + 1) % KINDS.length;
    places[`${baseOf(drawnAt)} sift`] = what === 'all' ? noSift() : sift;
    popUp('sifted');
    showSift(drawnAt);
    return;
  }
  // A page opened from the welcome page shows everybody.
  if (!button.dataset.way) delete places[`${button.getAttribute('href').slice(1)} sift`];
  places.way = button.dataset.way ?? (button.matches('.version') ? 'device' : 'place');
  if (button.dataset.way) {
    popUp('sifted');
    showWay();
  }
});

// Every star and every character moves in its own time, so that no two go in step.
const between = (low, high) => low + Math.random() * (high - low);
const either = () => (Math.random() < 0.5 ? -1 : 1);
function liven(root = document.getElementById('page')) {
  root.querySelectorAll('.star, .face').forEach((e) => {
    const isStar = e.matches('.star');
    const seconds = isStar ? between(1.6, 4.6) : between(1.3, 3.4);
    e.style.animationDuration = `${seconds}s`;
    // A delay below zero starts in the middle of the move.
    e.style.animationDelay = `${-between(0, seconds)}s`;
    if (isStar) placeStar(e);
    else shake(e);
  });
}
// How high a character goes, how far to the side and how much it leans. Now and then it hardly moves.
function shake(e) {
  const strong = Math.random() < 0.18 ? 0.3 : 1;
  const way = either();
  e.style.setProperty('--up', `${-between(2, 8) * strong}px`);
  e.style.setProperty('--side', `${between(0, 2.5) * strong * way}px`);
  e.style.setProperty('--tilt', `${between(1, 6) * strong * way}deg`);
  e.style.setProperty('--back', `${between(0, 3) * strong * -way}deg`);
}
// Each of the three stars has its own part of the right half, so that they never lie on each other.
function placeStar(star) {
  const nth = [...star.parentNode.querySelectorAll('.star')].indexOf(star);
  const size = `${between(9, 20)}px`;
  star.style.setProperty('--glow', between(0.55, 1));
  star.style.setProperty('--turn', `${between(0, 70) * either()}deg`);
  // On the header of the welcome page they keep to the right of the words.
  if (star.closest('.hello')) {
    Object.assign(star.style, { left: `${between(62, 68) + nth * 10}%`, top: `${between(8, 40)}%`, width: size, height: size });
    return;
  }
  // On the button of a version they stay above or below the name, and next to a name with two lines.
  const long = star.closest('.version')?.matches(`[data-version="${LAB.id}"]`);
  let top = between(8, 62);
  if (star.closest('.version')) top = Math.random() < 0.5 ? between(1, 8) : between(66, 72);
  Object.assign(star.style, { left: `${long ? between(64, 68) + nth * 10 : between(51, 62) + nth * 12.5}%`, top: `${top}%`, width: size, height: size });
}
// A star that has faded out comes back at another place. A character is back where it began then, so its next move can differ.
document.addEventListener('animationiteration', ({ target }) => {
  if (target.matches('.star')) placeStar(target);
  else if (target.matches('.face')) shake(target);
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
  // All links below each other need more height than the lightbulb.
  document.body.classList.toggle('links-out', beside >= 60 && innerHeight >= 400);
}
addEventListener('resize', placeLamp);

// All three charts stand next to each other. Where there is no room for that, a swipe leads to the next.
const roomy = matchMedia('(min-width: 1000px)');
// Safari makes innerWidth smaller while somebody zooms with two fingers. The page keeps its width.
const pageWidth = () => document.documentElement.clientWidth;
let field = 0;
let width = 0;
// The panel one sees. On a touch screen the ones next to it lie there too, see drawAhead().
const panelNow = () => document.querySelector('.panel:not(.beside)');
const chartsNow = () => (panelNow() ?? document).querySelector('.charts');
// Next is the panel of a field beside this one.
function arrangeCharts(next) {
  if (!next) width = pageWidth();
  const part = next ?? panelNow() ?? document;
  const charts = part.querySelector('.charts');
  for (const plant of part.querySelectorAll('.plant')) {
    plant.classList.toggle('across', roomy.matches && !charts);
    plant.classList.toggle('rows', roomy.matches && Boolean(charts));
    plant.classList.toggle('columns', !roomy.matches);
  }
  // All three use the whole width of the window.
  if (!next) {
    document.body.classList.toggle('broad', Boolean(charts));
    placeLamp();
  }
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
  // The tile of Bbmarutchi lies across all three, between the charts and the foods, which leave it the room.
  const tile = part.querySelector('.outsider');
  if (!tile) return;
  for (const p of plants) p.querySelector('.foods').style.marginTop = `${tile.offsetHeight + 28}px`;
  tile.style.top = `${grids[0].getBoundingClientRect().bottom - tile.parentNode.getBoundingClientRect().top + 14}px`;
}
function evenOut(parts) {
  for (const p of parts) p.style.minHeight = '';
  // The exact height, rounded up: offsetHeight leaves out the part of a pixel that then shows as a step.
  const tallest = Math.ceil(Math.max(...parts.map((p) => parseFloat(getComputedStyle(p).height))));
  for (const p of parts) p.style.minHeight = `${tallest}px`;
}
function watchField() {
  const charts = chartsNow();
  // While the device turns, the page scrolls by itself. The field from before counts then. Where all three fit, none is the one.
  if (!charts || roomy.matches || width !== pageWidth()) return;
  const box = charts.getBoundingClientRect();
  field = Math.max(0, [...charts.children].filter((p) => p.getBoundingClientRect().left < box.left + box.width / 2).length - 1);
}
function showField() {
  const charts = chartsNow();
  const part = charts?.children[field];
  if (part && !roomy.matches) charts.scrollLeft = part.offsetLeft - charts.firstElementChild.offsetLeft;
}
// After a turn the page is another one, so the field is shown from its top.
function showFieldAnew() {
  chartsNow()?.scrollIntoView();
  showField();
}
addEventListener('scroll', watchField, true);
// Turned from one narrow size to another, the field stays whole. A bar of the browser that slides away changes only the height.
function keepWidth() {
  if (width === pageWidth()) return;
  arrangeCharts();
  showField();
  keepPick();
  drawAhead();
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

const readOn = dayOf(TAMA.readOn);
document.getElementById('keep').innerHTML = SAVE_PART;
// The settings, the credits, the page on privacy, the source and the coffee page, in the lower right corner.
// Beside the page they stand there like the lightbulb, see placeLamp().
// Where there is no room for that, a small drawer holds them.
const GEAR = sign('<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2L19 19M19 5l-2.8 2.8M7.8 16.2L5 19"/></g>');
const THANKS = sign('<path d="M12 20C3 14 4 5.5 8.5 5.5c2 0 3 1.3 3.5 2.5.5-1.2 1.5-2.5 3.5-2.5C20 5.5 21 14 12 20z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>');
const SHIELD = sign('<path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>');
const CAT = '<svg class="sign" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
const CUP = '<svg class="sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zm12 1h1.5a2.5 2.5 0 0 1 0 5H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 3.5c0 1 1 1.2 1 2.2M12 3.5c0 1 1 1.2 1 2.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M5 21h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const links = document.getElementById('bottom');
links.innerHTML = `<button class="pull" type="button" aria-label="Links" aria-expanded="false" aria-controls="links">${ARROW}</button>
  <div class="links" id="links">${[['settings', 'Settings', GEAR], ['credits', 'Credits', THANKS], ['privacy', 'Privacy', SHIELD]].map(([to, words, picture]) => `<a class="button" href="#${to}"><span class="words">${words}</span>${picture}</a>`).join('')}<a class="button" href="https://github.com/razingo/paradise-companion" target="_blank" rel="noopener"><span class="words">Source on GitHub</span>${CAT}</a><a class="button" href="https://buymeacoffee.com/razingo" target="_blank" rel="noopener" title="Buy me a coffee" aria-label="Buy me a coffee"><span class="words" data-words="Buy me a coffee"></span>${CUP}</a></div>`;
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
document.getElementById('facts').innerHTML = `<p>Facts from the <a href="${WIKI}/Character_list" target="_blank" rel="noopener">character list</a>, the <a href="${WIKI}/Item_list" target="_blank" rel="noopener">item list</a> and the <a href="${WIKI}" target="_blank" rel="noopener">Tamagotchi Paradise article</a> on the Tamagotchi Wiki, read on ${readOn}, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA</a>. Tamagotchi, its characters, fields, foods, icons and their pictures belong to Bandai. This is an unofficial fan page, not affiliated with or endorsed by Bandai. Version ${safe(TAMA.version)}</p>`;

// The look follows the device until somebody picks one. The pick belongs to the save. The browser remembers a copy of it, which is there
// before the save has been read, so that a dark page does not come up light. It is written at once, the save a moment later.
const GLASS = 'M12 2.5a6.8 6.8 0 0 0-4 12.3c.7.6 1 1.2 1 2.2h6c0-1 .3-1.6 1-2.2a6.8 6.8 0 0 0-4-12.3z';
const bulb = (fill, more = '') => sign(`<g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${GLASS}" fill="${fill}"/>${more}<path d="M9.5 19.5h5M10.5 22h3"/></g>`);
const LOOKS = [
  // Half lit, lit and off.
  ['', 'Follow device', bulb('none', '<path d="M12 2.5a6.8 6.8 0 0 1 4 12.3c-.7.6-1 1.2-1 2.2h-3z" fill="#fff3a6"/>')],
  ['light', 'Light look', bulb('#fff3a6', '<path d="M2 3.5l2 1.3M1 10h2.2M22 3.5l-2 1.3M23 10h-2.2"/>')],
  ['dark', 'Dark look', bulb('none')],
];
const darkDevice = matchMedia('(prefers-color-scheme: dark)');
// Something that is none of the three looks does not count.
const isLook = (name) => LOOKS.some(([n]) => n === name);
const nameOfLook = (name) => LOOKS.find(([n]) => n === name)[1];
function rememberedLook() {
  try { return isLook(localStorage['paradise-look']) ? localStorage['paradise-look'] : undefined; } catch { return undefined; }
}
let look = rememberedLook() ?? '';
function showLook() {
  const [name, words, picture] = LOOKS.find(([n]) => n === look);
  document.documentElement.classList.toggle('dark', name ? name === 'dark' : darkDevice.matches);
  const button = document.getElementById('look');
  if (button) button.innerHTML = `<span class="words">${words}</span>${picture}`;
  for (const choice of document.querySelectorAll('[name="look"]')) choice.checked = choice.value === look;
}
// Undefined when nothing is saved about it.
function useLook(name) {
  try {
    if (name === undefined) localStorage.removeItem('paradise-look');
    else localStorage['paradise-look'] = name;
  } catch { /* no storage */ }
  if ((name ?? '') === look) return;
  look = name ?? '';
  showLook();
}
darkDevice.addEventListener('change', showLook);
let telling;
let turning;
// Somebody picks a look, with the lightbulb or on the page Settings.
function chooseLook(name) {
  // The colours change softly, and only now: nothing else on the page is slowed down by it.
  document.documentElement.classList.add('turning');
  clearTimeout(turning);
  turning = setTimeout(() => document.documentElement.classList.remove('turning'), 350);
  useLook(name);
  setLook(name);
}
document.addEventListener('change', ({ target }) => { if (target.matches?.('[name="look"]')) chooseLook(target.value); });
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('#look');
  if (!button) return;
  const [next] = LOOKS[(LOOKS.findIndex(([n]) => n === look) + 1) % LOOKS.length];
  chooseLook(next);
  // Nothing hovers on a tablet, so after a tap the words stay for a moment. On a phone only a screen reader has them.
  button.classList.add('told');
  clearTimeout(telling);
  telling = setTimeout(() => button.classList.remove('told'), 2000);
});

// A picture file that is not there gets the drawing too.
document.addEventListener('error', ({ target }) => {
  if (target.matches?.('img.face')) {
    target.insertAdjacentHTML('afterend', standIn(target.dataset.name, Boolean(target.closest('.asleep'))));
    // It goes on with the move of the picture.
    target.nextElementSibling.style.cssText = target.style.cssText;
    target.remove();
  }
  if (target.matches?.('.nucleus img, .some-cell img')) target.parentNode.innerHTML = drawnCell();
  if (target.matches?.('.dish-back')) target.remove();
  if (target.matches?.('img.plus')) target.outerHTML = sign(PLAN.PLUS);
  if (target.matches?.('.zzz img')) target.outerHTML = sign(ZZZ);
  if (target.matches?.('img.scene')) {
    // The place by day stands in for a sky that is missing.
    const day = target.src.replace(/-(morning|day|evening|night)(-clouds)?\.webp$/, '-day.webp');
    if (day !== target.src) target.src = day;
    else target.outerHTML = drawnScene(target.dataset.place);
  }
  if (target.matches?.('.event img')) target.parentNode.outerHTML = drawnSign(target.parentNode.dataset.sign);
  if (target.matches?.('img.cell, img.meal')) target.outerHTML = drawnArt(target.classList[0], target.dataset.name);
}, true);

// Press and hold a character, drag to a part of the menu, let go. Without dragging the menu stays, and a tap picks a part.
const HOLD = 450;
const menuArc = (from, to) => {
  const at = (r, w) => `${(r * Math.cos((w * Math.PI) / 180)).toFixed(1)} ${(r * Math.sin((w * Math.PI) / 180)).toFixed(1)}`;
  return `M${at(28, from)}A28 28 0 0 1 ${at(28, to)}L${at(104, to)}A104 104 0 0 0 ${at(104, from)}Z`;
};
let hold = null;
let menu = null;
// The click that comes after a hold opens nothing.
let noClick = false;
function openMenu({ card, x, y }) {
  const { who, on } = card.dataset;
  const versions = on.split(' ');
  const fav = isFavourite(who);
  const planned = PLAN.deviceHere(versions) && PLAN.placeOf(who, versions);
  // On several versions the window takes a tick away, so the part never says Remove there.
  const had = versions.length === 1 && raisedOn(who, versions).length > 0;
  const glyph = (picture, left, top, kind) => `<svg class="${kind}" x="${left - 13}" y="${top - 13}" width="26" height="26" viewBox="0 0 24 24">${picture}</svg>`;
  const part = (what, is, from, to, inside, left, top, words) => `<g data-part="${what}"${is ? ' class="is"' : ''}><path class="area" d="${menuArc(from, to)}"/>${inside}<text x="${left}" y="${top}">${words}</text></g>`;
  // Words that are selected already would keep the phone's offer to copy them above the menu.
  getSelection()?.removeAllRanges();
  const box = document.body.appendChild(document.createElement('div'));
  box.id = 'menu';
  // The buttons on the page of a life do the same for the keyboard and for screen readers.
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<svg viewBox="-108 -108 216 216">${part('both', fav && had, -133, -47, glyph(HEART, -15, -76, 'fav') + glyph(TICK, 15, -76, 'had'), 0, -46, fav && had ? 'Remove both' : 'Both')}${
    part('fav', fav, 137, 223, glyph(HEART, -66, -12, 'fav'), -65, 18, fav ? 'Remove' : 'Favourite')}${
    part('had', had, -43, 43, glyph(TICK, 66, -12, 'had'), 65, 18, had ? 'Remove' : 'Raised')}${
    part('queue', planned, 47, 133, glyph(PLAN.LIST, 0, 56, 'queue'), 0, 88, planned ? 'Take out' : 'Queue')}</svg>`;
  const within = (value, size) => Math.min(Math.max(value, 112), size - 112);
  menu = { box, who, on: versions, from: [x, y], x: within(x, pageWidth()), y: within(y, innerHeight), moved: false, over: '' };
  Object.assign(box.firstElementChild.style, { left: `${menu.x}px`, top: `${menu.y}px` });
}
function closeMenu() {
  const { box } = menu;
  menu = null;
  box.className = 'bye';
  setTimeout(() => box.remove(), 170);
}
function overMenu(x, y) {
  const way = (Math.atan2(y - menu.y, x - menu.x) * 180) / Math.PI;
  const reach = Math.hypot(x - menu.x, y - menu.y);
  menu.over = '';
  if (reach > 26 && reach < 130) {
    menu.over = ['had', 'queue', 'fav', 'both'][Math.floor(((way + 405) % 360) / 90)];
  }
  menu.box.querySelectorAll('[data-part]').forEach((p) => p.classList.toggle('over', p.dataset.part === menu.over));
}
function letGo() {
  if (!hold) return;
  clearTimeout(hold.timer);
  hold.card.classList.remove('pressed');
  hold = null;
}
addEventListener('pointerdown', (event) => {
  noClick = false;
  if (menu) {
    noClick = true;
    menu.moved = true;
    overMenu(event.clientX, event.clientY);
    return;
  }
  letGo();
  const card = event.target.closest?.('#page a[data-who]');
  if (!card || event.button !== 0 || !event.isPrimary) return;
  hold = { card, x: event.clientX, y: event.clientY, finger: event.pointerType !== 'mouse' };
  card.classList.add('pressed');
  hold.timer = setTimeout(heldLong, HOLD);
});
function heldLong() {
  const held = hold;
  letGo();
  if (!held?.card.isConnected) return;
  noClick = true;
  openMenu(held);
}
addEventListener('pointermove', ({ clientX: x, clientY: y }) => {
  // A finger that moves before the menu is there scrolls or swipes.
  if (hold && Math.hypot(x - hold.x, y - hold.y) > 10) letGo();
  if (!menu) return;
  if (Math.hypot(x - menu.from[0], y - menu.from[1]) > 12) menu.moved = true;
  overMenu(x, y);
});
addEventListener('pointerup', () => {
  letGo();
  if (!menu?.moved) return;
  const { over, who, on } = menu;
  closeMenu();
  if (over) markOne(over, who, on);
});
// Android takes the finger over after a long press, and nothing more is heard of it then. The menu stays, and a tap picks a part.
addEventListener('pointercancel', () => {
  letGo();
  if (!menu) return;
  menu.moved = false;
  menu.over = '';
  menu.box.querySelectorAll('.over').forEach((p) => p.classList.remove('over'));
});
// A click of the keyboard has no pointer before it and always counts.
addEventListener('click', (event) => {
  if (!noClick || !event.detail) return;
  noClick = false;
  event.preventDefault();
  event.stopPropagation();
}, true);
// While the menu is there the page does not scroll, and the phone's own menu for links stays away.
document.addEventListener('touchmove', (event) => { if (menu && event.cancelable) event.preventDefault(); }, { passive: false });
document.addEventListener('contextmenu', (event) => {
  if (!menu && !hold?.finger) {
    // The browser shows its own menu to a mouse.
    letGo();
    return;
  }
  event.preventDefault();
  // The phone's long press can be shorter than the one here.
  if (!menu) heldLong();
});
// A long press of the phone would select a word, such as one of the menu that has just come under the finger.
document.addEventListener('selectstart', (event) => { if (menu || hold?.finger) event.preventDefault(); });
document.addEventListener('dragstart', (event) => { if (event.target.closest?.('[data-who]')) event.preventDefault(); });
document.addEventListener('keydown', ({ key }) => { if (key === 'Escape' && menu) closeMenu(); });
addEventListener('hashchange', () => {
  letGo();
  if (menu) closeMenu();
});

// A swipe with a finger leads to the next field of a version, or to the other way in on the welcome page of a phone. Both pages
// lie next to each other and move with the finger. One that starts at the edge of the screen belongs to the browser.
const still = matchMedia('(prefers-reduced-motion: reduce)');
let swipe = null;
let sliding = false;
// The panel of another field of the version. It is not part of the page yet.
function drawPanel(address) {
  const [id, view, which] = address.split('/');
  const v = TAMA.versions.find((x) => x.id === id);
  const there = document.createElement('div');
  there.innerHTML = view === 'chart' ? chartPage(v, which) : versionPage(v, which);
  const panel = there.querySelector('.panel');
  liven(panel);
  return panel;
}
// Lays a panel over this one, where nobody sees or reaches it. Only a screen of it counts, so that the page gets no longer by it.
function layBeside(next) {
  next.classList.add('beside');
  next.inert = true;
  next.setAttribute('aria-hidden', 'true');
  putBeside(next, panelNow().offsetTop);
  panelNow().after(next);
  showMarks();
  arrangeCharts(next);
  soften();
}
// It ends where the page ends, so that the page gets no longer.
function putBeside(next, top) {
  // All three charts use more of a wide window than other pages, see .broad.
  const wide = Math.min(pageWidth(), next.querySelector('.charts') ? 1840 : 1160);
  const edge = parseFloat(getComputedStyle(document.getElementById('page')).paddingLeft);
  const end = Math.max(document.body.offsetHeight, document.documentElement.clientHeight);
  const high = Math.min(Math.max(innerHeight, screen.height), end - top);
  Object.assign(next.style, { top: `${top}px`, left: `${(pageWidth() - wide) / 2 + edge}px`, width: `${wide - 2 * edge}px`, height: `${high}px` });
}
// Laying out and painting a page takes a phone longer than a finger waits. So the fields next to this one lie there ready, drawn
// while nothing else is going on. Only a finger swipes, so other devices do without.
const ready = new Map();
let drawing = 0;
function drawAhead() {
  drawing += 1;
  const turn = drawing;
  for (const panel of ready.values()) panel.remove();
  ready.clear();
  // An older browser without inert would let the keyboard in there. It draws the next page when the finger comes.
  if (!navigator.maxTouchPoints || !('inert' in HTMLElement.prototype) || still.matches || !panelNow()) return;
  const tabs = [...document.querySelectorAll('.top .tab')];
  const now = tabs.findIndex((t) => t.matches('[aria-current]'));
  const todo = [tabs[now + 1], tabs[now - 1]].filter(Boolean).map((t) => t.getAttribute('href').slice(1));
  // Not longer than a second, as a phone can be busy for long.
  const quiet = (what) => (window.requestIdleCallback ? requestIdleCallback(what, { timeout: 1000 }) : setTimeout(what, 200));
  const work = () => {
    if (turn !== drawing) return;
    // A finger on the page goes first.
    if (swipe || sliding || hold || menu) {
      setTimeout(() => quiet(work), 300);
      return;
    }
    const address = todo.shift();
    if (!address) return;
    const next = drawPanel(address);
    ready.set(address, next);
    layBeside(next);
    quiet(work);
  };
  quiet(work);
}
// What lies ready follows the page when that gets longer or shorter, or starts at another height.
function followPage() {
  if (swipe?.on || sliding || !panelNow()) return;
  for (const next of ready.values()) putBeside(next, panelNow().offsetTop);
}
if (window.ResizeObserver) new ResizeObserver(followPage).observe(document.body);
addEventListener('resize', followPage);
// The part that moves, and for each side how to draw what lies there and what to do when it has arrived.
function swipeParts() {
  const panel = panelNow();
  const tabs = [...document.querySelectorAll('.top .tab')];
  if (panel) {
    const now = tabs.findIndex((t) => t.matches('[aria-current]'));
    const to = (tab) => tab && {
      draw() {
        const address = tab.getAttribute('href').slice(1);
        const next = ready.get(address) ?? drawPanel(address);
        if (!next.isConnected) layBeside(next);
        // Right below the bar, also when somebody has scrolled down.
        putBeside(next, Math.max(panel.offsetTop, scrollY + swipe.bar));
        return { next, address };
      },
      // It stays where it is until the new page takes it in, see show().
      arrive({ next, address }) {
        for (const part of [' field', ' width']) delete places[`${address}${part}`];
        // Where the upper parts are in view they stay so. Else the new page has its top right below the bar.
        places[address] = Math.min(scrollY, panel.offsetTop - swipe.bar);
        brought = { address, panel: next };
        ready.delete(address);
        location.hash = `#${address}`;
      },
    };
    return { moving: panel, left: to(tabs[now - 1]), right: to(tabs[now + 1]) };
  }
  const doors = [...document.querySelectorAll('.door')];
  if (!doors.length || !narrow.matches) return null;
  const now = doors.findIndex((d) => d.matches('.chosen'));
  const to = (door) => door && {
    draw() {
      const now = doors.find((d) => d.matches('.chosen'));
      Object.assign(door.style, { top: `${Math.max(now.offsetTop, scrollY + swipe.bar)}px`, left: `${now.offsetLeft}px`, width: `${now.offsetWidth}px` });
      door.classList.add('beside');
      soften();
      return { next: door };
    },
    arrive() {
      places.way = door.id;
      cleanSwipe();
      showWay();
    },
  };
  return { moving: doors[now], left: to(doors[now - 1]), right: to(doors[now + 1]) };
}
const slideTo = (x) => {
  swipe.parts.moving.style.transform = `translate3d(${x}px, 0, 0)`;
  if (swipe.there) swipe.there.next.style.transform = `translate3d(${x + swipe.side * swipe.width}px, 0, 0)`;
};
// A panel that lies ready goes back to where nobody sees it, any other one goes.
function takeAway() {
  if (!swipe.there) return;
  const { next, address } = swipe.there;
  next.classList.remove('comes');
  next.style.transform = '';
  next.style.transition = '';
  if (next.matches('.door')) clearBeside(next);
  else if (ready.get(address) !== next) next.remove();
  else putBeside(next, swipe.parts.moving.offsetTop);
  swipe.there = null;
  swipe.way = null;
}
function clearBeside(next) {
  next.classList.remove('beside', 'comes');
  next.inert = false;
  next.removeAttribute('aria-hidden');
  next.removeAttribute('style');
}
// Shows the next page beside this one.
function bringNext(side) {
  if (swipe.side === side) return;
  takeAway();
  swipe.side = side;
  const way = side > 0 ? swipe.parts.right : swipe.parts.left;
  if (!way) return;
  swipe.way = way;
  swipe.there = way.draw();
  swipe.there.next.classList.add('comes');
}
function cleanSwipe() {
  document.documentElement.classList.remove('sliding');
  // What has arrived is taken in by show(), anything else that was brought goes.
  if (swipe && brought) {
    clearBeside(brought.panel);
  } else if (swipe) takeAway();
  swipe?.parts.moving.removeAttribute('style');
  swipe = null;
  sliding = false;
}
function endSwipe(arrives) {
  if (arrives) {
    const { way, there, bar: high, parts: { moving } } = swipe;
    const top = moving.offsetTop - high;
    way.arrive(there);
    if (!sliding && scrollY > top) scrollTo(0, top);
    return;
  }
  cleanSwipe();
  arrangeCharts();
}
document.addEventListener('touchstart', (event) => {
  if (sliding) return;
  // A second finger ends it.
  if (swipe?.on) endSwipe(false);
  swipe = null;
  const [finger] = event.touches;
  if (event.touches.length > 1 || finger.clientX < 24 || finger.clientX > pageWidth() - 24 || (window.visualViewport?.scale ?? 1) > 1.01) return;
  if (event.target.closest?.('.charts, .swipe, .top, dialog, footer, #bottom')) return;
  const parts = swipeParts();
  if (parts) swipe = { parts, x: finger.clientX, y: finger.clientY, width: pageWidth(), bar: document.querySelector('.top')?.offsetHeight ?? 0, on: false, side: 0, dx: 0, lead: 0, speed: 0, last: [finger.clientX, event.timeStamp] };
}, { passive: true });
document.addEventListener('touchmove', (event) => {
  if (!swipe || sliding) return;
  const [finger] = event.touches;
  const dx = finger.clientX - swipe.x;
  const dy = finger.clientY - swipe.y;
  if (!swipe.on) {
    if (menu || event.touches.length > 1 || !event.cancelable || (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx))) {
      swipe = null;
      return;
    }
    if (Math.abs(dx) < 10) return;
    swipe.on = true;
    document.documentElement.classList.add('sliding');
    event.preventDefault();
    // The page starts to move from here on, and does not jump after the finger.
    Object.assign(swipe, { x: finger.clientX, lead: dx, last: [finger.clientX, event.timeStamp], speed: dx / Math.max(event.timeStamp - swipe.last[1], 16) });
    if (!still.matches) {
      bringNext(dx < 0 ? 1 : -1);
      slideTo(0);
    }
    return;
  }
  event.preventDefault();
  const passed = event.timeStamp - swipe.last[1];
  if (passed > 0) {
    swipe.speed = 0.5 * swipe.speed + (0.5 * (finger.clientX - swipe.last[0])) / passed;
    swipe.last = [finger.clientX, event.timeStamp];
  }
  swipe.dx = dx;
  if (still.matches || !dx) return;
  bringNext(dx < 0 ? 1 : -1);
  // Past the last one it gives way a little.
  slideTo(swipe.there ? dx : dx / 4);
}, { passive: false });
function swipeDone(event) {
  if (!swipe || sliding) return;
  if (!swipe.on) {
    swipe = null;
    return;
  }
  // A finger that rested before it let go does not throw the page any further.
  const speed = event.timeStamp - swipe.last[1] > 80 ? 0 : swipe.speed;
  const reach = swipe.dx + swipe.lead + speed * 180;
  const far = event.type === 'touchend' && Math.abs(reach) > swipe.width / 3;
  if (still.matches && far) bringNext(reach < 0 ? 1 : -1);
  const { side, there } = swipe;
  const arrives = far && Boolean(there) && reach * side < 0;
  sliding = true;
  if (still.matches) {
    endSwipe(arrives);
    return;
  }
  const goal = arrives ? -side * swipe.width : 0;
  const way = Math.abs(goal - (there ? swipe.dx : swipe.dx / 4));
  const time = Math.min(360, Math.max(140, way / Math.max(Math.abs(speed), 0.9)));
  const { moving } = swipe.parts;
  for (const e of [moving, there?.next]) if (e) e.style.transition = `transform ${time}ms cubic-bezier(.2, .7, .3, 1)`;
  slideTo(goal);
  // Not every browser reports the end of a move, for example when the page is put aside.
  const mine = swipe;
  const done = () => {
    if (swipe === mine && !brought) endSwipe(arrives);
  };
  moving.addEventListener('transitionend', ({ target }) => { if (target === moving) done(); });
  setTimeout(done, time + 60);
}
for (const kind of ['touchend', 'touchcancel']) document.addEventListener(kind, swipeDone);
// Turned or made wider, the pages beside each other no longer fit.
addEventListener('resize', () => { if (swipe?.on && !brought && swipe.width !== pageWidth()) endSwipe(false); });
// Somebody who has made the page larger with two fingers moves it to all sides.
const noteZoom = () => document.documentElement.classList.toggle('zoomed', (window.visualViewport?.scale ?? 1) > 1.01);
window.visualViewport?.addEventListener('resize', noteZoom);
noteZoom();

// The button All fields: a field fades in, its kid jumps up from the bottom, stays a moment and walks out to the right. The next
// field comes only when the kid is out of sight. All of it rests while nobody sees the button.
let playing = 0;
async function playFields(first = null) {
  playing += 1;
  const mine = playing;
  // Another call has begun since, and this one touches nothing any more.
  const over = () => mine !== playing;
  const tile = document.querySelector('.everyone');
  if (!tile) return;
  const walker = tile.querySelector('.walker');
  const order = anyOf(landsNow(), lands.length);
  if (first) order.unshift(...order.splice(order.indexOf(first), 1));
  walker.dataset.look = SKY.look();
  const put = (ground, { f }) => { ground.innerHTML = scene(f.name); };
  let [now, after] = tile.querySelectorAll('.ground');
  // It can have been moving until now.
  for (const a of walker.getAnimations?.() ?? []) a.cancel();
  walker.classList.remove('there');
  after.classList.remove('in');
  put(now, order[0]);
  now.classList.add('in');
  // At night one field stays, and its kid sleeps.
  if (still.matches || SKY.isNight() || !walker.animate) {
    walker.innerHTML = resident(order[0].f.kid);
    walker.classList.add('there');
    return;
  }
  const pause = (ms) => new Promise((yes) => { setTimeout(yes, ms); });
  const loaded = (box) => Promise.all([...box.querySelectorAll('img')].map((i) => i.decode?.().catch(() => {})));
  // Waits until somebody can see the button. False when the page is gone.
  const seen = async () => {
    while (!over()) {
      const box = tile.getBoundingClientRect();
      // At night no new walk begins, also when the pictures of the night have not come yet.
      if (!SKY.isNight() && !document.hidden && box.width && box.bottom > 0 && box.top < innerHeight) return true;
      await pause(400);
    }
    return false;
  };
  const at = (x, y, lean = 0) => ({ transform: `translate(${x}px, ${y}px) rotate(${lean}deg)` });
  const move = (frames, duration, easing = 'linear') => walker.animate(frames, { duration, easing, fill: 'forwards' }).finished.catch(() => {});
  for (let i = 0; await seen(); i += 1) {
    const land = order[i % order.length];
    if (i) {
      put(after, land);
      await loaded(after);
      if (over()) return;
      after.classList.add('in');
      now.classList.remove('in');
      [now, after] = [after, now];
    }
    await pause(2000);
    if (over()) return;
    // The two steps to the side lie over it, unseen until it goes.
    const { kid } = land.f;
    const steps = TAMA.drawn || !kid.picture ? '' : [1, 2].map((n) => `<img class="pace" src="images/${encodeURIComponent(otherPicture(kid.picture, `step-${n}`))}" alt="">`).join('');
    walker.innerHTML = face(kid) + steps;
    await loaded(walker);
    if (!(await seen())) return;
    const lean = between(2, 5) * either();
    walker.classList.add('there');
    await move([at(0, 110), { ...at(0, -between(4, 8)), offset: 0.6, easing: 'ease-in' }, { ...at(0, 3), offset: 0.85 }, at(0, 0)], 750, 'cubic-bezier(.2, .7, .4, 1)');
    if (over()) return;
    await move([at(0, 0), at(0, -5, lean), at(0, 0), at(0, -4, -lean), at(0, 0)], between(2100, 2700), 'ease-in-out');
    if (over()) return;
    const way = tile.clientWidth - walker.offsetLeft + 12;
    const time = Math.min(3000, way * 8);
    const paces = 2 * Math.max(3, Math.round(way / 34));
    const feet = [...walker.querySelectorAll('.pace')].filter((e) => e.naturalWidth);
    if (feet.length === 2) {
      walker.querySelector('.face').hidden = true;
      feet.forEach((foot, i) => foot.animate([{ opacity: i ? 0 : 1 }, { opacity: i ? 1 : 0 }], { duration: (2 * time) / paces, easing: 'steps(2, jump-none)', iterations: Infinity }));
      await move([at(0, 0), at(way, 0)], time);
    } else {
      // Without pictures of the steps it hops along.
      await move(Array.from({ length: paces + 1 }, (_, n) => at((way * n) / paces, n % 2 ? -6 : 0, n % 2 ? 5 : 0)), time);
    }
    if (over()) return;
    walker.classList.remove('there');
  }
}

// A picture that takes its time: until it is there its field shows its colours and a character a soft shape, and then it fades in.
// One that is there at once just stands there.
function soften() {
  const late = [...document.querySelectorAll('#page img.face, #page img.scene')].filter((i) => !i.complete);
  if (!late.length) return;
  setTimeout(() => {
    for (const i of late) {
      if (!i.isConnected || i.complete) continue;
      i.classList.add('coming');
      if (i.matches('.scene')) i.style.setProperty('--ground', SCENES[i.dataset.place]?.[0] ?? '#bfe9fb');
    }
  }, 60);
}
document.addEventListener('load', ({ target }) => {
  if (!target.matches?.('img.coming')) return;
  target.classList.remove('coming');
  if (!still.matches) target.animate?.([{ opacity: 0.25 }, { opacity: getComputedStyle(target).opacity }], { duration: 380, easing: 'ease-out' });
}, true);

// The sky moves on while a page is open, and at the borders of the night the characters fall asleep or wake up. What is there stays
// until the pictures of the new have come. Without internet it is tried again, see below.
const swapping = new WeakSet();
async function swap(old, names, change) {
  if (swapping.has(old)) return;
  swapping.add(old);
  const look = SKY.look();
  const come = (name) => new Promise((yes, no) => { const i = new Image(); i.onload = yes; i.onerror = no; i.src = `images/${encodeURIComponent(name)}`; });
  try {
    await Promise.all(names.map(come));
    if (old.isConnected && look === SKY.look()) change();
  } catch { /* Next time. */ } finally { swapping.delete(old); }
}
function turnSky() {
  const night = SKY.isNight();
  showQueued();
  for (const old of document.querySelectorAll('#page .walker')) {
    if (old.dataset.look === SKY.look()) continue;
    // The card All fields begins again with the field that is there. A drawing has no picture to wait for.
    const place = old.parentElement.querySelector('.ground.in [data-place]');
    const land = lands.find((l) => l.f.name === place?.dataset.place) ?? landsNow()[0];
    swap(old, !place?.matches('img') ? [] : [scenePicture(land.f.name), ...picturesOfKid(land.f.kid)], () => { playFields(land); soften(); });
  }
  for (const old of document.querySelectorAll('#page img.scene')) {
    const name = scenePicture(old.dataset.place);
    // The card All fields turns with its kid, see above. After that a sky that came late still finds its place.
    const walker = old.closest('.everyone')?.querySelector('.walker');
    if (walker && walker.dataset.look !== SKY.look()) continue;
    if (old.getAttribute('src') !== `images/${name}`) swap(old, [name], () => { old.src = `images/${name}`; });
  }
  for (const old of document.querySelectorAll('#page .resident')) {
    const { name, picture } = old.dataset;
    const drawing = old.querySelector('svg.face');
    const turns = old.matches('.asleep') !== night;
    // The kid of the card All fields turns with it, see above.
    if (turns ? old.closest('.walker') : !drawing || !picture || TAMA.drawn) continue;
    const next = document.createElement('template');
    next.innerHTML = resident({ name, picture });
    // A drawing has no picture to wait for when it turns. After that it stays until its picture comes.
    const names = turns && drawing ? [] : [...next.content.querySelectorAll('img')].map((i) => decodeURIComponent(i.getAttribute('src').slice('images/'.length)));
    swap(turns ? old : drawing, names, () => {
      const fresh = next.content.firstChild;
      old.replaceWith(fresh);
      liven(fresh);
      soften();
    });
  }
  // The same for a sign of sleep and a field that are drawings.
  if (TAMA.drawn) return;
  for (const old of document.querySelectorAll('#page .zzz svg')) swap(old, ['zzz.webp'], () => { old.outerHTML = ZZZ_PICTURE; });
  for (const old of document.querySelectorAll('#page svg.scene')) {
    const { place } = old.dataset;
    swap(old, [scenePicture(place)], () => { old.outerHTML = scene(place); soften(); });
  }
}
// Not longer than a minute at a time, as somebody can set the clock.
function waitForSky() {
  setTimeout(() => { turnSky(); waitForSky(); }, Math.min(SKY.rest() + 20, 60000));
}
waitForSky();
document.addEventListener('visibilitychange', () => { if (!document.hidden) turnSky(); });
addEventListener('pageshow', turnSky);
addEventListener('online', turnSky);

// The pictures somebody will probably need next, one after the other while nothing else is going on. Not when the device asks to
// save data, and not for a page opened as a file.
let ahead = 0;
const fetched = new Set();
async function fetchAhead(address) {
  ahead += 1;
  const turn = ahead;
  const line = navigator.connection;
  if (TAMA.drawn || !location.protocol.startsWith('http') || line?.saveData || /2g/.test(line?.effectiveType ?? '')) return;
  if (document.readyState !== 'complete') await new Promise((yes) => { addEventListener('load', yes, { once: true }); });
  await queue;
  const ofField = (f) => [scenePicture(f.name), f.kid.picture, ...picturesOfKid(f.kid), ...f.groups.flatMap((g) => [g.young.picture, ...g.adults.map((a) => a.picture)])];
  const base = baseOf(address);
  let fields = TAMA.versions.find((v) => v.id === base)?.fields ?? lands.filter((l) => base === `field/${placeId(l.f.name)}`).map((l) => l.f);
  // From the welcome page it goes on with the devices somebody has.
  if (!address) fields = TAMA.versions.filter((v) => hasDevice(v.id)).slice(0, 2).flatMap((v) => v.fields);
  const waits = () => [...document.querySelectorAll('#page img.coming')].some((i) => {
    if (i.closest('.beside')) return false;
    const box = i.getBoundingClientRect();
    return box.width > 0 && box.bottom > 0 && box.top < innerHeight;
  });
  for (const name of new Set(fields.flatMap(ofField).filter(Boolean))) {
    // What the page itself still waits for goes first.
    while (turn === ahead && waits()) await new Promise((yes) => { setTimeout(yes, 200); });
    if (turn !== ahead) return;
    if (fetched.has(name)) continue;
    fetched.add(name);
    await new Promise((yes) => {
      const picture = new Image();
      picture.onload = yes;
      picture.onerror = yes;
      picture.src = `images/${encodeURIComponent(name)}`;
    });
  }
}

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
  if (chartsNow()) places[`${address} field`] = field;
}
function keepPlace() {
  remember(shown);
  try { sessionStorage.places = JSON.stringify(places); } catch { /* no storage */ }
}
addEventListener('pagehide', keepPlace);
document.addEventListener('visibilitychange', keepPlace);
// The letters come a moment after the first page and change how high and wide things are.
const letters = Promise.all(['16px "Start Cut"', '16px "Cubic 11"'].map((f) => document.fonts.load(f))).catch(() => {});
// From the first touch on, nothing moves the page under the reader.
let touched = false;
for (const kind of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(kind, () => { touched = true; }, { once: true, passive: true });
let shown = null;
// The view that the shown life was opened from.
let openedFrom = null;
let visitNow = null;
function follow() {
  const address = location.hash.slice(1);
  const from = shown;
  const isLife = address !== '' && !isView(address);
  const near = from !== null && baseOf(from) === baseOf(address);
  if (from !== null) remember(from);
  // Only a view leads to a life. Each visit has a number of its own, so that the buttons of the browser find its view again.
  if (!history.state) {
    history.replaceState(Date.now(), '');
    // Up to 1.5.2 the tab kept one view for each address, and a life can still be open from then.
    const view = isView(from) && (near || from in LISTS) ? from : places[`${address} from`];
    if (isLife && view) places[`visit ${history.state}`] = view;
  }
  const wayBack = openedFrom;
  visitNow = history.state;
  openedFrom = places[`visit ${visitNow}`] ?? null;
  popUp('');
  show(address);
  let link = null;
  if (from !== null) {
    // To the other view, to another field in the same one, or back from a life.
    if (near && !isLife && isView(from)) link = document.querySelector(`${isChart(address) === isChart(from) ? '.tab' : '.views a'}[aria-current]`) ?? document.querySelector('.to-chart');
    else if (!isLife && (near || (address in LISTS && wayBack === address))) {
      // One of the new ones can stand on the page of My Lab twice: the one nearest to where the reader was.
      const far = (a) => (a.closest('[hidden]') ? Infinity : Math.abs(a.getBoundingClientRect().top + scrollY - (places[address] ?? 0) - innerHeight / 2));
      link = [...document.querySelectorAll(`#page a[href="#${CSS.escape(from)}"]`)].sort((a, b) => far(a) - far(b))[0];
    }
    // The filter of a field may hide the character one comes back from.
    if (link?.closest('[hidden]')) link = null;
    (link || document.querySelector('h1')).focus({ preventScroll: true });
  }
  const land = () => goTo(address, from, isLife, link);
  land();
  // The first page is simply there. One that pops up is measured and put in its place before it starts to move.
  if (from !== null && !brought) popUp('fresh');
  brought = null;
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
const IN_CORNER = new Set(['settings', 'credits', 'privacy']);
// The place on a page that has just been drawn.
function goTo(address, from, isLife, link) {
  // A life opened with a click starts at the top. No link leads to one from the pages of the corner, so from there it is the way back.
  if (from !== null || history.scrollRestoration === 'manual') scrollTo(0, from !== null && isLife && !IN_CORNER.has(from) ? 0 : places[address] ?? 0);
  // The field of the character you came from, or the one that was in view.
  const charts = chartsNow();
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
// The same address entered once more is the same visit, but the browser forgets its number.
addEventListener('popstate', () => {
  if (location.hash.slice(1) !== shown) return;
  if (!history.state) history.replaceState(visitNow, '');
  // Several pages back at once can lead to another visit of the same life, with another way back.
  else if (history.state !== visitNow) follow();
});
follow();
startSave();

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

// The food sign above a young form leads to the table of its foods, which lights up for a moment.
function toFoods(from) {
  const plant = from.closest('.plant');
  const table = plant.querySelectorAll('.foods .meals')[[...plant.querySelectorAll('.short')].indexOf(from)];
  table.focus({ preventScroll: true });
  table.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start', inline: 'nearest' });
  table.classList.remove('found');
  void table.offsetWidth;
  table.classList.add('found');
}

// The button at the end of every page.
document.getElementById('to-top').addEventListener('click', () => {
  scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
  document.querySelector('h1').focus({ preventScroll: true });
});

// A button of the bar leads to its part, and the keyboard goes on from there. A button to a view opens it from the start.
document.addEventListener('click', ({ target }) => {
  const view = target.closest?.('.to-chart, .tab, .views a')?.getAttribute('href').slice(1);
  if (view) {
    delete places[view];
    delete places[`${view} field`];
    delete places[`${view} width`];
  }
  if (target.closest?.('.short')) toFoods(target.closest('.short'));
  const jump = target.closest?.('[data-jump]');
  if (!jump) return;
  const part = document.getElementById(jump.dataset.jump);
  part.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  part.querySelector('h2').focus({ preventScroll: true });
});
