// The page Simulation: cells on the Tama Cell screen, and who grows out of them. The rules stand in grow.js, the drawing of bred
// ones in breed.js. Nothing of this page is saved.
const SIM = (() => {
  const CELLS = Object.keys(TAMA.icons);
  const WORDS = { hunger: 'Rice ball', happiness: 'Sun', mistake: 'Care mistake' };
  const CARE = ['hunger', 'happiness', 'mistake'];
  // Where the cells float, in dots of the toy's screen of 128, read off the pictures of Bandai's manuals: four fields and four foods
  // around the middle, everything else further out. The toy shows 18 at most, so the last eight places are our own.
  const SEATS = {
    field: [[38, 41], [80, 30], [95, 69], [38, 84]], food: [[57, 29], [88, 43], [66, 94], [31, 61]],
    care: [[20, 80], [52, 114], [103, 97], [109, 35], [95, 12], [40, 16], [15, 36], [13, 97], [85, 114], [113, 78], [32, 107], [109, 55], [85, 91], [21, 18], [70, 16], [111, 18], [49, 97], [16, 53]],
  };
  const seatsOf = (kind) => (CARE.includes(kind) ? 'care' : kind);
  let v = null;
  let cells = [];
  let way = 'egg';
  let turns = { late: false, met: false, guest: '' };
  let parents = null;
  // The device whose two parents were taken by chance, until somebody chooses one.
  let byChance = null;
  let shown = 'all';
  let chosen = -1;

  const everyone = new Map(TAMA.versions.flatMap((x) => [...adultsOf(x), ...guestsOf(x)]).map((a) => [a.id, a]));
  // All cells are in one picture. Where it does not come, drawings stand in.
  let sheet = null;
  let plainCells = Boolean(TAMA.drawn);
  function lookForCells() {
    if (TAMA.drawn || sheet) return;
    sheet = new Image();
    sheet.onload = () => { if (plainCells) { plainCells = false; show(); } };
    sheet.onerror = () => { sheet = null; plainCells = true; show(); };
    sheet.src = 'images/cells.webp';
  }
  // A button that can do nothing now keeps the keyboard, so that one press too many does not land on another button.
  const OFF = ' aria-disabled="true"';
  const cellPicture = (what) => (plainCells ? icon(what) : `<i class="cell-sprite" data-cell="${CELLS.indexOf(what)}"></i>`);
  const nameOfCell = ({ kind, what }) => (kind === 'field' ? shortPlace(what) : WORDS[kind] ?? what);
  const iconOf = ({ kind, what }) => (kind === 'field' ? v.fields.find((f) => f.name === what).icon : kind === 'food' ? what : kind);
  const now = () => GROW.of(v, cells, { ...turns, guest: LAB.newcomers.find((n) => n.id === turns.guest) });
  const lookOf = (one) => ({ body: one, eyes: one, colour: BREED.colourOf(one) });

  // Until somebody has put something in, it goes with the first device they have ticked.
  let begun = false;
  const mine = () => TAMA.versions.find((x) => hasDevice(x.id)) ?? TAMA.versions[0];
  function page() {
    if (!begun) v = mine();
    lookForCells();
    BREED.load().then(show);
    return `${bar('Simulation')}<div class="sim" id="sim">
      <p class="hint">Put in cells and see who the Tama becomes. Tap one on the screen to take it out.</p>
      <section id="sim-device"></section><section id="sim-way"></section><section id="sim-parents"></section>
      <div class="sim-both"><section class="sim-dish"><div class="dish" id="dish"></div><p class="hint" id="dish-count"></p></section>
      <section id="sim-cells"></section></div>
      <section id="sim-kinds"></section><section id="sim-stages"></section><p class="sim-says" id="sim-says" role="status"></p></div>`;
  }
  const press = (what, value, inside, on, more = '') => `<button class="button" type="button" data-sim="${what}" data-value="${safe(value)}"${on === null ? '' : ` aria-pressed="${on}"`}${more}>${inside}</button>`;
  function deviceNow() {
    return `<label class="sim-pick"><span>Device</span><select data-sim="device">${TAMA.versions.map((x) => `<option value="${x.id}"${x === v ? ' selected' : ''}>${safe(x.name)}</option>`).join('')}</select></label>`;
  }
  const wayNow = () => `<div class="sim-two">${press('way', 'egg', 'New egg', way === 'egg')}${press('way', 'breed', 'Breeding', way === 'breed')}</div>`;
  const pic = (cls, i) => `<canvas class="${cls}" data-draw="${i}"></canvas>`;
  const plain = (p) => p.eyes.id === p.body.id && p.colour === BREED.colourOf(p.body);
  const meet = (x, mine, partner) => plain(partner) && x.fields.some((f) => adultsIn(x, f).some((c) => c.id === partner.body.id) && [...adultsIn(x, f), ...guestsOf(x, f)].some((c) => c.id === mine.body.id));
  function parentsNow() {
    if (way !== 'breed') return '';
    if (!parents) return `<p class="notice">${BREED.failed() ? 'The drawings for breeding could not be loaded. Check your internet or update your browser, then open this page again.' : 'The drawings are loading.'}</p>`;
    const [a, b] = parents;
    const one = (p, i) => `<div class="parent"><h3>Parent ${i + 1}</h3>${BREED.knows(p.body) ? pic('bred', `p${i}`) : face(p.body)}
      ${press('body', i, `<small>Tama</small>${safe(p.body.name)}`, null)}${press('eyes', i, `<small>Eyes</small>${safe(p.eyes.name)}`, null)}${press('colour', i, `<small>Colour</small>${p.colour}`, null)}</div>`;
    // On one device the partner comes from the field where the other one lives, and looks as it always does.
    const both = (x) => meet(x, a, b) || meet(x, b, a);
    const elsewhere = TAMA.versions.filter(both).map((x) => x.name);
    const roles = [a.body.role, b.body.role];
    const line = roles.includes('Prey') && roles.includes('Predator') ? `${TOGETHER} They need two.`
      : both(v) ? '' : elsewhere.length ? `On ${v.name} these two need two devices. On ${elsewhere.join(', ').replace(/, ([^,]*)$/, ' and $1')} one is enough.` : `These two need two devices. On one device the partners come from the same ${v.id === LAB_HOME ? 'planet' : 'field'} and have their own look.`;
    return `${TAMA.drawn ? '<p class="notice">The pictures are switched off, so the children are described in words.</p>' : ''}<div class="parents">${parents.map(one).join('')}</div>${line && `<p class="notice">${line}</p>`}<p class="hint">A child takes the eyes of one parent and the colour of one parent. Who it becomes depends on the cells below.</p>`;
  }
  function dishNow() {
    const middle = TAMA.drawn || BREED.failed() ? drawnCell() : '<img src="images/nucleus.webp" alt=""><canvas id="dish-eyes"></canvas><img class="beak" src="images/nucleus-beak.webp" alt="">';
    const around = TAMA.drawn ? '' : `<img class="dish-back" src="images/dish.webp" alt=""><span class="drift">${'<i></i>'.repeat(4)}</span>`;
    return `${around}<div class="nucleus">${middle}</div>${cells.map((c, i) => `<button class="floats" type="button" data-sim="out" data-value="${i}" aria-label="Take out ${safe(nameOfCell(c))}">${cellPicture(iconOf(c))}</button>`).join('')}`;
  }
  function cellsNow(is) {
    const most = (c) => GROW.count(cells, c.kind) >= GROW.MOST[c.kind];
    const button = (c) => {
      const full = c.kind === 'field' ? is.field?.name === c.what : CARE.includes(c.kind) && most(c);
      return `<button class="cell-button" type="button" data-sim="in" data-value="${c.kind}/${safe(c.what)}"${full ? OFF : ''}>${cellPicture(iconOf(c))}<span>${safe(nameOfCell(c))}</span><i class="many">${GROW.count(cells, c.kind, c.kind === 'field' || c.kind === 'food' ? c.what : undefined) || ''}</i></button>`;
    };
    const row = (head, list) => `<div class="cell-row"><h3>${head}</h3><div>${list.map(button).join('')}</div></div>`;
    const planet = v.id === LAB_HOME;
    const rows = [row(planet ? 'Planets' : 'Fields', v.fields.map((f) => ({ kind: 'field', what: f.name })))];
    if (is.kid) {
      rows.push(row('Food', GROW.foodsOf(is.field).map((what) => ({ kind: 'food', what }))));
      rows.push(row('Care', CARE.map((what) => ({ kind: what, what }))));
    }
    const tick = (what, on, words) => `<button class="sim-turn" type="button" data-sim="${what}" aria-pressed="${on}"><i>${CHECK}</i><span>${words}</span></button>`;
    const last = [];
    if (!is.kid) last.push(tick('late', turns.late, 'Four hours are over'));
    const sent = is.kid && planet && way === 'egg' ? guestsOf(v, is.field) : [];
    if (sent.length) last.push(`<label class="sim-pick"><span>Special Food</span><select data-sim="guest"><option value="">None</option>${sent.map((n) => `<option value="${n.id}"${n.id === turns.guest ? ' selected' : ''}>${safe(n.name)}</option>`).join('')}</select></label>`);
    if (is.kid && is.can && !turns.guest) last.push(tick('met', turns.met, 'Met two other versions'));
    rows.push(`<div class="sim-last">${last.join('')}${press('clear', '', 'Clear cells', null, cells.length || turns.late || turns.met || turns.guest ? '' : OFF)}</div>`);
    return rows.join('');
  }
  const STAGES = ['Baby', 'Kid', 'Young', 'Adult'];
  const kindsNow = () => (way === 'breed' && parents ? BREED.kinds(parents) : [null]);
  function stagesNow(is) {
    const four = is.end ? [v.baby, is.end] : [v.baby, is.kid, is.young, is.adult];
    const kinds = kindsNow();
    if (shown !== 'all' && Number(shown) >= kinds.length) shown = 'all';
    const box = (one, i, k) => `<div class="stage-box${one ? '' : ' unknown'}">${one ? (kinds[k] && BREED.knows(one) ? pic('face', `${k}-${i}`) : face(one)) : '<span class="ask-mark" aria-hidden="true">?</span>'}<b>${one ? safe(one.name) : '<span class="unsaid">not known yet</span>'}</b><small>${STAGES[one === is.end && one ? 3 : i]}${is.unsure && (i === four.length - 1 || (is.adult?.planet && i === 2)) ? '<br>not certain' : ''}</small></div>`;
    const head = (kind, k) => `<h3>${kinds.length > 1 ? `${k + 1}. ` : ''}Eyes of ${safe(kind.eyes.name)}, ${kind.colour}</h3>`;
    const row = (k) => `<div class="stage-row">${four.map((one, i) => box(one, i, k)).join('')}</div>`;
    const buttons = kinds[0] && kinds.length > 1 ? `<p>The child is one of these ${kinds.length}.</p><div class="kinds" role="group" aria-label="Kinds">${press('kind', 'all', 'All', shown === 'all')}${kinds.map((_, k) => press('kind', k, `${BREED.knows(v.baby) ? pic('small', `${k}-0`) : ''}${k + 1}`, shown === String(k))).join('')}</div>` : '';
    if (shown === 'all' && kinds.length > 1) return [buttons, kinds.map((kind, k) => head(kind, k) + row(k)).join('')];
    const k = shown === 'all' ? 0 : Number(shown);
    return [buttons + (kinds[k] ? head(kinds[k], k) : ''), row(k)];
  }
  // Why this one comes out, in one line.
  const PLACES_OF = ['first', 'second', 'third', 'fourth'];
  function saysNow(is) {
    const kindOf = v.id === LAB_HOME ? 'planet' : 'field';
    if (is.end) return `Four hours are over without four cells of one ${kindOf}, so Bbmarutchi comes. It cannot breed.`;
    if (!is.kid) return `Put in four cells of one ${kindOf} for the kid.`;
    if (is.adult.planet) return 'Special Food decides here. One source says that other food and care mistakes do not count.';
    const food = is.young.foods ? `${GROW.count(cells, 'food') === 1 ? 'The food cell is' : 'Most food cells are'} ${is.young.foods.type}` : GROW.count(cells, 'food') ? 'The food cells are even' : 'There are no food cells';
    const young = `${food}, so ${is.young.name} comes.`;
    if (is.special) return `${young} It has met two other versions, so the special adult comes.`;
    const n = GROW.count(cells, 'mistake');
    const care = n > 5 ? 'Six care mistakes or more' : n > 1 ? 'Two to five care mistakes' : n ? 'One care mistake'
      : is.place ? 'No care mistake, but fewer than five rice balls or five suns' : 'No care mistake, five rice balls and five suns';
    return `${young} ${care}: the ${PLACES_OF[is.place]} of its four adults.`;
  }
  function show() {
    const root = document.getElementById('sim');
    if (!root) {
      document.documentElement.classList.remove('row-stays');
      return;
    }
    if (!begun) v = mine();
    // Two parents by chance, as soon as they can be drawn or described.
    if ((BREED.ready() || TAMA.drawn) && (parents ? byChance && byChance !== v : true)) {
      parents = anyOf(adultsOf(v).filter(BREED.colourOf), 2).map(lookOf);
      byChance = v;
    }
    const is = now();
    const used = root.contains(document.activeElement) ? document.activeElement : null;
    const same = used && `[data-sim="${used.dataset.sim}"]${used.dataset.value === undefined ? '' : `[data-value="${CSS.escape(used.dataset.value)}"]`}`;
    const put = (id, inside) => { const e = document.getElementById(id); if (e.dataset.was !== inside) { e.innerHTML = inside; e.dataset.was = inside; } };
    put('sim-device', deviceNow()); put('sim-way', wayNow()); put('sim-parents', parentsNow()); put('dish', dishNow());
    put('sim-cells', cellsNow(is)); const [above, rows] = stagesNow(is);
    put('sim-kinds', above); put('sim-stages', rows);
    // One row of Tamas stays at the lower edge of a phone, see style.css.
    document.documentElement.classList.toggle('row-stays', root.querySelectorAll('.stage-row').length === 1);
    const n = (kind) => `${GROW.count(cells, kind)} of ${GROW.MOST[kind]}`;
    document.getElementById('dish-count').textContent = `${v.id === LAB_HOME ? 'Planets' : 'Fields'} ${n('field')}, food ${n('food')}, rice balls ${n('hunger')}, suns ${n('happiness')}, care mistakes ${n('mistake')}`;
    document.getElementById('sim-says').textContent = saysNow(is);
    root.querySelectorAll('[data-cell]').forEach((e) => { e.style.backgroundPosition = `${(e.dataset.cell / (CELLS.length - 1)) * 100}% 0`; });
    const taken = {};
    document.querySelectorAll('.floats').forEach((e, i) => {
      const c = cells[i];
      const row = seatsOf(c.kind);
      c.seat ??= SEATS[row].findIndex((_, k) => !cells.some((o) => seatsOf(o.kind) === row && o.seat === k));
      const [x, y] = SEATS[row][c.seat].map((n) => n / 1.28);
      Object.assign(e.style, { left: `${x}%`, top: `${y}%`, animationDelay: `${-((i * 7) % 5) * 0.6}s` });
    });
    if (BREED.ready()) {
      const kinds = kindsNow();
      const k = shown === 'all' ? 0 : Number(shown);
      const four = is.end ? [v.baby, is.end] : [v.baby, is.kid, is.young, is.adult];
      // Without its pictures the middle is a drawing, which has eyes of its own.
      const eyes = document.getElementById('dish-eyes');
      if (eyes) BREED.drawEyes(eyes, kinds[k]?.eyes ?? four.filter(Boolean).pop());
      root.querySelectorAll('[data-draw]').forEach((c) => {
        const name = c.dataset.draw;
        if (name[0] === 'p') { const p = parents[name[1]]; BREED.draw(c, p.body, p.eyes, p.colour); return; }
        const [kind, i] = name.split('-').map(Number);
        BREED.draw(c, four[i], kinds[kind].eyes, kinds[kind].colour);
      });
    }
    // The button in use stays in use, or the last one of its kind. Without a cell left "Clear cells" can do nothing.
    if (used && !used.isConnected) (root.querySelector(same) ?? [...root.querySelectorAll(`[data-sim="${used.dataset.sim}"]`)].pop() ?? root.querySelector('[data-sim="clear"]')).focus({ preventScroll: true });
  }

  // The window in which a parent, or whose eyes it has, is chosen, one place at a time, and the one with the colours.
  let asked = null;
  let place = '';
  function askTama() {
    const { what, who } = asked;
    const places = [...lands.map(({ v: x, f }) => ({ id: placeId(f.name), icon: icon(f.icon), name: shortPlace(f.name), list: TAMA.versions.filter((y) => y.fields.some((g) => g.name === f.name)).flatMap((y) => adultsIn(y, y.fields.find((g) => g.name === f.name))) })), { id: 'my-lab', icon: '', name: 'My Lab', list: LAB.newcomers }];
    const list = places.find((p) => p.id === place) ?? places[0];
    // Somebody new without sprites has no colour yet, and a child takes the colour of a parent.
    const one = new Map(list.list.filter(BREED.colourOf).map((a) => [a.id, a]));
    openWindow(`<h2 id="window-head">${what === 'body' ? `Who is parent ${who + 1}?` : `Whose eyes does parent ${who + 1} have?`}</h2><div class="places in-window">${places.map((p) => `<button class="button" type="button" data-sim="place" data-value="${p.id}" aria-pressed="${p === list}">${p.icon}<span>${safe(p.name)}</span></button>`).join('')}</div>
      <div class="tiles">${[...one.values()].map((a) => `<button class="tile" type="button" data-sim="take" data-value="${a.id}">${face(a)}<b>${safe(a.name)}</b></button>`).join('')}</div>${closing('Cancel')}`);
  }
  function askColour() {
    openWindow(`<h2 id="window-head">Which colour does parent ${asked.who + 1} have?</h2><div class="shades">${BREED.colours().map((c) => `<button class="shade" type="button" data-sim="paint" data-value="${c}">${BREED.ready() ? `<i data-shade="${c}"></i>` : ''}${c}</button>`).join('')}</div>${closing('Cancel')}`);
    document.querySelectorAll('[data-shade]').forEach((e) => { e.style.background = BREED.shade(e.dataset.shade); });
  }
  // A switch goes off where it can change nothing any more.
  function settle() {
    const f = GROW.fieldOf(v, cells);
    const guest = LAB.newcomers.find((n) => n.id === turns.guest);
    if (guest && (way !== 'egg' || guest.planet !== f?.name)) turns.guest = '';
    if (!now().can) turns.met = false;
  }
  const DO = {
    way: (x) => { way = x; shown = 'all'; },
    in: (x) => {
      const [kind, what] = x.split('/');
      cells = GROW.add(cells, kind, what);
      const f = GROW.fieldOf(v, cells);
      if (f) { cells = cells.filter((c) => c.kind !== 'food' || GROW.foodsOf(f).includes(c.what)); turns.late = false; }
    },
    out: (x) => { cells = cells.filter((_, i) => i !== Number(x)); },
    clear: () => { cells = []; turns = { late: false, met: false, guest: '' }; },
    late: () => { turns.late = !turns.late; },
    met: () => { turns.met = !turns.met; },
    kind: (x) => { shown = x; },
    body: (x) => { asked = { what: 'body', who: Number(x) }; askTama(); },
    eyes: (x) => { asked = { what: 'eyes', who: Number(x) }; askTama(); },
    colour: (x) => { asked = { what: 'colour', who: Number(x) }; askColour(); },
    place: (x) => { place = x; askTama(); document.querySelector('[data-sim="place"][aria-pressed="true"]').focus(); },
    take: (x) => { byChance = null; const one = everyone.get(x); if (asked.what === 'body') parents[asked.who] = lookOf(one); else parents[asked.who].eyes = one; closeWindow(); },
    paint: (x) => { byChance = null; parents[asked.who].colour = x; closeWindow(); },
  };
  // A key that is held presses a button once. Without this it would also press what a window shows under it.
  document.addEventListener('keydown', (event) => {
    if (event.repeat && event.key === 'Enter' && event.target.closest?.('button[data-sim]')) event.preventDefault();
  });
  document.addEventListener('click', ({ target }) => {
    const b = target.closest?.('button[data-sim]');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    begun = true;
    DO[b.dataset.sim](b.dataset.value);
    settle();
    show();
  });
  document.addEventListener('change', ({ target }) => {
    const { sim } = target.dataset ?? {};
    if (sim !== 'device' && sim !== 'guest') return;
    begun = true;
    if (sim === 'guest') turns.guest = target.value;
    else {
      v = TAMA.versions.find((x) => x.id === target.value);
      DO.clear();
    }
    settle();
    show();
  });
  return { page, show };
})();
