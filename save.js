// What somebody ticks and enters: their devices and their birthday. It is kept in this browser (IndexedDB) and goes nowhere else,
// apart from the file that Export Save gives.
//
// A save is { app, format, entries }. Each entry has a name such as "birthday" or "device/pink-land", a value, and the time of its
// last change. An entry that is taken away stays, with false or an empty text, so that an older file does not bring it back.
// What this version does not know is kept as it is. A change that older versions would read wrongly gets a new format and a
// record of its own, save-2, and every later version goes on reading save-1 and its files (tests/saves).
const APP = 'paradise-companion';
const FORMAT = 1;
const RECORD = `save-${FORMAT}`;
const BIGGEST_FILE = 1000000;

// GitHub also answers without https, and a browser keeps a save of its own for that address. So the site leads to https first.
const secureAddress = (address) => (/^http:\/\/[^/]+\.github\.io\//.test(address) ? address.replace('http:', 'https:') : '');
const leaving = secureAddress(location.href);
if (leaving) location.replace(leaving);

const isObject = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
const own = (object, name) => (Object.prototype.hasOwnProperty.call(object, name) ? object[name] : undefined);
const isSave = (x) => isObject(x) && x.app === APP && x.format === FORMAT && isObject(x.entries);
const isName = (name) => name.length <= 120 && /^[a-z0-9]+([-/][a-z0-9]+)*$/.test(name);
const daysIn = (month) => new Date(2028, month, 0).getDate();
const isBirthday = (x) => /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x) && Number(x.slice(3)) <= daysIn(Number(x.slice(0, 2)));
const isDevice = (name) => name.startsWith('device/') && TAMA.versions.some((v) => `device/${v.id}` === name);
const isKnown = (name) => name === 'birthday' || isDevice(name);
function isEntry(name, x) {
  if (!isName(name) || !isObject(x) || !Number.isSafeInteger(x.at) || x.at < 0) return false;
  if (name === 'birthday') return x.value === '' || (typeof x.value === 'string' && isBirthday(x.value));
  if (isDevice(name)) return typeof x.value === 'boolean';
  return typeof x.value === 'boolean' || Number.isSafeInteger(x.value) || (typeof x.value === 'string' && x.value.length <= 200);
}

// What the page shows. Here is what belongs to this browser alone: the undo, the last export, and whether the warning was seen.
const blank = () => ({ app: APP, format: FORMAT, entries: {} });
let save = blank();
let here = {};
let unread = [];
// "blocked" when the browser does not let the app save, "newer" when a newer version has made the save.
let trouble = '';
// Whether the save has been read and this version knows it.
let wasRead = false;

