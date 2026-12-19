// Draws the page for the address behind the #: nothing, a version, a version and a character, or a version and its growth chart.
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
const stars = ['one', 'two', 'three'].map((n) => `<svg class="star ${n}" viewBox="0 0 20 20" aria-hidden="true">${STAR}</svg>`).join('');

// The picture of a field or planet. Its file has the name of the place.
const scene = (place) => (TAMA.drawn
  ? drawnScene(place)
  : `<img class="scene" src="images/${placeId(place)}.webp" data-place="${safe(place)}" alt="">`);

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

// The bar on top: the name, the way back and a jump to each part.
const bar = (title, back, jumps) => `<header class="top"><h1 tabindex="-1">${title}</h1><div class="jumps">${jumps.map(([id, text]) => `<button class="button" type="button" data-jump="${id}">${safe(text)}</button>`).join('')}</div>${back}</header>`;

function shortNeeds({ hunger, happiness, sickness }) {
  const minutes = (text) => (text ? text.replace(/^.*every (\d+) minutes$/, '$1 min') : GAP);
  const chance = sickness ? sickness.replace(/^(\d+%).*$/, '$1') : GAP;
  return `<p class="needs"><span>Hunger <b>${safe(minutes(hunger))}</b></span> <span>Happiness <b>${safe(minutes(happiness))}</b></span> <span>Sickness <b>${safe(chance)}</b></span></p>`;
}

function card(adult, address) {
  const role = adult.role ? ` <span class="tag">${safe(adult.role)}</span>` : '';
  const inside = `${face(adult)}<div><b>${safe(adult.name)}</b>${role}${shortNeeds(adult.needs)}${adult.get.length ? adult.get.map((g) => `<p>${safe(g)}</p>`).join('') : `<p>${GAP}</p>`}</div>`;
  return address ? `<a class="card" href="#${address}">${inside}</a>` : `<div class="card">${inside}</div>`;
}

function startPage() {
  return `<h1 tabindex="-1">Which Tamagotchi Paradise do you have?</h1>
    <nav class="versions">${TAMA.versions.map((v) => `<a class="version" data-version="${v.id}" href="#${v.id}">${scene(v.fields[0].name)}${stars}<i class="dial"></i><b>${safe(v.name)}</b></a>`).join('')}</nav>`;
}

const adultsOf = (v) => [...v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)), v.special.adult];

// Whether a version starts with this field, or when it unlocks.
function whenOpen(v, f) {
  const kind = f.name.endsWith('Planet') ? 'planet' : 'field';
  return f === v.fields[0] ? `<span class="tag">start ${kind}</span>` : `<span class="tag later">unlocks as ${safe(v.unlocks)}</span>`;
}

function versionPage(v) {
  const cards = (adults) => `<div class="cards">${adults.map((a) => card(a, `${v.id}/${a.id}`)).join('')}</div>`;
  const fields = v.fields.map((f, i) => {
    const special = i === 0 ? `<h3>Special character, only on ${safe(v.name)}</h3>${cards([v.special.adult])}` : '';
    return `<section id="part-${i}"><div class="field"><div class="view">${scene(f.name)}</div>${stars}${face(f.kid)}${chartButton(v, f)}<h2 tabindex="-1">${safe(f.name)} ${whenOpen(v, f)}</h2></div>${f.groups.map((g) => `<h3>From ${safe(g.young.name)}</h3>${cards(g.adults)}`).join('')}${special}</section>`;
  });
  const apart = v.cannotBreed
    ? `<section><h2>Cannot breed</h2><p>You can raise this one, but it cannot breed with other adults.</p><div class="cards">${card(v.cannotBreed)}</div></section>`
    : '';
  return `${bar(safe(v.name), '<a class="button back" href="#">Change</a>', v.fields.map((f, i) => [`part-${i}`, shortPlace(f.name)]))}
    <p class="count">${adultsOf(v).length} characters you can breed</p>
    ${fields.join('')}
    <p class="hint">A predator and a prey cannot breed with each other on one device.</p>
    ${apart}`;
}

