// The page Plan: up to five characters somebody wants to raise next, each on one of their devices, in the order they choose. The
// queue belongs to the save, see save.js. Dragging works only at the dots, so that a tap still opens a life and holding still opens
// the menu. What the dots offer works with the keyboard too. Below the queue stand the steps for the first one, see steps.js.
const PLAN = (() => {
  const LIST = '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M10 6h10M10 12h10M10 18h10"/></g><g fill="currentColor"><circle cx="4.500" cy="6" r="2"/><circle cx="4.500" cy="12" r="2"/><circle cx="4.500" cy="18" r="2"/></g>';
  const PLUS = '<path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
  const DOTS = '<g fill="currentColor"><circle cx="8.500" cy="5" r="2.200"/><circle cx="15.500" cy="5" r="2.200"/><circle cx="8.500" cy="12" r="2.200"/><circle cx="15.500" cy="12" r="2.200"/><circle cx="8.500" cy="19" r="2.200"/><circle cx="15.500" cy="19" r="2.200"/></g>';
  const split = (pair) => pair.split('/');
  const nameIn = (pair) => CHARACTERS.get(split(pair)[1]).name;
  const words = (pair) => `${nameIn(pair)} on ${nameOf(split(pair)[0])}`;
  // The character of a pair with its picture, also one that comes from My Lab.
  function characterOf(pair) {
    const [version, id] = split(pair);
    const v = TAMA.versions.find((x) => x.id === version);
    return [...adultsOf(v), ...guestsOf(v)].find((a) => a.id === id);
  }
  const without = (all, pair) => all.filter((p) => p !== pair);
  function placed(all, pair, at) {
    const next = without(all, pair);
    next.splice(at, 0, pair);
    return next;
  }

  // What the page says about the last thing done, the pair whose buttons are open, and the last Raised, which can be taken back.
  // The words are written while the queue is changed, as only then it is sure who stands where.
  let said = { words: '' };
  function sayPlace(line, pair, all, first = `${words(pair)} is number 1 now.`) {
    const at = all.indexOf(pair);
    line.words = at < 0 ? '' : at ? `${words(pair)} is number ${at + 1} now.` : first;
    return all;
  }
  let open = '';
  let last = null;

  const seat = (pair, i) => {
    const [version] = split(pair);
    const one = characterOf(pair);
    return `<li class="seat${pair === open ? ' in-use' : ''}" data-pair="${pair}"><a href="#${pair}" ${holds(one, [version])}>${marked(one, '', '<span class="bed"></span>')}${longName(nameIn(pair))}<span>${safe(nameOf(version))}</span></a><button class="dots" type="button" aria-expanded="${open === pair}" aria-label="Move or change ${safe(nameIn(pair))}, number ${i + 1}">${sign(DOTS)}</button></li>`;
  };
  const plus = () => (TAMA.drawn ? sign(PLUS) : '<img class="plus" src="images/plus.webp" alt="">');
  const free = (i) => `<li class="seat free"><button type="button" data-plan="add" aria-label="Add a Tama, place ${i + 1}">${plus()}</button></li>`;
  const button = (what, inside, off = false) => `<button class="button" type="button" data-plan="${what}"${off ? ' disabled' : ''}>${inside}</button>`;
  // The button on the welcome page: the first three of the queue and how many more, or the plus.
  function onButton() {
    const all = myQueue();
    const small = (pair) => {
      const { name, picture } = characterOf(pair);
      const asleep = SKY.isNight();
      return `<span class="${asleep ? 'small-one asleep' : 'small-one'}">${face({ name, picture: asleep && picture ? otherPicture(picture, 'sits') : picture }, asleep)}</span>`;
    };
    return `<span class="pic">${all.length ? all.slice(0, 3).map(small).join('') : plus()}${all.length > 3 ? `<small>+${all.length - 3}</small>` : ''}</span><b>Plan</b>`;
  }
  function queueNow(all) {
    const at = all.indexOf(open);
    const about = at < 0 ? '' : `<p class="whose" id="whose">${safe(words(open))}</p><div class="row" role="group" aria-labelledby="whose">${button('earlier', 'Earlier', at === 0)}${button('later', 'Later', at === all.length - 1)}${button('fav', `${sign(HEART)}${isFavourite(split(open)[1]) ? 'No favourite' : 'Favourite'}`)}${button('out', 'Take out')}</div>`;
    return `<ol class="seats">${Array.from({ length: PLACES }, (_, i) => (all[i] ? seat(all[i], i) : free(i))).join('')}</ol>
      <button class="button first-raised" type="button" data-plan="raised"${all.length ? '' : ' disabled'}>${sign(TICK)}Raised</button>${about}`;
  }
  function stepsNow([pair]) {
    if (!pair) return '';
    const [version, id] = split(pair);
    const tip = (t) => (t.one ? `<li>${safe(t.text)} <small>One source</small></li>` : `<li>${safe(t)}</li>`);
    const stage = ({ name, steps, tips }) => `<section class="box stage-steps"><h3>${name}</h3><ol>${steps.map((s) => `<li>${safe(s)}</li>`).join('')}</ol>${tips.length ? `<details><summary>Tips</summary><ul>${tips.map(tip).join('')}</ul></details>` : ''}</section>`;
    return `<h2>How to raise ${safe(words(pair))}</h2>${hasDevice(version) ? '' : `<p class="notice">${safe(nameOf(version))} is not ticked among your devices.</p>`}${STEPS.of(version, id).stages.map(stage).join('')}`;
  }
  function page() {
    forget();
    open = '';
    // Whoever was being dragged is let go of.
    drag = null;
    return `${bar('Plan')}<div class="plan"><p class="hint" id="plan-hint"></p><p class="note" role="status"></p><section id="queue" aria-label="Queue"></section><div class="undo-line silent"><p role="status" tabindex="-1"></p>${button('undo', 'Undo')}</div><section id="how"></section></div>`;
  }
  function forget() {
    said = { words: '' };
    last = null;
  }

  // Everybody glides from where they were to where they are now, and who leaves fades out.
  const middles = (box) => new Map([...box.querySelectorAll('[data-pair]')].map((s) => {
    const { left, width: wide } = s.getBoundingClientRect();
    return [s.dataset.pair, { seat: s, x: left + wide / 2 }];
  }));
  function glide(box, before) {
    if (still.matches || !box.animate) return;
    const now = middles(box);
    for (const [pair, { seat: s, x }] of now) {
      const way = before.has(pair) ? before.get(pair).x - x : 0;
      if (Math.abs(way) > 1) s.animate([{ transform: `translateX(${way}px)` }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    }
    for (const [pair, { seat: s, x }] of before) {
      if (now.has(pair)) continue;
      const leaving = s.cloneNode(true);
      leaving.className = 'seat leaving';
      leaving.removeAttribute('data-pair');
      leaving.setAttribute('aria-hidden', 'true');
      leaving.querySelectorAll('a, button').forEach((e) => { e.tabIndex = -1; e.removeAttribute('data-who'); });
      const home = box.getBoundingClientRect();
      Object.assign(leaving.style, { left: `${x - s.wide / 2 - home.left}px`, width: `${s.wide}px`, height: `${s.high}px` });
      box.append(leaving);
      const end = () => leaving.remove();
      leaving.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-26px) scale(.8)', opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished.then(end, end);
    }
  }

  let drawn = '';
  let shownSteps = '';
  // Shows the queue as it is saved. Who stays keeps the picture, so that a sleeper lies as before.
  function show() {
    const box = document.getElementById('queue');
    if (!box || drag) return;
    let outNow = false;
    const all = myQueue();
    if (!all.includes(open)) open = '';
    document.getElementById('plan-hint').textContent = all.length ? 'The Tamas you want to raise next. Drag the dots to change the order, or tap them.' : 'Your queue is empty. Tap a plus to add a Tama.';
    const inside = queueNow(all);
    if (!box.firstChild || drawn !== inside) {
      drawn = inside;
      const used = box.contains(document.activeElement) ? document.activeElement : null;
      const [what, pair] = used ? [used.dataset.plan ?? (used.matches('.dots') ? '.dots' : 'a'), used.closest('.seat')?.dataset.pair] : [];
      const before = middles(box);
      const beds = new Map();
      for (const [p, { seat: s }] of before) {
        [s.wide, s.high] = [s.offsetWidth, s.offsetHeight];
        beds.set(p, s.querySelector('.resident'));
      }
      const first = !box.firstChild;
      box.innerHTML = inside;
      for (const s of box.querySelectorAll('[data-pair]')) {
        const bed = s.querySelector('.bed');
        const old = beds.get(s.dataset.pair);
        if (old && old.matches('.asleep') === SKY.isNight()) bed.replaceWith(old);
        else {
          bed.outerHTML = resident(characterOf(s.dataset.pair));
          liven(s);
        }
      }
      if (!first) glide(box, before);
      if (used) {
        const same = pair ? box.querySelector(`[data-pair="${pair}"] ${what}`) : box.querySelector(`[data-plan="${what}"]:not(:disabled)`);
        const other = { earlier: 'later', later: 'earlier' }[what];
        outNow = !same && what === 'out';
        (same ?? box.querySelector(`[data-plan="${other}"]:not(:disabled)`) ?? box.querySelector('.dots, [data-plan]')).focus({ preventScroll: true });
      }
    }
    if (last && !stands(last, save, here)) forget();
    const line = document.querySelector('.undo-line');
    const undo = line.lastElementChild;
    // Nothing stands under the keyboard then that a second press could set off.
    if (!last && undo === document.activeElement) (said.words ? line.firstElementChild : document.querySelector('h1')).focus({ preventScroll: true });
    line.classList.toggle('silent', !said.words);
    undo.hidden = !last;
    if (line.firstElementChild.textContent !== said.words) line.firstElementChild.textContent = said.words;
    if (outNow && said.words) line.firstElementChild.focus({ preventScroll: true });
    const how = stepsNow(all);
    if (shownSteps === how && document.getElementById('how').firstChild) return;
    shownSteps = how;
    document.getElementById('how').innerHTML = how;
  }

  // Whether a save is still the one in which Raised marked somebody: not deleted, imported or taken back since.
  const stands = (one, s, h) => thingIn(s, `raised/${one.pair}`)?.value === true && h.undo?.visit === one.visit;
  // Whether Undo finds room for a pair. Whoever waited behind the fifth place goes back there.
  const fits = (all, pair, most) => all.includes(pair) || all.length < most;
  // Marks from the menu or from Raised. When they take somebody out of the queue, one tap brings everything back.
  function mark(marks, pair) {
    const at = myQueue().indexOf(pair);
    forget();
    if (at >= 0 && marks.some(([name, on]) => on && name === `raised/${pair}`)) {
      last = { pair, at, places: Math.max(PLACES, pairsIn(valueOf(QUEUE)).length), visit: here.undo?.visit, before: marks.map(([name]) => [name, valueOf(name) === true]) };
      said.words = `${words(pair).replace(' on ', ' is raised on ')}.`;
    }
    return setMarks(marks);
  }
  function takeOut(pair) {
    forget();
    said.words = `${words(pair)} is out of your queue.`;
    return editQueue((all) => without(all, pair));
  }
  function moveTo(pair, at) {
    forget();
    const line = said;
    return editQueue((all) => sayPlace(line, pair, all.includes(pair) ? placed(all, pair, at) : all));
  }
  // The next one moves under the finger at once, so a quick second tap is not meant for it.
  let tapped = -Infinity;
  function undo() {
    if (!last) return;
    const one = last;
    const { pair, at, before, places: most } = one;
    if (!fits(pairsIn(valueOf(QUEUE)), pair, most)) {
      sayFull(split(pair)[1]);
      return;
    }
    forget();
    const line = said;
    changeSurely((s, h) => {
      if (!stands(one, s, h)) {
        line.words = '';
        return;
      }
      for (const [name, on] of before) setEntry(s.entries, name, on);
      putQueue(s, (all) => sayPlace(line, pair, fits(all, pair, most) ? placed(all, pair, at) : all, `${words(pair)} is back in first place.`));
    });
  }
  const PRESSED = {
    add: () => askWhere(),
    undo,
    raised: () => {
      const [pair] = myQueue();
      const quick = performance.now() - tapped < 500;
      tapped = performance.now();
      if (pair && !quick) firstSave(() => mark([[`raised/${pair}`, true]], pair));
    },
    earlier: () => moveTo(open, myQueue().indexOf(open) - 1),
    later: () => moveTo(open, myQueue().indexOf(open) + 1),
    fav: () => markOne('fav', split(open)[1], [split(open)[0]]),
    out: () => takeOut(open),
  };
  function tapDots(pair) {
    forget();
    open = open === pair ? '' : pair;
    showNow();
  }
  // Seats that were drawn anew get their hearts and ticks.
  function showNow() {
    show();
    showMarks();
  }
  document.addEventListener('click', ({ target, detail }) => {
    const pressed = target.closest?.('[data-plan], .dots');
    if (!pressed) return;
    // A finger or a mouse on the dots is seen below, where it is known whether it has dragged.
    if (!pressed.matches('.dots')) PRESSED[pressed.dataset.plan]();
    else if (!detail) tapDots(pressed.closest('.seat').dataset.pair);
  });

  // A key that is held presses once: it belongs to the button on which it went down, also when the focus has moved on since.
  let heldHere = false;
  document.addEventListener('keydown', (event) => {
    if (!event.repeat) heldHere = Boolean(event.target.closest?.('[data-plan], .dots, [data-mark="queue"], #window.of-queue'));
    else if (heldHere && ['Enter', ' '].includes(event.key)) event.preventDefault();
  });

  // Dragging at the dots. The others make room while the finger moves, and the order counts when it lets go.
  let drag = null;
  // Whoever is awake looks happy while they are held up. The picture is fetched when the finger comes down.
  function cheer(mine) {
    const picture = mine.querySelector('.resident:not(.asleep) img');
    if (!picture) return;
    const usual = picture.src;
    const happy = new Image();
    happy.onload = () => {
      if (drag?.mine !== mine) return;
      drag.smile = () => { picture.src = happy.src; drag.smile = null; };
      drag.usual = () => { picture.src = usual; };
      if (drag.moved) drag.smile();
    };
    happy.src = otherPicture(usual, 'happy');
  }
  document.addEventListener('pointerdown', (event) => {
    const dots = event.target.closest?.('.dots');
    if (!dots || drag || event.button || !event.isPrimary) return;
    const mine = dots.closest('.seat');
    const seats = [...mine.parentNode.querySelectorAll('[data-pair]')];
    const at = seats.indexOf(mine);
    const step = seats.length > 1 ? seats[1].offsetLeft - seats[0].offsetLeft : mine.offsetWidth;
    drag = { mine, seats, at, to: at, step, x: event.clientX, y: event.clientY, id: event.pointerId, moved: false, away: false };
    cheer(mine);
    try { dots.setPointerCapture(event.pointerId); } catch { /* the finger is gone already */ }
  });
  document.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const { mine, seats, at, step } = drag;
    const way = Math.max(-at * step - 12, Math.min((seats.length - 1 - at) * step + 12, event.clientX - drag.x));
    // Up or down is no tap.
    if (Math.abs(event.clientY - drag.y) > 10) drag.away = true;
    if (!drag.moved && Math.abs(event.clientX - drag.x) < 6) return;
    drag.moved = true;
    drag.smile?.();
    mine.parentNode.classList.add('moving');
    mine.classList.add('lifted');
    mine.style.transform = still.matches ? `translateX(${way}px)` : `translate(${way}px, -6px) scale(1.06) rotate(${Math.max(-4, Math.min(4, way / 20))}deg)`;
    drag.to = Math.max(0, Math.min(seats.length - 1, Math.round(at + way / step)));
    seats.forEach((s, i) => {
      if (s === mine) return;
      const room = i > at && i <= drag.to ? -step : i < at && i >= drag.to ? step : 0;
      s.style.transform = room ? `translateX(${room}px)` : '';
    });
  });
  function drop(event) {
    if (!drag || (event && event.pointerId !== drag.id)) return;
    const { mine, seats, at, to, moved, away } = drag;
    const { pair } = mine.dataset;
    drag.usual?.();
    const before = middles(document.getElementById('queue') ?? mine.parentNode);
    drag = null;
    if (!mine.isConnected) return;
    if (!moved) {
      if (event?.type === 'pointerup' && !away) tapDots(pair);
      else showNow();
      return;
    }
    const kept = event?.type === 'pointerup' && to !== at && myQueue().includes(pair);
    if (kept) {
      // The new order is drawn from where everybody is under the finger, see glide().
      moveTo(pair, to);
      return;
    }
    mine.parentNode.classList.remove('moving');
    mine.classList.remove('lifted');
    for (const s of seats) s.style.transform = '';
    glide(document.getElementById('queue'), before);
    showNow();
  }
  for (const kind of ['pointerup', 'pointercancel']) document.addEventListener(kind, drop);

  // The windows. Which one comes hangs on where somebody is: on the page of a device that device is meant, elsewhere they choose.
  const owned = () => myDevices();
  const openMine = (inside) => {
    openWindow(inside);
    document.getElementById('window').className = 'of-queue';
  };
  const leave = (address, name) => `<a class="button" href="#${address}">${name}</a>`;
  const sayNone = () => openMine(`<p id="window-head">Please choose owned devices first on the main page.</p><div class="row">${leave('', 'Home')}${choice('close', 'Cancel')}</div>`);
  const sayFull = (id) => openMine(`<h2 id="window-head">Your queue is full</h2><p>It has room for five Tamas. Take one out first, then add ${safe(CHARACTERS.get(id).name)}.</p><div class="row">${leave('plan', 'Open Plan')}${choice('close', 'Close')}</div>`);
  function sayNobody({ name, on, guest }) {
    const where = guest ? `It needs ${safe(nameOf(on[0]))} and ${safe(LAB.name)}.` : `It lives on ${listOf(TAMA.versions.filter((v) => on.includes(v.id)))}.`;
    openMine(`<p id="window-head">None of your devices can raise ${safe(name)}. ${where}</p><div class="row">${leave('', 'Home')}${choice('close', 'Cancel')}</div>`);
  }
  let wanted = '';
  function askOwned(pair) {
    wanted = pair;
    openMine(`<h2 id="window-head">Do you have ${safe(nameOf(split(pair)[0]))}?</h2><p>It is not ticked among your devices yet.</p><div class="row">${choice('tick-and-add', 'Yes, tick and add')}${choice('close', 'Cancel')}</div>`);
  }
  function askDevices(id, on) {
    const rows = on.map((v) => `<button class="toy" type="button" data-version="${v}" data-queue="${v}/${id}"><span>${safe(nameOf(v))}</span><i>${CHECK}</i></button>`).join('');
    openMine(`<h2 id="window-head">On which device do you want to raise ${safe(CHARACTERS.get(id).name)}?</h2><div class="toys-list">${rows}</div><p class="hint" id="taken" role="status"></p><p class="note" role="status">${NOTES[trouble]}</p>${closing('Done')}`);
    showWindow();
  }
  function askWhere() {
    if (!owned().length) {
      sayNone();
      return;
    }
    openMine(`<h2 id="window-head">Add a Tama</h2><p>Open one of your devices, press and hold a Tama there and choose Queue.</p><nav class="toys-list" aria-label="Your devices">${owned().map((v) => `<a class="toy" data-version="${v}" href="#${v}"><span>${safe(nameOf(v))}</span></a>`).join('')}</nav>${closing('Cancel')}`);
  }
  // The ticks in the window with the devices.
  function showWindow() {
    const rows = [...document.querySelectorAll('#window [data-queue]')];
    if (!rows.length) return;
    const all = myQueue();
    const full = all.length >= PLACES;
    const used = document.activeElement;
    for (const b of rows) {
      const on = all.includes(b.dataset.queue);
      b.setAttribute('aria-pressed', on);
      b.disabled = full && !on;
    }
    if (rows.includes(used) && used.disabled) (rows.find((b) => !b.disabled) ?? document.querySelector('#window .row button')).focus();
    document.getElementById('taken').textContent = full ? 'Your queue is full. Take one out first.' : `${all.length} of ${PLACES} places in your queue are taken.`;
  }
  // The device whose page is open, when it is the one a character is meant for. There the menu adds and takes out at once.
  const deviceHere = (on) => (on.length === 1 && [on[0], 'plan'].includes(baseOf(drawnAt)) ? on[0] : '');
  // The place of a character in the queue, 0 for none. Not on the page of a device it counts wherever it is to be raised.
  const placeOf = (id, on) => myQueue().findIndex((pair) => split(pair)[1] === id && (!deviceHere(on) || on.includes(split(pair)[0]))) + 1;
  // What Queue does, in the menu and on the page of a life.
  function press(id, on) {
    const device = deviceHere(on);
    const all = myQueue();
    const one = CHARACTERS.get(id);
    if (device) {
      const pair = `${device}/${id}`;
      if (all.includes(pair)) takeOut(pair);
      else if (all.length >= PLACES) sayFull(id);
      else if (!hasDevice(device)) askOwned(pair);
      else firstSave(() => add(pair));
      return;
    }
    const can = one.on.filter(hasDevice);
    if (!owned().length) sayNone();
    else if (!can.length) sayNobody(one);
    else if (all.length >= PLACES && !can.some((v) => all.includes(`${v}/${id}`))) sayFull(id);
    else firstSave(() => askDevices(id, can));
  }
  const add = (pair) => editQueue((all) => (all.includes(pair) || all.length >= PLACES ? all : [...all, pair]));
  function tickAndAdd() {
    const pair = wanted;
    closeWindow();
    firstSave(() => changeSurely((s) => {
      setEntry(s.entries, `device/${split(pair)[0]}`, true);
      putQueue(s, (all) => (all.includes(pair) || all.length >= PLACES ? all : [...all, pair]));
    }));
  }
  document.addEventListener('click', ({ target }) => {
    const row = target.closest?.('#window [data-queue]');
    if (row) {
      const pair = row.dataset.queue;
      if (row.getAttribute('aria-pressed') === 'true') editQueue((all) => without(all, pair));
      else add(pair);
    } else if (target.closest?.('#window a')) closeWindow();
  });

  return { LIST, PLUS, onButton, page, show, showWindow, words, mark, forget, press, tickAndAdd, deviceHere, placeOf };
})();