const valueOf = (name) => {
  const entry = own(save.entries, name);
  return entry && isEntry(name, entry) ? entry.value : undefined;
};
const hasDevice = (id) => valueOf(`device/${id}`) === true;
const myDevices = () => TAMA.versions.map((v) => v.id).filter(hasDevice);
const myBirthday = () => valueOf('birthday') || '';
// Always later than the change before it, also with a clock that went back.
function setEntry(entries, name, value) {
  const before = own(entries, name);
  const last = isObject(before) && Number.isSafeInteger(before.at) ? before.at : 0;
  entries[name] = { ...(isObject(before) ? before : {}), value, at: Math.max(Date.now(), last + 1) };
}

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
function takeOver(found) {
  trouble = found.newer ? 'newer' : '';
  wasRead = !found.newer;
  ({ save, here, unread } = found.newer ? { ...found, save: blank() } : found);
  if (found.newer) unwritten = [];
  for (const edit of unwritten) edit(save, here);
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
    // Asks the browser not to delete the save when it runs short of space. Nobody has to wait for the answer.
    navigator.storage?.persist?.().catch(() => {});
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
if (others) others.onmessage = readAgain;
document.addEventListener('visibilitychange', () => { if (!document.hidden) readAgain(); });
// What depends on the save is hidden until it has been read, for half a second at most, so that nothing jumps.
const pageRoot = document.documentElement;
pageRoot.classList.add('waiting');
function startSave() {
  const ready = () => pageRoot.classList.remove('waiting');
  setTimeout(ready, 500);
  readAgain().then(() => {
    if (!touched) {
      putMineFirst();
      openOnNext();
    }
    ready();
  });
}

const setDevice = (id, on) => change((s) => setEntry(s.entries, `device/${id}`, on));

// The list of devices on the welcome page. The ones somebody has come first when it opens, and stay where they are after a tick.
const mineFirst = () => [...TAMA.versions].sort((a, b) => hasDevice(b.id) - hasDevice(a.id));
const tickBox = (v) => `<button class="check" type="button" data-own="${v.id}" aria-pressed="${hasDevice(v.id)}" aria-label="I have ${safe(v.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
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
  blocked: 'This browser does not let the app save. What you tick or enter is gone when you close the page.',
  newer: 'This save comes from a newer version of the app. Load the page again. If that does not help, you have opened an old copy of the app.',
};
// Shows on the page what is saved.
function showMine() {
  document.querySelectorAll('.check').forEach((b) => b.setAttribute('aria-pressed', hasDevice(b.dataset.own)));
  document.querySelectorAll('.note').forEach((n) => { n.textContent = NOTES[trouble]; });
  showBirthday();
  showKept();
  showEvents();
}

// The part of the footer with the save. What is asked or told there: "delete", "deleted" or "nothing" to export.
let told = '';
const choice = (what, words) => `<button class="button" type="button" data-keep="${what}">${words}</button>`;
const link = (what, words) => `<button class="plain" type="button" data-keep="${what}">${words}</button>`;
// No headline of the page: it stands below every one.
const SAVE_PART = `<p class="save-head" id="keep-head">Your save</p><p class="hint">What you tick or enter in this app is saved only in this browser on this device. Export Save gives you a copy as a file, which you can also import on another device.</p>
  ${choice('export', 'Export Save')}${choice('import', 'Import Save')}<input type="file" id="file" accept=".json,application/json,.txt,text/plain" hidden>`;
const dateName = (date) => `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
const things = (many) => `${many} thing${many === 1 ? '' : 's'}`;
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
const imported = () => `<p><b>Imported.</b> ${things(here.undo.many)} changed.</p>${choice('undo', 'Undo the import')}`;
function showKept() {
  const box = document.getElementById('kept');
  const used = document.activeElement?.closest?.('#kept [data-keep]')?.dataset.keep;
  const date = here.exported && new Date(here.exported);
  const last = date ? `You last used Export Save ${sameDay(date, new Date()) ? 'today' : `on ${dateName(date)}`}.` : 'You have not used Export Save yet.';
  const something = trouble !== 'newer' && (Object.keys(save.entries).length > 0 || unread.length > 0);
  const parts = [`<p class="hint" role="status">${told === 'nothing' ? 'There is nothing to export yet.' : last}${something && told !== 'delete' ? ` ${link('delete', 'Delete my save')}` : ''}</p>`];
  if (told === 'delete') {
    parts.push(`<div class="inset"><p><b>Delete everything you have saved in this browser?</b> This cannot be undone here. With a save file you exported earlier you can bring it back.${unread.length ? ' The save that could not be read is deleted too.' : ''}</p><div class="row">${choice('gone', 'Delete')}${choice('no', 'Cancel')}</div></div>`);
  }
  if (told === 'deleted') parts.push('<div class="inset" role="status"><p><b>Deleted.</b> Your birthday and your devices are no longer saved in this browser.</p></div>');
  if (unread.length) parts.push(`<div class="inset"><p>Your save could not be read. The app has kept it and started a new one. If you have a save file, import it.</p>${choice('unread', 'Export the unreadable save')}</div>`);
  if (here.undo) parts.push(`<div class="inset">${imported()}</div>`);
  box.innerHTML = parts.join('');
  if (used) box.querySelector(`[data-keep="${used}"]`)?.focus({ preventScroll: true });
}

// A window on top of the page. Closing it in any way is the same as its last button.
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
  box.innerHTML = inside;
  if (box.open) box.querySelector('button').focus();
  else if (box.showModal) box.showModal();
  else box.setAttribute('open', '');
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

// On an iPhone or iPad the browser may delete the save after a while, so the app says so before the first one.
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
  return `paradise-${kind}-${[now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-')}.json`;
};
function exportSave() {
  // The share sheet only opens right after the tap, so nothing waits here when the save is there.
  if (!wasRead) {
    canWork().then((can) => { if (can) exportSave(); });
    return;
  }
  told = Object.keys(save.entries).length ? '' : 'nothing';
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
  if (file.size > BIGGEST_FILE) return { problem: 'This file is too big for a save file. Nothing was changed.' };
  let x = null;
  try { x = JSON.parse(await file.text()); } catch { /* not a save file */ }
  if (isObject(x) && x.app === APP && Number.isSafeInteger(x.format) && x.format > FORMAT) return { problem: 'This file comes from a newer version of the app. Load the page again and try once more. If that does not help, you have opened an old copy of the app.' };
  if (!isSave(x)) return { problem: 'This is not a save file of Paradise Companion, or it is damaged. Nothing was changed.' };
  const now = Date.now();
  // A time more than a day ahead counts as now. Otherwise nothing could ever be later.
  const entries = Object.entries(x.entries).filter(([name, e]) => isEntry(name, e)).map(([name, e]) => [name, { ...e, at: e.at > now + 864e5 ? now : e.at }]);
  const saved = typeof x.saved === 'string' ? new Date(x.saved) : new Date(NaN);
  return { entries, saved: Number.isNaN(saved.getTime()) ? '' : `Saved on ${dateName(saved)}` };
}

