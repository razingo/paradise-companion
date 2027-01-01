// What somebody ticks, marks, enters and sets: their devices, their birthday, their favourites, the characters they raised, their
// queue, the look, the part of the welcome page that comes first and which fields and planets are shown. It is kept in this browser
// (IndexedDB) and goes nowhere else, apart from the file that Export Save gives.
//
// A save is { app, format, entries, settings }. Each entry has a name such as "birthday", "device/pink-land", "favourite/meowtchi" or
// "raised/pink-land/meowtchi", a value, and the time of its
// last change. An entry that is taken away stays, with false or an empty text, so that the time of that is known too.
// The settings, such as "look", have the same form. They stand apart from the entries, are missing before 1.7.0, and an older
// version leaves them alone. Where both are handled together, in an import and its undo, a setting has an @ before its name.
// What this version does not know is kept as it is. A change that older versions would read wrongly gets a new format and a
// record of its own, save-2, and every later version goes on reading save-1 and its files (tests/saves).
const APP = 'paradise-companion';
const FORMAT = 1;
const RECORD = `save-${FORMAT}`;
const BIGGEST_FILE = 1000000;

// A browser keeps a save of its own for the address without https. So the site leads to https first.
const secureAddress = (address) => (/^http:\/\/paradise-companion\.mk-compute\.com\//.test(address) ? address.replace('http:', 'https:') : '');
const leaving = secureAddress(location.href);
if (leaving) location.replace(leaving);

const isObject = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
const own = (object, name) => (Object.prototype.hasOwnProperty.call(object, name) ? object[name] : undefined);
const isSave = (x) => isObject(x) && x.app === APP && x.format === FORMAT && isObject(x.entries);
const isName = (name) => name.length <= 120 && /^[a-z0-9]+([-/][a-z0-9]+)*$/.test(name);
const daysIn = (month) => new Date(2028, month, 0).getDate();
const isBirthday = (x) => /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x) && Number(x.slice(3)) <= daysIn(Number(x.slice(0, 2)));
const isDevice = (name) => name.startsWith('device/') && DEVICES.some((v) => `device/${v.id}` === name);
// Every character one can mark, with the versions it lives on. A favourite counts once, a raised one for its version.
const adultsOf = (v) => [...v.fields.flatMap((f) => f.groups.flatMap((g) => g.adults)), v.special.adult];
const CHARACTERS = new Map();
for (const v of TAMA.versions) {
  for (const a of adultsOf(v)) {
    if (!CHARACTERS.has(a.id)) CHARACTERS.set(a.id, { id: a.id, name: a.name, on: [] });
    CHARACTERS.get(a.id).on.push(v.id);
  }
}
// The new ones of My Lab, each on the version that can raise it.
for (const { id, name, on } of TAMA.myLab.newcomers) CHARACTERS.set(id, { id, name, on: [on], guest: true });
const favourite = (id) => `favourite/${id}`;
const raised = (version, id) => `raised/${version}/${id}`;
const MARKS = new Set([...CHARACTERS.values()].flatMap(({ id, on }) => [favourite(id), ...on.map((v) => raised(v, id))]));
// The queue of the page Plan is one text in the order somebody chose, such as "pink-land/meowtchi neon-planets/zatchi". What stands
// there twice is left out. What only a newer version knows is not shown, and stays at the end of the text. Whoever stands behind the
// fifth place, as an older version did not see somebody, waits there and moves up.
const QUEUE = 'queue';
const PLACES = 5;
const pairsIn = (text) => [...new Set(String(text || '').split(' '))].filter((pair) => MARKS.has(`raised/${pair}`));
const strangersIn = (text) => [...new Set(String(text || '').split(' '))].filter((pair) => /^[a-z0-9-]+\/[a-z0-9-]+$/.test(pair) && !MARKS.has(`raised/${pair}`));
// The text for a queue with the strangers of an earlier text, as far as an entry has room for them.
const queueText = (pairs, earlier) => strangersIn(earlier).reduce((text, pair) => (text.length + pair.length < 200 ? `${text} ${pair}`.trim() : text), pairs.join(' '));
const isKnown = (name) => name === QUEUE || name === 'birthday' || SETTINGS.has(name) || isDevice(name) || MARKS.has(name);
function isEntry(name, x) {
  if (!isName(name) || !isObject(x) || !Number.isSafeInteger(x.at) || x.at < 0) return false;
  if (name === 'birthday') return x.value === '' || (typeof x.value === 'string' && isBirthday(x.value));
  if (name === QUEUE) return typeof x.value === 'string' && x.value.length <= 200;
  if (isDevice(name) || MARKS.has(name)) return typeof x.value === 'boolean';
  return typeof x.value === 'boolean' || Number.isSafeInteger(x.value) || (typeof x.value === 'string' && x.value.length <= 200);
}
const LOOK = '@look';
const VIEW = '@view';
const FIELDS = '@fields';
// Each setting with what its value has to be.
const SETTINGS = new Map([[LOOK, (x) => isLook(x)], [VIEW, (x) => isFirst(x)], [FIELDS, (x) => isWhich(x)]]);
const isSetting = (name) => name.startsWith('@');
// The entry or the setting of this name in a save. Undefined when it is not there or not in order.
function thingIn(from, name) {
  const setting = isSetting(name);
  const plain = setting ? name.slice(1) : name;
  const part = setting ? from.settings : from.entries;
  const x = isObject(part) ? own(part, plain) : undefined;
  if (x === undefined || !isEntry(plain, x)) return undefined;
  return SETTINGS.has(name) && !SETTINGS.get(name)(x.value) ? undefined : x;
}
// The part of a save that a name belongs to, to write into it, and the name there.
function placeIn(to, name) {
  if (!isSetting(name)) return [to.entries, name];
  if (!isObject(to.settings)) to.settings = {};
  return [to.settings, name.slice(1)];
}
const namesIn = (from) => [...Object.keys(from.entries), ...Object.keys(isObject(from.settings) ? from.settings : {}).map((name) => `@${name}`)];