function form(step) {
  let foods = '';
  if (step.foods) {
    const also = step.foods.also ? ` (the wiki also says ${safe(step.foods.also)})` : '';
    foods = `<p class="foods">Foods that count as ${safe(step.foods.type)}${also}: ${safe(step.foods.list.join(', '))}. 5 food points add one icon.</p>`;
  } else if (step.noDiet) {
    foods = `<p class="foods">Feed only meals with no points, such as ${safe(always(step.field).name)}, or equal amounts of different types.</p>`;
  }
  const role = step.role ? ` <span class="tag">${safe(step.role)}</span>` : '';
  return `<div class="form"><div class="who">${face(step)}<h3 class="name">${safe(step.name)}${role}</h3></div>
    <h4>Lasts</h4><p>${orGap(step.lasts)}</p>
    <h4>Needs</h4><ul><li>Hunger: ${orGap(step.needs.hunger)}</li><li>Happiness: ${orGap(step.needs.happiness)}</li><li>Sickness: ${orGap(step.needs.sickness)}</li></ul>
    <h4>How to get it</h4>${list(step.get)}${foods}
    ${step.note?.length ? `<h4>Note</h4>${list(step.note)}` : ''}</div>`;
}

// Back leads to the chart when the life was opened from there.
function lifePage(v, id, chart) {
  const back = chart ? `<a class="button back" href="#${safe(chart)}">Back to the chart</a>` : `<a class="button back" href="#${v.id}">Back to ${safe(v.name)}</a>`;
  const special = v.special.adult.id === id;
  const places = v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((adult) => ({ adult, youngs: [g.young], kid: f.kid }))));
  const life = special ? v.special : places.find((p) => p.adult.id === id);
  if (!life) return `<header class="top"><h1 tabindex="-1">This character is not on ${safe(v.name)}.</h1>${back}</header>`;
  const step = (i, stage, inside) => `<section class="step" id="part-${i}"><h2 class="stage" tabindex="-1">${stage}</h2>${inside}</section>`;
  return `${bar(`The life of ${safe(life.adult.name)}`, back, ['Baby', 'Kid', 'Young', 'Adult'].map((s, i) => [`part-${i}`, s]))}
    <div class="steps">
      ${step(0, 'Baby', form(v.baby))}
      ${step(1, 'Kid', form(life.kid))}
      ${step(2, 'Young', (special ? '<p>It can come from any of these young forms.</p>' : '') + life.youngs.map((y) => form(y)).join(''))}
      ${step(3, 'Adult', form(life.adult))}
    </div>`;
}

function show(address) {
  const [versionId, characterId, place] = address.split('/');
  const v = TAMA.versions.find((x) => x.id === versionId);
  document.body.dataset.version = v ? v.id : '';
  let page = startPage();
  if (v && characterId === 'chart') page = chartPage(v, place || undefined);
  else if (v) page = characterId ? lifePage(v, characterId, places[`${address} from`]) : versionPage(v);
  document.getElementById('page').innerHTML = page;
  arrangeBar();
  arrangeCharts();
}

// On a phone the way back stands before the jumps, where there is room after them. It moves in the page itself,
// so that the keyboard and a screen reader go the way the eye does.
const narrow = matchMedia('(max-width: 699px)');
function arrangeBar() {
  const top = document.querySelector('.top');
  const jumps = top?.querySelector('.jumps');
  const back = top?.querySelector('.back');
  if (jumps && (narrow.matches ? jumps.previousElementSibling : jumps.nextElementSibling) !== back) {
    const inUse = document.activeElement === back;
    jumps[narrow.matches ? 'before' : 'after'](back);
    if (inUse) back.focus({ preventScroll: true });
  }
  // What the keyboard or a jump brings into view stops below the bar.
  document.documentElement.style.setProperty('--bar', `${top?.offsetHeight ?? 0}px`);
}
addEventListener('resize', arrangeBar);

