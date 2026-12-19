// Draws the page for the address behind the #: nothing, a version, or a version and a character.
const GAP = 'not on the wiki';
const WIKI = 'https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise';

const safe = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const orGap = (text) => (text ? safe(text) : GAP);
const list = (lines) => (lines.length ? `<ul>${lines.map((l) => `<li>${safe(l)}</li>`).join('')}</ul>` : `<p>${GAP}</p>`);

function face({ name, picture }) {
  return picture
    ? `<img class="face" src="images/${encodeURIComponent(picture)}" data-name="${safe(name)}" alt="" loading="lazy">`
    : standIn(name);
}

// Drawn where a picture is missing, always in the same colour for the same name.
function standIn(name) {
  const hue = [...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 360, 7);
  const colour = `hsl(${hue} 65% 70%)`;
  return `<svg class="face" viewBox="0 0 60 56" aria-hidden="true"><path d="M12 22 14 4 26 14ZM48 22 46 4 34 14Z" fill="${colour}"/><ellipse cx="30" cy="32" rx="24" ry="21" fill="${colour}"/><circle cx="22" cy="30" r="3"/><circle cx="38" cy="30" r="3"/><path d="M26 39q4 4 8 0" stroke="#000" stroke-width="2" fill="none"/></svg>`;
}

function shortNeeds({ hunger, happiness, sickness }) {
  const minutes = (text) => (text ? text.replace(/^.*every (\d+) minutes$/, '$1 min') : GAP);
  const chance = sickness ? sickness.replace(/^(\d+%).*$/, '$1') : GAP;
  return `<p class="needs"><span>Hunger ${safe(minutes(hunger))}</span> <span>Happiness ${safe(minutes(happiness))}</span> <span>Sickness ${safe(chance)}</span></p>`;
}

function card(adult, address) {
  const role = adult.role ? ` <span class="tag">${safe(adult.role)}</span>` : '';
  const inside = `${face(adult)}<div><b>${safe(adult.name)}</b>${role}${shortNeeds(adult.needs)}${adult.get.length ? adult.get.map((g) => `<p>${safe(g)}</p>`).join('') : `<p>${GAP}</p>`}</div>`;
  return address ? `<a class="card" href="#${address}">${inside}</a>` : `<div class="card">${inside}</div>`;
}

function startPage() {
  return `<h1 tabindex="-1">Which Tamagotchi Paradise do you have?</h1>
    <nav class="versions">${TAMA.versions.map((v) => `<a class="version" data-version="${v.id}" href="#${v.id}"><b>${safe(v.name)}</b></a>`).join('')}</nav>`;
}

const adultsOf = (v) => [...v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)), v.special.adult];

function versionPage(v) {
  const cards = (adults) => `<div class="cards">${adults.map((a) => card(a, `${v.id}/${a.id}`)).join('')}</div>`;
  const fields = v.fields.map((f, i) => {
    const kind = f.name.endsWith('Planet') ? 'planet' : 'field';
    const when = i === 0 ? `<span class="tag">start ${kind}</span>` : `<span class="tag later">unlocks as ${safe(v.unlocks)}</span>`;
    const special = i === 0 ? `<h3>Special character, only on ${safe(v.name)}</h3>${cards([v.special.adult])}` : '';
    return `<section><h2>${safe(f.name)} ${when}</h2>${f.groups.map((g) => `<h3>From ${safe(g.young.name)}</h3>${cards(g.adults)}`).join('')}${special}</section>`;
  });
  const apart = v.cannotBreed
    ? `<section><h2>Cannot breed</h2><p>You can raise this one, but it cannot breed with other adults.</p><div class="cards">${card(v.cannotBreed)}</div></section>`
    : '';
  return `<header class="top"><h1 tabindex="-1">${safe(v.name)}</h1><a class="button" href="#">Change version</a></header>
    <p class="count">${adultsOf(v).length} characters you can breed</p>
    ${fields.join('')}
    <p class="hint">A predator and a prey cannot breed with each other on one device.</p>
    ${apart}`;
}