// The undo of an import belongs to the tab that made it, until the site is closed. Only loading the page again keeps it.
let visit = '';
try {
  // Safari before version 15 only has the old way to ask.
  const [how] = performance.getEntriesByType('navigation');
  if (how ? how.type !== 'reload' : performance.navigation?.type !== 1) sessionStorage.removeItem('imported');
  visit = sessionStorage.imported ?? '';
} catch { /* no storage */ }

// What the page shows. Here is what belongs to this browser alone: the undo, the last export, and whether the warning was seen.
const blank = () => ({ app: APP, format: FORMAT, entries: {} });
let save = blank();
let here = {};
let unread = [];
// "blocked" when the browser does not let the app save, "newer" when a newer version has made the save.
let trouble = '';
// Whether the save has been read and this version knows it.
let wasRead = false;

const valueOf = (name) => thingIn(save, name)?.value;
const hasDevice = (id) => valueOf(`device/${id}`) === true;
const myDevices = () => TAMA.versions.map((v) => v.id).filter(hasDevice);
const isFavourite = (id) => valueOf(favourite(id)) === true;
const raisedOn = (id, on = CHARACTERS.get(id)?.on ?? []) => on.filter((v) => valueOf(raised(v, id)) === true);
const myQueue = () => pairsIn(valueOf(QUEUE)).slice(0, PLACES);
const myBirthday = () => valueOf('birthday') || '';
// Always later than the change before it, also with a clock that went back.
function setEntry(entries, name, value) {
  const before = own(entries, name);
  const last = isObject(before) && Number.isSafeInteger(before.at) ? before.at : 0;
  entries[name] = { ...(isObject(before) ? before : {}), value, at: Math.max(Date.now(), last + 1) };
}

const setLook = (value) => change((s) => setEntry(...placeIn(s, LOOK), value));
const setFirst = (value) => change((s) => setEntry(...placeIn(s, VIEW), value));
const setWhich = (value) => change((s) => setEntry(...placeIn(s, FIELDS), value));

// Everything in the storage is read and written in one step, so that two tabs cannot overwrite each other.
function openStorage() {
  return new Promise((yes, no) => {
    if (leaving) throw new Error('On the way to the https address');
    const request = indexedDB.open(APP, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('kept');
    // Some browsers never answer at times. Then it counts as blocked.
    let late = false;
    setTimeout(() => {
      late = true;
      no(new Error('The storage did not answer'));
    }, 3000);
    request.onsuccess = () => (late ? request.result.close() : yes(request.result));
    request.onerror = () => no(request.error);
  });
}
async function inOneStep(work) {
  const storage = await openStorage();
  try {
    return await new Promise((yes, no) => {
      const step = storage.transaction('kept', 'readwrite', { durability: 'strict' });
      const store = step.objectStore('kept');
      let result;
      let reason;
      const names = store.getAllKeys();
      const all = store.getAll();
      all.onsuccess = () => {
        try {
          result = work(store, new Map(names.result.map((name, i) => [name, all.result[i]])));
        } catch (error) {
          reason = error;
          step.abort();
        }
      };
      step.oncomplete = () => yes(result);
      step.onabort = () => no(reason ?? step.error);
    });
  } finally { storage.close(); }
}
// An iPhone can lose its storage while the app is in the background. The second try opens it anew.
const inStorage = (work) => inOneStep(work).catch(() => inOneStep(work));

function readAll(store, kept) {
  const record = kept.get(RECORD);
  const newer = [...kept.keys()].some((name) => /^save-\d+$/.test(name) && Number(name.slice(5)) > FORMAT) || (isObject(record) && record.format > FORMAT);
  const found = { newer, save: isSave(record) ? record : blank(), here: isObject(kept.get('here')) ? kept.get('here') : {}, unread: [...kept].filter(([name]) => name.startsWith('unread-')).map(([, x]) => x.raw) };
  // A save that cannot be read is put aside and never deleted by itself.
  if (!newer && record !== undefined && !isSave(record)) {
    store.put({ raw: record }, `unread-${Date.now()}`);
    store.delete(RECORD);
    found.unread.push(record);
  }
  return found;
}

// One step after the other. A change shows at once, and one that could not be written goes along with the next.
let queue = Promise.resolve();
let unwritten = [];
let firstTime = true;
function takeOver(found) {
  trouble = found.newer ? 'newer' : '';
  wasRead = !found.newer;
  ({ save, here, unread } = found.newer ? { ...found, save: blank() } : found);
  if (found.newer) unwritten = [];
  for (const edit of unwritten) edit(save, here);
  // When the app opens, the settings that the browser remembers count: the page may have been left before the save was written, and
  // before 1.7.0 the look stood nowhere else. They go along with the next write.
  for (const [name, remembered, saved] of [[LOOK, rememberedLook(), valueOf(LOOK) ?? ''], [VIEW, rememberedFirst(), valueOf(VIEW)], [FIELDS, rememberedWhich(), valueOf(FIELDS)]]) {
    if (!wasRead || !firstTime || remembered === undefined || remembered === saved) continue;
    const bringIn = (s) => setEntry(...placeIn(s, name), remembered);
    bringIn(save);
    unwritten.push(bringIn);
  }
  if (wasRead) firstTime = false;
}
const others = (() => { try { return new BroadcastChannel(APP); } catch { return null; } })();
async function write() {
  const edits = [...unwritten];
  if (!edits.length) return;
  try {
    const found = await inStorage((store, kept) => {
      const now = readAll(store, kept);
      if (now.newer) return now;
      for (const edit of edits) edit(now.save, now.here);
      store.put(now.save, RECORD);
      store.put(now.here, 'here');
      return now;
    });
    unwritten = unwritten.filter((edit) => !edits.includes(edit));
    takeOver(found);
    others?.postMessage('changed');
    // Asks the browser not to delete the save when it runs short of space. Nobody has to wait for the answer. Some browsers ask
    // the person, and for the settings alone that is not worth it.
    if (Object.keys(save.entries).length) navigator.storage?.persist?.().catch(() => {});
  } catch { trouble = 'blocked'; }
  showMine();
}
function change(edit) {
  told = '';
  if (trouble !== 'newer') {
    edit(save, here);
    unwritten.push(edit);
    queue = queue.then(write);
  }
  showMine();
  return queue;
}
// Reads what is there, and tries whether the browser lets the app write.
async function read() {
  try {
    takeOver(await inStorage(readAll));
    showMine();
    if (wasRead) {
      await inStorage((store) => {
        store.put(1, 'probe');
        store.delete('probe');
      });
    }
  } catch { trouble = 'blocked'; }
  // What could not be written before may work now.
  if (trouble !== 'blocked') await write();
}
function readAgain() {
  queue = queue.then(read).then(showMine);
  return queue;
}
if (others) {
  others.onmessage = ({ data }) => {
    if (data === 'replaced') PLAN.forget();
    readAgain();
  };
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) readAgain(); });
// What depends on the save is hidden until it has been read, for half a second at most, so that nothing jumps.
const pageRoot = document.documentElement;
pageRoot.classList.add('waiting');
function startSave() {
  const ready = () => pageRoot.classList.remove('waiting');
  // Plan would say that the queue is empty, so it waits as long as it takes.
  pageRoot.classList.add('unsure');
  setTimeout(ready, 500);
  readAgain().then(() => {
    if (!touched) {
      putMineFirst();
      openOnNext();
      // The steps on Plan are only there now.
      if (shown === 'plan') scrollTo(0, places.plan ?? 0);
    }
    ready();
    pageRoot.classList.remove('unsure');
  });
}