// All three charts stand below each other where there is room for it, otherwise side by side, and a swipe leads to the next.
const roomy = matchMedia('(min-width: 1000px)');
// Safari makes innerWidth smaller while somebody zooms with two fingers. The page keeps its width.
const pageWidth = () => document.documentElement.clientWidth;
let field = 0;
let width = 0;
function arrangeCharts() {
  width = pageWidth();
  const charts = document.querySelector('.charts');
  if (!charts) return;
  // The keyboard can move what is wider than the page.
  if (roomy.matches) charts.removeAttribute('tabindex');
  else charts.tabIndex = 0;
  charts.dataset.beside = !roomy.matches;
}
function watchField() {
  const charts = document.querySelector('.charts');
  // While the device turns, the page scrolls by itself. The field from before counts then.
  if (!charts || width !== pageWidth() || charts.dataset.beside !== String(!roomy.matches)) return;
  const parts = [...charts.children];
  const box = charts.getBoundingClientRect();
  const past = parts.filter((p) => (roomy.matches ? p.getBoundingClientRect().top < innerHeight / 2 : p.getBoundingClientRect().left < box.left + box.width / 2));
  field = Math.max(0, past.length - 1);
}
function showField() {
  const charts = document.querySelector('.charts');
  const part = charts?.children[field];
  if (!part) return;
  if (roomy.matches) part.scrollIntoView();
  else charts.scrollLeft += part.getBoundingClientRect().left - charts.firstElementChild.getBoundingClientRect().left - charts.scrollLeft;
}
// After a turn the page is another one, so the field is shown from its top.
function showFieldAnew() {
  if (!roomy.matches) document.querySelector('.charts')?.scrollIntoView();
  showField();
}
addEventListener('scroll', watchField, true);
// Turned from one narrow size to another, the field stays whole. A bar of the browser that slides away changes only the height.
addEventListener('resize', () => {
  if (width === pageWidth()) return;
  width = pageWidth();
  if (!roomy.matches && document.querySelector('.charts')?.dataset.beside === 'true') showField();
});
roomy.addEventListener('change', () => {
  arrangeCharts();
  showFieldAnew();
});

const readOn = new Date(`${TAMA.readOn}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
document.getElementById('bottom').innerHTML = `<p>Facts from the <a href="${WIKI}/Character_list">character list</a>, the <a href="${WIKI}/Item_list">item list</a> and the <a href="${WIKI}">Tamagotchi Paradise article</a> on the Tamagotchi Wiki, read on ${readOn}, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA</a>. Tamagotchi, its characters, fields, foods, icons and their pictures belong to Bandai. This is an unofficial fan page, not affiliated with or endorsed by Bandai. Version ${safe(TAMA.version)}</p>
  <p class="links"><a class="button" href="https://github.com/razingo/paradise-companion">Source on GitHub</a><a class="button" href="https://buymeacoffee.com/razingo" title="Buy me a coffee" aria-label="Buy me a coffee"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zm12 1h1.5a2.5 2.5 0 0 1 0 5H16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 3.5c0 1 1 1.2 1 2.2M12 3.5c0 1 1 1.2 1 2.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M5 21h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></a></p>`;

// A picture file that is not there gets the drawing too.
document.addEventListener('error', ({ target }) => {
  if (target.matches?.('img.face')) target.outerHTML = standIn(target.dataset.name);
  if (target.matches?.('img.scene')) target.outerHTML = drawnScene(target.dataset.place);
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
let shown = null;
function follow() {
  const address = location.hash.slice(1);
  const from = shown;
  const version = address.split('/')[0];
  const isChart = (a) => a?.startsWith(`${version}/chart`);
  const isLife = address.includes('/') && !isChart(address);
  if (from !== null) {
    remember(from);
    if (isLife) places[`${address} from`] = isChart(from) ? from : undefined;
  }
  show(address);
  let link = null;
  if (from !== null) {
    if (isChart(address) && isChart(from)) link = document.querySelector('.tab[aria-current]');
    else if (!isLife && from.startsWith(`${version}/`)) link = document.querySelector(`#page a[href="#${CSS.escape(from)}"]`);
    (link || document.querySelector('h1')).focus({ preventScroll: true });
  }
  // A life opened with a click starts at the top.
  if (from !== null || history.scrollRestoration === 'manual') scrollTo(0, from !== null && isLife ? 0 : places[address] ?? 0);
  field = places[`${address} field`] ?? 0;
  const before = places[`${address} width`];
  if (!before || before === width) {
    if (!roomy.matches) showField();
  } else {
    // The device was turned in between, and the place is another one now: the character you came from, or the field.
    showFieldAnew();
    if (link?.matches('.adult')) link.scrollIntoView({ block: 'center', inline: 'nearest' });
  }
  shown = address;
}
addEventListener('hashchange', follow);
follow();

// A button of the bar leads to its part, and the keyboard goes on from there. A button to a chart opens it from the start.
document.addEventListener('click', ({ target }) => {
  const chart = target.closest?.('.to-chart, .tab')?.getAttribute('href').slice(1);
  if (chart) {
    delete places[chart];
    delete places[`${chart} field`];
    delete places[`${chart} width`];
  }
  const jump = target.closest?.('[data-jump]');
  if (!jump) return;
  const part = document.getElementById(jump.dataset.jump);
  part.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  part.querySelector('h2').focus({ preventScroll: true });
});
