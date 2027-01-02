// The pages Settings and Credits, and the question on the welcome page which of its two parts a phone shows first. It is asked on the first
// visit only, and stands in the settings from then on. The answer belongs to the save. The browser remembers a copy of it, like the one of
// the look, see app.js.
const PARTS = new Map([['device', 'Your device'], ['place', 'Fields and planets']]);
const FIRST = 'device';
const isFirst = (name) => PARTS.has(name);
function rememberedFirst() {
  try { return isFirst(localStorage['paradise-view']) ? localStorage['paradise-view'] : undefined; } catch { return undefined; }
}
// Undefined until somebody has chosen. The default counts then, as Follow device does for the look.
let firstPart = rememberedFirst();
// The browser remembers that the question has been shown. The save knows nothing of it. An installed app can share the storage of the
// browser and still asks the first time it is opened, so it has a name of its own there.
const SHOWN = ['paradise-asked', 'paradise-asked-app'];
const shownHere = SHOWN[onHomeScreen ? 1 : 0];
let firstVisit = true;
try { firstVisit = !localStorage[shownHere]; } catch { /* no storage */ }
// The answer that the installed app has from the browser. It does not keep the app from asking.
let fromBrowser = onHomeScreen ? firstPart : undefined;

// Which fields and planets the welcome page and All fields show. It is kept like the one above.
const WHICH = new Map([['all', 'All of them'], ['mine', 'Only those of my devices']]);
const isWhich = (name) => WHICH.has(name);
const EVERY = 'all';
function rememberedWhich() {
  try { return isWhich(localStorage['paradise-fields']) ? localStorage['paradise-fields'] : undefined; } catch { return undefined; }
}
let which = rememberedWhich();
const SHOWN_WHICH = 'paradise-asked-fields';
let whichVisit = true;
try { whichVisit = !localStorage[SHOWN_WHICH]; } catch { /* no storage */ }
const onlyMine = () => which === 'mine';
document.documentElement.classList.toggle('fewer', onlyMine());

const CROSS = '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>';
// One box for two questions, one after the other. The first is for a phone, the second for every window.
const QUESTIONS = { first: ['What do you want to see first?', PARTS, ''], which: ['Do you want to see all fields and planets?', WHICH, ' It counts once you have ticked a device.'] };
const small = matchMedia('(max-width: 699px)');
const openQuestion = () => (small.matches && firstVisit && firstPart === fromBrowser ? 'first' : whichVisit && which === undefined ? 'which' : '');
function questionOf(name) {
  const [head, list, more] = QUESTIONS[name];
  return `<h2 id="ask-head" tabindex="-1">${head}</h2><button class="shut" type="button" data-${name}="close" aria-label="Close">${sign(CROSS)}</button>
    <div class="row">${[...list].map(([value, words]) => `<button class="button" type="button" data-${name}="${value}">${words}</button>`).join('')}</div><p class="hint">You can change it in the <a href="#settings">settings</a>.${more}</p>`;
}
const askFirst = () => `<section class="ask" aria-labelledby="ask-head" data-ask="first" hidden>${questionOf('first')}</section>`;

function settingsPage() {
  const pick = (group, list) => list.map(([name, words]) => `<label class="pick-one"><input type="radio" name="${group}" value="${name}"> ${words}</label>`).join('');
  return `${bar('Settings')}<div class="privacy">
    <section class="box" role="radiogroup" aria-labelledby="look-head"><h2 id="look-head">Light or dark</h2>${pick('look', LOOKS)}<p class="hint">The lightbulb at the top of every page changes it too.</p></section>
    <section class="box" role="radiogroup" aria-labelledby="first-head"><h2 id="first-head">First on the welcome page</h2><p>On a phone the welcome page shows one of its two parts at a time. Choose the one it opens with.</p>${pick('first', [...PARTS])}<p class="hint">In a wide window both parts stand side by side.</p></section>
    <section class="box" role="radiogroup" aria-labelledby="which-head"><h2 id="which-head">Fields and planets</h2><p>Do you want to see all fields and planets, or only those of your devices? This counts for the welcome page and for All fields.</p>${pick('which', [...WHICH])}<p class="hint">As long as you have not ticked a device, you see all of them. My Lab Tamagotchi has no field or planet of its own.</p></section>
    <p class="note" role="status"></p>
    <section class="box" id="install">${installPart()}</section></div>`;
}

