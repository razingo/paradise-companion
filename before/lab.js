// The page of My Lab Tamagotchi, and what its 22 new characters add to other pages. My Lab is a device but no version of the
// game: nothing is raised on it. The list of Tama Search comes from the wiki, the steps from Bandai's manual. The planets
// and young forms of the 22 stand in source/my-lab.json.
const LAB = TAMA.myLab;
// The new characters that grow up on a version, or only on one of its planets.
const guestsOf = (v, f) => LAB.newcomers.filter((n) => n.on === v.id && (!f || n.planet === f.name));
const guestTile = (n, base) => `<a class="tile guest" href="#${base}/${n.id}" ${holds(n, [n.on])} data-kind="">${marked(n)}<b>${safe(n.name)}</b></a>`;

// Where My Lab has them on the same planet, nothing speaks against it.
const sureOf = (n) => n.place === n.planet;

// At the end of a planet, below its own characters.
function guestPart(v, f, base, h) {
  const guests = guestsOf(v, f);
  if (!guests.length) return '';
  return `<section class="part guests"><${h}>With My Lab Tamagotchi</${h}>${howManyHere(guests, [v.id])}
    <p class="notice">These come from <a href="#my-lab">My Lab Tamagotchi</a>. Choose one of them there three times in the Docking Simulator, and try to raise it here with Special Food${base === v.id ? '' : `, only on ${safe(v.name)}`}.${guests.every(sureOf) ? '' : ' The planet is not certain yet.'}</p>
    <div class="tiles">${guests.map((n) => guestTile(n, base)).join('')}</div></section>`;
}

