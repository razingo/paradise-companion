// The page at the old address, until 30 December 2026. It looks whether this browser has a save of the app, and says how to take it
// along. It stands on its own: how the app keeps a save is told in save.js, and nothing there may change what is read here.
const NEW = 'https://paradise-companion.mk-compute.com/';
const APP = 'paradise-companion';

// A browser keeps a save of its own for the address without https, so the page leads to https before it looks.
const secureAddress = (address) => (/^http:\/\/[^/]+\.github\.io\//.test(address) ? address.replace('http:', 'https:') : '');
const leaving = secureAddress(location.href);
if (leaving) location.replace(leaving);

const onApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const asApp = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const part = document.getElementById('part');

// Opens the storage of the app. Where there is none, it makes none and gives nothing.
function openStorage() {
  return new Promise((yes, no) => {
    const request = indexedDB.open(APP);
    let none = false;
    let late = false;
    // Some browsers never answer at times.
    setTimeout(() => {
      late = true;
      no(new Error('The storage did not answer'));
    }, 3000);
    request.onupgradeneeded = () => {
      none = true;
      request.transaction.abort();
    };
    request.onsuccess = () => (late ? request.result.close() : yes(request.result));
    request.onerror = (event) => {
      event.preventDefault();
      if (none) yes(null);
      else no(request.error);
    };
  });
}
async function inStorage(mode, work) {
  const storage = await openStorage();
  if (!storage) return undefined;
  try {
    if (!storage.objectStoreNames.contains('kept')) return undefined;
    return await new Promise((yes, no) => {
      const step = storage.transaction('kept', mode);
      const asked = work(step.objectStore('kept'));
      step.oncomplete = () => yes(asked.result);
      step.onabort = () => no(step.error);
    });
  } finally { storage.close(); }
}
// An iPhone can lose its storage while the page is in the background. The second try opens it anew.
const tryTwice = (work) => work().catch(work);

const isObject = (x) => typeof x === 'object' && x !== null && !Array.isArray(x);
const isSave = (x) => isObject(x) && x.app === APP && x.format === 1 && isObject(x.entries) && Object.keys(x.entries).length > 0;

const step = (words, more = '') => `<li>${words}${more}</li>`;
const open = (kind, apart) => `<a class="button ${kind}" href="${NEW}"${apart ? ' target="_blank" rel="noopener"' : ''}>Open the new address</a>`;
const EXPORT = '<button class="button" type="button" data-do="export">Export Save</button>';
const TOP = `<h1>Paradise Companion has moved</h1><p>New address: <a href="${NEW}" target="_blank" rel="noopener"><b>paradise-companion.mk-compute.com</b></a></p>`;
const END = '<p class="ends">You can export here until 30 December 2026. After that this address only leads to the new one, and a save that is still here is deleted.</p>';

function withSave() {
  const there = open('two', true);
  let steps = step('Save it as a file.', EXPORT) + step('Open the new address, choose Import Save at the bottom of the page and select the file.', there);
  let more = '';
  if (onApple && asApp) {
    steps = step('Save it as a file. In the window that opens choose Save to Files.', EXPORT)
      + step('Open the new address in Safari. If the button opens it elsewhere, enter the address in Safari yourself.', there)
      + step('Choose Share, then Add to Home Screen. Open the new app, choose Import Save at the bottom of the page and select the file.')
      + step('Only then remove this old app. Its save is removed with it.');
  } else if (asApp) {
    steps = step('Save it as a file.', EXPORT) + step('Open the new address in your browser and install the app from there.', there)
      + step('In the new app choose Import Save at the bottom of the page and select the file.') + step('Then remove this old app.');
  } else if (onApple) more = '<p>Did you also add the app to your Home Screen? That app has a save of its own. Open it there too.</p>';
  return `<p><b>You have a save here.</b> To take it along:</p><ol>${steps}</ol>${more}<p><button class="link" type="button" data-do="ask">Continue and delete the save here</button></p>`;
}
function withoutSave() {
  let words = 'Did you use the app in another browser or on another device? Open the old address there to export your save.';
  if (onApple && asApp) words = 'Did you use the app in Safari? Open the old address there to export your save. Then add the app to your Home Screen from the new address and remove this one.';
  else if (asApp) words = 'Install the app from the new address in your browser, then remove this one. Did you use it in another browser too? Open the old address there to export your save.';
  else if (onApple) words = 'Did you add the app to your Home Screen? That app has a save of its own. Open it there to export your save. Did you use another browser or device? Open the old address there.';
  return `<p><b>No save here.</b> ${words}</p>${open('', asApp)}`;
}
const BLOCKED = `<p>This browser did not let the page look for a save. Load the page again.</p><button class="button" type="button" data-do="again">Load again</button>${open('two', asApp)}`;
const ask = (changed) => `<h1 tabindex="-1">Delete the save here?</h1>${changed ? '<p><b>Your save has changed since you exported it. Export it again to keep the changes.</b></p>' : ''}<p>This deletes your save at the old address and opens the new one. Without an exported file you cannot get it back.</p>
  <div class="row"><button class="button" type="button" data-do="delete">Delete and continue</button><button class="button two" type="button" data-do="cancel">Cancel</button></div>`;

function show(inside) {
  if (part.shown === inside) return;
  part.shown = inside;
  part.innerHTML = inside;
  // Whoever opened a page of the app gets to the same one.
  for (const a of part.querySelectorAll('a')) a.href = NEW + location.hash;
}

let save = null;
let asking = false;
let exported = '';
const readSave = () => tryTwice(() => inStorage('readonly', (store) => store.get('save-1')));
async function look() {
  if (leaving || asking) return;
  try {
    const found = await readSave();
    save = isSave(found) ? found : null;
    if (!asking) show(TOP + (save ? withSave() : withoutSave()) + END);
  } catch { if (!asking) show(TOP + BLOCKED + END); }
}

// The look stands apart from the save at the old address. In the file it goes where the app looks for it from 1.7.0 on.
function settings() {
  let name = null;
  try { name = localStorage.getItem('paradise-look'); } catch { /* no storage */ }
  if (save.settings || !['', 'light', 'dark'].includes(name)) return {};
  return { settings: { look: { value: name, at: Date.now() } } };
}
// The same file, given out in the same way, as Export Save in the app.
function exportSave() {
  exported = JSON.stringify(save);
  const now = new Date();
  const two = (...numbers) => numbers.map((n) => String(n).padStart(2, '0'));
  const name = `paradise-save-${two(now.getFullYear(), now.getMonth() + 1, now.getDate()).join('-')}-${two(now.getHours(), now.getMinutes(), now.getSeconds()).join('')}.json`;
  const text = `${JSON.stringify({ ...save, ...settings(), saved: now.toISOString() }, null, 1)}\n`;
  if (onApple && asApp && navigator.canShare) {
    const file = new File([text], name, { type: 'application/json' });
    if (navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).catch(() => {});
      return;
    }
  }
  const address = URL.createObjectURL(new Blob([text], { type: onApple ? 'application/octet-stream' : 'application/json' }));
  const a = document.createElement('a');
  a.href = address;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(address), 60000);
}