function noteAsked(name = shownHere) {
  try { localStorage[name] = '1'; } catch { /* no storage */ }
}
function showFirst() {
  const question = document.querySelector('.ask');
  const name = openQuestion();
  if (question) {
    if (name && question.dataset.ask !== name) {
      question.dataset.ask = name;
      question.innerHTML = questionOf(name);
    }
    question.hidden = !name;
  }
  // Neither in a wide window nor on another page has anybody seen the first one.
  if (question?.getClientRects().length) noteAsked(name === 'which' ? SHOWN_WHICH : shownHere);
  for (const choice of document.querySelectorAll('[name="first"]')) choice.checked = choice.value === (firstPart ?? FIRST);
}
// After an answer, the x or a look at the settings the question does not come back.
function askNoMore() {
  firstVisit = false;
  noteAsked();
  showFirst();
}
// With the save the browser forgets the visit too.
function visitAnew() {
  firstVisit = true;
  whichVisit = true;
  fromBrowser = undefined;
  try { for (const name of [...SHOWN, SHOWN_WHICH]) localStorage.removeItem(name); } catch { /* no storage */ }
  showFirst();
}
// Undefined when nothing is saved about it.
function useFirst(name) {
  try {
    if (name === undefined) localStorage.removeItem('paradise-view');
    else localStorage['paradise-view'] = name;
  } catch { /* no storage */ }
  if (name === firstPart) return;
  firstPart = name;
  showFirst();
  showWay();
}
function showWhich() {
  for (const choice of document.querySelectorAll('[name="which"]')) choice.checked = choice.value === (which ?? EVERY);
}
function useWhich(name) {
  try {
    if (name === undefined) localStorage.removeItem('paradise-fields');
    else localStorage['paradise-fields'] = name;
  } catch { /* no storage */ }
  if (name === which) return;
  which = name;
  showFirst();
  document.documentElement.classList.toggle('fewer', onlyMine());
  showWhich();
  showFields();
  showMarks();
}
// After an answer something else stands under the finger: the second question, or a field. So the second tap of a double tap does nothing.
let answered = -Infinity;
document.addEventListener('click', (event) => {
  // A key has no detail and counts.
  if (!event.detail || performance.now() - answered > 500) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);
// After an answer, the x or a look at the settings the second question does not come back.
function whichNoMore() {
  whichVisit = false;
  noteAsked(SHOWN_WHICH);
  showFirst();
}
function chooseWhich(name) {
  whichNoMore();
  if (name === 'close') return;
  useWhich(name);
  setWhich(name);
}
document.addEventListener('change', ({ target }) => { if (target.matches?.('[name="which"]')) chooseWhich(target.value); });
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('[data-which]');
  if (!button) return;
  chooseWhich(button.dataset.which);
  answered = performance.now();
  document.querySelector(small.matches ? '.switch [aria-pressed="true"]' : '.everyone').focus({ preventScroll: true });
});
// A choice shows at once, also when somebody has used the other part before. The x leaves everything as it is.
function chooseFirst(name) {
  askNoMore();
  if (name === 'close') return;
  delete places.way;
  useFirst(name);
  setFirst(name);
  showWay();
}
document.addEventListener('click', ({ target }) => {
  const button = target.closest?.('[data-first]');
  if (!button) return;
  popUp('sifted');
  chooseFirst(button.dataset.first);
  answered = performance.now();
  // On the words of the second question a held Enter presses nothing.
  (document.querySelector('.ask:not([hidden]) h2') ?? document.querySelector('.switch [aria-pressed="true"]')).focus({ preventScroll: true });
});
document.addEventListener('change', ({ target }) => { if (target.matches?.('[name="first"]')) chooseFirst(target.value); });
// A window that gets narrow can show the question for the first time.
small.addEventListener('change', showFirst);

// Installing the app. Some browsers offer it with an event, and only then there is a button. The installed app and a copy opened from
// a folder say nothing about it.
const ADDRESS = 'https://paradise-companion.mk-compute.com';
let offerNow = null;
let installed = false;
function installPart() {
  if (onHomeScreen || !location.protocol.startsWith('http')) return '';
  let words = [`If you have already installed the app, open it from your apps. Otherwise open ${ADDRESS} in Chrome or Edge and come back to this page. If you are there already, look for Install in the menu of the browser.`];
  if (/Android/.test(navigator.userAgent)) {
    words = [`If you have already installed the app, open it from your apps. Otherwise open ${ADDRESS} in Chrome. Tap the three dots, then Install and create shortcut, then Install. In some versions the entry is called Install app or Add to Home screen.`,
      'Some other browsers may only add an icon that opens the browser.',
      'Every browser has a save of its own. To take yours to Chrome, use Export Save here and Import Save there.'];
  }
  if (onApple) {
    words = ['In Safari, choose Share, then Add to Home Screen. On newer iPhones and iPads Share is behind the three dots.',
      'The app on the Home Screen starts empty and has a save of its own. To take yours along, use Export Save here and Import Save there.'];
  }
  if (offerNow) words = ['The app gets its own icon and opens without the address bar. It uses the same save as this browser.'];
  if (installed) words = ['<b>Installed.</b> You find Paradise Companion among your apps.'];
  const button = offerNow && !installed ? '<div class="row"><button class="button" type="button" data-install>Install</button></div>' : '';
  return `<h2 tabindex="-1">Install the app</h2><div role="status">${words.map((w) => `<p>${w}</p>`).join('')}</div>${button}`;
}
function showInstall() {
  const box = document.getElementById('install');
  if (!box) return;
  const inUse = box.contains(document.activeElement);
  box.innerHTML = installPart();
  if (inUse) (box.querySelector('[data-install]') ?? box.querySelector('h2'))?.focus({ preventScroll: true });
}
addEventListener('beforeinstallprompt', (event) => {
  offerNow = event;
  installed = false;
  showInstall();
});
addEventListener('appinstalled', () => {
  offerNow = null;
  installed = true;
  showInstall();
});
document.addEventListener('click', ({ target }) => {
  if (!target.closest?.('[data-install]')) return;
  // Each offer opens the window of the browser once. After a no the browser may offer it again.
  const offer = offerNow;
  offer.prompt().catch(() => {}).then(() => {
    if (offerNow === offer) offerNow = null;
    showInstall();
  });
});

function creditsPage() {
  const person = (who, what, address) => `<section class="box person"><h2>${who}</h2><p><a href="${address}" target="_blank" rel="noopener">${what}</a></p></section>`;
  return `${bar('Credits')}<div class="privacy"><p>A personal thank you to the people whose work on Tamagotchi Paradise helped this app.</p>
    ${person('Raven', 'Raven\'s Archive', 'https://ravennoxia.github.io/ravens-archive/')}
    ${person('Caralynx and Scalynko', 'TamaParaGenerator', 'https://github.com/Scalynko/TamaParaGenerator')}
    ${person('Mameise', 'Paramix Studio', 'https://github.com/mameise/Paramix-Studio')}
    <p class="thanks">Thank you for sharing what you make with everyone who loves these little characters.</p></div>`;
}