const setDevice = (id, on) => change((s) => setEntry(s.entries, `device/${id}`, on));
// Changes the save. Where the pages have no place for the words, a window says once that nothing can be saved.
let saidTrouble = false;
const changeSurely = (edit) => change(edit).then(() => {
  if (!trouble || saidTrouble) return;
  // The window with the versions says it itself, and no other one is taken away.
  const box = document.getElementById('window');
  if (box?.hasAttribute('open')) {
    saidTrouble = Boolean(box.querySelector('.note'));
    return;
  }
  saidTrouble = true;
  sayTrouble();
});
// Work gets the queue as it is stored and gives the new one, so that two tabs do not take each other's changes away.
function putQueue(s, work) {
  const text = thingIn(s, QUEUE)?.value;
  const now = pairsIn(text);
  const next = work(now);
  if (next.join() !== now.join()) setEntry(s.entries, QUEUE, queueText(next, text));
}
const editQueue = (work) => changeSurely((s) => putQueue(s, work));
// Marks characters: a list of names and whether they are on. Who is marked as raised on a device leaves the queue for it.
const setMarks = (marks) => changeSurely((s) => {
  for (const [name, on] of marks) setEntry(s.entries, name, on);
  const done = marks.filter(([, on]) => on).map(([name]) => name);
  if (done.some((name) => name.startsWith('raised/'))) putQueue(s, (all) => all.filter((pair) => !done.includes(`raised/${pair}`)));
});
// Whether nobody has been marked yet, not even for a moment.
const noMarks = () => !Object.keys(save.entries).some((name) => MARKS.has(name));

// The list of devices on the welcome page. The ones somebody has come first when it opens, and stay where they are after a tick.
const mineFirst = () => [...DEVICES].sort((a, b) => hasDevice(b.id) - hasDevice(a.id));
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const tickBox = (v) => `<button class="check" type="button" data-own="${v.id}" aria-pressed="${hasDevice(v.id)}" aria-label="I have ${safe(v.name)}">${CHECK}</button>`;
function putMineFirst() {
  const list = document.querySelector('.versions');
  if (list) for (const v of mineFirst()) list.append(list.querySelector(`.owner[data-version="${v.id}"]`));
}

// The birthday on the page of the calendar. What is half chosen is remembered until both are there.
let choosing = null;
function birthdayBox() {
  choosing = null;
  const months = MONTHS.map((m, i) => `<option value="${i + 1}">${m}</option>`).join('');
  return `<section class="box" id="birthday"><h2>Your birthday</h2><p class="hint">Day and month are enough. It then stands in the calendar.</p>
    <div class="birth"><label>Day <select id="birth-day"></select></label><label>Month <select id="birth-month"><option value=""></option>${months}</select></label></div>
    <p class="hint" id="leap" role="status"></p><p class="note" role="status"></p></section>`;
}
function showBirthday() {
  const day = document.getElementById('birth-day');
  if (!day) return;
  const [m, d] = myBirthday().split('-').map(Number);
  const shown = choosing ?? { day: d || '', month: m || '' };
  const many = shown.month ? daysIn(shown.month) : 31;
  if (day.options.length !== many + 1) day.innerHTML = `<option value=""></option>${Array.from({ length: many }, (_, i) => `<option>${i + 1}</option>`).join('')}`;
  day.value = shown.day;
  document.getElementById('birth-month').value = shown.month;
  document.getElementById('leap').textContent = shown.month === 2 && shown.day === 29 ? 'In other years it stands on 28 February.' : '';
}
function chooseBirthday(list) {
  const [day, month] = ['birth-day', 'birth-month'].map((id) => Number(document.getElementById(id).value) || '');
  const put = (value) => firstSave(() => {
    choosing = null;
    change((s) => setEntry(s.entries, 'birthday', value));
  });
  if (!list.value && myBirthday()) {
    put('');
    return;
  }
  choosing = { day: month && day > daysIn(month) ? '' : day, month };
  if (choosing.day && month) put([month, day].map((n) => String(n).padStart(2, '0')).join('-'));
  else showBirthday();
}