// What a file would change: the later change wins, entry by entry. What is empty on one side and missing on the other is the same.
function compare(entries, file) {
  return file.entries.map(([name, theirs]) => {
    const mine = own(entries, name);
    const from = mine && isEntry(name, mine) ? mine : null;
    const same = from ? from.value === theirs.value : isKnown(name) && !theirs.value;
    const wins = !from || theirs.at > from.at || (theirs.at === from.at && String(theirs.value) > String(from.value));
    return { name, theirs, from, same, wins };
  }).filter((r) => !r.same);
}
const birthdayName = (value) => `${Number(value.slice(3))} ${MONTHS[Number(value.slice(0, 2)) - 1]}`;
// The line for one of them, and the group it stands in.
function lineOf({ name, theirs, from }, taken) {
  const line = (group, head, words) => ({ group, html: `<li><b>${head}:</b> ${words}</li>` });
  const before = from?.value;
  if (name === 'birthday') {
    if (!taken) return line(3, 'Stays as it is here', `${before ? `your birthday, ${birthdayName(before)}` : 'no birthday'}. You changed that later.`);
    if (before && theirs.value) return line(1, 'Changes', `your birthday, from ${birthdayName(before)} to ${birthdayName(theirs.value)}`);
    return theirs.value ? line(0, 'New', `your birthday, ${birthdayName(theirs.value)}`) : line(2, 'Goes away', `your birthday, ${birthdayName(before)}`);
  }
  const device = safe(nameOf(name.slice(7)));
  if (!taken) return line(3, 'Stays as it is here', `${device} has ${before ? 'a' : 'no'} tick. You changed that later.`);
  return theirs.value ? line(0, 'New', `${device} gets a tick`) : line(2, 'Goes away', `the tick of ${device}`);
}