// What each version can do with My Lab. The first two work with all of them.
const LAB_WAYS = [
  { id: 'item', name: 'Send an item', short: 'Items', all: true,
    about: 'Toys and decorations that you made on My Lab go to the shop of your Paradise.',
    steps: ['Make a toy or a decoration in the Craft Room of My Lab first.', 'On My Lab choose <b>SEND ITEM</b>, then the item, then YES.', 'On your Paradise choose <b>DOWNLOAD</b>, and once more if it asks.', 'Join the two and press B on My Lab.', 'The item is now in the shop of your Paradise, where you buy it with Gotchi Points.'],
    mind: 'A new item takes the place of an old one of the same type, even one that already stands on a field or planet.' },
  { id: 'playdate', name: 'Go on a playdate', short: 'Playdate', all: true,
    about: 'Your Tama meets one from the Garden of My Lab, and the two may breed.',
    steps: ['On My Lab choose <b>PLAYDATE</b> and a Tama from the Garden.', 'On your Paradise choose <b>PLAYDATE</b>.', 'Join the two and press B on one of them.', 'Play the memory game on My Lab: press A, B and C in the order in which they light up.', 'If your Paradise asks BREED YOUR TAMA?, choose YES twice, and a new egg comes.'],
    mind: 'Some Tamas cannot breed, and neither can one that has not grown enough. What happens to your present Tama when the new egg comes is not known yet.' },
  { id: 'food', name: 'Raise a mixed Tama with Special Food', short: 'Special Food', warn: true,
    about: 'On My Lab you mix three Tamas into a new one, or choose the same one three times for a plain one. Then you can try to raise it on Neon Planets.',
    mind: 'This ends your time with the Tama you have. It moves to the field of your Paradise or to the Garden of My Lab, and you start again with an egg.',
    steps: ['In the Laboratory of My Lab open the <b>DOCKING SIMULATOR</b>, choose three Tamas from your Lab Log and save the result.', 'Wait until your Tama on Neon Planets is an adult.', 'On My Lab choose <b>SEND FOOD</b>, then the saved result. At the question that follows, YES seems to send your present Tama to the Garden, and NO to keep it on its field.', 'On Neon Planets choose <b>SPECIAL FOOD</b>, then <b>GET FOOD</b>. It shows the planet for the new Tama. Choose YES, and then where your present Tama goes, best the same as on My Lab. If you choose the Garden and six live there, one of them has to go.', 'Join the two and press B on Neon Planets. You get a new egg.', 'Raise it on that planet. <b>SPECIAL FOOD</b>, then <b>RAISING</b> shows it again. Switch planets while it is a baby or a kid, as later it cannot move any more.', 'Give it the Special Food as a kid, and again as a young form. You find it under <b>MEAL</b> or <b>FEED</b>, then <b>FOOD</b>.'],
    after: 'It may then grow into the Tama you made on My Lab, but that is not certain. How often it has to eat the food is not known yet. You start on Cosmic Planet. New Tamagotchi Planet opens at Galaxy Level 4 and Tamagotchi Planet at level 6.' },
  { id: 'invite', name: 'Move your Tama to My Lab', short: 'Lab Invite', warn: true,
    about: 'Your adult moves from Neon Planets to the Garden of My Lab.',
    mind: 'It cannot come back, and you start again with an egg.',
    steps: ['Wait until your Tama on Neon Planets is an adult.', 'On My Lab choose <b>LAB INVITE</b>. When six live in the Garden, choose the one that has to go.', 'On Neon Planets choose <b>RELEASE</b> or <b>RELEASE INTO LAB</b>, then YES.', 'Join the two and press B on Neon Planets.'] },
];
const LAB_HOME = 'neon-planets';
function labTable() {
  const yes = `<span role="img" aria-label="yes">${sign(TICK)}</span>`;
  const rows = TAMA.versions.map((v) => `<tr data-version="${v.id}"><th scope="row"><i class="dot"></i>${safe(v.name)}</th>${LAB_WAYS.map((w) => `<td>${w.all || v.id === LAB_HOME ? yes : '<span class="no">no</span>'}</td>`).join('')}</tr>`).join('');
  return `<div class="box can"><table><thead><tr><td></td>${LAB_WAYS.map((w) => `<th scope="col">${w.short}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
const labSteps = (steps) => `<ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
function labWay({ name, all, about, mind, warn, steps, after }) {
  const note = mind ? `<p class="${warn ? 'warning' : ''}">${warn ? '<b>Mind this first.</b> ' : ''}${mind}</p>` : '';
  return `<details class="box fold"><summary><span><b>${name}</b><small>${all ? 'All seven versions' : `Only ${safe(nameOf(LAB_HOME))}`}. ${about}</small></span></summary>${warn ? note : ''}${labSteps(steps)}${warn ? '' : note}${after ? `<p>${after}</p>` : ''}</details>`;
}

// Who can come in Tama Search, one place at a time.
function searchPart() {
  const button = (p) => `<button class="button" type="button" data-place="${placeId(p.name)}">${icon(lands.find((l) => l.f.name === p.name).f.icon)}<span>${safe(shortPlace(p.name))}</span></button>`;
  const tileOf = (place, id, tag = '') => {
    const guest = LAB.newcomers.find((n) => n.id === id);
    if (guest) return guestTile(guest, guest.on).replace('</b></a>', '</b><span class="tag">new</span></a>');
    const { v, f } = lands.find((l) => l.f.name === place);
    const a = adultsIn(v, f).find((x) => x.id === id);
    return `<a class="tile" href="#field/${placeId(place)}/${id}" ${holds(a, CHARACTERS.get(id).on)}>${marked(a, mark(a.role))}<b>${safe(a.name)}</b>${tag}</a>`;
  };
  const list = (p) => `<div class="search" id="search-${placeId(p.name)}"><div class="band">${scene(p.name)}<h3>${safe(p.name)}</h3></div>
    ${p.foods.map((f) => `<section class="part"><h4 class="lure">${meal(f)}${safe(f.name)}</h4><div class="tiles">${f.who.map((id) => tileOf(p.name, id)).join('')}</div></section>`).join('')}
    ${p.rare ? `<section class="part"><h4 class="lure">In a rare event</h4><div class="tiles">${tileOf(p.name, p.rare)}</div></section>` : '<p class="hint">No rare character is known here.</p>'}</div>`;
  return `<div class="places" role="group" aria-label="Place">${LAB.places.map(button).join('')}</div>${LAB.places.map(list).join('')}${lateOne()}`;
}
// The one that comes at every place when the ride ends early. It cannot breed, so it has no life here and no marks.
function lateOne() {
  const { cannotBreed: a } = TAMA.versions.find((v) => v.cannotBreed?.id === LAB.late);
  return `<section class="part"><h4 class="lure">At any place, when the ride ends early</h4><div class="tiles"><div class="tile"><span class="pic">${face(a)}</span><b>${safe(a.name)}</b></div></div></section>`;
}
function showPlace() {
  const all = [...document.querySelectorAll('.search')];
  if (!all.length) return;
  const now = all.find((s) => s.id === `search-${places['my-lab place']}`) ?? all[0];
  for (const s of all) s.hidden = s !== now;
  document.querySelectorAll('[data-place]').forEach((b) => { if (b.matches('button')) b.setAttribute('aria-pressed', `search-${b.dataset.place}` === now.id); });
}
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('button[data-place]');
  if (!button) return;
  places['my-lab place'] = button.dataset.place;
  popUp('sifted');
  showPlace();
});

// What decides who comes and how many. What else My Lab can do has no part in that and is not told.
const LAB_FACTS = [
  ['Egg Hunt brings the food', 'Food comes from four games: Fluffy Catch, Egg Tree, Egg Well and Build a Bridge. The game and your result in it decide which food you get. Each game can bring food for every place, but each brings some foods more often. If a food is missing, try another game.'],
  ['Three foods for each search', 'You choose a place and three foods. Each food can bring the characters in its row. Three of the same raise the chance for each of them. Nobody comes twice in one search.'],
  ['The ride with Dododotchi', 'The better it goes, the more Tamas you can meet. A Dododo Ticket from the shop skips the ride and counts as a great one. You pay for it with the Gotchi Points of the part-time jobs. If the ride ends early, Bbmarutchi can come.'],
  ['Rare characters', 'Sometimes a message at the start says that a rare character was seen. Then you meet it at the end of the ride. When you visit a place often, a harder ride can come. A great result there seems to make it easier to meet rare Tamas, though which ones is not known yet.'],
  ['The Lab Log', 'It keeps everybody you have met, with the food that brought them. Only Bbmarutchi is not in it. You choose from the Lab Log when you mix Tamas.'],
  ['The Garden', 'When you have met somebody twice, you can invite them. Six can live there, and only they can go on a playdate and breed with your Tama.'],
  ['The Docking Simulator', 'It mixes three Tamas from your Lab Log into a new one that has something of each. Choose the same one three times for a plain one. You can keep 12 results, and each one can become Special Food for Neon Planets.'],
];

function labPage() {
  const jump = (to, words) => `<button class="button" type="button" data-jump="lab-${to}">${words}</button>`;
  const planets = [...new Set(LAB.newcomers.map((n) => n.planet))].sort((a, b) => lands.findIndex((l) => l.f.name === a) - lands.findIndex((l) => l.f.name === b));
  const part = (id, words, inside) => `<section class="lab-part" id="lab-${id}"><h2 tabindex="-1">${words}</h2>${inside}</section>`;
  return `${bar(safe(LAB.name), '', `<div class="jumps">${jump('search', 'Tama Search')}${jump('new', 'New ones')}${jump('facts', 'Tips')}${jump('connect', 'Connect')}</div>`)}
    <div class="field"><div class="view">${scene(LAB.name)}</div>${stars}</div>
    <p class="notice">My knowledge about My Lab Tamagotchi might be lacking, so if you have anything to add or an idea for a change, feel free to <a href="mailto:contact@mk-compute.com">contact me</a>.</p>
    ${hint()}
    ${part('search', 'Who can come in Tama Search', `<p>Choose a place, then look at the foods. ${LAB.places.length} places, 4 foods each.</p>${searchPart()}`)}
    ${part('new', `${LAB.newcomers.length} new characters`, `<p>You can meet all of them on My Lab. From its Garden they can go on a playdate with every version, and may breed with your Tama. You can also choose one of them three times in the Docking Simulator, and try to raise it on ${safe(nameOf(LAB_HOME))} with Special Food. Tap one to see how.</p>${howMany(LAB.newcomers, [LAB_HOME])}
      ${planets.map((p) => `<section class="part"><h3>Raise on ${safe(p)}</h3><div class="tiles">${LAB.newcomers.filter((n) => n.planet === p).map((n) => guestTile(n, n.on)).join('')}</div></section>`).join('')}
      <p class="hint">For the ones on ${listOf([...new Set(LAB.newcomers.filter((n) => !sureOf(n)).map((n) => n.planet))].map((name) => ({ name })))} the planet is not certain yet. Your device shows the planet before you take the food. If it is another one, follow your device.</p>`)}
    ${part('facts', 'What decides who you get', `<div class="cards">${LAB_FACTS.map(([head, words]) => `<div class="card"><div><b>${head}</b><p>${words}</p></div></div>`).join('')}</div>`)}
    ${part('connect', 'Connect it with your Paradise', `${labTable()}
      <div class="box"><h3>Before each connection</h3>${labSteps(['If the star-shaped cover is on the dial of your Paradise, take it off.', 'On My Lab choose the computer in the room, then <b>CONNECTION</b>.', 'On your Paradise turn the dial to Tama Space, press A and choose <b>CONNECTION</b>.', 'Now follow one of the parts below. To join the two, hold their connection ports at the top together. Keep them joined until My Lab shows that it is done.'])}</div>
      ${LAB_WAYS.map(labWay).join('')}`)}
    <p class="hint sources">Sources: <a href="https://tamagotchi-official.com/manual/toy/paradise/paradise_web_manual_mylab_IS_EN.pdf" target="_blank" rel="noopener">Bandai's manual</a>, its <a href="https://tamagotchi-official.com/manual/toy/paradise/" target="_blank" rel="noopener">manuals of the Paradise</a> and <a href="https://tamagotchi-official.com/jp/news/01_1857/" target="_blank" rel="noopener">lab report</a>, the <a href="https://tamagotchi.fandom.com/wiki/My_Lab_Tamagotchi/Character_list" target="_blank" rel="noopener">list of characters</a> and the <a href="https://tamagotchi.fandom.com/wiki/Tamagotchi_Paradise/Unlocks_and_Missions" target="_blank" rel="noopener">list of unlocks</a> on the Tamagotchi Wiki, read on ${dayOf(LAB.readOn)}.</p>`;
}