const NOTES = {
  '': '',
  blocked: 'This browser does not let the app save. What you tick, enter or queue is gone when you close the page.',
  newer: 'This save comes from a newer version of the app. Load the page again. If that does not help, you have opened an old copy of the app.',
};
// Shows on the page what is saved.
function showMine() {
  document.querySelectorAll('.check').forEach((b) => b.setAttribute('aria-pressed', hasDevice(b.dataset.own)));
  document.querySelectorAll('[data-raised]').forEach((b) => b.setAttribute('aria-pressed', valueOf(b.dataset.raised) === true));
  document.querySelectorAll('.note').forEach((n) => { n.textContent = NOTES[trouble]; });
  showBirthday();
  showKept();
  showFields();
  showEvents();
  showQueued();
  PLAN.show();
  SIM.show();
  PLAN.showWindow();
  showMarks();
  if (wasRead) {
    useLook(valueOf(LOOK));
    useFirst(valueOf(VIEW));
    useWhich(valueOf(FIELDS));
  }
}

// The part of the footer with the save. What is asked or told there: "delete", "deleted" or "nothing" to export.
let told = '';
const choice = (what, words) => `<button class="button" type="button" data-keep="${what}">${words}</button>`;
const link = (what, words) => `<button class="plain" type="button" data-keep="${what}">${words}</button>`;
// No headline of the page: it stands below every one.
const SAVE_PART = `<p class="save-head" id="keep-head">Your save</p><p class="hint">What you tick, enter, queue or set in this app is saved only in this browser on this device. What you do on the page Simulation is not saved. Export Save gives you a copy as a file, which you can also import on another device.</p>
  ${choice('export', 'Export Save')}${choice('import', 'Import Save')}<input type="file" id="file" accept=".json,application/json,.txt,text/plain" hidden>`;