let offered = null;
let older = false;
function showOffer() {
  const rows = compare(save.entries, offered);
  const known = rows.filter((r) => isKnown(r.name));
  const later = known.filter((r) => !r.wins);
  const foreign = rows.filter((r) => !isKnown(r.name) && r.wins).length;
  const changes = rows.some((r) => r.wins) || (older && later.length > 0);
  if (!changes && !later.length) {
    openWindow(`<h2 id="window-head">This file changes nothing.</h2><p>Everything in it is the same here.</p><div class="row">${choice('close', 'Close')}</div>`);
    return;
  }
  const lines = known.map((r) => lineOf(r, r.wins || older)).sort((a, b) => a.group - b.group).map((l) => l.html).join('');
  openWindow(`<h2 id="window-head">${changes ? 'What this file would change' : 'This file changes nothing.'}</h2>${changes ? '' : '<p>What is different here was changed later.</p>'}
    ${offered.saved && `<p class="hint">${offered.saved}</p>`}${lines && `<ul>${lines}</ul>`}
    ${foreign ? `<p class="hint">${things(foreign)} in this file ${foreign === 1 ? 'is' : 'are'} for a newer version of the app. ${foreign === 1 ? 'It is' : 'They are'} kept.</p>` : ''}
    ${later.length ? link('older', older ? 'Keep what I changed later' : 'Take these from the file too') : ''}<div class="row">${changes ? choice('yes', 'Import') : ''}${choice('close', 'Cancel')}</div>`);
}
async function offer(file) {
  older = false;
  if (!(await canWork())) return;
  offered = await readFile(file);
  if (offered.problem) openWindow(`<p id="window-head">${offered.problem}</p><div class="row">${choice('close', 'Close')}</div>`);
  else showOffer();
}
function importNow() {
  // A second tap on the same button finds nothing to import any more.
  if (!offered) return;
  const [file, all, now] = [offered, older, Date.now()];
  offered = null;
  change((s, h) => {
    const undo = { before: {}, after: {}, many: 0 };
    for (const { name, theirs, from, wins } of compare(s.entries, file)) {
      if (!wins && !(all && isKnown(name))) continue;
      undo.before[name] = own(s.entries, name) ?? null;
      s.entries[name] = wins ? theirs : { ...theirs, at: Math.max(now, from.at + 1) };
      undo.after[name] = s.entries[name].at;
      undo.many += 1;
    }
    h.undo = undo;
  }).then(() => openWindow(outcome(here.undo ? `<p id="window-head"><b>Imported.</b> ${things(here.undo.many)} changed.</p>` : '') + (trouble === 'newer' ? '' : choice('undo', 'Undo the import')) + closing()));
}
// Puts back what the import has changed, apart from what somebody has changed since.
function undoImport() {
  change((s, h) => {
    if (!h.undo) return;
    for (const [name, at] of Object.entries(h.undo.after)) {
      if (own(s.entries, name)?.at !== at) continue;
      if (h.undo.before[name]) s.entries[name] = h.undo.before[name];
      else delete s.entries[name];
    }
    h.undo = null;
  }).then(() => {
    openWindow(outcome('<p id="window-head"><b>Undone.</b> The import is taken back.</p>') + closing());
    undone = true;
  });
}

function deleteSave() {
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
      takeOver({ newer, save: blank(), here: {}, unread: [] });
      told = newer || unwritten.length ? '' : 'deleted';
      others?.postMessage('changed');
    } catch {
      trouble = 'blocked';
      told = '';
    }
    showMine();
    toFooter();
    if (trouble) sayTrouble(trouble === 'blocked' ? 'The browser did not let the app delete your save. Nothing was changed.' : undefined);
  });
}

// Closes the window and leaves everything as it was.
function keepAway() {
  afterWarning = null;
  choosing = null;
  closeWindow();
  showMine();
}
const PRESSED = {
  export: exportSave,
  import: () => document.getElementById('file').click(),
  unread: () => exportFile({ app: APP, unreadable: unread }, fileName('unreadable-save')),
  older: () => {
    if (!offered) return;
    older = !older;
    showOffer();
  },
  yes: () => firstSave(importNow),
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
  close: keepAway,
  'not-now': keepAway,
};
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('[data-keep], [data-own]');
  if (!button) return;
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