// What could not be read stays, as nobody was told of it.
async function deleteSave() {
  try {
    await tryTwice(() => inStorage('readwrite', (store) => {
      store.delete('here');
      return store.delete('save-1');
    }));
  } catch {
    asking = false;
    show(`${TOP}<p role="alert"><b>The browser did not let the page delete your save. Nothing was changed.</b></p>${withSave()}${END}`);
    return;
  }
  try {
    for (const name of Object.keys(localStorage)) if (name.startsWith('paradise-')) localStorage.removeItem(name);
  } catch { /* no storage */ }
  location.replace(NEW + location.hash);
}

const DO = {
  export: exportSave,
  async ask() {
    asking = true;
    // Something may have come in after the export, from a window with the old app.
    let now = save;
    if (exported) {
      try { now = await readSave(); } catch { /* the save as it was read before */ }
    }
    show(ask(exported && JSON.stringify(now) !== exported));
    part.querySelector('[data-do="cancel"]').focus();
  },
  cancel() {
    asking = false;
    look();
    show(TOP + withSave() + END);
    part.querySelector('[data-do="ask"]').focus();
  },
  delete: deleteSave,
  again: () => location.reload(),
};
part.addEventListener('click', ({ target }) => DO[target.closest('[data-do]')?.dataset.do]?.());
// The app may still be open in another tab or window.
document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); });
addEventListener('focus', look);
look();