const dateName = (date) => `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
// What a window says after something that should have been saved.
const outcome = (words) => (trouble === 'newer' ? `<p id="window-head">${NOTES.newer}</p>` : `${words}${trouble ? `<p>${NOTES[trouble]}</p>` : ''}`);
const sayTrouble = (words = NOTES[trouble]) => openWindow(`<p id="window-head">${words}</p>${closing()}`);
// Without the save nobody can say what an import would change or what belongs into a file.
async function canWork() {
  if (!wasRead) await readAgain();
  if (wasRead) return true;
  sayTrouble();
  return false;
}
const closing = (words = 'Close') => `<div class="row">${choice('close', words)}</div>`;
const canUndo = (h) => Boolean(h.undo && visit && h.undo.visit === visit);
// What both questions before deleting add when it is there: nobody would expect it to go too. An undo that belongs to another tab
// is left out, as nobody here can tell whether that tab is still open.
const lostToo = () => (!wasRead && trouble !== 'newer'
  ? ' The app could not look into its storage just now. A save that could not be read, or the undo of an import, may be lost too.'
  : `${unread.length ? ' The save that could not be read is deleted too.' : ''}${canUndo(here) ? ' The import in this tab can then no longer be undone.' : ''}`);
function showKept() {
  const box = document.getElementById('kept');
  const used = document.activeElement?.closest?.('#kept [data-keep]')?.dataset.keep;
  const date = here.exported && new Date(here.exported);
  const last = date ? `You last used Export Save ${sameDay(date, new Date()) ? 'today' : `on ${dateName(date)}`}.` : 'You have not used Export Save yet.';
  const something = trouble !== 'newer' && (namesIn(save).length > 0 || unread.length > 0);
  const parts = [`<p class="hint" role="status">${told === 'nothing' ? 'There is nothing to export yet.' : last}${something && told !== 'delete' ? ` ${link('delete', 'Delete my save')}` : ''}</p>`];
  if (told === 'delete') {
    parts.push(`<div class="inset"><p><b>Delete everything you have saved in this browser?</b> This cannot be undone here. With a save file you exported earlier you can bring it back.${lostToo()}</p><div class="row">${choice('gone', 'Delete')}${choice('no', 'Cancel')}</div></div>`);
  }
  if (told === 'deleted') parts.push('<div class="inset" role="status"><p><b>Deleted.</b> Nothing you ticked, entered, queued or set is saved in this browser any more.</p></div>');
  if (unread.length) parts.push(`<div class="inset"><p>Your save could not be read. The app has kept it and started a new one. If you have a save file, import it.</p>${choice('unread', 'Export the unreadable save')}</div>`);
  if (canUndo(here)) parts.push(`<div class="inset undo"><p>You used a save file. The app can go back to how it was before.</p>${choice('undo', 'Undo')}</div>`);
  box.innerHTML = parts.join('');
  if (used) box.querySelector(`[data-keep="${used}"]`)?.focus({ preventScroll: true });
}

// A window on top of the page. Closing it in any way leaves everything as it was.
function openWindow(inside) {
  let box = document.getElementById('window');
  if (!box) {
    box = document.body.appendChild(document.createElement('dialog'));
    box.id = 'window';
    box.setAttribute('aria-labelledby', 'window-head');
    box.addEventListener('cancel', (event) => {
      event.preventDefault();
      keepAway();
    });
  }
  box.className = '';
  box.innerHTML = inside;
  if (box.open) box.querySelector('button').focus();
  else if (box.showModal) box.showModal();
  else box.setAttribute('open', '');
  // The button in use may stand at the end of a long table, which is read from its top.
  box.scrollTop = 0;
}
// For the keyboard, when the button that was pressed is gone and nothing else is in use.
let undone = false;
function toFooter() {
  if (document.activeElement === document.body) document.querySelector('[data-keep="export"]').focus({ preventScroll: true });
}
function closeWindow() {
  const box = document.getElementById('window');
  if (box?.close) box.close();
  else box?.removeAttribute('open');
  if (undone) toFooter();
  undone = false;
}

// On an iPhone or iPad the browser may delete the save after a while, so the app says so before the first one. Not for a
// setting alone.
const onApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const onHomeScreen = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const WARNING = `<h2 id="window-head">Before you save here</h2><p>On an iPhone or iPad the browser can delete what this site has saved when you use the browser for about a week without using the site. An app on the Home Screen is not affected by that.</p>
  <p>Choose Share, then Add to Home Screen. On newer iPhones and iPads Share is behind the three dots. Save your things in the app you get. It starts empty and has a save of its own.</p><div class="row">${choice('anyway', 'Save here anyway')}${choice('not-now', 'Not now')}</div>`;
let afterWarning = null;
function firstSave(then) {
  if (!onApple || onHomeScreen || here.warned || trouble) {
    then();
    return;
  }
  afterWarning = then;
  openWindow(WARNING);
}

function exportFile(content, name) {
  const text = `${JSON.stringify(content, null, 1)}\n`;
  // A download from the Home Screen of an iPhone can leave one on a page without a way back. The share sheet does not.
  if (onApple && onHomeScreen && navigator.canShare) {
    const file = new File([text], name, { type: 'application/json' });
    if (navigator.canShare({ files: [file] })) return navigator.share({ files: [file] }).then(() => true, () => false);
  }
  const address = URL.createObjectURL(new Blob([text], { type: onApple ? 'application/octet-stream' : 'application/json' }));
  const a = document.createElement('a');
  a.href = address;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(address), 60000);
  return Promise.resolve(true);
}
const fileName = (kind) => {
  const now = new Date();
  const two = (...numbers) => numbers.map((n) => String(n).padStart(2, '0'));
  return `paradise-${kind}-${two(now.getFullYear(), now.getMonth() + 1, now.getDate()).join('-')}-${two(now.getHours(), now.getMinutes(), now.getSeconds()).join('')}.json`;
};
function exportSave() {
  // The share sheet only opens right after the tap, so nothing waits here when the save is there.
  if (!wasRead) {
    canWork().then((can) => { if (can) exportSave(); });
    return;
  }
  told = namesIn(save).length ? '' : 'nothing';
  showKept();
  if (told) return;
  // Nothing waits for this: a share sheet can stay open for long.
  exportFile({ ...save, saved: new Date().toISOString() }, fileName('save')).then((done) => {
    const now = Date.now();
    if (done) change((s, h) => { h.exported = now; });
  });
}

// Reads a file that somebody gives. It is checked entry by entry, and what is wrong in it is left out.
async function readFile(file) {
  if (file.size > BIGGEST_FILE) return { problem: 'This file cannot be used. It is too big for a save file. The app is as before.' };
  let x = null;
  try { x = JSON.parse(await file.text()); } catch { /* not a save file */ }
  if (isObject(x) && x.app === APP && Number.isSafeInteger(x.format) && x.format > FORMAT) return { problem: 'This save file was made by a newer version of the app. Load the page again and try once more.' };
  if (!isSave(x)) return { problem: 'This file cannot be used. It is not a save file of Paradise Companion, or it is damaged. The app is as before.' };
  const now = Date.now();
  // A time more than a day ahead counts as now. Otherwise nothing could ever be later.
  const entries = namesIn(x).map((name) => [name, thingIn(x, name)]).filter(([, e]) => e).map(([name, e]) => [name, { ...e, at: e.at > now + 864e5 ? now : e.at }]);
  const saved = typeof x.saved === 'string' ? new Date(x.saved) : new Date(NaN);
  return { entries, saved: Number.isNaN(saved.getTime()) ? '' : dateName(saved) };
}

// The lines of the table, in groups: the birthday, the settings, the devices, the queue, the favourites, and the raised ones of each version.
const GROUPS = [
  ['Your birthday', ['birthday']],
  ['Light or dark', [LOOK]],
  ['First on the welcome page', [VIEW]],
  ['Fields and planets', [FIELDS]],
  ['Your devices', DEVICES.map((v) => `device/${v.id}`)],
  ['Your queue', [QUEUE]],
  ['Favourites', [...CHARACTERS.keys()].map(favourite)],
  ...TAMA.versions.map((v) => [`Raised on ${v.name}`, [...adultsOf(v), ...TAMA.myLab.newcomers.filter((n) => n.on === v.id)].map((a) => raised(v.id, a.id))]),
];
// What is different between the app and a file. What only a newer version knows is not shown one by one: it comes along when the
// file has it later or the app does not have it, and nothing of it goes away.
function compare(mine, file) {
  const theirs = new Map(file.entries);
  // A file without a setting or a queue says nothing about it, so the one of the app stays. An empty queue is one too, and one with
  // nobody this version knows is kept for later when the app has none.
  const says = (name) => theirs.has(name) && !(name === QUEUE && onlyStrangers(theirs.get(name)));
  const onlyStrangers = ({ value }) => !pairsIn(value).length && strangersIn(value).length > 0;
  const valueIn = (name, entry) => (name === QUEUE ? queueText(pairsIn(entry?.value), entry?.value) : entry?.value);
  const known = GROUPS.flatMap(([, names]) => names).filter((name) => (!isSetting(name) && name !== QUEUE) || says(name))
    .map((name) => ({ name, app: valueIn(name, thingIn(mine, name)) || ({ [VIEW]: FIRST, [FIELDS]: EVERY }[name] ?? ''), file: valueIn(name, theirs.get(name)) || '' })).filter((r) => r.app !== r.file);
  const foreign = file.entries.filter(([name, entry]) => {
    const own = thingIn(mine, name);
    if (name === QUEUE) return onlyStrangers(entry) && !own?.value;
    return !isKnown(name) && (!own || (own.value !== entry.value && entry.at > own.at));
  });
  // The queue of the file is only for a newer version and the app has one of its own.
  const [theirQueue, myOwn] = [theirs.get(QUEUE), thingIn(mine, QUEUE)];
  const left = Boolean(theirQueue && myOwn?.value) && onlyStrangers(theirQueue) && valueIn(QUEUE, theirQueue) !== valueIn(QUEUE, myOwn);
  return { known, foreign, left };
}
const birthdayName = (value) => `${Number(value.slice(3))} ${MONTHS[Number(value.slice(0, 2)) - 1]}`;

let offered = null;
// What the table has shown. Only that may be overwritten.
let compared = '';
// The side that is ticked for each line, "app" or "file", and which button asks whether it is meant: "app", "custom" or "file".
let sides = new Map();
let asked = '';
const lineName = (name) => {
  if (name === 'birthday') return 'Day and month';
  return name.startsWith('device/') ? nameOf(name.slice(7)) : CHARACTERS.get(name.split('/').pop()).name;
};
function showOffer() {
  const { known, foreign, left } = compare(save, offered);
  const stays = left ? 'The queue in the save file is for a newer version of the app, so your queue stays as it is.' : '';
  compared = JSON.stringify([known, foreign]);
  asked = '';
  if (!known.length && !foreign.length) {
    openWindow(`<p id="window-head">${stays ? `${stays} There is nothing else to import.` : 'The app and the save file are the same. There is nothing to import.'}</p>${closing()}`);
    return;
  }
  // When the table comes again, the lines that are still there keep their side.
  sides = new Map(known.map(({ name }) => [name, sides.get(name) ?? 'file']));
  const words = (name, value) => {
    if (name === 'birthday') return value ? birthdayName(value) : 'Not entered';
    if (name === LOOK) return nameOfLook(value);
    if (name === VIEW) return PARTS.get(value);
    if (name === FIELDS) return WHICH.get(value);
    if (name === QUEUE) {
      // This version only has the short names of the others.
      const long = (short) => short.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      const later = strangersIn(value).map((pair) => `${pair.split('/').reverse().map(long).join(' on ')} (for a newer version)`);
      return safe([...pairsIn(value).map(PLAN.words), ...later].join(', ')) || 'Empty';
    }
    return value ? 'Yes' : 'No';
  };
  const box = (lines, side, what, about) => `<button class="pickbox${lines[0] === QUEUE ? ' listed' : ''}" type="button" role="checkbox" data-side="${side}" data-lines="${lines.join(' ')}" aria-label="${safe(`${about}, ${side === 'app' ? 'in the app' : 'in the save file'}: ${what}`)}"><i>${CHECK}</i><span>${what}</span></button>`;
  const rows = GROUPS.map(([title, names]) => {
    const lines = known.filter((r) => names.includes(r.name));
    if (!lines.length) return '';
    const all = lines.map((r) => r.name);
    const both = (side) => (lines.length > 1 ? box(all, side, 'all', title) : '');
    const head = names.length === 1 ? '' : `<tr class="group"><th scope="rowgroup">${safe(title)}</th><td>${both('app')}</td><td>${both('file')}</td></tr>`;
    return `<tbody>${head}${lines.map((r) => {
      const name = head ? lineName(r.name) : title;
      return `<tr><th scope="row">${safe(name)}</th><td>${box([r.name], 'app', words(r.name, r.app), name)}</td><td>${box([r.name], 'file', words(r.name, r.file), name)}</td></tr>`;
    }).join('')}</tbody>`;
  }).join('');
  const one = foreign.length === 1;
  openWindow(`<h2 id="window-head">The app and the save file are different</h2>
    ${known.length ? `<p class="hint">To pick by yourself, tick for each line what you want to have, then tap Load Custom.</p>
    <div class="scroller"><table><thead><tr><td></td><th scope="col">In the app<small>now</small></th><th scope="col">In the save file${offered.saved && `<small>${offered.saved}</small>`}</th></tr></thead>${rows}</table></div>` : ''}
    ${foreign.length ? `<p class="hint">The save file also has ${foreign.length} thing${one ? '' : 's'} for a newer version of the app. ${one ? 'It is' : 'They are'} kept for later.</p>` : ''}
    ${stays ? `<p class="hint">${stays}</p>` : ''}
    <div id="choose"></div>`);
  document.getElementById('window').className = 'tall';
  showSides();
}
// The ticks, and below the table the three buttons or the question whether it is meant.
const ASKS = { app: 'Keep the app as it is?', custom: 'Take what you ticked?', file: 'Overwrite the app data with the save file?' };
function showSides() {
  document.querySelectorAll('#window [data-side]').forEach((b) => {
    b.setAttribute('aria-checked', b.dataset.lines.split(' ').every((name) => sides.get(name) === b.dataset.side));
    // Nothing changes under the question.
    b.disabled = Boolean(asked);
  });
  const button = (what, words, more) => `<div>${choice(what, words)}<small>${more}</small></div>`;
  document.getElementById('choose').innerHTML = asked
    ? `<div class="inset" role="group" aria-labelledby="asks"><p id="asks"><b>${ASKS[asked]}</b></p><div class="row">${choice('yes', 'Confirm')}${choice('back', 'Cancel')}</div></div>`
    : `<div class="three-ways">${button('ask-app', 'Cancel', 'Keep the app as it is.')}${sides.size ? button('ask-custom', 'Load Custom', 'Take what you ticked.') : ''}${button('ask-file', 'Continue', 'Overwrite the app data with the save file.')}</div>`;
}
const tickAll = (side) => { for (const name of sides.keys()) sides.set(name, side); };
function ask(what) {
  if (!offered) return;
  if (what !== 'custom') tickAll(what);
  asked = what;
  showSides();
  document.querySelector('#window [data-keep="yes"]').focus();
}
async function offer(file) {
  if (!(await canWork())) return;
  offered = await readFile(file);
  sides = new Map();
  if (offered.problem) openWindow(`<p id="window-head">${offered.problem}</p><div class="row">${choice('close', 'Close')}</div>`);
  else showOffer();
}
function importNow() {
  // A second tap on the same button finds nothing to import any more.
  if (!offered) return;
  const [file, shownThen, taken, custom] = [offered, compared, new Map(sides), asked === 'custom'];
  offered = null;
  let changed = false;
  let nothing = false;
  PLAN.forget();
  const mark = `${Date.now()}-${Math.random()}`;
  change((s, h) => {
    const undo = { before: {}, after: {}, visit: mark };
    const theirs = new Map(file.entries);
    const { known, foreign } = compare(s, file);
    changed = JSON.stringify([known, foreign]) !== shownThen;
    if (changed) return;
    const lines = known.filter(({ name }) => taken.get(name) === 'file');
    // What was there before can still be undone then.
    nothing = !lines.length && !foreign.length;
    if (nothing) return;
    const note = (name, put) => {
      const [part, plain] = placeIn(s, name);
      undo.before[name] = own(part, plain) ?? null;
      put(part, plain);
      undo.after[name] = part[plain].at;
    };
    for (const { name, file: value } of lines) {
      note(name, (part, plain) => {
        setEntry(part, plain, value || (['birthday', LOOK, QUEUE].includes(name) ? '' : false));
        // What a newer version has written to the same entry comes along.
        part[plain] = { ...theirs.get(name), ...part[plain] };
      });
    }
    // Who is raised now leaves the queue, unless the queue is the one of the file, which stays whole.
    const done = lines.filter(({ name, file: value }) => value === true && name.startsWith('raised/')).map(({ name }) => name);
    const text = thingIn(s, QUEUE)?.value;
    const mine = pairsIn(text);
    const left = mine.filter((pair) => !done.includes(`raised/${pair}`));
    const theirQueue = theirs.has(QUEUE) && pairsIn(theirs.get(QUEUE).value).join() === mine.join();
    if (left.length < mine.length && !theirQueue) note(QUEUE, (part, plain) => setEntry(part, plain, queueText(left, text)));
    for (const [name] of foreign) note(name, (part, plain) => { part[plain] = theirs.get(name); });
    h.undo = undo;
    visit = mark;
  }).then(() => {
    // Another tab was faster. The table comes again with what is different now.
    if (changed && trouble !== 'newer') {
      offered = file;
      showOffer();
      return;
    }
    if (nothing) {
      openWindow(`<p id="window-head">Nothing was changed.</p>${closing()}`);
      return;
    }
    others?.postMessage('replaced');
    try { sessionStorage.imported = visit; } catch { /* no storage */ }
    // A first part from the file shows at once, like one that is chosen in the settings.
    if (taken.get(VIEW) === 'file') {
      delete places.way;
      showWay();
    }
    showKept();
    openWindow(`${outcome(`<p id="window-head"><b>Done.</b> ${custom ? 'The app now has what you ticked.' : 'The app is now the same as the save file.'}</p>`)}<div class="row">${trouble === 'newer' ? '' : choice('undo', 'Undo')}${choice('close', 'Close')}</div>`);
  });
}
// Puts back what the import has changed, apart from what somebody has changed since.
let undoing = false;
function undoImport() {
  // A second tap on the same button.
  if (undoing) return;
  undoing = true;
  PLAN.forget();
  let can = false;
  change((s, h) => {
    can = canUndo(h);
    if (!can) return;
    const back = new Set();
    for (const [name, at] of Object.entries(h.undo.after)) {
      const [part, plain] = placeIn(s, name);
      if (own(part, plain)?.at !== at) continue;
      back.add(name);
      if (h.undo.before[name]) part[plain] = h.undo.before[name];
      else delete part[plain];
    }
    // Whoever was marked as raised since the import does not come back into the queue.
    const since = h.undo.after[QUEUE];
    if (since && back.has(QUEUE)) putQueue(s, (all) => all.filter((pair) => { const x = thingIn(s, `raised/${pair}`); return !(x?.value === true && x.at > since); }));
    h.undo = null;
  }).then(() => {
    undoing = false;
    // Another tab has imported since, and its import cannot be undone here.
    if (!can && !trouble) {
      openWindow(`<p id="window-head">Nothing was changed.</p>${closing()}`);
      return;
    }
    others?.postMessage('replaced');
    openWindow(outcome('<p id="window-head"><b>Undone.</b> The app is as it was before.</p>') + closing());
    undone = true;
  });
}

// The window that asks on which versions somebody has raised a character. A tap counts at once.
function askVersions(id, on) {
  const rows = on.map((v) => `<button class="toy" type="button" data-version="${v}" data-raised="${raised(v, id)}" aria-pressed="${raisedOn(id, [v]).length > 0}"><span>${safe(nameOf(v))}</span><i>${CHECK}</i></button>`).join('');
  openWindow(`<h2 id="window-head">On which versions have you raised ${safe(CHARACTERS.get(id).name)}?</h2><div class="toys-list">${rows}</div><p class="note" role="status">${NOTES[trouble]}</p>${closing('Done')}`);
}

function deleteSave() {
  PLAN.forget();
  // What somebody ticks from now on belongs to the new save.
  const old = [...unwritten];
  queue = queue.then(async () => {
    try {
      const { newer } = await inStorage((store, kept) => {
        const now = readAll(store, kept);
        if (!now.newer) store.clear();
        return now;
      });
      unwritten = unwritten.filter((edit) => !old.includes(edit));
      if (!newer) firstTime = false;
      takeOver({ newer, save: blank(), here: {}, unread: [] });
      if (!newer) visitAnew();
      told = newer || unwritten.length ? '' : 'deleted';
      others?.postMessage('replaced');
    } catch {
      trouble = 'blocked';
      told = '';
    }
    showMine();
    toFooter();
    if (trouble) sayTrouble(trouble === 'blocked' ? 'The browser did not let the app delete your save. Nothing was changed.' : undefined);
  });
}

const removeQuestion = () => `<h2 id="window-head">Remove your data from this browser?</h2><p>This deletes your birthday, your devices, your favourites, the characters you have raised, your queue, your settings and the technical notes. Files you have exported are not deleted. Without such a file you cannot get your save back.${lostToo()}</p>
  <div class="row">${choice('remove-all', 'Remove')}${choice('close', 'Cancel')}</div>`;
// Everything the app has stored, also a save of a newer version. What other pages of the same address have stored stays.
function removeAll() {
  PLAN.forget();
  queue = queue.then(async () => {
    try {
      await inStorage((store) => { store.clear(); });
      unwritten = [];
      firstTime = false;
      takeOver({ newer: false, save: blank(), here: {}, unread: [] });
      told = '';
      others?.postMessage('replaced');
    } catch {
      sayTrouble('The browser did not let the app delete your save. Nothing was changed.');
      return;
    }
    showMine();
    places = {};
    try {
      for (const name of Object.keys(localStorage)) if (name.startsWith('paradise-')) localStorage.removeItem(name);
      for (const name of ['places', 'imported']) sessionStorage.removeItem(name);
    } catch { /* no storage */ }
    visitAnew();
    openWindow(`<p id="window-head"><b>Removed.</b> The app has deleted everything it had stored in this browser.</p>${closing()}`);
  });
}

// Closes the window and leaves everything as it was.
function keepAway() {
  offered = null;
  afterWarning = null;
  choosing = null;
  closeWindow();
  showMine();
}
const PRESSED = {
  export: exportSave,
  import: () => document.getElementById('file').click(),
  unread: () => exportFile({ app: APP, unreadable: unread }, fileName('unreadable-save')),
  'ask-app': () => ask('app'),
  'ask-custom': () => ask('custom'),
  'ask-file': () => ask('file'),
  back: () => { asked = ''; showSides(); document.querySelector('#window [data-keep="ask-app"]').focus(); },
  yes: () => (asked === 'app' ? keepAway() : firstSave(importNow)),
  undo: undoImport,
  delete: () => { told = 'delete'; showKept(); document.querySelector('[data-keep="no"]').focus(); },
  gone: deleteSave,
  no: () => { told = ''; showKept(); document.querySelector('[data-keep="delete"]')?.focus(); },
  anyway: () => {
    const then = afterWarning;
    closeWindow();
    change((s, h) => { h.warned = true; });
    then();
  },
  remove: () => { openWindow(removeQuestion()); document.querySelector('#window [data-keep="close"]').focus(); },
  'remove-all': removeAll,
  'tick-and-add': () => PLAN.tickAndAdd(),
  close: keepAway,
  'not-now': keepAway,
};
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('[data-keep], [data-own], [data-side], [data-raised]');
  if (!button) return;
  if (button.dataset.side) {
    for (const name of button.dataset.lines.split(' ')) sides.set(name, button.dataset.side);
    showSides();
    return;
  }
  if (button.dataset.raised) {
    setMarks([[button.dataset.raised, button.getAttribute('aria-pressed') !== 'true']]);
    return;
  }
  if (button.dataset.own) {
    // The other way round from what the box shows, whatever has been read since.
    const on = button.getAttribute('aria-pressed') !== 'true';
    firstSave(() => setDevice(button.dataset.own, on));
  } else PRESSED[button.dataset.keep]();
});
document.addEventListener('change', ({ target }) => {
  if (target.matches?.('#birthday select')) chooseBirthday(target);
  if (!target.matches?.('#file') || !target.files.length) return;
  const [file] = target.files;
  offer(file);
  // The same file can be chosen once more.
  target.value = '';
});
// The way back of the browser also closes the window.
addEventListener('hashchange', () => { if (document.getElementById('window')?.open) keepAway(); });