// The life of a new character: the four stages of its planet, with the Special Food where it is given, and gaps where nobody knows.
function guestLife(v, n) {
  const f = v.fields.find((x) => x.name === n.planet);
  const young = f.groups.map((g) => g.young).find((y) => y.id === n.young);
  const food = (words) => `<p class="notice">${words}</p>`;
  return [
    form(v.baby),
    `${food('<b>Give it the Special Food.</b>')}${form(f.kid)}`,
    `${food('<b>Give it the Special Food again.</b>')}${form({ ...young, foods: null, get: [`Raise a ${f.kid.name} on ${f.name}`, 'Feed it the Special Food as a kid'], note: [] })}<p class="gap">This young form is not certain yet. The Special Food may work with another one too.</p>`,
    `${title({ ...n, role: null })}<h4>Needs</h4><p>Not known yet</p><h4>How to get it</h4><p>Give the Special Food as a kid and as a young on ${safe(n.planet)}. It may then grow into ${safe(n.name)}, but that is not certain. If you mixed it with other Tamas, it has something of each and looks different.</p><p class="gap">Prey or predator: not known yet</p>`,
  ];
}
const guestFood = (n) => `<section class="box"><h3>How to get its Special Food</h3>${labSteps([
  `Meet ${safe(n.name)} on My Lab. In Tama Search it can come to ${safe(n.food)} ${n.place.endsWith('Planet') ? 'on' : 'in the'} ${safe(n.place)}.`,
  `In the Docking Simulator choose ${safe(n.name)} three times. That gives you a plain one. With other Tamas you get a mix that has something of each. Save the result.`,
  `Send the result as Special Food to ${safe(nameOf(n.on))} while your Tama there is an adult. That Tama leaves then, and a new egg comes.`,
])}<p><a href="#my-lab">All steps on the page of My Lab Tamagotchi</a></p></section>`;