function form(step, foodPoints) {
  let foods = '';
  if (step.foods) {
    const also = step.foods.also ? ` (the wiki also says ${safe(step.foods.also)})` : '';
    foods = `<p class="foods">Foods that count as ${safe(step.foods.type)}${also}: ${safe(step.foods.list.join(', '))}.${foodPoints ? ' 5 food points add one icon.' : ''}</p>`;
  } else if (step.noDiet) {
    foods = '<p class="foods">Feed only meals with no points, such as Pellets, or equal amounts of different types.</p>';
  }
  const role = step.role ? ` <span class="tag">${safe(step.role)}</span>` : '';
  return `<div class="form"><div class="who">${face(step)}<h2>${safe(step.name)}${role}</h2></div>
    <h3>Lasts</h3><p>${orGap(step.lasts)}</p>
    <h3>Needs</h3><ul><li>Hunger: ${orGap(step.needs.hunger)}</li><li>Happiness: ${orGap(step.needs.happiness)}</li><li>Sickness: ${orGap(step.needs.sickness)}</li></ul>
    <h3>How to get it</h3>${list(step.get)}${foods}
    ${step.note?.length ? `<h3>Note</h3>${list(step.note)}` : ''}</div>`;
}

function lifePage(v, id) {
  const back = `<a class="button" href="#${v.id}">Back to ${safe(v.name)}</a>`;
  const special = v.special.adult.id === id;
  const places = v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults.map((adult) => ({ adult, youngs: [g.young], kid: f.kid }))));
  const life = special ? v.special : places.find((p) => p.adult.id === id);
  if (!life) return `<header class="top"><h1 tabindex="-1">This character is not on ${safe(v.name)}.</h1>${back}</header>`;
  const step = (n, stage, inside) => `<section class="step"><p class="stage">${n}. ${stage}</p>${inside}</section>`;
  return `<header class="top"><h1 tabindex="-1">The life of ${safe(life.adult.name)}</h1>${back}</header>
    <div class="steps">
      ${step(1, 'Baby', form(v.baby))}
      ${step(2, 'Kid', form(life.kid))}
      ${step(3, 'Young', (special ? '<p>It can come from any of these young forms.</p>' : '') + life.youngs.map((y) => form(y, v.foodPoints)).join(''))}
      ${step(4, 'Adult', form(life.adult))}
    </div>`;
}

function show(address) {
  const [versionId, characterId] = address.split('/');
  const v = TAMA.versions.find((x) => x.id === versionId);
  document.body.dataset.version = v ? v.id : '';
  let page = startPage();
  if (v) page = characterId ? lifePage(v, characterId) : versionPage(v);
  document.getElementById('page').innerHTML = page;
}

const readOn = new Date(`${TAMA.readOn}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
document.getElementById('bottom').innerHTML = `<p>Facts from the <a href="${WIKI}/Character_list">character list</a> and the <a href="${WIKI}">Tamagotchi Paradise article</a> on the Tamagotchi Wiki, read on ${readOn}, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA</a>. Tamagotchi, its characters and their pictures belong to Bandai. This is a fan page. Version ${safe(TAMA.version)}</p>`;

// A picture file that is not there gets the drawing too.
document.addEventListener('error', ({ target }) => {
  if (target.matches?.('img.face')) target.outerHTML = standIn(target.dataset.name);
}, true);

// The version page keeps its place, so that Back leads to the card you came from, with the keyboard too.
// The tab remembers the places while it is open. Without storage the browser does what it can by itself.
let places = {};
try {
  places = JSON.parse(sessionStorage.places ?? '{}');
  history.scrollRestoration = 'manual';
} catch { /* no storage */ }
function keepPlace() {
  places[shown] = scrollY;
  try { sessionStorage.places = JSON.stringify(places); } catch { /* no storage */ }
}
addEventListener('pagehide', keepPlace);
document.addEventListener('visibilitychange', keepPlace);
let shown = null;
function follow() {
  const address = location.hash.slice(1);
  const from = shown;
  if (from !== null) places[from] = scrollY;
  show(address);
  if (from !== null) {
    const card = from.startsWith(`${address}/`) && document.querySelector(`a.card[href="#${CSS.escape(from)}"]`);
    (card || document.querySelector('h1')).focus({ preventScroll: true });
  }
  // A life opened with a click starts at the top.
  if (from !== null || history.scrollRestoration === 'manual') scrollTo(0, from !== null && address.includes('/') ? 0 : places[address] ?? 0);
  shown = address;
}
addEventListener('hashchange', follow);
follow();
